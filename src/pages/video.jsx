import React, { useRef, useState, useEffect } from "react";

const VideoPage = () => {
  const questionVideoRef = useRef(null);
  const userCamRef = useRef(null);
  const [videos, setVideos] = useState([]);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [recording, setRecording] = useState(false);
  const [finalTranscript, setFinalTranscript] = useState("");
  const [recognition, setRecognition] = useState(null);
  const [recordedChunks, setRecordedChunks] = useState([]);
  const [domain, setDomain] = useState("");
  const [duration, setDuration] = useState(0); 
  const [timeLeft, setTimeLeft] = useState(0);
  const timerRef = useRef(null);

  // Load domain and duration from URL
  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const domainParam = urlParams.get("domain");
    const durationParam = urlParams.get("duration");

    setDomain(domainParam || "");
    const dur = durationParam ? parseInt(durationParam) : 0;
    setDuration(dur);
    setTimeLeft(dur);

    const loadVideos = async () => {
      try {
        const res = await fetch(`http://localhost:5000/get-videos?domain=${domainParam}`, {
          credentials: "include",
        });
        const data = await res.json();
        const playableVideos = data.filter(
          (v) =>
            v.toLowerCase().endsWith(".mp4") ||
            v.toLowerCase().endsWith(".mov")
        );

        if (!playableVideos.length) {
          alert("No playable videos found for this domain.");
          return;
        }

        setVideos(playableVideos);
        if (questionVideoRef.current) {
          questionVideoRef.current.src = `http://localhost:5000${playableVideos[0]}`;
        }
        console.log("Loaded videos:", playableVideos);
      } catch (err) {
        console.error("Failed to load videos:", err);
      }
    };

    if (domainParam) loadVideos();
  }, []);

  // 🔥🔥 UPDATED TIMER FUNCTION — AUTO REDIRECT WHEN 0
  const startTimer = () => {
    setTimeLeft(duration);

    if (timerRef.current) clearInterval(timerRef.current);

    timerRef.current = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timerRef.current);

          // Stop video + recording
          pauseVideoAndStopRecording();

          // 🚀 Auto redirect
          window.location.href = "/final-report";

          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  const pauseVideoAndStopRecording = () => {
    if (questionVideoRef.current) questionVideoRef.current.pause();
    if (recording) stopRecording();
  };

  const playQuestion = () => {
    const video = questionVideoRef.current;
    if (!video) return;
    video.load();
    video.play().catch((err) => console.log("Play error:", err));

    if (duration > 0) startTimer();
  };

  const startRecording = async () => {
    setFinalTranscript("");
    setRecordedChunks([]);
    const stream = await navigator.mediaDevices.getUserMedia({
      video: true,
      audio: true,
    });
    userCamRef.current.srcObject = stream;

    const mediaRecorder = new MediaRecorder(stream);
    setRecording(true);

    mediaRecorder.ondataavailable = (e) => {
      if (e.data.size > 0)
        setRecordedChunks((prev) => [...prev, e.data]);
    };

    mediaRecorder.onstop = async () => {
      const blob = new Blob(recordedChunks, { type: "video/webm" });
      const formData = new FormData();
      formData.append(
        "video",
        blob,
        `answer${questionIndex + 1}.webm`
      );
      formData.append("question", questionIndex + 1);

      await fetch("http://localhost:5000/upload-answer", {
        method: "POST",
        body: formData,
        credentials: "include",
      });

      if (finalTranscript.trim()) {
        await fetch("http://localhost:5000/save-answer", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            question: questionIndex + 1,
            answer: finalTranscript,
          }),
          credentials: "include",
        });
      }

      alert(`✅ Answer ${questionIndex + 1} saved.`);
    };

    mediaRecorder.start();

    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert("Speech recognition not supported in this browser.");
      return;
    }

    const recog = new SpeechRecognition();
    setRecognition(recog);
    recog.continuous = true;
    recog.interimResults = true;
    recog.lang = "en-US";

    recog.onstart = () => console.log("🎤 Listening...");
    recog.onresult = (event) => {
      let interimTranscript = "";
      let finalText = finalTranscript;

      for (let i = event.resultIndex; i < event.results.length; i++) {
        const transcript = event.results[i][0].transcript;
        if (event.results[i].isFinal) {
          finalText += transcript + " ";
          fetch("http://localhost:5000/upload-transcript", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              question: questionIndex + 1,
              transcript,
            }),
            credentials: "include",
          });
        } else {
          interimTranscript += transcript;
        }
      }

      setFinalTranscript(finalText);
      document.getElementById("transcript").innerText =
        finalText + interimTranscript;
    };

    recog.onerror = (e) =>
      console.error("Speech recognition error:", e);
    recog.start();
  };

  const stopRecording = () => {
    setRecording(false);
    if (userCamRef.current && userCamRef.current.srcObject) {
      userCamRef.current.srcObject
        .getTracks()
        .forEach((t) => t.stop());
    }
    if (recognition) recognition.stop();
    if (timerRef.current) clearInterval(timerRef.current);
  };

  const nextQuestion = () => {
    const nextIndex = questionIndex + 1;
    if (nextIndex >= videos.length) {
      endAssessment();
      return;
    }

    setQuestionIndex(nextIndex);
    if (questionVideoRef.current) {
      questionVideoRef.current.src = `http://localhost:5000${videos[nextIndex]}`;
      questionVideoRef.current.load();
    }
    setTimeLeft(duration);
    document.getElementById("transcript").innerText = "";
  };

  const endAssessment = () => {
    window.location.href = "/final-report";
  };

  const quitAssessment = () => {
    if (window.confirm("Are you sure you want to quit the assessment?")) {
      window.location.href = "/final-report";
    }
  };

  return (
    <div
      style={{
        display: "flex",
        fontFamily: "Arial, sans-serif",
        height: "100vh",
        background: "#f9f9f9",
      }}
    >
      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <h3>Watch the Question</h3>

        <div
          style={{
            fontSize: 20,
            fontWeight: "bold",
            color: "#6A0572",
            marginBottom: 10,
          }}
        >
          Timer: {timeLeft}s
        </div>

        <video
          ref={questionVideoRef}
          controls
          width={400}
          height={300}
          style={{
            borderRadius: 10,
            border: "2px solid #6A0572",
          }}
        />

        <button onClick={playQuestion}>Play Question</button>

        {questionIndex < videos.length - 1 ? (
          <button onClick={nextQuestion}>Next Question</button>
        ) : (
          <button onClick={endAssessment}>Finish Assessment</button>
        )}

        <button onClick={quitAssessment}>Quit Anytime</button>
      </div>

      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <h3>Record Your Answer</h3>

        <video
          ref={userCamRef}
          autoPlay
          muted
          playsInline
          width={400}
          height={300}
          style={{
            borderRadius: 10,
            border: "2px solid #6A0572",
          }}
        />

        {!recording ? (
          <button onClick={startRecording}>Start Recording</button>
        ) : (
          <button onClick={stopRecording}>Stop & Save</button>
        )}

        <div
          id="transcript"
          style={{
            fontSize: 14,
            marginTop: 10,
            color: "#333",
            maxWidth: "90%",
            background: "#eee",
            padding: 10,
            borderRadius: 6,
            whiteSpace: "pre-line",
          }}
        ></div>
      </div>
    </div>
  );
};

export default VideoPage;

import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Admin from "./pages/Admin";
import Results from "./pages/results";
import Skills from "./pages/skills";
import SoftSkills from "./pages/softskills";
import EyeContact from "./pages/eye_contact";
import Emotion from "./pages/emotion";
import BodyPosture from "./pages/body_posture";
import Guidelines from "./pages/Guidelines";
import Sound from "./pages/sound";
import TestCam from "./pages/testcam";
import TimeSlot from "./pages/timeslot";
import Video from "./pages/video";
import Answers from "./pages/Answers";
import SelectDomain from "./pages/domains";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/admin" element={<Admin />} />
        <Route path="/results" element={<Results />} />
        <Route path="/skills" element={<Skills />} />
        <Route path="/softskills" element={<SoftSkills />} />
        <Route path="/eye-contact" element={<EyeContact />} />
        <Route path="/emotion" element={<Emotion />} />
        <Route path="/body-posture" element={<BodyPosture />} />
        <Route path="/guidelines" element={<Guidelines />} />
        <Route path="/sound" element={<Sound />} />
        <Route path="/testcam" element={<TestCam />} />
        <Route path="/timeslot" element={<TimeSlot />} />

        {/* This was WRONG before, correct route below */}
        <Route path="/select-domain" element={<SelectDomain />} />

        {/* domain passed via URL param */}
        <Route path="/video" element={<Video />} />  

        <Route path="/answers" element={<Answers />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

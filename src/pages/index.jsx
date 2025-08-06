import { Route, Routes } from "react-router";
import Home from "./home";
import About from "./about";
import Tour from "./tour";
import Plan from "./plan";
import { NavBar } from "../components/layouts/navbar/navbar";
import VoiceNavigation from "../components/voice-navigation/voice-navigation";

const Pages = () => {
  return (
    <Routes>
      <Route element={<NavBar />}>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/tour" element={<Tour />} />
        <Route path="/Plan" element={<Plan />} />
      </Route>
    </Routes>
  );
};

export default Pages;

// components/VoiceNavigation.js
import { useNavigate } from "react-router";
import { useEffect, useState } from "react";
import closeIcon from "../../assets/close.svg"; // Assuming you have a close icon
function VoiceNavigation(props) {
  const { open, onClose, setInputValue } = props;
  // Don't render if not open
  const navigate = useNavigate();
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState("");

  // Check if the browser supports the Web Speech API
  const SpeechRecognition =
    window.SpeechRecognition || window.webkitSpeechRecognition;
  const recognition = SpeechRecognition ? new SpeechRecognition() : null;

  if (!recognition) {
    return <p>Your browser does not support the Web Speech API.</p>;
  }

  // Configure speech recognition
  recognition.continuous = false;
  recognition.interimResults = false;
  recognition.lang = "en-US";

  // Handle the result of speech recognition
  recognition.onresult = (event) => {
    console.log(event.results);
    const speechResult = event.results[0][0].transcript.toLowerCase();
    setTranscript(speechResult);
    console.log("Voice input:", speechResult);

    // Map voice commands to routes
    if (speechResult.includes("home")) {
      navigate("/");
      setTranscript("");
      setInputValue("home");
      onClose();
    } else if (speechResult.includes("about")) {
      navigate("/about");
      setInputValue("about");
      onClose();
    } else if (speechResult.includes("tour")) {
      navigate("/tour");
      setTranscript("");
      setInputValue("tour");
      onClose();
    } else if (speechResult.includes("plan")) {
      navigate("/plan");
      setTranscript("");
      setInputValue("plan");
      onClose();
      setTranscript("");
    } else {
      setTranscript(
        `Command "${speechResult}" not recognized. Try saying below commands.`
      );
    }
  };

  recognition.onend = () => {
    setIsListening(false);
  };

  const startListening = () => {
    if (!isListening) {
      setIsListening(true);
      recognition.start();
      setTranscript("");
    }
  };

  const stopListening = () => {
    if (isListening) {
      recognition.stop();
      setIsListening(false);
    }
  };
  useEffect(() => {
    if (open) {
      startListening();
      return () => {
        recognition.stop();
      };
    }
  }, [open]);

  if (!open) return null;
  return (
    <section
      style={{
        position: "fixed",
        left: 0,
        top: 0,
        width: "100%",
        backgroundColor: "rgba(255, 255, 255, 0.8)",
        padding: "1rem",
        zIndex: 1000,
        height: "100%",
        display: "grid",
        placeItems: "center",
      }}
    >
      <section
        style={{
          backgroundColor: "white",
          padding: "2rem",
          borderRadius: "8px",
          boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
          position: "relative",
        }}
      >
        <button
          style={{
            background: "none",
            border: "none",
            cursor: "pointer",
            position: "absolute",
            top: ".5rem",
            right: ".5rem",
            padding: "0",
          }}
          onClick={onClose}
        >
          <img src={closeIcon} alt="" />
        </button>
        <h3>Voice Navigation</h3>
        <button
          onClick={startListening}
          disabled={isListening}
          style={{ marginRight: "1rem" }}
        >
          Start Listening
        </button>
        <button onClick={stopListening} disabled={!isListening}>
          Stop Listening
        </button>
        {isListening && <h1>Listening...</h1>}
        <p>Transcript: {transcript}</p>
        <p>
          Say commands like "go to home", "take me to about", or "go to
          plan","tour".
        </p>
      </section>
    </section>
  );
}

export default VoiceNavigation;

import { Camera } from "lucide-react";
import { useEmotion } from "@/contexts/EmotionContext";
import Webcam from "react-webcam";
import { useRef, useEffect, useState } from "react";

const emotionMessages: Record<string, string> = {
  neutral: "You're calm and focused. 👍",
  happy: "You look happy! 🎉 Keep it up!",
  sad: "It's okay to feel sad. Take a break. 💙",
  angry: "Take a deep breath. Focus mode activated. 🔴",
  surprise: "Wow! Something unexpected? ✨",
  fear: "You're safe here. Stay calm. 💜",
  disgust: "Let's keep things clean and simple. 🍃",
};

const WebcamSection = () => {
  const { emotion, setEmotion } = useEmotion();
  const webcamRef = useRef<Webcam>(null);
  const [status, setStatus] = useState("Starting camera...");

  const setTheme = (emotion: string) => {
  document.body.className = "";

  switch (emotion) {
    case "happy":
      document.body.classList.add("theme-happy");
      break;
    case "sad":
      document.body.classList.add("theme-sad");
      break;
    case "angry":
      document.body.classList.add("theme-angry");
      break;
    case "surprise":
      document.body.classList.add("theme-surprise");
      break;
    case "fear":
      document.body.classList.add("theme-fear");
      break;
    case "disgust":
      document.body.classList.add("theme-disgust");
      break;
    case "neutral":
    default:
      // remove all → fallback default theme
      break;
  }
};

  const detectEmotion = async () => {
    const imageSrc = webcamRef.current?.getScreenshot();
    if (!imageSrc) {
      setStatus("No frame captured");
      return;
    }

    setStatus("Detecting face...");

    const blob = await fetch(imageSrc).then((res) => res.blob());
    const formData = new FormData();
    formData.append("image", blob, "image.jpg");

    try {
      const res = await fetch("http://localhost:5000/detect", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();
      const detected = data.emotion.toLowerCase();

      setEmotion(detected);
      setTheme(detected);

      setStatus("Face detected ✅");

    } catch (err) {
      setStatus("Backend error ❌");
      console.log(err);
    }
  };

  useEffect(() => {
    const interval = setInterval(() => {
      detectEmotion();
    }, 3000); // 🔥 every 3 sec (continuous)

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-card rounded-2xl border border-border p-6 emotion-transition shadow-sm">
      
      <div className="flex items-center gap-2 mb-4">
        <Camera className="w-5 h-5 text-primary" />
        <h2 className="font-semibold text-card-foreground">
          Live Emotion Detection
        </h2>
      </div>

      {/* WEBCAM */}
      <div className="aspect-video rounded-xl overflow-hidden">
        <Webcam
          ref={webcamRef}
          screenshotFormat="image/jpeg"
          className="w-full h-full object-cover"
        />
      </div>

      {/* STATUS */}
      <p className="text-xs text-muted-foreground text-center mt-2">
        {status}
      </p>

      {/* MESSAGE */}
      <div className="mt-4 p-3 rounded-xl bg-muted/50 text-center">
        <p className="text-sm font-medium text-card-foreground">
          {emotionMessages[emotion]}
        </p>
      </div>

    </div>
  );
};

export default WebcamSection;
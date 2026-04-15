import { useEmotion, type Emotion } from "@/contexts/EmotionContext";
import { User, Brain } from "lucide-react";

const emotionEmojis: Record<Emotion, string> = {
  neutral: "😐",
  happy: "😊",
  sad: "😢",
  angry: "😡",
  surprise: "😲",
  fear: "😨",
  disgust: "🤢",
};

const DashboardNavbar = () => {
  const { emotion } = useEmotion();

  return (
    <nav className="bg-navbar text-navbar-foreground emotion-transition">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-primary/20 flex items-center justify-center">
            <Brain className="w-5 h-5" />
          </div>
          <span className="font-semibold text-lg tracking-tight">Emotion Dashboard</span>
        </div>

        <div className="flex items-center gap-4">
          <span className="text-2xl" title={emotion}>{emotionEmojis[emotion]}</span>
          <div className="w-9 h-9 rounded-full bg-primary/20 flex items-center justify-center">
            <User className="w-4 h-4" />
          </div>
        </div>
      </div>
    </nav>
  );
};

export default DashboardNavbar;

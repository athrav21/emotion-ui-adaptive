import { useEmotion, type Emotion } from "@/contexts/EmotionContext";

const emotions: { value: Emotion; label: string; emoji: string }[] = [
  { value: "neutral", label: "Neutral", emoji: "😐" },
  { value: "happy", label: "Happy", emoji: "😊" },
  { value: "sad", label: "Sad", emoji: "😢" },
  { value: "angry", label: "Angry", emoji: "😡" },
  { value: "surprise", label: "Surprise", emoji: "😲" },
  { value: "fear", label: "Fear", emoji: "😨" },
  { value: "disgust", label: "Disgust", emoji: "🤢" },
];

const EmotionSelector = () => {
  const { emotion, setEmotion } = useEmotion();

  return (
    <div className="flex flex-wrap gap-2 justify-center">
      {emotions.map((e) => (
        <button
          key={e.value}
          onClick={() => setEmotion(e.value)}
          className={`px-4 py-2 rounded-xl text-sm font-medium emotion-transition border
            ${emotion === e.value
              ? "bg-primary text-primary-foreground border-primary shadow-md"
              : "bg-card text-card-foreground border-border hover:bg-accent"
            }`}
        >
          <span className="mr-1.5">{e.emoji}</span>
          {e.label}
        </button>
      ))}
    </div>
  );
};

export default EmotionSelector;

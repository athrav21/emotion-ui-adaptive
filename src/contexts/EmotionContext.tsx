import React, { createContext, useContext, useState } from "react";

export type Emotion = "neutral" | "happy" | "sad" | "angry" | "surprise" | "fear" | "disgust";

interface EmotionContextType {
  emotion: Emotion;
  setEmotion: (e: Emotion) => void;
}

const EmotionContext = createContext<EmotionContextType>({
  emotion: "neutral",
  setEmotion: () => {},
});

export const useEmotion = () => useContext(EmotionContext);

export const EmotionProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [emotion, setEmotion] = useState<Emotion>("neutral");

  const themeClass = emotion === "neutral" ? "" : `theme-${emotion}`;

  return (
    <EmotionContext.Provider value={{ emotion, setEmotion }}>
      <div className={`${themeClass} min-h-screen bg-background text-foreground emotion-transition`}>
        {children}
      </div>
    </EmotionContext.Provider>
  );
};

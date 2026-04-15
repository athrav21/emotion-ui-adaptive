import DashboardNavbar from "@/components/DashboardNavbar";
import WebcamSection from "@/components/WebcamSection";
import TodoList from "@/components/TodoList";
import StudyProgress from "@/components/StudyProgress";
import MessageBox from "@/components/MessageBox";
import { useEffect } from "react";

const Dashboard = () => {

  const setTheme = (emotion: string) => {
    document.body.className = "";

    if (emotion !== "neutral") {
      document.body.classList.add(`theme-${emotion}`);
    }
  };

  const detectEmotion = async () => {
    try {
      const formData = (window as any).latestFrame;
      if (!formData) return;

      const res = await fetch("http://localhost:5000/detect", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();
      const emotion = data.emotion.toLowerCase();

      setTheme(emotion);

    } catch (err) {
      console.log("Backend error", err);
    }
  };

  useEffect(() => {
    const interval = setInterval(() => {
      detectEmotion();
    }, 60000); // 1 min

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen">
      <DashboardNavbar />

      <main className="max-w-7xl mx-auto px-6 py-6 space-y-6">

        {/* Main grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <TodoList />
          <WebcamSection />
          <StudyProgress />
        </div>

        <MessageBox />
      </main>
    </div>
  );
};

export default Dashboard;
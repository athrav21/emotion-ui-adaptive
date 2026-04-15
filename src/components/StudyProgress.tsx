import { BarChart3 } from "lucide-react";

const subjects = [
  { name: "Mathematics", progress: 78 },
  { name: "Biology", progress: 62 },
  { name: "Physics", progress: 90 },
  { name: "History", progress: 45 },
];

const StudyProgress = () => {
  return (
    <div className="bg-card rounded-2xl border border-border p-6 emotion-transition shadow-sm h-full">
      <div className="flex items-center gap-2 mb-4">
        <BarChart3 className="w-5 h-5 text-primary" />
        <h2 className="font-semibold text-card-foreground">Study Progress</h2>
      </div>
      <ul className="space-y-4">
        {subjects.map((s) => (
          <li key={s.name}>
            <div className="flex justify-between text-sm mb-1">
              <span className="text-card-foreground font-medium">{s.name}</span>
              <span className="text-muted-foreground">{s.progress}%</span>
            </div>
            <div className="h-2.5 rounded-full bg-muted overflow-hidden">
              <div
                className="h-full rounded-full bg-primary emotion-transition"
                style={{ width: `${s.progress}%` }}
              />
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default StudyProgress;

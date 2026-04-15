import { MessageCircle, Send } from "lucide-react";
import { useState } from "react";

const MessageBox = () => {
  const [message, setMessage] = useState("");

  return (
    <div className="bg-card rounded-2xl border border-border p-6 emotion-transition shadow-sm">
      <div className="flex items-center gap-2 mb-4">
        <MessageCircle className="w-5 h-5 text-primary" />
        <h2 className="font-semibold text-card-foreground">Messages</h2>
      </div>
      <div className="space-y-3 mb-4">
        <div className="p-3 rounded-xl bg-muted/40">
          <p className="text-xs text-muted-foreground mb-1">Teacher — 2h ago</p>
          <p className="text-sm text-card-foreground">Don't forget to submit your assignment by Friday!</p>
        </div>
        <div className="p-3 rounded-xl bg-primary/10">
          <p className="text-xs text-muted-foreground mb-1">You — 1h ago</p>
          <p className="text-sm text-card-foreground">Got it, thank you!</p>
        </div>
      </div>
      <div className="flex gap-2">
        <input
          type="text"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Type a message..."
          className="flex-1 px-4 py-2.5 rounded-xl border border-border bg-muted/30 text-sm text-card-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 emotion-transition"
        />
        <button className="px-4 py-2.5 rounded-xl bg-primary text-primary-foreground hover:opacity-90 emotion-transition">
          <Send className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

export default MessageBox;

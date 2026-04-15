import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { User, Lock, LogIn } from "lucide-react";

const Login = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    navigate("/dashboard");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[hsl(220,15%,96%)] p-4">
      <div className="w-full max-w-md">
        {/* Logo area */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-[hsl(220,14%,25%)] mb-4">
            <span className="text-2xl font-bold text-white">E</span>
          </div>
          <h1 className="text-2xl font-bold text-[hsl(220,15%,15%)]">Emotion Dashboard</h1>
          <p className="text-sm text-[hsl(220,10%,50%)] mt-1">Sign in to continue</p>
        </div>

        {/* Card */}
        <div className="bg-white rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.06)] p-8">
          <form onSubmit={handleLogin} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-[hsl(220,15%,30%)] mb-1.5">Username</label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[hsl(220,10%,60%)]" />
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-[hsl(220,13%,90%)] bg-[hsl(220,15%,98%)] text-sm focus:outline-none focus:ring-2 focus:ring-[hsl(220,14%,30%)] focus:border-transparent transition-all"
                  placeholder="Enter your username"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-[hsl(220,15%,30%)] mb-1.5">Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[hsl(220,10%,60%)]" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-[hsl(220,13%,90%)] bg-[hsl(220,15%,98%)] text-sm focus:outline-none focus:ring-2 focus:ring-[hsl(220,14%,30%)] focus:border-transparent transition-all"
                  placeholder="Enter your password"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-[hsl(220,14%,25%)] text-white font-medium text-sm hover:bg-[hsl(220,14%,20%)] transition-colors"
            >
              <LogIn className="w-4 h-4" />
              Sign In
            </button>
          </form>
        </div>

        <p className="text-center text-xs text-[hsl(220,10%,60%)] mt-6">
          Demo — enter any credentials to continue
        </p>
      </div>
    </div>
  );
};

export default Login;

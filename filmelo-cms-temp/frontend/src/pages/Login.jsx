import { useState } from 'react';
import { motion } from 'framer-motion';
import { Lock, User, Briefcase, ShieldAlert } from 'lucide-react';

export default function Login() {
  const [role, setRole] = useState('Professional');
  
  const handleLogin = (e) => {
    e.preventDefault();
    // Temporary redirect until we wire up the backend auth
    window.location.href = role === 'Administrator' ? '/admin' : '/editor';
  };

  return (
    <div className="flex min-h-screen w-full bg-filmelo-dark font-sans selection:bg-filmelo-pink selection:text-white">
      
      {/* LEFT PANEL - BRANDING */}
      <div className="hidden lg:flex lg:w-1/2 relative bg-filmelo-emerald flex-col justify-center items-center overflow-hidden border-r border-filmelo-pink/20">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(207,255,74,0.05)_0%,transparent_70%)] pointer-events-none"></div>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 text-center"
        >
          <h1 className="font-display text-8xl font-black text-filmelo-neon tracking-tighter drop-shadow-[4px_4px_0px_#ff4da6]">
            FM
          </h1>
          <h2 className="font-display text-3xl font-bold text-filmelo-neon mt-4 tracking-tight drop-shadow-[2px_2px_0px_#ff4da6]">
            FILMELO MEDIA
          </h2>
          <p className="mt-6 text-filmelo-muted text-sm font-medium tracking-widest uppercase">
            Internal Agency Operating System
          </p>
        </motion.div>
      </div>

      {/* RIGHT PANEL - LOGIN FORM */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 bg-filmelo-dark relative">
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="w-full max-w-md"
        >
          <div className="mb-10 text-center lg:text-left">
            <h2 className="font-display text-3xl font-bold text-white tracking-tight">Secure Gateway</h2>
            <p className="text-zinc-400 mt-2 text-sm">Enter your credentials to access the workspace.</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-6">
            
            {/* Role Selector */}
            <div className="flex p-1 bg-filmelo-card border border-filmelo-emerald rounded-lg">
              <button
                type="button"
                onClick={() => setRole('Professional')}
                className={`flex-1 flex items-center justify-center gap-2 py-2.5 text-sm font-bold rounded-md transition-all ${
                  role === 'Professional' 
                    ? 'bg-filmelo-neon text-filmelo-emerald shadow-lg' 
                    : 'text-filmelo-muted hover:text-white'
                }`}
              >
                <Briefcase size={16} /> Professional
              </button>
              <button
                type="button"
                onClick={() => setRole('Administrator')}
                className={`flex-1 flex items-center justify-center gap-2 py-2.5 text-sm font-bold rounded-md transition-all ${
                  role === 'Administrator' 
                    ? 'bg-filmelo-pink text-white shadow-lg' 
                    : 'text-filmelo-muted hover:text-white'
                }`}
              >
                <ShieldAlert size={16} /> Administrator
              </button>
            </div>

            {/* Username Input */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-zinc-400 uppercase tracking-wider">Username</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <User size={18} className="text-zinc-500" />
                </div>
                <input 
                  type="text" 
                  required
                  className="block w-full pl-10 pr-3 py-3 border border-zinc-800 rounded-lg bg-zinc-900 text-white placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-filmelo-neon focus:border-transparent transition-all"
                  placeholder="Enter your assigned username"
                />
              </div>
            </div>

            {/* Password Input */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="text-xs font-bold text-zinc-400 uppercase tracking-wider">Password</label>
                <a href="#" className="text-xs font-medium text-filmelo-neon hover:text-filmelo-pink transition-colors">Forgot password?</a>
              </div>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Lock size={18} className="text-zinc-500" />
                </div>
                <input 
                  type="password" 
                  required
                  className="block w-full pl-10 pr-3 py-3 border border-zinc-800 rounded-lg bg-zinc-900 text-white placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-filmelo-neon focus:border-transparent transition-all"
                  placeholder="••••••••"
                />
              </div>
            </div>

            {/* Submit Button */}
            <button 
              type="submit"
              className="w-full flex justify-center py-3.5 px-4 border border-transparent rounded-lg shadow-[0_0_15px_rgba(207,255,74,0.2)] text-sm font-bold text-filmelo-emerald bg-filmelo-neon hover:bg-white hover:shadow-[0_0_25px_rgba(255,77,166,0.4)] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-filmelo-neon transition-all duration-300 transform hover:-translate-y-0.5"
            >
              Authenticate & Enter
            </button>
          </form>
          
        </motion.div>
      </div>
    </div>
  );
}

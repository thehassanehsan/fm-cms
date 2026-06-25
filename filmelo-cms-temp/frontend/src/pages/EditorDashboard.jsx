import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle, Clock, MapPin, Send, Sun, Moon, LogOut, CheckSquare, Calendar, PenTool } from 'lucide-react';
import axios from 'axios';

export default function EditorDashboard({ isDarkMode, toggleTheme }) {
  // Simulating the logged-in user until Auth is built
  const [currentUser, setCurrentUser] = useState('Lead Editor 1');
  const [activeTab, setActiveTab] = useState('Production Board');
  
  const [tasks, setTasks] = useState([]);
  const [schedule, setSchedule] = useState([]);
  const [reportText, setReportText] = useState('');
  const [hasPunchedIn, setHasPunchedIn] = useState(false);

  const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:3001';

  const fetchData = async () => {
    try {
      const [tRes, sRes] = await Promise.all([
        axios.get(`${apiUrl}/api/tasks`),
        axios.get(`${apiUrl}/api/schedule`)
      ]);
      // Filter data for THIS specific editor
      setTasks(tRes.data.filter(t => t.assigned_editor === currentUser));
      // Only show schedules where editor_access is true
      setSchedule(sRes.data.filter(s => s.editor_access === true));
    } catch (err) {
      console.error("Fetch Error:", err);
    }
  };

  useEffect(() => { fetchData(); }, [currentUser]);

  const handleUpdateTaskStatus = async (task, newStatus) => {
    try {
      await axios.put(`${apiUrl}/api/tasks/${task.id}`, { ...task, status: newStatus });
      fetchData();
    } catch (err) { console.error(err); }
  };

  const handlePunchIn = async () => {
    try {
      const today = new Date().toISOString().split('T')[0];
      const time = new Date().toLocaleTimeString();
      await axios.post(`${apiUrl}/api/attendance`, { editor_name: currentUser, date: today, status: 'Present', check_in_time: time });
      setHasPunchedIn(true);
      alert("Attendance Logged Successfully!");
    } catch (err) { console.error(err); }
  };

  const handleSubmitReport = async (e) => {
    e.preventDefault();
    try {
      const today = new Date().toISOString().split('T')[0];
      await axios.post(`${apiUrl}/api/daily_reports`, { editor_name: currentUser, date: today, report_text: reportText });
      setReportText('');
      alert("Daily Report Submitted to Admin!");
    } catch (err) { console.error(err); }
  };

  return (
    <div className="min-h-screen w-full transition-colors duration-500 bg-[#f8fafc] dark:bg-[#051a1b] text-zinc-900 dark:text-zinc-100 overflow-x-hidden">
      
      {/* EDITOR TOP NAV */}
      <nav className="sticky top-0 z-40 h-16 w-full backdrop-blur-xl bg-white/70 dark:bg-[#051a1b]/80 border-b border-black/5 dark:border-white/5 px-8 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="w-8 h-8 rounded-lg overflow-hidden border shadow-sm"><img src="/fmlogo_2.jpg" alt="Logo" className="w-full h-full object-cover" /></div>
          <h2 className="font-display text-lg font-bold tracking-tight">FILMELO <span className="text-[10px] text-zinc-500 uppercase">PROFESSIONAL</span></h2>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="px-3 py-1.5 rounded-full bg-filmelo-emerald/10 dark:bg-filmelo-neon/10 border border-filmelo-emerald/20 dark:border-filmelo-neon/20 text-xs font-bold text-filmelo-emerald dark:text-filmelo-neon flex items-center gap-2">
             <div className="w-2 h-2 rounded-full bg-filmelo-emerald dark:bg-filmelo-neon animate-pulse"></div> {currentUser}
          </div>
          <button onClick={toggleTheme} className="text-zinc-400 hover:text-filmelo-neon">{isDarkMode ? <Sun size={18}/> : <Moon size={18}/>}</button>
          <button onClick={() => window.location.href='/login'} className="text-zinc-400 hover:text-filmelo-pink"><LogOut size={18}/></button>
        </div>
      </nav>

      <main className="p-8 lg:p-12 max-w-[1200px] mx-auto">
        {/* ACTION HEADER */}
        <div className="flex flex-col md:flex-row justify-between items-center bg-white dark:bg-[#0a2426] p-6 rounded-2xl shadow-sm border border-black/5 dark:border-white/5 mb-8">
          <div>
            <h1 className="font-display text-2xl font-bold">Welcome back.</h1>
            <p className="text-sm text-zinc-500 mt-1">Review your tasks, check the schedule, and log your hours.</p>
          </div>
          <button 
            onClick={handlePunchIn} 
            disabled={hasPunchedIn}
            className={`mt-4 md:mt-0 px-6 py-3 rounded-xl font-bold text-sm flex items-center gap-2 transition-all ${hasPunchedIn ? 'bg-zinc-100 dark:bg-white/5 text-zinc-400 cursor-not-allowed' : 'bg-filmelo-emerald dark:bg-filmelo-neon text-white dark:text-black hover:shadow-lg hover:-translate-y-0.5'}`}
          >
            <Clock size={16}/> {hasPunchedIn ? 'Punched In for the Day' : 'Punch In (Attendance)'}
          </button>
        </div>

        {/* TAB NAVIGATION */}
        <div className="flex gap-4 mb-8 border-b border-black/5 dark:border-white/5 pb-4">
          {['Production Board', 'Shooting Schedule', 'Daily Report'].map(tab => (
            <button 
              key={tab} 
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 font-bold text-sm rounded-lg transition-all ${activeTab === tab ? 'bg-zinc-900 dark:bg-white text-white dark:text-black' : 'text-zinc-500 hover:bg-black/5 dark:hover:bg-white/5'}`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* TAB CONTENT */}
        <AnimatePresence mode="wait">
          <motion.div key={activeTab} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}>
            
            {/* PRODUCTION BOARD */}
            {activeTab === 'Production Board' && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {tasks.length > 0 ? tasks.map(task => (
                  <div key={task.id} className="bg-white dark:bg-[#0a2426] border border-black/5 dark:border-white/5 rounded-2xl p-6 shadow-sm">
                    <div className="flex justify-between items-start mb-4">
                      <span className={`px-2.5 py-1 rounded-md text-[10px] font-bold uppercase ${task.status === 'Completed' ? 'bg-filmelo-neon/20 text-filmelo-neon' : task.status === 'In Progress' ? 'bg-blue-500/20 text-blue-400' : 'bg-black/5 dark:bg-white/5'}`}>{task.status}</span>
                      <CheckSquare size={16} className="text-zinc-400"/>
                    </div>
                    <h3 className="font-bold text-lg mb-1">{task.task_name}</h3>
                    <p className="text-sm font-medium text-zinc-500 mb-6">{task.client_name}</p>
                    <div className="flex items-center gap-2 text-xs font-bold text-rose-500 mb-6"><Clock size={14}/> Due: {task.deadline}</div>
                    
                    <div className="flex gap-2">
                      {task.status !== 'In Progress' && task.status !== 'Completed' && (
                        <button onClick={() => handleUpdateTaskStatus(task, 'In Progress')} className="flex-1 bg-blue-500/10 hover:bg-blue-500/20 text-blue-600 dark:text-blue-400 py-2 rounded-lg text-xs font-bold transition-colors">Start Work</button>
                      )}
                      {task.status !== 'Completed' && (
                        <button onClick={() => handleUpdateTaskStatus(task, 'Completed')} className="flex-1 bg-filmelo-emerald/10 hover:bg-filmelo-emerald/20 dark:bg-filmelo-neon/10 dark:hover:bg-filmelo-neon/20 text-filmelo-emerald dark:text-filmelo-neon py-2 rounded-lg text-xs font-bold transition-colors">Mark Complete</button>
                      )}
                    </div>
                  </div>
                )) : (
                  <div className="col-span-3 text-center py-12 text-zinc-500 font-medium">No active tasks assigned to you right now.</div>
                )}
              </div>
            )}

            {/* SHOOTING SCHEDULE */}
            {activeTab === 'Shooting Schedule' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {schedule.length > 0 ? schedule.map(s => (
                  <div key={s.id} className="bg-white dark:bg-[#0a2426] border border-black/5 dark:border-white/5 rounded-2xl p-6 shadow-sm flex flex-col justify-between">
                    <div>
                      <h3 className="font-display font-bold text-xl mb-1">{s.title}</h3>
                      <p className="text-sm text-zinc-500 mb-6">{s.client_name}</p>
                      <div className="space-y-3 text-[13px] text-zinc-600 dark:text-zinc-300">
                        <div className="flex items-center gap-2"><Calendar size={14} className="text-filmelo-neon"/> {s.date}</div>
                        <div className="flex items-center gap-2"><MapPin size={14} className="text-filmelo-neon"/> {s.location}</div>
                      </div>
                    </div>
                  </div>
                )) : (
                   <div className="col-span-2 text-center py-12 text-zinc-500 font-medium">No upcoming shoots shared with editors.</div>
                )}
              </div>
            )}

            {/* DAILY REPORT */}
            {activeTab === 'Daily Report' && (
              <div className="bg-white dark:bg-[#0a2426] border border-black/5 dark:border-white/5 rounded-2xl p-6 shadow-sm max-w-2xl">
                <h3 className="font-display font-bold text-xl mb-2 flex items-center gap-2"><PenTool size={20}/> End of Day Update</h3>
                <p className="text-sm text-zinc-500 mb-6">Log your completed tasks, blockers, and progress to keep the admin updated.</p>
                <form onSubmit={handleSubmitReport}>
                  <textarea 
                    required 
                    value={reportText}
                    onChange={(e) => setReportText(e.target.value)}
                    placeholder="Today I finished cutting the B-roll for..."
                    className="w-full h-40 p-4 rounded-xl bg-zinc-50 dark:bg-[#051a1b] border border-black/5 dark:border-white/5 text-sm dark:text-white focus:outline-none focus:ring-1 focus:ring-filmelo-neon mb-4 resize-none"
                  ></textarea>
                  <button type="submit" className="bg-zinc-900 dark:bg-filmelo-neon text-white dark:text-black px-6 py-3 rounded-xl font-bold text-sm flex items-center gap-2 hover:shadow-lg transition-all">
                    <Send size={16}/> Submit Report
                  </button>
                </form>
              </div>
            )}

          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  );
}

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Users, DollarSign, Calendar, TrendingUp, Briefcase, LogOut, Sun, Moon, Plus, X, Edit3, Trash2, UserCheck, Clock, MapPin } from 'lucide-react';
import axios from 'axios';

export default function AdminDashboard({ isDarkMode, toggleTheme }) {
  const [activeModule, setActiveModule] = useState('CRM & Clients');
  
  // Data States
  const [clients, setClients] = useState([]);
  const [sales, setSales] = useState([]);
  const [accounting, setAccounting] = useState([]);
  const [schedule, setSchedule] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [professionals, setProfessionals] = useState([]);
  
  // UI States
  const [isNewModalOpen, setIsNewModalOpen] = useState(false);
  const [editRecord, setEditRecord] = useState(null);
  const [formData, setFormData] = useState({});

  const modules = [
    { name: 'CRM & Clients', endpoint: 'clients' },
    { name: 'Sales Pipeline', endpoint: 'sales_pipeline' },
    { name: 'Accounting', endpoint: 'accounting' },
    { name: 'Master Schedule', endpoint: 'schedule' },
    { name: 'Team & Tasks', endpoint: 'tasks' }
  ];

  const salesColumns = ['Lead Generation', 'Pitch Sent', 'Negotiation', 'Closed Won'];
  const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:3001';

  const fetchDashboardData = async () => {
    try {
      const [cRes, sRes, aRes, schRes, tRes, pRes] = await Promise.all([
        axios.get(`${apiUrl}/api/clients`),
        axios.get(`${apiUrl}/api/sales_pipeline`),
        axios.get(`${apiUrl}/api/accounting`),
        axios.get(`${apiUrl}/api/schedule`),
        axios.get(`${apiUrl}/api/tasks`),
        axios.get(`${apiUrl}/api/professionals`)
      ]);
      setClients(cRes.data); 
      setSales(sRes.data); 
      setAccounting(aRes.data); 
      setSchedule(schRes.data); 
      setTasks(tRes.data); 
      setProfessionals(pRes.data);
    } catch (err) { console.error("Fetch Error:", err); }
  };

  useEffect(() => { fetchDashboardData(); }, []);

  // Accounting Math Logic
  const parseAmount = (val) => parseFloat(String(val).replace(/[^0-9.-]+/g, "")) || 0;
  const totalIncome = accounting.filter(a => a.type === 'Income').reduce((sum, a) => sum + parseAmount(a.amount), 0);
  const totalExpense = accounting.filter(a => a.type === 'Expense').reduce((sum, a) => sum + parseAmount(a.amount), 0);
  const netProfit = totalIncome - totalExpense;

  const handleCreate = async (e) => {
    e.preventDefault();
    const endpoint = modules.find(m => m.name === activeModule).endpoint;
    try {
      await axios.post(`${apiUrl}/api/${endpoint}`, formData);
      setIsNewModalOpen(false); 
      setFormData({}); 
      fetchDashboardData();
    } catch (err) { console.error(err); }
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    const endpoint = modules.find(m => m.name === activeModule).endpoint;
    try {
      await axios.put(`${apiUrl}/api/${endpoint}/${editRecord.id}`, editRecord);
      setEditRecord(null); 
      fetchDashboardData();
    } catch (err) { console.error(err); }
  };

  const handleDelete = async () => {
    if (!window.confirm("Delete this entry permanently?")) return;
    const endpoint = modules.find(m => m.name === activeModule).endpoint;
    try {
      await axios.delete(`${apiUrl}/api/${endpoint}/${editRecord.id}`);
      setEditRecord(null); 
      fetchDashboardData();
    } catch (err) { console.error(err); }
  };

  return (
    <div className="min-h-screen w-full transition-colors duration-500 bg-[#f8fafc] dark:bg-[#051a1b] text-zinc-900 dark:text-zinc-100 overflow-x-hidden">
      
      {/* TOP NAV */}
      <nav className="sticky top-0 z-40 h-16 w-full backdrop-blur-xl bg-white/70 dark:bg-[#051a1b]/80 border-b border-black/5 dark:border-white/5 px-8 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="w-8 h-8 rounded-lg overflow-hidden border shadow-sm"><img src="/fmlogo_2.jpg" alt="Logo" className="w-full h-full object-cover" /></div>
          <h2 className="font-display text-lg font-bold tracking-tight">FILMELO <span className="text-[10px] text-zinc-500 uppercase">OS</span></h2>
        </div>
        <div className="hidden lg:flex items-center gap-1 bg-black/5 dark:bg-white/5 p-1 rounded-full border border-black/5 dark:border-white/5">
          {modules.map((item) => (
            <button key={item.name} onClick={() => setActiveModule(item.name)} className={`px-4 py-1.5 rounded-full text-[13px] font-semibold transition-all ${activeModule === item.name ? 'bg-white dark:bg-[#08383a] shadow-sm text-filmelo-emerald dark:text-filmelo-neon' : 'text-zinc-500 hover:text-zinc-900 dark:hover:text-white'}`}>
              {item.name}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-4">
          <button onClick={toggleTheme} className="text-zinc-400 hover:text-filmelo-neon">{isDarkMode ? <Sun size={18}/> : <Moon size={18}/>}</button>
          <button onClick={() => window.location.href='/login'} className="text-zinc-400 hover:text-filmelo-pink"><LogOut size={18}/></button>
        </div>
      </nav>

      {/* -------------------- CREATE MODAL -------------------- */}
      <AnimatePresence>
        {isNewModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center px-4 bg-black/60 backdrop-blur-sm">
            <motion.div initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.95, opacity: 0 }} className="w-full max-w-lg bg-white dark:bg-[#0a2426] border border-white/10 rounded-2xl shadow-2xl overflow-hidden">
              <div className="flex justify-between p-6 border-b border-white/5"><h3 className="font-bold text-xl">New {activeModule}</h3><button onClick={() => setIsNewModalOpen(false)}><X/></button></div>
              <form onSubmit={handleCreate} className="p-6 space-y-4">
                
                {activeModule === 'CRM & Clients' && (
                  <>
                    <input placeholder="Client Name" required onChange={e=>setFormData({...formData, name: e.target.value})} className="w-full p-3 rounded-lg dark:bg-[#051a1b] border dark:border-white/5" />
                    <div className="grid grid-cols-2 gap-4">
                      <input placeholder="Location" onChange={e=>setFormData({...formData, location: e.target.value})} className="w-full p-3 rounded-lg dark:bg-[#051a1b] border dark:border-white/5" />
                      <select onChange={e=>setFormData({...formData, type: e.target.value})} className="w-full p-3 rounded-lg dark:bg-[#051a1b] border dark:border-white/5"><option value="Project">Project</option><option value="Retainer">Retainer</option></select>
                    </div>
                    <select onChange={e=>setFormData({...formData, assigned_editor: e.target.value})} className="w-full p-3 rounded-lg dark:bg-[#051a1b] border dark:border-white/5">
                      <option value="">Assign Editor...</option>
                      {professionals.map(p => <option key={p.id} value={p.name}>{p.name}</option>)}
                    </select>
                  </>
                )}

                {activeModule === 'Sales Pipeline' && (
                  <>
                    <input placeholder="Lead Name" required onChange={e=>setFormData({...formData, client_name: e.target.value})} className="w-full p-3 rounded-lg dark:bg-[#051a1b] border dark:border-white/5" />
                    <div className="grid grid-cols-2 gap-4">
                      <input placeholder="Est. Value" onChange={e=>setFormData({...formData, value: e.target.value})} className="w-full p-3 rounded-lg dark:bg-[#051a1b] border dark:border-white/5" />
                      <select onChange={e=>setFormData({...formData, stage: e.target.value})} className="w-full p-3 rounded-lg dark:bg-[#051a1b] border dark:border-white/5">
                        <option value="Lead Generation">Lead Generation</option>
                        <option value="Pitch Sent">Pitch Sent</option>
                        <option value="Negotiation">Negotiation</option>
                        <option value="Closed Won">Closed Won</option>
                      </select>
                    </div>
                  </>
                )}

                {activeModule === 'Master Schedule' && (
                  <>
                    <input placeholder="Shoot Title" required onChange={e=>setFormData({...formData, title: e.target.value})} className="w-full p-3 rounded-lg dark:bg-[#051a1b] border dark:border-white/5" />
                    <select required onChange={e=>setFormData({...formData, client_name: e.target.value})} className="w-full p-3 rounded-lg dark:bg-[#051a1b] border dark:border-white/5">
                      <option value="">Select Existing Client...</option>
                      {clients.map(c => <option key={c.id} value={c.name}>{c.name}</option>)}
                    </select>
                    <input type="date" required onChange={e=>setFormData({...formData, date: e.target.value})} className="w-full p-3 rounded-lg dark:bg-[#051a1b] border dark:border-white/5" />
                  </>
                )}

                {activeModule === 'Team & Tasks' && (
                  <>
                    <input placeholder="Task Name" required onChange={e=>setFormData({...formData, task_name: e.target.value})} className="w-full p-3 rounded-lg dark:bg-[#051a1b] border dark:border-white/5" />
                    <div className="grid grid-cols-2 gap-4">
                      <select required onChange={e=>setFormData({...formData, client_name: e.target.value})} className="w-full p-3 rounded-lg dark:bg-[#051a1b] border dark:border-white/5">
                        <option value="">Select Client...</option>
                        {clients.map(c => <option key={c.id} value={c.name}>{c.name}</option>)}
                      </select>
                      <select required onChange={e=>setFormData({...formData, assigned_editor: e.target.value})} className="w-full p-3 rounded-lg dark:bg-[#051a1b] border dark:border-white/5">
                        <option value="">Assign Editor...</option>
                        {professionals.map(p => <option key={p.id} value={p.name}>{p.name}</option>)}
                      </select>
                    </div>
                    <input type="date" required onChange={e=>setFormData({...formData, deadline: e.target.value})} className="w-full p-3 rounded-lg dark:bg-[#051a1b] border dark:border-white/5" />
                  </>
                )}

                {activeModule === 'Accounting' && (
                  <>
                    <input placeholder="Description (e.g. Server Costs)" required onChange={e=>setFormData({...formData, description: e.target.value})} className="w-full p-3 rounded-lg dark:bg-[#051a1b] border dark:border-white/5" />
                    <div className="grid grid-cols-2 gap-4">
                      <input placeholder="Amount (e.g. 500)" type="number" required onChange={e=>setFormData({...formData, amount: e.target.value})} className="w-full p-3 rounded-lg dark:bg-[#051a1b] border dark:border-white/5" />
                      <select onChange={e=>setFormData({...formData, type: e.target.value})} className="w-full p-3 rounded-lg dark:bg-[#051a1b] border dark:border-white/5"><option>Income</option><option>Expense</option></select>
                    </div>
                    <input type="date" required onChange={e=>setFormData({...formData, date: e.target.value})} className="w-full p-3 rounded-lg dark:bg-[#051a1b] border dark:border-white/5" />
                  </>
                )}

                <div className="pt-4 flex justify-end"><button type="submit" className="bg-filmelo-emerald dark:bg-filmelo-neon text-white dark:text-black px-6 py-2.5 rounded-lg font-bold">Save</button></div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* -------------------- EDIT MODAL -------------------- */}
      <AnimatePresence>
        {editRecord && (
          <div className="fixed inset-0 z-50 flex items-center justify-center px-4 bg-black/60 backdrop-blur-sm">
            <motion.div initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.95, opacity: 0 }} className="w-full max-w-lg bg-white dark:bg-[#0a2426] border border-white/10 rounded-2xl shadow-2xl overflow-hidden">
              <div className="flex justify-between p-6 border-b border-white/5"><h3 className="font-bold text-xl">Edit Record</h3><button onClick={() => setEditRecord(null)}><X/></button></div>
              <form onSubmit={handleUpdate} className="p-6 space-y-4">
                
                {activeModule === 'CRM & Clients' && (
                  <>
                    <input value={editRecord.name} onChange={e=>setEditRecord({...editRecord, name: e.target.value})} className="w-full p-3 rounded-lg dark:bg-[#051a1b] border dark:border-white/5" />
                    <div className="grid grid-cols-2 gap-4">
                      <select value={editRecord.status} onChange={e=>setEditRecord({...editRecord, status: e.target.value})} className="w-full p-3 rounded-lg dark:bg-[#051a1b] border dark:border-white/5"><option value="Active">Active</option><option value="Paused">Paused</option><option value="Completed">Completed</option></select>
                      <select value={editRecord.assigned_editor} onChange={e=>setEditRecord({...editRecord, assigned_editor: e.target.value})} className="w-full p-3 rounded-lg dark:bg-[#051a1b] border dark:border-white/5">
                        <option value="">Unassigned</option>
                        {professionals.map(p => <option key={p.id} value={p.name}>{p.name}</option>)}
                      </select>
                    </div>
                  </>
                )}

                {activeModule === 'Sales Pipeline' && (
                  <>
                    <input value={editRecord.client_name} onChange={e=>setEditRecord({...editRecord, client_name: e.target.value})} className="w-full p-3 rounded-lg dark:bg-[#051a1b] border dark:border-white/5" />
                    <div className="grid grid-cols-2 gap-4">
                      <input value={editRecord.value} onChange={e=>setEditRecord({...editRecord, value: e.target.value})} className="w-full p-3 rounded-lg dark:bg-[#051a1b] border dark:border-white/5" />
                      <select value={editRecord.stage} onChange={e=>setEditRecord({...editRecord, stage: e.target.value})} className="w-full p-3 rounded-lg dark:bg-[#051a1b] border dark:border-white/5">
                        <option value="Lead Generation">Lead Generation</option><option value="Pitch Sent">Pitch Sent</option><option value="Negotiation">Negotiation</option><option value="Closed Won">Closed Won</option>
                      </select>
                    </div>
                  </>
                )}

                {activeModule === 'Master Schedule' && (
                  <>
                    <input value={editRecord.title} onChange={e=>setEditRecord({...editRecord, title: e.target.value})} className="w-full p-3 rounded-lg dark:bg-[#051a1b] border dark:border-white/5" />
                    <div className="grid grid-cols-2 gap-4">
                      <select value={editRecord.status} onChange={e=>setEditRecord({...editRecord, status: e.target.value})} className="w-full p-3 rounded-lg dark:bg-[#051a1b] border dark:border-white/5"><option value="Upcoming">Upcoming</option><option value="In Progress">In Progress</option><option value="Completed">Completed</option></select>
                      <input type="date" value={editRecord.date || ''} onChange={e=>setEditRecord({...editRecord, date: e.target.value})} className="w-full p-3 rounded-lg dark:bg-[#051a1b] border dark:border-white/5" />
                    </div>
                  </>
                )}

                {activeModule === 'Team & Tasks' && (
                  <>
                    <input value={editRecord.task_name} onChange={e=>setEditRecord({...editRecord, task_name: e.target.value})} className="w-full p-3 rounded-lg dark:bg-[#051a1b] border dark:border-white/5" />
                    <div className="grid grid-cols-2 gap-4">
                      <select value={editRecord.status} onChange={e=>setEditRecord({...editRecord, status: e.target.value})} className="w-full p-3 rounded-lg dark:bg-[#051a1b] border dark:border-white/5"><option value="Pending">Pending</option><option value="In Progress">In Progress</option><option value="Completed">Completed</option></select>
                      <select value={editRecord.assigned_editor} onChange={e=>setEditRecord({...editRecord, assigned_editor: e.target.value})} className="w-full p-3 rounded-lg dark:bg-[#051a1b] border dark:border-white/5">
                        <option value="">Assign Editor...</option>
                        {professionals.map(p => <option key={p.id} value={p.name}>{p.name}</option>)}
                      </select>
                    </div>
                  </>
                )}

                {activeModule === 'Accounting' && (
                  <>
                    <input value={editRecord.description} onChange={e=>setEditRecord({...editRecord, description: e.target.value})} className="w-full p-3 rounded-lg dark:bg-[#051a1b] border dark:border-white/5" />
                    <div className="grid grid-cols-2 gap-4">
                      <input value={editRecord.amount} onChange={e=>setEditRecord({...editRecord, amount: e.target.value})} className="w-full p-3 rounded-lg dark:bg-[#051a1b] border dark:border-white/5" />
                      <select value={editRecord.type} onChange={e=>setEditRecord({...editRecord, type: e.target.value})} className="w-full p-3 rounded-lg dark:bg-[#051a1b] border dark:border-white/5"><option value="Income">Income</option><option value="Expense">Expense</option></select>
                    </div>
                  </>
                )}

                <div className="pt-6 flex justify-between border-t border-white/5 mt-6">
                  <button type="button" onClick={handleDelete} className="text-rose-500 font-bold flex items-center gap-2"><Trash2 size={16}/> Delete</button>
                  <button type="submit" className="bg-filmelo-emerald dark:bg-filmelo-neon text-white dark:text-black px-6 py-2.5 rounded-lg font-bold">Update</button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* -------------------- WORKSPACE RENDER -------------------- */}
      <main className="p-8 lg:p-12 max-w-[1400px] mx-auto">
        <header className="mb-10 flex justify-between items-end">
          <h1 className="font-display text-3xl font-medium">{activeModule}</h1>
          <button onClick={() => setIsNewModalOpen(true)} className="flex items-center gap-2 bg-zinc-900 dark:bg-filmelo-neon text-white dark:text-black px-5 py-2.5 rounded-full font-semibold text-[13px] hover:shadow-lg"><Plus size={16}/> New Entry</button>
        </header>

        {activeModule === 'Accounting' && (
          <div className="grid grid-cols-3 gap-6 mb-8">
            <div className="bg-white dark:bg-[#0a2426] p-6 rounded-2xl border border-white/5 shadow-sm">
              <p className="text-zinc-500 text-sm font-bold uppercase tracking-wider mb-2">Total Income</p>
              <h2 className="text-3xl font-bold text-filmelo-emerald dark:text-filmelo-neon">${totalIncome.toLocaleString()}</h2>
            </div>
            <div className="bg-white dark:bg-[#0a2426] p-6 rounded-2xl border border-white/5 shadow-sm">
              <p className="text-zinc-500 text-sm font-bold uppercase tracking-wider mb-2">Total Expenses</p>
              <h2 className="text-3xl font-bold text-rose-500 dark:text-filmelo-pink">${totalExpense.toLocaleString()}</h2>
            </div>
            <div className="bg-white dark:bg-[#0a2426] p-6 rounded-2xl border border-white/5 shadow-sm relative overflow-hidden">
              <div className="absolute right-0 top-0 w-32 h-32 bg-filmelo-emerald/10 dark:bg-filmelo-neon/10 rounded-full blur-2xl"></div>
              <p className="text-zinc-500 text-sm font-bold uppercase tracking-wider mb-2 relative z-10">Net Profit</p>
              <h2 className={`text-3xl font-bold relative z-10 ${netProfit >= 0 ? 'text-zinc-900 dark:text-white' : 'text-rose-500'}`}>
                ${netProfit.toLocaleString()}
              </h2>
            </div>
          </div>
        )}

        <AnimatePresence mode="wait">
          <motion.div key={activeModule} initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -15 }} className="w-full">
            
            {activeModule === 'CRM & Clients' && (
              <div className="bg-white dark:bg-[#0a2426] border border-black/5 dark:border-white/5 rounded-2xl shadow-sm overflow-hidden">
                <table className="w-full text-left border-collapse">
                  <thead><tr className="border-b border-black/5 dark:border-white/5 text-[11px] font-semibold uppercase text-zinc-500"><th className="py-4 px-6">Client</th><th className="py-4 px-6">Assigned Editor</th><th className="py-4 px-6">Status</th></tr></thead>
                  <tbody className="text-[13px]">
                    {clients.map((c) => (
                      <tr key={c.id} onClick={() => setEditRecord(c)} className="border-b border-black/5 dark:border-white/5 hover:bg-zinc-50 dark:hover:bg-white/[0.04] transition-colors cursor-pointer">
                        <td className="py-4 px-6 font-medium">{c.name}</td>
                        <td className="py-4 px-6 text-zinc-500"><UserCheck size={14} className="inline mr-1"/> {c.assigned_editor || 'Unassigned'}</td>
                        <td className="py-4 px-6"><span className="px-2.5 py-1 rounded-md bg-black/5 dark:bg-white/5">{c.status}</span></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {activeModule === 'Sales Pipeline' && (
              <div className="flex gap-6 overflow-x-auto pb-4 custom-scrollbar">
                {salesColumns.map((stage) => (
                  <div key={stage} className="min-w-[320px] flex-1">
                    <h3 className="font-medium text-[13px] mb-4">{stage}</h3>
                    <div className="bg-black/[0.02] dark:bg-white/[0.02] border border-black/5 dark:border-white/5 rounded-2xl p-3 flex flex-col gap-3 min-h-[500px]">
                      {sales.filter(s => s.stage === stage).map(item => (
                        <div key={item.id} onClick={() => setEditRecord(item)} className="bg-white dark:bg-[#0a2426] border border-black/5 dark:border-white/5 p-4 rounded-xl shadow-sm cursor-pointer hover:border-filmelo-neon/50">
                          <h4 className="font-medium text-[14px]">{item.client_name}</h4>
                          <div className="text-filmelo-emerald dark:text-filmelo-neon font-bold text-[13px] mt-2">{item.value}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {activeModule === 'Accounting' && (
              <div className="bg-white dark:bg-[#0a2426] border border-white/5 rounded-2xl shadow-sm overflow-hidden">
                <table className="w-full text-left">
                  <thead><tr className="border-b border-white/5 text-[11px] font-semibold uppercase text-zinc-500"><th className="py-4 px-6">Description</th><th className="py-4 px-6">Date</th><th className="py-4 px-6 text-right">Amount</th></tr></thead>
                  <tbody className="text-[13px]">
                    {accounting.map((tx) => (
                      <tr key={tx.id} onClick={() => setEditRecord(tx)} className="border-b border-white/5 hover:bg-white/[0.04] cursor-pointer">
                        <td className="py-4 px-6">{tx.description}</td><td className="py-4 px-6 text-zinc-500">{tx.date}</td>
                        <td className={`py-4 px-6 text-right font-bold ${tx.type === 'Income' ? 'text-emerald-600 dark:text-filmelo-neon' : 'text-rose-600 dark:text-filmelo-pink'}`}>{tx.type === 'Income' ? '+' : '-'}${parseAmount(tx.amount).toLocaleString()}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {activeModule === 'Master Schedule' && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {schedule.map((event) => (
                  <div key={event.id} onClick={() => setEditRecord(event)} className="bg-white dark:bg-[#0a2426] border border-black/5 dark:border-white/5 rounded-2xl p-6 shadow-sm hover:shadow-md cursor-pointer hover:border-filmelo-neon/50 transition-all">
                    <span className="px-2.5 py-1 rounded-md text-[10px] font-bold tracking-wider uppercase bg-black/5 dark:bg-white/5 mb-4 inline-block">{event.status}</span>
                    <h3 className="font-display font-bold text-xl mb-1">{event.title}</h3>
                    <p className="text-sm font-medium text-zinc-500 mb-6">{event.client_name}</p>
                    <div className="flex items-center gap-2 text-[13px] text-zinc-600 dark:text-zinc-300"><Clock size={14} className="text-filmelo-emerald dark:text-filmelo-neon" /> {event.date || 'TBD'}</div>
                  </div>
                ))}
              </div>
            )}

            {activeModule === 'Team & Tasks' && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {tasks.map((t) => (
                  <div key={t.id} onClick={() => setEditRecord(t)} className="bg-white dark:bg-[#0a2426] border border-black/5 dark:border-white/5 rounded-2xl p-6 shadow-sm cursor-pointer hover:border-filmelo-neon/50 group">
                    <span className={`px-2.5 py-1 rounded-md text-[10px] font-bold uppercase ${t.status === 'Completed' ? 'bg-filmelo-neon/20 text-filmelo-neon' : 'bg-black/5 dark:bg-white/5'}`}>{t.status}</span>
                    <h3 className="font-bold text-lg mt-4 mb-1">{t.task_name}</h3>
                    <p className="text-sm text-zinc-500 mb-4">{t.client_name}</p>
                    <div className="flex justify-between items-center border-t border-white/5 pt-4">
                      <div className="flex items-center gap-2 text-xs font-bold"><UserCheck size={14} className="text-filmelo-neon"/> {t.assigned_editor}</div>
                      <div className="flex items-center gap-2 text-xs text-zinc-500"><Clock size={14}/> {t.deadline}</div>
                    </div>
                  </div>
                ))}
              </div>
            )}
            
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  );
}

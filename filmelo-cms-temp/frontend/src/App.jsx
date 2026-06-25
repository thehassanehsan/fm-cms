import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import AdminDashboard from './pages/AdminDashboard';
import EditorDashboard from './pages/EditorDashboard';

function App() {
  const [isDarkMode, setIsDarkMode] = useState(true);

  useEffect(() => {
    const root = document.documentElement;
    if (isDarkMode) {
      root.classList.add('dark');
      root.style.colorScheme = 'dark';
    } else {
      root.classList.remove('dark');
      root.style.colorScheme = 'light';
    }
  }, [isDarkMode]);

  return (
    <Router>
    <Routes>
    <Route path="/" element={<Navigate to="/login" replace />} />
    <Route path="/login" element={<Login />} />

    {/* Administrator Portal */}
    <Route
    path="/admin"
    element={<AdminDashboard isDarkMode={isDarkMode} toggleTheme={() => setIsDarkMode(!isDarkMode)} />}
    />

    {/* Professional Team Portal - FIXED LINK */}
    <Route
    path="/editor"
    element={<EditorDashboard isDarkMode={isDarkMode} toggleTheme={() => setIsDarkMode(!isDarkMode)} />}
    />
    </Routes>
    </Router>
  );
}

export default App;

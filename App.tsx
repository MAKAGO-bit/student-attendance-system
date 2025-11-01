
import React, { useState, useEffect, useCallback } from 'react';
import { Teacher } from './types';
import { api } from './services/api';
import Login from './components/auth/Login';
import Register from './components/auth/Register';
import Dashboard from './components/dashboard/Dashboard';
import Header from './components/layout/Header';
import { Spinner } from './components/ui/Spinner';

export type View = 'login' | 'register' | 'dashboard';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<View>('login');
  const [teacher, setTeacher] = useState<Teacher | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  const checkSession = useCallback(async () => {
    setIsLoading(true);
    try {
      const loggedInTeacher = await api.checkSession();
      if (loggedInTeacher) {
        setTeacher(loggedInTeacher);
        setCurrentView('dashboard');
      } else {
        setTeacher(null);
        setCurrentView('login');
      }
    } catch (error) {
      console.error('Session check failed:', error);
      setTeacher(null);
      setCurrentView('login');
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    checkSession();
  }, [checkSession]);

  const handleLogin = (loggedInTeacher: Teacher) => {
    setTeacher(loggedInTeacher);
    setCurrentView('dashboard');
  };

  const handleLogout = async () => {
    setIsLoading(true);
    await api.logout();
    setTeacher(null);
    setCurrentView('login');
    setIsLoading(false);
  };
  
  const navigate = (view: View) => {
      setCurrentView(view);
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-screen bg-slate-100">
        <Spinner size="lg" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-100 font-sans">
      {teacher && <Header teacher={teacher} onLogout={handleLogout} />}
      <main className={teacher ? 'p-4 sm:p-6 lg:p-8' : ''}>
        {!teacher ? (
          <div className="flex items-center justify-center min-h-screen">
            {currentView === 'login' && <Login onLogin={handleLogin} onNavigate={navigate} />}
            {currentView === 'register' && <Register onRegisterSuccess={() => setCurrentView('login')} onNavigate={navigate}/>}
          </div>
        ) : (
          <Dashboard teacher={teacher} />
        )}
      </main>
    </div>
  );
};

export default App;

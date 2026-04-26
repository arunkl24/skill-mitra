import { createContext, useContext, useState, useCallback } from 'react';
import { demoWorkers, demoJobs, calculateTrustScore } from '../data/demoData';
import { translations } from '../data/translations';

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [role, setRole] = useState(null); // 'worker' | 'customer' | 'employer'
  const [currentUser, setCurrentUser] = useState(null);
  const [workers, setWorkers] = useState(demoWorkers);
  const [jobs, setJobs] = useState(demoJobs);
  const [notifications, setNotifications] = useState([]);
  const [language, setLanguage] = useState('en');
  // workProofs: { jobId: [{ image, location, timestamp, note }] }
  const [workProofs, setWorkProofs] = useState({});

  const t = useCallback((key) => {
    return translations[language][key] || key;
  }, [language]);

  const login = useCallback((phone) => {
    setIsLoggedIn(true);
    setCurrentUser({ phone, name: role === 'worker' ? 'Raju' : (role === 'employer' ? 'Business Owner' : 'Priya') });
  }, [role]);

  const selectRole = useCallback((r) => {
    setRole(r);
    if (r === 'worker') {
      setCurrentUser({ ...demoWorkers[0], role: 'worker' });
    } else if (r === 'employer') {
      setCurrentUser({
        id: 'e1', name: 'Business Owner', avatar: '🏢',
        location: 'MG Road, Bengaluru', role: 'employer'
      });
    } else {
      setCurrentUser({
        id: 'c1', name: 'Priya', avatar: '👩',
        location: 'Indiranagar, Bengaluru', role: 'customer'
      });
    }
  }, []);

  const switchRole = useCallback(() => {
    const newRole = role === 'worker' ? 'customer' : 'worker';
    selectRole(newRole);
  }, [role, selectRole]);

  const postJob = useCallback((jobData) => {
    const newJob = {
      ...jobData,
      id: `j${Date.now()}`,
      status: 'open',
      customerId: 'c1',
      customerName: 'Priya M.',
      customerAvatar: '👩',
      applicants: [],
      selectedWorker: null,
      advance: Math.round(jobData.budget.min * 0.15),
      totalPaid: null,
      postedAt: new Date().toLocaleTimeString('en-IN', { hour: 'numeric', minute: '2-digit' }),
      photos: [],
    };
    setJobs(prev => [newJob, ...prev]);
    return newJob;
  }, []);

  const applyToJob = useCallback((jobId, workerId) => {
    setJobs(prev => prev.map(j =>
      j.id === jobId && !j.applicants.includes(workerId)
        ? { ...j, applicants: [...j.applicants, workerId] }
        : j
    ));
  }, []);

  const selectWorker = useCallback((jobId, workerId) => {
    setJobs(prev => prev.map(j =>
      j.id === jobId
        ? { ...j, selectedWorker: workerId, status: 'in_progress' }
        : j
    ));
  }, []);

  const completeJob = useCallback((jobId) => {
    setJobs(prev => prev.map(j =>
      j.id === jobId ? { ...j, status: 'completed' } : j
    ));
  }, []);

  const addWorkProof = useCallback((jobId, proof) => {
    setWorkProofs(prev => ({
      ...prev,
      [jobId]: [...(prev[jobId] || []), { ...proof, timestamp: new Date().toISOString(), id: Date.now() }]
    }));
  }, []);

  const rateWorker = useCallback((workerId, rating, jobId) => {
    setWorkers(prev => prev.map(w => {
      if (w.id !== workerId) return w;
      const newCount = w.ratings.count + 1;
      const newAvg = ((w.ratings.average * w.ratings.count) + rating) / newCount;
      const newCompletionRate = Math.min(w.completionRate + 0.2, 100);
      const newOnTimeRate = Math.min(w.onTimeRate + 1, 100);
      const updated = {
        ...w,
        ratings: { ...w.ratings, average: Math.round(newAvg * 10) / 10, count: newCount },
        completionRate: Math.round(newCompletionRate * 10) / 10,
        onTimeRate: Math.round(newOnTimeRate * 10) / 10,
        totalJobs: w.totalJobs + 1,
      };
      updated.trustScore = calculateTrustScore(updated);
      return updated;
    }));
    completeJob(jobId);
  }, [completeJob]);


  const directHireWorker = useCallback((workerId) => {
    const newJob = {
      id: `j${Date.now()}`,
      title: 'Direct Hire Request',
      customer: currentUser?.name || 'Customer',
      location: currentUser?.location || 'Indiranagar, Bengaluru',
      status: 'pending_worker_approval',
      selectedWorker: workerId,
      budget: { min: 500, max: 1500 },
      categoryIcon: '💼'
    };
    setJobs(prev => [newJob, ...prev]);
  }, [currentUser]);

  const acceptJobOffer = useCallback((jobId) => {
    setJobs(prev => prev.map(j => j.id === jobId ? { ...j, status: 'in_progress' } : j));
  }, []);

  const rejectJobOffer = useCallback((jobId) => {
    setJobs(prev => prev.map(j => j.id === jobId ? { ...j, status: 'rejected' } : j));
  }, []);

  const value = {
    isLoggedIn, setIsLoggedIn,
    role, setRole, selectRole, switchRole,
    currentUser, setCurrentUser,
    workers, setWorkers,
    jobs, setJobs,
    notifications,
    language, setLanguage, t,
    login, postJob, applyToJob, selectWorker, completeJob, rateWorker,
    workProofs, addWorkProof,
    directHireWorker, acceptJobOffer, rejectJobOffer,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}

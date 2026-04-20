import { useState } from 'react';

import { AdminDashboard } from './components/AdminDashboard';
import { PublicSite } from './components/PublicSite';

export default function App() {
  const [mode, setMode] = useState<'public' | 'admin'>('public');

  return mode === 'admin' ? (
    <AdminDashboard onBackToSite={() => setMode('public')} />
  ) : (
    <PublicSite onAdminClick={() => setMode('admin')} />
  );
}

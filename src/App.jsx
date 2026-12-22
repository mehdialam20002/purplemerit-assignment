import React, { useState } from 'react';
import Auth from './Auth.jsx';
import Website from './Website.jsx';
import Dashboard from './Dashboard.jsx';

export default function App() {
  const [stage, setStage] = useState('auth'); // auth | website | dashboard
  const [user, setUser] = useState(null);

  if (stage === 'auth') {
    return (
      <Auth
        onDone={(u) => {
          setUser(u);
          setStage(u.returning ? 'dashboard' : 'website');
        }}
      />
    );
  }
  if (stage === 'website') {
    return <Website user={user} onDashboard={() => setStage('dashboard')} />;
  }
  return <Dashboard user={user} firstTime={!user?.returning} />;
}

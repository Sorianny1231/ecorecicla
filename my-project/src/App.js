import React from 'react';
import './App.css';
import Menu from './components/Menu';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Centers from './pages/Centers';
import Schedule from './pages/Schedule';
import Points from './pages/Points';
import Stats from './pages/Stats';
import Profile from './pages/Profile';

function App() {
  const [view, setView] = React.useState('Login');
  const [user, setUser] = React.useState(null);
  const [points, setPoints] = React.useState(1240);
  const [centers, setCenters] = React.useState([
    {
      id: 'c1',
      name: 'Centro Verde',
      address: 'Av. Principal 123',
      hours: '9:00 - 18:00',
      phone: '555-1234',
      services: ['Papel', 'Plástico', 'Aceite'],
      nextCollection: '2026-03-09',
      location: { lat: -33.4489, lng: -70.6693 },
    },
    {
      id: 'c2',
      name: 'ReciclaYa',
      address: 'Calle Falsa 456',
      hours: '10:00 - 16:00',
      phone: '555-5678',
      services: ['Cartón', 'Vidrio', 'Ropa'],
      nextCollection: '2026-03-05',
      location: { lat: -33.4510, lng: -70.6660 },
    },
    {
      id: 'c3',
      name: 'EcoPunto',
      address: 'Av. del Sol 789',
      hours: '8:00 - 17:00',
      phone: '555-9012',
      services: ['Electrónicos', 'Baterías', 'Plástico'],
      nextCollection: '2026-03-20',
      location: { lat: -33.4472, lng: -70.6700 },
    },
  ]);
  const [favoriteCenters, setFavoriteCenters] = React.useState(['c1']);
  const [centerQuery, setCenterQuery] = React.useState('');

  const [events, setEvents] = React.useState([
    { id: 'e1', date: '2026-03-10', title: 'Recolección vecinal', registered: false },
    { id: 'e2', date: '2026-03-17', title: 'Taller de reciclaje en escuela', registered: false },
    { id: 'e3', date: '2026-03-24', title: 'Limpieza de parque', registered: false },
  ]);

  const [profile, setProfile] = React.useState({ name: '', email: '' });

  const handleLogin = ({ email }) => {
    const name = email.split('@')[0] || 'Usuario';
    setUser({ name, email });
    setProfile({ name, email });
    setView('Dashboard');
  };

  const handleRegister = ({ name, email }) => {
    const userName = name || email.split('@')[0] || 'Usuario';
    setUser({ name: userName, email });
    setProfile({ name: userName, email });
    setView('Dashboard');
  };

  const handleLogout = () => {
    setUser(null);
    setView('Login');
  };

  const toggleEventRegistration = (eventId) => {
    setEvents(prev => prev.map(e => (e.id === eventId ? { ...e, registered: !e.registered } : e)));
  };

  const toggleFavoriteCenter = (centerId) => {
    setFavoriteCenters(prev =>
      prev.includes(centerId) ? prev.filter((id) => id !== centerId) : [...prev, centerId]
    );
  };

  const addPoints = (amount) => setPoints(prev => prev + amount);
  const redeemPoints = (amount) => setPoints(prev => Math.max(0, prev - amount));

  const stats = React.useMemo(() => {
    const registered = events.filter(e => e.registered).length;
    const totalEvents = events.length;
    const impact = (points * 0.1).toFixed(1);
    return { registered, totalEvents, totalPoints: points, impact };
  }, [events, points]);

  const filteredCenters = centers.filter(c =>
    c.name.toLowerCase().includes(centerQuery.toLowerCase()) ||
    c.address.toLowerCase().includes(centerQuery.toLowerCase())
  );

  const renderView = () => {
    if (!user) {
      return view === 'Register' ? (
        <Register onRegister={handleRegister} onSwitchToLogin={() => setView('Login')} />
      ) : (
        <Login onLogin={handleLogin} onSwitchToRegister={() => setView('Register')} />
      );
    }

    switch (view) {
      case 'Dashboard':
        return <Dashboard userName={user.name} points={points} onNavigate={setView} />;
      case 'Centers':
        return (
          <Centers
            centers={filteredCenters}
            query={centerQuery}
            onQueryChange={setCenterQuery}
            favorites={favoriteCenters}
            onToggleFavorite={toggleFavoriteCenter}
          />
        );
      case 'Recolección':
        return <Schedule events={events} onToggleRegister={toggleEventRegistration} />;
      case 'Points':
        return <Points points={points} history={[]} onAdd={addPoints} onRedeem={redeemPoints} />;
      case 'Stats':
        return <Stats stats={stats} />;
      case 'Profile':
        return (
          <Profile
            profile={profile}
            points={points}
            events={events}
            centers={centers}
            favoriteCenterIds={favoriteCenters}
            onToggleFavorite={toggleFavoriteCenter}
            onToggleEvent={toggleEventRegistration}
            onUpdate={(updated) => {
              setProfile(updated);
              setUser((u) => (u ? { ...u, ...updated } : u));
            }}
            onLogout={handleLogout}
          />
        );
      default:
        return <Dashboard userName={user.name} points={points} onNavigate={setView} />;
    }
  };

  const menuItems = user
    ? [
        { key: 'Dashboard', label: 'Inicio' },
        { key: 'Centers', label: 'Centros' },
        { key: 'Recolección', label: 'Recolección' },
        { key: 'Profile', label: 'Perfil' },
      ]
    : [];

  return (
    <div className="App">
      <header className="appHeader">
        <h1>EcoRecicla</h1>
      </header>

      <main className="mainContent">{renderView()}</main>

      {user ? (
        <footer className="bottomNav">
          <Menu
            items={menuItems}
            active={view}
            onSelect={(item) => {
              setView(item);
            }}
          />
        </footer>
      ) : null}
    </div>
  );
}

export default App;

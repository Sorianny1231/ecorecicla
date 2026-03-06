import React from 'react';
import WireframeCard from '../components/WireframeCard';

const Login = ({ onLogin, onSwitchToRegister }) => {
  const [form, setForm] = React.useState({ email: '', password: '' });

  const handleChange = (field) => (e) => {
    setForm(prev => ({ ...prev, [field]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onLogin(form);
  };

  return (
    <WireframeCard title="Inicio de sesión">
      <form className="wireframeForm" onSubmit={handleSubmit}>
        <div className="wireframeField">
          <label>Correo</label>
          <input
            className="wireframeInput"
            type="email"
            placeholder="ejemplo@correo.com"
            value={form.email}
            onChange={handleChange('email')}
            required
          />
        </div>

        <div className="wireframeField">
          <label>Contraseña</label>
          <input
            className="wireframeInput"
            type="password"
            placeholder="********"
            value={form.password}
            onChange={handleChange('password')}
            required
          />
        </div>

        <button className="wireframeButton" type="submit">
          Iniciar sesión
        </button>

        <button className="wireframeButton secondary" type="button" onClick={onSwitchToRegister}>
          Registrarse
        </button>

        <div className="wireframeLinkContainer">
          <button className="wireframeLink" type="button" onClick={() => alert('Funcionalidad en desarrollo')}>
            ¿Olvidaste tu contraseña?
          </button>
        </div>
      </form>
    </WireframeCard>
  );
};

export default Login;

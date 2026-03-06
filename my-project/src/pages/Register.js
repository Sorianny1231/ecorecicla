import React from 'react';
import WireframeCard from '../components/WireframeCard';

const Register = ({ onRegister, onSwitchToLogin }) => {
  const [form, setForm] = React.useState({ name: '', email: '', password: '' });

  const handleChange = (field) => (e) => {
    setForm(prev => ({ ...prev, [field]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onRegister(form);
  };

  return (
    <WireframeCard title="Registro">
      <form className="wireframeForm" onSubmit={handleSubmit}>
        <div className="wireframeField">
          <label>Nombre</label>
          <input
            className="wireframeInput"
            type="text"
            placeholder="Tu nombre"
            value={form.name}
            onChange={handleChange('name')}
            required
          />
        </div>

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
          Crear cuenta
        </button>

        <button className="wireframeButton secondary" type="button" onClick={onSwitchToLogin}>
          Ir a iniciar sesión
        </button>
      </form>
    </WireframeCard>
  );
};

export default Register;

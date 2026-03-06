import React from 'react';
import './Menu.css';

const Menu = ({ onSelect, active, items = [] }) => {
  return (
    <nav className="menu">
      <ul>
        {items.map((item) => {
          const key = typeof item === 'string' ? item : item.key;
          const label = typeof item === 'string' ? item : item.label;
          return (
            <li
              key={key}
              className={key === active ? 'active' : ''}
              onClick={() => onSelect && onSelect(key)}
            >
              {label}
            </li>
          );
        })}
      </ul>
    </nav>
  );
};

export default Menu;

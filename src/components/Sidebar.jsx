import React from 'react';
import { Link } from 'react-router-dom';
import { FaHome, FaFire, FaMusic, FaGamepad, FaLaptop } from 'react-icons/fa';
import './Sidebar.css';

const categories = [
  { name: 'Home', icon: <FaHome />, path: '/' },
  { name: 'Trending', icon: <FaFire />, path: '/trending' },
  { name: 'Music', icon: <FaMusic />, path: '/music' },
  { name: 'Gaming', icon: <FaGamepad />, path: '/gaming' },
  { name: 'Technology', icon: <FaLaptop />, path: '/tech' },
];

function Sidebar() {
  return (
    <div className="sidebar bg-light p-3">
      {categories.map((cat) => (
        <Link key={cat.name} to={cat.path} className="d-flex align-items-center mb-3 text-dark text-decoration-none">
          <span className="me-2">{cat.icon}</span> {cat.name}
        </Link>
      ))}
    </div>
  );
}

export default Sidebar;

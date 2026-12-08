import React from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import {
  FaTachometerAlt,
  FaTools,
  FaProjectDiagram,
  FaImages,
  FaNewspaper,
  FaQuoteLeft,
  FaEnvelope,
  FaFileSignature,
  FaUsers,
  FaCog,
  FaSignOutAlt,
} from 'react-icons/fa';
import './AdminLayout.css';

const menuItems = [
  { name: 'Dashboard', icon: <FaTachometerAlt />, path: '/admin' },
  { name: 'Services', icon: <FaTools />, path: '/admin/services' },
  { name: 'Projects', icon: <FaProjectDiagram />, path: '/admin/projects' },
  { name: 'Gallery', icon: <FaImages />, path: '/admin/gallery' },
  { name: 'Blog', icon: <FaNewspaper />, path: '/admin/blog' },
  { name: 'Testimonials', icon: <FaQuoteLeft />, path: '/admin/testimonials' },
  { name: 'Contacts', icon: <FaEnvelope />, path: '/admin/contacts' },
  { name: 'Quotes', icon: <FaFileSignature />, path: '/admin/quotes' },
  { name: 'Users', icon: <FaUsers />, path: '/admin/users' },
  { name: 'Settings', icon: <FaCog />, path: '/admin/settings' },
];

export default function AdminLayout() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/admin/login');
  };

  return (
    <div className="admin-layout">
      <aside className="sidebar">
        <div className="sidebar-logo">
          <h2>ZION ADMIN</h2>
        </div>

        <nav className="sidebar-nav">
          {menuItems.map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              className={({ isActive }) =>
                isActive ? 'nav-link active' : 'nav-link'
              }
            >
              {item.icon}
              <span>{item.name}</span>
            </NavLink>
          ))}
        </nav>

        <div className="sidebar-footer">
          <button className="logout-btn" onClick={handleLogout}>
            <FaSignOutAlt />
            Logout
          </button>
        </div>
      </aside>

      <main className="main-content">
        <Outlet />
      </main>
    </div>
  );
}
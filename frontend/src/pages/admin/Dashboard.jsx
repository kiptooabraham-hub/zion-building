import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  FaTools,
  FaProjectDiagram,
  FaImages,
  FaEnvelope,
  FaQuoteLeft,
  FaUsers,
  FaNewspaper,
  FaPlusCircle,
  FaFolderOpen,
} from 'react-icons/fa';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  PieChart,
  Pie,
  Cell,
} from 'recharts';
import './Dashboard.css';

const monthlyProjects = [
  { month: 'Jan', projects: 3 },
  { month: 'Feb', projects: 6 },
  { month: 'Mar', projects: 5 },
  { month: 'Apr', projects: 8 },
  { month: 'May', projects: 4 },
  { month: 'Jun', projects: 7 },
];

const quoteData = [
  { name: 'Pending', value: 12 },
  { name: 'Approved', value: 7 },
  { name: 'Rejected', value: 2 },
];

const COLORS = ['#2563eb', '#10b981', '#f59e0b'];

const StatCard = ({ title, value, icon, color }) => (
  <div className="stat-card" style={{ background: color }}>
    <div className="stat-info">
      <h4>{title}</h4>
      <h2>{value}</h2>
    </div>
    <div className="stat-icon">{icon}</div>
  </div>
);

const EmptyState = ({ title, button }) => (
  <div className="empty-state">
    <FaFolderOpen size={40} />
    <p>No {title} found yet.</p>
    <button>{button}</button>
  </div>
);

export default function Dashboard() {
  const navigate = useNavigate();
  const [stats, setStats] = useState({
    services: 0,
    projects: 0,
    gallery: 0,
    messages: 0,
    quotes: 0,
    testimonials: 0,
    posts: 0,
    users: 1,
  });

  useEffect(() => {
    fetch('http://127.0.0.1:8006/api/admin/stats')
      .then((res) => res.json())
      .then((data) => setStats(data))
      .catch(() => console.log('Using default stats'));
  }, []);

  return (
    <div className="dashboard-page">
      <div className="dashboard-header">
        <div>
          <h1>Dashboard</h1>
          <p>Welcome back to Zion Building & Plumbing Technology</p>
        </div>

        <div className="header-right">
          <span>📅 {new Date().toLocaleDateString()}</span>
          <div className="avatar">A</div>
        </div>
      </div>

      <div className="stats-grid">
        <StatCard title="Services" value={stats.services} icon={<FaTools />} color="#2563eb" />
        <StatCard title="Projects" value={stats.projects} icon={<FaProjectDiagram />} color="#16a34a" />
        <StatCard title="Gallery" value={stats.gallery} icon={<FaImages />} color="#9333ea" />
        <StatCard title="Messages" value={stats.messages} icon={<FaEnvelope />} color="#dc2626" />
        <StatCard title="Quotes" value={stats.quotes} icon={<FaQuoteLeft />} color="#ea580c" />
        <StatCard title="Testimonials" value={stats.testimonials} icon={<FaQuoteLeft />} color="#db2777" />
        <StatCard title="Blog Posts" value={stats.posts} icon={<FaNewspaper />} color="#4f46e5" />
        <StatCard title="Users" value={stats.users} icon={<FaUsers />} color="#334155" />
      </div>

      <div className="quick-actions">
        <h3>Quick Actions</h3>
        <div className="actions-grid">
          <button className="action-card" onClick={() => navigate('/admin/services/create')}>
            <FaPlusCircle />
            <span>Add Service</span>
          </button>

          <button className="action-card" onClick={() => navigate('/admin/projects/create')}>
            <FaPlusCircle />
            <span>Add Project</span>
          </button>

          <button className="action-card" onClick={() => navigate('/admin/gallery/create')}>
            <FaPlusCircle />
            <span>Upload Gallery</span>
          </button>

          <button className="action-card" onClick={() => navigate('/admin/blog/create')}>
            <FaPlusCircle />
            <span>Publish Blog</span>
          </button>
        </div>
      </div>

      <div className="charts-grid">
        <div className="chart-card">
          <h3>Projects Per Month</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={monthlyProjects}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="projects" fill="#2563eb" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-card">
          <h3>Quote Requests</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={quoteData}
                cx="50%"
                cy="50%"
                outerRadius={90}
                dataKey="value"
                label
              >
                {quoteData.map((entry, index) => (
                  <Cell key={index} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="tables-grid">
        <div className="table-card">
          <h3>Latest Projects</h3>
          <EmptyState title="projects" button="Create First Project" />
        </div>

        <div className="table-card">
          <h3>Latest Quotes</h3>
          <EmptyState title="quotes" button="View Quotes" />
        </div>

        <div className="table-card">
          <h3>Latest Messages</h3>
          <EmptyState title="messages" button="View Messages" />
        </div>
      </div>
    </div>
  );
}
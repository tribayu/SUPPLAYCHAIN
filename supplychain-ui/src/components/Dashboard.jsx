// src/components/Dashboard.jsx

import React from 'react';
import './Dashboard.css'; // Kita akan buat file CSS ini nanti

// Komponen kecil untuk setiap kartu statistik
const StatCard = ({ icon, label, value, detail, color }) => (
  <div className="stat-card" style={{ borderLeftColor: color }}>
    <div className="stat-card-icon" style={{ backgroundColor: color }}>{icon}</div>
    <div className="stat-card-info">
      <p>{label}</p>
      <h2>{value}</h2>
      <span>{detail}</span>
    </div>
  </div>
);

// Komponen kecil untuk setiap item di aktivitas terbaru
const ActivityItem = ({ icon, title, time, color }) => (
    <div className="activity-item">
        <div className="activity-icon" style={{ backgroundColor: color }}>{icon}</div>
        <div className="activity-details">
            <p>{title}</p>
            <span>{time}</span>
        </div>
    </div>
);


const Dashboard = () => {
  return (
    <div className="dashboard-container">
      <aside className="sidebar">
        <div className="sidebar-header">
          <h2>SupplyChain</h2>
          <p>Admin Panel</p>
        </div>
        <nav className="sidebar-nav">
          <ul>
            <li className="active"><a href="#"><span>🏠</span> Dashboard</a></li>
            <li><a href="#"><span>📦</span> UMKM</a></li>
            <li><a href="#"><span>🚚</span> Suppliers</a></li>
            <li><a href="#"><span>⚙️</span> Setting</a></li>
          </ul>
        </nav>
        <div className="sidebar-footer">
            <button className="collapse-btn">Collapse</button>
        </div>
      </aside>

      {/* ===== MAIN CONTENT ===== */}
      <main className="main-content">
        {/* --- Header --- */}
        <header className="main-header">
          <div className="header-title">
            <h1>Dashboard</h1>
            <p>Overview platform supply chain UMKM</p>
          </div>
          <div className="header-tools">
            <input type="text" placeholder="🔍 Cari..." className="search-bar" />
            <div className="notification-icon">
              <span>🔔</span>
              <span className="badge">8</span>
            </div>
            <div className="user-profile">
                <div className="user-info">
                    <p className="user-name">Admin User</p>
                    <span className="user-email">admin@supplychain.id</span>
                </div>
                <div className="user-avatar">👤</div>
                <button className="logout-btn">Logout</button>
            </div>
          </div>
        </header>

        {/* --- Stat Cards --- */}
        <section className="stats-grid">
            <StatCard icon="📦" label="Total UMKM" value="1.047" detail="899 aktif" color="#4A6CFD" />
            <StatCard icon="🚚" label="Total Suppliers" value="150" detail="120 terverifikasi" color="#34D399" />
            <StatCard icon="🛒" label="Pesanan Aktif" value="1.456" detail="230 bulan ini" color="#A78BFA" />
            <StatCard icon="⚠️" label="pending approval" value="25" detail="perlu di tinjau" color="#FBBF24" />
        </section>

        {/* --- Main Dashboard Area (Charts & Activity) --- */}
        <section className="dashboard-main-area">
            {/* Pertumbuhan Pengguna */}
            <div className="card chart-card">
                <h3>Pertumbuhan pengguna (7 hari)</h3>
                <div className="chart-placeholder">
                    {/* Placeholder untuk chart, kita styling dengan bar sederhana */}
                    <div className="bar" style={{ height: '60%' }}><span>Senin</span></div>
                    <div className="bar" style={{ height: '40%' }}><span>Selasa</span></div>
                    <div className="bar" style={{ height: '75%' }}><span>Rabu</span></div>
                    <div className="bar" style={{ height: '50%' }}><span>Kamis</span></div>
                    <div className="bar" style={{ height: '90%' }}><span>Jumat</span></div>
                    <div className="bar" style={{ height: '80%' }}><span>Sabtu</span></div>
                    <div className="bar" style={{ height: '100%' }}><span>Minggu</span></div>
                </div>
            </div>

            {/* Aktivitas Terbaru */}
            <div className="card activity-card">
                <h3>aktifitas terbaru</h3>
                <div className="activity-feed">
                    <ActivityItem icon="📦" title="UMKM Baru Terdaftar" time="5 menit lalu" color="rgba(52, 211, 153, 0.2)" />
                    <ActivityItem icon="🚚" title="Supplier diverifikasi" time="1 jam lalu" color="rgba(74, 108, 253, 0.2)" />
                    <ActivityItem icon="🛒" title="pesanan baru" time="1 jam terakhir" color="rgba(167, 139, 250, 0.2)" />
                    <ActivityItem icon="⚠️" title="laporan masuk" time="2 jam lalu" color="rgba(251, 191, 36, 0.2)" />
                </div>
            </div>
        </section>

      </main>
    </div>
  );
};

export default Dashboard;

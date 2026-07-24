import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import './App.css';

// 导入各模块组件
import UserManagement from './modules/user/UserManagement';
import MeetingManagement from './modules/meeting/MeetingManagement';
import BlockchainNotarization from './modules/blockchain/BlockchainNotarization';
import TranslationModule from './modules/translation/TranslationModule';
import VirtualRoomManagement from './modules/virtualroom/VirtualRoomManagement';
import AIAssistantManagement from './modules/aiassistant/AIAssistantManagement';
import Home from './Home';

// 导航项组件
const NavItem = ({ to, text, icon }) => {
  const location = useLocation();
  const isActive = location.pathname === to || (to !== '/' && location.pathname.startsWith(to));
  
  return (
    <li className={`nav-item ${isActive ? 'active' : ''}`}>
      <div className="nav-item-icon">{icon}</div>
      <Link to={to} className="nav-item-text">{text}</Link>
    </li>
  );
};

// 主应用组件
function AppContent() {
  return (
    <div className="app-container">
      {/* 左侧导航栏 */}
      <nav className="sidebar">
        <div className="system-title">智能会议管理系统</div>
        <ul className="nav-menu">
          <NavItem to="/" text="首页" icon="🏠" />
          <NavItem to="/user" text="用户管理" icon="👥" />
          <NavItem to="/meeting" text="会议管理" icon="📅" />
          <NavItem to="/blockchain" text="区块链存证" icon="🔗" />
          <NavItem to="/translation" text="多语言处理" icon="🌐" />
          <NavItem to="/virtualroom" text="沉浸式虚拟会议室" icon="🥽" />
          <NavItem to="/aiassistant" text="AI个性化助手" icon="🤖" />
        </ul>
      </nav>
      
      {/* 主内容区 */}
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/user/*" element={<UserManagement />} />
          <Route path="/meeting/*" element={<MeetingManagement />} />
          <Route path="/blockchain/*" element={<BlockchainNotarization />} />
          <Route path="/translation/*" element={<TranslationModule />} />
          <Route path="/virtualroom/*" element={<VirtualRoomManagement />} />
          <Route path="/aiassistant/*" element={<AIAssistantManagement />} />
        </Routes>
      </main>
    </div>
  );
}

// 包装应用组件
function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;
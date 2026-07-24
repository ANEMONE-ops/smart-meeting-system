import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

const Home = () => {
  return (
    <div className="home-container">
      <header className="home-header">
        <h1>智能会议管理系统</h1>
        <p>提升会议效率，实现智能化管理</p>
      </header>

      <section className="features-section">
        <h2>主要功能</h2>
        <div className="features-grid">
          <div className="feature-card">
            <h3>用户管理</h3>
            <p>个人资料管理、账号设置</p>
            <Link to="/user/login" className="feature-link">进入 →</Link>
          </div>
          <div className="feature-card">
            <h3>会议管理</h3>
            <p>创建会议、智能议程生成、参与者管理</p>
            <Link to="/meeting" className="feature-link">进入 →</Link>
          </div>
          <div className="feature-card">
            <h3>区块链存证</h3>
            <p>会议记录存证、证书生成</p>
            <Link to="/blockchain" className="feature-link">进入 →</Link>
          </div>
          <div className="feature-card">
            <h3>多语言处理</h3>
            <p>实时转译、转译记录</p>
            <Link to="/translation" className="feature-link">进入 →</Link>
          </div>
          <div className="feature-card">
            <h3>沉浸式虚拟会议室</h3>
            <p>3D虚拟环境、形象定制、沉浸式体验</p>
            <Link to="/virtualroom" className="feature-link">进入 →</Link>
          </div>
          <div className="feature-card">
            <h3>AI个性化助手</h3>
            <p>智能议程优化、行为预测、个性化提醒</p>
            <Link to="/aiassistant" className="feature-link">进入 →</Link>
          </div>
        </div>
      </section>

      <footer className="home-footer">
        <p>© 2025 智能会议管理系统 - 提供高效会议解决方案</p>
      </footer>
    </div>
  );
};

export default Home;
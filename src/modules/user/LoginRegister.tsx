import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './LoginRegister.css';

const LoginRegister = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // 这里添加实际的登录/注册逻辑
    if (email && password) {
      navigate('/user/profile');
    } else {
      setError('请输入有效的邮箱和密码');
    }
  };

  return (
    <div className="login-container">
      <div className="form-wrapper">
        <h2>{isLogin ? '登录' : '注册'}</h2>
        {error && <div className="error-toast">{error}</div>}
        
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>邮箱</label>
            <input 
              type="email" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          
          <div className="form-group">
            <label>密码</label>
            <input 
              type="password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          
          <button type="submit" className="submit-btn">
            {isLogin ? '登录' : '注册'}
          </button>
        </form>
        
        <div className="toggle-mode">
          <span>
            {isLogin ? '没有账号？' : '已有账号？'}
            <button 
              type="button" 
              onClick={() => {
                setIsLogin(!isLogin);
                setError('');
              }}
              className="toggle-btn"
            >
              {isLogin ? '立即注册' : '立即登录'}
            </button>
          </span>
        </div>
      </div>
    </div>
  );
};

export default LoginRegister;
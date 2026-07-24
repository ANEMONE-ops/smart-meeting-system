import React, { useState } from 'react';
import { Routes, Route, useLocation, Link } from 'react-router-dom';
import LoginRegister from './LoginRegister';
import UserProfile from './UserProfile';
import './UserManagement.css';

// 用户管理主页面组件
const UserManagementHome = () => {
  const [activeTab, setActiveTab] = useState('users');
  
  // 虚拟用户数据
  const users = [
    { id: 1, name: '张三', email: 'zhangsan@example.com', role: 'admin', avatar: null },
    { id: 2, name: '李四', email: 'lisi@example.com', role: 'user', avatar: null },
    { id: 3, name: '王五', email: 'wangwu@example.com', role: 'user', avatar: null },
    { id: 4, name: '赵六', email: 'zhaoliu@example.com', role: 'user', avatar: null },
    { id: 5, name: '钱七', email: 'qianqi@example.com', role: 'user', avatar: null },
  ];
  
  // 虚拟权限数据
  const permissions = [
    { id: 1, name: '用户管理', admin: true, user: false },
    { id: 2, name: '会议创建', admin: true, user: true },
    { id: 3, name: '会议编辑', admin: true, user: true },
    { id: 4, name: '会议删除', admin: true, user: false },
    { id: 5, name: '区块链存证', admin: true, user: true },
    { id: 6, name: '系统设置', admin: true, user: false },
  ];
  
  // 虚拟活动记录数据
  const activities = [
    { id: 1, user: '张三', action: '登录系统', time: '2023-06-15 09:30:22', type: 'login' },
    { id: 2, user: '李四', action: '创建会议「项目进度讨论」', time: '2023-06-15 10:15:45', type: 'create' },
    { id: 3, user: '王五', action: '更新个人资料', time: '2023-06-15 11:05:33', type: 'update' },
    { id: 4, user: '张三', action: '删除会议「旧项目回顾」', time: '2023-06-15 13:22:17', type: 'delete' },
    { id: 5, user: '赵六', action: '登录系统', time: '2023-06-15 14:45:09', type: 'login' },
  ];
  
  return (
    <div className="user-management-container">
      <div className="user-management-header">
        <h2>用户管理</h2>
      </div>
      
      <div className="user-management-tabs">
        <button 
          className={activeTab === 'users' ? 'active' : ''}
          onClick={() => setActiveTab('users')}
        >
          用户列表
        </button>
        <button 
          className={activeTab === 'permissions' ? 'active' : ''}
          onClick={() => setActiveTab('permissions')}
        >
          权限管理
        </button>
        <button 
          className={activeTab === 'activities' ? 'active' : ''}
          onClick={() => setActiveTab('activities')}
        >
          活动记录
        </button>
      </div>
      
      <div className="tab-content">
        {activeTab === 'users' && (
          <div className="users-list">
            {users.map(user => (
              <div key={user.id} className="user-item">
                <div className="user-info">
                  <div className="user-avatar">
                    {user.avatar ? <img src={user.avatar} alt={user.name} /> : user.name.charAt(0)}
                  </div>
                  <div className="user-details">
                    <div className="user-name">{user.name}</div>
                    <div className="user-email">{user.email}</div>
                  </div>
                </div>
                <div className="user-meta">
                  <span className={`user-role ${user.role === 'admin' ? 'admin' : ''}`}>
                    {user.role === 'admin' ? '管理员' : '普通用户'}
                  </span>
                </div>
                <div className="user-actions">
                  <button className="action-btn edit-btn">编辑</button>
                  <button className="action-btn delete-btn">删除</button>
                </div>
              </div>
            ))}
          </div>
        )}
        
        {activeTab === 'permissions' && (
          <div className="permissions-section">
            <table className="permissions-table">
              <thead>
                <tr>
                  <th>权限名称</th>
                  <th>管理员</th>
                  <th>普通用户</th>
                </tr>
              </thead>
              <tbody>
                {permissions.map(permission => (
                  <tr key={permission.id}>
                    <td>{permission.name}</td>
                    <td>{permission.admin ? '✓' : '✗'}</td>
                    <td>{permission.user ? '✓' : '✗'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        
        {activeTab === 'activities' && (
          <div className="activity-list">
            {activities.map(activity => (
              <div key={activity.id} className={`activity-item ${activity.type}`}>
                <div className="activity-header">
                  <span className="activity-user">{activity.user}</span>
                  <span className="activity-time">{activity.time}</span>
                </div>
                <div className="activity-description">{activity.action}</div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

const UserManagement = () => {
  const location = useLocation();
  
  // 如果路径是 /user，则显示用户管理主页面
  if (location.pathname === '/user') {
    return <UserManagementHome />;
  }
  
  return (
    <Routes>
      <Route path="login" element={<LoginRegister />} />
      <Route path="profile" element={<UserProfile />} />
    </Routes>
  );
};

export default UserManagement;
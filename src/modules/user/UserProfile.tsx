import React, { useState } from 'react';
import './UserProfile.css';

const UserProfile = () => {
  const [editMode, setEditMode] = useState(false);
  const [userInfo, setUserInfo] = useState({
    name: '张三',
    email: 'zhangsan@example.com',
    avatar: '',
    timezone: 'UTC+8',
    language: 'zh-CN'
  });

  const handleSave = () => {
    // 这里添加保存用户信息的逻辑
    setEditMode(false);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setUserInfo(prev => ({
      ...prev,
      [name]: value
    }));
  };

  return (
    <div className="profile-container">
      <div className="profile-header">
        <h2>个人中心</h2>
        {editMode ? (
          <button onClick={handleSave} className="save-btn">保存</button>
        ) : (
          <button onClick={() => setEditMode(true)} className="edit-btn">编辑</button>
        )}
      </div>

      <div className="profile-content">
        <div className="avatar-section">
          <div className="avatar-placeholder">
            {userInfo.avatar ? (
              <img src={userInfo.avatar} alt="用户头像" />
            ) : (
              <span>{userInfo.name.charAt(0)}</span>
            )}
          </div>
          {editMode && (
            <input 
              type="file" 
              accept="image/*" 
              onChange={(e) => {
                if (e.target.files && e.target.files[0]) {
                  const reader = new FileReader();
                  reader.onload = (event) => {
                    setUserInfo(prev => ({
                      ...prev,
                      avatar: event.target?.result as string
                    }));
                  };
                  reader.readAsDataURL(e.target.files[0]);
                }
              }}
            />
          )}
        </div>

        <div className="info-section">
          <div className="info-item">
            <label>姓名</label>
            {editMode ? (
              <input 
                type="text" 
                name="name" 
                value={userInfo.name} 
                onChange={handleChange}
              />
            ) : (
              <span>{userInfo.name}</span>
            )}
          </div>

          <div className="info-item">
            <label>邮箱</label>
            <span>{userInfo.email}</span>
          </div>

          <div className="info-item">
            <label>时区</label>
            {editMode ? (
              <select 
                name="timezone" 
                value={userInfo.timezone} 
                onChange={handleChange}
              >
                <option value="UTC+8">UTC+8 (北京时间)</option>
                <option value="UTC+0">UTC+0 (伦敦时间)</option>
                <option value="UTC-5">UTC-5 (纽约时间)</option>
              </select>
            ) : (
              <span>{userInfo.timezone}</span>
            )}
          </div>

          <div className="info-item">
            <label>语言偏好</label>
            {editMode ? (
              <select 
                name="language" 
                value={userInfo.language} 
                onChange={handleChange}
              >
                <option value="zh-CN">简体中文</option>
                <option value="en-US">English</option>
              </select>
            ) : (
              <span>{userInfo.language === 'zh-CN' ? '简体中文' : 'English'}</span>
            )}
          </div>
        </div>
      </div>

      <div className="profile-footer">
        <button className="export-btn">导出会议数据</button>
        <button className="certificate-btn">下载存证证书</button>
      </div>
    </div>
  );
};

export default UserProfile;
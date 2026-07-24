import React, { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import './VirtualRoomManagement.css';

// 虚拟会议室主页组件
const VirtualRoomHome = () => {
  const [activeTab, setActiveTab] = useState('environments');

  return (
    <div className="virtual-room-container">
      <div className="virtual-room-header">
        <h2>沉浸式虚拟会议室</h2>
        <button className="create-room-btn">创建新会议室</button>
      </div>

      <div className="virtual-room-tabs">
        <button 
          className={activeTab === 'environments' ? 'active' : ''}
          onClick={() => setActiveTab('environments')}
        >
          环境场景库
        </button>
        <button 
          className={activeTab === 'avatars' ? 'active' : ''}
          onClick={() => setActiveTab('avatars')}
        >
          虚拟形象定制
        </button>
        <button 
          className={activeTab === 'meetings' ? 'active' : ''}
          onClick={() => setActiveTab('meetings')}
        >
          我的虚拟会议
        </button>
      </div>

      <div className="tab-content">
        {activeTab === 'environments' && (
          <div className="environments-tab">
            <div className="environments-grid">
              {/* 环境场景卡片 */}
              <div className="environment-card">
                <div className="environment-preview">
                  <img src="/src/assets/images/virtualroom/corporate_hq.jpg" alt="企业总部" className="environment-image" />
                </div>
                <div className="environment-info">
                  <h3>企业总部</h3>
                  <p>现代化办公环境，适合正式商务会议</p>
                </div>
                <button className="select-btn">选择</button>
              </div>
              
              <div className="environment-card">
                <div className="environment-preview">
                  <img src="/src/assets/images/virtualroom/beach_resort.jpg" alt="海滨度假村" className="environment-image" />
                </div>
                <div className="environment-info">
                  <h3>海滨度假村</h3>
                  <p>轻松休闲的海边环境，适合创意讨论</p>
                </div>
                <button className="select-btn">选择</button>
              </div>
              
              <div className="environment-card">
                <div className="environment-preview">
                  <img src="/src/assets/images/virtualroom/space_station.jpg" alt="太空舱" className="environment-image" />
                </div>
                <div className="environment-info">
                  <h3>太空舱</h3>
                  <p>未来科技风格，适合创新项目讨论</p>
                </div>
                <button className="select-btn">选择</button>
              </div>
              
              <div className="environment-card upload">
                <div className="upload-placeholder">
                  <span>+</span>
                  <p>上传自定义3D模型</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'avatars' && (
          <div className="avatars-tab">
            <div className="avatar-editor">
              <div className="avatar-preview">
                <div className="avatar-placeholder">预览</div>
              </div>
              <div className="avatar-options">
                <div className="option-group">
                  <h3>基本设置</h3>
                  <div className="option-controls">
                    <button className="option-btn">上传照片生成</button>
                    <button className="option-btn">选择预设模板</button>
                  </div>
                </div>
                
                <div className="option-group">
                  <h3>外观调整</h3>
                  <div className="option-item">
                    <label>发型</label>
                    <select>
                      <option>短发</option>
                      <option>长发</option>
                      <option>卷发</option>
                    </select>
                  </div>
                  <div className="option-item">
                    <label>服饰</label>
                    <select>
                      <option>商务正装</option>
                      <option>休闲装</option>
                      <option>创意服装</option>
                    </select>
                  </div>
                </div>
                
                <div className="option-group">
                  <h3>表情捕捉</h3>
                  <button className="option-btn">开启摄像头捕捉表情</button>
                  <p className="option-note">支持实时捕捉面部表情，使虚拟形象更生动</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'meetings' && (
          <div className="meetings-tab">
            <div className="meetings-list">
              <div className="meeting-item">
                <div className="meeting-info">
                  <h3>产品开发讨论</h3>
                  <p>企业总部 | 5人参与 | 今天 14:30</p>
                </div>
                <div className="meeting-actions">
                  <button className="join-btn">加入</button>
                  <button className="edit-btn">编辑</button>
                </div>
              </div>
              
              <div className="meeting-item">
                <div className="meeting-info">
                  <h3>创意头脑风暴</h3>
                  <p>海滨度假村 | 8人参与 | 明天 10:00</p>
                </div>
                <div className="meeting-actions">
                  <button className="join-btn">加入</button>
                  <button className="edit-btn">编辑</button>
                </div>
              </div>
              
              <div className="meeting-item">
                <div className="meeting-info">
                  <h3>技术架构评审</h3>
                  <p>太空舱 | 4人参与 | 2023-06-15 16:00</p>
                </div>
                <div className="meeting-actions">
                  <button className="join-btn">加入</button>
                  <button className="edit-btn">编辑</button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

// 虚拟会议室管理主组件
const VirtualRoomManagement = () => {
  return (
    <div className="virtual-room-management-container">
      <Routes>
        <Route path="/" element={<VirtualRoomHome />} />
        {/* 可以添加更多路由，如创建会议室、进入会议室等 */}
      </Routes>
    </div>
  );
};

export default VirtualRoomManagement;
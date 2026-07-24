import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './MeetingCreate.css';

interface Participant {
  id: string;
  name: string;
  email: string;
}

const MeetingCreate = () => {
  const navigate = useNavigate();
  const [title, setTitle] = useState('');
  const [date, setDate] = useState('');
  const [startTime, setStartTime] = useState('');
  const [duration, setDuration] = useState('60');
  const [description, setDescription] = useState('');
  const [participants, setParticipants] = useState<Participant[]>([]);
  const [newParticipant, setNewParticipant] = useState({ name: '', email: '' });
  const [isAIAgendaEnabled, setIsAIAgendaEnabled] = useState(false);
  const [isRecordingEnabled, setIsRecordingEnabled] = useState(true);
  const [isTranslationEnabled, setIsTranslationEnabled] = useState(false);
  const [error, setError] = useState('');

  // 添加参与者
  const addParticipant = () => {
    if (newParticipant.name && newParticipant.email) {
      setParticipants([...participants, {
        id: Date.now().toString(),
        ...newParticipant
      }]);
      setNewParticipant({ name: '', email: '' });
    }
  };

  // 移除参与者
  const removeParticipant = (id: string) => {
    setParticipants(participants.filter(p => p.id !== id));
  };

  // 生成智能议程
  const generateAIAgenda = () => {
    // 这里将来会实现AI生成议程的功能
    setDescription(
      '1. 项目进展回顾 (15分钟)\n' +
      '2. 当前挑战与解决方案讨论 (20分钟)\n' +
      '3. 下一阶段计划制定 (15分钟)\n' +
      '4. 任务分配与责任确认 (10分钟)'
    );
  };

  // 创建会议
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !date || !startTime) {
      setError('请填写必要的会议信息');
      return;
    }

    if (participants.length === 0) {
      setError('请至少添加一位参与者');
      return;
    }

    // 这里将来会实现实际的会议创建逻辑
    // 模拟创建成功
    navigate('/meeting');
  };

  return (
    <div className="meeting-create-container">
      <h2>创建新会议</h2>
      {error && <div className="error-message">{error}</div>}
      
      <form onSubmit={handleSubmit} className="meeting-form">
        <div className="form-section">
          <h3>基本信息</h3>
          <div className="form-group">
            <label>会议标题</label>
            <input 
              type="text" 
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="输入会议标题"
              required
            />
          </div>
          
          <div className="form-row">
            <div className="form-group">
              <label>日期</label>
              <input 
                type="date" 
                value={date}
                onChange={(e) => setDate(e.target.value)}
                required
              />
            </div>
            
            <div className="form-group">
              <label>开始时间</label>
              <input 
                type="time" 
                value={startTime}
                onChange={(e) => setStartTime(e.target.value)}
                required
              />
            </div>
            
            <div className="form-group">
              <label>时长(分钟)</label>
              <select 
                value={duration}
                onChange={(e) => setDuration(e.target.value)}
              >
                <option value="30">30分钟</option>
                <option value="60">60分钟</option>
                <option value="90">90分钟</option>
                <option value="120">120分钟</option>
              </select>
            </div>
          </div>
        </div>
        
        <div className="form-section">
          <div className="section-header">
            <h3>会议议程</h3>
            <button 
              type="button" 
              className={`ai-agenda-btn ${isAIAgendaEnabled ? 'active' : ''}`}
              onClick={() => {
                setIsAIAgendaEnabled(!isAIAgendaEnabled);
                if (!isAIAgendaEnabled) {
                  generateAIAgenda();
                }
              }}
            >
              {isAIAgendaEnabled ? '已启用AI议程' : '使用AI生成议程'}
            </button>
          </div>
          <div className="form-group">
            <textarea 
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="输入会议议程或使用AI自动生成"
              rows={6}
            />
          </div>
        </div>
        
        <div className="form-section">
          <h3>参与者</h3>
          <div className="participants-list">
            {participants.map(p => (
              <div key={p.id} className="participant-item">
                <span>{p.name} ({p.email})</span>
                <button 
                  type="button" 
                  onClick={() => removeParticipant(p.id)}
                  className="remove-btn"
                >
                  移除
                </button>
              </div>
            ))}
          </div>
          
          <div className="add-participant">
            <div className="form-row">
              <input 
                type="text" 
                placeholder="姓名" 
                value={newParticipant.name}
                onChange={(e) => setNewParticipant({...newParticipant, name: e.target.value})}
              />
              <input 
                type="email" 
                placeholder="邮箱" 
                value={newParticipant.email}
                onChange={(e) => setNewParticipant({...newParticipant, email: e.target.value})}
              />
              <button 
                type="button" 
                onClick={addParticipant}
                className="add-btn"
              >
                添加
              </button>
            </div>
          </div>
        </div>
        
        <div className="form-section">
          <h3>高级设置</h3>
          <div className="toggle-options">
            <div className="toggle-option">
              <label>
                <input 
                  type="checkbox" 
                  checked={isRecordingEnabled}
                  onChange={() => setIsRecordingEnabled(!isRecordingEnabled)}
                />
                启用会议录制
              </label>
            </div>
            
            <div className="toggle-option">
              <label>
                <input 
                  type="checkbox" 
                  checked={isTranslationEnabled}
                  onChange={() => setIsTranslationEnabled(!isTranslationEnabled)}
                />
                启用实时多语言转译
              </label>
            </div>
          </div>
        </div>
        
        <div className="form-actions">
          <button type="button" onClick={() => navigate('/meeting')} className="cancel-btn">
            取消
          </button>
          <button type="submit" className="create-btn">
            创建会议
          </button>
        </div>
      </form>
    </div>
  );
};

export default MeetingCreate;
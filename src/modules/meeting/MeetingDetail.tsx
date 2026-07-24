import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import './MeetingDetail.css';

interface Participant {
  id: string;
  name: string;
  email: string;
  status: 'accepted' | 'pending' | 'declined';
}

interface MeetingData {
  id: string;
  title: string;
  date: string;
  startTime: string;
  duration: number;
  description: string;
  status: 'upcoming' | 'ongoing' | 'completed';
  participants: Participant[];
  isRecordingEnabled: boolean;
  isTranslationEnabled: boolean;
}

const MeetingDetail = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [meeting, setMeeting] = useState<MeetingData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'info' | 'participants' | 'notes'>('info');
  const [meetingNotes, setMeetingNotes] = useState('');

  useEffect(() => {
    // 模拟从API获取会议数据
    setTimeout(() => {
      // 这里将来会替换为实际的API调用
      const mockMeeting: MeetingData = {
        id: id || '1',
        title: '产品开发讨论会',
        date: '2023-12-15',
        startTime: '14:00',
        duration: 60,
        description: '1. 项目进展回顾 (15分钟)\n2. 当前挑战与解决方案讨论 (20分钟)\n3. 下一阶段计划制定 (15分钟)\n4. 任务分配与责任确认 (10分钟)',
        status: 'upcoming',
        participants: [
          { id: '1', name: '张三', email: 'zhangsan@example.com', status: 'accepted' },
          { id: '2', name: '李四', email: 'lisi@example.com', status: 'accepted' },
          { id: '3', name: '王五', email: 'wangwu@example.com', status: 'pending' },
          { id: '4', name: '赵六', email: 'zhaoliu@example.com', status: 'declined' },
        ],
        isRecordingEnabled: true,
        isTranslationEnabled: false
      };
      
      setMeeting(mockMeeting);
      setIsLoading(false);
    }, 1000);
  }, [id]);

  const handleJoinMeeting = () => {
    // 这里将来会实现加入会议的逻辑
    alert('加入会议功能即将上线');
  };

  const handleCancelMeeting = () => {
    // 这里将来会实现取消会议的逻辑
    if (window.confirm('确定要取消此会议吗？')) {
      navigate('/meeting');
    }
  };

  const handleSaveNotes = () => {
    // 这里将来会实现保存会议纪要的逻辑
    alert('会议纪要已保存');
  };

  if (isLoading) {
    return <div className="loading">加载中...</div>;
  }

  if (!meeting) {
    return <div className="error-message">未找到会议信息</div>;
  }

  return (
    <div className="meeting-detail-container">
      <div className="meeting-header">
        <h2>{meeting.title}</h2>
        <div className="meeting-status-badge">
          {meeting.status === 'upcoming' && '即将开始'}
          {meeting.status === 'ongoing' && '进行中'}
          {meeting.status === 'completed' && '已结束'}
        </div>
      </div>

      <div className="meeting-actions">
        {meeting.status === 'upcoming' && (
          <>
            <button className="join-btn" onClick={handleJoinMeeting}>加入会议</button>
            <button className="cancel-btn" onClick={handleCancelMeeting}>取消会议</button>
          </>
        )}
        {meeting.status === 'ongoing' && (
          <button className="join-btn urgent" onClick={handleJoinMeeting}>立即加入</button>
        )}
        {meeting.status === 'completed' && (
          <button className="export-btn">导出会议记录</button>
        )}
      </div>

      <div className="meeting-tabs">
        <button 
          className={activeTab === 'info' ? 'active' : ''}
          onClick={() => setActiveTab('info')}
        >
          会议信息
        </button>
        <button 
          className={activeTab === 'participants' ? 'active' : ''}
          onClick={() => setActiveTab('participants')}
        >
          参与者 ({meeting.participants.length})
        </button>
        <button 
          className={activeTab === 'notes' ? 'active' : ''}
          onClick={() => setActiveTab('notes')}
        >
          会议纪要
        </button>
      </div>

      <div className="tab-content">
        {activeTab === 'info' && (
          <div className="meeting-info-tab">
            <div className="info-item">
              <span className="label">日期时间:</span>
              <span>{meeting.date} {meeting.startTime}</span>
            </div>
            <div className="info-item">
              <span className="label">时长:</span>
              <span>{meeting.duration}分钟</span>
            </div>
            <div className="info-item">
              <span className="label">会议议程:</span>
              <pre className="agenda-content">{meeting.description}</pre>
            </div>
            <div className="info-item">
              <span className="label">高级功能:</span>
              <div className="features-list">
                <div className={`feature-item ${meeting.isRecordingEnabled ? 'enabled' : 'disabled'}`}>
                  会议录制: {meeting.isRecordingEnabled ? '已启用' : '未启用'}
                </div>
                <div className={`feature-item ${meeting.isTranslationEnabled ? 'enabled' : 'disabled'}`}>
                  实时转译: {meeting.isTranslationEnabled ? '已启用' : '未启用'}
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'participants' && (
          <div className="participants-tab">
            <div className="participants-list">
              {meeting.participants.map(participant => (
                <div key={participant.id} className="participant-item">
                  <div className="participant-info">
                    <span className="participant-name">{participant.name}</span>
                    <span className="participant-email">{participant.email}</span>
                  </div>
                  <span className={`participant-status ${participant.status}`}>
                    {participant.status === 'accepted' && '已接受'}
                    {participant.status === 'pending' && '待回复'}
                    {participant.status === 'declined' && '已拒绝'}
                  </span>
                </div>
              ))}
            </div>
            {meeting.status === 'upcoming' && (
              <button className="invite-btn">邀请更多参与者</button>
            )}
          </div>
        )}

        {activeTab === 'notes' && (
          <div className="notes-tab">
            {meeting.status === 'completed' ? (
              <>
                <textarea 
                  value={meetingNotes}
                  onChange={(e) => setMeetingNotes(e.target.value)}
                  placeholder="输入会议纪要..."
                  rows={10}
                />
                <div className="notes-actions">
                  <button onClick={handleSaveNotes} className="save-notes-btn">保存纪要</button>
                  <button className="generate-ai-summary-btn">生成AI摘要</button>
                </div>
              </>
            ) : (
              <div className="notes-placeholder">
                <p>会议结束后可以在此记录会议纪要</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default MeetingDetail;
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './MeetingList.css';

interface Meeting {
  id: string;
  title: string;
  startTime: string;
  status: 'upcoming' | 'ongoing' | 'completed';
  participants: number;
}

const MeetingList = () => {
  // 模拟会议数据
  const [meetings, setMeetings] = useState<Meeting[]>([
    {
      id: '1',
      title: '产品开发讨论会',
      startTime: '2023-12-15 14:00',
      status: 'upcoming',
      participants: 8
    },
    {
      id: '2',
      title: '周例会',
      startTime: '2023-12-10 09:30',
      status: 'completed',
      participants: 12
    },
    {
      id: '3',
      title: '项目进度汇报',
      startTime: '2023-12-12 15:00',
      status: 'ongoing',
      participants: 5
    }
  ]);

  // 过滤会议的函数
  const [filter, setFilter] = useState<'all' | 'upcoming' | 'ongoing' | 'completed'>('all');
  
  const filteredMeetings = meetings.filter(meeting => {
    if (filter === 'all') return true;
    return meeting.status === filter;
  });

  return (
    <div className="meeting-list-container">
      <div className="meeting-list-header">
        <h2>我的会议</h2>
        <Link to="/meeting/create" className="create-meeting-btn">创建会议</Link>
      </div>
      
      <div className="meeting-filters">
        <button 
          className={filter === 'all' ? 'active' : ''}
          onClick={() => setFilter('all')}
        >
          全部
        </button>
        <button 
          className={filter === 'upcoming' ? 'active' : ''}
          onClick={() => setFilter('upcoming')}
        >
          即将开始
        </button>
        <button 
          className={filter === 'ongoing' ? 'active' : ''}
          onClick={() => setFilter('ongoing')}
        >
          进行中
        </button>
        <button 
          className={filter === 'completed' ? 'active' : ''}
          onClick={() => setFilter('completed')}
        >
          已结束
        </button>
      </div>
      
      <div className="meeting-list">
        {filteredMeetings.length > 0 ? (
          filteredMeetings.map(meeting => (
            <div key={meeting.id} className={`meeting-card ${meeting.status}`}>
              <div className="meeting-info">
                <h3>{meeting.title}</h3>
                <p className="meeting-time">{meeting.startTime}</p>
                <p className="meeting-participants">参与人数: {meeting.participants}</p>
                <span className="meeting-status">
                  {meeting.status === 'upcoming' && '即将开始'}
                  {meeting.status === 'ongoing' && '进行中'}
                  {meeting.status === 'completed' && '已结束'}
                </span>
              </div>
              <div className="meeting-actions">
                <Link to={`/meeting/detail/${meeting.id}`} className="view-btn">查看详情</Link>
                {meeting.status === 'upcoming' && (
                  <button className="join-btn">加入会议</button>
                )}
                {meeting.status === 'ongoing' && (
                  <button className="join-btn urgent">立即加入</button>
                )}
                {meeting.status === 'completed' && (
                  <button className="summary-btn">查看纪要</button>
                )}
              </div>
            </div>
          ))
        ) : (
          <div className="no-meetings">
            <p>没有找到符合条件的会议</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default MeetingList;
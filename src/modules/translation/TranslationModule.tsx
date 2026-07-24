import React, { useState } from 'react';
import './TranslationModule.css';

interface TranslationRecord {
  id: string;
  meetingTitle: string;
  originalLanguage: string;
  targetLanguage: string;
  timestamp: string;
  duration: number;
}

const TranslationModule = () => {
  // 模拟转译记录数据
  const [records, setRecords] = useState<TranslationRecord[]>([
    {
      id: '1',
      meetingTitle: '产品开发讨论会',
      originalLanguage: '中文',
      targetLanguage: '英语',
      timestamp: '2023-12-10 15:30',
      duration: 60
    },
    {
      id: '2',
      meetingTitle: '国际客户会议',
      originalLanguage: '英语',
      targetLanguage: '中文',
      timestamp: '2023-12-05 10:15',
      duration: 45
    },
    {
      id: '3',
      meetingTitle: '技术交流会',
      originalLanguage: '中文',
      targetLanguage: '日语',
      timestamp: '2023-12-12 16:45',
      duration: 90
    }
  ]);

  const [activeTab, setActiveTab] = useState<'history' | 'settings'>('history');
  const [selectedLanguages, setSelectedLanguages] = useState<string[]>(['英语', '日语', '韩语']);
  const [availableLanguages] = useState<string[]>(['英语', '日语', '韩语', '法语', '德语', '西班牙语', '俄语']);

  // 切换语言选择
  const toggleLanguage = (language: string) => {
    if (selectedLanguages.includes(language)) {
      setSelectedLanguages(selectedLanguages.filter(lang => lang !== language));
    } else {
      setSelectedLanguages([...selectedLanguages, language]);
    }
  };

  // 查看转译记录详情
  const viewTranslationDetail = (id: string) => {
    // 这里将来会实现查看转译记录详情的功能
    alert(`查看转译记录详情功能即将上线，记录ID: ${id}`);
  };

  return (
    <div className="translation-container">
      <div className="translation-header">
        <h2>多语言处理</h2>
        <p className="translation-description">
          实时转译会议内容，支持多种语言，提高国际会议的沟通效率。
        </p>
      </div>

      <div className="translation-tabs">
        <button 
          className={activeTab === 'history' ? 'active' : ''}
          onClick={() => setActiveTab('history')}
        >
          转译记录
        </button>
        <button 
          className={activeTab === 'settings' ? 'active' : ''}
          onClick={() => setActiveTab('settings')}
        >
          语言设置
        </button>
      </div>

      <div className="tab-content">
        {activeTab === 'history' && (
          <div className="history-tab">
            {records.length > 0 ? (
              <div className="records-list">
                {records.map(record => (
                  <div key={record.id} className="record-item">
                    <div className="record-info">
                      <h3>{record.meetingTitle}</h3>
                      <p className="record-time">转译时间: {record.timestamp}</p>
                      <p className="record-languages">
                        {record.originalLanguage} → {record.targetLanguage}
                      </p>
                      <p className="record-duration">时长: {record.duration}分钟</p>
                    </div>
                    <div className="record-actions">
                      <button 
                        className="view-btn"
                        onClick={() => viewTranslationDetail(record.id)}
                      >
                        查看详情
                      </button>
                      <button className="download-btn">
                        下载转译文本
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="no-records">
                <p>暂无转译记录</p>
              </div>
            )}
          </div>
        )}

        {activeTab === 'settings' && (
          <div className="settings-tab">
            <div className="language-settings">
              <h3>转译语言设置</h3>
              <p>选择您需要的转译语言（原语言默认为中文）</p>
              
              <div className="language-options">
                {availableLanguages.map(language => (
                  <div key={language} className="language-option">
                    <label>
                      <input 
                        type="checkbox" 
                        checked={selectedLanguages.includes(language)}
                        onChange={() => toggleLanguage(language)}
                      />
                      {language}
                    </label>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="translation-quality">
              <h3>转译质量设置</h3>
              <div className="quality-option">
                <label>
                  <input type="radio" name="quality" value="standard" defaultChecked />
                  标准质量（适合一般会议）
                </label>
              </div>
              <div className="quality-option">
                <label>
                  <input type="radio" name="quality" value="high" />
                  高质量（适合正式场合，消耗更多资源）
                </label>
              </div>
            </div>
            
            <div className="auto-translation">
              <h3>自动转译设置</h3>
              <div className="auto-option">
                <label>
                  <input type="checkbox" defaultChecked />
                  会议开始时自动启用转译
                </label>
              </div>
              <div className="auto-option">
                <label>
                  <input type="checkbox" defaultChecked />
                  自动保存转译记录
                </label>
              </div>
            </div>
            
            <button className="save-settings-btn">
              保存设置
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default TranslationModule;
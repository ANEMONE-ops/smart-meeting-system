import React, { useState } from 'react';
import './BlockchainNotarization.css';

interface NotarizedRecord {
  id: string;
  meetingTitle: string;
  timestamp: string;
  hash: string;
  status: 'pending' | 'completed' | 'failed';
}

const BlockchainNotarization = () => {
  // 模拟存证记录数据
  const [records, setRecords] = useState<NotarizedRecord[]>([
    {
      id: '1',
      meetingTitle: '产品开发讨论会',
      timestamp: '2023-12-10 15:30',
      hash: '0x8f7d8b6c5a4e3d2c1b0a9f8e7d6c5b4a3f2e1d0c',
      status: 'completed'
    },
    {
      id: '2',
      meetingTitle: '周例会',
      timestamp: '2023-12-05 10:15',
      hash: '0x1a2b3c4d5e6f7g8h9i0j1k2l3m4n5o6p7q8r9s',
      status: 'completed'
    },
    {
      id: '3',
      meetingTitle: '项目进度汇报',
      timestamp: '2023-12-12 16:45',
      hash: '0x9s8r7q6p5o4n3m2l1k0j9i8h7g6f5e4d3c2b1a',
      status: 'pending'
    }
  ]);

  const [activeTab, setActiveTab] = useState<'records' | 'verify'>('records');
  const [verifyHash, setVerifyHash] = useState('');
  const [verifyResult, setVerifyResult] = useState<'success' | 'failed' | null>(null);

  // 验证存证
  const handleVerify = () => {
    if (!verifyHash) {
      alert('请输入有效的存证哈希值');
      return;
    }

    // 模拟验证过程
    setTimeout(() => {
      // 这里将来会实现实际的区块链验证逻辑
      const isValid = records.some(record => record.hash === verifyHash);
      setVerifyResult(isValid ? 'success' : 'failed');
    }, 1000);
  };

  // 下载证书
  const handleDownloadCertificate = (id: string) => {
    // 这里将来会实现实际的证书下载逻辑
    alert(`证书下载功能即将上线，记录ID: ${id}`);
  };

  return (
    <div className="blockchain-container">
      <div className="blockchain-header">
        <h2>区块链存证</h2>
        <p className="blockchain-description">
          使用区块链技术为您的会议记录提供不可篡改的存证服务，确保会议内容的真实性和完整性。
        </p>
      </div>

      <div className="blockchain-tabs">
        <button 
          className={activeTab === 'records' ? 'active' : ''}
          onClick={() => setActiveTab('records')}
        >
          存证记录
        </button>
        <button 
          className={activeTab === 'verify' ? 'active' : ''}
          onClick={() => setActiveTab('verify')}
        >
          验证存证
        </button>
      </div>

      <div className="tab-content">
        {activeTab === 'records' && (
          <div className="records-tab">
            {records.length > 0 ? (
              <div className="records-list">
                {records.map(record => (
                  <div key={record.id} className="record-item">
                    <div className="record-info">
                      <h3>{record.meetingTitle}</h3>
                      <p className="record-time">存证时间: {record.timestamp}</p>
                      <p className="record-hash">存证哈希: {record.hash}</p>
                      <span className={`record-status ${record.status}`}>
                        {record.status === 'pending' && '处理中'}
                        {record.status === 'completed' && '已完成'}
                        {record.status === 'failed' && '失败'}
                      </span>
                    </div>
                    <div className="record-actions">
                      {record.status === 'completed' && (
                        <button 
                          className="download-btn"
                          onClick={() => handleDownloadCertificate(record.id)}
                        >
                          下载证书
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="no-records">
                <p>暂无存证记录</p>
              </div>
            )}
          </div>
        )}

        {activeTab === 'verify' && (
          <div className="verify-tab">
            <div className="verify-form">
              <h3>验证存证真实性</h3>
              <p>输入存证哈希值，验证会议记录的真实性和完整性</p>
              
              <div className="form-group">
                <input 
                  type="text" 
                  value={verifyHash}
                  onChange={(e) => setVerifyHash(e.target.value)}
                  placeholder="输入存证哈希值"
                />
                <button 
                  onClick={handleVerify}
                  className="verify-btn"
                >
                  验证
                </button>
              </div>
              
              {verifyResult !== null && (
                <div className={`verify-result ${verifyResult}`}>
                  {verifyResult === 'success' ? (
                    <>
                      <span className="success-icon">✓</span>
                      <p>验证成功！此存证记录有效且未被篡改。</p>
                    </>
                  ) : (
                    <>
                      <span className="failed-icon">✗</span>
                      <p>验证失败！未找到此存证记录或记录已被篡改。</p>
                    </>
                  )}
                </div>
              )}
            </div>
            
            <div className="verify-info">
              <h3>关于区块链存证</h3>
              <p>
                我们使用先进的区块链技术，为每次会议生成唯一的哈希值，并将其记录在区块链上，
                确保会议内容不可篡改，为重要会议提供可信的电子证据。
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default BlockchainNotarization;
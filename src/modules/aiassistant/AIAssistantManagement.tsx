import React, { useState, useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import * as echarts from 'echarts';
import './AIAssistantManagement.css';

// AI助手主页组件
const AIAssistantHome = () => {
  const [activeTab, setActiveTab] = useState('agenda');
  const [dailyChartInstance, setDailyChartInstance] = useState(null);
  const [weeklyChartInstance, setWeeklyChartInstance] = useState(null);

  useEffect(() => {
    if (activeTab === 'reminders') {
      // 初始化折线图
      const dailyChartDom = document.getElementById('dailyFocusChart');
      if (dailyChartDom) {
        const dailyChart = echarts.init(dailyChartDom);
        setDailyChartInstance(dailyChart);
        const dailyOption = {
          title: {
            text: '日专注度趋势',
            left: 'center'
          },
          tooltip: {
            trigger: 'axis'
          },
          legend: {
            data: ['高专注度', '中等专注度', '低专注度'],
            bottom: 0
          },
          xAxis: {
            type: 'category',
            data: ['8:00', '9:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00']
          },
          yAxis: {
            type: 'value',
            name: '专注度',
            max: 100
          },
          series: [
            {
              name: '高专注度',
              type: 'line',
              data: [30, 85, 90, 80, 40, 50, 75, 85, 70, 45],
              itemStyle: { color: 'rgb(169,213,165)' }
            },
            {
              name: '中等专注度',
              type: 'line',
              data: [45, 65, 70, 60, 50, 60, 65, 60, 55, 40],
              itemStyle: { color: 'rgb(156,190,219)' }
            },
            {
              name: '低专注度',
              type: 'line',
              data: [25, 35, 40, 30, 20, 30, 35, 30, 25, 20],
              itemStyle: { color: 'rgb(240,143,146)' }
            }
          ]
        };
        dailyChart.setOption(dailyOption);
      }

      // 初始化柱状图
      const weeklyChartDom = document.getElementById('weeklyFocusChart');
      if (weeklyChartDom) {
        const weeklyChart = echarts.init(weeklyChartDom);
        setWeeklyChartInstance(weeklyChart);
        const weeklyOption = {
          title: {
            text: '周专注度分布',
            left: 'center'
          },
          tooltip: {
            trigger: 'axis',
            axisPointer: {
              type: 'shadow'
            }
          },
          legend: {
            data: ['高专注度', '中等专注度', '低专注度'],
            bottom: 0
          },
          xAxis: {
            type: 'category',
            data: ['周一', '周二', '周三', '周四', '周五']
          },
          yAxis: {
            type: 'value',
            name: '时长(小时)'
          },
          series: [
            {
              name: '高专注度',
              type: 'bar',
              stack: 'total',
              data: [3, 4, 3.5, 4.5, 3],
              itemStyle: { color: 'rgb(169,213,165)' }
            },
            {
              name: '中等专注度',
              type: 'bar',
              stack: 'total',
              data: [2, 1.5, 2, 1, 2.5],
              itemStyle: { color: 'rgb(156,190,219)' }
            },
            {
              name: '低专注度',
              type: 'bar',
              stack: 'total',
              data: [1, 0.5, 0.5, 0.5, 0.5],
              itemStyle: { color: 'rgb(240,143,146)' }
            }
          ]
        };
        weeklyChart.setOption(weeklyOption);
      }

      // 窗口大小改变时重绘图表
      const handleResize = () => {
        dailyChartInstance?.resize();
        weeklyChartInstance?.resize();
      };

      window.addEventListener('resize', handleResize);
      return () => {
        window.removeEventListener('resize', handleResize);
        // 清理图表实例
        dailyChartInstance?.dispose();
        weeklyChartInstance?.dispose();
      };
    }
  }, [activeTab, dailyChartInstance, weeklyChartInstance]);

  return (
    <div className="ai-assistant-container">
      <div className="ai-assistant-header">
        <h2>AI驱动的个性化会议助手</h2>
        <button className="settings-btn">设置偏好</button>
      </div>

      <div className="ai-assistant-tabs">
        <button 
          className={activeTab === 'agenda' ? 'active' : ''}
          onClick={() => setActiveTab('agenda')}
        >
          议程智能优化
        </button>
        <button 
          className={activeTab === 'participants' ? 'active' : ''}
          onClick={() => setActiveTab('participants')}
        >
          参会者行为预测
        </button>
        <button 
          className={activeTab === 'reminders' ? 'active' : ''}
          onClick={() => setActiveTab('reminders')}
        >
          个性化提醒
        </button>
      </div>

      <div className="tab-content">
        {activeTab === 'agenda' && (
          <div className="agenda-tab">
            <div className="ai-insights-card">
              <div className="insights-header">
                <h3>AI分析洞察</h3>
                <span className="insights-badge">基于您的历史会议数据</span>
              </div>
              <div className="insights-content">
                <div className="insight-item">
                  <div className="insight-icon">📊</div>
                  <div className="insight-text">
                    <p>您的技术讨论环节平均超时15分钟，建议将此议题时长从30分钟调整至45分钟。</p>
                  </div>
                </div>
                <div className="insight-item">
                  <div className="insight-icon">⏱️</div>
                  <div className="insight-text">
                    <p>项目进度汇报通常在5分钟内完成，可以缩短分配时间。</p>
                  </div>
                </div>
                <div className="insight-item">
                  <div className="insight-icon">👥</div>
                  <div className="insight-text">
                    <p>团队成员在下午的会议参与度更高，建议将重要议题安排在13:00-15:00。</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="agenda-optimizer">
              <h3>议程优化助手</h3>
              <div className="voice-command-section">
                <div className="voice-input">
                  <input type="text" placeholder="输入或说出您的指令，如：将技术讨论提前到第二位" />
                  <button className="voice-btn">🎤</button>
                </div>
                <button className="apply-btn">应用更改</button>
              </div>
              
              <div className="optimized-agenda">
                <h4>优化后的议程</h4>
                <div className="agenda-items">
                  <div className="agenda-item">
                    <div className="time-slot">10:00 - 10:10</div>
                    <div className="agenda-content">
                      <h5>开场介绍</h5>
                      <p>项目背景与会议目标</p>
                    </div>
                    <div className="time-indicator optimal">最佳</div>
                  </div>
                  
                  <div className="agenda-item">
                    <div className="time-slot">10:10 - 10:55</div>
                    <div className="agenda-content">
                      <h5>技术方案讨论</h5>
                      <p>架构设计与技术选型</p>
                    </div>
                    <div className="time-indicator adjusted">已调整</div>
                  </div>
                  
                  <div className="agenda-item">
                    <div className="time-slot">10:55 - 11:10</div>
                    <div className="agenda-content">
                      <h5>资源分配</h5>
                      <p>人力与时间规划</p>
                    </div>
                    <div className="time-indicator"></div>
                  </div>
                  
                  <div className="agenda-item">
                    <div className="time-slot">11:10 - 11:25</div>
                    <div className="agenda-content">
                      <h5>风险评估</h5>
                      <p>潜在问题与应对策略</p>
                    </div>
                    <div className="time-indicator"></div>
                  </div>
                  
                  <div className="agenda-item">
                    <div className="time-slot">11:25 - 11:30</div>
                    <div className="agenda-content">
                      <h5>总结与下一步</h5>
                      <p>任务分配与后续安排</p>
                    </div>
                    <div className="time-indicator"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'participants' && (
          <div className="participants-tab">
            <div className="participants-analysis">
              <h3>参会者行为预测</h3>
              <p className="analysis-description">基于历史会议数据与协作工具（如Slack、邮件）的交互分析</p>
              
              <div className="participants-list">
                <div className="participant-card">
                  <div className="participant-avatar">ZL</div>
                  <div className="participant-info">
                    <h4>张力 <span className="role-badge">产品经理</span></h4>
                    <div className="prediction-items">
                      <div className="prediction-item">
                        <span className="prediction-label">关注点:</span>
                        <span className="prediction-value">用户体验、功能优先级</span>
                      </div>
                      <div className="prediction-item">
                        <span className="prediction-label">可能提问:</span>
                        <span className="prediction-value">"这个功能如何提升用户转化率?"</span>
                      </div>
                      <div className="prediction-item">
                        <span className="prediction-label">最近工作:</span>
                        <span className="prediction-value">正在进行用户调研，关注竞品分析</span>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="participant-card">
                  <div className="participant-avatar">WM</div>
                  <div className="participant-info">
                    <h4>王明 <span className="role-badge">技术负责人</span></h4>
                    <div className="prediction-items">
                      <div className="prediction-item">
                        <span className="prediction-label">关注点:</span>
                        <span className="prediction-value">技术可行性、开发周期</span>
                      </div>
                      <div className="prediction-item">
                        <span className="prediction-label">可能提问:</span>
                        <span className="prediction-value">"这个方案的性能瓶颈在哪里?"</span>
                      </div>
                      <div className="prediction-item">
                        <span className="prediction-label">最近工作:</span>
                        <span className="prediction-value">正在解决系统架构问题，评估新技术</span>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="participant-card">
                  <div className="participant-avatar">LY</div>
                  <div className="participant-info">
                    <h4>李阳 <span className="role-badge">UI设计师</span></h4>
                    <div className="prediction-items">
                      <div className="prediction-item">
                        <span className="prediction-label">关注点:</span>
                        <span className="prediction-value">界面设计、用户交互</span>
                      </div>
                      <div className="prediction-item">
                        <span className="prediction-label">可能提问:</span>
                        <span className="prediction-value">"这个交互流程是否符合设计规范?"</span>
                      </div>
                      <div className="prediction-item">
                        <span className="prediction-label">最近工作:</span>
                        <span className="prediction-value">完成了新版设计稿，正在进行用户测试</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="discussion-summary">
              <h3>预生成讨论要点</h3>
              <div className="summary-content">
                <div className="summary-item">
                  <h4>技术方案讨论</h4>
                  <ul>
                    <li>基于王明最近的架构工作，可能需要讨论系统扩展性问题</li>
                    <li>李阳的UI设计与后端实现的兼容性需要确认</li>
                    <li>张力关注的用户转化与技术方案的平衡点</li>
                  </ul>
                </div>
                <div className="summary-item">
                  <h4>资源分配</h4>
                  <ul>
                    <li>考虑到王明团队当前的工作负载，可能需要调整开发时间线</li>
                    <li>李阳的设计资源是否足够支持新增需求</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'reminders' && (
          <div className="reminders-tab">
            <div className="focus-analysis">
              <h3>专注度分析</h3>
              <div className="focus-chart">
                <div id="dailyFocusChart" style={{ height: '300px', marginBottom: '20px' }}></div>
                <div id="weeklyFocusChart" style={{ height: '300px', marginBottom: '20px' }}></div>
                <div className="chart-legend">
                  <div className="legend-item">
                    <span className="color-dot high"></span>
                    <span>高专注度</span>
                  </div>
                  <div className="legend-item">
                    <span className="color-dot medium"></span>
                    <span>中等专注度</span>
                  </div>
                  <div className="legend-item">
                    <span className="color-dot low"></span>
                    <span>低专注度</span>
                  </div>
                </div>
              </div>
              <div className="focus-insights">
                <div className="insight-card">
                  <h4>最佳会议时段</h4>
                  <p>根据您的历史数据，以下时段您的专注度最高：</p>
                  <ul>
                    <li>周一至周三: 9:00 - 11:30</li>
                    <li>周四至周五: 14:00 - 16:30</li>
                  </ul>
                </div>
                <div className="insight-card">
                  <h4>建议会议时长</h4>
                  <p>您在以下会议时长内保持最高效率：</p>
                  <ul>
                    <li>决策会议: 30分钟以内</li>
                    <li>创意讨论: 45-60分钟</li>
                    <li>项目评审: 分段进行，每段不超过40分钟</li>
                  </ul>
                </div>
              </div>
            </div>
            
            <div className="personalized-reminders">
              <h3>个性化提醒设置</h3>
              <div className="reminder-settings">
                <div className="setting-item">
                  <div className="setting-header">
                    <h4>会议准备提醒</h4>
                    <label className="switch">
                      <input type="checkbox" checked />
                      <span className="slider"></span>
                    </label>
                  </div>
                  <p>在您的高专注时段前发送会议准备提醒</p>
                  <select>
                    <option>提前15分钟</option>
                    <option>提前30分钟</option>
                    <option>提前1小时</option>
                  </select>
                </div>
                
                <div className="setting-item">
                  <div className="setting-header">
                    <h4>会议效率提示</h4>
                    <label className="switch">
                      <input type="checkbox" checked />
                      <span className="slider"></span>
                    </label>
                  </div>
                  <p>当会议超出预定时间时发送提醒</p>
                  <select>
                    <option>超出5分钟提醒</option>
                    <option>超出10分钟提醒</option>
                    <option>超出15分钟提醒</option>
                  </select>
                </div>
                
                <div className="setting-item">
                  <div className="setting-header">
                    <h4>休息提醒</h4>
                    <label className="switch">
                      <input type="checkbox" checked />
                      <span className="slider"></span>
                    </label>
                  </div>
                  <p>在连续会议之间提醒您休息</p>
                  <select>
                    <option>建议休息5分钟</option>
                    <option>建议休息10分钟</option>
                    <option>建议休息15分钟</option>
                  </select>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

// AI助手管理主组件
const AIAssistantManagement = () => {
  return (
    <div className="ai-assistant-management-container">
      <Routes>
        <Route path="/" element={<AIAssistantHome />} />
        {/* 可以添加更多路由，如设置页面等 */}
      </Routes>
    </div>
  );
};

export default AIAssistantManagement;
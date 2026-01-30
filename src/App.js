import React, { useState } from 'react';
import { 
  Activity, 
  Heart, 
  Flame, 
  Footprints, 
  Moon, 
  Droplets,
  TrendingUp,
  Award,
  Calendar,
  User,
  Home,
  BarChart3,
  Settings
} from 'lucide-react';

// 健康数据卡片组件
const HealthCard = ({ icon: Icon, title, value, unit, color, bgColor, progress }) => (
  <div className={`${bgColor} rounded-2xl p-5 shadow-sm hover:shadow-md transition-shadow`}>
    <div className="flex items-center justify-between mb-3">
      <div className={`${color} p-2 rounded-xl bg-white/80`}>
        <Icon size={24} />
      </div>
      {progress && (
        <span className="text-xs font-medium text-gray-500">{progress}%</span>
      )}
    </div>
    <p className="text-gray-600 text-sm mb-1">{title}</p>
    <div className="flex items-baseline gap-1">
      <span className="text-2xl font-bold text-gray-800">{value}</span>
      <span className="text-gray-500 text-sm">{unit}</span>
    </div>
    {progress && (
      <div className="mt-3 h-2 bg-white/60 rounded-full overflow-hidden">
        <div 
          className={`h-full rounded-full ${color.replace('text-', 'bg-')}`}
          style={{ width: `${Math.min(progress, 100)}%` }}
        />
      </div>
    )}
  </div>
);

// 运动记录项组件
const ActivityItem = ({ type, duration, calories, time, icon: Icon }) => (
  <div className="flex items-center gap-4 p-4 bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow">
    <div className="p-3 bg-emerald-100 rounded-xl">
      <Icon size={24} className="text-emerald-600" />
    </div>
    <div className="flex-1">
      <h4 className="font-semibold text-gray-800">{type}</h4>
      <p className="text-sm text-gray-500">{time}</p>
    </div>
    <div className="text-right">
      <p className="font-semibold text-gray-800">{duration}</p>
      <p className="text-sm text-orange-500">{calories} 千卡</p>
    </div>
  </div>
);

// 周统计图表组件
const WeeklyChart = ({ data }) => (
  <div className="bg-white rounded-2xl p-5 shadow-sm">
    <div className="flex items-center justify-between mb-4">
      <h3 className="font-bold text-gray-800">本周运动统计</h3>
      <TrendingUp size={20} className="text-emerald-500" />
    </div>
    <div className="flex items-end justify-between gap-2 h-32">
      {data.map((item, index) => (
        <div key={index} className="flex-1 flex flex-col items-center gap-2">
          <div 
            className="w-full bg-gradient-to-t from-emerald-500 to-emerald-400 rounded-t-lg transition-all hover:from-emerald-600 hover:to-emerald-500"
            style={{ height: `${(item.value / 10000) * 100}%`, minHeight: '8px' }}
          />
          <span className="text-xs text-gray-500">{item.day}</span>
        </div>
      ))}
    </div>
  </div>
);

// 成就徽章组件
const AchievementBadge = ({ title, description, unlocked }) => (
  <div className={`p-4 rounded-xl border-2 ${unlocked ? 'border-yellow-400 bg-yellow-50' : 'border-gray-200 bg-gray-50'}`}>
    <div className="flex items-center gap-3">
      <div className={`p-2 rounded-full ${unlocked ? 'bg-yellow-400' : 'bg-gray-300'}`}>
        <Award size={20} className={unlocked ? 'text-white' : 'text-gray-500'} />
      </div>
      <div>
        <h4 className={`font-semibold ${unlocked ? 'text-gray-800' : 'text-gray-400'}`}>{title}</h4>
        <p className={`text-xs ${unlocked ? 'text-gray-600' : 'text-gray-400'}`}>{description}</p>
      </div>
    </div>
  </div>
);

// 主应用组件
function App() {
  const [activeTab, setActiveTab] = useState('home');

  // 模拟健康数据
  const healthData = {
    steps: 8432,
    stepsGoal: 10000,
    heartRate: 72,
    calories: 1850,
    caloriesGoal: 2200,
    sleep: 7.5,
    water: 6,
    waterGoal: 8
  };

  // 周步数数据
  const weeklyData = [
    { day: '一', value: 6500 },
    { day: '二', value: 8200 },
    { day: '三', value: 7800 },
    { day: '四', value: 9100 },
    { day: '五', value: 8432 },
    { day: '六', value: 5200 },
    { day: '日', value: 4800 }
  ];

  // 今日运动记录
  const todayActivities = [
    { type: '晨跑', duration: '30分钟', calories: 280, time: '07:30', icon: Activity },
    { type: '健身房训练', duration: '45分钟', calories: 350, time: '18:00', icon: Flame },
    { type: '散步', duration: '20分钟', calories: 85, time: '20:30', icon: Footprints }
  ];

  // 成就列表
  const achievements = [
    { title: '运动达人', description: '连续7天完成运动目标', unlocked: true },
    { title: '早起鸟儿', description: '早晨6点前开始运动', unlocked: true },
    { title: '马拉松新手', description: '累计跑步42.195公里', unlocked: false }
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'home':
        return (
          <div className="space-y-6">
            {/* 欢迎区域 */}
            <div className="bg-gradient-to-r from-emerald-500 to-teal-500 rounded-2xl p-6 text-white">
              <p className="text-emerald-100 text-sm">今日目标进度</p>
              <h2 className="text-2xl font-bold mt-1">继续加油! 💪</h2>
              <div className="mt-4 flex items-center gap-4">
                <div className="flex-1 h-3 bg-white/30 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-white rounded-full"
                    style={{ width: `${(healthData.steps / healthData.stepsGoal) * 100}%` }}
                  />
                </div>
                <span className="font-semibold">{Math.round((healthData.steps / healthData.stepsGoal) * 100)}%</span>
              </div>
            </div>

            {/* 健康数据卡片 */}
            <div className="grid grid-cols-2 gap-4">
              <HealthCard
                icon={Footprints}
                title="今日步数"
                value={healthData.steps.toLocaleString()}
                unit="步"
                color="text-emerald-500"
                bgColor="bg-emerald-50"
                progress={Math.round((healthData.steps / healthData.stepsGoal) * 100)}
              />
              <HealthCard
                icon={Heart}
                title="心率"
                value={healthData.heartRate}
                unit="bpm"
                color="text-red-500"
                bgColor="bg-red-50"
              />
              <HealthCard
                icon={Flame}
                title="消耗热量"
                value={healthData.calories}
                unit="千卡"
                color="text-orange-500"
                bgColor="bg-orange-50"
                progress={Math.round((healthData.calories / healthData.caloriesGoal) * 100)}
              />
              <HealthCard
                icon={Moon}
                title="睡眠时长"
                value={healthData.sleep}
                unit="小时"
                color="text-indigo-500"
                bgColor="bg-indigo-50"
              />
            </div>

            {/* 饮水提醒 */}
            <div className="bg-blue-50 rounded-2xl p-5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-blue-500 rounded-xl">
                    <Droplets size={24} className="text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-800">饮水量</h3>
                    <p className="text-sm text-gray-500">{healthData.water} / {healthData.waterGoal} 杯</p>
                  </div>
                </div>
                <button className="px-4 py-2 bg-blue-500 text-white rounded-xl text-sm font-medium hover:bg-blue-600 transition-colors">
                  +1 杯
                </button>
              </div>
              <div className="mt-4 flex gap-2">
                {Array.from({ length: healthData.waterGoal }).map((_, i) => (
                  <div
                    key={i}
                    className={`flex-1 h-3 rounded-full ${i < healthData.water ? 'bg-blue-500' : 'bg-blue-200'}`}
                  />
                ))}
              </div>
            </div>
          </div>
        );

      case 'activity':
        return (
          <div className="space-y-6">
            <WeeklyChart data={weeklyData} />
            
            <div>
              <h3 className="font-bold text-gray-800 mb-4">今日运动</h3>
              <div className="space-y-3">
                {todayActivities.map((activity, index) => (
                  <ActivityItem key={index} {...activity} />
                ))}
              </div>
            </div>

            <button className="w-full py-4 bg-gradient-to-r from-emerald-500 to-teal-500 text-white rounded-2xl font-semibold hover:shadow-lg transition-shadow">
              + 记录新运动
            </button>
          </div>
        );

      case 'stats':
        return (
          <div className="space-y-6">
            <div className="bg-white rounded-2xl p-5 shadow-sm">
              <h3 className="font-bold text-gray-800 mb-4">健康概览</h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center p-4 bg-gray-50 rounded-xl">
                  <p className="text-3xl font-bold text-emerald-500">156</p>
                  <p className="text-sm text-gray-500 mt-1">本月运动次数</p>
                </div>
                <div className="text-center p-4 bg-gray-50 rounded-xl">
                  <p className="text-3xl font-bold text-orange-500">42.5k</p>
                  <p className="text-sm text-gray-500 mt-1">消耗总热量</p>
                </div>
                <div className="text-center p-4 bg-gray-50 rounded-xl">
                  <p className="text-3xl font-bold text-blue-500">89.2</p>
                  <p className="text-sm text-gray-500 mt-1">公里总里程</p>
                </div>
                <div className="text-center p-4 bg-gray-50 rounded-xl">
                  <p className="text-3xl font-bold text-indigo-500">7.2h</p>
                  <p className="text-sm text-gray-500 mt-1">平均睡眠</p>
                </div>
              </div>
            </div>

            <div>
              <h3 className="font-bold text-gray-800 mb-4">成就徽章</h3>
              <div className="space-y-3">
                {achievements.map((achievement, index) => (
                  <AchievementBadge key={index} {...achievement} />
                ))}
              </div>
            </div>
          </div>
        );

      case 'profile':
        return (
          <div className="space-y-6">
            <div className="bg-white rounded-2xl p-6 shadow-sm text-center">
              <div className="w-24 h-24 bg-gradient-to-br from-emerald-400 to-teal-500 rounded-full mx-auto flex items-center justify-center">
                <User size={48} className="text-white" />
              </div>
              <h2 className="mt-4 text-xl font-bold text-gray-800">健康用户</h2>
              <p className="text-gray-500">坚持运动第 30 天</p>
              <div className="mt-4 flex justify-center gap-6">
                <div className="text-center">
                  <p className="text-2xl font-bold text-emerald-500">12</p>
                  <p className="text-xs text-gray-500">成就</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-bold text-orange-500">89.2</p>
                  <p className="text-xs text-gray-500">公里</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-bold text-blue-500">30</p>
                  <p className="text-xs text-gray-500">天数</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
              <div className="p-4 border-b border-gray-100 flex items-center gap-3 hover:bg-gray-50 cursor-pointer">
                <Calendar size={20} className="text-gray-400" />
                <span className="text-gray-800">运动历史</span>
              </div>
              <div className="p-4 border-b border-gray-100 flex items-center gap-3 hover:bg-gray-50 cursor-pointer">
                <Award size={20} className="text-gray-400" />
                <span className="text-gray-800">我的成就</span>
              </div>
              <div className="p-4 flex items-center gap-3 hover:bg-gray-50 cursor-pointer">
                <Settings size={20} className="text-gray-400" />
                <span className="text-gray-800">设置</span>
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-24">
      {/* 顶部导航 */}
      <header className="bg-white px-6 py-4 shadow-sm sticky top-0 z-10">
        <div className="max-w-lg mx-auto flex items-center justify-between">
          <div>
            <p className="text-gray-500 text-sm">今天是</p>
            <h1 className="text-xl font-bold text-gray-800">
              {new Date().toLocaleDateString('zh-CN', { month: 'long', day: 'numeric', weekday: 'long' })}
            </h1>
          </div>
          <div className="w-10 h-10 bg-emerald-500 rounded-full flex items-center justify-center">
            <Activity size={20} className="text-white" />
          </div>
        </div>
      </header>

      {/* 主内容区 */}
      <main className="max-w-lg mx-auto px-6 py-6">
        {renderContent()}
      </main>

      {/* 底部导航 */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 px-6 py-3">
        <div className="max-w-lg mx-auto flex justify-around">
          {[
            { id: 'home', icon: Home, label: '首页' },
            { id: 'activity', icon: Activity, label: '运动' },
            { id: 'stats', icon: BarChart3, label: '统计' },
            { id: 'profile', icon: User, label: '我的' }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex flex-col items-center gap-1 px-4 py-2 rounded-xl transition-colors ${
                activeTab === tab.id 
                  ? 'text-emerald-500' 
                  : 'text-gray-400 hover:text-gray-600'
              }`}
            >
              <tab.icon size={24} />
              <span className="text-xs font-medium">{tab.label}</span>
            </button>
          ))}
        </div>
      </nav>
    </div>
  );
}

export default App;

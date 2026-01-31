"use client"

import { useState } from 'react'
import { Clock, MessageCircle, Send, Calendar } from 'lucide-react'

type TabType = 'schedule' | 'reply' | 'auto'

export default function Operations() {
  const [activeTab, setActiveTab] = useState<TabType>('schedule')
  const [selectedTime, setSelectedTime] = useState('20:00')
  const [selectedPlatforms, setSelectedPlatforms] = useState<string[]>(['douyin'])

  const tabs = [
    { id: 'schedule', label: '定时发布', icon: Clock },
    { id: 'reply', label: '评论回复', icon: MessageCircle },
    { id: 'auto', label: '私信应答', icon: Send },
  ]

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-gray-900">运营提效</h1>
        <p className="text-sm text-gray-500 mt-1">自动化运营工具，提升工作效率</p>
      </div>

      {/* 标签页 */}
      <div className="bg-surface rounded-xl p-2 shadow-sm flex gap-2">
        {tabs.map((tab) => {
          const Icon = tab.icon
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as TabType)}
              className={`flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 ${
                activeTab === tab.id
                  ? 'bg-primary text-white'
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              <Icon size={18} />
              <span>{tab.label}</span>
            </button>
          )
        })}
      </div>

      {/* 定时发布 */}
      {activeTab === 'schedule' && (
        <div className="bg-surface rounded-xl p-6 shadow-sm space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">选择发布平台</label>
            <div className="flex gap-3">
              {['抖音', '小红书', '视频号'].map((platform) => (
                <button
                  key={platform}
                  onClick={() => {
                    if (selectedPlatforms.includes(platform)) {
                      if (selectedPlatforms.length > 1) {
                        setSelectedPlatforms(selectedPlatforms.filter(p => p !== platform))
                      }
                    } else {
                      setSelectedPlatforms([...selectedPlatforms, platform])
                    }
                  }}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                    selectedPlatforms.includes(platform)
                      ? 'bg-primary text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {platform}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">发布时间</label>
            <input
              type="time"
              value={selectedTime}
              onChange={(e) => setSelectedTime(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary"
            />
            <p className="text-xs text-gray-500 mt-2">建议发布时间：早8点 / 晚8点</p>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">待发布内容</label>
            <div className="space-y-3">
              <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-16 h-10 bg-gray-300 rounded"></div>
                    <div>
                      <p className="text-sm font-medium text-gray-900">北京小众胡同路线</p>
                      <p className="text-xs text-gray-500">2026-02-01 20:00</p>
                    </div>
                  </div>
                  <span className="px-2 py-1 bg-warning/10 text-warning text-xs rounded">待发布</span>
                </div>
              </div>
              <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-16 h-10 bg-gray-300 rounded"></div>
                    <div>
                      <p className="text-sm font-medium text-gray-900">故宫隐藏玩法</p>
                      <p className="text-xs text-gray-500">2026-02-02 20:00</p>
                    </div>
                  </div>
                  <span className="px-2 py-1 bg-warning/10 text-warning text-xs rounded">待发布</span>
                </div>
              </div>
            </div>
          </div>

          <button className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-primary text-white rounded-lg font-medium hover:bg-primary/90 shadow-lg transition-all">
            <Calendar size={20} />
            <span>确认排期</span>
          </button>
        </div>
      )}

      {/* 评论回复 */}
      {activeTab === 'reply' && (
        <div className="bg-surface rounded-xl p-6 shadow-sm space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">关键词设置</label>
            <input
              type="text"
              placeholder="例如：攻略,路线,推荐"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary"
            />
            <p className="text-xs text-gray-500 mt-2">包含这些关键词的评论将优先自动回复</p>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">待回复评论</label>
            <div className="space-y-3">
              <div className="p-4 bg-gray-50 rounded-lg">
                <p className="text-sm text-gray-900 mb-2">"请问这条路线大概需要多长时间？"</p>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-gray-500">抖音 · 小明同学 · 5分钟前</span>
                  <div className="flex gap-2">
                    <button className="px-3 py-1 text-xs bg-primary text-white rounded hover:bg-primary/90">
                      自动回复
                    </button>
                    <button className="px-3 py-1 text-xs bg-gray-200 text-gray-700 rounded hover:bg-gray-300">
                      手动回复
                    </button>
                  </div>
                </div>
              </div>
              <div className="p-4 bg-gray-50 rounded-lg">
                <p className="text-sm text-gray-900 mb-2">"求北京三日游攻略！"</p>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-gray-500">小红书 · 旅行爱好者 · 15分钟前</span>
                  <div className="flex gap-2">
                    <button className="px-3 py-1 text-xs bg-primary text-white rounded hover:bg-primary/90">
                      自动回复
                    </button>
                    <button className="px-3 py-1 text-xs bg-gray-200 text-gray-700 rounded hover:bg-gray-300">
                      手动回复
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 私信应答 */}
      {activeTab === 'auto' && (
        <div className="bg-surface rounded-xl p-6 shadow-sm space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-medium text-gray-900">自动应答开关</h3>
              <p className="text-sm text-gray-500 mt-1">AI将自动处理常见私信咨询</p>
            </div>
            <button className="w-12 h-6 bg-primary rounded-full relative">
              <span className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full"></span>
            </button>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">应答场景</label>
            <div className="space-y-2">
              <label className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg cursor-pointer hover:bg-gray-100">
                <input type="checkbox" defaultChecked className="w-4 h-4 text-primary rounded" />
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-900">合作咨询</p>
                  <p className="text-xs text-gray-500">自动识别商务合作私信</p>
                </div>
              </label>
              <label className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg cursor-pointer hover:bg-gray-100">
                <input type="checkbox" defaultChecked className="w-4 h-4 text-primary rounded" />
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-900">行程询问</p>
                  <p className="text-xs text-gray-500">自动回答旅行路线相关问题</p>
                </div>
              </label>
              <label className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg cursor-pointer hover:bg-gray-100">
                <input type="checkbox" className="w-4 h-4 text-primary rounded" />
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-900">其他问题</p>
                  <p className="text-xs text-gray-500">复杂问题转接人工处理</p>
                </div>
              </label>
            </div>
          </div>

          <div className="p-4 bg-warning/10 border border-warning/30 rounded-lg">
            <div className="flex items-start gap-3">
              <div className="p-2 bg-warning/20 rounded-lg">
                <Send size={18} className="text-warning" />
              </div>
              <div>
                <p className="text-sm font-medium text-warning">今日待处理私信</p>
                <p className="text-xs text-gray-600 mt-1">3条复杂问题需人工处理，请及时查看</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

"use client"

import { useState } from 'react'
import { MapPin, Route, Calendar, Hotel, Ticket } from 'lucide-react'

type TabType = 'spots' | 'route' | 'hotel' | 'ticket'

export default function TravelAssistant() {
  const [activeTab, setActiveTab] = useState<TabType>('spots')
  const [searchInput, setSearchInput] = useState('')

  const tabs = [
    { id: 'spots', label: '景区信息', icon: MapPin },
    { id: 'route', label: '路线规划', icon: Route },
    { id: 'hotel', label: '酒店资讯', icon: Hotel },
    { id: 'ticket', label: '门票信息', icon: Ticket },
  ]

  const mockSpots = [
    { name: '故宫博物院', rating: 4.9, visitors: '120万/月', tags: ['历史', '文化', '必去'] },
    { name: '颐和园', rating: 4.8, visitors: '80万/月', tags: ['园林', '风景', '适合拍照'] },
    { name: '天坛公园', rating: 4.7, visitors: '60万/月', tags: ['古建筑', '晨练', '亲子'] },
  ]

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-gray-900">出行辅助</h1>
        <p className="text-sm text-gray-500 mt-1">景区信息、路线规划、住宿门票一站式查询</p>
      </div>

      {/* 标签页 */}
      <div className="bg-surface rounded-xl p-2 shadow-sm flex gap-2 flex-wrap">
        {tabs.map((tab) => {
          const Icon = tab.icon
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as TabType)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 ${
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

      {/* 搜索框 */}
      <div className="bg-surface rounded-xl p-6 shadow-sm">
        <div className="flex gap-3">
          <input
            type="text"
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            placeholder="输入目的地或景区名称..."
            className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary"
          />
          <button className="px-6 py-3 bg-primary text-white rounded-lg font-medium hover:bg-primary/90 transition-colors">
            搜索
          </button>
        </div>
      </div>

      {/* 景区信息 */}
      {activeTab === 'spots' && (
        <div className="space-y-4">
          {mockSpots.map((spot) => (
            <div key={spot.name} className="bg-surface rounded-xl p-6 shadow-sm">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-gray-900">{spot.name}</h3>
                  <div className="flex items-center gap-4 mt-2">
                    <div className="flex items-center gap-1">
                      <span className="text-warning">★★★★★</span>
                      <span className="text-sm text-gray-600">{spot.rating}</span>
                    </div>
                    <span className="text-sm text-gray-500">游客量：{spot.visitors}</span>
                  </div>
                  <div className="flex gap-2 mt-3">
                    {spot.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-1 bg-primary/10 text-primary text-xs rounded"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
                <button className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg text-sm hover:bg-gray-200 transition-colors">
                  查看详情
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* 路线规划 */}
      {activeTab === 'route' && (
        <div className="bg-surface rounded-xl p-6 shadow-sm space-y-6">
          <div>
            <h3 className="font-semibold text-gray-900 mb-3">推荐路线</h3>
            <div className="space-y-3">
              <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-medium text-gray-900">经典一日游路线</span>
                  <span className="text-sm text-gray-500">约8小时</span>
                </div>
                <p className="text-sm text-gray-600">天安门 → 故宫 → 景山公园 → 北海公园</p>
              </div>
              <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-medium text-gray-900">小众CityWalk路线</span>
                  <span className="text-sm text-gray-500">约4小时</span>
                </div>
                <p className="text-sm text-gray-600">国子监 → 五道营胡同 → 雍和宫</p>
              </div>
            </div>
          </div>

          <div className="p-4 bg-primary/10 border border-primary/30 rounded-lg">
            <p className="text-sm text-gray-700">
              💡 提示：路线已按最优游览顺序排列，可一键添加到行程
            </p>
          </div>
        </div>
      )}

      {/* 酒店资讯 */}
      {activeTab === 'hotel' && (
        <div className="bg-surface rounded-xl p-6 shadow-sm space-y-4">
          <div className="space-y-3">
            <div className="p-4 bg-gray-50 rounded-lg flex items-center justify-between">
              <div>
                <h4 className="font-medium text-gray-900">北京王府井希尔顿酒店</h4>
                <p className="text-sm text-gray-500 mt-1">距离故宫1.5km · 评分4.7</p>
              </div>
              <div className="text-right">
                <p className="text-lg font-semibold text-primary">¥899</p>
                <p className="text-xs text-gray-500">起/晚</p>
              </div>
            </div>
            <div className="p-4 bg-gray-50 rounded-lg flex items-center justify-between">
              <div>
                <h4 className="font-medium text-gray-900">北京胡同四合院精品酒店</h4>
                <p className="text-sm text-gray-500 mt-1">体验老北京文化 · 评分4.9</p>
              </div>
              <div className="text-right">
                <p className="text-lg font-semibold text-primary">¥599</p>
                <p className="text-xs text-gray-500">起/晚</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 门票信息 */}
      {activeTab === 'ticket' && (
        <div className="bg-surface rounded-xl p-6 shadow-sm space-y-4">
          <div className="space-y-3">
            <div className="p-4 bg-gray-50 rounded-lg flex items-center justify-between">
              <div>
                <h4 className="font-medium text-gray-900">故宫博物院</h4>
                <p className="text-sm text-gray-500 mt-1">需提前预约 · 每日限流8万人</p>
              </div>
              <div className="text-right">
                <p className="text-lg font-semibold text-success">免费</p>
                <p className="text-xs text-gray-500">需预约</p>
              </div>
            </div>
            <div className="p-4 bg-gray-50 rounded-lg flex items-center justify-between">
              <div>
                <h4 className="font-medium text-gray-900">颐和园</h4>
                <p className="text-sm text-gray-500 mt-1">联票含德和园、佛香阁等</p>
              </div>
              <div className="text-right">
                <p className="text-lg font-semibold text-primary">¥60</p>
                <p className="text-xs text-gray-500">联票价</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

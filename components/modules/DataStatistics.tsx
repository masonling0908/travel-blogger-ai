"use client"

import { useState } from 'react'
import { TrendingUp, TrendingDown, Download, BarChart } from 'lucide-react'

type Platform = 'douyin' | 'xiaohongshu' | 'weixin'
type Period = 'yesterday' | 'week' | 'month'

export default function DataStatistics() {
  const [platforms, setPlatforms] = useState<Platform[]>(['douyin', 'xiaohongshu'])
  const [period, setPeriod] = useState<Period>('week')
  const [isExecuting, setIsExecuting] = useState(false)
  const [showResults, setShowResults] = useState(false)

  const platformOptions = [
    { id: 'douyin', label: '抖音', color: 'bg-black text-white' },
    { id: 'xiaohongshu', label: '小红书', color: 'bg-red-500 text-white' },
    { id: 'weixin', label: '视频号', color: 'bg-green-500 text-white' },
  ]

  const periodOptions = [
    { id: 'yesterday', label: '昨日' },
    { id: 'week', label: '近7天' },
    { id: 'month', label: '近30天' },
  ]

  const handleExecute = async () => {
    if (platforms.length === 0) return

    setIsExecuting(true)

    await new Promise(resolve => setTimeout(resolve, 1500))

    setShowResults(true)
    setIsExecuting(false)
  }

  const mockData = {
    douyin: {
      views: '128.5K',
      likes: '8.2K',
      comments: '1.2K',
      shares: '658',
      followers: '+328',
      growth: '+12.5%'
    },
    xiaohongshu: {
      views: '96.3K',
      likes: '6.8K',
      comments: '892',
      shares: '423',
      followers: '+256',
      growth: '+15.3%'
    }
  }

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      {/* 页面标题 */}
      <div>
        <h1 className="text-2xl font-semibold text-gray-900">数据统计</h1>
        <p className="text-sm text-gray-500 mt-1">多平台数据汇总与分析</p>
      </div>

      {/* 配置区域 */}
      <div className="bg-surface rounded-xl p-6 shadow-sm space-y-6">
        {/* 平台选择 */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-3">
            选择平台（可多选）
          </label>
          <div className="flex gap-3 flex-wrap">
            {platformOptions.map((platform) => (
              <button
                key={platform.id}
                onClick={() => {
                  if (platforms.includes(platform.id as Platform)) {
                    if (platforms.length > 1) {
                      setPlatforms(platforms.filter(p => p !== platform.id))
                    }
                  } else {
                    setPlatforms([...platforms, platform.id as Platform])
                  }
                }}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                  platforms.includes(platform.id as Platform)
                    ? platform.color
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {platform.label}
              </button>
            ))}
          </div>
        </div>

        {/* 统计周期 */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-3">
            统计周期
          </label>
          <div className="flex gap-2">
            {periodOptions.map((option) => (
              <button
                key={option.id}
                onClick={() => setPeriod(option.id as Period)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                  period === option.id
                    ? 'bg-primary text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>

        {/* 执行按钮 */}
        <div className="flex gap-3">
          <button
            onClick={handleExecute}
            disabled={isExecuting || platforms.length === 0}
            className={`flex-1 flex items-center justify-center gap-2 px-6 py-3 rounded-lg font-medium transition-all duration-200 ${
              isExecuting || platforms.length === 0
                ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                : 'bg-primary text-white hover:bg-primary/90 shadow-lg hover:shadow-xl'
            }`}
          >
            {isExecuting ? (
              <>
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                <span>统计中...</span>
              </>
            ) : (
              <>
                <BarChart size={20} />
                <span>立即统计</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* 结果展示 */}
      {showResults && (
        <div className="space-y-4">
          {/* 数据卡片 */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {platforms.includes('douyin') && (
              <div className="bg-surface rounded-xl p-6 shadow-sm">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold text-gray-900">抖音</h3>
                  <span className="px-2 py-1 bg-black text-white text-xs rounded">近7天</span>
                </div>
                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <p className="text-xs text-gray-500 mb-1">播放量</p>
                    <p className="text-lg font-semibold text-gray-900">{mockData.douyin.views}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 mb-1">点赞</p>
                    <p className="text-lg font-semibold text-gray-900">{mockData.douyin.likes}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 mb-1">评论</p>
                    <p className="text-lg font-semibold text-gray-900">{mockData.douyin.comments}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 mb-1">分享</p>
                    <p className="text-lg font-semibold text-gray-900">{mockData.douyin.shares}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 mb-1">新增粉丝</p>
                    <p className="text-lg font-semibold text-success">{mockData.douyin.followers}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 mb-1">增长率</p>
                    <p className="text-lg font-semibold text-success flex items-center gap-1">
                      <TrendingUp size={16} />
                      {mockData.douyin.growth}
                    </p>
                  </div>
                </div>
              </div>
            )}

            {platforms.includes('xiaohongshu') && (
              <div className="bg-surface rounded-xl p-6 shadow-sm">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold text-gray-900">小红书</h3>
                  <span className="px-2 py-1 bg-red-500 text-white text-xs rounded">近7天</span>
                </div>
                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <p className="text-xs text-gray-500 mb-1">播放量</p>
                    <p className="text-lg font-semibold text-gray-900">{mockData.xiaohongshu.views}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 mb-1">点赞</p>
                    <p className="text-lg font-semibold text-gray-900">{mockData.xiaohongshu.likes}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 mb-1">评论</p>
                    <p className="text-lg font-semibold text-gray-900">{mockData.xiaohongshu.comments}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 mb-1">分享</p>
                    <p className="text-lg font-semibold text-gray-900">{mockData.xiaohongshu.shares}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 mb-1">新增粉丝</p>
                    <p className="text-lg font-semibold text-success">{mockData.xiaohongshu.followers}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 mb-1">增长率</p>
                    <p className="text-lg font-semibold text-success flex items-center gap-1">
                      <TrendingUp size={16} />
                      {mockData.xiaohongshu.growth}
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* 汇总分析 */}
          <div className="bg-surface rounded-xl p-6 shadow-sm">
            <h3 className="font-semibold text-gray-900 mb-4">爆款分析</h3>
            <div className="space-y-3">
              <div className="p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-900">北京小众胡同路线</p>
                    <p className="text-xs text-gray-500 mt-1">抖音 · 发布于3天前</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-semibold text-gray-900">52.3K 播放</p>
                    <p className="text-xs text-success">+23.5% 平均</p>
                  </div>
                </div>
              </div>
              <div className="p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-900">故宫隐藏玩法</p>
                    <p className="text-xs text-gray-500 mt-1">小红书 · 发布于5天前</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-semibold text-gray-900">38.6K 播放</p>
                    <p className="text-xs text-success">+18.2% 平均</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 粉丝画像 */}
          <div className="bg-surface rounded-xl p-6 shadow-sm">
            <h3 className="font-semibold text-gray-900 mb-4">粉丝画像</h3>
            <div className="grid grid-cols-3 gap-4">
              <div className="text-center">
                <p className="text-2xl font-semibold text-primary">18-24岁</p>
                <p className="text-xs text-gray-500 mt-1">主要年龄层</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-semibold text-primary">62%</p>
                <p className="text-xs text-gray-500 mt-1">女性用户</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-semibold text-primary">一线城市</p>
                <p className="text-xs text-gray-500 mt-1">主要地域</p>
              </div>
            </div>
          </div>

          {/* 导出按钮 */}
          <div className="flex justify-end">
            <button className="flex items-center gap-2 px-6 py-2.5 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors">
              <Download size={18} />
              <span className="text-sm font-medium">导出 Excel</span>
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

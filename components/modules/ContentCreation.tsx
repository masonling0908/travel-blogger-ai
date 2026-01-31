"use client"

import { useState } from 'react'
import { Sparkles, Copy, Download, Wand2 } from 'lucide-react'

type ContentType = 'topic' | 'copy' | 'subtitle' | 'cover'

type ResultItem = {
  id: string
  content: string
  tags?: string[]
}

export default function ContentCreation() {
  const [contentType, setContentType] = useState<ContentType>('topic')
  const [input, setInput] = useState('')
  const [options, setOptions] = useState<string[]>([])
  const [results, setResults] = useState<ResultItem[]>([])
  const [isExecuting, setIsExecuting] = useState(false)

  const contentTypeOptions = [
    { id: 'topic', label: '选题生成', placeholder: '例如：生成3个北京旅游短视频选题' },
    { id: 'copy', label: '文案撰写', placeholder: '例如：为故宫博物院撰写一段30秒视频文案' },
    { id: 'subtitle', label: '字幕生成', placeholder: '粘贴视频内容，自动生成字幕' },
    { id: 'cover', label: '封面文案', placeholder: '例如：为北京美食视频生成封面标题' },
  ]

  const styleOptions = {
    topic: ['爆款向', '实用向', '小众向', '预算友好'],
    copy: ['幽默风趣', '文艺清新', '干货科普', '情感共鸣'],
    subtitle: ['标准格式', '时间轴格式', '双语字幕'],
    cover: ['吸睛标题', '情感化', '数据化', '疑问式'],
  }

  const handleExecute = async () => {
    if (!input.trim()) return

    setIsExecuting(true)

    await new Promise(resolve => setTimeout(resolve, 1500))

    const mockResults: Record<ContentType, ResultItem[]> = {
      topic: [
        { id: '1', content: '北京小众胡同：避开人流的老城烟火路线，3小时打卡5个隐藏宝藏', tags: ['小众', '攻略'] },
        { id: '2', content: '北京景区避坑指南：3个网红打卡点真实体验，看完再决定去不去', tags: ['避坑', '真实'] },
        { id: '3', content: '北京CityWalk：二环内一日轻旅行程，人均50元吃遍老北京', tags: ['CityWalk', '预算'] },
      ],
      copy: [
        { id: '1', content: '【开场】600年的紫禁城，藏着多少你不知道的秘密？\n【正文】今天带你解锁故宫隐藏玩法，避开99%的人流...\n【结尾】关注我，下期分享颐和园拍照攻略！' },
      ],
      subtitle: [
        { id: '1', content: '00:00 大家好，我是XX\n00:03 今天带大家探索...\n00:15 这里真是太美了\n00:30 记得点赞收藏哦' },
      ],
      cover: [
        { id: '1', content: '标题：故宫冷门路线｜99%的人都不知道！\n副标题：3小时避开10万人流' },
      ],
    }

    setResults(mockResults[contentType])
    setIsExecuting(false)
  }

  const handleCopy = (content: string) => {
    navigator.clipboard.writeText(content)
  }

  const currentPlaceholder = contentTypeOptions.find(o => o.id === contentType)?.placeholder || ''
  const currentStyleOptions = styleOptions[contentType] || []

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* 页面标题 */}
      <div>
        <h1 className="text-2xl font-semibold text-text-primary">内容创作</h1>
        <p className="text-sm text-text-secondary mt-1">AI辅助生成选题、文案、字幕和封面文案</p>
      </div>

      {/* 内容类型选择 */}
      <div className="card p-4">
        <div className="flex gap-2 flex-wrap">
          {contentTypeOptions.map((option) => (
            <button
              key={option.id}
              onClick={() => {
                setContentType(option.id as ContentType)
                setResults([])
                setOptions([])
              }}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${
                contentType === option.id
                  ? 'bg-primary text-white'
                  : 'bg-surfaceHover text-text-primary hover:bg-gray-200'
              }`}
            >
              {option.label}
            </button>
          ))}
        </div>
      </div>

      {/* 输入区域 */}
      <div className="card p-6 space-y-4">
        <div>
          <label className="block text-sm font-medium text-text-primary mb-2">
            需求描述
          </label>
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={currentPlaceholder}
            className="w-full h-24 px-4 py-3 bg-surfaceHover border border-border rounded-xl focus:border-accent focus:ring-2 focus:ring-accent/20 focus:outline-none resize-none text-text-primary placeholder:text-text-tertiary"
            onKeyDown={(e) => {
              if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) {
                handleExecute()
              }
            }}
          />
        </div>

        {/* 可选配置 */}
        {currentStyleOptions.length > 0 && (
          <div>
            <label className="block text-sm font-medium text-text-primary mb-2">
              风格选择（可多选）
            </label>
            <div className="flex gap-2 flex-wrap">
              {currentStyleOptions.map((option) => (
                <button
                  key={option}
                  onClick={() => {
                    setOptions(prev =>
                      prev.includes(option)
                        ? prev.filter(o => o !== option)
                        : [...prev, option]
                    )
                  }}
                  className={`px-3 py-1.5 rounded-xl text-sm transition-all duration-200 border ${
                    options.includes(option)
                      ? 'bg-accent/10 text-accent border-accent'
                      : 'bg-surfaceHover text-text-secondary border-border hover:bg-gray-200'
                  }`}
                >
                  {option}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* 执行按钮 */}
        <div className="flex gap-3">
          <button
            onClick={handleExecute}
            disabled={isExecuting || !input.trim()}
            className={`flex-1 flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-medium transition-all duration-200 ${
              isExecuting || !input.trim()
                ? 'bg-gray-200 text-text-tertiary cursor-not-allowed'
                : 'bg-primary text-white hover:bg-secondary'
            }`}
          >
            {isExecuting ? (
              <>
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                <span>生成中...</span>
              </>
            ) : (
              <>
                <Wand2 size={18} />
                <span>立即执行</span>
              </>
            )}
          </button>

          <button
            onClick={() => {
              setInput('')
              setResults([])
              setOptions([])
            }}
            className="btn-secondary"
          >
            清空
          </button>
        </div>

        <p className="text-xs text-text-tertiary text-center">
          提示：按 Ctrl+Enter (Mac: ⌘+Enter) 快速执行
        </p>
      </div>

      {/* 历史创作库 */}
      <div className="card p-4">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-medium text-text-primary">📋 历史创作库</h3>
          <div className="flex gap-2">
            <button className="px-3 py-1.5 bg-surfaceHover text-text-primary rounded-xl text-sm hover:bg-gray-200 transition-colors">
              查看全部
            </button>
            <span className="text-xs text-text-tertiary self-center">共12条记录</span>
          </div>
        </div>
      </div>

      {/* 结果展示区 */}
      {results.length > 0 && (
        <div className="card p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-text-primary">生成结果</h2>
            <div className="flex gap-2">
              <button className="flex items-center gap-1.5 px-3 py-1.5 text-sm text-text-secondary hover:text-text-primary hover:bg-surfaceHover rounded-xl transition-colors">
                <Copy size={16} />
                全部复制
              </button>
              <button className="flex items-center gap-1.5 px-3 py-1.5 text-sm text-text-secondary hover:text-text-primary hover:bg-surfaceHover rounded-xl transition-colors">
                <Download size={16} />
                导出
              </button>
            </div>
          </div>

          <div className="space-y-3">
            {results.map((result, index) => (
              <div
                key={result.id}
                className="p-4 bg-surfaceHover rounded-xl border border-border hover:border-accent/30 transition-all duration-200"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="flex items-center justify-center w-6 h-6 bg-primary text-white text-xs rounded-lg font-medium">
                        {index + 1}
                      </span>
                      {result.tags && (
                        <div className="flex gap-1.5">
                          {result.tags.map(tag => (
                            <span
                              key={tag}
                              className="px-2 py-0.5 bg-accent/10 text-accent text-xs rounded-lg"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                    <p className="text-sm text-text-primary whitespace-pre-wrap leading-relaxed">{result.content}</p>
                  </div>

                  <div className="flex gap-1.5 shrink-0">
                    <button
                      onClick={() => handleCopy(result.content)}
                      className="p-2 text-text-tertiary hover:text-accent hover:bg-accent/10 rounded-xl transition-all"
                      title="复制"
                    >
                      <Copy size={16} />
                    </button>
                    <button
                      className="p-2 text-text-tertiary hover:text-accent hover:bg-accent/10 rounded-xl transition-all"
                      title="编辑"
                    >
                      <Sparkles size={16} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

"use client"

import { PauseCircle, PlayCircle, History, Settings, User } from 'lucide-react'
import { useState } from 'react'

interface TopNavigationProps {
  allTasksPaused: boolean
  onTogglePause: () => void
}

export default function TopNavigation({ allTasksPaused, onTogglePause }: TopNavigationProps) {
  const [showHistory, setShowHistory] = useState(false)
  const [showSettings, setShowSettings] = useState(false)

  return (
    <>
      <header className="h-16 bg-white border-b border-border flex items-center justify-between px-6 shrink-0">
        {/* 左侧：用户信息 */}
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-gradient-to-br from-accent to-accentLight rounded-xl flex items-center justify-center">
              <User size={18} className="text-white" />
            </div>
            <div>
              <span className="font-semibold text-text-primary">旅游博主张三</span>
              <div className="flex items-center gap-1.5 mt-0.5">
                <div className="w-1.5 h-1.5 bg-success rounded-full"></div>
                <span className="text-xs text-text-secondary">在线</span>
              </div>
            </div>
          </div>
        </div>

        {/* 右侧：快捷按钮 */}
        <div className="flex items-center gap-2">
          <button
            onClick={onTogglePause}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl transition-all duration-200 font-medium text-sm ${
              allTasksPaused
                ? 'bg-success text-white hover:bg-success/90'
                : 'bg-error text-white hover:bg-error/90'
            }`}
          >
            {allTasksPaused ? (
              <>
                <PlayCircle size={16} />
                <span>恢复所有任务</span>
              </>
            ) : (
              <>
                <PauseCircle size={16} />
                <span>暂停所有任务</span>
              </>
            )}
          </button>

          <button
            onClick={() => setShowHistory(true)}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-surfaceHover text-text-primary hover:bg-gray-200 transition-colors duration-200"
          >
            <History size={16} />
            <span className="text-sm font-medium">历史日志</span>
          </button>

          <button
            onClick={() => setShowSettings(true)}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-surfaceHover text-text-primary hover:bg-gray-200 transition-colors duration-200"
          >
            <Settings size={16} />
            <span className="text-sm font-medium">设置</span>
          </button>
        </div>
      </header>

      {/* 历史日志弹窗 */}
      {showHistory && (
        <div className="fixed inset-0 bg-black/30 backdrop-blur-sm flex items-center justify-center z-50" onClick={() => setShowHistory(false)}>
          <div className="card bg-white w-[500px] max-h-[80vh] overflow-hidden" onClick={e => e.stopPropagation()}>
            <div className="p-6 border-b border-border">
              <div className="flex items-center gap-2">
                <History size={18} className="text-accent" />
                <h2 className="text-lg font-semibold text-text-primary">历史操作日志</h2>
              </div>
            </div>
            <div className="p-6 overflow-auto max-h-[60vh]">
              <div className="space-y-3">
                <div className="flex gap-4 items-start">
                  <div className="text-xs text-text-tertiary w-28 shrink-0">2026-01-31 14:23</div>
                  <div className="flex-1">
                    <p className="text-sm text-text-primary">生成3个北京旅游短视频选题</p>
                    <span className="text-xs text-success">已完成</span>
                  </div>
                </div>
                <div className="flex gap-4 items-start">
                  <div className="text-xs text-text-tertiary w-28 shrink-0">2026-01-31 13:45</div>
                  <div className="flex-1">
                    <p className="text-sm text-text-primary">统计数据统计 - 抖音+小红书</p>
                    <span className="text-xs text-success">已完成</span>
                  </div>
                </div>
                <div className="flex gap-4 items-start">
                  <div className="text-xs text-text-tertiary w-28 shrink-0">2026-01-31 12:30</div>
                  <div className="flex-1">
                    <p className="text-sm text-text-primary">定时发布设置 - 明日20:00</p>
                    <span className="text-xs text-warning">待执行</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="p-4 border-t border-border flex justify-end">
              <button
                onClick={() => setShowHistory(false)}
                className="btn-primary"
              >
                关闭
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 设置弹窗 */}
      {showSettings && (
        <div className="fixed inset-0 bg-black/30 backdrop-blur-sm flex items-center justify-center z-50" onClick={() => setShowSettings(false)}>
          <div className="card bg-white w-[500px] max-h-[80vh] overflow-hidden" onClick={e => e.stopPropagation()}>
            <div className="p-6 border-b border-border">
              <div className="flex items-center gap-2">
                <Settings size={18} className="text-accent" />
                <h2 className="text-lg font-semibold text-text-primary">设置</h2>
              </div>
            </div>
            <div className="p-6 overflow-auto max-h-[60vh] space-y-6">
              <div>
                <h3 className="text-sm font-semibold text-text-primary mb-3">账号绑定</h3>
                <div className="space-y-2">
                  <div className="flex items-center justify-between p-3 bg-surfaceHover rounded-xl">
                    <span className="text-sm text-text-primary">抖音</span>
                    <span className="text-xs text-success px-2 py-1 bg-success/10 rounded">已绑定</span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-surfaceHover rounded-xl">
                    <span className="text-sm text-text-primary">小红书</span>
                    <span className="text-xs text-success px-2 py-1 bg-success/10 rounded">已绑定</span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-surfaceHover rounded-xl">
                    <span className="text-sm text-text-primary">视频号</span>
                    <span className="text-xs text-text-tertiary px-2 py-1 bg-gray-100 rounded">未绑定</span>
                  </div>
                </div>
              </div>
              <div>
                <h3 className="text-sm font-semibold text-text-primary mb-3">参数配置</h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 bg-surfaceHover rounded-xl">
                    <span className="text-sm text-text-secondary">默认发布时间</span>
                    <input
                      type="time"
                      defaultValue="20:00"
                      className="px-3 py-1.5 bg-white border border-border rounded-lg text-sm focus:outline-none focus:border-accent"
                    />
                  </div>
                  <div className="flex items-center justify-between p-3 bg-surfaceHover rounded-xl">
                    <span className="text-sm text-text-secondary">自动回复关键词</span>
                    <input
                      type="text"
                      defaultValue="合作,广告,报价"
                      className="px-3 py-1.5 bg-white border border-border rounded-lg text-sm focus:outline-none focus:border-accent w-40"
                    />
                  </div>
                </div>
              </div>
            </div>
            <div className="p-4 border-t border-border flex justify-end gap-2">
              <button
                onClick={() => setShowSettings(false)}
                className="btn-secondary"
              >
                取消
              </button>
              <button
                onClick={() => setShowSettings(false)}
                className="btn-primary"
              >
                保存
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}

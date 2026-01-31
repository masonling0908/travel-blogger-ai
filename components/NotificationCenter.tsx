"use client"

import { useState } from 'react'
import { CheckCircle, AlertTriangle, Clock, Bell } from 'lucide-react'

interface Notification {
  id: string
  type: 'success' | 'error' | 'warning'
  title: string
  message: string
  timestamp: string
  read: boolean
  action?: string
}

export default function NotificationCenter() {
  const [notifications, setNotifications] = useState<Notification[]>([
    {
      id: '1',
      type: 'success',
      title: '任务完成',
      message: '北京选题生成完成，共3个创意',
      timestamp: '2分钟前',
      read: false,
      action: 'content'
    },
    {
      id: '2',
      type: 'warning',
      title: '待办提醒',
      message: '明日8点需发布3条视频，已排期',
      timestamp: '15分钟前',
      read: false,
      action: 'tasks'
    },
    {
      id: '3',
      type: 'error',
      title: '异常提醒',
      message: '私信应答遇复杂问题，需转接人工',
      timestamp: '1小时前',
      read: false,
      action: 'operations'
    },
    {
      id: '4',
      type: 'success',
      title: '数据统计完成',
      message: '抖音+小红书近7天数据已更新',
      timestamp: '3小时前',
      read: true,
      action: 'data'
    },
  ])

  const unreadCount = notifications.filter(n => !n.read).length

  const markAsRead = (id: string) => {
    setNotifications(prev =>
      prev.map(n => n.id === id ? { ...n, read: true } : n)
    )
  }

  const clearRead = () => {
    setNotifications(prev => prev.filter(n => !n.read))
  }

  const getIcon = (type: Notification['type']) => {
    switch (type) {
      case 'success':
        return CheckCircle
      case 'error':
        return AlertTriangle
      case 'warning':
        return Clock
    }
  }

  const getTypeStyles = (type: Notification['type']) => {
    switch (type) {
      case 'success':
        return 'bg-success/10 text-success'
      case 'error':
        return 'bg-error/10 text-error'
      case 'warning':
        return 'bg-warning/10 text-warning'
    }
  }

  return (
    <aside className="w-80 bg-white border-l border-border flex flex-col shrink-0">
      {/* 标题栏 */}
      <div className="h-14 px-4 border-b border-border flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Bell size={16} className="text-accent" />
          <h2 className="font-semibold text-text-primary text-sm">消息提醒</h2>
          {unreadCount > 0 && (
            <span className="flex items-center justify-center w-5 h-5 bg-error text-white text-xs rounded-full">
              {unreadCount}
            </span>
          )}
        </div>
        <button
          onClick={clearRead}
          className="text-xs text-text-secondary hover:text-text-primary transition-colors"
        >
          清空已读
        </button>
      </div>

      {/* 消息列表 */}
      <div className="flex-1 overflow-auto p-3 space-y-2">
        {notifications.map((notification) => {
          const Icon = getIcon(notification.type)
          return (
            <div
              key={notification.id}
              className={`p-3 rounded-xl border transition-all duration-200 cursor-pointer ${
                notification.read
                  ? 'bg-surfaceHover border-border opacity-70'
                  : 'bg-white border-border shadow-subtle hover:shadow-elegant'
              }`}
              onClick={() => markAsRead(notification.id)}
            >
              <div className="flex items-start gap-3">
                <div className={`p-2 rounded-lg ${getTypeStyles(notification.type)} shrink-0`}>
                  <Icon size={14} />
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <h4 className={`text-sm font-medium truncate ${
                      notification.read ? 'text-text-secondary' : 'text-text-primary'
                    }`}>
                      {notification.title}
                    </h4>
                    {!notification.read && (
                      <span className="w-1.5 h-1.5 bg-accent rounded-full shrink-0 mt-1.5"></span>
                    )}
                  </div>

                  <p className={`text-xs mt-1 line-clamp-2 ${
                    notification.read ? 'text-text-tertiary' : 'text-text-secondary'
                  }`}>
                    {notification.message}
                  </p>

                  <div className="flex items-center justify-between mt-2">
                    <span className="text-xs text-text-tertiary">{notification.timestamp}</span>
                    {notification.action && (
                      <span className="text-xs text-accent hover:underline">
                        查看详情 →
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )
        })}

        {notifications.length === 0 && (
          <div className="flex flex-col items-center justify-center h-full text-text-tertiary">
            <Bell size={40} className="mb-2 opacity-20" />
            <p className="text-sm">暂无新消息</p>
          </div>
        )}
      </div>

      {/* 底部提示 */}
      <div className="p-3 border-t border-border">
        <p className="text-xs text-text-tertiary text-center">
          点击消息即可标记为已读
        </p>
      </div>
    </aside>
  )
}

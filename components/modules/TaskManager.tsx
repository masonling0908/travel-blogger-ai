"use client"

import { useState } from 'react'
import { Circle, CheckCircle2, Clock, AlertTriangle } from 'lucide-react'

type TaskStatus = 'pending' | 'inProgress' | 'completed' | 'error'

interface Task {
  id: string
  title: string
  status: TaskStatus
  time: string
  type: string
}

export default function TaskManager() {
  const [activeFilter, setActiveFilter] = useState<TaskStatus | 'all'>('all')

  const tasks: Task[] = [
    { id: '1', title: '生成上海旅游选题3个', status: 'pending', time: '今日 14:00', type: '内容创作' },
    { id: '2', title: '统计数据汇总', status: 'inProgress', time: '执行中...', type: '数据统计' },
    { id: '3', title: '定时发布视频', status: 'completed', time: '已完成 13:30', type: '运营提效' },
    { id: '4', title: '私信复杂问题处理', status: 'error', time: '需人工介入', type: '运营提效' },
    { id: '5', title: '北京景区信息查询', status: 'completed', time: '已完成 11:00', type: '出行辅助' },
  ]

  const statusLabels: Record<TaskStatus, string> = {
    pending: '待执行',
    inProgress: '执行中',
    completed: '已完成',
    error: '异常',
  }

  const getStatusIcon = (status: TaskStatus) => {
    switch (status) {
      case 'pending':
        return Clock
      case 'inProgress':
        return Circle
      case 'completed':
        return CheckCircle2
      case 'error':
        return AlertTriangle
    }
  }

  const getStatusStyles = (status: TaskStatus) => {
    switch (status) {
      case 'pending':
        return 'bg-warning/10 text-warning border-warning/30'
      case 'inProgress':
        return 'bg-primary/10 text-primary border-primary/30'
      case 'completed':
        return 'bg-success/10 text-success border-success/30'
      case 'error':
        return 'bg-error/10 text-error border-error/30'
    }
  }

  const filterOptions = [
    { id: 'all', label: '全部', count: tasks.length },
    { id: 'pending', label: '待执行', count: tasks.filter(t => t.status === 'pending').length },
    { id: 'inProgress', label: '执行中', count: tasks.filter(t => t.status === 'inProgress').length },
    { id: 'completed', label: '已完成', count: tasks.filter(t => t.status === 'completed').length },
    { id: 'error', label: '异常', count: tasks.filter(t => t.status === 'error').length },
  ]

  const filteredTasks = activeFilter === 'all'
    ? tasks
    : tasks.filter(task => task.status === activeFilter)

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-gray-900">我的任务</h1>
        <p className="text-sm text-gray-500 mt-1">任务状态追踪与管理</p>
      </div>

      {/* 筛选器 */}
      <div className="bg-surface rounded-xl p-2 shadow-sm flex gap-2 overflow-x-auto">
        {filterOptions.map((option) => (
          <button
            key={option.id}
            onClick={() => setActiveFilter(option.id as TaskStatus | 'all')}
            className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-all duration-200 ${
              activeFilter === option.id
                ? 'bg-primary text-white'
                : 'text-gray-700 hover:bg-gray-100'
            }`}
          >
            {option.label}
            <span className={`ml-1.5 px-2 py-0.5 rounded text-xs ${
              activeFilter === option.id
                ? 'bg-white/20'
                : 'bg-gray-200'
            }`}>
              {option.count}
            </span>
          </button>
        ))}
      </div>

      {/* 任务列表 */}
      <div className="space-y-3">
        {filteredTasks.map((task) => {
          const StatusIcon = getStatusIcon(task.status)
          return (
            <div
              key={task.id}
              className={`p-4 bg-surface rounded-xl border-2 shadow-sm transition-all duration-200 ${
                task.status === 'error'
                  ? 'border-error/50'
                  : task.status === 'inProgress'
                  ? 'border-primary/50'
                  : 'border-transparent hover:border-gray-200'
              }`}
            >
              <div className="flex items-start gap-4">
                <div className={`p-2 rounded-lg ${getStatusStyles(task.status)} shrink-0`}>
                  <StatusIcon size={20} />
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="text-base font-medium text-gray-900">{task.title}</h3>
                      <p className="text-sm text-gray-500 mt-1">{task.type}</p>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusStyles(task.status)}`}>
                      {statusLabels[task.status]}
                    </span>
                  </div>

                  <div className="flex items-center justify-between mt-3">
                    <span className="text-xs text-gray-400">{task.time}</span>
                    <div className="flex gap-2">
                      {task.status === 'pending' && (
                        <button className="px-3 py-1.5 text-xs bg-primary text-white rounded hover:bg-primary/90 transition-colors">
                          开始执行
                        </button>
                      )}
                      {task.status === 'inProgress' && (
                        <button className="px-3 py-1.5 text-xs bg-error text-white rounded hover:bg-error/90 transition-colors">
                          暂停
                        </button>
                      )}
                      {task.status === 'error' && (
                        <button className="px-3 py-1.5 text-xs bg-primary text-white rounded hover:bg-primary/90 transition-colors">
                          人工处理
                        </button>
                      )}
                      <button className="px-3 py-1.5 text-xs bg-gray-100 text-gray-700 rounded hover:bg-gray-200 transition-colors">
                        详情
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )
        })}

        {filteredTasks.length === 0 && (
          <div className="flex flex-col items-center justify-center py-16 text-gray-400">
            <CheckCircle2 size={48} className="mb-3 opacity-20" />
            <p className="text-sm">暂无任务</p>
          </div>
        )}
      </div>

      {/* 统计卡片 */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-surface rounded-xl p-4 shadow-sm text-center">
          <p className="text-2xl font-semibold text-warning">{tasks.filter(t => t.status === 'pending').length}</p>
          <p className="text-xs text-gray-500 mt-1">待执行</p>
        </div>
        <div className="bg-surface rounded-xl p-4 shadow-sm text-center">
          <p className="text-2xl font-semibold text-primary">{tasks.filter(t => t.status === 'inProgress').length}</p>
          <p className="text-xs text-gray-500 mt-1">执行中</p>
        </div>
        <div className="bg-surface rounded-xl p-4 shadow-sm text-center">
          <p className="text-2xl font-semibold text-success">{tasks.filter(t => t.status === 'completed').length}</p>
          <p className="text-xs text-gray-500 mt-1">已完成</p>
        </div>
        <div className="bg-surface rounded-xl p-4 shadow-sm text-center">
          <p className="text-2xl font-semibold text-error">{tasks.filter(t => t.status === 'error').length}</p>
          <p className="text-xs text-gray-500 mt-1">异常</p>
        </div>
      </div>
    </div>
  )
}

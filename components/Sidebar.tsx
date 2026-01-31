"use client"

import { FileText, BarChart3, Smartphone, Plane, ClipboardList } from 'lucide-react'

interface SidebarProps {
  activeModule: string
  onModuleChange: (module: any) => void
}

const menuItems = [
  { id: 'content', label: '内容创作', icon: FileText, shortcut: '1', hint: '选题/文案/字幕' },
  { id: 'data', label: '数据统计', icon: BarChart3, shortcut: '2', hint: '平台数据/分析' },
  { id: 'operations', label: '运营提效', icon: Smartphone, shortcut: '3', hint: '发布/回复/应答' },
  { id: 'travel', label: '出行辅助', icon: Plane, shortcut: '4', hint: '景区/路线/住宿' },
  { id: 'tasks', label: '我的任务', icon: ClipboardList, shortcut: '5', hint: '待办/执行/完成' },
]

export default function Sidebar({ activeModule, onModuleChange }: SidebarProps) {
  return (
    <aside className="w-56 bg-white border-r border-border flex flex-col shrink-0">
      <nav className="flex-1 p-3 space-y-1">
        {menuItems.map((item) => {
          const Icon = item.icon
          const isActive = activeModule === item.id

          return (
            <button
              key={item.id}
              onClick={() => onModuleChange(item.id)}
              className={`group relative w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                isActive
                  ? 'bg-primary text-white'
                  : 'text-text-primary hover:bg-surfaceHover'
              }`}
              title={item.hint}
            >
              <Icon size={18} className="shrink-0" />
              <span className="text-sm font-medium flex-1 text-left">{item.label}</span>

              {/* 快捷键提示 */}
              <span
                className={`text-xs px-2 py-0.5 rounded ${
                  isActive
                    ? 'bg-white/20 text-white'
                    : 'bg-gray-100 text-text-tertiary group-hover:bg-gray-200'
                }`}
              >
                {item.shortcut}
              </span>

              {/* 悬浮提示 */}
              <div className="absolute left-full ml-2 px-2 py-1 bg-gray-900 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none z-10">
                {item.hint}
              </div>
            </button>
          )
        })}
      </nav>

      {/* 底部帮助提示 */}
      <div className="p-4 border-t border-border">
        <p className="text-xs text-text-tertiary text-center">
          使用数字键 1-5 快速切换
        </p>
      </div>
    </aside>
  )
}

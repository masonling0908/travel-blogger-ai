"use client"

import { useState } from 'react'
import TopNavigation from '@/components/TopNavigation'
import Sidebar from '@/components/Sidebar'
import NotificationCenter from '@/components/NotificationCenter'
import ContentCreation from '@/components/modules/ContentCreation'
import DataStatistics from '@/components/modules/DataStatistics'
import Operations from '@/components/modules/Operations'
import TravelAssistant from '@/components/modules/TravelAssistant'
import TaskManager from '@/components/modules/TaskManager'

type ModuleType = 'content' | 'data' | 'operations' | 'travel' | 'tasks'

export default function Home() {
  const [activeModule, setActiveModule] = useState<ModuleType>('content')
  const [allTasksPaused, setAllTasksPaused] = useState(false)

  const renderModule = () => {
    switch (activeModule) {
      case 'content':
        return <ContentCreation />
      case 'data':
        return <DataStatistics />
      case 'operations':
        return <Operations />
      case 'travel':
        return <TravelAssistant />
      case 'tasks':
        return <TaskManager />
      default:
        return <ContentCreation />
    }
  }

  return (
    <div className="flex h-screen flex-col bg-background">
      {/* 顶部导航栏 */}
      <TopNavigation
        allTasksPaused={allTasksPaused}
        onTogglePause={() => setAllTasksPaused(!allTasksPaused)}
      />

      {/* 主体区域 */}
      <div className="flex flex-1 overflow-hidden">
        {/* 左侧功能栏 */}
        <Sidebar
          activeModule={activeModule}
          onModuleChange={setActiveModule}
        />

        {/* 中间操作区 */}
        <main className="flex-1 overflow-auto p-6">
          {renderModule()}
        </main>

        {/* 右侧消息提醒栏 */}
        <NotificationCenter />
      </div>
    </div>
  )
}

/**
 * 应用入口文件
 * 负责 React 应用的挂载和全局样式的导入
 */
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App'

// 获取根容器
const rootElement = document.getElementById('root')

// 创建 React 根节点并挂载应用
if (rootElement) {
  createRoot(rootElement).render(
    <StrictMode>
      <App />
    </StrictMode>,
  )
} else {
  console.error('Root element not found')
}

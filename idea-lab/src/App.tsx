import { ConfigProvider, Layout, Result, Tabs, Typography } from 'antd'
import { Navigate, Route, Routes, useLocation, useNavigate } from 'react-router-dom'
import appPages, { defaultRoute } from './pageRegistry'
import './App.css'

const { Header, Content } = Layout

function App() {
  const location = useLocation()
  const navigate = useNavigate()
  const pages = appPages

  const normalisedPath = normalisePath(location.pathname)
  const activePage = pages.find((page) => normalisePath(page.route) === normalisedPath)
  const activeKey = activePage?.route ?? (pages.length > 0 ? pages[0].route : undefined)

  const tabItems = pages.map((page) => ({
    key: page.route,
    label: page.title,
  }))

  const handleTabChange = (key: string) => {
    const target = normalisePath(key)
    if (target !== normalisedPath) {
      navigate(key)
    }
  }

  return (
    <ConfigProvider theme={{ token: { colorPrimary: '#1677ff' } }}>
      <Layout className="app-shell">
        <Header className="app-header">
          <Typography.Title level={3} className="app-title">
            星辰智识馆
          </Typography.Title>
          <Typography.Text type="secondary">沉浸式掌握前端技术栈的案例与笔记。</Typography.Text>
        </Header>
        <Content className="app-content">
          {pages.length > 0 ? (
            <>
              <Tabs
                activeKey={activeKey}
                items={tabItems}
                onChange={handleTabChange}
                className="app-tabs"
              />
              <div className="app-page-container">
                <Routes>
                  <Route path="/" element={<Navigate to={defaultRoute} replace />} />
                  {pages.map((page) => (
                    <Route key={page.id} path={page.route} element={<page.Component />} />
                  ))}
                  <Route
                    path="*"
                    element={
                      <Result
                        status="404"
                        title="页面不存在"
                        subTitle="请检查路由或创建对应的页面目录。"
                      />
                    }
                  />
                </Routes>
              </div>
            </>
          ) : (
            <Result
              status="info"
              title="没有发现页面"
              subTitle="在 src/pages/<your-page>/index.tsx 中导出 React 组件即可创建新页面。"
            />
          )}
        </Content>
      </Layout>
    </ConfigProvider>
  )
}

export default App

function normalisePath(path: string): string {
  return path.replace(/\\+/g, '/').replace(/\/+$/, '') || '/'
}



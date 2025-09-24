import { Card, List, Space, Tabs, Tag, Typography, Row, Col, Button, Input, Checkbox, Select, Alert, Spin, Progress, Divider, Switch } from 'antd'
import type { CSSProperties, FC } from 'react'
import type { TabsProps } from 'antd'
import { useState, useMemo, useEffect, useCallback } from 'react'

export const pageMeta = {
  title: 'Vue Lab',
  order: 6,
  description: '聚焦 Vue 3 组合式 API、组件通信到工程化配置的系统教学。',
}

type Lesson = {
  title: string
  description: string
  snippet: string
  keywords?: string[]
  demoComponent?: FC
}

// Vue演示组件（在React中模拟Vue行为）
const VueSetupDemo: FC = () => {
  const [count, setCount] = useState(0)
  const [title] = useState('Vue Lab')
  
  const increment = () => setCount(c => c + 1)

  return (
    <Space direction="vertical" style={{ width: '100%' }}>
      <Typography.Text strong>Vue组件演示：</Typography.Text>
      <Card size="small" style={{ textAlign: 'center' }}>
        <Typography.Title level={4} style={{ margin: '8px 0' }}>{title}</Typography.Title>
        <Button type="primary" onClick={increment}>
          点击次数: {count}
        </Button>
      </Card>
    </Space>
  )
}

const VueDirectiveDemo: FC = () => {
  const [message, setMessage] = useState('Hello Vue!')
  const [isVisible, setIsVisible] = useState(true)
  const [items] = useState(['苹果', '香蕉', '橙子'])

  return (
    <Space direction="vertical" style={{ width: '100%' }}>
      <Typography.Text strong>Vue指令演示：</Typography.Text>
      <Card size="small">
        <Space direction="vertical" style={{ width: '100%' }}>
          <Input 
            placeholder="输入消息" 
            value={message} 
            onChange={(e) => setMessage(e.target.value)}
            addonBefore="v-model"
          />
          <Typography.Text>消息: {message}</Typography.Text>
          
          <Checkbox 
            checked={isVisible} 
            onChange={(e) => setIsVisible(e.target.checked)}
          >
            v-show 控制显示
          </Checkbox>
          
          {isVisible && (
            <div style={{ padding: 8, backgroundColor: '#f0f0f0', borderRadius: 4 }}>
              <Typography.Text>条件渲染的内容</Typography.Text>
            </div>
          )}
          
          <div>
            <Typography.Text strong>v-for 列表渲染:</Typography.Text>
            <ul style={{ margin: '8px 0', paddingLeft: 20 }}>
              {items.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          </div>
        </Space>
      </Card>
    </Space>
  )
}

const VueComputedDemo: FC = () => {
  const [firstName, setFirstName] = useState('张')
  const [lastName, setLastName] = useState('三')
  
  const fullName = useMemo(() => `${firstName}${lastName}`, [firstName, lastName])

  return (
    <Space direction="vertical" style={{ width: '100%' }}>
      <Typography.Text strong>Vue计算属性演示：</Typography.Text>
      <Card size="small">
        <Space direction="vertical" style={{ width: '100%' }}>
          <Input 
            placeholder="姓" 
            value={firstName} 
            onChange={(e) => setFirstName(e.target.value)}
            addonBefore="姓"
          />
          <Input 
            placeholder="名" 
            value={lastName} 
            onChange={(e) => setLastName(e.target.value)}
            addonBefore="名"
          />
          <Typography.Text strong style={{ color: '#1677ff' }}>
            全名: {fullName}
          </Typography.Text>
          <Typography.Text type="secondary" style={{ fontSize: 12 }}>
            计算属性会自动响应依赖变化
          </Typography.Text>
        </Space>
      </Card>
    </Space>
  )
}

const VueWatchDemo: FC = () => {
  const [count, setCount] = useState(0)
  const [logs, setLogs] = useState<string[]>([])

  // 模拟Vue的watch效果
  useState(() => {
    setLogs(prev => [...prev, `初始值: ${count}`])
  })

  const increment = () => {
    const newCount = count + 1
    setCount(newCount)
    setLogs(prev => [...prev, `count变化: ${count} -> ${newCount}`])
  }

  const reset = () => {
    setCount(0)
    setLogs(prev => [...prev, `count重置: ${count} -> 0`])
  }

  return (
    <Space direction="vertical" style={{ width: '100%' }}>
      <Typography.Text strong>Vue侦听器演示：</Typography.Text>
      <Card size="small">
        <Space direction="vertical" style={{ width: '100%' }}>
          <Typography.Text>当前值: {count}</Typography.Text>
          <Space>
            <Button onClick={increment} size="small">+1</Button>
            <Button onClick={reset} size="small">重置</Button>
          </Space>
          <div style={{ maxHeight: 100, overflow: 'auto', backgroundColor: '#f7f7f7', padding: 8, borderRadius: 4 }}>
            <Typography.Text strong>侦听日志:</Typography.Text>
            {logs.slice(-5).map((log, index) => (
              <div key={index} style={{ fontSize: 12, fontFamily: 'monospace' }}>
                {log}
              </div>
            ))}
          </div>
        </Space>
      </Card>
    </Space>
  )
}

// 创建应用演示
const VueAppDemo: FC = () => {
  const [mounted, setMounted] = useState(false)
  const [plugins, setPlugins] = useState<string[]>([])
  
  const createApp = () => {
    setMounted(true)
    setPlugins(['Router', 'Pinia'])
  }

  const unmount = () => {
    setMounted(false)
    setPlugins([])
  }

  return (
    <Space direction="vertical" style={{ width: '100%' }}>
      <Space>
        <Button onClick={createApp} type="primary" disabled={mounted}>
          创建应用
        </Button>
        <Button onClick={unmount} disabled={!mounted}>
          卸载应用
        </Button>
      </Space>
      {mounted && (
        <Alert 
          message="应用已挂载" 
          description={`已注册插件: ${plugins.join(', ')}`}
          type="success" 
          showIcon 
        />
      )}
    </Space>
  )
}

// script setup演示
const VueScriptSetupDemo: FC = () => {
  const [count, setCount] = useState(0)
  const [initial, setInitial] = useState(10)
  
  const double = useMemo(() => count * 2, [count])
  
  const increment = useCallback(() => {
    setCount(prev => prev + 1)
  }, [])

  const updateInitial = useCallback((value: number) => {
    setInitial(value)
    setCount(value)
  }, [])

  return (
    <Space direction="vertical" style={{ width: '100%' }}>
      <Space>
        <Typography.Text>初始值:</Typography.Text>
        <Input 
          type="number" 
          value={initial} 
          onChange={e => updateInitial(Number(e.target.value))}
          style={{ width: 80 }}
        />
      </Space>
      <Button onClick={increment}>
        计数: {count} / 双倍: {double}
      </Button>
      <Typography.Text type="secondary" style={{ fontSize: 12 }}>
        模拟 script setup 语法糖
      </Typography.Text>
    </Space>
  )
}

// 表单双向绑定演示
const VueFormDemo: FC = () => {
  const [form, setForm] = useState({
    title: '',
    price: 0,
    slug: '',
    status: 'draft'
  })

  const updateField = (field: string, value: any) => {
    setForm(prev => ({ ...prev, [field]: value }))
  }

  return (
    <Space direction="vertical" style={{ width: '100%' }}>
      <Space direction="vertical" style={{ width: '100%' }}>
        <Input 
          placeholder="标题"
          value={form.title}
          onChange={e => updateField('title', e.target.value.trim())}
        />
        <Input 
          type="number"
          placeholder="价格"
          value={form.price}
          onChange={e => updateField('price', Number(e.target.value))}
        />
        <Input 
          placeholder="Slug"
          value={form.slug}
          onChange={e => updateField('slug', e.target.value)}
        />
        <Select 
          value={form.status}
          onChange={value => updateField('status', value)}
          style={{ width: '100%' }}
        >
          <Select.Option value="draft">草稿</Select.Option>
          <Select.Option value="published">已发布</Select.Option>
        </Select>
      </Space>
      <Divider />
      <Typography.Text strong>表单数据:</Typography.Text>
      <pre style={{ fontSize: 12, background: '#f5f5f5', padding: 8, borderRadius: 4 }}>
        {JSON.stringify(form, null, 2)}
      </pre>
    </Space>
  )
}

// ref与reactive演示
const VueReactivityDemo: FC = () => {
  const [counter, setCounter] = useState(0)
  const [state, setState] = useState({ loading: false, user: null })
  
  const toggleLoading = () => {
    setState(prev => ({ ...prev, loading: !prev.loading }))
  }

  const setUser = () => {
    setState(prev => ({ 
      ...prev, 
      user: prev.user ? null : { name: 'Vue User', id: 1 }
    }))
  }

  return (
    <Space direction="vertical" style={{ width: '100%' }}>
      <Space>
        <Button onClick={() => setCounter(c => c + 1)}>
          计数器 (ref): {counter}
        </Button>
      </Space>
      <Space>
        <Button onClick={toggleLoading}>
          {state.loading ? '停止加载' : '开始加载'}
        </Button>
        <Button onClick={setUser}>
          {state.user ? '登出' : '登录'}
        </Button>
      </Space>
      <Typography.Text type="secondary">
        状态 (reactive): loading={String(state.loading)}, user={state.user?.name || 'null'}
      </Typography.Text>
    </Space>
  )
}

// 浅层响应演示
const VueShallowDemo: FC = () => {
  const [chart, setChart] = useState<any>(null)
  const [debounced, setDebounced] = useState('')
  const [input, setInput] = useState('')

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebounced(input)
    }, 300)
    return () => clearTimeout(timer)
  }, [input])

  const createChart = () => {
    setChart({ type: 'line', data: [1, 2, 3] })
  }

  return (
    <Space direction="vertical" style={{ width: '100%' }}>
      <Button onClick={createChart} disabled={!!chart}>
        创建图表 (markRaw)
      </Button>
      {chart && (
        <Alert 
          message="图表已创建" 
          description={`类型: ${chart.type}, 数据: ${chart.data.join(', ')}`}
          type="success" 
        />
      )}
      <Input 
        placeholder="防抖输入 (customRef)"
        value={input}
        onChange={e => setInput(e.target.value)}
      />
      <Typography.Text type="secondary">
        防抖值: {debounced}
      </Typography.Text>
    </Space>
  )
}

// 异步副作用演示
const VueAsyncDemo: FC = () => {
  const [keyword, setKeyword] = useState('vue')
  const [result, setResult] = useState<string[]>([])
  const [loading, setLoading] = useState(false)

  const search = useCallback(async (value: string) => {
    setLoading(true)
    try {
      // 模拟搜索
      await new Promise(resolve => setTimeout(resolve, 1000))
      const mockResults = ['Vue 3', 'Vue Router', 'Pinia', 'Vite'].filter(item => 
        item.toLowerCase().includes(value.toLowerCase())
      )
      setResult(mockResults)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    if (keyword) {
      search(keyword)
    }
  }, [keyword, search])

  return (
    <Space direction="vertical" style={{ width: '100%' }}>
      <Input 
        placeholder="搜索关键词"
        value={keyword}
        onChange={e => setKeyword(e.target.value)}
        suffix={loading ? <Spin size="small" /> : null}
      />
      <List
        size="small"
        dataSource={result}
        renderItem={item => <List.Item>{item}</List.Item>}
      />
    </Space>
  )
}

// Props与Emits演示
const VuePropsDemo: FC = () => {
  const [expanded, setExpanded] = useState(false)
  const [items] = useState(['Vue 3', 'Composition API', 'TypeScript'])

  const toggle = () => {
    setExpanded(!expanded)
  }

  return (
    <Space direction="vertical" style={{ width: '100%' }}>
      <Card>
        <div onClick={toggle} style={{ cursor: 'pointer', userSelect: 'none' }}>
          <Typography.Text strong>
            {expanded ? '折叠' : '展开'} 列表
          </Typography.Text>
        </div>
        {expanded && (
          <ul style={{ marginTop: 8, paddingLeft: 20 }}>
            {items.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
        )}
      </Card>
    </Space>
  )
}

// 插槽演示
const VueSlotsDemo: FC = () => {
  const [record] = useState({ name: 'Vue Component', status: 'active' })
  const [actions] = useState(['编辑', '删除', '复制'])

  return (
    <Card 
      title="组件标题 (具名插槽)"
      extra={<Button size="small">操作</Button>}
    >
      <div style={{ padding: '16px 0' }}>
        <Typography.Text>
          记录: {record.name} - {record.status}
        </Typography.Text>
        <Typography.Text type="secondary" style={{ display: 'block', marginTop: 8 }}>
          (作用域插槽传递数据)
        </Typography.Text>
      </div>
      <div style={{ borderTop: '1px solid #f0f0f0', paddingTop: 16 }}>
        <Space>
          {actions.map(action => (
            <Button key={action} size="small">{action}</Button>
          ))}
        </Space>
        <Typography.Text type="secondary" style={{ display: 'block', marginTop: 8 }}>
          (footer 插槽)
        </Typography.Text>
      </div>
    </Card>
  )
}

// 依赖注入演示
const VueInjectDemo: FC = () => {
  const [theme, setTheme] = useState({ primary: '#1677ff' })
  const [provided, setProvided] = useState(false)

  const provideTheme = () => {
    setProvided(true)
  }

  const changeTheme = () => {
    setTheme({ primary: theme.primary === '#1677ff' ? '#52c41a' : '#1677ff' })
  }

  return (
    <Space direction="vertical" style={{ width: '100%' }}>
      <Button onClick={provideTheme} disabled={provided}>
        提供主题 (provide)
      </Button>
      {provided && (
        <>
          <Button onClick={changeTheme}>
            切换主题色
          </Button>
          <div 
            style={{ 
              padding: 16, 
              backgroundColor: theme.primary + '20',
              border: `2px solid ${theme.primary}`,
              borderRadius: 6 
            }}
          >
            <Typography.Text style={{ color: theme.primary }}>
              当前主题色: {theme.primary}
            </Typography.Text>
          </div>
        </>
      )}
    </Space>
  )
}

// 可复用逻辑演示
const VueComposableDemo: FC = () => {
  const [data, setData] = useState<any>(null)
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  const useFetch = async (url: string) => {
    setLoading(true)
    setError(null)
    try {
      // 模拟fetch
      await new Promise(resolve => setTimeout(resolve, 1000))
      if (Math.random() > 0.7) {
        throw new Error('网络错误')
      }
      setData({ message: '数据获取成功', timestamp: Date.now() })
    } catch (err) {
      setError((err as Error).message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <Space direction="vertical" style={{ width: '100%' }}>
      <Button onClick={() => useFetch('/api/data')} loading={loading}>
        获取数据 (useFetch)
      </Button>
      {loading && <Spin />}
      {error && <Alert message={error} type="error" />}
      {data && (
        <Alert 
          message={data.message} 
          description={`时间戳: ${data.timestamp}`}
          type="success" 
        />
      )}
    </Space>
  )
}

// 生命周期演示
const VueLifecycleDemo: FC = () => {
  const [mounted, setMounted] = useState(false)
  const [logs, setLogs] = useState<string[]>([])

  const addLog = (message: string) => {
    setLogs(prev => [...prev.slice(-4), `${new Date().toLocaleTimeString()}: ${message}`])
  }

  useEffect(() => {
    if (mounted) {
      addLog('onMounted')
      return () => {
        addLog('onUnmounted')
      }
    }
  }, [mounted])

  const toggleMount = () => {
    setMounted(!mounted)
  }

  return (
    <Space direction="vertical" style={{ width: '100%' }}>
      <Button onClick={toggleMount}>
        {mounted ? '卸载' : '挂载'}组件
      </Button>
      <List
        size="small"
        header={<Typography.Text strong>生命周期日志:</Typography.Text>}
        dataSource={logs}
        renderItem={log => <List.Item style={{ fontSize: 12 }}>{log}</List.Item>}
      />
    </Space>
  )
}

// Vue Router演示
const VueRouterDemo: FC = () => {
  const [currentRoute, setCurrentRoute] = useState('/')
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  
  const routes = [
    { path: '/', name: '首页', requiresAuth: false },
    { path: '/user/123', name: '用户详情', requiresAuth: true },
    { path: '/login', name: '登录', requiresAuth: false }
  ]

  const navigate = (path: string) => {
    const route = routes.find(r => r.path === path)
    if (route?.requiresAuth && !isAuthenticated) {
      setCurrentRoute('/login')
      return
    }
    setCurrentRoute(path)
  }

  return (
    <Space direction="vertical" style={{ width: '100%' }}>
      <Space>
        <Switch 
          checked={isAuthenticated}
          onChange={setIsAuthenticated}
          checkedChildren="已登录"
          unCheckedChildren="未登录"
        />
      </Space>
      <Space wrap>
        {routes.map(route => (
          <Button 
            key={route.path}
            type={currentRoute === route.path ? 'primary' : 'default'}
            onClick={() => navigate(route.path)}
          >
            {route.name}
          </Button>
        ))}
      </Space>
      <Alert 
        message={`当前路由: ${currentRoute}`}
        type="info"
      />
    </Space>
  )
}

// Pinia Store演示
const VuePiniaDemo: FC = () => {
  const [profile, setProfile] = useState<any>(null)
  const [loading, setLoading] = useState(false)

  const isLogin = useMemo(() => Boolean(profile), [profile])

  const login = async () => {
    setLoading(true)
    try {
      await new Promise(resolve => setTimeout(resolve, 1000))
      setProfile({ name: 'Vue Developer', id: 1, email: 'vue@example.com' })
    } finally {
      setLoading(false)
    }
  }

  const logout = () => {
    setProfile(null)
  }

  return (
    <Space direction="vertical" style={{ width: '100%' }}>
      <Space>
        {!isLogin ? (
          <Button onClick={login} loading={loading} type="primary">
            登录
          </Button>
        ) : (
          <Button onClick={logout}>
            登出
          </Button>
        )}
      </Space>
      {isLogin && (
        <Card size="small">
          <Typography.Text strong>用户信息:</Typography.Text>
          <div style={{ marginTop: 8 }}>
            <div>姓名: {profile.name}</div>
            <div>邮箱: {profile.email}</div>
            <div>ID: {profile.id}</div>
          </div>
        </Card>
      )}
    </Space>
  )
}

// Suspense演示
const VueSuspenseDemo: FC = () => {
  const [showAsync, setShowAsync] = useState(false)
  const [asyncData, setAsyncData] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  const loadAsyncComponent = async () => {
    setLoading(true)
    setShowAsync(true)
    try {
      await new Promise(resolve => setTimeout(resolve, 2000))
      setAsyncData('异步组件加载完成!')
    } finally {
      setLoading(false)
    }
  }

  const reset = () => {
    setShowAsync(false)
    setAsyncData(null)
    setLoading(false)
  }

  return (
    <Space direction="vertical" style={{ width: '100%' }}>
      <Space>
        <Button onClick={loadAsyncComponent} disabled={showAsync}>
          加载异步组件
        </Button>
        <Button onClick={reset}>
          重置
        </Button>
      </Space>
      {showAsync && (
        <Card>
          {loading ? (
            <div style={{ textAlign: 'center', padding: 20 }}>
              <Spin tip="加载中..." />
            </div>
          ) : (
            <Alert message={asyncData} type="success" />
          )}
        </Card>
      )}
    </Space>
  )
}

// Vite配置演示
const VueViteDemo: FC = () => {
  const [config, setConfig] = useState({
    alias: false,
    scss: false,
    plugins: [] as string[]
  })

  const toggleFeature = (feature: string) => {
    setConfig(prev => ({
      ...prev,
      [feature]: !prev[feature as keyof typeof prev]
    }))
  }

  const addPlugin = (plugin: string) => {
    setConfig(prev => ({
      ...prev,
      plugins: prev.plugins.includes(plugin) 
        ? prev.plugins.filter(p => p !== plugin)
        : [...prev.plugins, plugin]
    }))
  }

  return (
    <Space direction="vertical" style={{ width: '100%' }}>
      <Space direction="vertical">
        <Checkbox 
          checked={config.alias}
          onChange={() => toggleFeature('alias')}
        >
          路径别名 (@/src)
        </Checkbox>
        <Checkbox 
          checked={config.scss}
          onChange={() => toggleFeature('scss')}
        >
          SCSS 预处理器
        </Checkbox>
      </Space>
      <Space wrap>
        {['vue', 'typescript', 'eslint'].map(plugin => (
          <Button 
            key={plugin}
            size="small"
            type={config.plugins.includes(plugin) ? 'primary' : 'default'}
            onClick={() => addPlugin(plugin)}
          >
            {plugin}
          </Button>
        ))}
      </Space>
      <Alert 
        message="Vite 配置"
        description={`别名: ${config.alias}, SCSS: ${config.scss}, 插件: ${config.plugins.join(', ') || '无'}`}
        type="info"
      />
    </Space>
  )
}

// 组件测试演示
const VueTestingDemo: FC = () => {
  const [testResults, setTestResults] = useState<Array<{ name: string; status: 'pass' | 'fail' }>>([])
  
  const runTests = () => {
    const tests = [
      { name: 'Counter increments on click', status: Math.random() > 0.2 ? 'pass' : 'fail' },
      { name: 'Props are passed correctly', status: Math.random() > 0.1 ? 'pass' : 'fail' },
      { name: 'Emits work as expected', status: Math.random() > 0.3 ? 'pass' : 'fail' }
    ] as const
    
    setTestResults(tests)
  }

  return (
    <Space direction="vertical" style={{ width: '100%' }}>
      <Button onClick={runTests} type="primary">
        运行测试 (@vue/test-utils)
      </Button>
      {testResults.length > 0 && (
        <List
          size="small"
          dataSource={testResults}
          renderItem={test => (
            <List.Item>
              <Space>
                <Typography.Text 
                  type={test.status === 'pass' ? 'success' : 'danger'}
                >
                  {test.status === 'pass' ? '✓' : '✗'}
                </Typography.Text>
                <Typography.Text>{test.name}</Typography.Text>
              </Space>
            </List.Item>
          )}
        />
      )}
    </Space>
  )
}

// SSR演示
const VueSSRDemo: FC = () => {
  const [rendered, setRendered] = useState(false)
  const [html, setHtml] = useState('')
  const [hydrated, setHydrated] = useState(false)

  const renderToString = async () => {
    setRendered(true)
    // 模拟服务端渲染
    await new Promise(resolve => setTimeout(resolve, 1000))
    setHtml('<div id="app"><h1>Vue SSR App</h1><p>服务端渲染内容</p></div>')
  }

  const hydrate = () => {
    setHydrated(true)
  }

  const reset = () => {
    setRendered(false)
    setHtml('')
    setHydrated(false)
  }

  return (
    <Space direction="vertical" style={{ width: '100%' }}>
      <Space>
        <Button onClick={renderToString} disabled={rendered}>
          服务端渲染
        </Button>
        <Button onClick={hydrate} disabled={!rendered || hydrated}>
          客户端激活
        </Button>
        <Button onClick={reset}>
          重置
        </Button>
      </Space>
      {html && (
        <Card 
          title="渲染结果"
          extra={hydrated ? <Tag color="green">已激活</Tag> : <Tag>静态</Tag>}
        >
          <pre style={{ fontSize: 12, background: '#f5f5f5', padding: 8, borderRadius: 4 }}>
            {html}
          </pre>
        </Card>
      )}
    </Space>
  )
}

interface Section {
  key: string
  label: string
  description: string
  lessons: Lesson[]
}

const sections: Section[] = [
  {
    key: 'setup',
    label: '项目初始化',
    description: '了解 Vue 应用的启动流程、单文件组件结构以及与 TypeScript 的最佳实践。',
    lessons: [
      {
        title: '创建应用与挂载',
        description: 'createApp 返回根实例，可在挂载前通过 use 注册插件、通过 provide 注册依赖。',
        keywords: ['createApp', 'mount', 'provide'],
        snippet: [
          'import { createApp } from "vue"',
          'import App from "./App.vue"',
          'const app = createApp(App)',
          'app.provide("apiBase", "https://api.example.com")',
          'app.mount("#app")',
        ].join('\n'),
        demoComponent: VueAppDemo,
      },
      {
        title: '单文件组件结构',
        description: 'SFC 默认由 template / script / style 三部分组成，可通过 lang 指定 TypeScript 或预处理器。',
        keywords: ['SFC', 'template', 'lang'],
        snippet: [
          '<template>',
          '  <h1>{{ title }}</h1>',
          '  <BaseButton primary @click="increment" />',
          '</template>',
          '',
          '<script lang="ts">',
          'import { defineComponent, ref } from "vue"',
          'export default defineComponent({',
          '  setup() {',
          '    const count = ref(0)',
          '    const increment = () => count.value++',
          '    return { title: "Vue Lab", count, increment }',
          '  },',
          '})',
          '</script>',
          '',
          '<style scoped>',
          'h1 { font-weight: 600; }',
          '</style>',
        ].join('\n'),
        demoComponent: VueSetupDemo,
      },
      {
        title: '<script setup> 与类型声明',
        description: 'script setup 语法糖支持顶层使用 defineProps / defineEmits，搭配泛型即可获得完整类型提示。',
        keywords: ['script setup', 'defineProps', 'defineEmits'],
        snippet: [
          '<script setup lang="ts">',
          'import { ref, computed } from "vue"',
          'const props = defineProps<{ initial?: number }>()',
          'const emit = defineEmits<{ (e: "update", value: number): void }>()',
          'const count = ref(props.initial ?? 0)',
          'const double = computed(() => count.value * 2)',
          'const increment = () => {',
          '  count.value++',
          '  emit("update", count.value)',
          '}',
          '</script>',
          '',
          '<template>',
          '  <button @click="increment">',
          '    {{ count }} / {{ double }}',
          '  </button>',
          '</template>',
        ].join('\n'),
        demoComponent: VueScriptSetupDemo,
      },
    ],
  },
  {
    key: 'template',
    label: '模板语法',
    description: '理解常用指令、条件与列表渲染、双向绑定以及事件修饰符，让模板保持声明式风格。',
    lessons: [
      {
        title: '指令系统与条件渲染',
        description: 'v-bind、v-on、v-if/v-else/v-show、v-for 是最常用的指令组合，:key 能提升列表性能。',
        keywords: ['v-bind', 'v-on', 'v-for', 'v-if'],
        snippet: [
          '<template>',
          '  <input v-model.trim="keyword" placeholder="关键字" />',
          '  <p v-if="items.length === 0">暂无数据</p>',
          '  <ul v-else>',
          '    <li v-for="item in items" :key="item.id">',
          '      <span :class="{ active: item.id === activeId }">{{ item.name }}</span>',
          '    </li>',
          '  </ul>',
          '</template>',
        ].join('\n'),
        demoComponent: VueDirectiveDemo,
      },
      {
        title: '表单双向绑定与修饰符',
        description: 'v-model 支持自定义 prop / event，内置 trim、number、lazy 等修饰符应对不同场景。',
        keywords: ['v-model', '修饰符', '组件绑定'],
        snippet: [
          '<ChildInput v-model:title="form.title" v-model:price.number="form.price" />',
          '<input v-model.lazy="form.slug" placeholder="Slug" />',
          '<select v-model="selected">',
          '  <option value="draft">草稿</option>',
          '  <option value="published">已发布</option>',
          '</select>',
        ].join('\n'),
        demoComponent: VueFormDemo,
      },
      {
        title: '计算属性与侦听器',
        description: 'computed 缓存派生状态，watch / watchEffect 订阅变化并可控制清理与深度侦听。',
        keywords: ['computed', 'watch', 'watchEffect'],
        snippet: [
          'const filtered = computed(() =>',
          '  items.value.filter((item) => item.includes(keyword.value))',
          ')',
          'watch(filtered, (next, prev) => {',
          '  console.log("changed", prev.length, "=>", next.length)',
          '}, { immediate: true })',
          'watchEffect((onCleanup) => {',
          '  const stop = subscribe(() => console.log("tick"))',
          '  onCleanup(() => stop())',
          '})',
        ].join('\n'),
        demoComponent: VueComputedDemo,
      },
    ],
  },
  {
    key: 'reactivity',
    label: '响应式系统',
    description: '掌握 ref / reactive / shallowRef / markRaw 等 API，理解依赖收集与触发更新的成本。',
    lessons: [
      {
        title: 'ref 与 reactive 差异',
        description: 'ref 更适合原始值与解构场景，reactive 适合嵌套对象，组合使用时可借助 toRefs。',
        keywords: ['ref', 'reactive', 'toRefs'],
        snippet: [
          'const counter = ref(0)',
          'const state = reactive({ loading: false, user: null as User | null })',
          'watchEffect(() => {',
          '  console.log(counter.value, state.loading)',
          '})',
          'const exposed = toRefs(state)',
        ].join('\n'),
        demoComponent: VueReactivityDemo,
      },
      {
        title: '浅层响应与逃逸',
        description: 'shallowReactive / shallowRef 仅追踪第一层，markRaw 可以跳过响应式转换，用于第三方实例。',
        keywords: ['shallowRef', 'markRaw', 'customRef'],
        snippet: [
          'const chart = shallowRef<Chart | null>(null)',
          'onMounted(() => {',
          '  chart.value = markRaw(createChart())',
          '})',
          'const debounced = customRef<number>((track, trigger) => {',
          '  let timeout: number',
          '  let value = 0',
          '  return {',
          '    get() { track(); return value }',
          '    set(next) {',
          '      clearTimeout(timeout)',
          '      timeout = window.setTimeout(() => { value = next; trigger() }, 200)',
          '    },',
          '  }',
          '})',
        ].join('\n'),
        demoComponent: VueShallowDemo,
      },
      {
        title: '异步副作用与可组合逻辑',
        description: 'watch 支持直接返回清理函数，搭配 flush 选项和 onScopeDispose 管理异步任务。',
        keywords: ['watch', 'onScopeDispose', 'flush'],
        snippet: [
          'const keyword = ref("vue")',
          'const result = ref<string[]>([])',
          'watch(keyword, async (value, _, onCleanup) => {',
          '  const controller = new AbortController()',
          '  onCleanup(() => controller.abort())',
          '  const data = await search(value, { signal: controller.signal })',
          '  result.value = data',
          '}, { flush: "post" })',
        ].join('\n'),
        demoComponent: VueAsyncDemo,
      },
    ],
  },
  {
    key: 'components',
    label: '组件通信',
    description: '通过 props / emits / slots / provide & inject 等机制组织组件层级与可复用能力。',
    lessons: [
      {
        title: 'Props 与 Emits 声明',
        description: '使用 defineProps / defineEmits 或 Options API 明确组件的输入输出，便于类型推断。',
        keywords: ['props', 'emits', 'TypeScript'],
        snippet: [
          '<script setup lang="ts">',
          'const props = defineProps<{',
          '  expanded?: boolean',
          '  items: string[]',
          '}>()',
          'const emit = defineEmits<{ (e: "toggle", value: boolean): void }>()',
          'const toggle = () => emit("toggle", !props.expanded)',
          '</script>',
          '',
          '<template>',
          '  <section>',
          '    <header @click="toggle">{{ props.expanded ? "折叠" : "展开" }}</header>',
          '    <ul v-show="props.expanded">',
          '      <li v-for="item in props.items" :key="item">{{ item }}</li>',
          '    </ul>',
          '  </section>',
          '</template>',
        ].join('\n'),
        demoComponent: VuePropsDemo,
      },
      {
        title: '插槽与作用域插槽',
        description: '默认插槽、具名插槽、作用域插槽可组合形成模板片段复用能力，v-slot 解构参数。',
        keywords: ['slots', 'v-slot', '作用域插槽'],
        snippet: [
          '<Card>',
          '  <template #title>',
          '    <slot name="title" />',
          '  </template>',
          '  <section class="content">',
          '    <slot :record="record" />',
          '  </section>',
          '  <template #footer="{ actions }">',
          '    <slot name="actions" :actions="actions" />',
          '  </template>',
          '</Card>',
        ].join('\n'),
        demoComponent: VueSlotsDemo,
      },
      {
        title: '依赖注入与跨层通信',
        description: 'provide / inject 适合跨层级共享实例，也可通过 symbol 防止命名冲突并配合类型标注。',
        keywords: ['provide', 'inject', 'symbol'],
        snippet: [
          'const ThemeKey = Symbol("theme")',
          'provide(ThemeKey, reactive({ primary: "#1677ff" }))',
          'const theme = inject<{ primary: string }>(ThemeKey)',
          'if (!theme) { throw new Error("missing theme") }',
        ].join('\n'),
        demoComponent: VueInjectDemo,
      },
    ],
  },
  {
    key: 'composition',
    label: '组合式 API',
    description: '通过自定义 hooks 抽离逻辑，掌握生命周期钩子、模块化拆分与依赖注入。',
    lessons: [
      {
        title: '抽离可复用逻辑',
        description: '组合式函数按命名以 use* 开头，返回响应式数据与操作函数，实现逻辑复用与测试。',
        keywords: ['composable', 'useFetch', '测试'],
        snippet: [
          'export function useFetch<T>(url: string) {',
          '  const data = ref<T | null>(null)',
          '  const error = ref<Error | null>(null)',
          '  const loading = ref(false)',
          '  const execute = async () => {',
          '    loading.value = true',
          '    try {',
          '      const res = await fetch(url)',
          '      data.value = (await res.json()) as T',
          '    } catch (err) {',
          '      error.value = err as Error',
          '    } finally {',
          '      loading.value = false',
          '    }',
          '  }',
          '  onMounted(execute)',
          '  return { data, error, loading, execute }',
          '}',
        ].join('\n'),
        demoComponent: VueComposableDemo,
      },
      {
        title: '生命周期钩子',
        description: 'onMounted / onUnmounted / onUpdated / onActivated 等钩子只能在 setup 或组合式函数中调用。',
        keywords: ['onMounted', 'onUnmounted', 'onUpdated'],
        snippet: [
          'onMounted(() => console.log("mounted"))',
          'onActivated(() => console.log("keep-alive active"))',
          'onBeforeUnmount(() => cleanup())',
        ].join('\n'),
        demoComponent: VueLifecycleDemo,
      },
      {
        title: '依赖注入与可组合服务',
        description: '使用 inject + 自定义组合式函数构建应用级服务，可结合 provideScope / getCurrentInstance。',
        keywords: ['inject', '服务化', 'getCurrentInstance'],
        snippet: [
          'export function useTheme() {',
          '  const instance = getCurrentInstance()',
          '  const theme = inject(ThemeKey, instance?.appContext.config.globalProperties.theme)',
          '  return computed(() => theme?.primary ?? "#1677ff")',
          '}',
        ].join('\n'),
      },
    ],
  },
  {
    key: 'routerState',
    label: '路由与状态管理',
    description: 'Vue Router 4 与 Pinia 是官方推荐组合，支持按需加载、模块化与服务端预取。',
    lessons: [
      {
        title: 'Vue Router 4 基础',
        description: 'createRouter + createWebHistory 创建实例，路由支持嵌套、动态段与导航守卫。',
        keywords: ['createRouter', '导航守卫', '动态路由'],
        snippet: [
          'import { createRouter, createWebHistory } from "vue-router"',
          'const router = createRouter({',
          '  history: createWebHistory(),',
          '  routes: [',
          '    { path: "/", component: () => import("./views/HomeView.vue") },',
          '    { path: "/user/:id", name: "user", props: true, component: UserView },',
          '  ],',
          '})',
          'router.beforeEach((to, _, next) => {',
          '  if (to.meta.requiresAuth && !authStore.isLogin) return next("/login")',
          '  next()',
          '})',
        ].join('\n'),
        demoComponent: VueRouterDemo,
      },
      {
        title: 'Pinia Store 模型',
        description: 'defineStore 支持组合式 API，state / getters / actions 保持语义清晰，也可开启持久化。',
        keywords: ['Pinia', 'defineStore', '状态管理'],
        snippet: [
          'import { defineStore } from "pinia"',
          'export const useUserStore = defineStore("user", () => {',
          '  const profile = ref<User | null>(null)',
          '  const isLogin = computed(() => Boolean(profile.value))',
          '  const login = async (payload: Credentials) => {',
          '    profile.value = await api.login(payload)',
          '  }',
          '  return { profile, isLogin, login }',
          '})',
        ].join('\n'),
        demoComponent: VuePiniaDemo,
      },
      {
        title: '数据预取与 Suspense',
        description: '路由切换时可在 setup 中返回 Promise 并与 Suspense 嵌套实现骨架屏体验。',
        keywords: ['Suspense', '数据预取', '异步组件'],
        snippet: [
          '<Suspense>',
          '  <template #default>',
          '    <UserProfile />',
          '  </template>',
          '  <template #fallback>',
          '    <LoadingSkeleton />',
          '  </template>',
          '</Suspense>',
        ].join('\n'),
        demoComponent: VueSuspenseDemo,
      },
    ],
  },
  {
    key: 'engineering',
    label: '工程化实践',
    description: '围绕构建、测试、类型检查与 SSR，掌握 Vue 在大型项目中的落地方案。',
    lessons: [
      {
        title: 'Vite 配置要点',
        description: '使用 defineConfig 配置别名、自动引入、环境变量与构建优化，保持轻量开发体验。',
        keywords: ['Vite', 'defineConfig', '别名'],
        snippet: [
          'import { defineConfig } from "vite"',
          'import vue from "@vitejs/plugin-vue"',
          'export default defineConfig({',
          '  plugins: [vue()],',
          '  resolve: { alias: { "@": "/src" } },',
          '  css: { preprocessorOptions: { scss: { additionalData: "@use \"@/styles/_variables.scss\";" } } },',
          '})',
        ].join('\n'),
        demoComponent: VueViteDemo,
      },
      {
        title: '组件测试与玩法',
        description: '使用 @vue/test-utils + Vitest 断言交互行为，避免仅依赖快照测试。',
        keywords: ['@vue/test-utils', 'Vitest', '测试'],
        snippet: [
          'import { mount } from "@vue/test-utils"',
          'import { describe, it, expect } from "vitest"',
          'import Counter from "../Counter.vue"',
          'describe("Counter", () => {',
          '  it("increments on click", async () => {',
          '    const wrapper = mount(Counter)',
          '    await wrapper.find("button").trigger("click")',
          '    expect(wrapper.text()).toContain("1")',
          '  })',
          '})',
        ].join('\n'),
        demoComponent: VueTestingDemo,
      },
      {
        title: 'SSR / SSG 入口',
        description: 'createSSRApp 配合路由、状态即可实现服务器渲染，常用于 SEO 或静态化构建。',
        keywords: ['SSR', 'createSSRApp', 'hydrate'],
        snippet: [
          'import { createSSRApp } from "vue"',
          'import { renderToString } from "vue/server-renderer"',
          'export async function render(url: string) {',
          '  const app = createSSRApp(App)',
          '  router.push(url)',
          '  await router.isReady()',
          '  return await renderToString(app)',
          '}',
        ].join('\n'),
        demoComponent: VueSSRDemo,
      },
    ],
  },
]

const codeBlockStyle: CSSProperties = {
  margin: 0,
  padding: 0,
  backgroundColor: '#f7f9fc',
  borderRadius: 6,
  fontSize: 13,
  lineHeight: 1.55,
  whiteSpace: 'pre-wrap',
  overflowX: 'auto',
  fontFamily:
    'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace',
}

const VueLab: FC = () => {
  const tabItems: TabsProps['items'] = sections.map((section) => ({
    key: section.key,
    label: section.label,
    children: (
      <Space direction="vertical" size={16} style={{ width: '100%' }}>
        <Typography.Paragraph style={{ margin: 0 }}>
          {section.description}
        </Typography.Paragraph>
        <List
          dataSource={section.lessons}
          renderItem={(lesson) => (
            <List.Item key={lesson.title}>
              <Space direction="vertical" size={8} style={{ width: '100%' }}>
                <Typography.Title level={4} style={{ margin: 0 }}>
                  {lesson.title}
                </Typography.Title>
                <Typography.Paragraph style={{ margin: 0 }}>
                  {lesson.description}
                </Typography.Paragraph>
                {lesson.keywords?.length ? (
                  <Space size={8} wrap>
                    {lesson.keywords.map((keyword) => (
                      <Tag key={keyword}>{keyword}</Tag>
                    ))}
                  </Space>
                ) : null}
                {lesson.demoComponent ? (
                  <Row gutter={16}>
                    <Col span={12}>
                      <Card size="small" bodyStyle={{ padding: 16 }}>
                        <pre style={codeBlockStyle}>
                          <code>{lesson.snippet}</code>
                        </pre>
                      </Card>
                    </Col>
                    <Col span={12}>
                      <Card size="small" title="演示效果" bodyStyle={{ padding: 16 }}>
                        <lesson.demoComponent />
                      </Card>
                    </Col>
                  </Row>
                ) : (
                  <Card size="small" bodyStyle={{ padding: 16 }}>
                    <pre style={codeBlockStyle}>
                      <code>{lesson.snippet}</code>
                    </pre>
                  </Card>
                )}
              </Space>
            </List.Item>
          )}
        />
      </Space>
    ),
  }))

  return (
    <Space direction="vertical" size={24} style={{ width: '100%' }}>
      <Card>
        <Space direction="vertical" size={12} style={{ width: '100%' }}>
          <Typography.Title level={2} style={{ margin: 0 }}>
            Vue 3 技术实验室
          </Typography.Title>
          <Typography.Paragraph style={{ margin: 0 }}>
            覆盖模板语法、响应式系统、组合式 API 到工程化配置，帮助你构建稳定的 Vue 应用。
          </Typography.Paragraph>
        </Space>
      </Card>
      <Card>
        <Tabs defaultActiveKey={sections[0]?.key} items={tabItems} />
      </Card>
      <Card>
        <Space direction="vertical" size={8} style={{ width: '100%' }}>
          <Typography.Title level={4} style={{ margin: 0 }}>
            实战建议
          </Typography.Title>
          <Typography.Paragraph style={{ margin: 0 }}>
            建议结合 vue-router、Pinia 与组件测试一起练习，逐步形成完整的工程化流水线。
          </Typography.Paragraph>
        </Space>
      </Card>
    </Space>
  )
}

export default VueLab




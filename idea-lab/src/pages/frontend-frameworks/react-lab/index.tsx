import { Card, List, Space, Tabs, Tag, Typography, Row, Col, Button, Input, Select, Spin, Alert, Divider } from 'antd'
import type { CSSProperties, FC } from 'react'
import type { TabsProps } from 'antd'
import { useState, useEffect, useMemo, useCallback, useReducer, useContext, createContext, useTransition, useDeferredValue, Suspense, lazy, memo, Profiler } from 'react'

const pageMeta = {
  title: 'React Lab',
  order: 7,
  description: '涵盖 React 18 核心语法、Hooks 体系、路由与状态管理的模块化教学。',
}

type Lesson = {
  title: string
  description: string
  snippet: string
  keywords?: string[]
  demoComponent?: FC
}

// React演示组件
const ButtonDemo: FC = () => {
  const [clickCount, setClickCount] = useState(0)
  
  const CustomButton: FC<{ kind?: 'primary' | 'text'; onClick?: () => void; children: React.ReactNode }> = ({ 
    kind = 'primary', 
    onClick, 
    children 
  }) => (
    <Button 
      type={kind === 'primary' ? 'primary' : 'text'} 
      onClick={onClick}
      style={{ margin: '4px' }}
    >
      {children}
    </Button>
  )

  return (
    <Space direction="vertical" style={{ width: '100%' }}>
      <Typography.Text strong>组件演示：</Typography.Text>
      <Space wrap>
        <CustomButton onClick={() => setClickCount(c => c + 1)}>
          Primary Button
        </CustomButton>
        <CustomButton kind="text" onClick={() => setClickCount(c => c + 1)}>
          Text Button
        </CustomButton>
      </Space>
      <Typography.Text type="secondary">点击次数: {clickCount}</Typography.Text>
    </Space>
  )
}

const ListRenderDemo: FC = () => {
  const stats = [
    { id: 1, label: '用户数', value: '1,234' },
    { id: 2, label: '订单数', value: '567' },
    { id: 3, label: '收入', value: '¥89,012' },
  ]

  return (
    <Space direction="vertical" style={{ width: '100%' }}>
      <Typography.Text strong>列表渲染演示：</Typography.Text>
      <Row gutter={8}>
        {stats.map((item) => (
          <Col span={8} key={item.id}>
            <Card size="small" title={item.label} style={{ textAlign: 'center' }}>
              <Typography.Text strong style={{ fontSize: 16, color: '#1677ff' }}>
                {item.value}
              </Typography.Text>
            </Card>
          </Col>
        ))}
      </Row>
    </Space>
  )
}

const CounterDemo: FC = () => {
  const [count, setCount] = useState(0)
  
  const increment = () => setCount((prev) => prev + 1)
  const decrement = () => setCount((prev) => prev - 1)
  const reset = () => setCount(0)

  return (
    <Space direction="vertical" style={{ width: '100%' }}>
      <Typography.Text strong>状态管理演示：</Typography.Text>
      <Card size="small" style={{ textAlign: 'center' }}>
        <Typography.Title level={3} style={{ margin: '8px 0', color: '#1677ff' }}>
          {count}
        </Typography.Title>
        <Space>
          <Button onClick={decrement} size="small">-</Button>
          <Button onClick={increment} type="primary" size="small">+</Button>
          <Button onClick={reset} size="small">重置</Button>
        </Space>
      </Card>
    </Space>
  )
}

const EffectDemo: FC = () => {
  const [time, setTime] = useState(new Date())
  const [isRunning, setIsRunning] = useState(true)

  useEffect(() => {
    if (!isRunning) return

    const timer = setInterval(() => {
      setTime(new Date())
    }, 1000)

    return () => clearInterval(timer)
  }, [isRunning])

  return (
    <Space direction="vertical" style={{ width: '100%' }}>
      <Typography.Text strong>useEffect 演示：</Typography.Text>
      <Card size="small" style={{ textAlign: 'center' }}>
        <Typography.Text style={{ fontSize: 16, fontFamily: 'monospace' }}>
          {time.toLocaleTimeString()}
        </Typography.Text>
        <br />
        <Button 
          onClick={() => setIsRunning(!isRunning)} 
          type={isRunning ? 'default' : 'primary'}
          size="small"
          style={{ marginTop: 8 }}
        >
          {isRunning ? '暂停' : '开始'}
        </Button>
      </Card>
    </Space>
  )
}

const MemoDemo: FC = () => {
  const [count, setCount] = useState(0)
  const [multiplier, setMultiplier] = useState(2)

  const expensiveValue = useMemo(() => {
    console.log('计算昂贵的值...')
    return count * multiplier
  }, [count, multiplier])

  const handleIncrement = useCallback(() => {
    setCount(c => c + 1)
  }, [])

  return (
    <Space direction="vertical" style={{ width: '100%' }}>
      <Typography.Text strong>useMemo/useCallback 演示：</Typography.Text>
      <Card size="small">
        <Space direction="vertical" style={{ width: '100%' }}>
          <Typography.Text>计数: {count}</Typography.Text>
          <Typography.Text>倍数: {multiplier}</Typography.Text>
          <Typography.Text strong>结果: {expensiveValue}</Typography.Text>
          <Space>
            <Button onClick={handleIncrement} size="small">+1</Button>
            <Button onClick={() => setMultiplier(m => m + 1)} size="small">倍数+1</Button>
          </Space>
          <Typography.Text type="secondary" style={{ fontSize: 12 }}>
            打开控制台查看计算日志
          </Typography.Text>
        </Space>
      </Card>
    </Space>
  )
}

// 自定义Hook演示
const CustomHookDemo: FC = () => {
  const useOnlineStatus = () => {
    const [online, setOnline] = useState(navigator.onLine)
    useEffect(() => {
      const update = () => setOnline(navigator.onLine)
      window.addEventListener('online', update)
      window.addEventListener('offline', update)
      return () => {
        window.removeEventListener('online', update)
        window.removeEventListener('offline', update)
      }
    }, [])
    return online
  }

  const isOnline = useOnlineStatus()
  
  return (
    <Space direction="vertical" style={{ width: '100%' }}>
      <Alert 
        message={`网络状态: ${isOnline ? '在线' : '离线'}`}
        type={isOnline ? 'success' : 'warning'}
        showIcon
      />
      <Typography.Text type="secondary" style={{ fontSize: 12 }}>
        尝试断开/连接网络查看状态变化
      </Typography.Text>
    </Space>
  )
}

// Context演示
const ThemeContext = createContext<{ theme: string; toggleTheme: () => void } | undefined>(undefined)

const ContextDemo: FC = () => {
  const [theme, setTheme] = useState('light')
  const toggleTheme = useCallback(() => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light')
  }, [])

  const ThemeProvider: FC<{ children: React.ReactNode }> = ({ children }) => (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  )

  const ThemedComponent: FC = () => {
    const context = useContext(ThemeContext)
    if (!context) throw new Error('必须在ThemeProvider内使用')
    
    return (
      <Card 
        style={{ 
          backgroundColor: context.theme === 'dark' ? '#1f1f1f' : '#fff',
          color: context.theme === 'dark' ? '#fff' : '#000'
        }}
      >
        <Space direction="vertical">
          <Typography.Text style={{ color: 'inherit' }}>
            当前主题: {context.theme}
          </Typography.Text>
          <Button onClick={context.toggleTheme}>
            切换主题
          </Button>
        </Space>
      </Card>
    )
  }

  return (
    <ThemeProvider>
      <ThemedComponent />
    </ThemeProvider>
  )
}

// useReducer演示
const ReducerDemo: FC = () => {
  type Action = 
    | { type: 'pending' } 
    | { type: 'success'; payload: string[] } 
    | { type: 'error'; error: string }

  interface State { 
    status: 'idle' | 'pending' | 'success' | 'error'
    data: string[]
    error?: string 
  }

  const initialState: State = { status: 'idle', data: [] }

  const reducer = (state: State, action: Action): State => {
    switch (action.type) {
      case 'pending':
        return { ...state, status: 'pending' }
      case 'success':
        return { status: 'success', data: action.payload }
      case 'error':
        return { status: 'error', data: [], error: action.error }
      default:
        return state
    }
  }

  const [state, dispatch] = useReducer(reducer, initialState)

  const fetchData = () => {
    dispatch({ type: 'pending' })
    setTimeout(() => {
      if (Math.random() > 0.3) {
        dispatch({ type: 'success', payload: ['项目A', '项目B', '项目C'] })
      } else {
        dispatch({ type: 'error', error: '网络错误' })
      }
    }, 1000)
  }

  return (
    <Space direction="vertical" style={{ width: '100%' }}>
      <Button onClick={fetchData} loading={state.status === 'pending'}>
        获取数据
      </Button>
      {state.status === 'pending' && <Spin />}
      {state.status === 'success' && (
        <List 
          size="small"
          dataSource={state.data}
          renderItem={item => <List.Item>{item}</List.Item>}
        />
      )}
      {state.status === 'error' && (
        <Alert message={state.error} type="error" />
      )}
    </Space>
  )
}

// Zustand模拟演示
const ZustandDemo: FC = () => {
  const [todos, setTodos] = useState<Array<{ id: string; text: string }>>([])
  const [input, setInput] = useState('')

  const addTodo = useCallback(() => {
    if (input.trim()) {
      setTodos(prev => [...prev, { id: Date.now().toString(), text: input }])
      setInput('')
    }
  }, [input])

  const removeTodo = useCallback((id: string) => {
    setTodos(prev => prev.filter(todo => todo.id !== id))
  }, [])

  return (
    <Space direction="vertical" style={{ width: '100%' }}>
      <Space.Compact style={{ width: '100%' }}>
        <Input 
          value={input}
          onChange={e => setInput(e.target.value)}
          placeholder="添加待办事项"
          onPressEnter={addTodo}
        />
        <Button type="primary" onClick={addTodo}>添加</Button>
      </Space.Compact>
      <List
        size="small"
        dataSource={todos}
        renderItem={todo => (
          <List.Item 
            actions={[
              <Button size="small" danger onClick={() => removeTodo(todo.id)}>删除</Button>
            ]}
          >
            {todo.text}
          </List.Item>
        )}
      />
    </Space>
  )
}

// React Router演示
const RouterDemo: FC = () => {
  const [currentPath, setCurrentPath] = useState('/')
  
  const routes = [
    { path: '/', name: '首页', component: () => <div>欢迎来到首页</div> },
    { path: '/about', name: '关于', component: () => <div>关于我们页面</div> },
    { path: '/contact', name: '联系', component: () => <div>联系我们页面</div> }
  ]

  const navigate = (path: string) => setCurrentPath(path)
  const currentRoute = routes.find(route => route.path === currentPath)

  return (
    <Space direction="vertical" style={{ width: '100%' }}>
      <Space wrap>
        {routes.map(route => (
          <Button 
            key={route.path}
            type={currentPath === route.path ? 'primary' : 'default'}
            onClick={() => navigate(route.path)}
          >
            {route.name}
          </Button>
        ))}
      </Space>
      <Divider />
      <Card>
        {currentRoute?.component()}
      </Card>
    </Space>
  )
}

// Suspense演示
const SuspenseDemo: FC = () => {
  const [showLazy, setShowLazy] = useState(false)
  
  const LazyComponent = lazy(() => 
    new Promise<{ default: FC }>(resolve => {
      setTimeout(() => {
        resolve({
          default: () => <Alert message="懒加载组件已加载!" type="success" />
        })
      }, 2000)
    })
  )

  return (
    <Space direction="vertical" style={{ width: '100%' }}>
      <Button onClick={() => setShowLazy(!showLazy)}>
        {showLazy ? '隐藏' : '显示'}懒加载组件
      </Button>
      {showLazy && (
        <Suspense fallback={<Spin tip="加载中..." />}>
          <LazyComponent />
        </Suspense>
      )}
    </Space>
  )
}

// useTransition演示
const TransitionDemo: FC = () => {
  const [isPending, startTransition] = useTransition()
  const [query, setQuery] = useState('')
  const [results, setResults] = useState<string[]>([])

  const handleSearch = (value: string) => {
    setQuery(value)
    startTransition(() => {
      // 模拟重计算
      const mockResults = Array.from({ length: 1000 }, (_, i) => 
        `结果 ${i + 1} - ${value}`
      ).filter(item => item.includes(value))
      setResults(mockResults.slice(0, 10))
    })
  }

  return (
    <Space direction="vertical" style={{ width: '100%' }}>
      <Input 
        placeholder="搜索..."
        onChange={e => handleSearch(e.target.value)}
        suffix={isPending ? <Spin size="small" /> : null}
      />
      <Typography.Text type="secondary">
        搜索状态: {isPending ? '计算中...' : '完成'} | 当前查询: "{query}"
      </Typography.Text>
      <List
        size="small"
        dataSource={results}
        renderItem={item => <List.Item>{item}</List.Item>}
      />
    </Space>
  )
}

// React.memo演示
const MemoComponentDemo: FC = () => {
  const [count, setCount] = useState(0)
  const [name, setName] = useState('React')

  const ExpensiveComponent = memo<{ name: string }>(({ name }) => {
    console.log('ExpensiveComponent 重新渲染')
    return <Typography.Text>Hello, {name}!</Typography.Text>
  })

  return (
    <Space direction="vertical" style={{ width: '100%' }}>
      <Space>
        <Button onClick={() => setCount(c => c + 1)}>
          计数: {count}
        </Button>
        <Input 
          value={name}
          onChange={e => setName(e.target.value)}
          placeholder="输入名字"
          style={{ width: 120 }}
        />
      </Space>
      <ExpensiveComponent name={name} />
      <Typography.Text type="secondary" style={{ fontSize: 12 }}>
        打开控制台查看重渲染日志
      </Typography.Text>
    </Space>
  )
}

// useDeferredValue演示
const DeferredValueDemo: FC = () => {
  const [keyword, setKeyword] = useState('')
  const deferredKeyword = useDeferredValue(keyword)
  
  const filtered = useMemo(() => {
    console.log('执行重计算:', deferredKeyword)
    return Array.from({ length: 1000 }, (_, i) => `项目 ${i + 1}`)
      .filter(item => item.includes(deferredKeyword))
      .slice(0, 10)
  }, [deferredKeyword])

  return (
    <Space direction="vertical" style={{ width: '100%' }}>
      <Input 
        value={keyword}
        onChange={e => setKeyword(e.target.value)}
        placeholder="输入关键词"
      />
      <Typography.Text type="secondary">
        当前输入: {keyword} | 延迟值: {deferredKeyword}
      </Typography.Text>
      <List
        size="small"
        dataSource={filtered}
        renderItem={item => <List.Item>{item}</List.Item>}
      />
    </Space>
  )
}

// Profiler演示
const ProfilerDemo: FC = () => {
  const [count, setCount] = useState(0)
  const [logs, setLogs] = useState<string[]>([])

  const handleRender = (id: string, phase: string, actualDuration: number) => {
    const log = `${id} ${phase}: ${actualDuration.toFixed(2)}ms`
    setLogs(prev => [...prev.slice(-4), log])
  }

  return (
    <Space direction="vertical" style={{ width: '100%' }}>
      <Profiler id="counter" onRender={handleRender}>
        <Button onClick={() => setCount(c => c + 1)}>
          计数: {count}
        </Button>
      </Profiler>
      <Divider />
      <Typography.Text strong>性能日志:</Typography.Text>
      <List
        size="small"
        dataSource={logs}
        renderItem={log => <List.Item style={{ fontSize: 12 }}>{log}</List.Item>}
      />
    </Space>
  )
}

// 测试演示
const TestingDemo: FC = () => {
  const [testResults, setTestResults] = useState<Array<{ name: string; status: 'pass' | 'fail' }>>([])
  
  const runTests = () => {
    const tests = [
      { name: 'Counter increments correctly', status: Math.random() > 0.2 ? 'pass' : 'fail' },
      { name: 'Button renders with correct text', status: Math.random() > 0.1 ? 'pass' : 'fail' },
      { name: 'Form validation works', status: Math.random() > 0.3 ? 'pass' : 'fail' }
    ] as const
    
    setTestResults([...tests])
  }

  return (
    <Space direction="vertical" style={{ width: '100%' }}>
      <Button onClick={runTests} type="primary">
        运行测试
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

// ESLint配置演示
const ESLintDemo: FC = () => {
  const [lintResults, setLintResults] = useState<Array<{ rule: string; message: string; severity: 'error' | 'warning' }>>([])
  
  const runLint = () => {
    const results = [
      { rule: 'react-hooks/exhaustive-deps', message: '缺少依赖项', severity: 'warning' },
      { rule: '@typescript-eslint/no-unused-vars', message: '未使用的变量', severity: 'error' },
      { rule: 'react-refresh/only-export-components', message: '组件导出规范', severity: 'warning' }
    ] as const
    
    setLintResults([...results])
  }

  return (
    <Space direction="vertical" style={{ width: '100%' }}>
      <Button onClick={runLint}>
        运行 ESLint 检查
      </Button>
      {lintResults.length > 0 && (
        <List
          size="small"
          dataSource={lintResults}
          renderItem={result => (
            <List.Item>
              <Alert
                message={result.rule}
                description={result.message}
                type={result.severity === 'error' ? 'error' : 'warning'}
                showIcon
                style={{ width: '100%' }}
              />
            </List.Item>
          )}
        />
      )}
    </Space>
  )
}

// Storybook演示
const StorybookDemo: FC = () => {
  const [selectedStory, setSelectedStory] = useState('primary')
  
  const stories = {
    primary: { kind: 'primary', children: '主要按钮' },
    secondary: { kind: 'default', children: '次要按钮' },
    danger: { kind: 'primary', danger: true, children: '危险按钮' }
  }

  return (
    <Space direction="vertical" style={{ width: '100%' }}>
      <Typography.Text strong>Storybook 故事:</Typography.Text>
      <Select 
        value={selectedStory}
        onChange={setSelectedStory}
        style={{ width: 150 }}
      >
        <Select.Option value="primary">Primary</Select.Option>
        <Select.Option value="secondary">Secondary</Select.Option>
        <Select.Option value="danger">Danger</Select.Option>
      </Select>
      <Divider />
      <Button {...stories[selectedStory as keyof typeof stories]}>
        {stories[selectedStory as keyof typeof stories].children}
      </Button>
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
    key: 'core',
    label: '核心概念',
    description: '理解 JSX、组件与状态更新机制，为后续 Hooks 与生态能力打下基础。',
    lessons: [
      {
        title: '函数组件与 Props',
        description: '函数组件通过 props 接收外部数据并返回 JSX，借助 TypeScript 标注接口更易维护。',
        keywords: ['FC', 'Props', 'JSX'],
        snippet: [
          "import type { FC, ReactNode } from 'react'",
          'type ButtonProps = {',
          '  kind?: "primary" | "text"',
          '  onClick?: () => void',
          '  children: ReactNode',
          '}',
          'const Button: FC<ButtonProps> = ({ kind = "primary", onClick, children }) => (',
          '  <button className={`btn btn-${kind}`} onClick={onClick}>',
          '    {children}',
          '  </button>',
          ')',
        ].join('\n'),
        demoComponent: ButtonDemo,
      },
      {
        title: 'JSX 与列表渲染',
        description: 'JSX 本质是 React.createElement 的语法糖，可嵌入表达式并通过 key 提升列表性能。',
        keywords: ['JSX', '列表渲染', 'key'],
        snippet: [
          'const Dashboard: FC = () => (',
          '  <section className="cards">',
          '    {stats.map((item) => (',
          '      <Card key={item.id} title={item.label}>',
          '        <strong>{item.value}</strong>',
          '      </Card>',
          '    ))}',
          '  </section>',
          ')',
        ].join('\n'),
        demoComponent: ListRenderDemo,
      },
      {
        title: '事件处理与状态更新',
        description: '使用 useState 管理局部状态，事件回调中应使用函数式更新避免闭包捕获旧值。',
        keywords: ['useState', '事件', '函数式更新'],
        snippet: [
          'const Counter: FC = () => {',
          '  const [count, setCount] = useState(0)',
          '  const increment = () => setCount((prev) => prev + 1)',
          '  return (',
          '    <button onClick={increment}>',
          '      点击 {count}',
          '    </button>',
          '  )',
          '}',
        ].join('\n'),
        demoComponent: CounterDemo,
      },
    ],
  },
  {
    key: 'hooks',
    label: 'Hooks 体系',
    description: '掌握 useEffect、useMemo/useCallback 以及自定义 Hooks，处理副作用与性能优化。',
    lessons: [
      {
        title: 'useEffect 副作用管理',
        description: '依赖数组控制执行时机，在返回函数中清理订阅，避免内存泄露。',
        keywords: ['useEffect', '副作用', 'cleanup'],
        snippet: [
          'useEffect(() => {',
          '  const controller = new AbortController()',
          '  fetch("/api/todos", { signal: controller.signal })',
          '    .then((res) => res.json())',
          '    .then(setTodos)',
          '  return () => controller.abort()',
          '}, [])',
        ].join('\n'),
        demoComponent: EffectDemo,
      },
      {
        title: 'useMemo 与 useCallback',
        description: 'useMemo 缓存计算结果，useCallback 缓存函数引用，减少子组件重复渲染。',
        keywords: ['useMemo', 'useCallback', 'memo'],
        snippet: [
          'const total = useMemo(() => items.reduce((sum, item) => sum + item.price, 0), [items])',
          'const handleSelect = useCallback((id: string) => {',
          '  setActive((prev) => (prev === id ? null : id))',
          '}, [])',
          'const MemoList = useMemo(() => <List items={items} onSelect={handleSelect} />, [items, handleSelect])',
        ].join('\n'),
        demoComponent: MemoDemo,
      },
      {
        title: '自定义 Hook 抽离逻辑',
        description: '将具有状态和副作用的逻辑抽离到 use* 函数中，保持组件清爽同时提升可测试性。',
        keywords: ['自定义 Hook', '复用', '测试'],
        snippet: [
          'function useOnlineStatus() {',
          '  const [online, setOnline] = useState(navigator.onLine)',
          '  useEffect(() => {',
          '    const update = () => setOnline(navigator.onLine)',
          '    window.addEventListener("online", update)',
          '    window.addEventListener("offline", update)',
          '    return () => {',
          '      window.removeEventListener("online", update)',
          '      window.removeEventListener("offline", update)',
          '    }',
          '  }, [])',
          '  return online',
          '}',
        ].join('\n'),
        demoComponent: CustomHookDemo,
      },
    ],
  },
  {
    key: 'state',
    label: '状态与上下文',
    description: 'Context、Reducer 与第三方状态库帮助管理全局状态与复杂更新流程。',
    lessons: [
      {
        title: 'Context 提供与消费',
        description: 'createContext + useContext 适合共享主题、当前用户等跨层数据，配合 Provider 包裹组件树。',
        keywords: ['createContext', 'useContext', 'Provider'],
        snippet: [
          'interface AuthContextValue { user: User | null; login(data: Credentials): Promise<void> }',
          'const AuthContext = createContext<AuthContextValue | undefined>(undefined)',
          'const AuthProvider: FC<{ children: ReactNode }> = ({ children }) => {',
          '  const value = useAuthService()',
          '  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>',
          '}',
          'const useAuth = () => {',
          '  const ctx = useContext(AuthContext)',
          '  if (!ctx) throw new Error("useAuth must be inside AuthProvider")',
          '  return ctx',
          '}',
        ].join('\n'),
        demoComponent: ContextDemo,
      },
      {
        title: 'useReducer 管理复杂状态',
        description: 'useReducer 提供可预测的状态流转，适合多分支更新逻辑，可结合 lazy initializer 优化首渲染。',
        keywords: ['useReducer', 'state machine', 'lazy init'],
        snippet: [
          'type Action = { type: "pending" } | { type: "success"; payload: Todo[] } | { type: "error"; error: Error }',
          'interface State { status: "idle" | "pending" | "success" | "error"; data: Todo[]; error?: Error }',
          'const initialState: State = { status: "idle", data: [] }',
          'const reducer = (state: State, action: Action): State => {',
          '  switch (action.type) {',
          '    case "pending":',
          '      return { ...state, status: "pending" }',
          '    case "success":',
          '      return { status: "success", data: action.payload }',
          '    case "error":',
          '      return { status: "error", data: [], error: action.error }',
          '    default:',
          '      return state',
          '  }',
          '}',
          'const [state, dispatch] = useReducer(reducer, initialState)',
        ].join('\n'),
        demoComponent: ReducerDemo,
      },
      {
        title: 'Zustand / Redux Toolkit 示例',
        description: '现代状态库简化了 boilerplate，支持 immer、选择器与中间件，便于大型应用扩展。',
        keywords: ['Zustand', 'Redux Toolkit', 'immer'],
        snippet: [
          "import { create } from 'zustand'",
          'interface TodoState {',
          '  todos: Todo[]',
          '  add(todo: Todo): void',
          '}',
          'export const useTodoStore = create<TodoState>((set) => ({',
          '  todos: [],',
          '  add: (todo) => set((state) => ({ todos: [...state.todos, todo] })),',
          '}))',
          'const todos = useTodoStore((state) => state.todos)',
        ].join('\n'),
        demoComponent: ZustandDemo,
      },
    ],
  },
  {
    key: 'routing',
    label: '路由与数据获取',
    description: 'React Router v6 提供声明式路由，配合 Suspense / Loader 处理数据预取。',
    lessons: [
      {
        title: 'React Router v6 配置',
        description: '使用 createBrowserRouter 或 Routes + Route 定义路由，Loader/Action 支持数据请求与提交。',
        keywords: ['React Router', 'Loader', '嵌套路由'],
        snippet: [
          "import { createBrowserRouter, RouterProvider } from 'react-router-dom'",
          "const router = createBrowserRouter([",
          '  {',
          "    path: '/',",
          '    element: <AppLayout />,',
          '    children: [',
          "      { index: true, loader: homeLoader, element: <HomePage /> },",
          "      { path: 'projects/:id', loader: projectLoader, element: <ProjectDetail /> },",
          '    ],',
          '  },',
          '])',
          'root.render(<RouterProvider router={router} />)',
        ].join('\n'),
        demoComponent: RouterDemo,
      },
      {
        title: 'Suspense 与数据边界',
        description: 'React 18 支持在 Suspense 中结合数据层实现流式渲染，减少白屏时间。',
        keywords: ['Suspense', 'lazy', 'fallback'],
        snippet: [
          'const ReportsPage = lazy(() => import("./ReportsPage"))',
          'const App = () => (',
          '  <Suspense fallback={<Spinner />}>',
          '    <ReportsPage />',
          '  </Suspense>',
          ')',
        ].join('\n'),
        demoComponent: SuspenseDemo,
      },
      {
        title: 'useTransition 与并发特性',
        description: 'useTransition 将较重的更新标记为非紧急任务，配合 Suspense 提升交互流畅度。',
        keywords: ['useTransition', '并发更新', 'fallback UI'],
        snippet: [
          'const [isPending, startTransition] = useTransition()',
          'const handleInput = (value: string) => {',
          '  setQuery(value)',
          '  startTransition(() => {',
          '    filter(value)',
          '  })',
          '}',
        ].join('\n'),
        demoComponent: TransitionDemo,
      },
    ],
  },
  {
    key: 'performance',
    label: '性能优化',
    description: '掌握 React.memo、useDeferredValue、浏览器 API 结合使用的方式，定位并解决性能瓶颈。',
    lessons: [
      {
        title: 'React.memo 与稳定引用',
        description: 'React.memo 配合浅比较，可避免不必要的子组件重渲染，但需要搭配稳定的 props 引用。',
        keywords: ['React.memo', '浅比较', '稳定引用'],
        snippet: [
          'interface ListProps { items: Item[]; onSelect(id: string): void }',
          'const List = React.memo<ListProps>(({ items, onSelect }) => (',
          '  <ul>',
          '    {items.map((item) => (',
          '      <li key={item.id} onClick={() => onSelect(item.id)}>{item.label}</li>',
          '    ))}',
          '  </ul>',
          '))',
        ].join('\n'),
        demoComponent: MemoComponentDemo,
      },
      {
        title: 'useDeferredValue 与延迟渲染',
        description: 'useDeferredValue 推迟昂贵的计算，将输入体验与渲染成本解耦。',
        keywords: ['useDeferredValue', '输入优化'],
        snippet: [
          'const [keyword, setKeyword] = useState("")',
          'const deferredKeyword = useDeferredValue(keyword)',
          'const filtered = useMemo(() => heavyFilter(deferredKeyword), [deferredKeyword])',
        ].join('\n'),
        demoComponent: DeferredValueDemo,
      },
      {
        title: 'Profiler 与性能分析',
        description: 'React DevTools Profiler 能记录渲染耗时，结合 performance.mark 精准定位瓶颈。',
        keywords: ['Profiler', 'DevTools', 'performance.mark'],
        snippet: [
          'import { Profiler } from "react"',
          'const handleRender: ProfilerOnRenderCallback = (...args) => {',
          '  console.table(args)',
          '}',
          '<Profiler id="app" onRender={handleRender}>',
          '  <App />',
          '</Profiler>',
        ].join('\n'),
        demoComponent: ProfilerDemo,
      },
    ],
  },
  {
    key: 'testing',
    label: '测试与工程化',
    description: '围绕 Testing Library、Vitest/Jest、ESLint 配置等工具构建稳定的 CI 流水线。',
    lessons: [
      {
        title: 'React Testing Library',
        description: '通过用户视角查询元素，搭配 Vitest/Jest 断言交互行为，避免查询内部实现。',
        keywords: ['@testing-library/react', 'Vitest', '可访问性'],
        snippet: [
          "import { render, screen, fireEvent } from '@testing-library/react'",
          "import { describe, it, expect } from 'vitest'",
          'import Counter from "../Counter"',
          'describe("Counter", () => {',
          '  it("increments", () => {',
          '    render(<Counter />)',
          '    fireEvent.click(screen.getByRole("button"))',
          '    expect(screen.getByText(/点击 1/)).toBeInTheDocument()',
          '  })',
          '})',
        ].join('\n'),
        demoComponent: TestingDemo,
      },
      {
        title: 'ESLint + TypeScript 配置',
        description: '结合 eslint-config-react-app 或自定义配置，启用 hooks 规则与类型感知校验。',
        keywords: ['ESLint', 'typescript-eslint', 'hooks 规则'],
        snippet: [
          '{',
          '  "extends": ["react-app", "plugin:@typescript-eslint/recommended", "plugin:react-hooks/recommended"],',
          '  "rules": {',
          '    "react-refresh/only-export-components": "warn"',
          '  }',
          '}',
        ].join('\n'),
        demoComponent: ESLintDemo,
      },
      {
        title: 'Storybook 驱动开发',
        description: 'Storybook 提供可视化场景，支持 Play Function、交互测试与文档自动生成。',
        keywords: ['Storybook', 'Play Function', '组件文档'],
        snippet: [
          "import type { Meta, StoryObj } from '@storybook/react'",
          'import { Button } from "./Button"',
          'const meta: Meta<typeof Button> = {',
          '  title: "Design/Button",',
          '  component: Button,',
          '  args: { kind: "primary" },',
          '}',
          'export default meta',
        ].join('\n'),
        demoComponent: StorybookDemo,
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

const ReactLab: FC = () => {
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
                    <Col span={14}>
                      <Card size="small" bodyStyle={{ padding: 16 }}>
                        <pre style={codeBlockStyle}>
                          <code>{lesson.snippet}</code>
                        </pre>
                      </Card>
                    </Col>
                    <Col span={10}>
                      <Card size="small" title="运行效果" style={{ backgroundColor: '#fafafa' }}>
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
            React 18 实验室
          </Typography.Title>
          <Typography.Paragraph style={{ margin: 0 }}>
            围绕核心概念、Hooks、状态管理、性能优化与测试工具逐层拆解 React 的最佳实践。
          </Typography.Paragraph>
        </Space>
      </Card>
      <Card>
        <Tabs defaultActiveKey={sections[0]?.key} items={tabItems} />
      </Card>
      <Card>
        <Space direction="vertical" size={8} style={{ width: '100%' }}>
          <Typography.Title level={4} style={{ margin: 0 }}>
            进阶建议
          </Typography.Title>
          <Typography.Paragraph style={{ margin: 0 }}>
            可结合 Next.js、TanStack Query 等生态工具继续扩展，形成端到端的数据与渲染方案。
          </Typography.Paragraph>
        </Space>
      </Card>
    </Space>
  )
}

export default ReactLab

// eslint-disable-next-line react-refresh/only-export-components
export { pageMeta }




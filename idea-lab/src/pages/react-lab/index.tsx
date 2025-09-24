import { Card, List, Space, Tabs, Tag, Typography } from 'antd'
import type { CSSProperties, FC } from 'react'
import type { TabsProps } from 'antd'

export const pageMeta = {
  title: 'React Lab',
  order: 7,
  description: '涵盖 React 18 核心语法、Hooks 体系、路由与状态管理的模块化教学。',
}

type Lesson = {
  title: string
  description: string
  snippet: string
  keywords?: string[]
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
                <Card size="small" bodyStyle={{ padding: 16 }}>
                  <pre style={codeBlockStyle}>
                    <code>{lesson.snippet}</code>
                  </pre>
                </Card>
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




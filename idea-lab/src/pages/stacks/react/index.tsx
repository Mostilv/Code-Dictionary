import { Card, Col, List, Row, Space, Tag, Typography } from 'antd'
import type { CSSProperties, FC, ReactNode } from 'react'

const pageMeta = {
  title: 'React',
  order: 20,
  description: '持续更新的 React 实战知识字典，涵盖组件模式、状态管理与生态工具。',
}

type Topic = {
  title: string
  description: string
  code: string
  tags?: string[]
  example?: ReactNode
}

type TopicSection = {
  key: string
  title: string
  intro: string
  topics: Topic[]
}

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

const sections: TopicSection[] = [
  {
    key: 'component-patterns',
    title: '组件与状态模式',
    intro: '组件解耦、可组合以及可测性是高质量 React 应用的基石。',
    topics: [
      {
        title: '受控与非受控混合表单',
        description: '通过自定义 hook 将受控状态托管给父组件，同时保留浏览器原生校验。',
        tags: ['forms', 'hooks'],
        code: [
          'function useInput(defaultValue = "") {',
          '  const [value, setValue] = useState(defaultValue)',
          '  const onChange = (event: React.ChangeEvent<HTMLInputElement>) => setValue(event.target.value)',
          '  return { value, onChange }',
          '}',
          'const email = useInput()',
        ].join('\n'),
        example: (
          <Typography.Paragraph style={{ margin: 0 }}>
            将 <Typography.Text code>{'{...email}'}</Typography.Text> 传给 <Typography.Text code>{'<input />'}</Typography.Text>
            后即可同步获取受控值，同时利用 <Typography.Text code>required</Typography.Text> 等原生属性完成校验。
          </Typography.Paragraph>
        ),
      },
      {
        title: '组合 + 插槽模式',
        description: '使用组合优先于继承，借助 children render props 构建更灵活的复合组件。',
        tags: ['composition', 'render props'],
        code: [
          'function Dialog({ title, actions, children }: PropsWithChildren<{',
          '  title: string',
          '  actions?: React.ReactNode',
          '}>) {',
          '  return (',
          '    <section className="dialog">',
          '      <header>{title}</header>',
          '      <main>{children}</main>',
          '      {actions && <footer>{actions}</footer>}',
          '    </section>',
          '  )',
          '}',
        ].join('\n'),
        example: (
          <Typography.Paragraph style={{ margin: 0 }}>
            通过 <Typography.Text code>actions</Typography.Text> 插槽可以放入任意按钮组，自定义布局而无需复制 Dialog 组件。
          </Typography.Paragraph>
        ),
      },
    ],
  },
  {
    key: 'data-flow',
    title: '数据流与副作用',
    intro: '在 React 18 下合理地控制副作用执行次数与数据同步至关重要。',
    topics: [
      {
        title: '并发特性下的状态拆分',
        description: '利用 useTransition 将紧急更新与非紧急更新拆分，提升交互流畅度。',
        tags: ['useTransition', 'concurrent'],
        code: [
          'const [isPending, startTransition] = useTransition()',
          'const [keyword, setKeyword] = useState("")',
          'const [result, setResult] = useState<string[]>([])',
          'const onInputChange = (value: string) => {',
          '  setKeyword(value)',
          '  startTransition(() => {',
          '    setResult(search(value))',
          '  })',
          '}',
        ].join('\n'),
        example: (
          <Typography.Paragraph style={{ margin: 0 }}>
            输入框即时响应，而列表渲染在 <Typography.Text code>startTransition</Typography.Text> 内延迟执行，避免界面卡顿。
          </Typography.Paragraph>
        ),
      },
      {
        title: '自定义数据缓存 Hook',
        description: '在不引入第三方库情况下，可利用 Map + useRef 做轻量缓存。',
        tags: ['custom hook', 'cache'],
        code: [
          'function useCache<T>() {',
          '  const store = useRef(new Map<string, T>())',
          '  return {',
          '    get: (key: string) => store.current.get(key),',
          '    set: (key: string, value: T) => store.current.set(key, value),',
          '    has: (key: string) => store.current.has(key),',
          '  }',
          '}',
        ].join('\n'),
        example: (
          <Typography.Paragraph style={{ margin: 0 }}>
            适合缓存列表筛选、接口映射等轻量场景，待复杂化后可迁移到 TanStack Query 等专用库。
          </Typography.Paragraph>
        ),
      },
    ],
  },
  {
    key: 'engineering',
    title: '工程生态',
    intro: 'React 生态持续演进，合理选择构建、测试与设计系统工具能显著提升效率。',
    topics: [
      {
        title: 'Vite + SWC 构建优化',
        description: '通过配置 Vite 使用 SWC 插件以获得更快的开发编译速度。',
        tags: ['vite', 'swc'],
        code: [
          "import react from '@vitejs/plugin-react-swc'",
          'export default defineConfig({',
          '  plugins: [react()],',
          '})',
        ].join('\n'),
        example: (
          <Typography.Paragraph style={{ margin: 0 }}>
            在 1~2 万行项目中，冷启动可缩短 30%+，热更新也更稳定，适合中大型团队。 
          </Typography.Paragraph>
        ),
      },
      {
        title: 'Storybook 场景驱动',
        description: '利用 Storybook 构建文档与交互测试，保持组件与设计同步。',
        tags: ['storybook', 'play function'],
        code: [
          "const meta = {", 
          "  title: 'Form/Input',",
          '  component: InputField,',
          "  args: { size: 'middle' },",
          '} as Meta<typeof InputField>',
          "export default meta",
          'export const Playground: Story = { args: { placeholder: "请输入" } }',
        ].join('\n'),
        example: (
          <Typography.Paragraph style={{ margin: 0 }}>
            结合 Play Function 可以直接在浏览器中断言交互结果，与测试框架形成互补。
          </Typography.Paragraph>
        ),
      },
    ],
  },
]

const ReactDictionary: FC = () => {
  return (
    <Space direction="vertical" size={24} style={{ width: '100%' }}>
      <Card>
        <Space direction="vertical" size={12} style={{ width: '100%' }}>
          <Typography.Title level={2} style={{ margin: 0 }}>
            React 知识字典
          </Typography.Title>
          <Typography.Paragraph style={{ margin: 0 }}>
            从组件模式到工程生态的系统整理，帮助你搭建稳健的 React 技术体系。
          </Typography.Paragraph>
        </Space>
      </Card>
      {sections.map((section) => (
        <Card key={section.key}>
          <Space direction="vertical" size={16} style={{ width: '100%' }}>
            <Typography.Title level={3} style={{ margin: 0 }}>
              {section.title}
            </Typography.Title>
            <Typography.Paragraph style={{ margin: 0 }}>
              {section.intro}
            </Typography.Paragraph>
            <List
              dataSource={section.topics}
              renderItem={(topic) => (
                <List.Item key={topic.title}>
                  <Space direction="vertical" size={12} style={{ width: '100%' }}>
                    <Typography.Title level={4} style={{ margin: 0 }}>
                      {topic.title}
                    </Typography.Title>
                    <Typography.Paragraph style={{ margin: 0 }}>
                      {topic.description}
                    </Typography.Paragraph>
                    {topic.tags?.length ? (
                      <Space size={8} wrap>
                        {topic.tags.map((tag) => (
                          <Tag key={tag}>{tag}</Tag>
                        ))}
                      </Space>
                    ) : null}
                    <Row gutter={16}>
                      <Col xs={24} lg={14}>
                        <Card size="small" bodyStyle={{ padding: 16 }}>
                          <pre style={codeBlockStyle}>
                            <code>{topic.code}</code>
                          </pre>
                        </Card>
                      </Col>
                      <Col xs={24} lg={10}>
                        <Card size="small" title="示例" bodyStyle={{ padding: 16, minHeight: 160 }}>
                          {topic.example ?? (
                            <Typography.Paragraph style={{ margin: 0, color: '#999' }}>
                              可以补充演示组件或交互截图以强化记忆。
                            </Typography.Paragraph>
                          )}
                        </Card>
                      </Col>
                    </Row>
                  </Space>
                </List.Item>
              )}
            />
          </Space>
        </Card>
      ))}
    </Space>
  )
}

export default ReactDictionary
export { pageMeta }

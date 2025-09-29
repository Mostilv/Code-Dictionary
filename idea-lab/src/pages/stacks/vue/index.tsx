import { Card, Col, List, Row, Space, Tag, Typography } from 'antd'
import type { CSSProperties, FC, ReactNode } from 'react'

const pageMeta = {
  title: 'Vue',
  order: 30,
  description: '聚焦 Vue 3 组合式 API、响应式核心与生态工具的知识字典。',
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
    key: 'composition',
    title: '组合式 API',
    intro: '在组合式 API 中，关注点复用与响应式精度是两大核心。',
    topics: [
      {
        title: '抽离通用逻辑的 composable',
        description: '通过自定义 composable，将状态、方法以响应式对象形式暴露，便于多组件共享。',
        tags: ['composable', 'ref'],
        code: [
          'export function useCounter(initial = 0) {',
          '  const count = ref(initial)',
          '  const inc = () => count.value++',
          '  const reset = () => (count.value = initial)',
          '  return { count, inc, reset }',
          '}',
        ].join('\n'),
        example: (
          <Typography.Paragraph style={{ margin: 0 }}>
            在多个组件中调用 <Typography.Text code>useCounter</Typography.Text>，各自维持独立状态，不必担心相互干扰。
          </Typography.Paragraph>
        ),
      },
      {
        title: 'watchEffect 灵活响应',
        description: '当依赖项未知时使用 watchEffect，可自动收集响应式依赖并在失活时清理。',
        tags: ['watchEffect'],
        code: [
          'watchEffect((onInvalidate) => {',
          '  const stop = realtimeService.subscribe(message => {',
          '    state.items.push(message)',
          '  })',
          '  onInvalidate(() => stop())',
          '})',
        ].join('\n'),
        example: (
          <Typography.Paragraph style={{ margin: 0 }}>
            当组件卸载时自动执行 <Typography.Text code>stop()</Typography.Text>，实时连接被安全释放。
          </Typography.Paragraph>
        ),
      },
    ],
  },
  {
    key: 'reactivity',
    title: '响应式精度',
    intro: '了解 reactive、ref 与 computed 之间的取舍，有助于控制渲染粒度。',
    topics: [
      {
        title: 'shallowReactive 管理大型对象',
        description: '当数据层级复杂且只关心顶层字段时使用 shallowReactive 避免性能浪费。',
        tags: ['shallowReactive'],
        code: [
          'const dashboard = shallowReactive({',
          '  summary: {},',
          '  charts: new Map<string, ChartInstance>(),',
          '})',
        ].join('\n'),
        example: (
          <Typography.Paragraph style={{ margin: 0 }}>
            更新 <Typography.Text code>summary</Typography.Text> 时触发视图刷新，而 <Typography.Text code>charts</Typography.Text> 内部结构更新则保持原生行为。
          </Typography.Paragraph>
        ),
      },
      {
        title: 'computed 缓存派生数据',
        description: '将基于原始数据的派生计算交给 computed，可自动缓存并在依赖变化时刷新。',
        tags: ['computed'],
        code: [
          'const products = ref<Product[]>([])',
          'const totalPrice = computed(() =>',
          '  products.value.reduce((total, item) => total + item.price * item.count, 0)',
          ')',
        ].join('\n'),
        example: (
          <Typography.Paragraph style={{ margin: 0 }}>
            模板中读取 <Typography.Text code>{`{{ totalPrice }}`}</Typography.Text> 时无需手动 memo，性能与语义兼顾。
          </Typography.Paragraph>
        ),
      },
    ],
  },
  {
    key: 'ecosystem',
    title: '生态体系',
    intro: '善用 Vite、Pinia 与测试工具链，搭建健壮的 Vue 工程流水线。',
    topics: [
      {
        title: 'Pinia Store 模块化',
        description: '利用 defineStore + storeToRefs，提高状态模块可测试性与类型推断友好度。',
        tags: ['pinia'],
        code: [
          "export const useUserStore = defineStore('user', () => {",
          '  const profile = ref<User | null>(null)',
          '  const isLogin = computed(() => Boolean(profile.value))',
          '  return { profile, isLogin }',
          '})',
        ].join('\n'),
        example: (
          <Typography.Paragraph style={{ margin: 0 }}>
            通过 <Typography.Text code>storeToRefs(useUserStore())</Typography.Text> 可直接在组合式代码中解构响应式引用。
          </Typography.Paragraph>
        ),
      },
      {
        title: 'Vite 生态与自动导入',
        description: '借助 unplugin-auto-import 减少模板中对 ref、computed 等函数的重复导入。',
        tags: ['vite', 'auto-import'],
        code: [
          "AutoImport({ imports: ['vue', '@vueuse/core'] })",
        ].join('\n'),
        example: (
          <Typography.Paragraph style={{ margin: 0 }}>
            在 SFC 中直接写 <Typography.Text code>ref()</Typography.Text> 即可，无需在 script setup 顶部手动导入。
          </Typography.Paragraph>
        ),
      },
    ],
  },
]

const VueDictionary: FC = () => {
  return (
    <Space direction="vertical" size={24} style={{ width: '100%' }}>
      <Card>
        <Space direction="vertical" size={12} style={{ width: '100%' }}>
          <Typography.Title level={2} style={{ margin: 0 }}>
            Vue 知识字典
          </Typography.Title>
          <Typography.Paragraph style={{ margin: 0 }}>
            以组合式 API 为核心，串联响应式系统与工程生态的最佳实践。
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
                              可添加运行截图或 Playground 链接帮助记忆。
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

export default VueDictionary
export { pageMeta }

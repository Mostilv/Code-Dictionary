import { Card, Col, List, Row, Space, Tag, Typography } from 'antd'
import type { CSSProperties, FC, ReactNode } from 'react'

const pageMeta = {
  title: 'TypeScript',
  order: 10,
  description: '围绕类型系统、工具类型与工程实践构建的 TypeScript 知识字典。',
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
    key: 'type-system',
    title: '类型系统核心',
    intro: '掌握结构化类型系统是写好 TypeScript 的第一步，灵活切换别名、接口、联合与映射类型。',
    topics: [
      {
        title: '类型别名与接口协作',
        description: '类型别名适合表达联合、交叉等复杂关系，接口则用于描述结构；两者结合可获得最佳可读性。',
        tags: ['type alias', 'interface'],
        code: [
          "type ApiResponse<T> = { data: T; error?: string }",
          'interface User { id: string; name: string }',
          'type UserResponse = ApiResponse<User>',
        ].join('\n'),
        example: (
          <Typography.Paragraph style={{ margin: 0 }}>
            <Typography.Text strong>示例：</Typography.Text> IDE 会推断 <Typography.Text code>UserResponse</Typography.Text>
            的 <Typography.Text code>data</Typography.Text> 字段为 <Typography.Text code>User</Typography.Text>，
            同时保留 <Typography.Text code>error</Typography.Text> 的可选状态。
          </Typography.Paragraph>
        ),
      },
      {
        title: '联合类型与类型守卫',
        description: '通过类型守卫缩小联合类型的范围，使运行时逻辑拥有静态安全保障。',
        tags: ['union', 'type guard'],
        code: [
          "type Shape = { kind: 'circle'; radius: number } | { kind: 'rect'; width: number; height: number }",
          'function getArea(shape: Shape) {',
          "  if (shape.kind === 'circle') {",
          '    return Math.PI * shape.radius ** 2',
          '  }',
          '  return shape.width * shape.height',
          '}',
        ].join('\n'),
        example: (
          <Typography.Paragraph style={{ margin: 0 }}>
            <Typography.Text strong>提示：</Typography.Text> 在 <Typography.Text code>if</Typography.Text> 分支内，
            <Typography.Text code>shape</Typography.Text> 被收窄为具体结构，IDE 自动提供半径或宽高补全。
          </Typography.Paragraph>
        ),
      },
      {
        title: '映射类型搭配模板字面量',
        description: '映射类型可批量改造属性；配合模板字面量可生成带前缀、状态位等衍生字段。',
        tags: ['mapped type', 'template literal type'],
        code: [
          "type FlagRecord<T extends string> = {",
          '  [K in T as ${K}Flag]: boolean',
          '}',
          "type PermissionFlags = FlagRecord<'read' | 'write'>",
        ].join('\n'),
        example: (
          <Typography.Paragraph style={{ margin: 0 }}>
            生成的 <Typography.Text code>PermissionFlags</Typography.Text> 拥有 <Typography.Text code>readFlag</Typography.Text>、
            <Typography.Text code>writeFlag</Typography.Text> 两个布尔字段，可直接用于表单或状态管理。
          </Typography.Paragraph>
        ),
      },
    ],
  },
  {
    key: 'tooling',
    title: '工具类型与推断',
    intro: '灵活使用条件类型、infer 与内置工具类型，降低重复声明的成本。',
    topics: [
      {
        title: '条件类型与 infer 推断',
        description: '条件类型支持在类型层面做分支；搭配 infer 可提取函数、Promise 等泛型信息。',
        tags: ['conditional type', 'infer'],
        code: [
          'type Awaited<T> = T extends Promise<infer P> ? P : T',
          'type Result = Awaited<Promise<string>>',
        ].join('\n'),
        example: (
          <Typography.Paragraph style={{ margin: 0 }}>
            <Typography.Text code>Result</Typography.Text> 被推断为 <Typography.Text code>string</Typography.Text>，
            在处理异步返回值时无需重复声明泛型。
          </Typography.Paragraph>
        ),
      },
      {
        title: 'Pick 与 Record 组合',
        description: '内置工具类型可以搭建轻量数据模型，避免手写重复结构。',
        tags: ['Pick', 'Record'],
        code: [
          'type Feature = { id: string; name: string; enabled: boolean }',
          "type FeatureToggle = Record<Feature['id'], Pick<Feature, 'enabled'>>",
        ].join('\n'),
        example: (
          <Typography.Paragraph style={{ margin: 0 }}>
            使用 <Typography.Text code>FeatureToggle</Typography.Text> 可以通过 ID 快速索引开关状态，
            同时保持与 <Typography.Text code>Feature</Typography.Text> 模型的类型绑定。
          </Typography.Paragraph>
        ),
      },
    ],
  },
  {
    key: 'engineering',
    title: '工程化实践',
    intro: '将类型系统落地到实际工程中，增强可维护性与协作效率。',
    topics: [
      {
        title: '声明文件组织策略',
        description: '将全局类型声明拆分为模块化文件，统一通过 tsconfig 的 typeRoots 管理。',
        tags: ['d.ts', 'typeRoots'],
        code: [
          '{',
          '  "compilerOptions": {',
          '    "baseUrl": "./src",',
          '    "typeRoots": ["./types"]',
          '  }',
          '}',
        ].join('\n'),
        example: (
          <Typography.Paragraph style={{ margin: 0 }}>
            在 <Typography.Text code>types/</Typography.Text> 中维护第三方声明，可避免散落在业务目录导致的引用混乱。
          </Typography.Paragraph>
        ),
      },
      {
        title: '与 ESLint 协同',
        description: '启用 @typescript-eslint 插件后可借助类型信息进行静态检查。',
        tags: ['eslint', 'typescript-eslint'],
        code: [
          '{',
          '  "extends": ["plugin:@typescript-eslint/recommended"],',
          '  "parserOptions": { "project": "./tsconfig.json" }',
          '}',
        ].join('\n'),
        example: (
          <Typography.Paragraph style={{ margin: 0 }}>
            对 hook 依赖、未使用变量等问题实现编译期提示，保证类型与代码风格同步修正。
          </Typography.Paragraph>
        ),
      },
    ],
  },
]

const TypeScriptDictionary: FC = () => {
  return (
    <Space direction="vertical" size={24} style={{ width: '100%' }}>
      <Card>
        <Space direction="vertical" size={12} style={{ width: '100%' }}>
          <Typography.Title level={2} style={{ margin: 0 }}>
            TypeScript 知识字典
          </Typography.Title>
          <Typography.Paragraph style={{ margin: 0 }}>
            专注类型系统、工具类型与工程化策略，让类型成为代码的安全护栏。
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
                              此处可以补充运行截图或实践提示。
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

export default TypeScriptDictionary
export { pageMeta }

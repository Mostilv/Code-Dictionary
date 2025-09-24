import { Card, List, Space, Tabs, Tag, Typography } from 'antd'
import type { CSSProperties, FC } from 'react'
import type { TabsProps } from 'antd'

export const pageMeta = {
  title: 'TypeScript Lab',
  order: 5,
  description: '按模块梳理 TypeScript 核心语法与常见用法，配合示例快速查阅。',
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
    key: 'basics',
    label: '基础语法',
    description:
      '涵盖原始类型、字面量、类型推断到 any/unknown/never 等概念，是阅读任何 TS 代码的第一步。',
    lessons: [
      {
        title: '原始类型与类型推断',
        description:
          'TypeScript 会在赋值时自动推断类型；需要收紧时再添加显式注解，避免过度书写。',
        keywords: ['string', 'number', 'tuple', 'enum'],
        snippet: [
          'let username: string = "Ada"',
          'const answer = 42 // 推断为字面量类型 42',
          'let tuple: [string, number, boolean] = ["HTTP", 200, true]',
          'enum Direction { Up = 1, Down, Left, Right }',
          'const dir: Direction = Direction.Left',
        ].join('\n'),
      },
      {
        title: '字面量、联合与交叉',
        description: '联合类型表达一组候选值，交叉类型组合多个结构，type alias 让约束更易复用。',
        keywords: ['union', 'intersection', 'type alias'],
        snippet: [
          'type Status = "idle" | "loading" | "success" | "error"',
          'type HttpMethod = "GET" | "POST" | "PUT" | "DELETE"',
          'type RequestConfig = { url: string } & { method: HttpMethod }',
          'const status: Status = "loading"',
          'const config: RequestConfig = { url: "/api", method: "GET" }',
        ].join('\n'),
      },
      {
        title: 'any、unknown 与 never',
        description:
          'any 会关闭类型检查；unknown 用于未知但受控的值；never 代表不可能到达的分支。',
        keywords: ['any', 'unknown', 'never', '类型守卫'],
        snippet: [
          'function ensureBoolean(value: unknown): value is boolean {',
          '  return typeof value === "boolean"',
          '}',
          'const payload: unknown = JSON.parse("{}")',
          'if (ensureBoolean(payload)) {',
          '  const flag: boolean = payload',
          '}',
          'function fail(message: string): never {',
          '  throw new Error(message)',
          '}',
        ].join('\n'),
      },
    ],
  },
  {
    key: 'functions',
    label: '函数与对象建模',
    description: '通过函数签名、接口、索引签名描述数据形状，并结合结构化类型系统校验。',
    lessons: [
      {
        title: '函数类型与重载',
        description: '可选参数、默认值、剩余参数都能通过类型声明表达，重载用于多种入参组合。',
        keywords: ['function', 'overload', 'rest'],
        snippet: [
          'type Formatter = (value: number, unit?: string) => string',
          'const format: Formatter = (value, unit = "px") => `${value}${unit}`',
          'function parse(input: string): number',
          'function parse(input: number): number',
          'function parse(input: string | number): number {',
          '  return typeof input === "string" ? Number.parseFloat(input) : input',
          '}',
        ].join('\n'),
      },
      {
        title: '接口 vs 类型别名',
        description: 'interface 支持声明合并，type 擅长构造交叉或映射类型，两者都遵循结构化类型。',
        keywords: ['interface', 'type alias', '结构类型'],
        snippet: [
          'interface User {',
          '  id: string',
          '  readonly role: "admin" | "user"',
          '  profile?: Profile',
          '}',
          'type Profile = { nickname: string } & Record<string, unknown>',
          'const user: User = { id: "u_1", role: "admin" }',
        ].join('\n'),
      },
      {
        title: '索引签名与映射',
        description: '索引签名让对象支持动态键，配合映射类型可生成批量属性。',
        keywords: ['index signature', 'Record', 'Mapped Type'],
        snippet: [
          'interface Dictionary<T = string> {',
          '  [key: string]: T',
          '}',
          'const colors: Dictionary<number> = {',
          '  primary: 0x1677ff,',
          '  info: 0x1677ee,',
          '}',
          'type Flags<T extends string> = { [K in T as `is${Capitalize<K>}`]: boolean }',
          'type StatusFlags = Flags<"loading" | "visible">',
        ].join('\n'),
      },
    ],
  },
  {
    key: 'oop',
    label: '类与面向对象',
    description: '类语法糖在 TS 中具备访问修饰符、抽象类与接口实现能力，可与函数式风格互补。',
    lessons: [
      {
        title: '访问修饰符与参数属性',
        description: 'public/private/protected 控制可见性，构造函数前加修饰符即可声明并赋值属性。',
        keywords: ['class', 'private', 'protected'],
        snippet: [
          'class Logger {',
          '  constructor(private prefix = "LOG") {}',
          '  log(message: string) {',
          '    console.log(`[${this.prefix}]`, message)',
          '  }',
          '}',
          'new Logger("DEBUG").log("ready")',
        ].join('\n'),
      },
      {
        title: '抽象类与接口实现',
        description: '抽象类定义骨架并约束子类；implements 会在编译期校验是否满足接口契约。',
        keywords: ['abstract', 'implements'],
        snippet: [
          'interface Worker {',
          '  run(): void',
          '}',
          'abstract class Task implements Worker {',
          '  constructor(protected name: string) {}',
          '  abstract run(): void',
          '}',
          'class BuildTask extends Task {',
          '  run() {',
          '    console.log(`${this.name} started`)',
          '  }',
          '}',
        ].join('\n'),
      },
      {
        title: '静态属性与访问器',
        description: 'static 用于类级别变量，结合 getter/setter 与 # 私有字段可构建安全封装。',
        keywords: ['static', 'getter', '私有字段'],
        snippet: [
          'class Counter {',
          '  static total = 0',
          '  #value = 0',
          '  get value() {',
          '    return this.#value',
          '  }',
          '  set value(next: number) {',
          '    Counter.total += next - this.#value',
          '    this.#value = next',
          '  }',
          '}',
        ].join('\n'),
      },
    ],
  },
  {
    key: 'generics',
    label: '泛型与工具类型',
    description: '泛型提供延迟绑定能力，配合约束、条件类型及内置工具增强类型表达力。',
    lessons: [
      {
        title: '泛型函数与约束',
        description: 'extends 约束泛型参数范围，keyof 可以提取属性键名。',
        keywords: ['generics', 'keyof', '约束'],
        snippet: [
          'function identity<T>(value: T): T {',
          '  return value',
          '}',
          'function prop<T extends object, K extends keyof T>(obj: T, key: K): T[K] {',
          '  return obj[key]',
          '}',
          'const name = prop({ id: 1, name: "Ada" }, "name")',
        ].join('\n'),
      },
      {
        title: '泛型接口与默认参数',
        description: '接口、类型别名、类都能声明泛型，默认参数让调用方按需覆盖。',
        keywords: ['泛型接口', '默认参数'],
        snippet: [
          'interface ApiResponse<TData = unknown> {',
          '  data: TData',
          '  error?: string',
          '}',
          'const userResp: ApiResponse<{ name: string }> = {',
          '  data: { name: "Ada" },',
          '}',
        ].join('\n'),
      },
      {
        title: '内置工具类型',
        description: 'Partial、Pick、Record、Omit 等工具类型可快速重塑结构，避免重复书写接口。',
        keywords: ['Partial', 'Pick', 'Record', 'Omit'],
        snippet: [
          'type Draft<T> = { -readonly [K in keyof T]?: T[K] }',
          'type User = { id: string; name: string; readonly role: string }',
          'type UserDraft = Draft<User>',
          'type Keys = keyof User // "id" | "name" | "role"',
          'type UserId = Pick<User, "id">',
          'type EditableUser = Omit<User, "role">',
        ].join('\n'),
      },
    ],
  },
  {
    key: 'advanced',
    label: '进阶类型编程',
    description: '条件类型、infer、模板字面量与判别联合提升静态分析力度，实现穷尽检查。',
    lessons: [
      {
        title: '条件类型与 infer',
        description: '根据输入类型分支处理，infer 可以抽取部分类型实现二次利用。',
        keywords: ['conditional type', 'infer'],
        snippet: [
          'type PromiseValue<T> = T extends Promise<infer R> ? R : T',
          'type Value = PromiseValue<Promise<string>> // string',
          'type First<T extends unknown[]> = T extends [infer R, ...unknown[]] ? R : never',
          'type Head = First<[1, 2, 3]> // 1',
        ].join('\n'),
      },
      {
        title: '模板字面量类型',
        description: '模板字面量配合 satisfies 既能拼接字符串，又能保留原始字面量信息。',
        keywords: ['template literal', 'satisfies'],
        snippet: [
          'type HexColor = `#${string}`',
          'const primary: HexColor = "#1677ff"',
          'const theme = { primary: "#1677ff", spacing: 8 } as const',
          'const tokens = { ...theme } satisfies Record<string, string | number>',
        ].join('\n'),
      },
      {
        title: '判别联合与穷尽检查',
        description: '通过可判别字段让 switch 校验所有分支，default 返回 never 即可提示遗漏。',
        keywords: ['discriminated union', 'exhaustive check'],
        snippet: [
          'type Shape =',
          '  | { kind: "circle"; radius: number }',
          '  | { kind: "rect"; width: number; height: number }',
          'function area(shape: Shape): number {',
          '  switch (shape.kind) {',
          '    case "circle":',
          '      return Math.PI * shape.radius ** 2',
          '    case "rect":',
          '      return shape.width * shape.height',
          '    default: {',
          '      const exhaustive: never = shape',
          '      return exhaustive',
          '    }',
          '  }',
          '}',
        ].join('\n'),
      },
    ],
  },
  {
    key: 'engineering',
    label: '模块与工程化',
    description: '类型声明、模块系统、tsconfig 选项帮助 TS 更好地融入真实工程。',
    lessons: [
      {
        title: 'ES 模块与类型导入',
        description: 'type import 分离仅在编译期使用的符号，避免运行时代码冗余。',
        keywords: ['type import', 'export', '模块系统'],
        snippet: [
          'export type UserId = string',
          'export interface UserDTO { id: UserId; name: string }',
          'export function toEntity(dto: UserDTO) {',
          '  return { ...dto, createdAt: new Date() }',
          '}',
          'import type { UserDTO } from "./user"',
          'import { toEntity } from "./user"',
        ].join('\n'),
      },
      {
        title: '声明合并与模块声明',
        description: '借助 declare global 扩展全局接口，同时为静态资源书写模块声明。',
        keywords: ['declare global', 'module', '类型声明'],
        snippet: [
          'declare global {',
          '  interface Window {',
          '    __APP_VERSION__: string',
          '  }',
          '}',
          'export {}',
          'declare module "*.svg" {',
          '  const content: string',
          '  export default content',
          '}',
        ].join('\n'),
      },
      {
        title: 'tsconfig 常用选项',
        description: '合理开启 strict 家族、target/module 版本与路径别名，决定编译产物品质。',
        keywords: ['tsconfig', 'strict', 'moduleResolution'],
        snippet: [
          '{',
          '  "compilerOptions": {',
          '    "target": "ES2022",',
          '    "module": "ESNext",',
          '    "strict": true,',
          '    "moduleResolution": "Bundler",',
          '    "types": ["vite/client"]',
          '  }',
          '}',
        ].join('\n'),
      },
    ],
  },
  {
    key: 'decorators',
    label: '装饰器与元编程',
    description: '装饰器提供声明式扩展，但需在 tsconfig 中启用 experimentalDecorators。',
    lessons: [
      {
        title: '方法装饰器性能埋点',
        description: '装饰器接收 target、key、descriptor，可包裹原方法实现埋点或鉴权。',
        keywords: ['decorator', 'descriptor', '埋点'],
        snippet: [
          'function timing(target: object, key: string, descriptor: PropertyDescriptor) {',
          '  const original = descriptor.value',
          '  descriptor.value = async function (...args: unknown[]) {',
          '    const started = performance.now()',
          '    const result = await original.apply(this, args)',
          '    console.log(`${key} took ${performance.now() - started}ms`)',
          '    return result',
          '  }',
          '  return descriptor',
          '}',
          'class Service {',
          '  @timing',
          '  async fetch() {',
          '    return fetch("/api").then((res) => res.json())',
          '  }',
          '}',
        ].join('\n'),
      },
      {
        title: '参数装饰器与元数据',
        description: '结合 reflect-metadata 在运行时读取依赖信息，为 IoC/验证提供基础设施。',
        keywords: ['parameter decorator', 'reflect-metadata', '依赖注入'],
        snippet: [
          'import "reflect-metadata"',
          'const INJECT_TOKEN = Symbol("inject")',
          'const Inject = (token: unknown): ParameterDecorator =>',
          '  (target, _propertyKey, index) => {',
          '    const existing = Reflect.getMetadata(INJECT_TOKEN, target) ?? []',
          '    Reflect.defineMetadata(INJECT_TOKEN, [...existing, { index, token }], target)',
          '  }',
          'class Controller {',
          '  constructor(@Inject("logger") private logger: unknown) {}',
          '}',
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

const TypeScriptLab: FC = () => {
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
            TypeScript 语法全景教学
          </Typography.Title>
          <Typography.Paragraph style={{ margin: 0 }}>
            按模块拆分重点能力，配合示例和关键词，方便快速查找与复习。
          </Typography.Paragraph>
        </Space>
      </Card>
      <Card>
        <Tabs defaultActiveKey={sections[0]?.key} items={tabItems} />
      </Card>
      <Card>
        <Space direction="vertical" size={8} style={{ width: '100%' }}>
          <Typography.Title level={4} style={{ margin: 0 }}>
            学习建议
          </Typography.Title>
          <Typography.Paragraph style={{ margin: 0 }}>
            建议结合 tsconfig 配置、单元测试与构建链路一起练习，逐步形成完整工程思维。
          </Typography.Paragraph>
        </Space>
      </Card>
    </Space>
  )
}

export default TypeScriptLab


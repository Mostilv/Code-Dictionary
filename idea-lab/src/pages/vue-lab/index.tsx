import { Card, List, Space, Tabs, Tag, Typography } from 'antd'
import type { CSSProperties, FC } from 'react'
import type { TabsProps } from 'antd'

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




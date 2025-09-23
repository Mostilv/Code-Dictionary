# Idea Lab

一个用于快速试验前端想法的 React + Vite + TypeScript 草稿场，内置 Ant Design、ECharts、Three.js，并能自动挂载 `src/pages/**/index.tsx` 下的子页面。

## 快速开始

```bash
npm install
npm run dev
```

打开浏览器访问本地地址即可看到主页面。新增页面会即时出现在标签列表中并生成对应的路由。

## 创建新页面

1. 在 `src/pages` 下创建一个子目录，例如：
   ```
   src/pages/my-awesome-idea/index.tsx
   ```
2. 在 `index.tsx` 中默认导出一个 React 组件。保存后，项目会自动识别并将页面挂载到主界面标签上。
3. （可选）导出 `pageMeta` 自定义标题或排序：
   ```tsx
   export const pageMeta = {
     title: '自定义标题',
     order: 5, // 数字越小越靠前
     description: '这里写页面的简单说明',
   }
   ```

> 路由规则：页面目录名会被转换为小写 `kebab-case`，例如 `MyDemo` → `/my-demo`，多级目录会映射为多级路由。

## 现成示例

- **Welcome**：介绍工作流与技巧。
- **ECharts Demo**：演示如何使用 `echarts-for-react` 快速搭建图表。
- **Three.js Demo**：展示一个最小 Three.js 旋转立方体场景。

把这些示例作为模板，快速复制并调整即可开始新的试验。

## 技术栈

- React 18 + TypeScript
- Vite 5
- Ant Design 5
- Three.js
- ECharts + echarts-for-react
- React Router DOM 6

祝你玩得开心，灵感不断！

import { BulbOutlined, RocketOutlined } from '@ant-design/icons'
import { Card, Col, Divider, List, Row, Space, Tag, Typography } from 'antd'
import type { FC } from 'react'

const pageMeta = {
  title: 'Welcome',
  order: 1,
  description: '快速了解如何在 Idea Lab 中创建和预览你的实验页面。',
}

const quickSteps = [
  {
    title: '1. 创建目录',
    description: '在 src/pages 下新建一个子目录，例如 src/pages/my-idea/index.tsx。',
  },
  {
    title: '2. 编写页面组件',
    description: '在 index.tsx 中默认导出一个 React 组件，并可选导出 pageMeta 调整标题或排序。',
  },
  {
    title: '3. 自动挂载',
    description: '保存文件后，页面会自动出现在主界面的标签中并生成对应路由。',
  },
]

const techStack = ['React', 'Vite', 'TypeScript', 'Ant Design', 'ECharts', 'Three.js']

const Welcome: FC = () => {
  return (
    <Space direction="vertical" size={24} style={{ width: '100%' }}>
      <Row gutter={[24, 24]}>
        <Col xs={24} xl={16}>
          <Card>
            <Space direction="vertical" size={16} style={{ width: '100%' }}>
              <Typography.Title level={2} style={{ marginBottom: 0 }}>
                欢迎来到 Idea Lab
              </Typography.Title>
              <Typography.Paragraph>
                这是你的前端草稿场。把天马行空的想法放在这里，随时迭代、随时预览。下面的步骤可以帮你快速开始。
              </Typography.Paragraph>
              <List
                itemLayout="vertical"
                split={false}
                dataSource={quickSteps}
                renderItem={(item) => (
                  <List.Item>
                    <Typography.Title level={4} style={{ marginBottom: 8 }}>
                      {item.title}
                    </Typography.Title>
                    <Typography.Paragraph style={{ marginBottom: 0 }}>
                      {item.description}
                    </Typography.Paragraph>
                  </List.Item>
                )}
              />
            </Space>
          </Card>
        </Col>
        <Col xs={24} xl={8}>
          <Space direction="vertical" style={{ width: '100%' }} size={16}>
            <Card>
              <Space direction="vertical" style={{ width: '100%' }} size={12}>
                <Typography.Title level={4} style={{ marginBottom: 0 }}>
                  技术栈概览
                </Typography.Title>
                <Typography.Paragraph type="secondary" style={{ marginBottom: 0 }}>
                  项目已经预置了以下依赖，开箱即用。
                </Typography.Paragraph>
                <Space wrap>
                  {techStack.map((item) => (
                    <Tag key={item} icon={<BulbOutlined />}>
                      {item}
                    </Tag>
                  ))}
                </Space>
              </Space>
            </Card>
            <Card>
              <Space direction="vertical" size={12} style={{ width: '100%' }}>
                <Typography.Title level={4} style={{ margin: 0 }}>
                  快速提示
                </Typography.Title>
                <Typography.Paragraph style={{ margin: 0 }}>
                  · 你可以通过 pageMeta.order 控制标签顺序。
                  <br />· 想要 Tabs 上显示自定义标题时，设置 pageMeta.title 即可。
                  <br />· 任意时候添加/删除页面，主页面会立即同步。
                </Typography.Paragraph>
                <Space align="center">
                  <RocketOutlined style={{ color: '#1677ff', fontSize: 24 }} />
                  <Typography.Text strong>
                    没有束缚，尽情试验你的点子吧！
                  </Typography.Text>
                </Space>
              </Space>
            </Card>
          </Space>
        </Col>
      </Row>
      <Divider plain>
        <Typography.Text type="secondary">准备好可以试试下面的 demo 页面 🔽</Typography.Text>
      </Divider>
    </Space>
  )
}

export default Welcome

// eslint-disable-next-line react-refresh/only-export-components
export { pageMeta }

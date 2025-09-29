import { BulbOutlined, CodeOutlined, ExperimentOutlined } from '@ant-design/icons'
import { Alert, Card, Col, Divider, List, Row, Space, Typography } from 'antd'
import type { FC } from 'react'

const pageMeta = {
  title: '草稿',
  order: 1,
  description: '随手验证灵感和片段代码的草稿空间。',
}

const checkpoints = [
  {
    title: '专心写代码即可',
    detail: '在这里你可以随便写、随便删，只要导出默认组件就会立刻显示在顶部标签。',
    icon: <CodeOutlined />,
  },
  {
    title: '保持独立实验',
    detail: '草稿区不要求结构完整，适合先验证想法再决定是否迁入正式知识页面。',
    icon: <ExperimentOutlined />,
  },
  {
    title: '记录灵感',
    detail: '如果某段草稿很有价值，可以复制到对应技术栈的知识字典中沉淀。',
    icon: <BulbOutlined />,
  },
]

const DraftPlayground: FC = () => {
  return (
    <Space direction="vertical" size={24} style={{ width: '100%' }}>
      <Alert
        type="info"
        showIcon
        message="这里就是临时草稿场"
        description="写 demo、贴代码片段、验证 API，一切随心所欲，保存即可实时预览。"
      />
      <Row gutter={[24, 24]}>
        <Col xs={24} md={14}>
          <Card>
            <Space direction="vertical" size={16} style={{ width: '100%' }}>
              <Typography.Title level={3} style={{ margin: 0 }}>
                草稿工作台使用说明
              </Typography.Title>
              <Typography.Paragraph style={{ margin: 0 }}>
                想要一个完全放飞自我的地方？草稿工作台就是为此准备的。从一个空组件开始，
                加入任意 UI/逻辑，保存之后立刻在右侧看到效果，满意后随时复制到正式页面。
              </Typography.Paragraph>
              <List
                dataSource={checkpoints}
                renderItem={(item) => (
                  <List.Item>
                    <Space align="start" size={12}>
                      <Typography.Text style={{ fontSize: 20 }}>{item.icon}</Typography.Text>
                      <Space direction="vertical" size={4}>
                        <Typography.Text strong>{item.title}</Typography.Text>
                        <Typography.Text type="secondary">{item.detail}</Typography.Text>
                      </Space>
                    </Space>
                  </List.Item>
                )}
              />
            </Space>
          </Card>
        </Col>
        <Col xs={24} md={10}>
          <Space direction="vertical" size={16} style={{ width: '100%' }}>
            <Card>
              <Typography.Title level={4} style={{ margin: 0 }}>
                草稿区建议
              </Typography.Title>
              <Typography.Paragraph style={{ margin: '12px 0 0' }}>
                · 创建多个草稿目录时，可通过 <Typography.Text code>pageMeta.order</Typography.Text> 调整顺序。
                <br />· 需要一个空白画布？直接返回任意 <Typography.Text code>&lt;div&gt;</Typography.Text> 即可。
                <br />· 草稿写到满意，复制组件到指定技术栈知识页，分类沉淀更高效。
              </Typography.Paragraph>
            </Card>
            <Card>
              <Typography.Title level={4} style={{ margin: 0 }}>
                下一步
              </Typography.Title>
              <Typography.Paragraph style={{ margin: '12px 0 0' }}>
                打开右侧任一技术栈知识字典，将灵感整理为长期可复用的内容，建立专属的学习图谱。
              </Typography.Paragraph>
            </Card>
          </Space>
        </Col>
      </Row>
      <Divider plain>
        <Typography.Text type="secondary">想好了？试着在下一个技术栈页面实现它吧 ▶</Typography.Text>
      </Divider>
    </Space>
  )
}

export default DraftPlayground
export { pageMeta }

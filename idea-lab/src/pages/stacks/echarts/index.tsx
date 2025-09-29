import { Card, Col, List, Row, Space, Tag, Typography } from 'antd'
import type { CSSProperties, FC, ReactNode } from 'react'

const pageMeta = {
  title: 'ECharts',
  order: 40,
  description: '常用图表配置、交互模式与性能调优技巧的 ECharts 知识字典。',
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
  backgroundColor: '#0b1d26',
  color: '#d6e4ff',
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
    key: 'charts',
    title: '常用图表模板',
    intro: '掌握基础图表拼装方式，为业务定制化留出扩展空间。',
    topics: [
      {
        title: '折线图 + 面积渐变',
        description: '利用 areaStyle 生成柔和曲线，适合展示趋势与区间。',
        tags: ['line', 'areaStyle'],
        code: [
          'const option = {',
          "  xAxis: { type: 'category', boundaryGap: false, data: days },",
          "  yAxis: { type: 'value' },",
          '  series: [{',
          "    type: 'line',",
          '    smooth: true,',
          "    areaStyle: { color: 'rgba(22, 119, 255, 0.25)' },",
          '    data: values,',
          '  }],',
          '}',
        ].join('\n'),
        example: (
          <Typography.Paragraph style={{ margin: 0, color: '#d6e4ff' }}>
            在大屏场景中，可叠加 <Typography.Text code style={{ color: '#d6e4ff' }}>visualMap</Typography.Text>
            以不同颜色强调阈值区间。
          </Typography.Paragraph>
        ),
      },
      {
        title: '多坐标系融合',
        description: '通过 grid + dataset 管理多图表布局，避免手写重复数据。',
        tags: ['grid', 'dataset'],
        code: [
          'const option = {',
          '  dataset: { source },',
          '  grid: [{ top: 40, height: 160 }, { top: 240, height: 120 }],',
          '  xAxis: [{ type: "category", gridIndex: 0 }, { type: "category", gridIndex: 1 }],',
          '  yAxis: [{ gridIndex: 0 }, { gridIndex: 1 }],',
          '}',
        ].join('\n'),
        example: (
          <Typography.Paragraph style={{ margin: 0, color: '#d6e4ff' }}>
            适用于 KPI + 趋势组合图，将源数据维护在一个 dataset 中即可复用。
          </Typography.Paragraph>
        ),
      },
    ],
  },
  {
    key: 'interaction',
    title: '交互与性能',
    intro: '为高频交互和海量数据做好预处理，保证视觉体验。',
    topics: [
      {
        title: '自定义 tooltip formatter',
        description: '细化提示信息结构，让用户快速理解数据维度。',
        tags: ['tooltip'],
        code: [
          'tooltip: {',
          "  trigger: 'axis',",
          '  formatter(params) {',
          '    const [series] = params',
          "    return ${series.axisValueLabel}：<b></b>",
          '  },',
          '}',
        ].join('\n'),
        example: (
          <Typography.Paragraph style={{ margin: 0, color: '#d6e4ff' }}>
            可以结合 <Typography.Text code style={{ color: '#d6e4ff' }}>ReactDOMServer.renderToString</Typography.Text>
            输出 JSX 结构，实现品牌化的 tooltip 样式。
          </Typography.Paragraph>
        ),
      },
      {
        title: '大数据量渲染优化',
        description: '合理启用 sampling、progressive 与 dataZoom 提升体验。',
        tags: ['sampling', 'progressive'],
        code: [
          "series: [{ type: 'line', data, sampling: 'average', progressive: 2000 }]",
        ].join('\n'),
        example: (
          <Typography.Paragraph style={{ margin: 0, color: '#d6e4ff' }}>
            在 5 万点级别场景下可显著降低掉帧率，也可进一步结合 worker 进行预计算。
          </Typography.Paragraph>
        ),
      },
    ],
  },
]

const EChartsDictionary: FC = () => {
  return (
    <Space direction="vertical" size={24} style={{ width: '100%' }}>
      <Card style={{ background: '#03111f' }}>
        <Space direction="vertical" size={12} style={{ width: '100%' }}>
          <Typography.Title level={2} style={{ margin: 0, color: '#e6f4ff' }}>
            ECharts 知识字典
          </Typography.Title>
          <Typography.Paragraph style={{ margin: 0, color: '#b7c8ff' }}>
            总结图表拼装经验、交互细节与性能优化，让可视化既美观又高效。
          </Typography.Paragraph>
        </Space>
      </Card>
      {sections.map((section) => (
        <Card key={section.key} style={{ background: '#050b17' }}>
          <Space direction="vertical" size={16} style={{ width: '100%' }}>
            <Typography.Title level={3} style={{ margin: 0, color: '#d6e4ff' }}>
              {section.title}
            </Typography.Title>
            <Typography.Paragraph style={{ margin: 0, color: '#9fb2e3' }}>
              {section.intro}
            </Typography.Paragraph>
            <List
              dataSource={section.topics}
              renderItem={(topic) => (
                <List.Item key={topic.title}>
                  <Space direction="vertical" size={12} style={{ width: '100%' }}>
                    <Typography.Title level={4} style={{ margin: 0, color: '#d6e4ff' }}>
                      {topic.title}
                    </Typography.Title>
                    <Typography.Paragraph style={{ margin: 0, color: '#b7c8ff' }}>
                      {topic.description}
                    </Typography.Paragraph>
                    {topic.tags?.length ? (
                      <Space size={8} wrap>
                        {topic.tags.map((tag) => (
                          <Tag key={tag} color="processing">{tag}</Tag>
                        ))}
                      </Space>
                    ) : null}
                    <Row gutter={16}>
                      <Col xs={24} lg={14}>
                        <Card size="small" bodyStyle={{ padding: 16, background: '#07101f' }}>
                          <pre style={codeBlockStyle}>
                            <code>{topic.code}</code>
                          </pre>
                        </Card>
                      </Col>
                      <Col xs={24} lg={10}>
                        <Card size="small" title="示例" bodyStyle={{ padding: 16, minHeight: 160, background: '#07101f' }}>
                          {topic.example ?? (
                            <Typography.Paragraph style={{ margin: 0, color: '#6a7db6' }}>
                              可加入截图或在线沙箱链接，记录调色与布局经验。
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

export default EChartsDictionary
export { pageMeta }

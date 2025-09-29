import { useMemo, useState } from 'react'
import ReactECharts from 'echarts-for-react'
import { Card, Col, Row, Segmented, Space, Typography } from 'antd'
import type { FC } from 'react'

const pageMeta = {
  title: 'ECharts Demo',
  order: 10,
  description: '快速尝试 ECharts 配置并实时预览效果。',
}

const presets = {
  周: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
  月: Array.from({ length: 12 }, (_, idx) => `${idx + 1}月`),
} as const

type PresetKey = keyof typeof presets

const EChartsLab: FC = () => {
  const [presetKey, setPresetKey] = useState<PresetKey>('周')

  const option = useMemo(() => {
    const labels = presets[presetKey]
    const seed = presetKey === '周' ? 15 : 40
    const values = labels.map((_, index) => Math.round(Math.sin(index + 1) * seed + seed))

    return {
      tooltip: { trigger: 'axis' },
      grid: { left: 40, right: 20, top: 40, bottom: 40 },
      xAxis: {
        type: 'category',
        data: labels,
        boundaryGap: false,
        axisTick: { show: false },
      },
      yAxis: {
        type: 'value',
        splitLine: { lineStyle: { type: 'dashed' } },
      },
      series: [
        {
          name: '访问量',
          type: 'line',
          smooth: true,
          symbolSize: 10,
          areaStyle: {
            color: 'rgba(22, 119, 255, 0.25)',
          },
          lineStyle: {
            width: 3,
            color: '#1677ff',
          },
          data: values,
        },
      ],
    }
  }, [presetKey])

  return (
    <Space direction="vertical" size={24} style={{ width: '100%' }}>
      <Card>
        <Space direction="vertical" size={12} style={{ width: '100%' }}>
          <Typography.Title level={3} style={{ margin: 0 }}>
            ECharts 实验区
          </Typography.Title>
          <Typography.Paragraph type="secondary" style={{ margin: 0 }}>
            通过切换维度快速生成不同的数据走势，随时替换 option 试试更多配置。
          </Typography.Paragraph>
          <Segmented<PresetKey>
            options={Object.keys(presets) as PresetKey[]}
            value={presetKey}
            onChange={(value) => setPresetKey(value as PresetKey)}
          />
        </Space>
      </Card>
      <Row gutter={[24, 24]}>
        <Col span={24}>
          <Card>
            <ReactECharts option={option} style={{ height: 360, width: '100%' }} />
          </Card>
        </Col>
      </Row>
    </Space>
  )
}

export default EChartsLab

// eslint-disable-next-line react-refresh/only-export-components
export { pageMeta }

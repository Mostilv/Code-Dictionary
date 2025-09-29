import { Card, Col, List, Row, Space, Tag, Typography } from 'antd'
import type { CSSProperties, FC, ReactNode } from 'react'

const pageMeta = {
  title: 'Three',
  order: 50,
  description: 'Three.js 场景搭建、动画控制与性能优化的知识字典。',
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
  backgroundColor: '#0b0d16',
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
    key: 'scene',
    title: '场景基础',
    intro: '掌握场景、相机、渲染器的组合方式，并为后续特效打好底子。',
    topics: [
      {
        title: '自适配渲染器',
        description: '根据容器尺寸更新渲染器，避免窗口缩放导致画面模糊。',
        tags: ['renderer', 'resize'],
        code: [
          'const renderer = new THREE.WebGLRenderer({ antialias: true })',
          'renderer.setPixelRatio(window.devicePixelRatio)',
          'renderer.setSize(container.clientWidth, container.clientHeight)',
          'window.addEventListener("resize", () => {',
          '  camera.aspect = container.clientWidth / container.clientHeight',
          '  camera.updateProjectionMatrix()',
          '  renderer.setSize(container.clientWidth, container.clientHeight)',
          '})',
        ].join('\n'),
        example: (
          <Typography.Paragraph style={{ margin: 0, color: '#b7c8ff' }}>
            结合 <Typography.Text code style={{ color: '#b7c8ff' }}>CSS resize observer</Typography.Text>
            可支持面板拖拽，保持画面清晰。
          </Typography.Paragraph>
        ),
      },
      {
        title: 'OrbitControls 阻尼',
        description: '开启阻尼效果使交互更加自然，并在动画循环中更新控制器。',
        tags: ['controls', 'damping'],
        code: [
          'const controls = new OrbitControls(camera, renderer.domElement)',
          'controls.enableDamping = true',
          'function tick() {',
          '  controls.update()',
          '  renderer.render(scene, camera)',
          '  requestAnimationFrame(tick)',
          '}',
        ].join('\n'),
        example: (
          <Typography.Paragraph style={{ margin: 0, color: '#b7c8ff' }}>
            阻尼会消耗少量性能，可搭配 <Typography.Text code style={{ color: '#b7c8ff' }}>clock.getDelta()</Typography.Text>
            调整更新频率。
          </Typography.Paragraph>
        ),
      },
    ],
  },
  {
    key: 'material',
    title: '材质与光照',
    intro: '材质参数与光源设置决定了画面质感，需要成对调试。',
    topics: [
      {
        title: '物理材质强调粗糙度',
        description: 'MeshPhysicalMaterial 支持粗糙度、金属度与环境贴图，可模拟真实金属。',
        tags: ['material', 'pbr'],
        code: [
          'const material = new THREE.MeshPhysicalMaterial({',
          '  color: 0x3a7bd5,',
          '  roughness: 0.2,',
          '  metalness: 0.8,',
          '  clearcoat: 0.6,',
          '})',
        ].join('\n'),
        example: (
          <Typography.Paragraph style={{ margin: 0, color: '#b7c8ff' }}>
            搭配 HDR 环境贴图可进一步提升高光细节，使用 <Typography.Text code style={{ color: '#b7c8ff' }}>RGBELoader</Typography.Text>
            快速加载。
          </Typography.Paragraph>
        ),
      },
      {
        title: '辅助光照布置',
        description: '主光 + 辅助光 + 环境光的组合能避免纯黑阴影。',
        tags: ['lighting'],
        code: [
          'const keyLight = new THREE.DirectionalLight(0xffffff, 1.2)',
          'keyLight.position.set(5, 10, 5)',
          'const fillLight = new THREE.DirectionalLight(0xffffff, 0.4)',
          'fillLight.position.set(-5, 2, 5)',
          'scene.add(keyLight, fillLight, new THREE.AmbientLight(0x404040))',
        ].join('\n'),
        example: (
          <Typography.Paragraph style={{ margin: 0, color: '#b7c8ff' }}>
            配合 <Typography.Text code style={{ color: '#b7c8ff' }}>helpers</Typography.Text> 可交互拖动光源位置，快速确认高光效果。
          </Typography.Paragraph>
        ),
      },
    ],
  },
  {
    key: 'performance',
    title: '性能与发布',
    intro: 'Three.js 项目需兼顾帧率与资源体积，发布前应系统优化。',
    topics: [
      {
        title: '实例化渲染',
        description: '大量重复几何体时使用 InstancedMesh 降低 draw call 数量。',
        tags: ['instanced mesh'],
        code: [
          'const mesh = new THREE.InstancedMesh(geometry, material, count)',
          'const dummy = new THREE.Object3D()',
          'for (let i = 0; i < count; i++) {',
          '  dummy.position.set(Math.random(), Math.random(), Math.random())',
          '  dummy.updateMatrix()',
          '  mesh.setMatrixAt(i, dummy.matrix)',
          '}',
        ].join('\n'),
        example: (
          <Typography.Paragraph style={{ margin: 0, color: '#b7c8ff' }}>
            配合 GPU 粒子系统可轻松渲染上万颗粒，而不会明显掉帧。
          </Typography.Paragraph>
        ),
      },
      {
        title: '压缩 glTF 模型',
        description: '导出模型时开启 Draco 或 Meshopt 压缩，大幅降低网络传输体积。',
        tags: ['gltf', 'compression'],
        code: [
          'const loader = new GLTFLoader()',
          'loader.setDRACOLoader(new DRACOLoader().setDecoderPath("/draco/"))',
        ].join('\n'),
        example: (
          <Typography.Paragraph style={{ margin:0, color:'#b7c8ff' }}>
            在移动端场景中，压缩可将 10MB 模型缩减到 1~2MB，显著提升首屏速度。
          </Typography.Paragraph>
        ),
      },
    ],
  },
]

const ThreeDictionary: FC = () => {
  return (
    <Space direction="vertical" size={24} style={{ width: '100%' }}>
      <Card style={{ background: '#080b15' }}>
        <Space direction="vertical" size={12} style={{ width: '100%' }}>
          <Typography.Title level={2} style={{ margin: 0, color: '#f0f5ff' }}>
            Three.js 知识字典
          </Typography.Title>
          <Typography.Paragraph style={{ margin: 0, color: '#c2cffc' }}>
            记录常用 3D 场景搭建技巧，从交互体验到最终发布一步到位。
          </Typography.Paragraph>
        </Space>
      </Card>
      {sections.map((section) => (
        <Card key={section.key} style={{ background: '#0b0d16' }}>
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
                          <Tag key={tag} color="blue-inverse">{tag}</Tag>
                        ))}
                      </Space>
                    ) : null}
                    <Row gutter={16}>
                      <Col xs={24} lg={14}>
                        <Card size="small" bodyStyle={{ padding: 16, background: '#101427' }}>
                          <pre style={codeBlockStyle}>
                            <code>{topic.code}</code>
                          </pre>
                        </Card>
                      </Col>
                      <Col xs={24} lg={10}>
                        <Card size="small" title="示例" bodyStyle={{ padding: 16, minHeight: 160, background: '#101427' }}>
                          {topic.example ?? (
                            <Typography.Paragraph style={{ margin: 0, color: '#6a7db6' }}>
                              可记录渲染前后帧率或引导动画，便于复盘表现力。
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

export default ThreeDictionary
export { pageMeta }

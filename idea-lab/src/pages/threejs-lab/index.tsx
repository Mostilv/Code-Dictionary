import { Card, List, Space, Tabs, Tag, Typography } from 'antd'
import type { CSSProperties, FC } from 'react'
import type { TabsProps } from 'antd'

export const pageMeta = {
  title: 'Three.js Lab',
  order: 22,
  description: '逐块拆解 Three.js 场景、几何、动画、交互与性能调优的完整知识图谱。',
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
    key: 'scene',
    label: '场景与渲染',
    description: '掌握场景、相机与渲染器的搭建流程，为后续模块提供基础运行环境。',
    lessons: [
      {
        title: '基础场景骨架',
        description: '创建 Scene、PerspectiveCamera 与 WebGLRenderer，并处理像素比与尺寸变化。',
        keywords: ['Scene', 'PerspectiveCamera', 'WebGLRenderer'],
        snippet: [
          "import * as THREE from 'three'",
          'const scene = new THREE.Scene()',
          'const camera = new THREE.PerspectiveCamera(60, width / height, 0.1, 1000)',
          'camera.position.set(2, 1.5, 4)',
          'const renderer = new THREE.WebGLRenderer({ antialias: true })',
          'renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))',
          'renderer.setSize(width, height)',
          'document.body.appendChild(renderer.domElement)',
        ].join('\n'),
      },
      {
        title: '自适应视图与帧循环',
        description: '窗口缩放时更新相机纵横比与投影矩阵，使用 requestAnimationFrame 驱动渲染循环。',
        keywords: ['resize', 'requestAnimationFrame', 'Clock'],
        snippet: [
          'const clock = new THREE.Clock()',
          'function tick() {',
          '  const delta = clock.getDelta()',
          '  controls.update()',
          '  renderer.render(scene, camera)',
          '  requestAnimationFrame(tick)',
          '}',
          'window.addEventListener("resize", () => {',
          '  const { innerWidth, innerHeight } = window',
          '  camera.aspect = innerWidth / innerHeight',
          '  camera.updateProjectionMatrix()',
          '  renderer.setSize(innerWidth, innerHeight)',
          '})',
          'tick()',
        ].join('\n'),
      },
      {
        title: '场景辅助元素',
        description: 'AxesHelper、GridHelper、Fog 与背景纹理可提升调试效率与空间感。',
        keywords: ['AxesHelper', 'GridHelper', 'Fog'],
        snippet: [
          'scene.add(new THREE.AxesHelper(5))',
          'scene.add(new THREE.GridHelper(20, 40, 0x1677ff, 0xffffff))',
          'scene.fog = new THREE.FogExp2(0xf0f4ff, 0.03)',
          'const loader = new THREE.TextureLoader()',
          'scene.background = loader.load("/textures/studio.hdr")',
        ].join('\n'),
      },
    ],
  },
  {
    key: 'geometry',
    label: '几何体与材质',
    description: '熟悉内置几何体、BufferGeometry、自定义属性与 PBR 材质，构建可复用模型。',
    lessons: [
      {
        title: '内置几何体与材质选择',
        description: 'MeshStandardMaterial 支持物理光照参数，MeshBasicMaterial 没有光照消耗。',
        keywords: ['BoxGeometry', 'MeshStandardMaterial', 'PBR'],
        snippet: [
          'const geometry = new THREE.BoxGeometry(1, 1, 1, 16, 16, 16)',
          'const material = new THREE.MeshStandardMaterial({',
          '  color: "#1677ff", metalness: 0.2, roughness: 0.4',
          '})',
          'const cube = new THREE.Mesh(geometry, material)',
          'scene.add(cube)',
        ].join('\n'),
      },
      {
        title: 'BufferGeometry 自定义属性',
        description: '自定义顶点数据需使用 Float32Array 并标记 needsUpdate，属性名称在着色器中保持一致。',
        keywords: ['BufferGeometry', 'BufferAttribute', '着色器'],
        snippet: [
          'const geometry = new THREE.BufferGeometry()',
          'const vertices = new Float32Array([',
          '  -1, -1, 0, 1, -1, 0, 0, 1, 0',
          '])',
          'geometry.setAttribute("position", new THREE.BufferAttribute(vertices, 3))',
          'geometry.computeVertexNormals()',
        ].join('\n'),
      },
      {
        title: '纹理与材质贴图',
        description: '通过 TextureLoader 加载 roughness、normal、ao 等贴图，提升材质真实感。',
        keywords: ['TextureLoader', 'normalMap', 'roughnessMap'],
        snippet: [
          'const textureLoader = new THREE.TextureLoader()',
          'const woodColor = textureLoader.load("/textures/wood/color.jpg")',
          'const woodNormal = textureLoader.load("/textures/wood/normal.jpg")',
          'const woodMaterial = new THREE.MeshStandardMaterial({',
          '  map: woodColor, normalMap: woodNormal',
          '})',
        ].join('\n'),
      },
    ],
  },
  {
    key: 'lighting',
    label: '光照与阴影',
    description: '合理配置光源、阴影与环境贴图，打造可信赖的场景氛围。',
    lessons: [
      {
        title: '多光源组合',
        description: 'AmbientLight 提供基础亮度，DirectionalLight 模拟太阳光，PointLight 用于局部补光。',
        keywords: ['AmbientLight', 'DirectionalLight', 'PointLight'],
        snippet: [
          'scene.add(new THREE.AmbientLight(0xffffff, 0.3))',
          'const sun = new THREE.DirectionalLight(0xffffff, 0.9)',
          'sun.position.set(5, 6, 3)',
          'sun.castShadow = true',
          'scene.add(sun)',
          'const fill = new THREE.PointLight(0x99bbff, 0.6)',
          'fill.position.set(-2, 1, 2)',
          'scene.add(fill)',
        ].join('\n'),
      },
      {
        title: '阴影配置',
        description: '启用 renderer.shadowMap、光源 castShadow 与模型 receiveShadow/castShadow 配置。',
        keywords: ['shadowMap', 'castShadow', 'receiveShadow'],
        snippet: [
          'renderer.shadowMap.enabled = true',
          'renderer.shadowMap.type = THREE.PCFSoftShadowMap',
          'floor.receiveShadow = true',
          'cube.castShadow = true',
          'sun.shadow.mapSize.set(2048, 2048)',
          'sun.shadow.camera.near = 0.5',
          'sun.shadow.camera.far = 30',
        ].join('\n'),
      },
      {
        title: '环境贴图 & HDR',
        description: '利用 RGBELoader 加载 HDR 场景，赋值给 scene.environment 与材质 envMap。',
        keywords: ['RGBELoader', 'environment', 'PMREM'],
        snippet: [
          "import { RGBELoader } from 'three/examples/jsm/loaders/RGBELoader.js'",
          'const pmremGenerator = new THREE.PMREMGenerator(renderer)',
          'new RGBELoader().load("/hdr/studio_small_07.hdr", (texture) => {',
          '  const envMap = pmremGenerator.fromEquirectangular(texture).texture',
          '  scene.environment = envMap',
          '  texture.dispose()',
          '  pmremGenerator.dispose()',
          '})',
        ].join('\n'),
      },
    ],
  },
  {
    key: 'animation',
    label: '动画与时间线',
    description: '掌握手写动画循环、动画混合器与第三方时间线库的协同使用。',
    lessons: [
      {
        title: '手动更新与插值',
        description: '使用 clock 计算 delta，在每帧中手动更新物体旋转、位置或缩放。',
        keywords: ['Clock', 'delta', '插值'],
        snippet: [
          'const clock = new THREE.Clock()',
          'function tick() {',
          '  const delta = clock.getDelta()',
          '  cube.rotation.y += delta * Math.PI * 0.5',
          '  cube.position.x = Math.sin(clock.elapsedTime) * 2',
          '  renderer.render(scene, camera)',
          '  requestAnimationFrame(tick)',
          '}',
          'tick()',
        ].join('\n'),
      },
      {
        title: 'AnimationMixer 播放骨骼动画',
        description: '针对 glTF 模型创建 AnimationMixer，支持多个 Action 混合与权重控制。',
        keywords: ['AnimationMixer', 'Action', 'gltf'],
        snippet: [
          'const mixer = new THREE.AnimationMixer(gltf.scene)',
          'const walk = mixer.clipAction(gltf.animations[0])',
          'walk.setLoop(THREE.LoopRepeat, Infinity)',
          'walk.play()',
          'function render(delta: number) {',
          '  mixer.update(delta)',
          '}',
        ].join('\n'),
      },
      {
        title: 'GSAP 时间线集成',
        description: '结合 GSAP Timeline 控制 Three 对象属性，实现更复杂的 UI/3D 联动动画。',
        keywords: ['GSAP', 'timeline', '补间'],
        snippet: [
          "import { gsap } from 'gsap'",
          'const timeline = gsap.timeline({ repeat: -1, yoyo: true })',
          'timeline.to(cube.rotation, { y: Math.PI * 2, duration: 2 })',
          'timeline.to(cube.position, { x: 1.5, duration: 1 }, "<")',
        ].join('\n'),
      },
    ],
  },
  {
    key: 'interaction',
    label: '交互与控制',
    description: '通过 OrbitControls、Raycaster 与 Pointer 事件响应用户输入，实现拾取与相机控制。',
    lessons: [
      {
        title: 'OrbitControls 相机控制',
        description: '启用阻尼让相机运动更流畅，更新循环中调用 controls.update()。',
        keywords: ['OrbitControls', 'damping'],
        snippet: [
          "import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'",
          'const controls = new OrbitControls(camera, renderer.domElement)',
          'controls.enableDamping = true',
          'controls.maxPolarAngle = Math.PI * 0.49',
        ].join('\n'),
      },
      {
        title: 'Raycaster 物体拾取',
        description: '将 Pointer 坐标转换为标准设备坐标，使用 raycaster.intersectObjects 获取命中结果。',
        keywords: ['Raycaster', 'pointer', 'intersectObjects'],
        snippet: [
          'const raycaster = new THREE.Raycaster()',
          'const pointer = new THREE.Vector2()',
          'window.addEventListener("pointermove", (event) => {',
          '  pointer.x = (event.clientX / window.innerWidth) * 2 - 1',
          '  pointer.y = -(event.clientY / window.innerHeight) * 2 + 1',
          '  raycaster.setFromCamera(pointer, camera)',
          '  const hits = raycaster.intersectObjects(scene.children)',
          '  document.body.style.cursor = hits.length ? "pointer" : "default"',
          '})',
        ].join('\n'),
      },
      {
        title: '拖拽与物理集成',
        description: '结合 TransformControls 或 Cannon-es 实现拖拽与物理碰撞反馈。',
        keywords: ['TransformControls', 'cannon-es', '拖拽'],
        snippet: [
          "import { TransformControls } from 'three/examples/jsm/controls/TransformControls.js'",
          'const transform = new TransformControls(camera, renderer.domElement)',
          'transform.attach(cube)',
          'scene.add(transform)',
          'transform.addEventListener("dragging-changed", (event) => {',
          '  controls.enabled = !event.value',
          '})',
        ].join('\n'),
      },
    ],
  },
  {
    key: 'performance',
    label: '性能与工程化',
    description: '了解资源释放、批量渲染和后处理流程，保证大型场景的运行效率。',
    lessons: [
      {
        title: '资源释放与内存管理',
        description: '在移除几何体、材质或贴图后调用 dispose，避免 GPU 内存泄漏。',
        keywords: ['dispose', '资源管理'],
        snippet: [
          'geometry.dispose()',
          'material.dispose()',
          'texture.dispose()',
          'renderer.dispose()',
        ].join('\n'),
      },
      {
        title: 'InstancedMesh 与批量渲染',
        description: 'InstancedMesh 共享几何体与材质，适合渲染大量重复对象，配合 setMatrixAt 更新矩阵。',
        keywords: ['InstancedMesh', 'setMatrixAt', '批量渲染'],
        snippet: [
          'const instanced = new THREE.InstancedMesh(geometry, material, 500)',
          'const matrix = new THREE.Matrix4()',
          'for (let i = 0; i < 500; i++) {',
          '  matrix.setPosition(Math.random() * 20 - 10, 0, Math.random() * 20 - 10)',
          '  instanced.setMatrixAt(i, matrix)',
          '}',
          'instanced.instanceMatrix.needsUpdate = true',
          'scene.add(instanced)',
        ].join('\n'),
      },
      {
        title: '后处理与特效',
        description: 'EffectComposer 支持多 Pass 链式处理，如 FXAA、Bloom、UnrealBloomPass。',
        keywords: ['EffectComposer', 'RenderPass', 'Bloom'],
        snippet: [
          "import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js'",
          "import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js'",
          "import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js'",
          'const composer = new EffectComposer(renderer)',
          'composer.addPass(new RenderPass(scene, camera))',
          'composer.addPass(new UnrealBloomPass(new THREE.Vector2(width, height), 1.2, 0.4, 0.85))',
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

const ThreeJSLab: FC = () => {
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
            Three.js 技术实验室
          </Typography.Title>
          <Typography.Paragraph style={{ margin: 0 }}>
            从基础场景到动画、交互与性能优化，逐步搭建专业的 WebGL 开发能力。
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
            建议结合 glTF 管线、物理引擎与性能分析工具（Spector.js、Chrome Profiler）同步练习。
          </Typography.Paragraph>
        </Space>
      </Card>
    </Space>
  )
}

export default ThreeJSLab


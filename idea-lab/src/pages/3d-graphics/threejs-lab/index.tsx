import { Card, List, Space, Tabs, Tag, Typography, Row, Col } from 'antd'
import type { CSSProperties, FC } from 'react'
import type { TabsProps } from 'antd'
import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'

const pageMeta = {
  title: 'Three.js Lab',
  order: 22,
  description: '逐块拆解 Three.js 场景、几何、动画、交互与性能调优的完整知识图谱。',
}

type Lesson = {
  title: string
  description: string
  snippet: string
  keywords?: string[]
  demoComponent?: FC
}

// 3D演示组件
const BasicSceneDemo: FC = () => {
  const mountRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!mountRef.current) return

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(60, 300 / 200, 0.1, 1000)
    const renderer = new THREE.WebGLRenderer({ antialias: true })
    
    renderer.setSize(300, 200)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    mountRef.current.appendChild(renderer.domElement)

    // 添加立方体
    const geometry = new THREE.BoxGeometry(1, 1, 1)
    const material = new THREE.MeshStandardMaterial({ color: '#1677ff' })
    const cube = new THREE.Mesh(geometry, material)
    scene.add(cube)

    // 添加光源
    scene.add(new THREE.AmbientLight(0xffffff, 0.3))
    const directionalLight = new THREE.DirectionalLight(0xffffff, 0.7)
    directionalLight.position.set(2, 2, 2)
    scene.add(directionalLight)

    // 设置相机位置
    camera.position.set(2, 1.5, 4)
    camera.lookAt(0, 0, 0)

    // 添加控制器
    const controls = new OrbitControls(camera, renderer.domElement)
    controls.enableDamping = true

    // 动画循环
    const clock = new THREE.Clock()
    function animate() {
      const delta = clock.getDelta()
      cube.rotation.y += delta * 0.5
      controls.update()
      renderer.render(scene, camera)
      requestAnimationFrame(animate)
    }
    animate()

    return () => {
      if (mountRef.current && renderer.domElement) {
        mountRef.current.removeChild(renderer.domElement)
      }
      geometry.dispose()
      material.dispose()
      renderer.dispose()
    }
  }, [])

  return <div ref={mountRef} style={{ border: '1px solid #d9d9d9', borderRadius: 6 }} />
}

const GeometryDemo: FC = () => {
  const mountRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!mountRef.current) return

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(60, 300 / 200, 0.1, 1000)
    const renderer = new THREE.WebGLRenderer({ antialias: true })
    
    renderer.setSize(300, 200)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    mountRef.current.appendChild(renderer.domElement)

    // 创建多个几何体
    const geometries = [
      new THREE.BoxGeometry(0.8, 0.8, 0.8),
      new THREE.SphereGeometry(0.5, 16, 16),
      new THREE.ConeGeometry(0.5, 1, 8),
    ]

    const materials = [
      new THREE.MeshStandardMaterial({ color: '#1677ff', metalness: 0.2, roughness: 0.4 }),
      new THREE.MeshStandardMaterial({ color: '#52c41a', metalness: 0.8, roughness: 0.2 }),
      new THREE.MeshStandardMaterial({ color: '#fa541c', metalness: 0.1, roughness: 0.8 }),
    ]

    geometries.forEach((geometry, index) => {
      const mesh = new THREE.Mesh(geometry, materials[index])
      mesh.position.x = (index - 1) * 1.5
      scene.add(mesh)
    })

    // 添加光源
    scene.add(new THREE.AmbientLight(0xffffff, 0.3))
    const directionalLight = new THREE.DirectionalLight(0xffffff, 0.7)
    directionalLight.position.set(2, 2, 2)
    scene.add(directionalLight)

    camera.position.set(3, 2, 5)
    camera.lookAt(0, 0, 0)

    const controls = new OrbitControls(camera, renderer.domElement)
    controls.enableDamping = true

    const clock = new THREE.Clock()
    function animate() {
      const delta = clock.getDelta()
      scene.children.forEach((child, index) => {
        if (child instanceof THREE.Mesh && child.geometry) {
          child.rotation.y += delta * (0.3 + index * 0.2)
        }
      })
      controls.update()
      renderer.render(scene, camera)
      requestAnimationFrame(animate)
    }
    animate()

    return () => {
      if (mountRef.current && renderer.domElement) {
        mountRef.current.removeChild(renderer.domElement)
      }
      geometries.forEach(g => g.dispose())
      materials.forEach(m => m.dispose())
      renderer.dispose()
    }
  }, [])

  return <div ref={mountRef} style={{ border: '1px solid #d9d9d9', borderRadius: 6 }} />
}

const LightingDemo: FC = () => {
  const mountRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!mountRef.current) return

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(60, 300 / 200, 0.1, 1000)
    const renderer = new THREE.WebGLRenderer({ antialias: true })
    
    renderer.setSize(300, 200)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.shadowMap.enabled = true
    renderer.shadowMap.type = THREE.PCFSoftShadowMap
    mountRef.current.appendChild(renderer.domElement)

    // 创建地面
    const planeGeometry = new THREE.PlaneGeometry(5, 5)
    const planeMaterial = new THREE.MeshStandardMaterial({ color: '#f0f0f0' })
    const plane = new THREE.Mesh(planeGeometry, planeMaterial)
    plane.rotation.x = -Math.PI / 2
    plane.position.y = -1
    plane.receiveShadow = true
    scene.add(plane)

    // 创建立方体
    const cubeGeometry = new THREE.BoxGeometry(1, 1, 1)
    const cubeMaterial = new THREE.MeshStandardMaterial({ color: '#1677ff' })
    const cube = new THREE.Mesh(cubeGeometry, cubeMaterial)
    cube.castShadow = true
    scene.add(cube)

    // 多光源设置
    scene.add(new THREE.AmbientLight(0xffffff, 0.2))
    
    const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8)
    directionalLight.position.set(3, 4, 2)
    directionalLight.castShadow = true
    directionalLight.shadow.mapSize.set(1024, 1024)
    scene.add(directionalLight)

    const pointLight = new THREE.PointLight(0x99bbff, 0.5)
    pointLight.position.set(-2, 1, 2)
    scene.add(pointLight)

    camera.position.set(3, 3, 5)
    camera.lookAt(0, 0, 0)

    const controls = new OrbitControls(camera, renderer.domElement)
    controls.enableDamping = true

    const clock = new THREE.Clock()
    function animate() {
      const delta = clock.getDelta()
      cube.rotation.y += delta * 0.5
      pointLight.position.x = Math.sin(clock.elapsedTime) * 2
      controls.update()
      renderer.render(scene, camera)
      requestAnimationFrame(animate)
    }
    animate()

    return () => {
      if (mountRef.current && renderer.domElement) {
        mountRef.current.removeChild(renderer.domElement)
      }
      planeGeometry.dispose()
      planeMaterial.dispose()
      cubeGeometry.dispose()
      cubeMaterial.dispose()
      renderer.dispose()
    }
  }, [])

  return <div ref={mountRef} style={{ border: '1px solid #d9d9d9', borderRadius: 6 }} />
}

const AnimationDemo: FC = () => {
  const mountRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!mountRef.current) return

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(60, 300 / 200, 0.1, 1000)
    const renderer = new THREE.WebGLRenderer({ antialias: true })
    
    renderer.setSize(300, 200)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    mountRef.current.appendChild(renderer.domElement)

    // 创建多个动画对象
    const objects: THREE.Mesh[] = []
    for (let i = 0; i < 3; i++) {
      const geometry = new THREE.SphereGeometry(0.3, 16, 16)
      const material = new THREE.MeshStandardMaterial({ 
        color: new THREE.Color().setHSL(i / 3, 0.8, 0.6) 
      })
      const sphere = new THREE.Mesh(geometry, material)
      sphere.position.x = (i - 1) * 1.5
      objects.push(sphere)
      scene.add(sphere)
    }

    // 添加光源
    scene.add(new THREE.AmbientLight(0xffffff, 0.4))
    const directionalLight = new THREE.DirectionalLight(0xffffff, 0.6)
    directionalLight.position.set(2, 2, 2)
    scene.add(directionalLight)

    camera.position.set(3, 2, 5)
    camera.lookAt(0, 0, 0)

    const controls = new OrbitControls(camera, renderer.domElement)
    controls.enableDamping = true

    const clock = new THREE.Clock()
    function animate() {
      const delta = clock.getDelta()
      const time = clock.elapsedTime
      
      objects.forEach((obj, index) => {
        obj.position.y = Math.sin(time + index * Math.PI / 2) * 0.5
        obj.rotation.y += delta * (1 + index * 0.5)
        obj.scale.setScalar(1 + Math.sin(time * 2 + index) * 0.2)
      })
      
      controls.update()
      renderer.render(scene, camera)
      requestAnimationFrame(animate)
    }
    animate()

    return () => {
      if (mountRef.current && renderer.domElement) {
        mountRef.current.removeChild(renderer.domElement)
      }
      objects.forEach(obj => {
        obj.geometry.dispose()
        if (obj.material instanceof THREE.Material) {
          obj.material.dispose()
        }
      })
      renderer.dispose()
    }
  }, [])

  return <div ref={mountRef} style={{ border: '1px solid #d9d9d9', borderRadius: 6 }} />
}

const ResizeDemo: FC = () => {
  const mountRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!mountRef.current) return

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(60, 300 / 200, 0.1, 1000)
    const renderer = new THREE.WebGLRenderer({ antialias: true })
    
    renderer.setSize(300, 200)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    mountRef.current.appendChild(renderer.domElement)

    const geometry = new THREE.BoxGeometry(1, 1, 1)
    const material = new THREE.MeshStandardMaterial({ color: '#1677ff' })
    const cube = new THREE.Mesh(geometry, material)
    scene.add(cube)

    scene.add(new THREE.AmbientLight(0xffffff, 0.3))
    const directionalLight = new THREE.DirectionalLight(0xffffff, 0.7)
    directionalLight.position.set(2, 2, 2)
    scene.add(directionalLight)

    camera.position.set(2, 1.5, 4)
    camera.lookAt(0, 0, 0)

    const controls = new OrbitControls(camera, renderer.domElement)
    controls.enableDamping = true

    const clock = new THREE.Clock()
    function tick() {
      const delta = clock.getDelta()
      cube.rotation.y += delta * 0.5
      controls.update()
      renderer.render(scene, camera)
      requestAnimationFrame(tick)
    }
    tick()

    return () => {
      if (mountRef.current && renderer.domElement) {
        mountRef.current.removeChild(renderer.domElement)
      }
      geometry.dispose()
      material.dispose()
      renderer.dispose()
    }
  }, [])

  return <div ref={mountRef} style={{ border: '1px solid #d9d9d9', borderRadius: 6 }} />
}

const HelperDemo: FC = () => {
  const mountRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!mountRef.current) return

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(60, 300 / 200, 0.1, 1000)
    const renderer = new THREE.WebGLRenderer({ antialias: true })
    
    renderer.setSize(300, 200)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    mountRef.current.appendChild(renderer.domElement)

    // 添加辅助元素
    scene.add(new THREE.AxesHelper(2))
    scene.add(new THREE.GridHelper(10, 20, 0x1677ff, 0xffffff))
    scene.fog = new THREE.FogExp2(0xf0f4ff, 0.05)

    const geometry = new THREE.BoxGeometry(1, 1, 1)
    const material = new THREE.MeshStandardMaterial({ color: '#1677ff' })
    const cube = new THREE.Mesh(geometry, material)
    scene.add(cube)

    scene.add(new THREE.AmbientLight(0xffffff, 0.3))
    const directionalLight = new THREE.DirectionalLight(0xffffff, 0.7)
    directionalLight.position.set(2, 2, 2)
    scene.add(directionalLight)

    camera.position.set(3, 3, 5)
    camera.lookAt(0, 0, 0)

    const controls = new OrbitControls(camera, renderer.domElement)
    controls.enableDamping = true

    const clock = new THREE.Clock()
    function animate() {
      const delta = clock.getDelta()
      cube.rotation.y += delta * 0.5
      controls.update()
      renderer.render(scene, camera)
      requestAnimationFrame(animate)
    }
    animate()

    return () => {
      if (mountRef.current && renderer.domElement) {
        mountRef.current.removeChild(renderer.domElement)
      }
      geometry.dispose()
      material.dispose()
      renderer.dispose()
    }
  }, [])

  return <div ref={mountRef} style={{ border: '1px solid #d9d9d9', borderRadius: 6 }} />
}

const BufferGeometryDemo: FC = () => {
  const mountRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!mountRef.current) return

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(60, 300 / 200, 0.1, 1000)
    const renderer = new THREE.WebGLRenderer({ antialias: true })
    
    renderer.setSize(300, 200)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    mountRef.current.appendChild(renderer.domElement)

    // 创建自定义几何体
    const geometry = new THREE.BufferGeometry()
    const vertices = new Float32Array([
      -1, -1, 0,  1, -1, 0,  0, 1, 0
    ])
    const colors = new Float32Array([
      1, 0, 0,  0, 1, 0,  0, 0, 1
    ])
    
    geometry.setAttribute('position', new THREE.BufferAttribute(vertices, 3))
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3))
    geometry.computeVertexNormals()

    const material = new THREE.MeshStandardMaterial({ vertexColors: true })
    const triangle = new THREE.Mesh(geometry, material)
    scene.add(triangle)

    scene.add(new THREE.AmbientLight(0xffffff, 0.3))
    const directionalLight = new THREE.DirectionalLight(0xffffff, 0.7)
    directionalLight.position.set(2, 2, 2)
    scene.add(directionalLight)

    camera.position.set(2, 1.5, 4)
    camera.lookAt(0, 0, 0)

    const controls = new OrbitControls(camera, renderer.domElement)
    controls.enableDamping = true

    const clock = new THREE.Clock()
    function animate() {
      const delta = clock.getDelta()
      triangle.rotation.y += delta * 0.5
      controls.update()
      renderer.render(scene, camera)
      requestAnimationFrame(animate)
    }
    animate()

    return () => {
      if (mountRef.current && renderer.domElement) {
        mountRef.current.removeChild(renderer.domElement)
      }
      geometry.dispose()
      material.dispose()
      renderer.dispose()
    }
  }, [])

  return <div ref={mountRef} style={{ border: '1px solid #d9d9d9', borderRadius: 6 }} />
}

const TextureDemo: FC = () => {
  const mountRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!mountRef.current) return

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(60, 300 / 200, 0.1, 1000)
    const renderer = new THREE.WebGLRenderer({ antialias: true })
    
    renderer.setSize(300, 200)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    mountRef.current.appendChild(renderer.domElement)

    // 创建程序化纹理
    const canvas = document.createElement('canvas')
    canvas.width = 256
    canvas.height = 256
    const context = canvas.getContext('2d')!
    
    // 绘制棋盘格纹理
    for (let i = 0; i < 8; i++) {
      for (let j = 0; j < 8; j++) {
        context.fillStyle = (i + j) % 2 === 0 ? '#1677ff' : '#ffffff'
        context.fillRect(i * 32, j * 32, 32, 32)
      }
    }
    
    const texture = new THREE.CanvasTexture(canvas)
    texture.wrapS = THREE.RepeatWrapping
    texture.wrapT = THREE.RepeatWrapping
    texture.repeat.set(2, 2)

    const geometry = new THREE.BoxGeometry(1, 1, 1)
    const material = new THREE.MeshStandardMaterial({ 
      map: texture,
      metalness: 0.2,
      roughness: 0.4
    })
    const cube = new THREE.Mesh(geometry, material)
    scene.add(cube)

    scene.add(new THREE.AmbientLight(0xffffff, 0.3))
    const directionalLight = new THREE.DirectionalLight(0xffffff, 0.7)
    directionalLight.position.set(2, 2, 2)
    scene.add(directionalLight)

    camera.position.set(2, 1.5, 4)
    camera.lookAt(0, 0, 0)

    const controls = new OrbitControls(camera, renderer.domElement)
    controls.enableDamping = true

    const clock = new THREE.Clock()
    function animate() {
      const delta = clock.getDelta()
      cube.rotation.y += delta * 0.5
      controls.update()
      renderer.render(scene, camera)
      requestAnimationFrame(animate)
    }
    animate()

    return () => {
      if (mountRef.current && renderer.domElement) {
        mountRef.current.removeChild(renderer.domElement)
      }
      geometry.dispose()
      material.dispose()
      texture.dispose()
      renderer.dispose()
    }
  }, [])

  return <div ref={mountRef} style={{ border: '1px solid #d9d9d9', borderRadius: 6 }} />
}

const ShadowDemo: FC = () => {
  const mountRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!mountRef.current) return

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(60, 300 / 200, 0.1, 1000)
    const renderer = new THREE.WebGLRenderer({ antialias: true })
    
    renderer.setSize(300, 200)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.shadowMap.enabled = true
    renderer.shadowMap.type = THREE.PCFSoftShadowMap
    mountRef.current.appendChild(renderer.domElement)

    // 地面
    const planeGeometry = new THREE.PlaneGeometry(5, 5)
    const planeMaterial = new THREE.MeshStandardMaterial({ color: '#f0f0f0' })
    const plane = new THREE.Mesh(planeGeometry, planeMaterial)
    plane.rotation.x = -Math.PI / 2
    plane.receiveShadow = true
    scene.add(plane)

    // 立方体
    const geometry = new THREE.BoxGeometry(1, 1, 1)
    const material = new THREE.MeshStandardMaterial({ color: '#1677ff' })
    const cube = new THREE.Mesh(geometry, material)
    cube.position.y = 0.5
    cube.castShadow = true
    scene.add(cube)

    // 光源
    scene.add(new THREE.AmbientLight(0xffffff, 0.2))
    const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8)
    directionalLight.position.set(3, 4, 2)
    directionalLight.castShadow = true
    directionalLight.shadow.mapSize.set(1024, 1024)
    directionalLight.shadow.camera.near = 0.5
    directionalLight.shadow.camera.far = 20
    scene.add(directionalLight)

    camera.position.set(3, 3, 5)
    camera.lookAt(0, 0, 0)

    const controls = new OrbitControls(camera, renderer.domElement)
    controls.enableDamping = true

    const clock = new THREE.Clock()
    function animate() {
      const delta = clock.getDelta()
      cube.rotation.y += delta * 0.5
      controls.update()
      renderer.render(scene, camera)
      requestAnimationFrame(animate)
    }
    animate()

    return () => {
      if (mountRef.current && renderer.domElement) {
        mountRef.current.removeChild(renderer.domElement)
      }
      planeGeometry.dispose()
      planeMaterial.dispose()
      geometry.dispose()
      material.dispose()
      renderer.dispose()
    }
  }, [])

  return <div ref={mountRef} style={{ border: '1px solid #d9d9d9', borderRadius: 6 }} />
}

const EnvironmentDemo: FC = () => {
  const mountRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!mountRef.current) return

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(60, 300 / 200, 0.1, 1000)
    const renderer = new THREE.WebGLRenderer({ antialias: true })
    
    renderer.setSize(300, 200)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    mountRef.current.appendChild(renderer.domElement)

    // 创建环境贴图
    const pmremGenerator = new THREE.PMREMGenerator(renderer)
    
    // 使用简单的颜色作为环境贴图
    const envTexture = pmremGenerator.fromScene(new THREE.Scene()).texture
    scene.environment = envTexture

    const geometry = new THREE.SphereGeometry(0.8, 32, 32)
    const material = new THREE.MeshStandardMaterial({ 
      color: '#1677ff',
      metalness: 0.8,
      roughness: 0.2,
      envMapIntensity: 1.0
    })
    const sphere = new THREE.Mesh(geometry, material)
    scene.add(sphere)

    scene.add(new THREE.AmbientLight(0xffffff, 0.3))
    const directionalLight = new THREE.DirectionalLight(0xffffff, 0.7)
    directionalLight.position.set(2, 2, 2)
    scene.add(directionalLight)

    camera.position.set(2, 1.5, 4)
    camera.lookAt(0, 0, 0)

    const controls = new OrbitControls(camera, renderer.domElement)
    controls.enableDamping = true

    const clock = new THREE.Clock()
    function animate() {
      const delta = clock.getDelta()
      sphere.rotation.y += delta * 0.3
      controls.update()
      renderer.render(scene, camera)
      requestAnimationFrame(animate)
    }
    animate()

    return () => {
      if (mountRef.current && renderer.domElement) {
        mountRef.current.removeChild(renderer.domElement)
      }
      geometry.dispose()
      material.dispose()
      envTexture.dispose()
      pmremGenerator.dispose()
      renderer.dispose()
    }
  }, [])

  return <div ref={mountRef} style={{ border: '1px solid #d9d9d9', borderRadius: 6 }} />
}

const MixerDemo: FC = () => {
  const mountRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!mountRef.current) return

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(60, 300 / 200, 0.1, 1000)
    const renderer = new THREE.WebGLRenderer({ antialias: true })
    
    renderer.setSize(300, 200)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    mountRef.current.appendChild(renderer.domElement)

    // 创建简单的动画对象
    const geometry = new THREE.BoxGeometry(1, 1, 1)
    const material = new THREE.MeshStandardMaterial({ color: '#1677ff' })
    const cube = new THREE.Mesh(geometry, material)
    scene.add(cube)

    // 创建动画轨道
    const positionKF = new THREE.VectorKeyframeTrack('.position', [0, 1, 2], [0, 0, 0, 1, 0, 0, 0, 0, 0])
    const rotationKF = new THREE.QuaternionKeyframeTrack('.quaternion', [0, 1, 2], [0, 0, 0, 1, 0, 0, 0.7071, 0.7071, 0, 0, 0, 1])
    
    const clip = new THREE.AnimationClip('Action', 2, [positionKF, rotationKF])
    const mixer = new THREE.AnimationMixer(cube)
    const action = mixer.clipAction(clip)
    action.play()

    scene.add(new THREE.AmbientLight(0xffffff, 0.3))
    const directionalLight = new THREE.DirectionalLight(0xffffff, 0.7)
    directionalLight.position.set(2, 2, 2)
    scene.add(directionalLight)

    camera.position.set(3, 2, 5)
    camera.lookAt(0, 0, 0)

    const controls = new OrbitControls(camera, renderer.domElement)
    controls.enableDamping = true

    const clock = new THREE.Clock()
    function animate() {
      const delta = clock.getDelta()
      mixer.update(delta)
      controls.update()
      renderer.render(scene, camera)
      requestAnimationFrame(animate)
    }
    animate()

    return () => {
      if (mountRef.current && renderer.domElement) {
        mountRef.current.removeChild(renderer.domElement)
      }
      geometry.dispose()
      material.dispose()
      renderer.dispose()
    }
  }, [])

  return <div ref={mountRef} style={{ border: '1px solid #d9d9d9', borderRadius: 6 }} />
}

const GSAPDemo: FC = () => {
  const mountRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!mountRef.current) return

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(60, 300 / 200, 0.1, 1000)
    const renderer = new THREE.WebGLRenderer({ antialias: true })
    
    renderer.setSize(300, 200)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    mountRef.current.appendChild(renderer.domElement)

    const geometry = new THREE.BoxGeometry(1, 1, 1)
    const material = new THREE.MeshStandardMaterial({ color: '#1677ff' })
    const cube = new THREE.Mesh(geometry, material)
    scene.add(cube)

    scene.add(new THREE.AmbientLight(0xffffff, 0.3))
    const directionalLight = new THREE.DirectionalLight(0xffffff, 0.7)
    directionalLight.position.set(2, 2, 2)
    scene.add(directionalLight)

    camera.position.set(3, 2, 5)
    camera.lookAt(0, 0, 0)

    const controls = new OrbitControls(camera, renderer.domElement)
    controls.enableDamping = true

    // 模拟GSAP动画效果
    const clock = new THREE.Clock()
    function animate() {
      const elapsed = clock.elapsedTime
      cube.rotation.y = Math.sin(elapsed) * Math.PI
      cube.position.x = Math.cos(elapsed * 0.5) * 1.5
      cube.position.y = Math.sin(elapsed * 0.7) * 0.5
      
      controls.update()
      renderer.render(scene, camera)
      requestAnimationFrame(animate)
    }
    animate()

    return () => {
      if (mountRef.current && renderer.domElement) {
        mountRef.current.removeChild(renderer.domElement)
      }
      geometry.dispose()
      material.dispose()
      renderer.dispose()
    }
  }, [])

  return <div ref={mountRef} style={{ border: '1px solid #d9d9d9', borderRadius: 6 }} />
}

const ControlsDemo: FC = () => {
  const mountRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!mountRef.current) return

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(60, 300 / 200, 0.1, 1000)
    const renderer = new THREE.WebGLRenderer({ antialias: true })
    
    renderer.setSize(300, 200)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    mountRef.current.appendChild(renderer.domElement)

    const geometry = new THREE.BoxGeometry(1, 1, 1)
    const material = new THREE.MeshStandardMaterial({ color: '#1677ff' })
    const cube = new THREE.Mesh(geometry, material)
    scene.add(cube)

    scene.add(new THREE.AmbientLight(0xffffff, 0.3))
    const directionalLight = new THREE.DirectionalLight(0xffffff, 0.7)
    directionalLight.position.set(2, 2, 2)
    scene.add(directionalLight)

    camera.position.set(3, 2, 5)
    camera.lookAt(0, 0, 0)

    const controls = new OrbitControls(camera, renderer.domElement)
    controls.enableDamping = true
    controls.dampingFactor = 0.05
    controls.maxPolarAngle = Math.PI * 0.49

    function animate() {
      controls.update()
      renderer.render(scene, camera)
      requestAnimationFrame(animate)
    }
    animate()

    return () => {
      if (mountRef.current && renderer.domElement) {
        mountRef.current.removeChild(renderer.domElement)
      }
      geometry.dispose()
      material.dispose()
      renderer.dispose()
    }
  }, [])

  return <div ref={mountRef} style={{ border: '1px solid #d9d9d9', borderRadius: 6 }} />
}

const RaycasterDemo: FC = () => {
  const mountRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!mountRef.current) return

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(60, 300 / 200, 0.1, 1000)
    const renderer = new THREE.WebGLRenderer({ antialias: true })
    
    renderer.setSize(300, 200)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    mountRef.current.appendChild(renderer.domElement)

    const geometry = new THREE.BoxGeometry(1, 1, 1)
    const material = new THREE.MeshStandardMaterial({ color: '#1677ff' })
    const cube = new THREE.Mesh(geometry, material)
    scene.add(cube)

    scene.add(new THREE.AmbientLight(0xffffff, 0.3))
    const directionalLight = new THREE.DirectionalLight(0xffffff, 0.7)
    directionalLight.position.set(2, 2, 2)
    scene.add(directionalLight)

    camera.position.set(3, 2, 5)
    camera.lookAt(0, 0, 0)

    const controls = new OrbitControls(camera, renderer.domElement)
    controls.enableDamping = true

    const raycaster = new THREE.Raycaster()
    const pointer = new THREE.Vector2()

    const handlePointerMove = (event: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect()
      pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1
      pointer.y = -((event.clientY - rect.top) / rect.height) * 2 + 1
      
      raycaster.setFromCamera(pointer, camera)
      const intersects = raycaster.intersectObject(cube)
      
      if (intersects.length > 0) {
        material.color.setHex(0xff6b6b)
        renderer.domElement.style.cursor = 'pointer'
      } else {
        material.color.setHex(0x1677ff)
        renderer.domElement.style.cursor = 'default'
      }
    }

    renderer.domElement.addEventListener('pointermove', handlePointerMove)

    function animate() {
      controls.update()
      renderer.render(scene, camera)
      requestAnimationFrame(animate)
    }
    animate()

    return () => {
      renderer.domElement.removeEventListener('pointermove', handlePointerMove)
      if (mountRef.current && renderer.domElement) {
        mountRef.current.removeChild(renderer.domElement)
      }
      geometry.dispose()
      material.dispose()
      renderer.dispose()
    }
  }, [])

  return <div ref={mountRef} style={{ border: '1px solid #d9d9d9', borderRadius: 6 }} />
}

const TransformDemo: FC = () => {
  const mountRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!mountRef.current) return

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(60, 300 / 200, 0.1, 1000)
    const renderer = new THREE.WebGLRenderer({ antialias: true })
    
    renderer.setSize(300, 200)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    mountRef.current.appendChild(renderer.domElement)

    const geometry = new THREE.BoxGeometry(1, 1, 1)
    const material = new THREE.MeshStandardMaterial({ color: '#1677ff' })
    const cube = new THREE.Mesh(geometry, material)
    scene.add(cube)

    scene.add(new THREE.AmbientLight(0xffffff, 0.3))
    const directionalLight = new THREE.DirectionalLight(0xffffff, 0.7)
    directionalLight.position.set(2, 2, 2)
    scene.add(directionalLight)

    camera.position.set(3, 2, 5)
    camera.lookAt(0, 0, 0)

    const controls = new OrbitControls(camera, renderer.domElement)
    controls.enableDamping = true

    // 简单的拖拽效果模拟
    let isDragging = false
    const raycaster = new THREE.Raycaster()
    const pointer = new THREE.Vector2()

    const handlePointerDown = (event: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect()
      pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1
      pointer.y = -((event.clientY - rect.top) / rect.height) * 2 + 1
      
      raycaster.setFromCamera(pointer, camera)
      const intersects = raycaster.intersectObject(cube)
      
      if (intersects.length > 0) {
        isDragging = true
        controls.enabled = false
      }
    }

    const handlePointerMove = (event: PointerEvent) => {
      if (!isDragging) return
      
      const rect = renderer.domElement.getBoundingClientRect()
      pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1
      pointer.y = -((event.clientY - rect.top) / rect.height) * 2 + 1
      
      cube.position.x = pointer.x * 2
      cube.position.y = pointer.y * 2
    }

    const handlePointerUp = () => {
      isDragging = false
      controls.enabled = true
    }

    renderer.domElement.addEventListener('pointerdown', handlePointerDown)
    renderer.domElement.addEventListener('pointermove', handlePointerMove)
    renderer.domElement.addEventListener('pointerup', handlePointerUp)

    function animate() {
      controls.update()
      renderer.render(scene, camera)
      requestAnimationFrame(animate)
    }
    animate()

    return () => {
      renderer.domElement.removeEventListener('pointerdown', handlePointerDown)
      renderer.domElement.removeEventListener('pointermove', handlePointerMove)
      renderer.domElement.removeEventListener('pointerup', handlePointerUp)
      if (mountRef.current && renderer.domElement) {
        mountRef.current.removeChild(renderer.domElement)
      }
      geometry.dispose()
      material.dispose()
      renderer.dispose()
    }
  }, [])

  return <div ref={mountRef} style={{ border: '1px solid #d9d9d9', borderRadius: 6 }} />
}

const MemoryDemo: FC = () => {
  const mountRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!mountRef.current) return

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(60, 300 / 200, 0.1, 1000)
    const renderer = new THREE.WebGLRenderer({ antialias: true })
    
    renderer.setSize(300, 200)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    mountRef.current.appendChild(renderer.domElement)

    const geometry = new THREE.BoxGeometry(1, 1, 1)
    const material = new THREE.MeshStandardMaterial({ color: '#1677ff' })
    const cube = new THREE.Mesh(geometry, material)
    scene.add(cube)

    scene.add(new THREE.AmbientLight(0xffffff, 0.3))
    const directionalLight = new THREE.DirectionalLight(0xffffff, 0.7)
    directionalLight.position.set(2, 2, 2)
    scene.add(directionalLight)

    camera.position.set(3, 2, 5)
    camera.lookAt(0, 0, 0)

    const controls = new OrbitControls(camera, renderer.domElement)
    controls.enableDamping = true

    const clock = new THREE.Clock()
    function animate() {
      const delta = clock.getDelta()
      cube.rotation.y += delta * 0.5
      controls.update()
      renderer.render(scene, camera)
      requestAnimationFrame(animate)
    }
    animate()

    // 演示正确的资源释放
    return () => {
      if (mountRef.current && renderer.domElement) {
        mountRef.current.removeChild(renderer.domElement)
      }
      // 正确释放资源
      geometry.dispose()
      material.dispose()
      renderer.dispose()
      controls.dispose()
    }
  }, [])

  return <div ref={mountRef} style={{ border: '1px solid #d9d9d9', borderRadius: 6 }} />
}

const InstancedDemo: FC = () => {
  const mountRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!mountRef.current) return

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(60, 300 / 200, 0.1, 1000)
    const renderer = new THREE.WebGLRenderer({ antialias: true })
    
    renderer.setSize(300, 200)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    mountRef.current.appendChild(renderer.domElement)

    const geometry = new THREE.BoxGeometry(0.2, 0.2, 0.2)
    const material = new THREE.MeshStandardMaterial({ color: '#1677ff' })
    const count = 100
    const instancedMesh = new THREE.InstancedMesh(geometry, material, count)

    const matrix = new THREE.Matrix4()
    for (let i = 0; i < count; i++) {
      matrix.setPosition(
        (Math.random() - 0.5) * 4,
        (Math.random() - 0.5) * 4,
        (Math.random() - 0.5) * 4
      )
      instancedMesh.setMatrixAt(i, matrix)
    }
    instancedMesh.instanceMatrix.needsUpdate = true
    scene.add(instancedMesh)

    scene.add(new THREE.AmbientLight(0xffffff, 0.3))
    const directionalLight = new THREE.DirectionalLight(0xffffff, 0.7)
    directionalLight.position.set(2, 2, 2)
    scene.add(directionalLight)

    camera.position.set(3, 3, 5)
    camera.lookAt(0, 0, 0)

    const controls = new OrbitControls(camera, renderer.domElement)
    controls.enableDamping = true

    const clock = new THREE.Clock()
    function animate() {
      const elapsed = clock.elapsedTime
      
      // 更新实例矩阵
      for (let i = 0; i < count; i++) {
        instancedMesh.getMatrixAt(i, matrix)
        matrix.makeRotationY(elapsed + i * 0.1)
        matrix.setPosition(
          Math.sin(elapsed + i * 0.1) * 2,
          Math.cos(elapsed + i * 0.05) * 1,
          Math.sin(elapsed + i * 0.05) * 2
        )
        instancedMesh.setMatrixAt(i, matrix)
      }
      instancedMesh.instanceMatrix.needsUpdate = true
      
      controls.update()
      renderer.render(scene, camera)
      requestAnimationFrame(animate)
    }
    animate()

    return () => {
      if (mountRef.current && renderer.domElement) {
        mountRef.current.removeChild(renderer.domElement)
      }
      geometry.dispose()
      material.dispose()
      renderer.dispose()
    }
  }, [])

  return <div ref={mountRef} style={{ border: '1px solid #d9d9d9', borderRadius: 6 }} />
}

const PostProcessingDemo: FC = () => {
  const mountRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!mountRef.current) return

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(60, 300 / 200, 0.1, 1000)
    const renderer = new THREE.WebGLRenderer({ antialias: true })
    
    renderer.setSize(300, 200)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    mountRef.current.appendChild(renderer.domElement)

    const geometry = new THREE.TorusGeometry(0.8, 0.3, 16, 100)
    const material = new THREE.MeshStandardMaterial({ 
      color: '#1677ff',
      emissive: '#1677ff',
      emissiveIntensity: 0.3
    })
    const torus = new THREE.Mesh(geometry, material)
    scene.add(torus)

    scene.add(new THREE.AmbientLight(0xffffff, 0.3))
    const directionalLight = new THREE.DirectionalLight(0xffffff, 0.7)
    directionalLight.position.set(2, 2, 2)
    scene.add(directionalLight)

    camera.position.set(3, 2, 5)
    camera.lookAt(0, 0, 0)

    const controls = new OrbitControls(camera, renderer.domElement)
    controls.enableDamping = true

    const clock = new THREE.Clock()
    function animate() {
      const delta = clock.getDelta()
      torus.rotation.x += delta * 0.3
      torus.rotation.y += delta * 0.5
      controls.update()
      renderer.render(scene, camera)
      requestAnimationFrame(animate)
    }
    animate()

    return () => {
      if (mountRef.current && renderer.domElement) {
        mountRef.current.removeChild(renderer.domElement)
      }
      geometry.dispose()
      material.dispose()
      renderer.dispose()
    }
  }, [])

  return <div ref={mountRef} style={{ border: '1px solid #d9d9d9', borderRadius: 6 }} />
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
        demoComponent: BasicSceneDemo,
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
        demoComponent: ResizeDemo,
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
        demoComponent: HelperDemo,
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
        demoComponent: GeometryDemo,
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
        demoComponent: BufferGeometryDemo,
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
        demoComponent: TextureDemo,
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
        demoComponent: LightingDemo,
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
        demoComponent: ShadowDemo,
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
        demoComponent: EnvironmentDemo,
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
        demoComponent: AnimationDemo,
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
        demoComponent: MixerDemo,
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
        demoComponent: GSAPDemo,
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
        demoComponent: ControlsDemo,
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
        demoComponent: RaycasterDemo,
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
        demoComponent: TransformDemo,
        snippet: [
          "import { TransformControls } from 'three/examples/jsm/controls/TransformControls.js'",
          'const transform = new TransformControls(camera, renderer.domElement)',
          'transform.attach(cube)',
          'scene.add(transform)',
          'transform.addEventListener("dragging-changed", (event: { value: boolean }) => {',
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
        demoComponent: MemoryDemo,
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
        demoComponent: InstancedDemo,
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
        demoComponent: PostProcessingDemo,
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
                <Row gutter={16}>
                  <Col span={lesson.demoComponent ? 14 : 24}>
                    <Card size="small" bodyStyle={{ padding: 16 }}>
                      <pre style={codeBlockStyle}>
                        <code>{lesson.snippet}</code>
                      </pre>
                    </Card>
                  </Col>
                  {lesson.demoComponent && (
                    <Col span={10}>
                      <Card size="small" bodyStyle={{ padding: 8 }}>
                        <Space direction="vertical" size={4} style={{ width: '100%' }}>
                          <Typography.Text type="secondary" style={{ fontSize: 12 }}>
                            实时渲染效果
                          </Typography.Text>
                          <lesson.demoComponent />
                        </Space>
                      </Card>
                    </Col>
                  )}
                </Row>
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

// eslint-disable-next-line react-refresh/only-export-components
export { pageMeta }


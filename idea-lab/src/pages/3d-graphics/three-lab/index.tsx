import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { Card, Space, Typography } from 'antd'
import type { FC } from 'react'

const pageMeta = {
  title: 'Three.js Demo',
  order: 20,
  description: '一个最小的 Three.js 旋转立方体示例，可作为 3D 试验的起点。',
}

const ThreeLab: FC = () => {
  const canvasWrapperRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    const container = canvasWrapperRef.current
    if (!container) {
      return
    }

    const scene = new THREE.Scene()
    scene.background = new THREE.Color('#f0f5ff')

    const camera = new THREE.PerspectiveCamera(60, container.clientWidth / container.clientHeight, 0.1, 1000)
    camera.position.set(0, 1.2, 3.6)

    const renderer = new THREE.WebGLRenderer({ antialias: true })
    renderer.setPixelRatio(window.devicePixelRatio)
    renderer.setSize(container.clientWidth, container.clientHeight)
    container.appendChild(renderer.domElement)

    const geometry = new THREE.BoxGeometry()
    const material = new THREE.MeshStandardMaterial({ color: '#1677ff', roughness: 0.35, metalness: 0.1 })
    const cube = new THREE.Mesh(geometry, material)
    cube.castShadow = true
    scene.add(cube)

    const floor = new THREE.Mesh(
      new THREE.PlaneGeometry(6, 6),
      new THREE.MeshStandardMaterial({ color: '#e0ebff', roughness: 1 })
    )
    floor.rotation.x = -Math.PI / 2
    floor.position.y = -1.2
    floor.receiveShadow = true
    scene.add(floor)

    const light = new THREE.DirectionalLight(0xffffff, 0.9)
    light.position.set(4, 6, 5)
    light.castShadow = true
    scene.add(light)

    const ambient = new THREE.AmbientLight(0xffffff, 0.35)
    scene.add(ambient)

    let animationId = 0

    const animate = () => {
      animationId = requestAnimationFrame(animate)
      cube.rotation.x += 0.01
      cube.rotation.y += 0.012
      renderer.render(scene, camera)
    }

    const handleResize = () => {
      if (!container) {
        return
      }
      const { clientWidth, clientHeight } = container
      camera.aspect = clientWidth / clientHeight
      camera.updateProjectionMatrix()
      renderer.setSize(clientWidth, clientHeight)
    }

    window.addEventListener('resize', handleResize)
    handleResize()
    animate()

    return () => {
      cancelAnimationFrame(animationId)
      window.removeEventListener('resize', handleResize)
      geometry.dispose()
      material.dispose()
      renderer.dispose()
      container.removeChild(renderer.domElement)
    }
  }, [])

  return (
    <Space direction="vertical" size={24} style={{ width: '100%' }}>
      <Card>
        <Space direction="vertical" size={12} style={{ width: '100%' }}>
          <Typography.Title level={3} style={{ margin: 0 }}>
            Three.js 实验区
          </Typography.Title>
          <Typography.Paragraph type="secondary" style={{ margin: 0 }}>
            这个最小示例演示了如何在 React 中挂载一个 Three.js 场景。替换几何体或材质即可扩展你的 3D 实验。
          </Typography.Paragraph>
        </Space>
      </Card>
      <Card bodyStyle={{ padding: 0 }}>
        <div ref={canvasWrapperRef} style={{ width: '100%', height: 420 }} />
      </Card>
    </Space>
  )
}

export default ThreeLab

// eslint-disable-next-line react-refresh/only-export-components
export { pageMeta }

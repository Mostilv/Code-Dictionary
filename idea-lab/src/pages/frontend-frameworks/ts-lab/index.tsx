import { Card, List, Space, Tabs, Tag, Typography, Row, Col, Button, Input, Select, Alert, Spin, Form, Checkbox, Radio } from 'antd'
import type { CSSProperties, FC } from 'react'
import type { TabsProps } from 'antd'
import { useState, useCallback } from 'react'

const pageMeta = {
  title: 'TypeScript Lab',
  order: 5,
  description: '按模块梳理 TypeScript 核心语法与常见用法，配合示例快速查阅。',
}

type Lesson = {
  title: string
  description: string
  snippet: string
  keywords?: string[]
  demoComponent?: FC
}

// TypeScript 演示组件
const TypeInferenceDemo: FC = () => {
  const [value, setValue] = useState<string | number>('42')
  const [type, setType] = useState<'string' | 'number'>('string')
  
  const convertedValue = type === 'number' ? Number(value) : String(value)
  
  return (
    <Space direction="vertical" style={{ width: '100%' }}>
      <Space>
        <Input 
          value={value} 
          onChange={(e) => setValue(e.target.value)}
          placeholder="输入值"
          style={{ width: 120 }}
        />
        <Select 
          value={type} 
          onChange={setType}
          options={[
            { label: 'String', value: 'string' },
            { label: 'Number', value: 'number' }
          ]}
        />
      </Space>
      <div>
        <strong>原始值:</strong> {JSON.stringify(value)} (类型: {typeof value})
      </div>
      <div>
        <strong>转换后:</strong> {JSON.stringify(convertedValue)} (类型: {typeof convertedValue})
      </div>
    </Space>
  )
}

const UnionTypeDemo: FC = () => {
  type Status = 'idle' | 'loading' | 'success' | 'error'
  const [status, setStatus] = useState<Status>('idle')
  
  const statusColors = {
    idle: '#666',
    loading: '#1677ff',
    success: '#52c41a',
    error: '#ff4d4f'
  }
  
  return (
    <Space direction="vertical" style={{ width: '100%' }}>
      <Space wrap>
        {(['idle', 'loading', 'success', 'error'] as Status[]).map(s => (
          <Button 
            key={s}
            type={status === s ? 'primary' : 'default'}
            onClick={() => setStatus(s)}
          >
            {s}
          </Button>
        ))}
      </Space>
      <div style={{ color: statusColors[status] }}>
        当前状态: <strong>{status}</strong>
      </div>
    </Space>
  )
}

const GenericDemo: FC = () => {
  const [items, setItems] = useState<Array<string | number>>(['TypeScript', 42, 'React'])
  const [newItem, setNewItem] = useState('')
  
  const addItem = () => {
    if (newItem.trim()) {
      const item = isNaN(Number(newItem)) ? newItem : Number(newItem)
      setItems([...items, item])
      setNewItem('')
    }
  }
  
  return (
    <Space direction="vertical" style={{ width: '100%' }}>
      <Space>
        <Input 
          value={newItem}
          onChange={(e) => setNewItem(e.target.value)}
          placeholder="添加项目"
          onPressEnter={addItem}
        />
        <Button onClick={addItem}>添加</Button>
      </Space>
      <div>
        <strong>数组内容:</strong>
        <ul style={{ margin: '8px 0', paddingLeft: 20 }}>
          {items.map((item, index) => (
            <li key={index}>
              {JSON.stringify(item)} (类型: {typeof item})
            </li>
          ))}
        </ul>
      </div>
    </Space>
  )
}

// any、unknown 与 never 演示组件
const TypeGuardDemo: FC = () => {
  const [input, setInput] = useState<string>('true')
  const [result, setResult] = useState<string>('')

  const processUnknown = useCallback((value: unknown) => {
    if (typeof value === 'boolean') {
      return `布尔值: ${value}`
    } else if (typeof value === 'string') {
      return `字符串: ${value}`
    } else if (typeof value === 'number') {
      return `数字: ${value}`
    } else {
      return `其他类型: ${typeof value}`
    }
  }, [])

  const handleProcess = () => {
    try {
      const parsed = JSON.parse(input)
      setResult(processUnknown(parsed))
    } catch {
      setResult(processUnknown(input))
    }
  }

  return (
    <Space direction="vertical" style={{ width: '100%' }}>
      <div>
        <strong>类型守卫演示:</strong>
        <Input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="输入值 (如: true, 42, 'hello')"
          style={{ margin: '8px 0' }}
        />
        <Button onClick={handleProcess} type="primary">
          处理 unknown 类型
        </Button>
      </div>
      {result && (
        <Alert
          message="处理结果"
          description={result}
          type="info"
          showIcon
        />
      )}
    </Space>
  )
}

// 函数类型与重载演示组件
const FunctionOverloadDemo: FC = () => {
  const [input, setInput] = useState<string>('42')
  const [result, setResult] = useState<number | null>(null)

  // 模拟函数重载
  const parse = useCallback((input: string | number): number => {
    return typeof input === 'string' ? Number.parseFloat(input) : input
  }, [])

  const handleParse = () => {
    const numericInput = Number(input)
    if (!isNaN(numericInput)) {
      setResult(parse(numericInput))
    } else {
      setResult(parse(input))
    }
  }

  return (
    <Space direction="vertical" style={{ width: '100%' }}>
      <div>
        <strong>函数重载演示:</strong>
        <Input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="输入数字或字符串"
          style={{ margin: '8px 0' }}
        />
        <Button onClick={handleParse} type="primary">
          解析
        </Button>
      </div>
      {result !== null && (
        <Alert
          message="解析结果"
          description={`解析后的数字: ${result}`}
          type="success"
          showIcon
        />
      )}
    </Space>
  )
}

// 接口 vs 类型别名演示组件
const InterfaceVsTypeDemo: FC = () => {
  const [user, setUser] = useState({
    id: 'u_1',
    name: 'Ada',
    role: 'admin' as 'admin' | 'user',
    profile: { nickname: 'Ada Lovelace', avatar: 'avatar.jpg' }
  })

  return (
    <Space direction="vertical" style={{ width: '100%' }}>
      <div>
        <strong>接口与类型别名演示:</strong>
        <Form layout="vertical" style={{ marginTop: 8 }}>
          <Form.Item label="用户名">
            <Input
              value={user.name}
              onChange={(e) => setUser(prev => ({ ...prev, name: e.target.value }))}
            />
          </Form.Item>
          <Form.Item label="角色">
            <Select
              value={user.role}
              onChange={(value) => setUser(prev => ({ ...prev, role: value }))}
              options={[
                { label: '管理员', value: 'admin' },
                { label: '普通用户', value: 'user' }
              ]}
            />
          </Form.Item>
          <Form.Item label="昵称">
            <Input
              value={user.profile.nickname}
              onChange={(e) => setUser(prev => ({
                ...prev,
                profile: { ...prev.profile, nickname: e.target.value }
              }))}
            />
          </Form.Item>
        </Form>
      </div>
      <Alert
        message="用户信息"
        description={
          <pre style={{ margin: 0, fontSize: 12 }}>
            {JSON.stringify(user, null, 2)}
          </pre>
        }
        type="info"
      />
    </Space>
  )
}

// 索引签名与映射演示组件
const IndexSignatureDemo: FC = () => {
  const [colors] = useState<Record<string, string>>({
    primary: '#1677ff',
    success: '#52c41a',
    warning: '#faad14',
    error: '#ff4d4f'
  })
  const [newKey, setNewKey] = useState('')
  const [newValue, setNewValue] = useState('')
  const [dictionary, setDictionary] = useState<Record<string, string>>(colors)

  const addColor = () => {
    if (newKey && newValue) {
      setDictionary(prev => ({ ...prev, [newKey]: newValue }))
      setNewKey('')
      setNewValue('')
    }
  }

  return (
    <Space direction="vertical" style={{ width: '100%' }}>
      <div>
        <strong>索引签名演示:</strong>
        <Row gutter={8} style={{ marginTop: 8 }}>
          <Col span={8}>
            <Input
              placeholder="颜色名称"
              value={newKey}
              onChange={(e) => setNewKey(e.target.value)}
            />
          </Col>
          <Col span={8}>
            <Input
              placeholder="颜色值 (#hex)"
              value={newValue}
              onChange={(e) => setNewValue(e.target.value)}
            />
          </Col>
          <Col span={8}>
            <Button onClick={addColor} type="primary" block>
              添加颜色
            </Button>
          </Col>
        </Row>
      </div>
      <div>
        <strong>颜色字典:</strong>
        <div style={{ marginTop: 8 }}>
          {Object.entries(dictionary).map(([key, value]) => (
            <Tag
              key={key}
              color={value}
              style={{ margin: '4px', color: '#fff' }}
            >
              {key}: {value}
            </Tag>
          ))}
        </div>
      </div>
    </Space>
  )
}

// 类演示组件
const ClassDemo: FC = () => {
  const [logs, setLogs] = useState<string[]>([])
  const [prefix, setPrefix] = useState('LOG')

  // 模拟 Logger 类
  const log = useCallback((message: string) => {
    const timestamp = new Date().toLocaleTimeString()
    const logEntry = `[${prefix}] ${timestamp}: ${message}`
    setLogs(prev => [...prev, logEntry])
  }, [prefix])

  return (
    <Space direction="vertical" style={{ width: '100%' }}>
      <div>
        <strong>类与访问修饰符演示:</strong>
        <Row gutter={8} style={{ marginTop: 8 }}>
          <Col span={8}>
            <Input
              placeholder="日志前缀"
              value={prefix}
              onChange={(e) => setPrefix(e.target.value)}
            />
          </Col>
          <Col span={16}>
            <Button onClick={() => log('测试消息')} type="primary">
              记录日志
            </Button>
          </Col>
        </Row>
      </div>
      <div>
        <strong>日志输出:</strong>
        <div style={{ 
          maxHeight: 200, 
          overflow: 'auto', 
          backgroundColor: '#f5f5f5', 
          padding: 8, 
          borderRadius: 4,
          marginTop: 8
        }}>
          {logs.map((log, index) => (
            <div key={index} style={{ fontSize: 12, fontFamily: 'monospace' }}>
              {log}
            </div>
          ))}
        </div>
      </div>
    </Space>
  )
}

// 抽象类与接口实现演示组件
const AbstractClassDemo: FC = () => {
  const [tasks, setTasks] = useState<Array<{ name: string; status: 'pending' | 'running' | 'completed' }>>([
    { name: 'BuildTask', status: 'pending' },
    { name: 'TestTask', status: 'pending' },
    { name: 'DeployTask', status: 'pending' }
  ])

  const runTask = (index: number) => {
    setTasks(prev => prev.map((task, i) => 
      i === index ? { ...task, status: 'running' } : task
    ))
    
    setTimeout(() => {
      setTasks(prev => prev.map((task, i) => 
        i === index ? { ...task, status: 'completed' } : task
      ))
    }, 2000)
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending': return 'default'
      case 'running': return 'processing'
      case 'completed': return 'success'
      default: return 'default'
    }
  }

  return (
    <Space direction="vertical" style={{ width: '100%' }}>
      <div>
        <strong>抽象类与接口实现演示:</strong>
      </div>
      <List
        dataSource={tasks}
        renderItem={(task, index) => (
          <List.Item
            actions={[
              <Button
                key="run"
                onClick={() => runTask(index)}
                disabled={task.status !== 'pending'}
                loading={task.status === 'running'}
              >
                {task.status === 'completed' ? '已完成' : '运行'}
              </Button>
            ]}
          >
            <List.Item.Meta
              title={task.name}
              description={
                <Tag color={getStatusColor(task.status)}>
                  {task.status}
                </Tag>
              }
            />
          </List.Item>
        )}
      />
    </Space>
  )
}

// 静态属性与访问器演示组件
const StaticPropertyDemo: FC = () => {
  const [counters, setCounters] = useState<Array<{ id: number; value: number }>>([
    { id: 1, value: 0 },
    { id: 2, value: 0 }
  ])
  const [total, setTotal] = useState(0)

  const updateCounter = (id: number, newValue: number) => {
    setCounters(prev => {
      const updated = prev.map(counter => 
        counter.id === id ? { ...counter, value: newValue } : counter
      )
      const newTotal = updated.reduce((sum, counter) => sum + counter.value, 0)
      setTotal(newTotal)
      return updated
    })
  }

  return (
    <Space direction="vertical" style={{ width: '100%' }}>
      <div>
        <strong>静态属性与访问器演示:</strong>
        <Alert
          message={`总计数: ${total}`}
          type="info"
          style={{ marginTop: 8 }}
        />
      </div>
      {counters.map(counter => (
        <Row key={counter.id} gutter={8} align="middle">
          <Col span={8}>
            <span>计数器 {counter.id}:</span>
          </Col>
          <Col span={8}>
            <Input
              type="number"
              value={counter.value}
              onChange={(e) => updateCounter(counter.id, Number(e.target.value) || 0)}
            />
          </Col>
          <Col span={8}>
            <Button
              onClick={() => updateCounter(counter.id, counter.value + 1)}
            >
              +1
            </Button>
          </Col>
        </Row>
      ))}
    </Space>
  )
}

// 泛型接口与默认参数演示组件
const GenericInterfaceDemo: FC = () => {
  const [loading, setLoading] = useState(false)
  const [response, setResponse] = useState<{
    data: { name: string; id: string } | null;
    error?: string;
  }>({ data: null })

  const fetchUser = async () => {
    setLoading(true)
    setResponse({ data: null })
    
    // 模拟 API 调用
    setTimeout(() => {
      setResponse({
        data: { id: 'u_1', name: 'Ada Lovelace' }
      })
      setLoading(false)
    }, 1500)
  }

  return (
    <Space direction="vertical" style={{ width: '100%' }}>
      <div>
        <strong>泛型接口演示:</strong>
        <Button 
          onClick={fetchUser} 
          loading={loading}
          type="primary"
          style={{ marginTop: 8 }}
        >
          获取用户数据
        </Button>
      </div>
      {loading && <Spin tip="加载中..." />}
      {response.data && (
        <Alert
          message="API 响应"
          description={
            <pre style={{ margin: 0, fontSize: 12 }}>
              {JSON.stringify(response, null, 2)}
            </pre>
          }
          type="success"
        />
      )}
    </Space>
  )
}

// 内置工具类型演示组件
const UtilityTypesDemo: FC = () => {
  const [user] = useState({
    id: 'u_1',
    name: 'Ada',
    email: 'ada@example.com',
    role: 'admin' as const
  })
  
  const [partialUser, setPartialUser] = useState<Partial<typeof user>>({})
  const [selectedKeys, setSelectedKeys] = useState<(keyof typeof user)[]>(['name'])

  const updatePartialUser = (key: keyof typeof user, value: string) => {
    setPartialUser(prev => ({ ...prev, [key]: value }))
  }

  return (
    <Space direction="vertical" style={{ width: '100%' }}>
      <div>
        <strong>工具类型演示:</strong>
        <div style={{ marginTop: 8 }}>
          <span>选择要编辑的字段: </span>
          <Checkbox.Group
            options={Object.keys(user).map(key => ({ label: key, value: key }))}
            value={selectedKeys}
            onChange={(values) => setSelectedKeys(values as (keyof typeof user)[])}
          />
        </div>
      </div>
      
      {selectedKeys.map(key => (
        <Row key={key} gutter={8} align="middle">
          <Col span={6}>
            <span>{key}:</span>
          </Col>
          <Col span={18}>
            <Input
              placeholder={`编辑 ${key}`}
              value={partialUser[key] || ''}
              onChange={(e) => updatePartialUser(key, e.target.value)}
            />
          </Col>
        </Row>
      ))}
      
      <Alert
        message="Partial<User> 结果"
        description={
          <pre style={{ margin: 0, fontSize: 12 }}>
            {JSON.stringify(partialUser, null, 2)}
          </pre>
        }
        type="info"
      />
    </Space>
  )
}

// 条件类型与 infer 演示组件
const ConditionalTypeDemo: FC = () => {
  const [input, setInput] = useState<string>('Promise.resolve("hello")')
  const [result, setResult] = useState<string>('')

  const analyzeType = () => {
    // 模拟条件类型分析
    if (input.includes('Promise')) {
      setResult('检测到 Promise 类型，提取内部值类型')
    } else if (input.includes('[') && input.includes(']')) {
      setResult('检测到数组类型，提取第一个元素类型')
    } else {
      setResult('普通类型，无需提取')
    }
  }

  return (
    <Space direction="vertical" style={{ width: '100%' }}>
      <div>
        <strong>条件类型与 infer 演示:</strong>
        <Input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="输入类型表达式"
          style={{ margin: '8px 0' }}
        />
        <Button onClick={analyzeType} type="primary">
          分析类型
        </Button>
      </div>
      {result && (
        <Alert
          message="类型分析结果"
          description={result}
          type="info"
          showIcon
        />
      )}
    </Space>
  )
}

// 模板字面量类型演示组件
const TemplateLiteralDemo: FC = () => {
  const [color, setColor] = useState('#1677ff')
  const [isValid, setIsValid] = useState(true)

  const validateHexColor = (value: string) => {
    const hexPattern = /^#[0-9A-Fa-f]{6}$/
    return hexPattern.test(value)
  }

  const handleColorChange = (value: string) => {
    setColor(value)
    setIsValid(validateHexColor(value))
  }

  return (
    <Space direction="vertical" style={{ width: '100%' }}>
      <div>
        <strong>模板字面量类型演示:</strong>
        <Input
          value={color}
          onChange={(e) => handleColorChange(e.target.value)}
          placeholder="输入十六进制颜色 (如: #1677ff)"
          style={{ margin: '8px 0' }}
          status={!isValid ? 'error' : ''}
        />
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <span>颜色预览:</span>
        <div
          style={{
            width: 40,
            height: 40,
            backgroundColor: isValid ? color : '#ccc',
            border: '1px solid #d9d9d9',
            borderRadius: 4
          }}
        />
        <Tag color={isValid ? 'success' : 'error'}>
          {isValid ? '有效的 HexColor 类型' : '无效格式'}
        </Tag>
      </div>
    </Space>
  )
}

// 判别联合与穷尽检查演示组件
const DiscriminatedUnionDemo: FC = () => {
  const [shape, setShape] = useState<'circle' | 'rect'>('circle')
  const [radius, setRadius] = useState(5)
  const [width, setWidth] = useState(4)
  const [height, setHeight] = useState(3)
  const [area, setArea] = useState(0)

  const calculateArea = () => {
    switch (shape) {
      case 'circle':
        setArea(Math.PI * radius ** 2)
        break
      case 'rect':
        setArea(width * height)
        break
      default: {
        // 穷尽检查：如果添加新的 shape 类型但忘记处理，TypeScript 会报错
        const exhaustive: never = shape
        throw new Error(`未处理的形状类型: ${exhaustive}`)
      }
    }
  }

  return (
    <Space direction="vertical" style={{ width: '100%' }}>
      <div>
        <strong>判别联合与穷尽检查演示:</strong>
        <Radio.Group
          value={shape}
          onChange={(e) => setShape(e.target.value)}
          style={{ margin: '8px 0' }}
        >
          <Radio value="circle">圆形</Radio>
          <Radio value="rect">矩形</Radio>
        </Radio.Group>
      </div>
      
      {shape === 'circle' && (
        <Row gutter={8} align="middle">
          <Col span={6}>半径:</Col>
          <Col span={18}>
            <Input
              type="number"
              value={radius}
              onChange={(e) => setRadius(Number(e.target.value) || 0)}
            />
          </Col>
        </Row>
      )}
      
      {shape === 'rect' && (
        <>
          <Row gutter={8} align="middle">
            <Col span={6}>宽度:</Col>
            <Col span={18}>
              <Input
                type="number"
                value={width}
                onChange={(e) => setWidth(Number(e.target.value) || 0)}
              />
            </Col>
          </Row>
          <Row gutter={8} align="middle">
            <Col span={6}>高度:</Col>
            <Col span={18}>
              <Input
                type="number"
                value={height}
                onChange={(e) => setHeight(Number(e.target.value) || 0)}
              />
            </Col>
          </Row>
        </>
      )}
      
      <Button onClick={calculateArea} type="primary">
        计算面积
      </Button>
      
      {area > 0 && (
        <Alert
          message="计算结果"
          description={`${shape === 'circle' ? '圆形' : '矩形'}面积: ${area.toFixed(2)}`}
          type="success"
          showIcon
        />
      )}
    </Space>
  )
}

// 模块系统演示组件
const ModuleSystemDemo: FC = () => {
  const [imports, setImports] = useState<Array<{ name: string; type: 'type' | 'value' }>>([
    { name: 'UserDTO', type: 'type' },
    { name: 'toEntity', type: 'value' }
  ])
  const [newImport, setNewImport] = useState('')
  const [importType, setImportType] = useState<'type' | 'value'>('value')

  const addImport = () => {
    if (newImport) {
      setImports(prev => [...prev, { name: newImport, type: importType }])
      setNewImport('')
    }
  }

  const generateImportStatement = () => {
    const typeImports = imports.filter(imp => imp.type === 'type').map(imp => imp.name)
    const valueImports = imports.filter(imp => imp.type === 'value').map(imp => imp.name)
    
    let statement = ''
    if (typeImports.length > 0) {
      statement += `import type { ${typeImports.join(', ')} } from "./user"\n`
    }
    if (valueImports.length > 0) {
      statement += `import { ${valueImports.join(', ')} } from "./user"`
    }
    return statement
  }

  return (
    <Space direction="vertical" style={{ width: '100%' }}>
      <div>
        <strong>ES 模块与类型导入演示:</strong>
        <Row gutter={8} style={{ marginTop: 8 }}>
          <Col span={10}>
            <Input
              placeholder="导入名称"
              value={newImport}
              onChange={(e) => setNewImport(e.target.value)}
            />
          </Col>
          <Col span={6}>
            <Select
              value={importType}
              onChange={setImportType}
              style={{ width: '100%' }}
              options={[
                { label: '类型', value: 'type' },
                { label: '值', value: 'value' }
              ]}
            />
          </Col>
          <Col span={8}>
            <Button onClick={addImport} type="primary" block>
              添加导入
            </Button>
          </Col>
        </Row>
      </div>
      
      <div>
        <strong>导入列表:</strong>
        <div style={{ marginTop: 8 }}>
          {imports.map((imp, index) => (
            <Tag
              key={index}
              color={imp.type === 'type' ? 'blue' : 'green'}
              style={{ margin: '2px' }}
            >
              {imp.name} ({imp.type})
            </Tag>
          ))}
        </div>
      </div>
      
      <Alert
        message="生成的导入语句"
        description={
          <pre style={{ margin: 0, fontSize: 12 }}>
            {generateImportStatement()}
          </pre>
        }
        type="info"
      />
    </Space>
  )
}

// 声明合并演示组件
const DeclarationMergingDemo: FC = () => {
  const [globalProps, setGlobalProps] = useState<Array<{ key: string; value: string }>>([
    { key: '__APP_VERSION__', value: '1.0.0' }
  ])
  const [moduleDeclarations, setModuleDeclarations] = useState<string[]>([
    '*.svg', '*.png', '*.jpg'
  ])

  const addGlobalProp = () => {
    const key = `__CUSTOM_${Date.now()}__`
    setGlobalProps(prev => [...prev, { key, value: 'custom_value' }])
  }

  const addModuleDeclaration = () => {
    const ext = `*.ext${Math.floor(Math.random() * 100)}`
    setModuleDeclarations(prev => [...prev, ext])
  }

  return (
    <Space direction="vertical" style={{ width: '100%' }}>
      <div>
        <strong>声明合并与模块声明演示:</strong>
      </div>
      
      <div>
        <div style={{ marginBottom: 8 }}>
          <strong>全局接口扩展:</strong>
          <Button onClick={addGlobalProp} size="small" style={{ marginLeft: 8 }}>
            添加全局属性
          </Button>
        </div>
        <div style={{ backgroundColor: '#f5f5f5', padding: 8, borderRadius: 4 }}>
          <pre style={{ margin: 0, fontSize: 12 }}>
{`declare global {
  interface Window {${globalProps.map(prop => `\n    ${prop.key}: string`).join('')}
  }
}`}
          </pre>
        </div>
      </div>
      
      <div>
        <div style={{ marginBottom: 8 }}>
          <strong>模块声明:</strong>
          <Button onClick={addModuleDeclaration} size="small" style={{ marginLeft: 8 }}>
            添加模块声明
          </Button>
        </div>
        <div style={{ backgroundColor: '#f5f5f5', padding: 8, borderRadius: 4 }}>
          <pre style={{ margin: 0, fontSize: 12 }}>
{moduleDeclarations.map(decl => `declare module "${decl}" {
  const content: string
  export default content
}`).join('\n\n')}
          </pre>
        </div>
      </div>
    </Space>
  )
}

// tsconfig 演示组件
const TsConfigDemo: FC = () => {
  const [config, setConfig] = useState({
    target: 'ES2022',
    module: 'ESNext',
    strict: true,
    moduleResolution: 'Bundler',
    types: ['vite/client']
  })

  const updateConfig = (key: string, value: string | boolean | string[]) => {
    setConfig(prev => ({ ...prev, [key]: value }))
  }

  return (
    <Space direction="vertical" style={{ width: '100%' }}>
      <div>
        <strong>tsconfig 配置演示:</strong>
      </div>
      
      <Form layout="vertical">
        <Row gutter={16}>
          <Col span={12}>
            <Form.Item label="Target">
              <Select
                value={config.target}
                onChange={(value) => updateConfig('target', value)}
                options={[
                  { label: 'ES5', value: 'ES5' },
                  { label: 'ES2020', value: 'ES2020' },
                  { label: 'ES2022', value: 'ES2022' },
                  { label: 'ESNext', value: 'ESNext' }
                ]}
              />
            </Form.Item>
          </Col>
          <Col span={12}>
            <Form.Item label="Module">
              <Select
                value={config.module}
                onChange={(value) => updateConfig('module', value)}
                options={[
                  { label: 'CommonJS', value: 'CommonJS' },
                  { label: 'ESNext', value: 'ESNext' },
                  { label: 'AMD', value: 'AMD' }
                ]}
              />
            </Form.Item>
          </Col>
        </Row>
        
        <Form.Item>
          <Checkbox
            checked={config.strict}
            onChange={(e) => updateConfig('strict', e.target.checked)}
          >
            启用严格模式
          </Checkbox>
        </Form.Item>
      </Form>
      
      <Alert
        message="生成的 tsconfig.json"
        description={
          <pre style={{ margin: 0, fontSize: 12 }}>
            {JSON.stringify({ compilerOptions: config }, null, 2)}
          </pre>
        }
        type="info"
      />
    </Space>
  )
}

// 装饰器演示组件
const DecoratorDemo: FC = () => {
  const [logs, setLogs] = useState<string[]>([])
  const [isLoading, setIsLoading] = useState(false)

  // 模拟带装饰器的方法
  const simulateTimingDecorator = async (methodName: string) => {
    setIsLoading(true)
    const startTime = performance.now()
    
    // 模拟异步操作
    await new Promise(resolve => setTimeout(resolve, 1000 + Math.random() * 2000))
    
    const endTime = performance.now()
    const duration = (endTime - startTime).toFixed(2)
    
    const logEntry = `${methodName} took ${duration}ms`
    setLogs(prev => [...prev, logEntry])
    setIsLoading(false)
  }

  return (
    <Space direction="vertical" style={{ width: '100%' }}>
      <div>
        <strong>装饰器演示:</strong>
        <Button
          onClick={() => simulateTimingDecorator('fetchUserData')}
          loading={isLoading}
          type="primary"
          style={{ marginTop: 8 }}
        >
          执行带装饰器的方法
        </Button>
      </div>
      
      <div>
        <strong>性能日志:</strong>
        <div style={{ 
          maxHeight: 200, 
          overflow: 'auto', 
          backgroundColor: '#f5f5f5', 
          padding: 8, 
          borderRadius: 4,
          marginTop: 8
        }}>
          {logs.map((log, index) => (
            <div key={index} style={{ fontSize: 12, fontFamily: 'monospace' }}>
              {log}
            </div>
          ))}
          {logs.length === 0 && (
            <div style={{ fontSize: 12, color: '#999' }}>
              暂无日志记录
            </div>
          )}
        </div>
      </div>
    </Space>
  )
}

interface Section {
  key: string
  label: string
  description: string
  lessons: Lesson[]
}

const sections: Section[] = [
  {
    key: 'basics',
    label: '基础语法',
    description:
      '涵盖原始类型、字面量、类型推断到 any/unknown/never 等概念，是阅读任何 TS 代码的第一步。',
    lessons: [
      {
        title: '原始类型与类型推断',
        description:
          'TypeScript 会在赋值时自动推断类型；需要收紧时再添加显式注解，避免过度书写。',
        keywords: ['string', 'number', 'tuple', 'enum'],
        snippet: [
          'let username: string = "Ada"',
          'const answer = 42 // 推断为字面量类型 42',
          'let tuple: [string, number, boolean] = ["HTTP", 200, true]',
          'enum Direction { Up = 1, Down, Left, Right }',
          'const dir: Direction = Direction.Left',
        ].join('\n'),
        demoComponent: TypeInferenceDemo,
      },
      {
        title: '字面量、联合与交叉',
        description: '联合类型表达一组候选值，交叉类型组合多个结构，type alias 让约束更易复用。',
        keywords: ['union', 'intersection', 'type alias'],
        snippet: [
          'type Status = "idle" | "loading" | "success" | "error"',
          'type HttpMethod = "GET" | "POST" | "PUT" | "DELETE"',
          'type RequestConfig = { url: string } & { method: HttpMethod }',
          'const status: Status = "loading"',
          'const config: RequestConfig = { url: "/api", method: "GET" }',
        ].join('\n'),
        demoComponent: UnionTypeDemo,
      },
      {
        title: 'any、unknown 与 never',
        description:
          'any 会关闭类型检查；unknown 用于未知但受控的值；never 代表不可能到达的分支。',
        keywords: ['any', 'unknown', 'never', '类型守卫'],
        snippet: [
          'function ensureBoolean(value: unknown): value is boolean {',
          '  return typeof value === "boolean"',
          '}',
          'const payload: unknown = JSON.parse("{}")',
          'if (ensureBoolean(payload)) {',
          '  const flag: boolean = payload',
          '}',
          'function fail(message: string): never {',
          '  throw new Error(message)',
          '}',
        ].join('\n'),
        demoComponent: TypeGuardDemo,
      },
    ],
  },
  {
    key: 'functions',
    label: '函数与对象建模',
    description: '通过函数签名、接口、索引签名描述数据形状，并结合结构化类型系统校验。',
    lessons: [
      {
        title: '函数类型与重载',
        description: '可选参数、默认值、剩余参数都能通过类型声明表达，重载用于多种入参组合。',
        keywords: ['function', 'overload', 'rest'],
        snippet: [
          'type Formatter = (value: number, unit?: string) => string',
          'const format: Formatter = (value, unit = "px") => `${value}${unit}`',
          'function parse(input: string): number',
          'function parse(input: number): number',
          'function parse(input: string | number): number {',
          '  return typeof input === "string" ? Number.parseFloat(input) : input',
          '}',
        ].join('\n'),
        demoComponent: FunctionOverloadDemo,
      },
      {
        title: '接口 vs 类型别名',
        description: 'interface 支持声明合并，type 擅长构造交叉或映射类型，两者都遵循结构化类型。',
        keywords: ['interface', 'type alias', '结构类型'],
        snippet: [
          'interface User {',
          '  id: string',
          '  readonly role: "admin" | "user"',
          '  profile?: Profile',
          '}',
          'type Profile = { nickname: string } & Record<string, unknown>',
          'const user: User = { id: "u_1", role: "admin" }',
        ].join('\n'),
        demoComponent: InterfaceVsTypeDemo,
      },
      {
        title: '索引签名与映射',
        description: '索引签名让对象支持动态键，配合映射类型可生成批量属性。',
        keywords: ['index signature', 'Record', 'Mapped Type'],
        snippet: [
          'interface Dictionary<T = string> {',
          '  [key: string]: T',
          '}',
          'const colors: Dictionary<number> = {',
          '  primary: 0x1677ff,',
          '  info: 0x1677ee,',
          '}',
          'type Flags<T extends string> = { [K in T as `is${Capitalize<K>}`]: boolean }',
          'type StatusFlags = Flags<"loading" | "visible">',
        ].join('\n'),
        demoComponent: IndexSignatureDemo,
      },
    ],
  },
  {
    key: 'oop',
    label: '类与面向对象',
    description: '类语法糖在 TS 中具备访问修饰符、抽象类与接口实现能力，可与函数式风格互补。',
    lessons: [
      {
        title: '访问修饰符与参数属性',
        description: 'public/private/protected 控制可见性，构造函数前加修饰符即可声明并赋值属性。',
        keywords: ['class', 'private', 'protected'],
        snippet: [
          'class Logger {',
          '  constructor(private prefix = "LOG") {}',
          '  log(message: string) {',
          '    console.log(`[${this.prefix}]`, message)',
          '  }',
          '}',
          'new Logger("DEBUG").log("ready")',
        ].join('\n'),
        demoComponent: ClassDemo,
      },
      {
        title: '抽象类与接口实现',
        description: '抽象类定义骨架并约束子类；implements 会在编译期校验是否满足接口契约。',
        keywords: ['abstract', 'implements'],
        snippet: [
          'interface Worker {',
          '  run(): void',
          '}',
          'abstract class Task implements Worker {',
          '  constructor(protected name: string) {}',
          '  abstract run(): void',
          '}',
          'class BuildTask extends Task {',
          '  run() {',
          '    console.log(`${this.name} started`)',
          '  }',
          '}',
        ].join('\n'),
        demoComponent: AbstractClassDemo,
      },
      {
        title: '静态属性与访问器',
        description: 'static 用于类级别变量，结合 getter/setter 与 # 私有字段可构建安全封装。',
        keywords: ['static', 'getter', '私有字段'],
        snippet: [
          'class Counter {',
          '  static total = 0',
          '  #value = 0',
          '  get value() {',
          '    return this.#value',
          '  }',
          '  set value(next: number) {',
          '    Counter.total += next - this.#value',
          '    this.#value = next',
          '  }',
          '}',
        ].join('\n'),
        demoComponent: StaticPropertyDemo,
      },
    ],
  },
  {
    key: 'generics',
    label: '泛型与工具类型',
    description: '泛型提供延迟绑定能力，配合约束、条件类型及内置工具增强类型表达力。',
    lessons: [
      {
        title: '泛型函数与约束',
        description: 'extends 约束泛型参数范围，keyof 可以提取属性键名。',
        keywords: ['generics', 'keyof', '约束'],
        snippet: [
          'function identity<T>(value: T): T {',
          '  return value',
          '}',
          'function prop<T extends object, K extends keyof T>(obj: T, key: K): T[K] {',
          '  return obj[key]',
          '}',
          'const name = prop({ id: 1, name: "Ada" }, "name")',
        ].join('\n'),
        demoComponent: GenericDemo,
      },
      {
        title: '泛型接口与默认参数',
        description: '接口、类型别名、类都能声明泛型，默认参数让调用方按需覆盖。',
        keywords: ['泛型接口', '默认参数'],
        snippet: [
          'interface ApiResponse<TData = unknown> {',
          '  data: TData',
          '  error?: string',
          '}',
          'const userResp: ApiResponse<{ name: string }> = {',
          '  data: { name: "Ada" },',
          '}',
        ].join('\n'),
        demoComponent: GenericInterfaceDemo,
      },
      {
        title: '内置工具类型',
        description: 'Partial、Pick、Record、Omit 等工具类型可快速重塑结构，避免重复书写接口。',
        keywords: ['Partial', 'Pick', 'Record', 'Omit'],
        snippet: [
          'type Draft<T> = { -readonly [K in keyof T]?: T[K] }',
          'type User = { id: string; name: string; readonly role: string }',
          'type UserDraft = Draft<User>',
          'type Keys = keyof User // "id" | "name" | "role"',
          'type UserId = Pick<User, "id">',
          'type EditableUser = Omit<User, "role">',
        ].join('\n'),
        demoComponent: UtilityTypesDemo,
      },
    ],
  },
  {
    key: 'advanced',
    label: '进阶类型编程',
    description: '条件类型、infer、模板字面量与判别联合提升静态分析力度，实现穷尽检查。',
    lessons: [
      {
        title: '条件类型与 infer',
        description: '根据输入类型分支处理，infer 可以抽取部分类型实现二次利用。',
        keywords: ['conditional type', 'infer'],
        snippet: [
          'type PromiseValue<T> = T extends Promise<infer R> ? R : T',
          'type Value = PromiseValue<Promise<string>> // string',
          'type First<T extends unknown[]> = T extends [infer R, ...unknown[]] ? R : never',
          'type Head = First<[1, 2, 3]> // 1',
        ].join('\n'),
        demoComponent: ConditionalTypeDemo,
      },
      {
        title: '模板字面量类型',
        description: '模板字面量配合 satisfies 既能拼接字符串，又能保留原始字面量信息。',
        keywords: ['template literal', 'satisfies'],
        snippet: [
          'type HexColor = `#${string}`',
          'const primary: HexColor = "#1677ff"',
          'const theme = { primary: "#1677ff", spacing: 8 } as const',
          'const tokens = { ...theme } satisfies Record<string, string | number>',
        ].join('\n'),
        demoComponent: TemplateLiteralDemo,
      },
      {
        title: '判别联合与穷尽检查',
        description: '通过可判别字段让 switch 校验所有分支，default 返回 never 即可提示遗漏。',
        keywords: ['discriminated union', 'exhaustive check'],
        snippet: [
          'type Shape =',
          '  | { kind: "circle"; radius: number }',
          '  | { kind: "rect"; width: number; height: number }',
          'function area(shape: Shape): number {',
          '  switch (shape.kind) {',
          '    case "circle":',
          '      return Math.PI * shape.radius ** 2',
          '    case "rect":',
          '      return shape.width * shape.height',
          '    default: {',
          '      const exhaustive: never = shape',
          '      return exhaustive',
          '    }',
          '  }',
          '}',
        ].join('\n'),
        demoComponent: DiscriminatedUnionDemo,
      },
    ],
  },
  {
    key: 'engineering',
    label: '模块与工程化',
    description: '类型声明、模块系统、tsconfig 选项帮助 TS 更好地融入真实工程。',
    lessons: [
      {
        title: 'ES 模块与类型导入',
        description: 'type import 分离仅在编译期使用的符号，避免运行时代码冗余。',
        keywords: ['type import', 'export', '模块系统'],
        snippet: [
          'export type UserId = string',
          'export interface UserDTO { id: UserId; name: string }',
          'export function toEntity(dto: UserDTO) {',
          '  return { ...dto, createdAt: new Date() }',
          '}',
          'import type { UserDTO } from "./user"',
          'import { toEntity } from "./user"',
        ].join('\n'),
        demoComponent: ModuleSystemDemo,
      },
      {
        title: '声明合并与模块声明',
        description: '接口可以合并，模块声明可以扩展第三方库类型，增强开发体验。',
        keywords: ['declaration merging', 'module declaration'],
        snippet: [
          'declare global {',
          '  interface Window {',
          '    gtag: (command: string, ...args: unknown[]) => void',
          '  }',
          '}',
        ].join('\n'),
        demoComponent: DeclarationMergingDemo,
      },
      {
        title: 'tsconfig 常用选项',
        description: 'strict 模式、路径映射、增量编译等配置影响类型检查严格度与构建性能。',
        keywords: ['tsconfig', 'strict', 'paths'],
        snippet: [
          '{',
          '  "compilerOptions": {',
          '    "strict": true,',
          '    "baseUrl": ".",',
          '    "paths": { "@/*": ["src/*"] },',
          '    "incremental": true',
          '  }',
          '}',
        ].join('\n'),
        demoComponent: TsConfigDemo,
      },
    ],
  },
  {
    key: 'decorators',
    label: '装饰器与元编程',
    description: '装饰器提供声明式扩展，但需在 tsconfig 中启用 experimentalDecorators。',
    lessons: [
      {
        title: '方法装饰器性能埋点',
        description: '装饰器接收 target、key、descriptor，可包裹原方法实现埋点或鉴权。',
        keywords: ['decorator', 'descriptor', '埋点'],
        snippet: [
          'function timing(target: object, key: string, descriptor: PropertyDescriptor) {',
          '  const original = descriptor.value',
          '  descriptor.value = async function (...args: unknown[]) {',
          '    const started = performance.now()',
          '    const result = await original.apply(this, args)',
          '    console.log(`${key} took ${performance.now() - started}ms`)',
          '    return result',
          '  }',
          '  return descriptor',
          '}',
          'class Service {',
          '  @timing',
          '  async fetch() {',
          '    return fetch("/api").then((res) => res.json())',
          '  }',
          '}',
        ].join('\n'),
        demoComponent: DecoratorDemo,
      },
      {
        title: '参数装饰器与元数据',
        description: '参数装饰器配合 reflect-metadata 可实现依赖注入、参数校验等高级功能。',
        keywords: ['parameter decorator', 'reflect-metadata'],
        snippet: [
          'function validate(target: object, key: string, index: number) {',
          '  const types = Reflect.getMetadata("design:paramtypes", target, key)',
          '  console.log(`Parameter ${index} type:`, types[index])',
          '}',
          'class UserService {',
          '  create(@validate name: string) {}',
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

const TypeScriptLab: FC = () => {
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
                {lesson.demoComponent ? (
                  <Row gutter={16}>
                    <Col span={12}>
                      <Card size="small" bodyStyle={{ padding: 16 }}>
                        <pre style={codeBlockStyle}>
                          <code>{lesson.snippet}</code>
                        </pre>
                      </Card>
                    </Col>
                    <Col span={12}>
                      <Card size="small" title="演示效果" bodyStyle={{ padding: 16 }}>
                        <lesson.demoComponent />
                      </Card>
                    </Col>
                  </Row>
                ) : (
                  <Card size="small" bodyStyle={{ padding: 16 }}>
                    <pre style={codeBlockStyle}>
                      <code>{lesson.snippet}</code>
                    </pre>
                  </Card>
                )}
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
            TypeScript 语法全景教学
          </Typography.Title>
          <Typography.Paragraph style={{ margin: 0 }}>
            按模块拆分重点能力，配合示例和关键词，方便快速查找与复习。
          </Typography.Paragraph>
        </Space>
      </Card>
      <Card>
        <Tabs defaultActiveKey={sections[0]?.key} items={tabItems} />
      </Card>
      <Card>
        <Space direction="vertical" size={8} style={{ width: '100%' }}>
          <Typography.Title level={4} style={{ margin: 0 }}>
            学习建议
          </Typography.Title>
          <Typography.Paragraph style={{ margin: 0 }}>
            建议结合 tsconfig 配置、单元测试与构建链路一起练习，逐步形成完整工程思维。
          </Typography.Paragraph>
        </Space>
      </Card>
    </Space>
  )
}

export default TypeScriptLab

// eslint-disable-next-line react-refresh/only-export-components
export { pageMeta }


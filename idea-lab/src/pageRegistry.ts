import type { ComponentType } from 'react'

export interface PageMeta {
  title?: string
  order?: number
  description?: string
}

export interface PageDefinition {
  id: string
  route: string
  title: string
  Component: ComponentType
  meta: PageMeta
  sourcePath: string
}

type PageModule = {
  default: ComponentType
  pageMeta?: PageMeta
  meta?: PageMeta
}

const modules = import.meta.glob<PageModule>('./pages/**/index.tsx', { eager: true })

const pageDefinitions: PageDefinition[] = Object.entries(modules).map(([pathKey, module]) => {
  const rawMeta = { ...module.meta, ...module.pageMeta }
  const normalisedPath = pathKey
    .replace(/^\.\/pages\//, '')
    .replace(/\/index\.tsx$/, '')

  const isRoot = normalisedPath.length === 0
  const segments = isRoot ? [] : normalisedPath.split('/')
  const routeSegments = segments.map(toRouteSegment)
  const route = isRoot ? '/' : '/' + routeSegments.filter(Boolean).join('/')
  const id = isRoot ? 'home' : routeSegments.filter(Boolean).join('-')
  const title = rawMeta.title ?? (segments.length ? segments.map(toTitleCase).join(' / ') : 'Home')
  const sourcePath = pathKey.replace(/^\.\//, 'src/')

  return {
    id: id || 'home',
    route: route === '' ? '/' : route.replace(/\/+/g, '/'),
    title,
    Component: module.default,
    meta: rawMeta,
    sourcePath,
  }
})

const appPages = [...pageDefinitions].sort((a, b) => {
  const orderA = a.meta.order ?? Number.POSITIVE_INFINITY
  const orderB = b.meta.order ?? Number.POSITIVE_INFINITY

  if (orderA !== orderB) {
    return orderA - orderB
  }

  return a.title.localeCompare(b.title, undefined, { numeric: true, sensitivity: 'base' })
})

export const defaultRoute = appPages[0]?.route ?? '/'

export default appPages

function toRouteSegment(segment: string): string {
  return segment
    .replace(/([a-z0-9])([A-Z])/g, '$1-$2')
    .replace(/[^a-zA-Z0-9\-]+/g, '-')
    .replace(/-{2,}/g, '-')
    .replace(/^-|-$/g, '')
    .toLowerCase()
}

function toTitleCase(segment: string): string {
  return segment
    .split(/[-_\s]+/)
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(' ')
}

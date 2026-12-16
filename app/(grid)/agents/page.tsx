import type { Metadata } from 'next'
import { AgentsContent } from '#components/pages/agents-content'
import { seoConfig } from '#data/seo-config'

const title = 'Grid for AI agents: encrypted location over MCP and OpenClaw'
const description =
  'Stream your end-to-end encrypted location to your own AI agent. Works with OpenClaw, Claude Code and other local MCP clients. Approve, pause or remove access from your phone.'
const url = `${seoConfig.site.url}/agents`
const image = '/static/brand/ad-07-display-ditch-1200x628.png'

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  keywords: ['location mcp server', 'openclaw location plugin', 'ai agent location', 'encrypted location mcp'],
  alternates: { canonical: url },
  openGraph: { title, description, url, siteName: seoConfig.site.name, type: 'website', images: [image] },
  twitter: { card: 'summary_large_image', site: seoConfig.twitter.site, title, description, images: [image] },
}

export default function AgentsPage() {
  return <AgentsContent />
}

import { useState } from 'react'
import { parseMeta, rewriteMetaUrls, type MetaData } from './lib/parseMeta'
import { MetadataPanel } from './components/MetadataPanel'
import { GooglePreview } from './components/GooglePreview'
import { TwitterPreview } from './components/TwitterPreview'
import { FacebookPreview } from './components/FacebookPreview'
import { LinkedInPreview } from './components/LinkedInPreview'

export default function App() {
  const [url, setUrl] = useState('')
  const [meta, setMeta] = useState<MetaData | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [fetchedUrl, setFetchedUrl] = useState('')

  async function handleParse() {
    const trimmed = url.trim()
    if (!trimmed) return

    setLoading(true)
    setError(null)
    setMeta(null)

    try {
      const res = await fetch(`/api/fetch?url=${encodeURIComponent(trimmed)}`)
      const html = await res.text()
      if (!res.ok) {
        let detail = `Fetch failed: ${res.status}`
        try {
          const body = JSON.parse(html)
          if (body.error) detail = body.error
        } catch { /* response wasn't JSON */ }
        throw new Error(detail)
      }
      const parsed = parseMeta(html)
      const rewritten = rewriteMetaUrls(parsed, trimmed)
      setMeta(rewritten)
      setFetchedUrl(trimmed)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch metadata')
    } finally {
      setLoading(false)
    }
  }

  function handleKeyDown(e: React.KeyboardEvent) {
    if (e.key === 'Enter') handleParse()
  }

  return (
    <div className="app">
      <header className="header">
        <h1 className="header-title">Metadata Preview</h1>
        <p className="header-subtitle">Preview, Edit, and Generate</p>
        <div className="url-bar">
          <input
            type="text"
            className="url-input"
            placeholder="https://example.com"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            onKeyDown={handleKeyDown}
          />
          <button
            className="parse-btn"
            onClick={handleParse}
            disabled={loading || !url.trim()}
          >
            {loading ? 'LOADING...' : 'PARSE META DATA'}
          </button>
        </div>
      </header>

      {error && <div className="error-banner">{error}</div>}

      {meta && (
        <main className="content">
          <MetadataPanel meta={meta} />
          <div className="previews">
            <h3 className="section-label">PREVIEW</h3>
            <GooglePreview meta={meta} url={fetchedUrl} />
            <TwitterPreview meta={meta} url={fetchedUrl} />
            <FacebookPreview meta={meta} url={fetchedUrl} />
            <LinkedInPreview meta={meta} url={fetchedUrl} />
          </div>
        </main>
      )}
    </div>
  )
}

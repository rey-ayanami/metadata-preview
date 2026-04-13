import type { MetaData } from '../lib/parseMeta'
import { getDisplayTitle, getDisplayDescription } from '../lib/parseMeta'

interface Props {
  meta: MetaData
  url: string
}

export function GooglePreview({ meta, url }: Props) {
  const title = getDisplayTitle(meta)
  const description = getDisplayDescription(meta)

  return (
    <div className="preview-card google-preview">
      <h4 className="preview-label">Google</h4>
      <div className="google-result">
        <a className="google-title" href={url} target="_blank" rel="noopener">
          {title || 'Untitled'}
        </a>
        <div className="google-url">
          <span>{url}</span>
        </div>
        <p className="google-description">
          {description || 'No description available.'}
        </p>
      </div>
    </div>
  )
}

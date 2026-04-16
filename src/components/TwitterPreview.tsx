import type { MetaData } from '../lib/parseMeta'
import { getDisplayTitle, getDisplayImage, getDomain } from '../lib/parseMeta'

interface Props {
  meta: MetaData
  url: string
}

export function TwitterPreview({ meta, url }: Props) {
  const title = getDisplayTitle(meta)
  const image = getDisplayImage(meta)
  const domain = getDomain(url)

  return (
    <div className="preview-card twitter-preview">
      <h4 className="preview-label">X (Formerly Twitter)</h4>
      <div className="twitter-card">
        {image ? (
          <div className="twitter-image-wrapper">
            <img src={image} alt="" className="twitter-image" />
            <div className="twitter-title-badge">{title || 'Untitled'}</div>
          </div>
        ) : (
          <div className="twitter-no-image">
            <span className="twitter-no-image-title">{title || 'Untitled'}</span>
          </div>
        )}
        <div className="twitter-domain">From {domain}</div>
      </div>
    </div>
  )
}

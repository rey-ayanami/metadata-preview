import type { MetaData } from '../lib/parseMeta'
import { getDisplayTitle, getDisplayImage, getDomain } from '../lib/parseMeta'

interface Props {
  meta: MetaData
  url: string
}

export function LinkedInPreview({ meta, url }: Props) {
  const title = getDisplayTitle(meta)
  const image = getDisplayImage(meta)
  const domain = getDomain(url)

  return (
    <div className="preview-card linkedin-preview">
      <h4 className="preview-label">LinkedIn</h4>
      <div className="linkedin-card">
        {image && (
          <div className="linkedin-image-wrapper">
            <img src={image} alt="" className="linkedin-image" />
          </div>
        )}
        <div className="linkedin-info">
          <div className="linkedin-title">{title || 'Untitled'}</div>
          <div className="linkedin-domain">{domain}</div>
        </div>
      </div>
    </div>
  )
}

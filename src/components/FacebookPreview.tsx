import type { MetaData } from '../lib/parseMeta'
import { getDisplayTitle, getDisplayDescription, getDisplayImage, getDomain } from '../lib/parseMeta'

interface Props {
  meta: MetaData
  url: string
}

export function FacebookPreview({ meta, url }: Props) {
  const title = getDisplayTitle(meta)
  const description = getDisplayDescription(meta)
  const image = getDisplayImage(meta)
  const domain = getDomain(url)

  return (
    <div className="preview-card facebook-preview">
      <h4 className="preview-label">Facebook</h4>
      <div className="facebook-card">
        {image && (
          <div className="facebook-image-wrapper">
            <img src={image} alt="" className="facebook-image" />
          </div>
        )}
        <div className="facebook-info">
          <div className="facebook-domain">{domain.toUpperCase()}</div>
          <div className="facebook-title">{title || 'Untitled'}</div>
          <div className="facebook-description">
            {description || 'No description available.'}
          </div>
        </div>
      </div>
    </div>
  )
}

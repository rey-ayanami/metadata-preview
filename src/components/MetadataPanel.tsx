import type { MetaData } from '../lib/parseMeta'
import { getDisplayImage } from '../lib/parseMeta'

interface Props {
  meta: MetaData
}

export function MetadataPanel({ meta }: Props) {
  const image = getDisplayImage(meta)

  return (
    <div className="metadata-panel">
      <h3 className="section-label">METADATA</h3>

      {image && (
        <div className="meta-image-section">
          <label className="meta-field-label">Image</label>
          <div className="meta-image-wrapper">
            <img src={image} alt="og:image preview" className="meta-image-thumb" />
          </div>
        </div>
      )}

      <div className="meta-tags-list">
        {meta.allMeta.map((tag, i) => (
          <div key={`${tag.property}-${i}`} className="meta-tag-row">
            <span className="meta-tag-property">{tag.property}</span>
            <span className="meta-tag-content">{tag.content}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

import { useState } from 'react'
import { useParams } from 'react-router'
import { galleries } from '../data/galleries.js'
import photos from '../data/photos.json'
import NotFound from './NotFound.jsx'

const PAGE_SIZE = 12

function PhotoList({ gallery }) {
  const [page, setPage] = useState(1)
  const files = photos[gallery.slug]
  const pageCount = Math.max(1, Math.ceil(files.length / PAGE_SIZE))
  const first = (page - 1) * PAGE_SIZE
  const visible = files.slice(first, first + PAGE_SIZE)
  const folder = gallery.folder.split('/').map(encodeURIComponent).join('/')

  const arrow = (symbol, target, label) => (
    <button type="button" aria-label={label} disabled={target === page} onClick={() => setPage(target)}>
      {symbol}
    </button>
  )

  return (
    <div className="gallery">
      <div className="photos">
        {visible.map((file, i) => (
          <img
            key={file}
            src={`/Images/Pictures/${folder}/${encodeURIComponent(file)}`}
            alt={`${gallery.title} photo ${first + i + 1}`}
          />
        ))}
      </div>
      <nav className="pager" aria-label="Photo pages">
        {arrow('«', 1, 'First page')}
        {arrow('‹', Math.max(1, page - 1), 'Previous page')}
        {Array.from({ length: pageCount }, (_, i) => (
          <button
            type="button"
            key={i}
            aria-current={page === i + 1 ? 'page' : undefined}
            onClick={() => setPage(i + 1)}
          >
            {i + 1}
          </button>
        ))}
        {arrow('›', Math.min(pageCount, page + 1), 'Next page')}
        {arrow('»', pageCount, 'Last page')}
        <span>
          {first + 1} - {first + visible.length} of {files.length} items
        </span>
      </nav>
    </div>
  )
}

export default function Gallery() {
  const { slug } = useParams()
  const gallery = galleries.find((g) => g.slug === slug)
  if (!gallery) return <NotFound />

  return (
    <>
      <title>{`Project Photos - ${gallery.title}`}</title>
      {/* The key restarts paging when switching galleries. */}
      <PhotoList key={gallery.slug} gallery={gallery} />
    </>
  )
}

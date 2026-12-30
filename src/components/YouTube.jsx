export default function YouTube({ id, title }) {
  return (
    <iframe
      className="video"
      src={`https://www.youtube.com/embed/${id}`}
      title={title}
      allow="encrypted-media; picture-in-picture; fullscreen"
      referrerPolicy="strict-origin-when-cross-origin"
      loading="lazy"
    />
  )
}

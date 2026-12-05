import Reveal from './Reveal.jsx'

export default function Heading({ eyebrow, title, children, id }) {
  return (
    <Reveal className="max-w-4xl">
      <p className="eyebrow">{eyebrow}</p>
      <h2 id={id} className="title mt-5">{title}</h2>
      {children && <p className="lead mt-6">{children}</p>}
    </Reveal>
  )
}

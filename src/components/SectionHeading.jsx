import Reveal from './Reveal'

export default function SectionHeading({
  label,
  title,
  description,
  align = 'center',
  className = '',
}) {
  const centered = align === 'center'

  return (
    <Reveal
      className={`${centered ? 'mx-auto max-w-3xl text-center' : 'max-w-2xl text-left'} ${className}`}
    >
      <div className={`section-label ${centered ? 'justify-center' : ''}`}>{label}</div>
      <h2 className="section-title mt-4">{title}</h2>
      {description ? (
        <p className={`section-copy mt-4 ${centered ? 'mx-auto max-w-2xl' : 'max-w-xl'}`}>
          {description}
        </p>
      ) : null}
    </Reveal>
  )
}

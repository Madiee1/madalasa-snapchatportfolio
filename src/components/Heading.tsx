export default function Heading({ title, note }: { title: string; note: string }) {
  return (
    <div className="mb-10">
      <h2 className="serif text-5xl leading-none sm:text-6xl">{title}</h2>
      <p className="hand mt-2 text-2xl">{note}</p>
    </div>
  )
}

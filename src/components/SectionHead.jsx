export default function SectionHead({ title, lead }) {
  return (
    <div className="section-head reveal">
      <h2>{title}</h2>
      {lead && <p>{lead}</p>}
    </div>
  )
}

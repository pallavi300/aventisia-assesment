import KnowledgeCard from './KnowledgeCard'

export default function KnowledgeGrid({ items }) {
  return (
    <div className="grid grid-cols-1 gap-4 xl:grid-cols-3">
      {items.map((item) => (
        <KnowledgeCard key={item.id} {...item} />
      ))}
    </div>
  )
}

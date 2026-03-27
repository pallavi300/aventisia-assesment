export default function KnowledgeCard({ title, description, createdAt }) {
  return (
    <article className="rounded-lg border border-[#ECECF3] bg-white p-4">
      <div className="mb-2 flex items-start justify-between">
        <h2 className="text-[18px] font-semibold leading-none text-[#2A2A2A]">{title}</h2>
        <button className="text-base leading-none text-gray-400">⋮</button>
      </div>
      <p className="min-h-[76px] text-[14px] leading-7 text-gray-500">{description}</p>
      <div className="mt-3 border-t border-borderSoft pt-3 text-[16px] text-gray-500">
        Created On: {createdAt}
      </div>
    </article>
  )
}

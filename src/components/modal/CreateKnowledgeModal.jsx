import Button from '../common/Button'
import Input from '../common/Input'
import SelectField from '../common/SelectField'

export default function CreateKnowledgeModal({ isOpen, onClose }) {
  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-30">
      <div className="absolute inset-0 bg-black/40" onClick={onClose} />

      <aside className="absolute right-0 top-0 flex h-full w-full flex-col bg-white shadow-2xl sm:max-w-[36%] sm:min-w-[460px]">
        <div className="flex items-start justify-between border-b border-borderSoft px-6 py-5">
          <div>
            <h2 className="text-[22px] font-semibold text-gray-800">Create New Knowledge Base</h2>
            <p className="mt-1 text-[14px] text-gray-500">
              Best for quick answers from documents, websites and text files.
            </p>
          </div>
          <button className="text-[26px] leading-none text-gray-400" onClick={onClose}>
            ×
          </button>
        </div>

        <div className="flex-1 space-y-6 px-6 py-6">
          <label className="block text-[16px] font-medium text-gray-700">
            Name (Cannot be edited later)*
            <Input placeholder="Name" className="mt-2 h-[50px] text-[15px]" />
          </label>

          <label className="block text-[16px] font-medium text-gray-700">
            Description
            <textarea
              className="mt-2 h-[110px] w-full resize-none rounded-md border border-borderSoft px-3 py-2 text-[15px] text-gray-700 placeholder:text-gray-400 focus:border-primary focus:outline-none"
              placeholder="Description"
            />
          </label>

          <label className="block text-[16px] font-medium text-gray-700">
            Vector Store*
            <SelectField options={['Qdrant']} className="mt-2 h-[50px] text-[15px]" />
          </label>

          <label className="block text-[16px] font-medium text-gray-700">
            LLM Embedding Model*
            <SelectField
              options={['text-embedding-ada-002']}
              className="mt-2 h-[50px] text-[15px]"
            />
          </label>
        </div>

        <div className="flex justify-end border-t border-borderSoft px-6 py-6">
          <Button className="h-[48px] w-[86px] text-[15px]" onClick={onClose}>
            Create
          </Button>
        </div>
      </aside>
    </div>
  )
}

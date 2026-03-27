import Button from '../common/Button'
import Input from '../common/Input'
import { FiSearch } from 'react-icons/fi'

export default function ContentHeader({ onCreateNew }) {
  return (
    <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
      <h1 className="text-[24px] font-semibold leading-none text-gray-800">Knowledge Base</h1>
      <div className="flex w-full items-center gap-2 sm:w-auto">
        <div className="relative">
          <FiSearch className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[14px] text-gray-400" />
          <Input
            placeholder="Search..."
            className="h-[42px] w-[230px] max-w-full pl-9 text-[14px] sm:w-[230px]"
          />
        </div>
        <Button className="h-[42px] px-5 text-[14px]" onClick={onCreateNew}>
          + Create New
        </Button>
      </div>
    </div>
  )
}

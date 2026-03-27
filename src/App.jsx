import { useState } from 'react'
import KnowledgeGrid from './components/cards/KnowledgeGrid'
import ContentHeader from './components/layout/ContentHeader'
import Sidebar from './components/layout/Sidebar'
import TopBar from './components/layout/TopBar'
import CreateKnowledgeModal from './components/modal/CreateKnowledgeModal'
import { knowledgeBaseData } from './data/knowledgeBaseData'

function App() {
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false)
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)

  return (
    <div className="min-h-screen bg-white text-gray-700">
      <TopBar onOpenSidebar={() => setIsSidebarOpen(true)} />

      <main className="flex min-h-[calc(100vh-50px)] overflow-hidden border-x border-b border-borderSoft bg-surface">
        {/* Desktop sidebar */}
        <div className="hidden md:block">
          <Sidebar />
        </div>

        {/* Mobile sidebar drawer */}
        {isSidebarOpen ? (
          <div className="fixed inset-0 z-40 md:hidden">
            <div
              className="absolute inset-0 bg-black/35"
              onClick={() => setIsSidebarOpen(false)}
            />
            <div className="absolute left-0 top-0 h-full w-[280px] bg-white shadow-2xl">
              <Sidebar />
            </div>
          </div>
        ) : null}

        <section className="flex flex-1 flex-col p-4">
          <ContentHeader onCreateNew={() => setIsCreateModalOpen(true)} />

          <div className="rounded-lg border border-borderSoft bg-white p-3">
            <KnowledgeGrid items={knowledgeBaseData} />
          </div>

          <footer className="mt-auto flex flex-col gap-3 px-4 pb-3 pt-6 text-[16px] font-semibold text-gray-700 sm:flex-row sm:items-center sm:justify-between">
            <span>6 rows</span>
            <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:gap-8">
              <div className="flex items-center gap-3">
                <span>Rows per page</span>
                <span className="rounded border border-borderSoft px-3 py-1 text-[14px] text-gray-400">
                  10 ˅
                </span>
              </div>
              <span className="sm:border-l sm:border-borderSoft sm:pl-8">page 1 of 1</span>
              <div className="flex gap-2">
                <button className="rounded border border-borderSoft px-3 py-1 text-[14px] text-gray-400">
                  «
                </button>
                <button className="rounded border border-borderSoft px-3 py-1 text-[14px] text-gray-400">
                  ‹
                </button>
                <button className="rounded border border-borderSoft px-3 py-1 text-[14px] text-gray-400">
                  ›
                </button>
                <button className="rounded border border-borderSoft px-3 py-1 text-[14px] text-gray-400">
                  »
                </button>
              </div>
            </div>
          </footer>
        </section>
      </main>

      <CreateKnowledgeModal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
      />
    </div>
  )
}

export default App

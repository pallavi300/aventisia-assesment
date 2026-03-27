import { navigationData } from '../../data/navigationData'
import {
  FiActivity,
  FiBookOpen,
  FiBriefcase,
  FiCpu,
  FiDatabase,
  FiFolder,
  FiGrid,
  FiHardDrive,
  FiLayers,
  FiList,
  FiPackage,
  FiShield,
  FiToggleLeft,
  FiTool,
  FiUser,
} from 'react-icons/fi'

const iconMap = {
  Agents: FiBriefcase,
  'AI Models': FiCpu,
  Library: FiBookOpen,
  Published: FiPackage,
  Machines: FiDatabase,
  Queues: FiList,
  Triggers: FiToggleLeft,
  Jobs: FiTool,
  Executions: FiActivity,
  Vault: FiShield,
  'Knowledge Base': FiGrid,
  'Key Store': FiHardDrive,
  Tenant: FiUser,
  Integrations: FiLayers,
}

export default function Sidebar() {
  return (
    <aside className="w-[236px] flex-shrink-0 border-r border-borderSoft bg-white px-3 py-5">
      {navigationData.map((group) => (
        <div key={group.section} className="mb-6">
          <div className="mb-2 px-2 text-[10px] font-semibold uppercase tracking-wider text-gray-400">
            {group.section}
          </div>
          <ul className="space-y-1">
            {group.items.map((item) => {
              const isActive = item === 'Knowledge Base'
              const Icon = iconMap[item] ?? FiFolder

              return (
                <li
                  key={item}
                  className={`flex items-center gap-2 rounded-md px-2.5 py-2 text-[14px] ${
                    isActive
                      ? 'bg-indigo-50 font-medium text-primary'
                      : 'text-gray-600'
                  }`}
                >
                  <Icon className="text-[14px]" />
                  <span>{item}</span>
                </li>
              )
            })}
          </ul>
        </div>
      ))}
    </aside>
  )
}

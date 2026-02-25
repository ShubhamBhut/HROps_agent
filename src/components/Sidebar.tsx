
import { LayoutDashboard, BookOpen, Settings } from 'lucide-react';

interface SidebarProps {
    activeTab: 'dashboard' | 'policy';
    setActiveTab: (tab: 'dashboard' | 'policy') => void;
    onSettingsClick: () => void;
}

export function Sidebar({ activeTab, setActiveTab, onSettingsClick }: SidebarProps) {
    return (
        <aside className="w-64 h-screen border-r border-slate-200 dark:border-slate-800 bg-white/50 dark:bg-slate-900/50 backdrop-blur-md flex flex-col p-4">
            <div className="mb-8 px-4">
                <h2 className="text-xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                    HR Ops center
                </h2>
            </div>

            <nav className="flex-1 space-y-2">
                <button
                    onClick={() => setActiveTab('dashboard')}
                    className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all ${activeTab === 'dashboard'
                        ? 'bg-blue-600 text-white shadow-md'
                        : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
                        }`}
                >
                    <LayoutDashboard className="w-5 h-5" />
                    <span className="font-medium">Analytics Dashboard</span>
                </button>

                <button
                    onClick={() => setActiveTab('policy')}
                    className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all ${activeTab === 'policy'
                        ? 'bg-blue-600 text-white shadow-md'
                        : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
                        }`}
                >
                    <BookOpen className="w-5 h-5" />
                    <span className="font-medium">Company Policies</span>
                </button>
            </nav>

            <div className="mt-auto">
                <button
                    onClick={onSettingsClick}
                    className="w-full flex items-center space-x-3 px-4 py-3 rounded-xl text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-all"
                >
                    <Settings className="w-5 h-5" />
                    <span className="font-medium">Settings & API</span>
                </button>
            </div>
        </aside>
    );
}

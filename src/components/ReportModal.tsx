
import { X, Download, FileText, Bot, UserCheck } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface ReportModalProps {
    isOpen: boolean;
    onClose: () => void;
    statusText: string;
    step: number;
    reportContent: string | null;
    employeeId?: string;
    error?: string | null;
}

export function ReportModal({ isOpen, onClose, statusText, step, reportContent, employeeId, error }: ReportModalProps) {
    const handleDownload = () => {
        if (!reportContent) return;

        const blob = new Blob([reportContent], { type: 'text/plain;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `Intervention_Plan_${employeeId || 'Report'}.txt`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-50 flex justify-center items-center p-4">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: 20 }}
                        className="bg-white dark:bg-slate-900 w-full max-w-2xl rounded-2xl shadow-2xl flex flex-col max-h-[90vh] border border-slate-200 dark:border-slate-800"
                    >
                        <div className="flex justify-between items-center p-6 border-b border-slate-100 dark:border-slate-800 shrink-0">
                            <h3 className="text-xl font-bold flex items-center gap-2">
                                <FileText className="w-5 h-5 text-indigo-500" />
                                Agentic Review: {employeeId}
                            </h3>
                            <button
                                onClick={onClose}
                                className="p-1 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                                disabled={step > 0 && step < 3 && !error} // Prevent closing while running unless error
                            >
                                <X className="w-5 h-5 text-slate-500" />
                            </button>
                        </div>

                        <div className="p-6 overflow-y-auto flex-1">
                            {error ? (
                                <div className="p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl text-red-700 dark:text-red-400">
                                    <h4 className="font-bold mb-1">Error during review:</h4>
                                    <p className="text-sm">{error}</p>
                                </div>
                            ) : step < 3 ? (
                                <div className="flex flex-col items-center justify-center py-12">
                                    <div className="w-16 h-16 border-4 border-slate-200 border-t-indigo-600 rounded-full animate-spin mb-6" />

                                    <div className="flex items-center gap-3 text-lg font-medium text-slate-700 dark:text-slate-300">
                                        {step === 1 ? <Bot className="w-6 h-6 text-indigo-500 animate-pulse" /> : <UserCheck className="w-6 h-6 text-blue-500 animate-pulse" />}
                                        {statusText || "Initializing Agents..."}
                                    </div>

                                    <div className="mt-8 flex gap-2">
                                        <div className={`w-3 h-3 rounded-full ${step >= 1 ? 'bg-indigo-500' : 'bg-slate-200 dark:bg-slate-700'}`} />
                                        <div className={`w-3 h-3 rounded-full ${step >= 2 ? 'bg-blue-500' : 'bg-slate-200 dark:bg-slate-700'}`} />
                                        <div className={`w-3 h-3 rounded-full ${step >= 3 ? 'bg-green-500' : 'bg-slate-200 dark:bg-slate-700'}`} />
                                    </div>
                                </div>
                            ) : (
                                <motion.div
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    className="prose prose-slate dark:prose-invert max-w-none text-sm font-medium leading-relaxed"
                                >
                                    <div className="whitespace-pre-wrap font-sans bg-slate-50 dark:bg-slate-900 px-6 py-6 rounded-xl border border-slate-200 dark:border-slate-800 shadow-inner">
                                        {reportContent}
                                    </div>
                                </motion.div>
                            )}
                        </div>

                        {step === 3 && !error && (
                            <div className="p-4 border-t border-slate-100 dark:border-slate-800 flex justify-end shrink-0 bg-slate-50 dark:bg-slate-900 rounded-b-2xl">
                                <button
                                    onClick={handleDownload}
                                    className="px-6 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl transition-colors font-medium flex items-center gap-2 shadow-lg shadow-indigo-500/30"
                                >
                                    <Download className="w-4 h-4" />
                                    Download Brief
                                </button>
                            </div>
                        )}
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
}

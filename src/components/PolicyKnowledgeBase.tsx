import React, { useState } from 'react';
import { Save, FileText, Check } from 'lucide-react';

interface PolicyKnowledgeBaseProps {
    policyText: string;
    setPolicyText: (text: string) => void;
}

export function PolicyKnowledgeBase({ policyText, setPolicyText }: PolicyKnowledgeBaseProps) {
    const [tempText, setTempText] = useState(policyText);
    const [isSaved, setIsSaved] = useState(false);

    const handleSave = () => {
        setPolicyText(tempText);
        setIsSaved(true);
        setTimeout(() => setIsSaved(false), 2000);
    };

    const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (event) => {
                if (event.target?.result && typeof event.target.result === 'string') {
                    setTempText(event.target.result);
                }
            };
            reader.readAsText(file);
        }
    };

    return (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="glass-panel p-8">
                <div className="flex items-center justify-between mb-6">
                    <div>
                        <h2 className="text-xl font-bold flex items-center gap-2">
                            <FileText className="w-6 h-6 text-indigo-500" />
                            Company Policies (Knowledge Base)
                        </h2>
                        <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">
                            Provide your Employee Handbook or specific policy text. This acts as the "Ground Truth" for our Agentic Interventions.
                        </p>
                    </div>
                    <div className="flex items-center gap-4">
                        <label className="cursor-pointer px-4 py-2 border border-slate-200 dark:border-slate-700 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors text-sm font-medium">
                            Upload Markdown
                            <input
                                type="file"
                                accept=".txt,.md"
                                onChange={handleFileUpload}
                                className="hidden"
                            />
                        </label>
                        <button
                            onClick={handleSave}
                            className="px-6 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl transition-colors font-medium flex items-center gap-2 shadow-lg shadow-indigo-500/30"
                        >
                            {isSaved ? (
                                <>
                                    <Check className="w-4 h-4" /> Saved
                                </>
                            ) : (
                                <>
                                    <Save className="w-4 h-4" /> Save Policy
                                </>
                            )}
                        </button>
                    </div>
                </div>

                <textarea
                    value={tempText}
                    onChange={(e) => setTempText(e.target.value)}
                    placeholder="Paste your employee handbook or relevant policies here..."
                    className="w-full h-[50vh] p-4 bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all font-mono text-sm resize-none"
                />
            </div>
        </div>
    );
}

import { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { ThemeToggle } from './components/ThemeToggle';
import { SettingsModal } from './components/SettingsModal';
import { Dashboard } from './components/Dashboard';
import { PolicyKnowledgeBase } from './components/PolicyKnowledgeBase';
import { ReportModal } from './components/ReportModal';
import { motion, AnimatePresence } from 'framer-motion';

import type { EmployeeData } from './types';
import { runAgenticReview } from './lib/groq';

function App() {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'policy'>('dashboard');
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [apiKey, setApiKey] = useState('');
  const [policyText, setPolicyText] = useState('');

  // Agent Pipeline State
  const [isReportOpen, setIsReportOpen] = useState(false);
  const [reportStep, setReportStep] = useState(0);
  const [reportStatus, setReportStatus] = useState('');
  const [reportContent, setReportContent] = useState<string | null>(null);
  const [analyzingEmpId, setAnalyzingEmpId] = useState<string | null>(null);
  const [reportError, setReportError] = useState<string | null>(null);

  const handleAnalyze = async (employee: EmployeeData) => {
    if (!apiKey) {
      setIsSettingsOpen(true);
      return;
    }

    setAnalyzingEmpId(employee.id);
    setIsReportOpen(true);
    setReportStep(0);
    setReportStatus('');
    setReportContent(null);
    setReportError(null);

    try {
      const result = await runAgenticReview(employee, policyText, apiKey, (step, status) => {
        setReportStep(step);
        setReportStatus(status);
      });
      setReportContent(result);
    } catch (err: any) {
      setReportError(err.message || 'An error occurred during review.');
    } finally {
      setAnalyzingEmpId(null);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white flex overflow-hidden">
      <Sidebar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onSettingsClick={() => setIsSettingsOpen(true)}
      />

      <main className="flex-1 flex flex-col h-screen overflow-hidden">
        <header className="h-20 flex items-center justify-end px-8 border-b border-transparent">
          <ThemeToggle />
        </header>

        <div className="flex-1 overflow-y-auto px-8 pb-12 pt-4">
          <div className="max-w-7xl mx-auto">
            <AnimatePresence mode="wait">
              {activeTab === 'dashboard' ? (
                <motion.div
                  key="dashboard"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                >
                  <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent mb-8">
                    Predictive Analytics
                  </h1>
                  <Dashboard onAnalyze={handleAnalyze} analyzingId={analyzingEmpId} />
                </motion.div>
              ) : (
                <motion.div
                  key="policy"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                >
                  <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent mb-8">
                    Company Policies
                  </h1>
                  <PolicyKnowledgeBase policyText={policyText} setPolicyText={setPolicyText} />
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </main>

      <SettingsModal
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        apiKey={apiKey}
        setApiKey={setApiKey}
      />

      <ReportModal
        isOpen={isReportOpen}
        onClose={() => setIsReportOpen(false)}
        statusText={reportStatus}
        step={reportStep}
        reportContent={reportContent}
        employeeId={analyzingEmpId || undefined}
        error={reportError}
      />
    </div>
  );
}

export default App;

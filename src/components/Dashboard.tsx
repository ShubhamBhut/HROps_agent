import React, { useState, useCallback } from 'react';
import { UploadCloud, AlertTriangle } from 'lucide-react';
import {
    PieChart, Pie, Cell, ResponsiveContainer, Tooltip as RechartsTooltip,
    ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, ZAxis
} from 'recharts';
import { motion, AnimatePresence } from 'framer-motion';
import type { EmployeeData } from '../types';

interface DashboardProps {
    onAnalyze: (employee: EmployeeData) => void;
    analyzingId: string | null;
}

export function Dashboard({ onAnalyze, analyzingId }: DashboardProps) {
    const [data, setData] = useState<EmployeeData[] | null>(null);
    const [isHovering, setIsHovering] = useState(false);
    const [isParsing, setIsParsing] = useState(false);

    // Mock parsing behavior
    const loadMockData = useCallback(() => {
        setIsHovering(false);
        setIsParsing(true);

        setTimeout(() => {
            const mockData: EmployeeData[] = [
                { id: 'E104', department: 'Engineering', hoursWorked: 65, satisfactionScore: 4.2, lastPromotion: '2 yrs', attritionRisk: 25 },
                { id: 'E209', department: 'Sales', hoursWorked: 55, satisfactionScore: 2.1, lastPromotion: '3 yrs', attritionRisk: 85 },
                { id: 'E301', department: 'Marketing', hoursWorked: 45, satisfactionScore: 4.8, lastPromotion: '6 mos', attritionRisk: 15 },
                { id: 'E442', department: 'Engineering', hoursWorked: 70, satisfactionScore: 1.5, lastPromotion: '4 yrs', attritionRisk: 92 },
                { id: 'E510', department: 'Product', hoursWorked: 50, satisfactionScore: 3.5, lastPromotion: '1 yr', attritionRisk: 40 },
                { id: 'E622', department: 'Sales', hoursWorked: 60, satisfactionScore: 1.8, lastPromotion: '2 yrs', attritionRisk: 88 },
            ];
            setData(mockData);
            setIsParsing(false);
        }, 1500);
    }, []);

    const handleDrop = useCallback((e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        loadMockData();
    }, [loadMockData]);

    const handleFileUpload = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            loadMockData();
        }
    }, [loadMockData]);

    const handleDragOver = useCallback((e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        setIsHovering(true);
    }, []);

    const handleDragLeave = useCallback((e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        setIsHovering(false);
    }, []);

    if (!data) {
        return (
            <div
                onDrop={handleDrop}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                className={`glass-panel p-12 min-h-[60vh] flex flex-col items-center justify-center border-2 border-dashed transition-all ${isHovering
                    ? 'border-blue-500 bg-blue-50/50 dark:bg-blue-900/10'
                    : 'border-slate-300 dark:border-slate-700'
                    }`}
            >
                <AnimatePresence mode="wait">
                    {isParsing ? (
                        <motion.div
                            key="parsing"
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.9 }}
                            className="flex flex-col items-center"
                        >
                            <div className="w-16 h-16 border-4 border-slate-200 border-t-blue-600 rounded-full animate-spin mb-4" />
                            <h3 className="text-xl font-medium text-slate-700 dark:text-slate-300">Parsing CSV Data...</h3>
                        </motion.div>
                    ) : (
                        <motion.div
                            key="upload"
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.9 }}
                            className="flex flex-col items-center text-center"
                        >
                            <div className="w-20 h-20 bg-slate-100 dark:bg-slate-800 rounded-full flex items-center justify-center mb-6">
                                <UploadCloud className="w-10 h-10 text-slate-500 dark:text-slate-400" />
                            </div>
                            <h3 className="text-2xl font-bold mb-2">Upload Workforce Data</h3>
                            <p className="text-slate-500 dark:text-slate-400 max-w-sm mb-6">
                                Drag and drop your "Workforce Data CSV" here to generate predictive analytics and identify top retention risks.
                            </p>
                            <label className="cursor-pointer px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl transition-colors font-medium shadow-md">
                                Browse Files
                                <input
                                    type="file"
                                    accept=".csv"
                                    onChange={handleFileUpload}
                                    className="hidden"
                                />
                            </label>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        );
    }

    // Dashboard Visuals
    const deptData = [
        { name: 'Engineering', value: 35 },
        { name: 'Sales', value: 45 },
        { name: 'Marketing', value: 10 },
        { name: 'Product', value: 10 },
    ];
    const COLORS = ['#3b82f6', '#f43f5e', '#10b981', '#f59e0b'];

    const highRiskEmployees = data.filter(e => e.attritionRisk > 80);

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
        >
            {/* Insights Banner */}
            <div className="glass-panel p-5 bg-indigo-50/50 dark:bg-indigo-900/10 border-indigo-100 dark:border-indigo-800/50 flex items-start gap-4">
                <div className="p-2 bg-indigo-100 dark:bg-indigo-800 rounded-lg shrink-0">
                    <AlertTriangle className="w-5 h-5 text-indigo-600 dark:text-indigo-300" />
                </div>
                <div>
                    <h3 className="text-base font-semibold text-indigo-900 dark:text-indigo-300 mb-1">Key Drivers of Attrition</h3>
                    <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed">
                        Based on predictive modeling across the workforce, the primary variables impacting flight risk are <strong className="text-indigo-600 dark:text-indigo-400">Hours Worked (&gt;60 hrs/week)</strong> and <strong className="text-indigo-600 dark:text-indigo-400">Low Satisfaction Scores (&lt;2.5)</strong>. The <em>Time Since Last Promotion</em> acts as a significant multiplier when combined with high working hours.
                    </p>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Attrition Risk Donut */}
                <div className="glass-panel p-6">
                    <h3 className="text-lg font-semibold mb-4">Department Attrition Risk</h3>
                    <div className="h-64">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={deptData}
                                    cx="50%"
                                    cy="50%"
                                    innerRadius={60}
                                    outerRadius={80}
                                    paddingAngle={5}
                                    dataKey="value"
                                >
                                    {deptData.map((_entry, index) => (
                                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                    ))}
                                </Pie>
                                <RechartsTooltip
                                    contentStyle={{ backgroundColor: 'rgba(30, 41, 59, 0.9)', border: 'none', borderRadius: '8px', color: '#fff' }}
                                    itemStyle={{ color: '#fff' }}
                                />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Hours vs Satisfaction Scatter */}
                <div className="glass-panel p-6">
                    <h3 className="text-lg font-semibold mb-4">Hours Worked vs. Satisfaction</h3>
                    <div className="h-64">
                        <ResponsiveContainer width="100%" height="100%">
                            <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: -20 }}>
                                <CartesianGrid strokeDasharray="3 3" opacity={0.2} />
                                <XAxis type="number" dataKey="hoursWorked" name="Hours" unit="h" stroke="#94a3b8" />
                                <YAxis type="number" dataKey="satisfactionScore" name="Score" domain={[0, 5]} stroke="#94a3b8" />
                                <ZAxis type="number" range={[50, 400]} />
                                <RechartsTooltip
                                    cursor={{ strokeDasharray: '3 3' }}
                                    contentStyle={{ backgroundColor: 'rgba(30, 41, 59, 0.9)', border: 'none', borderRadius: '8px', color: '#fff' }}
                                />
                                <Scatter name="Employees" data={data} fill="#6366f1">
                                    {data.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={entry.attritionRisk > 80 ? '#ef4444' : '#6366f1'} />
                                    ))}
                                </Scatter>
                            </ScatterChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>

            {/* High-Risk Watchlist */}
            <div className="glass-panel overflow-hidden">
                <div className="p-6 border-b border-slate-200 dark:border-slate-800 flex justify-between items-center bg-red-50/50 dark:bg-red-900/10">
                    <div className="flex items-center gap-2">
                        <AlertTriangle className="w-5 h-5 text-red-500" />
                        <h3 className="text-lg font-semibold text-red-900 dark:text-red-400">High-Risk Watchlist</h3>
                    </div>
                    <span className="bg-red-100 text-red-700 dark:bg-red-500/20 dark:text-red-400 px-3 py-1 rounded-full text-xs font-bold">
                        {highRiskEmployees.length} Critical
                    </span>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead className="bg-slate-50 dark:bg-slate-800/50 text-slate-500 dark:text-slate-400 text-sm">
                            <tr>
                                <th className="px-6 py-4 font-medium">Employee ID</th>
                                <th className="px-6 py-4 font-medium">Department</th>
                                <th className="px-6 py-4 font-medium">Risk Factor</th>
                                <th className="px-6 py-4 font-medium text-right">Action</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                            {highRiskEmployees.map(emp => (
                                <tr key={emp.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                                    <td className="px-6 py-4 font-medium">{emp.id}</td>
                                    <td className="px-6 py-4">{emp.department}</td>
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-2">
                                            <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-2 max-w-[100px]">
                                                <div className="bg-red-500 h-2 rounded-full" style={{ width: `${emp.attritionRisk}%` }} />
                                            </div>
                                            <span className="text-red-500 font-bold">{emp.attritionRisk}%</span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        <button
                                            onClick={() => onAnalyze(emp)}
                                            disabled={analyzingId === emp.id}
                                            className="px-4 py-2 bg-blue-600 hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed text-white text-sm font-medium rounded-lg transition-colors inline-flex items-center gap-2"
                                        >
                                            {analyzingId === emp.id ? (
                                                <>
                                                    <div className="w-3 h-3 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                                                    Analyzing...
                                                </>
                                            ) : (
                                                'Initiate Agentic Review'
                                            )}
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </motion.div>
    );
}

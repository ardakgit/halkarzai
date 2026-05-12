'use client';

import { useMemo, useState } from 'react';

interface FinancialData {
    year: string;
    revenue: string;
    profit: string;
}

export default function FinancialChart({ data }: { data: FinancialData[] }) {
    const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

    const chartData = useMemo(() => {
        if (!data || data.length === 0) return [];
        return data.map((item, index) => {
            const parseValue = (str: string) => {
                if (!str) return 0;
                const safeStr = typeof str === 'string' ? str : String(str);
                const numMatch = safeStr.match(/[\d,.]+/);
                if (!numMatch) return 0;
                let numStr = numMatch[0].replace(',', '.');
                let val = parseFloat(numStr);
                if (safeStr.toLowerCase().includes('milyar')) {
                    val *= 1000;
                }
                return val;
            };

            return {
                id: index,
                name: item.year,
                revenue: parseValue(item.revenue),
                profit: parseValue(item.profit),
                originalRevenue: item.revenue,
                originalProfit: item.profit
            };
        }).reverse();
    }, [data]);

    if (chartData.length === 0) return null;

    // Multiply max by 1.1 to leave a 10% breathing room at the top
    const maxVal = Math.max(...chartData.map(d => Math.max(d.revenue, d.profit)), 1) * 1.1;

    return (
        <div className="w-full mt-4 bg-slate-950/60 p-5 rounded-2xl border border-slate-800 relative z-0">
            {/* Header Legend */}
            <div className="flex items-center justify-end gap-5 mb-8 text-xs text-slate-300">
                <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-[3px] bg-gradient-to-t from-sky-600 to-sky-400"></div>
                    <span className="font-bold tracking-wide">Hasılat</span>
                </div>
                <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-[3px] bg-gradient-to-t from-violet-600 to-violet-400"></div>
                    <span className="font-bold tracking-wide">Brüt Kâr</span>
                </div>
            </div>

            {/* Chart Area */}
            <div className="flex h-56 md:h-64 items-end justify-around border-b border-slate-700/50 pb-0 relative mt-4">
                {/* Y Axis Guide Lines */}
                <div className="absolute inset-x-0 bottom-0 h-full flex flex-col justify-between pointer-events-none z-0">
                    {[4, 3, 2, 1, 0].map(level => {
                        const val = (maxVal * level) / 4;
                        return (
                            <div key={level} className="w-full border-t border-slate-800/40 flex items-start flex-1 relative">
                                {level !== 0 && (
                                    <span className="absolute -top-[10px] -left-2 text-[10px] text-slate-500 font-medium">
                                        {val >= 1000 ? (val / 1000).toFixed(1) + ' Mya' : val.toFixed(0) + ' M'}
                                    </span>
                                )}
                            </div>
                        );
                    })}
                </div>

                {/* Bars */}
                {chartData.map((d, idx) => (
                    <div
                        key={d.id}
                        className="relative w-16 sm:w-24 h-full flex items-end justify-center group z-10 cursor-pointer"
                        onMouseEnter={() => setHoveredIndex(idx)}
                        onMouseLeave={() => setHoveredIndex(null)}
                        onClick={() => setHoveredIndex(hoveredIndex === idx ? null : idx)}
                    >
                        {/* Tooltip (Hover or Click) */}
                        {hoveredIndex === idx && (
                            <div className="absolute bottom-full mb-3 left-1/2 -translate-x-1/2 bg-slate-800/95 backdrop-blur-sm border border-slate-600 text-white text-xs p-3.5 rounded-xl shadow-2xl whitespace-nowrap z-50 min-w-[140px] pointer-events-none animate-in fade-in slide-in-from-bottom-2 duration-200">
                                <div className="font-black text-slate-200 mb-2 pb-2 border-b border-slate-600/50 text-center uppercase tracking-widest">{d.name}</div>
                                <div className="space-y-1.5">
                                    <div className="flex justify-between items-center gap-6">
                                        <span className="text-slate-400 font-semibold">Hasılat:</span>
                                        <span className="font-black text-sky-400">{d.originalRevenue}</span>
                                    </div>
                                    <div className="flex justify-between items-center gap-6">
                                        <span className="text-slate-400 font-semibold">Brüt Kâr:</span>
                                        <span className="font-black text-violet-400">{d.originalProfit}</span>
                                    </div>
                                </div>
                                {/* Tooltip Arrow */}
                                <div className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-3 h-3 bg-slate-800 border-b border-r border-slate-600 rotate-45"></div>
                            </div>
                        )}

                        {/* Custom Animated CSS Bars */}
                        <div className="flex items-end gap-1.5 sm:gap-2.5 w-full px-2 sm:px-3 h-full pb-[1px]">
                            {/* Revenue Bar */}
                            <div
                                className="w-1/2 bg-gradient-to-t from-sky-600 to-sky-400 rounded-t-[4px] relative"
                                style={{ height: `${Math.max((d.revenue / maxVal) * 100, 1)}%` }}
                            >
                                <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-10 transition-opacity rounded-t-[4px]"></div>
                            </div>

                            {/* Profit Bar */}
                            <div
                                className="w-1/2 bg-gradient-to-t from-violet-600 to-violet-400 rounded-t-[4px] relative"
                                style={{ height: `${Math.max((d.profit / maxVal) * 100, 1)}%` }}
                            >
                                <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-10 transition-opacity rounded-t-[4px]"></div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* X Axis Date Labels */}
            <div className="flex justify-around mt-3 relative z-10 border-t border-slate-700/50 pt-2">
                {chartData.map(d => (
                    <div key={`label-${d.id}`} className="w-16 sm:w-24 text-center">
                        <span className="text-[11px] sm:text-xs font-bold text-slate-400 group-hover:text-slate-200 transition-colors">
                            {d.name}
                        </span>
                    </div>
                ))}
            </div>
        </div>
    );
}

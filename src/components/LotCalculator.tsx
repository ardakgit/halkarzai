'use client';

import { useState, useMemo } from 'react';

export default function LotCalculator({ priceStr, lotCountStr }: { priceStr: string, lotCountStr: string }) {
    // Parse values from strings
    const totalLots = useMemo(() => {
        // Remove everything except digits
        const parsed = parseInt(String(lotCountStr).replace(/\D/g, ''), 10);
        return isNaN(parsed) ? 0 : parsed;
    }, [lotCountStr]);

    const price = useMemo(() => {
        // Convert "15,50 TL" -> "15.50"
        let clean = String(priceStr).toLowerCase().replace('tl', '').trim();
        clean = clean.replace(',', '.');
        const parsed = parseFloat(clean);
        return isNaN(parsed) ? 0 : parsed;
    }, [priceStr]);

    const [participants, setParticipants] = useState(1000000); // 1 M default

    if (!totalLots || !price) return null; // Can't calculate if data is missing

    const expectedLots = Math.floor(totalLots / participants);
    const requiredAmount = expectedLots * price;

    // Compound interest calculation for Tavan (+%10 each day)
    const calcProfit = (days: number) => {
        const finalValue = requiredAmount * Math.pow(1.1, days);
        return finalValue - requiredAmount;
    };

    return (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl relative overflow-hidden my-8 mt-12">
            {/* Decorative background gradients */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-violet-600/10 blur-[80px] rounded-full pointer-events-none"></div>
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-sky-500/10 blur-[80px] rounded-full pointer-events-none"></div>

            <div className="relative z-10">
                <div className="flex items-center justify-between mb-8 border-b border-slate-800/80 pb-4">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-violet-500/20 flex items-center justify-center text-violet-400 shadow-inner">
                            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
                        </div>
                        <div>
                            <h3 className="text-xl font-bold bg-gradient-to-r from-violet-300 to-sky-300 bg-clip-text text-transparent">İnteraktif Lot & Kâr Simülatörü</h3>
                            <p className="text-xs text-slate-500 font-medium tracking-wide">Dağıtılacak toplam lot üzerinden tahmini hesaplanır.</p>
                        </div>
                    </div>
                </div>

                {/* Slider Section */}
                <div className="mb-8">
                    <div className="flex justify-between items-end mb-4">
                        <label className="text-sm font-medium text-slate-400">Şu Anki Katılımcı Tahmini:</label>
                        <span className="text-2xl font-black text-violet-400 font-mono tracking-tight">{participants.toLocaleString('tr-TR')} <span className="text-sm font-semibold text-slate-500">KİŞİ</span></span>
                    </div>

                    <div className="relative w-full h-8 flex items-center">
                        <input
                            type="range"
                            min="500000"
                            max="2000000"
                            step="50000"
                            value={participants}
                            onChange={(e) => setParticipants(parseInt(e.target.value))}
                            className="w-full h-3 bg-slate-800 rounded-full appearance-none cursor-pointer border border-slate-700/50"
                            style={{
                                background: `linear-gradient(to right, #8b5cf6 0%, #38bdf8 ${(participants - 500000) / (2000000 - 500000) * 100}%, #1e293b ${(participants - 500000) / (2000000 - 500000) * 100}%, #1e293b 100%)`
                            }}
                        />
                        {/* Custom Slider Thumb Styles are defined via Tailwind arbitrary variants in globals or relies on browser defaults that look good with the track */}
                    </div>
                    <div className="flex justify-between text-xs text-slate-500 font-medium px-1 mt-1">
                        <span>500 Bin</span>
                        <span>2 Milyon+</span>
                    </div>
                </div>

                {/* Results Cards Grid */}
                <div className="grid grid-cols-2 gap-4 mb-8">
                    <div className="bg-slate-950/50 hover:bg-slate-950 transition-colors border border-slate-800 rounded-xl p-5 flex flex-col items-center justify-center text-center group">
                        <span className="text-[11px] text-slate-400 uppercase tracking-widest font-bold mb-3">Hesaba Düşecek Lot</span>
                        <div className="flex items-baseline gap-1.5">
                            <span className="text-4xl font-black text-sky-400 group-hover:scale-105 transition-transform">{expectedLots}</span>
                            <span className="text-sm font-bold text-sky-400/50">Adet</span>
                        </div>
                    </div>
                    <div className="bg-slate-950/50 hover:bg-slate-950 transition-colors border border-slate-800 rounded-xl p-5 flex flex-col items-center justify-center text-center group">
                        <span className="text-[11px] text-slate-400 uppercase tracking-widest font-bold mb-3">Gereken Minimum Tutar</span>
                        <div className="flex items-baseline gap-1.5">
                            <span className="text-4xl font-black text-emerald-400 group-hover:scale-105 transition-transform">{requiredAmount.toLocaleString('tr-TR', { minimumFractionDigits: 0, maximumFractionDigits: 0 })}</span>
                            <span className="text-sm font-bold text-emerald-400/50">TL</span>
                        </div>
                    </div>
                </div>

                {/* Tavan Simulator Table */}
                <div className="bg-slate-950/80 border border-slate-800/80 rounded-xl p-5 relative overflow-hidden">
                    <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-amber-400 to-rose-500"></div>

                    <h4 className="text-sm font-bold text-amber-500 mb-5 flex items-center gap-2 pl-2">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon></svg>
                        Tavan Serisi Simulasyonu (+%10)
                    </h4>

                    <div className="space-y-4 pl-2 pr-2">
                        <div className="flex justify-between items-center text-sm border-b border-white/5 pb-3">
                            <span className="text-slate-300 font-medium">1. Gün Tavan</span>
                            <div className="flex items-center gap-2">
                                <span className="text-emerald-400 font-bold bg-emerald-400/10 px-2 py-0.5 rounded text-xs">+{calcProfit(1).toLocaleString('tr-TR', { maximumFractionDigits: 0 })} ₺ Kâr</span>
                                <span className="text-slate-400 font-medium text-xs text-right">={(requiredAmount + calcProfit(1)).toLocaleString('tr-TR', { maximumFractionDigits: 0 })} ₺ <span className="text-[10px] text-slate-500 block">Ana Para + Kâr</span></span>
                            </div>
                        </div>
                        <div className="flex justify-between items-center text-sm border-b border-white/5 pb-3">
                            <span className="text-slate-300 font-medium">3. Gün Tavan</span>
                            <div className="flex items-center gap-2">
                                <span className="text-emerald-400 font-bold bg-emerald-400/10 px-2 py-0.5 rounded text-xs">+{calcProfit(3).toLocaleString('tr-TR', { maximumFractionDigits: 0 })} ₺ Kâr</span>
                                <span className="text-slate-400 font-medium text-xs text-right">={(requiredAmount + calcProfit(3)).toLocaleString('tr-TR', { maximumFractionDigits: 0 })} ₺ <span className="text-[10px] text-slate-500 block">Ana Para + Kâr</span></span>
                            </div>
                        </div>
                        <div className="flex justify-between items-center text-sm border-b border-white/5 pb-3">
                            <span className="text-slate-300 font-medium">5. Gün Tavan</span>
                            <div className="flex items-center gap-2">
                                <span className="text-emerald-400 font-bold bg-emerald-400/10 px-2 py-0.5 rounded text-xs">+{calcProfit(5).toLocaleString('tr-TR', { maximumFractionDigits: 0 })} ₺ Kâr</span>
                                <span className="text-slate-400 font-medium text-xs text-right">={(requiredAmount + calcProfit(5)).toLocaleString('tr-TR', { maximumFractionDigits: 0 })} ₺ <span className="text-[10px] text-slate-500 block">Ana Para + Kâr</span></span>
                            </div>
                        </div>
                        <div className="flex justify-between items-center text-sm pt-1">
                            <span className="text-slate-300 font-bold">7. Gün Tavan</span>
                            <div className="flex items-center gap-2">
                                <span className="text-emerald-400 font-black bg-emerald-400/20 px-2 py-0.5 rounded text-xs shadow-[0_0_10px_rgba(52,211,153,0.2)]">+{calcProfit(7).toLocaleString('tr-TR', { maximumFractionDigits: 0 })} ₺ Kâr</span>
                                <span className="text-slate-300 font-bold text-xs text-right">={(requiredAmount + calcProfit(7)).toLocaleString('tr-TR', { maximumFractionDigits: 0 })} ₺ <span className="text-[10px] text-slate-400 block font-normal">Ana Para + Kâr</span></span>
                            </div>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
}

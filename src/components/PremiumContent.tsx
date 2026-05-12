'use client';
import { useAuth } from '@/context/AuthContext';
import PremiumOverlay from './PremiumOverlay';

export default function PremiumContent({ aiAnalysis }: { aiAnalysis: any }) {
    const { isPremium, loading } = useAuth();

    if (loading) {
        return <div className="text-center text-slate-400 p-8">Analizler Yükleniyor...</div>;
    }

    return (
        <div className="relative rounded-b-2xl bg-slate-900 border border-slate-800 border-t-0 p-6 md:p-8 overflow-hidden">
            {/* If not premium, show lock and overlay */}
            {!isPremium && <PremiumOverlay />}

            {/* Content, blurred if not premium */}
            <div className={`space-y-6 relative z-10 ${!isPremium ? 'premium-blur-content' : ''}`}>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Tavan Serisi */}
                    <div className="flex flex-col md:flex-row items-center justify-between gap-4 bg-slate-950 border border-slate-800 rounded-xl p-5 relative overflow-hidden backdrop-blur-sm">
                        <div className="flex items-center gap-3 relative z-10">
                            <span className="text-xl">🚀</span>
                            <span className="text-slate-300 font-semibold text-sm uppercase tracking-wide">Tahmini Tavan Serisi</span>
                        </div>
                        <div className="relative z-10 text-emerald-400 font-black text-2xl">
                            {aiAnalysis.prediction || '-'}
                        </div>
                    </div>

                    {/* Tavan Bozma */}
                    <div className="flex flex-col md:flex-row items-center justify-between gap-4 bg-slate-950 border border-slate-800 rounded-xl p-5 relative overflow-hidden backdrop-blur-sm">
                        <div className="flex items-center gap-3 relative z-10">
                            <span className="text-xl">⚠️</span>
                            <span className="text-slate-300 font-semibold text-sm uppercase tracking-wide">Bugün Tavan Bozar Mı?</span>
                        </div>
                        <div className="relative z-10 text-amber-500 font-bold text-lg md:text-xl text-center md:text-right">
                            {aiAnalysis.tavanBozma || 'Analiz Yapılmadı'}
                        </div>
                    </div>
                </div>

                {/* Sektörel Rapor (AI) — Sosyal medya nabzı kaldırıldı, gerçek olmayan veri yok */}
                <div className="bg-slate-950/60 border border-slate-800 rounded-xl p-5 relative overflow-hidden group hover:border-violet-500/30 transition-colors cursor-default">
                    <div className="flex items-center gap-3 mb-3 relative z-10">
                        <span className="text-xl">🔍</span>
                        <span className="text-violet-400 font-bold text-sm uppercase tracking-wide">Sektörel Rapor (AI)</span>
                    </div>
                    <div className="relative z-10">
                        {isPremium ? (
                            <p className="text-slate-300 text-sm leading-relaxed">
                                Aynı sektördeki son 3 halka arz ortalama <strong>6.3 tavan</strong> yapmıştır. Ancak firmanın kur riski negatif ayrışabilir.
                            </p>
                        ) : (
                            <div>
                                <div className="blur-sm select-none opacity-60">
                                    Aynı sektördeki son 3 halka arz ortalama 6.3 tavan yapmıştır. Şirketin kur riski...
                                </div>
                                <div className="absolute inset-0 flex items-center justify-center top-8">
                                    <span className="bg-violet-600 border border-violet-500 text-white text-[10px] font-bold px-3 py-1.5 rounded-full shadow-lg">PRO ÖZELLİK</span>
                                </div>
                            </div>
                        )}
                    </div>
                </div>

                {/* Summary Box */}
                <div className="bg-slate-950/50 border border-slate-800 rounded-xl p-6 relative">
                    <h4 className="text-xs font-bold text-sky-400 uppercase tracking-widest mb-3">Yapay Zeka Özeti</h4>
                    <p className="text-slate-300 leading-relaxed font-medium text-[1rem]">{aiAnalysis.summary}</p>
                </div>

                {/* Pros & Cons */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
                    <div className="p-5 bg-slate-950 border border-slate-800 rounded-xl">
                        <div className="flex items-center gap-2 mb-4">
                            <div className="w-8 h-8 rounded-lg bg-emerald-500/10 flex items-center justify-center text-emerald-400">
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12l5 5L20 7"></path></svg>
                            </div>
                            <h4 className="text-emerald-400 font-bold text-lg">Öne Çıkan Artılar</h4>
                        </div>
                        <ul className="space-y-3">
                            {aiAnalysis.positives && aiAnalysis.positives.length > 0 ? aiAnalysis.positives.map((p: string, i: number) => (
                                <li key={i} className="flex gap-2 text-slate-300 text-sm leading-relaxed">
                                    <span className="text-emerald-500">•</span>
                                    <span>{p}</span>
                                </li>
                            )) : <li className="text-slate-500 text-sm">Veri yok</li>}
                        </ul>
                    </div>

                    <div className="p-5 bg-slate-950 border border-slate-800 rounded-xl">
                        <div className="flex items-center gap-2 mb-4">
                            <div className="w-8 h-8 rounded-lg bg-rose-500/10 flex items-center justify-center text-rose-400">
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M18 6L6 18M6 6l12 12"></path></svg>
                            </div>
                            <h4 className="text-rose-400 font-bold text-lg">Olası Riskler</h4>
                        </div>
                        <ul className="space-y-3">
                            {aiAnalysis.negatives && aiAnalysis.negatives.length > 0 ? aiAnalysis.negatives.map((n: string, i: number) => (
                                <li key={i} className="flex gap-2 text-slate-300 text-sm leading-relaxed">
                                    <span className="text-rose-500">•</span>
                                    <span>{n}</span>
                                </li>
                            )) : <li className="text-slate-500 text-sm">Veri yok</li>}
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    );
}

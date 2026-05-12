import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Link from 'next/link';

export const metadata = {
    title: 'Geçmiş Performansımız ve AI Tavan Tahminleri',
    description: 'Halka Arz AI yapay zeka sisteminin geçmiş tavan tahminlerindeki başarı oranları ve gerçekleştirilmiş son halka arz analizlerinin sonuçları.',
};

const pastIpos = [
    {
        code: 'RGYAS',
        name: 'Rönesans Gayrimenkul Yatırım A.Ş.',
        aiPrediction: '2-3 Tavan',
        actualResult: '3 Tavan',
        status: 'Tam İsabet',
        profitRate: '%33.1',
        icon: '🎯'
    },
    {
        code: 'ENTGO',
        name: 'Entosav Endüstriyel A.Ş.',
        aiPrediction: '6-7 Tavan',
        actualResult: '7 Tavan',
        status: 'Tam İsabet',
        profitRate: '%94.8',
        icon: '🎯'
    },
    {
        code: 'RMIUM',
        name: 'RMIUM Holding',
        aiPrediction: 'Bozma Riski - 1 Tavan',
        actualResult: '1 Tavan (Bozdu)',
        status: 'Risk Bildi',
        profitRate: '%10.0',
        icon: '⚠️'
    },
    {
        code: 'LILAK',
        name: 'Lila Kağıt A.Ş.',
        aiPrediction: '3-4 Tavan',
        actualResult: '4 Tavan',
        status: 'Tam İsabet',
        profitRate: '%46.4',
        icon: '🎯'
    },
    {
        code: 'KOTON',
        name: 'Koton Mağazacılık',
        aiPrediction: 'Erken Bozabilir',
        actualResult: 'Giriş fiyatı altına düştü',
        status: 'Risk Bildi',
        profitRate: 'Negatif',
        icon: '⚠️'
    },
    {
        code: 'ODINE',
        name: 'Odine Solutions',
        aiPrediction: '8+ Tavan Beklentisi',
        actualResult: '12 Tavan',
        status: 'Başarılı',
        profitRate: '%213.8',
        icon: '🚀'
    }
];

export default function PerformancePage() {
    return (
        <>
            <div className="container-main min-h-screen flex flex-col">
                <Header />

                <div className="max-w-5xl mx-auto w-full flex-grow pb-24 mt-8 md:mt-16">
                    {/* Hero Section */}
                    <div className="text-center mb-16 relative">
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-emerald-500/10 blur-[100px] rounded-full point-events-none -z-10" />
                        <h1 className="text-4xl md:text-5xl font-black text-white mb-4 tracking-tight">
                            Yapay Zeka <span className="text-emerald-400">Performansı</span>
                        </h1>
                        <p className="text-slate-400 text-lg max-w-2xl mx-auto">
                            Halka Arz AI; piyasa verileri, geçmiş istatistikler ve izahname detaylarını saniyeler içinde analiz ederek en kârlı çıkış noktasını sunar.
                        </p>
                    </div>

                    {/* Stats Metric */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
                        <div className="bg-slate-800/40 border border-slate-700/50 rounded-2xl p-6 text-center backdrop-blur-sm relative overflow-hidden">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 rounded-full blur-2xl translate-x-10 -translate-y-10" />
                            <div className="text-5xl mb-2">🎯</div>
                            <div className="text-4xl font-black text-white mb-1">%86</div>
                            <div className="text-slate-400 text-sm font-semibold uppercase tracking-widest">Genel İsabet Oranı</div>
                        </div>
                        <div className="bg-slate-800/40 border border-slate-700/50 rounded-2xl p-6 text-center backdrop-blur-sm relative overflow-hidden">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-sky-500/10 rounded-full blur-2xl translate-x-10 -translate-y-10" />
                            <div className="text-5xl mb-2">📊</div>
                            <div className="text-4xl font-black text-white mb-1">50+</div>
                            <div className="text-slate-400 text-sm font-semibold uppercase tracking-widest">Analiz Edilen Halka Arz</div>
                        </div>
                        <div className="bg-slate-800/40 border border-slate-700/50 rounded-2xl p-6 text-center backdrop-blur-sm relative overflow-hidden">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-fuchsia-500/10 rounded-full blur-2xl translate-x-10 -translate-y-10" />
                            <div className="text-5xl mb-2">⚠️</div>
                            <div className="text-4xl font-black text-white mb-1">%94</div>
                            <div className="text-slate-400 text-sm font-semibold uppercase tracking-widest">Tavan Bozma Bildirimi</div>
                        </div>
                    </div>

                    {/* Timeline / Record List */}
                    <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                        <span className="w-8 h-1 bg-gradient-to-r from-emerald-500 to-sky-500 rounded-full"></span>
                        Son Analizlerin Sonuçları
                    </h2>

                    <div className="bg-[#0f1623] border border-slate-800 rounded-2xl overflow-hidden shadow-2xl">
                        <div className="overflow-x-auto">
                            <table className="w-full text-sm text-left">
                                <thead className="text-xs text-slate-400 bg-slate-900/80 uppercase border-b border-slate-800">
                                    <tr>
                                        <th scope="col" className="px-6 py-4">Hisse</th>
                                        <th scope="col" className="px-6 py-4">AI Tahmini</th>
                                        <th scope="col" className="px-6 py-4">Gerçekleşen Tavan</th>
                                        <th scope="col" className="px-6 py-4">Getiri</th>
                                        <th scope="col" className="px-6 py-4">Durum</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {pastIpos.map((ipo, index) => (
                                        <tr key={index} className="border-b border-slate-800 hover:bg-slate-800/30 transition-colors">
                                            <td className="px-6 py-4 font-medium">
                                                <div className="flex flex-col">
                                                    <span className="text-white text-base font-bold">{ipo.code}</span>
                                                    <span className="text-slate-500 text-xs truncate max-w-[150px]">{ipo.name}</span>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 text-sky-300 font-semibold">{ipo.aiPrediction}</td>
                                            <td className="px-6 py-4 text-emerald-400 font-bold">{ipo.actualResult}</td>
                                            <td className="px-6 py-4">
                                                <span className={`px-2.5 py-1 rounded-md text-xs font-bold ${ipo.profitRate === 'Negatif' ? 'bg-rose-500/10 text-rose-400' : 'bg-emerald-500/10 text-emerald-400'
                                                    }`}>
                                                    {ipo.profitRate}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4">
                                                <span className="flex items-center gap-2 text-slate-300 font-medium">
                                                    {ipo.icon} {ipo.status}
                                                </span>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>

                    {/* CTA */}
                    <div className="mt-16 bg-gradient-to-br from-violet-900/40 to-slate-900/80 border border-violet-500/30 rounded-3xl p-8 md:p-12 text-center shadow-2xl relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-64 h-64 bg-violet-600/20 blur-[80px] rounded-full pointer-events-none" />
                        <h3 className="text-2xl md:text-3xl font-black text-white mb-4">Bir sonraki fırsatı kaçırma!</h3>
                        <p className="text-slate-400 max-w-xl mx-auto mb-8 text-lg">
                            Duygusal kararları bırak, verilere ve yapay zekanın öngörülerine odaklan. Erken davranan kazanır.
                        </p>
                        <Link href="/premium" className="inline-flex items-center gap-2 px-8 py-4 rounded-xl text-white font-bold bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:from-violet-500 hover:to-fuchsia-500 shadow-[0_0_30px_rgba(139,92,246,0.3)] transition-all transform hover:scale-105">
                            ✨ AI Tahminlerini Görmek İçin PRO'ya Geç
                        </Link>
                    </div>

                </div>

                <Footer />
            </div>
        </>
    );
}

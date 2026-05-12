'use client';

import { useState, useRef } from 'react';
import { db } from '@/lib/firebase';
import { collection, setDoc, doc, getDocs, deleteDoc } from 'firebase/firestore';
import { ipoData } from '@/data/ipo-data';

// ──────────────────────────────────────────────────────────
// Minimal shared input / textarea / select style helpers
// ──────────────────────────────────────────────────────────
const inp = "w-full bg-[#0d1117] border border-slate-700/60 rounded-lg px-3 py-2.5 text-slate-200 text-sm focus:outline-none focus:border-violet-500 transition-colors placeholder-slate-600";
const lbl = "block text-xs font-semibold text-slate-400 mb-1.5 uppercase tracking-wide";

function Field({ label, children }: { label: string; children: React.ReactNode }) {
    return (
        <div>
            <label className={lbl}>{label}</label>
            {children}
        </div>
    );
}

function Section({ title, accent, children }: { title: string; accent: string; children: React.ReactNode }) {
    return (
        <div className="bg-[#0f1623] border border-slate-800/70 rounded-xl overflow-hidden">
            <div className={`px-5 py-3 border-b border-slate-800/70 flex items-center gap-2.5`}>
                <div className={`w-1 h-4 rounded-full ${accent}`} />
                <h3 className="text-sm font-bold text-slate-300 uppercase tracking-wider">{title}</h3>
            </div>
            <div className="p-5 space-y-4">
                {children}
            </div>
        </div>
    );
}

export default function AdminPage() {
    const [activeTab, setActiveTab] = useState<'ai-analiz' | 'ipo-ekle' | 'liste' | 'duyuru' | 'sistem'>('ai-analiz');
    const [loading, setLoading] = useState(false);
    const [ipos, setIpos] = useState<any[]>([]);
    const [isEditing, setIsEditing] = useState(false);

    // ── Form alanları ──
    const [code, setCode] = useState('');
    const [name, setName] = useState('');
    const [price, setPrice] = useState('');
    const [status, setStatus] = useState('Aktif');
    const [market, setMarket] = useState('Yıldız Pazar');
    const [distribution, setDistribution] = useState('Bireysele Eşit Dağıtım');
    const [katilimEndeksi, setKatilimEndeksi] = useState('Uygun');
    const [leader, setLeader] = useState('');
    const [tags, setTags] = useState('');
    const [logoFile, setLogoFile] = useState('');
    const [offerDate, setOfferDate] = useState('');
    const [tradeDate, setTradeDate] = useState('');
    const [lotCount, setLotCount] = useState('');
    const [ipoShape, setIpoShape] = useState('');
    const [allocation, setAllocation] = useState('');
    const [fundUse, setFundUse] = useState('');
    const [priceStability, setPriceStability] = useState('');
    const [commitment, setCommitment] = useState('');
    const [companyCity, setCompanyCity] = useState('');
    const [companyYear, setCompanyYear] = useState('');
    const [companyAbout, setCompanyAbout] = useState('');
    const [finYear1, setFinYear1] = useState('2024');
    const [finRev1, setFinRev1] = useState('');
    const [finProf1, setFinProf1] = useState('');
    const [finYear2, setFinYear2] = useState('2023');
    const [finRev2, setFinRev2] = useState('');
    const [finProf2, setFinProf2] = useState('');
    const [finYear3, setFinYear3] = useState('2022');
    const [finRev3, setFinRev3] = useState('');
    const [finProf3, setFinProf3] = useState('');
    const [aiScore, setAiScore] = useState('');
    const [aiPrediction, setAiPrediction] = useState('');
    const [aiTavanBozma, setAiTavanBozma] = useState('');
    const [aiSummary, setAiSummary] = useState('');
    const [aiPositives, setAiPositives] = useState('');
    const [aiNegatives, setAiNegatives] = useState('');

    // ── Gemini AI ──
    const [aiFile, setAiFile] = useState<File | null>(null);
    const [aiText, setAiText] = useState('');
    const [aiLoading, setAiLoading] = useState(false);
    const [aiResult, setAiResult] = useState<any>(null);
    const [aiModel, setAiModel] = useState('');
    const [aiError, setAiError] = useState('');
    const [aiApplied, setAiApplied] = useState(false);
    const fileInputRef = useRef<HTMLInputElement>(null);

    // ── Duyuru ──
    const [bannerTitle, setBannerTitle] = useState('🔔 Yeni Halka Arz');
    const [bannerMsg, setBannerMsg] = useState('');

    // ──────────────────────────────────────────────────────────
    // Helpers
    // ──────────────────────────────────────────────────────────
    const fetchIpos = async () => {
        const snap = await getDocs(collection(db, 'ipos'));
        setIpos(snap.docs.map(d => ({ ...d.data(), id: d.id })));
    };

    const clearForm = () => {
        setCode(''); setName(''); setPrice(''); setStatus('Aktif');
        setMarket('Yıldız Pazar'); setDistribution('Bireysele Eşit Dağıtım');
        setKatilimEndeksi('Uygun'); setLeader(''); setTags(''); setLogoFile('');
        setOfferDate(''); setTradeDate(''); setLotCount('');
        setIpoShape(''); setAllocation(''); setFundUse('');
        setPriceStability(''); setCommitment('');
        setCompanyCity(''); setCompanyYear(''); setCompanyAbout('');
        setFinYear1('2024'); setFinRev1(''); setFinProf1('');
        setFinYear2('2023'); setFinRev2(''); setFinProf2('');
        setFinYear3('2022'); setFinRev3(''); setFinProf3('');
        setAiScore(''); setAiPrediction(''); setAiTavanBozma('');
        setAiSummary(''); setAiPositives(''); setAiNegatives('');
        setIsEditing(false);
    };

    const loadIpoForEdit = (ipo: any) => {
        setCode(ipo.code || ''); setName(ipo.name || ''); setPrice(ipo.price || '');
        setStatus(ipo.status || 'Aktif'); setMarket(ipo.market || 'Yıldız Pazar');
        setDistribution(ipo.distribution || 'Bireysele Eşit Dağıtım');
        setKatilimEndeksi(ipo.katilimEndeksi || 'Uygun'); setLeader(ipo.leader || '');
        setTags(ipo.tags?.join(', ') || ''); setLogoFile(ipo.logoFile || '');
        setOfferDate(ipo.offerDate || ''); setTradeDate(ipo.tradeDate || '');
        setLotCount(ipo.lotCount || '');
        setIpoShape(ipo.ipoShape?.join('\n') || '');
        setAllocation(ipo.allocation?.join('\n') || '');
        setFundUse(ipo.fundUse?.join('\n') || '');
        setPriceStability(ipo.priceStability || '');
        setCommitment(ipo.commitment?.join('\n') || '');
        setCompanyCity(ipo.companyInfo?.city || '');
        setCompanyYear(ipo.companyInfo?.date || '');
        setCompanyAbout(ipo.companyInfo?.about || '');
        if (ipo.financials?.length >= 3) {
            setFinYear1(ipo.financials[0].year || '2024'); setFinRev1(ipo.financials[0].revenue || ''); setFinProf1(ipo.financials[0].profit || '');
            setFinYear2(ipo.financials[1].year || '2023'); setFinRev2(ipo.financials[1].revenue || ''); setFinProf2(ipo.financials[1].profit || '');
            setFinYear3(ipo.financials[2].year || '2022'); setFinRev3(ipo.financials[2].revenue || ''); setFinProf3(ipo.financials[2].profit || '');
        }
        setAiScore(ipo.score ? String(ipo.score) : '');
        setAiPrediction(ipo.aiAnalysis?.prediction || '');
        setAiTavanBozma(ipo.aiAnalysis?.tavanBozma || '');
        setAiSummary(ipo.aiAnalysis?.summary || '');
        setAiPositives(ipo.aiAnalysis?.positives?.join('\n') || '');
        setAiNegatives(ipo.aiAnalysis?.negatives?.join('\n') || '');
        setIsEditing(true);
        setActiveTab('ipo-ekle');
    };

    // Apply Gemini result into form fields
    const applyAiResult = (data: any) => {
        const tb = data.temelBilgiler || {};
        const om = data.operasyonelMetrikler || {};
        const sb = data.sirketBilgileri || {};
        const fin = data.finansallar || [];
        const ai = data.aiAnaliz || {};

        if (tb.code) setCode(tb.code);
        if (tb.name) setName(tb.name);
        if (tb.price) setPrice(tb.price);
        if (tb.market) setMarket(tb.market);
        if (tb.distribution) setDistribution(tb.distribution);
        if (tb.katilimEndeksi) setKatilimEndeksi(tb.katilimEndeksi);
        if (tb.leader) setLeader(tb.leader);
        if (tb.tags?.length) setTags(tb.tags.join(', '));
        if (tb.logoFile) setLogoFile(tb.logoFile);

        if (om.offerDate) setOfferDate(om.offerDate);
        if (om.tradeDate) setTradeDate(om.tradeDate);
        if (om.lotCount) setLotCount(om.lotCount);
        if (om.ipoShape?.length) setIpoShape(om.ipoShape.join('\n'));
        if (om.allocation?.length) setAllocation(om.allocation.join('\n'));
        if (om.fundUse?.length) setFundUse(om.fundUse.join('\n'));
        if (om.priceStability) setPriceStability(om.priceStability);
        if (om.commitment?.length) setCommitment(om.commitment.join('\n'));

        if (sb.city) setCompanyCity(sb.city);
        if (sb.date) setCompanyYear(sb.date);
        if (sb.about) setCompanyAbout(sb.about);

        if (fin[0]) { setFinYear1(fin[0].year || '2024'); setFinRev1(fin[0].revenue || ''); setFinProf1(fin[0].profit || ''); }
        if (fin[1]) { setFinYear2(fin[1].year || '2023'); setFinRev2(fin[1].revenue || ''); setFinProf2(fin[1].profit || ''); }
        if (fin[2]) { setFinYear3(fin[2].year || '2022'); setFinRev3(fin[2].revenue || ''); setFinProf3(fin[2].profit || ''); }

        if (ai.score) setAiScore(String(ai.score));
        if (ai.prediction) setAiPrediction(ai.prediction);
        if (ai.tavanBozma) setAiTavanBozma(ai.tavanBozma);
        if (ai.summary) setAiSummary(ai.summary);
        if (ai.positives?.length) setAiPositives(ai.positives.join('\n'));
        if (ai.negatives?.length) setAiNegatives(ai.negatives.join('\n'));

        setAiApplied(true);
        setActiveTab('ipo-ekle');
    };

    // ──────────────────────────────────────────────────────────
    // Gemini analiz
    // ──────────────────────────────────────────────────────────
    const handleGeminiAnalyze = async () => {
        if (!aiFile && !aiText.trim()) {
            setAiError('Lütfen bir PDF yükleyin veya izahname metnini yapıştırın.');
            return;
        }
        setAiLoading(true);
        setAiError('');
        setAiResult(null);
        try {
            const form = new FormData();
            if (aiFile) form.append('file', aiFile);
            else form.append('text', aiText);

            const res = await fetch('/api/analyze-ipo', { method: 'POST', body: form });
            const json = await res.json();

            if (!res.ok || !json.success) {
                setAiError(json.error || 'Analiz başarısız.');
            } else {
                setAiResult(json.data);
                setAiModel(json.model || '');
            }
        } catch (e: any) {
            setAiError(e.message || 'Bağlantı hatası.');
        }
        setAiLoading(false);
    };

    // ──────────────────────────────────────────────────────────
    // IPO Save
    // ──────────────────────────────────────────────────────────
    const handleAddIpo = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        try {
            const data = {
                code, name, price, status, distribution,
                score: Number(aiScore),
                logoFile: logoFile || `${code}.jpg`,
                tags: tags.split(',').map(t => t.trim()).filter(Boolean),
                offerDate, lotCount, leader, market, tradeDate, katilimEndeksi,
                ipoShape: ipoShape.split('\n').filter(Boolean),
                fundUse: fundUse.split('\n').filter(Boolean),
                allocation: allocation.split('\n').filter(Boolean),
                financials: [
                    { year: finYear1, revenue: finRev1, profit: finProf1 },
                    { year: finYear2, revenue: finRev2, profit: finProf2 },
                    { year: finYear3, revenue: finRev3, profit: finProf3 },
                ],
                priceStability,
                commitment: commitment.split('\n').filter(Boolean),
                companyInfo: { city: companyCity, date: companyYear, about: companyAbout, activities: [], structure: '' },
                aiAnalysis: {
                    summary: aiSummary,
                    positives: aiPositives.split('\n').filter(Boolean),
                    negatives: aiNegatives.split('\n').filter(Boolean),
                    verdict: '',
                    prediction: aiPrediction,
                    tavanBozma: aiTavanBozma,
                },
            };
            await setDoc(doc(db, 'ipos', code), data);
            alert(isEditing ? 'Güncellendi!' : 'Eklendi!');
            clearForm();
        } catch (err: any) {
            alert('Hata: ' + err.message);
        }
        setLoading(false);
    };

    const handleDeleteIpo = async (ipoCode: string) => {
        if (!confirm(`${ipoCode} silinsin mi?`)) return;
        await deleteDoc(doc(db, 'ipos', ipoCode));
        fetchIpos();
    };

    const handleBannerSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        try {
            await setDoc(doc(db, 'settings', 'banner'), { title: bannerTitle, msg: bannerMsg });
            alert('Duyuru yayınlandı!');
        } catch (err: any) { alert('Hata: ' + err.message); }
        setLoading(false);
    };

    const seedDatabase = async () => {
        if (!confirm('Test verilerini yükle?')) return;
        setLoading(true);
        for (const ipo of ipoData) await setDoc(doc(db, 'ipos', ipo.code), ipo);
        alert('Yüklendi!');
        setLoading(false);
    };

    const clearDatabase = async () => {
        if (!confirm('TÜM VERİLER SİLİNECEK! Emin misin?')) return;
        setLoading(true);
        const snap = await getDocs(collection(db, 'ipos'));
        await Promise.all(snap.docs.map(d => deleteDoc(doc(db, 'ipos', d.id))));
        alert('Silindi!');
        setLoading(false);
    };

    // ──────────────────────────────────────────────────────────
    // Tab nav items
    // ──────────────────────────────────────────────────────────
    const tabs: { id: typeof activeTab; label: string; icon: string }[] = [
        { id: 'ai-analiz', label: 'AI Analiz', icon: '🤖' },
        { id: 'ipo-ekle', label: isEditing ? `Düzenle: ${code}` : 'Yeni Halka Arz', icon: '➕' },
        { id: 'liste', label: 'Mevcut IPO\'lar', icon: '📋' },
        { id: 'duyuru', label: 'Duyuru', icon: '📢' },
        { id: 'sistem', label: 'Sistem', icon: '⚙️' },
    ];

    return (
        <div className="min-h-screen bg-[#080d14] text-slate-200 pt-[40px]">
            {/* Sidebar nav */}
            <div className="flex">
                <aside className="w-52 h-[calc(100vh-40px)] bg-[#0a1020] border-r border-slate-800/60 pt-6 px-3 fixed top-[40px] left-0 z-10 overflow-y-auto">
                    <div className="px-2 mb-6">
                        <div className="text-xs font-bold text-slate-600 uppercase tracking-widest mb-1">Admin Panel</div>
                        <div className="text-lg font-black text-slate-200">HalkarzAI</div>
                    </div>
                    <nav className="space-y-1">
                        {tabs.map(t => (
                            <button
                                key={t.id}
                                onClick={() => { setActiveTab(t.id); if (t.id === 'liste') fetchIpos(); }}
                                className={`w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium transition-all flex items-center gap-2.5 ${activeTab === t.id
                                    ? 'bg-violet-500/15 text-violet-300 border border-violet-500/25'
                                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
                                    }`}
                            >
                                <span>{t.icon}</span>
                                <span className="truncate">{t.label}</span>
                            </button>
                        ))}
                    </nav>
                    {loading && (
                        <div className="mt-6 px-2">
                            <div className="flex items-center gap-2 text-xs text-violet-400">
                                <div className="w-3 h-3 rounded-full border-2 border-violet-400 border-t-transparent animate-spin" />
                                İşleniyor...
                            </div>
                        </div>
                    )}
                </aside>

                {/* Main content */}
                <main className="ml-52 flex-1 p-6 min-h-screen">

                    {/* ═══════ AI ANALİZ TAB ═══════ */}
                    {activeTab === 'ai-analiz' && (
                        <div className="max-w-3xl space-y-5">
                            <div>
                                <h1 className="text-xl font-bold text-slate-200 mb-1">🤖 Gemini AI — İzahname Analizi</h1>
                                <p className="text-sm text-slate-500">PDF izahname yükle → AI analiz etsin → Form otomatik dolsun</p>
                            </div>

                            {/* Upload area */}
                            <div className="bg-[#0f1623] border border-slate-800/70 rounded-xl p-5 space-y-4">
                                <div>
                                    <label className={lbl}>PDF İzahname Yükle</label>
                                    <div
                                        onClick={() => fileInputRef.current?.click()}
                                        className={`border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-colors ${aiFile
                                            ? 'border-violet-500/50 bg-violet-500/5'
                                            : 'border-slate-700/60 hover:border-slate-600'
                                            }`}
                                    >
                                        {aiFile ? (
                                            <div>
                                                <div className="text-2xl mb-2">📄</div>
                                                <div className="text-sm font-bold text-violet-300">{aiFile.name}</div>
                                                <div className="text-xs text-slate-500 mt-1">{(aiFile.size / 1024 / 1024).toFixed(2)} MB</div>
                                                <button
                                                    type="button"
                                                    onClick={e => { e.stopPropagation(); setAiFile(null); }}
                                                    className="mt-2 text-xs text-rose-400 hover:text-rose-300"
                                                >
                                                    Kaldır ×
                                                </button>
                                            </div>
                                        ) : (
                                            <div>
                                                <div className="text-3xl mb-2">📂</div>
                                                <div className="text-sm text-slate-400">Tıkla veya sürükle (PDF, max 20MB)</div>
                                            </div>
                                        )}
                                    </div>
                                    <input
                                        ref={fileInputRef}
                                        type="file"
                                        accept=".pdf"
                                        className="hidden"
                                        onChange={e => { setAiFile(e.target.files?.[0] || null); setAiText(''); }}
                                    />
                                </div>

                                <div className="flex items-center gap-3">
                                    <div className="flex-1 h-px bg-slate-800" />
                                    <span className="text-xs text-slate-500">veya</span>
                                    <div className="flex-1 h-px bg-slate-800" />
                                </div>

                                <div>
                                    <label className={lbl}>İzahname Metnini Yapıştır</label>
                                    <textarea
                                        value={aiText}
                                        onChange={e => { setAiText(e.target.value); setAiFile(null); }}
                                        rows={6}
                                        className={inp + ' resize-y'}
                                        placeholder="İzahname metnini buraya kopyala yapıştır..."
                                    />
                                </div>

                                {aiError && (
                                    <div className="bg-rose-500/10 border border-rose-500/20 rounded-lg px-4 py-3 text-rose-400 text-sm">
                                        ⚠️ {aiError}
                                    </div>
                                )}

                                <button
                                    onClick={handleGeminiAnalyze}
                                    disabled={aiLoading || (!aiFile && !aiText.trim())}
                                    className="w-full py-3 rounded-xl font-bold text-sm bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white shadow-lg shadow-violet-500/20 hover:from-violet-500 hover:to-fuchsia-500 transition-all active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                                >
                                    {aiLoading ? (
                                        <>
                                            <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                                            Analiz Ediliyor... (30-60 sn sürebilir)
                                        </>
                                    ) : '🤖 Gemini ile Analiz Et'}
                                </button>
                            </div>

                            {/* Result */}
                            {aiResult && (
                                <div className="bg-[#0f1623] border border-emerald-500/20 rounded-xl p-5 space-y-4">
                                    <div className="flex items-start justify-between gap-3">
                                        <div>
                                            <div className="text-sm font-bold text-emerald-400 mb-1">✅ Analiz Tamamlandı</div>
                                            <div className="text-xs text-slate-500">
                                                Sonuçları inceleyip forma aktar
                                                {aiModel && <span className="ml-2 bg-violet-500/15 text-violet-300 border border-violet-500/20 px-1.5 py-0.5 rounded text-[10px] font-mono">{aiModel}</span>}
                                            </div>
                                        </div>
                                        <button
                                            onClick={() => applyAiResult(aiResult)}
                                            className="flex-shrink-0 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm px-5 py-2.5 rounded-lg transition-all active:scale-95"
                                        >
                                            📋 Forma Aktar
                                        </button>
                                    </div>

                                    {/* Preview cards */}
                                    <div className="grid grid-cols-2 gap-3">
                                        {aiResult.temelBilgiler && (
                                            <div className="bg-slate-900/60 rounded-lg p-3">
                                                <div className="text-xs font-bold text-slate-400 mb-2 uppercase tracking-wide">Temel Bilgiler</div>
                                                <div className="text-sm font-black text-violet-300">{aiResult.temelBilgiler.code}</div>
                                                <div className="text-xs text-slate-400 mt-0.5">{aiResult.temelBilgiler.name}</div>
                                                <div className="text-xs text-emerald-400 mt-1 font-bold">{aiResult.temelBilgiler.price}</div>
                                            </div>
                                        )}
                                        {aiResult.aiAnaliz && (
                                            <div className="bg-slate-900/60 rounded-lg p-3">
                                                <div className="text-xs font-bold text-slate-400 mb-2 uppercase tracking-wide">AI Skoru</div>
                                                <div className="text-2xl font-black text-amber-400">{aiResult.aiAnaliz.score}<span className="text-sm text-slate-500">/10</span></div>
                                                <div className="text-xs text-violet-300 mt-1">{aiResult.aiAnaliz.prediction}</div>
                                                <div className="text-xs text-slate-400 mt-0.5">{aiResult.aiAnaliz.tavanBozma}</div>
                                            </div>
                                        )}
                                    </div>

                                    {aiResult.aiAnaliz?.summary && (
                                        <div className="bg-slate-900/40 rounded-lg p-3">
                                            <div className="text-xs font-bold text-slate-400 mb-1.5 uppercase tracking-wide">Özet</div>
                                            <p className="text-xs text-slate-300 leading-relaxed">{aiResult.aiAnaliz.summary}</p>
                                        </div>
                                    )}

                                    {(aiResult.aiAnaliz?.positives || aiResult.aiAnaliz?.negatives) && (
                                        <div className="grid grid-cols-2 gap-3">
                                            <div className="bg-emerald-900/10 border border-emerald-500/10 rounded-lg p-3">
                                                <div className="text-xs font-bold text-emerald-400 mb-2">✅ Pozitifler</div>
                                                {aiResult.aiAnaliz.positives?.slice(0, 3).map((p: string, i: number) => (
                                                    <div key={i} className="text-xs text-slate-300 mb-1">• {p}</div>
                                                ))}
                                            </div>
                                            <div className="bg-rose-900/10 border border-rose-500/10 rounded-lg p-3">
                                                <div className="text-xs font-bold text-rose-400 mb-2">⚠️ Riskler</div>
                                                {aiResult.aiAnaliz.negatives?.slice(0, 3).map((n: string, i: number) => (
                                                    <div key={i} className="text-xs text-slate-300 mb-1">• {n}</div>
                                                ))}
                                            </div>
                                        </div>
                                    )}

                                    {/* Raw JSON toggle */}
                                    <details className="text-xs">
                                        <summary className="cursor-pointer text-slate-500 hover:text-slate-300">Ham JSON görüntüle</summary>
                                        <pre className="mt-2 bg-black/40 rounded-lg p-3 text-slate-400 overflow-auto max-h-60 text-[11px]">
                                            {JSON.stringify(aiResult, null, 2)}
                                        </pre>
                                    </details>
                                </div>
                            )}

                            {aiApplied && (
                                <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-lg px-4 py-3 text-emerald-400 text-sm font-medium">
                                    ✅ Veriler forma aktarıldı! &quot;Yeni Halka Arz&quot; sekmesine geçip kontrol edip kaydet.
                                </div>
                            )}
                        </div>
                    )}

                    {/* ═══════ IPO EKLE/DÜZENLE TAB ═══════ */}
                    {activeTab === 'ipo-ekle' && (
                        <form className="max-w-4xl space-y-4" onSubmit={handleAddIpo}>
                            <div className="flex items-center justify-between mb-2">
                                <h1 className="text-xl font-bold text-slate-200">
                                    {isEditing ? `✏️ Düzenleniyor: ${code}` : '➕ Yeni Halka Arz Ekle'}
                                </h1>
                                {aiApplied && (
                                    <span className="text-xs bg-violet-500/15 text-violet-300 border border-violet-500/25 px-3 py-1 rounded-full">
                                        🤖 AI ile dolduruldu
                                    </span>
                                )}
                            </div>

                            {/* 1. Temel */}
                            <Section title="1. Temel Bilgiler" accent="bg-violet-500">
                                <div className="grid grid-cols-3 gap-3">
                                    <Field label="Borsa Kodu *">
                                        <input required value={code} onChange={e => setCode(e.target.value.toUpperCase())} className={inp + ' font-black tracking-widest'} placeholder="EMPAE" />
                                    </Field>
                                    <Field label="Şirket Unvanı *">
                                        <input required value={name} onChange={e => setName(e.target.value)} className={inp} placeholder="Örn: Empa Elektronik A.Ş." style={{ gridColumn: 'span 2' }} />
                                    </Field>
                                </div>
                                <div className="grid grid-cols-2 gap-3 col-span-3" style={{ display: 'grid' }}>
                                    <div className="grid grid-cols-2 gap-3">
                                        <Field label="Hisse Fiyatı *">
                                            <input required value={price} onChange={e => setPrice(e.target.value)} className={inp} placeholder="22.50 TL" />
                                        </Field>
                                        <Field label="Durum">
                                            <select value={status} onChange={e => setStatus(e.target.value)} className={inp}>
                                                <option value="Aktif">Aktif</option>
                                                <option value="Yaklaşan">Yaklaşan</option>
                                                <option value="Sonuçlanmış">Sonuçlanmış</option>
                                            </select>
                                        </Field>
                                        <Field label="Pazar">
                                            <select value={market} onChange={e => setMarket(e.target.value)} className={inp}>
                                                <option>Yıldız Pazar</option>
                                                <option>Ana Pazar</option>
                                                <option>Alt Pazar</option>
                                            </select>
                                        </Field>
                                        <Field label="Dağıtım">
                                            <select value={distribution} onChange={e => setDistribution(e.target.value)} className={inp}>
                                                <option>Bireysele Eşit Dağıtım</option>
                                                <option>Tamamı Eşit Dağıtım</option>
                                            </select>
                                        </Field>
                                        <Field label="Katılım Endeksi">
                                            <select value={katilimEndeksi} onChange={e => setKatilimEndeksi(e.target.value)} className={inp}>
                                                <option>Uygun</option>
                                                <option>Uygun Değil</option>
                                            </select>
                                        </Field>
                                        <Field label="Konsorsiyum Lideri">
                                            <input value={leader} onChange={e => setLeader(e.target.value)} className={inp} placeholder="Ziraat Yatırım" />
                                        </Field>
                                    </div>
                                    <div className="grid grid-cols-1 gap-3">
                                        <Field label="Etiketler (virgülle ayır)">
                                            <input value={tags} onChange={e => setTags(e.target.value)} className={inp} placeholder="tech, energy" />
                                        </Field>
                                        <Field label="Logo Dosya Adı">
                                            <input value={logoFile} onChange={e => setLogoFile(e.target.value)} className={inp} placeholder="EMPA.jpg" />
                                        </Field>
                                    </div>
                                </div>
                            </Section>

                            {/* 2. Operasyonel */}
                            <Section title="2. Operasyonel Metrikler" accent="bg-sky-500">
                                <div className="grid grid-cols-3 gap-3">
                                    <Field label="Talep Toplama Tarihi">
                                        <input value={offerDate} onChange={e => setOfferDate(e.target.value)} className={inp} placeholder="27-28 Şubat" />
                                    </Field>
                                    <Field label="İşlem Görme Tarihi">
                                        <input value={tradeDate} onChange={e => setTradeDate(e.target.value)} className={inp} placeholder="4 Mart" />
                                    </Field>
                                    <Field label="Toplam Lot">
                                        <input value={lotCount} onChange={e => setLotCount(e.target.value)} className={inp} placeholder="40.000.000 Lot" />
                                    </Field>
                                </div>
                                <div className="grid grid-cols-2 gap-3">
                                    <Field label="Halka Arz Şekli (satır satır)">
                                        <textarea value={ipoShape} onChange={e => setIpoShape(e.target.value)} rows={2} className={inp} placeholder="Sermaye Artırımı: 30M Lot&#10;Ortak Satışı: 10M Lot" />
                                    </Field>
                                    <Field label="Tahsisat Grupları (satır satır)">
                                        <textarea value={allocation} onChange={e => setAllocation(e.target.value)} rows={2} className={inp} placeholder="%70 Yurt İçi Bireysel" />
                                    </Field>
                                    <Field label="Fon Kullanım Yeri (satır satır)">
                                        <textarea value={fundUse} onChange={e => setFundUse(e.target.value)} rows={2} className={inp} placeholder="%40 İşletme Sermayesi" />
                                    </Field>
                                    <Field label="Fiyat İstikrarı & Taahhütler">
                                        <input value={priceStability} onChange={e => setPriceStability(e.target.value)} className={inp + ' mb-2'} placeholder="30 Gün" />
                                        <textarea value={commitment} onChange={e => setCommitment(e.target.value)} rows={1} className={inp} placeholder="Ortak 180 gün satmama taahhüdü" />
                                    </Field>
                                </div>
                            </Section>

                            {/* 3. Şirket & Finansal */}
                            <Section title="3. Şirket & Finansal" accent="bg-orange-500">
                                <div className="grid grid-cols-2 gap-3">
                                    <Field label="Kuruluş Yılı / Şehir">
                                        <div className="flex gap-2">
                                            <input value={companyYear} onChange={e => setCompanyYear(e.target.value)} className={inp} placeholder="1985" />
                                            <input value={companyCity} onChange={e => setCompanyCity(e.target.value)} className={inp} placeholder="İstanbul" />
                                        </div>
                                    </Field>
                                    <Field label="Şirket Hakkında">
                                        <textarea value={companyAbout} onChange={e => setCompanyAbout(e.target.value)} rows={2} className={inp} placeholder="Ne iş yapar, nasıl para kazanır?" />
                                    </Field>
                                </div>
                                {/* Finansal tablo */}
                                <div>
                                    <label className={lbl}>3 Yıllık Finansal Özet</label>
                                    <div className="bg-[#080d14] rounded-lg border border-slate-800/60 overflow-hidden">
                                        <table className="w-full text-xs">
                                            <thead>
                                                <tr className="border-b border-slate-800/60">
                                                    <th className="px-3 py-2 text-left text-slate-500 font-semibold w-20">Yıl</th>
                                                    <th className="px-3 py-2 text-left text-slate-500 font-semibold">Hasılat (Ciro)</th>
                                                    <th className="px-3 py-2 text-left text-slate-500 font-semibold">Net Kâr</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {[
                                                    [finYear1, setFinYear1, finRev1, setFinRev1, finProf1, setFinProf1],
                                                    [finYear2, setFinYear2, finRev2, setFinRev2, finProf2, setFinProf2],
                                                    [finYear3, setFinYear3, finRev3, setFinRev3, finProf3, setFinProf3],
                                                ].map(([yr, setYr, rv, setRv, pr, setPr], i) => (
                                                    <tr key={i} className="border-b border-slate-800/30">
                                                        <td className="px-2 py-1.5">
                                                            <input value={yr as string} onChange={e => (setYr as any)(e.target.value)} className="w-full bg-transparent text-slate-300 font-bold text-center focus:outline-none" />
                                                        </td>
                                                        <td className="px-2 py-1.5">
                                                            <input value={rv as string} onChange={e => (setRv as any)(e.target.value)} className="w-full bg-transparent text-slate-300 focus:outline-none" placeholder="1.5 Milyar TL" />
                                                        </td>
                                                        <td className="px-2 py-1.5">
                                                            <input value={pr as string} onChange={e => (setPr as any)(e.target.value)} className="w-full bg-transparent text-slate-300 focus:outline-none" placeholder="400 Milyon TL" />
                                                        </td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                </div>
                            </Section>

                            {/* 4. AI Analiz */}
                            <Section title="4. Yapay Zeka Yorumu & Skor" accent="bg-fuchsia-500">
                                <div className="grid grid-cols-3 gap-3">
                                    <Field label="AI Skoru (0-10)">
                                        <input value={aiScore} onChange={e => setAiScore(e.target.value)} type="number" min="0" max="10" step="0.1" className={inp + ' text-center font-black text-lg'} placeholder="7.5" />
                                    </Field>
                                    <Field label="Tavan Serisi Tahmini">
                                        <input value={aiPrediction} onChange={e => setAiPrediction(e.target.value)} className={inp} placeholder="6-8 Tavan" />
                                    </Field>
                                    <Field label="Tavan Bozma İhtimali">
                                        <input value={aiTavanBozma} onChange={e => setAiTavanBozma(e.target.value)} className={inp} placeholder="Düşük - Bozmaz" />
                                    </Field>
                                </div>
                                <Field label="AI Özet Metni">
                                    <textarea value={aiSummary} onChange={e => setAiSummary(e.target.value)} rows={4} className={inp} placeholder="Bireysel yatırımcıya yönelik analiz özeti..." />
                                </Field>
                                <div className="grid grid-cols-2 gap-3">
                                    <Field label="✅ Pozitif Yönler (satır satır)">
                                        <textarea value={aiPositives} onChange={e => setAiPositives(e.target.value)} rows={3} className={inp + ' border-emerald-500/20 focus:border-emerald-500/50'} placeholder="Güçlü büyüme potansiyeli&#10;Bireysele eşit dağıtım" />
                                    </Field>
                                    <Field label="⚠️ Riskler / Negatifler (satır satır)">
                                        <textarea value={aiNegatives} onChange={e => setAiNegatives(e.target.value)} rows={3} className={inp + ' border-rose-500/20 focus:border-rose-500/50'} placeholder="Ortak satışı yüksek&#10;Borç ödeme amaçlı" />
                                    </Field>
                                </div>
                            </Section>

                            {/* Actions */}
                            <div className="flex justify-end gap-3 pt-2">
                                <button type="button" onClick={clearForm} className="px-5 py-2.5 rounded-lg text-sm font-semibold text-slate-400 hover:bg-slate-800/50 transition-colors">
                                    Temizle
                                </button>
                                <button disabled={loading} type="submit" className="px-7 py-2.5 rounded-lg text-sm font-bold bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white shadow-lg shadow-violet-500/20 hover:from-violet-500 hover:to-fuchsia-500 transition-all active:scale-95 disabled:opacity-50">
                                    {loading ? 'Kaydediliyor...' : (isEditing ? '✨ Güncelle' : '✨ Kaydet & Ekle')}
                                </button>
                            </div>
                        </form>
                    )}

                    {/* ═══════ LİSTE TAB ═══════ */}
                    {activeTab === 'liste' && (
                        <div className="max-w-5xl">
                            <h1 className="text-xl font-bold text-slate-200 mb-5">📋 Mevcut Halka Arzlar</h1>
                            {ipos.length === 0 ? (
                                <div className="bg-[#0f1623] border border-slate-800/70 rounded-xl p-8 text-center text-slate-500 text-sm">
                                    Veri yok — &quot;Yükle&quot; butonuna basın
                                    <br />
                                    <button onClick={fetchIpos} className="mt-3 text-violet-400 hover:text-violet-300 text-sm font-semibold">Yenile</button>
                                </div>
                            ) : (
                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                                    {ipos.map(ipo => (
                                        <div key={ipo.id} className="bg-[#0f1623] border border-slate-800/60 rounded-xl p-4 flex flex-col">
                                            <div className="flex justify-between items-start mb-1">
                                                <span className="font-black text-slate-200">{ipo.code}</span>
                                                <span className={`text-xs px-2 py-0.5 rounded font-semibold ${ipo.status === 'Aktif' ? 'bg-emerald-500/10 text-emerald-400' :
                                                    ipo.status === 'Yaklaşan' ? 'bg-amber-500/10 text-amber-400' :
                                                        'bg-slate-700/50 text-slate-400'
                                                    }`}>{ipo.status}</span>
                                            </div>
                                            <p className="text-xs text-slate-500 mb-3 flex-1 line-clamp-1">{ipo.name}</p>
                                            <div className="flex gap-2">
                                                <button onClick={() => loadIpoForEdit(ipo)} className="flex-1 bg-violet-500/10 text-violet-400 hover:bg-violet-500/20 rounded-lg py-1.5 text-xs font-bold transition-colors">Düzenle</button>
                                                <button onClick={() => handleDeleteIpo(ipo.code)} className="flex-1 bg-rose-500/10 text-rose-400 hover:bg-rose-500/20 rounded-lg py-1.5 text-xs font-bold transition-colors">Sil</button>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    )}

                    {/* ═══════ DUYURU TAB ═══════ */}
                    {activeTab === 'duyuru' && (
                        <div className="max-w-xl">
                            <h1 className="text-xl font-bold text-slate-200 mb-5">📢 Duyuru Bandı</h1>
                            {/* Önizleme */}
                            <div className="bg-[#0f1623] border border-slate-800/70 rounded-xl overflow-hidden mb-4">
                                <div className="text-xs text-slate-500 px-4 py-2 border-b border-slate-800/60 uppercase tracking-widest font-bold">Önizleme</div>
                                <div className="px-4 py-3 flex items-center gap-2 text-sm" style={{ background: 'rgba(234,179,8,0.05)' }}>
                                    <span className="text-amber-400 font-bold">{bannerTitle}:</span>
                                    <span className="text-amber-300/70 font-bold underline">{bannerMsg || 'KOD'}</span>
                                    <span className="text-slate-600 text-xs ml-auto">→ /detay/{bannerMsg}</span>
                                </div>
                            </div>
                            <form onSubmit={handleBannerSubmit} className="bg-[#0f1623] border border-slate-800/70 rounded-xl p-5 space-y-4">
                                <Field label="Mesaj Tipi">
                                    <select value={bannerTitle} onChange={e => setBannerTitle(e.target.value)} className={inp}>
                                        <option value="🔔 Yeni Halka Arz">🔔 Yeni Halka Arz</option>
                                        <option value="⚡ Aktif Halka Arz">⚡ Aktif Halka Arz</option>
                                        <option value="⭐ Yıldız Halka Arz">⭐ Yıldız Halka Arz</option>
                                        <option value="🚨 Son Gün">🚨 Son Gün</option>
                                        <option value="🎯 Öne Çıkan">🎯 Öne Çıkan</option>
                                    </select>
                                </Field>
                                <Field label="Halka Arz Kodu">
                                    {ipos.length > 0 ? (
                                        <select value={bannerMsg} onChange={e => setBannerMsg(e.target.value)} className={inp}>
                                            <option value="">-- Seç --</option>
                                            {ipos.map(i => <option key={i.code} value={i.code}>{i.code} — {i.name?.split(' ')[0]}</option>)}
                                        </select>
                                    ) : (
                                        <div className="flex gap-2">
                                            <input value={bannerMsg} onChange={e => setBannerMsg(e.target.value)} className={inp} placeholder="Örn: NETCD" />
                                            <button type="button" onClick={fetchIpos} className="px-3 rounded-lg text-xs bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors">Listele</button>
                                        </div>
                                    )}
                                </Field>
                                <button type="submit" disabled={loading || !bannerMsg} className="w-full py-2.5 rounded-lg text-sm font-bold bg-emerald-600 hover:bg-emerald-500 text-white transition-colors disabled:opacity-40">
                                    {loading ? 'Kaydediliyor...' : '✓ Yayınla'}
                                </button>
                            </form>
                        </div>
                    )}

                    {/* ═══════ SİSTEM TAB ═══════ */}
                    {activeTab === 'sistem' && (
                        <div className="max-w-xl">
                            <h1 className="text-xl font-bold text-slate-200 mb-5">⚙️ Veritabanı Araçları</h1>
                            <div className="bg-[#0f1623] border border-slate-800/70 rounded-xl p-5 space-y-3">
                                <p className="text-sm text-slate-500">Test verilerini Firestore&apos;a aktar veya tüm veritabanını sıfırla.</p>
                                <button onClick={seedDatabase} disabled={loading} className="w-full py-2.5 rounded-lg text-sm font-bold bg-emerald-600/80 hover:bg-emerald-600 text-white transition-colors disabled:opacity-40">
                                    {loading ? 'İşleniyor...' : '📥 Test Verilerini Aktar (Seed)'}
                                </button>
                                <button onClick={clearDatabase} disabled={loading} className="w-full py-2.5 rounded-lg text-sm font-bold bg-rose-600/80 hover:bg-rose-600 text-white transition-colors disabled:opacity-40">
                                    {loading ? 'İşleniyor...' : '🗑️ Tüm Veritabanını Sıfırla'}
                                </button>
                            </div>
                        </div>
                    )}

                </main>
            </div>
        </div>
    );
}

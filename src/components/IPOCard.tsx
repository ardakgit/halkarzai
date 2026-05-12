'use client';

import Link from 'next/link';
import { IPO } from '@/data/ipo-data';
import FavoriteButton from './FavoriteButton';
import CountdownTimer from './CountdownTimer';
import { useAuth } from '@/context/AuthContext';

interface IPOCardProps {
    ipo: IPO;
    delay?: number;
}

export default function IPOCard({ ipo, delay = 0 }: IPOCardProps) {
    const { isPremium } = useAuth();

    let statusStyle: React.CSSProperties = {};
    if (ipo.status === 'Aktif') {
        statusStyle = { background: 'var(--status-active-bg)', color: 'var(--status-active-text)' };
    } else if (ipo.status === 'Yaklaşan') {
        statusStyle = { background: 'var(--status-coming-bg)', color: 'var(--status-coming-text)' };
    } else {
        statusStyle = { background: 'var(--status-ended-bg)', color: 'var(--status-ended-text)' };
    }

    // Normalize score: old data uses 0-100 scale, new data uses 0-10 scale
    const normalizedScore = ipo.score > 10 ? ipo.score / 10 : ipo.score;

    let scoreColor = 'var(--score-high)';
    if (normalizedScore < 7.5) scoreColor = 'var(--score-med)';
    if (normalizedScore < 5) scoreColor = 'var(--score-low)';

    const imgPath = `/Logolar/${ipo.logoFile}`;
    const isActive = ipo.status === 'Aktif';
    const isUpcoming = ipo.status === 'Yaklaşan';
    const isCompleted = ipo.status === 'Sonuçlanmış';
    const hasPrediction = !!ipo.aiAnalysis?.prediction;

    return (
        <Link href={`/detay/${ipo.code}`} prefetch={true} className="card group" style={{ animation: 'fadeIn 0.5s ease forwards', opacity: 0, animationDelay: `${delay}s` }}>
            {/* Yıldız Halka Arz Rozeti */}
            {ipo.isStar && (
                <div className="star-badge">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                    </svg>
                    Haftanın Yıldızı
                </div>
            )}

            <div className="card-top">
                <div className="company-logo-container">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                        src={imgPath}
                        alt={ipo.code}
                        className="w-full h-full object-contain"
                        onError={(e) => {
                            e.currentTarget.style.display = 'none';
                            e.currentTarget.parentElement!.innerHTML = `<div class="company-logo-placeholder">${ipo.code.substring(0, 2)}</div>`;
                        }}
                    />
                </div>
                <div className="card-main-info">
                    <div className="company-name" title={ipo.name}>{ipo.name}</div>
                    <div className="company-meta">
                        <span className="stock-code">#{ipo.code}</span>
                        <span style={{ opacity: 0.3 }}>|</span>
                        <span className="price-tag">{ipo.price}</span>
                    </div>
                </div>
            </div>

            {/* AI Puan */}
            <div className="ai-viz-section">
                <div className="ai-viz-header">
                    <span className="ai-label">AI Puanı</span>
                    <span className="ai-score-value" style={{ color: scoreColor }}>
                        {normalizedScore.toFixed(1)}<span style={{ fontSize: '0.85rem', opacity: 0.5 }}>/10</span>
                    </span>
                </div>
                <div className="progress-bar-bg">
                    <div
                        className="progress-bar-fill"
                        style={{ width: `${(normalizedScore / 10) * 100}%`, backgroundColor: scoreColor }}
                    ></div>
                </div>
            </div>

            {/* Sonuçlanmış: Gerçekleşen Tavan */}
            {isCompleted && ipo.actualTavanCount !== undefined && (
                <div className="success-row">
                    <span className="success-label">Gerçekleşen Tavan</span>
                    <span className="success-value">
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" /></svg>
                        {ipo.actualTavanCount} Tavan
                        {ipo.successRate !== undefined && (
                            <span style={{ opacity: 0.6, marginLeft: '4px' }}>(%{ipo.successRate} isabetli)</span>
                        )}
                    </span>
                </div>
            )}

            {/* Aktif / Yaklaşan: Tahmini Tavan + Countdown */}
            {(isActive || isUpcoming) && (
                <div className="prediction-row">
                    {isPremium && hasPrediction ? (
                        /* PRO: gerçek tahmini göster */
                        <div className="prediction-badge">
                            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" style={{ flexShrink: 0 }}><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" /></svg>
                            <span>Tahmin: <strong>{ipo.aiAnalysis!.prediction}</strong></span>
                        </div>
                    ) : (
                        /* Non-PRO: sadece kilit göster, değer gizli */
                        <div className="prediction-badge prediction-badge--locked">
                            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" style={{ flexShrink: 0 }}><rect x="3" y="11" width="18" height="11" rx="2" ry="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" /></svg>
                            <span>Tavan Tahmini</span>
                            <span className="prediction-lock">🔒 PRO</span>
                        </div>
                    )}
                    {/* Compact countdown — sadece aktif için */}
                    {isActive && (
                        <CountdownTimer targetDateStr={ipo.offerDate} compact />
                    )}
                </div>
            )}

            <div className="card-bottom flex justify-between items-center w-full">
                <div className="flex items-center gap-2">
                    <span className="status-badge" style={statusStyle}>{ipo.status}</span>
                    <div className="text-[10px] text-slate-500 font-medium">
                        {ipo.offerDate}
                    </div>
                </div>
                <div onClick={(e) => e.preventDefault()}>
                    <FavoriteButton ipoCode={ipo.code} />
                </div>
            </div>
        </Link>
    );
}

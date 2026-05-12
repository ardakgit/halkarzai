'use client';

import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import Link from 'next/link';

export default function PremiumOverlay() {
    const [isOpen, setIsOpen] = useState(false);
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    const modalContent = isOpen && mounted ? createPortal(
        <div className="premium-modal-overlay" style={{ display: 'flex' }} onClick={() => setIsOpen(false)}>
            <div
                className="premium-modal"
                onClick={(e) => e.stopPropagation()}
            >
                <button className="premium-modal-close" onClick={() => setIsOpen(false)}>✕</button>
                <div className="premium-modal-icon">
                    <svg viewBox="0 0 24 24" width="32" height="32" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"></path>
                    </svg>
                </div>
                <h2>Premium'a Geçin</h2>
                <p>Yapay zeka destekli detaylı analizlere, tavan serisi tahminlerine ve özel portföy önerilerine sınırsız erişim sağlayın.</p>
                <div style={{ marginTop: '20px' }}>
                    <Link href="/premium" className="premium-cta-btn" style={{ display: 'block', textDecoration: 'none' }}>
                        Planları İncele
                    </Link>
                </div>
            </div>
        </div>,
        document.body
    ) : null;

    return (
        <>
            <div
                className="premium-lock-overlay"
                style={{ borderRadius: '0 0 20px 20px' }}
                onClick={() => setIsOpen(true)}
            >
                <div className="premium-lock-icon">
                    <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
                        <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
                    </svg>
                </div>
                <div className="premium-lock-text">Bu İçeriği Sadece Premium Üyeler Görebilir</div>
                <div className="premium-lock-subtext">Detaylı AI analizi ve tavan tahminlerini açmak için tıklayın</div>
            </div>

            {modalContent}
        </>
    );
}

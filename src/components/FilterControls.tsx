'use client';

import { useState } from 'react';

interface FilterControlsProps {
    onSearch: (term: string) => void;
    onFilterChange: (filter: string) => void;
    onSortChange: (sort: string) => void;
    onToggleFavorites: (active: boolean) => void;
    showFavorites: boolean;
}

export default function FilterControls({ onSearch, onFilterChange, onSortChange, onToggleFavorites, showFavorites }: FilterControlsProps) {
    const [searchTerm, setSearchTerm] = useState('');

    const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
        const val = e.target.value;
        setSearchTerm(val);
        onSearch(val);
    };

    return (
        <div className="controls-wrapper">
            <div className="main-controls">
                <div className="search-box">
                    <svg className="search-icon" width="20" height="20" viewBox="0 0 24 24" fill="none"
                        stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <circle cx="11" cy="11" r="8"></circle>
                        <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                    </svg>
                    <input
                        type="text"
                        placeholder="Halka arz ara (Kod, Şirket Adı)..."
                        value={searchTerm}
                        onChange={handleSearch}
                    />
                </div>

                {/* Sub-Tabs / View Toggles */}
                <div className="flex bg-slate-900 border border-slate-700/50 p-1 rounded-xl w-full md:w-auto overflow-hidden">
                    <button
                        onClick={() => onToggleFavorites(false)}
                        className={`flex-1 md:flex-none px-4 py-2 text-sm font-bold rounded-lg transition-all ${!showFavorites ? 'bg-slate-800 text-sky-400 shadow-sm' : 'text-slate-500 hover:text-slate-300'}`}
                    >
                        Tüm Halka Arzlar
                    </button>
                    <button
                        onClick={() => onToggleFavorites(true)}
                        className={`flex-1 md:flex-none px-4 py-2 text-sm font-bold rounded-lg transition-all flex items-center justify-center gap-2 ${showFavorites ? 'bg-amber-500/10 text-amber-500 shadow-sm border border-amber-500/20' : 'text-slate-500 hover:text-amber-400/70'}`}
                    >
                        <svg width="14" height="14" viewBox="0 0 24 24" fill={showFavorites ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>
                        Portföyüm
                    </button>
                </div>

                <div className="filter-dropdowns">
                    <div className="select-wrapper filter-icon">
                        <select onChange={(e) => onFilterChange(e.target.value)}>
                            <option value="all">Filtrele (Tümü)</option>
                            <optgroup label="Durum">
                                <option value="Yaklaşan">Yaklaşan</option>
                                <option value="Aktif">Aktif</option>
                                <option value="Sonuçlanmış">Sonuçlanmış</option>
                            </optgroup>
                            <optgroup label="Özellikler">
                                <option value="ai_80">AI Puanı: 80+</option>
                                <option value="low_lot">Düşük Lot</option>
                                <option value="high_demand">Yüksek Talep</option>
                                <option value="short_term">Kısa Vade</option>
                            </optgroup>
                        </select>
                    </div>

                    <div className="select-wrapper sort-icon">
                        <select onChange={(e) => onSortChange(e.target.value)}>
                            <option value="score_desc">En Yüksek AI Skoru</option>
                            <option value="score_asc">En Düşük AI Skoru</option>
                            <option value="name_asc">İsim (A-Z)</option>
                            <option value="name_desc">İsim (Z-A)</option>
                        </select>
                    </div>
                </div>
            </div>
        </div>
    );
}

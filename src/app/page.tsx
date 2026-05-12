'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import FilterControls from '@/components/FilterControls';
import IPOCard from '@/components/IPOCard';
import { db } from '@/lib/firebase';
import { collection, getDocs, doc, getDoc } from 'firebase/firestore';
import { useAuth } from '@/context/AuthContext';
import type { IPO } from '@/data/ipo-data';

export default function Home() {
  const { favorites, isPremium } = useAuth();
  const [showFavoritesOnly, setShowFavoritesOnly] = useState(false);
  const [filter, setFilter] = useState('all');
  const [sort, setSort] = useState('score_desc');
  const [search, setSearch] = useState('');
  const [ipos, setIpos] = useState<IPO[]>([]);
  const [loading, setLoading] = useState(true);
  const [banner, setBanner] = useState<{ title: string; msg: string } | null>(null);

  useEffect(() => {
    const fetchIpos = async () => {
      try {
        const cachedIpos = sessionStorage.getItem('ipos_cache');
        const cacheTime = sessionStorage.getItem('ipos_cache_time');
        if (cachedIpos && cacheTime && (Date.now() - parseInt(cacheTime)) < 300000) {
          setIpos(JSON.parse(cachedIpos));
          setLoading(false);
          return;
        }

        const querySnapshot = await getDocs(collection(db, "ipos"));
        const data: IPO[] = [];
        querySnapshot.forEach((doc) => {
          data.push({ id: doc.id, ...doc.data() } as IPO);
        });

        sessionStorage.setItem('ipos_cache', JSON.stringify(data));
        sessionStorage.setItem('ipos_cache_time', Date.now().toString());

        setIpos(data);
      } catch (err) {
        console.error("Error fetching IPOs:", err);
      } finally {
        setLoading(false);
      }
    };

    const fetchBanner = async () => {
      try {
        const cachedBanner = sessionStorage.getItem('banner_cache');
        const cacheTime = sessionStorage.getItem('banner_cache_time');

        if (cachedBanner && cacheTime && (Date.now() - parseInt(cacheTime)) < 60000) {
          setBanner(JSON.parse(cachedBanner));
          return;
        }

        const bRef = await getDoc(doc(db, "settings", "banner"));
        if (bRef.exists()) {
          sessionStorage.setItem('banner_cache', JSON.stringify(bRef.data()));
          sessionStorage.setItem('banner_cache_time', Date.now().toString());
          setBanner(bRef.data() as { title: string; msg: string });
        }
      } catch (err) {
        console.error("Error fetching banner:", err);
      }
    };

    fetchIpos();
    fetchBanner();
  }, []);

  // Otomatik Yıldız Halka Arz: En yüksek puanlı aktif/yaklaşan IPO
  const starIpo = ipos
    .filter(i => i.status === 'Aktif' || i.status === 'Yaklaşan')
    .sort((a, b) => {
      const sa = a.score > 10 ? a.score / 10 : a.score;
      const sb = b.score > 10 ? b.score / 10 : b.score;
      return sb - sa;
    })[0];

  // Filtering Logic
  let filteredData = [...ipos];

  if (search) {
    const lowerSearch = search.toLowerCase();
    filteredData = filteredData.filter(item =>
      item.name.toLowerCase().includes(lowerSearch) ||
      item.code.toLowerCase().includes(lowerSearch)
    );
  }

  if (showFavoritesOnly) {
    filteredData = filteredData.filter(item => favorites.includes(item.code));
  }

  if (filter !== 'all') {
    if (['Yaklaşan', 'Aktif', 'Sonuçlanmış'].includes(filter)) {
      filteredData = filteredData.filter(item => item.status === filter);
    } else {
      if (filter === 'ai_80') {
        filteredData = filteredData.filter(item => {
          const s = item.score > 10 ? item.score / 10 : item.score;
          return s >= 8;
        });
      } else {
        filteredData = filteredData.filter(item => item.tags && item.tags.includes(filter));
      }
    }
  }

  // Sort: yıldız IPO en başta (otomatik), sonra skora göre
  if (sort === 'score_desc') {
    filteredData.sort((a, b) => {
      const sa = a.score > 10 ? a.score / 10 : a.score;
      const sb = b.score > 10 ? b.score / 10 : b.score;
      const aIsStar = starIpo && a.code === starIpo.code;
      const bIsStar = starIpo && b.code === starIpo.code;
      if (aIsStar && !bIsStar) return -1;
      if (!aIsStar && bIsStar) return 1;
      return sb - sa;
    });
  } else if (sort === 'score_asc') {
    filteredData.sort((a, b) => {
      const sa = a.score > 10 ? a.score / 10 : a.score;
      const sb = b.score > 10 ? b.score / 10 : b.score;
      return sa - sb;
    });
  } else if (sort === 'name_asc') {
    filteredData.sort((a, b) => a.name.localeCompare(b.name));
  } else if (sort === 'name_desc') {
    filteredData.sort((a, b) => b.name.localeCompare(a.name));
  }

  const handleSearch = (val: string) => setSearch(val);
  const handleFilter = (val: string) => setFilter(val);
  const handleSort = (val: string) => setSort(val);

  const targetIPO = ipos.find(i => i.code === "NETCD") || ipos[0];

  return (
    <>
      {/* Dinamik Duyuru Bandı */}
      <div className="dashboard-bar">
        {banner ? (
          /* Admin'in belirlediği özel duyuru */
          <div className="dash-item highlight">
            🔔 {banner.title}:{' '}
            <Link
              href={`/detay/${banner.msg}`}
              className="font-bold hover:underline cursor-pointer"
              style={{ color: 'inherit' }}
            >
              {banner.msg}
            </Link>
          </div>
        ) : (
          /* Aktif IPO'ları dinamik olarak göster */
          <div className="flex items-center gap-0 overflow-hidden w-full">
            {!loading && ipos.filter(i => i.status === 'Aktif' || (i.status === 'Yaklaşan' && starIpo?.code === i.code)).length > 0 ? (
              ipos
                .filter(i => i.status === 'Aktif' || (i.status === 'Yaklaşan' && starIpo?.code === i.code))
                .slice(0, 4)
                .map((ipo, idx) => (
                  <div key={ipo.code} className={`dash-item ${starIpo?.code === ipo.code ? 'highlight' : ''}`} style={{ borderRight: '1px solid rgba(255,255,255,0.06)' }}>
                    {starIpo?.code === ipo.code ? '⭐' : '🔔'}{' '}
                    {ipo.status === 'Aktif' ? 'Aktif:' : 'Yaklaşan:'}{' '}
                    <Link
                      href={`/detay/${ipo.code}`}
                      className="font-bold hover:underline cursor-pointer ml-1"
                      style={{ color: 'inherit' }}
                    >
                      {ipo.name.split(' ')[0]} #{ipo.code}
                    </Link>
                    {idx < 3 && <span className="ml-3 opacity-20">|</span>}
                  </div>
                ))
            ) : (
              <div className="dash-item highlight">
                🔔 Halka Arz AI&apos;ya Hoş Geldiniz — Yapay Zeka Destekli Yatırım Platformu
              </div>
            )}
          </div>
        )}
      </div>

      <div className="container-main">
        <Header />

        <FilterControls
          onSearch={handleSearch}
          onFilterChange={handleFilter}
          onSortChange={handleSort}
          showFavorites={showFavoritesOnly}
          onToggleFavorites={setShowFavoritesOnly}
        />

        {/* Premium CTA Bandı — IPO listesinden hemen önce, premium olmayan kullanıcılara */}
        {!loading && !isPremium && (
          <div className="mb-6 rounded-2xl overflow-hidden relative" style={{
            background: 'linear-gradient(135deg, rgba(109,40,217,0.15) 0%, rgba(15,23,42,0.9) 60%, rgba(109,40,217,0.08) 100%)',
            border: '1px solid rgba(139, 92, 246, 0.3)',
          }}>
            {/* Decorative glow */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-px bg-gradient-to-r from-transparent via-violet-400 to-transparent opacity-60" />
            <div className="p-4 md:p-5 flex flex-col md:flex-row items-center gap-4">
              <div className="flex items-center gap-3 flex-1">
                <span className="text-2xl flex-shrink-0">🤖</span>
                <div>
                  <div className="text-slate-100 font-bold text-sm md:text-base">
                    AI Tavan Tahmini & Detaylı Analizi Görmek İster misin?
                  </div>
                  <div className="text-slate-400 text-xs md:text-sm mt-0.5">
                    Tavan serisi tahmini, tavan bozma ihtimali ve yapay zeka yorumlarına erişmek için Premium'a geç.
                  </div>
                </div>
              </div>
              <div className="flex gap-2 flex-shrink-0">
                <Link
                  href="/premium"
                  className="inline-flex items-center gap-2 font-bold text-sm px-5 py-2.5 rounded-xl transition-all"
                  style={{
                    background: 'linear-gradient(135deg, #7c3aed, #6d28d9)',
                    color: 'white',
                    boxShadow: '0 8px 20px rgba(124, 58, 237, 0.35)',
                  }}
                >
                  ✨ Premium&apos;a Geç
                </Link>
                <Link
                  href="/premium"
                  className="inline-flex items-center gap-1 font-semibold text-xs text-slate-400 hover:text-slate-200 px-3 py-2.5 rounded-xl border border-slate-700 hover:border-slate-500 transition-all"
                >
                  Planları Gör →
                </Link>
              </div>
            </div>
          </div>
        )}

        <div className="card-grid" id="ipo-list">
          {/* SEO H2 */}
          <h2 className="sr-only">2026 Halka Arz Takvimi ve Yapay Zeka Analiz Listesi</h2>
          {loading ? (
            <div className="text-center text-slate-400 py-10 w-full col-span-full font-semibold">
              Yükleniyor...
            </div>
          ) : filteredData.length > 0 ? (
            filteredData.map((ipo, index) => (
              <IPOCard
                key={ipo.code}
                ipo={{ ...ipo, isStar: starIpo?.code === ipo.code }}
                delay={index * 0.05}
              />
            ))
          ) : (
            <div className="no-results">Aradığınız kriterlere uygun halka arz bulunamadı.</div>
          )}
        </div>

        <Footer />
      </div>
    </>
  );
}

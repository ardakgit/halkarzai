export default function Footer() {
    return (
        <footer className="border-t border-slate-800 pt-8 pb-12 mt-12 bg-slate-950/80 mx-2 md:mx-0 px-4 rounded-xl border">
            <div className="max-w-5xl mx-auto flex flex-col items-center justify-center gap-4 text-center">
                {/* Telegram Bot Tanıtımı */}
                <div className="w-full bg-gradient-to-r from-slate-900 to-blue-950/30 border border-blue-500/20 rounded-2xl p-6 mb-4">
                    <div className="flex flex-col md:flex-row items-center gap-6 max-w-3xl mx-auto">
                        <div className="flex-shrink-0">
                            <div className="w-16 h-16 rounded-2xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center">
                                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8l-1.68 7.93c-.13.58-.47.72-.94.45l-2.6-1.92-1.25 1.21c-.14.14-.26.26-.53.26l.19-2.68 4.87-4.4c.21-.19-.05-.29-.32-.1L7.54 14.9l-2.56-.8c-.56-.17-.57-.56.12-.83l9.98-3.85c.46-.17.87.11.56.38z" fill="#38bdf8" />
                                </svg>
                            </div>
                        </div>
                        <div className="flex-1 text-left">
                            <div className="text-sm font-bold text-blue-400 uppercase tracking-wide mb-1">🤖 Telegram Bot Hizmeti</div>
                            <div className="text-slate-200 font-bold text-lg mb-2">Her Yeni Halka Arza Anında Ulaşın</div>
                            <div className="text-slate-400 text-sm leading-relaxed">
                                Borsa gruplarınız için özel Telegram botu kuruyoruz. Yeni halka arz açıklandığında otomatik bildirim, AI skoru ve tavan tahmini anında Telegram&apos;ınıza gelir. <strong className="text-slate-300">Oldukça uygun ücretle</strong> kendi grubunuza entegre edilir.
                            </div>
                        </div>
                        <div className="flex-shrink-0">
                            <a
                                href="https://t.me/halkarzai"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 bg-blue-500/10 hover:bg-blue-500/20 border border-blue-500/30 hover:border-blue-400/50 text-blue-400 hover:text-blue-300 font-bold px-5 py-3 rounded-xl transition-all text-sm whitespace-nowrap"
                            >
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8l-1.68 7.93c-.13.58-.47.72-.94.45l-2.6-1.92-1.25 1.21c-.14.14-.26.26-.53.26l.19-2.68 4.87-4.4c.21-.19-.05-.29-.32-.1L7.54 14.9l-2.56-.8c-.56-.17-.57-.56.12-.83l9.98-3.85c.46-.17.87.11.56.38z" /></svg>
                                Telegram&apos;dan İletişime Geç
                            </a>
                        </div>
                    </div>
                </div>

                <div className="text-slate-400 font-bold text-lg mb-2">Yasal Uyarı (SPK)</div>
                <p className="text-slate-500 text-xs md:text-sm leading-relaxed max-w-4xl text-justify md:text-center">
                    Burada yer alan yatırım bilgi, yorum ve tavsiyeleri yatırım danışmanlığı kapsamında değildir. Yatırım danışmanlığı hizmeti; aracı kurumlar, portföy yönetim şirketleri, mevduat kabul etmeyen bankalar ile müşteri arasında imzalanacak yatırım danışmanlığı sözleşmesi çerçevesinde sunulmaktadır. Burada yer alan yorum ve tavsiyeler ile yapay zeka analizleri, yorum ve tavsiyede bulunanların kişisel görüşlerine ve algoritmik verilere dayanmaktadır.
                </p>
                <p className="text-slate-500 text-xs md:text-sm leading-relaxed max-w-4xl text-justify md:text-center font-bold">
                    Bu platformdaki yapay zeka tarafından üretilen &quot;Puanlar&quot;, &quot;Tavan Serisi Tahminleri&quot; ve &quot;Tavan Bozma İhtimali&quot; analizleri tamamen öngörüsel olup, kesinlik arz etmez ve yatırım kararı almak için yeterli bir temel oluşturmaz. (YTD)
                </p>
                <div className="h-px w-full bg-slate-800/50 my-2"></div>
                <p className="text-slate-600 font-medium tracking-wide">© 2026 Halka Arz AI - Tüm Hakları Saklıdır.</p>
            </div>
        </footer>
    );
}

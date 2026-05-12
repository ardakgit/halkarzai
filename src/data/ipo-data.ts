export interface Financial {
    year: string;
    revenue: string;
    profit: string;
}

export interface CompanyInfo {
    city: string;
    date: string;
    about: string;
    activities: string[];
    structure: string;
}

export interface AIAnalysis {
    summary: string;
    positives: string[];
    negatives: string[];
    verdict: string;
    prediction: string;
    tavanBozma?: string;
}

export interface IPO {
    id?: string; // Firestore doc ID (opsiyonel)
    code: string;
    name: string;
    price: string;
    status: string;
    distribution: string;
    score: number; // 0-10 scale
    logoFile: string;
    tags: string[];
    offerDate: string;
    lotCount: string;
    leader: string;
    market: string;
    tradeDate: string;
    isStar?: boolean; // Yıldız Halka Arz (override için, yoksa otomatik hesaplanır)
    actualTavanCount?: number; // Gerçekleşen tavan sayısı (sonuçlanmış için)
    successRate?: number; // AI tahmin başarı yüzdesi (0-100)
    katilimEndeksi?: string;
    ipoShape?: string[];
    fundUse?: string[];
    allocation?: string[];
    financials?: Financial[];
    priceStability?: string;
    commitment?: string[];
    companyInfo: CompanyInfo;
    aiAnalysis: AIAnalysis;
}

export const ipoData: IPO[] = [
    {
        "code": "EMPAE",
        "name": "Empa Elektronik San. ve Tic. A.Ş.",
        "price": "22.00 TL",
        "status": "Yaklaşan",
        "distribution": "Bireysele Eşit",
        "score": 8.5,
        "isStar": true,
        "logoFile": "EMPA.jpg",
        "tags": ["high_demand", "short_term"],
        "offerDate": "27-28 Şubat",
        "lotCount": "40.000.000 Lot",
        "leader": "Garanti Yatırım",
        "market": "Yıldız Pazar",
        "tradeDate": "4 Mart",
        "katilimEndeksi": "Uygun",
        "ipoShape": [
            "Sermaye Artırımı: 240.000.000 Lot",
            "Ortak Satışı: 40.000.000 Lot"
        ],
        "fundUse": [
            "%40 İşletme Sermayesi",
            "%30 Yatırım Harcamaları",
            "%30 Finansal Borç Ödemesi"
        ],
        "allocation": [
            "28.000.000 Lot (%70) Yurt İçi Bireysel",
            "12.000.000 Lot (%30) Yurt İçi Kurumsal"
        ],
        "financials": [
            { "year": "2024", "revenue": "4.2 Milyar TL", "profit": "1.1 Milyar TL" },
            { "year": "2023", "revenue": "2.8 Milyar TL", "profit": "850 Milyon TL" },
            { "year": "2022", "revenue": "1.5 Milyar TL", "profit": "400 Milyon TL" }
        ],
        "priceStability": "30 Gün (Brüt Halka Arz Gelirinin %20'si ile)",
        "commitment": [
            "1 Yıl İhraççıSatış Yapmama",
            "1 Yıl Ortak Satış Yapmama"
        ],
        "companyInfo": {
            "city": "İstanbul",
            "date": "1985",
            "about": "Empa Elektronik, 1985 yılından bu yana elektronik komponent dağıtımı ve tasarım desteği konusunda Türkiye'nin lider firmalarından biridir.",
            "activities": [
                "Yarı İletkenler: Dünyanın önde gelen üreticilerinin distribütörlüğü.",
                "Gömülü Sistemler: Endüstriyel PC ve ekran çözümleri.",
                "IoT ve Bağlantı: Nesnelerin interneti için modül ve sensörler."
            ],
            "structure": "Empa, teknoloji dünyasındaki en son yenilikleri Türk sanayisine kazandırmayı misyon edinmiş, mühendislik kökenli bir organizasyondur."
        },
        "aiAnalysis": {
            "summary": "Empa Elektronik, köklü geçmişi ve teknoloji sektöründeki stratejik konumu ile dikkat çekiyor. Yarı iletken krizinin global etkilerine rağmen güçlü stok yönetimi ve tasarım odaklı katma değerli distribütörlük modeli, marjlarını korumasını sağlıyor.",
            "positives": [
                "40 yıla yaklaşan sektör tecrübesi ve güçlü tedarikçi ağı.",
                "Sadece ürün satışı değil, tasarım desteği ile müşteri bağımlılığı yaratması.",
                "Döviz bazlı gelir yapısı ile kur riskine karşı doğal koruma."
            ],
            "negatives": [
                "Global çip tedarik zincirindeki aksamalara karşı hassasiyet.",
                "Stok maliyetlerinin finansman yükü oluşturabilmesi."
            ],
            "verdict": "Uzun vadeli teknoloji portföyleri için makul bir seçenek.",
            "prediction": "6-8 Tavan"
        }
    },
    {
        "code": "ATATR",
        "name": "Ata Turizm İşletmecilik Taşımacılık Madencilik Kuyumculuk San. ve Dış Ticaret A.Ş.",
        "price": "11.20 TL",
        "status": "Aktif",
        "distribution": "Tamamı Eşit",
        "score": 6.2,
        "logoFile": "ATATR.png",
        "tags": ["long_term"],
        "offerDate": "20-21-22 Şubat",
        "lotCount": "25.000.000 Lot",
        "leader": "A1 Capital",
        "market": "Ana Pazar",
        "tradeDate": "27 Şubat",
        "katilimEndeksi": "Uygun Değil",
        "ipoShape": [
            "Sermaye Artırımı: 20.000.000 Lot",
            "Ortak Satışı: 5.000.000 Lot"
        ],
        "fundUse": [
            "%80-90 Kiracı sıfatıyla sürdürdüğü taşınmazların satın alımı",
            "%10 Otel ve restoranların renovasyonu",
            "%5-10 İşletme sermayesi"
        ],
        "allocation": [
            "20.000.000 Lot (%80) Yurt İçi Bireysel",
            "5.000.000 Lot (%20) Yurt İçi Kurumsal"
        ],
        "financials": [
            { "year": "2024", "revenue": "1.8 Milyar TL", "profit": "350 Milyon TL" },
            { "year": "2023", "revenue": "1.2 Milyar TL", "profit": "210 Milyon TL" },
            { "year": "2022", "revenue": "800 Milyon TL", "profit": "120 Milyon TL" }
        ],
        "priceStability": "Planlanmamaktadır.",
        "commitment": [
            "1 Yıl İhraççı Satış Yapmama",
            "6 Ay Ortak Satış Yapmama"
        ],
        "companyInfo": {
            "city": "İstanbul",
            "date": "14.06.2002",
            "about": "Ata Turizm, 1971 yılından bu yana turizm sektöründe köklü bir geçmişe sahip olan Dorak Holding bünyesinde faaliyet gösteren bir iştiraktir. 2002 yılında limited şirket olarak kurulan ve 2015 yılında anonim şirket yapısına geçen kuruluş, Dorak Holding'in güncel olarak yönettiği 21 bağlı ortaklık yatırımı arasında yer almaktadır.",
            "activities": [
                "Turizm ve Ağırlama: Profesyonel otel ve restoran işletmeciliği faaliyetleri ile hizmet sektöründe yer almaktadır.",
                "Havacılık: Havacılık operasyonları kapsamında sektörel çözümler geliştirmekte ve lojistik süreçleri yönetmektedir.",
                "Madencilik ve Kuyumculuk: Maden sahalarının işletilmesi ve kuyumculuk alanındaki ticari faaliyetleri ile grubun endüstriyel ve ticari portföyüne katkı sağlamaktadır."
            ],
            "structure": "Dorak Holding'in 2011 yılında holdingleşme süreciyle birlikte kurumsal kimliğini pekiştiren Ata Turizm, grubun genişleyen yatırım stratejileri doğrultusunda büyümesini sürdürmektedir. Şirket, holdingin turizmden gayrimenkule uzanan geniş ekosistemi içerisinde; operasyonel verimlilik ve çok sektörlü uzmanlık prensibiyle faaliyetlerini yürütmektedir."
        },
        "aiAnalysis": {
            "summary": "Ata Turizm, Dorak Holding'in güçlü ekosisteminden beslenen, çeşitlendirilmiş bir gelir yapısına sahip. Özellikle turizm ve havacılık gibi döviz getirisi yüksek sektörlerdeki varlığı pozitif. Ancak fon kullanım yerinin büyük oranda (%80-90) taşınmaz alımına ayrılması, büyümeden ziyade varlık konsolidasyonuna işaret ediyor.",
            "positives": [
                "Dorak Holding güvencesi ve sinerjisi.",
                "Döviz kazandırıcı faaliyetlerin (turizm, havacılık) ağırlığı.",
                "Çeşitlendirilmiş sektörel risk (Madencilik, Gıda, Turizm)."
            ],
            "negatives": [
                "Fonun büyük kısmının işletme sermayesi veya yeni yatırımlar yerine gayrimenkul alımına gitmesi.",
                "Katılım endeksine uygun olmaması (Hassas yatırımcılar için).",
                "Turizm sektörünün mevsimsellik ve jeopolitik riskleri."
            ],
            "verdict": "Orta risk / Orta getiri profili. Gayrimenkul odaklı büyüme hikayesi.",
            "prediction": "3-4 Tavan"
        }
    },
    {
        "code": "BESTE",
        "name": "Best Brands Grup Enerji Yatırım A.Ş.",
        "price": "14.70 TL",
        "status": "Yaklaşan",
        "distribution": "Bireysele Eşit",
        "score": 7.8,
        "logoFile": "BESTE.jpg",
        "tags": ["low_lot"],
        "offerDate": "25-26 Şubat",
        "lotCount": "12.500.000 Lot",
        "leader": "Info Yatırım",
        "market": "Ana Pazar",
        "tradeDate": "3 Mart",
        "katilimEndeksi": "Uygun",
        "ipoShape": ["Tamamı Sermaye Artırımı"],
        "fundUse": ["%100 Yeni Enerji Santrali Yatırımları"],
        "allocation": ["Tamamı Eşit Dağıtım"],
        "financials": [
            { "year": "2024", "revenue": "950 Milyon TL", "profit": "320 Milyon TL" },
            { "year": "2023", "revenue": "600 Milyon TL", "profit": "180 Milyon TL" }
        ],
        "priceStability": "15 Gün",
        "commitment": ["1 Yıl Satış Yapmama Taahhüdü"],
        "companyInfo": {
            "city": "Ankara",
            "date": "2010",
            "about": "Best Brands Grup, yenilenebilir enerji sektöründe faaliyet gösteren ve portföyünde çeşitli enerji santralleri bulunduran bir yatırım holdingidir.",
            "activities": ["Güneş Enerjisi Santralleri", "Rüzgar Enerjisi Projeleri"],
            "structure": "Holding yapısı altında 5 farklı enerji şirketi barındırmaktadır."
        },
        "aiAnalysis": {
            "summary": "Yenilenebilir enerji trendinden pozitif etkilenen bir yapı. Düşük lot sayısı ile tahta hareketliliği yüksek olabilir.",
            "positives": ["Sektörel büyüme potansiyeli", "Düşük lot (kıtlık faktörü)"],
            "negatives": ["Düzenleyici kurum riskleri", "Enerji fiyatlarındaki dalgalanmalar"],
            "verdict": "Kısa vadeli al-sat fırsatları sunabilir.",
            "prediction": "5-7 Tavan"
        }
    },
    {
        "code": "AKHAN",
        "name": "Akhan Un Fabrikası ve Tarım Ürünleri Gıda Sanayi Tic. A.Ş.",
        "price": "21.50 TL",
        "status": "Sonuçlanmış",
        "distribution": "Tamamı Eşit",
        "score": 9.2,
        "actualTavanCount": 5,
        "successRate": 85,
        "logoFile": "AKHANUN.jpg",
        "tags": ["high_demand", "ai_80"],
        "offerDate": "10-11 Şubat",
        "lotCount": "60.000.000 Lot",
        "leader": "Ziraat Yatırım",
        "market": "Yıldız Pazar",
        "tradeDate": "15 Şubat",
        "katilimEndeksi": "Uygun",
        "ipoShape": ["Sermaye Artırımı: 50m Lot", "Ortak Satışı: 10m Lot"],
        "fundUse": ["%60 Kapasite Artışı", "%40 İşletme Sermayesi"],
        "allocation": ["%70 Bireysel", "%30 Kurumsal"],
        "financials": [
            { "year": "2023", "revenue": "5.5 Milyar TL", "profit": "1.5 Milyar TL" },
            { "year": "2022", "revenue": "3.2 Milyar TL", "profit": "800 Milyon TL" }
        ],
        "priceStability": "30 Gün",
        "commitment": ["1 Yıl İhraççı", "1 Yıl Ortak"],
        "companyInfo": {
            "city": "Konya",
            "date": "2005",
            "about": "Akhan Un, Türkiye'nin önde gelen un üreticilerinden biri olup, modern tesislerinde yüksek kaliteli buğday unu üretimi yapmaktadır.",
            "activities": ["Un Üretimi", "Lisanslı Depoculuk", "Tarım Ürünleri Ticareti"],
            "structure": "Aile şirketi yapısından kurumsal bir yapıya geçiş sürecini tamamlamıştır."
        },
        "aiAnalysis": {
            "summary": "Gıda güvenliği ve tarımın önemi artarken, Akhan Un defansif bir yatırım aracı olarak öne çıkıyor. Yüksek talep görmesi muhtemel.",
            "positives": ["Temel ihtiyaç maddesi üretimi", "İhracat kapasitesi"],
            "negatives": ["Hammadde fiyatlarındaki volatilite", "Düşük kar marjları"],
            "verdict": "Portföy çeşitlendirmesi için güvenli liman.",
            "prediction": "4-5 Tavan"
        }
    },
    {
        "code": "NETCD",
        "name": "Netcad Yazılım A.Ş.",
        "price": "46.00 TL",
        "status": "Aktif",
        "distribution": "Bireysele Eşit",
        "score": 8.8,
        "logoFile": "NETCD-2.jpg",
        "tags": ["ai_80", "tech"],
        "offerDate": "21-22-23 Şubat",
        "lotCount": "50.000.000 Lot",
        "leader": "Ak Yatırım",
        "market": "Yıldız Pazar",
        "tradeDate": "28 Şubat",
        "katilimEndeksi": "Uygun",
        "ipoShape": [
            "Sermaye Artırımı: 40.000.000 Lot",
            "Ortak Satışı: 10.000.000 Lot"
        ],
        "fundUse": [
            "%50 Ar-Ge ve Teknoloji Yatırımları",
            "%30 Global Büyüme",
            "%20 İşletme Sermayesi"
        ],
        "allocation": [
            "35.000.000 Lot (%70) Yurt İçi Bireysel",
            "15.000.000 Lot (%30) Yurt İçi Kurumsal"
        ],
        "financials": [
            { "year": "2024", "revenue": "2.4 Milyar TL", "profit": "1.1 Milyar TL" },
            { "year": "2023", "revenue": "1.7 Milyar TL", "profit": "852.8 Milyon TL" },
            { "year": "2022", "revenue": "950 Milyon TL", "profit": "400 Milyon TL" }
        ],
        "priceStability": "30 Gün. Brüt halka arz gelirinin %10'u.",
        "commitment": [
            "1 Yıl İhraççı Satış Yapmama",
            "1 Yıl Ortak Satış Yapmama"
        ],
        "companyInfo": {
            "city": "Ankara",
            "date": "1997",
            "about": "Netcad, 30 yılı aşkın süredir geliştirdiği yazılım çözümleri ile Türkiye'nin coğrafi bilgi sistemleri (CBS) ve mühendislik yazılımları alanındaki lider şirketidir.",
            "activities": [
                "Mühendislik Yazılımları: Harita, inşaat ve planlama sektörü için CAD çözümleri.",
                "CBS Çözümleri: Belediyeler ve kamu kurumları için coğrafi bilgi sistemleri.",
                "Dijital Dönüşüm: Akıllı şehir uygulamaları."
            ],
            "structure": "Yüzde yüz yerli sermaye ile kurulmuş, Ar-Ge merkezi statüsünde bir teknoloji şirketidir."
        },
        "aiAnalysis": {
            "summary": "Netcad, Türkiye'nin 'de facto' standart haline gelmiş mühendislik yazılımı. Yüksek giriş bariyerine sahip bir pazarda lider olması ve SaaS dönüşümü potansiyeli çok güçlü.",
            "positives": [
                "Rakipsiz pazar payı ve marka bilinirliği.",
                "Yüksek kar marjları ve ölçeklenebilir iş modeli.",
                "Yurt dışı açılım potansiyeli."
            ],
            "negatives": [
                "Kamusal projelere olan bağımlılık.",
                "Yetenekli personel kaybı riski (Sektör geneli)."
            ],
            "verdict": "AI Skoru en yüksek şirketlerden biri. Uzun vade biriktirilebilir.",
            "prediction": "8-10 Tavan"
        }
    },
    {
        "code": "UCAYM",
        "name": "Üçay Mühendislik Enerji ve İklimlendirme Teknolojileri A.Ş.",
        "price": "18.00 TL",
        "status": "Yaklaşan",
        "distribution": "Tamamı Eşit",
        "score": 7.0,
        "logoFile": "UCAYM.jpg",
        "tags": ["energy"],
        "offerDate": "28-29 Şubat",
        "lotCount": "35.000.000 Lot",
        "leader": "Halk Yatırım",
        "market": "Ana Pazar",
        "tradeDate": "5 Mart",
        "companyInfo": {
            "city": "İstanbul",
            "date": "2012",
            "about": "Üçay Mühendislik, enerji verimliliği ve iklimlendirme sistemleri üzerine uzmanlaşmış bir mühendislik firmasıdır.",
            "activities": ["Mekanik Tesisat", "Doğalgaz Sistemleri"],
            "structure": "Türkiye genelinde 50'den fazla şubesi bulunan geniş bir organizasyon."
        },
        "aiAnalysis": {
            "summary": "Enerji verimliliği projeleriyle büyüme potansiyeli taşıyor. Taahhüt işlerindeki karlılık takibi önemli.",
            "positives": ["Yaygın şube ağı", "Marka bilinirliği"],
            "negatives": ["İnşaat sektöründeki yavaşlamadan etkilenme riski"],
            "verdict": "Nötr.",
            "prediction": "3-4 Tavan"
        }
    },
    {
        "code": "FRMPL",
        "name": "Formül Plastik ve Metal Sanayi A.Ş.",
        "price": "30.24 TL",
        "status": "Aktif",
        "distribution": "Bireysele Eşit",
        "score": 6.5,
        "logoFile": "FRMPL.jpg",
        "tags": ["industry"],
        "offerDate": "19-20 Şubat",
        "lotCount": "22.000.000 Lot",
        "leader": "Tacirler Yatırım",
        "market": "Ana Pazar",
        "tradeDate": "24 Şubat",
        "companyInfo": {
            "city": "İstanbul",
            "date": "1990",
            "about": "Formül Plastik, plastik boru ve ek parçaları üretimi konusunda sektörün öncü firmalarından biridir ofisi.",
            "activities": ["Altyapı Boruları", "Üstyapı Boruları"],
            "structure": "İhracat odaklı üretim yapan sanayi kuruluşu."
        },
        "aiAnalysis": {
            "summary": "İhracat odaklı yapısı ile döviz geliri sağlaması avantaj. Sanayi şirketi olarak istikrarlı bir profil çiziyor.",
            "positives": ["Üretim kapasitesi", "Global satış ağları"],
            "negatives": ["Petrol fiyatlarına (hammadde) duyarlılık"],
            "verdict": "Sanayi portföyleri için uygun.",
            "prediction": "4-6 Tavan"
        }
    },
    {
        "code": "ZGYO",
        "name": "Z Gayrimenkul Yatırım Ortaklığı A.Ş.",
        "price": "9.77 TL",
        "status": "Sonuçlanmış",
        "distribution": "Tamamı Eşit",
        "score": 5.5,
        "actualTavanCount": 3,
        "successRate": 72,
        "logoFile": "ZGYO.jpg",
        "tags": ["real_estate"],
        "offerDate": "5-6 Şubat",
        "lotCount": "100.000.000 Lot",
        "leader": "Vakıf Yatırım",
        "market": "Yıldız Pazar",
        "tradeDate": "11 Şubat",
        "companyInfo": {
            "city": "İstanbul",
            "date": "2008",
            "about": "Z GYO, nitelikli gayrimenkul projeleri geliştiren ve yöneten bir gayrimenkul yatırım ortaklığıdır.",
            "activities": ["Konut Projeleri", "Ticari Gayrimenkul Kiralama"],
            "structure": "Ziraat Bankası iştiraki olarak faaliyetlerine başlamıştır."
        },
        "aiAnalysis": {
            "summary": "GYO sektöründeki iskontolu işlem görme trendinden etkilenebilir. Ancak Ziraat güvencesi önemli bir artı.",
            "positives": ["Güçlü ortaklık yapısı", "Düzenli kira gelirleri"],
            "negatives": ["Faiz oranlarındaki yükselişin GYO'lara negatif etkisi"],
            "verdict": "Uzun vadeli temettü beklentisi ile değerlendirilebilir.",
            "prediction": "2-3 Tavan"
        }
    }
];

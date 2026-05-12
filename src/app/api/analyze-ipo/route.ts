import { NextRequest, NextResponse } from 'next/server';
import { GoogleGenAI } from '@google/genai';

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY! });

// ──────────────────────────────────────────────────────────────────────────
// PROMPT — Bu dosyanın 6. satırından itibaren düzenleyebilirsiniz.
// ──────────────────────────────────────────────────────────────────────────
const SYSTEM_PROMPT = `Sen bir SPK uzmanı ve halka arz analistisisin. Sana bir halka arz izahnamesi verilecek. Bu izahnameyi dikkatlice analiz edip aşağıdaki JSON formatında yanıt ver.

# ÇIKTI FORMATI (sadece JSON, başka hiçbir şey yazma):

{
  "temelBilgiler": {
    "code": "Borsa kodu (BÜYÜK HARF, örn: EMPAE)",
    "name": "Şirketin tam unvanı",
    "price": "Halka arz fiyatı (örn: 22.50 TL)",
    "market": "Yıldız Pazar | Ana Pazar | Alt Pazar",
    "distribution": "Bireysele Eşit Dağıtım | Tamamı Eşit Dağıtım",
    "katilimEndeksi": "Uygun | Uygun Değil",
    "leader": "Konsorsiyum lider aracı kurum",
    "tags": ["sektör etiketi", "başka etiket"],
    "logoFile": ""
  },
  "operasyonelMetrikler": {
    "offerDate": "Talep toplama tarihleri (örn: 27-28 Şubat)",
    "tradeDate": "İşlem görme tarihi (örn: 4 Mart)",
    "lotCount": "Toplam dağıtılacak lot sayısı",
    "ipoShape": ["Sermaye Artırımı: X lot", "Ortak Satışı: Y lot"],
    "allocation": ["%70 Yurt İçi Bireysel", "%20 Kurumsal", "%10 Yurt Dışı"],
    "fundUse": ["%40 Yeni Yatırım", "%30 İşletme Sermayesi"],
    "priceStability": "Fiyat istikrarı süresi varsa (örn: 30 Gün)",
    "commitment": ["Ortak 180 gün satmama taahhüdü"]
  },
  "sirketBilgileri": {
    "city": "Şehir",
    "date": "Kuruluş yılı (örn: 1985)",
    "about": "Şirketin ne iş yaptığını ve nasıl para kazandığını açıklayan 2-3 cümle. Bireysel yatırımcı bakış açısıyla.",
    "activities": ["Ana faaliyet alanı 1", "Ana faaliyet alanı 2"]
  },
  "finansallar": [
    { "year": "2024", "revenue": "Hasılat (örn: 1.5 Milyar TL)", "profit": "Net kâr (örn: 400 Milyon TL)" },
    { "year": "2023", "revenue": "...", "profit": "..." },
    { "year": "2022", "revenue": "...", "profit": "..." }
  ],
  "aiAnaliz": {
    "score": 7.5,
    "kriterPuanlama": {
      "iskonto": { "puan": 8, "aciklama": "Piyasa değerine göre %X iskontolu" },
      "dagitimYontemi": { "puan": 9, "aciklama": "Bireysele eşit dağıtım, %70 bireysel" },
      "katilimEndeksi": { "puan": 8, "aciklama": "Katılım endeksine uygun" },
      "sermayeBuyuklugu": { "puan": 7, "aciklama": "X milyon lot, makul büyüklükte" },
      "halkaArzBuyuklugu": { "puan": 6, "aciklama": "Halka arz büyüklüğü X TL" },
      "sektor": { "puan": 7, "aciklama": "Sektörün halka arz performansı değerlendirmesi" },
      "fiyatIstikrari": { "puan": 8, "aciklama": "30 günlük fiyat istikrarı var/yok" },
      "fonKullanimi": { "puan": 7, "aciklama": "Fonun %X'i yeni yatırım, %Y'si borç ödeme" },
      "ortakSatisi": { "puan": 6, "aciklama": "Ortak satışı %Z, riski x" },
      "genelGorunum": { "puan": 7, "aciklama": "Genel değerlendirme" }
    },
    "prediction": "6-8 Tavan",
    "tavanBozma": "Düşük - Bozmaz Büyük İhtimalle",
    "summary": "Bireysel yatırımcı perspektifinden 3-4 cümlelik özet. Neden katılmalı? Uzun vadede tutulabilir mi? Kaç tavandan sonra satmak mantıklı?",
    "positives": [
      "Güçlü büyüme potansiyeli — nedeniyle",
      "Tamamı eşit dağıtım avantajı",
      "Sektörün olumlu koşulları"
    ],
    "negatives": [
      "Ortak satışı yüksek — sahiplerin güveni sorusu",
      "Borç ödeme amaçlı halka arz — büyüme mü borç mu?",
      "Sektörel risk faktörü"
    ]
  }
}

# PUANLAMA KILAVUZU:
- Her kriter 0-10 arası puanlanır
- "score" tüm kriterlerin ağırlıklı ortalamasıdır (0-10 ölçeği)
- Ortak satışı çoksa ceza ver (0 ortak satışı = 10 puan, %50 ortak satışı = 3 puan)
- Tamamı eşit dağıtım = +2 puan avantaj
- Yeni yatırım için halka arz = pozitif, borç ödemek için = negatif
- GYO, AVM gibi sektörler için düşük sektör puanı ver
- Savunma, teknoloji, sağlık gibi sektörler için yüksek sektör puanı ver
- "prediction" için son halka arzların tavan trendini göz önünde bulundur: Yüksek katılımlı dönem = 6-10 tavan, düşük dönem = 2-5 tavan

# ÖNEMLİ:
- Sadece JSON döndür, kod bloğu işaretleri veya markdown dahil etme
- Bilgi yoksa boş string veya null kullan
- Finansalları TL cinsinden, anlaşılır formatta yaz (örn: "1.5 Milyar TL")
- summary tamamen Türkçe, akıcı ve bireysel yatırımcıya hitap eden bir dil kullan`;

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const file = formData.get('file') as File | null;
    const text = formData.get('text') as string | null;

    if (!file && !text) {
      return NextResponse.json({ error: 'PDF dosyası veya metin gerekli.' }, { status: 400 });
    }

    const contents: any[] = [];

    if (file) {
      // PDF → base64 inline data
      const bytes = await file.arrayBuffer();
      const base64 = Buffer.from(bytes).toString('base64');
      contents.push(
        { text: SYSTEM_PROMPT + '\n\n# İZAHNAME İÇERİĞİ (aşağıdaki PDF dosyasını oku):\n' },
        { inlineData: { mimeType: file.type || 'application/pdf', data: base64 } }
      );
    } else {
      contents.push({ text: SYSTEM_PROMPT + '\n\n# İZAHNAME İÇERİĞİ:\n' + text });
    }

    // Model fallback zinciri: 503 (yük yoğunluğu) durumunda sıradaki modele geçer
    const MODEL_CHAIN = [
      'gemini-2.5-flash-lite',
      'gemini-2.0-flash',
      'gemini-2.0-flash-lite',
      'gemini-1.5-flash-8b',
    ];

    let response: any = null;
    let lastError: any = null;

    for (const model of MODEL_CHAIN) {
      for (let attempt = 1; attempt <= 2; attempt++) {
        try {
          console.log(`[analyze-ipo] Deneniyor: ${model} (deneme ${attempt})`);
          response = await ai.models.generateContent({ model, contents });
          console.log(`[analyze-ipo] Başarılı: ${model}`);
          break; // Başarılıysa döngüden çık
        } catch (err: any) {
          lastError = err;
          const status = err?.status ?? err?.code ?? 0;
          if (status === 503 || err?.message?.includes('high demand') || err?.message?.includes('UNAVAILABLE')) {
            // 503 → retry veya sonraki model
            if (attempt === 1) {
              console.warn(`[analyze-ipo] ${model} meşgul, 3sn bekleyip tekrar deneniyor...`);
              await new Promise(r => setTimeout(r, 3000));
            } else {
              console.warn(`[analyze-ipo] ${model} yine meşgul, sonraki modele geçiliyor...`);
            }
          } else {
            // Başka hata (quota, auth vb.) → direkt fırlat
            throw err;
          }
        }
      }
      if (response) break; // Başarılı model bulundu
    }

    if (!response) throw lastError ?? new Error('Tüm modeller başarısız oldu.');

    const raw = response.text ?? '';

    // Bazen Gemini JSON'u markdown kod bloğu içinde döndürür, temizle
    const jsonMatch = raw.match(/```json\s*([\s\S]*?)```/) || raw.match(/```\s*([\s\S]*?)```/);
    const jsonStr = jsonMatch ? jsonMatch[1].trim() : raw.trim();

    let parsed: unknown;
    try {
      parsed = JSON.parse(jsonStr);
    } catch {
      return NextResponse.json({ error: 'AI yanıtı JSON olarak parse edilemedi.', raw }, { status: 422 });
    }

    return NextResponse.json({ success: true, data: parsed, model: (response as any)._model ?? 'unknown' });
  } catch (err: any) {
    console.error('[analyze-ipo] Error:', err);
    return NextResponse.json({ error: err.message || 'Sunucu hatası' }, { status: 500 });
  }
}

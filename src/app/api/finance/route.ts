import YahooFinance from 'yahoo-finance2';
import { NextResponse } from 'next/server';

const yahooFinance = new YahooFinance();
yahooFinance.suppressNotices(['yahooSurvey']);

export async function GET() {
    try {
        const symbols = ['USDTRY=X', 'EURTRY=X', 'GC=F']; // GC=F opsiyonel: Gold Futures
        const quotes = await yahooFinance.quote(symbols);
        
        const usdQuote = quotes.find(q => q.symbol === 'USDTRY=X');
        const eurQuote = quotes.find(q => q.symbol === 'EURTRY=X');
        const goldQuote = quotes.find(q => q.symbol === 'GC=F');
        
        const usdTry = usdQuote?.regularMarketPrice || 44.5;
        const eurTry = eurQuote?.regularMarketPrice || 47.0;
        const goldUsd = goldQuote?.regularMarketPrice || 3400; // Updated fallback for 2026 if anything fails
        
        // 1 Ons = 31.1034768 gr
        const goldTry = (goldUsd / 31.1034768) * usdTry;

        return NextResponse.json({
            usd: { price: usdTry, change: usdQuote?.regularMarketChangePercent || 0 },
            eur: { price: eurTry, change: eurQuote?.regularMarketChangePercent || 0 },
            gold: { price: goldTry, change: goldQuote?.regularMarketChangePercent || 0 }
        });

    } catch (error: any) {
        console.error('Yahoo Finance API Hatası:', error);
        return NextResponse.json(
            { error: 'Finans verileri çekilemedi', details: error.message },
            { status: 500 }
        );
    }
}

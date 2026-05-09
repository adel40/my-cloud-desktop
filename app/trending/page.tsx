"use client";

import { Card, Button } from "@/components/ui";
import { Zap, TrendingUp, Copy, ExternalLink, RefreshCw, User, BarChart3 } from "lucide-react";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

interface TrendingToken {
    id: string;
    name: string;
    symbol: string;
    marketCap: string;
    volume24h: string;
    priceTrend: 'up' | 'down';
    creator: string;
    logoUrl?: string;
    description: string;
}

const MOCK_TRENDING: TrendingToken[] = [
    {
        id: "1",
        name: "Solana Dog",
        symbol: "SDOG",
        marketCap: "$2.4M",
        volume24h: "$450K",
        priceTrend: 'up',
        creator: "7f1...a2b",
        description: "The best dog on Solana.",
    },
    {
        id: "2",
        name: "Moon Cat",
        symbol: "MCAT",
        marketCap: "$800K",
        volume24h: "$120K",
        priceTrend: 'down',
        creator: "3x9...f4e",
        description: "To the moon with cats.",
    },
    {
        id: "3",
        name: "Pump It",
        symbol: "PUMP",
        marketCap: "$12M",
        volume24h: "$3.1M",
        priceTrend: 'up',
        creator: "9w2...k8l",
        description: "Just pump it.",
    }
];

export default function TrendingPage() {
    const router = useRouter();
    const [tokens, setTokens] = useState<TrendingToken[]>(MOCK_TRENDING);
    const [refreshing, setRefreshing] = useState(false);
    const [countdown, setCountdown] = useState(30);

    useEffect(() => {
        const timer = setInterval(() => {
            setCountdown((prev) => (prev <= 1 ? 30 : prev - 1));
        }, 1000);
        return () => clearInterval(timer);
    }, []);

    const handleRefresh = () => {
        setRefreshing(true);
        // Simulate API fetch
        setTimeout(() => {
            setRefreshing(false);
            setCountdown(30);
        }, 1000);
    };

    const handleClone = (token: TrendingToken) => {
        // In a real app, we'd pass this via state or URL params
        // For simplicity, we'll just redirect to create page
        router.push(`/?clone=${token.symbol}&name=${encodeURIComponent(token.name)}&desc=${encodeURIComponent(token.description)}`);
    };

    return (
        <div className="space-y-8 max-w-6xl mx-auto">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="space-y-2">
                    <h1 className="text-3xl font-bold tracking-tight flex items-center gap-3">
                        <Zap className="w-8 h-8 text-yellow-500 fill-yellow-500" />
                        Trending Tokens
                    </h1>
                    <p className="text-slate-400">Real-time trending tokens from Pump.fun and across Solana.</p>
                </div>
                <div className="flex items-center gap-4">
                    <div className="text-right">
                        <p className="text-[10px] text-slate-500 uppercase tracking-widest">Next update in</p>
                        <p className="text-sm font-mono text-purple-500">{countdown}s</p>
                    </div>
                    <Button
                        variant="secondary"
                        onClick={handleRefresh}
                        className="flex items-center gap-2"
                        disabled={refreshing}
                    >
                        <RefreshCw className={cn("w-4 h-4", refreshing && "animate-spin")} />
                        Refresh
                    </Button>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {tokens.map((token) => (
                    <Card key={token.id} className="group hover:border-purple-500/50 transition-all hover:shadow-lg hover:shadow-purple-500/10">
                        <div className="flex justify-between items-start mb-4">
                            <div className="flex items-center gap-3">
                                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-purple-600 to-blue-600 flex items-center justify-center font-bold text-lg shadow-inner">
                                    {token.symbol[0]}
                                </div>
                                <div>
                                    <h3 className="font-bold text-lg">{token.name}</h3>
                                    <p className="text-purple-500 font-mono text-sm">{token.symbol}</p>
                                </div>
                            </div>
                            <div className={cn(
                                "px-2 py-1 rounded text-xs font-bold flex items-center gap-1",
                                token.priceTrend === 'up' ? "bg-green-500/10 text-green-500" : "bg-red-500/10 text-red-500"
                            )}>
                                <TrendingUp className={cn("w-3 h-3", token.priceTrend === 'down' && "rotate-180")} />
                                {token.priceTrend === 'up' ? "+12.4%" : "-5.2%"}
                            </div>
                        </div>

                        <div className="space-y-3 mb-6">
                            <div className="flex justify-between text-sm">
                                <span className="text-slate-500">Market Cap</span>
                                <span className="font-medium text-slate-200">{token.marketCap}</span>
                            </div>
                            <div className="flex justify-between text-sm">
                                <span className="text-slate-500">24h Volume</span>
                                <span className="font-medium text-slate-200">{token.volume24h}</span>
                            </div>
                            <div className="flex justify-between text-sm">
                                <span className="text-slate-500">Creator</span>
                                <span className="font-medium text-slate-400 flex items-center gap-1">
                                    <User className="w-3 h-3" />
                                    {token.creator}
                                </span>
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-3">
                            <Button
                                variant="outline"
                                className="w-full text-xs flex items-center justify-center gap-2"
                                onClick={() => handleClone(token)}
                            >
                                <Copy className="w-3 h-3" />
                                Clone Token
                            </Button>
                            <Button variant="secondary" className="w-full text-xs flex items-center justify-center gap-2">
                                <BarChart3 className="w-3 h-3" />
                                View Chart
                            </Button>
                        </div>
                    </Card>
                ))}
            </div>

            <Card className="bg-gradient-to-r from-purple-900/20 to-blue-900/20 border-purple-500/20">
                <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                    <div className="space-y-1">
                        <h2 className="text-xl font-bold">Want to see your token here?</h2>
                        <p className="text-slate-400 text-sm">Launch with Meme Launchpad Pro and get instant visibility across our trending dashboard.</p>
                    </div>
                    <Button className="whitespace-nowrap px-8" onClick={() => router.push('/')}>Launch Now</Button>
                </div>
            </Card>
        </div>
    );
}

// Helper function since I didn't export it from ui.tsx properly for this file
function cn(...inputs: any[]) {
    return inputs.filter(Boolean).join(" ");
}

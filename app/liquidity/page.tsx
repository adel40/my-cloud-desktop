"use client";

import { useUserTokens } from "@/lib/hooks";
import { Card, Button, Input } from "@/components/ui";
import { Droplets, Plus, Minus, Lock, ExternalLink, RefreshCw } from "lucide-react";
import { useState } from "react";
import { useWallet } from "@solana/wallet-adapter-react";

export default function LiquidityPage() {
    const { publicKey } = useWallet();
    const { tokens, loading } = useUserTokens();
    const [selectedToken, setSelectedToken] = useState<string | null>(null);

    return (
        <div className="space-y-8 max-w-5xl mx-auto">
            <div className="flex justify-between items-end">
                <div className="space-y-2">
                    <h1 className="text-3xl font-bold tracking-tight">Liquidity Management</h1>
                    <p className="text-slate-400">Manage your token pools and provider liquidity.</p>
                </div>
                <Button variant="outline" className="flex items-center gap-2">
                    <RefreshCw className="w-4 h-4" />
                    Refresh
                </Button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <Card className="lg:col-span-2 space-y-6">
                    <h2 className="text-xl font-semibold flex items-center gap-2">
                        <Droplets className="w-5 h-5 text-blue-500" />
                        Active Pools
                    </h2>

                    {!publicKey ? (
                        <div className="text-center py-12 border-2 border-dashed border-slate-800 rounded-xl">
                            <p className="text-slate-500">Connect your wallet to see your liquidity pools.</p>
                        </div>
                    ) : loading ? (
                        <div className="flex justify-center py-12">
                            <RefreshCw className="w-8 h-8 animate-spin text-slate-700" />
                        </div>
                    ) : (
                        <div className="space-y-4">
                            {/* Simulated Pool List */}
                            <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
                                <div className="flex items-center gap-4">
                                    <div className="flex -space-x-2">
                                        <div className="w-10 h-10 rounded-full bg-purple-600 flex items-center justify-center border-2 border-slate-950">SOL</div>
                                        <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center border-2 border-slate-950 text-[10px]">MEME</div>
                                    </div>
                                    <div>
                                        <h3 className="font-bold">SOL / MEME</h3>
                                        <p className="text-xs text-slate-500">Raydium V2 Pool</p>
                                    </div>
                                </div>
                                <div className="grid grid-cols-2 md:grid-cols-3 gap-8 text-sm">
                                    <div>
                                        <p className="text-slate-500 text-[10px] uppercase tracking-wider">Liquidity</p>
                                        <p className="font-medium">$12,450</p>
                                    </div>
                                    <div>
                                        <p className="text-slate-500 text-[10px] uppercase tracking-wider">Volume (24h)</p>
                                        <p className="font-medium text-green-500">$1,200</p>
                                    </div>
                                    <div className="hidden md:block">
                                        <p className="text-slate-500 text-[10px] uppercase tracking-wider">Your LP</p>
                                        <p className="font-medium">2.5%</p>
                                    </div>
                                </div>
                                <div className="flex gap-2">
                                    <Button variant="outline" className="flex-1 md:flex-none py-1 h-auto text-xs px-3">Manage</Button>
                                    <Button variant="outline" className="flex-1 md:flex-none py-1 h-auto text-xs px-3">
                                        <ExternalLink className="w-3 h-3" />
                                    </Button>
                                </div>
                            </div>
                        </div>
                    )}
                </Card>

                <div className="space-y-6">
                    <Card className="space-y-4">
                        <h2 className="text-xl font-semibold">Quick Actions</h2>
                        <div className="grid grid-cols-2 gap-3">
                            <Button variant="outline" className="flex flex-col items-center gap-2 py-6 h-auto">
                                <Plus className="w-6 h-6 text-green-500" />
                                <span className="text-xs">Add Liquidity</span>
                            </Button>
                            <Button variant="outline" className="flex flex-col items-center gap-2 py-6 h-auto">
                                <Minus className="w-6 h-6 text-red-500" />
                                <span className="text-xs">Remove</span>
                            </Button>
                            <Button variant="outline" className="flex flex-col items-center gap-2 py-6 h-auto col-span-2">
                                <Lock className="w-6 h-6 text-yellow-500" />
                                <span className="text-xs">Lock LP Tokens</span>
                            </Button>
                        </div>
                    </Card>

                    <Card className="space-y-4">
                        <h2 className="text-xl font-semibold">Your Tokens</h2>
                        <div className="space-y-2 max-h-[300px] overflow-y-auto pr-2 custom-scrollbar">
                            {tokens.length > 0 ? (
                                tokens.map(token => (
                                    <div key={token.mint} className="flex items-center justify-between p-2 rounded-lg hover:bg-slate-800 transition-colors cursor-pointer border border-transparent hover:border-slate-700">
                                        <div className="flex items-center gap-3">
                                            <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center text-[10px]">
                                                {token.mint.slice(0, 3)}
                                            </div>
                                            <div>
                                                <p className="text-sm font-medium">{token.mint.slice(0, 4)}...{token.mint.slice(-4)}</p>
                                                <p className="text-[10px] text-slate-500">Bal: {token.balance.toLocaleString()}</p>
                                            </div>
                                        </div>
                                        <Plus className="w-4 h-4 text-slate-600" />
                                    </div>
                                ))
                            ) : (
                                <p className="text-sm text-slate-500 text-center py-4">No tokens found</p>
                            )}
                        </div>
                    </Card>
                </div>
            </div>
        </div>
    );
}

"use client";

import { Card, Button, Input } from "@/components/ui";
import { Flame, Ban, ShieldAlert, Info, Key, Lock, Trash2 } from "lucide-react";
import { useState } from "react";
import { useUserTokens } from "@/lib/hooks";
import { useWallet } from "@solana/wallet-adapter-react";

export default function AdvancedPage() {
    const { publicKey } = useWallet();
    const { tokens } = useUserTokens();
    const [burnAmount, setBurnAmount] = useState("");
    const [selectedToken, setSelectedToken] = useState<string | null>(null);

    return (
        <div className="space-y-8 max-w-6xl mx-auto">
            <div className="space-y-2">
                <h1 className="text-3xl font-bold tracking-tight">Advanced Token Control</h1>
                <p className="text-slate-400">Precision tools for token supply and authority management.</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 space-y-6">
                    <Card className="space-y-6">
                        <div className="flex items-center gap-3 border-b border-slate-800 pb-4">
                            <Flame className="w-6 h-6 text-orange-500" />
                            <div>
                                <h2 className="text-xl font-bold">Burn Supply</h2>
                                <p className="text-xs text-slate-500">Permanently remove tokens from circulation.</p>
                            </div>
                        </div>

                        <div className="space-y-4">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="space-y-1.5">
                                    <label className="text-sm font-medium text-slate-400">Select Token</label>
                                    <select
                                        className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-slate-200 focus:outline-none focus:ring-2 focus:ring-purple-500/50"
                                        onChange={(e) => setSelectedToken(e.target.value)}
                                    >
                                        <option value="">Choose a token...</option>
                                        {tokens.map(t => (
                                            <option key={t.mint} value={t.mint}>{t.mint.slice(0, 12)}... (Bal: {t.balance})</option>
                                        ))}
                                    </select>
                                </div>
                                <Input
                                    label="Amount to Burn"
                                    placeholder="0.00"
                                    type="number"
                                    value={burnAmount}
                                    onChange={(e) => setBurnAmount(e.target.value)}
                                />
                            </div>
                            <div className="bg-orange-500/10 border border-orange-500/20 p-4 rounded-xl flex gap-3">
                                <ShieldAlert className="w-5 h-5 text-orange-500 shrink-0" />
                                <p className="text-xs text-orange-200 leading-relaxed">
                                    Warning: Burning tokens is irreversible. This action will permanently decrease the total supply of the selected token.
                                </p>
                            </div>
                            <Button variant="danger" className="w-full py-3 flex items-center justify-center gap-2">
                                <Flame className="w-4 h-4" />
                                Burn Tokens
                            </Button>
                        </div>
                    </Card>

                    <Card className="space-y-6">
                        <div className="flex items-center gap-3 border-b border-slate-800 pb-4">
                            <Key className="w-6 h-6 text-purple-500" />
                            <div>
                                <h2 className="text-xl font-bold">Authority Management</h2>
                                <p className="text-xs text-slate-500">Revoke permissions to build trust with your community.</p>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="p-4 rounded-xl border border-slate-800 bg-slate-950 space-y-4">
                                <div className="flex items-center gap-2">
                                    <Lock className="w-4 h-4 text-slate-400" />
                                    <h3 className="font-bold text-sm">Mint Authority</h3>
                                </div>
                                <p className="text-xs text-slate-500">Revoking mint authority ensures no more tokens can ever be created.</p>
                                <Button variant="outline" className="w-full text-xs">Revoke Mint</Button>
                            </div>
                            <div className="p-4 rounded-xl border border-slate-800 bg-slate-950 space-y-4">
                                <div className="flex items-center gap-2">
                                    <Lock className="w-4 h-4 text-slate-400" />
                                    <h3 className="font-bold text-sm">Freeze Authority</h3>
                                </div>
                                <p className="text-xs text-slate-500">Revoking freeze authority prevents anyone from freezing token accounts.</p>
                                <Button variant="outline" className="w-full text-xs">Revoke Freeze</Button>
                            </div>
                        </div>
                    </Card>
                </div>

                <div className="space-y-6">
                    <Card className="space-y-4 border-blue-500/20">
                        <h2 className="text-lg font-bold flex items-center gap-2">
                            <Info className="w-5 h-5 text-blue-500" />
                            Transparency Panel
                        </h2>
                        <div className="space-y-4">
                            {!selectedToken ? (
                                <p className="text-sm text-slate-500 text-center py-8">Select a token to view its permissions.</p>
                            ) : (
                                <div className="space-y-3">
                                    <div className="flex justify-between items-center p-2 rounded bg-slate-950 border border-slate-800">
                                        <span className="text-xs text-slate-400">Mint Authority</span>
                                        <span className="text-xs font-bold text-green-500 px-2 py-0.5 rounded bg-green-500/10">Active</span>
                                    </div>
                                    <div className="flex justify-between items-center p-2 rounded bg-slate-950 border border-slate-800">
                                        <span className="text-xs text-slate-400">Freeze Authority</span>
                                        <span className="text-xs font-bold text-green-500 px-2 py-0.5 rounded bg-green-500/10">Active</span>
                                    </div>
                                    <div className="flex justify-between items-center p-2 rounded bg-slate-950 border border-slate-800">
                                        <span className="text-xs text-slate-400">Metadata Mutable</span>
                                        <span className="text-xs font-bold text-yellow-500 px-2 py-0.5 rounded bg-yellow-500/10">Yes</span>
                                    </div>
                                </div>
                            )}
                        </div>
                    </Card>

                    <Card className="bg-red-500/5 border-red-500/20">
                        <h2 className="text-lg font-bold text-red-500 flex items-center gap-2 mb-2">
                            <Trash2 className="w-5 h-5" />
                            Danger Zone
                        </h2>
                        <p className="text-xs text-slate-500 mb-4">Actions here are permanent and cannot be undone. Use with extreme caution.</p>
                        <Button variant="danger" className="w-full text-xs">Burn All LP Tokens</Button>
                    </Card>
                </div>
            </div>
        </div>
    );
}

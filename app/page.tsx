"use client";

import { useState, useEffect, Suspense } from "react";
import { Card, Input, Button } from "@/components/ui";
import { Rocket, Globe, Send, Shield, ShieldCheck } from "lucide-react";
import { useConnection, useWallet } from "@solana/wallet-adapter-react";
import { deployToken } from "@/lib/solana";
import { useSearchParams } from "next/navigation";
import { TokenSchema } from "@/lib/validation";
import { z } from "zod";
import { FadeIn, ScaleIn } from "@/components/Animations";

function CreateTokenForm() {
    const { connection } = useConnection();
    const { publicKey, sendTransaction } = useWallet();
    const wallet = useWallet();
    const searchParams = useSearchParams();

    const [formData, setFormData] = useState({
        name: "",
        symbol: "",
        description: "",
        logoUrl: "",
        totalSupply: "1000000000",
        decimals: "9",
        initialLiquidity: "1",
        creatorAllocation: "0",
        website: "",
        twitter: "",
        telegram: "",
        revokeMint: false,
        revokeFreeze: false,
    });

    const [errors, setErrors] = useState<Record<string, string>>({});
    const [loading, setLoading] = useState(false);
    const [status, setStatus] = useState<{ type: 'info' | 'success' | 'error', message: string } | null>(null);

    useEffect(() => {
        const clone = searchParams.get('clone');
        if (clone) {
            setFormData(prev => ({
                ...prev,
                symbol: clone,
                name: searchParams.get('name') || prev.name,
                description: searchParams.get('desc') || prev.description,
            }));
        }
    }, [searchParams]);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value, type } = e.target as HTMLInputElement;
        const val = type === 'checkbox' ? (e.target as HTMLInputElement).checked : value;
        setFormData(prev => ({ ...prev, [name]: val }));
        if (errors[name]) {
            setErrors(prev => {
                const newErrors = { ...prev };
                delete newErrors[name];
                return newErrors;
            });
        }
    };

    const handleLaunch = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!publicKey) {
            setStatus({ type: 'error', message: 'Please connect your wallet first.' });
            return;
        }

        try {
            TokenSchema.parse(formData);
            setErrors({});
        } catch (err) {
            if (err instanceof z.ZodError) {
                const fieldErrors: Record<string, string> = {};
                err.errors.forEach((e) => {
                    if (e.path[0]) fieldErrors[e.path[0].toString()] = e.message;
                });
                setErrors(fieldErrors);
                setStatus({ type: 'error', message: 'Please fix the errors in the form.' });
                return;
            }
        }

        setLoading(true);
        setStatus({ type: 'info', message: 'Initializing token deployment...' });

        try {
            const result = await deployToken(
                connection,
                wallet,
                {
                    name: formData.name,
                    symbol: formData.symbol,
                    description: formData.description,
                    image: formData.logoUrl,
                },
                parseInt(formData.decimals),
                parseFloat(formData.totalSupply),
                formData.revokeMint,
                formData.revokeFreeze
            );

            setStatus({
                type: 'success',
                message: `Token launched! Mint: ${result.mint.toBase58().slice(0, 8)}...`
            });
        } catch (error: any) {
            console.error(error);
            setStatus({ type: 'error', message: error.message || 'Failed to launch token.' });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-4xl mx-auto space-y-8">
            <FadeIn>
                <div className="space-y-2">
                    <h1 className="text-3xl font-bold tracking-tight">Create Meme Coin</h1>
                    <p className="text-slate-400 text-lg">Launch your own SPL token on Solana in seconds.</p>
                </div>
            </FadeIn>

            <form onSubmit={handleLaunch} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-6">
                    <ScaleIn delay={0.1}>
                        <Card className="space-y-4">
                            <h2 className="text-xl font-semibold flex items-center gap-2">
                                <Rocket className="w-5 h-5 text-purple-500" />
                                Basic Information
                            </h2>
                            <div className="grid grid-cols-2 gap-4">
                                <Input
                                    label="Token Name"
                                    name="name"
                                    placeholder="e.g. Pepe"
                                    value={formData.name}
                                    onChange={handleInputChange}
                                    error={errors.name}
                                    required
                                />
                                <Input
                                    label="Symbol"
                                    name="symbol"
                                    placeholder="e.g. PEPE"
                                    value={formData.symbol}
                                    onChange={handleInputChange}
                                    error={errors.symbol}
                                    required
                                />
                            </div>
                            <div className="space-y-1.5">
                                <label className="text-sm font-medium text-slate-400">Description</label>
                                <textarea
                                    name="description"
                                    className={`w-full bg-slate-950 border rounded-lg px-3 py-2 text-slate-200 placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-purple-500/50 min-h-[100px] transition-all ${errors.description ? 'border-red-500' : 'border-slate-800'}`}
                                    placeholder="Tell us about your meme coin..."
                                    value={formData.description}
                                    onChange={handleInputChange}
                                />
                                {errors.description && <p className="text-xs text-red-500">{errors.description}</p>}
                            </div>
                            <Input
                                label="Logo URL"
                                name="logoUrl"
                                placeholder="https://..."
                                value={formData.logoUrl}
                                onChange={handleInputChange}
                                error={errors.logoUrl}
                            />
                        </Card>
                    </ScaleIn>

                    <ScaleIn delay={0.2}>
                        <Card className="space-y-4">
                            <h2 className="text-xl font-semibold flex items-center gap-2">
                                <Shield className="w-5 h-5 text-purple-500" />
                                Tokenomics
                            </h2>
                            <div className="grid grid-cols-2 gap-4">
                                <Input
                                    label="Total Supply"
                                    name="totalSupply"
                                    type="number"
                                    value={formData.totalSupply}
                                    onChange={handleInputChange}
                                    error={errors.totalSupply}
                                />
                                <Input
                                    label="Decimals"
                                    name="decimals"
                                    type="number"
                                    value={formData.decimals}
                                    onChange={handleInputChange}
                                    error={errors.decimals}
                                />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <Input
                                    label="Initial Liquidity (SOL)"
                                    name="initialLiquidity"
                                    type="number"
                                    step="0.1"
                                    value={formData.initialLiquidity}
                                    onChange={handleInputChange}
                                    error={errors.initialLiquidity}
                                />
                                <Input
                                    label="Creator Allocation (%)"
                                    name="creatorAllocation"
                                    type="number"
                                    value={formData.creatorAllocation}
                                    onChange={handleInputChange}
                                    error={errors.creatorAllocation}
                                />
                            </div>
                        </Card>
                    </ScaleIn>
                </div>

                <div className="space-y-6">
                    <ScaleIn delay={0.3}>
                        <Card className="space-y-4">
                            <h2 className="text-xl font-semibold flex items-center gap-2">
                                <Globe className="w-5 h-5 text-purple-500" />
                                Social Links
                            </h2>
                            <div className="space-y-3">
                                <div className="relative">
                                    <Globe className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                                    <input
                                        name="website"
                                        className={`w-full bg-slate-950 border rounded-lg pl-10 pr-3 py-2 text-sm text-slate-200 placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-purple-500/50 ${errors.website ? 'border-red-500' : 'border-slate-800'}`}
                                        placeholder="Website"
                                        value={formData.website}
                                        onChange={handleInputChange}
                                    />
                                    {errors.website && <p className="text-[10px] text-red-500 mt-1">{errors.website}</p>}
                                </div>
                                <div className="relative">
                                    <div className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 font-bold text-[10px]">X</div>
                                    <input
                                        name="twitter"
                                        className={`w-full bg-slate-950 border rounded-lg pl-10 pr-3 py-2 text-sm text-slate-200 placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-purple-500/50 ${errors.twitter ? 'border-red-500' : 'border-slate-800'}`}
                                        placeholder="Twitter / X"
                                        value={formData.twitter}
                                        onChange={handleInputChange}
                                    />
                                    {errors.twitter && <p className="text-[10px] text-red-500 mt-1">{errors.twitter}</p>}
                                </div>
                                <div className="relative">
                                    <Send className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                                    <input
                                        name="telegram"
                                        className={`w-full bg-slate-950 border rounded-lg pl-10 pr-3 py-2 text-sm text-slate-200 placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-purple-500/50 ${errors.telegram ? 'border-red-500' : 'border-slate-800'}`}
                                        placeholder="Telegram"
                                        value={formData.telegram}
                                        onChange={handleInputChange}
                                    />
                                    {errors.telegram && <p className="text-[10px] text-red-500 mt-1">{errors.telegram}</p>}
                                </div>
                            </div>
                        </Card>
                    </ScaleIn>

                    <ScaleIn delay={0.4}>
                        <Card className="space-y-4">
                            <h2 className="text-xl font-semibold flex items-center gap-2">
                                <ShieldCheck className="w-5 h-5 text-purple-500" />
                                Advanced Options
                            </h2>
                            <div className="space-y-4">
                                <label className="flex items-center justify-between p-3 rounded-lg bg-slate-950 border border-slate-800 cursor-pointer hover:border-slate-700 transition-colors">
                                    <div className="space-y-0.5">
                                        <span className="text-sm font-medium">Revoke Mint Authority</span>
                                        <p className="text-xs text-slate-500">Makes the token non-mintable (Fixed supply)</p>
                                    </div>
                                    <input
                                        type="checkbox"
                                        name="revokeMint"
                                        className="w-4 h-4 rounded border-slate-800 text-purple-600 focus:ring-purple-500 bg-slate-900"
                                        checked={formData.revokeMint}
                                        onChange={handleInputChange}
                                    />
                                </label>
                                <label className="flex items-center justify-between p-3 rounded-lg bg-slate-950 border border-slate-800 cursor-pointer hover:border-slate-700 transition-colors">
                                    <div className="space-y-0.5">
                                        <span className="text-sm font-medium">Revoke Freeze Authority</span>
                                        <p className="text-xs text-slate-500">Prevents freezing of token accounts</p>
                                    </div>
                                    <input
                                        type="checkbox"
                                        name="revokeFreeze"
                                        className="w-4 h-4 rounded border-slate-800 text-purple-600 focus:ring-purple-500 bg-slate-900"
                                        checked={formData.revokeFreeze}
                                        onChange={handleInputChange}
                                    />
                                </label>
                            </div>
                        </Card>
                    </ScaleIn>

                    {status && (
                        <div className={cn(
                            "p-4 rounded-lg text-sm border animate-in fade-in slide-in-from-top-2",
                            status.type === 'success' ? "bg-green-500/10 border-green-500/50 text-green-500" :
                            status.type === 'error' ? "bg-red-500/10 border-red-500/50 text-red-500" :
                            "bg-blue-500/10 border-blue-500/50 text-blue-500"
                        )}>
                            {status.message}
                        </div>
                    )}

                    <div className="pt-2">
                        <Button
                            type="submit"
                            className="w-full py-4 text-lg font-bold shadow-lg shadow-purple-500/20"
                            disabled={loading || !publicKey}
                        >
                            {loading ? "Launching..." : "Launch Token"}
                        </Button>
                        {!publicKey && (
                            <p className="text-center text-xs text-slate-500 mt-2">
                                Please connect your wallet to launch
                            </p>
                        )}
                        <p className="text-center text-[10px] text-slate-600 mt-4 px-4 uppercase tracking-wider">
                            Estimated cost: ~0.02 SOL + Liquidity
                        </p>
                    </div>
                </div>
            </form>
        </div>
    );
}

export default function CreateTokenPage() {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <CreateTokenForm />
        </Suspense>
    );
}

function cn(...inputs: any[]) {
    return inputs.filter(Boolean).join(" ");
}

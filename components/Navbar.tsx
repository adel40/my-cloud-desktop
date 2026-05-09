"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { WalletMultiButtonDynamic } from "./WalletButton";
import { PlusCircle, Droplets, Zap, Settings } from "lucide-react";
import { cn } from "./ui";

const navItems = [
    { name: "Create", href: "/", icon: PlusCircle },
    { name: "Liquidity", href: "/liquidity", icon: Droplets },
    { name: "Trending", href: "/trending", icon: Zap },
    { name: "Advanced", href: "/advanced", icon: Settings },
];

export function Navbar() {
    const pathname = usePathname();

    return (
        <nav className="border-b border-slate-800 bg-slate-950/50 backdrop-blur-md sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    <div className="flex items-center gap-8">
                        <Link href="/" className="flex items-center gap-2">
                            <div className="w-8 h-8 bg-purple-600 rounded-lg flex items-center justify-center">
                                <Zap className="text-white w-5 h-5 fill-current" />
                            </div>
                            <span className="font-bold text-xl tracking-tight text-white hidden sm:block">
                                Meme Launchpad <span className="text-purple-500">Pro</span>
                            </span>
                        </Link>

                        <div className="hidden md:flex items-center gap-1">
                            {navItems.map((item) => (
                                <Link
                                    key={item.name}
                                    href={item.href}
                                    className={cn(
                                        "px-3 py-2 rounded-md text-sm font-medium transition-colors flex items-center gap-2",
                                        pathname === item.href
                                            ? "bg-slate-800 text-white"
                                            : "text-slate-400 hover:text-white hover:bg-slate-900"
                                    )}
                                >
                                    <item.icon className="w-4 h-4" />
                                    {item.name}
                                </Link>
                            ))}
                        </div>
                    </div>

                    <div className="flex items-center gap-4">
                        <WalletMultiButtonDynamic />
                    </div>
                </div>
            </div>
        </nav>
    );
}

import { useConnection, useWallet } from "@solana/wallet-adapter-react";
import { useEffect, useState } from "react";
import { PublicKey } from "@solana/web3.js";
import { TOKEN_PROGRAM_ID } from "@solana/spl-token";

export interface UserToken {
    mint: string;
    balance: number;
    decimals: number;
    name?: string;
    symbol?: string;
}

export function useUserTokens() {
    const { connection } = useConnection();
    const { publicKey } = useWallet();
    const [tokens, setTokens] = useState<UserToken[]>([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (!publicKey) return;

        async function fetchTokens() {
            setLoading(true);
            try {
                const response = await connection.getParsedTokenAccountsByOwner(publicKey!, {
                    programId: TOKEN_PROGRAM_ID,
                });

                const fetchedTokens = response.value.map((accountInfo) => {
                    const parsedData = accountInfo.account.data.parsed.info;
                    return {
                        mint: parsedData.mint,
                        balance: parsedData.tokenAmount.uiAmount,
                        decimals: parsedData.tokenAmount.decimals,
                    };
                });

                setTokens(fetchedTokens);
            } catch (error) {
                console.error("Failed to fetch tokens:", error);
            } finally {
                setLoading(false);
            }
        }

        fetchTokens();
    }, [connection, publicKey]);

    return { tokens, loading };
}

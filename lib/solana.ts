import {
    Connection,
    PublicKey,
    Transaction,
} from "@solana/web3.js";
import {
    getOrCreateAssociatedTokenAccount,
    mintTo,
    createSetAuthorityInstruction,
    AuthorityType,
} from "@solana/spl-token";
import { Metaplex, walletAdapterIdentity, irysStorage } from "@metaplex-foundation/js";

export interface TokenMetadata {
    name: string;
    symbol: string;
    description: string;
    image: string;
}

export async function deployToken(
    connection: Connection,
    wallet: any, // Wallet adapter
    metadata: TokenMetadata,
    decimals: number,
    totalSupply: number,
    revokeMint: boolean,
    revokeFreeze: boolean
) {
    const metaplex = Metaplex.make(connection)
        .use(walletAdapterIdentity(wallet))
        .use(irysStorage({
            address: 'https://devnet.irys.xyz',
            providerUrl: 'https://api.devnet.solana.com',
            timeout: 60000,
        }));

    // 1. Upload metadata JSON to Irys
    const { uri } = await metaplex.nfts().uploadMetadata({
        name: metadata.name,
        symbol: metadata.symbol,
        description: metadata.description,
        image: metadata.image,
    });

    // 2. Create and mint token with metadata
    // In Metaplex JS SDK v0.20.1, fungible tokens are handled differently
    const { nft: token } = await metaplex.nfts().create({
        name: metadata.name,
        symbol: metadata.symbol,
        uri: uri,
        sellerFeeBasisPoints: 0,
        // For fungible tokens, we should use createFungible but create also works if tokenStandard is set
        tokenStandard: 2, // Fungible
    });

    const mintAddress = token.address;

    // 3. Mint total supply to creator
    const tokenAccount = await getOrCreateAssociatedTokenAccount(
        connection,
        wallet,
        mintAddress,
        wallet.publicKey
    );

    await mintTo(
        connection,
        wallet,
        mintAddress,
        tokenAccount.address,
        wallet.publicKey,
        totalSupply * Math.pow(10, decimals)
    );

    // 4. Revoke Authorities if requested
    if (revokeMint) {
        const transaction = new Transaction().add(
            createSetAuthorityInstruction(
                mintAddress,
                wallet.publicKey,
                AuthorityType.MintTokens,
                null
            )
        );
        await wallet.sendTransaction(transaction, connection);
    }

    if (revokeFreeze) {
        const transaction = new Transaction().add(
            createSetAuthorityInstruction(
                mintAddress,
                wallet.publicKey,
                AuthorityType.FreezeAccount,
                null
            )
        );
        await wallet.sendTransaction(transaction, connection);
    }

    return { mint: mintAddress };
}

export async function burnTokens(
    connection: Connection,
    wallet: any,
    mint: PublicKey,
    amount: number,
    decimals: number
) {
    // Implementation for burning tokens
}

export async function revokeAuthority(
    connection: Connection,
    wallet: any,
    mint: PublicKey,
    authorityType: AuthorityType
) {
    const transaction = new Transaction().add(
        createSetAuthorityInstruction(
            mint,
            wallet.publicKey,
            authorityType,
            null
        )
    );
    return await wallet.sendTransaction(transaction, connection);
}

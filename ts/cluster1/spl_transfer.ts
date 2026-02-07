import { Commitment, Connection, Keypair, LAMPORTS_PER_SOL, PublicKey } from "@solana/web3.js"
import wallet from "../turbin3-wallet.json"
import { getOrCreateAssociatedTokenAccount, transfer } from "@solana/spl-token";

// We're going to import our keypair from the wallet file
const keypair = Keypair.fromSecretKey(new Uint8Array(wallet));

//Create a Solana devnet connection
const commitment: Commitment = "confirmed";
const connection = new Connection("https://api.devnet.solana.com", commitment);

// Mint address
const mint = new PublicKey("GhRm57DXWR5iwYmviozCg31KDaCjzcN5Gonw316XawSr");

// Recipient address
const to = new PublicKey("7UgvM278LUwiEkWvoT15ySt4bH9ppP2N25q9EXKd7roJ");

(async () => {
    try {
        // Get the token account of the fromWallet address, and if it does not exist, create it
        const sourceAta = await getOrCreateAssociatedTokenAccount(connection,
            keypair,
            mint,
            keypair.publicKey,
        )

        const toWalletAta = await getOrCreateAssociatedTokenAccount(
            connection,
            keypair,
            mint,
            to,
        );
        // Get the token account of the toWallet address, and if it does not exist, create it

        const tx = await transfer(connection,
            keypair,
            sourceAta.address,
            toWalletAta.address,
            keypair,
            1e6
        )

        console.log(tx);
        // Transfer the new token to the "toTokenAccount" we just created
    } catch(e) {
        console.error(`Oops, something went wrong: ${e}`)
    }
})();
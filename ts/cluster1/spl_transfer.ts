import { Commitment, Connection, Keypair, LAMPORTS_PER_SOL, PublicKey } from "@solana/web3.js"
import wallet from "../wallet.json"
import { getOrCreateAssociatedTokenAccount, transfer } from "@solana/spl-token";

// We're going to import our keypair from the wallet file
const keypair = Keypair.fromSecretKey(new Uint8Array(wallet));

//Create a Solana devnet connection
const commitment: Commitment = "confirmed";
const connection = new Connection("https://api.devnet.solana.com", commitment);

// Mint address
const mint = new PublicKey("EwnGvsaLBiexR17yUbNEKwCVZyu9LYWenPP5uxUV9cNt");
const nftMintAddress = new PublicKey("3fat4QSagUtc4gW5kVywzmaJbgUKGeZrTCAB2K8eW8Hg");

// Recipient address
const to = new PublicKey("RKQhVTazwPkgaqnxWcvHQZDSK8A3HfdNWea4k2h8Xxo");

(async () => {
    try {
        // Get the token account of the fromWallet address, and if it does not exist, create it
        const fromAta = await getOrCreateAssociatedTokenAccount(connection, keypair, nftMintAddress, keypair.publicKey);

        // Get the token account of the toWallet address, and if it does not exist, create it
        const toAta = await getOrCreateAssociatedTokenAccount(connection, keypair, nftMintAddress, to);

        // Transfer the new token to the "toTokenAccount" we just created
        const transferTx = await transfer(connection, keypair, fromAta.address, toAta.address, keypair.publicKey, 1)

        console.log(`Transfer successful! Txid: ${transferTx}`);
    } catch (e) {
        console.error(`Oops, something went wrong: ${e}`)
    }
})();

//Transfer successful! Txid: 39iNds9rHtszg7oj2Q8UQk5VaZp6UKzAcV6RiQtVvaRUJ6tNiY5Nx7QiWtx1R88Sb7T8kNsZSonb84f2FLLXUAgw
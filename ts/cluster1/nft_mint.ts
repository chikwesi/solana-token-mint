import { createUmi } from "@metaplex-foundation/umi-bundle-defaults"
import { createSignerFromKeypair, signerIdentity, generateSigner, percentAmount } from "@metaplex-foundation/umi"
import { createNft, mplTokenMetadata } from "@metaplex-foundation/mpl-token-metadata";

import wallet from "../wallet.json"
import base58 from "bs58";

const RPC_ENDPOINT = "https://api.devnet.solana.com";
const umi = createUmi(RPC_ENDPOINT);

let keypair = umi.eddsa.createKeypairFromSecretKey(new Uint8Array(wallet));
const myKeypairSigner = createSignerFromKeypair(umi, keypair);
umi.use(signerIdentity(myKeypairSigner));
umi.use(mplTokenMetadata())

const mint = generateSigner(umi);
const metaDataUri = 'https://gateway.irys.xyz/8fqh9S1z49rEYtgVmWdExPnCx41dJp37Lsxxv5e8V2p7';

(async () => {
    let tx = createNft(umi, { mint, name: 'KWZ Rug NFT', uri: metaDataUri, sellerFeeBasisPoints: percentAmount(5) })
    let result = await tx.sendAndConfirm(umi);
    const signature = base58.encode(result.signature);

    console.log(`Succesfully Minted! Check out your TX here:\nhttps://explorer.solana.com/tx/${signature}?cluster=devnet`)

    console.log("Mint Address: ", mint.publicKey);
})();

//The best way to interact with other users when trading NFTS is throught an escrow account. This is a temporary account that holds the NFT until the trade is complete. This way, both parties can be sure that the NFT is safe and that the trade will be executed as agreed upon.

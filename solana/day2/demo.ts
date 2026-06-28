import { address, createSolanaRpc, LAMPORTS_PER_SOL } from "gill";
// import LAMPORTS_PER_SOL = require("gill");
// import createSolanaRpc = require("gill");
// import address = require("gill");

(async () => {
    const myAddress = address("7gQygkrKXdtf6EekUPNrpf85xXdhE3qYUgmEwZm3ubD4")

    const rpc = createSolanaRpc("https://api.devnet.solana.com")

    // Creates an rpc request to send it to the rpc
    const rpcResponse = await rpc.getAccountInfo(myAddress).send();

    // rpcResponse - It has te context for which slot we are currently in; how far in the blockchain we are; it gives context for that state we queried; SLOT - Possibility for a validator to produce a block 
    // rpcResponse.context.slot

    const accountInfo = rpcResponse.value;
    console.log(accountInfo?.owner); // Sysytem program of the address of the account


    // We get all the properties that make up the account
    // lamports - Amount of SOl
    const solAmount = Number(accountInfo?.lamports.valueOf()!) / LAMPORTS_PER_SOL;

    // We get the amount of SOL in the account
    console.log(`SOL Amount: ${solAmount}`)
})();



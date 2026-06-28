import { address, LAMPORTS_PER_SOL, createTransaction, createSolanaClient, signTransactionMessageWithSigners, getSignatureFromTransaction } from "gill";
import { loadKeypairSignerFromFile } from "gill/node";
// import getAddMemoInstruction = require("gill/programs");
import programs = require("gill/programs");
// import LAMPORTS_PER_SOL = require("gill");
// import createSolanaRpc = require("gill");
// import address = require("gill");

(async () => {

    const myKeypair = await loadKeypairSignerFromFile("/home/useremmanuel/.config/solana/id.json");

    // If you need the address
    // const myAddress = myKeypair.address; 
    // address("7gQygkrKXdtf6EekUPNrpf85xXdhE3qYUgmEwZm3ubD4")

    const receiver = address("to1yVXiNRMVVgS8i54Yjj3xB51MTorFrCMz7N8cirbK");

    // const rpc = createSolanaRpc("https://api.devnet.solana.com")
    // const rpcSubscriptions = createSolanaRpcSubscriptions("wss://api.devnet.solana.com");

    const { rpc, sendAndConfirmTransaction } = createSolanaClient({ urlOrMoniker: "devnet" })

    // TRANSFER SOL
    // Create instruction
    const trasnferSolInstruction = programs.getTransferSolInstruction({
        amount: 0.001 * LAMPORTS_PER_SOL,
        source: myKeypair,
        destination: receiver,
    });

    const memoInstruction = programs.getAddMemoInstruction({
        memo: "Thank You",
    });

    // For you to execute the instruction you need to put it in a transcation
    // - FeePayer - It is the account paying the transaction fees
    // Every transaction needs a lifetime to check the duration of their validity
    // - A Transaction consist of a :
    // - Instructions, FeePayer and a lifetime
    const transcation = createTransaction({
        instructions: [trasnferSolInstruction, memoInstruction],
        feePayer: myKeypair,
        latestBlockhash: (await rpc.getLatestBlockhash().send()).value,
    });

    // BEfore we can send the transaction we need to sign the transaction
    const signedTransaction = await signTransactionMessageWithSigners(transcation);
    console.log(getSignatureFromTransaction(signedTransaction))

    // Send transaction
    // rpcSubscription - To confirm the transaction we need a websocketa nd we use
    // - sendAndConfirmTransactionFactory() -> Returns a function that can later be used to send a transaction
    await sendAndConfirmTransaction(signedTransaction)
    console.log("confirmed");


})();

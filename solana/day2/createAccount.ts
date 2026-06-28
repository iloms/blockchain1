import { address, LAMPORTS_PER_SOL, createTransaction, createSolanaClient, signTransactionMessageWithSigners, getSignatureFromTransaction, generateKeyPairSigner } from "gill";
import { loadKeypairSignerFromFile } from "gill/node";
import programs = require("gill/programs");

(async () => {

    const myKeypair = await loadKeypairSignerFromFile("/home/useremmanuel/fourth-address.json");

    // If you need the address
    // const myAddress = myKeypair.address; 
    // address("7gQygkrKXdtf6EekUPNrpf85xXdhE3qYUgmEwZm3ubD4")

    const receiver = address("to1yVXiNRMVVgS8i54Yjj3xB51MTorFrCMz7N8cirbK");

    // const rpc = createSolanaRpc("https://api.devnet.solana.com")
    // const rpcSubscriptions = createSolanaRpcSubscriptions("wss://api.devnet.solana.com");

    const { rpc, sendAndConfirmTransaction } = createSolanaClient({ urlOrMoniker: "devnet" })

    // Create a temporary keypair
    const epheralKeypair = await generateKeyPairSigner();

    // Write a script that creates us an account
    // - Create an instrucution
    const createAccountInstruction = programs.getCreateAccountInstruction({
        newAccount: epheralKeypair,
        payer: myKeypair,
        space: 9,
        lamports: await rpc.getMinimumBalanceForRentExemption(9n).send(),
        programAddress: address("5ZBWu5KCnFRAdVaD3VWnCtxc6FMFQkbuwJPUstkvjHrJ"),
    });

    //await rpc.getMinimumBalanceForRentExemption(9n).send()

    // newAccount: adress either create a new keypair for that account or a temporary keypair
    // - payer: This is the account that is funding that new account
    // - space - It is how much data we want in bytes
    // lamports: It is what we actually pay from the payer
    // - programAddress - Owner of the account (We use the program id from day3/src/lib.rs)

    // See the temporary keypair address
    console.log(epheralKeypair.address);

    const transcation = createTransaction({
        instructions: [createAccountInstruction],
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

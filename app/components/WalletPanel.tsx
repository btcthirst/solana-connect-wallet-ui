"use client";

import { useConnection, useWallet } from "@solana/wallet-adapter-react";
import { WalletMultiButton } from "@solana/wallet-adapter-react-ui";
import { LAMPORTS_PER_SOL } from "@solana/web3.js";
import { useCallback, useEffect, useState } from "react";

export default function WalletPanel() {
    const { publicKey, connecting, connected, disconnect } = useWallet();
    const [copied, setCopied] = useState(false);
    const [loading, setLoading] = useState(false);

    const formattedPublicKey = (address: string) => {
        if (!address) return "";
        return `${address.slice(0, 4)}...${address.slice(-4)}`;
    }

    const copyAddress = () => {
        if (!publicKey) return;
        navigator.clipboard.writeText(publicKey.toBase58());
        setCopied(true);
        setTimeout(() => setCopied(false), 1500);
    }

    const { connection } = useConnection();
    const [balance, setBalance] = useState<number>(0);
    const [network, setNetwork] = useState<string>("");

    const handleReset = useCallback(async () => {
        try {
            await disconnect();
        } catch {
        }
        localStorage.removeItem("walletName");
        window.location.reload();
    }, [disconnect])


    const fetchBalance = useCallback(async () => {
        if (!publicKey) return;
        const lamports = await connection.getBalance(publicKey);
        setBalance(lamports / LAMPORTS_PER_SOL);
    }, [publicKey, connection]);

    useEffect(() => {
        fetchBalance();
    }, [fetchBalance]);

    useEffect(() => {
        if (!publicKey) return;
        const id = connection.onAccountChange(publicKey, () => {
            fetchBalance();
        });
        return () => {
            connection.removeAccountChangeListener(id);
        };
    }, [fetchBalance, connection, publicKey]);

    useEffect(() => {
        const ep = connection.rpcEndpoint;
        if (ep.includes("devnet")) setNetwork("Devnet");
        else if (ep.includes("testnet")) setNetwork("Testnet");
        else if (ep.includes("mainnet")) setNetwork("Mainnet");
        else setNetwork("Localnet");
    }, [connection])


    return (
        <div className="flex flex-col items-center justify-center h-screen p-5">
            {connected ? (
                <div className="flex flex-col items-center gap-2">
                    <div className="flex items-center gap-2">
                        <span>Connected: {formattedPublicKey(publicKey?.toBase58() || "")}</span>
                        <button onClick={copyAddress} className="cursor-pointer text-green-500 hover:text-green-600 dark:hover:text-green-400 transition-colors">{copied ? "✓" : "Copy"}</button>
                    </div>
                    <div className="flex items-center gap-2">
                        <span>Balance: {balance.toFixed(4)} SOL</span>
                        <button onClick={fetchBalance} className="cursor-pointer text-green-500 hover:text-green-600 dark:hover:text-green-400 transition-colors">Refresh</button>
                    </div>
                    <div className="flex items-center gap-2">
                        <span className="ml-2 text-green-500">{network !== "" && "•"}</span><span className="ml-2">{network}</span>
                    </div>
                    <button onClick={handleReset} className="cursor-pointer text-red-500 hover:text-red-600 dark:hover:text-red-400 transition-colors">Disconnect</button>
                </div>
            ) : (
                <div className="flex flex-col items-center gap-4">
                    <WalletMultiButton />
                    {
                        connecting && (
                            <div className="flex flex-col items-center mt-4">
                                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900 dark:border-white mb-2"></div>
                                <span className="text-sm text-gray-500 mb-2">Підключення...</span>
                                <button onClick={handleReset} className="text-xs px-4 py-1.5 cursor-pointer border rounded hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
                                    x скинути
                                </button>
                            </div>
                        )
                    }
                </div>
            )}

        </div>
    );
}
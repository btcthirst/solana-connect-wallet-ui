"use client";

import Providers from "./components/Providers";
import WalletPanel from "./components/WalletPanel";

export default function Home() {
  return (
    <main className="flex flex-col items-center justify-center h-screen p-5">
      <h1 className="text-2xl font-bold mb-5">Solana Connect Wallet UI</h1>
      <Providers>
        <WalletPanel />
      </Providers>
    </main>
  );
}

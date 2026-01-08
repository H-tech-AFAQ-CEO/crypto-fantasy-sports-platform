import useSWR from "swr"
import { formatUSDC, getUSDCBalance } from "@/lib/wallet"

export function useUSDCBalance(walletAddress: string | null | undefined) {
  const {
    data: balance,
    isLoading,
    error,
  } = useSWR(
    walletAddress ? `usdc-balance-${walletAddress}` : null,
    async () => {
      if (!walletAddress) return null
      const bal = await getUSDCBalance(walletAddress)
      return formatUSDC(bal)
    },
    { refreshInterval: 10000 }, // Refresh every 10 seconds
  )

  return { balance: balance || "0", isLoading, error }
}

import { createPublicClient, http } from "viem"
import { base } from "viem/chains"

// Initialize Viem clients for Base chain
export const publicClient = createPublicClient({
  chain: base,
  transport: http(),
})

// USDC contract address on Base
export const USDC_ADDRESS = "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913"

// EasyPicks treasury wallet address (should be stored in env)
export const TREASURY_ADDRESS = process.env.NEXT_PUBLIC_TREASURY_ADDRESS || ""

// Get USDC balance for a wallet
export async function getUSDCBalance(address: string): Promise<string> {
  try {
    const abi = [
      {
        inputs: [{ name: "account", type: "address" }],
        name: "balanceOf",
        outputs: [{ name: "", type: "uint256" }],
        stateMutability: "view",
        type: "function",
      },
    ]

    const balance = await publicClient.readContract({
      address: USDC_ADDRESS,
      abi,
      functionName: "balanceOf",
      args: [address as `0x${string}`],
    })

    return (balance as bigint).toString()
  } catch (error) {
    console.error("Error fetching USDC balance:", error)
    return "0"
  }
}

// Format USDC balance (USDC has 6 decimals)
export function formatUSDC(amount: string | bigint): string {
  const num = typeof amount === "string" ? BigInt(amount) : amount
  const decimals = 6
  const divisor = BigInt(10 ** decimals)
  const whole = num / divisor
  const remainder = num % divisor
  const fraction = remainder.toString().padStart(decimals, "0").replace(/0+$/, "")

  if (fraction === "") {
    return whole.toString()
  }
  return `${whole}.${fraction}`
}

// Parse USDC amount to blockchain value
export function parseUSDC(amount: string): bigint {
  const [whole, fraction = ""] = amount.split(".")
  const decimals = 6
  const fractionPadded = fraction.padEnd(decimals, "0").slice(0, decimals)
  return BigInt(whole + fractionPadded)
}

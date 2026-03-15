import { usePrivy, useWallets } from '@privy-io/react-auth'
import { useConnection, useReadContract } from 'wagmi'
import { sepolia } from 'wagmi/chains'
import { erc20BalanceOfAbi } from '@/abis/erc20'
import { DISPLAY_TOKEN } from '@/constants/token'

/** 获取当前钱包的 XGL 链上余额（与 Header 地址一致：优先 useConnection，再 Privy 兜底） */
export function useXGLBalance() {
  const connection = useConnection()
  const { user } = usePrivy()
  const { wallets } = useWallets()
  const privyAddress =
    user?.wallet?.address ??
    (user?.linkedAccounts?.find((a: { type?: string }) => a.type === 'wallet') as { address?: string } | undefined)
      ?.address ??
    wallets?.[0]?.address ??
    ''
  const walletAddress = connection.address ?? privyAddress

  const { data: balanceOfResult, isFetching, isError, refetch } = useReadContract({
    address: DISPLAY_TOKEN.contractAddress as `0x${string}`,
    abi: erc20BalanceOfAbi,
    functionName: 'balanceOf',
    args: walletAddress ? [walletAddress as `0x${string}`] : undefined,
    chainId: sepolia.id,
    query: {
      enabled: !!walletAddress,
      refetchOnWindowFocus: false,
      staleTime: 30_000,
    },
  })

  const tokenBalance =
    balanceOfResult !== undefined
      ? (Number(balanceOfResult) / 10 ** DISPLAY_TOKEN.decimals).toLocaleString('en-US', {
        maximumFractionDigits: DISPLAY_TOKEN.decimals,
      })
      : null

  const balanceLabel = isFetching ? 'Loading...' : isError ? '--' : tokenBalance ?? '--'

  const refetchBalance = () => {
    if (walletAddress) void refetch()
  }

  return { tokenBalance, balanceLabel, refetchBalance }
}

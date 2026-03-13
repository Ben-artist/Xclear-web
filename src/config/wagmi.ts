import { createConfig, http } from 'wagmi'
import { sepolia } from 'wagmi/chains'

/** 仅用于链上只读（如 balanceOf），代币在 Sepolia */
export const wagmiConfig = createConfig({
  chains: [sepolia],
  transports: {
    [sepolia.id]: http(),
  },
})

import { createConfig, http } from 'wagmi'
import { sepolia } from 'wagmi/chains'

const sepoliaRpcUrl = import.meta.env.VITE_SEPOLIA_RPC_URL ?? 'https://sepolia.infura.io/v3/28b48ace2abf40e4ad15359cf9e3a39d'

export const wagmiConfig = createConfig({
  chains: [sepolia],
  transports: {
    [sepolia.id]: http(sepoliaRpcUrl),
  },
})
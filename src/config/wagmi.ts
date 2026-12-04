import { createConfig, http } from 'wagmi';
import { sepolia } from 'wagmi/chains';
import { injected } from 'wagmi/connectors';

export const TARGET_CHAIN = sepolia;

export const wagmiConfig = createConfig({
  chains: [sepolia],
  multiInjectedProviderDiscovery: true,
  connectors: [injected()],
  transports: {
    // THIS IS THE ONLY LINE THAT CHANGED. We added the URL inside http().
    [sepolia.id]: http('https://ethereum-sepolia-rpc.publicnode.com'),
  },
});

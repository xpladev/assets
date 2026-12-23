module.exports = {
  mainnet: {
    '8E27BA2D5493AF5636760E354E46004562C46AB7EC0CC4C1CA14E9E20E2545B5': {
      denom:
        'ibc/8E27BA2D5493AF5636760E354E46004562C46AB7EC0CC4C1CA14E9E20E2545B5',
      path: 'transfer/channel-0',
      base_denom: 'uusdc',
      symbol: 'USDC.eth.axl',
      name: 'Axelar USD Coin',
      icon: 'https://assets.xpla.io/icon/svg/ibc/axlUSDC.svg',
      decimals: 6,
    },
    FC6C34533ECF1AAD296E41A70D8F16089E90D436904B56EDE19342D6DE172B82: {
      denom:
        'ibc/FC6C34533ECF1AAD296E41A70D8F16089E90D436904B56EDE19342D6DE172B82',
      path: 'transfer/channel-16',
      base_denom: 'uusdc',
      symbol: 'USDC',
      name: 'Noble USD Coin',
      icon: 'https://assets.xpla.io/icon/svg/ibc/axlUSDC.svg',
      decimals: 6,
    },
    C09A0FFBA11313A32D42A58D820190E71E9D0D5AB3E841C0391EB9A623E07F4B: {
      denom:
        'ibc/C09A0FFBA11313A32D42A58D820190E71E9D0D5AB3E841C0391EB9A623E07F4B',
      path: 'transfer/channel-6',
      base_denom: 'uatom',
      symbol: 'ATOM',
      name: 'Cosmoshub ATOM Coin',
      icon: 'https://assets.xpla.io/icon/svg/ibc/ATOM.svg',
      decimals: 6,
    },
    'AF463B6FC78E0E6068C37DF909C6B5859067BFEDA858A14218A5397794EACF48': {
      denom:
        'ibc/AF463B6FC78E0E6068C37DF909C6B5859067BFEDA858A14218A5397794EACF48',
      path: 'transfer/channel-6/transfer/channel-220',
      base_denom: 'erc20:0xa00C59fF5a080D2b954d0c75e46E22a0c371235a',
      symbol: 'USDC.inj',
      name: 'Injective USD Coin',
      icon: 'https://assets.xpla.io/icon/svg/ibc/USDC.svg',
      decimals: 6,
    },
    F61EC07441016D3F4507529C1FCCA547C4C19FB8E618CA6222068E01A8F9739B: {
      denom:
        'ibc/F61EC07441016D3F4507529C1FCCA547C4C19FB8E618CA6222068E01A8F9739B',
      path: 'transfer/channel-9',
      base_denom:
        'factory/osmo1z6r6qdknhgsc0zeracktgpcxf43j6sekq07nw8sxduc9lg0qjjlqfu25e3/alloyed/allBTC',
      symbol: 'allBTC',
      name: 'Osmosis Alloyed Bitcoin',
      icon: 'https://assets.xpla.io/icon/svg/ibc/BTC.svg',
      decimals: 8,
    },
  },
  testnet: {
    '5BDD47E9E73BF91C14497E254F0A751F1A7D3A6084343F66EA7CEE834A384651': {
      denom:
        'ibc/5BDD47E9E73BF91C14497E254F0A751F1A7D3A6084343F66EA7CEE834A384651',
      path: 'transfer/channel-0',
      base_denom: 'uausdc',
      symbol: 'USDC.eth.axl',
      name: 'Axelar USD Coin',
      icon: 'https://assets.xpla.io/icon/svg/ibc/axlUSDC.svg',
      decimals: 6,
    },
  },
};

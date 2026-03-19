# Doge-Eth Bounty Contract Verification

**Contract Address:** `0xdbf03b407c01e7cd3cbea99509d93f8dddc8c6fb`  
**Network:** Ethereum Mainnet  
**Deploy Block:** 762866  
**Deploy Date:** December 28, 2015  
**Deployer:** `0xd1220a0cf47c7b9be7a2e6ba89f429762e7b9adb` (Vitalik Buterin early address)  
**Deploy TX:** `0xf8995e0d26f1347209e348f177c4167d0ff62bcb0c6bf98e26a9eab9dfa444ec`

## What is this?

The "Doge-Eth Bounty" was a **Congress/DAO contract** deployed by Vitalik Buterin to manage a bounty for bridging Dogecoin to Ethereum. It is based on the official Ethereum "Blockchain Congress" tutorial published on ethereum.org in December 2015.

The contract allowed approved members to submit and vote on proposals for releasing bounty funds. Over 100 transactions were made on this contract, including significant ETH deposits (500 ETH, 4500 ETH) representing the bounty pool.

## Source

This is the **Congress contract** from the Ethereum DAO tutorial, published on ethereum.org on December 28, 2015:
- Source: https://github.com/ethereum/ethereum-org/blob/ac2f65b5f27b59b92b5a8cfa7e5e64e2e7e92282/views/content/dao.md
- Author: Ethereum Foundation (tutorial)

## Compiler

- **Compiler:** `solc v0.1.7+commit.b4e666cc`  
- **Optimizer:** Enabled  
- **Contract:** `Congress`  

## Verification

| | Compiled | On-Chain |
|---|---|---|
| Runtime bytecode | 4582 bytes | 4582 bytes |
| Creation bytecode | 5229 bytes | 5229 bytes |
| Match | ✅ **Exact** | ✅ **Exact** |

Both runtime and creation bytecode match **byte-for-byte**.

## Constructor Arguments

The contract was deployed with:
- `minimumQuorumForProposals`: 0
- `minutesForDebate`: 10000 (≈ 7 days)
- `marginOfVotesForMajority`: 0
- `congressLeader`: `0x0000...0000` (use msg.sender = deployer = Vitalik)

## Notable Transactions

- Dec 28, 2015: Contract deployed
- Multiple members added by Vitalik (changeMembership calls)
- Jan 19, 2016: 100 ETH deposited
- Jan 20-21, 2016: 500 ETH + 4500 ETH deposited (massive bounty pool!)
- Multiple vote/executeProposal transactions by members

## Verification Steps

```bash
./verify.sh
```

## Historical Significance

This contract represents Ethereum's early vision for decentralized governance. Deployed by Vitalik himself, it used the first publicly available DAO/Congress pattern from ethereum.org to manage cross-chain bridging incentives. The contract accumulated **over 5,000 ETH** in bounty funds and had 100+ governance transactions from multiple prominent early Ethereum addresses.

# Doge-Eth Bounty Contract Verification

**Contract Address:** `0xdbf03b407c01e7cd3cbea99509d93f8dddc8c6fb`  
**Network:** Ethereum Mainnet  
**Deploy Block:** 762866  
**Deploy Date:** December 28, 2015  
**Deployer:** `0xd1220a0cf47c7b9be7a2e6ba89f429762e7b9adb` (Vitalik Buterin early address)  
**Deploy TX:** `0xf8995e0d26f1347209e348f177c4167d0ff62bcb0c6bf98e26a9eab9dfa444ec`

## What is this?

The "Doge-Eth Bounty" was a **Congress/DAO contract** deployed by Vitalik Buterin to manage a bounty for bridging Dogecoin to Ethereum. It is the official Ethereum "Blockchain Congress" tutorial contract from ethereum.org (December 2015).

The contract allowed approved members to submit and vote on proposals for releasing bounty funds. Over 100 transactions were made on this contract, including significant ETH deposits (500 ETH, 4500 ETH) representing the bounty pool.

## Source

This is the **Congress contract** from the Ethereum DAO tutorial, published on ethereum.org on December 28, 2015:
- Source: https://github.com/ethereum/ethereum-org/blob/ac2f65b5f27b59b92b5a8cfa7e5e64e2e7e92282/views/content/dao.md
- Author: Ethereum Foundation (tutorial)

## Compiler Verification

Multiple Solidity compiler versions produce exact matches:

| Compiler | Runtime | Creation |
|---|---|---|
| `soljson-v0.1.6+commit.d41f8b7c` (optimizer ON) | ✅ 4582 bytes | ✅ 5229 bytes |
| `soljson-v0.1.7+commit.b4e666cc` (optimizer ON) | ✅ 4582 bytes | ✅ 5229 bytes |

Both versions were active during December 2015. v0.1.6 is confirmed as the primary compiler; v0.1.7 independently produces an identical match.

## Constructor Arguments

| Parameter | Value | Meaning |
|---|---|---|
| `minimumQuorumForProposals` | 0 | No minimum quorum required |
| `minutesForDebate` | 10000 (≈ 7 days) | Voting period |
| `marginOfVotesForMajority` | 0 | Simple majority required |
| `congressLeader` | `0x0000...0000` | Use msg.sender (Vitalik) as owner |

## Notable Transactions

- Dec 28, 2015: Contract deployed (same day as ethereum.org tutorial commit!)
- Multiple members added by Vitalik (changeMembership calls)
- Jan 19, 2016: 100 ETH deposited
- Jan 20-21, 2016: 500 ETH + 4500 ETH deposited (massive bounty pool!)
- Multiple vote/executeProposal transactions by members

## Related Resources

- [EthereumHistory page](https://ethereumhistory.com/contract/0xdbf03b407c01e7cd3cbea99509d93f8dddc8c6fb) — "Doge-ETH Bounty DAO"
- [Primary verification repo](https://github.com/cartoonitunes/congress-verification) — First crack (soljson v0.1.6)
- [Etherscan](https://etherscan.io/address/0xdbf03b407c01e7cd3cbea99509d93f8dddc8c6fb)
- [Source commit](https://github.com/ethereum/ethereum-org/blob/ac2f65b5/views/content/dao.md)

## Verification Steps

```bash
node verify.js
```

## Historical Significance

This contract represents Ethereum's early vision for decentralized governance. Deployed by Vitalik himself **on the same day** the ethereum.org tutorial was committed, it was a live implementation of the community's first publicly-published DAO pattern. It accumulated **over 5,000 ETH** in bounty funds and had 100+ governance transactions, serving as proof-of-concept for cross-chain incentive coordination (Doge↔ETH bridging).

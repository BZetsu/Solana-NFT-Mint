# Mint and Send NFT

Minted and transferred an NFT on Solana devnet.

## NFT Image

![MyRug NFT](ts/generug.png)

## Details

- **NFT Name:** MyRug (MRUG)
- **Mint Address:** `GqZHgnkwaghwzXFogb6Rovxgsh2fuzY1ahHZ8ZFhvw5N`

## Transaction Hashes

**Mint TX:**
[`R3QJXPhVztgHMqtUzo36v87U3aw6M51QHrFX3fH9DWhhNRSdQ6JmzU415iKA6RdpLK9pER6CUvh5KvW5kuUFv7N`](https://explorer.solana.com/tx/R3QJXPhVztgHMqtUzo36v87U3aw6M51QHrFX3fH9DWhhNRSdQ6JmzU415iKA6RdpLK9pER6CUvh5KvW5kuUFv7N?cluster=devnet)

**Recipient:** `7UgvM278LUwiEkWvoT15ySt4bH9ppP2N25q9EXKd7roJ`

**Transfer TX:**
[`3VYxyNWaJqBk5u1NCKfedzHS3X3qp27NBXoHeEXDbLvrmQ13UZnc7693XbsUF3J8ajiPt8V9UeZgTM2LbqmMAsg3`](https://explorer.solana.com/tx/3VYxyNWaJqBk5u1NCKfedzHS3X3qp27NBXoHeEXDbLvrmQ13UZnc7693XbsUF3J8ajiPt8V9UeZgTM2LbqmMAsg3?cluster=devnet)

## Reflection

**Problem:** Trading NFTs peer-to-peer requires trust. One person sends first, the other might not send back. There is no guarantee of an atomic swap — if someone disappears after receiving your NFT, you lose it with no recourse.

**Solution:** An on-chain escrow program that holds both NFTs until both parties have deposited. Only when both sides are fulfilled does the swap execute. If either party backs out, the NFT is returned to the original owner.

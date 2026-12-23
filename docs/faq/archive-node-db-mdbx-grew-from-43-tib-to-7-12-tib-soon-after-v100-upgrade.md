---
title: "Archive node: db/ (MDBX) grew from ~4.3 TiB to ~7-12 TiB soon after v1.0.0 upgrade - BSC FAQs"
---

### Archive node: db/ (MDBX) grew from ~4.3 TiB to ~7-12 TiB soon after v1.0.0 upgrade

### Problem
After upgrading a BSC mainnet archive node to `reth-bsc` v1.0.0, the `db/` directory (MDBX database) may grow significantly (e.g., from ~4.3 TiB to ~7-12 TiB). In the reported case, the node used `--db.sync-mode=safe-no-sync`. A maintainer noted that the MDBX freelist can grow significantly with this mode and recommended the following diagnostic and recovery steps. The thread does not contain a successful retest confirming the cause or recovery.

### Solution
First try the recommended sync mode and observe whether growth stabilizes. If the freelist occupies substantial space, consider offline compaction to reclaim it.

1.  **Change Sync Mode**:
    Update your startup flags or configuration to use `--db.sync-mode=durable`. Observe whether growth stabilizes; this is a recommendation, not a confirmed outcome for the reported nodes.

2.  **Inspect Freelist Statistics**:
    Verify the space occupied by the freelist using the following command:
    ```bash
    reth-bsc db --chain bsc --datadir /your/data/dir stats
    ```

3.  **Compact the Database**:
    To reclaim the unused space, stop the node and perform a database compaction. **Ensure you have sufficient disk space** to hold a full copy of the database during the process.

    ```bash
    # Compact the database to a new file
    reth-bsc db --chain bsc --datadir /your/data/dir \
      --db.page-size 8KB --db.max-size 12TB \
      copy -c /your/data/dir/db/mdbx.compact.dat &&
    # Replace only after the copy succeeds
    cd /your/data/dir/db &&
    test ! -e mdbx.original.dat &&
    mv mdbx.dat mdbx.original.dat &&
    mv mdbx.compact.dat mdbx.dat
    ```
    
    Keep the `mdbx.original.dat` backup until you have confirmed the node starts and syncs correctly with the compacted file. After verification, the backup can be deleted to free up space.

---

Applies to: reth-bsc v1.0.0 (reported archive-node case)

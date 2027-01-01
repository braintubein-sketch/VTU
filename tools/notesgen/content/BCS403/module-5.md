---
code: BCS403
subject: Database Management Systems
scheme: VTU 2022 Scheme
module: 5
title: Concurrency Control and NOSQL Databases
syllabus: Concurrency control in databases: two-phase locking techniques, concurrency control based on timestamp ordering, multiversion concurrency control techniques, validation concurrency control techniques, granularity of data items and multiple granularity locking. NOSQL databases and big data storage systems: introduction to NOSQL systems, the CAP theorem, document-based NOSQL systems and MongoDB, NOSQL key-value stores, column-based or wide column NOSQL systems, NOSQL graph databases and Neo4j. (Texts: 1. Ramez Elmasri and Shamkant B. Navathe, Fundamentals of Database Systems, 7th edition; 2. Ramakrishnan and Gehrke, Database Management Systems, 3rd edition)
---

# 5.1 Two-Phase Locking Techniques

**Concurrency control protocols** are rules that guarantee serializable schedules, so that no schedule has to be tested afterwards. The most common one uses **locks**. A **lock** is a variable of a data item that describes its state: which operations are allowed now.

## 5.1.1 Types of locks

**1. Binary lock:** two states, locked (1) and unlocked (0). Before every read or write a transaction calls lock_item(X), and after the last use unlock_item(X). Only one transaction can hold the item. It is simple but too strict, because two readers cannot work together.

```text
lock_item(X):
 B: if LOCK(X) = 0
       then LOCK(X) <- 1
    else begin
       wait (until LOCK(X) = 0 and the lock manager wakes up the transaction);
       go to B
    end;

unlock_item(X):
    LOCK(X) <- 0;
    if any transactions are waiting, wake up one of them;
```

These two operations are **indivisible units** (critical sections). The **lock manager** of the DBMS keeps a *lock table* with (item, LOCK, transaction) and a queue of waiting transactions.

**2. Shared/exclusive (read/write) lock:** three states: read-locked, write-locked, unlocked.

| Lock held by another transaction | read_lock (shared) asked | write_lock (exclusive) asked |
|---|---|---|
| None | Given | Given |
| Shared | **Given** | Wait |
| Exclusive | Wait | Wait |

- Many transactions can read at the same time, but only one can write.
- **Upgrade (lock conversion):** read_lock(X) becomes write_lock(X) if T is the only reader. **Downgrade:** write_lock(X) becomes read_lock(X).

**3. Certify lock:** used with multiversion 2PL.

Locks alone do **not** guarantee serializability. The position of the lock and unlock operations matters.

## 5.1.2 The two-phase locking protocol (2PL)

**A transaction follows 2PL if all its locking operations come before its first unlock operation.**

1. **Expanding (growing) phase:** new locks can be taken, none can be released. Upgrades are allowed only here.
2. **Shrinking phase:** locks can be released, but no new lock can be taken. Downgrades are allowed only here.

:::fig Number of locks held: basic 2PL and strict 2PL
type: draw
size: 460 141
arrow 34 29.6 212 29.6 navy
arrow 34 29.6 34 125.6 navy
text 212 17 "time" right size=6.6
text 30 129 "locks" left size=6.6
pline 42.0 29.6 42.0 45.6 62.0 45.6 62.0 61.6 82.0 61.6 82.0 77.6 102.0 77.6 102.0 93.6 128.0 93.6 128.0 77.6 146.0 77.6 146.0 61.6 164.0 61.6 164.0 45.6 182.0 45.6 182.0 29.6 navy
line 128 29.6 128 111.6 hidden
text 85 103 "growing" center bold size=7
text 160 103 "shrinking" center bold size=7
text 123 7 "Basic 2PL" center italic size=7
arrow 262 29.6 440 29.6 navy
arrow 262 29.6 262 125.6 navy
text 440 17 "time" right size=6.6
text 258 129 "locks" left size=6.6
pline 270.0 29.6 270.0 45.6 292.0 45.6 292.0 61.6 314.0 61.6 314.0 77.6 336.0 77.6 336.0 93.6 408.0 93.6 408.0 29.6 navy
line 408 93.6 408 111.6 hidden
text 408 116 "commit" center bold size=7
text 351 7 "Strict 2PL (exclusive locks)" center italic size=7
:::

If every transaction follows 2PL, **every schedule is serializable**. The price is less concurrency, and deadlock is possible.

:::note Example 1 (Does it follow 2PL?)
**Question.** X = 20 and Y = 30. T1 computes X = X + Y and T2 computes Y = X + Y. Check whether T1 follows 2PL, and correct it.

| T1 | T1 corrected |
|---|---|
| read_lock(Y); read(Y) | read_lock(Y); read(Y) |
| **unlock(Y)** | **write_lock(X)** |
| **write_lock(X)** | **unlock(Y)** |
| read(X); X = X + Y; write(X) | read(X); X = X + Y; write(X) |
| unlock(X) | unlock(X) |

**Solution.** In the first version unlock(Y) comes before write_lock(X): it does **not** follow 2PL. If T2 is written in the same way, both can read the old values: the result is X = 50, Y = 50.

The serial results are T1, T2: X = 50, Y = 80; and T2, T1: X = 70, Y = 50. So (50, 50) is **wrong**: the schedule is not serializable.

In the corrected version all the locks come before the first unlock, so it follows 2PL.
:::

## 5.1.3 Types of 2PL

| Type | Rule | Property |
|---|---|---|
| **Basic** | Locks first, unlocks later | Serializable; deadlock possible |
| **Conservative (static)** | All the locks are taken **before the start**. If one is not free, none is taken | **Deadlock-free**; the items must be known before |
| **Strict** | **Exclusive** locks are kept until commit or abort | Strict schedules; deadlock possible; **most used** |
| **Rigorous** | **All** locks are kept until commit or abort | Easier to implement than strict |

## 5.1.4 Deadlock

A **deadlock** occurs when each transaction of a set waits for an item that is locked by another transaction of the set.

*Example:* T1 holds Y and waits for X; T2 holds X and waits for Y.

:::fig Deadlock of two transactions and its wait-for graph
type: draw
size: 460 107
poly 75.0 55 74.9 56.6 74.7 58.1 74.3 59.6 73.7 61.1 73.0 62.5 72.1 63.8 71.1 65 70.0 66.1 68.8 67.1 67.5 68 66.1 68.7 64.6 69.3 63.1 69.7 61.6 69.9 60.0 70 58.4 69.9 56.9 69.7 55.4 69.3 53.9 68.7 52.5 68 51.2 67.1 50.0 66.1 48.9 65 47.9 63.8 47.0 62.5 46.3 61.1 45.7 59.6 45.3 58.1 45.1 56.6 45.0 55 45.1 53.4 45.3 51.9 45.7 50.4 46.3 48.9 47.0 47.5 47.9 46.2 48.9 45 50.0 43.9 51.2 42.9 52.5 42 53.9 41.3 55.4 40.7 56.9 40.3 58.4 40.1 60.0 40 61.6 40.1 63.1 40.3 64.6 40.7 66.1 41.3 67.5 42 68.8 42.9 70.0 43.9 71.1 45 72.1 46.2 73.0 47.5 73.7 48.9 74.3 50.4 74.7 51.9 74.9 53.4 thin fill=blue
text 60 52.4 "T1" center bold size=7.4
poly 205.0 55 204.9 56.6 204.7 58.1 204.3 59.6 203.7 61.1 203.0 62.5 202.1 63.8 201.1 65 200.0 66.1 198.8 67.1 197.5 68 196.1 68.7 194.6 69.3 193.1 69.7 191.6 69.9 190.0 70 188.4 69.9 186.9 69.7 185.4 69.3 183.9 68.7 182.5 68 181.2 67.1 180.0 66.1 178.9 65 177.9 63.8 177.0 62.5 176.3 61.1 175.7 59.6 175.3 58.1 175.1 56.6 175.0 55 175.1 53.4 175.3 51.9 175.7 50.4 176.3 48.9 177.0 47.5 177.9 46.2 178.9 45 180.0 43.9 181.2 42.9 182.5 42 183.9 41.3 185.4 40.7 186.9 40.3 188.4 40.1 190.0 40 191.6 40.1 193.1 40.3 194.6 40.7 196.1 41.3 197.5 42 198.8 42.9 200.0 43.9 201.1 45 202.1 46.2 203.0 47.5 203.7 48.9 204.3 50.4 204.7 51.9 204.9 53.4 thin fill=blue
text 190 52.4 "T2" center bold size=7.4
poly 108 81 142 81 142 101 108 101 thin fill=cream
text 125 88.4 "X" center size=7.2
poly 108 9 142 9 142 29 108 29 thin fill=cream
text 125 16.4 "Y" center size=7.2
arrow 71 66 107 87 red
arrow 143 87 179 66 navy
arrow 179 44 143 23 red
arrow 107 23 71 44 navy
text 66 82.4 "waits for X" center size=6.6
text 186 82.4 "held by T2" center size=6.6
text 64 20.4 "held by T1" center size=6.6
text 188 20.4 "waits for Y" center size=6.6
line 245 7 245 101 hidden
poly 315.0 55 314.9 56.6 314.7 58.1 314.3 59.6 313.7 61.1 313.0 62.5 312.1 63.8 311.1 65 310.0 66.1 308.8 67.1 307.5 68 306.1 68.7 304.6 69.3 303.1 69.7 301.6 69.9 300.0 70 298.4 69.9 296.9 69.7 295.4 69.3 293.9 68.7 292.5 68 291.2 67.1 290.0 66.1 288.9 65 287.9 63.8 287.0 62.5 286.3 61.1 285.7 59.6 285.3 58.1 285.1 56.6 285.0 55 285.1 53.4 285.3 51.9 285.7 50.4 286.3 48.9 287.0 47.5 287.9 46.2 288.9 45 290.0 43.9 291.2 42.9 292.5 42 293.9 41.3 295.4 40.7 296.9 40.3 298.4 40.1 300.0 40 301.6 40.1 303.1 40.3 304.6 40.7 306.1 41.3 307.5 42 308.8 42.9 310.0 43.9 311.1 45 312.1 46.2 313.0 47.5 313.7 48.9 314.3 50.4 314.7 51.9 314.9 53.4 thin fill=blue
text 300 52.4 "T1" center bold size=7.4
poly 415.0 55 414.9 56.6 414.7 58.1 414.3 59.6 413.7 61.1 413.0 62.5 412.1 63.8 411.1 65 410.0 66.1 408.8 67.1 407.5 68 406.1 68.7 404.6 69.3 403.1 69.7 401.6 69.9 400.0 70 398.4 69.9 396.9 69.7 395.4 69.3 393.9 68.7 392.5 68 391.2 67.1 390.0 66.1 388.9 65 387.9 63.8 387.0 62.5 386.3 61.1 385.7 59.6 385.3 58.1 385.1 56.6 385.0 55 385.1 53.4 385.3 51.9 385.7 50.4 386.3 48.9 387.0 47.5 387.9 46.2 388.9 45 390.0 43.9 391.2 42.9 392.5 42 393.9 41.3 395.4 40.7 396.9 40.3 398.4 40.1 400.0 40 401.6 40.1 403.1 40.3 404.6 40.7 406.1 41.3 407.5 42 408.8 42.9 410.0 43.9 411.1 45 412.1 46.2 413.0 47.5 413.7 48.9 414.3 50.4 414.7 51.9 414.9 53.4 thin fill=blue
text 400 52.4 "T2" center bold size=7.4
pline 308.0 68 330.0 81 370.0 81 388.0 70 navy
arrow 384 72.5 390 68.5 navy
pline 392.0 42 370.0 29 330.0 29 312.0 40 navy
arrow 316 37.5 310 41.5 navy
text 350 86.4 "waits for X" center size=6.6
text 350 16.4 "waits for Y" center size=6.6
:::

**Deadlock prevention protocols**

- Lock all the items before the start (conservative 2PL), or lock the items in a fixed order.
- **Timestamp methods:** the **timestamp TS(T)** is a unique number given at the start. An older transaction has a smaller timestamp. Let T_{i} ask for an item that is locked by T_{j}:

| Case | Wait-die | Wound-wait |
|---|---|---|
| T_{i} is **older** than T_{j} | T_{i} **waits** | T_{j} is aborted (T_{i} *wounds* T_{j}) |
| T_{i} is **younger** than T_{j} | T_{i} is aborted (*dies*) | T_{i} **waits** |

In both schemes the **younger** transaction is aborted. It starts again later with the **same timestamp**, so it becomes older and is not aborted for ever. There is no deadlock, because the waiting goes only in one direction.

- **No waiting:** if the lock is not free, abort at once and try again later.
- **Cautious waiting:** T_{i} may wait only if T_{j} itself is not waiting; otherwise T_{i} is aborted.

**Deadlock detection:** the system keeps a **wait-for graph**. An edge T_{i} → T_{j} means that T_{i} waits for T_{j}. A **cycle** means deadlock. Then a victim is chosen and aborted (**victim selection**): a young transaction with few updates. **Timeouts** are a simpler way: a transaction that waits too long is aborted.

**Starvation:** a transaction waits for ever, or is chosen as victim again and again, while others go on. Remedy: a first-come-first-served queue, or a higher priority after every waiting or abort. Wait-die and wound-wait avoid starvation.

:::note Example 2 (Wait-die and wound-wait)
**Question.** TS(T1) = 5, TS(T2) = 10, TS(T3) = 15. T2 holds the item X. What happens when (a) T1 and (b) T3 ask for X?

**Solution.**

| Request | Wait-die | Wound-wait |
|---|---|---|
| (a) T1 is older than T2 | T1 waits | T2 is aborted, T1 gets X |
| (b) T3 is younger than T2 | T3 is aborted | T3 waits |
:::

# 5.2 Concurrency Control Based on Timestamp Ordering

There are **no locks**, so **deadlock is impossible**. The schedule is equivalent to the serial order of the timestamps. Each item X has two values:

- **read_TS(X):** the largest timestamp of the transactions that have read X
- **write_TS(X):** the largest timestamp of the transactions that have written X

## 5.2.1 Basic timestamp ordering (TO)

**T issues write_item(X):**

1. If read_TS(X) > TS(T) **or** write_TS(X) > TS(T): abort and roll back T. A younger transaction has already used X.
2. Otherwise do the write, and set write_TS(X) = TS(T).

**T issues read_item(X):**

1. If write_TS(X) > TS(T): abort and roll back T.
2. Otherwise do the read, and set read_TS(X) = the larger of TS(T) and read_TS(X).

An aborted transaction starts again with a **new** timestamp. Cascading rollback and **cyclic restart** (starvation) are possible.

**Strict TO:** if T reads or writes X and write_TS(X) < TS(T), T waits until the transaction that wrote X has committed or aborted. The schedules are strict and conflict serializable.

**Thomas's write rule:** it rejects fewer writes. For write_item(X):

1. If read_TS(X) > TS(T): abort T.
2. If write_TS(X) > TS(T): **ignore the write** and go on. The value is already out of date.
3. Otherwise do the write, and set write_TS(X) = TS(T).

It does not guarantee conflict serializability, but view serializability.

:::note Example 3 (Basic timestamp ordering)
**Question.** TS(T1) = 10, TS(T2) = 20, TS(T3) = 30. At the start all the values are 0. Execute r2(X); w3(X); r1(Y); w2(X); r3(Y); w1(Y).

**Solution.**

| Operation | Check | Action | read_TS(X) | write_TS(X) | read_TS(Y) | write_TS(Y) |
|---|---|---|---|---|---|---|
| r2(X) | 0 > 20? No | Read | 20 | 0 | 0 | 0 |
| w3(X) | 20 > 30? No; 0 > 30? No | Write | 20 | 30 | 0 | 0 |
| r1(Y) | 0 > 10? No | Read | 20 | 30 | 10 | 0 |
| w2(X) | 20 > 20? No; **30 > 20? Yes** | **Abort T2** | 20 | 30 | 10 | 0 |
| r3(Y) | 0 > 30? No | Read | 20 | 30 | 30 | 0 |
| w1(Y) | **30 > 10? Yes** | **Abort T1** | 20 | 30 | 30 | 0 |

With Thomas's write rule, w2(X) is **ignored** and T2 goes on. T1 is aborted in both cases, because a younger transaction has already read Y.
:::

# 5.3 Multiversion Concurrency Control Techniques

The old values of an item are kept. When an item is written, the system makes a **new version**. A read that would be rejected gets an **older version** instead. So reads are never rejected, but more storage is needed.

## 5.3.1 Multiversion based on timestamp ordering

Each version X_{i} has its value, read_TS(X_{i}) and write_TS(X_{i}).

- **T issues write_item(X):** let X_{i} be the version with the highest write_TS(X_{i}) ≤ TS(T). If read_TS(X_{i}) > TS(T), abort T. Otherwise make a new version X_{j} with read_TS(X_{j}) = write_TS(X_{j}) = TS(T).
- **T issues read_item(X):** find the version X_{i} with the highest write_TS(X_{i}) ≤ TS(T). Return its value, and set read_TS(X_{i}) to the larger of TS(T) and read_TS(X_{i}).

:::note Example 4 (Choosing a version)
**Question.** X has the versions X1 (write_TS 5, read_TS 12), X2 (write_TS 15, read_TS 18) and X3 (write_TS 25, read_TS 25). What happens with (a) a read by T with TS = 20; (b) a write by T with TS = 10; (c) a write by T with TS = 20?

**Solution.**

- (a) The highest write_TS ≤ 20 is 15, so **X2** is read. read_TS(X2) becomes 20.
- (b) The version is X1 (5 ≤ 10). read_TS(X1) = 12 > 10, so T is **aborted**.
- (c) The version is X2 (15 ≤ 20), and read_TS(X2) = 18 is not larger than 20. A **new version** with write_TS = 20 and read_TS = 20 is made. (If (a) has run before, read_TS(X2) = 20 is still not larger than 20.)
:::

## 5.3.2 Multiversion 2PL with certify locks

There are three lock modes: **read, write** and **certify**. An item has one *committed* version X, and a second version X′ while a transaction writes it.

| Held \ asked | Read | Write | Certify |
|---|---|---|---|
| **Read** | Yes | **Yes** | No |
| **Write** | **Yes** | No | No |
| **Certify** | No | No | No |

- Other transactions can read the committed version X **while one** transaction has the write lock and works on X′.
- Before T commits, it must get a **certify lock** on all the items that it has written. So it waits until the readers have finished. Then X′ becomes the committed version.
- No cascading aborts, but a deadlock is possible.

# 5.4 Validation (Optimistic) Techniques and Snapshot Isolation

**Optimistic** methods make **no check while the transaction runs**. The updates are made on local copies. It works well if there are few conflicts. There are three phases:

:::fig The three phases of optimistic concurrency control
type: flow
Read phase | read committed values; update local copies | blue
Validation phase | would it break serializability? | cream
Write phase | valid: copy to the database; else: restart | green
:::

For each transaction the system keeps the **read_set**, the **write_set**, and the start and end times of the phases. T_{i} is valid if, for **every** T_{j} that has committed or is in its validation phase, **one** of these conditions holds:

1. T_{j} completes its write phase before T_{i} starts its read phase.
2. T_{i} starts its write phase after T_{j} completes its write phase, and read_set(T_{i}) ∩ write_set(T_{j}) is empty.
3. Both read_set(T_{i}) and write_set(T_{i}) have no item in common with write_set(T_{j}), and T_{j} completes its read phase before T_{i} completes its read phase.

If no condition holds, T_{i} is aborted and started again later.

**Snapshot isolation:** a transaction sees the database state (the *snapshot*) that was committed when it started. Reads need no read locks. At the commit only **write–write conflicts** are checked: the *first committer wins*. Dirty reads, nonrepeatable reads and phantoms do not occur, but rare anomalies (*write skew*) are possible.

# 5.5 Granularity of Data Items and Multiple Granularity Locking

The size of the data item that is locked is the **granularity**: a field, a record, a disk block, a file or the whole database.

| | Fine granularity (small items) | Coarse granularity (large items) |
|---|---|---|
| Degree of concurrency | High | Low |
| Number of locks, overhead | High | Low |
| Good for | A transaction that uses few records | A transaction that uses many records of a file |

The best size depends on the transaction. So the system should support **several levels** of locks.

:::fig Granularity hierarchy for locking
type: draw
size: 460 157
text 6 139.4 "database" left italic size=6.8
text 6 97.4 "files" left italic size=6.8
text 6 55.4 "pages" left italic size=6.8
text 6 13.4 "records" left italic size=6.8
poly 228 133 272 133 272 151 228 151 thin fill=lav
text 250 139.4 "db" center size=7.2
line 250 133 150 109 navy
line 250 133 350 109 navy
poly 133 91 167 91 167 109 133 109 thin fill=blue
text 150 97.4 "f1" center size=7.2
poly 333 91 367 91 367 109 333 109 thin fill=blue
text 350 97.4 "f2" center size=7.2
line 150 91 100 67 navy
line 150 91 200 67 navy
line 350 91 300 67 navy
line 350 91 400 67 navy
poly 83 49 117 49 117 67 83 67 thin fill=cream
text 100 55.4 "p1" center size=7.2
poly 183 49 217 49 217 67 183 67 thin fill=cream
text 200 55.4 "p2" center size=7.2
poly 283 49 317 49 317 67 283 67 thin fill=cream
text 300 55.4 "p3" center size=7.2
poly 383 49 417 49 417 67 383 67 thin fill=cream
text 400 55.4 "p4" center size=7.2
line 100 49 77 25 navy
line 100 49 123 25 navy
line 200 49 177 25 navy
line 200 49 223 25 navy
line 300 49 277 25 navy
line 300 49 323 25 navy
line 400 49 377 25 navy
line 400 49 423 25 navy
poly 60 7 94 7 94 25 60 25 thin fill=green
text 77 13.4 "r1" center size=7.2
poly 106 7 140 7 140 25 106 25 thin fill=green
text 123 13.4 "r2" center size=7.2
poly 160 7 194 7 194 25 160 25 thin fill=green
text 177 13.4 "r3" center size=7.2
poly 206 7 240 7 240 25 206 25 thin fill=green
text 223 13.4 "r4" center size=7.2
poly 260 7 294 7 294 25 260 25 thin fill=green
text 277 13.4 "r5" center size=7.2
poly 306 7 340 7 340 25 306 25 thin fill=green
text 323 13.4 "r6" center size=7.2
poly 360 7 394 7 394 25 360 25 thin fill=green
text 377 13.4 "r7" center size=7.2
poly 406 7 440 7 440 25 406 25 thin fill=green
text 423 13.4 "r8" center size=7.2
:::

A lock on a node locks also all its **descendants**. Problem: if T1 has locked the record r1 and T2 wants to lock the whole file f1, the system must search all the descendants. **Intention locks** solve this. They are put on the nodes *on the way down* and say which lock will be asked for below.

- **IS (intention-shared):** a shared lock will be asked on some descendant.
- **IX (intention-exclusive):** an exclusive lock will be asked on some descendant.
- **SIX (shared-intention-exclusive):** this node is locked in shared mode, and an exclusive lock will be asked on some descendant.

| | IS | IX | S | SIX | X |
|---|---|---|---|---|---|
| **IS** | Yes | Yes | Yes | Yes | No |
| **IX** | Yes | Yes | No | No | No |
| **S** | Yes | No | Yes | No | No |
| **SIX** | Yes | No | No | No | No |
| **X** | No | No | No | No | No |

**Rules of multiple granularity locking (MGL)**

1. The compatibility table must be followed.
2. The **root** is locked first, in any mode.
3. A node can be locked in S or IS only if its **parent** is locked by T in IS or IX.
4. A node can be locked in X, IX or SIX only if its parent is locked by T in IX or SIX.
5. T can lock a node only if it has not unlocked any node (2PL).
6. T can unlock a node only if it holds no lock on its children.

So locks are taken from the **root to the leaf**, and released from the **leaf to the root**.

:::note Example 5 (Multiple granularity locking)
**Question.** Use the tree of the figure. T1 updates record r1. T2 reads the whole file f2. T3 reads the record r2 on the same page as r1. Give the locks. Can they run together?

**Solution.**

- T1: IX(db), IX(f1), IX(p1), X(r1)
- T2: IS(db), S(f2)
- T3: IS(db), IS(f1), IS(p1), S(r2)

On db, f1 and p1 there are only IX and IS locks, which are compatible. The locks on r1, r2 and f2 are on different items. So **all three can run together**.

If T2 wants to read the whole file f1, it asks for S(f1). This is not compatible with IX(f1) of T1: T2 waits, and the system has not searched any record.
:::

# 5.6 Introduction to NOSQL Systems

**NOSQL** means **"Not only SQL"**. These systems are distributed databases for *big data*: social networks, online shops, mail, maps, sensor data. Examples: BigTable (Google), DynamoDB (Amazon), Cassandra (Facebook), MongoDB, Neo4j.

**Why not a relational system?** It offers too many services that these applications do not need, and its fixed schema is too strict for data that changes its form.

**Characteristics related to distribution**

1. **Scalability:** *horizontal* scaling adds more nodes while the system runs; *vertical* scaling makes one node stronger. NOSQL uses horizontal scaling.
2. **Availability, replication and eventual consistency:** the data is copied to several nodes. If there are no new updates, all the copies become equal after some time.
3. **Replication models:** *master–slave* (writes go to the master) or *master–master* (reads and writes at any copy; conflicts must be solved).
4. **Sharding (horizontal partitioning):** the records of a file are divided among many nodes.
5. **High-performance access:** a key is found with *hashing* h(K) or with *range partitioning*.

**Characteristics related to data models and query languages**

1. **No schema required:** semi-structured, self-describing data (JSON, XML).
2. **Less powerful query languages:** CRUD operations (create, read, update, delete); joins must often be written in the program.
3. **Versioning:** some systems keep several versions of an item with timestamps.

| Category | Data model | Examples |
|---|---|---|
| **Document-based** | Documents in JSON form, found by id or by other fields | MongoDB, CouchDB |
| **Key-value stores** | A value is found by its key; fast | DynamoDB, Redis, Voldemort |
| **Column-based (wide column)** | Table divided by column families; versions of cells | BigTable, HBase, Cassandra |
| **Graph-based** | Nodes and edges; path expressions | Neo4j |

Others are hybrid systems, object databases and XML databases.

# 5.7 The CAP Theorem

The three letters are wished-for properties of a distributed system with **replicated** data:

- **Consistency (C):** all the nodes have the same copy of an item for every transaction.
- **Availability (A):** each read or write request is either completed, or the system answers that it cannot be completed.
- **Partition tolerance (P):** the system goes on working even if the network breaks into parts that cannot talk to each other.

**CAP theorem: a distributed system with replicated data cannot guarantee all three at the same time. Only two can be chosen.**

:::fig The CAP theorem: only two of three
type: draw
size: 460 143.6
line 225 113.6 110 47.6 navy
line 225 113.6 340 47.6 navy
line 110 35.6 340 35.6 navy
poly 170 113.6 280 113.6 280 137.6 170 137.6 thin fill=blue
text 225 122.9 "Consistency" center size=7.6
poly 35 23.6 145 23.6 145 47.6 35 47.6 thin fill=green
text 90 32.9 "Availability" center size=7.6
poly 305 23.6 415 23.6 415 47.6 305 47.6 thin fill=cream
text 360 32.9 "Partition tolerance" center size=7.6
text 146 89 "CA: single site or" right size=6.8
text 146 79 "relational systems" right size=6.8
text 304 89 "CP: waits or refuses" left size=6.8
text 304 79 "during a partition" left size=6.8
text 225 7 "AP: always answers, eventual consistency" center size=6.8
text 225 69 "all three together:" center italic size=6.8
text 225 58 "not possible" center italic size=6.8
:::

- In a real network, partitions can always happen, so the choice is mostly between C and A.
- Traditional relational systems choose consistency (ACID). Many NOSQL systems choose **AP** and a weaker form, **eventual consistency**.
- The C of CAP is not the C of ACID. In ACID it means that the constraints of the schema hold. In CAP it means that all the copies have the same value.

*Example:* a photo gets a "like". If a friend sees the new number two seconds later, nobody is harmed: availability is more important. For the last ticket of a train, consistency is more important.

# 5.8 Document-Based NOSQL Systems and MongoDB

Data is stored as **documents** that are similar to JSON. A group of similar documents is a **collection**. The documents of one collection need *not* have the same fields. MongoDB stores them in **BSON** (binary JSON).

| Relational | MongoDB |
|---|---|
| Table | Collection |
| Row | Document |
| Column | Field |
| Primary key | `_id` (always indexed; given by the user or made by the system) |
| Join | Embedded documents or references |

```text
db.createCollection("student", { capped: false })
```

With **capped**, upper limits for the size and the number of documents can be given.

**Two ways to model related data**

- **Embedded (denormalized):** the courses are inside the student document. All the data is read at once.

```text
{ _id: "S1", name: "Ravi", city: "Mysuru",
  courses: [ { code: "C1", marks: 78 }, { code: "C2", marks: 65 } ] }
```

- **References (normalized):** separate documents that contain the id of the other.

```text
{ _id: "S1", name: "Ravi", city: "Mysuru", courseIds: [ "C1", "C2" ] }
{ _id: "C1", title: "Databases", credits: 4 }
```

**CRUD operations**

| Operation | Command |
|---|---|
| Create | `db.student.insertOne({ _id: "S6", name: "Waqar", sem: 4 })` |
| Read | `db.student.find({ city: "Mysuru" })` |
| Update | `db.student.updateOne({ _id: "S6" }, { $set: { sem: 5 } })` |
| Delete | `db.student.deleteOne({ _id: "S6" })` |

Older versions use insert(), update() and remove().

:::note Example 6 (Queries in MongoDB)
**Question.** The collection employee has the fields name, age and salary. Write commands to (a) insert two employees; (b) find the names of those who earn more than 30000; (c) count them by sorting and grouping on age; (d) raise the salary of Asha by 2000; (e) delete those older than 60.

**Solution.**

```text
(a) db.employee.insertMany([ { name: "Asha", age: 31, salary: 42000 },
                             { name: "Balu", age: 45, salary: 28000 } ])
(b) db.employee.find({ salary: { $gt: 30000 } }, { name: 1, _id: 0 })
(c) db.employee.aggregate([ { $group: { _id: "$age", n: { $sum: 1 } } },
                            { $sort: { _id: 1 } } ])
(d) db.employee.updateOne({ name: "Asha" }, { $inc: { salary: 2000 } })
(e) db.employee.deleteMany({ age: { $gt: 60 } })
```

(b) gives `{ name: "Asha" }`.
:::

**Distributed characteristics of MongoDB**

- Updates of one document are atomic. Transactions over several documents use the two-phase commit protocol.
- **Replica set:** one **primary** copy and at least one **secondary**. All writes go to the primary and are then copied. The total number of members must be at least three; an **arbiter** may take part only in the election of a new primary.
- **Sharding:** the documents are divided by a **shard key**, with *range partitioning* (good for range queries) or *hash partitioning* (good for single documents). A **query router** sends the request to the right shards.

# 5.9 NOSQL Key-Value Stores

The **key** is a unique identifier, and the **value** is the data. The value can be a string of bytes, a record or a JSON document; the program must interpret it. Aims: high performance, availability and scalability. There is usually no query language, only operations such as put, get and delete.

**DynamoDB (Amazon):** *tables, items* and *attributes*, without a schema. An item is a set of (attribute, value) pairs. The **primary key** is one of two types:

- a **single attribute (partition key)**, used for a hash index;
- a **pair of attributes (partition key and sort key)**: hashing on the first, ordering on the second.

**Voldemort (open source):** operations s.put(k, v), s.get(k) and s.delete(k). It distributes the data with **consistent hashing**:

:::fig Consistent hashing: a new node D takes over only keys of B
type: draw
size: 460 154.6
circle 110 87.6 50 thin
poly 121.0 137.6 120.9 138.7 120.8 139.9 120.5 141 120.0 142.1 119.5 143.1 118.9 144.1 118.2 145 117.4 145.8 116.5 146.5 115.5 147.1 114.5 147.6 113.4 148.1 112.3 148.4 111.1 148.5 110.0 148.6 108.9 148.5 107.7 148.4 106.6 148.1 105.5 147.6 104.5 147.1 103.5 146.5 102.6 145.8 101.8 145 101.1 144.1 100.5 143.1 100.0 142.1 99.5 141 99.2 139.9 99.1 138.7 99.0 137.6 99.1 136.5 99.2 135.3 99.5 134.2 100.0 133.1 100.5 132.1 101.1 131.1 101.8 130.2 102.6 129.4 103.5 128.7 104.5 128.1 105.5 127.6 106.6 127.1 107.7 126.8 108.9 126.7 110.0 126.6 111.1 126.7 112.3 126.8 113.4 127.1 114.5 127.6 115.5 128.1 116.5 128.7 117.4 129.4 118.2 130.2 118.9 131.1 119.5 132.1 120.0 133.1 120.5 134.2 120.8 135.3 120.9 136.5 thin fill=blue
text 110 135 "A" center bold size=7.2
poly 164.3 62.6 164.2 63.7 164.1 64.9 163.8 66 163.4 67.1 162.8 68.1 162.2 69.1 161.5 70 160.7 70.8 159.8 71.5 158.8 72.1 157.8 72.6 156.7 73.1 155.6 73.4 154.5 73.5 153.3 73.6 152.2 73.5 151.0 73.4 149.9 73.1 148.8 72.6 147.8 72.1 146.8 71.5 145.9 70.8 145.1 70 144.4 69.1 143.8 68.1 143.3 67.1 142.8 66 142.5 64.9 142.4 63.7 142.3 62.6 142.4 61.5 142.5 60.3 142.8 59.2 143.3 58.1 143.8 57.1 144.4 56.1 145.1 55.2 145.9 54.4 146.8 53.7 147.8 53.1 148.8 52.6 149.9 52.1 151.0 51.8 152.2 51.7 153.3 51.6 154.5 51.7 155.6 51.8 156.7 52.1 157.8 52.6 158.8 53.1 159.8 53.7 160.7 54.4 161.5 55.2 162.2 56.1 162.8 57.1 163.4 58.1 163.8 59.2 164.1 60.3 164.2 61.5 thin fill=cream
text 153.3 60 "B" center bold size=7.2
poly 77.7 62.6 77.6 63.7 77.5 64.9 77.2 66 76.7 67.1 76.2 68.1 75.6 69.1 74.9 70 74.1 70.8 73.2 71.5 72.2 72.1 71.2 72.6 70.1 73.1 69.0 73.4 67.8 73.5 66.7 73.6 65.5 73.5 64.4 73.4 63.3 73.1 62.2 72.6 61.2 72.1 60.2 71.5 59.3 70.8 58.5 70 57.8 69.1 57.2 68.1 56.6 67.1 56.2 66 55.9 64.9 55.8 63.7 55.7 62.6 55.8 61.5 55.9 60.3 56.2 59.2 56.6 58.1 57.2 57.1 57.8 56.1 58.5 55.2 59.3 54.4 60.2 53.7 61.2 53.1 62.2 52.6 63.3 52.1 64.4 51.8 65.5 51.7 66.7 51.6 67.8 51.7 69.0 51.8 70.1 52.1 71.2 52.6 72.2 53.1 73.2 53.7 74.1 54.4 74.9 55.2 75.6 56.1 76.2 57.1 76.7 58.1 77.2 59.2 77.5 60.3 77.6 61.5 thin fill=green
text 66.7 60 "C" center bold size=7.2
dot 145.4 123
text 154.5 129.5 "k1" center size=6.8
dot 159.5 94.6
text 172.4 93.8 "k2" center size=6.8
dot 110 37.6
text 110 22 "k3" center size=6.8
dot 66.7 112.6
text 55.4 116.5 "k4" center size=6.8
text 110 91 "clockwise" center italic size=6.6
text 110 79 "next node" center italic size=6.6
text 110 7 "k1, k2 on B; k3 on C; k4 on A" center size=6.8
arrow 196 87.6 244 87.6 thick
text 220 95 "add D" center bold size=7
circle 340 87.6 50 thin
poly 351.0 137.6 350.9 138.7 350.8 139.9 350.5 141 350.0 142.1 349.5 143.1 348.9 144.1 348.2 145 347.4 145.8 346.5 146.5 345.5 147.1 344.5 147.6 343.4 148.1 342.3 148.4 341.1 148.5 340.0 148.6 338.9 148.5 337.7 148.4 336.6 148.1 335.5 147.6 334.5 147.1 333.5 146.5 332.6 145.8 331.8 145 331.1 144.1 330.5 143.1 330.0 142.1 329.5 141 329.2 139.9 329.1 138.7 329.0 137.6 329.1 136.5 329.2 135.3 329.5 134.2 330.0 133.1 330.5 132.1 331.1 131.1 331.8 130.2 332.6 129.4 333.5 128.7 334.5 128.1 335.5 127.6 336.6 127.1 337.7 126.8 338.9 126.7 340.0 126.6 341.1 126.7 342.3 126.8 343.4 127.1 344.5 127.6 345.5 128.1 346.5 128.7 347.4 129.4 348.2 130.2 348.9 131.1 349.5 132.1 350.0 133.1 350.5 134.2 350.8 135.3 350.9 136.5 thin fill=blue
text 340 135 "A" center bold size=7.2
poly 394.3 62.6 394.2 63.7 394.1 64.9 393.8 66 393.4 67.1 392.8 68.1 392.2 69.1 391.5 70 390.7 70.8 389.8 71.5 388.8 72.1 387.8 72.6 386.7 73.1 385.6 73.4 384.5 73.5 383.3 73.6 382.2 73.5 381.0 73.4 379.9 73.1 378.8 72.6 377.8 72.1 376.8 71.5 375.9 70.8 375.1 70 374.4 69.1 373.8 68.1 373.3 67.1 372.8 66 372.5 64.9 372.4 63.7 372.3 62.6 372.4 61.5 372.5 60.3 372.8 59.2 373.3 58.1 373.8 57.1 374.4 56.1 375.1 55.2 375.9 54.4 376.8 53.7 377.8 53.1 378.8 52.6 379.9 52.1 381.0 51.8 382.2 51.7 383.3 51.6 384.5 51.7 385.6 51.8 386.7 52.1 387.8 52.6 388.8 53.1 389.8 53.7 390.7 54.4 391.5 55.2 392.2 56.1 392.8 57.1 393.4 58.1 393.8 59.2 394.1 60.3 394.2 61.5 thin fill=cream
text 383.3 60 "B" center bold size=7.2
poly 307.7 62.6 307.6 63.7 307.5 64.9 307.2 66 306.7 67.1 306.2 68.1 305.6 69.1 304.9 70 304.1 70.8 303.2 71.5 302.2 72.1 301.2 72.6 300.1 73.1 299.0 73.4 297.8 73.5 296.7 73.6 295.5 73.5 294.4 73.4 293.3 73.1 292.2 72.6 291.2 72.1 290.2 71.5 289.3 70.8 288.5 70 287.8 69.1 287.2 68.1 286.6 67.1 286.2 66 285.9 64.9 285.8 63.7 285.7 62.6 285.8 61.5 285.9 60.3 286.2 59.2 286.6 58.1 287.2 57.1 287.8 56.1 288.5 55.2 289.3 54.4 290.2 53.7 291.2 53.1 292.2 52.6 293.3 52.1 294.4 51.8 295.5 51.7 296.7 51.6 297.8 51.7 299.0 51.8 300.1 52.1 301.2 52.6 302.2 53.1 303.2 53.7 304.1 54.4 304.9 55.2 305.6 56.1 306.2 57.1 306.7 58.1 307.2 59.2 307.5 60.3 307.6 61.5 thin fill=green
text 296.7 60 "C" center bold size=7.2
poly 395.9 109.5 395.9 110.7 395.7 111.8 395.4 112.9 395.0 114 394.5 115 393.8 116 393.1 116.9 392.3 117.7 391.4 118.4 390.4 119 389.4 119.6 388.3 120 387.2 120.3 386.1 120.5 384.9 120.5 383.8 120.5 382.7 120.3 381.5 120 380.5 119.6 379.4 119 378.5 118.4 377.6 117.7 376.8 116.9 376.0 116 375.4 115 374.9 114 374.5 112.9 374.2 111.8 374.0 110.7 373.9 109.5 374.0 108.4 374.2 107.2 374.5 106.1 374.9 105 375.4 104 376.0 103.1 376.8 102.2 377.6 101.3 378.5 100.6 379.4 100 380.5 99.5 381.5 99.1 382.7 98.8 383.8 98.6 384.9 98.5 386.1 98.6 387.2 98.8 388.3 99.1 389.4 99.5 390.4 100 391.4 100.6 392.3 101.3 393.1 102.2 393.8 103.1 394.5 104 395.0 105 395.4 106.1 395.7 107.2 395.9 108.4 thin fill=pink
text 384.9 106.9 "D" center bold size=7.2
dot 368 129.1
text 375.2 137.2 "k1" center size=6.8
dot 390 87.6
text 403 85 "k2" center size=6.8
dot 340 37.6
text 340 22 "k3" center size=6.8
dot 296.7 112.6
text 285.4 116.5 "k4" center size=6.8
text 340 7 "only k1 moves from B to D" center size=6.8
:::

1. The hash function maps the keys and the nodes to a **ring** of integers from 0 to Hmax.
2. An item is stored on the **first node that follows its position clockwise**. So A stores the keys between C and A, B the keys between A and B, and C the keys between B and C.
3. If a node is added (D) or removed, **only the keys of its neighbour move**. All the others stay. A strong node can have several positions on the ring.
4. **Replication:** an item is also stored on the next nodes clockwise. With three copies of an item, N = 3.

**Versioning with vector clocks:** concurrent writes are allowed, and each write gets a vector timestamp. At the next read the versions are compared and put together (read repair).

**Other key-value stores:** *Oracle NoSQL Database*; *Redis*, which keeps the data in main memory as a cache; *Apache Cassandra*, which can also be seen as a wide column store.

# 5.10 Column-Based or Wide Column NOSQL Systems

They differ from key-value stores in the **key, which has several dimensions**: table name, row key, column and timestamp. **BigTable** of Google uses the Google File System. **Apache HBase** is an open source system that uses HDFS (Hadoop).

**Data model of HBase**

- **Table** and **row key:** every row has a unique key. The rows are sorted by this key.
- **Column family:** it must be given when the table is created. It cannot be changed easily, and its columns are stored together.
- **Column qualifier:** it can be added at any time with new data, so rows may have different columns. A column is written as Family:Qualifier.
- **Timestamp:** several versions of a cell are kept. The newest one is read by default.
- **Cell:** it is found with (table, row id, column family, column qualifier, timestamp).

```text
create 'STUDENT', 'Name', 'Address', 'Details'
put 'STUDENT', 'row1', 'Name:First', 'Ravi'
put 'STUDENT', 'row1', 'Address:City', 'Mysuru'
put 'STUDENT', 'row2', 'Name:First', 'Sana'
put 'STUDENT', 'row2', 'Details:Hobby', 'Chess'
get 'STUDENT', 'row1'
scan 'STUDENT'
```

- **CRUD operations:** create, put, get, scan.
- **Storage:** a table is divided into **regions** (ranges of row keys). Each region has **stores**, one for each column family. *Region servers* hold the regions, and a *master server* watches them. Apache **Zookeeper** coordinates the nodes, and HDFS stores and replicates the files.

# 5.11 NOSQL Graph Databases and Neo4j

The data is a **graph**: nodes (vertices) and edges (relationships). It is good for social networks, recommendations, routes and the detection of fraud, where the *connections* are important.

**Data model of Neo4j**

- **Nodes** have **labels** (like entity types) and **properties** (pairs of name and value).
- **Relationships** are **directed**. Each has a start node, an end node and a **relationship type**, and may have properties.
- **Paths** are parts of the graph that are crossed in a query.
- A schema is optional. **Indexes** and unique constraints can be created.

:::fig A small property graph in Neo4j
type: draw
size: 460 126.4
poly 110.0 95 109.8 96.7 109.3 98.3 108.5 99.9 107.4 101.5 106.0 103 104.3 104.4 102.3 105.7 100.1 106.9 97.6 107.9 95.0 108.9 92.2 109.6 89.3 110.2 86.2 110.7 83.1 110.9 80.0 111 76.9 110.9 73.8 110.7 70.7 110.2 67.8 109.6 65.0 108.9 62.4 107.9 59.9 106.9 57.7 105.7 55.7 104.4 54.0 103 52.6 101.5 51.5 99.9 50.7 98.3 50.2 96.7 50.0 95 50.2 93.3 50.7 91.7 51.5 90.1 52.6 88.5 54.0 87 55.7 85.6 57.7 84.3 59.9 83.1 62.4 82.1 65.0 81.1 67.8 80.4 70.7 79.8 73.8 79.3 76.9 79.1 80.0 79 83.1 79.1 86.2 79.3 89.3 79.8 92.2 80.4 95.0 81.1 97.6 82.1 100.1 83.1 102.3 84.3 104.3 85.6 106.0 87 107.4 88.5 108.5 90.1 109.3 91.7 109.8 93.3 thin fill=blue
text 80 92.4 "Ravi" center size=7
poly 110.0 23 109.8 24.7 109.3 26.3 108.5 27.9 107.4 29.5 106.0 31 104.3 32.4 102.3 33.7 100.1 34.9 97.6 35.9 95.0 36.9 92.2 37.6 89.3 38.2 86.2 38.7 83.1 38.9 80.0 39 76.9 38.9 73.8 38.7 70.7 38.2 67.8 37.6 65.0 36.9 62.4 35.9 59.9 34.9 57.7 33.7 55.7 32.4 54.0 31 52.6 29.5 51.5 27.9 50.7 26.3 50.2 24.7 50.0 23 50.2 21.3 50.7 19.7 51.5 18.1 52.6 16.5 54.0 15 55.7 13.6 57.7 12.3 59.9 11.1 62.4 10.1 65.0 9.1 67.8 8.4 70.7 7.8 73.8 7.3 76.9 7.1 80.0 7 83.1 7.1 86.2 7.3 89.3 7.8 92.2 8.4 95.0 9.1 97.6 10.1 100.1 11.1 102.3 12.3 104.3 13.6 106.0 15 107.4 16.5 108.5 18.1 109.3 19.7 109.8 21.3 thin fill=blue
text 80 20.4 "Sana" center size=7
poly 280.0 59 279.8 60.7 279.3 62.3 278.5 63.9 277.4 65.5 276.0 67 274.3 68.4 272.3 69.7 270.1 70.9 267.6 71.9 265.0 72.9 262.2 73.6 259.3 74.2 256.2 74.7 253.1 74.9 250.0 75 246.9 74.9 243.8 74.7 240.7 74.2 237.8 73.6 235.0 72.9 232.4 71.9 229.9 70.9 227.7 69.7 225.7 68.4 224.0 67 222.6 65.5 221.5 63.9 220.7 62.3 220.2 60.7 220.0 59 220.2 57.3 220.7 55.7 221.5 54.1 222.6 52.5 224.0 51 225.7 49.6 227.7 48.3 229.9 47.1 232.4 46.1 235.0 45.1 237.8 44.4 240.7 43.8 243.8 43.3 246.9 43.1 250.0 43 253.1 43.1 256.2 43.3 259.3 43.8 262.2 44.4 265.0 45.1 267.6 46.1 270.1 47.1 272.3 48.3 274.3 49.6 276.0 51 277.4 52.5 278.5 54.1 279.3 55.7 279.8 57.3 thin fill=green
text 250 56.4 "Databases" center size=7
poly 422.0 59 421.8 60.7 421.3 62.3 420.5 63.9 419.4 65.5 418.0 67 416.3 68.4 414.3 69.7 412.1 70.9 409.6 71.9 407.0 72.9 404.2 73.6 401.3 74.2 398.2 74.7 395.1 74.9 392.0 75 388.9 74.9 385.8 74.7 382.7 74.2 379.8 73.6 377.0 72.9 374.4 71.9 371.9 70.9 369.7 69.7 367.7 68.4 366.0 67 364.6 65.5 363.5 63.9 362.7 62.3 362.2 60.7 362.0 59 362.2 57.3 362.7 55.7 363.5 54.1 364.6 52.5 366.0 51 367.7 49.6 369.7 48.3 371.9 47.1 374.4 46.1 377.0 45.1 379.8 44.4 382.7 43.8 385.8 43.3 388.9 43.1 392.0 43 395.1 43.1 398.2 43.3 401.3 43.8 404.2 44.4 407.0 45.1 409.6 46.1 412.1 47.1 414.3 48.3 416.3 49.6 418.0 51 419.4 52.5 420.5 54.1 421.3 55.7 421.8 57.3 thin fill=cream
text 392 56.4 "CSE" center size=7
arrow 109 89 222 65 navy
text 172 84.4 "ENROLS" center bold size=6.8
text 162 66.4 "marks: 78" center size=6.6
arrow 109 29 222 53 navy
text 170 26.4 "ENROLS" center bold size=6.8
text 162 46.4 "marks: 92" center size=6.6
arrow 362 59 281 59 navy
text 322 63.4 "OFFERS" center bold size=6.8
arrow 80 39 80 78 navy
text 86 56.4 "FRIEND_OF" left bold size=6.6
text 80 114.4 "label STUDENT" center italic size=6.6
text 250 32.4 "label COURSE" center italic size=6.6
text 392 32.4 "label DEPARTMENT" center italic size=6.6
:::

**Cypher** is the query language. A node is written (n:LABEL {property: value}), and a relationship -[r:TYPE]->.

```text
CREATE (s1:STUDENT { usn: 'S1', name: 'Ravi' })
CREATE (c1:COURSE  { code: 'C1', title: 'Databases' })
CREATE (s1) -[:ENROLS { marks: 78 }]-> (c1)
```

| Clause | Meaning |
|---|---|
| MATCH | Finds the nodes and relationships that fit a pattern |
| WHERE | Condition |
| WITH | Passes results to the next part, also with aggregation |
| RETURN | What is given back |
| ORDER BY, SKIP, LIMIT | Order and number of the results |
| CREATE, SET, DELETE, REMOVE | Changes of the data |

```text
MATCH (s:STUDENT) -[e:ENROLS]-> (c:COURSE { title: 'Databases' })
WHERE e.marks > 60
RETURN s.name, e.marks
ORDER BY e.marks DESC
```

Result for the college database: (Sana, 92), (Ravi, 78)

**Distributed characteristics:** the *enterprise edition* supports caching, clustering and locking. Neo4j follows **ACID**. A master node and slaves hold full copies of the data, and the slaves can answer read requests.

:::note Common mistakes in this module
- Saying that 2PL prevents deadlock. Only the conservative type does.
- Mixing up strict and rigorous 2PL. Strict keeps the exclusive locks to the end, rigorous keeps all locks.
- Aborting the older transaction in wait-die or wound-wait. It is always the younger one.
- Giving a restarted transaction a new timestamp in wait-die. It keeps its old one. (In basic timestamp ordering it gets a new one.)
- Forgetting to check read_TS in a write operation.
- Taking locks from the leaf to the root in multiple granularity locking. It is the other way round.
- Saying that NOSQL means "no SQL". It means "not only SQL".
- Mixing up the C of ACID and the C of CAP.
:::

# 5.12 Practice (with answers)

:::panel
1. T takes read_lock(A), write_lock(B), unlock(A), read_lock(C). Does it follow 2PL? **Answer:** No, a lock is taken after an unlock
2. TS(T1) = 8, TS(T2) = 3; T2 holds X and T1 asks for X. What happens in wait-die? **Answer:** T1 is younger, so it is aborted
3. Same question for wound-wait. **Answer:** T1 waits
4. read_TS(X) = 25, write_TS(X) = 15. T with TS = 20 wants to write X. **Answer:** Abort, because 25 > 20
5. read_TS(X) = 10, write_TS(X) = 25. T with TS = 20 wants to write X with Thomas's write rule. **Answer:** The write is ignored
6. Which locks does T need to update record r3 on page p2 of file f1? **Answer:** IX(db), IX(f1), IX(p2), X(r3)
7. Are SIX and IS compatible? Are SIX and IX? **Answer:** Yes; no
8. Write a MongoDB command that finds the students of semester 4 from Hubli. **Answer:** db.student.find({ sem: 4, city: "Hubli" })
9. Which NOSQL category fits a friend-of-friend search? **Answer:** Graph database
:::

# Quick Revision

:::panel
- Binary lock; shared and exclusive locks; upgrade and downgrade.
- 2PL: growing, then shrinking. Basic, conservative, strict, rigorous.
- Deadlock: wait-die, wound-wait, no waiting, cautious waiting, wait-for graph, timeout. Starvation.
- Basic TO: compare TS(T) with read_TS and write_TS. Thomas's write rule ignores old writes.
- Multiversion: reads get an old version. Certify locks.
- Optimistic: read, validation, write phase. Snapshot isolation.
- Granularity: IS, IX, S, SIX, X; root to leaf.
- NOSQL: document, key-value, column, graph. Sharding and replication.
- CAP: only two of consistency, availability, partition tolerance.
- MongoDB: collection, document, _id, CRUD, replica set. HBase: column families. Neo4j: Cypher.
:::

# 5.13 Important Exam Questions

:::panel
1. Explain binary and shared/exclusive locks with their lock and unlock operations.
2. Explain the two-phase locking protocol with an example. Explain its types.
3. What is deadlock? Explain the wait-die and wound-wait schemes and deadlock detection.
4. Explain basic timestamp ordering and Thomas's write rule.
5. Explain the multiversion concurrency control techniques.
6. Explain the validation (optimistic) concurrency control technique.
7. What is granularity? Explain multiple granularity locking with the intention locks and the compatibility table.
8. What are NOSQL systems? Explain their characteristics and categories.
9. Explain the CAP theorem.
10. Explain the data model, the CRUD operations and the distribution of MongoDB.
11. Explain key-value stores and consistent hashing. Explain DynamoDB.
12. Explain the data model and the storage of HBase.
13. Explain graph databases and the Cypher query language of Neo4j with examples.
:::

---
code: BCS303
subject: Operating Systems
scheme: VTU 2022 Scheme
module: 3
title: Process Synchronization and Deadlocks
syllabus: Process Synchronization: The critical section problem; Peterson's solution; Synchronization hardware; Semaphores; Classical problems of synchronization. Deadlocks: System model; Deadlock characterization; Methods for handling deadlocks; Deadlock prevention; Deadlock avoidance; Deadlock detection and recovery from deadlock. (Text book 1: Silberschatz, Galvin, Gagne, Operating System Principles, 8th edition: 6.1 to 6.6, 7.1 to 7.7)
---

# 3.1 Background: Why Synchronization?

Cooperating processes share data. **Concurrent access to shared data may make the data inconsistent.** Synchronization is the set of mechanisms that ensure the **orderly execution** of cooperating processes, so that the data stay consistent.

In Module 2 the bounded buffer could hold only BUFFER_SIZE − 1 items. To use all the places we can add a shared variable **counter**, which is increased when an item is added and decreased when an item is removed.

```
/* producer */                          /* consumer */
while (1) {                             while (1) {
  /* produce an item in nextProduced */   while (counter == 0)
  while (counter == BUFFER_SIZE)            ;   /* do nothing */
    ;   /* do nothing */                  nextConsumed = buffer[out];
  buffer[in] = nextProduced;              out = (out + 1) % BUFFER_SIZE;
  in = (in + 1) % BUFFER_SIZE;            counter--;
  counter++;                              /* consume the item */
}                                       }
```

Each part is correct alone, but they may fail when executed at the same time. In machine language `counter++` and `counter--` are three steps each:

| counter++ | counter-- |
|---|---|
| register1 = counter | register2 = counter |
| register1 = register1 + 1 | register2 = register2 − 1 |
| counter = register1 | counter = register2 |

:::note Example 1 (race condition)
counter = 5. The producer executes `counter++` and the consumer `counter--` at the same time. Show an execution that gives a wrong result.
| Time | Process | Step | Result |
|---|---|---|---|
| T0 | producer | register1 = counter | register1 = 5 |
| T1 | producer | register1 = register1 + 1 | register1 = 6 |
| T2 | consumer | register2 = counter | register2 = 5 |
| T3 | consumer | register2 = register2 − 1 | register2 = 4 |
| T4 | producer | counter = register1 | counter = 6 |
| T5 | consumer | counter = register2 | **counter = 4** |
The correct value is 5. If T4 and T5 are exchanged, the result is 6. So the possible results are 4, 5 and 6.
:::

A **race condition** is a situation in which several processes access and manipulate the same data concurrently, and the **outcome depends on the particular order** in which the accesses take place. To guard against it, only **one process at a time** may manipulate the variable.

# 3.2 The Critical-Section Problem

Each process has a segment of code, called a **critical section**, in which it may change common variables, update a table, write a file, and so on. When one process is executing in its critical section, **no other process may execute in its critical section**. The critical-section problem is to design a protocol that the processes can use to cooperate.

- The **entry section** requests permission to enter.
- The **exit section** follows the critical section.
- The remaining code is the **remainder section**.

:::fig General structure of a typical process
type: draw
size: 460 135
poly 65 107 275 107 275 129 65 129 thin fill=pink
text 170 115.3 "entry section" center bold size=7.6
poly 65 79 275 79 275 101 65 101 thin fill=blue
text 170 87.3 "critical section" center bold size=7.6
poly 65 51 275 51 275 73 65 73 thin fill=pink
text 170 59.3 "exit section" center bold size=7.6
poly 65 23 275 23 275 45 65 45 thin fill=white
text 170 31.3 "remainder section" center bold size=7.6
pline 170 23 170 7 46 7 46 118 navy
arrow 46 118 63 118 navy
text 40 60.4 "while (TRUE)" right italic size=6.8
text 284 115.4 "asks for permission to enter" left size=7.2
text 284 87.4 "one process at a time" left size=7.2
text 284 59.4 "lets another process enter" left size=7.2
text 284 31.4 "the rest of the code" left size=7.2
arrow 170 107 170 101 navy
arrow 170 79 170 73 navy
arrow 170 51 170 45 navy
:::

**A solution must satisfy three requirements:**

1. **Mutual exclusion:** if a process is executing in its critical section, no other process can be executing in its critical section.
2. **Progress:** if no process is in its critical section and some processes wish to enter, only the processes that are not in their remainder sections can take part in the decision, and this selection **cannot be postponed indefinitely**.
3. **Bounded waiting:** there is a **limit on the number of times** that other processes are allowed to enter their critical sections after a process has made a request and before the request is granted.

Each process is assumed to execute at a nonzero speed. Nothing is assumed about the relative speeds.

**In the operating system** many kernel-mode processes may be active at the same time, and kernel data (such as the list of open files) can have race conditions.

- **Preemptive kernel:** a process can be preempted while running in kernel mode. It must be designed carefully. It is better for real-time programming and more responsive.
- **Nonpreemptive kernel:** a process runs until it leaves kernel mode, blocks or gives up the CPU. It is free from race conditions on kernel data.

# 3.3 Peterson's Solution

Peterson's solution is a classic **software-based** solution for **two processes**, P0 and P1. If one process is P_{i}, the other is P_{j}. They share two data items:

- `int turn;` shows **whose turn** it is to enter the critical section.
- `boolean flag[2];` shows whether a process is **ready to enter**.

```
do {
    flag[i] = TRUE;                 /* I want to enter */
    turn = j;                       /* but you may go first */
    while (flag[j] && turn == j)
        ;                           /* busy wait */

        /* critical section */

    flag[i] = FALSE;                /* I have left */

        /* remainder section */
} while (TRUE);
```

If both processes try to enter at the same time, `turn` is set to both i and j at about the same time. Only one of the assignments lasts, and it decides which process goes first.

:::fig Peterson's solution: P1 set turn last, so P0 goes first
type: draw
size: 460 95.6
text 38 75 "P0" right bold size=7.6
text 38 31 "P1" right bold size=7.6
poly 45 65.6 111 65.6 111 89.6 45 89.6 thin fill=cream
text 78 79.5 "flag[0] = T" center size=6.8
text 78 70.9 "turn = 1" center size=6.8
poly 147 65.6 243 65.6 243 89.6 147 89.6 thin fill=blue
text 195 75.2 "critical section" center size=6.8
poly 253 65.6 317 65.6 317 89.6 253 89.6 thin fill=green
text 285 75.2 "flag[0] = F" center size=6.8
poly 63 21.6 129 21.6 129 45.6 63 45.6 thin fill=cream
text 96 35.5 "flag[1] = T" center size=6.8
text 96 26.9 "turn = 0" center size=6.8
poly 141 21.6 301 21.6 301 45.6 141 45.6 thin fill=pink
text 221 31.2 "waits: flag[0] = T and turn = 0" center size=6.8
poly 330 21.6 426 21.6 426 45.6 330 45.6 thin fill=blue
text 378 31.2 "critical section" center size=6.8
arrow 112 77.6 146 77.6 navy
arrow 244 77.6 252 77.6 navy
arrow 130 33.6 140 33.6 navy
arrow 302 33.6 329 33.6 navy
arrow 310 64.6 322 42.6 red
text 330 53 "the loop ends" left italic size=6.6
arrow 50 9.6 430 9.6 navy
text 436 7 "time" left italic size=6.8
:::

**Proof of correctness**

1. **Mutual exclusion.** P_{i} enters only if `flag[j] == FALSE` or `turn == i`. If both were in their critical sections, both flags would be TRUE. But `turn` can be only 0 or 1, not both. So both cannot have passed the while statement.
2. **Progress.** P_{i} can be held back only in the while loop, with `flag[j] == TRUE` and `turn == j`. If P_{j} is not ready to enter, `flag[j] == FALSE` and P_{i} enters. If P_{j} is also in its while loop, `turn` is i or j, and one of them enters.
3. **Bounded waiting.** When P_{j} leaves, it sets `flag[j] = FALSE`, so P_{i} can enter. If P_{j} asks again, it sets `turn = i`. As P_{i} does not change `turn`, it enters **after at most one entry by P_{j}**.

On modern computers the hardware may reorder load and store instructions, so the solution is not guaranteed to work without special instructions.

# 3.4 Synchronization Hardware

Any solution to the critical-section problem needs a simple tool, a **lock**. A process must acquire a lock before entering and release it when leaving.

```
do {
    acquire lock
        critical section
    release lock
        remainder section
} while (TRUE);
```

On a **single processor** we could **prevent interrupts** while a shared variable is being modified. This is not feasible on a multiprocessor, because the message must be passed to all processors, which takes time.

Many machines provide special instructions that work **atomically**, that is, as one uninterruptible unit.

**1. TestAndSet** returns the old value of a word and sets it to TRUE.

```
boolean TestAndSet(boolean *target)     /* executed atomically */
{
    boolean rv = *target;
    *target = TRUE;
    return rv;
}

/* mutual exclusion: lock is shared, initially FALSE */
do {
    while (TestAndSet(&lock))
        ;                               /* do nothing */
    /* critical section */
    lock = FALSE;
    /* remainder section */
} while (TRUE);
```

**2. Swap** exchanges the contents of two words.

```
void Swap(boolean *a, boolean *b)       /* executed atomically */
{
    boolean temp = *a;
    *a = *b;
    *b = temp;
}

/* mutual exclusion: lock is shared, initially FALSE; key is local */
do {
    key = TRUE;
    while (key == TRUE)
        Swap(&lock, &key);
    /* critical section */
    lock = FALSE;
    /* remainder section */
} while (TRUE);
```

These two algorithms satisfy mutual exclusion but **not bounded waiting**.

**3. Bounded-waiting mutual exclusion with TestAndSet** satisfies all three requirements. The shared data are `boolean waiting[n]` and `boolean lock`, all FALSE at the start.

```
do {
    waiting[i] = TRUE;
    key = TRUE;
    while (waiting[i] && key)
        key = TestAndSet(&lock);
    waiting[i] = FALSE;

    /* critical section */

    j = (i + 1) % n;                    /* look for the next waiting process */
    while ((j != i) && !waiting[j])
        j = (j + 1) % n;
    if (j == i)
        lock = FALSE;                   /* nobody is waiting */
    else
        waiting[j] = FALSE;             /* let process j enter */

    /* remainder section */
} while (TRUE);
```

The leaving process scans the array in the cyclic order i + 1, i + 2, ..., n − 1, 0, ..., i − 1. It chooses the first process that is waiting. So any process that wants to enter does so **within n − 1 turns**.

# 3.5 Semaphores

A **semaphore S** is an integer variable that, apart from initialization, is accessed only through two standard **atomic operations: wait() and signal()**. (They were first called P and V.)

```
wait(S) {                          signal(S) {
    while (S <= 0)                     S++;
        ;   /* no-op */            }
    S--;
}
```

When one process modifies the semaphore value, no other process can modify the same value at the same time.

## 3.5.1 Usage

| Binary semaphore (mutex lock) | Counting semaphore |
|---|---|
| Value only 0 or 1 | Value over an unrestricted range |
| Used for **mutual exclusion**: initialized to 1 | Used to control access to a resource with a **finite number of instances**: initialized to the number of instances |

**Mutual exclusion:**

```
do {
    wait(mutex);        /* mutex = 1 at the start */
    /* critical section */
    signal(mutex);
    /* remainder section */
} while (TRUE);
```

**Ordering of statements:** statement S2 in process P2 must be executed only after S1 in P1. Use a semaphore `synch` initialized to **0**.

```
/* P1 */                           /* P2 */
S1;                                wait(synch);
signal(synch);                     S2;
```

:::note Example 2 (value of a counting semaphore)
A counting semaphore starts at 7. Then 10 wait operations and 4 signal operations are completed. What is its value?
7 − 10 + 4 = **1**.
:::

:::note Example 3 (three processes in order)
Processes A, B and C must print in the order A, B, C. Use semaphores.
Take s1 = 0 and s2 = 0.
A: `print A; signal(s1);`
B: `wait(s1); print B; signal(s2);`
C: `wait(s2); print C;`
:::

## 3.5.2 Implementation without busy waiting

The above definition needs **busy waiting**: a waiting process loops continuously in the entry code and wastes CPU cycles. Such a semaphore is a **spinlock**. (Spinlocks are useful when locks are held for a short time on multiprocessors, because no context switch is needed.)

To overcome this, a process that must wait can **block** itself. It is placed in the waiting queue of the semaphore. It is restarted by a **wakeup()** operation when another process executes a signal().

```
typedef struct {
    int value;
    struct process *list;          /* queue of waiting processes */
} semaphore;

wait(semaphore *S) {               signal(semaphore *S) {
    S->value--;                        S->value++;
    if (S->value < 0) {                if (S->value <= 0) {
        add this process to S->list;       remove a process P from S->list;
        block();                           wakeup(P);
    }                                  }
}                                  }
```

:::fig A semaphore with a queue of waiting processes (Example 4)
type: draw
size: 460 67
poly 25 13.6 135 13.6 135 53.6 25 53.6 thin fill=cream
text 80 41 "semaphore S" center bold size=7.4
text 80 27 "value = −3 | list" center size=7
poly 173 22.6 227 22.6 227 44.6 173 44.6 thin fill=blue
text 200 30.9 "P3" center bold size=7.4
arrow 136 33.6 172 33.6 navy
poly 257 22.6 311 22.6 311 44.6 257 44.6 thin fill=blue
text 284 30.9 "P4" center bold size=7.4
arrow 228 33.6 256 33.6 navy
poly 341 22.6 395 22.6 395 44.6 341 44.6 thin fill=blue
text 368 30.9 "P5" center bold size=7.4
arrow 312 33.6 340 33.6 navy
text 284 55 "blocked processes (PCBs) in FIFO order" center italic size=7
text 200 7 "signal() wakes up this one" center size=6.8
arrow 200 14.6 200 21.6 navy
:::

Here the value may become **negative**. Its magnitude is then the **number of processes waiting** on the semaphore. If the list is a FIFO queue, bounded waiting is ensured.

:::note Example 4 (negative value)
A semaphore of this type starts at 2. Processes P1 to P5 execute wait() one after another, and then P1 executes signal(). Find the value and the state of the processes.
After five waits: 2 − 5 = −3. P1 and P2 go on; **P3, P4, P5 are blocked** (3 processes). After the signal: −3 + 1 = **−2**, which is ≤ 0, so P3 is woken up. P4 and P5 still wait.
:::

wait() and signal() must themselves be atomic. On a single processor we can inhibit interrupts during them. On a multiprocessor spinlocks are used.

## 3.5.3 Deadlocks, starvation and priority inversion

Two or more processes are in a **deadlock** when each is waiting for an event that can be caused only by one of the waiting processes. Let S and Q be semaphores set to 1:

```
/* P0 */            /* P1 */
wait(S);            wait(Q);
wait(Q);            wait(S);
  ...                 ...
signal(S);          signal(Q);
signal(Q);          signal(S);
```

If P0 executes wait(S) and then P1 executes wait(Q), P0 waits for Q and P1 waits for S. They are **deadlocked**. The cure is to use the same order in both processes.

**Indefinite blocking (starvation):** processes wait indefinitely in the semaphore. It may occur if the list is served in LIFO order.

**Priority inversion:** a high-priority process waits for a lock held by a low-priority process, which is itself preempted by a medium-priority process. The solution is the **priority-inheritance protocol**: the process that holds the resource inherits the higher priority until it has finished with the resource.

# 3.6 Classical Problems of Synchronization

## 3.6.1 The bounded-buffer problem

The pool has n buffers, each able to hold one item. Three semaphores are used:

- **mutex** = 1: mutual exclusion for access to the buffer pool;
- **empty** = n: number of empty buffers;
- **full** = 0: number of full buffers.

```
/* producer */                     /* consumer */
do {                               do {
  /* produce an item */              wait(full);
  wait(empty);                       wait(mutex);
  wait(mutex);                       /* remove an item from the buffer */
  /* add the item to the buffer */   signal(mutex);
  signal(mutex);                     signal(empty);
  signal(full);                      /* consume the item */
} while (TRUE);                    } while (TRUE);
```

The producer produces full buffers for the consumer, and the consumer produces empty buffers for the producer.

:::note Example 5 (wrong order of the waits)
What can happen if the producer executes `wait(mutex)` before `wait(empty)`?
Suppose the buffer is full (empty = 0). The producer takes mutex and then waits for empty. The consumer executes wait(full) and then waits for mutex, which the producer holds. Neither can go on: **deadlock**. The order of the signal operations does not matter for correctness.
:::

**C program with POSIX threads and semaphores**

```
#include <pthread.h>
#include <semaphore.h>
#include <stdio.h>
#define N 5                               /* size of the buffer */
#define ITEMS 10                          /* items to produce */
int buffer[N], in = 0, out = 0;
sem_t empty, full;
pthread_mutex_t mutex = PTHREAD_MUTEX_INITIALIZER;
void *producer(void *arg)
{
    for (int i = 1; i <= ITEMS; i++) {
        sem_wait(&empty);
        pthread_mutex_lock(&mutex);
        buffer[in] = i;
        printf("Produced %d at %d\n", i, in);
        in = (in + 1) % N;
        pthread_mutex_unlock(&mutex);
        sem_post(&full);
    }
    return NULL;
}
void *consumer(void *arg)
{
    for (int i = 1; i <= ITEMS; i++) {
        sem_wait(&full);
        pthread_mutex_lock(&mutex);
        printf("Consumed %d from %d\n", buffer[out], out);
        out = (out + 1) % N;
        pthread_mutex_unlock(&mutex);
        sem_post(&empty);
    }
    return NULL;
}
int main(void)
{
    pthread_t p, c;
    sem_init(&empty, 0, N);
    sem_init(&full, 0, 0);
    pthread_create(&p, NULL, producer, NULL);
    pthread_create(&c, NULL, consumer, NULL);
    pthread_join(p, NULL);
    pthread_join(c, NULL);
    return 0;                             /* compile with: gcc file.c -pthread */
}
```

## 3.6.2 The readers-writers problem

A database is shared among several processes. **Readers** only read it. **Writers** update it. Several readers may read at the same time, but a **writer must have exclusive access**.

- **First readers-writers problem:** no reader is kept waiting unless a writer has already obtained permission. Writers may starve.
- **Second readers-writers problem:** once a writer is ready, it writes as soon as possible. Readers may starve.

**Solution to the first problem.** The shared data are:

- semaphore **wrt** = 1: mutual exclusion for writers, also used by the first and the last reader;
- semaphore **mutex** = 1: protects readcount;
- `int readcount = 0`: number of processes reading.

```
/* writer */                       /* reader */
do {                               do {
  wait(wrt);                         wait(mutex);
  /* writing is performed */         readcount++;
  signal(wrt);                       if (readcount == 1)
} while (TRUE);                          wait(wrt);
                                     signal(mutex);
                                     /* reading is performed */
                                     wait(mutex);
                                     readcount--;
                                     if (readcount == 0)
                                         signal(wrt);
                                     signal(mutex);
                                   } while (TRUE);
```

If a writer is in the critical section and n readers are waiting, **one reader is queued on wrt and n − 1 readers on mutex**. When a writer executes signal(wrt), either the waiting readers or a single waiting writer may go on; the scheduler chooses.

:::note Example 6 (readers and writers)
A writer is writing. Then 4 readers arrive. How many wait on wrt and how many on mutex? What happens after the writer leaves?
1 reader waits on wrt and 3 on mutex. After signal(wrt), and if the reader is chosen, it goes on and executes signal(mutex). The other three enter one after another, and all 4 read together.
:::

**Reader-writer locks** are provided by some systems. A process asks for the lock in read or write mode. They are most useful when it is easy to know which processes only read, and when there are more readers than writers.

## 3.6.3 The dining-philosophers problem

Five philosophers spend their lives thinking and eating. They sit at a circular table with a bowl of rice in the centre and **five single chopsticks**. When a philosopher gets hungry, she tries to pick up the two chopsticks closest to her, **one at a time**. She cannot take one that is in the hand of a neighbour. When she has both, she eats, puts them down and starts thinking again.

:::fig The dining philosophers
type: draw
size: 460 158.4
circle 230 73.4 44 thin fill=cream
circle 230 73.4 12 thin fill=white
text 230 70.8 "rice" center size=6.6
circle 230 139.4 13 thin fill=blue
text 230 136.8 "P0" center bold size=7.4
line 241.8 89.6 253.5 105.8 red thick
text 262.9 116.1 "c0" center size=6.6
circle 167.2 93.8 13 thin fill=blue
text 167.2 91.2 "P1" center bold size=7.4
line 218.2 89.6 206.5 105.8 red thick
text 197.1 116.1 "c1" center size=6.6
circle 191.2 20 13 thin fill=blue
text 191.2 17.4 "P2" center bold size=7.4
line 211 67.2 192 61 red thick
text 176.7 53.5 "c2" center size=6.6
circle 268.8 20 13 thin fill=blue
text 268.8 17.4 "P3" center bold size=7.4
line 230 53.4 230 33.4 red thick
text 230 14.8 "c3" center size=6.6
circle 292.8 93.8 13 thin fill=blue
text 292.8 91.2 "P4" center bold size=7.4
line 249 67.2 268 61 red thick
text 283.3 53.5 "c4" center size=6.6
text 330 84.8 "P0 to P4: philosophers" left size=7.2
text 330 68.8 "c0 to c4: chopsticks (red)" left size=7.2
:::

It is an example of a large class of problems: allocate several resources among several processes in a **deadlock-free and starvation-free** manner. Each chopstick is a semaphore: `semaphore chopstick[5];` all initialized to 1.

```
/* philosopher i */
do {
    wait(chopstick[i]);
    wait(chopstick[(i + 1) % 5]);
    /* eat */
    signal(chopstick[i]);
    signal(chopstick[(i + 1) % 5]);
    /* think */
} while (TRUE);
```

No two neighbours eat at the same time, but a **deadlock is possible**: all five become hungry at once and each takes her left chopstick. Every chopstick is then 0, and all wait for ever.

**Remedies:**

1. Allow at most **four philosophers** to sit at the table at the same time.
2. Allow a philosopher to pick up her chopsticks **only if both are available** (in a critical section).
3. Use an **asymmetric solution**: an odd philosopher picks up first the left and then the right chopstick; an even philosopher picks up first the right and then the left.

A deadlock-free solution does not necessarily remove the possibility of starvation.

# 3.7 Deadlocks: System Model

A process requests resources. If they are not available, it enters a waiting state. Sometimes a waiting process can **never again change state**, because the resources it has requested are held by other waiting processes. This is a **deadlock**.

A system has a finite number of **resources** of several **types**: memory space, CPU cycles, files, I/O devices. Each type has some number of identical **instances**. If a system has two CPUs, the resource type CPU has two instances.

A process uses a resource in this sequence:

1. **Request:** if the request cannot be granted at once, the process must wait.
2. **Use:** the process operates on the resource, for example prints on the printer.
3. **Release:** the process releases the resource.

Request and release are system calls: request() and release() of a device, open() and close() of a file, allocate() and free() of memory.

:::note Example 7 (a deadlock)
A system has one printer and one DVD drive. Process P1 holds the DVD drive and P2 holds the printer. P1 requests the printer and P2 requests the DVD drive. A **deadlock** occurs: each waits for a device held by the other.
:::

# 3.8 Deadlock Characterization

## 3.8.1 Necessary conditions

A deadlock can arise only if these **four conditions hold at the same time**:

1. **Mutual exclusion:** at least one resource is held in a nonsharable mode. Only one process at a time can use it.
2. **Hold and wait:** a process holds at least one resource and waits for more resources held by other processes.
3. **No preemption:** a resource can be released only voluntarily by the process that holds it.
4. **Circular wait:** there is a set {P_{0}, P_{1}, ..., P_{n}} of waiting processes such that P_{0} waits for a resource held by P_{1}, P_{1} for one held by P_{2}, ..., and P_{n} for one held by P_{0}.

## 3.8.2 Resource-allocation graph

A deadlock can be described by a directed graph.

- **Vertices:** processes P = {P1, P2, ...} drawn as **circles**, and resource types R = {R1, R2, ...} drawn as **rectangles**. Each instance is a **dot** in the rectangle.
- **Request edge** P_{i} → R_{j}: the process has requested an instance and is waiting.
- **Assignment edge** R_{j} → P_{i}: an instance has been allocated to the process. It starts from a dot.

:::fig Resource-allocation graphs: (a) no deadlock, (b) with a deadlock
type: draw
size: 460 134.6
poly 59 106.6 93 106.6 93 128.6 59 128.6 thin fill=cream
text 52 115 "R1" center bold size=7.2
dot 76 117.6
poly 139 106.6 173 106.6 173 128.6 139 128.6 thin fill=cream
text 182 115 "R3" center bold size=7.2
dot 156 117.6
poly 59 24.6 93 24.6 93 46.6 59 46.6 thin fill=cream
text 52 33 "R2" center bold size=7.2
dot 76 40.1
dot 76 31.1
poly 169 21.6 203 21.6 203 49.6 169 49.6 thin fill=cream
text 162 33 "R4" center bold size=7.2
dot 186 43.6
dot 186 35.6
dot 186 27.6
circle 36 77.6 12 thin fill=blue
text 36 75 "P1" center bold size=7.4
circle 116 77.6 12 thin fill=blue
text 116 75 "P2" center bold size=7.4
circle 196 77.6 12 thin fill=blue
text 196 75 "P3" center bold size=7.4
arrow 43 87.6 62 105.6 navy
arrow 78 116.6 108 87.6 navy
arrow 123 87.6 142 105.6 navy
arrow 158 116.6 188 87.6 navy
arrow 75 39.6 43 67.6 navy
arrow 77 31.6 110 67.6 navy
poly 289 106.6 323 106.6 323 128.6 289 128.6 thin fill=cream
text 282 115 "R1" center bold size=7.2
dot 306 117.6
poly 369 106.6 403 106.6 403 128.6 369 128.6 thin fill=cream
text 412 115 "R3" center bold size=7.2
dot 386 117.6
poly 289 24.6 323 24.6 323 46.6 289 46.6 thin fill=cream
text 282 33 "R2" center bold size=7.2
dot 306 40.1
dot 306 31.1
poly 399 21.6 433 21.6 433 49.6 399 49.6 thin fill=cream
text 392 33 "R4" center bold size=7.2
dot 416 43.6
dot 416 35.6
dot 416 27.6
circle 266 77.6 12 thin fill=blue
text 266 75 "P1" center bold size=7.4
circle 346 77.6 12 thin fill=blue
text 346 75 "P2" center bold size=7.4
circle 426 77.6 12 thin fill=blue
text 426 75 "P3" center bold size=7.4
arrow 273 87.6 292 105.6 navy
arrow 308 116.6 338 87.6 navy
arrow 353 87.6 372 105.6 navy
arrow 388 116.6 418 87.6 navy
arrow 305 39.6 273 67.6 navy
arrow 307 31.6 340 67.6 navy
arrow 417 69.6 324 39.6 red
text 110 7 "(a)" center bold size=7.4
text 340 7 "(b)" center bold size=7.4
:::

In graph (a): P1 holds R2 and waits for R1; P2 holds R1 and R2 and waits for R3; P3 holds R3. There is no cycle, so there is no deadlock. In graph (b), P3 also requests R2. Now there are two cycles: P1 → R1 → P2 → R3 → P3 → R2 → P1 and P2 → R3 → P3 → R2 → P2. **P1, P2 and P3 are deadlocked.**

**Rules**

- If the graph has **no cycle**, no process is deadlocked.
- If the graph has a cycle and each resource type has **only one instance**, there **is** a deadlock.
- If the graph has a cycle and a type has **several instances**, there **may or may not** be a deadlock.

:::fig A graph with a cycle but no deadlock
type: draw
size: 460 127
poly 163 79 197 79 197 105 163 105 thin fill=cream
text 154 93.4 "R1" center bold size=7.2
dot 180 97
dot 180 87
poly 163 15 197 15 197 41 163 41 thin fill=cream
text 154 21.4 "R2" center bold size=7.2
dot 180 33
dot 180 23
circle 110 60 13 thin fill=blue
text 110 57.4 "P1" center bold size=7.4
circle 260 108 13 thin fill=blue
text 260 105.4 "P2" center bold size=7.4
circle 260 66 13 thin fill=blue
text 260 63.4 "P3" center bold size=7.4
circle 260 20 13 thin fill=blue
text 260 17.4 "P4" center bold size=7.4
arrow 121 67 162 86 navy
arrow 181 97 247 106 navy
arrow 181 87 247 69 navy
arrow 249 59 198 36 navy
arrow 179 33 122 54 navy
arrow 181 23 247 20 navy
text 290 77.4 "cycle: P1, R1, P3, R2, P1" left size=7.2
text 290 61.4 "P2 or P4 can finish and" left size=7.2
text 290 49.4 "release an instance" left size=7.2
:::

Here is the cycle P1 → R1 → P3 → R2 → P1, but **no deadlock**. P4 may release its instance of R2, and it can be given to P3. This breaks the cycle.

# 3.9 Methods for Handling Deadlocks

1. Use a protocol to **prevent or avoid** deadlocks, so that the system never enters a deadlock state.
2. Allow the system to enter a deadlock state, **detect it and recover**.
3. **Ignore the problem** and pretend that deadlocks never occur. Most operating systems, including UNIX and Windows, do this, because deadlocks are rare and the other methods are expensive. (This is also called the ostrich algorithm.)

| Deadlock prevention | Deadlock avoidance |
|---|---|
| Makes sure that at least one of the four necessary conditions cannot hold | Uses information given **in advance** about the resources a process will need, and decides for each request if it must wait |
| Limits how requests can be made | Needs the maximum needs of every process |
| Low device use and throughput | Better use of resources, but the check costs time |

# 3.10 Deadlock Prevention

**1. Mutual exclusion.** Sharable resources, such as read-only files, do not need it. But some resources are nonsharable by nature (a printer), so we **cannot in general** deny this condition.

**2. Hold and wait.** Whenever a process requests a resource, it must hold no other. There are two protocols:

- each process must request and be allocated **all its resources before it begins** execution;
- a process may request resources **only when it has none**. It must release all it holds before asking for more.

Disadvantages: **low resource utilization** and possible **starvation**.

**3. No preemption.** If a process that holds some resources requests another that cannot be allocated immediately, **all the resources it holds are preempted** (released). It restarts only when it can get back its old resources and the new ones. This works for resources whose state can be saved and restored easily, such as CPU registers and memory. It does not work for printers.

**4. Circular wait.** Impose a **total ordering** of all resource types, and make each process request resources in an **increasing order** of enumeration. Let F(R) be the number given to R. A process that holds R_{i} can request R_{j} only if **F(R_{j}) > F(R_{i})**.

*Proof:* in a circular wait, F(R_{0}) < F(R_{1}) < ... < F(R_{n}) < F(R_{0}). This means F(R_{0}) < F(R_{0}), which is impossible.

:::note Example 8 (ordering of resources)
F(tape drive) = 1, F(disk drive) = 5, F(printer) = 12. (a) A process holds the tape drive and wants the printer. (b) A process holds the printer and wants the disk drive. Which request is allowed?
(a) 12 > 1: **allowed**. (b) 5 < 12: **not allowed**. The process must first release the printer, then request the disk drive and the printer in this order.
:::

# 3.11 Deadlock Avoidance

Each process declares the **maximum number** of resources of each type that it may need. The algorithm examines the **resource-allocation state** (available, allocated and maximum resources) dynamically, so that a circular wait can never exist.

## 3.11.1 Safe state

A state is **safe** if the system can allocate resources to each process (up to its maximum) in some order and still avoid a deadlock. A **safe sequence** <P_{1}, P_{2}, ..., P_{n}> is one in which the needs of each P_{i} can be satisfied by the available resources plus the resources held by all P_{j} with j < i.

- A safe state is **not a deadlocked state**.
- A deadlocked state is an **unsafe state**.
- Not all unsafe states are deadlocks. An unsafe state **may lead** to a deadlock.

:::fig Safe, unsafe and deadlocked state spaces
type: draw
size: 460 117
poly 65 7 395 7 395 111 65 111 thin fill=green
text 150 56.4 "safe states" center bold size=8
poly 249 11 391 11 391 107 249 107 thin fill=cream
text 320 88.4 "unsafe states" center bold size=7.6
poly 282 21 378 21 378 61 282 61 thin fill=pink
text 330 38.3 "deadlock" center bold size=7.6
:::

:::note Example 9 (safe and unsafe states, one resource type)
A system has 15 units of a resource.
| Process | Maximum need | Holds now | Still needs |
|---|---|---|---|
| P0 | 13 | 6 | 7 |
| P1 | 5 | 2 | 3 |
| P2 | 9 | 3 | 6 |
**Is the state safe?** Held: 6 + 2 + 3 = 11, so 4 are free. P1 needs 3 ≤ 4: it runs and returns its units, free = 4 + 2 = 6. P2 needs 6 ≤ 6: free = 6 + 3 = 9. P0 needs 7 ≤ 9. The state is **safe** with the sequence **<P1, P2, P0>**.
**Now P0 asks for one more unit. Should it get it?** P0 would hold 7 and need 6, and 3 would be free. P1 needs 3 ≤ 3: free = 3 + 2 = 5. P0 needs 6 and P2 needs 6, but only 5 are free. The state would be **unsafe**, so P0 must wait.
:::

## 3.11.2 Resource-allocation-graph algorithm

It is used when each resource type has **only one instance**. A new type of edge, the **claim edge** P_{i} ⇢ R_{j} (dashed line), shows that P_{i} may request R_{j} in the future. When the process requests the resource, the claim edge becomes a request edge. When the resource is released, the assignment edge becomes a claim edge again.

A request is granted only if changing the request edge into an assignment edge **does not form a cycle** in the graph. If there would be a cycle, the state would be unsafe and the process must wait. An algorithm to detect a cycle needs an order of n^{2} operations, where n is the number of processes.

:::fig Resource-allocation graph for deadlock avoidance (claim edges dashed)
type: draw
size: 460 101
poly 160 75 200 75 200 95 160 95 thin fill=cream
text 180 82.4 "R1" center bold size=7.2
poly 160 7 200 7 200 27 160 27 thin fill=cream
text 180 14.4 "R2" center bold size=7.2
circle 120 51 13 thin fill=blue
text 120 48.4 "P1" center bold size=7.4
circle 240 51 13 thin fill=blue
text 240 48.4 "P2" center bold size=7.4
arrow 163 74 131 59 navy
arrow 229 59 197 74 navy
line 131 43 162 29 dash
arrow 158 30.7 163 28.4 navy
line 229 43 198 29 dash
arrow 202 30.7 197 28.4 navy
line 280 79 300 79 navy
text 306 76.4 "R1 is assigned to P1" left size=7.2
line 280 63 300 63 navy
text 306 60.4 "P2 requests R1" left size=7.2
line 280 47 300 47 dash
text 306 44.4 "P1 may request R2 (claim edge)" left size=7.2
line 280 31 300 31 dash
text 306 28.4 "P2 may request R2 (claim edge)" left size=7.2
:::

Here R2 is free, but it must not be given to P2: then the cycle P1 → R2 → P2 → R1 → P1 would appear.

## 3.11.3 Banker's algorithm

It is used when resource types have **several instances**. The name comes from a bank that never gives out its cash in such a way that it could not satisfy the needs of all its customers. For n processes and m resource types the data structures are:

- **Available[m]:** number of available instances of each type.
- **Max[n][m]:** maximum demand of each process.
- **Allocation[n][m]:** number of instances now allocated to each process.
- **Need[n][m]:** remaining need: **Need = Max − Allocation**.

**Safety algorithm** (finds out whether a state is safe)

1. Let Work = Available and Finish[i] = false for all i.
2. Find an i such that Finish[i] == false and Need_{i} ≤ Work. If there is none, go to step 4.
3. Work = Work + Allocation_{i}; Finish[i] = true; go to step 2.
4. If Finish[i] == true for all i, the system is in a **safe state**.

It may need an order of m × n^{2} operations.

**Resource-request algorithm** (Request_{i} is the request of process P_{i})

1. If Request_{i} ≤ Need_{i}, go to step 2. Otherwise raise an error: the process has exceeded its maximum claim.
2. If Request_{i} ≤ Available, go to step 3. Otherwise P_{i} must wait.
3. Pretend to allocate: Available = Available − Request_{i}; Allocation_{i} = Allocation_{i} + Request_{i}; Need_{i} = Need_{i} − Request_{i}.
4. If the new state is **safe**, the resources are allocated. If it is **unsafe**, P_{i} must wait and the old state is restored.

:::note Example 10 (banker's algorithm, a typical exam problem)
| Process | Allocation A B C | Max A B C | Available A B C |
|---|---|---|---|
| P0 | 1 0 2 | 6 4 3 | 2 2 1 |
| P1 | 2 1 1 | 3 2 2 | |
| P2 | 3 0 2 | 8 1 3 | |
| P3 | 1 1 0 | 3 2 1 | |
| P4 | 0 1 1 | 4 3 4 | |
(a) Find the Need matrix. (b) Is the system safe? (c) Can the request (1, 0, 1) of P1 be granted at once? (d) After (c), can the request (0, 2, 0) of P0 be granted?
**(a) Need = Max − Allocation**
| Process | P0 | P1 | P2 | P3 | P4 |
|---|---|---|---|---|---|
| Need A B C | 5 4 1 | 1 1 1 | 5 1 1 | 2 1 1 | 4 2 3 |
:::

**(b) Safety algorithm.** Work = Available = (2, 2, 1).

| Step | Process | Need ≤ Work? | New Work = Work + Allocation |
|---|---|---|---|
| 1 | P0 | (5, 4, 1) ≤ (2, 2, 1): no | |
| 2 | P1 | (1, 1, 1) ≤ (2, 2, 1): **yes** | (4, 3, 2) |
| 3 | P2 | (5, 1, 1) ≤ (4, 3, 2): no | |
| 4 | P3 | (2, 1, 1) ≤ (4, 3, 2): **yes** | (5, 4, 2) |
| 5 | P4 | (4, 2, 3) ≤ (5, 4, 2): no (C) | |
| 6 | P0 | (5, 4, 1) ≤ (5, 4, 2): **yes** | (6, 4, 4) |
| 7 | P2 | (5, 1, 1) ≤ (6, 4, 4): **yes** | (9, 4, 6) |
| 8 | P4 | (4, 2, 3) ≤ (9, 4, 6): **yes** | (9, 5, 7) |

All processes can finish. The state is **safe** with the sequence **<P1, P3, P0, P2, P4>**. (Check: the last Work (9, 5, 7) is the total number of instances.)

**(c) Request of P1 = (1, 0, 1).** It is ≤ Need (1, 1, 1) and ≤ Available (2, 2, 1). Pretend to allocate: Available = (1, 2, 0), Allocation of P1 = (3, 1, 2), Need of P1 = (0, 1, 0). Safety: P1 (0, 1, 0) ≤ (1, 2, 0), Work = (4, 3, 2); then P3, P0, P2, P4 as before. The state is safe with <P1, P3, P0, P2, P4>, so the request **is granted**.

**(d) Request of P0 = (0, 2, 0).** It is ≤ Need (5, 4, 1) and ≤ Available (1, 2, 0). Pretend: Available = (1, 0, 0). Now no process has Need ≤ (1, 0, 0): P1 needs 1 of B, P3 needs (2, 1, 1), and so on. The state would be **unsafe**, so the request **is not granted**, although the resources are available.

**C program: safety algorithm**

```
#include <stdio.h>
int main(void)
{
    int n, m, i, j, k, count = 0, alloc[10][10], max[10][10];
    int need[10][10], work[10], finish[10] = {0}, seq[10];
    printf("Number of processes and resource types: ");
    scanf("%d %d", &n, &m);
    printf("Allocation matrix:\n");
    for (i = 0; i < n; i++)
        for (j = 0; j < m; j++) scanf("%d", &alloc[i][j]);
    printf("Max matrix:\n");
    for (i = 0; i < n; i++)
        for (j = 0; j < m; j++) {
            scanf("%d", &max[i][j]);
            need[i][j] = max[i][j] - alloc[i][j];
        }
    printf("Available: ");
    for (j = 0; j < m; j++) scanf("%d", &work[j]);
    for (k = 0; k < n; k++)                  /* at most n rounds */
        for (i = 0; i < n; i++) {
            if (finish[i]) continue;
            for (j = 0; j < m; j++)
                if (need[i][j] > work[j]) break;
            if (j == m) {                    /* need <= work */
                for (j = 0; j < m; j++) work[j] += alloc[i][j];
                finish[i] = 1;
                seq[count++] = i;
            }
        }
    if (count < n)
        printf("Unsafe state\n");
    else {
        printf("Safe state. Sequence:");
        for (i = 0; i < n; i++) printf(" P%d", seq[i]);
        printf("\n");
    }
    return 0;
}
```

For the data of Example 10 it prints the sequence P1 P3 P0 P2 P4.

# 3.12 Deadlock Detection

If neither prevention nor avoidance is used, the system must provide an algorithm that **finds out whether a deadlock has occurred** and an algorithm to **recover**.

## 3.12.1 Single instance of each resource type

Use a **wait-for graph**. It is obtained from the resource-allocation graph by removing the resource nodes. An edge **P_{i} → P_{j}** means that P_{i} waits for a resource held by P_{j}. **A deadlock exists if and only if the wait-for graph has a cycle.** The system must maintain the graph and periodically search it for a cycle, which needs an order of n^{2} operations.

:::fig A graph and its wait-for graph: P1, P2 and P3 are deadlocked, and P4 waits for P3
type: draw
size: 460 121.6
circle 40 89.6 12 thin fill=blue
text 40 87 "P1" center bold size=7.4
circle 120 89.6 12 thin fill=blue
text 120 87 "P2" center bold size=7.4
circle 200 89.6 12 thin fill=blue
text 200 87 "P3" center bold size=7.4
circle 200 27.6 12 thin fill=blue
text 200 25 "P4" center bold size=7.4
poly 68 81.6 92 81.6 92 97.6 68 97.6 thin fill=cream
text 80 87.2 "R1" center bold size=6.8
poly 148 81.6 172 81.6 172 97.6 148 97.6 thin fill=cream
text 160 87.2 "R2" center bold size=6.8
poly 108 35.6 132 35.6 132 51.6 108 51.6 thin fill=cream
text 120 41.2 "R3" center bold size=6.8
arrow 53 89.6 67 89.6 navy
arrow 93 89.6 107 89.6 navy
arrow 133 89.6 147 89.6 navy
arrow 173 89.6 187 89.6 navy
arrow 191 80.6 133 48.6 navy
arrow 107 48.6 49 80.6 navy
arrow 192 36.6 166 80.6 navy
circle 290 89.6 12 thin fill=blue
text 290 87 "P1" center bold size=7.4
circle 350 89.6 12 thin fill=blue
text 350 87 "P2" center bold size=7.4
circle 410 89.6 12 thin fill=blue
text 410 87 "P3" center bold size=7.4
circle 410 27.6 12 thin fill=blue
text 410 25 "P4" center bold size=7.4
arrow 303 89.6 337 89.6 navy
arrow 363 89.6 397 89.6 navy
arrow 410 40.6 410 76.6 navy
pline 410 102.6 410 115.6 290 115.6 red
arrow 290 115.6 290 102.6 red
text 110 7 "(a) resource-allocation graph" center bold size=7.2
text 345 7 "(b) wait-for graph" center bold size=7.2
:::

## 3.12.2 Several instances of a resource type

The data structures are **Available[m]**, **Allocation[n][m]** and **Request[n][m]** (the current request of each process).

1. Work = Available. For each i, Finish[i] = false if Allocation_{i} ≠ 0, otherwise true.
2. Find an i with Finish[i] == false and **Request_{i} ≤ Work**. If there is none, go to step 4.
3. Work = Work + Allocation_{i}; Finish[i] = true; go to step 2.
4. If Finish[i] == false for some i, the system is **deadlocked**, and P_{i} is one of the deadlocked processes.

:::note Example 11 (deadlock detection)
The resource types A, B, C have 6, 3 and 5 instances. Available = (0, 0, 0).
| Process | Allocation A B C | Request A B C |
|---|---|---|
| P0 | 1 0 1 | 0 0 0 |
| P1 | 2 1 0 | 2 0 2 |
| P2 | 1 1 2 | 0 0 0 |
| P3 | 1 0 1 | 1 1 0 |
| P4 | 1 1 1 | 0 0 2 |
**Is there a deadlock?** Work = (0, 0, 0). P0: Work = (1, 0, 1). P1 needs (2, 0, 2): no. P2: Work = (2, 1, 3). P3: Work = (3, 1, 4). P4: Work = (4, 2, 5). P1: Work = (6, 3, 5). All finish in the order <P0, P2, P3, P4, P1>: **no deadlock**.
**Now P2 makes the request (0, 1, 0).** P0 finishes: Work = (1, 0, 1). No other request can be satisfied: P1 needs 2 of A, P2 and P3 need 1 of B, P4 needs 2 of C. The processes **P1, P2, P3 and P4 are deadlocked**.
:::

**When should the algorithm be used?** It depends on how often a deadlock is likely to occur and how many processes will be affected. It can be run for every request that cannot be granted immediately (costly), or at intervals, for example once per hour or when the CPU utilization drops below 40%.

# 3.13 Recovery from Deadlock

**1. Process termination**

- **Abort all deadlocked processes.** This breaks the cycle, but at great expense: results of long computations are lost.
- **Abort one process at a time** until the cycle is eliminated. The detection algorithm must be run after each abort.

The process to abort is chosen by the lowest cost: its priority; how long it has computed and how much longer it needs; the resources it has used; the resources it still needs; how many processes must be terminated; interactive or batch.

**2. Resource preemption.** Resources are taken from some processes and given to others until the cycle is broken. Three issues must be addressed:

- **Selecting a victim:** which resources and which processes are to be preempted, at the minimum cost?
- **Rollback:** the process must return to some safe state and restart from there. The simplest is a **total rollback**: abort and restart it.
- **Starvation:** the same process must not always be picked as the victim. Include the **number of rollbacks** in the cost factor.

# 3.14 Practice (with answers)

:::panel
1. **Name the three requirements of a critical-section solution.** Mutual exclusion, progress, bounded waiting.
2. **A counting semaphore is 4. Then 6 wait and 3 signal operations are completed. What is the value?** 4 − 6 + 3 = 1.
3. **The value of a semaphore with a waiting list is −5. What does it mean?** 5 processes are waiting.
4. **What is the initial value of the semaphores empty and full for 8 buffers?** empty = 8, full = 0.
5. **Each of 4 processes needs at most 3 units of one resource type. What is the smallest number of units for which no deadlock is possible?** 4 × (3 − 1) + 1 = 9. If each holds 2, one unit is left, and one process can finish.
6. **11 units; P0, P1, P2 have the maximum 9, 4, 7 and hold 4, 2, 3. Is the state safe?** Free = 2. P1 needs 2: free 4. P2 needs 4: free 7. P0 needs 5. Safe: <P1, P2, P0>.
7. **Which condition is removed by numbering the resources?** Circular wait.
8. **A graph has a cycle and one instance per type. Is there a deadlock?** Yes, always.
9. **What does a claim edge show?** That the process may request the resource in the future.
10. **Which algorithm uses Request and which uses Need?** Detection uses Request; the banker's safety algorithm uses Need.
:::

# Quick Revision

:::panel
- Race condition: the result depends on the order of the accesses.
- Critical section: mutual exclusion, progress, bounded waiting.
- Peterson: flag[2] and turn, two processes. Hardware: TestAndSet, Swap.
- Semaphore: wait() decreases, signal() increases. Binary for mutual exclusion, counting for resources.
- Bounded buffer: mutex = 1, empty = n, full = 0.
- Readers-writers: wrt, mutex, readcount. Dining philosophers: chopstick[5].
- Deadlock conditions: mutual exclusion, hold and wait, no preemption, circular wait.
- Prevention: deny one condition. Avoidance: safe state, claim edges, banker's algorithm.
- Need = Max − Allocation. Unsafe does not always mean deadlock.
- Detection: wait-for graph or Request matrix. Recovery: terminate or preempt.
:::

# 3.15 Important Exam Questions

:::panel
1. What is the critical-section problem? State the requirements that a solution must satisfy.
2. Explain Peterson's solution and prove that it is correct.
3. Explain TestAndSet and Swap. Give the bounded-waiting algorithm with TestAndSet.
4. Define semaphores. Explain their usage and the implementation without busy waiting.
5. Give the solution of the bounded-buffer problem with semaphores.
6. Explain the readers-writers problem and its solution.
7. Explain the dining-philosophers problem. How can the deadlock be avoided?
8. What is a deadlock? Explain the necessary conditions and the resource-allocation graph.
9. Explain the methods of deadlock prevention.
10. Explain the banker's algorithm. For a given state find the Need matrix, the safe sequence, and decide on a new request.
11. Explain deadlock detection for single and several instances.
12. How can the system recover from a deadlock?
:::

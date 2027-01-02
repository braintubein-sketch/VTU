---
code: 1BCS305
subject: Data Structures and Applications
scheme: VTU 2025 Scheme
module: 3
title: Circular Queues and Linked Lists
syllabus: Circular Queues, Circular queues using Dynamic arrays, Multiple Stacks and Queues. Linked Lists: Singly Linked Lists and Chains, Representing Chains in C, Linked Stacks and Queues, Additional List Operations, Sparse Matrix Representation, Doubly Linked List. (Textbook: E. Horowitz, S. Sahni and S. Anderson-Freed, Fundamentals of Data Structures in C, 2nd edition, sections 3.4, 3.7, 4.1 to 4.3, 4.5, 4.7.1, 4.8) 
---

# 3.1 Circular Queues

In a simple queue the free places at the beginning of the array are lost. In a **circular queue** the array is treated as a **circle**: the position after MAX_QUEUE_SIZE − 1 is position 0. So the free places are used again.

:::fig A circular queue with 6 places
type: draw
size: 450 142
circle 80 78 46
circle 80 78 24
line 68 98.8 57 117.8 navy
text 80 110.4 "" center bold size=8
text 80 129.4 "[0]" center size=6.2
line 92 98.8 103 117.8 navy
text 110.3 92.9 "" center bold size=8
text 126.8 102.4 "[1]" center size=6.2
line 104 78 126 78 navy
text 110.3 57.9 "" center bold size=8
text 126.8 48.4 "[2]" center size=6.2
line 92 57.2 103 38.2 navy
text 80 40.4 "" center bold size=8
text 80 21.4 "[3]" center size=6.2
line 68 57.2 57 38.2 navy
text 49.7 57.9 "" center bold size=8
text 33.2 48.4 "[4]" center size=6.2
line 56 78 34 78 navy
text 49.7 92.9 "" center bold size=8
text 33.2 102.4 "[5]" center size=6.2
text 80 80.4 "front = 0" center size=6.4
text 80 70.4 "rear = 0" center size=6.4
text 80 10.4 "(a) empty" center bold size=7
circle 225 78 46
circle 225 78 24
line 213 98.8 202 117.8 navy
text 225 110.4 "" center bold size=8
text 225 129.4 "[0]" center size=6.2
line 237 98.8 248 117.8 navy
text 255.3 92.9 "A" center bold size=8
text 271.8 102.4 "[1]" center size=6.2
line 249 78 271 78 navy
text 255.3 57.9 "B" center bold size=8
text 271.8 48.4 "[2]" center size=6.2
line 237 57.2 248 38.2 navy
text 225 40.4 "C" center bold size=8
text 225 21.4 "[3]" center size=6.2
line 213 57.2 202 38.2 navy
text 194.7 57.9 "" center bold size=8
text 178.2 48.4 "[4]" center size=6.2
line 201 78 179 78 navy
text 194.7 92.9 "" center bold size=8
text 178.2 102.4 "[5]" center size=6.2
text 225 80.4 "front = 0" center size=6.4
text 225 70.4 "rear = 3" center size=6.4
text 225 10.4 "(b) A, B, C added" center bold size=7
circle 370 78 46
circle 370 78 24
line 358 98.8 347 117.8 navy
text 370 110.4 "F" center bold size=8
text 370 129.4 "[0]" center size=6.2
line 382 98.8 393 117.8 navy
text 400.3 92.9 "" center bold size=8
text 416.8 102.4 "[1]" center size=6.2
line 394 78 416 78 navy
text 400.3 57.9 "" center bold size=8
text 416.8 48.4 "[2]" center size=6.2
line 382 57.2 393 38.2 navy
text 370 40.4 "C" center bold size=8
text 370 21.4 "[3]" center size=6.2
line 358 57.2 347 38.2 navy
text 339.7 57.9 "D" center bold size=8
text 323.2 48.4 "[4]" center size=6.2
line 346 78 324 78 navy
text 339.7 92.9 "E" center bold size=8
text 323.2 102.4 "[5]" center size=6.2
text 370 80.4 "front = 2" center size=6.4
text 370 70.4 "rear = 0" center size=6.4
text 370 10.4 "(c) A, B deleted; D, E, F added" center bold size=7
:::

The positions are calculated with the **modulus operator**:

- next position of rear: **rear = (rear + 1) % MAX_QUEUE_SIZE**
- next position of front: **front = (front + 1) % MAX_QUEUE_SIZE**

Here **front** is one position **before** the first element (counter-clockwise), and **rear** is the position of the last element. At the beginning front = rear = 0.

**Full or empty?** If all the places were used, front would be equal to rear, exactly as in an empty queue. To see the difference, **one place is always left free**. So a circular queue in an array of size MAX_QUEUE_SIZE holds at most **MAX_QUEUE_SIZE − 1** elements.

| Condition | Test |
|---|---|
| Queue is empty | front == rear |
| Queue is full | (rear + 1) % MAX_QUEUE_SIZE == front |
| Number of elements | (rear − front + MAX_QUEUE_SIZE) % MAX_QUEUE_SIZE |

```
#include <stdio.h>
#define MAX_QUEUE_SIZE 5

int queue[MAX_QUEUE_SIZE];
int front = 0, rear = 0;

void addq(int item)
{   /* add an item to the queue */
    int next = (rear + 1) % MAX_QUEUE_SIZE;
    if (next == front) {
        printf("add %d: queue is full\n", item);
        return;
    }
    rear = next;
    queue[rear] = item;
}

int deleteq(void)
{   /* remove the element at the front */
    if (front == rear) {
        printf("delete: queue is empty\n");
        return -1;
    }
    front = (front + 1) % MAX_QUEUE_SIZE;
    return queue[front];
}

void display(void)
{
    int i = front;
    printf("queue:");
    while (i != rear) {
        i = (i + 1) % MAX_QUEUE_SIZE;
        printf(" %d", queue[i]);
    }
    printf("   (front = %d, rear = %d)\n", front, rear);
}

int main(void)
{
    addq(10); addq(20); addq(30); addq(40);
    display();
    addq(50);
    printf("deleted %d\n", deleteq());
    printf("deleted %d\n", deleteq());
    addq(50); addq(60);
    display();
    return 0;
}
```

**Output**

```
queue: 10 20 30 40   (front = 0, rear = 4)
add 50: queue is full
deleted 10
deleted 20
queue: 30 40 50 60   (front = 2, rear = 1)
```

Both operations take **O(1)** time. In the second display rear (1) is smaller than front (2): the queue has gone round the end of the array.

:::note Example 1 (tracing a circular queue)
**Question.** MAX_QUEUE_SIZE = 4 and front = rear = 0. Show the queue after: add A, add B, add C, delete, add D, delete, add E.

**Solution.**

| Operation | front | rear | [0] | [1] | [2] | [3] |
|---|---|---|---|---|---|---|
| add A | 0 | 1 | | A | | |
| add B | 0 | 2 | | A | B | |
| add C | 0 | 3 | | A | B | C |
| delete A | 1 | 3 | | | B | C |
| add D | 1 | 0 | D | | B | C |
| delete B | 2 | 0 | D | | | C |
| add E | 2 | 1 | D | E | | C |

After add C the queue is full with 3 = 4 − 1 elements. At the end it contains **C, D, E** in this order.
:::

# 3.2 Circular Queues Using Dynamic Arrays

To hold more elements than the fixed size allows, the array is allocated at run time. Let **capacity** be the number of places in the array. When the queue is full, its size is **doubled**, as for a stack.

But `realloc` alone is not enough. The elements may be in two pieces: one at the end of the array and one at the beginning. In the longer array they would no longer follow one another. So the elements are **copied in the right order** into a new array:

1. Make a new array newQueue with **twice the capacity**.
2. Copy the **second segment** (from queue[front + 1] to queue[capacity − 1]) to the places that begin at newQueue[0].
3. Copy the **first segment** (from queue[0] to queue[rear]) behind it.
4. Set **front = 2 \* capacity − 1** and **rear = capacity − 2**, and double the capacity.

Let start = (front + 1) % capacity be the position of the first element. If start is 0 or 1, the queue does not wrap around, and one copy is enough.

:::fig Doubling a circular queue: the two segments are copied in the right order
type: draw
size: 450 116
poly 60 83 90 83 90 101 60 101 thin fill=blue
text 75 89.3 "D" center bold size=7.6
poly 90 83 120 83 120 101 90 101 thin fill=blue
text 105 89.3 "E" center bold size=7.6
poly 120 83 150 83 150 101 120 101 thin fill=white
poly 150 83 180 83 180 101 150 101 thin fill=blue
text 165 89.3 "A" center bold size=7.6
poly 180 83 210 83 210 101 180 101 thin fill=blue
text 195 89.3 "B" center bold size=7.6
poly 210 83 240 83 240 101 210 101 thin fill=blue
text 225 89.3 "C" center bold size=7.6
text 75 104.4 "[0]" center size=6.2
text 105 104.4 "[1]" center size=6.2
text 135 104.4 "[2]" center size=6.2
text 165 104.4 "[3]" center size=6.2
text 195 104.4 "[4]" center size=6.2
text 225 104.4 "[5]" center size=6.2
text 50 89.4 "queue" right bold size=7.2
text 252 95.4 "capacity = 6, front = 2, rear = 1" left size=7
text 252 84.4 "start = 3: full and wrapped around" left size=7
poly 60 25 90 25 90 43 60 43 thin fill=blue
text 75 31.3 "A" center bold size=7.6
text 75 16.4 "[0]" center size=6.2
poly 90 25 120 25 120 43 90 43 thin fill=blue
text 105 31.3 "B" center bold size=7.6
text 105 16.4 "[1]" center size=6.2
poly 120 25 150 25 150 43 120 43 thin fill=blue
text 135 31.3 "C" center bold size=7.6
text 135 16.4 "[2]" center size=6.2
poly 150 25 180 25 180 43 150 43 thin fill=blue
text 165 31.3 "D" center bold size=7.6
text 165 16.4 "[3]" center size=6.2
poly 180 25 210 25 210 43 180 43 thin fill=blue
text 195 31.3 "E" center bold size=7.6
text 195 16.4 "[4]" center size=6.2
poly 210 25 240 25 240 43 210 43 thin fill=white
text 225 16.4 "[5]" center size=6.2
poly 240 25 270 25 270 43 240 43 thin fill=white
text 255 16.4 "[6]" center size=6.2
poly 270 25 300 25 300 43 270 43 thin fill=white
text 285 16.4 "[7]" center size=6.2
poly 300 25 330 25 330 43 300 43 thin fill=white
text 315 16.4 "[8]" center size=6.2
poly 330 25 360 25 360 43 330 43 thin fill=white
text 345 16.4 "[9]" center size=6.2
poly 360 25 390 25 390 43 360 43 thin fill=white
text 375 16.4 "[10]" center size=6.2
poly 390 25 420 25 420 43 390 43 thin fill=white
text 405 16.4 "[11]" center size=6.2
text 50 31.4 "newQueue" right bold size=7.2
arrow 195 82 108 45 navy
arrow 90 82 176 45 red
text 186 63.4 "step 2" left bold size=6.8
text 92 63.4 "step 3" right bold size=6.8
text 240 5.4 "capacity = 12, front = 11, rear = 4" center size=7
:::

```
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int *queue, capacity = 4, front = 0, rear = 0;

void copy(int *a, int *b, int *c)
{   /* copy the elements a[0] .. b[-1] to c */
    memcpy(c, a, (b - a) * sizeof(int));
}

void queueFull(void)
{
    int start = (front + 1) % capacity;
    int *newQueue = malloc(2 * capacity * sizeof(*queue));
    if (newQueue == NULL) exit(EXIT_FAILURE);
    if (start < 2)                         /* no wrap around */
        copy(queue + start, queue + start + capacity - 1, newQueue);
    else {                                 /* queue wraps around */
        copy(queue + start, queue + capacity, newQueue);
        copy(queue, queue + rear + 1, newQueue + capacity - start);
    }
    front = 2 * capacity - 1;
    rear = capacity - 2;
    capacity *= 2;
    free(queue);
    queue = newQueue;
    printf("capacity = %d, front = %d, rear = %d\n", capacity, front, rear);
}

void addq(int item)
{
    if ((rear + 1) % capacity == front) queueFull();
    rear = (rear + 1) % capacity;
    queue[rear] = item;
}

int deleteq(void)
{
    if (front == rear) exit(EXIT_FAILURE);
    front = (front + 1) % capacity;
    return queue[front];
}

int main(void)
{
    int i;
    queue = malloc(capacity * sizeof(*queue));
    if (queue == NULL) exit(EXIT_FAILURE);
    for (i = 1; i <= 3; i++) addq(i);
    printf("deleted %d\n", deleteq());
    printf("deleted %d\n", deleteq());
    for (i = 4; i <= 7; i++) addq(i);
    printf("queue:");
    while (front != rear) printf(" %d", deleteq());
    printf("\n");
    free(queue);
    return 0;
}
```

**Output**

```
deleted 1
deleted 2
capacity = 8, front = 7, rear = 2
queue: 3 4 5 6 7
```

# 3.3 Multiple Stacks and Queues

Sometimes a program needs several stacks. They can share **one array** memory[MEMORY_SIZE].

**Two stacks.** One stack begins at the **left end** and grows to the right. The other one begins at the **right end** and grows to the left. An overflow happens only when the two tops meet, that is when the whole array is full.

:::fig Two stacks in one array
type: draw
size: 450 76
poly 90 27 118 27 118 45 90 45 thin fill=blue
text 104 33.3 "A" center bold size=7.6
text 104 18.4 "[0]" center size=6.2
poly 118 27 146 27 146 45 118 45 thin fill=blue
text 132 33.3 "B" center bold size=7.6
text 132 18.4 "[1]" center size=6.2
poly 146 27 174 27 174 45 146 45 thin fill=blue
text 160 33.3 "C" center bold size=7.6
text 160 18.4 "[2]" center size=6.2
poly 174 27 202 27 202 45 174 45 thin fill=white
text 188 18.4 "[3]" center size=6.2
poly 202 27 230 27 230 45 202 45 thin fill=white
text 216 18.4 "[4]" center size=6.2
poly 230 27 258 27 258 45 230 45 thin fill=white
text 244 18.4 "[5]" center size=6.2
poly 258 27 286 27 286 45 258 45 thin fill=white
text 272 18.4 "[6]" center size=6.2
poly 286 27 314 27 314 45 286 45 thin fill=cream
text 300 33.3 "X" center bold size=7.6
text 300 18.4 "[7]" center size=6.2
poly 314 27 342 27 342 45 314 45 thin fill=cream
text 328 33.3 "Y" center bold size=7.6
text 328 18.4 "[8]" center size=6.2
poly 342 27 370 27 370 45 342 45 thin fill=cream
text 356 33.3 "Z" center bold size=7.6
text 356 18.4 "[9]" center size=6.2
arrow 160 60 160 46 navy
text 160 63.4 "top of stack 1" center size=7
arrow 300 60 300 46 navy
text 300 63.4 "top of stack 2" center size=7
arrow 176 10 212 10 navy
text 172 7.4 "stack 1 grows" right italic size=6.8
arrow 286 10 250 10 navy
text 290 7.4 "stack 2 grows" left italic size=6.8
:::

**More than two stacks.** For n stacks the memory is divided into n segments. If nothing is known about their sizes, the segments are made **equal**. Two arrays are used:

- **boundary[i]** is one less than the first place of stack i;
- **top[i]** is the top of stack i.

Initially **boundary[i] = top[i] = (MEMORY_SIZE / n) × i − 1**, and boundary[n] = MEMORY_SIZE − 1.

:::fig Four stacks in one array (stack 3 is empty)
type: draw
size: 450 82
poly 60 33 74 33 74 51 60 51 thin fill=blue
poly 74 33 88 33 88 51 74 51 thin fill=blue
poly 88 33 102 33 102 51 88 51 thin fill=blue
poly 102 33 116 33 116 51 102 51 thin fill=white
poly 116 33 130 33 130 51 116 51 thin fill=white
poly 130 33 144 33 144 51 130 51 thin fill=white
poly 144 33 158 33 158 51 144 51 thin fill=cream
poly 158 33 172 33 172 51 158 51 thin fill=cream
poly 172 33 186 33 186 51 172 51 thin fill=cream
poly 186 33 200 33 200 51 186 51 thin fill=cream
poly 200 33 214 33 214 51 200 51 thin fill=cream
poly 214 33 228 33 228 51 214 51 thin fill=white
poly 228 33 242 33 242 51 228 51 thin fill=green
poly 242 33 256 33 256 51 242 51 thin fill=green
poly 256 33 270 33 270 51 256 51 thin fill=white
poly 270 33 284 33 284 51 270 51 thin fill=white
poly 284 33 298 33 298 51 284 51 thin fill=white
poly 298 33 312 33 312 51 298 51 thin fill=white
poly 312 33 326 33 326 51 312 51 thin fill=white
poly 326 33 340 33 340 51 326 51 thin fill=white
poly 340 33 354 33 354 51 340 51 thin fill=white
poly 354 33 368 33 368 51 354 51 thin fill=white
poly 368 33 382 33 382 51 368 51 thin fill=white
poly 382 33 396 33 396 51 382 51 thin fill=white
arrow 53 20 53 32 navy
text 53 10.4 "boundary[0]" center size=6.4
arrow 137 20 137 32 navy
text 137 10.4 "boundary[1]" center size=6.4
arrow 221 20 221 32 navy
text 221 10.4 "boundary[2]" center size=6.4
arrow 305 20 305 32 navy
text 305 10.4 "boundary[3]" center size=6.4
arrow 389 20 389 32 navy
text 389 10.4 "boundary[4]" center size=6.4
arrow 95 66 95 52 navy
text 95 69.4 "top[0]" center size=6.4
arrow 207 66 207 52 navy
text 207 69.4 "top[1]" center size=6.4
arrow 249 66 249 52 navy
text 249 69.4 "top[2]" center size=6.4
arrow 305 66 305 52 navy
text 305 69.4 "top[3]" center size=6.4
:::

| Condition for stack i | Test |
|---|---|
| Empty | top[i] == boundary[i] |
| Full | top[i] == boundary[i + 1] |

```
void push(int i, element item)
{   /* add an item to the i-th stack */
    if (top[i] == boundary[i + 1])
        stackFull(i);
    memory[++top[i]] = item;
}

element pop(int i)
{   /* remove the top element from the i-th stack */
    if (top[i] == boundary[i])
        return stackEmpty(i);
    return memory[top[i]--];
}
```

When stack i is full, other stacks may still have free places. A good stackFull does the following:

1. Look for the **nearest stack j on the right** (i < j < n) that has free space. Move the stacks i + 1, …, j one place to the **right**. This gives one free place between stack i and stack i + 1.
2. If there is none, look on the **left** (0 ≤ j < i) in the same way, and move the stacks j + 1, …, i one place to the **left**.
3. If no stack has free space, the **whole memory is full**: report an error.

In the worst case almost all the elements must be moved, so stackFull needs O(MEMORY_SIZE) time.

**Several queues** can share one array in the same way. Each queue i gets its own segment, which is used as a circular queue with its own front[i] and rear[i].

:::note Example 2 (boundaries of several stacks)
**Question.** An array of 20 places is divided equally among 4 stacks. Find boundary and top at the beginning. Which places belong to stack 2? When is stack 2 full?

**Solution.** MEMORY_SIZE / n = 5. boundary[i] = 5i − 1: **−1, 4, 9, 14**, and boundary[4] = 19. At the beginning top[i] = boundary[i].
Stack 2 has the places 10 to 14. It is full when top[2] = boundary[3] = **14**.
:::

# 3.4 Singly Linked Lists and Chains

An array stores the items of a list one after the other. This is called a **sequential representation**. Finding list[i] is quick, but to insert or delete an item in the middle, many items must be moved.

In a **linked representation** the items may be **anywhere in the memory**. Each item is stored together with the **address of the next item**. Such a unit is a **node**. It has a **data** field and a **link** field.

:::fig A chain of four nodes: each node has a data field and a link field
type: draw
size: 450 46
text 60 23.4 "first" right bold size=7.4
arrow 63 26 88 26 navy
poly 88 17.5 124 17.5 124 34.5 88 34.5 thin fill=blue
text 106 23.3 "BAT" center bold size=7.4
poly 124 17.5 137 17.5 137 34.5 124 34.5 thin fill=white
circle 130.5 26 1.7 navy
circle 130.5 26 1 navy
circle 130.5 26 0.3 navy
arrow 130.5 26 172 26 navy
poly 172 17.5 208 17.5 208 34.5 172 34.5 thin fill=blue
text 190 23.3 "CAT" center bold size=7.4
poly 208 17.5 221 17.5 221 34.5 208 34.5 thin fill=white
circle 214.5 26 1.7 navy
circle 214.5 26 1 navy
circle 214.5 26 0.3 navy
arrow 214.5 26 256 26 navy
poly 256 17.5 292 17.5 292 34.5 256 34.5 thin fill=blue
text 274 23.3 "FAT" center bold size=7.4
poly 292 17.5 305 17.5 305 34.5 292 34.5 thin fill=white
circle 298.5 26 1.7 navy
circle 298.5 26 1 navy
circle 298.5 26 0.3 navy
arrow 298.5 26 340 26 navy
poly 340 17.5 376 17.5 376 34.5 340 34.5 thin fill=blue
text 358 23.3 "HAT" center bold size=7.4
poly 376 17.5 389 17.5 389 34.5 376 34.5 thin fill=white
line 376 17.5 389 34.5 navy
text 106 6.4 "data" center italic size=6.4
text 133 6.4 "link" center italic size=6.4
:::

In a **singly linked list** every node has exactly one link. A **chain** is a singly linked list with zero or more nodes. If it has nodes, the link of the **last node is NULL** (0). The chain is known by the name of a pointer to its **first node**, here `first`.

**To insert GAT between FAT and HAT:**

1. Get a free node, and let its address be x.
2. Set the data field of x to GAT.
3. Set the link field of x to the node that follows FAT, which is HAT.
4. Set the link field of FAT to x.

:::fig Inserting GAT between FAT and HAT
type: draw
size: 450 80
text 52 59.4 "first" right bold size=7.4
arrow 55 62 80 62 navy
poly 80 53.5 116 53.5 116 70.5 80 70.5 thin fill=blue
text 98 59.3 "FAT" center bold size=7.4
poly 116 53.5 129 53.5 129 70.5 116 70.5 thin fill=white
poly 250 53.5 286 53.5 286 70.5 250 70.5 thin fill=blue
text 268 59.3 "HAT" center bold size=7.4
poly 286 53.5 299 53.5 299 70.5 286 70.5 thin fill=white
line 286 53.5 299 70.5 navy
poly 165 11.5 201 11.5 201 28.5 165 28.5 thin fill=green
text 183 17.3 "GAT" center bold size=7.4
poly 201 11.5 214 11.5 214 28.5 201 28.5 thin fill=white
circle 122.5 62 1.7 navy
circle 122.5 62 1 navy
circle 122.5 62 0.3 navy
line 122.5 62 250 62 dash
arrow 122.5 62 163 26 red
circle 207.5 20 1.7 navy
circle 207.5 20 1 navy
circle 207.5 20 0.3 navy
arrow 207.5 20 250 54 red
text 160 17.4 "x" right bold size=7.6
text 128 35.4 "4" center bold size=7.4
text 238 31.4 "3" center bold size=7.4
text 300 37.4 "dashed: old link; red: new links" left italic size=6.8
:::

**To delete GAT:** find the node **before** GAT, which is FAT. Set its link to the node after GAT. Then return the node of GAT to the system.

:::fig Deleting GAT: the link of FAT goes to HAT
type: draw
size: 450 66
text 52 27.4 "first" right bold size=7.4
arrow 55 30 80 30 navy
poly 80 21.5 116 21.5 116 38.5 80 38.5 thin fill=blue
text 98 27.3 "FAT" center bold size=7.4
poly 116 21.5 129 21.5 129 38.5 116 38.5 thin fill=white
poly 165 21.5 201 21.5 201 38.5 165 38.5 thin fill=pink
text 183 27.3 "GAT" center bold size=7.4
poly 201 21.5 214 21.5 214 38.5 201 38.5 thin fill=white
poly 250 21.5 286 21.5 286 38.5 250 38.5 thin fill=blue
text 268 27.3 "HAT" center bold size=7.4
poly 286 21.5 299 21.5 299 38.5 286 38.5 thin fill=white
line 286 21.5 299 38.5 navy
circle 122.5 30 1.7 navy
circle 122.5 30 1 navy
circle 122.5 30 0.3 navy
line 122.5 30 165 30 dash
circle 207.5 30 1.7 navy
circle 207.5 30 1 navy
circle 207.5 30 0.3 navy
line 207.5 30 250 30 dash
pline 122.5 30.0 122.5 56.0 268.0 56.0 red
arrow 268 56 268 39 red
:::

No other item is moved. The order of steps 3 and 4 matters: if the link of FAT is changed first, the address of HAT is lost.

| Point | Array (sequential) | Linked list |
|---|---|---|
| Memory | One block of consecutive places | Nodes anywhere in the memory |
| Size | Fixed, or changed with realloc | Grows and shrinks node by node |
| Access to item i | Direct, O(1) | From the first node, O(i) |
| Insertion and deletion | Other items are moved, O(n) | Only links are changed, O(1) when the place is known |
| Extra memory | None | One link for every node |
| Binary search | Possible | Not possible |

# 3.5 Representing Chains in C

Three things are needed: a **self-referential structure** for the node, a way to **create** nodes (malloc), and a way to **remove** them (free).

```
typedef struct listNode *listPointer;
struct listNode {
    int         data;
    listPointer link;
};
listPointer first = NULL;            /* an empty list */
```

`first->data` is the data field of the first node, and `first->link` is the pointer to the second node. The test for an empty list is `if (!first)`.

**Insertion.** The function insert puts a new node with the value item **after the node x**. If the list is empty, the new node becomes the first node. Since `first` may change, its **address** is passed (a pointer to a pointer).

**Deletion.** The function delete removes the node x. The pointer **trail** points to the node before x. If x is the first node, trail is NULL and `first` is changed.

```
#include <stdio.h>
#include <stdlib.h>

typedef struct listNode *listPointer;
struct listNode { int data; listPointer link; };

void insert(listPointer *first, listPointer x, int item)
{   /* insert a node with item after the node x */
    listPointer temp = malloc(sizeof(*temp));
    if (temp == NULL) exit(EXIT_FAILURE);
    temp->data = item;
    if (*first) {
        temp->link = x->link;
        x->link = temp;
    } else {
        temp->link = NULL;
        *first = temp;
    }
}

void deleteNode(listPointer *first, listPointer trail, listPointer x)
{   /* delete x; trail is the node before x, or NULL */
    if (trail) trail->link = x->link;
    else *first = (*first)->link;
    free(x);
}

listPointer search(listPointer first, int item, listPointer *trail)
{   /* find the node with item and the node before it */
    *trail = NULL;
    while (first && first->data != item) {
        *trail = first;
        first = first->link;
    }
    return first;
}

void printList(listPointer first)
{
    printf("The list contains:");
    for (; first; first = first->link) printf(" %d", first->data);
    printf("\n");
}

int main(void)
{
    listPointer first = NULL, trail, x;

    insert(&first, NULL, 10);          /* 10 */
    insert(&first, first, 30);         /* 10 30 */
    insert(&first, first, 20);         /* 10 20 30 */
    printList(first);
    x = search(first, 20, &trail);
    deleteNode(&first, trail, x);      /* a node in the middle */
    printList(first);
    x = search(first, 10, &trail);
    deleteNode(&first, trail, x);      /* the first node */
    printList(first);
    free(first);
    return 0;
}
```

**Output**

```
The list contains: 10 20 30
The list contains: 10 30
The list contains: 30
```

# 3.6 Linked Stacks and Queues

When several stacks or queues are needed at the same time, arrays waste memory or must be moved. With **linked lists** every stack and queue grows as it needs, until the whole memory is used.

:::fig A linked stack and a linked queue
type: draw
size: 450 102
text 44 83.4 "top" right bold size=7.6
arrow 47 86 72 86 navy
poly 72 77.5 96 77.5 96 94.5 72 94.5 thin fill=blue
text 84 83.3 "C" center bold size=7.4
poly 96 77.5 109 77.5 109 94.5 96 94.5 thin fill=white
circle 102.5 86 1.7 navy
circle 102.5 86 1 navy
circle 102.5 86 0.3 navy
arrow 102.5 86 134 86 navy
poly 134 77.5 158 77.5 158 94.5 134 94.5 thin fill=blue
text 146 83.3 "B" center bold size=7.4
poly 158 77.5 171 77.5 171 94.5 158 94.5 thin fill=white
circle 164.5 86 1.7 navy
circle 164.5 86 1 navy
circle 164.5 86 0.3 navy
arrow 164.5 86 196 86 navy
poly 196 77.5 220 77.5 220 94.5 196 94.5 thin fill=blue
text 208 83.3 "A" center bold size=7.4
poly 220 77.5 233 77.5 233 94.5 220 94.5 thin fill=white
line 220 77.5 233 94.5 navy
text 292 83.4 "(a) linked stack: push and pop at C" left size=7
poly 72 25.5 96 25.5 96 42.5 72 42.5 thin fill=cream
text 84 31.3 "A" center bold size=7.4
poly 96 25.5 109 25.5 109 42.5 96 42.5 thin fill=white
circle 102.5 34 1.7 navy
circle 102.5 34 1 navy
circle 102.5 34 0.3 navy
arrow 102.5 34 134 34 navy
poly 134 25.5 158 25.5 158 42.5 134 42.5 thin fill=cream
text 146 31.3 "B" center bold size=7.4
poly 158 25.5 171 25.5 171 42.5 158 42.5 thin fill=white
circle 164.5 34 1.7 navy
circle 164.5 34 1 navy
circle 164.5 34 0.3 navy
arrow 164.5 34 196 34 navy
poly 196 25.5 220 25.5 220 42.5 196 42.5 thin fill=cream
text 208 31.3 "C" center bold size=7.4
poly 220 25.5 233 25.5 233 42.5 220 42.5 thin fill=white
line 220 25.5 233 42.5 navy
text 44 31.4 "front" right bold size=7.6
arrow 47 34 72 34 navy
text 214 5.4 "rear" center bold size=7.6
arrow 214 13 214 25 navy
text 292 35.4 "(b) linked queue: delete at A" left size=7
text 292 24.4 "add after C" left size=7
:::

- **Linked stack:** top points to the first node. Push inserts a node **before** the first node, and pop removes the first node. All the links point from the top to the bottom.
- **Linked queue:** front points to the first node and rear to the last node. Addq puts a node **after rear**, and deleteq removes the node at the **front**. The links point from the front to the rear.

Both operations take O(1) time, and nothing is moved.

| Structure | Empty | Full |
|---|---|---|
| Linked stack i | top[i] = NULL | Only if the memory is used up |
| Linked queue i | front[i] = NULL | Only if the memory is used up |

```
#include <stdio.h>
#include <stdlib.h>
#define MAX_STACKS 10

typedef struct node *pointer;
struct node { int data; pointer link; };

pointer top[MAX_STACKS];                 /* all NULL: empty stacks */
pointer front = NULL, rear = NULL;       /* an empty queue */

pointer getNode(int item, pointer link)
{
    pointer t = malloc(sizeof(*t));
    if (t == NULL) exit(EXIT_FAILURE);
    t->data = item;
    t->link = link;
    return t;
}

void push(int i, int item) { top[i] = getNode(item, top[i]); }

int pop(int i)
{   /* remove the top element of stack i */
    pointer temp = top[i];
    int item;
    if (!temp) { printf("stack %d is empty\n", i); return -1; }
    item = temp->data;
    top[i] = temp->link;
    free(temp);
    return item;
}

void addq(int item)
{   /* add an item at the rear of the queue */
    pointer temp = getNode(item, NULL);
    if (front) rear->link = temp;
    else front = temp;
    rear = temp;
}

int deleteq(void)
{   /* remove the element at the front */
    pointer temp = front;
    int item;
    if (!temp) { printf("queue is empty\n"); return -1; }
    item = temp->data;
    front = temp->link;
    free(temp);
    return item;
}

int main(void)
{
    int i;
    for (i = 1; i <= 3; i++) { push(0, i); addq(i); }
    printf("stack:"); for (i = 0; i < 3; i++) printf(" %d", pop(0));
    printf("\nqueue:"); for (i = 0; i < 3; i++) printf(" %d", deleteq());
    printf("\n");
    pop(0);
    deleteq();
    return 0;
}
```

**Output**

```
stack: 3 2 1
queue: 1 2 3
stack 0 is empty
queue is empty
```

# 3.7 Additional List Operations

## 3.7.1 Operations for chains

**Inverting a chain.** The links are turned around one after the other. Three pointers are used: **lead** goes through the chain, **middle** is the node before it, and **trail** is the node before middle. No extra nodes are needed.

:::fig Inverting a chain: two links are already turned around
type: draw
size: 450 100
text 20 81.4 "before" left italic size=7
poly 98 75.5 122 75.5 122 92.5 98 92.5 thin fill=blue
text 110 81.3 "1" center bold size=7.4
poly 122 75.5 135 75.5 135 92.5 122 92.5 thin fill=white
circle 128.5 84 1.7 navy
circle 128.5 84 1 navy
circle 128.5 84 0.3 navy
arrow 128.5 84 168 84 navy
poly 168 75.5 192 75.5 192 92.5 168 92.5 thin fill=blue
text 180 81.3 "2" center bold size=7.4
poly 192 75.5 205 75.5 205 92.5 192 92.5 thin fill=white
circle 198.5 84 1.7 navy
circle 198.5 84 1 navy
circle 198.5 84 0.3 navy
arrow 198.5 84 238 84 navy
poly 238 75.5 262 75.5 262 92.5 238 92.5 thin fill=blue
text 250 81.3 "3" center bold size=7.4
poly 262 75.5 275 75.5 275 92.5 262 92.5 thin fill=white
circle 268.5 84 1.7 navy
circle 268.5 84 1 navy
circle 268.5 84 0.3 navy
arrow 268.5 84 308 84 navy
poly 308 75.5 332 75.5 332 92.5 308 92.5 thin fill=blue
text 320 81.3 "4" center bold size=7.4
poly 332 75.5 345 75.5 345 92.5 332 92.5 thin fill=white
line 332 75.5 345 92.5 navy
text 20 35.4 "during" left italic size=7
poly 98 29.5 122 29.5 122 46.5 98 46.5 thin fill=green
text 110 35.3 "1" center bold size=7.4
poly 122 29.5 135 29.5 135 46.5 122 46.5 thin fill=white
poly 168 29.5 192 29.5 192 46.5 168 46.5 thin fill=green
text 180 35.3 "2" center bold size=7.4
poly 192 29.5 205 29.5 205 46.5 192 46.5 thin fill=white
poly 238 29.5 262 29.5 262 46.5 238 46.5 thin fill=blue
text 250 35.3 "3" center bold size=7.4
poly 262 29.5 275 29.5 275 46.5 262 46.5 thin fill=white
poly 308 29.5 332 29.5 332 46.5 308 46.5 thin fill=blue
text 320 35.3 "4" center bold size=7.4
poly 332 29.5 345 29.5 345 46.5 332 46.5 thin fill=white
line 122 29.5 135 46.5 navy
circle 198.5 38 1.7 navy
circle 198.5 38 1 navy
circle 198.5 38 0.3 navy
pline 198.5 38.0 198.5 56.0 110.0 56.0 red
arrow 110 56 110 47 red
circle 268.5 38 1.7 navy
circle 268.5 38 1 navy
circle 268.5 38 0.3 navy
arrow 268.5 38 308 38 navy
line 332 29.5 345 46.5 navy
arrow 110 16 110 29 navy
text 110 7.4 "trail" center bold size=7.2
arrow 180 16 180 29 navy
text 180 7.4 "middle" center bold size=7.2
arrow 250 16 250 29 navy
text 250 7.4 "lead" center bold size=7.2
:::

**Concatenating two chains.** Chain 2 is put behind chain 1: the last node of chain 1 is found, and its link is set to the first node of chain 2.

```
#include <stdio.h>
#include <stdlib.h>

typedef struct listNode *listPointer;
struct listNode { int data; listPointer link; };

listPointer invert(listPointer lead)
{   /* invert the list pointed to by lead */
    listPointer middle = NULL, trail;
    while (lead) {
        trail = middle;
        middle = lead;
        lead = lead->link;
        middle->link = trail;
    }
    return middle;
}

listPointer concatenate(listPointer ptr1, listPointer ptr2)
{   /* list 1 followed by list 2 */
    listPointer temp;
    if (!ptr1) return ptr2;
    if (!ptr2) return ptr1;
    for (temp = ptr1; temp->link; temp = temp->link)
        ;
    temp->link = ptr2;
    return ptr1;
}

listPointer make(int from, int to)
{   /* the chain from, from + 1, ..., to */
    listPointer p;
    if (from > to) return NULL;
    p = malloc(sizeof(*p));
    if (p == NULL) exit(EXIT_FAILURE);
    p->data = from;
    p->link = make(from + 1, to);
    return p;
}

void print(listPointer p)
{
    for (; p; p = p->link) printf("%d ", p->data);
    printf("\n");
}

int main(void)
{
    listPointer a = make(1, 5), b = make(8, 10);
    a = invert(a);
    print(a);
    a = concatenate(a, b);
    print(a);
    return 0;
}
```

**Output**

```
5 4 3 2 1 
5 4 3 2 1 8 9 10 
```

The time of invert is O(length), and the time of concatenate is O(length of list 1).

## 3.7.2 Operations for circularly linked lists

In a **circular list** the link of the last node points back to the **first node**. So every node can be reached from every other node. It is best to keep a pointer **last** to the **last node**. Then a node can be inserted at the front **and** at the rear in O(1) time.

:::fig A circular list with the pointer last
type: draw
size: 450 76
poly 108 31.5 132 31.5 132 48.5 108 48.5 thin fill=blue
text 120 37.3 "1" center bold size=7.4
poly 132 31.5 145 31.5 145 48.5 132 48.5 thin fill=white
circle 138.5 40 1.7 navy
circle 138.5 40 1 navy
circle 138.5 40 0.3 navy
arrow 138.5 40 178 40 navy
poly 178 31.5 202 31.5 202 48.5 178 48.5 thin fill=blue
text 190 37.3 "2" center bold size=7.4
poly 202 31.5 215 31.5 215 48.5 202 48.5 thin fill=white
circle 208.5 40 1.7 navy
circle 208.5 40 1 navy
circle 208.5 40 0.3 navy
arrow 208.5 40 248 40 navy
poly 248 31.5 272 31.5 272 48.5 248 48.5 thin fill=blue
text 260 37.3 "3" center bold size=7.4
poly 272 31.5 285 31.5 285 48.5 272 48.5 thin fill=white
circle 278.5 40 1.7 navy
circle 278.5 40 1 navy
circle 278.5 40 0.3 navy
arrow 278.5 40 318 40 navy
poly 318 31.5 342 31.5 342 48.5 318 48.5 thin fill=blue
text 330 37.3 "4" center bold size=7.4
poly 342 31.5 355 31.5 355 48.5 342 48.5 thin fill=white
circle 348.5 40 1.7 navy
circle 348.5 40 1 navy
circle 348.5 40 0.3 navy
pline 348.5 40.0 366.5 40.0 366.5 66.0 120.0 66.0 navy
arrow 120 66 120 49 navy
text 330 7.4 "last" center bold size=7.6
arrow 330 16 330 31 navy
text 120 7.4 "first node = last->link" center size=7
arrow 120 16 120 31 navy
:::

```
void insertFront(listPointer *last, listPointer node)
{   /* insert node at the front of the circular list */
    if (!(*last)) {               /* list is empty */
        *last = node;
        node->link = node;
    } else {
        node->link = (*last)->link;
        (*last)->link = node;
    }
}

int length(listPointer last)
{   /* find the length of a circular list */
    listPointer temp;
    int count = 0;
    if (last) {
        temp = last;
        do {
            count++;
            temp = temp->link;
        } while (temp != last);
    }
    return count;
}
```

To insert at the **rear**, add the statement `\*last = node;` in the else part. The loop of a circular list needs a **do-while**, because there is no NULL at the end.

# 3.8 Sparse Matrices with Linked Lists

In module 1 a sparse matrix was stored as an array of triples. When elements are added and removed, many triples must be moved. A linked representation avoids this.

- Each **column** and each **row** of the matrix is a **circularly linked list with a header node**.
- The header node for row i is **also** the header node for column i. So the number of header nodes is max(number of rows, number of columns).
- Every header node is in three lists: a row list (by right), a column list (by down) and the list of header nodes (by next).
- The list of header nodes has its own header node, which stores the dimensions of the matrix and the number of nonzero elements.

Each **nonzero element** has an entry node with five fields: **row, col, value**, and the pointers **down** (next element in the same column) and **right** (next element in the same row).

:::fig Node structures for a sparse matrix (the field tag is not drawn)
type: draw
size: 450 70
poly 90 44 130 44 130 60 90 60 thin fill=cream
text 110 49.5 "next" center size=7
poly 70 28 110 28 110 44 70 44 thin fill=blue
text 90 33.5 "down" center size=7
poly 110 28 150 28 150 44 110 44 thin fill=blue
text 130 33.5 "right" center size=7
text 110 13.4 "(a) header node" center bold size=7
poly 270 44 302 44 302 60 270 60 thin fill=cream
text 286 49.5 "row" center size=7
poly 302 44 334 44 334 60 302 60 thin fill=cream
text 318 49.5 "col" center size=7
poly 334 44 366 44 366 60 334 60 thin fill=cream
text 350 49.5 "value" center size=7
poly 270 28 318 28 318 44 270 44 thin fill=blue
text 294 33.5 "down" center size=7
poly 318 28 366 28 366 44 318 44 thin fill=blue
text 342 33.5 "right" center size=7
text 318 13.4 "(b) entry node" center bold size=7
:::

```
typedef enum {head, entry} tagfield;
typedef struct matrixNode *matrixPointer;
typedef struct { int row, col, value; } entryNode;
struct matrixNode {
    matrixPointer down;
    matrixPointer right;
    tagfield tag;
    union {
        matrixPointer next;      /* for a header node */
        entryNode     entry;     /* for an element */
    } u;
};
```

Take the 4 × 4 matrix

$$ ⟦2 & 0 & 11 & 0; 0 & 0 & 0 & 5; 0 & 4 & 0 & 0; 9 & 0 & 0 & 0⟧

:::fig Linked representation of the 4 × 4 matrix (each box: row, col, value; H = header nodes)
type: draw
size: 450 172
poly 125 148 155 148 155 164 125 164 thin fill=pink
text 140 153.3 "H0" center bold size=7.4
poly 203 148 233 148 233 164 203 164 thin fill=pink
text 218 153.3 "H1" center bold size=7.4
poly 281 148 311 148 311 164 281 164 thin fill=pink
text 296 153.3 "H2" center bold size=7.4
poly 359 148 389 148 389 164 359 164 thin fill=pink
text 374 153.3 "H3" center bold size=7.4
poly 35 112 65 112 65 128 35 128 thin fill=pink
text 50 117.3 "H0" center bold size=7.4
poly 35 78 65 78 65 94 35 94 thin fill=pink
text 50 83.3 "H1" center bold size=7.4
poly 35 44 65 44 65 60 35 60 thin fill=pink
text 50 49.3 "H2" center bold size=7.4
poly 35 10 65 10 65 26 35 26 thin fill=pink
text 50 15.3 "H3" center bold size=7.4
poly 115 112 165 112 165 128 115 128 thin fill=blue
text 140 117.3 "0 0 2" center bold size=7.4
poly 271 112 321 112 321 128 271 128 thin fill=blue
text 296 117.3 "0 2 11" center bold size=7.4
poly 349 78 399 78 399 94 349 94 thin fill=blue
text 374 83.3 "1 3 5" center bold size=7.4
poly 193 44 243 44 243 60 193 60 thin fill=blue
text 218 49.3 "2 1 4" center bold size=7.4
poly 115 10 165 10 165 26 115 26 thin fill=blue
text 140 15.3 "3 0 9" center bold size=7.4
arrow 65 120 115 120 navy
arrow 165 120 271 120 navy
arrow 65 86 349 86 navy
arrow 65 52 193 52 navy
arrow 65 18 115 18 navy
arrow 140 148 140 128 navy
arrow 140 112 140 26 navy
arrow 218 148 218 60 navy
arrow 296 148 296 128 navy
arrow 374 148 374 94 navy
text 50 153.4 "rows / columns" center italic size=6.4
:::

The arrows to the right link the elements of a row, and the arrows down link the elements of a column. At the end every list goes back to its header node (not drawn).

**Memory:** a matrix with numRows rows, numCols columns and numTerms nonzero elements needs **max(numRows, numCols) + numTerms + 1** nodes. Here this is 4 + 5 + 1 = 10 nodes.

**Reading a matrix:** the elements are read in the order of rows. For every element a node is taken, and it is linked at the end of the current row and at the end of its column. At last all the column lists and the list of header nodes are closed. The time is O(numRows + numCols + numTerms). To **write** the matrix, we go along the right pointers of each row. To **erase** it, every row list is freed.

# 3.9 Doubly Linked Lists

In a singly linked list we can move only **forward**. To delete a node we must know the node before it. If movement in both directions is needed, a **doubly linked list** is used. Every node has at least three fields: **llink** (left link), **data** and **rlink** (right link).

```
typedef struct node *nodePointer;
struct node {
    nodePointer llink;
    element     data;
    nodePointer rlink;
};
```

The list may be circular, and it may have a **header node**, whose data field is usually empty. For every node ptr in such a list

**ptr = ptr->llink->rlink = ptr->rlink->llink**

An empty list has only the header node, and both its links point to itself.

:::fig A doubly linked circular list with a header node
type: draw
size: 450 82
poly 66 35.5 78 35.5 78 52.5 66 52.5 thin fill=white
poly 78 35.5 102 35.5 102 52.5 78 52.5 thin fill=pink
poly 102 35.5 114 35.5 114 52.5 102 52.5 thin fill=white
text 90 41.4 "head" center size=6.6
poly 156 35.5 168 35.5 168 52.5 156 52.5 thin fill=white
poly 168 35.5 192 35.5 192 52.5 168 52.5 thin fill=blue
text 180 41.3 "A" center bold size=7.4
poly 192 35.5 204 35.5 204 52.5 192 52.5 thin fill=white
poly 246 35.5 258 35.5 258 52.5 246 52.5 thin fill=white
poly 258 35.5 282 35.5 282 52.5 258 52.5 thin fill=blue
text 270 41.3 "B" center bold size=7.4
poly 282 35.5 294 35.5 294 52.5 282 52.5 thin fill=white
poly 336 35.5 348 35.5 348 52.5 336 52.5 thin fill=white
poly 348 35.5 372 35.5 372 52.5 348 52.5 thin fill=blue
text 360 41.3 "C" center bold size=7.4
poly 372 35.5 384 35.5 384 52.5 372 52.5 thin fill=white
arrow 108 48 156 48 navy
arrow 162 40 114 40 navy
arrow 198 48 246 48 navy
arrow 252 40 204 40 navy
arrow 288 48 336 48 navy
arrow 342 40 294 40 navy
pline 378.0 48.0 402.0 48.0 402.0 70.0 84.0 70.0 navy
arrow 84 70 84 52.5 navy
pline 72.0 40.0 48.0 40.0 48.0 18.0 366.0 18.0 navy
arrow 366 18 366 35.5 navy
:::

**Insertion** of newnode to the right of node needs four links. **Deletion** of a node needs only two links, and the node before it is known from llink.

:::fig Insertion and deletion in a doubly linked list
type: draw
size: 450 88
poly 46 61.5 58 61.5 58 78.5 46 78.5 thin fill=white
poly 58 61.5 82 61.5 82 78.5 58 78.5 thin fill=blue
text 70 67.3 "A" center bold size=7.4
poly 82 61.5 94 61.5 94 78.5 82 78.5 thin fill=white
poly 166 61.5 178 61.5 178 78.5 166 78.5 thin fill=white
poly 178 61.5 202 61.5 202 78.5 178 78.5 thin fill=blue
text 190 67.3 "B" center bold size=7.4
poly 202 61.5 214 61.5 214 78.5 202 78.5 thin fill=white
poly 106 15.5 118 15.5 118 32.5 106 32.5 thin fill=white
poly 118 15.5 142 15.5 142 32.5 118 32.5 thin fill=green
text 130 21.3 "N" center bold size=7.4
poly 142 15.5 154 15.5 154 32.5 142 32.5 thin fill=white
line 94 74 166 74 dash
line 94 66 166 66 dash
arrow 88 66 112 33 red
arrow 110 24 76 61 navy
arrow 150 24 184 61 navy
arrow 172 66 148 33 red
text 130 3.4 "(a) insertion of N between A and B" center size=7
poly 256 31.5 268 31.5 268 48.5 256 48.5 thin fill=white
poly 268 31.5 292 31.5 292 48.5 268 48.5 thin fill=blue
text 280 37.3 "A" center bold size=7.4
poly 292 31.5 304 31.5 304 48.5 292 48.5 thin fill=white
poly 316 31.5 328 31.5 328 48.5 316 48.5 thin fill=white
poly 328 31.5 352 31.5 352 48.5 328 48.5 thin fill=pink
text 340 37.3 "X" center bold size=7.4
poly 352 31.5 364 31.5 364 48.5 352 48.5 thin fill=white
poly 376 31.5 388 31.5 388 48.5 376 48.5 thin fill=white
poly 388 31.5 412 31.5 412 48.5 388 48.5 thin fill=blue
text 400 37.3 "B" center bold size=7.4
poly 412 31.5 424 31.5 424 48.5 412 48.5 thin fill=white
line 304 40 316 40 dash
line 364 40 376 40 dash
pline 298.0 40.0 298.0 64.0 396.0 64.0 red
arrow 396 64 396 49 red
pline 382.0 40.0 382.0 20.0 284.0 20.0 red
arrow 284 20 284 31 red
text 340 3.4 "(b) deletion of X" center size=7
:::

```
#include <stdio.h>
#include <stdlib.h>

typedef struct node *nodePointer;
struct node { nodePointer llink; int data; nodePointer rlink; };

nodePointer newNode(int item)
{   /* a node that points to itself */
    nodePointer p = malloc(sizeof(*p));
    if (p == NULL) exit(EXIT_FAILURE);
    p->data = item;
    p->llink = p->rlink = p;
    return p;
}

void dinsert(nodePointer node, nodePointer newnode)
{   /* insert newnode to the right of node */
    newnode->llink = node;
    newnode->rlink = node->rlink;
    node->rlink->llink = newnode;
    node->rlink = newnode;
}

void ddelete(nodePointer node, nodePointer deleted)
{   /* delete a node from the doubly linked list */
    if (node == deleted)
        printf("Deletion of header node not permitted.\n");
    else {
        deleted->llink->rlink = deleted->rlink;
        deleted->rlink->llink = deleted->llink;
        free(deleted);
    }
}

void show(nodePointer header)
{
    nodePointer p;
    printf("forward:");
    for (p = header->rlink; p != header; p = p->rlink) printf(" %d", p->data);
    printf("   backward:");
    for (p = header->llink; p != header; p = p->llink) printf(" %d", p->data);
    printf("\n");
}

int main(void)
{
    nodePointer header = newNode(0);
    dinsert(header, newNode(30));              /* at the front */
    dinsert(header, newNode(10));
    dinsert(header->rlink, newNode(20));       /* after 10 */
    dinsert(header->llink, newNode(40));       /* at the end */
    show(header);
    ddelete(header, header->rlink->rlink);     /* delete 20 */
    show(header);
    ddelete(header, header);
    return 0;
}
```

**Output**

```
forward: 10 20 30 40   backward: 40 30 20 10
forward: 10 30 40   backward: 40 30 10
Deletion of header node not permitted.
```

| Point | Singly linked list | Doubly linked list |
|---|---|---|
| Links in a node | One | Two: llink and rlink |
| Movement | Forward only | Forward and backward |
| Deletion of a given node | The node before it must be found | Direct, O(1) |
| Memory | Less | One more link for every node |
| Insertion | Two links change | Four links change |

:::note Example 3 (links after an insertion)
**Question.** A doubly linked list has the nodes A and B next to each other. Write the four statements that insert a node N between A and B. Why can the statement `A->rlink = N` not be the first one, if only A and N are known?

**Solution.** `N->llink = A;` `N->rlink = A->rlink;` `A->rlink->llink = N;` `A->rlink = N;`
B is known only as A->rlink. If this link is changed first, **the address of B is lost**, and the other links of B and N cannot be set.
:::

:::note Common mistakes in this module
- In the circular queue rear and front are moved with `% MAX\_QUEUE\_SIZE`. Forgetting the modulus leads outside the array.
- front == rear means **empty**. Full is (rear + 1) % MAX_QUEUE_SIZE == front.
- A circular queue of size n holds only n − 1 elements in this representation.
- When a node is inserted, first set the link of the **new** node, and then the link of the node before it.
- Save the pointer to the next node before `free`. A freed node must not be read.
- A function that may change `first` needs the address of first (`listPointer \*first`).
- In a circular list there is no NULL at the end. A loop `while (p)` never stops.
:::

# 3.10 Practice (with answers)

:::panel
1. **MAX_QUEUE_SIZE = 8, front = 6, rear = 2. How many elements are in the circular queue?** (2 − 6 + 8) % 8 = 4.
2. **Is that queue full when front = 3 and rear = 2?** Yes: (2 + 1) % 8 = 3 = front.
3. **A dynamic circular queue with capacity 8 is doubled. What are front and rear then, before the new item is added?** front = 15, rear = 6.
4. **Two stacks share an array of 10 places. When does an overflow happen?** When the two tops are next to each other, that is when all the 10 places are used.
5. **How many links change when a node is inserted into a singly and into a doubly linked list?** 2 and 4.
6. **What is the time to find the last node of a chain with n nodes?** O(n).
7. **Why is a pointer to the last node better than one to the first node in a circular list?** Both ends can be reached in O(1) time: last and last->link.
8. **How many nodes does a 6 × 9 sparse matrix with 12 nonzero elements need in the linked form?** 9 + 12 + 1 = 22.
9. **How do you test that a doubly linked circular list with a header node is empty?** header->rlink == header.
10. **Which operation is faster in an array than in a linked list?** Access to the element with a given index.
:::

# Quick Revision

:::panel
- Circular queue: rear = (rear + 1) % size, front = (front + 1) % size. Empty: front == rear. Full: (rear + 1) % size == front.
- Dynamic circular queue: new array of double size, copy the two segments, front = 2 × capacity − 1, rear = capacity − 2.
- n stacks in one array: boundary[i], top[i]; empty if they are equal, full if top[i] == boundary[i + 1].
- Chain: nodes with data and link; the last link is NULL; the list is known by first.
- Insertion after x: temp->link = x->link; x->link = temp. Deletion: trail->link = x->link; free(x).
- Linked stack: push and pop at the first node. Linked queue: add at rear, delete at front. All O(1).
- Invert: trail = middle, middle = lead, lead = lead->link, middle->link = trail.
- Circular list: last->link is the first node. Keep the pointer last.
- Sparse matrix with lists: header nodes and entry nodes (row, col, value, down, right).
- Doubly linked list: llink, data, rlink; ptr = ptr->llink->rlink = ptr->rlink->llink.
:::

# 3.11 Important Exam Questions

:::panel
1. What is a circular queue? Write the functions addq and deleteq for it.
2. Explain circular queues using dynamic arrays. Why is realloc alone not enough?
3. How are multiple stacks stored in one array? Write push and pop for the i-th stack.
4. What is a linked list? Explain insertion and deletion of a node with diagrams.
5. Write C functions to insert, delete and print nodes of a singly linked list.
6. Compare arrays and linked lists.
7. Explain linked stacks and linked queues with C functions.
8. Write C functions to invert a chain and to concatenate two chains.
9. What is a circularly linked list? Write functions to insert a node at the front and to find the length.
10. Explain the linked representation of a sparse matrix with an example.
11. What is a doubly linked list? Write functions for insertion and deletion.
:::

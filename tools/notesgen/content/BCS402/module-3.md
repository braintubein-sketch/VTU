---
code: BCS402
subject: Microcontrollers
scheme: VTU 2022 Scheme
module: 3
title: C Compilers and Optimization
syllabus: C Compilers and Optimization: Basic C Data Types, C Looping Structures, Register Allocation, Function Calls, Pointer Aliasing, Portability Issues. (Text: Sloss, Symes and Wright, ARM System Developer's Guide: Chapter 5 - 5.1 to 5.7 and 5.13)
---

# 3.1 Overview of C Compilers and Optimization

A C compiler has to translate a C function **literally** into assembler so that it works for **all possible inputs**. In practice many inputs never occur, but the compiler does not know this. So a programmer who understands how the compiler works on ARM can write C source that compiles to **smaller and faster code**.

- **Optimising code takes time and reduces readability.** So optimise only the functions that are executed often and matter for performance. Use a **profiler** to find these functions. Document the optimisations with comments.
- The compiler must be **conservative**: it must consider every value a variable may take and every possible memory access.

:::note Example 1 (what the compiler cannot know)
```
void clear(char *data, int N)
{
    for (; N > 0; N--)
    {
        *data = 0;
        data++;
    }
}
```
The compiler does **not** know:
- whether **N can be 0** on entry, so it must test N before the first iteration;
- whether the **pointer is four-byte aligned**, so it must store one byte at a time (STRB) and cannot use STR to clear four bytes at once;
- whether **N is a multiple of four**, so it cannot unroll the loop into groups of four.
A programmer who knows these facts can pass them on: use an `int *` pointer and a word count, or write a do-while loop.
:::

The examples below assume an ARMv4 or later core and show the kind of code an ARM compiler generates. Cycle counts are for the **ARM7TDMI**: LDR 3 cycles, STR 2, taken branch 3, most data processing instructions 1.

:::fig Where C code can help the ARM compiler
type: cards
cols: 4
Data types | int for local variables; char and short only in memory | blue
Loops | count down to zero; do-while; unroll | cream
Registers | at most 12 local variables in a loop | green
Function calls | four arguments or fewer; pass a structure pointer | pink
Pointer aliasing | copy repeated values to a local variable | lav
Structures | smallest elements first | grey
Portability | char sign, alignment, endianness | blue
Profiling | optimise only the important functions | cream
:::

# 3.2 Basic C Data Types

ARM processors have **32-bit registers and 32-bit data processing operations**. The architecture is a RISC **load-store** architecture: values are loaded from memory into registers before they are processed. No arithmetic or logical instruction manipulates values in memory directly.

| Architecture | Instruction | Action |
|---|---|---|
| Before ARMv4 | LDRB / STRB | Load an unsigned 8-bit value / store a byte |
| Before ARMv4 | LDR / STR | Load / store a 32-bit value |
| ARMv4 | LDRSB | Load a signed 8-bit value |
| ARMv4 | LDRH / LDRSH | Load an unsigned / signed 16-bit value |
| ARMv4 | STRH | Store a 16-bit value |
| ARMv5 | LDRD / STRD | Load / store a 64-bit value |

Loads of 8-bit or 16-bit values **extend the value to 32 bits** before writing to a register: unsigned values are **zero-extended**, signed values are **sign-extended**. So casting a loaded value to int costs no extra instruction. A store of 8 or 16 bits selects the lowest 8 or 16 bits of the register.

**C compiler data type mappings:**

| C data type | Implementation on ARM |
|---|---|
| char | **Unsigned** 8-bit byte |
| short | Signed 16-bit halfword |
| int | Signed 32-bit word |
| long | Signed 32-bit word |
| long long | Signed 64-bit double word |

ARM C compilers define **char as unsigned**, because early ARM processors were poor at loading signed 8-bit values. This can cause problems when porting code from another processor.

:::note Example 2 (an infinite loop caused by unsigned char)
```
char i;
for (i = 10; i >= 0; i--)     /* on ARM i is never negative */
{
    /* loop body */
}
```
When i is 0 and is decremented, it becomes 255, so `i >= 0` is **always true** and the loop never ends. The compiler warns: "unsigned comparison with 0". Declare i as **signed char** or, better, as **int**.
:::

## 3.2.1 Local variable types

Although ARM can load and store 8-, 16- and 32-bit data efficiently, its **data processing operations are 32-bit only**. So local variables should be **int** or **long** wherever possible. Avoid char and short as local variables, even when the value is small. The only exception is when you want the wrap-around to happen (for example 255 + 1 = 0).

Consider a function that adds the 64 words of a data packet.

```
int checksum_v1(int *data)
{
    char i;
    int sum = 0;

    for (i = 0; i < 64; i++)
    {
        sum += data[i];
    }
    return sum;
}
```

It may seem that a char for i saves register or stack space, but **all ARM registers are 32-bit** and stack entries are at least 32-bit. Moreover, to implement i++ exactly, the compiler must handle the case i = 255.

```
checksum_v1
        MOV   r2, r0               ; r2 = data
        MOV   r0, #0               ; sum = 0
        MOV   r1, #0               ; i = 0
checksum_v1_loop
        LDR   r3, [r2, r1, LSL #2] ; r3 = data[i]
        ADD   r1, r1, #1           ; r1 = i + 1
        AND   r1, r1, #0xff        ; i = (char)r1    <- extra instruction
        CMP   r1, #0x40            ; compare i, 64
        ADD   r0, r3, r0           ; sum += r3
        BCC   checksum_v1_loop     ; if (i < 64) loop
        MOV   pc, r14              ; return sum
```

If **i is declared as unsigned int**, the **AND instruction disappears**: one instruction less in a loop that runs 64 times.

Now suppose the data packet contains **16-bit values** and we need a 16-bit checksum. It is tempting to write:

```
short checksum_v3(short *data)
{
    unsigned int i;
    short sum = 0;

    for (i = 0; i < 64; i++)
    {
        sum = (short)(sum + data[i]);
    }
    return sum;
}
```

The expression sum + data[i] is an int, so the cast (short) is needed to assign it to a short. The compiled loop is:

```
checksum_v3
        MOV   r2, r0               ; r2 = data
        MOV   r0, #0               ; sum = 0
        MOV   r1, #0               ; i = 0
checksum_v3_loop
        ADD   r3, r2, r1, LSL #1   ; r3 = &data[i]
        LDRH  r3, [r3, #0]         ; r3 = data[i]
        ADD   r1, r1, #1           ; i++
        CMP   r1, #0x40            ; compare i, 64
        ADD   r0, r3, r0           ; r0 = sum + r3
        MOV   r0, r0, LSL #16
        MOV   r0, r0, ASR #16      ; sum = (short)r0
        BCC   checksum_v3_loop     ; if (i < 64) loop
        MOV   pc, r14              ; return sum
```

This loop has **three more instructions** than the int version:

- **ADD r3, r2, r1, LSL #1** is needed because LDRH does **not allow a shifted address offset** as LDR does.
- **Two MOV instructions** shift left by 16 and then right (arithmetic) by 16, to do the cast to short. The compiler cannot use one instruction for this.

Both are avoided by using an **int accumulator** and an **incrementing pointer**; the value is reduced to short only once, on return:

```
short checksum_v4(short *data)
{
    unsigned int i;
    int sum = 0;

    for (i = 0; i < 64; i++)
    {
        sum += *(data++);          /* post-increment pointer */
    }
    return (short)sum;             /* one cast, outside the loop */
}
```

```
checksum_v4
        MOV   r2, #0               ; sum = 0
        MOV   r1, #0               ; i = 0
checksum_v4_loop
        LDRSH r3, [r0], #2         ; r3 = *(data++)
        ADD   r1, r1, #1           ; i++
        CMP   r1, #0x40            ; compare i, 64
        ADD   r2, r3, r2           ; sum += r3
        BCC   checksum_v4_loop
        MOV   r0, r2, LSL #16
        MOV   r0, r0, ASR #16      ; r0 = (short)sum
        MOV   pc, r14              ; return r0
```

The compiler performs the load and pointer increment **in one LDRSH instruction**. The loop now has **5 instructions instead of 8**.

## 3.2.2 Function argument types

Function arguments and return values are passed in **32-bit registers**, even if they are char or short. Then either the caller or the callee must reduce the value to the right range:

- **Callee narrowing:** the function called does the cast (the arguments are passed "wide").
- **Caller narrowing:** the caller does the cast (the arguments are passed "narrow").

```
short half_add(short a, short b)
{
    return a + (b >> 1);
}
```

```
half_add
        ADD   r0, r0, r1, ASR #1   ; r0 = (int)a + ((int)b >> 1)
        MOV   r0, r0, LSL #16
        MOV   r0, r0, ASR #16      ; r0 = (short)r0
        MOV   pc, r14              ; return r0
```

Whichever convention is used, char and short arguments and return values introduce **extra casts**, which increase code size and reduce performance. It is more efficient to use **int for function arguments and return values**, even if only an 8-bit value is passed.

## 3.2.3 Signed versus unsigned types

If the code uses **addition, subtraction and multiplication**, there is **no performance difference** between signed and unsigned operations. There is a difference for **division**.

```
int average_v1(int a, int b)
{
    return (a + b) / 2;
}
```

```
average_v1
        ADD   r0, r0, r1           ; r0 = a + b
        ADD   r0, r0, r0, LSR #31  ; if (r0 < 0) r0++
        MOV   r0, r0, ASR #1       ; r0 = r0 >> 1
        MOV   pc, r14              ; return r0
```

The compiler **adds one to the sum before shifting if the sum is negative**. In C on ARM, division by two is not a right shift for a negative number: −3 >> 1 = −2, but −3 / 2 = −1, because division rounds **towards zero** while an arithmetic right shift rounds towards −∞. It is more efficient to use **unsigned types for division**: then division by a power of two is a single right shift. The compiler has no divide instruction on these cores, so other divisions call a slow library routine.

:::panel
**Summary: efficient use of C types**
- For local variables held in registers, do not use char or short unless 8-bit or 16-bit wrap-around is needed. Use int; use unsigned int for divisions.
- For array entries and global variables held in main memory, use the **smallest type** that can hold the data. This saves memory. ARMv4 loads and stores all data widths efficiently if you step through the array with an incrementing pointer; avoid offsets from the array base for short arrays, since LDRH does not support them.
- Use **explicit casts** when reading array entries or global variables into local variables, or writing locals to array entries. They make the narrowing visible.
- Avoid implicit or explicit narrowing casts in expressions, because they usually cost extra cycles. Casts on loads and stores are usually free.
- Avoid char and short types for function arguments or return values. Use int even if the range is smaller.
:::

# 3.3 C Looping Structures

The most efficient ways to write **for** and **while** loops on ARM are studied here: loops with a fixed number of iterations, loops with a variable number of iterations, and loop unrolling.

## 3.3.1 Loops with a fixed number of iterations

```
int checksum_v5(int *data)
{
    unsigned int i;
    int sum = 0;

    for (i = 0; i < 64; i++)
    {
        sum += *(data++);
    }
    return sum;
}
```

This **incrementing** loop needs **three instructions** for the loop itself: an **ADD** to increment i, a **CMP** to check whether i is less than 64, and a **conditional branch**. This is not efficient on ARM. Only two are needed:

- a **SUBS** to decrement the loop counter, which **also sets the condition flags** on the result;
- a **conditional branch** (BNE).

The key point is that the loop counter should **count down to zero** rather than count up to a limit. The comparison with zero is then free, since its result is already in the flags. As i is no longer used as an index, nothing is lost by counting down.

```
int checksum_v6(int *data)
{
    unsigned int i;
    int sum = 0;

    for (i = 64; i != 0; i--)
    {
        sum += *(data++);
    }
    return sum;
}
```

| checksum_v5 (counts up) | Cycles | checksum_v6 (counts down) | Cycles |
|---|---|---|---|
| `LDR r3, [r2], #4` | 3 | `SUBS r1, r1, #1` | 1 |
| `ADD r1, r1, #1` | 1 | `LDR r3, [r2], #4` | 3 |
| `CMP r1, #0x40` | 1 | `ADD r0, r3, r0` | 1 |
| `ADD r0, r3, r0` | 1 | `BNE checksum_v6_loop` | 3 |
| `BCC checksum_v5_loop` | 3 | | |
| **Total per word** | **9** | **Total per word** | **8** |

For an **unsigned** counter the loop condition can be `i != 0` or `i > 0`; both are the same. For a **signed** counter, `i > 0` needs an extra comparison, because the compiler must handle the case i = −2^{31}, for which i − 1 overflows. So **use `i != 0`** for both signed and unsigned counters.

## 3.3.2 Loops using a variable number of iterations

Now the number of words **N** is passed as an argument. A for loop checks whether N is zero **before entering**, which costs a compare and a branch. If we know that the array is not empty, a **do-while** loop is better, because it removes this test.

```
int checksum_v8(int *data, unsigned int N)
{
    int sum = 0;

    do
    {
        sum += *(data++);
    } while (--N != 0);
    return sum;
}
```

```
checksum_v8
        MOV   r2, #0               ; sum = 0
checksum_v8_loop
        LDR   r3, [r0], #4         ; r3 = *(data++)
        SUBS  r1, r1, #1           ; N-- and set flags
        ADD   r2, r3, r2           ; sum += r3
        BNE   checksum_v8_loop     ; if (N != 0) loop
        MOV   r0, r2               ; r0 = sum
        MOV   pc, r14              ; return r0
```

:::fig for loop and do-while loop
type: draw
size: 460 128
text 110 118 "for loop" center bold
text 340 118 "do-while loop" center bold
poly 60 84 160 84 160 104 60 104 fill=pink thin
text 110 91 "test N == 0 ?" center
poly 60 48 160 48 160 68 60 68 fill=blue thin
text 110 55 "loop body, N = N - 1" center size=6.6
arrow 110 84 110 68 navy
pline 160 58 185 58 185 40 110 40 thin
line 110 48 110 40 thin
pline 60 94 38 94 38 16 60 16 thin
poly 60 8 160 8 160 26 60 26 fill=green thin
text 110 14 "return" center
arrow 110 40 110 26 navy
arrow 185 58 160 58 red
text 190 48 "N != 0" size=6.3
text 34 54 "N = 0" right size=6.3
poly 290 48 390 48 390 68 290 68 fill=blue thin
text 340 55 "loop body, N = N - 1" center size=6.6
arrow 340 104 340 68 navy
poly 290 8 390 8 390 26 290 26 fill=green thin
text 340 14 "return" center
arrow 340 48 340 26 navy
pline 340 38 415 38 415 58 thin
arrow 415 58 390 58 red
text 420 48 "N != 0" size=6.3
text 348 84 "no test before the loop" size=6.3 italic
:::

## 3.3.3 Loop unrolling

Each iteration costs two instructions besides the body: a subtract and a conditional branch. These are called the **loop overhead**. On ARM7 or ARM9 the subtract takes 1 cycle and the branch 3 cycles, so the overhead is **4 cycles per iteration**.

Some of these cycles are saved by **unrolling** the loop: **repeating the loop body several times and reducing the number of iterations** by the same factor.

```
int checksum_v9(int *data, unsigned int N)
{
    int sum = 0;

    do
    {
        sum += *(data++);
        sum += *(data++);
        sum += *(data++);
        sum += *(data++);
        N -= 4;
    } while (N != 0);              /* N must be a multiple of 4 */
    return sum;
}
```

:::note Example 3 (benefit of unrolling on ARM7TDMI)
Body per word: LDR 3 + ADD 1 = 4 cycles. Loop overhead: SUBS 1 + BNE 3 = 4 cycles.
**Not unrolled:** 4 + 4 = **8 cycles per word**.
**Unrolled four times:** (4 × 4 + 4)/4 = **5 cycles per word**.
Speed-up = 8/5 = **1.6**. For N = 64: 512 cycles become 320.
Unrolled eight times: (32 + 4)/8 = 4.5 cycles per word, a much smaller extra gain.
:::

**Two questions when unrolling a loop:**

1. **How many times should the loop be unrolled?** Only when the loop is important for the overall performance of the application; otherwise it increases **code size** with little benefit, and may even reduce performance by evicting more important code from the **cache**. Unroll until the overhead is a small part (a few per cent) of the total: if the loop is 30% of the application and its body takes 128 cycles after unrolling, the overhead of 4 cycles is about 3% of the loop, or 1% of the whole.
2. **What if the number of iterations is not a multiple of the unroll amount?** Arrange that the array size is a multiple, or add extra code for the leftover elements.

```
int checksum_v10(int *data, unsigned int N)
{
    unsigned int i;
    int sum = 0;

    for (i = N / 4; i != 0; i--)   /* groups of four */
    {
        sum += *(data++);
        sum += *(data++);
        sum += *(data++);
        sum += *(data++);
    }
    for (i = N & 3; i != 0; i--)   /* 0 to 3 elements left */
    {
        sum += *(data++);
    }
    return sum;
}
```

:::panel
**Summary: writing loops efficiently**
- Use loops that **count down to zero**. Then the compiler does not need a register for the termination value, and the comparison with zero is free.
- Use **unsigned** loop counters by default and the continuation condition **i != 0** rather than i > 0. The loop overhead is then only two instructions.
- Use **do-while** loops when the loop is known to iterate at least once.
- **Unroll** important loops to reduce the loop overhead. Do not over-unroll.
- Try to arrange that the number of elements in arrays is a multiple of 4 or 8.
:::

# 3.4 Register Allocation

The compiler tries to **allocate a processor register to each local variable** used in a function. It uses the same register for different variables if their use does not overlap. When there are more local variables than available registers, the compiler stores the extra variables on the processor **stack**. These are called **spilled** or **swapped-out** variables, since they are written to memory. Spilled variables are **slow to access**.

To implement a function efficiently:

- **minimise the number of spilled variables**, and
- ensure that the most important and frequently accessed variables are stored in **registers**.

The ARM C compilers follow the **ARM-Thumb Procedure Call Standard (ATPCS)**, which gives each register a use:

| Register | Alternate name | ATPCS register usage |
|---|---|---|
| r0 to r3 | a1 to a4 | **Argument registers**: hold the first four function arguments and the return value. The callee may corrupt them; also used as scratch registers |
| r4 to r8 | v1 to v5 | General **variable registers**. The callee must preserve them |
| r9 | v6, sb | Variable register, preserved; in read-write position-independent (RWPI) code it holds the static base address |
| r10 | v7, sl | Variable register, preserved; with stack-limit checking it holds the stack limit address |
| r11 | v8, fp | Variable register, preserved; old compilers use it as the frame pointer |
| r12 | ip | General scratch register the function can corrupt; used in inter-function calls |
| r13 | sp | Stack pointer: a full descending stack |
| r14 | lr | Link register: return address |
| r15 | pc | Program counter |

If no stack checking or frame pointer is used, the compiler can use **r0 to r12 and r14** for variables: **14 registers**. In practice some compilers keep a register (such as r12) for intermediate scratch work, so to be sure of a good assignment we should **limit the inner loop of a function to at most 12 local variables**.

If the compiler does need to swap out variables, it chooses them by **frequency of use**. A variable used inside a loop counts several times. The C keyword **register** hints that a variable should be kept in a register, but compilers treat it differently, so it is best not to rely on it.

:::panel
**Summary: efficient register allocation**
- Limit the number of local variables in the **internal loop** of functions to **12**, so that the compiler can allocate them to ARM registers.
- Guide the compiler as to which variables are important by using them within the innermost loop.
:::

# 3.5 Function Calls

The ATPCS defines how function arguments and return values are passed in ARM registers.

- The **first four integer arguments** are passed in **r0, r1, r2 and r3**.
- The **remaining integer arguments** are placed on the **full descending stack**, in ascending order in memory.
- Integer return values are passed in **r0**. Two-word arguments such as long long or double are passed in a pair of consecutive registers and returned in r0 and r1.

:::fig ATPCS argument passing for f(a, b, c, d, e, g)
type: draw
size: 460 112
poly 40 78 90 78 90 98 40 98 fill=blue thin
text 65 85 "r0 = a" center
poly 90 78 140 78 140 98 90 98 fill=blue thin
text 115 85 "r1 = b" center
poly 140 78 190 78 190 98 140 98 fill=blue thin
text 165 85 "r2 = c" center
poly 190 78 240 78 240 98 190 98 fill=blue thin
text 215 85 "r3 = d" center
text 140 60 "first four arguments: registers (fast)" center size=6.6
text 140 40 "return value: r0" center size=6.6 bold
poly 330 54 410 54 410 74 330 74 fill=pink thin
text 370 61 "g" center
poly 330 34 410 34 410 54 330 54 fill=pink thin
text 370 41 "e" center
text 418 61 "sp + 4" size=6.4
text 418 41 "sp + 0" size=6.4
text 370 84 "Stack" center bold
text 370 20 "fifth argument onwards: memory (slow)" center size=6.6
:::

**The four-register rule:** functions with **four or fewer arguments** are far more efficient to call than functions with five or more. For four or fewer, the compiler passes all the arguments in registers. For more, **both the caller and callee must access the stack** for some arguments. (In C++ the first argument of a method is the *this* pointer, so three more fit.)

If a function needs more than four arguments, group the related ones into a **structure** and pass a **pointer to the structure**.

:::note Example 4 (replace five arguments by a structure pointer)
A routine copies N bytes into a circular buffer (ring). **Version 1 has five arguments**, so N goes on the stack:
```
char *ring_put_v1(char *start, char *end, char *ptr, char *data, unsigned int N)
{
    do
    {
        *(ptr++) = *(data++);
        if (ptr == end)
        {
            ptr = start;           /* wrap round */
        }
    } while (--N);
    return ptr;
}
```
**Version 2 has three arguments:**
```
typedef struct
{
    char *start;                   /* start of the ring */
    char *end;                     /* end of the ring */
    char *ptr;                     /* current position */
} Ring;

void ring_put_v2(Ring *ring, char *data, unsigned int N)
{
    char *ptr = ring->ptr;         /* copy to local variables */
    char *end = ring->end;

    do
    {
        *(ptr++) = *(data++);
        if (ptr == end)
        {
            ptr = ring->start;
        }
    } while (--N);
    ring->ptr = ptr;
}
```
Version 2 has a few extra loads and stores inside the function, but it is more efficient overall: each call sets up only **three registers**. Version 1 needs four registers, a push of N by the caller and a load of N from the stack by the callee.
:::

**Other ways of reducing the function call overhead:**

- **Put small functions in the same C file as their callers.** The compiler then knows the code generated for the callee and can optimise the caller: it knows which registers the callee does not corrupt, and may **inline** a small callee.
- **Define critical functions with the inline keyword** (`__inline` in armcc). The call is replaced by the body of the function, which removes the call overhead at the cost of code size.
- **Leaf functions** (that call no other function) need not save lr on the stack.
- **Tail call:** if the last action of a function is to call another function, the compiler can use **B** in place of **BL** followed by a return.

:::note Example 5 (cost of a call)
```
unsigned int nybble_to_hex(unsigned int d)
{
    if (d < 10)
    {
        return d + '0';
    }
    return d - 10 + 'A';
}

void byte_to_hex(char *out, unsigned int in)
{
    out[0] = (char)nybble_to_hex(in >> 4);
    out[1] = (char)nybble_to_hex(in & 0xF);
}
```
Because nybble_to_hex is defined **before** its caller in the same file, the compiler can inline it: no BL, no return and no saving of lr. For in = 0x3C the output is the characters **'3'** and **'C'**.
:::

:::panel
**Summary: calling functions efficiently**
- Try to restrict functions to **four arguments**. Use structures to group related arguments and pass structure pointers.
- Define small functions in the same source file as, and **before**, the functions that call them. The compiler can then optimise the call or inline the small function.
- Critical functions can be inlined using the `__inline` keyword.
:::

# 3.6 Pointer Aliasing

Two pointers are said to **alias** when they **point to the same address**. A write through one pointer then affects a read through the other. In a function the compiler often **does not know** which pointers can alias. It must be pessimistic and assume that **any write through a pointer may affect the value read from any other pointer**, which can greatly reduce code efficiency.

```
void update_v1(int *timer1, int *timer2, int *step)
{
    *timer1 += *step;
    *timer2 += *step;
}
```

```
update_v1
        LDR   r3, [r0, #0]         ; r3 = *timer1
        LDR   r12, [r2, #0]        ; r12 = *step
        ADD   r3, r3, r12          ; r3 += r12
        STR   r3, [r0, #0]         ; *timer1 = r3
        LDR   r0, [r1, #0]         ; r0 = *timer2
        LDR   r2, [r2, #0]         ; r2 = *step    <- loaded again
        ADD   r0, r0, r2           ; r0 += r2
        STR   r0, [r1, #0]         ; *timer2 = r0
        MOV   pc, r14              ; return
```

The compiler **loads *step twice**. Usually an optimisation called **common subexpression elimination** would evaluate *step only once. It cannot be used here, because the write to *timer1 **may have changed *step** if timer1 and step alias.

:::note Example 6 (what happens when the pointers do alias)
Call `update_v1(&t, &u, &t)` with t = 3 and u = 10: here timer1 and step point to the same variable.
First statement: t = 3 + 3 = 6, so *step is now **6**. Second statement: u = 10 + 6 = **16**.
If the compiler had reused the old value 3, u would be 13, which is wrong. This is why it must load *step again.
:::

The same problem occurs with **structure accesses**:

```
typedef struct { int step; } State;
typedef struct { int timer1, timer2; } Timers;

void update_v2(State *state, Timers *timers)
{
    timers->timer1 += state->step;
    timers->timer2 += state->step;     /* loads state->step again */
}
```

**The remedy:** copy the repeated value into a **local variable**. The compiler does not assume that a local variable is aliased.

```
void update_v3(State *state, Timers *timers)
{
    int step = state->step;            /* read once */

    timers->timer1 += step;
    timers->timer2 += step;
}
```

Now step is held in a register, and one LDR (3 cycles on ARM7TDMI) is saved.

**Another case: a function call inside an expression.** The compiler does not know whether a function changes memory, so any value read through a pointer before the call must be read again after it.

```
int sum_next(int *data)
{
    int total = *data;
    total += next_byte();              /* may change *data */
    total += *data;                    /* must be loaded again */
    return total;
}
```

**Taking the address of a local variable** has a similar effect. If a variable's address is taken (`&x`), it must be stored in memory (on the stack), and pointers may alias with it. So the compiler may load it from the stack each time.

:::panel
**Summary: avoiding pointer aliasing**
- Do not rely on the compiler to eliminate **common subexpressions involving memory accesses**. Create new **local variables** to hold the expression; it is then evaluated only once.
- Avoid **taking the address of local variables**. The variable may be inefficient to access from then on.
:::

# 3.7 Structure Arrangement

The way a structure is laid out can affect performance and code density. ARM loads and stores must be **aligned**: a word at an address that is a multiple of 4, a halfword at a multiple of 2. So the compiler **inserts padding** (unused bytes) into structures.

```
struct bad  { char a; int b; char c; short d; };    /* 12 bytes */
struct good { char a; char c; short d; int b; };    /*  8 bytes */
```

:::fig Memory layout of the two structures (little-endian)
type: draw
size: 460 116
text 110 106 "struct bad: 12 bytes" center bold
text 340 106 "struct good: 8 bytes" center bold
text 54 92 "+3" center size=6.2
text 90 92 "+2" center size=6.2
text 126 92 "+1" center size=6.2
text 162 92 "+0" center size=6.2
text 30 75 "+0" right size=6.4
text 30 51 "+4" right size=6.4
text 30 27 "+8" right size=6.4
poly 36 66 72 66 72 88 36 88 fill=grey thin
poly 72 66 108 66 108 88 72 88 fill=grey thin
poly 108 66 144 66 144 88 108 88 fill=grey thin
text 90 74 "padding" center size=6.2
poly 144 66 180 66 180 88 144 88 fill=blue thin
text 162 74 "a" center
poly 36 42 180 42 180 64 36 64 fill=cream thin
text 108 50 "b (4 bytes)" center
poly 36 18 108 18 108 40 36 40 fill=green thin
text 72 26 "d (2 bytes)" center
poly 108 18 144 18 144 40 108 40 fill=grey thin
text 126 26 "pad" center size=6.2
poly 144 18 180 18 180 40 144 40 fill=pink thin
text 162 26 "c" center
text 286 92 "+3" center size=6.2
text 322 92 "+2" center size=6.2
text 358 92 "+1" center size=6.2
text 394 92 "+0" center size=6.2
text 262 75 "+0" right size=6.4
text 262 51 "+4" right size=6.4
poly 268 66 340 66 340 88 268 88 fill=green thin
text 304 74 "d (2 bytes)" center
poly 340 66 376 66 376 88 340 88 fill=pink thin
text 358 74 "c" center
poly 376 66 412 66 412 88 376 88 fill=blue thin
text 394 74 "a" center
poly 268 42 412 42 412 64 268 64 fill=cream thin
text 340 50 "b (4 bytes)" center
text 340 24 "no padding" center size=6.6 italic
:::

**Rules for efficient structures:**

- Place all **8-bit elements at the start** of the structure, then the 16-bit, then the 32-bit, then the 64-bit elements.
- Place arrays and larger elements at the **end** of the structure. (The offset field of a load instruction is limited: 0 to 4095 for LDR and LDRB, but only 0 to 255 for LDRH.)
- If the structure is too large for a single instruction to access all the elements, group the elements into **sub-structures** and keep pointers to them.
- The keyword **`__packed`** removes all padding, but packed structures are **slow and inefficient to access**, because unaligned loads are built from several aligned accesses. Use it only where space is far more important than speed, or where the layout is fixed by hardware or by a protocol.
- **Add padding manually** and avoid enum types in API structures, because the size of an enum depends on the compiler.

# 3.8 Portability Issues

When porting C code to ARM (for example from x86), the following can cause trouble:

| Issue | Problem | What to do |
|---|---|---|
| **The char type** | char is **unsigned** on ARM, signed on many other processors. A loop `for (i = …; i >= 0; i--)` with char i never ends | Compile with `-fsigned-char` / `-zc`, or change the type to signed char or int |
| **The int type** | Older code may assume a 16-bit int; on ARM int is 32 bits. Compare: if `i = -0x1000`, then `i == 0xF000` is true for 16 bits but **false for 32 bits** | Check expressions that depend on a 16-bit int |
| **Unaligned data pointers** | Some processors can load a short or int from an unaligned address; ARM (up to ARMv5TE) does not. Reading an int through an unaligned pointer gives a wrong value or a data abort | Read byte by byte, or use `__packed` pointers |
| **Endian assumptions** | Code may depend on the byte order when it casts a char pointer to an int pointer | Configure ARM for the same endianness, or remove the dependence by using shifts |
| **Function prototyping** | armcc passes arguments *narrow*: without a correct prototype the function may read wrong values | Always use ANSI prototypes |
| **Use of bit-fields** | The layout of bits within a bit-field is implementation and endian dependent | Use logical operations with masks and shifts |
| **Use of enumerations** | Compilers allocate a different number of bytes to an enum, so cross-linking code and libraries of different compilers can fail | Do not use enums in structures of an API |
| **Inline assembly** | Reduces portability between architectures | Put it in small inlined functions that are easy to replace |
| **The volatile keyword** | Needed for **memory-mapped peripheral registers** and for variables changed by an interrupt; otherwise the compiler may remove "unnecessary" accesses | Declare such locations volatile |

:::note Example 7 (an int test that fails on ARM)
```
int i = -0x1000;
if (i == 0xF000)
```
With a 16-bit int, −0x1000 is stored as 0xF000 and the test is true. On ARM it is 0xFFFFF000, so the test is **false**.
:::

:::note Example 8 (reading a word safely)
This function works for **any alignment** of the pointer and for either endianness of the processor. The data in memory is little-endian.
```
int readint_little(char *data)
{
    int a0, a1, a2, a3;

    a0 = *(data++);
    a1 = *(data++);
    a2 = *(data++);
    a3 = *(data++);
    return a0 | (a1 << 8) | (a2 << 16) | (a3 << 24);
}
```
For the bytes 0x78, 0x56, 0x34, 0x12 it returns **0x12345678**. For big-endian data use `(a0 << 24) | (a1 << 16) | (a2 << 8) | a3`.
:::

:::note Example 9 (volatile)
```
#define STATUS  (*(volatile unsigned int *)0xE000C014)

void wait_ready(void)
{
    while ((STATUS & 0x20) == 0)   /* read the register every time */
        ;
}
```
Without **volatile**, the compiler sees no write to STATUS in the loop, so it may read the register once and then loop for ever.
:::

# 3.9 Lab Programs in C (Keil, LPC2148)

## 3.9.1 Program 7: bubble sort in ascending and descending order

```
#include <lpc214x.h>
int a[5] = {64, 25, 12, 90, 11};

void sort(int *x, int n, int descending)
{
    int i, j, temp;

    for (i = 0; i < n - 1; i++)
    {
        for (j = 0; j < n - 1 - i; j++)
        {
            if ((!descending && x[j] > x[j + 1]) || (descending && x[j] < x[j + 1]))
            {
                temp = x[j];           /* exchange neighbours */
                x[j] = x[j + 1];
                x[j + 1] = temp;
            }
        }
    }
}

int main(void)
{
    sort(a, 5, 0);                     /* 0: ascending, 1: descending */
    while (1)
        ;                              /* see array a in the watch window */
}
```

**Result:** ascending 11, 12, 25, 64, 90; with the last argument 1, descending 90, 64, 25, 12, 11.

| Pass | Array after the pass (ascending) |
|---|---|
| Start | 64, 25, 12, 90, 11 |
| 1 | 25, 12, 64, 11, **90** |
| 2 | 12, 25, 11, **64, 90** |
| 3 | 12, 11, **25, 64, 90** |
| 4 | **11, 12, 25, 64, 90** |

## 3.9.2 Program 8: factorial of a number

```
#include <lpc214x.h>

unsigned int result;

unsigned int factorial(unsigned int n)
{
    unsigned int f = 1;

    for (; n != 0; n--)                /* count down to zero */
    {
        f = f * n;
    }
    return f;
}

int main(void)
{
    result = factorial(6);             /* 720 = 0x2D0 */
    while (1)
        ;
}
```

**Result:** 6! = **720 = 0x2D0**. The largest factorial that fits in 32 bits is **12! = 479001600**; 13! overflows.

## 3.9.3 Program 9: case conversion

```
#include <lpc214x.h>

char text[] = "Hello ARM 7";
char upper[12], lower[12];

int main(void)
{
    int i;
    int c;

    for (i = 0; text[i] != '\0'; i++)
    {
        c = text[i];
        upper[i] = (c >= 'a' && c <= 'z') ? (char)(c - 32) : (char)c;
        lower[i] = (c >= 'A' && c <= 'Z') ? (char)(c + 32) : (char)c;
    }
    upper[i] = lower[i] = '\0';
    while (1)
        ;
}
```

**Result:** upper = "HELLO ARM 7", lower = "hello arm 7". The ASCII codes of a small letter and its capital differ by **32 (0x20)**: 'A' = 0x41, 'a' = 0x61. Digits and spaces are not changed.

# 3.10 Practice (with answers)

:::panel
1. **A loop body takes 6 cycles and the overhead is 4. Find the cycles per iteration when unrolled 2 and 4 times.** (12 + 4)/2 = **8**; (24 + 4)/4 = **7**; without unrolling it is 10.
2. **How many arguments of f(int a, int b, int c, int d, int e) go on the stack?** **One** (e).
3. **sizeof(struct { char a; short b; char c; int d; }) on ARM?** a at 0, b at 2, c at 4, d at 8: **12 bytes**. Reordered as a, c, b, d: **8 bytes**.
4. **What is (char)300 on ARM?** 300 − 256 = **44**.
5. **−5 / 2 and −5 >> 1?** **−2** and **−3**.
6. **Rewrite for (i = 0; i < n; i++) sum += a[i]; efficiently (n ≥ 1).** `do { sum += *a++; } while (--n != 0);`
7. **Why is LDRH not used directly with data[i]?** LDRH has no shifted register offset, so the address data + 2i must be calculated first.
8. **Which registers must a function preserve?** r4 to r11 and sp (r13).
:::

# Quick Revision

:::panel
- The compiler is conservative: it must allow for N = 0, unaligned pointers and aliasing.
- ARM registers are 32-bit: use int for local variables, arguments and return values; char is unsigned on ARM.
- Use unsigned for division; signed division by 2 needs an extra ADD.
- Loops: count down to zero with i != 0; do-while when N ≥ 1; unroll important loops.
- Unrolling 4 times: 8 cycles per word become 5 on ARM7TDMI (loop overhead 4 cycles).
- ATPCS: r0 to r3 arguments, r4 to r11 preserved, r12 scratch, r13 sp, r14 lr. At most 12 variables in the inner loop.
- Four-register rule: at most four arguments; otherwise pass a pointer to a structure.
- Pointer aliasing: two pointers to one address. Copy repeated values into local variables.
- Structures: smallest elements first to avoid padding; avoid \_\_packed.
- Portability: char sign, int size, alignment, endianness, prototypes, bit-fields, enums, inline assembly, volatile.
:::

# 3.11 Important Exam Questions

:::panel
1. Explain the overview of C compilers and optimization with the example of a function that clears memory.
2. Explain the basic C data types of ARM. Why are char and short not suitable for local variables?
3. Compare signed and unsigned types. Why does average_v1 need an extra instruction?
4. Explain, with C and assembly code, how to write loops with a fixed number of iterations efficiently.
5. Explain loops with a variable number of iterations and the use of do-while.
6. What is loop unrolling? Show the saving in cycles for a checksum loop. When should a loop be unrolled?
7. Explain register allocation. Describe the ATPCS register usage.
8. What is the four-register rule? How can the overhead of function calls be reduced?
9. What is pointer aliasing? Explain with an example and show how it can be avoided.
10. Explain structure arrangement and padding with an example.
11. Explain the portability issues when C code is moved to ARM.
12. Write C programs for (i) bubble sort, (ii) factorial, (iii) case conversion for an ARM microcontroller.
:::

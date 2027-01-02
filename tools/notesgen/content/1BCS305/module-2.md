---
code: 1BCS305
subject: Data Structures and Applications
scheme: VTU 2025 Scheme
module: 2
title: Stacks and Queues
syllabus: Stacks: Definition, Stack Operations, Array Representation of Stacks, Stacks using Dynamic Arrays, Stack Applications: Polish notation, Infix to Postfix Conversion, Evaluation of Postfix Expression. Queues: Definition, Array Representation, Queue Operations. (Textbook: E. Horowitz, S. Sahni and S. Anderson-Freed, Fundamentals of Data Structures in C, 2nd edition, sections 3.1 to 3.3, 3.6) 
---

# 2.1 Stacks

A **stack** is an ordered list in which insertions and deletions are made at **one end**, called the **top**. Given a stack S = (a_{0}, …, a_{n−1}), a_{0} is the **bottom** element and a_{n−1} is the **top** element. The last element that goes in is the first that comes out, so a stack is a **Last-In-First-Out (LIFO)** list.

Adding an element is called **push**. Removing an element is called **pop**. A pile of plates is a good picture: a plate is put on the top and also taken from the top.

:::fig Inserting and deleting elements in a stack
type: draw
size: 450 108
line 35 22 35 100 navy
line 69 22 69 100 navy
line 35 22 69 22 navy
poly 36 22 68 22 68 37 36 37 thin fill=blue
text 52 26.8 "A" center bold size=7.6
arrow 85 29.5 70 29.5 navy
text 87 26.9 "top" left size=6.6
text 52 10.4 "push A" center size=7
line 119 22 119 100 navy
line 153 22 153 100 navy
line 119 22 153 22 navy
poly 120 22 152 22 152 37 120 37 thin fill=blue
text 136 26.8 "A" center bold size=7.6
poly 120 37 152 37 152 52 120 52 thin fill=blue
text 136 41.8 "B" center bold size=7.6
arrow 169 44.5 154 44.5 navy
text 171 41.9 "top" left size=6.6
text 136 10.4 "push B" center size=7
line 203 22 203 100 navy
line 237 22 237 100 navy
line 203 22 237 22 navy
poly 204 22 236 22 236 37 204 37 thin fill=blue
text 220 26.8 "A" center bold size=7.6
poly 204 37 236 37 236 52 204 52 thin fill=blue
text 220 41.8 "B" center bold size=7.6
poly 204 52 236 52 236 67 204 67 thin fill=blue
text 220 56.8 "C" center bold size=7.6
arrow 253 59.5 238 59.5 navy
text 255 56.9 "top" left size=6.6
text 220 10.4 "push C" center size=7
line 287 22 287 100 navy
line 321 22 321 100 navy
line 287 22 321 22 navy
poly 288 22 320 22 320 37 288 37 thin fill=blue
text 304 26.8 "A" center bold size=7.6
poly 288 37 320 37 320 52 288 52 thin fill=blue
text 304 41.8 "B" center bold size=7.6
poly 288 52 320 52 320 67 288 67 thin fill=blue
text 304 56.8 "C" center bold size=7.6
poly 288 67 320 67 320 82 288 82 thin fill=blue
text 304 71.8 "D" center bold size=7.6
arrow 337 74.5 322 74.5 navy
text 339 71.9 "top" left size=6.6
text 304 10.4 "push D" center size=7
line 371 22 371 100 navy
line 405 22 405 100 navy
line 371 22 405 22 navy
poly 372 22 404 22 404 37 372 37 thin fill=blue
text 388 26.8 "A" center bold size=7.6
poly 372 37 404 37 404 52 372 52 thin fill=blue
text 388 41.8 "B" center bold size=7.6
poly 372 52 404 52 404 67 372 67 thin fill=blue
text 388 56.8 "C" center bold size=7.6
arrow 421 59.5 406 59.5 navy
text 423 56.9 "top" left size=6.6
text 388 10.4 "pop gives D" center size=7
:::

**Stack as an abstract data type** (for a stack of at most maxStackSize elements):

| Operation | Meaning |
|---|---|
| **CreateS(maxStackSize)** | Makes an empty stack |
| **IsFull(stack, maxStackSize)** | TRUE if the stack has maxStackSize elements |
| **Push(stack, item)** | If the stack is full, call stackFull; otherwise put item on the top |
| **IsEmpty(stack)** | TRUE if the stack has no element |
| **Pop(stack)** | If the stack is empty, give an error; otherwise remove and return the top element |

**Uses of stacks:** function calls and recursion, evaluation of expressions, checking of brackets, Undo in an editor, Back in a browser, and depth-first search in a graph.

## 2.1.1 System stack

The computer itself uses a stack for function calls. When a function is called, the system makes an **activation record (stack frame)** and pushes it on the **system stack**. The frame holds the **return address**, a pointer to the **previous frame**, the **parameters** and the **local variables**. When the function ends, its frame is popped and the calling function goes on.

:::fig System stack before and after a function call
type: draw
size: 450 136
poly 55 12 165 12 165 28 55 28 thin fill=cream
text 110 17.5 "local variables" center size=7
poly 55 28 165 28 165 44 55 44 thin fill=cream
text 110 33.5 "previous frame pointer" center size=7
poly 55 44 165 44 165 60 55 60 thin fill=cream
text 110 49.5 "return address" center size=7
text 48 33.4 "main" right bold size=7.6
text 110 71.4 "(a) before the call" center bold size=7
poly 255 12 365 12 365 28 255 28 thin fill=cream
text 310 17.5 "local variables" center size=7
poly 255 28 365 28 365 44 255 44 thin fill=cream
text 310 33.5 "previous frame pointer" center size=7
poly 255 44 365 44 365 60 255 60 thin fill=cream
text 310 49.5 "return address" center size=7
text 248 33.4 "main" right bold size=7.6
poly 255 64 365 64 365 80 255 80 thin fill=blue
text 310 69.5 "local variables" center size=7
poly 255 80 365 80 365 96 255 96 thin fill=blue
text 310 85.5 "previous frame pointer" center size=7
poly 255 96 365 96 365 112 255 112 thin fill=blue
text 310 101.5 "return address" center size=7
text 248 85.4 "a1" right bold size=7.6
text 310 123.4 "(b) after the call of a1" center bold size=7
pline 366.0 88.0 392.0 88.0 392.0 36.0 navy
arrow 392 36 366 36 navy
text 396 59.4 "previous" left italic size=6.4
:::

In the figure main calls the function a1, so the frame of a1 is above the frame of main. In a **recursive** function every call has its own frame, and so its own local variables.

# 2.2 Array Representation and Stack Operations

The easiest way to make a stack is a **one-dimensional array** `stack[MAX\_STACK\_SIZE]`. The bottom element is in stack[0]. The variable **top** holds the index of the top element, and **top = −1 means that the stack is empty**.

| Condition | Test |
|---|---|
| Stack is empty (pop gives **underflow**) | top == −1 |
| Stack is full (push gives **overflow**) | top == MAX_STACK_SIZE − 1 |

**Algorithm for push:** (1) if the stack is full, report overflow and stop. (2) Increase top by 1. (3) Put the item into stack[top].

**Algorithm for pop:** (1) if the stack is empty, report underflow and stop. (2) Take the item from stack[top]. (3) Decrease top by 1 and return the item.

```
#include <stdio.h>
#include <stdlib.h>
#define MAX_STACK_SIZE 4

int stack[MAX_STACK_SIZE];
int top = -1;

int isFull(void)  { return top >= MAX_STACK_SIZE - 1; }
int isEmpty(void) { return top == -1; }

void push(int item)
{   /* add an item to the stack */
    if (isFull()) {
        printf("push %d: stack overflow\n", item);
        return;
    }
    stack[++top] = item;
    printf("push %d, top = %d\n", item, top);
}

int pop(void)
{   /* delete and return the top element */
    if (isEmpty()) {
        printf("pop: stack underflow\n");
        return -1;
    }
    return stack[top--];
}

void display(void)
{
    int i;
    printf("stack (top first):");
    for (i = top; i >= 0; i--) printf(" %d", stack[i]);
    printf("\n");
}

int main(void)
{
    int i;
    for (i = 1; i <= 5; i++) push(10 * i);
    display();
    printf("popped %d\n", pop());
    printf("popped %d\n", pop());
    display();
    while (!isEmpty()) pop();
    pop();
    return 0;
}
```

**Output**

```
push 10, top = 0
push 20, top = 1
push 30, top = 2
push 40, top = 3
push 50: stack overflow
stack (top first): 40 30 20 10
popped 40
popped 30
stack (top first): 20 10
pop: stack underflow
```

Both operations need a constant number of steps, so push and pop take **O(1)** time. In `push` top is increased **before** the item is stored (`++top`). In `pop` the item is taken **before** top is decreased (`top--`).

:::note Example 1 (contents of a stack)
**Question.** A stack of size 5 is empty. Show the stack after push(A), push(B), pop( ), push(C), push(D), pop( ), pop( ), push(E).

**Solution.**

| Operation | Stack (bottom to top) | top | Removed |
|---|---|---|---|
| push(A) | A | 0 | |
| push(B) | A B | 1 | |
| pop( ) | A | 0 | B |
| push(C) | A C | 1 | |
| push(D) | A C D | 2 | |
| pop( ) | A C | 1 | D |
| pop( ) | A | 0 | C |
| push(E) | A E | 1 | |

The stack contains **A and E**, with E on the top.
:::

:::note Example 2 (possible outputs)
**Question.** The numbers 1, 2, 3 are pushed in this order. A pop may be done at any time. Which output orders are possible?

**Solution.** 1 2 3, 1 3 2, 2 1 3, 2 3 1 and 3 2 1 are possible. **3 1 2 is not possible**: when 3 comes out first, 1 and 2 are both in the stack with 2 above 1, so 2 must come out before 1.
:::

# 2.3 Stacks Using Dynamic Arrays

With a fixed MAX_STACK_SIZE the program must stop when the stack is full. With a **dynamically allocated array** the stack can grow. We begin with a small capacity, and when the stack is full its size is **doubled** (array doubling):

```
int *stack;
int capacity = 1;
int top = -1;
MALLOC(stack, sizeof(*stack));        /* room for one element */
```

The test for a full stack is now `top >= capacity - 1`, and stackFull makes the array larger with `realloc`:

```
#include <stdio.h>
#include <stdlib.h>

int *stack, capacity = 1, top = -1;

void stackFull(void)
{   /* double the capacity */
    int *p = realloc(stack, 2 * capacity * sizeof(*stack));
    if (p == NULL) {
        fprintf(stderr, "Insufficient memory\n");
        exit(EXIT_FAILURE);
    }
    stack = p;
    capacity *= 2;
    printf("capacity is now %d\n", capacity);
}

void push(int item)
{
    if (top >= capacity - 1) stackFull();
    stack[++top] = item;
}

int pop(void)
{
    if (top == -1) {
        fprintf(stderr, "Stack is empty\n");
        exit(EXIT_FAILURE);
    }
    return stack[top--];
}

int main(void)
{
    int i;
    stack = malloc(sizeof(*stack));
    if (stack == NULL) exit(EXIT_FAILURE);
    for (i = 1; i <= 6; i++) {
        printf("push %d\n", i);
        push(i);
    }
    printf("popped:");
    while (top != -1) printf(" %d", pop());
    printf("\n");
    free(stack);
    return 0;
}
```

**Output**

```
push 1
push 2
capacity is now 2
push 3
capacity is now 4
push 4
push 5
capacity is now 8
push 6
popped: 6 5 4 3 2 1
```

**Analysis.** In the worst case realloc must copy all the elements. When the capacity grows from 1 to 2^{k}, the total time of all the doublings is O(1 + 2 + 4 + … + 2^{k−1}) = **O(2^{k})**. At least 2^{k−1} elements were pushed for this. So n pushes take O(n) time in total, which means **O(1) for each push on the average**.

# 2.4 Applications of Stacks: Expressions

A compiler must work out expressions such as

x = a / b − c + d \* e − a \* c

Two things decide the order of the operations: the **precedence** of the operators, and the **associativity** when the precedence is equal.

| Operators in C | Precedence | Associativity |
|---|---|---|
| ( ), [ ], ->, . | Highest | Left to right |
| ! (not), unary −, ++, −−, &, \*, sizeof | | Right to left |
| \*, /, % | | Left to right |
| +, − | | Left to right |
| <, <=, >, >= | | Left to right |
| ==, != | | Left to right |
| && | | Left to right |
| \|\| | | Left to right |
| =, +=, −= | Lowest | Right to left |

## 2.4.1 Polish notation

An expression can be written in three ways. They differ in the **place of the operator**:

| Notation | Place of the operator | Example |
|---|---|---|
| **Infix** | Between its operands | a + b |
| **Prefix (Polish notation)** | Before its operands | + a b |
| **Postfix (reverse Polish notation)** | After its operands | a b + |

Prefix notation is named after the Polish mathematician Jan Łukasiewicz. The great advantage of prefix and postfix is that **no brackets and no precedence rules are needed**. A postfix expression is evaluated in **one scan from left to right**.

| Infix | Prefix | Postfix |
|---|---|---|
| a + b \* c | + a \* b c | a b c \* + |
| (a + b) \* c | \* + a b c | a b + c \* |
| a \* b + c / d | + \* a b / c d | a b \* c d / + |
| a / b − c + d \* e − a \* c | − + − / a b c \* d e \* a c | a b / c − d e \* + a c \* − |

**Conversion by hand:**

1. Put brackets around every operation, in the order in which it is done.
2. For postfix, move every operator to the place of its **right** bracket. For prefix, move it to the place of its **left** bracket.
3. Remove all the brackets.

:::note Example 3 (conversion by hand)
**Question.** Convert a \* (b + c) − d / e into postfix and prefix.

**Solution.** With all the brackets: **((a \* (b + c)) − (d / e))**.
Postfix: every operator moves to its right bracket: **a b c + \* d e / −**.
Prefix: every operator moves to its left bracket: **− \* a + b c / d e**.
The operands stay in the same order a, b, c, d, e in all three forms.
:::

# 2.5 Infix to Postfix Conversion

The conversion uses a **stack of operators**. The expression is scanned once from left to right:

1. An **operand** goes directly to the output.
2. An **operator** waits in the stack. Before it is pushed, all the operators in the stack with a **higher or equal precedence** are popped and sent to the output.
3. A **left bracket** is pushed. In the stack it acts as an operator with the **lowest** precedence, so nothing below it is popped.
4. A **right bracket** pops all the operators down to the matching left bracket. The brackets are not written to the output.
5. At the end, all the operators that remain in the stack are popped to the output.

The left bracket behaves in two ways: outside the stack it has a high precedence, and inside the stack a low one. So two arrays are used: **isp** (in-stack precedence) and **icp** (incoming precedence). An operator is popped while **isp[top] >= icp[new operator]**.

| Operator | ( | ) | + | − | \* | / | % | end |
|---|---|---|---|---|---|---|---|---|
| **isp** | 0 | 19 | 12 | 12 | 13 | 13 | 13 | 0 |
| **icp** | 20 | 19 | 12 | 12 | 13 | 13 | 13 | 0 |

:::note Example 4 (conversion with a stack)
**Question.** Convert a \* (b + c) − d / e into postfix. Show the stack after every symbol.

**Solution.**

| Symbol | Stack (bottom to top) | Output |
|---|---|---|
| a | empty | a |
| \* | \* | a |
| ( | \* ( | a |
| b | \* ( | a b |
| + | \* ( + | a b |
| c | \* ( + | a b c |
| ) | \* | a b c + |
| − | − | a b c + \* |
| d | − | a b c + \* d |
| / | − / | a b c + \* d |
| e | − / | a b c + \* d e |
| end | empty | a b c + \* d e / − |

Result: **a b c + \* d e / −**, as found by hand.
:::

```
#include <stdio.h>
#include <ctype.h>
#define MAX 100

char stack[MAX];
int top = -1;

int isp(char c)                       /* in-stack precedence */
{
    switch (c) {
    case '+': case '-': return 12;
    case '*': case '/': case '%': return 13;
    default: return 0;                /* '(' and the end mark '#' */
    }
}

int icp(char c) { return c == '(' ? 20 : isp(c); }   /* incoming */

void postfix(char *s, char *out)
{
    int k = 0;
    top = -1;
    stack[++top] = '#';               /* marks the bottom of the stack */
    for (; *s && *s != '\n'; s++) {
        if (isspace((unsigned char)*s)) continue;
        if (isalnum((unsigned char)*s))
            out[k++] = *s;            /* operand */
        else if (*s == ')') {
            while (stack[top] != '(') out[k++] = stack[top--];
            top--;                    /* remove the left bracket */
        } else {
            while (isp(stack[top]) >= icp(*s)) out[k++] = stack[top--];
            stack[++top] = *s;
        }
    }
    while (stack[top] != '#') out[k++] = stack[top--];
    out[k] = '\0';
}

int main(void)
{
    char in[MAX], out[MAX];
    while (fgets(in, MAX, stdin)) {
        postfix(in, out);
        printf("postfix: %s\n", out);
    }
    return 0;
}
```

**Output**

```
a*(b+c)-d/e
postfix: abc+*de/-
(a+b)*(c-d)%e
postfix: ab+cd-*e%
a+b*c-d
postfix: abc*+d-
```

**Analysis.** Every symbol is read once. Every operator is pushed once and popped once. So the time is **O(n)** for an expression with n symbols.

:::note Example 5 (a longer expression)
**Question.** Convert ((a + b) \* c − (d − e)) / (f + g) into postfix.

**Solution.** a + b gives a b +. Multiplied by c: a b + c \*. d − e gives d e −. The subtraction gives a b + c \* d e − −. f + g gives f g +. The division gives

**a b + c \* d e − − f g + /**
:::

# 2.6 Evaluation of a Postfix Expression

A stack of **operands** is used. The expression is scanned from left to right:

1. If the symbol is an **operand**, push it.
2. If the symbol is an **operator**, pop two operands. The **first one popped is the right operand** (op2), and the second one is the left operand (op1). Work out op1 operator op2 and push the result.
3. At the end, the only number in the stack is the value of the expression.

:::note Example 6 (evaluation with a stack)
**Question.** Evaluate the postfix expression 6 2 / 3 − 4 2 \* +.

**Solution.**

| Symbol | Action | Stack (bottom to top) |
|---|---|---|
| 6 | push | 6 |
| 2 | push | 6 2 |
| / | 6 / 2 = 3 | 3 |
| 3 | push | 3 3 |
| − | 3 − 3 = 0 | 0 |
| 4 | push | 0 4 |
| 2 | push | 0 4 2 |
| \* | 4 \* 2 = 8 | 0 8 |
| + | 0 + 8 = 8 | 8 |

The value is **8**. The infix form is 6 / 2 − 3 + 4 \* 2.
:::

```
#include <stdio.h>
#include <stdlib.h>
#include <ctype.h>
#define MAX 100

int stack[MAX], top = -1;

void push(int x) { stack[++top] = x; }

int pop(void)
{
    if (top == -1) { printf("Invalid expression\n"); exit(0); }
    return stack[top--];
}

int eval(char *s)
{   /* evaluate a postfix expression with one-digit operands */
    int op1, op2;
    for (; *s && *s != '\n'; s++) {
        if (isdigit((unsigned char)*s)) {
            push(*s - '0');           /* character to number */
            continue;
        }
        op2 = pop();                  /* the right operand comes first */
        op1 = pop();
        switch (*s) {
        case '+': push(op1 + op2); break;
        case '-': push(op1 - op2); break;
        case '*': push(op1 * op2); break;
        case '/': push(op1 / op2); break;
        case '%': push(op1 % op2); break;
        }
    }
    return pop();
}

int main(void)
{
    char expr[MAX];
    printf("Postfix expression: ");
    if (fgets(expr, MAX, stdin))
        printf("Value = %d\n", eval(expr));
    return 0;
}
```

**Output**

```
Postfix expression: 62/3-42*+
Value = 8
```

:::note Example 7 (find the value)
**Question.** Evaluate 5 3 2 \* + 8 4 / −.

**Solution.** 3 \* 2 = 6. 5 + 6 = 11. 8 / 4 = 2. 11 − 2 = **9**.
:::

**Evaluation of a prefix expression:** scan from **right to left**. Push the operands. At an operator pop two operands; now the first one popped is the **left** operand.

# 2.7 Queues

A **queue** is an ordered list in which insertions are made at one end, the **rear**, and deletions at the other end, the **front**. The first element that goes in is the first that comes out, so a queue is a **First-In-First-Out (FIFO)** list. A queue at a ticket counter works in this way.

:::fig Inserting and deleting elements in a queue
type: draw
size: 450 80
poly 14 33.5 40 33.5 40 50.5 14 50.5 thin fill=blue
text 27 39.3 "A" center bold size=7.6
text 27 24.9 "[0]" center size=6.2
poly 40 33.5 66 33.5 66 50.5 40 50.5 thin fill=white
text 53 24.9 "[1]" center size=6.2
poly 66 33.5 92 33.5 92 50.5 66 50.5 thin fill=white
text 79 24.9 "[2]" center size=6.2
poly 92 33.5 118 33.5 118 50.5 92 50.5 thin fill=white
text 105 24.9 "[3]" center size=6.2
text 66 12.4 "add A" center size=7
text 66 67.4 "front = −1" center size=6.8
text 66 57.4 "rear = 0" center size=6.8
poly 124 33.5 150 33.5 150 50.5 124 50.5 thin fill=blue
text 137 39.3 "A" center bold size=7.6
text 137 24.9 "[0]" center size=6.2
poly 150 33.5 176 33.5 176 50.5 150 50.5 thin fill=blue
text 163 39.3 "B" center bold size=7.6
text 163 24.9 "[1]" center size=6.2
poly 176 33.5 202 33.5 202 50.5 176 50.5 thin fill=white
text 189 24.9 "[2]" center size=6.2
poly 202 33.5 228 33.5 228 50.5 202 50.5 thin fill=white
text 215 24.9 "[3]" center size=6.2
text 176 12.4 "add B" center size=7
text 176 67.4 "front = −1" center size=6.8
text 176 57.4 "rear = 1" center size=6.8
poly 234 33.5 260 33.5 260 50.5 234 50.5 thin fill=blue
text 247 39.3 "A" center bold size=7.6
text 247 24.9 "[0]" center size=6.2
poly 260 33.5 286 33.5 286 50.5 260 50.5 thin fill=blue
text 273 39.3 "B" center bold size=7.6
text 273 24.9 "[1]" center size=6.2
poly 286 33.5 312 33.5 312 50.5 286 50.5 thin fill=blue
text 299 39.3 "C" center bold size=7.6
text 299 24.9 "[2]" center size=6.2
poly 312 33.5 338 33.5 338 50.5 312 50.5 thin fill=white
text 325 24.9 "[3]" center size=6.2
text 286 12.4 "add C" center size=7
text 286 67.4 "front = −1" center size=6.8
text 286 57.4 "rear = 2" center size=6.8
poly 344 33.5 370 33.5 370 50.5 344 50.5 thin fill=white
text 357 24.9 "[0]" center size=6.2
poly 370 33.5 396 33.5 396 50.5 370 50.5 thin fill=blue
text 383 39.3 "B" center bold size=7.6
text 383 24.9 "[1]" center size=6.2
poly 396 33.5 422 33.5 422 50.5 396 50.5 thin fill=blue
text 409 39.3 "C" center bold size=7.6
text 409 24.9 "[2]" center size=6.2
poly 422 33.5 448 33.5 448 50.5 422 50.5 thin fill=white
text 435 24.9 "[3]" center size=6.2
text 396 12.4 "delete A" center size=7
text 396 67.4 "front = 0" center size=6.8
text 396 57.4 "rear = 2" center size=6.8
:::

**Queue as an abstract data type:**

| Operation | Meaning |
|---|---|
| **CreateQ(maxQueueSize)** | Makes an empty queue |
| **IsFullQ(queue, maxQueueSize)** | TRUE if the queue has maxQueueSize elements |
| **AddQ(queue, item)** | If the queue is full, call queueFull; otherwise insert item at the rear |
| **IsEmptyQ(queue)** | TRUE if the queue has no element |
| **DeleteQ(queue)** | If the queue is empty, give an error; otherwise remove and return the item at the front |

**Uses of queues:** jobs that wait for the processor or the printer, data packets in a network, customers in a simulation, and breadth-first search in a graph.

## 2.7.1 Array representation and queue operations

The queue is stored in an array `queue[MAX\_QUEUE\_SIZE]` with two variables:

- **front** is one less than the position of the first element;
- **rear** is the position of the last element.

At the beginning front = rear = −1.

| Condition | Test |
|---|---|
| Queue is empty | front == rear |
| Queue is full | rear == MAX_QUEUE_SIZE − 1 |

```
#include <stdio.h>
#define MAX_QUEUE_SIZE 4

int queue[MAX_QUEUE_SIZE];
int front = -1, rear = -1;

void addq(int item)
{   /* add an item at the rear */
    if (rear == MAX_QUEUE_SIZE - 1) {
        printf("add %d: queue is full\n", item);
        return;
    }
    queue[++rear] = item;
}

int deleteq(void)
{   /* remove the element at the front */
    if (front == rear) {
        printf("delete: queue is empty\n");
        return -1;
    }
    return queue[++front];
}

void display(void)
{
    int i;
    printf("queue:");
    for (i = front + 1; i <= rear; i++) printf(" %d", queue[i]);
    printf("   (front = %d, rear = %d)\n", front, rear);
}

int main(void)
{
    addq(11); addq(22); addq(33);
    display();
    printf("deleted %d\n", deleteq());
    printf("deleted %d\n", deleteq());
    display();
    addq(44);
    display();
    addq(55);              /* two places are free, but ... */
    return 0;
}
```

**Output**

```
queue: 11 22 33   (front = -1, rear = 2)
deleted 11
deleted 22
queue: 33   (front = 1, rear = 2)
queue: 33 44   (front = 1, rear = 3)
add 55: queue is full
```

## 2.7.2 Drawback of the simple queue

Look at the last line of the output. Two elements were deleted, so two places at the beginning of the array are free. Still the queue is reported as full, because **rear has reached the end of the array**. The elements move to the right, and the places before front are never used again.

:::note Example 8 (job scheduling)
**Question.** An operating system keeps the jobs in a sequential queue and runs them in the order of arrival. Show front, rear and the array for: add J1, add J2, add J3, delete, delete, when MAX_QUEUE_SIZE is 3. Can J4 be added?

**Solution.**

| Operation | front | rear | Q[0] | Q[1] | Q[2] |
|---|---|---|---|---|---|
| start | −1 | −1 | | | |
| add J1 | −1 | 0 | J1 | | |
| add J2 | −1 | 1 | J1 | J2 | |
| add J3 | −1 | 2 | J1 | J2 | J3 |
| delete J1 | 0 | 2 | | J2 | J3 |
| delete J2 | 1 | 2 | | | J3 |

rear = 2 = MAX_QUEUE_SIZE − 1, so the queue is "full" and **J4 cannot be added**, although two places are free.
:::

**Two solutions:**

- **Shift the whole queue** to the left, so that the first element is at queue[0] again and front = −1. In the worst case this takes O(MAX_QUEUE_SIZE) time for one insertion, so it is slow.
- Use a **circular queue**, in which the place after the last one is place 0. It is explained in module 3.

## 2.7.3 Stack and queue compared

| Point | Stack | Queue |
|---|---|---|
| Order | LIFO: last in, first out | FIFO: first in, first out |
| Ends used | One end: top | Two ends: front and rear |
| Insertion | push at the top | addq at the rear |
| Deletion | pop from the top | deleteq from the front |
| Variables | top | front and rear |
| Empty | top == −1 | front == rear |
| Uses | Function calls, expressions, Undo | Job scheduling, printers, networks |

:::note Common mistakes in this module
- In `pop` the first operand taken from the stack is the **right** operand. For − and / the order matters.
- An operator with an **equal** precedence in the stack is also popped (for left-associative operators). a − b − c becomes a b − c −, not a b c − −.
- Brackets are never written in the postfix expression.
- Test for underflow before `pop` and for overflow before `push`.
- In the queue of this module front is one **less** than the index of the first element.
- A stack has one variable top; a queue needs two variables, front and rear.
:::

# 2.8 Practice (with answers)

:::panel
1. **What is top when a stack in an array is empty?** −1.
2. **A stack has the capacity 1 and is doubled when it is full. What is the capacity after 9 pushes?** 16.
3. **Convert a + b − c into postfix.** a b + c −.
4. **Convert (a − b) \* (c + d) into prefix.** \* − a b + c d.
5. **Convert a / (b − c \* d) into postfix.** a b c d \* − /.
6. **Evaluate 8 2 3 + \* 4 −.** 2 + 3 = 5, 8 \* 5 = 40, 40 − 4 = 36.
7. **Evaluate the prefix expression − + 7 \* 2 3 5.** 2 \* 3 = 6, 7 + 6 = 13, 13 − 5 = 8.
8. **Write the infix form of a b c + / d −.** a / (b + c) − d.
9. **front = 3 and rear = 7 in a simple queue. How many elements are in it?** 7 − 3 = 4.
10. **Which data structure is used by the system for function calls?** A stack.
:::

# Quick Revision

:::panel
- Stack: LIFO. push and pop at the top. Empty: top = −1. Full: top = MAX_STACK_SIZE − 1.
- Dynamic stack: double the capacity with realloc; O(1) for each push on the average.
- System stack: a frame with return address, parameters and local variables for every call.
- Infix: a + b. Prefix (Polish): + a b. Postfix (reverse Polish): a b +.
- Infix to postfix: operands to the output, operators to the stack, pop while isp[top] >= icp[new].
- Left bracket: icp = 20, isp = 0. Right bracket: pop down to the left bracket.
- Postfix evaluation: push operands; at an operator pop op2, then op1, push op1 operator op2.
- Queue: FIFO. Insert at the rear, delete at the front. Empty: front = rear.
- Drawback of the simple queue: free places at the beginning are not used. Solution: circular queue.
:::

# 2.9 Important Exam Questions

:::panel
1. Define a stack. Explain the operations push and pop with an array representation and C functions.
2. Write the ADT of a stack. List the applications of stacks.
3. What is the system stack? Explain the activation record with a diagram.
4. Explain stacks using dynamic arrays with the function stackFull. Analyse the time of a push.
5. What is Polish notation? Explain infix, prefix and postfix notations with examples.
6. Write the algorithm or a C function to convert an infix expression into postfix, and trace it for a given expression.
7. Write a C function to evaluate a postfix expression, and trace it for 6 2 / 3 − 4 2 \* +.
8. Define a queue. Explain addq and deleteq with an array representation and C functions.
9. What is the drawback of a simple queue? How is it removed?
10. Differentiate between a stack and a queue.
:::

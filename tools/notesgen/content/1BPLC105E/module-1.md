---
code: 1BPLC105E
subject: Introduction to C Programming
scheme: VTU 2025 Scheme
module: 1
title: Algorithms, Overview of C, Data Types and Input/Output
syllabus: Flowchart and Algorithms: art of programming through algorithms and flowcharts. Overview of C: history, importance, basic structure of C programs, programming style, compiling and executing a C program. Character set, C tokens, keywords and identifiers, constants, variables, data types, declaration of variables, assigning values, symbolic constants, constant and volatile variables, input/output statements. (Text: E. Balagurusamy, Programming in ANSI C)
---

# 1.1 Solving a Problem with a Computer

A computer does only what it is told to do. A **program** is a set of instructions, written in a programming language, that tells the computer how to solve a problem. Good programs are written in these steps:

1. **Understand the problem.** Find out what is given (the input) and what is wanted (the output).
2. **Plan the solution.** Write an algorithm or draw a flowchart.
3. **Write the program** in a language such as C. This is called **coding**.
4. **Compile** the program and correct the mistakes. This is called **debugging**.
5. **Test** it with data for which the answer is already known.
6. **Document** it, so that another person can understand and change it later.

**Types of programming languages**

| Type | Example | Points |
|---|---|---|
| Machine language | 1011 0000 0110 0001 | Only 0s and 1s. The processor understands it directly, but people find it very hard |
| Assembly language | `ADD A, B` | Short words in place of numbers. An **assembler** translates it |
| High-level language | `c = a + b;` | Close to English and mathematics. A **compiler** or an interpreter translates it |

# 1.2 Algorithms

An **algorithm** is a finite sequence of clear steps that solves a problem. A good algorithm has these properties:

- **Input and output:** it takes zero or more inputs and gives at least one output.
- **Definiteness:** every step has only one meaning.
- **Finiteness:** it stops after a finite number of steps.
- **Effectiveness:** every step is simple enough to be carried out.

## 1.2.1 The three control structures

Every algorithm, however long, is built from three simple structures.

:::fig The three control structures
type: draw
size: 460 136.4
text 75 124.4 "Sequence" center bold size=7.8
arrow 75 120 75 108 navy
poly 37 89 113 89 113 107 37 107 thin fill=blue
text 75 95.4 "step 1" center size=7.2
arrow 75 89 75 75 navy
poly 37 56 113 56 113 74 37 74 thin fill=blue
text 75 62.4 "step 2" center size=7.2
arrow 75 56 75 42 navy
poly 37 23 113 23 113 41 37 41 thin fill=blue
text 75 29.4 "step 3" center size=7.2
arrow 75 23 75 7 navy
text 222 124.4 "Selection" center bold size=7.8
arrow 222 120 222 110 navy
poly 185 93 222 77 259 93 222 109 thin fill=pink
text 222 90.4 "condition ?" center size=7.2
pline 185 93 178 93 navy
arrow 178 93 178 61 navy
text 182 95.4 "Yes" right size=6.8
pline 259 93 266 93 navy
arrow 266 93 266 61 navy
text 262 95.4 "No" left size=6.8
poly 147 42 209 42 209 60 147 60 thin fill=cream
text 178 48.4 "step A" center size=7.2
poly 235 42 297 42 297 60 235 60 thin fill=pink
text 266 48.4 "step B" center size=7.2
line 178 42 178 25 navy
line 266 42 266 25 navy
line 178 25 266 25 navy
arrow 222 25 222 7 navy
text 385 124.4 "Repetition" center bold size=7.8
arrow 385 120 385 106 navy
poly 348 89 385 73 422 89 385 105 thin fill=pink
text 385 86.4 "condition ?" center size=7.2
arrow 385 73 385 56 navy
text 389 60.4 "Yes" left size=6.8
poly 351 37 419 37 419 55 351 55 thin fill=cream
text 385 43.4 "body" center size=7.2
pline 351 46 336 46 336 113 navy
arrow 336 113 384 113 navy
pline 422 89 436 89 436 19 385 19 navy
arrow 385 19 385 7 navy
text 426 91.4 "No" left size=6.8
:::

- **Sequence:** the steps are carried out one after another.
- **Selection (decision):** a condition chooses one of two paths.
- **Repetition (loop):** a group of steps is repeated as long as a condition is true.

:::note Example 1 (Algorithm for simple interest: a sequence)
1. Start.
2. Read the principal P, the time T and the rate R.
3. Find SI = P × T × R/100.
4. Print SI.
5. Stop.

For P = 10 000, T = 2 years and R = 8, SI = 10 000 × 2 × 8/100 = **1600**.
:::

:::note Example 2 (Algorithm for the sum of the first N natural numbers: a loop)
1. Start.
2. Read N.
3. Set sum = 0 and i = 1.
4. If i > N, go to step 7.
5. Set sum = sum + i, and then i = i + 1.
6. Go to step 4.
7. Print sum.
8. Stop.

**Trace for N = 4**

| Value of i | Is i > 4? | sum after step 5 |
|---|---|---|
| 1 | No | 0 + 1 = 1 |
| 2 | No | 1 + 2 = 3 |
| 3 | No | 3 + 3 = 6 |
| 4 | No | 6 + 4 = 10 |
| 5 | Yes | Loop ends: **10** is printed |

Check: N(N + 1)/2 = 4 × 5/2 = 10.
:::

# 1.3 Flowcharts

A **flowchart** is a drawing of an algorithm. Each kind of step has its own symbol, and arrows show the order of the steps.

:::fig Flowchart symbols
type: draw
size: 460 123
poly 105 95 107.8 95.4 110.5 96.5 112.8 98.2 114.5 100.5 115.6 103.2 116 106 115.6 108.8 114.5 111.5 112.8 113.8 110.5 115.5 107.8 116.6 105 117 55 117 52.2 116.6 49.5 115.5 47.2 113.8 45.5 111.5 44.4 108.8 44 106 44.4 103.2 45.5 100.5 47.2 98.2 49.5 96.5 52.2 95.4 55 95 thin fill=green
text 80 103.4 "Start" center size=7.2
text 80 80 "Terminal" center bold size=7.4
text 80 71 "start or stop" center size=6.8
poly 191.5 95 261.5 95 268.5 117 198.5 117 thin fill=cream
text 230 103.4 "Read n" center size=7.2
text 230 80 "Input / output" center bold size=7.4
text 230 71 "read or print data" center size=6.8
poly 345 95 415 95 415 117 345 117 thin fill=blue
text 380 103.4 "s = a + b" center size=7.2
text 380 80 "Process" center bold size=7.4
text 380 71 "calculation or assignment" center size=6.8
poly 40 42 80 27 120 42 80 57 thin fill=pink
text 80 39.4 "a > b ?" center size=7.2
text 80 16 "Decision" center bold size=7.4
text 80 7 "two exits: yes and no" center size=6.8
circle 230 42 9 fill=lav thin
text 230 39.4 "A" center size=7.2
text 230 16 "Connector" center bold size=7.4
text 230 7 "joins parts of a flowchart" center size=6.8
arrow 350 42 410 42 navy
text 380 16 "Flow line" center bold size=7.4
text 380 7 "order of the steps" center size=6.8
:::

**Rules for drawing a flowchart**

- There is one Start, and every path must reach a Stop.
- The flow goes from top to bottom or from left to right.
- Only one flow line comes out of a process box. Two lines, marked Yes and No, come out of a decision box.
- The words inside the symbols are short.
- Flow lines should not cross. A connector is used when the chart continues at another place.

**Algorithm: largest of three numbers**

1. Start.
2. Read a, b and c.
3. Set max = a.
4. If b > max, set max = b.
5. If c > max, set max = c.
6. Print max.
7. Stop.

:::fig Flowchart for the largest of three numbers
type: draw
size: 460 196
poly 77 170 79.6 170.3 82 171.3 84.1 172.9 85.7 175 86.7 177.4 87 180 86.7 182.6 85.7 185 84.1 187.1 82 188.7 79.6 189.7 77 190 43 190 40.4 189.7 38 188.7 35.9 187.1 34.3 185 33.3 182.6 33 180 33.3 177.4 34.3 175 35.9 172.9 38 171.3 40.4 170.3 43 170 thin fill=green
text 60 177.4 "Start" center size=7.2
arrow 87 180 111 180 navy
poly 109.5 170 175.5 170 182.5 190 116.5 190 thin fill=cream
text 146 177.4 "Read a, b, c" center size=7.2
arrow 182 180 207 180 navy
poly 207 170 273 170 273 190 207 190 thin fill=blue
text 240 177.4 "max = a" center size=7.2
arrow 240 170 240 155 navy
poly 194 138 240 121 286 138 240 155 thin fill=pink
text 240 135.4 "b > max ?" center size=7.2
arrow 286 138 327 138 navy
text 304 141.5 "Yes" center size=6.8
poly 327 128 393 128 393 148 327 148 thin fill=blue
text 360 135.4 "max = b" center size=7.2
arrow 240 121 240 91 navy
text 236 111 "No" right size=6.8
pline 360 128 360 106 navy
arrow 360 106 241 106 navy
poly 194 74 240 57 286 74 240 91 thin fill=pink
text 240 71.4 "c > max ?" center size=7.2
arrow 286 74 327 74 navy
text 304 77.5 "Yes" center size=6.8
poly 327 64 393 64 393 84 327 84 thin fill=blue
text 360 71.4 "max = c" center size=7.2
arrow 240 57 240 27 navy
text 236 47 "No" right size=6.8
pline 360 64 360 42 navy
arrow 360 42 241 42 navy
poly 203.5 7 269.5 7 276.5 27 210.5 27 thin fill=cream
text 240 14.4 "Print max" center size=7.2
arrow 205 17 173 17 navy
poly 163 7 165.6 7.3 168 8.3 170.1 9.9 171.7 12 172.7 14.4 173 17 172.7 19.6 171.7 22 170.1 24.1 168 25.7 165.6 26.7 163 27 129 27 126.4 26.7 124 25.7 121.9 24.1 120.3 22 119.3 19.6 119 17 119.3 14.4 120.3 12 121.9 9.9 124 8.3 126.4 7.3 129 7 thin fill=green
text 146 14.4 "Stop" center size=7.2
:::

For a = 4, b = 9 and c = 7, max becomes 4, then 9, and stays 9 because 7 > 9 is false. The answer printed is **9**.

:::fig Flowchart for the sum of the first N natural numbers
type: draw
size: 460 110
poly 67 84 69.6 84.3 72 85.3 74.1 86.9 75.7 89 76.7 91.4 77 94 76.7 96.6 75.7 99 74.1 101.1 72 102.7 69.6 103.7 67 104 33 104 30.4 103.7 28 102.7 25.9 101.1 24.3 99 23.3 96.6 23 94 23.3 91.4 24.3 89 25.9 86.9 28 85.3 30.4 84.3 33 84 thin fill=green
text 50 91.4 "Start" center size=7.2
arrow 77 94 107 94 navy
poly 106.5 84 166.5 84 173.5 104 113.5 104 thin fill=cream
text 140 91.4 "Read N" center size=7.2
arrow 173 94 219 94 navy
poly 220 84 320 84 320 104 220 104 thin fill=blue
text 270 91.4 "sum = 0, i = 1" center size=7.2
arrow 270 84 270 41 navy
poly 228 24 270 7 312 24 270 41 thin fill=pink
text 270 21.4 "i > N ?" center size=7.2
arrow 312 24 346 24 navy
text 326 25.4 "No" center size=6.8
poly 347 11 429 11 429 37 347 37 thin fill=cream
text 388 25.7 "sum = sum + i" center size=7.2
text 388 17.1 "i = i + 1" center size=7.2
pline 388 37 388 62 navy
arrow 388 62 271 62 navy
arrow 228 24 185 24 navy
text 208 25.4 "Yes" center size=6.8
poly 114.5 14 178.5 14 185.5 34 121.5 34 thin fill=cream
text 150 21.4 "Print sum" center size=7.2
arrow 115 24 85 24 navy
poly 75 14 77.6 14.3 80 15.3 82.1 16.9 83.7 19 84.7 21.4 85 24 84.7 26.6 83.7 29 82.1 31.1 80 32.7 77.6 33.7 75 34 41 34 38.4 33.7 36 32.7 33.9 31.1 32.3 29 31.3 26.6 31 24 31.3 21.4 32.3 19 33.9 16.9 36 15.3 38.4 14.3 41 14 thin fill=green
text 58 21.4 "Stop" center size=7.2
:::

| Point | Algorithm | Flowchart |
|---|---|---|
| Form | Steps written in words | Drawing with symbols |
| Easy to | Write and change | Understand at a glance |
| Difficult for | Showing many branches | Long programs |
| Rules | No fixed symbols | Standard symbols |

# 1.4 Overview of C: History and Importance

C was developed by **Dennis Ritchie** at Bell Laboratories in **1972**. It grew out of the languages ALGOL, BCPL (Martin Richards, 1967) and B (Ken Thompson, 1970). The UNIX operating system was rewritten in C. The language was standardised by ANSI in 1989 (ANSI C) and later revised as C99, C11 and C17.

**Importance of C**

- It is **portable**: a program written for one computer runs on another with little or no change.
- It is a **middle-level** language: it has the features of a high-level language and can also work with bits and addresses.
- Programs are **efficient and fast**.
- It is a **structured** language: a program is divided into functions, which makes testing and maintenance easy.
- It has few keywords, a rich set of operators and a large library, and new functions can be added.

| Year | Language or standard | Developed by |
|---|---|---|
| 1960 | ALGOL | International group |
| 1967 | BCPL | Martin Richards |
| 1970 | B | Ken Thompson |
| 1972 | C | Dennis Ritchie |
| 1978 | The book "The C Programming Language" | Brian Kernighan and Dennis Ritchie |
| 1989, 1990 | ANSI C, then ISO C | ANSI and ISO committees |
| 1999, 2011, 2018 | C99, C11, C17 | ISO committee |

**Uses of C:** operating systems, compilers, embedded systems and microcontrollers, device drivers, databases and games.

# 1.5 Basic Structure of a C Program

A C program is a group of **functions**. Its sections are written in this order:

:::fig Basic structure of a C program
type: draw
size: 460 189
poly 80 165 380 165 380 183 80 183 thin fill=grey
text 90 171.4 "Documentation section" left bold size=7.4
text 370 171.6 "comments" right size=6.8
poly 80 145 380 145 380 163 80 163 thin fill=blue
text 90 151.4 "Link section" left bold size=7.4
text 370 151.6 "#include" right size=6.8
poly 80 125 380 125 380 143 80 143 thin fill=blue
text 90 131.4 "Definition section" left bold size=7.4
text 370 131.6 "#define" right size=6.8
poly 80 105 380 105 380 123 80 123 thin fill=cream
text 90 111.4 "Global declaration section" left bold size=7.4
text 370 111.6 "variables and functions used everywhere" right size=6.8
poly 80 47 380 47 380 103 80 103 thin fill=green
text 90 92 "main() function section" left bold size=7.4
text 90 81 "{" left size=8
poly 120 71 340 71 340 85 120 85 thin fill=white
text 230 75.6 "Declaration part" center size=6.8
poly 120 55 340 55 340 69 120 69 thin fill=white
text 230 59.6 "Executable part" center size=6.8
text 90 51 "}" left size=8
poly 80 7 380 7 380 45 80 45 thin fill=pink
text 90 33 "Subprogram section" left bold size=7.4
text 370 33 "user-defined functions" right size=6.8
poly 102 10.5 198 10.5 198 23.5 102 23.5 thin fill=white
text 150 14.6 "Function 1" center size=6.8
text 230 14 "..." center size=8
poly 262 10.5 358 10.5 358 23.5 262 23.5 thin fill=white
text 310 14.6 "Function n" center size=6.8
:::

1. **Documentation section:** comments with the name of the program, the author and other details. A comment is written as `/\* ... \*/` or after `//`. The compiler ignores it.
2. **Link section:** tells the compiler to link functions from the system library, for example `#include <stdio.h>`.
3. **Definition section:** defines symbolic constants with `#define`.
4. **Global declaration section:** variables and functions used by more than one function.
5. **main() function section:** every C program must have **one** `main()`. It has a declaration part and an executable part, inside braces `{ }`. Execution begins here. Every statement ends with a semicolon.
6. **Subprogram section:** the user-defined functions called from `main()`.

All sections except `main()` may be absent when they are not needed.

**Example: area of a circle**

```
/* Program to find the area of a circle */    /* documentation */
#include <stdio.h>                            /* link */
#define PI 3.14159                            /* definition */
float area(float r);                          /* global declaration */

int main()                                    /* main function */
{
    float r;                                  /* declaration part */
    printf("Enter the radius: ");             /* executable part */
    scanf("%f", &r);
    printf("Area = %.2f\n", area(r));
    return 0;
}

float area(float r)                           /* subprogram */
{
    return PI * r * r;
}
```

**Output**

```
Enter the radius: 7
Area = 153.94
```

**About main():** `int main()` means that the program gives an integer back to the operating system when it ends. `return 0;` tells that it ended without an error.

## 1.5.1 Programming style

C is a **free-form** language: the compiler does not care where a statement begins on the line. But a program is read by people too, so it should be written neatly.

- Write one statement on a line.
- Indent the statements inside braces by the same number of spaces.
- Put the opening and the closing brace in the same column.
- Use small letters for variables and capital letters for symbolic constants.
- Choose names that tell the meaning: `total` is better than `t`.
- Write comments for the parts that are not obvious.

The two programs below are the same for the compiler. Only the second one is easy to read.

```
int main(){int a=5,b=3;printf("%d\n",a+b);return 0;}
```

```
int main()
{
    int a = 5, b = 3;
    printf("%d\n", a + b);
    return 0;
}
```

# 1.6 Compiling and Executing a C Program

**Steps in executing a program**

:::fig Steps in executing a C program
type: draw
size: 460 139
poly 62 91 64.6 91.3 67 92.3 69.1 93.9 70.7 96 71.7 98.4 72 101 71.7 103.6 70.7 106 69.1 108.1 67 109.7 64.6 110.7 62 111 26 111 23.4 110.7 21 109.7 18.9 108.1 17.3 106 16.3 103.6 16 101 16.3 98.4 17.3 96 18.9 93.9 21 92.3 23.4 91.3 26 91 thin fill=green
text 44 98.4 "Edit" center size=7.2
text 44 83 "sum.c" center italic size=6.8
arrow 72 101 98 101 navy
poly 98 89 182 89 182 113 98 113 thin fill=blue
text 140 102.7 "Preprocess" center size=7.2
text 140 94.1 "and compile" center size=7.2
arrow 182 101 208 101 navy
poly 208 101 250 83 292 101 250 119 thin fill=pink
text 250 102.7 "Syntax" center size=7.2
text 250 94.1 "errors ?" center size=7.2
arrow 292 101 332 101 navy
text 311 104.5 "No" center size=6.8
poly 333 89 419 89 419 113 333 113 thin fill=blue
text 376 102.7 "Link with the" center size=7.2
text 376 94.1 "system library" center size=7.2
pline 250 119 250 133 44 133 navy
arrow 44 133 44 112 navy
text 256 123 "Yes: correct the source program" left size=6.8
text 313 91 "sum.o" center italic size=6.8
arrow 376 89 376 51 navy
poly 333 28 419 28 419 50 333 50 thin fill=green
text 376 36.4 "Load and execute" center size=7.2
text 382 67 "executable file" left italic size=6.8
arrow 436 19 420 28 navy
text 440 12 "input data" center size=6.8
arrow 333 39 294 39 navy
poly 207 39 250 21 293 39 250 57 thin fill=pink
text 250 40.7 "Correct" center size=7.2
text 250 32.1 "output ?" center size=7.2
pline 250 21 250 7 20 7 navy
arrow 20 7 20 92 navy
text 256 11 "No: logical error, correct the program" left size=6.8
arrow 207 39 170 39 navy
text 188 42.5 "Yes" center size=6.8
poly 159 29 161.6 29.3 164 30.3 166.1 31.9 167.7 34 168.7 36.4 169 39 168.7 41.6 167.7 44 166.1 46.1 164 47.7 161.6 48.7 159 49 121 49 118.4 48.7 116 47.7 113.9 46.1 112.3 44 111.3 41.6 111 39 111.3 36.4 112.3 34 113.9 31.9 116 30.3 118.4 29.3 121 29 thin fill=green
text 140 36.4 "Stop" center size=7.2
:::

1. **Creating:** the program is typed in an editor and saved with the extension `.c`, for example `sum.c`.
2. **Compiling:** the preprocessor first handles the lines that begin with `#`. The compiler then checks the syntax and translates the source program into **object code**. If there are syntax errors, the program must be corrected and compiled again.
3. **Linking:** the linker joins the object code with the library functions used, such as `printf`, and makes the **executable** file.
4. **Executing:** the executable file is loaded into memory and run. If the result is wrong, there is a **logical error**, and the program must be corrected from the first step.

On a UNIX or Linux system:

```
gcc sum.c -o sum       (compile and link)
./sum                  (execute)
```

## 1.6.1 Errors in a program

| Error | When it is found | Example |
|---|---|---|
| Syntax error | While compiling | A missing semicolon or bracket, an undeclared variable |
| Linker error | While linking | A function that is declared and called, but never defined |
| Run-time error | While the program is running | An integer divided by zero |
| Logical error | Only by testing | `avg = a + b / 2;` in place of `avg = (a + b) / 2;` |

The compiler cannot find a logical error. The program runs, but the answer is wrong. This is why every program is tested with data whose answer is known.

# 1.7 Character Set and C Tokens

The characters that may be used to write a program form the **character set** of C.

| Group | Characters |
|---|---|
| Letters | Capital letters A to Z and small letters a to z |
| Digits | 0 to 9 |
| Special characters | + - < > ( ) [ ] { } , . ; : ? ! & % # = / ~ ^ and others |
| White spaces | Blank space, tab, new line, form feed |

White spaces separate words. The compiler ignores them unless they are inside a string.

A **token** is the smallest individual unit of a C program. There are six types:

:::fig The six types of C tokens
type: draw
size: 460 139
poly 175 60 285 60 285 80 175 80 thin fill=blue
text 230 67.1 "C tokens" center bold size=8
line 84 93 376 93 navy
line 84 47 376 47 navy
line 230 80 230 93 navy
line 230 60 230 47 navy
poly 18 103 150 103 150 133 18 133 thin fill=blue
text 84 121 "Keywords" center bold size=7.6
text 84 109 "int, for, return" center size=6.8
arrow 84 93 84 102.5 navy
poly 164 103 296 103 296 133 164 133 thin fill=cream
text 230 121 "Identifiers" center bold size=7.6
text 230 109 "total, rate_1" center size=6.8
arrow 230 93 230 102.5 navy
poly 310 103 442 103 442 133 310 133 thin fill=pink
text 376 121 "Constants" center bold size=7.6
text 376 109 "25, 3.14" center size=6.8
arrow 376 93 376 102.5 navy
poly 18 7 150 7 150 37 18 37 thin fill=green
text 84 25 "Strings" center bold size=7.6
text 84 13 "text in double quotes" center size=6.8
arrow 84 47 84 37.5 navy
poly 164 7 296 7 296 37 164 37 thin fill=lav
text 230 25 "Operators" center bold size=7.6
text 230 13 "+ - * / =" center size=6.8
arrow 230 47 230 37.5 navy
poly 310 7 442 7 442 37 310 37 thin fill=grey
text 376 25 "Special symbols" center bold size=7.6
text 376 13 "{ } ( ) [ ] ; ," center size=6.8
arrow 376 47 376 37.5 navy
:::

**Keywords**

A **keyword** has a fixed meaning that cannot be changed. All keywords are in lower case and cannot be used as variable names. ANSI C has 32 keywords:

```
auto      break     case      char      const     continue  default   do
double    else      enum      extern    float     for       goto      if
int       long      register  return    short     signed    sizeof    static
struct    switch    typedef   union     unsigned  void      volatile  while
```

**Identifiers**

An **identifier** is a name given by the programmer to a variable, a function or an array. Rules:

- The first character must be a letter or an underscore.
- Only letters, digits and underscores are allowed. No space or special symbol is allowed.
- A keyword cannot be used.
- Upper and lower case letters are different: `Sum` and `sum` are two names.

| Name | Valid? | Reason |
|---|---|---|
| `total\_marks` | Yes | Letters and underscore |
| `x1` | Yes | Begins with a letter |
| `1st` | No | Begins with a digit |
| `roll no` | No | Contains a space |
| `price$` | No | Special symbol |
| `float` | No | Keyword |

**Constants**

A **constant** is a fixed value that does not change during execution.

| Type | Meaning | Examples |
|---|---|---|
| Integer | Whole number: decimal, octal (begins with 0) or hexadecimal (begins with 0x) | `25`, `037`, `0x2F` |
| Real | Number with a decimal point or an exponent | `3.14`, `-0.75`, `1.5e4` |
| Single character | One character in single quotes; it has an integer (ASCII) value | `'A'` (65), `'5'` (53) |
| String | Characters in double quotes | `"Hello"`, `"2025"` |
| Backslash character | Escape sequences used in output | `'\\n'` new line, `'\\t'` tab, `'\\0'` null |

## 1.7.1 Backslash character constants

These **escape sequences** have two characters in the program, but each stands for **one** character.

| Constant | Meaning | Constant | Meaning |
|---|---|---|---|
| `'\\n'` | New line | `'\\''` | Single quote |
| `'\\t'` | Horizontal tab | `'\\"'` | Double quote |
| `'\\b'` | Back space | `'\\\\'` | Backslash |
| `'\\r'` | Carriage return | `'\\a'` | Bell sound |
| `'\\f'` | Form feed | `'\\0'` | Null character |

:::note Example 3 (Escape sequences and character values)
```
#include <stdio.h>

int main()
{
    printf("Name: Asha\nCity: Mysuru\n");
    printf("She said \"Hello\"\n");
    printf("Folder C:\\notes\n");
    printf("%c has the value %d\n", 'A', 'A');
    printf("%d is the value of %c\n", 98, 98);
    return 0;
}
```

**Output**

```
Name: Asha
City: Mysuru
She said "Hello"
Folder C:\notes
A has the value 65
98 is the value of b
```

The same character is printed as a letter with `%c` and as its integer value with `%d`.
:::

# 1.8 Data Types

A **data type** tells the compiler what kind of value a variable will hold and how much memory it needs. C has three classes of data types:

1. **Primary (fundamental) data types:** `int`, `char`, `float`, `double` and `void`.
2. **Derived data types:** arrays, functions and pointers.
3. **User-defined data types:** structures, unions, and names made with `typedef` and `enum`.

**Primary data types**

- **int:** whole numbers. The words `short`, `long` and `unsigned` change the size or the range.
- **char:** a single character, stored as a small integer.
- **float:** real numbers with about 6 digits of precision.
- **double:** real numbers with 14 to 15 digits of precision.
- **void:** no value. It is the type of a function that returns nothing.

| Data type | Size (bytes) | Range | Format |
|---|---|---|---|
| `char` | 1 | −128 to 127 | `%c` |
| `unsigned char` | 1 | 0 to 255 | `%c` |
| `short int` | 2 | −32 768 to 32 767 | `%hd` |
| `int` | 4 (2 on old 16-bit compilers) | −2 147 483 648 to 2 147 483 647 | `%d` |
| `unsigned int` | 4 | 0 to 4 294 967 295 | `%u` |
| `float` | 4 | 3.4e−38 to 3.4e+38 | `%f` |
| `double` | 8 | 1.7e−308 to 1.7e+308 | `%lf` |

The size depends on the machine. The operator `sizeof` gives it:

```
#include <stdio.h>

int main()
{
    printf("char   : %d byte\n", (int)sizeof(char));
    printf("int    : %d bytes\n", (int)sizeof(int));
    printf("float  : %d bytes\n", (int)sizeof(float));
    printf("double : %d bytes\n", (int)sizeof(double));
    return 0;
}
```

**Output**

```
char   : 1 byte
int    : 4 bytes
float  : 4 bytes
double : 8 bytes
```

:::note Example 4 (Range of int, and precision of float and double)
```
#include <stdio.h>
#include <limits.h>

int main()
{
    float  x = 1.0f / 3;
    double y = 1.0 / 3;
    printf("Smallest int = %d\n", INT_MIN);
    printf("Largest int  = %d\n", INT_MAX);
    printf("float  1/3   = %.12f\n", x);
    printf("double 1/3   = %.12f\n", y);
    return 0;
}
```

**Output**

```
Smallest int = -2147483648
Largest int  = 2147483647
float  1/3   = 0.333333343267
double 1/3   = 0.333333333333
```

The float value is correct only for the first seven digits. The double value is correct for all the digits shown. The header file `limits.h` has the limits of the integer types.
:::

# 1.9 Variables and Symbolic Constants

A **variable** is a named place in memory that stores a value. The value may change while the program is running.

**Declaration of variables**

A variable must be declared before it is used. The declaration tells the compiler its name and its type.

```
data_type  v1, v2, ..., vn;
int   count, total;
float price;
char  grade;
```

**Assigning values**

1. By an **assignment statement**: `count = 10;`
2. At the time of declaration (**initialization**): `int count = 10;`
3. By **reading from the keyboard**: `scanf("%d", &count);`

**Symbolic constants**

A name can be given to a constant with `#define`. The preprocessor replaces the name by its value before compiling.

```
#define PI 3.14159
#define MAX 100
```

- There is no `=` sign and no semicolon at the end.
- There must be at least one space after `define` and one after the name.
- Such names are usually written in capital letters.

**Advantages:** the program is easier to read, and if the value has to be changed, it is changed in one place only.

**The const and volatile qualifiers**

- `const int seats = 60;` The value of `seats` cannot be changed by the program.
- `volatile int sensor;` The value may be changed at any time by something outside the program, such as hardware. So the compiler reads it from memory every time.

```
#include <stdio.h>
#define RATE 5                       /* symbolic constant */

int main()
{
    const int months = 12;           /* cannot be changed */
    int principal = 6000, interest;
    interest = principal * RATE / 100;
    printf("Interest for a year  = %d\n", interest);
    printf("Interest for a month = %d\n", interest / months);
    return 0;
}
```

**Output**

```
Interest for a year  = 300
Interest for a month = 25
```

**More about assignment**

- Several variables can get the same value in one statement: `a = b = c = 0;`.
- If the types differ, the value is changed into the type of the variable on the left. `int n = 7.9;` stores 7. The fraction is cut off, not rounded.
- A variable that has not been given a value has a **garbage value**. It must not be used.

:::note Example 5 (Exchange the values of two variables)
Writing `a = b; b = a;` is wrong, because the old value of a is lost. A third variable keeps it.

```
#include <stdio.h>

int main()
{
    int a = 15, b = 40, temp;
    printf("Before: a = %d, b = %d\n", a, b);
    temp = a;           /* keep the old value of a */
    a = b;
    b = temp;
    printf("After : a = %d, b = %d\n", a, b);
    return 0;
}
```

**Output**

```
Before: a = 15, b = 40
After : a = 40, b = 15
```
:::

# 1.10 Input and Output Statements

C has no input or output statements of its own. The functions of the standard library, declared in `stdio.h`, are used.

**Unformatted: getchar and putchar**

- `ch = getchar();` reads **one character** from the keyboard.
- `putchar(ch);` writes one character on the screen.

**Formatted input: scanf**

```
scanf("control string", &v1, &v2, ..., &vn);
```

The control string has a format specifier for each value. The operator `&` gives the **address** of the variable where the value is stored. For example, `scanf("%d %f", &n, &x);` reads an integer and a real number. `scanf` returns the number of values read.

**Formatted output: printf**

```
printf("control string", e1, e2, ..., en);
```

The control string has text to be printed as it is, format specifiers, and escape sequences such as `\\n`.

| Specifier | Meaning | Specifier | Meaning |
|---|---|---|---|
| `%d` | Decimal integer | `%c` | Character |
| `%u` | Unsigned integer | `%s` | String |
| `%f` | Real number | `%x` | Hexadecimal integer |
| `%e` | Real number with an exponent | `%o` | Octal integer |

**Width and precision:** `%wd` prints an integer in w columns, and `%w.pf` prints a real number in w columns with p decimal places. A minus sign, as in `%-6d`, prints from the left.

```
#include <stdio.h>

int main()
{
    int n = 1234;
    float x = 98.7654;
    printf("|%d|%6d|%-6d|%06d|\n", n, n, n, n);
    printf("|%f|%8.2f|%-8.2f|\n", x, x, x);
    return 0;
}
```

**Output**

```
|1234|  1234|1234  |001234|
|98.765404|   98.77|98.77   |
```

## 1.10.1 More about scanf

| Statement | Typed by the user | Values stored |
|---|---|---|
| `scanf("%d %f", &n, &x);` | 12 3.5 | n = 12, x = 3.5 |
| `scanf("%d-%d", &a, &b);` | 12-34 | a = 12, b = 34 |
| `scanf("%2d %d", &a, &b);` | 5031 7 | a = 50, b = 31 |
| `scanf("%d %\*d %d", &a, &b);` | 12 34 56 | a = 12, b = 56 |

- `%2d` reads at most two digits. The digits that are left are read by the next specifier.
- The star in `%\*d` reads a number and throws it away.
- `%d`, `%f` and `%s` skip the white spaces before the value, but `%c` does **not**. A blank before it, as in `" %c"`, skips them.

:::note Example 6 (Reading a character and testing it)
The header file `ctype.h` has functions that test a character: `isalpha` (letter), `isdigit` (digit), `isupper` (capital letter) and `islower` (small letter).

```
#include <stdio.h>
#include <ctype.h>

int main()
{
    char ch;
    printf("Press a key and Enter: ");
    ch = getchar();
    if (isalpha(ch))
        printf("%c is a letter\n", ch);
    else if (isdigit(ch))
        printf("%c is a digit\n", ch);
    else
        printf("%c is a special character\n", ch);
    printf("In capitals: %c\n", toupper(ch));
    return 0;
}
```

**Output**

```
Press a key and Enter: g
g is a letter
In capitals: G
```
:::

## 1.10.2 Temperature converter

**Lab program 1: Celsius to Fahrenheit**

```
#include <stdio.h>

int main()
{
    float c, f;
    printf("Enter the temperature in Celsius: ");
    scanf("%f", &c);
    f = (c * 9 / 5) + 32;
    printf("%.1f Celsius = %.1f Fahrenheit\n", c, f);
    return 0;
}
```

**Output**

```
Enter the temperature in Celsius: 37
37.0 Celsius = 98.6 Fahrenheit
```

Check: 37 × 9/5 + 32 = 66.6 + 32 = **98.6**. In the expression `c \* 9 / 5`, the variable c is a float, so the division is a real division. If it were written as `9 / 5 \* c`, the value of `9 / 5` would be 1 and the answer would be wrong.

:::note Common mistakes in this module
- Writing a semicolon at the end of a `#include` or `#define` line.
- Leaving out the `&` in `scanf("%d", &n)`.
- Using `%d` for a float, or `%f` in `scanf` for a double. A double needs `%lf`.
- Using a variable before giving it a value.
- Writing a character in double quotes. `'A'` is a character, but `"A"` is a string of two characters, `'A'` and `'\\0'`.
- Writing `9 / 5` where a fraction is wanted. The value is 1, not 1.8.
- Writing one comment inside another comment.
- Drawing a decision box with only one exit.
:::

# 1.11 Practice (with answers)

:::panel
1. Which of these are valid identifiers: `\_sum`, `2nd`, `while`, `avg mark`, `Total1`? (**`\_sum` and `Total1`**)
2. What is stored in n by `int n = 9.99;`? (**9**)
3. What is the value of `'C' - 'A'`? (**2**)
4. What is printed by `printf("%5.1f\|%-4d\|", 12.36, 7);`? (**one blank, 12.4, a bar, 7, three blanks, a bar**)
5. Change 25 degrees Celsius into Fahrenheit. (**77.0**)
6. How many bytes are needed for `int a, b; double x; char ch;` when an int has 4 bytes? (**4 + 4 + 8 + 1 = 17**)
7. In the algorithm for the sum of N numbers, what is the value of sum for N = 10? (**55**)
:::

# Quick Revision

:::panel
- **Algorithm:** finite, clear steps. **Flowchart:** the same steps as a drawing.
- **Symbols:** oval for start and stop, slanted box for input and output, rectangle for a process, diamond for a decision.
- **C** was developed by Dennis Ritchie at Bell Laboratories in 1972.
- **Sections of a program:** documentation, link, definition, global declaration, main(), subprogram.
- **Execution:** edit, compile, link, run.
- **Tokens:** keywords, identifiers, constants, strings, operators, special symbols.
- **Sizes:** char 1, int 4, float 4, double 8 bytes.
- `#define` makes a symbolic constant; `const` makes a variable that cannot be changed; `volatile` marks a variable that may change from outside.
- `scanf` needs the address `&`; `printf` does not.
:::

# 1.12 Important Exam Questions

:::panel
1. What is an algorithm? Write its properties. Write an algorithm for the largest of three numbers.
2. Explain the flowchart symbols. Draw a flowchart for the sum of the first N natural numbers.
3. Give a brief history of C and explain why it is important.
4. Explain the basic structure of a C program with an example.
5. Explain the steps in compiling and executing a C program with a diagram.
6. What is a token? Explain the types of tokens in C.
7. What is an identifier? Write the rules for naming it, with valid and invalid examples.
8. Explain the types of constants in C with examples.
9. Explain the basic data types of C with their sizes, ranges and format specifiers.
10. Explain the declaration and initialization of variables. What are symbolic constants?
11. Explain `const` and `volatile` with examples.
12. Explain the formatted input and output statements of C with examples.
13. Write a C program to convert a temperature from Celsius to Fahrenheit.
:::

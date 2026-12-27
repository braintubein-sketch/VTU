---
code: 1BPLC105E
subject: Introduction to C Programming
scheme: VTU 2025 Scheme
module: 0
kind: simp
title: Most important questions with full answers
syllabus: These are the questions worth preparing first for Introduction to C Programming, chosen from the VTU syllabus and from the kind of questions asked again and again in past VTU papers. Every answer is written in full, and every program was compiled and run, so the output shown is the real output. SIMP means "super important". It is a study guide, not a promise of what will be in the paper, so type and run the programs yourself.
---

# Module 1: Algorithms, Overview of C, Data Types and Input/Output

## Algorithms and Flowcharts :: What is an algorithm? What is a flowchart? Explain the flowchart symbols. Write an algorithm and draw a flowchart to find the largest of three numbers. [10 marks]

**Algorithm**

An **algorithm** is a finite sequence of clear steps that solves a problem. A good algorithm has these properties:

- **Input and output:** it takes zero or more inputs and gives at least one output.
- **Definiteness:** every step has only one meaning.
- **Finiteness:** it stops after a finite number of steps.
- **Effectiveness:** every step is simple enough to be carried out.

**Flowchart**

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

## Basic Structure of a C Program :: Explain the basic structure of a C program with a neat diagram and an example. [8 marks]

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

## Compiling and Executing a C Program :: Give a brief history of C and its importance. With a diagram explain the steps in executing a C program. [8 marks]

**History**

C was developed by **Dennis Ritchie** at Bell Laboratories in **1972**. It grew out of the languages ALGOL, BCPL (Martin Richards, 1967) and B (Ken Thompson, 1970). The UNIX operating system was rewritten in C. The language was standardised by ANSI in 1989 (ANSI C) and later revised as C99, C11 and C17.

**Importance of C**

- It is **portable**: a program written for one computer runs on another with little or no change.
- It is a **middle-level** language: it has the features of a high-level language and can also work with bits and addresses.
- Programs are **efficient and fast**.
- It is a **structured** language: a program is divided into functions, which makes testing and maintenance easy.
- It has few keywords, a rich set of operators and a large library, and new functions can be added.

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

## C Tokens :: What are tokens in C? Explain keywords, identifiers and constants with examples. [10 marks]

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

## Data Types in C :: Explain the data types of C with their sizes, ranges and format specifiers. [8 marks]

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

## Variables and Symbolic Constants :: What is a variable? Explain how variables are declared and given values. Explain symbolic constants, const and volatile. [8 marks]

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

## Input and Output Statements :: Explain the formatted and unformatted input/output functions of C with syntax and examples. Write a program to convert a temperature from Celsius to Fahrenheit. [10 marks]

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

**Program: Celsius to Fahrenheit**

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

# Module 2: Operators, Decision Making, Branching and Looping

## Operators in C :: What is an operator? Explain the arithmetic, relational, logical, assignment, increment/decrement and conditional operators with examples. [10 marks]

An **operator** is a symbol that tells the computer to perform an operation on data. The data are called **operands**. An **expression** is a combination of operands and operators that gives one value.

| Operators | Symbols | Example with a = 14, b = 4 |
|---|---|---|
| Arithmetic | `+ - \* / %` | `a / b` is 3, `a % b` is 2 |
| Relational | `< <= > >= == !=` | `a > b` is 1 (true) |
| Logical | `&& (and), \|\| (or), ! (not)` | `a > 10 && b > 10` is 0 |
| Assignment | `= += -= \*= /= %=` | `a += b` means `a = a + b` |
| Increment, decrement | `++ --` | `a++` makes a = 15 |
| Conditional | `? :` | `a > b ? a : b` is 14 |

- **Arithmetic:** division of two integers gives an integer; the fraction is dropped. `%` gives the remainder and works only on integers.
- **Relational:** compares two values. The result is 1 for true and 0 for false.
- **Logical:** joins two or more conditions. `&&` is true only if both are true, `\|\|` is true if at least one is true, and `!` changes true into false.
- **Assignment:** gives the value of the right side to the variable on the left. The short forms save writing the variable twice.
- **Increment and decrement:** `++` adds 1 and `--` subtracts 1. In `y = ++m` (prefix) m is changed first and then used. In `y = m++` (postfix) m is used first and then changed.
- **Conditional (ternary):** `exp1 ? exp2 : exp3`. If exp1 is true, the value is exp2, otherwise exp3.

```
#include <stdio.h>

int main()
{
    int a = 14, b = 4, m = 5, y;
    printf("a / b = %d, a %% b = %d\n", a / b, a % b);
    printf("a > b gives %d, a == b gives %d\n", a > b, a == b);
    printf("(a > 10 && b > 10) gives %d\n", a > 10 && b > 10);
    y = ++m;
    printf("After y = ++m: y = %d, m = %d\n", y, m);
    y = m++;
    printf("After y = m++: y = %d, m = %d\n", y, m);
    printf("Larger = %d\n", a > b ? a : b);
    return 0;
}
```

**Output**

```
a / b = 3, a % b = 2
a > b gives 1, a == b gives 0
(a > 10 && b > 10) gives 0
After y = ++m: y = 6, m = 6
After y = m++: y = 6, m = 7
Larger = 14
```

## Precedence of Operators and Evaluation of Expressions :: Explain the precedence and associativity of operators. Evaluate x = a − b/3 + c \* 2 − 1 and y = a − b/(3 + c) \* (2 − 1) for a = 20, b = 24 and c = 5. [8 marks]

When an expression has more than one operator, **precedence** decides which operator is applied first. When two operators have the same precedence, **associativity** (left to right or right to left) decides the order.

| Rank | Operators | Associativity |
|---|---|---|
| 1 | `( )`, `[ ]` | Left to right |
| 2 | `++`, `--`, `!`, unary `-` | Right to left |
| 3 | `\*`, `/`, `%` | Left to right |
| 4 | `+`, `-` | Left to right |
| 5 | `<`, `<=`, `>`, `>=` | Left to right |
| 6 | `==`, `!=` | Left to right |
| 7 | `&&` | Left to right |
| 8 | `\|\|` | Left to right |
| 9 | `? :` | Right to left |
| 10 | `=`, `+=`, `-=` and others | Right to left |

An arithmetic expression without brackets is evaluated in **two passes** from left to right: first `\*`, `/` and `%`, then `+` and `−`. Brackets are evaluated first, beginning with the innermost pair.

**Evaluation of x**

x = 20 − 24/3 + 5 × 2 − 1

- First pass: 24/3 = 8, so x = 20 − 8 + 5 × 2 − 1
- 5 × 2 = 10, so x = 20 − 8 + 10 − 1
- Second pass: 20 − 8 = 12, 12 + 10 = 22, 22 − 1 = 21

**x = 21**

**Evaluation of y**

y = 20 − 24/(3 + 5) × (2 − 1)

- Brackets: 3 + 5 = 8 and 2 − 1 = 1, so y = 20 − 24/8 × 1
- 24/8 = 3, and 3 × 1 = 3, so y = 20 − 3

**y = 17**

```
#include <stdio.h>

int main()
{
    int a = 20, b = 24, c = 5, x, y;
    x = a - b / 3 + c * 2 - 1;
    y = a - b / (3 + c) * (2 - 1);
    printf("x = %d, y = %d\n", x, y);
    return 0;
}
```

**Output**

```
x = 21, y = 17
```

## Decision Making with if Statements :: Explain the simple if, if-else, nested if-else and else-if ladder with syntax and flowcharts. Write a program to check whether a person is a senior citizen, given the age and gender. [10 marks]

Decision-making statements change the order of execution, depending on a condition.

:::fig Flowcharts of the four forms of the if statement
type: draw
size: 460 344.5
text 110 332.5 "Simple if" center bold size=7.6
arrow 90 324.5 90 313.5 navy
poly 51 296.5 90 280.5 129 296.5 90 312.5 thin fill=pink
text 90 293.9 "test ?" center size=7.2
arrow 90 280.5 90 261.5 navy
text 86 269.5 "True" right size=6.8
poly 51 242 129 242 129 261 51 261 thin fill=cream
text 90 248.9 "statement-block" center size=7.2
arrow 90 242 90 215.5 navy
pline 129 296.5 162 296.5 162 229.5 navy
arrow 162 229.5 91 229.5 navy
text 133 300.5 "False" left size=6.8
poly 51 196 129 196 129 215 51 215 thin fill=blue
text 90 202.9 "statement-x" center size=7.2
text 330 332.5 "if-else" center bold size=7.6
arrow 330 324.5 330 313.5 navy
poly 291 296.5 330 280.5 369 296.5 330 312.5 thin fill=pink
text 330 293.9 "test ?" center size=7.2
pline 291 296.5 274 296.5 navy
arrow 274 296.5 274 261.5 navy
text 290 301.5 "True" right size=6.8
pline 369 296.5 386 296.5 navy
arrow 386 296.5 386 261.5 navy
text 370 301.5 "False" left size=6.8
poly 237 242 311 242 311 261 237 261 thin fill=cream
text 274 248.9 "true-block" center size=7.2
poly 349 242 423 242 423 261 349 261 thin fill=pink
text 386 248.9 "false-block" center size=7.2
line 274 242 274 229.5 navy
line 386 242 386 229.5 navy
line 274 229.5 386 229.5 navy
arrow 330 229.5 330 215.5 navy
poly 291 196 369 196 369 215 291 215 thin fill=blue
text 330 202.9 "statement-x" center size=7.2
text 108 166.5 "Nested if-else" center bold size=7.6
arrow 130 158.5 130 147.5 navy
poly 97 131.5 130 116.5 163 131.5 130 146.5 thin fill=pink
text 130 128.9 "test 1 ?" center size=7.2
pline 97 131.5 62 131.5 navy
arrow 62 131.5 62 113.5 navy
text 94 136.5 "True" right size=6.8
pline 163 131.5 192 131.5 navy
arrow 192 131.5 192 68.5 navy
text 165 136.5 "False" left size=6.8
poly 30 98.5 62 83.5 94 98.5 62 113.5 thin fill=pink
text 62 95.9 "test 2 ?" center size=7.2
pline 30 98.5 20 98.5 navy
arrow 20 98.5 20 68.5 navy
text 30 104.5 "True" right size=6.8
pline 94 98.5 108 98.5 navy
arrow 108 98.5 108 68.5 navy
text 96 103.5 "False" left size=6.8
poly 1 49 59 49 59 68 1 68 thin fill=cream
text 30 56.1 "statement-1" center size=6.8
poly 79 49 137 49 137 68 79 68 thin fill=cream
text 108 56.1 "statement-2" center size=6.8
poly 155 49 213 49 213 68 155 68 thin fill=pink
text 184 56.1 "statement-3" center size=6.8
line 30 49 30 38.5 navy
line 108 49 108 38.5 navy
line 184 49 184 38.5 navy
line 30 38.5 184 38.5 navy
arrow 108 38.5 108 26.5 navy
poly 73 7 143 7 143 26 73 26 thin fill=blue
text 108 13.9 "statement-x" center size=7.2
text 356 166.5 "else-if ladder" center bold size=7.6
arrow 302 158.5 302 147.5 navy
poly 260 132.5 302 118.5 344 132.5 302 146.5 thin fill=pink
text 302 130.1 "condition 1 ?" center size=6.8
arrow 344 132.5 368 132.5 navy
text 345 136.5 "True" left size=6.8
poly 368 123.5 428 123.5 428 141.5 368 141.5 thin fill=cream
text 398 130.1 "statement-1" center size=6.8
line 428 132.5 438 132.5 navy
arrow 302 118.5 302 105.5 navy
text 298 110.5 "False" right size=6.8
poly 260 91.5 302 77.5 344 91.5 302 105.5 thin fill=pink
text 302 89.1 "condition 2 ?" center size=6.8
arrow 344 91.5 368 91.5 navy
text 345 95.5 "True" left size=6.8
poly 368 82.5 428 82.5 428 100.5 368 100.5 thin fill=cream
text 398 89.1 "statement-2" center size=6.8
line 428 91.5 438 91.5 navy
arrow 302 77.5 302 64.5 navy
text 298 69.5 "False" right size=6.8
poly 262 46.5 342 46.5 342 64.5 262 64.5 thin fill=pink
text 302 53.1 "default-statement" center size=6.8
arrow 302 46.5 302 26.5 navy
poly 267 7 337 7 337 26 267 26 thin fill=blue
text 302 13.9 "statement-x" center size=7.2
line 438 132.5 438 36.5 navy
arrow 438 36.5 303 36.5 navy
:::

**1. Simple if**

```
if (test expression)
{
    statement-block;
}
statement-x;
```

The block is executed only if the test is true. Then control goes to statement-x.

**2. if-else**

```
if (test expression)
    true-block;
else
    false-block;
```

Exactly one of the two blocks is executed.

**3. Nested if-else**

One if-else is written inside another. The inner test is made only when the outer test has been decided. An `else` always belongs to the nearest `if` that has no `else`.

```
if (test 1)
{
    if (test 2)
        statement-1;
    else
        statement-2;
}
else
    statement-3;
```

**4. else-if ladder**

It chooses one out of many blocks. The conditions are tested from the top. As soon as one is true, its statement is executed and the rest of the ladder is skipped. The last `else` is the default.

```
if (condition 1)
    statement-1;
else if (condition 2)
    statement-2;
else
    default-statement;
```

**Program: senior citizen (60 years and above)**

```
#include <stdio.h>

int main()
{
    int age;
    char gender;
    printf("Enter age and gender (M/F): ");
    scanf("%d %c", &age, &gender);
    if (age >= 60)
    {
        if (gender == 'M' || gender == 'm')
            printf("Senior citizen (male)\n");
        else
            printf("Senior citizen (female)\n");
    }
    else
        printf("Not a senior citizen\n");
    return 0;
}
```

**Output**

```
Enter age and gender (M/F): 64 F
Senior citizen (female)
```

## Roots of a Quadratic Equation :: Write an algorithm and a C program to find all the roots of a quadratic equation ax² + bx + c = 0. [8 marks]

The roots depend on the **discriminant** d = b² − 4ac:

| Value of d | Nature of the roots | Roots |
|---|---|---|
| d > 0 | Real and different | (−b + √d)/2a and (−b − √d)/2a |
| d = 0 | Real and equal | −b/2a |
| d < 0 | Complex | −b/2a ± i√(−d)/2a |

**Algorithm**

1. Start. Read a, b and c.
2. If a = 0, print "Not a quadratic equation" and stop.
3. Find d = b² − 4ac.
4. If d > 0, find and print the two different roots.
5. Else if d = 0, find and print the equal roots.
6. Else find the real part and the imaginary part, and print the complex roots.
7. Stop.

**Program**

```
#include <stdio.h>
#include <math.h>

int main()
{
    float a, b, c, d, r1, r2;
    printf("Enter a, b and c: ");
    scanf("%f %f %f", &a, &b, &c);
    if (a == 0)
    {
        printf("Not a quadratic equation\n");
        return 0;
    }
    d = b * b - 4 * a * c;
    if (d > 0)
    {
        r1 = (-b + sqrt(d)) / (2 * a);
        r2 = (-b - sqrt(d)) / (2 * a);
        printf("Real and different: %.2f and %.2f\n", r1, r2);
    }
    else if (d == 0)
        printf("Real and equal: %.2f\n", -b / (2 * a));
    else
    {
        r1 = -b / (2 * a);
        r2 = sqrt(-d) / (2 * a);
        printf("Complex: %.2f + i%.2f and %.2f - i%.2f\n", r1, r2, r1, r2);
    }
    return 0;
}
```

**Output**

```
Enter a, b and c: 1 -5 6
Real and different: 3.00 and 2.00
```

Check: d = 25 − 24 = 1, so the roots are (5 + 1)/2 = **3** and (5 − 1)/2 = **2**.

For the input 1 2 1 the output is `Real and equal: -1.00`. For 1 2 5 it is `Complex: -1.00 + i2.00 and -1.00 - i2.00`.

## The switch Statement :: Explain the switch statement with syntax and a flowchart. Write a program for a simple calculator using switch. [8 marks]

The **switch** statement is a multiway decision statement. It compares the value of an expression with a list of **case** values and executes the matching block.

```
switch (expression)
{
    case value-1: block-1; break;
    case value-2: block-2; break;
    ...
    default:      default-block; break;
}
statement-x;
```

:::fig Flow of control in a switch statement
type: draw
size: 460 147
poly 170 121 290 121 290 141 170 141 thin fill=blue
text 230 128.3 "switch (expression)" center bold size=7.4
line 230 121 230 107 navy
line 90 107 370 107 navy
arrow 90 107 90 79 navy
text 94 91 "= value-1" left size=6.8
poly 44 59 136 59 136 79 44 79 thin fill=cream
text 90 66.4 "block-1" center size=7.2
line 90 59 90 41 navy
text 94 48 "break" left italic size=6.8
arrow 230 107 230 79 navy
text 234 91 "= value-2" left size=6.8
poly 184 59 276 59 276 79 184 79 thin fill=cream
text 230 66.4 "block-2" center size=7.2
line 230 59 230 41 navy
text 234 48 "break" left italic size=6.8
arrow 370 107 370 79 navy
text 374 91 "no match" left size=6.8
poly 324 59 416 59 416 79 324 79 thin fill=pink
text 370 66.4 "default-block" center size=7.2
line 370 59 370 41 navy
text 374 48 "break" left italic size=6.8
line 90 41 370 41 navy
arrow 230 41 230 27 navy
poly 184 7 276 7 276 27 184 27 thin fill=blue
text 230 14.4 "statement-x" center size=7.2
:::

**Rules**

- The expression must be an **integer or character**.
- Case values must be constants, and no two of them may be the same.
- Each case label ends with a colon.
- **break** takes control out of the switch. Without it, the blocks of the following cases are also executed (fall-through).
- **default** is optional. It is executed when no case matches.

**Program: simple calculator**

```
#include <stdio.h>

int main()
{
    float a, b;
    char op;
    printf("Enter an expression (such as 6 * 7): ");
    scanf("%f %c %f", &a, &op, &b);
    switch (op)
    {
        case '+': printf("Result = %.2f\n", a + b); break;
        case '-': printf("Result = %.2f\n", a - b); break;
        case '*': printf("Result = %.2f\n", a * b); break;
        case '/': if (b == 0)
                      printf("Division by zero\n");
                  else
                      printf("Result = %.2f\n", a / b);
                  break;
        default:  printf("Invalid operator\n");
    }
    return 0;
}
```

**Output**

```
Enter an expression (such as 6 * 7): 15 / 4
Result = 3.75
```

## The while, do-while and for Loops :: Explain the while, do-while and for loops with syntax and flowcharts. Compare them. Write a program to find the sum of the digits of a number. [10 marks]

A **loop** executes a group of statements again and again until a condition becomes false. Every loop needs the initial value of the control variable, a test, and an update of the control variable.

:::fig Flowcharts of the three loops
type: draw
size: 460 182
text 70 170 "while" center bold size=8
poly 32 141 108 141 108 159 32 159 thin fill=blue
text 70 147.4 "initialization" center size=7.2
arrow 70 141 70 117 navy
poly 32 101 70 85 108 101 70 117 thin fill=pink
text 70 98.4 "test ?" center size=7.2
arrow 70 85 70 66 navy
text 74 73 "True" left size=6.8
poly 32 46 108 46 108 66 32 66 thin fill=cream
text 70 57.7 "body and" center size=7.2
text 70 49.1 "update" center size=7.2
pline 32 56 18 56 18 129 navy
arrow 18 129 69 129 navy
pline 108 101 124 101 124 16 navy
arrow 124 16 109 16 navy
text 110 106 "False" left size=6.8
poly 32 7 108 7 108 25 32 25 thin fill=blue
text 70 13.4 "next statement" center size=7.2
text 226 170 "do-while" center bold size=8
poly 188 141 264 141 264 159 188 159 thin fill=blue
text 226 147.4 "initialization" center size=7.2
arrow 226 141 226 117 navy
poly 188 95 264 95 264 117 188 117 thin fill=cream
text 226 107.7 "body and" center size=7.2
text 226 99.1 "update" center size=7.2
arrow 226 95 226 79 navy
poly 188 63 226 47 264 63 226 79 thin fill=pink
text 226 60.4 "test ?" center size=7.2
pline 188 63 174 63 174 129 navy
arrow 174 129 225 129 navy
text 171 74 "True" right size=6.8
arrow 226 47 226 25.5 navy
text 230 35 "False" left size=6.8
poly 188 7 264 7 264 25 188 25 thin fill=blue
text 226 13.4 "next statement" center size=7.2
text 380 170 "for" center bold size=8
poly 342 141 418 141 418 159 342 159 thin fill=blue
text 380 147.4 "initialization" center size=7.2
arrow 380 141 380 123 navy
poly 342 108 380 93 418 108 380 123 thin fill=pink
text 380 105.4 "test ?" center size=7.2
arrow 380 93 380 79 navy
text 384 83 "True" left size=6.8
poly 342 61.5 418 61.5 418 78.5 342 78.5 thin fill=cream
text 380 67.4 "body" center size=7.2
arrow 380 61.5 380 52.5 navy
poly 342 35.5 418 35.5 418 52.5 342 52.5 thin fill=lav
text 380 41.4 "increment" center size=7.2
pline 342 44 328 44 328 132 navy
arrow 328 132 379 132 navy
pline 418 108 436 108 436 16 navy
arrow 436 16 419 16 navy
text 420 113 "False" left size=6.8
poly 342 7 418 7 418 25 342 25 thin fill=blue
text 380 13.4 "next statement" center size=7.2
:::

**1. while (entry-controlled)**

```
initialization;
while (test condition)
{
    body of the loop;       /* includes the update */
}
```

The test is made **before** the body. If it is false at the start, the body is not executed at all.

**2. do-while (exit-controlled)**

```
initialization;
do
{
    body of the loop;
} while (test condition);
```

The test is made **after** the body, so the body is executed **at least once**. Note the semicolon after the condition.

**3. for (entry-controlled)**

```
for (initialization; test condition; increment)
{
    body of the loop;
}
```

All three parts are in one line. It is used when the number of repetitions is known.

| Point | while | do-while | for |
|---|---|---|---|
| Test | Before the body | After the body | Before the body |
| Least number of executions | 0 | 1 | 0 |
| Use | Repetitions not known | Body needed at least once (menus) | Repetitions known |

**Program: sum of the digits**

```
#include <stdio.h>

int main()
{
    int n, digit, sum = 0;
    printf("Enter a number: ");
    scanf("%d", &n);
    while (n > 0)
    {
        digit = n % 10;          /* last digit */
        sum = sum + digit;
        n = n / 10;              /* remove the last digit */
    }
    printf("Sum of the digits = %d\n", sum);
    return 0;
}
```

**Output**

```
Enter a number: 4725
Sum of the digits = 18
```

Check: 5 + 2 + 7 + 4 = **18**.

## Jumps in Loops: break, continue and goto :: Explain break, continue and goto with examples. Write programs to check whether a number is prime and to print Floyd's triangle. [10 marks]

- **break:** takes control out of the innermost loop (or switch) at once. Execution continues with the statement after the loop.
- **continue:** skips the rest of the body for the present repetition. The loop then goes on with the next repetition.
- **goto:** transfers control to a **label** in the same function. Too many goto statements make a program hard to follow, so it is best avoided. Its one good use is to come out of deeply nested loops.

```
goto label;
...
label: statement;
```

**Difference between break and continue**

```
#include <stdio.h>

int main()
{
    int i;
    for (i = 1; i <= 6; i++)
    {
        if (i == 4)
            break;               /* leaves the loop */
        printf("%d ", i);
    }
    printf("\n");
    for (i = 1; i <= 6; i++)
    {
        if (i == 4)
            continue;            /* skips only 4 */
        printf("%d ", i);
    }
    printf("\n");
    return 0;
}
```

**Output**

```
1 2 3 
1 2 3 5 6 
```

**Program: prime number**

A prime number has no divisor other than 1 and itself. It is enough to test the divisors up to √n.

```
#include <stdio.h>

int main()
{
    int n, i, prime = 1;
    printf("Enter a number: ");
    scanf("%d", &n);
    if (n < 2)
        prime = 0;
    for (i = 2; i * i <= n; i++)
    {
        if (n % i == 0)
        {
            prime = 0;
            break;               /* one divisor is enough */
        }
    }
    if (prime)
        printf("%d is a prime number\n", n);
    else
        printf("%d is not a prime number\n", n);
    return 0;
}
```

**Output**

```
Enter a number: 29
29 is a prime number
```

**Program: Floyd's triangle (nested loops)**

```
#include <stdio.h>

int main()
{
    int rows, i, j, k = 1;
    printf("Enter the number of rows: ");
    scanf("%d", &rows);
    for (i = 1; i <= rows; i++)          /* one repetition for each row */
    {
        for (j = 1; j <= i; j++)         /* row i has i numbers */
            printf("%3d", k++);
        printf("\n");
    }
    return 0;
}
```

**Output**

```
Enter the number of rows: 4
  1
  2  3
  4  5  6
  7  8  9 10
```

# Module 3: Arrays and Strings

## One-dimensional Arrays :: What is an array? Explain the declaration and initialization of a one-dimensional array. Write a program to find the sum, average and largest of N numbers. [8 marks]

An **array** is a group of related data items of the **same type** that share one name. The items are stored in **continuous memory locations**. Each item is reached by its **index** (subscript), which begins at **0**.

**Declaration**

```
type variable-name[size];
int marks[5];                 /* elements marks[0] to marks[4] */
```

:::fig The array marks in memory (4 bytes for each int; the addresses are an example)
type: draw
size: 460 52
poly 90 16 154 16 154 36 90 36 thin fill=cream
text 122 23.1 "67" center size=8
text 122 7 "marks[0]" center size=6.8
poly 154 16 218 16 218 36 154 36 thin fill=cream
text 186 23.1 "89" center size=8
text 186 7 "marks[1]" center size=6.8
poly 218 16 282 16 282 36 218 36 thin fill=cream
text 250 23.1 "45" center size=8
text 250 7 "marks[2]" center size=6.8
poly 282 16 346 16 346 36 282 36 thin fill=cream
text 314 23.1 "92" center size=8
text 314 7 "marks[3]" center size=6.8
poly 346 16 410 16 410 36 346 36 thin fill=cream
text 378 23.1 "78" center size=8
text 378 7 "marks[4]" center size=6.8
text 122 40 "2000" center italic size=6.6
text 186 40 "2004" center italic size=6.6
text 250 40 "2008" center italic size=6.6
text 314 40 "2012" center italic size=6.6
text 378 40 "2016" center italic size=6.6
text 82 23 "value" right size=6.8
text 82 40 "address" right italic size=6.6
:::

**Initialization**

1. At **compile time**: `int marks[5] = {67, 89, 45, 92, 78};`
   - If fewer values are given, the remaining elements become zero.
   - The size may be left out: `int a[] = {1, 2, 3};` makes an array of 3 elements.
2. At **run time**, with a loop: `for (i = 0; i < n; i++) scanf("%d", &a[i]);`

C does not check the limits of an array. Using `marks[5]` in an array of size 5 is an error that the compiler may not report.

**Program**

```
#include <stdio.h>

int main()
{
    int a[50], n, i, sum = 0, large;
    printf("How many numbers? ");
    scanf("%d", &n);
    printf("Enter %d numbers: ", n);
    for (i = 0; i < n; i++)
        scanf("%d", &a[i]);
    large = a[0];
    for (i = 0; i < n; i++)
    {
        sum = sum + a[i];
        if (a[i] > large)
            large = a[i];
    }
    printf("Sum = %d\n", sum);
    printf("Average = %.2f\n", (float)sum / n);
    printf("Largest = %d\n", large);
    return 0;
}
```

**Output**

```
How many numbers? 5
Enter 5 numbers: 67 89 45 92 78
Sum = 371
Average = 74.20
Largest = 92
```

`(float)sum` changes the sum into a real number, so that the fraction of the average is not lost.

## Linear Search :: Explain linear search. Write a program to find a key element in an array using linear search. [8 marks]

**Linear search** compares the key with each element of the array, one after another, from the first element. The search ends when the key is found or when the array ends. The array need not be sorted.

:::fig Linear search for the key 38
type: draw
size: 460 76
poly 74 16 126 16 126 36 74 36 thin fill=white
text 100 23.1 "25" center size=8
text 100 7 "a[0]" center size=6.8
poly 126 16 178 16 178 36 126 36 thin fill=white
text 152 23.1 "12" center size=8
text 152 7 "a[1]" center size=6.8
poly 178 16 230 16 230 36 178 36 thin fill=white
text 204 23.1 "60" center size=8
text 204 7 "a[2]" center size=6.8
poly 230 16 282 16 282 36 230 36 thin fill=green
text 256 23.1 "38" center size=8
text 256 7 "a[3]" center size=6.8
poly 282 16 334 16 334 36 282 36 thin fill=grey
text 308 23.1 "71" center size=8
text 308 7 "a[4]" center size=6.8
poly 334 16 386 16 386 36 334 36 thin fill=grey
text 360 23.1 "9" center size=8
text 360 7 "a[5]" center size=6.8
arrow 100 60 100 37.5 navy
text 100 64 "not equal" center size=6.6
arrow 152 60 152 37.5 navy
text 152 64 "not equal" center size=6.6
arrow 204 60 204 37.5 navy
text 204 64 "not equal" center size=6.6
arrow 256 60 256 37.5 navy
text 256 64 "equal: stop" center size=6.6
:::

**Algorithm**

1. Read n, the n elements and the key.
2. For i = 0 to n − 1: if a[i] is equal to the key, note the position and leave the loop.
3. If the key was found, print its position. Otherwise print "not found".

**Program**

```
#include <stdio.h>

int main()
{
    int a[50], n, key, i, pos = -1;
    printf("Enter the number of elements: ");
    scanf("%d", &n);
    printf("Enter the elements: ");
    for (i = 0; i < n; i++)
        scanf("%d", &a[i]);
    printf("Enter the key: ");
    scanf("%d", &key);
    for (i = 0; i < n; i++)
    {
        if (a[i] == key)
        {
            pos = i;
            break;
        }
    }
    if (pos >= 0)
        printf("%d found at position %d\n", key, pos + 1);
    else
        printf("%d not found\n", key);
    return 0;
}
```

**Output**

```
Enter the number of elements: 6
Enter the elements: 25 12 60 38 71 9
Enter the key: 38
38 found at position 4
```

In the best case the key is the first element (1 comparison). In the worst case it is the last element or absent (n comparisons).

## Bubble Sort :: Explain the bubble sort technique with an example. Write a program to sort N numbers in ascending order. [8 marks]

**Bubble sort** compares each pair of neighbouring elements and exchanges them if they are in the wrong order. After the first pass the largest element is at the end. After the second pass the second largest is in its place, and so on. For n elements, n − 1 passes are needed.

**Example: 40, 10, 50, 20**

| Pass | Comparisons and exchanges | Array after the pass |
|---|---|---|
| 1 | 40 > 10: exchange; 40 < 50; 50 > 20: exchange | 10, 40, 20, 50 |
| 2 | 10 < 40; 40 > 20: exchange | 10, 20, 40, 50 |
| 3 | 10 < 20 | 10, 20, 40, 50 |

**Program**

```
#include <stdio.h>

int main()
{
    int a[50], n, i, j, temp;
    printf("Enter the number of elements: ");
    scanf("%d", &n);
    printf("Enter the elements: ");
    for (i = 0; i < n; i++)
        scanf("%d", &a[i]);
    for (i = 0; i < n - 1; i++)              /* passes */
    {
        for (j = 0; j < n - 1 - i; j++)      /* comparisons of one pass */
        {
            if (a[j] > a[j + 1])
            {
                temp = a[j];
                a[j] = a[j + 1];
                a[j + 1] = temp;
            }
        }
    }
    printf("Sorted array: ");
    for (i = 0; i < n; i++)
        printf("%d ", a[i]);
    printf("\n");
    return 0;
}
```

**Output**

```
Enter the number of elements: 4
Enter the elements: 40 10 50 20
Sorted array: 10 20 40 50 
```

The number of comparisons is (n − 1) + (n − 2) + … + 1 = n(n − 1)/2. For 4 elements it is **6**.

## Two-dimensional Arrays and Transpose of a Matrix :: Explain the declaration and initialization of two-dimensional arrays. Write a program to find the transpose of a matrix. [8 marks]

A **two-dimensional array** stores data in rows and columns, like a table or a matrix. It needs two subscripts: the first is the row and the second is the column.

```
type array-name[row_size][column_size];
int m[2][3];                       /* 2 rows and 3 columns: 6 elements */
```

:::fig The array m[2][3] as a table and in memory
type: draw
size: 460 67
poly 60 29 94 29 94 51 60 51 thin fill=blue
text 77 37.1 "4" center size=8
poly 94 29 128 29 128 51 94 51 thin fill=blue
text 111 37.1 "7" center size=8
poly 128 29 162 29 162 51 128 51 thin fill=blue
text 145 37.1 "1" center size=8
text 54 37 "row 0" right size=6.8
poly 60 7 94 7 94 29 60 29 thin fill=cream
text 77 15.1 "2" center size=8
poly 94 7 128 7 128 29 94 29 thin fill=cream
text 111 15.1 "9" center size=8
poly 128 7 162 7 162 29 128 29 thin fill=cream
text 145 15.1 "5" center size=8
text 54 15 "row 1" right size=6.8
text 77 55 "col 0" center size=6.6
text 111 55 "col 1" center size=6.6
text 145 55 "col 2" center size=6.6
arrow 172 29 206 29 navy
text 189 34 "in memory" center size=6.6
poly 212 18 250 18 250 40 212 40 thin fill=blue
text 231 26.1 "4" center size=8
text 231 9 "m[0][0]" center size=6.6
poly 250 18 288 18 288 40 250 40 thin fill=blue
text 269 26.1 "7" center size=8
text 269 9 "m[0][1]" center size=6.6
poly 288 18 326 18 326 40 288 40 thin fill=blue
text 307 26.1 "1" center size=8
text 307 9 "m[0][2]" center size=6.6
poly 326 18 364 18 364 40 326 40 thin fill=cream
text 345 26.1 "2" center size=8
text 345 9 "m[1][0]" center size=6.6
poly 364 18 402 18 402 40 364 40 thin fill=cream
text 383 26.1 "9" center size=8
text 383 9 "m[1][1]" center size=6.6
poly 402 18 440 18 440 40 402 40 thin fill=cream
text 421 26.1 "5" center size=8
text 421 9 "m[1][2]" center size=6.6
:::

**Initialization**

```
int m[2][3] = {{4, 7, 1}, {2, 9, 5}};
int m[2][3] = {4, 7, 1, 2, 9, 5};      /* the same, filled row by row */
int m[][3]  = {{4, 7, 1}, {2, 9, 5}};  /* the row size may be left out */
```

In memory the elements are stored **row after row**.

**Transpose**

The transpose of a matrix is found by changing its rows into columns: t[j][i] = a[i][j].

```
#include <stdio.h>

int main()
{
    int a[10][10], t[10][10], m, n, i, j;
    printf("Enter rows and columns: ");
    scanf("%d %d", &m, &n);
    printf("Enter the matrix:\n");
    for (i = 0; i < m; i++)
        for (j = 0; j < n; j++)
            scanf("%d", &a[i][j]);
    for (i = 0; i < m; i++)
        for (j = 0; j < n; j++)
            t[j][i] = a[i][j];
    printf("Transpose:\n");
    for (i = 0; i < n; i++)
    {
        for (j = 0; j < m; j++)
            printf("%4d", t[i][j]);
        printf("\n");
    }
    return 0;
}
```

**Output**

```
Enter rows and columns: 2 3
Enter the matrix:
4 7 1
2 9 5
Transpose:
   4   2
   7   9
   1   5
```

## Matrix Multiplication :: Write an algorithm and a C program to multiply two matrices. [10 marks]

Two matrices A (m × n) and B (p × q) can be multiplied only if **n = p**, that is, the number of columns of A is equal to the number of rows of B. The product C has the order m × q, and

c[i][j] = Σ a[i][k] × b[k][j], for k = 0 to n − 1

**Algorithm**

1. Read the orders m, n and p, q.
2. If n ≠ p, print "Multiplication is not possible" and stop.
3. Read the elements of A and B.
4. For each row i of A and each column j of B: set c[i][j] = 0, and add a[i][k] × b[k][j] for all k.
5. Print C and stop.

**Program**

```
#include <stdio.h>

int main()
{
    int a[10][10], b[10][10], c[10][10], m, n, p, q, i, j, k;
    printf("Rows and columns of A: ");
    scanf("%d %d", &m, &n);
    printf("Rows and columns of B: ");
    scanf("%d %d", &p, &q);
    if (n != p)
    {
        printf("Multiplication is not possible\n");
        return 0;
    }
    printf("Enter matrix A:\n");
    for (i = 0; i < m; i++)
        for (j = 0; j < n; j++)
            scanf("%d", &a[i][j]);
    printf("Enter matrix B:\n");
    for (i = 0; i < p; i++)
        for (j = 0; j < q; j++)
            scanf("%d", &b[i][j]);
    for (i = 0; i < m; i++)
        for (j = 0; j < q; j++)
        {
            c[i][j] = 0;
            for (k = 0; k < n; k++)
                c[i][j] = c[i][j] + a[i][k] * b[k][j];
        }
    printf("Product:\n");
    for (i = 0; i < m; i++)
    {
        for (j = 0; j < q; j++)
            printf("%5d", c[i][j]);
        printf("\n");
    }
    return 0;
}
```

**Output**

```
Rows and columns of A: 2 2
Rows and columns of B: 2 2
Enter matrix A:
1 2
3 4
Enter matrix B:
5 6
7 8
Product:
   19   22
   43   50
```

Check: c[0][0] = 1 × 5 + 2 × 7 = **19** and c[1][1] = 3 × 6 + 4 × 8 = **50**.

## Strings: Declaration, Reading and Writing :: What is a string? Explain how strings are declared, initialized, read and written in C. Explain arithmetic operations on characters. [10 marks]

A **string** is a sequence of characters treated as one item. In C it is stored in a **character array**, and its end is marked by the **null character** `'\\0'`.

**Declaration and initialization**

```
char city[10];
char city[10] = "NEW DELHI";
char city[10] = {'N','E','W',' ','D','E','L','H','I','\0'};
```

:::fig The string stored in the array city (the empty cell is the blank space)
type: draw
size: 460 42
poly 70 16 104 16 104 36 70 36 thin fill=cream
text 87 23.1 "N" center size=8
text 87 7 "[0]" center size=6.8
poly 104 16 138 16 138 36 104 36 thin fill=cream
text 121 23.1 "E" center size=8
text 121 7 "[1]" center size=6.8
poly 138 16 172 16 172 36 138 36 thin fill=cream
text 155 23.1 "W" center size=8
text 155 7 "[2]" center size=6.8
poly 172 16 206 16 206 36 172 36 thin fill=cream
text 189 23.1 " " center size=8
text 189 7 "[3]" center size=6.8
poly 206 16 240 16 240 36 206 36 thin fill=cream
text 223 23.1 "D" center size=8
text 223 7 "[4]" center size=6.8
poly 240 16 274 16 274 36 240 36 thin fill=cream
text 257 23.1 "E" center size=8
text 257 7 "[5]" center size=6.8
poly 274 16 308 16 308 36 274 36 thin fill=cream
text 291 23.1 "L" center size=8
text 291 7 "[6]" center size=6.8
poly 308 16 342 16 342 36 308 36 thin fill=cream
text 325 23.1 "H" center size=8
text 325 7 "[7]" center size=6.8
poly 342 16 376 16 376 36 342 36 thin fill=cream
text 359 23.1 "I" center size=8
text 359 7 "[8]" center size=6.8
poly 376 16 410 16 410 36 376 36 thin fill=pink
text 393 23.1 "\\0" center size=8
text 393 7 "[9]" center size=6.8
text 64 23 "city" right bold size=7.4
:::

The size must be at least **one more** than the number of characters, to leave room for `'\\0'`. "NEW DELHI" has 9 characters (with the space), so the size is 10.

**Reading strings**

- `scanf("%s", name);` reads one word. It stops at the first blank space. No `&` is needed, because the array name is itself an address.
- `scanf("%[^\\n]", line);` reads a full line with spaces.
- `fgets(line, size, stdin);` reads a full line, but never more than size − 1 characters, so it is safe. It also stores the new-line character. (The older function `gets` is unsafe and has been removed from the language since C11.)
- `getchar()` in a loop reads the characters one by one.

**Writing strings**

- `printf("%s", name);` writes the string. `%10s` uses 10 columns, and `%-10.4s` writes only the first 4 characters from the left.
- `puts(name);` writes the string and moves to a new line.
- `putchar()` in a loop writes the characters one by one.

```
#include <stdio.h>

int main()
{
    char name[20], place[40];
    printf("Enter a name: ");
    scanf("%s", name);
    printf("Enter a place: ");
    scanf(" %[^\n]", place);
    printf("%s lives at %s\n", name, place);
    printf("|%10s|%-10.2s|\n", name, name);
    return 0;
}
```

**Output**

```
Enter a name: Asha
Enter a place: Mysuru Road, Bengaluru
Asha lives at Mysuru Road, Bengaluru
|      Asha|As        |
```

**Arithmetic operations on characters**

A character in an expression is changed into its integer (ASCII) value: 'A' is 65, 'a' is 97 and '0' is 48.

- `x = 'd' - 1;` gives 99, the value of 'c'.
- `ch >= 'A' && ch <= 'Z'` tests for a capital letter.
- `ch + 32` (or `ch - 'A' + 'a'`) changes a capital letter into a small letter.
- `'7' - '0'` gives the number 7. The function `atoi("2025")` changes a string of digits into the integer 2025.

## String-handling Functions :: Explain the string-handling functions strlen, strcpy, strcat and strcmp with examples. Write a program to find the length of a string, copy it and join two strings without using the library functions. [10 marks]

The header file `string.h` has the functions that work on strings.

| Function | Action | Example |
|---|---|---|
| `strlen(s)` | Returns the number of characters, without `'\\0'` | `strlen("VTU")` is 3 |
| `strcpy(s1, s2)` | Copies s2 into s1 | `strcpy(city, "MYSURU")` |
| `strcat(s1, s2)` | Joins s2 at the end of s1 | "NEW " and "DELHI" give "NEW DELHI" |
| `strcmp(s1, s2)` | Compares two strings: 0 if equal, negative if s1 comes first, positive if s2 comes first | `strcmp("ram", "ram")` is 0 |

- s1 must be large enough to hold the result of `strcpy` and `strcat`.
- Strings cannot be copied with `=` or compared with `==`.
- `strncpy`, `strncat` and `strncmp` work on the first n characters only. `strstr(s1, s2)` finds s2 inside s1.

```
#include <stdio.h>
#include <string.h>

int main()
{
    char s1[30] = "Good ", s2[] = "Morning", s3[30];
    printf("Length of s2 = %d\n", (int)strlen(s2));
    strcpy(s3, s2);
    printf("Copy of s2   = %s\n", s3);
    strcat(s1, s2);
    printf("Joined       = %s\n", s1);
    if (strcmp(s2, s3) == 0)
        printf("s2 and s3 are equal\n");
    return 0;
}
```

**Output**

```
Length of s2 = 7
Copy of s2   = Morning
Joined       = Good Morning
s2 and s3 are equal
```

**Program without the library functions**

```
#include <stdio.h>

int main()
{
    char s1[50], s2[50], s3[100];
    int i, j;
    printf("Enter two strings: ");
    scanf("%s %s", s1, s2);

    for (i = 0; s1[i] != '\0'; i++)          /* length of s1 */
        ;
    printf("Length of the first string = %d\n", i);

    for (i = 0; s1[i] != '\0'; i++)          /* copy s1 into s3 */
        s3[i] = s1[i];
    s3[i] = '\0';
    printf("Copy = %s\n", s3);

    for (j = 0; s2[j] != '\0'; j++)          /* join s2 at the end of s3 */
        s3[i + j] = s2[j];
    s3[i + j] = '\0';
    printf("Joined = %s\n", s3);
    return 0;
}
```

**Output**

```
Enter two strings: Good Morning
Length of the first string = 4
Copy = Good
Joined = GoodMorning
```

# Module 4: User-defined Functions

## Need for User-defined Functions :: What is a user-defined function? Why are functions needed? Explain a multi-function program with the flow of control. [8 marks]

A **function** is a self-contained block of code that performs a particular task. C functions are of two types:

- **Library functions**, already written and supplied with the compiler: `printf`, `scanf`, `sqrt`, `strlen`.
- **User-defined functions**, written by the programmer. `main()` is a special user-defined function.

**Need for functions**

- A large program is divided into small parts. Each part can be written, tested and corrected separately (**modular programming**).
- A task that is needed at many places is written only once. This reduces the length of the program.
- A function can be used again in other programs.
- It is easy to find and isolate a faulty function.

**A multi-function program**

```
#include <stdio.h>
void printline(void);            /* declaration */

int main()
{
    printline();                 /* call */
    printf("Use of functions in C\n");
    printline();                 /* the same function again */
    return 0;
}

void printline(void)             /* definition */
{
    int i;
    for (i = 1; i <= 25; i++)
        printf("-");
    printf("\n");
}
```

**Output**

```
-------------------------
Use of functions in C
-------------------------
```

:::fig Flow of control between main() and printline()
type: draw
size: 460 109
poly 55 7 205 7 205 103 55 103 thin fill=blue
text 130 91 "main()" center bold size=8
text 80 75 "printline();" left size=7.2
text 80 55 "printf(...);" left size=7.2
text 80 33 "printline();" left size=7.2
poly 285 25 415 25 415 85 285 85 thin fill=cream
text 350 73 "printline()" center bold size=8
text 350 57 "prints one line" center size=6.8
text 350 43 "of 25 dashes" center size=6.8
arrow 140 80 284 80 navy
text 244 84 "1 call" center size=7
arrow 284 69 140 69 navy
text 244 60 "2 return" center size=7
arrow 140 41 284 41 navy
text 244 45 "3 call" center size=7
arrow 284 30 140 30 navy
text 244 20 "4 return" center size=7
:::

Execution always begins with `main()`. When a function is called, control goes to the called function. When its closing brace or a `return` is reached, control comes back to the statement after the call. Any function can call any other function, and it may be called any number of times. The functions may be written in any order.

## Elements of a User-defined Function :: Explain the elements of a user-defined function: function declaration, function call and function definition, with syntax and an example. [10 marks]

Three elements are needed to use a function:

:::fig The three elements of a user-defined function
type: draw
size: 460 84
poly 16 19 148 19 148 65 16 65 thin fill=blue
text 82 54 "1. Declaration" center bold size=7.6
text 82 40 "int mul(int m, int n);" center size=7.2
text 82 26 "before main()" center italic size=6.8
poly 164 19 296 19 296 65 164 65 thin fill=cream
text 230 54 "2. Call" center bold size=7.6
text 230 40 "p = mul(a, b);" center size=7.2
text 230 26 "inside main()" center italic size=6.8
poly 312 19 444 19 444 65 312 65 thin fill=green
text 378 54 "3. Definition" center bold size=7.6
text 378 40 "int mul(int m, int n) { ... }" center size=7.2
text 378 26 "after main()" center italic size=6.8
arrow 148 42 164 42 navy
arrow 296 50 312 50 navy
arrow 312 34 296 34 navy
text 304 72 "values of a and b go to m and n" center size=6.8
text 304 7 "result comes back to p" center size=6.8
:::

**1. Function definition**

```
function_type function_name(parameter list)      /* function header */
{
    local variable declarations;                 /* function body */
    executable statements;
    return (expression);
}
```

- **Function type:** the type of the value returned, such as `int` or `float`. It is `void` if nothing is returned.
- **Function name:** any valid identifier.
- **Parameter list:** the variables that receive the data. The type of each one must be given. It is `void` if there are none.
- **Function body:** declarations, statements and `return`, inside braces.
- There is **no semicolon** after the header.

**2. Function call**

The function is called by its name with the list of actual values: `y = mul(10, 5);`. A call can be used in an expression, such as `printf("%d", mul(p, q));`.

**3. Function declaration (prototype)**

```
function_type function_name(parameter list);
int mul(int m, int n);
```

It tells the compiler the name, the return type and the types of the parameters before the function is called. It ends with a **semicolon**. It is not needed if the function is defined before it is called.

**Example**

```
#include <stdio.h>
int mul(int m, int n);           /* 1. declaration */

int main()
{
    int a, b, p;
    printf("Enter two numbers: ");
    scanf("%d %d", &a, &b);
    p = mul(a, b);               /* 2. call: a, b are actual parameters */
    printf("Product = %d\n", p);
    return 0;
}

int mul(int m, int n)            /* 3. definition: m, n are formal parameters */
{
    int result;                  /* local variable */
    result = m * n;
    return result;
}
```

**Output**

```
Enter two numbers: 12 5
Product = 60
```

## Return Values and Actual and Formal Parameters :: Explain the return statement and the types of return values. Differentiate between actual and formal parameters. What is meant by call by value? [8 marks]

**The return statement**

A function may or may not send back a value to the calling function. If it does, it uses the `return` statement:

- `return;` sends no value. Control goes back to the calling function.
- `return (expression);` sends the value of the expression.

A function can return **only one value per call**. When a return is executed, the rest of the function is skipped. There may be more than one return in a function:

```
if (x >= 0)
    return x;
else
    return -x;
```

The value is changed into the type given in the header. In a function of type `int`, `return 7.8;` sends back 7.

**Actual and formal parameters**

| Actual parameters | Formal parameters |
|---|---|
| Written in the function **call** | Written in the function **definition** |
| Belong to the calling function | Local to the called function |
| May be constants, variables or expressions | Must be variables |
| Example: `mul(a, 5)` | Example: `int mul(int m, int n)` |

They must agree in number, order and type. Their names may be the same or different.

**Call by value**

The **values** of the actual parameters are copied into the formal parameters. The function works on the copies. So a change made inside the function does **not** change the actual parameters.

```
#include <stdio.h>
void change(int x);

int main()
{
    int a = 10;
    change(a);
    printf("In main:   a = %d\n", a);
    return 0;
}

void change(int x)
{
    x = x + 5;                   /* only the copy is changed */
    printf("In change: x = %d\n", x);
}
```

**Output**

```
In change: x = 15
In main:   a = 10
```

## Functions with No Arguments and No Return Value :: List the categories of functions. Explain functions with no arguments and no return values, and functions with arguments but no return values, with programs. [10 marks]

Depending on whether data are passed and whether a value is returned, functions are of these categories:

:::fig Categories of functions
type: draw
size: 460 117
text 118 105 "1. No arguments, no return value" center bold size=7.4
poly 21 69 83 69 83 97 21 97 thin fill=blue
text 52 84.7 "calling" center size=7.2
text 52 76.1 "function" center size=7.2
poly 153 69 215 69 215 97 153 97 thin fill=cream
text 184 84.7 "called" center size=7.2
text 184 76.1 "function" center size=7.2
line 83 89 153 89 hidden
text 118 92 "no data" center size=6.6
line 83 77 153 77 hidden
text 118 69.5 "no result" center size=6.6
text 343 105 "2. Arguments, no return value" center bold size=7.4
poly 246 69 308 69 308 97 246 97 thin fill=blue
text 277 84.7 "calling" center size=7.2
text 277 76.1 "function" center size=7.2
poly 378 69 440 69 440 97 378 97 thin fill=cream
text 409 84.7 "called" center size=7.2
text 409 76.1 "function" center size=7.2
arrow 308 89 378 89 navy
text 343 92 "data" center size=6.6
line 308 77 378 77 hidden
text 343 69.5 "no result" center size=6.6
text 118 43 "3. Arguments with a return value" center bold size=7.4
poly 21 7 83 7 83 35 21 35 thin fill=blue
text 52 22.7 "calling" center size=7.2
text 52 14.1 "function" center size=7.2
poly 153 7 215 7 215 35 153 35 thin fill=cream
text 184 22.7 "called" center size=7.2
text 184 14.1 "function" center size=7.2
arrow 83 27 153 27 navy
text 118 30 "data" center size=6.6
arrow 153 15 83 15 navy
text 118 7.5 "result" center size=6.6
text 343 43 "4. No arguments, but a return value" center bold size=7.4
poly 246 7 308 7 308 35 246 35 thin fill=blue
text 277 22.7 "calling" center size=7.2
text 277 14.1 "function" center size=7.2
poly 378 7 440 7 440 35 378 35 thin fill=cream
text 409 22.7 "called" center size=7.2
text 409 14.1 "function" center size=7.2
line 308 27 378 27 hidden
text 343 30 "no data" center size=6.6
arrow 378 15 308 15 navy
text 343 7.5 "result" center size=6.6
:::

**1. No arguments and no return value**

The called function gets no data from the calling function, and the calling function gets nothing back. There is only a transfer of control. The function reads its own data and prints its own result.

```
#include <stdio.h>
void interest(void);

int main()
{
    interest();                          /* no data is passed */
    return 0;
}

void interest(void)
{
    float p, t, r;
    printf("Enter principal, time and rate: ");
    scanf("%f %f %f", &p, &t, &r);
    printf("Simple interest = %.2f\n", p * t * r / 100);
}
```

**Output**

```
Enter principal, time and rate: 5000 3 10
Simple interest = 1500.00
```

**2. Arguments but no return value**

The calling function reads the data, checks it and sends it to the called function. The called function finds the result and prints it. Data goes in **one direction** only.

```
#include <stdio.h>
void interest(float p, float t, float r);

int main()
{
    float p, t, r;
    printf("Enter principal, time and rate: ");
    scanf("%f %f %f", &p, &t, &r);
    interest(p, t, r);                   /* data is passed */
    return 0;
}

void interest(float p, float t, float r)
{
    printf("Simple interest = %.2f\n", p * t * r / 100);
}
```

**Output**

```
Enter principal, time and rate: 5000 3 10
Simple interest = 1500.00
```

Check: 5000 × 3 × 10/100 = **1500**.

## Functions that Return a Value :: Explain functions with arguments and return values, and functions with no arguments that return a value, with programs. [8 marks]

**1. Arguments with a return value**

There is **two-way** communication. The calling function sends the data, and the called function sends the result back. The function neither reads nor prints anything, so it can be used in any program. This is the most useful category.

**Program: factorial and nCr**

nCr = n!/(r!(n − r)!)

```
#include <stdio.h>
long fact(int n);

int main()
{
    int n, r;
    printf("Enter n and r: ");
    scanf("%d %d", &n, &r);
    printf("%dC%d = %ld\n", n, r, fact(n) / (fact(r) * fact(n - r)));
    return 0;
}

long fact(int n)
{
    long f = 1;
    int i;
    for (i = 2; i <= n; i++)
        f = f * i;
    return f;
}
```

**Output**

```
Enter n and r: 6 2
6C2 = 15
```

Check: 6!/(2! × 4!) = 720/(2 × 24) = **15**. The function is called three times.

**2. No arguments but a return value**

The function gets no data from the calling function, but it sends a value back. The library function `getchar()` is of this type.

```
#include <stdio.h>
int get_number(void);

int main()
{
    int m = get_number();
    printf("Square = %d\n", m * m);
    return 0;
}

int get_number(void)             /* reads until the number is positive */
{
    int n;
    do
    {
        printf("Enter a positive number: ");
        scanf("%d", &n);
    } while (n <= 0);
    return n;
}
```

**Output**

```
Enter a positive number: -4
Enter a positive number: 8
Square = 64
```

## Nesting of Functions :: What is nesting of functions? Write a program that uses nested function calls to find the ratio a/(b − c). [8 marks]

C allows a function to call another function, which may call a third one, and so on. This is called **nesting of functions**. The language sets no fixed limit to the depth. When a function ends, control goes back to the function that called it, not directly to `main()`.

(One function **cannot be defined** inside another function in standard C. Only the calls are nested.)

:::fig Nested function calls
type: draw
size: 460 49
poly 20 8 100 8 100 42 20 42 thin fill=blue
text 60 22.1 "main()" center bold size=8
poly 190 8 270 8 270 42 190 42 thin fill=cream
text 230 22.1 "ratio()" center bold size=8
poly 360 8 440 8 440 42 360 42 thin fill=green
text 400 22.1 "difference()" center bold size=8
arrow 100 33 190 33 navy
text 145 37 "ratio(20, 9, 5)" center size=7
arrow 190 17 100 17 navy
text 145 7 "returns 5.00" center size=7
arrow 270 33 360 33 navy
text 315 37 "difference(9, 5)" center size=7
arrow 360 17 270 17 navy
text 315 7 "returns 1" center size=7
:::

**Program**

The function `ratio` finds a/(b − c). Before dividing, it calls the function `difference` to make sure that b − c is not zero.

```
#include <stdio.h>
float ratio(int x, int y, int z);
int difference(int p, int q);

int main()
{
    int a, b, c;
    printf("Enter a, b and c: ");
    scanf("%d %d %d", &a, &b, &c);
    printf("Ratio = %.2f\n", ratio(a, b, c));      /* main calls ratio */
    return 0;
}

float ratio(int x, int y, int z)
{
    if (difference(y, z))                          /* ratio calls difference */
        return (float)x / (y - z);
    else
        return 0.0;
}

int difference(int p, int q)
{
    if (p != q)
        return 1;                                  /* true: not equal */
    else
        return 0;
}
```

**Output**

```
Enter a, b and c: 20 9 5
Ratio = 5.00
```

**Working:** main calls ratio(20, 9, 5). Then ratio calls difference(9, 5), which returns 1. So ratio finds 20/(9 − 5) = 20/4 and returns **5.00** to main.

**Nested calls in one expression:** `p = mul(mul(5, 2), 6);` is also allowed. The inner call is made first and gives 10. The outer call then gives 60.

## GCD and LCM using a Function :: Write a modular C program to find the GCD and LCM of two numbers. Trace it for 48 and 36. [8 marks]

- The **GCD** (greatest common divisor) is the largest number that divides both numbers.
- The **LCM** (least common multiple) is the smallest number that both numbers divide.
- They are related by **GCD × LCM = m × n**.

**Euclid's method:** divide m by n and find the remainder r. Then replace m by n and n by r. Repeat until the remainder is zero. The last divisor is the GCD.

```
#include <stdio.h>
int gcd(int m, int n);
int lcm(int m, int n);

int main()
{
    int m, n;
    printf("Enter two numbers: ");
    scanf("%d %d", &m, &n);
    printf("GCD = %d\n", gcd(m, n));
    printf("LCM = %d\n", lcm(m, n));
    return 0;
}

int gcd(int m, int n)
{
    int r;
    while (n != 0)
    {
        r = m % n;
        m = n;
        n = r;
    }
    return m;
}

int lcm(int m, int n)
{
    return m / gcd(m, n) * n;            /* a function calls another function */
}
```

**Output**

```
Enter two numbers: 48 36
GCD = 12
LCM = 144
```

**Trace of gcd(48, 36)**

| Step | m | n | r = m % n |
|---|---|---|---|
| 1 | 48 | 36 | 12 |
| 2 | 36 | 12 | 0 |
| 3 | 12 | 0 | Loop ends |

GCD = **12** and LCM = 48/12 × 36 = **144**. Check: 12 × 144 = 1728 = 48 × 36.

The program is **modular**: each task has its own function, and `lcm` uses `gcd` instead of repeating its code. Dividing before multiplying keeps the value small and avoids overflow.

# Module 5: Structures and Pointers

## Structures: Definition, Declaration and Access :: What is a structure? How is it different from an array? Explain how a structure is defined, declared, initialized and accessed, with an example. [10 marks]

A **structure** is a user-defined data type that groups data items of **different types** under one name. Each item is called a **member** (field).

| Array | Structure |
|---|---|
| All the elements are of the same type | Members can be of different types |
| Derived data type | User-defined data type |
| Elements are reached by an index: `a[2]` | Members are reached by name: `s.marks` |
| It is only declared | It is first defined, and then variables are declared |

**Defining a structure**

```
struct tag_name
{
    data_type member1;
    data_type member2;
    ...
};                               /* the semicolon is necessary */
```

The definition only describes a **template**. It does not occupy any memory.

**Declaring structure variables**

```
struct student s1, s2;           /* after the definition */
```

Variables may also be declared together with the definition, between `}` and `;`.

:::fig Structure variable s1 of type struct student in memory
type: draw
size: 460 55
poly 78 16 142 16 142 38 78 38 thin fill=blue
text 110 24.1 "21" center size=8
poly 142 16 332 16 332 38 142 38 thin fill=cream
text 237 24.1 "Asha" center size=8
poly 332 16 396 16 396 38 332 38 thin fill=green
text 364 24.1 "88.5" center size=8
text 110 43 "roll" center bold size=7.4
text 237 43 "name" center bold size=7.4
text 364 43 "marks" center bold size=7.4
text 110 7 "4 bytes" center size=6.8
text 237 7 "20 bytes" center size=6.8
text 364 7 "4 bytes" center size=6.8
text 70 24 "s1" right bold size=7.6
:::

**Accessing the members**

The **dot operator** (`.`) links a variable with its member: `s1.roll = 21;` or `scanf("%f", &s1.marks);`.

**Initialization**

The values are given in braces, in the order of the members: `struct student s1 = {21, "Asha", 88.5};`. Members that are not given a value become zero.

```
#include <stdio.h>
struct student
{
    int roll;
    char name[20];
    float marks;
};

int main()
{
    struct student s1 = {21, "Asha", 88.5}, s2;
    printf("Enter roll number, name and marks: ");
    scanf("%d %s %f", &s2.roll, s2.name, &s2.marks);
    printf("%d %s %.1f\n", s1.roll, s1.name, s1.marks);
    printf("%d %s %.1f\n", s2.roll, s2.name, s2.marks);
    return 0;
}
```

**Output**

```
Enter roll number, name and marks: 34 Kiran 76.5
21 Asha 88.5
34 Kiran 76.5
```

## Copying and Comparing Structure Variables :: Explain how structure variables are copied and compared, with a program. Which operations are allowed on members? [8 marks]

**Copying**

Two variables of the **same structure type** can be copied with the assignment operator:

```
s2 = s1;                         /* all the members are copied */
```

Every member is copied, even an array member such as a name. (A normal array cannot be copied like this.)

**Comparing**

C does **not** allow `s1 == s2` or `s1 != s2`. Two structure variables are compared **member by member**. The compiler may leave unused bytes (**slack bytes**) between members, and these bytes have no fixed value. So a direct comparison would not be reliable.

- Numbers are compared with `==`.
- Strings are compared with `strcmp`.

**Operations on members**

A member can be used like any other variable of its type: `s1.marks = s1.marks + 5;`, `s1.roll++;`, `total = s1.marks + s2.marks;`.

**Program**

```
#include <stdio.h>
#include <string.h>
struct book
{
    char title[20];
    int pages;
    float price;
};

int main()
{
    struct book b1 = {"C Basics", 320, 250.0}, b2, b3 = {"C Basics", 280, 250.0};
    b2 = b1;                                          /* copy */
    printf("b2: %s %d %.2f\n", b2.title, b2.pages, b2.price);

    if (strcmp(b1.title, b2.title) == 0 && b1.pages == b2.pages && b1.price == b2.price)
        printf("b1 and b2 are the same\n");
    else
        printf("b1 and b2 are different\n");

    if (strcmp(b1.title, b3.title) == 0 && b1.pages == b3.pages && b1.price == b3.price)
        printf("b1 and b3 are the same\n");
    else
        printf("b1 and b3 are different\n");
    return 0;
}
```

**Output**

```
b2: C Basics 320 250.00
b1 and b2 are the same
b1 and b3 are different
```

b1 and b3 have the same title and price, but their pages differ, so they are different.

## Employee with the Higher Salary :: Write a program to declare a structure for employees and display the record of the employee with the higher salary among two employees. [8 marks]

**Design**

- A structure `employee` with the members id, name and salary.
- Two variables `e1` and `e2`, read from the keyboard.
- A third variable `high`, which gets a copy of the record with the higher salary.

**Algorithm**

1. Define the structure employee.
2. Read the records of e1 and e2.
3. If e1.salary is greater than or equal to e2.salary, copy e1 into high. Otherwise copy e2 into high.
4. Display the members of high.

**Program**

```
#include <stdio.h>
struct employee
{
    int id;
    char name[20];
    float salary;
};

int main()
{
    struct employee e1, e2, high;
    printf("Enter id, name and salary of employee 1: ");
    scanf("%d %s %f", &e1.id, e1.name, &e1.salary);
    printf("Enter id, name and salary of employee 2: ");
    scanf("%d %s %f", &e2.id, e2.name, &e2.salary);

    if (e1.salary >= e2.salary)
        high = e1;                       /* the whole record is copied */
    else
        high = e2;

    printf("\nEmployee with the higher salary\n");
    printf("Id     : %d\n", high.id);
    printf("Name   : %s\n", high.name);
    printf("Salary : %.2f\n", high.salary);
    return 0;
}
```

**Output**

```
Enter id, name and salary of employee 1: 101 Ravi 42000
Enter id, name and salary of employee 2: 102 Meena 56500

Employee with the higher salary
Id     : 102
Name   : Meena
Salary : 56500.00
```

**Working:** 42000 >= 56500 is false, so e2 is copied into high, and the record of Meena is displayed. If the two salaries are equal, the first record is displayed.

## Array of Structures :: What is an array of structures? Write a program to store the details of books in an array of structures and to check whether a book asked for by the user is available. [10 marks]

An array in which every element is a structure is called an **array of structures**. It is used to store the records of many persons or things of the same kind.

```
struct book
{
    char title[30], author[20];
    int copies;
};
struct book b[3];
```

`b[0]`, `b[1]` and `b[2]` are three structure variables. The members of the element i are `b[i].title`, `b[i].author` and `b[i].copies`.

:::fig The array of structures b as a table: one row for each book
type: draw
size: 460 83
text 150 71 "title" center bold size=7.4
text 260 71 "author" center bold size=7.4
text 350 71 "copies" center bold size=7.4
poly 95 47 205 47 205 67 95 67 thin fill=blue
text 150 54.4 "Programming" center size=7.2
poly 205 47 315 47 315 67 205 67 thin fill=cream
text 260 54.4 "Balagurusamy" center size=7.2
poly 315 47 385 47 385 67 315 67 thin fill=green
text 350 54.4 "4" center size=7.2
text 88 54.5 "b[0]" right bold size=7.4
poly 95 27 205 27 205 47 95 47 thin fill=blue
text 150 34.4 "Physics" center size=7.2
poly 205 27 315 27 315 47 205 47 thin fill=cream
text 260 34.4 "Avadhanulu" center size=7.2
poly 315 27 385 27 385 47 315 47 thin fill=green
text 350 34.4 "0" center size=7.2
text 88 34.5 "b[1]" right bold size=7.4
poly 95 7 205 7 205 27 95 27 thin fill=blue
text 150 14.4 "Drawing" center size=7.2
poly 205 7 315 7 315 27 205 27 thin fill=cream
text 260 14.4 "Bhatt" center size=7.2
poly 315 7 385 7 385 27 315 27 thin fill=green
text 350 14.4 "2" center size=7.2
text 88 14.5 "b[2]" right bold size=7.4
:::

**Program**

```
#include <stdio.h>
#include <string.h>
struct book
{
    char title[30], author[20];
    int copies;
};

int main()
{
    struct book b[50];
    char key[30];
    int n, i, found = 0;
    printf("Number of books: ");
    scanf("%d", &n);
    for (i = 0; i < n; i++)
    {
        printf("Title, author and copies of book %d: ", i + 1);
        scanf("%s %s %d", b[i].title, b[i].author, &b[i].copies);
    }
    printf("Which title do you want? ");
    scanf("%s", key);
    for (i = 0; i < n; i++)
    {
        if (strcmp(b[i].title, key) == 0 && b[i].copies > 0)
        {
            found = 1;
            printf("Available: %s by %s, %d copies\n", b[i].title, b[i].author, b[i].copies);
            break;
        }
    }
    if (!found)
        printf("%s is not available\n", key);
    return 0;
}
```

**Output**

```
Number of books: 3
Title, author and copies of book 1: Programming Balagurusamy 4
Title, author and copies of book 2: Physics Avadhanulu 0
Title, author and copies of book 3: Drawing Bhatt 2
Which title do you want? Drawing
Available: Drawing by Bhatt, 2 copies
```

It is a **linear search** on the member title. If the user asks for Physics, the result is "Physics is not available", because no copy is left.

## Arrays within Structures :: Explain arrays within structures. Write a program to find the total marks of each student in three subjects. [8 marks]

A structure can have an **array as a member**. A character array for a name is the simplest case. An array of numbers can be a member too.

```
struct marks
{
    char name[20];
    int sub[3];                  /* array inside the structure */
    int total;
};
struct marks s[2];
```

- `s[0].sub[2]` is the mark of the **first student** in the **third subject**.
- The subscript after the variable selects the student. The subscript after the member selects the subject.

**Program**

```
#include <stdio.h>
struct marks
{
    char name[20];
    int sub[3];
    int total;
};

int main()
{
    struct marks s[2];
    int i, j;
    for (i = 0; i < 2; i++)
    {
        printf("Name and three marks of student %d: ", i + 1);
        scanf("%s", s[i].name);
        s[i].total = 0;
        for (j = 0; j < 3; j++)
        {
            scanf("%d", &s[i].sub[j]);
            s[i].total = s[i].total + s[i].sub[j];
        }
    }
    printf("\n%-10s %5s %8s\n", "Name", "Total", "Average");
    for (i = 0; i < 2; i++)
        printf("%-10s %5d %8.2f\n", s[i].name, s[i].total, s[i].total / 3.0);
    return 0;
}
```

**Output**

```
Name and three marks of student 1: Asha 78 85 92
Name and three marks of student 2: Kiran 66 71 59

Name       Total  Average
Asha         255    85.00
Kiran        196    65.33
```

Check: 78 + 85 + 92 = **255** and 66 + 71 + 59 = **196**.

## Pointers :: What is a pointer? Explain how a pointer is declared, initialized and used to access a variable. List the advantages of pointers. [10 marks]

A **pointer** is a variable that stores the **memory address** of another variable.

Every variable is stored in some memory location, and each location has an address. In the figure the variable `stock` has the value 85 and the address 6420. The pointer `p` has the value 6420, so `p` **points to** `stock`.

:::fig The pointer p holds the address of stock
type: draw
size: 460 54
text 130 42 "p" center bold size=7.6
poly 95 16 165 16 165 36 95 36 thin fill=cream
text 130 23.1 "6420" center size=8
text 130 7 "address 6880" center italic size=6.8
arrow 165 26 289 26 navy
text 228 31 "points to" center size=7
text 325 42 "stock" center bold size=7.6
poly 290 16 360 16 360 36 290 36 thin fill=blue
text 325 23.1 "85" center size=8
text 325 7 "address 6420" center italic size=6.8
:::

**Accessing the address of a variable**

The **address operator** `&` gives the address: `p = &stock;`. It can be used only with a variable or an array element, not with a constant or an expression.

**Declaring a pointer**

```
data_type *pointer_name;
int *p;                          /* p can point to an int */
float *x;                        /* x can point to a float */
```

The `\*` tells that the variable is a pointer. The data type is the type of the variable it points to.

**Initializing a pointer**

```
int stock = 85;
int *p;
p = &stock;                   /* or: int *p = &stock; */
```

- The types must agree: an `int` pointer must be given the address of an `int` variable.
- A pointer that is not initialized has an unknown address and must not be used. `p = NULL;` makes it point to nothing.

**Accessing a variable through its pointer**

The **indirection operator** `\*` gives the value stored at the address: `n = \*p;` is the same as `n = stock;`. Similarly `\*p = 200;` changes stock to 200.

```
#include <stdio.h>

int main()
{
    int stock = 85, n;
    int *p = &stock;
    n = *p;                                  /* value at the address in p */
    printf("n = %d\n", n);
    *p = 200;                                /* changes stock */
    printf("stock = %d\n", stock);
    if (p == &stock)
        printf("p holds the address of stock\n");
    return 0;
}
```

**Output**

```
n = 85
stock = 200
p holds the address of stock
```

An address is printed with the format `%p`. It may be different each time the program is run.

**Advantages of pointers**

- A function can return more than one value and can change the variables of the calling function.
- Arrays and strings are handled more efficiently.
- Memory can be allocated while the program is running (dynamic memory).
- They are needed for linked lists, trees and other data structures.
- They reduce the length and the execution time of a program.

## Adding and Exchanging Numbers with Pointers :: Write a program to add two numbers using pointers. Explain call by reference with a program to exchange two numbers. [8 marks]

**Program: addition using pointers**

```
#include <stdio.h>

int main()
{
    int a, b, sum;
    int *p = &a, *q = &b;                /* p points to a, q points to b */
    printf("Enter two numbers: ");
    scanf("%d %d", p, q);                /* p and q are already addresses */
    sum = *p + *q;
    printf("Sum = %d\n", sum);
    return 0;
}
```

**Output**

```
Enter two numbers: 25 17
Sum = 42
```

`\*p` is the value of a and `\*q` is the value of b, so `\*p + \*q` is a + b.

**Call by reference**

When the **addresses** of the variables are passed to a function, the formal parameters must be pointers. The function then works on the original variables, not on copies. So the changes remain after the function ends.

:::fig Call by reference: x and y point to a and b, so the originals are exchanged
type: draw
size: 460 119
text 114 107 "Before the exchange" center bold size=7.8
text 60 89 "a" center bold size=7.6
poly 25 63 95 63 95 83 25 83 thin fill=blue
text 60 70.1 "25" center size=8
text 168 89 "b" center bold size=7.6
poly 133 63 203 63 203 83 133 83 thin fill=green
text 168 70.1 "17" center size=8
poly 25 16 95 16 95 34 25 34 thin fill=cream
text 60 22.4 "address of a" center size=7.2
poly 133 16 203 16 203 34 133 34 thin fill=cream
text 168 22.4 "address of b" center size=7.2
text 60 7 "x" center bold size=7.6
text 168 7 "y" center bold size=7.6
arrow 60 34 60 62.5 navy
arrow 168 34 168 62.5 navy
text 346 107 "After the exchange" center bold size=7.8
text 292 89 "a" center bold size=7.6
poly 257 63 327 63 327 83 257 83 thin fill=blue
text 292 70.1 "17" center size=8
text 400 89 "b" center bold size=7.6
poly 365 63 435 63 435 83 365 83 thin fill=green
text 400 70.1 "25" center size=8
poly 257 16 327 16 327 34 257 34 thin fill=cream
text 292 22.4 "address of a" center size=7.2
poly 365 16 435 16 435 34 365 34 thin fill=cream
text 400 22.4 "address of b" center size=7.2
text 292 7 "x" center bold size=7.6
text 400 7 "y" center bold size=7.6
arrow 292 34 292 62.5 navy
arrow 400 34 400 62.5 navy
:::

```
#include <stdio.h>
void exchange(int *x, int *y);

int main()
{
    int a, b;
    printf("Enter a and b: ");
    scanf("%d %d", &a, &b);
    exchange(&a, &b);                    /* addresses are passed */
    printf("After exchange: a = %d, b = %d\n", a, b);
    return 0;
}

void exchange(int *x, int *y)
{
    int temp;
    temp = *x;                           /* temp = a */
    *x = *y;                             /* a = b    */
    *y = temp;                           /* b = temp */
}
```

**Output**

```
Enter a and b: 25 17
After exchange: a = 17, b = 25
```

| Call by value | Call by reference |
|---|---|
| Values are passed | Addresses are passed |
| The function works on copies | The function works on the original variables |
| Actual parameters do not change | Actual parameters can change |
| `exchange(a, b)` has no effect in main | `exchange(&a, &b)` exchanges a and b |

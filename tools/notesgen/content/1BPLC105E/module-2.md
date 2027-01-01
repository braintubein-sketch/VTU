---
code: 1BPLC105E
subject: Introduction to C Programming
scheme: VTU 2025 Scheme
module: 2
title: Operators, Decision Making, Branching and Looping
syllabus: Operators: arithmetic, relational, logical, assignment, increment and decrement, conditional operators, precedence of arithmetic operators. Decision making: simple if, if-else, nesting of if-else, else-if ladder, switch statement, ?: operator, goto statement. Looping: while, do, for, jumps in loops. (Text: E. Balagurusamy, Programming in ANSI C)
---

# 2.1 Operators in C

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

## 2.1.1 Arithmetic operators

- **Integer arithmetic:** both operands are integers, and the result is an integer. `17 / 5` is 3.
- **Real arithmetic:** both operands are real numbers. `17.0 / 5.0` is 3.4.
- **Mixed arithmetic:** one operand is real, so the result is real. `17 / 5.0` is 3.4.
- The sign of the remainder is the sign of the **first** operand: `-17 % 5` is −2 and `17 % -5` is 2.
- `%` cannot be used with float or double.

:::note Example 1 (Change seconds into hours, minutes and seconds)
```
#include <stdio.h>

int main()
{
    int total, h, m, s;
    printf("Enter the time in seconds: ");
    scanf("%d", &total);
    h = total / 3600;             /* whole hours */
    m = total % 3600 / 60;        /* whole minutes in the rest */
    s = total % 60;               /* seconds left */
    printf("%d h %d min %d s\n", h, m, s);
    return 0;
}
```

**Output**

```
Enter the time in seconds: 7384
2 h 3 min 4 s
```

Check: 2 × 3600 + 3 × 60 + 4 = 7200 + 180 + 4 = **7384**.
:::

## 2.1.2 Relational and logical operators

The result of a relational or a logical expression is 1 (true) or 0 (false). C takes **every value except 0** as true.

| a | b | `a && b` | `a \|\| b` | `!a` |
|---|---|---|---|---|
| True | True | 1 | 1 | 0 |
| True | False | 0 | 1 | 0 |
| False | True | 0 | 1 | 1 |
| False | False | 0 | 0 | 1 |

**Short-circuit evaluation:** the right side is looked at only when it is needed. In `b != 0 && a / b > 2`, if b is 0 the first part is false, so the division is not done and there is no error.

A test such as 10 ≤ x ≤ 20 must be written as `x >= 10 && x <= 20`.

## 2.1.3 Assignment, increment and decrement

| Short form | Same as | Result for x = 10 |
|---|---|---|
| `x += 5;` | `x = x + 5;` | 15 |
| `x -= 5;` | `x = x - 5;` | 5 |
| `x \*= 3;` | `x = x \* 3;` | 30 |
| `x /= 4;` | `x = x / 4;` | 2 |
| `x %= 4;` | `x = x % 4;` | 2 |

| Statement, with m = 5 | y | m after it | Kind |
|---|---|---|---|
| `y = ++m;` | 6 | 6 | Prefix: change, then use |
| `y = m++;` | 5 | 6 | Postfix: use, then change |
| `y = --m;` | 4 | 4 | Prefix |
| `y = m--;` | 5 | 4 | Postfix |

Do not use `++` or `--` twice on the same variable in one expression, as in `y = m++ + ++m;`. The language does not fix its value.

# 2.2 Precedence of Operators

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

## 2.2.1 Type conversion in expressions

When an operator has operands of different types, the compiler changes the lower type into the higher type. This is **implicit** conversion. The order is char, int, float, double.

The programmer can also ask for a change of type. This is **explicit** conversion, or a **cast**: `(type) expression`.

| Expression | Value | Reason |
|---|---|---|
| `7 / 2` | 3 | Integer division |
| `7 / 2.0` | 3.5 | 7 is changed into 7.0 |
| `(float)7 / 2` | 3.5 | The cast is done before the division |
| `(float)(7 / 2)` | 3.0 | The division is done first |
| `7 / 2 \* 2` | 6 | From left to right: 3 × 2 |
| `(int)7.8 + 1` | 8 | 7.8 becomes 7 |

**Algebraic expressions in C**

| Algebra | In C |
|---|---|
| ab/c | `a \* b / c` |
| (a + b)(a − b) | `(a + b) \* (a - b)` |
| 3x² + 2x + 1 | `3 \* x \* x + 2 \* x + 1` |
| (x + y)/(x − y) | `(x + y) / (x - y)` |
| √(b² − 4ac) | `sqrt(b \* b - 4 \* a \* c)` |
| xⁿ | `pow(x, n)` |

The functions `sqrt`, `pow`, `fabs`, `sin`, `cos`, `exp` and `log` need the header file `math.h`.

# 2.3 Decision Making with the if Statement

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

**Lab program 5: senior citizen (60 years and above)**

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

Check: 64 ≥ 60 is true, and the gender is not M, so the else part of the inner if is executed.

:::note Example 2 (Leap year)
A year is a leap year if it can be divided by 4 but not by 100, or if it can be divided by 400.

```
#include <stdio.h>

int main()
{
    int year;
    printf("Enter the year: ");
    scanf("%d", &year);
    if ((year % 4 == 0 && year % 100 != 0) || year % 400 == 0)
        printf("%d is a leap year\n", year);
    else
        printf("%d is not a leap year\n", year);
    return 0;
}
```

**Output**

```
Enter the year: 2028
2028 is a leap year
```

2000 is a leap year, because it can be divided by 400. 2100 is not, because it can be divided by 100 but not by 400.
:::

:::note Example 3 (Electricity bill with an else-if ladder)
The first 100 units cost Rs 4 each, the next 100 cost Rs 6 each, and the units above 200 cost Rs 8 each.

```
#include <stdio.h>

int main()
{
    int units;
    float bill;
    printf("Units used: ");
    scanf("%d", &units);
    if (units <= 100)
        bill = units * 4.0;
    else if (units <= 200)
        bill = 400 + (units - 100) * 6.0;
    else
        bill = 1000 + (units - 200) * 8.0;
    printf("Bill = Rs %.2f\n", bill);
    return 0;
}
```

**Output**

```
Units used: 230
Bill = Rs 1240.00
```

Check: 100 × 4 + 100 × 6 + 30 × 8 = 400 + 600 + 240 = **1240**.
:::

# 2.4 Roots of a Quadratic Equation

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

**Lab program 2: roots of a quadratic equation**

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

# 2.5 The switch Statement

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

:::note Example 4 (Many cases with the same block)
Several case labels can share one block. This is a good use of fall-through.

```
#include <stdio.h>

int main()
{
    char ch;
    printf("Enter a letter: ");
    scanf("%c", &ch);
    switch (ch)
    {
        case 'a': case 'A':
        case 'e': case 'E':
        case 'i': case 'I':
        case 'o': case 'O':
        case 'u': case 'U':
            printf("%c is a vowel\n", ch);
            break;
        default:
            printf("%c is not a vowel\n", ch);
    }
    return 0;
}
```

**Output**

```
Enter a letter: e
e is a vowel
```
:::

| Point | else-if ladder | switch |
|---|---|---|
| Tests | Any condition: `x > 10 && y < 5` | Only equality with constants |
| Type | Any type | Integer or character only |
| Order | Conditions are tested one by one | Control jumps to the matching case |
| break | Not needed | Needed after each block |
| Best use | Ranges of values | Menus and codes |

# 2.6 The ?: Operator

The conditional operator is a short form of a two-way decision.

```
if (a > b)
    large = a;
else
    large = b;

large = (a > b) ? a : b;       /* the same in one line */
```

:::note Example 5 (Largest of three numbers with the ?: operator)
```
#include <stdio.h>

int main()
{
    int a, b, c, large;
    printf("Enter three numbers: ");
    scanf("%d %d %d", &a, &b, &c);
    large = (a > b) ? a : b;
    large = (c > large) ? c : large;
    printf("Largest = %d\n", large);
    return 0;
}
```

**Output**

```
Enter three numbers: 23 57 41
Largest = 57
```
:::

# 2.7 Loops: while, do-while and for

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

**Lab program 12: sum of the digits**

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

**Trace for n = 4725**

| Repetition | digit = n % 10 | sum | n = n / 10 |
|---|---|---|---|
| 1 | 5 | 5 | 472 |
| 2 | 2 | 7 | 47 |
| 3 | 7 | 14 | 4 |
| 4 | 4 | 18 | 0: the loop ends |

:::note Example 6 (Reverse of a number and palindrome)
A number is a palindrome if it is equal to its reverse.

```
#include <stdio.h>

int main()
{
    int n, old, rev = 0;
    printf("Enter a number: ");
    scanf("%d", &n);
    old = n;                        /* n will be changed by the loop */
    do
    {
        rev = rev * 10 + n % 10;    /* put the last digit at the end of rev */
        n = n / 10;
    } while (n > 0);
    printf("Reverse = %d\n", rev);
    if (rev == old)
        printf("%d is a palindrome\n", old);
    else
        printf("%d is not a palindrome\n", old);
    return 0;
}
```

**Output**

```
Enter a number: 2772
Reverse = 2772
2772 is a palindrome
```
:::

## 2.7.1 More about the for loop

| Loop | Effect |
|---|---|
| `for (i = 10; i > 0; i -= 2)` | i is 10, 8, 6, 4, 2 |
| `for (i = 0, j = 5; i < j; i++, j--)` | Two variables: (0, 5), (1, 4), (2, 3) |
| `for ( ; n > 0; n = n / 10)` | The first part is empty, because n already has a value |
| `for ( ; ; )` | No test: an infinite loop. It needs a `break` |
| `for (i = 0; i < 5; i++);` | The semicolon makes the body empty. It is usually a mistake |

:::note Example 7 (Fibonacci numbers)
The first two numbers are 0 and 1. Every other number is the sum of the two numbers before it.

```
#include <stdio.h>

int main()
{
    int n, i, a = 0, b = 1, next;
    printf("How many numbers? ");
    scanf("%d", &n);
    for (i = 1; i <= n; i++)
    {
        printf("%d ", a);
        next = a + b;
        a = b;
        b = next;
    }
    printf("\n");
    return 0;
}
```

**Output**

```
How many numbers? 10
0 1 1 2 3 5 8 13 21 34 
```
:::

## 2.7.2 Nested loops

A loop can have another loop in its body. For **every** repetition of the outer loop, the inner loop runs from its beginning to its end. If the outer loop runs m times and the inner loop n times, the inner body is executed m × n times.

:::note Example 8 (Multiplication table with nested loops)
```
#include <stdio.h>

int main()
{
    int i, j;
    for (i = 1; i <= 4; i++)            /* rows */
    {
        for (j = 1; j <= 6; j++)        /* columns */
            printf("%4d", i * j);
        printf("\n");                   /* end of the row */
    }
    return 0;
}
```

**Output**

```
   1   2   3   4   5   6
   2   4   6   8  10  12
   3   6   9  12  15  18
   4   8  12  16  20  24
```

The inner body is executed 4 × 6 = **24** times.
:::

# 2.8 Jumps in Loops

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

## 2.8.1 The goto statement

:::fig Forward and backward jumps with goto
type: draw
size: 460 97.4
text 110 85.4 "Forward jump" center bold size=7.8
poly 48 59 172 59 172 77 48 77 thin fill=blue
text 110 65.4 "goto next;" center size=7.2
poly 48 33 172 33 172 51 48 51 thin fill=grey
text 110 39.4 "statements (skipped)" center size=7.2
poly 48 7 172 7 172 25 48 25 thin fill=green
text 110 13.4 "next: statement;" center size=7.2
pline 172 68 196 68 196 16 navy
arrow 196 16 173 16 navy
text 330 85.4 "Backward jump" center bold size=7.8
poly 268 59 392 59 392 77 268 77 thin fill=green
text 330 65.4 "again: statement;" center size=7.2
poly 268 33 392 33 392 51 268 51 thin fill=cream
text 330 39.4 "statements (repeated)" center size=7.2
poly 268 7 392 7 392 25 268 25 thin fill=blue
text 330 13.4 "goto again;" center size=7.2
pline 392 16 416 16 416 68 navy
arrow 416 68 393 68 navy
:::

- In a **forward jump** the label is below the goto. The statements between them are skipped.
- In a **backward jump** the label is above the goto. The statements between them are repeated, so a loop is formed.

:::note Example 9 (A loop made with goto)
```
#include <stdio.h>

int main()
{
    int i = 1, sum = 0;
again:
    sum = sum + i * i;
    i++;
    if (i <= 5)
        goto again;                     /* backward jump */
    printf("Sum of the squares of 1 to 5 = %d\n", sum);
    return 0;
}
```

**Output**

```
Sum of the squares of 1 to 5 = 55
```

Check: 1 + 4 + 9 + 16 + 25 = **55**. The same work is done more clearly with a for loop.
:::

## 2.8.2 Prime number and Floyd's triangle

**Lab program 3: prime number**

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

**Lab program 6: Floyd's triangle (nested loops)**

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

Row i has i numbers, so the inner loop runs up to i. For 4 rows, 1 + 2 + 3 + 4 = **10** numbers are printed.

:::note Common mistakes in this module
- Writing `=` in place of `==` in a condition. `if (a = 5)` stores 5 in a and is always true.
- Writing a semicolon after `if (...)`, `for (...)` or `while (...)`.
- Leaving out `break` in a switch, so that the next case is also executed.
- Writing `10 <= x <= 20`. It must be `x >= 10 && x <= 20`.
- Forgetting to change the control variable in a while loop. The loop never ends.
- Leaving out the braces when the body has more than one statement.
:::

# 2.9 Practice (with answers)

:::panel
1. Find the value of `20 - 15 / 4 \* 2 + 9 % 4`. (**20 − 6 + 1 = 15**)
2. Find a and b after `a = 5; b = a++ + 3;`. (**a = 6, b = 8**)
3. What is the value of `(float)9 / 2`, and of `9 / 2`? (**4.5 and 4**)
4. What is the value of `5 > 3 && 2 > 4 \|\| !0`? (**1**)
5. How many times is the body of `for (i = 2; i <= 20; i += 3)` executed? (**7**)
6. What does `for (i = 1; i <= 5; i++) if (i % 2 == 0) continue; else printf("%d ", i);` print? (**1 3 5**)
7. Find the sum of the digits of 9081. (**18**)
8. Find the nature of the roots of x² − 6x + 9 = 0. (**Real and equal, 3 and 3**)
:::

# Quick Revision

:::panel
- **Integer division** drops the fraction; `%` gives the remainder.
- **Order:** brackets; `++ -- !`; `\* / %`; `+ -`; relational; `== !=`; `&&`; `\|\|`; `?:`; assignment.
- **Prefix** changes first and then uses; **postfix** uses first and then changes.
- An `else` belongs to the nearest `if` that has no else.
- **switch** works with integers and characters, and needs `break`.
- **while** and **for** test first; **do-while** runs at least once.
- **break** leaves the loop; **continue** goes to the next repetition; **goto** jumps to a label.
- **Quadratic:** d = b² − 4ac decides real and different, real and equal, or complex roots.
- **Prime test:** divide by 2, 3, … up to √n.
:::

# 2.10 Important Exam Questions

:::panel
1. Explain the types of operators in C with examples.
2. Explain the precedence and associativity of operators. Evaluate a given expression.
3. Explain the increment and decrement operators. What is the difference between prefix and postfix?
4. Explain the forms of the if statement with syntax, flowcharts and examples.
5. Explain the switch statement with syntax and a program.
6. Differentiate between the else-if ladder and the switch statement.
7. Explain the conditional operator. Write a program for the largest of three numbers using it.
8. Explain while, do-while and for loops with flowcharts, and compare them.
9. Differentiate between break and continue with a program.
10. Write a C program to find the roots of a quadratic equation.
11. Write a C program to check whether a number is prime.
12. Write a C program to find the sum of the digits of a number.
13. Write a C program to generate Floyd's triangle.
14. Write a C program to classify a person as a senior citizen, given the age and the gender.
:::

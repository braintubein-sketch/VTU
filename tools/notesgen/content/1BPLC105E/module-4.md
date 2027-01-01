---
code: 1BPLC105E
subject: Introduction to C Programming
scheme: VTU 2025 Scheme
module: 4
title: User-defined Functions
syllabus: Need for user-defined functions, a multi-function program, elements of user-defined functions, definition of functions, return values and their types, function calls, function declaration, no arguments and no return values, arguments but no return values, nesting of functions. (Text: E. Balagurusamy, Programming in ANSI C)
---

# 4.1 Need for User-defined Functions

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

| Point | Library function | User-defined function |
|---|---|---|
| Written by | The makers of the compiler | The programmer |
| Needs | A header file, such as `stdio.h` or `math.h` | A declaration and a definition in the program |
| Name | Fixed | Chosen by the programmer |
| Examples | `printf`, `sqrt`, `strlen` | `printline`, `area`, `gcd` |

# 4.2 Elements of a User-defined Function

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

## 4.2.1 Rules for functions

- The declaration, the call and the definition must agree in the name, the number of parameters, their order and their types.
- The names of the parameters may be left out of the declaration: `int mul(int, int);`.
- A function cannot be defined inside another function.
- The variables declared inside a function are **local**. They are created when the function is called and lost when it ends. Two functions can use the same variable name without any problem.
- Declarations are usually written above `main()`, so that every function can use them (**global prototypes**).

:::note Example 1 (Area and circumference of a circle with two functions)
```
#include <stdio.h>
#define PI 3.14159
float area(float r);
float circum(float r);

int main()
{
    float r;
    printf("Enter the radius: ");
    scanf("%f", &r);
    printf("Area          = %.2f\n", area(r));
    printf("Circumference = %.2f\n", circum(r));
    return 0;
}

float area(float r)
{
    return PI * r * r;
}

float circum(float r)
{
    return 2 * PI * r;
}
```

**Output**

```
Enter the radius: 7
Area          = 153.94
Circumference = 43.98
```

The name r is used in all the three functions, but these are three different variables.
:::

# 4.3 Return Values, Actual and Formal Parameters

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

:::fig Call by value: the function gets only a copy
type: draw
size: 460 89
poly 35 7 185 7 185 83 35 83 thin fill=blue
text 110 68.4 "main()" center bold size=7.8
poly 78 33 142 33 142 53 78 53 thin fill=white
text 110 40.1 "10" center size=8
text 72 37.9 "a" right bold size=7.6
text 110 16.4 "still 10 after the call" center size=6.8
poly 275 7 425 7 425 83 275 83 thin fill=cream
text 350 68.4 "change()" center bold size=7.8
poly 318 33 382 33 382 53 318 53 thin fill=white
text 350 40.1 "10" center size=8
text 312 37.9 "x" right bold size=7.6
text 350 16.4 "x = x + 5 makes the copy 15" center size=6.8
arrow 142 43 299 43 navy
text 228 47.4 "value is copied" center size=7
:::

:::note Example 2 (A function with more than one return)
```
#include <stdio.h>
int larger(int a, int b);
int cut(float x);

int main()
{
    printf("%d\n", larger(18, 25));
    printf("%d\n", larger(larger(7, 31), 12));
    printf("%d\n", cut(9.87));
    return 0;
}

int larger(int a, int b)
{
    if (a > b)
        return a;
    return b;                   /* reached only when a > b is false */
}

int cut(float x)
{
    return x;                   /* changed into int: the fraction is lost */
}
```

**Output**

```
25
31
9
```

In the second line, the inner call gives 31, and then `larger(31, 12)` gives 31.
:::

## 4.3.1 Ways of calling a function

| Call | How the value is used |
|---|---|
| `p = mul(10, 5);` | Stored in a variable |
| `printf("%d", mul(a, b));` | Given to another function |
| `if (mul(a, b) > 100)` | Used in a condition |
| `y = mul(a, b) + 20;` | Used in an expression |
| `printline();` | A void function: the call is a statement by itself |

`mul(a, b) = 15;` is wrong, because a function call cannot be on the left of an assignment. `y = printline();` is also wrong, because a void function returns nothing.

# 4.4 Functions with No Return Value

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

:::note Example 3 (A void function that prints a pattern)
```
#include <stdio.h>
void row(int n, char ch);

int main()
{
    int i;
    for (i = 1; i <= 4; i++)
        row(i, '*');
    row(4, '=');
    return 0;
}

void row(int n, char ch)            /* prints ch n times */
{
    int i;
    for (i = 1; i <= n; i++)
        printf("%c ", ch);
    printf("\n");
}
```

**Output**

```
* 
* * 
* * * 
* * * * 
= = = = 
```

The variable i of `main()` and the variable i of `row()` are different, so the loop in main is not disturbed.
:::

# 4.5 Functions that Return a Value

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

:::note Example 4 (Prime numbers in a range)
The function answers one question only: is n a prime number? It returns 1 for yes and 0 for no.

```
#include <stdio.h>
int is_prime(int n);

int main()
{
    int a, b, i, count = 0;
    printf("Enter the two limits: ");
    scanf("%d %d", &a, &b);
    for (i = a; i <= b; i++)
        if (is_prime(i))
        {
            printf("%d ", i);
            count++;
        }
    printf("\nCount = %d\n", count);
    return 0;
}

int is_prime(int n)
{
    int i;
    if (n < 2)
        return 0;
    for (i = 2; i * i <= n; i++)
        if (n % i == 0)
            return 0;               /* a divisor is found */
    return 1;
}
```

**Output**

```
Enter the two limits: 10 40
11 13 17 19 23 29 31 37 
Count = 8
```
:::

:::note Example 5 (Power of a number)
```
#include <stdio.h>
double power(float x, int n);

int main()
{
    float x;
    int n;
    printf("Enter x and n: ");
    scanf("%f %d", &x, &n);
    printf("%.2f to the power %d = %.4f\n", x, n, power(x, n));
    printf("%.2f to the power %d = %.4f\n", x, -2, power(x, -2));
    return 0;
}

double power(float x, int n)
{
    double p = 1;
    int i, k = n < 0 ? -n : n;
    for (i = 1; i <= k; i++)
        p = p * x;
    return n < 0 ? 1 / p : p;       /* x to the power -n is 1 / (x to the power n) */
}
```

**Output**

```
Enter x and n: 2 10
2.00 to the power 10 = 1024.0000
2.00 to the power -2 = 0.2500
```

Check: 2^{10} = **1024** and 2^{−2} = 1/4 = **0.25**.
:::

# 4.6 Nesting of Functions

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

:::note Example 6 (Strong number with nested functions)
A number is a strong number if the sum of the factorials of its digits is equal to the number.

```
#include <stdio.h>
int fact(int n);
int digit_sum(int n);

int main()
{
    int n;
    printf("Enter a number: ");
    scanf("%d", &n);
    if (digit_sum(n) == n)
        printf("%d is a strong number\n", n);
    else
        printf("%d is not a strong number\n", n);
    return 0;
}

int digit_sum(int n)                /* sum of the factorials of the digits */
{
    int s = 0;
    for ( ; n > 0; n = n / 10)
        s = s + fact(n % 10);       /* calls the function fact */
    return s;
}

int fact(int n)
{
    int i, f = 1;
    for (i = 2; i <= n; i++)
        f = f * i;
    return f;
}
```

**Output**

```
Enter a number: 145
145 is a strong number
```

Check: 1! + 4! + 5! = 1 + 24 + 120 = **145**.
:::

# 4.7 A Modular Program: GCD and LCM

**Lab program 9: GCD and LCM of two numbers**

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

:::fig The function lcm calls the function gcd
type: draw
size: 460 51
poly 20 10.6 100 10.6 100 44.6 20 44.6 thin fill=blue
text 60 24.7 "main()" center bold size=8
poly 190 10.6 270 10.6 270 44.6 190 44.6 thin fill=cream
text 230 24.7 "lcm()" center bold size=8
poly 360 10.6 440 10.6 440 44.6 360 44.6 thin fill=green
text 400 24.7 "gcd()" center bold size=8
arrow 100 35.6 190 35.6 navy
text 145 39 "lcm(48, 36)" center size=7
arrow 190 19.6 100 19.6 navy
text 145 7 "returns 144" center size=7
arrow 270 35.6 360 35.6 navy
text 315 39 "gcd(48, 36)" center size=7
arrow 360 19.6 270 19.6 navy
text 315 7 "returns 12" center size=7
:::

:::note Common mistakes in this module
- Writing a semicolon after the header in the function definition.
- Leaving out the semicolon at the end of the declaration.
- Leaving out the type of a parameter: `int mul(int m, n)` is wrong.
- Passing the parameters in the wrong order, or passing too few.
- Expecting a called function to change the variables of `main()`. Only copies are passed.
- Declaring a formal parameter again as a local variable.
- Using the value of a void function.
- Forgetting to return a value in a function that is not void.
:::

# 4.8 Practice (with answers)

:::panel
1. A function has the header `int f(float x)` and ends with `return x / 2;`. What does `f(7)` return? (**3**)
2. What does `mul(mul(2, 3), mul(1, 4))` give if `mul` returns the product? (**24**)
3. Find the GCD and the LCM of 54 and 24. (**6 and 216**)
4. Find the number of times the loop of `gcd(54, 24)` runs. (**2**)
5. How many times is `fact` called to find nCr with the formula? (**3**)
6. Write the prototype of a function `avg` that gets two integers and returns a real number. (**`float avg(int a, int b);`**)
7. Is 123 a strong number? (**No: 1 + 2 + 6 = 9**)
:::

# Quick Revision

:::panel
- **Function:** a block of code with a name that does one task.
- **Elements:** declaration (with a semicolon), call, definition (no semicolon after the header).
- **Actual parameters** are in the call; **formal parameters** are in the definition.
- **Call by value:** copies are passed, so the originals do not change.
- **return** sends back one value and ends the function.
- **Categories:** no arguments and no value; arguments but no value; arguments and a value; no arguments but a value.
- **Nesting:** a function calls another function. A function cannot be defined inside another function.
- **GCD × LCM** = product of the two numbers.
:::

# 4.9 Important Exam Questions

:::panel
1. What is a user-defined function? Explain the need for user-defined functions.
2. Explain a multi-function program with the flow of control.
3. Explain the elements of a user-defined function with an example.
4. Explain the general form of a function definition.
5. Explain the return statement and the types of return values.
6. Differentiate between actual and formal parameters.
7. What is call by value? Explain with a program.
8. Explain functions with no arguments and no return values with a program.
9. Explain functions with arguments but no return values with a program.
10. Explain functions with arguments and return values with a program.
11. What is nesting of functions? Explain with a program.
12. Write a modular C program to find the GCD and the LCM of two numbers.
:::

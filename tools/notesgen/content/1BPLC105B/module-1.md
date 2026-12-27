---
code: 1BPLC105B
subject: Python Programming
scheme: VTU 2025 Scheme
module: 1
title: Program Basics, Variables, Iteration and Functions
syllabus: The way of the program: the Python programming language, what is a program, debugging, syntax, runtime and semantic errors, experimental debugging. Variables, expressions and statements: values and data types, variables, names and keywords, statements, evaluating expressions, operators and operands, type converter functions, order of operations, operations on strings, input, composition, the modulus operator. Iteration: assignment, updating variables, for loop, while statement, the Collatz sequence, tables, two-dimensional tables, break, continue, paired data, nested loops for nested data. Functions with arguments and return values. (Text: Wentworth, Elkner, Downey and Meyers, chapters 1.1 to 1.7, 2.1 to 2.12, 3.3, 4.4, 4.5)
---

# 1.1 The Way of the Program

## 1.1.1 The Python programming language

Python is a **high-level**, **interpreted**, **general-purpose** programming language created by **Guido van Rossum** (first released in 1991). Other high-level languages are C, C++, Java and PHP.

| Point | High-level language | Low-level language |
|---|---|---|
| Form | Close to English and mathematics | Machine or assembly language |
| Writing and reading | Quick to write, short, easy to read | Slow to write, long, hard to read |
| Portability | Runs on different kinds of computers | Runs on one kind of processor only |
| Execution | Must first be translated (interpreter or compiler) | Machine code runs directly |

:::fig How Python runs a program
type: flow
Source code | text you type; prog.py | cream
Python interpreter | translates to byte code and executes it | blue
Output | result on the screen, or an error message | green
:::

There are two ways to use the interpreter:

- **Immediate (interactive) mode:** type an expression at the prompt `>>>` and Python shows the result at once. Useful for trying out small pieces of code.
- **Script mode:** write the program in a file whose name ends with `.py` and run the whole file. Results are shown only if the program prints them.

```
>>> 2 + 3
5
>>> print("Hello, VTU!")
Hello, VTU!
```

**Features of Python:** simple syntax, free and open source, portable, dynamically typed, object-oriented, with a large **standard library** and many third-party packages (NumPy, pandas, Django).

## 1.1.2 What is a program?

A **program** is a **sequence of instructions that specifies how to perform a computation**. The computation may be mathematical (solving equations) or symbolic (searching and replacing text). A few basic instructions appear in almost every language:

:::fig Basic instructions found in every program
type: cards
cols: 5
Input | get data from the keyboard, a file or a device | cream
Output | show data on the screen or send it to a file | blue
Math | basic operations such as addition | green
Conditional execution | check a condition; run the right statements | lav
Repetition | do an action again and again, with some change | pink
:::

Programming is the process of **breaking a large, complex task into smaller and smaller subtasks** until each subtask is simple enough for one of these basic instructions.

## 1.1.3 What is debugging?

Programming errors are called **bugs**, and tracking them down and correcting them is **debugging**. Three kinds of errors can occur:

| Error | When it is found | Meaning | Example |
|---|---|---|---|
| Syntax error | Before the program runs | The rules about the structure of a program are broken; nothing is executed | `print("Hi"` (bracket missing) |
| Runtime error (exception) | While the program is running | Something exceptional and bad happens; the program stops there | `10 / 0`, using an undefined name |
| Semantic error | Never reported by Python | The program runs, but does the wrong thing: its meaning is wrong | `a + b / 2` for an average |

:::note Example 1 (find and correct the three errors)
A program must print the average of 10 and 20 (that is, 15).
| Version | What happens | Type of error |
|---|---|---|
| `print((10 + 20) / 2` | SyntaxError: '(' was never closed | Syntax |
| `print((10 + x) / 2)` | NameError: name 'x' is not defined | Runtime |
| `print(10 + 20 / 2)` | Prints 20.0, not 15.0 | Semantic |
| `print((10 + 20) / 2)` | Prints 15.0 | Correct |
:::

**Experimental debugging:** debugging is like **detective work** and like an **experimental science**. You are given clues (the error message and the output) and must infer what happened.

1. Form a **hypothesis** about what is going wrong.
2. **Predict** the result of a change, make the change and **run the program again**.
3. If the prediction was right, you are one step closer to a working program; if not, form a new hypothesis.

So start with a program that does **something** and make **small modifications**, debugging them as you go: you then always have a working program.

# 1.2 Variables, Expressions and Statements

## 1.2.1 Values and data types

A **value** is one of the basic things a program works with, such as a letter or a number. Values belong to different **data types** (classes). The function `type()` tells the type of a value.

| Type | Holds | Examples |
|---|---|---|
| `int` | Whole numbers, of any size | `17`, `-4`, `42000` |
| `float` | Numbers with a decimal point | `3.2`, `-0.5`, `1e3` |
| `str` | Strings of characters | `"Hello"`, `'VTU'`, `"17"` |
| `bool` | Truth values | `True`, `False` |

```
>>> type(17)
<class 'int'>
>>> type("17")          # quotes make it a string
<class 'str'>
>>> type(3.2)
<class 'float'>
>>> print("""Triple quotes can
... span several lines""")
Triple quotes can
span several lines
>>> 42,500              # commas make a tuple of two values, not one number
(42, 500)
```

Strings may be enclosed in single, double or triple quotes. Use double quotes outside when the string contains a single quote: `"Bruce's beard"`.

## 1.2.2 Variables, names and keywords

A **variable** is a **name that refers to a value**. The **assignment statement** `name = value` creates it and gives it a value. The type of a variable is the type of the value it refers to **now**, so it may change.

```
>>> message = "What's up?"
>>> n = 17
>>> n = "seventeen"     # the same name now refers to a string
>>> type(n)
<class 'str'>
```

**Rules for variable names:**

- They may contain letters, digits and the underscore `\_`, and **must begin with a letter or an underscore**.
- They are **case-sensitive**: `Price` and `price` are different.
- They cannot contain spaces or symbols such as `$`, `-` and `@`.
- A **keyword** cannot be used as a name.

**Keywords** define the language's rules and structure: `and as assert async await break class continue def del elif else except False finally for from global if import in is lambda None nonlocal not or pass raise return True try while with yield`.

:::note Example 2 (valid or invalid names?)
| Name | Valid? | Reason |
|---|---|---|
| `total\_marks` | Yes | Letters and underscore |
| `\_count2` | Yes | May begin with an underscore |
| `76trombones` | No | Begins with a digit |
| `more$` | No | Illegal character `$` |
| `class` | No | It is a keyword |
| `roll-no` | No | `-` is the minus operator |
:::

Choose **meaningful names** (`average`, not `x1`). The computer does not understand them: they only help human readers.

## 1.2.3 Statements and evaluating expressions

A **statement** is an instruction that the interpreter can execute: assignment, `for`, `while`, `if`, `import`. A statement does not produce a value.

An **expression** is a combination of values, variables, operators and function calls. The interpreter **evaluates** it to **one value**. Expressions can stand on the right side of an assignment.

```
>>> 1 + 1
2
>>> len("hello")
5
>>> y = 3.14            # a statement: nothing is displayed
>>> x = len("hello") + 1
>>> x
6
```

## 1.2.4 Operators and operands

**Operators** are special tokens that represent computations; the values they work on are **operands**.

| Operator | Meaning | Example | Result |
|---|---|---|---|
| `+` `-` `\*` | Add, subtract, multiply | `7 \* 3` | 21 |
| `/` | True division (always a float) | `7 / 2` | 3.5 |
| `//` | Floor division (rounds down) | `7 // 2`, `-7 // 2` | 3, -4 |
| `%` | Modulus (remainder) | `7 % 3` | 1 |
| `\*\*` | Exponentiation (power) | `2 \*\* 10` | 1024 |
| `==` `!=` `<` `<=` `>` `>=` | Comparison (gives a bool) | `5 >= 3` | True |
| `and` `or` `not` | Logical | `5 > 3 and 2 > 4` | False |

:::note Example 3 (minutes to hours)
Convert 645 minutes into hours, and into hours and minutes.
```
>>> minutes = 645
>>> minutes / 60
10.75
>>> hours = minutes // 60
>>> print(hours, "hours and", minutes % 60, "minutes")
10 hours and 45 minutes
```
:::

## 1.2.5 Type converter functions

The functions `int()`, `float()` and `str()` **convert** their argument to that type (if possible). `int()` **truncates** towards zero; it does not round.

```
>>> int(3.99), int(-3.99)
(3, -3)
>>> int("2345")
2345
>>> float("123.45"), float(17)
(123.45, 17.0)
>>> str(17) + "5"
'175'
>>> int("23 bottles")
ValueError: invalid literal for int() with base 10: '23 bottles'
```

## 1.2.6 Order of operations

When more than one operator appears, the **rules of precedence (PEMDAS)** decide the order:

1. **P**arentheses.
2. **E**xponentiation `\*\*` (evaluated **right to left**).
3. **M**ultiplication and **D**ivision: `\*`, `/`, `//`, `%` (equal precedence, **left to right**).
4. **A**ddition and **S**ubtraction (equal precedence, left to right).
5. Comparisons, then `not`, `and`, `or`.

:::note Example 4 (evaluate step by step)
**(a)** `2 + 3 \* 4 \*\* 2 // 5 - 1` = 2 + 3 × 16 // 5 − 1 = 2 + 48 // 5 − 1 = 2 + 9 − 1 = **10**

**(b)** `2 \*\* 3 \*\* 2` = 2^{9} = **512**, but `(2 \*\* 3) \*\* 2` = 8² = **64**

**(c)** `17 - 4 % 3 \* 2` = 17 − 1 × 2 = **15**
```
>>> 2 + 3 * 4 ** 2 // 5 - 1, 2 ** 3 ** 2, (2 ** 3) ** 2, 17 - 4 % 3 * 2
(10, 512, 64, 15)
```
:::

## 1.2.7 Operations on strings

Mathematical operations cannot be performed on strings, even if they look like numbers: `"15" / 3` is an error. But two operators have a special meaning:

- `+` is **concatenation**: it joins the operands end to end.
- `\*` is **repetition**: one operand must be a string and the other an integer.

```
>>> "banana" + " nut bread"
'banana nut bread'
>>> "Fun" * 3
'FunFunFun'
>>> "15" / 3
TypeError: unsupported operand type(s) for /: 'str' and 'int'
```

## 1.2.8 Input

The function `input(prompt)` shows the prompt, waits for the user to type a line and press Enter, and returns the text. **It always returns a string**: convert it with `int()` or `float()` before calculating.

:::note Example 5 (area of a circle)
```
r = float(input("Enter the radius: "))
area = 3.14159 * r ** 2
print("The area is", area)
```
**Output:**
```
Enter the radius: 7
The area is 153.93791
```
:::

## 1.2.9 Composition

**Composition** means **combining small building blocks into larger ones**. The input, the conversion and the calculation of Example 5 can be composed into a single statement:

```
print("The area is", 3.14159 * float(input("Enter the radius: ")) ** 2)
```
**Output:**
```
Enter the radius: 7
The area is 153.93791
```

Compose with care: shorter code is good only while a human can still read it easily.

## 1.2.10 The modulus operator

`a % b` gives the **remainder** when a is divided by b. Uses:

- **Divisibility:** if `x % y` is 0, x is divisible by y; `n % 2 == 0` tests for an even number.
- **Last digits:** `x % 10` is the last digit of x, and `x % 100` the last two.
- **Converting units**, such as seconds into hours, minutes and seconds.

:::note Example 6 (seconds to hours, minutes and seconds)
```
total = int(input("Total seconds: "))
hours = total // 3600
left = total % 3600
minutes = left // 60
seconds = left % 60
print("Hrs =", hours, " mins =", minutes, " secs =", seconds)
```
**Output:**
```
Total seconds: 7684
Hrs = 2  mins = 8  secs = 4
```
Check: 2 × 3600 + 8 × 60 + 4 = 7200 + 480 + 4 = **7684**.
:::

## 1.2.11 Choosing with if (needed for the lab programs)

The `if` statement runs a block only when its condition is true; `elif` and `else` give the alternatives. The block is shown by **indentation** (four spaces).

:::note Example 7 (Lab program 1a: basic arithmetic by choice)
```
a = float(input("First number: "))
b = float(input("Second number: "))
print("1-Add  2-Subtract  3-Multiply  4-Divide")
choice = int(input("Your choice: "))
if choice == 1:
    print("Sum =", a + b)
elif choice == 2:
    print("Difference =", a - b)
elif choice == 3:
    print("Product =", a * b)
elif choice == 4:
    if b == 0:
        print("Cannot divide by zero")
    else:
        print("Quotient =", a / b)
else:
    print("Invalid choice")
```
**Output:**
```
First number: 12
Second number: 5
1-Add  2-Subtract  3-Multiply  4-Divide
Your choice: 4
Quotient = 2.4
```
:::

:::note Example 8 (Lab program 1b: senior citizen or not)
```
from datetime import date
name = input("Name: ")
year = int(input("Year of birth: "))
age = date.today().year - year
if age >= 60:
    print(name, "is a senior citizen")
else:
    print(name, "is not a senior citizen")
```
**Output:**
```
Name: Lakshmi
Year of birth: 1962
Lakshmi is a senior citizen
```
:::

# 1.3 Iteration

**Iteration** is the **repeated execution of a set of statements**.

## 1.3.1 Assignment and updating variables

A new assignment makes an existing variable refer to a **new value**. `=` is not equality: `a = 7` is legal and `7 = a` is not; `a == 7` tests for equality.

**Updating** gives a variable a new value that depends on its old one. It must be **initialised** first.

```
>>> w = 10
>>> w = w + 1           # increment (update)
>>> w += 5              # short form of w = w + 5
>>> w -= 2; w *= 3
>>> w
42
>>> count = count + 1   # never initialised
NameError: name 'count' is not defined
```

## 1.3.2 The for loop

`for variable in sequence:` runs its **body** once for **each item**. The loop variable refers to the next item every time.

```
for friend in ["Joe", "Zoe", "Brad"]:
    print("Hi", friend + ", please come to my party!")
print("Invitations sent")
```
**Output:**
```
Hi Joe, please come to my party!
Hi Zoe, please come to my party!
Hi Brad, please come to my party!
Invitations sent
```

**range** produces the integers for a counting loop: `range(5)` gives 0, 1, 2, 3, 4; `range(1, 6)` gives 1 to 5; `range(10, 0, -2)` gives 10, 8, 6, 4, 2. **The stop value is never included.**

:::note Example 9 (Lab program 2a: Fibonacci sequence of length N)
Each term is the sum of the two terms before it.
```
n = int(input("Length of the sequence: "))
a, b = 0, 1
for i in range(n):
    print(a, end=" ")
    a, b = b, a + b
print()
```
**Output:**
```
Length of the sequence: 10
0 1 1 2 3 5 8 13 21 34
```
:::

## 1.3.3 The while statement

`while condition:` repeats its body **as long as the condition is true**.

1. Evaluate the condition: `True` or `False`.
2. If it is false, leave the loop and continue with the next statement after it.
3. If it is true, execute the body and go back to step 1.

```
n = int(input("n = "))
total, i = 0, 1
while i <= n:
    total = total + i
    i = i + 1           # without this line the loop never ends
print("Sum of the first", n, "integers =", total)
```
**Output:**
```
n = 6
Sum of the first 6 integers = 21
```

The body must change a variable so that the condition finally becomes false; otherwise we get an **infinite loop**.

| Point | `for` loop | `while` loop |
|---|---|---|
| Kind | **Definite** iteration: the number of repetitions is known at the start | **Indefinite** iteration: repeat until something happens |
| Loop variable | Set automatically from the sequence | Must be initialised and updated by the programmer |
| Infinite loop | Not possible with a finite sequence | Possible, if the condition never becomes false |
| Typical use | Every item of a list, counting | Reading until the user types a particular value, Collatz sequence |

## 1.3.4 The Collatz 3n + 1 sequence

Start from any positive n. If n is **even, halve it**; if n is **odd, replace it by 3n + 1**. Stop when n is 1. Nobody has yet proved that every starting value reaches 1, so the number of steps cannot be known in advance: a `while` loop is needed.

:::note Example 10 (Collatz sequence with the number of steps)
```
n = int(input("Starting value: "))
steps = 0
while n != 1:
    print(n, end=", ")
    if n % 2 == 0:
        n = n // 2
    else:
        n = n * 3 + 1
    steps += 1
print(n)
print("Steps:", steps)
```
**Output:**
```
Starting value: 7
7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1
Steps: 16
```
:::

## 1.3.5 Tables

Loops are good for generating **tables**. The string `"\\t"` is a **tab** character, which moves the cursor to the next tab stop, so that columns line up. `"\\n"` is a **newline**.

:::note Example 11 (powers of two)
```
print("n", "2**n", sep="\t")
for x in range(6):
    print(x, 2 ** x, sep="\t")
```
**Output:**
```
n       2**n
0       1
1       2
2       4
3       8
4       16
5       32
```
:::

## 1.3.6 Two-dimensional tables

A **two-dimensional table** has rows and columns, for example a multiplication table. One loop prints a row; an **outer loop** repeats it for every row (**nested loops**).

:::note Example 12 (multiplication table)
```
for row in range(1, 6):
    for col in range(1, 6):
        print(row * col, end="\t")
    print()                     # go to the next line
```
**Output:**
```
1       2       3       4       5
2       4       6       8       10
3       6       9       12      15
4       8       12      16      20
5       10      15      20      25
```
The inner body runs 5 × 5 = **25** times. `end="\\t"` stops `print` from starting a new line.
:::

## 1.3.7 The break and continue statements

- **break** leaves the **innermost loop immediately**; execution continues after the loop.
- **continue** skips the **rest of the body for this iteration** only; the loop goes on with the next item.

```
print("break:   ", end=" ")
for i in [12, 16, 17, 24, 29]:
    if i % 2 == 1:              # odd number: leave the loop
        break
    print(i, end=" ")
print("done")
print("continue:", end=" ")
for i in [12, 16, 17, 24, 29, 30]:
    if i % 2 == 1:              # odd number: skip it
        continue
    print(i, end=" ")
print("done")
```
**Output:**
```
break:    12 16 done
continue: 12 16 24 30 done
```

:::fig Effect of break and continue inside a loop
type: draw
size: 460 150
poly 20 112 110 112 110 136 20 136 fill=cream thin
text 65 121 "next item / test" center size=7
arrow 65 112 65 92
poly 20 68 110 68 110 92 20 92 fill=blue thin
text 65 77 "break?" center size=7
arrow 65 68 65 48
poly 20 24 110 24 110 48 20 48 fill=green thin
text 65 33 "rest of the body" center size=7
pline 110 80 170 80 170 12 thin red
arrow 170 13 170 8 red
text 174 60 "yes: leave the loop" left size=6.6
text 140 0 "statement after the loop" left size=6.6
pline 20 36 6 36 6 124 thin
arrow 6 124 20 124
text 65 143 "break" center bold size=7.5
poly 270 112 360 112 360 136 270 136 fill=cream thin
text 315 121 "next item / test" center size=7
arrow 315 112 315 92
poly 270 68 360 68 360 92 270 92 fill=blue thin
text 315 77 "continue?" center size=7
arrow 315 68 315 48
poly 270 24 360 24 360 48 270 48 fill=green thin
text 315 33 "rest of the body" center size=7
pline 360 80 392 80 392 124 thin red
arrow 392 124 360 124 red
text 396 98 "yes: skip the rest" left size=6.6
pline 270 36 256 36 256 124 thin
arrow 256 124 270 124
text 315 143 "continue" center bold size=7.5
:::

:::note Example 13 (guess until correct: a loop that ends in the middle)
```
secret = 37
tries = 0
while True:                     # ends only by break
    guess = int(input("Guess: "))
    tries += 1
    if guess == secret:
        break
    print("Too high" if guess > secret else "Too low")
print("Correct in", tries, "tries")
```
**Output:**
```
Guess: 50
Too high
Guess: 25
Too low
Guess: 37
Correct in 3 tries
```
:::

## 1.3.8 Paired data

A **pair** (tuple) groups two related values, such as a name and a year. A `for` loop can **unpack** each pair into two variables.

```
celebs = [("Brad Pitt", 1963), ("Jack Nicholson", 1937), ("Justin Bieber", 1994)]
print(len(celebs), "pairs")
for name, year in celebs:
    if year < 1980:
        print(name, year)
```
**Output:**
```
3 pairs
Brad Pitt 1963
Jack Nicholson 1937
```

## 1.3.9 Nested loops for nested data

When each item of a list itself **contains a list**, one loop goes through the outer list and a nested loop through the inner one.

:::note Example 14 (students and their subjects)
Print the number of subjects of each student, and count the students taking Python.
```
students = [("Anil", ["Python", "Physics"]),
            ("Bina", ["Maths", "Python", "Chemistry"]),
            ("Charan", ["Maths", "Physics"])]
count = 0
for name, subjects in students:
    print(name, "takes", len(subjects), "subjects")
    for s in subjects:
        if s == "Python":
            count += 1
print("Students taking Python:", count)
```
**Output:**
```
Anil takes 2 subjects
Bina takes 3 subjects
Charan takes 2 subjects
Students taking Python: 2
```
:::

# 1.4 Functions with Arguments and Return Values

A **function** is a **named sequence of statements** that belong together. It helps to divide a program into parts, avoid repeating code, and test each part separately.

```
def name(parameters):        # header: keyword def, name, parameters, colon
    """docstring"""          # optional description
    statements               # indented body
    return expression        # optional: the value given back to the caller
```

- **Parameters** are the names in the definition; **arguments** are the values supplied in the **call**. Each argument is assigned to the matching parameter.
- `return` **ends the function immediately** and gives its value back. A function that returns a value is **fruitful**; without `return` a function returns `None` (**void**).
- Variables created inside a function are **local**: they exist only while the function is running.

:::note Example 15 (compound interest)
A = P(1 + r/n)^{nt}, with P = 10 000, r = 8% compounded monthly (n = 12) for 5 years.
```
def final_amount(p, r, n, t):
    """Amount after t years; interest is compounded n times a year."""
    a = p * (1 + r / n) ** (n * t)
    return a

print("Amount =", round(final_amount(10000, 0.08, 12, 5), 2))
```
**Output:**
```
Amount = 14898.46
```
Here `p, r, n, t` are the parameters and `10000, 0.08, 12, 5` the arguments.
:::

:::fig Flow of execution in a function call
type: flow
Call | final_amount(10000, 0.08, 12, 5) | cream
Assign | arguments are copied to p, r, n, t | blue
Execute | the body runs with its local variables | green
Return | the value replaces the call in the expression | lav
:::

:::note Example 16 (functions that call functions)
```
def square(x):
    return x * x

def distance(x1, y1, x2, y2):
    return (square(x2 - x1) + square(y2 - y1)) ** 0.5

def is_prime(n):
    if n < 2:
        return False
    for d in range(2, int(n ** 0.5) + 1):
        if n % d == 0:
            return False        # a divisor was found: stop at once
    return True

print(distance(1, 2, 4, 6))
print([n for n in range(30) if is_prime(n)])
```
**Output:**
```
5.0
[2, 3, 5, 7, 11, 13, 17, 19, 23, 29]
```
:::

:::panel
**Practice (with answers):**
1. What is the value of `17 // 5 + 17 % 5`? Answer: 3 + 2 = 5.
2. What does `print("ab" \* 2 + "c")` display? Answer: ababc.
3. How many times is the body of `for i in range(3, 20, 4)` executed? Answer: 5 (i = 3, 7, 11, 15, 19).
4. What is the type of the value returned by `input()`? Answer: str.
5. How many steps does the Collatz sequence take from 6? Answer: 8 (6, 3, 10, 5, 16, 8, 4, 2, 1).
6. What is printed by a function call whose function has no `return`, as in `print(f())`? Answer: None (after anything f itself prints).
:::

# Quick Revision

:::panel
- Python: high-level, interpreted; immediate mode (`>>>`) and script mode (`.py`).
- Program: input, output, math, conditional execution, repetition.
- Errors: syntax (before running), runtime (while running), semantic (wrong meaning, no message).
- Types: int, float, str, bool; `type()`, `int()`, `float()`, `str()`; `input()` returns a string.
- Precedence: ( ), `\*\*`, then `\*` `/` `//` `%`, then `+` `-`; `\*\*` goes right to left.
- `/` gives a float, `//` rounds down, `%` gives the remainder; `+` joins and `\*` repeats strings.
- `for`: definite iteration; `while`: indefinite. break leaves the loop; continue skips to the next iteration.
- Collatz: even n becomes n/2, odd n becomes 3n + 1, until 1.
- Function: def, parameters, arguments, return; without return it gives None.
:::

# 1.5 Important Exam Questions

:::panel
1. What is a program? Explain the basic instructions that appear in every language.
2. Differentiate between high-level and low-level languages, and between immediate and script mode.
3. What is debugging? Explain syntax, runtime and semantic errors with examples.
4. Explain the rules for variable names. What are keywords?
5. Explain the arithmetic operators and the order of operations. Evaluate `2 + 3 \* 4 \*\* 2 // 5 - 1`.
6. Explain the type converter functions and `input()` with examples.
7. Write a program to convert seconds into hours, minutes and seconds using the modulus operator.
8. Differentiate between `for` and `while` loops. Write a program to generate the Fibonacci sequence of length N.
9. Explain the Collatz 3n + 1 sequence with a program.
10. Explain `break` and `continue` with a diagram and examples.
11. Write a program using nested loops to print a multiplication table.
12. What is a function? Explain arguments, parameters and return values. Write a function to find the final amount with compound interest.
:::

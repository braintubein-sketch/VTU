---
code: 1BPLC105B
subject: Python Programming
scheme: VTU 2025 Scheme
module: 4
title: Modules, Mutability and Introduction to Classes
syllabus: Modules: random numbers, the time module, the math module, creating your own modules, namespaces, scope and lookup rules, attributes and the dot operator, three import statement variants. Mutable versus immutable and aliasing. Object oriented programming: classes and objects (the basics), attributes, adding methods to our class, instances as arguments and parameters, converting an instance to a string, instances as return values. (Text: Wentworth, Elkner, Downey and Meyers, chapters 8.1 to 8.8, 9.1, 11.1)
---

# 4.1 Modules

A **module** is a **file containing Python definitions and statements, intended for use in other Python programs**. Many modules come with Python as part of the **standard library** (`random`, `time`, `math`, `os`, `string`). A module is made available with the `import` statement, and `help(module)` shows its documentation.

:::fig Where modules come from
type: cards
cols: 3
Standard library | comes with Python; math, random, time, os, csv | blue
Third-party packages | installed with pip; numpy, pandas, requests | green
Our own modules | any .py file that we write and import | cream
:::

**Why use modules?** They let us reuse code, divide a large program into manageable files, and avoid clashes between names.

## 4.1.1 Random numbers

Random numbers are used in games, simulations, shuffling cards, sampling and encryption. The `random` module works with a **generator** object.

| Function | Result |
|---|---|
| `random.random()` | A float in [0.0, 1.0): 1.0 is not included |
| `random.randrange(a, b)` | An integer from a to b − 1 |
| `random.randint(a, b)` | An integer from a to b, **both included** |
| `random.choice(seq)` | One element of a sequence |
| `random.shuffle(a\_list)` | Rearranges a list in place; returns None |
| `random.sample(seq, k)` | A list of k different elements |

```
import random

rng = random.Random(7)              # a generator with the seed 7
dice = [rng.randrange(1, 7) for i in range(10)]
print("Ten throws:", dice)
cards = list(range(1, 11))
rng.shuffle(cards)
print("Shuffled:  ", cards)
print("Percentage:", round(rng.random() * 100, 2))
```
**Output:**
```
Ten throws: [3, 2, 4, 6, 1, 1, 5, 1, 3, 5]
Shuffled:   [2, 3, 6, 5, 8, 7, 10, 4, 9, 1]
Percentage: 9.07
```

**Repeatability:** computer random numbers come from a **deterministic algorithm**, so they are called **pseudo-random**. Each generator starts from a **seed**. The same seed gives the **same sequence** every time, which is useful for testing. Without a seed, the system's own source of randomness (or the clock) is used and every run is different.

:::note Example 1 (a list of different random numbers)
Pick k different numbers from lower to upper − 1. This version rejects duplicates.
```
import random

def make_random_ints_no_dups(num, lower, upper, rng):
    """List of num different integers, each in range(lower, upper)."""
    result = []
    while len(result) < num:
        candidate = rng.randrange(lower, upper)
        if candidate not in result:
            result.append(candidate)
    return result

rng = random.Random(3)
print(make_random_ints_no_dups(5, 1, 50, rng))
print(rng.sample(range(1, 50), 5))      # the library does it in one call
```
**Output:**
```
[16, 38, 35, 9, 24]
[39, 31, 41, 38, 5]
```
If num is greater than upper − lower, the loop **never ends**: there are not enough different numbers.
:::

## 4.1.2 The time module

`time.perf\_counter()` returns a reading, in seconds, of a high-resolution clock. The **difference between two readings** is the time taken by the code between them. (Older books use `time.clock()`, which was removed in Python 3.8.)

:::note Example 2 (compare our own sum with the built-in sum)
```
import time

def my_sum(xs):
    total = 0
    for v in xs:
        total += v
    return total

data = range(5000000)
t0 = time.perf_counter()
r1 = my_sum(data)
t1 = time.perf_counter()
r2 = sum(data)
t2 = time.perf_counter()
print("my_sum: {0} in {1:.3f} s".format(r1, t1 - t0))
print("sum:    {0} in {1:.3f} s".format(r2, t2 - t1))
```
**Sample output** (the times differ from computer to computer):
```
my_sum: 12499997500000 in 0.683 s
sum:    12499997500000 in 0.435 s
```
Both results agree. The built-in function is faster because its loop is compiled code.
:::

Other functions: `time.sleep(2)` pauses for 2 seconds, `time.time()` gives the seconds since 1 January 1970, and `time.strftime("%d-%m-%Y")` gives today's date as a string.

## 4.1.3 The math module

It contains the usual mathematical functions and the constants `pi` and `e`. **Angles are in radians**: 180° = π radians.

| Function | Meaning | Example | Value |
|---|---|---|---|
| `math.sqrt(x)` | Square root | `math.sqrt(2)` | 1.41421356... |
| `math.radians(d)`, `math.degrees(r)` | Degrees to radians, and back | `math.degrees(math.pi)` | 180.0 |
| `math.sin(x)`, `cos`, `tan` | Trigonometric functions | `math.sin(math.pi / 2)` | 1.0 |
| `math.asin(x)` | Inverse sine, in radians | `math.asin(1.0) \* 2` | 3.14159265... |
| `math.floor(x)`, `math.ceil(x)` | Round down, round up | `math.ceil(4.1)` | 5 |
| `math.factorial(n)`, `math.gcd(a, b)` | n!, greatest common divisor | `math.gcd(60, 24)` | 12 |
| `math.log(x)`, `math.log10(x)` | Logarithm to base e, base 10 | `math.log10(1000)` | 3.0 |

```
>>> import math
>>> math.sin(math.radians(30))          # not exactly 0.5: floats are approximate
0.49999999999999994
>>> round(math.sin(math.radians(30)), 6)
0.5
>>> math.hypot(3, 4)                    # length of the hypotenuse
5.0
```

These are **pure functions**: the result depends only on the arguments, so no object like a random generator is needed.

## 4.1.4 Creating your own modules

Save the definitions in a file whose name ends in `.py`. The file name without `.py` is the **module name**, and it must be a legal identifier.

:::note Example 3 (a module of sequence tools)
File `seqtools.py`:
```
"""Tools for working with sequences."""

def remove_at(pos, seq):
    """A copy of seq without the element at index pos."""
    return seq[:pos] + seq[pos + 1:]

if __name__ == "__main__":
    print("Testing:", remove_at(1, "abc"))
```
A program in the same folder uses it (the `.py` is not written in the import):
```
import seqtools

print(seqtools.remove_at(4, "A string!"))
print(seqtools.remove_at(0, [10, 20, 30]))
print(seqtools.__name__)
```
**Output:**
```
A sting!
[20, 30]
seqtools
```
:::

**The test `if \_\_name\_\_ == "\_\_main\_\_":`** Every module has a variable `\_\_name\_\_`. It is `"\_\_main\_\_"` when the file is **run directly**, and the module's name when it is **imported**. So the test code above runs only when `seqtools.py` itself is run, not when it is imported.

## 4.1.5 Namespaces

A **namespace** is a **collection of identifiers that belong to a module, a function or a class**. The same name can be used in different namespaces without a clash. For example, two team members can both define `question` in their own modules.

:::note Example 4 (same names in two modules and a function)
File `module1.py`:
```
question = "What is the meaning of life?"
answer = 42
```
File `module2.py`:
```
question = "What is your quest?"
answer = "To seek the holy grail."
```
The main program:
```
import module1
import module2

def f():
    answer = 7              # local to f: a third, separate name
    return answer

print(module1.answer)
print(module2.answer)
print(f())
```
**Output:**
```
42
To seek the holy grail.
7
```
:::

Python takes the module's name from its **file name**: one file, one module, one namespace. Keep the ideas apart: a file is on disk, a module is an object in memory, and a namespace is about names.

## 4.1.6 Scope and lookup rules

The **scope** of an identifier is the region of the program code in which it can be accessed directly.

- **Local scope:** names made inside a function (including its parameters). Each call has its own namespace.
- **Global scope:** names made in the current module, outside every function.
- **Built-in scope:** names defined by Python itself, such as `range`, `min` and `len`, usable everywhere.

**Lookup rule:** Python searches the **innermost scope first**: local, then global, then built-in. (For a function inside another function, the **enclosing** scope is searched after the local one: the **LEGB** rule.) If the name is not found, a `NameError` is raised.

:::fig Order in which a name is looked up
type: flow
Local | names inside the function that is running | cream
Enclosing | names of the outer function, if any | blue
Global | names of the current module | green
Built-in | range, len, print, ... | lav
:::

:::note Example 5 (which variable is used?)
```
n = 10
m = 3

def f(n):
    m = 7                   # local m hides the global m
    return 2 * n + m

print(f(5), n, m)

count = 0
def click():
    global count            # allow the function to assign the global name
    count += 1

click(); click()
print("count =", count)
```
**Output:**
```
17 10 3
count = 2
```
In `f(5)`, n is 5 and m is 7, both local: 2 × 5 + 7 = **17**. The global n and m are still 10 and 3.
:::

Without the `global` statement, `count += 1` would raise an `UnboundLocalError`, because an assignment makes `count` local to the function. Hiding a built-in name (for example, `list = [1, 2]`) is legal but a bad idea: `list()` can then no longer be called.

## 4.1.7 Attributes and the dot operator

Variables and functions defined in a module are its **attributes**. They are accessed with the **dot operator**: `module.attribute`. Such a name is a **fully qualified name**: `module1.question` leaves no doubt about which `question` is meant.

```
>>> import math
>>> math.pi                     # a variable of the module
3.141592653589793
>>> math.sqrt                   # a function of the module, not called
<built-in function sqrt>
>>> math.sqroot(4)
AttributeError: module 'math' has no attribute 'sqroot'
```

## 4.1.8 Three import statement variants

| Statement | Names brought in | How they are used | Remarks |
|---|---|---|---|
| `import math` | Only `math` | `math.sqrt(9)` | Clear; no clashes |
| `import math as m` | Only `m` | `m.sqrt(9)` | A shorter alias, as in `import numpy as np` |
| `from math import sqrt, pi` | Only the listed names | `sqrt(9)` | Convenient; may replace names of our own |
| `from math import \*` | All the public names | `sqrt(9)` | Pollutes the namespace; avoid, except for quick tests |

```
>>> import math
>>> from math import cos, pi
>>> import math as m
>>> cos(pi), math.cos(math.pi), m.cos(m.pi)
(-1.0, -1.0, -1.0)
```

An import placed inside a function brings the name only into that function's **local** namespace.

# 4.2 Mutable versus Immutable and Aliasing

| Kind | Types | Can the object change after creation? |
|---|---|---|
| **Immutable** | int, float, bool, str, tuple | No. An "update" makes a new object and the name refers to it |
| **Mutable** | list, dict, set, ndarray, most class instances | Yes, through assignment to an element or a method such as `append` |

When two names refer to the same **mutable** object (**aliasing**), a change through one is visible through the other. For **immutable** objects aliasing does no harm, because the object cannot change.

:::note Example 6 (aliasing compared)
```
a = "abc"
b = a
b = b + "d"                 # a new string; a is not affected
print(a, b, a is b)

p = [1, 2, 3]
q = p
q += [4]                    # changes the list that both names share
print(p, q, p is q)

def add_item(item, box=None):
    if box is None:         # safe: a new list for every call
        box = []
    box.append(item)
    return box
print(add_item(1), add_item(2))
```
**Output:**
```
abc abcd False
[1, 2, 3, 4] [1, 2, 3, 4] True
[1] [2]
```
If the header were `def add\_item(item, box=[])`, the same list would be used in every call, and the second result would be `[1, 2]`.
:::

**Common traps:** using one mutable default value for all calls; `row = [0] \* 3; grid = [row] \* 3`, which makes three aliases of a single row; and changing a list while looping over it. Clone the list first in such cases.

# 4.3 Object Oriented Programming

Until now we have used **procedural programming**, in which the focus is on writing functions that process data. In **object-oriented programming (OOP)** the focus is on creating **objects that contain both data and the functions that work on it**. OOP makes large programs easier to build and maintain.

## 4.3.1 Classes and objects: the basics

A **class** defines a **new data type**: it is like a **factory or a blueprint** for making objects. An object made from a class is an **instance** of that class, and making it is called **instantiation**.

A point in a plane has two numbers, x and y, that belong together:

```
class Point:
    """Represents and manipulates x, y coordinates."""
    def __init__(self):
        """Create a new point at the origin."""
        self.x = 0
        self.y = 0

p = Point()                 # instantiate two objects of type Point
q = Point()
print(p.x, p.y, q.x, q.y)
print(type(p).__name__, p is q)
```
**Output:**
```
0 0 0 0
Point False
```

- `class Point:` is the header; the methods are indented under it. By convention, class names begin with a **capital letter**.
- The **initialiser method** `\_\_init\_\_` is called automatically whenever a new instance is created. It gives the object its initial state.
- The first parameter, **self**, refers to the object being created or used. Python supplies it, so it is not written in the call.

:::fig A class is a factory for objects
type: hub
lefttitle: Blueprint
left: class Point
center: Instantiation | Point( ) calls __init__ | blue
righttitle: Instances
right: p with x = 0 and y = 0, q with x = 0 and y = 0
:::

## 4.3.2 Attributes

The named data items of an object are its **attributes** (instance variables). They are read and changed with the **dot notation** `object.attribute`. Each instance has its **own** attributes.

```
>>> class Point:
...     def __init__(self, x=0, y=0):
...         self.x = x
...         self.y = y
>>> p = Point(4, 2)             # arguments go to the initialiser
>>> q = Point(6, 3)
>>> r = Point()                 # default values are used
>>> p.x = 9                     # changes only p
>>> (p.x, p.y), (q.x, q.y), (r.x, r.y)
((9, 2), (6, 3), (0, 0))
>>> p.z
AttributeError: 'Point' object has no attribute 'z'
```

:::fig State diagram after the statements above
type: draw
size: 460 78
text 40 34 "p" center bold size=10
arrow 50 38 84 38 navy
poly 86 14 150 14 150 62 86 62 fill=blue thin
text 118 45 "x = 9" center size=8.5
text 118 25 "y = 2" center size=8.5
text 184 34 "q" center bold size=10
arrow 194 38 228 38 navy
poly 230 14 294 14 294 62 230 62 fill=green thin
text 262 45 "x = 6" center size=8.5
text 262 25 "y = 3" center size=8.5
text 328 34 "r" center bold size=10
arrow 338 38 372 38 navy
poly 374 14 438 14 438 62 374 62 fill=cream thin
text 406 45 "x = 0" center size=8.5
text 406 25 "y = 0" center size=8.5
text 118 67 "Point" center italic size=7
text 262 67 "Point" center italic size=7
text 406 67 "Point" center italic size=7
:::

## 4.3.3 Adding methods to our class

A **method** is a function defined inside a class and called on an instance: `instance.method(arguments)`. Its first parameter is always `self`. The call `p.distance\_from\_origin()` means the same as `Point.distance\_from\_origin(p)`.

**Advantage over a plain tuple (4, 2):** the class groups the sensible operations with the data, and gives them clear names.

:::note Example 7 (distance from the origin)
```
class Point:
    def __init__(self, x=0, y=0):
        self.x = x
        self.y = y

    def distance_from_origin(self):
        """Distance of this point from (0, 0)."""
        return (self.x ** 2 + self.y ** 2) ** 0.5

p = Point(3, 4)
print(p.distance_from_origin())
print(Point(5, 12).distance_from_origin())
print(Point().distance_from_origin())
```
**Output:**
```
5.0
13.0
0.0
```
Check: √(9 + 16) = 5 and √(25 + 144) = 13.
:::

| Point | Function | Method |
|---|---|---|
| Defined | Anywhere, usually at module level | Inside a class |
| Called | `f(x)` | `obj.m(x)` |
| First parameter | Any | `self`, the object itself |
| Works on | The data passed to it | The state of its own object |

## 4.3.4 Instances as arguments and parameters

An object can be **passed to a function** like any other value. Only a **reference** is passed, so the parameter is an **alias** of the caller's object.

## 4.3.5 Converting an instance to a string

Printing an object of our own class shows something like `<\_\_main\_\_.Point object at 0x01F9AA10>`, which is not helpful. Define the special method `\_\_str\_\_`, which **returns** a string. `print(p)` and `str(p)` then use it automatically.

:::note Example 8 (print points properly)
```
class Point:
    def __init__(self, x=0, y=0):
        self.x, self.y = x, y

    def __str__(self):
        return "({0}, {1})".format(self.x, self.y)

def print_point(pt):                # an instance as a parameter
    print("The point is", pt)

def move_right(pt, dx):             # changes the caller's object
    pt.x += dx

p = Point(3, 4)
print_point(p)
move_right(p, 10)
print(p, "as text:", "p = " + str(p))
```
**Output:**
```
The point is (3, 4)
(13, 4) as text: p = (13, 4)
```
:::

`\_\_str\_\_` must **return** the string, not print it. A related method, `\_\_repr\_\_`, gives the form shown in immediate mode.

## 4.3.6 Instances as return values

Functions and methods can **return new instances**.

:::note Example 9 (midpoint of two points)
```
class Point:
    def __init__(self, x=0, y=0):
        self.x, self.y = x, y

    def __str__(self):
        return "({0}, {1})".format(self.x, self.y)

    def halfway(self, target):
        """A new point halfway between this point and target."""
        mx = (self.x + target.x) / 2
        my = (self.y + target.y) / 2
        return Point(mx, my)

    def distance(self, other):
        return ((self.x - other.x) ** 2 + (self.y - other.y) ** 2) ** 0.5

p = Point(3, 4)
q = Point(5, 12)
r = p.halfway(q)
print("Midpoint:", r)
print("Distances:", round(p.distance(r), 3), round(r.distance(q), 3))
print(Point(3, 4).halfway(Point(5, 12)))    # calls can be composed
```
**Output:**
```
Midpoint: (4.0, 8.0)
Distances: 4.123 4.123
(4.0, 8.0)
```
Midpoint = ((3 + 5)/2, (4 + 12)/2) = **(4, 8)**, and it is equally far from both points.
:::

:::note Example 10 (a class for a bank account)
```
class Account:
    bank = "Campus Bank"                    # class attribute: shared by all

    def __init__(self, holder, balance=0):
        self.holder = holder                # instance attributes
        self.balance = balance

    def deposit(self, amount):
        self.balance += amount

    def withdraw(self, amount):
        if amount > self.balance:
            print("Insufficient balance")
        else:
            self.balance -= amount

    def __str__(self):
        return "{0}: Rs. {1:.2f}".format(self.holder, self.balance)

a = Account("Asha", 500)
b = Account("Ravi")
a.deposit(250)
a.withdraw(1000)
b.deposit(100)
print(a, "|", b, "|", Account.bank)
```
**Output:**
```
Insufficient balance
Asha: Rs. 750.00 | Ravi: Rs. 100.00 | Campus Bank
```
:::

:::note Example 11 (a class for a student's marks)
```
class Student:
    def __init__(self, name, marks):
        self.name = name
        self.marks = marks                  # a list

    def average(self):
        return sum(self.marks) / len(self.marks)

    def __str__(self):
        return "{0:<6} average {1:.2f}".format(self.name, self.average())

def topper(students):                       # returns one of the instances
    best = students[0]
    for s in students:
        if s.average() > best.average():
            best = s
    return best

group = [Student("Asha", [78, 85, 90]), Student("Ravi", [62, 70, 65]),
         Student("Meera", [91, 88, 95])]
for s in group:
    print(s)
print("Topper:", topper(group).name)
```
**Output:**
```
Asha   average 84.33
Ravi   average 65.67
Meera  average 91.33
Topper: Meera
```
:::

| OOP term | Meaning |
|---|---|
| Class | A user-defined type; a template for objects |
| Object, instance | One thing made from a class, with its own state |
| Instantiate | To create an instance, as in `Point(3, 4)` |
| Attribute | A named data item of an object |
| Method | A function defined in a class and called on an instance |
| Initialiser | `\_\_init\_\_`, which sets the starting state |
| `self` | The instance on which the method was called |

:::panel
**Practice (with answers):**
1. Which numbers can `random.randrange(1, 7)` return? Answer: 1 to 6.
2. What is `math.floor(-2.5)`? Answer: -3.
3. After `from math import sqrt`, does `math.pi` work? Answer: no; the name math was not imported (NameError).
4. What is the value of `\_\_name\_\_` in a file that is run directly? Answer: "__main__".
5. In which order are scopes searched? Answer: local, enclosing, global, built-in.
6. For `p = Point(6, 8)`, what is `p.distance\_from\_origin()`? Answer: 10.0.
7. Which method does `print(p)` call? Answer: `\_\_str\_\_`.
:::

# Quick Revision

:::panel
- Module: a .py file of definitions; `import`, `import as`, `from ... import`, `from ... import \*`.
- random: random, randrange, randint, choice, shuffle, sample; same seed, same sequence.
- time.perf_counter() measures intervals; math works in radians.
- `if \_\_name\_\_ == "\_\_main\_\_":` runs only when the file is run directly.
- Namespace: a collection of names; scope: where a name can be used; LEGB lookup.
- Immutable: int, float, str, tuple; mutable: list, dict, instances. Aliasing matters only for mutable objects.
- Class: blueprint; object: instance. `\_\_init\_\_` sets attributes; `self` is the object.
- Method: `obj.m()`; `\_\_str\_\_` returns the text used by print.
- Instances can be arguments (aliases) and return values.
:::

# 4.4 Important Exam Questions

:::panel
1. What is a module? Explain the functions of the random module with examples.
2. Write a program to generate a list of n different random numbers. Why are they called pseudo-random?
3. Explain the time and math modules with examples.
4. How are user-defined modules created and used? Explain the use of `if \_\_name\_\_ == "\_\_main\_\_"`.
5. What is a namespace? Explain with an example of two modules having the same names.
6. Explain the scope and lookup rules (LEGB) with a program.
7. Explain the three variants of the import statement. Which is to be avoided, and why?
8. Differentiate between mutable and immutable objects. How does aliasing affect them?
9. Define class, object, attribute and method. Explain `\_\_init\_\_` and `self`.
10. Write a class Point with methods for the distance from the origin and the midpoint of two points.
11. What is the use of `\_\_str\_\_`? Explain with a program.
12. Write a class Account with deposit and withdraw methods.
:::

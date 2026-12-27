---
code: 1BPLC105B
subject: Python Programming
scheme: VTU 2025 Scheme
module: 5
title: More Object Oriented Programming and Exceptions
syllabus: Object oriented programming: objects are mutable, sameness, copying. Inheritance: pure functions, modifiers, generalization, operator overloading, polymorphism. Exceptions: catching exceptions, raising our own exceptions. (Text: Wentworth, Elkner, Downey and Meyers, chapters 11.2.2 to 11.2.4, 11.3.2 to 11.3.9, 12.1, 12.2)
---

# 5.1 Objects, Sameness and Copying

## 5.1.1 Objects are mutable

The **state** of an object is the set of values of its attributes. An object can be changed by **assigning to its attributes**, directly or, better, through its **methods**.

An attribute may itself be an object. Here a rectangle has a corner, which is a `Point`, together with a width and a height:

:::note Example 1 (a rectangle that can grow and move)
File `shapes.py` (used again in Examples 2, 3 and 10):
```
class Point:
    def __init__(self, x=0, y=0):
        self.x, self.y = x, y

    def __str__(self):
        return "({0}, {1})".format(self.x, self.y)

class Rectangle:
    """A rectangle with its corner at a Point."""
    def __init__(self, posn, w, h):
        self.corner = posn          # an object inside an object
        self.width = w
        self.height = h

    def __str__(self):
        return "({0}, {1}, {2})".format(self.corner, self.width, self.height)

    def grow(self, dw, dh):
        self.width += dw
        self.height += dh

    def move(self, dx, dy):
        self.corner.x += dx
        self.corner.y += dy
```
A program that uses it:
```
from shapes import Point, Rectangle

box = Rectangle(Point(0, 0), 100, 200)
print("box:         ", box)
box.width += 50                     # change an attribute directly
box.grow(25, -10)                   # change the state through methods
box.move(5, 7)
print("changed box: ", box)
```
**Output:**
```
box:          ((0, 0), 100, 200)
changed box:  ((5, 7), 175, 190)
```
Width = 100 + 50 + 25 = **175**, height = 200 − 10 = **190**, corner = **(5, 7)**.
:::

:::fig State diagram of the first box: one object refers to another
type: draw
size: 460 92
text 60 48 "box" center bold size=10
arrow 78 52 118 52 navy
poly 120 14 230 14 230 78 120 78 fill=blue thin
text 175 83 "Rectangle" center italic size=7
text 130 60 "corner" left size=8.5
text 130 41 "width = 100" left size=8.5
text 130 22 "height = 200" left size=8.5
arrow 170 63 298 63 navy
poly 300 36 380 36 380 78 300 78 fill=green thin
text 340 83 "Point" center italic size=7
text 340 60 "x = 0" center size=8.5
text 340 43 "y = 0" center size=8.5
:::

## 5.1.2 Sameness

"The same" has two meanings, for objects as in ordinary speech ("we have the same car"):

| Test | Name | True when |
|---|---|---|
| `a is b` | **Shallow equality** (identity) | Both names refer to the **same object** |
| A comparison of the contents | **Deep equality** | The objects may be different, but their **contents are equal** |

For an object of our own class, `==` means the same as `is` **unless we define** the method `\_\_eq\_\_`. For lists, `==` compares the contents.

:::note Example 2 (two kinds of sameness)
```
from shapes import Point

def same_coordinates(p1, p2):           # deep equality for points
    return p1.x == p2.x and p1.y == p2.y

p1 = Point(3, 4)
p2 = Point(3, 4)
p3 = p1                                 # an alias
print(p1 is p2, p1 is p3)
print(p1 == p2)                         # Point has no __eq__: like is
print(same_coordinates(p1, p2))
print([3, 4] == [3, 4], [3, 4] is [3, 4])
```
**Output:**
```
False True
False
True
True False
```
:::

## 5.1.3 Copying

Aliasing can make a program hard to follow, because a change made in one place may have an effect in another. **Copying** an object avoids this. The module `copy` can duplicate any object.

- **Shallow copy**, `copy.copy(obj)`: a new object, but the objects **inside** it are **shared** with the original.
- **Deep copy**, `copy.deepcopy(obj)`: copies the object **and every object that it refers to**. The two are completely separate.

:::fig Shallow copy (left) and deep copy (right) of a rectangle b1
type: draw
size: 460 122
poly 20 76 96 76 96 104 20 104 fill=blue thin
poly 20 18 96 18 96 46 20 46 fill=blue thin
poly 150 47 214 47 214 75 150 75 fill=green thin
text 58 86 "b1: Rectangle" center size=7.5
text 58 28 "b2: Rectangle" center size=7.5
text 182 57 "Point" center size=8
arrow 96 90 150 68 navy
arrow 96 32 150 54 navy
text 118 4 "copy.copy(b1): the corner is shared" center size=7.5
poly 260 76 336 76 336 104 260 104 fill=blue thin
poly 260 18 336 18 336 46 260 46 fill=blue thin
poly 384 76 440 76 440 104 384 104 fill=green thin
poly 384 18 440 18 440 46 384 46 fill=green thin
text 298 86 "b1: Rectangle" center size=7.5
text 298 28 "b2: Rectangle" center size=7.5
text 412 86 "Point" center size=8
text 412 28 "Point" center size=8
arrow 336 90 384 90 navy
arrow 336 32 384 32 navy
text 350 4 "copy.deepcopy(b1): nothing is shared" center size=7.5
:::

:::note Example 3 (the danger of a shallow copy)
```
import copy
from shapes import Point, Rectangle

b1 = Rectangle(Point(0, 0), 100, 200)
b2 = copy.copy(b1)                      # shallow
b3 = copy.deepcopy(b1)                  # deep
print(b1 is b2, b1.corner is b2.corner, b1.corner is b3.corner)

b1.grow(10, 10)                         # width and height are not shared
b1.move(5, 5)                           # the corner is shared with b2
print("b1 =", b1)
print("b2 =", b2)
print("b3 =", b3)
```
**Output:**
```
False True False
b1 = ((5, 5), 110, 210)
b2 = ((5, 5), 100, 200)
b3 = ((0, 0), 100, 200)
```
`grow` did not affect b2, but `move` did, because b1 and b2 have the same corner object. b3 is not affected at all.
:::

# 5.2 Working Towards Inheritance: a Time Class

We use a class for the time of day, with the attributes hours, minutes and seconds, to study pure functions, modifiers, generalization and operator overloading.

## 5.2.1 Pure functions

A **pure function** does not change any of the objects passed to it and has **no side effects** (such as printing or asking for input). It creates a **new object** and returns it.

```
def add_time(t1, t2):                       # first version (prototype)
    h = t1.hours + t2.hours
    m = t1.minutes + t2.minutes
    s = t1.seconds + t2.seconds
    return MyTime(h, m, s)
```

For 9:14:30 + 3:35:00 it correctly gives 12:49:30. But for 9:50:40 + 1:20:35 it gives **10:70:75**, which is not a proper time: extra seconds must be **carried** into the minutes and extra minutes into the hours. Correcting this with several `if` statements works, but the function becomes long.

## 5.2.2 Modifiers

A **modifier** changes the object it is given. For example, `t.increment(500)` adds 500 seconds to the time `t` itself. It is most natural to write a modifier as a **method**.

A first version adds the seconds and then uses `if self.seconds >= 60` to carry over. This fails when 500 seconds are added, because one carry is not enough: `while` loops are needed, or the better idea that follows.

**Which style is better?** Anything that can be done with modifiers can also be done with pure functions (**functional programming style**). Programs with pure functions are quicker to develop and less error-prone; modifiers are convenient, and sometimes more efficient. Prefer pure functions, and use modifiers only when there is a clear advantage.

## 5.2.3 Generalization

**Insight:** a time is really a **three-digit number in base 60**. The seconds are the ones, the minutes the 60s and the hours the 3600s. So convert the time to seconds, do ordinary arithmetic, and convert back.

:::fig Generalization: do the arithmetic in seconds
type: flow
MyTime | hours, minutes, seconds | cream
to_seconds( ) | h × 3600 + m × 60 + s | blue
Arithmetic | add, subtract or compare two integers | green
MyTime(0, 0, total) | the initialiser splits the total | lav
:::

The initialiser below accepts any number of seconds or minutes and **normalises** it. All the other methods become short, and are correct for every case. Sometimes making a problem **more general** makes it **easier**, as there are fewer special cases and fewer chances of error.

:::note Example 4 (the general MyTime class)
File `mytime.py`:
```
class MyTime:
    def __init__(self, hrs=0, mins=0, secs=0):
        """The values may be any size; they are normalised."""
        total = hrs * 3600 + mins * 60 + secs
        self.hours = total // 3600
        left = total % 3600
        self.minutes = left // 60
        self.seconds = left % 60

    def __str__(self):
        return "{0}:{1:02d}:{2:02d}".format(self.hours, self.minutes, self.seconds)

    def to_seconds(self):
        return self.hours * 3600 + self.minutes * 60 + self.seconds

    def increment(self, secs):                  # modifier
        t = MyTime(0, 0, self.to_seconds() + secs)
        self.hours, self.minutes, self.seconds = t.hours, t.minutes, t.seconds

    def after(self, other):                     # is this time later?
        return self.to_seconds() > other.to_seconds()

    def __add__(self, other):                   # operator +
        return MyTime(0, 0, self.to_seconds() + other.to_seconds())

    def __sub__(self, other):                   # operator -
        return MyTime(0, 0, self.to_seconds() - other.to_seconds())

    def __eq__(self, other):                    # operator ==
        return self.to_seconds() == other.to_seconds()

    def __gt__(self, other):                    # operator >
        return self.to_seconds() > other.to_seconds()
```
A program that uses it:
```
from mytime import MyTime

def add_time(t1, t2):                           # pure function
    return MyTime(0, 0, t1.to_seconds() + t2.to_seconds())

start = MyTime(9, 50, 40)
duration = MyTime(1, 20, 35)
print(add_time(start, duration))
start.increment(500)                            # modifier: start changes
print(start, "| after 9:00:00?", start.after(MyTime(9, 0, 0)))
```
**Output:**
```
11:11:15
9:59:00 | after 9:00:00? True
```
Check: 9:50:40 is 35 440 s and 1:20:35 is 4835 s; the sum 40 275 s = 11 × 3600 + 11 × 60 + 15 = **11:11:15**.
:::

The method `after` compares the object on which it is called (`self`) with its argument, so `t1.after(t2)` reads almost like English.

## 5.2.4 Operator overloading

**Operator overloading** gives the usual operators, such as `+` and `<`, a meaning for objects of **our own class**. We define **special methods** whose names begin and end with two underscores. Python calls them when it meets the operator: `t1 + t2` is really `t1.\_\_add\_\_(t2)`.

| Operator | Method | Operator | Method |
|---|---|---|---|
| `a + b` | `\_\_add\_\_` | `a == b` | `\_\_eq\_\_` |
| `a - b` | `\_\_sub\_\_` | `a < b` | `\_\_lt\_\_` |
| `a \* b` | `\_\_mul\_\_` | `a > b` | `\_\_gt\_\_` |
| `2 \* b` (left operand has no suitable method) | `\_\_rmul\_\_` | `len(a)` | `\_\_len\_\_` |
| `a / b` | `\_\_truediv\_\_` | `str(a)`, `print(a)` | `\_\_str\_\_` |

```
>>> from mytime import MyTime
>>> t1 = MyTime(1, 15, 42)
>>> t2 = MyTime(3, 50, 30)
>>> print(t1 + t2, t2 - t1)
5:06:12 2:34:48
>>> t2 > t1, t1 == MyTime(0, 75, 42)
(True, True)
```

:::note Example 5 (points: two kinds of multiplication)
For vectors, `p \* q` can mean the dot product, and `2 \* p` the multiplication by a scalar.
```
class Point:
    def __init__(self, x=0, y=0):
        self.x, self.y = x, y

    def __str__(self):
        return "({0}, {1})".format(self.x, self.y)

    def __add__(self, other):
        return Point(self.x + other.x, self.y + other.y)

    def __mul__(self, other):               # point * point: dot product
        return self.x * other.x + self.y * other.y

    def __rmul__(self, k):                  # number * point: scaling
        return Point(k * self.x, k * self.y)

p, q = Point(3, 4), Point(5, 7)
print(p + q, p * q, 2 * p)
```
**Output:**
```
(8, 11) 43 (6, 8)
```
Dot product: 3 × 5 + 4 × 7 = **43**.
:::

:::note Example 6 (Lab program 8: class Complex and the sum of N complex numbers)
```
class Complex:
    def __init__(self, real=0, imag=0):
        self.real = real
        self.imag = imag

    def __add__(self, other):
        return Complex(self.real + other.real, self.imag + other.imag)

    def __str__(self):
        return "{0} {1} {2}i".format(self.real, "+" if self.imag >= 0 else "-", abs(self.imag))

n = int(input("How many complex numbers (N >= 2)? "))
total = Complex()
for i in range(n):
    r, im = input("Real and imaginary parts: ").split()
    c = Complex(int(r), int(im))
    print("   read", c)
    total = total + c                       # calls __add__
print("Sum =", total)
```
**Output:**
```
How many complex numbers (N >= 2)? 3
Real and imaginary parts: 3 2
   read 3 + 2i
Real and imaginary parts: 1 -5
   read 1 - 5i
Real and imaginary parts: 4 6
   read 4 + 6i
Sum = 8 + 3i
```
Check: 3 + 1 + 4 = 8 and 2 − 5 + 6 = 3.
:::

# 5.3 Inheritance

**Inheritance** is the ability to define a **new class that is a modified version of an existing class**. The existing class is the **parent (base, super) class**; the new class is the **child (derived, sub) class**. The child **inherits all the attributes and methods** of its parent, and may

- **add** new attributes and methods;
- **override** a method, by defining one with the same name.

The syntax is `class Child(Parent):`. The call `super().\_\_init\_\_(...)` runs the parent's initialiser. Inheritance expresses an **"is a"** relationship: a student is a person.

:::fig Student and Teacher inherit from Person
type: draw
size: 460 128
poly 160 78 300 78 300 122 160 122 fill=blue thin
text 230 109 "Person" center bold size=9
text 230 96 "name, age" center size=7.5
text 230 84 "greet( ), describe( )" center size=7.5
poly 50 8 200 8 200 50 50 50 fill=green thin
text 125 38 "Student(Person)" center bold size=9
text 125 26 "+ usn, marks" center size=7.5
text 125 14 "+ average( ), overrides describe( )" center size=7
poly 260 8 410 8 410 50 260 50 fill=cream thin
text 335 38 "Teacher(Person)" center bold size=9
text 335 26 "+ subject" center size=7.5
text 335 14 "overrides describe( )" center size=7
arrow 125 50 200 78 navy
arrow 335 50 260 78 navy
text 310 98 "parent (base) class" left size=7
text 420 26 "children" left size=7
:::

:::note Example 7 (single inheritance with overriding)
File `people.py`:
```
class Person:
    def __init__(self, name, age):
        self.name = name
        self.age = age

    def greet(self):
        return "Hello, I am " + self.name

    def describe(self):
        return "{0}, {1} years".format(self.name, self.age)

class Student(Person):                      # Student inherits from Person
    def __init__(self, name, age, usn, marks):
        super().__init__(name, age)         # initialise the Person part
        self.usn = usn
        self.marks = marks

    def average(self):                      # a new method
        return sum(self.marks) / len(self.marks)

    def describe(self):                     # overrides Person.describe
        return super().describe() + ", USN " + self.usn

class Teacher(Person):
    def __init__(self, name, age, subject):
        super().__init__(name, age)
        self.subject = subject

    def describe(self):
        return super().describe() + ", teaches " + self.subject
```
A program that uses it:
```
from people import Person, Student, Teacher

s = Student("Asha", 19, "1VT25CS001", [78, 85, 92])
print(s.greet())                            # inherited from Person
print(s.describe())                         # the overriding version
print("Average:", s.average())
print(isinstance(s, Student), isinstance(s, Person), issubclass(Teacher, Person))
```
**Output:**
```
Hello, I am Asha
Asha, 19 years, USN 1VT25CS001
Average: 85.0
True True True
```
:::

**How a method is found:** Python looks first in the class of the object, then in its parent, then in the parent's parent. The first method found with that name is used.

| Merits | Points to watch |
|---|---|
| Code is reused without changing the parent | It may be hard to see where a method is defined |
| Follows the natural structure of many problems | A change in the parent affects every child |
| Common behaviour is written and tested once | Use it only for a real "is a" relationship |

# 5.4 Polymorphism

A **polymorphic** function can operate on arguments of **more than one type**. If all the operations in the function body can be applied to a type, then the function can be applied to that type (**duck typing**). Many built-in operations are polymorphic: `+` adds numbers and joins strings; `len` works for strings, lists and dictionaries.

:::note Example 8 (one function, many types)
```
class Point:
    def __init__(self, x=0, y=0):
        self.x, self.y = x, y
    def __str__(self):
        return "({0}, {1})".format(self.x, self.y)
    def __add__(self, other):
        return Point(self.x + other.x, self.y + other.y)
    def __rmul__(self, k):
        return Point(k * self.x, k * self.y)
    def reverse(self):
        self.x, self.y = self.y, self.x

def mul_add(k, y, z):                   # needs only * and +
    return k * y + z

def front_and_back(front):              # needs only a reverse method
    import copy
    back = copy.copy(front)
    back.reverse()
    print(str(front) + str(back))

print(mul_add(3, 2, 1))                 # numbers
print(mul_add(2, "ab", "c"))            # strings
print(mul_add(2, Point(3, 4), Point(5, 7)))
front_and_back([1, 2, 3, 4])            # a list has a reverse method
front_and_back(Point(3, 4))             # and so has our Point
```
**Output:**
```
7
ababc
(11, 15)
[1, 2, 3, 4][4, 3, 2, 1]
(3, 4)(4, 3)
```
2 × (3, 4) + (5, 7) = **(11, 15)**.
:::

**Polymorphism through inheritance:** the same call `p.describe()` runs a different method for each kind of object.

```
from people import Person, Student, Teacher

group = [Person("Kiran", 40), Student("Asha", 19, "1VT25CS001", [78, 85, 92]),
         Teacher("Meena", 35, "Python")]
for p in group:
    print(p.describe())
```
**Output:**
```
Kiran, 40 years
Asha, 19 years, USN 1VT25CS001
Meena, 35 years, teaches Python
```

| Point | Operator overloading | Method overriding |
|---|---|---|
| Meaning | An operator gets a meaning for our class | A child replaces a method of its parent |
| Needs inheritance? | No | Yes |
| Written as | `\_\_add\_\_`, `\_\_eq\_\_`, ... | A method with the same name in the child class |

# 5.5 Exceptions

An **exception** is a **runtime error**. When it occurs, Python creates an **exception object**; if the program does not handle it, the program **stops** and prints a **traceback**. The last line of the traceback gives the type of the exception and a message.

| Exception | Raised when | Example |
|---|---|---|
| `ZeroDivisionError` | Division by zero | `55 / 0` |
| `IndexError` | An index is out of range | `[1, 2][5]` |
| `KeyError` | A key is not in the dictionary | `{"a": 1}["b"]` |
| `ValueError` | Right type, unsuitable value | `int("abc")` |
| `TypeError` | Wrong type of operand | `"a" + 1` |
| `NameError` | The name is not defined | `print(xyz)` |
| `AttributeError` | The object has no such attribute | `(1, 2).append(3)` |
| `FileNotFoundError` | The file does not exist | `open("no.txt")` |
| `AssertionError` | The condition of an `assert` is false | `assert 1 > 2` |

## 5.5.1 Catching exceptions

To handle an exception, put the risky statements in a **try** block and the action to be taken in an **except** block.

```
try:
    statements that may raise an exception
except ValueError:
    runs only if a ValueError occurred in the try block
except (KeyError, IndexError) as e:
    one block for several types; e is the exception object
else:
    runs only if there was no exception                  (optional)
finally:
    always runs, with or without an exception            (optional)
```

:::fig Flow of a try statement
type: draw
size: 460 150
poly 170 122 290 122 290 144 170 144 fill=cream thin
text 230 130 "try block" center bold size=8
arrow 200 122 110 100 navy
arrow 260 122 350 100 navy
text 104 112 "exception raised" center size=7
text 360 112 "no exception" center size=7
poly 40 74 180 74 180 98 40 98 fill=pink thin
text 110 83 "matching except block" center size=8
poly 280 74 420 74 420 98 280 98 fill=green thin
text 350 83 "else block" center size=8
arrow 110 74 200 52 navy
arrow 350 74 260 52 navy
poly 160 28 300 28 300 50 160 50 fill=blue thin
text 230 36 "finally block (always runs)" center size=8
arrow 230 28 230 14 navy
text 230 4 "rest of the program" center size=7.5
:::

If no `except` clause matches, the `finally` block runs and the exception is then passed on to the **caller** of the function, and so on up the **chain of calls**, until it is handled or the program stops.

:::note Example 9 (ask again until the input is right)
```
def read_divisor():
    while True:
        try:
            n = int(input("Divide 100 by: "))
            answer = 100 / n
        except ValueError:
            print("   Please type a whole number")
        except ZeroDivisionError as e:
            print("   Not possible:", e)
        else:
            return answer               # no exception occurred

print("Answer =", read_divisor())
```
**Output:**
```
Divide 100 by: ten
   Please type a whole number
Divide 100 by: 0
   Not possible: division by zero
Divide 100 by: 8
Answer = 12.5
```
:::

:::note Example 10 (else and finally)
```
def lines_in(filename):
    try:
        f = open(filename)
    except FileNotFoundError:
        print(filename, "is not there")
        return 0
    else:
        count = len(f.readlines())
        f.close()
        return count
    finally:
        print("Finished with", filename)

print(lines_in("shapes.py"), "lines")
print(lines_in("missing.txt"), "lines")
```
**Output:**
```
Finished with shapes.py
24 lines
missing.txt is not there
Finished with missing.txt
0 lines
```
The `finally` block runs even though each of the other blocks executes `return`. It is the right place to release resources such as files and network connections.
:::

## 5.5.2 Raising our own exceptions

When a function finds a condition that it cannot handle, it can **raise** an exception itself. The statement is `raise ExceptionType("message")`. The function stops at once, and the caller may catch the exception.

:::note Example 11 (validate an age)
```
def set_age(age):
    if age < 0:
        raise ValueError("{0} is not a valid age".format(age))
    return age

for a in (21, -5):
    try:
        print("Age accepted:", set_age(a))
    except ValueError as e:
        print("Rejected:", e)
```
**Output:**
```
Age accepted: 21
Rejected: -5 is not a valid age
```
:::

**Exceptions of our own type** are classes that inherit from `Exception`:

:::note Example 12 (a user-defined exception)
```
class InsufficientBalance(Exception):
    def __init__(self, needed):
        super().__init__("short by Rs. {0}".format(needed))
        self.needed = needed

def withdraw(balance, amount):
    if amount > balance:
        raise InsufficientBalance(amount - balance)
    return balance - amount

try:
    print("Balance:", withdraw(500, 200))
    print("Balance:", withdraw(300, 1000))
    print("This line is never reached")
except InsufficientBalance as e:
    print("Withdrawal refused,", e)
```
**Output:**
```
Balance: 300
Withdrawal refused, short by Rs. 700
```
:::

**The assert statement:** `assert condition, "message"` raises an `AssertionError` if the condition is false. It checks assumptions while a program is being developed.

:::note Example 13 (Lab program 7: function DivExp)
DivExp takes a and b and returns c = a/b. It has an assertion for a > 0 and raises an exception when b = 0.
```
def DivExp(a, b):
    assert a > 0, "a must be greater than 0"
    if b == 0:
        raise ZeroDivisionError("b must not be 0")
    return a / b

for text in ("10 4", "-3 5", "7 0", "x 2"):
    try:
        a, b = [int(v) for v in text.split()]
        print("a, b =", text, " c =", DivExp(a, b))
    except AssertionError as e:
        print("a, b =", text, " Assertion failed:", e)
    except ZeroDivisionError as e:
        print("a, b =", text, " Division error:", e)
    except ValueError:
        print("a, b =", text, " Not integers")
```
**Output:**
```
a, b = 10 4  c = 2.5
a, b = -3 5  Assertion failed: a must be greater than 0
a, b = 7 0  Division error: b must not be 0
a, b = x 2  Not integers
```
The pairs are written in the program here; in the laboratory read them with `input()`.
:::

| Point | `raise` | `assert` |
|---|---|---|
| Purpose | Report a problem to the caller | Check an assumption while testing |
| Exception | Any type we choose | Always AssertionError |
| Can be switched off? | No | Yes, with the option `python -O` |

**Good practice:** catch only the exceptions you expect, and name their types; keep the `try` block short; never use a bare `except:` that hides every error; put a clear message in each exception you raise.

:::panel
**Practice (with answers):**
1. After `b2 = copy.copy(b1)`, is `b1.corner is b2.corner` True? Answer: yes; a shallow copy shares inner objects.
2. Which method does `a - b` call? Answer: `\_\_sub\_\_` of a.
3. What is 10:55:50 + 0:10:15 as a MyTime? Answer: 11:06:05.
4. Which block of a try statement always runs? Answer: finally.
5. Which exception does `int("3.5")` raise? Answer: ValueError.
6. What does `super().\_\_init\_\_()` do? Answer: it runs the initialiser of the parent class.
7. How is a new exception type defined? Answer: as a class that inherits from Exception.
:::

# Quick Revision

:::panel
- Objects are mutable: attributes can be changed directly or by methods.
- `is`: the same object (shallow equality); equal contents: deep equality, defined through `\_\_eq\_\_`.
- copy.copy shares inner objects; copy.deepcopy copies everything.
- Pure function: returns a new object, no side effects; modifier: changes its object.
- Generalization: time as a number in base 60; convert, calculate, convert back.
- Operator overloading: `\_\_add\_\_`, `\_\_sub\_\_`, `\_\_mul\_\_`, `\_\_rmul\_\_`, `\_\_eq\_\_`, `\_\_lt\_\_`, `\_\_str\_\_`.
- Inheritance: `class Child(Parent)`, `super()`, overriding, "is a" relationship.
- Polymorphism: one function or call works with many types.
- try, except, else, finally; raise; assert; own exceptions inherit from Exception.
:::

# 5.6 Important Exam Questions

:::panel
1. "Objects are mutable." Explain with a Rectangle class.
2. Differentiate between shallow equality and deep equality with examples.
3. Differentiate between shallow copy and deep copy with diagrams and a program.
4. Explain pure functions and modifiers with a time class. Which is preferred, and why?
5. What is generalization? Explain how it simplifies the addition of two times.
6. What is operator overloading? Write a program to overload `+` and `\*` for a Point class.
7. Write a class Complex and a program to add N complex numbers.
8. What is inheritance? Explain overriding and `super()` with a program.
9. Explain polymorphism with two examples.
10. What are exceptions? Explain try, except, else and finally with a program.
11. How are exceptions raised? Write a program with a user-defined exception.
12. Write a function DivExp with an assertion for a > 0 and an exception for b = 0.
:::

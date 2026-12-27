---
code: 1BPLC105B
subject: Python Programming
scheme: VTU 2025 Scheme
module: 2
title: Strings, Tuples and Lists
syllabus: Strings: working with strings as single things and with their parts, length, traversal and the for loop, slices, comparison, immutability, in and not in, a find function, looping and counting, optional parameters, the built-in find method, split, cleaning up strings, the format method. Tuples: grouping data, tuple assignment, tuples as return values, composability of data structures. Lists: values, accessing elements, length, membership, operations, slices, mutability, deletion, objects and references, aliasing, cloning, lists and for loops, list parameters, list methods, pure functions and modifiers, functions that produce lists, strings and lists, list and range, nested lists, matrices. (Text: Wentworth, Elkner, Downey and Meyers, chapters 5.1 to 5.3)
---

# 2.1 Strings

Strings, lists and tuples are **compound data types**: they are made up of smaller pieces. A string can be treated as a single thing, or its individual characters can be used.

## 2.1.1 Working with strings as single things

A string is an **object**, and it has its own **methods**: functions attached to it, called with the **dot notation** `string.method()`. The original string is not changed; a method returns a **new** string.

| Method | Result | Example | Value |
|---|---|---|---|
| `upper()`, `lower()` | All letters in upper or lower case | `"Vtu".upper()` | 'VTU' |
| `capitalize()`, `title()` | First letter, or first letter of each word, in upper case | `"data base".title()` | 'Data Base' |
| `swapcase()` | Cases exchanged | `"PyThon".swapcase()` | 'pYtHON' |
| `strip()` | Spaces removed from both ends | `"  hi ".strip()` | 'hi' |
| `replace(a, b)` | Every a replaced by b | `"banana".replace("a", "o")` | 'bonono' |
| `count(s)` | Number of occurrences of s | `"banana".count("an")` | 2 |
| `startswith(s)`, `endswith(s)` | True or False | `"a.py".endswith(".py")` | True |
| `isdigit()`, `isalpha()` | Are all characters digits, or letters? | `"2025".isdigit()` | True |
| `center(w)`, `ljust(w)`, `rjust(w)` | Padded with spaces to width w | `"ab".rjust(5)` | '   ab' |

## 2.1.2 Working with the parts of a string; length

The **indexing operator** `[ ]` selects one character. The **index** starts at **0**. Negative indices count from the end: `-1` is the last character. `len()` gives the number of characters.

:::fig Indices and a slice of the string "PYTHON"
type: draw
size: 460 92
poly 110 40 150 40 150 66 110 66 fill=blue thin
poly 150 40 190 40 190 66 150 66 fill=cream thin
poly 190 40 230 40 230 66 190 66 fill=cream thin
poly 230 40 270 40 270 66 230 66 fill=cream thin
poly 270 40 310 40 310 66 270 66 fill=blue thin
poly 310 40 350 40 350 66 310 66 fill=blue thin
text 130 49 "P" center bold size=11
text 170 49 "Y" center bold size=11
text 210 49 "T" center bold size=11
text 250 49 "H" center bold size=11
text 290 49 "O" center bold size=11
text 330 49 "N" center bold size=11
text 100 72 "index" right size=7
text 130 72 "0" center size=7.5
text 170 72 "1" center size=7.5
text 210 72 "2" center size=7.5
text 250 72 "3" center size=7.5
text 290 72 "4" center size=7.5
text 330 72 "5" center size=7.5
text 100 29 "negative index" right size=7
text 130 29 "-6" center size=7.5
text 170 29 "-5" center size=7.5
text 210 29 "-4" center size=7.5
text 250 29 "-3" center size=7.5
text 290 29 "-2" center size=7.5
text 330 29 "-1" center size=7.5
pline 150 22 150 16 270 16 270 22 thin red
text 210 4 "slice [1:4] is 'YTH'" center size=7.5
:::

```
>>> s = "PYTHON"
>>> s[0], s[5], s[-1], s[-2]
('P', 'N', 'N', 'O')
>>> len(s)
6
>>> s[len(s) - 1]           # the last character
'N'
>>> s[6]
IndexError: string index out of range
```

## 2.1.3 Traversal and the for loop

**Traversal** means processing a string **one character at a time**, from the beginning to the end.

| With while (index) | With for (item) | With enumerate |
|---|---|---|
| `i = 0` | `for ch in s:` | `for i, ch in enumerate(s):` |
| `while i < len(s):` | `    print(ch)` | `    print(i, ch)` |
| `    print(s[i])` | | |
| `    i += 1` | | |

The `for` loop is shorter and cannot go past the end of the string. `enumerate` gives the index and the character together.

:::note Example 1 (concatenation in a loop: the ducklings)
```
for letter in "JKLO":
    if letter == "O":
        print(letter + "uack", end=" ")     # Ouack, not Oack
    else:
        print(letter + "ack", end=" ")
print()
```
**Output:**
```
Jack Kack Lack Ouack
```
:::

## 2.1.4 Slices

A **slice** `s[n:m]` is the part from index n **up to but not including** index m. If n is omitted, the slice starts at the beginning; if m is omitted, it goes to the end. A third number is the **step**.

```
>>> s = "Pirates of the Caribbean"
>>> s[0:7], s[11:14], s[15:]
('Pirates', 'the', 'Caribbean')
>>> s[:7], s[:]
('Pirates', 'Pirates of the Caribbean')
>>> s[::2]                  # every second character
'Prtso h aiba'
>>> "VTU"[::-1]             # step -1 reverses a string
'UTV'
>>> s[5:100]                # a slice may go past the end without an error
'es of the Caribbean'
```

:::note Example 2 (palindrome test)
```
def is_palindrome(word):
    word = word.lower()
    return word == word[::-1]

w = input("Word: ")
print(w, "is a palindrome" if is_palindrome(w) else "is not a palindrome")
```
**Output:**
```
Word: Malayalam
Malayalam is a palindrome
```
:::

## 2.1.5 String comparison

The operators `==`, `<`, `>` compare strings in **lexicographical order**: similar to dictionary order, but **all upper-case letters come before all lower-case letters** (character codes: `ord("A")` is 65, `ord("a")` is 97). Convert both strings to one case before comparing.

```
>>> "apple" < "banana", "Zebra" < "apple"
(True, True)
>>> "Zebra".lower() < "apple".lower()
False
>>> ord("A"), ord("a"), chr(66)
(65, 97, 'B')
```

## 2.1.6 Strings are immutable

An existing string **cannot be changed**. To "change" it, create a new string.

```
>>> greeting = "Hello, world!"
>>> greeting[0] = "J"
TypeError: 'str' object does not support item assignment
>>> new = "J" + greeting[1:]
>>> new
'Jello, world!'
```

## 2.1.7 The in and not in operators

`in` tests whether one string is a **substring** of another; `not in` is the opposite. The empty string is a substring of every string.

:::note Example 3 (remove the vowels)
```
def remove_vowels(phrase):
    result = ""
    for ch in phrase:
        if ch not in "aeiouAEIOU":
            result += ch
    return result

print("apple" in "pineapple", "x" in "pineapple")
print(remove_vowels("Operating Systems"))
```
**Output:**
```
True False
prtng Systms
```
:::

## 2.1.8 A find function, looping and counting, optional parameters

Our own `find` returns the index of the first occurrence of a character, or `-1`. It is an example of a **eureka (short-circuit) traversal**: it returns as soon as it finds what it is looking for.

An **optional parameter** has a **default value** in the header, used when the call does not supply that argument.

:::note Example 4 (find and count functions)
```
def find(strng, ch, start=0, end=None):
    """Index of ch in strng[start:end], or -1."""
    ix = start
    if end is None:
        end = len(strng)
    while ix < end:
        if strng[ix] == ch:
            return ix
        ix += 1
    return -1

def count_letter(strng, ch):
    count = 0
    for c in strng:
        if c == ch:
            count += 1
    return count

print(find("Compsci", "p"), find("Compsci", "x"))
print(find("banana", "a", 2), find("banana", "a", 2, 3))
print(count_letter("banana", "a"))
```
**Output:**
```
3 -1
3 -1
3
```
The second line starts the search at index 2: "a" is found at 3; in the range 2 to 3 (exclusive) it does not occur.
:::

## 2.1.9 The built-in find method

`s.find(sub, start, end)` does everything our function does and also finds **substrings**. It returns `-1` if the substring is absent. `s.index(sub)` is similar but raises a `ValueError`.

```
>>> "banana".find("nan"), "banana".find("na", 3), "banana".find("z")
(2, 4, -1)
```

## 2.1.10 The split and join methods

`split()` breaks a string into a **list of words** at white space, or at a given **delimiter**. `join` is its inverse: `glue.join(list)`.

```
>>> "Well I never did".split()
['Well', 'I', 'never', 'did']
>>> "12/08/2025".split("/")
['12', '08', '2025']
>>> "-".join(["12", "08", "2025"])
'12-08-2025'
```

## 2.1.11 Cleaning up your strings

Text often contains punctuation. The `string` module supplies `string.punctuation`; keep only the characters that are not in it, then split.

:::note Example 5 (Lab program 9: text analysis tool)
```
import string

def clean(text):
    """A copy of text in lower case, without punctuation."""
    result = ""
    for ch in text:
        if ch not in string.punctuation:
            result += ch
    return result.lower()

para = "Python is easy. Python is powerful! Is Python free? Yes."
words = clean(para).split()
sentences = para.count(".") + para.count("!") + para.count("?")
freq = {}
for w in words:
    freq[w] = freq.get(w, 0) + 1
longest = max(words, key=len)
print("Words:", len(words), " Sentences:", sentences)
print("Longest word:", longest)
for w in sorted(freq):
    print(w.ljust(10), freq[w])
```
**Output:**
```
Words: 10  Sentences: 4
Longest word: powerful
easy       1
free       1
is         3
powerful   1
python     3
yes        1
```
`freq` is a dictionary (Module 3): each word is a key and its count the value.
:::

## 2.1.12 The string format method

`format` replaces the **placeholders** `{ }` of a template string by its arguments. A number inside the braces is the index of the argument; after a colon comes the **format specification**.

| Specification | Meaning | Example | Result |
|---|---|---|---|
| `<`, `>`, `^` with a width | Left, right or centre alignment | `"{0:>6}".format("ab")` | '    ab' |
| `.2f` | Float with 2 decimals | `"{0:.2f}".format(3.14159)` | '3.14' |
| `d`, `b`, `x` | Decimal, binary, hexadecimal integer | `"{0:b} {0:x}".format(26)` | '11010 1a' |
| `,` | Thousands separator | `"{0:,}".format(1234567)` | '1,234,567' |

```
>>> "His name is {0} and he is {1} years old.".format("Arthur", 25)
'His name is Arthur and he is 25 years old.'
>>> name, marks = "Asha", 91.456
>>> f"{name} scored {marks:.1f}"            # an f-string: the modern short form
'Asha scored 91.5'
```

:::note Example 6 (a table laid out with format)
```
layout = "{0:>3}{1:>6}{2:>8}{3:>10.4f}"
print("  i  i**2    i**3   sqrt(i)")
for i in range(1, 6):
    print(layout.format(i, i ** 2, i ** 3, i ** 0.5))
```
**Output:**
```
  i  i**2    i**3   sqrt(i)
  1     1       1    1.0000
  2     4       8    1.4142
  3     9      27    1.7321
  4    16      64    2.0000
  5    25     125    2.2361
```
:::

:::note Example 7 (Lab program 3b: frequency of each digit)
```
number = input("Enter a multi-digit number: ")
for d in "0123456789":
    n = number.count(d)
    if n > 0:
        print("Digit {0} occurs {1} time(s)".format(d, n))
```
**Output:**
```
Enter a multi-digit number: 2025120
Digit 0 occurs 2 time(s)
Digit 1 occurs 1 time(s)
Digit 2 occurs 3 time(s)
Digit 5 occurs 1 time(s)
```
:::

# 2.2 Tuples

## 2.2.1 Tuples are used for grouping data

A **tuple** is a **comma-separated sequence of values**, usually enclosed in parentheses. It groups related data into a **single compound value** (a record). Tuples support the same sequence operations as strings (index, slice, `len`, `in`, `+`, `\*`) and are **immutable**.

```
>>> julia = ("Julia", "Roberts", 1967, "Duplicity", 2009)
>>> julia[2], len(julia), julia[:2]
(1967, 5, ('Julia', 'Roberts'))
>>> julia[0] = "X"
TypeError: 'tuple' object does not support item assignment
>>> julia = julia[:3] + ("Eat Pray Love", 2010) + julia[5:]     # build a new tuple
>>> julia
('Julia', 'Roberts', 1967, 'Eat Pray Love', 2010)
>>> type((5)), type((5,))       # a one-element tuple needs the comma
(<class 'int'>, <class 'tuple'>)
```

## 2.2.2 Tuple assignment

A tuple of variables on the left of an assignment receives the values of the tuple on the right (**tuple unpacking**). The number of variables must equal the number of values. All the expressions on the right are evaluated first, so two variables can be **swapped in one line**.

```
>>> bob = ("Bob", 19, "CS")     # packing
>>> name, age, branch = bob     # unpacking
>>> name, branch
('Bob', 'CS')
>>> a, b = 5, 9
>>> a, b = b, a                 # swap without a temporary variable
>>> a, b
(9, 5)
>>> x, y = 1, 2, 3
ValueError: too many values to unpack (expected 2)
```

## 2.2.3 Tuples as return values

A function returns only one value, but that value can be a **tuple**, so it effectively returns several results.

:::note Example 8 (Lab program 3a: mean, variance and standard deviation)
Variance is the mean of the squared deviations: Σ(x − mean)²/N; the standard deviation is its square root.
```
def statistics(data):
    n = len(data)
    mean = sum(data) / n
    variance = sum([(x - mean) ** 2 for x in data]) / n
    return mean, variance, variance ** 0.5

n = int(input("How many numbers? "))
values = []
for i in range(n):
    values.append(float(input("Number: ")))
m, v, sd = statistics(values)
print("Mean = {0:.2f}, variance = {1:.2f}, standard deviation = {2:.4f}".format(m, v, sd))
```
**Output:**
```
How many numbers? 5
Number: 4
Number: 8
Number: 6
Number: 5
Number: 7
Mean = 6.00, variance = 2.00, standard deviation = 1.4142
```
Check: mean = 30/5 = 6; squared deviations 4 + 4 + 0 + 1 + 1 = 10; variance = 10/5 = **2**; √2 = **1.4142**.
:::

## 2.2.4 Composability of data structures

Items of a tuple or list can themselves be tuples, lists or dictionaries: data structures can be **nested** to describe complicated things. In the next example each film is a pair, and the films form a list inside the tuple.

```
>>> star = ("Julia", 1967, [("Duplicity", 2009), ("Notting Hill", 1999)])
>>> star[2][1]
('Notting Hill', 1999)
>>> star[2][1][0]
'Notting Hill'
```

# 2.3 Lists

## 2.3.1 List values, accessing elements, length and membership

A **list** is an **ordered collection of values**, enclosed in square brackets. Its values (**elements** or items) may be of different types, and may be lists (**nested list**). `[]` is the **empty list**.

```
>>> marks = [78, 65, 91]
>>> mixed = ["hello", 2.0, 5, [10, 20]]
>>> marks[0], marks[-1], mixed[3][1]    # indexing works as for strings
(78, 91, 20)
>>> len(marks), len(mixed)              # the nested list counts as one element
(3, 4)
>>> 91 in marks, 20 in mixed            # membership looks at the top level only
(True, False)
>>> marks[1.0]
TypeError: list indices must be integers or slices, not float
```

## 2.3.2 List operations and slices

`+` **concatenates** lists and `\*` **repeats** a list. Slices work as for strings and give a **new list**.

```
>>> [1, 2, 3] + [4, 5]
[1, 2, 3, 4, 5]
>>> [0] * 4
[0, 0, 0, 0]
>>> a = ["a", "b", "c", "d", "e", "f"]
>>> a[1:3], a[:2], a[3:], a[::-1]
(['b', 'c'], ['a', 'b'], ['d', 'e', 'f'], ['f', 'e', 'd', 'c', 'b', 'a'])
```

## 2.3.3 Lists are mutable; list deletion

Unlike strings, an element or a slice of a list **can be changed** by assignment. `del` removes an element or a slice.

```
>>> fruit = ["banana", "apple", "quince"]
>>> fruit[0] = "pear"
>>> fruit[1:2] = ["orange", "fig"]      # replace one element by two
>>> fruit
['pear', 'orange', 'fig', 'quince']
>>> del fruit[1]
>>> fruit
['pear', 'fig', 'quince']
```

## 2.3.4 Objects and references; aliasing; cloning

A variable holds a **reference** to an object. `is` tests whether two names refer to the **same object**; `==` tests whether the objects have **equal values**.

- **Aliasing:** after `b = a` both names refer to one list. A change through one name is seen through the other.
- **Cloning:** `b = a[:]` (or `a.copy()`, `list(a)`) makes a new list with the same elements, so the original is safe.

:::fig State diagrams: aliasing (left) and cloning (right)
type: draw
size: 460 92
text 28 62 "a" center bold size=10
text 28 28 "b" center bold size=10
arrow 38 66 88 54 navy
arrow 38 32 88 44 navy
poly 90 36 122 36 122 60 90 60 fill=blue thin
poly 122 36 154 36 154 60 122 60 fill=blue thin
poly 154 36 186 36 186 60 154 60 fill=blue thin
text 106 44 "81" center size=9
text 138 44 "82" center size=9
text 170 44 "83" center size=9
text 108 4 "b = a : one list, two names" center size=7.5
text 268 62 "a" center bold size=10
text 268 24 "b" center bold size=10
arrow 278 66 328 66 navy
arrow 278 28 328 28 navy
poly 330 54 362 54 362 78 330 78 fill=blue thin
poly 362 54 394 54 394 78 362 78 fill=blue thin
poly 394 54 426 54 426 78 394 78 fill=blue thin
text 346 62 "81" center size=9
text 378 62 "82" center size=9
text 410 62 "83" center size=9
poly 330 16 362 16 362 40 330 40 fill=green thin
poly 362 16 394 16 394 40 362 40 fill=green thin
poly 394 16 426 16 426 40 394 40 fill=green thin
text 346 24 "81" center size=9
text 378 24 "82" center size=9
text 410 24 "83" center size=9
text 348 4 "b = a[:] : two separate lists" center size=7.5
:::

```
>>> a = [81, 82, 83]
>>> b = a                   # alias
>>> c = a[:]                # clone
>>> a is b, a is c, a == c
(True, False, True)
>>> b[0] = 5
>>> a, c
([5, 82, 83], [81, 82, 83])
```

A slice makes a **shallow copy**: nested lists inside it are still shared (see Module 5).

## 2.3.5 Lists and for loops; list parameters

`for item in a\_list:` visits every element. To **change** the elements, use the index, from `range(len(a\_list))` or `enumerate`.

Passing a list as an argument passes a **reference**, not a copy. The parameter is an **alias**, so a change made inside the function is seen by the caller.

```
def double_stuff(a_list):
    """Overwrite each element of a_list with double its value."""
    for idx, val in enumerate(a_list):
        a_list[idx] = 2 * val

things = [2, 5, 9]
double_stuff(things)
print(things)
```
**Output:**
```
[4, 10, 18]
```

## 2.3.6 List methods

| Method | Effect on `a = [5, 27, 3, 12]` | Result |
|---|---|---|
| `a.append(9)` | Adds one element at the end | [5, 27, 3, 12, 9] |
| `a.insert(1, 7)` | Inserts 7 at index 1 | [5, 7, 27, 3, 12] |
| `a.extend([1, 2])` | Adds all the elements of another list | [5, 27, 3, 12, 1, 2] |
| `a.remove(27)` | Removes the first 27 (ValueError if absent) | [5, 3, 12] |
| `a.pop()`, `a.pop(0)` | Removes and **returns** the last element, or the one at index 0 | returns 12, or 5 |
| `a.index(3)`, `a.count(3)` | Position, and number of occurrences | 2, and 1 |
| `a.sort()`, `a.reverse()` | Sorts, or reverses, **in place**; returns None | [3, 5, 12, 27]; [12, 3, 27, 5] |
| `a.clear()` | Removes all the elements | [] |

:::note Example 9 (Lab program 2b: operations on a list)
```
nums = [10, 20, 30, 40]
nums.insert(2, 25)
print("After inserting 25 at index 2:", nums)
nums.remove(40)
print("After removing 40:            ", nums)
nums.append(50)
print("After appending 50:           ", nums)
print("Length of the list:           ", len(nums))
print("Popped element:               ", nums.pop())
nums.clear()
print("After clearing:               ", nums)
```
**Output:**
```
After inserting 25 at index 2: [10, 20, 25, 30, 40]
After removing 40:             [10, 20, 25, 30]
After appending 50:            [10, 20, 25, 30, 50]
Length of the list:            5
Popped element:                50
After clearing:                []
```
:::

A common mistake is `a = a.sort()`: the method returns `None`, so the list is lost. Use `a.sort()` alone, or `b = sorted(a)` for a sorted copy.

## 2.3.7 Pure functions and modifiers

| Point | Pure function | Modifier |
|---|---|---|
| Effect on arguments | None: no side effects | Changes the list passed to it |
| Result | Returns a new list | Usually returns None |
| Merit | Easier to understand, less error-prone | Saves memory when the list is large |
| Built-in example | `sorted(a)` | `a.sort()` |

**Functions that produce lists** follow one pattern: start with an empty list, append each new element in a loop, and return the list.

:::note Example 10 (pure version, and the list-producing pattern)
```
def doubled(a_list):                    # pure function
    new_list = []
    for value in a_list:
        new_list.append(2 * value)
    return new_list

def primes_up_to(n):                    # produces a list
    result = []
    for k in range(2, n + 1):
        if all(k % p != 0 for p in result):
            result.append(k)
    return result

things = [2, 5, 9]
print(doubled(things), things)          # things is unchanged
print(primes_up_to(30))
```
**Output:**
```
[4, 10, 18] [2, 5, 9]
[2, 3, 5, 7, 11, 13, 17, 19, 23, 29]
```
:::

:::note Example 11 (Lab program 5: marks from highest to lowest by bubble sort)
Adjacent marks are exchanged when they are in the wrong order. After each pass the smallest remaining mark is at the end.
```
marks = []
for i in range(6):
    marks.append(int(input("Marks in subject {0}: ".format(i + 1))))
n = len(marks)
for p in range(n - 1):
    for j in range(n - 1 - p):
        if marks[j] < marks[j + 1]:
            marks[j], marks[j + 1] = marks[j + 1], marks[j]
print("Highest to lowest:", marks)
print("Total =", sum(marks), " Average = {0:.2f}".format(sum(marks) / n))
```
**Output:**
```
Marks in subject 1: 67
Marks in subject 2: 89
Marks in subject 3: 45
Marks in subject 4: 92
Marks in subject 5: 78
Marks in subject 6: 56
Highest to lowest: [92, 89, 78, 67, 56, 45]
Total = 427  Average = 71.17
```
Comparisons: 5 + 4 + 3 + 2 + 1 = **15** for six marks.
:::

## 2.3.8 Strings and lists; list and range

- `list("VTU")` gives `['V', 'T', 'U']`; `split` and `join` convert between a string and a list of words.
- `range(...)` is a **lazy (promise) object**: it produces its values only when needed. `list(range(...))` makes the whole list.

```
>>> range(10, 20, 3)
range(10, 20, 3)
>>> list(range(10, 20, 3))
[10, 13, 16, 19]
>>> [x ** 2 for x in range(6) if x % 2 == 0]     # list comprehension
[0, 4, 16]
```

## 2.3.9 Nested lists and matrices

A **matrix** is represented as a **list of rows**, each row a list. `mx[1]` is a row; `mx[1][2]` is the element in row 1, column 2.

```
>>> mx = [[1, 2, 3], [4, 5, 6], [7, 8, 9]]
>>> mx[1], mx[1][2]
([4, 5, 6], 6)
>>> [row[0] for row in mx]              # first column
[1, 4, 7]
```

:::note Example 12 (matrix multiplication and transpose)
Element (i, j) of C = AB is the sum of A[i][k] × B[k][j] over k.
```
A = [[1, 2], [3, 4]]
B = [[5, 6], [7, 8]]
C = [[0, 0], [0, 0]]
for i in range(2):
    for j in range(2):
        for k in range(2):
            C[i][j] += A[i][k] * B[k][j]
for row in C:
    print(row)
T = [[A[r][c] for r in range(2)] for c in range(2)]
print("Transpose of A:", T)
```
**Output:**
```
[19, 22]
[43, 50]
Transpose of A: [[1, 3], [2, 4]]
```
Check: C[0][0] = 1 × 5 + 2 × 7 = **19** and C[1][1] = 3 × 6 + 4 × 8 = **50**.
:::

:::note Example 13 (Lab program 11: student grade tracker)
```
students = []                           # list of (name, marks) tuples
n = int(input("Number of students: "))
for i in range(n):
    name = input("Name: ")
    marks = float(input("Marks: "))
    students.append((name, marks))

total = 0
topper = students[0]
print("{0:<10}{1:>6}  {2}".format("Name", "Marks", "Grade"))
for name, marks in students:
    total += marks
    if marks > topper[1]:
        topper = (name, marks)
    grade = "A" if marks >= 80 else "B" if marks >= 60 else "C"
    print("{0:<10}{1:>6.1f}  {2}".format(name, marks, grade))
print("Class average = {0:.2f}".format(total / n))
print("Topper:", topper[0], "with", topper[1])
```
**Output:**
```
Number of students: 3
Name: Asha
Marks: 88
Name: Ravi
Marks: 73
Name: Meera
Marks: 94
Name       Marks  Grade
Asha        88.0  A
Ravi        73.0  B
Meera       94.0  A
Class average = 85.00
Topper: Meera with 94.0
```
:::

| Point | String | Tuple | List |
|---|---|---|---|
| Written as | `"abc"` | `(1, 2, 3)` | `[1, 2, 3]` |
| Elements | Characters only | Any types | Any types |
| Mutable? | No | No | **Yes** |
| Typical use | Text | A fixed record; several return values | A collection that grows and changes |

:::panel
**Practice (with answers):**
1. What is `"Programming"[3:7]`? Answer: 'gram'.
2. What is `"Mississippi".count("ss")`? Answer: 2.
3. What does `"a,b,,c".split(",")` give? Answer: ['a', 'b', '', 'c'].
4. After `x = [1, 2]; y = x; y.append(3)`, what is x? Answer: [1, 2, 3], because y is an alias.
5. What does `print([3, 1, 2].sort())` display? Answer: None.
6. What is `(1, 2) + (3,)`? Answer: (1, 2, 3).
:::

# Quick Revision

:::panel
- Index from 0; -1 is the last; `s[n:m]` excludes m; `s[::-1]` reverses.
- Strings and tuples are immutable; lists are mutable.
- `find` returns -1 if absent; `split` gives a list; `join` makes a string; `format` fills placeholders.
- Optional parameters have default values in the function header.
- Tuple assignment swaps variables; a function can return a tuple of results.
- `is`: same object; `==`: equal value. `b = a` is an alias; `b = a[:]` is a clone.
- append, insert, extend, remove, pop, sort, reverse and clear change the list itself.
- Pure function: no side effects; modifier: changes its argument.
- Matrix: a list of row lists, `mx[row][col]`.
:::

# 2.4 Important Exam Questions

:::panel
1. Explain string indexing, negative indices and slicing with examples.
2. What does "strings are immutable" mean? How can a new version of a string be made?
3. Write a function that finds a character in a string, using optional parameters. Compare it with the built-in `find` method.
4. Explain the `split`, `join`, `strip` and `format` methods with examples.
5. What is a tuple? Explain tuple assignment and tuples as return values.
6. Explain any six list methods with examples.
7. Differentiate between aliasing and cloning of lists with state diagrams.
8. Differentiate between pure functions and modifiers with a program for each.
9. Write a program to compute the mean, variance and standard deviation of N numbers.
10. Write a program to arrange six marks from highest to lowest using bubble sort.
11. How are matrices represented in Python? Write a program to multiply two matrices.
12. Compare strings, tuples and lists.
:::

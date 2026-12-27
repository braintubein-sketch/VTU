---
code: 1BPLC105B
subject: Python Programming
scheme: VTU 2025 Scheme
module: 3
title: Dictionaries, NumPy and Files
syllabus: Dictionaries: dictionary operations, dictionary methods, aliasing and copying. NumPy: about, shape, slicing, masking, broadcasting, dtype. Files: about files, writing our first file, reading a file line-at-a-time, turning a file into a list of lines, reading the whole file at once, working with binary files, directories, fetching something from the Web. (Text: Wentworth, Elkner, Downey and Meyers, chapters 5.4, 6.1 to 6.5, 7.1 to 7.8)
---

# 3.1 Dictionaries

Strings, lists and tuples are **sequences**: their items are found by an integer index. A **dictionary** is Python's built-in **mapping type**: it maps **keys** to **values**. Each item is a **key-value pair**, written `key: value` inside braces `{ }`.

- **Keys** must be **unique** and of an **immutable** type: strings, numbers, or tuples of these. A list cannot be a key.
- **Values** may be of any type and may be repeated.
- A value is looked up **by its key**, not by a position. Python uses a fast technique called **hashing**, so lookup is quick even in a large dictionary.
- Since Python 3.7 a dictionary keeps the order in which the keys were inserted.

:::fig A dictionary maps keys to values
type: draw
size: 460 116
text 150 104 "keys" center bold size=8
text 310 104 "values" center bold size=8
poly 110 74 190 74 190 94 110 94 fill=blue thin
poly 110 44 190 44 190 64 110 64 fill=blue thin
poly 110 14 190 14 190 34 110 34 fill=blue thin
poly 270 74 350 74 350 94 270 94 fill=green thin
poly 270 44 350 44 350 64 270 64 fill=green thin
poly 270 14 350 14 350 34 270 34 fill=green thin
text 150 81 "'apples'" center size=8
text 150 51 "'bananas'" center size=8
text 150 21 "'oranges'" center size=8
text 310 81 "430" center size=8
text 310 51 "312" center size=8
text 310 21 "525" center size=8
arrow 190 84 270 84 navy
arrow 190 54 270 54 navy
arrow 190 24 270 24 navy
:::

## 3.1.1 Dictionary operations

```
>>> stock = {"apples": 430, "bananas": 312, "oranges": 525}
>>> stock["bananas"]                # look up a value by its key
312
>>> stock["pears"] = 217            # add a new pair
>>> stock["apples"] -= 30           # change the value of an existing key
>>> del stock["oranges"]            # remove a pair
>>> stock, len(stock)
({'apples': 400, 'bananas': 312, 'pears': 217}, 3)
>>> "pears" in stock, 217 in stock  # in tests the keys, not the values
(True, False)
>>> stock["grapes"]
KeyError: 'grapes'
```

A dictionary can be built from an empty one, `d = {}`, by adding pairs, or from a list of pairs: `dict([("one", 1), ("two", 2)])`.

## 3.1.2 Dictionary methods

| Method | Result for `d = {"one": 1, "two": 2}` |
|---|---|
| `d.keys()` | A view of the keys: one, two |
| `d.values()` | A view of the values: 1, 2 |
| `d.items()` | A view of the pairs: ('one', 1), ('two', 2) |
| `d.get("two")`, `d.get("six")` | 2; None (no error for a missing key) |
| `d.get("six", 0)` | 0, the default given as the second argument |
| `d.update({"six": 6})` | Adds or replaces pairs from another dictionary |
| `d.pop("one")` | Removes the key and returns its value, 1 |
| `d.copy()` | A new dictionary with the same pairs |
| `d.clear()` | Removes all the pairs |

```
>>> english = {"three": "tres", "one": "uno", "two": "dos"}
>>> for key in english:             # iterates over the keys
...     print(key, "->", english[key])
three -> tres
one -> uno
two -> dos
>>> for k, v in english.items():
...     print(k, v, end="; ")
three tres; one uno; two dos; 
>>> list(english.keys()), sorted(english)
(['three', 'one', 'two'], ['one', 'three', 'two'])
>>> english.get("four", "not found")
'not found'
```

:::note Example 1 (counting letters: the frequency table)
`get(ch, 0)` supplies 0 the first time a letter is met, so no special case is needed.
```
counts = {}
for ch in "Mississippi":
    counts[ch] = counts.get(ch, 0) + 1
print(counts)
items = list(counts.items())
items.sort()                    # upper case comes first
print(items)
```
**Output:**
```
{'M': 1, 'i': 4, 's': 4, 'p': 2}
[('M', 1), ('i', 4), ('p', 2), ('s', 4)]
```
:::

:::note Example 2 (Lab program 4: the 10 most frequent words of a text file)
The file `poem.txt`:
```
the cat and the dog and the bird saw the sun
a cat and a dog ran to the sun and the bird sang
sun and rain and the wind and a cat
```
```
import string

counts = {}
with open("poem.txt") as f:
    for line in f:
        for word in line.lower().split():
            word = word.strip(string.punctuation)
            if word:
                counts[word] = counts.get(word, 0) + 1

pairs = sorted(counts.items(), key=lambda p: p[1], reverse=True)
print(len(counts), "distinct words")
for word, n in pairs[:10]:
    print("{0:<8}{1}".format(word, n))
```
**Output:**
```
13 distinct words
the     7
and     7
cat     3
sun     3
a       3
dog     2
bird    2
saw     1
ran     1
to      1
```
The dictionary holds each distinct word with its frequency; the pairs are sorted by frequency in **reverse order**, and the slice `[:10]` takes the first ten.
:::

## 3.1.3 Aliasing and copying

Dictionaries are **mutable**, so aliasing must be watched. After `alias = opposites`, both names refer to the same dictionary. The method `copy()` makes a new (shallow) copy.

```
>>> opposites = {"up": "down", "right": "wrong", "yes": "no"}
>>> alias = opposites
>>> copy = opposites.copy()
>>> alias["right"] = "left"
>>> opposites["right"], copy["right"]
('left', 'wrong')
>>> alias is opposites, copy is opposites
(True, False)
```

:::note Example 3 (sparse matrix as a dictionary)
A matrix with mostly zeros is stored better as a dictionary whose keys are (row, column) tuples: only the non-zero elements are kept.
```
matrix = {(0, 3): 1, (2, 1): 2, (4, 3): 3}
for r in range(5):
    print([matrix.get((r, c), 0) for c in range(5)])
```
**Output:**
```
[0, 0, 0, 1, 0]
[0, 0, 0, 0, 0]
[0, 2, 0, 0, 0]
[0, 0, 0, 0, 0]
[0, 0, 0, 3, 0]
```
Three pairs are stored instead of 25 numbers.
:::

:::note Example 4 (memoisation: remembering computed values)
The recursive Fibonacci function repeats the same calls many times. A dictionary of known values (**memo**) avoids this.
```
already = {0: 0, 1: 1}
def fib(n):
    if n not in already:
        already[n] = fib(n - 1) + fib(n - 2)
    return already[n]
print(fib(40), "using", len(already), "stored values")
```
**Output:**
```
102334155 using 41 stored values
```
:::

| Point | List | Dictionary |
|---|---|---|
| Access | By position: `a[0]` | By key: `d["name"]` |
| Written as | `[10, 20]` | `{"x": 10, "y": 20}` |
| Index or key | Integers 0, 1, 2, ... | Any immutable value, unique |
| Searching for an item | Looks at the elements one by one | Direct lookup by hashing (fast) |
| Use | Ordered collection of similar items | Records, counting, look-up tables |

# 3.2 NumPy

## 3.2.1 About

**NumPy** (Numerical Python) is a widely used **third-party library** for scientific computing. Its main object is the **ndarray**, an n-dimensional **array** of values. Install it with `pip install numpy` and import it by its usual short name:

```
import numpy as np
```

| Point | Python list | NumPy array |
|---|---|---|
| Element types | May be mixed | All of **one type** (dtype) |
| Size | Can grow and shrink | Fixed when created |
| `a + b` | Joins the lists | Adds **element by element** |
| `a \* 2` | Repeats the list | Doubles every element |
| Speed and memory | Slower; more memory | Fast compiled code; compact storage |

```
>>> import numpy as np
>>> a = np.array([1, 2, 3, 4])
>>> print([1, 2, 3, 4] * 2)
[1, 2, 3, 4, 1, 2, 3, 4]
>>> print(a * 2, a + 10, a ** 2)
[2 4 6 8] [11 12 13 14] [ 1  4  9 16]
>>> print(a + np.array([10, 20, 30, 40]))
[11 22 33 44]
>>> print(a.sum(), a.mean(), a.max(), a.std())
10 2.5 4 1.118033988749895
```

Whole-array operations without explicit loops are called **vectorised** operations.

**Other ways to create arrays:**

```
>>> import numpy as np
>>> print(np.zeros(3), np.ones(2), np.arange(0, 10, 2))
[0. 0. 0.] [1. 1.] [0 2 4 6 8]
>>> print(np.linspace(0, 1, 5))         # 5 equally spaced values, both ends included
[0.   0.25 0.5  0.75 1.  ]
>>> print(np.zeros((2, 3)))
[[0. 0. 0.]
 [0. 0. 0.]]
```

## 3.2.2 Shape

`shape` is a **tuple with the length of the array along each dimension (axis)**. `ndim` is the number of dimensions and `size` the total number of elements. `reshape` gives the same elements a new shape: the **product of the dimensions must stay equal to the size**.

```
>>> import numpy as np
>>> a = np.array([[1, 2, 3], [4, 5, 6]])
>>> print(a.shape, a.ndim, a.size)      # 2 rows, 3 columns
(2, 3) 2 6
>>> b = np.arange(12).reshape(3, 4)
>>> print(b)
[[ 0  1  2  3]
 [ 4  5  6  7]
 [ 8  9 10 11]]
>>> print(b.reshape(2, -1).shape)       # -1: NumPy works out this length
(2, 6)
>>> print(a.T)                          # transpose
[[1 4]
 [2 5]
 [3 6]]
>>> np.arange(12).reshape(5, 2)
ValueError: cannot reshape array of size 12 into shape (5,2)
```

:::fig Axes of a 2-D array of shape (3, 4)
type: draw
size: 460 104
poly 150 62 190 62 190 82 150 82 fill=blue thin
poly 190 62 230 62 230 82 190 82 fill=blue thin
poly 230 62 270 62 270 82 230 82 fill=blue thin
poly 270 62 310 62 310 82 270 82 fill=blue thin
poly 150 42 190 42 190 62 150 62 fill=cream thin
poly 190 42 230 42 230 62 190 62 fill=cream thin
poly 230 42 270 42 270 62 230 62 fill=cream thin
poly 270 42 310 42 310 62 270 62 fill=cream thin
poly 150 22 190 22 190 42 150 42 fill=green thin
poly 190 22 230 22 230 42 190 42 fill=green thin
poly 230 22 270 22 270 42 230 42 fill=green thin
poly 270 22 310 22 310 42 270 42 fill=green thin
text 170 69 "0" center size=8
text 210 69 "1" center size=8
text 250 69 "2" center size=8
text 290 69 "3" center size=8
text 170 49 "4" center size=8
text 210 49 "5" center size=8
text 250 49 "6" center size=8
text 290 49 "7" center size=8
text 170 29 "8" center size=8
text 210 29 "9" center size=8
text 250 29 "10" center size=8
text 290 29 "11" center size=8
arrow 150 92 310 92 navy
text 230 96 "axis 1 (columns): 4" center size=7
arrow 140 82 140 22 navy
text 134 49 "axis 0 (rows): 3" right size=7
text 330 49 "b[1, 2] is 6" left size=7.5
text 230 6 "b.sum(axis=0) adds down the columns; b.sum(axis=1) adds along the rows" center size=7
:::

:::note Example 5 (marks matrix: totals and averages along an axis)
Rows are students and columns are subjects.
```
import numpy as np
marks = np.array([[78, 85, 90],
                  [62, 70, 65],
                  [91, 88, 95]])
print("Total of each student:  ", marks.sum(axis=1))
print("Average of each subject:", marks.mean(axis=0).round(2))
print("Highest mark:", marks.max(), "in row", marks.max(axis=1).argmax())
```
**Output:**
```
Total of each student:   [253 197 274]
Average of each subject: [77.   81.   83.33]
Highest mark: 95 in row 2
```
Check: 78 + 85 + 90 = 253; (78 + 62 + 91)/3 = 77.
:::

## 3.2.3 Slicing

One index or slice is given **for each axis**, separated by commas: `a[rows, columns]`. A lone `:` selects everything along that axis.

```
>>> import numpy as np
>>> b = np.arange(12).reshape(3, 4)
>>> print(b[1, 2], b[0], b[:, 1])       # an element, a row, a column
6 [0 1 2 3] [1 5 9]
>>> print(b[:2, 1:3])                   # rows 0 and 1, columns 1 and 2
[[1 2]
 [5 6]]
>>> print(b[::-1, 0])                   # first column from bottom to top
[8 4 0]
```

**Important:** a slice of a NumPy array is a **view**, not a copy: changing the slice changes the original array. Use `.copy()` for an independent array. (A slice of a Python list is a copy.)

```
>>> import numpy as np
>>> a = np.arange(5)
>>> v = a[1:4]
>>> v[0] = 99
>>> print(a)                            # a has changed too
[ 0 99  2  3  4]
>>> c = a[1:4].copy()
>>> c[0] = 0
>>> print(a)                            # not changed by c
[ 0 99  2  3  4]
```

## 3.2.4 Masking

A comparison with an array gives a **Boolean array** (**mask**) of the same shape. Used as an index, it **selects the elements where the mask is True**. Combine conditions with `&` (and), `\|` (or), `~` (not), each condition in parentheses.

```
>>> import numpy as np
>>> t = np.array([31, 28, 35, 40, 26, 33])
>>> mask = t > 30
>>> print(mask)
[ True False  True  True False  True]
>>> print(t[mask], mask.sum())          # selected elements and how many
[31 35 40 33] 4
>>> print(t[(t > 27) & (t < 34)])
[31 28 33]
>>> t[t > 34] = 34                      # assign through a mask
>>> print(t)
[31 28 34 34 26 33]
```

## 3.2.5 Broadcasting

**Broadcasting** lets NumPy combine arrays of **different shapes**: the smaller array is stretched, without actually copying it, to match the larger one.

**Rule:** compare the shapes from the **last dimension backwards**. Two dimensions are compatible if they are **equal**, or if **one of them is 1** (or missing). Otherwise a `ValueError` is raised.

| Shape of a | Shape of b | Result |
|---|---|---|
| (3, 4) | scalar | (3, 4) |
| (3, 4) | (4,) | (3, 4): b is used for every row |
| (3, 4) | (3, 1) | (3, 4): b is used for every column |
| (3, 1) | (4,) | (3, 4): both are stretched |
| (3, 4) | (3,) | Error: 4 and 3 do not match |

```
>>> import numpy as np
>>> b = np.arange(12).reshape(3, 4)
>>> print(b + np.array([100, 200, 300, 400]))
[[100 201 302 403]
 [104 205 306 407]
 [108 209 310 411]]
>>> print(b * np.array([[1], [10], [100]]))
[[   0    1    2    3]
 [  40   50   60   70]
 [ 800  900 1000 1100]]
>>> b + np.array([1, 2, 3])
ValueError: operands could not be broadcast together with shapes (3,4) (3,)
```

:::note Example 6 (multiplication table by broadcasting)
```
import numpy as np
n = np.arange(1, 6)
print(n.reshape(5, 1) * n)
```
**Output:**
```
[[ 1  2  3  4  5]
 [ 2  4  6  8 10]
 [ 3  6  9 12 15]
 [ 4  8 12 16 20]
 [ 5 10 15 20 25]]
```
Shapes (5, 1) and (5,) broadcast to (5, 5): the 25 products are formed without writing a loop.
:::

## 3.2.6 dtype

Every element of an array has the same data type, its **dtype**. NumPy chooses it from the values, or we give it. `astype` converts an array to another type.

| dtype | Meaning | Range or precision |
|---|---|---|
| `int8`, `int16`, `int32`, `int64` | Signed integers of 8 to 64 bits | int8: −128 to 127 |
| `uint8` | Unsigned 8-bit integer (used for images) | 0 to 255 |
| `float32`, `float64` | Floating-point numbers | About 7 and 16 significant digits |
| `bool` | True or False | Result of a comparison |

```
>>> import numpy as np
>>> print(np.array([1, 2, 3.5]).dtype)              # one float makes all of them floats
float64
>>> x = np.array([1.7, 2.2, 3.9])
>>> print(x.astype(int))                            # truncates
[1 2 3]
>>> small = np.array([120, 125], dtype=np.int8)
>>> print(small + small)                            # overflow: the sums do not fit in 8 bits
[-16  -6]
>>> print(np.zeros(1000, dtype=np.int8).nbytes, np.zeros(1000, dtype=np.float64).nbytes)
1000 8000
```

Check of the overflow: 240 − 256 = −16 and 250 − 256 = −6.

# 3.3 Files

## 3.3.1 About files

While a program runs, its data is in **RAM**, which is **volatile**: it is lost when the program ends or the power fails. To keep data, write it to a **file** on **non-volatile storage** (disk, SSD, USB drive). Working with a file is like working with a **notebook**: it must be **opened**, it can be **read or written**, and it must be **closed**.

`open(name, mode)` returns a **file handle**, the object through which the program works with the file.

:::fig Working with a file through a handle
type: flow
Open | f = open("test.txt", "w") | cream
Read or write | f.read(), f.readline(), f.write(s) | blue
Close | f.close() saves the data and frees the file | green
:::

| Mode | Meaning | If the file does not exist | If it exists |
|---|---|---|---|
| `"r"` | Read (default) | FileNotFoundError | Reads from the beginning |
| `"w"` | Write | Creates it | **Erases the old contents** |
| `"a"` | Append | Creates it | Adds at the end |
| `"x"` | Create | Creates it | FileExistsError |
| `"r+"` | Read and write | FileNotFoundError | Keeps the contents |
| `"rb"`, `"wb"` | Read or write **binary** (bytes) | As for r and w | As for r and w |

## 3.3.2 Writing our first file

```
f = open("test.txt", "w")
f.write("My first file written from Python\n")
f.write("---------------------------------\n")
f.write("Hello, world!\n")
f.close()
```

`write` takes **one string** and does **not add a newline**: `"\\n"` must be written explicitly. Numbers must be converted with `str()` or `format`. Until the file is closed, some data may still be waiting in memory (the **buffer**).

**The with statement** closes the file automatically, even if an error occurs, and is the recommended form:

```
with open("test.txt", "a") as f:
    f.write("A line added at the end\n")
```

## 3.3.3 Reading a file line-at-a-time

`readline()` returns the next line **including its newline character**, and an **empty string at the end of the file**. A `for` loop over the handle is shorter.

:::note Example 7 (two ways to read line by line)
```
f = open("test.txt", "r")
while True:
    line = f.readline()
    if len(line) == 0:              # end of file
        break
    print(line, end="")             # the line already ends with \n
f.close()

print("== with a for loop")
with open("test.txt") as f:
    for number, line in enumerate(f, start=1):
        print(number, line.strip())
```
**Output:**
```
My first file written from Python
---------------------------------
Hello, world!
A line added at the end
== with a for loop
1 My first file written from Python
2 ---------------------------------
3 Hello, world!
4 A line added at the end
```
:::

Only one line is in memory at a time, so even a very large file can be processed.

## 3.3.4 Turning a file into a list of lines

`readlines()` reads the **remaining lines into a list of strings**. This is useful when all the lines are needed together, for example to **sort** them.

:::note Example 8 (Lab program 6: sort the contents of a text file)
The input file `names.txt` has a blank line in it:
```
Ravi 73
Asha 88

Meera 94
Bina 81
```
```
with open("names.txt") as infile:
    lines = infile.readlines()

names = []
for line in lines:
    line = line.strip()
    if len(line) > 0:               # skip blank lines
        names.append(line)
names.sort()

with open("sorted.txt", "w") as outfile:
    for line in names:
        outfile.write(line + "\n")

print(len(lines), "lines read,", len(names), "lines written")
print(open("sorted.txt").read(), end="")
```
**Output:**
```
5 lines read, 4 lines written
Asha 88
Bina 81
Meera 94
Ravi 73
```
:::

## 3.3.5 Reading the whole file at once

`read()` returns the **complete contents as one string**. Use it when the line structure does not matter.

:::note Example 9 (count the lines, words and characters)
```
with open("test.txt") as f:
    content = f.read()
print("Lines:", content.count("\n"))
print("Words:", len(content.split()))
print("Characters:", len(content))
```
**Output:**
```
Lines: 4
Words: 15
Characters: 106
```
:::

| Method | Returns | Use when |
|---|---|---|
| `f.read()` | One string with everything | The file is small; lines do not matter |
| `f.read(n)` | The next n characters (or bytes) | Reading in blocks |
| `f.readline()` | One line, or `""` at the end | Lines are handled one at a time |
| `f.readlines()` | A list of lines | All the lines are needed, as in sorting |
| `for line in f:` | One line in each iteration | Most programs |

**A filter** is a program that reads one file line by line and writes some of the lines (perhaps changed) to another:

```
def filter_comments(oldfile, newfile):
    """Copy oldfile to newfile, leaving out lines that begin with #."""
    with open(oldfile) as infile, open(newfile, "w") as outfile:
        for text in infile:
            if not text.startswith("#"):
                outfile.write(text)

with open("data.txt", "w") as f:
    f.write("# marks\n45\n# next\n50\n")
filter_comments("data.txt", "clean.txt")
print(open("clean.txt").read(), end="")
```
**Output:**
```
45
50
```

:::note Example 10 (Lab program 10: data summary of a CSV file)
A **CSV** file holds comma-separated values; its first line gives the column names. `csv.DictReader` turns every other line into a dictionary.
The file `weather.csv`:
```
city,temp,rain
Belagavi,24.5,12
Bengaluru,26,8
Mysuru,27.5,5
Kalaburagi,33,0
```
```
import csv

with open("weather.csv") as f:
    rows = list(csv.DictReader(f))
print(len(rows), "rows; first row:", rows[0])

while True:
    column = input("Column (or quit): ")
    if column == "quit":
        break
    if column not in rows[0]:
        print("No such column")
        continue
    values = [float(r[column]) for r in rows]
    print("max =", max(values), " min =", min(values),
          " average =", sum(values) / len(values))
```
**Output:**
```
4 rows; first row: {'city': 'Belagavi', 'temp': '24.5', 'rain': '12'}
Column (or quit): temp
max = 33.0  min = 24.5  average = 27.75
Column (or quit): rain
max = 12.0  min = 0.0  average = 6.25
Column (or quit): quit
```
Check: (24.5 + 26 + 27.5 + 33)/4 = 111/4 = **27.75**.
:::

## 3.3.6 Working with binary files

Files that hold photographs, music, videos or programs are **binary files**: they are not organised into lines, and are read and written as **bytes**. Add `"b"` to the mode.

:::note Example 11 (copy any file in blocks)
```
def copy_file(source, target):
    with open(source, "rb") as f, open(target, "wb") as g:
        while True:
            buf = f.read(1024)      # up to 1024 bytes at a time
            if len(buf) == 0:
                break
            g.write(buf)

with open("photo.bin", "wb") as f:  # a test file of 3000 bytes
    f.write(bytes([65, 0, 255]) * 1000)
copy_file("photo.bin", "copy.bin")
a, b = open("photo.bin", "rb").read(), open("copy.bin", "rb").read()
print(len(b), "bytes copied; identical:", a == b)
print(b[:4], list(b[:4]))
```
**Output:**
```
3000 bytes copied; identical: True
b'A\x00\xffA' [65, 0, 255, 65]
```
The loop reads blocks of 1024, 1024 and 952 bytes, then an empty one.
:::

## 3.3.7 Directories

Files on a disk are organised in **directories (folders)**, which may contain files and other directories. A **path** tells how to reach a file:

- **Absolute path:** from the root, as in `C:\\temp\\words.txt` (Windows) or `/home/asha/words.txt` (Linux).
- **Relative path:** from the current directory, as in `data/words.txt`.

In a Python string write a Windows path as `"C:/temp/words.txt"`, `"C:\\\\temp\\\\words.txt"` or `r"C:\\temp\\words.txt"`, because `\\t` inside a normal string means a tab.

| Function (module `os`) | Purpose |
|---|---|
| `os.getcwd()`, `os.chdir(p)` | Show, or change, the current directory |
| `os.listdir(p)` | List of the names in directory p |
| `os.mkdir(p)`, `os.makedirs(p)` | Create a directory (with its parents) |
| `os.path.join(a, b)` | Join parts of a path with the correct separator |
| `os.path.exists(p)`, `isfile(p)`, `isdir(p)` | Tests that return True or False |
| `os.path.splitext(n)` | Split a name into (root, extension) |
| `os.rename(a, b)`, `os.remove(p)` | Rename, or delete, a file |

:::note Example 12 (Lab program 12: contents of a folder, recursively)
```
import os

def show(path, level=0):
    for name in sorted(os.listdir(path)):
        full = os.path.join(path, name)
        if os.path.isdir(full):
            print("    " * level + name, "[folder]")
            show(full, level + 1)           # recursive call for a sub-folder
        else:
            kind = os.path.splitext(name)[1] or "no extension"
            print("    " * level + name, "[file, type " + kind + "]")

show("college")
```
**Output:**
```
lab [folder]
    prog1.py [file, type .py]
notes [folder]
    unit1.pdf [file, type .pdf]
    unit2.pdf [file, type .pdf]
readme.txt [file, type .txt]
```
:::

## 3.3.8 Fetching something from the Web

The standard library can fetch a resource from the Web and save it as a file, or read it like a file.

```
import urllib.request

url = "https://www.ietf.org/rfc/rfc793.txt"
urllib.request.urlretrieve(url, "rfc793.txt")       # save it to disk

with urllib.request.urlopen(url) as page:           # or read it directly
    text = page.read().decode("utf-8")
print(len(text), "characters;", len(text.split("\n")), "lines")
```

- The resource must exist and an Internet connection is needed; otherwise a `URLError` is raised.
- The data arrives as **bytes**, so `decode` is used to turn it into text.
- The third-party module `requests` is simpler: `requests.get(url).text`.
- Check that you have **permission** to use what you download.

:::panel
**Practice (with answers):**
1. What does `{"a": 1, "b": 2}.get("c", 5)` return? Answer: 5.
2. Why can a list not be a dictionary key? Answer: it is mutable, so it cannot be hashed.
3. What is the shape of `np.zeros((4, 2)).T`? Answer: (2, 4).
4. What is `np.array([5, 8, 2])[np.array([5, 8, 2]) > 4]`? Answer: the array [5 8].
5. Can arrays of shapes (2, 3) and (2, 1) be added? Answer: yes; the result has shape (2, 3).
6. What does `readline()` return at the end of a file? Answer: the empty string.
7. Which mode adds to a file without erasing it? Answer: "a".
:::

# Quick Revision

:::panel
- Dictionary: unique immutable keys mapped to values; `d[k]` raises KeyError if absent, `d.get(k, default)` does not.
- keys, values, items, get, update, pop, copy; `in` tests the keys.
- `b = d` is an alias; `d.copy()` is a separate dictionary.
- ndarray: one dtype, fixed size, vectorised; `shape`, `ndim`, `size`, `reshape`, `T`.
- `a[rows, columns]`; a NumPy slice is a view; mask with a Boolean array.
- Broadcasting: compare shapes from the right; dimensions must be equal or 1.
- open, read or write, close; `with` closes automatically; "w" erases, "a" appends.
- read: one string; readline: one line; readlines: a list; binary mode "b" uses bytes.
- os: getcwd, listdir, path.join, path.isdir; urllib.request fetches from the Web.
:::

# 3.4 Important Exam Questions

:::panel
1. What is a dictionary? Explain dictionary operations with examples.
2. Explain any six dictionary methods with examples.
3. Explain aliasing and copying of dictionaries.
4. Write a program to print the 10 most frequent words in a text file.
5. Differentiate between a Python list and a NumPy array.
6. Explain shape, reshaping and slicing of NumPy arrays with examples.
7. What is masking? Select all the elements between two limits from an array.
8. State the broadcasting rule and explain it with examples.
9. Explain the file opening modes. Why is the `with` statement preferred?
10. Differentiate between `read()`, `readline()` and `readlines()`.
11. Write a program to sort the contents of a text file into another file.
12. Write a program to display the contents of a folder recursively.
13. How are binary files copied? How is a file fetched from the Web?
:::

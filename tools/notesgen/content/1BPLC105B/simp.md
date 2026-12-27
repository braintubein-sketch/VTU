---
code: 1BPLC105B
subject: Python Programming
scheme: VTU 2025 Scheme
module: 0
kind: simp
title: Most important questions with full answers
syllabus: These are the questions worth preparing first for Python Programming, chosen from the VTU syllabus and from the kind of questions asked again and again in past VTU papers. Every answer is written in full, and every program is given with its output. SIMP means "super important". It is a study guide, not a promise of what will be in the paper, so type and run the programs yourself and read the full notes as well.
---

# Module 1: The Way of the Program, Expressions, Iteration and Functions

## Python and How it Runs a Program :: What is Python? List its features. Differentiate between high-level and low-level languages, and between immediate mode and script mode. [8 marks]

@1 sec 1.1.1

## Debugging and Types of Errors :: What is debugging? Explain syntax errors, runtime errors and semantic errors with examples. [8 marks]

@1 sec 1.1.3

## Data Types, Variables and Keywords :: Explain the basic data types of Python. State the rules for naming variables. What are keywords? Explain the type converter functions. [10 marks]

**Values and data types**

@1 sec 1.2.1

**Variables, names and keywords**

@1 sec 1.2.2

**Type converter functions**

@1 sec 1.2.5
@drop Strings may be enclosed

## Operators and Order of Operations :: Explain the operators of Python and the order in which they are evaluated. Write a program to convert a given number of seconds into hours, minutes and seconds. [10 marks]

@1 sec 1.2.4
@no 3

**Order of operations**

@1 sec 1.2.6

**Program: seconds to hours, minutes and seconds**

The modulus operator `%` gives the remainder, so it is used to find what is left after taking out the full hours and the full minutes.

@1 ex 6

## The for and while Loops :: Explain the for loop and the while loop with examples, and compare them. Write a program to print the Fibonacci sequence of length N. [10 marks]

**The for loop**

@1 sec 1.3.2

**The while loop**

@1 sec 1.3.3

## The break and continue Statements :: Explain the break and continue statements with a neat diagram and examples. [8 marks]

@1 sec 1.3.7

## Functions, Arguments and Return Values :: What is a function? Explain parameters, arguments and return values. Write a function to find the final amount with compound interest. [8 marks]

@1 sec 1.4
@drop :::panel
@no 16

# Module 2: Strings, Tuples and Lists

## String Indexing and Slicing :: Explain indexing, negative indices and slicing of strings with examples. What is meant by "strings are immutable"? [10 marks]

**Indexing and length**

@2 sec 2.1.2

**Slices**

@2 sec 2.1.4

**Strings are immutable**

@2 sec 2.1.6

## String Methods :: Explain the commonly used string methods, including split, join, find and format, with examples. [10 marks]

@2 sec 2.1.1

**The find method**

@2 sec 2.1.9

**The split and join methods**

@2 sec 2.1.10

**The format method**

@2 sec 2.1.12
@no 6
@no 7
@sub does everything our function does and also finds **substrings**. It => gives the index at which the **substring** first occurs. It

## Find Function with Optional Parameters :: What are optional parameters? Write a function that finds a character in a string using optional parameters. Explain the in and not in operators with a program to remove the vowels of a string. [8 marks]

**Find and count functions**

@2 sec 2.1.8

**The in and not in operators**

@2 sec 2.1.7

## Tuples :: What is a tuple? Explain tuple assignment and tuples as return values. Write a program to find the mean, variance and standard deviation of N numbers. [10 marks]

@2 sec 2.2.1

**Tuple assignment**

@2 sec 2.2.2

**Tuples as return values**

@2 sec 2.2.3

## Lists and List Methods :: What is a list? Explain the list methods with examples. Write a program to insert, remove, append, find the length, pop and clear the elements of a list. [10 marks]

@2 sec 2.3.1

**List methods**

@2 sec 2.3.6

## Aliasing, Cloning and List Parameters :: Differentiate between aliasing and cloning of lists with state diagrams. What happens when a list is passed to a function? [8 marks]

@2 sec 2.3.4

**List parameters**

@2 sec 2.3.5
@sub nested lists inside it are still shared (see Module 5) => nested lists inside it are still shared

## Pure Functions, Modifiers and Bubble Sort :: Differentiate between pure functions and modifiers with a program. Write a program to read the marks of six subjects and arrange them from highest to lowest by bubble sort. [10 marks]

@2 sec 2.3.7

# Module 3: Dictionaries, NumPy and Files

## Dictionaries and their Methods :: What is a dictionary? Explain the dictionary operations and methods with examples. Write a program to count the letters of a string. [10 marks]

@3 sec 3.1

**Dictionary operations**

@3 sec 3.1.1

**Dictionary methods**

@3 sec 3.1.2
@no 2

## Most Frequent Words of a File :: Write a program to print the 10 most frequently appearing words of a text file. Explain aliasing and copying of dictionaries. [8 marks]

**Program**

@3 ex 2

**Aliasing and copying**

@3 sec 3.1.3
@no 3
@no 4

## NumPy Arrays and Shape :: What is NumPy? Differentiate between a Python list and a NumPy array. Explain the shape and reshaping of arrays, and operations along an axis. [10 marks]

@3 sec 3.2.1

**Shape**

@3 sec 3.2.2

## Slicing and Masking of Arrays :: Explain the slicing and masking of NumPy arrays with examples. [8 marks]

**Slicing**

@3 sec 3.2.3

**Masking**

@3 sec 3.2.4

## Broadcasting and dtype :: What is broadcasting? State its rule and explain it with examples. What is dtype? [8 marks]

@3 sec 3.2.5

**dtype**

@3 sec 3.2.6

## Writing and Reading Files :: Explain the file opening modes. How is a file written and read line by line? Why is the with statement preferred? [8 marks]

@3 sec 3.3.1

**Writing a file**

@3 sec 3.3.2

**Reading a file line by line**

@3 sec 3.3.3

## Reading Methods and Sorting a File :: Differentiate between read, readline and readlines. Write a program to sort the contents of a text file and write them into another file. [8 marks]

**Reading the whole file at once**

`read()` returns the **complete contents as one string**. Use it when the line structure does not matter.

@3 ex 9

@3 table | `f.read()`

**Sorting the contents of a file**

@3 sec 3.3.4

# Module 4: Modules, Mutability and Object Oriented Programming

## The random Module :: What is a module? Explain the functions of the random module. Write a program to generate a list of n different random numbers. [8 marks]

@4 sec 4.1

**Random numbers**

@4 sec 4.1.1

## The time and math Modules :: Explain the time module and the math module with examples. [8 marks]

**The time module**

@4 sec 4.1.2

**The math module**

@4 sec 4.1.3

## Creating and Importing Modules :: How are user-defined modules created and used? Explain the use of `\_\_name\_\_`. Explain the three variants of the import statement. [8 marks]

**Creating our own module**

@4 sec 4.1.4

**Three import statement variants**

@4 sec 4.1.8

## Namespaces, Scope and Lookup Rules :: What is a namespace? Explain the scope and lookup rules of Python with a program. [10 marks]

**Namespaces**

@4 sec 4.1.5

**Scope and lookup rules**

@4 sec 4.1.6

## Mutable and Immutable Objects :: Differentiate between mutable and immutable objects. Explain the effect of aliasing on them with a program. [8 marks]

@4 sec 4.2

## Classes, Objects and Methods :: Define class, object, attribute and method. Explain `\_\_init\_\_` and self. Write a class Point with a method for the distance from the origin. [10 marks]

@4 sec 4.3.1

**Attributes**

@4 sec 4.3.2

**Adding methods to the class**

@4 sec 4.3.3

## The `\_\_str\_\_` Method and Returning Objects :: Explain how an object is converted to a string, and how objects are passed to and returned from functions. Write a program for the midpoint of two points and a class for a bank account. [10 marks]

**Instances as arguments and parameters**

@4 sec 4.3.4

**Converting an instance to a string**

@4 sec 4.3.5

**Instances as return values**

@4 sec 4.3.6
@no 11
@drop :::panel

# Module 5: Objects, Inheritance, Polymorphism and Exceptions

## Objects are Mutable :: "Objects are mutable." Justify with a Rectangle class that can grow and move. Draw the state diagram. [8 marks]

@5 sec 5.1.1
@sub `shapes.py` (used again in Examples 2, 3 and 10): => `shapes.py`:

## Sameness, Shallow Copy and Deep Copy :: Differentiate between shallow equality and deep equality, and between shallow copy and deep copy, with programs. [10 marks]

The programs use this file `shapes.py`:

```
class Point:
    def __init__(self, x=0, y=0):
        self.x, self.y = x, y

class Rectangle:
    def __init__(self, posn, w, h):
        self.corner, self.width, self.height = posn, w, h

    def __str__(self):
        return "(({0}, {1}), {2}, {3})".format(self.corner.x, self.corner.y, self.width, self.height)

    def grow(self, dw, dh):
        self.width += dw
        self.height += dh

    def move(self, dx, dy):
        self.corner.x += dx
        self.corner.y += dy
```

**Sameness**

@5 sec 5.1.2

**Copying**

@5 sec 5.1.3

## Pure Functions, Modifiers and Generalization :: Explain pure functions, modifiers and generalization with a class for the time of day. [10 marks]

**Pure functions**

@5 sec 5.2.1

**Modifiers**

@5 sec 5.2.2

**Generalization**

@5 sec 5.2.3

## Operator Overloading :: What is operator overloading? List the special methods. Write a class Complex and a program to add N complex numbers. [10 marks]

@5 from **Operator overloading** .. | `a / b`

**Program: the sum of N complex numbers**

@5 ex 6

## Inheritance :: What is inheritance? Explain method overriding and `super()` with a program and a class diagram. [10 marks]

@5 sec 5.3

## Polymorphism :: What is polymorphism? Explain it with a function that works on many types and with method overriding. [8 marks]

@5 sec 5.4
@sub **Polymorphism through inheritance:** the same call => **Polymorphism through inheritance:** suppose that the class `Person` (in `people.py`) has a method `describe`, and that its child classes `Student` and `Teacher` override it. The same call

## Exception Handling :: What are exceptions? Explain try, except, else and finally. How is an exception raised? Write the function DivExp with an assertion for a > 0 and an exception for b = 0. [10 marks]

@5 sec 5.5

**Catching exceptions**

@5 sec 5.5.1

**Raising our own exceptions**

@5 sec 5.5.2
@sub are classes that inherit from `Exception`: => are classes that inherit from `Exception`, for example `class InsufficientBalance(Exception): pass`. They are raised and caught in the same way.
@no 10
@no 11
@no 12
@drop :::panel

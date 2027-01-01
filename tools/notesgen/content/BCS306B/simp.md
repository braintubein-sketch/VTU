---
code: BCS306B
subject: Object Oriented Programming with C++
scheme: VTU 2022 Scheme
module: 0
kind: simp
title: Most important questions with full answers
syllabus: These are the questions worth preparing first, chosen from the VTU syllabus and from the kind of questions asked in VTU papers. Every answer is written in full, with diagrams, comparison tables and complete programs with their output. SIMP means super important. No list can promise the paper, so read the module notes too.
---

# Module 1: Overview of C++, Classes and Objects

## Object-Oriented Programming :: What is object-oriented programming? Explain encapsulation, polymorphism and inheritance. Compare procedure-oriented and object-oriented programming. [10 marks]

@1 sec 1.1

**The three main ideas**

@1 sec 1.1.1

## Class and Object: Stack Program :: What is a class? What is an object? Write the general form of a class, and a C++ program that implements a stack with a class. [10 marks]

@1 sec 1.3

@1 sec Program 3:

## General Form of a C++ Program, Struct and Union :: Write the general form of a C++ program. Explain the access specifiers. How are structures and unions related to classes? [8 marks]

@1 sec 1.4

**Classes and access specifiers**

@1 sec 1.5

**Structures and classes**

@1 sec 1.5.1

**Unions and classes**

@1 sec 1.5.2

## Programs with Classes: Student and Bank :: Write a C++ program with a class to display the name, the roll number, the marks of two subjects and the total. Write a C++ program for a bank account with deposit and withdraw. [10 marks]

**(a) Student**

@1 sec Program 4:

**(b) Bank account**

@1 sec Program 5:

@drop **Question.**

## Friend Functions and Friend Classes :: What is a friend function? Write a program in which one function is a friend of two classes. What is a friend class? [10 marks]

@1 sec 1.6

@1 sec Program 6:

**Friend classes**

@1 sec 1.6.1

## Inline Functions :: What is an inline function? Explain with a program. Write its advantages and restrictions. [6 marks]

@1 sec 1.7

## Constructors and Destructors :: What are constructors and destructors? Explain parameterized constructors with a program. Compare constructors and destructors. [10 marks]

**A constructor** is a special member function with the same name as the class. It has no return type. It is called automatically when an object is created, and it initializes the object. **A destructor** has the same name with a tilde (~) before it. It is called automatically when the object is destroyed.

**Parameterized constructors**

@1 sec 1.8

@1 sec Program 7:

## Static Class Members :: Explain static data members and static member functions, with a program that counts the objects. [10 marks]

@1 sec 1.9

**Static data members**

@1 sec 1.9.1

**Static member functions**

@1 sec 1.9.2

@1 sec Program 8:

## When Constructors and Destructors are Executed :: When are the constructors and destructors of local and global objects executed? Explain with a program. [8 marks]

@1 sec 1.10

## Scope Resolution Operator :: Explain the two uses of the scope resolution operator, with an example. [6 marks]

@1 sec 1.11

## Passing, Returning and Assigning Objects :: How are objects passed to functions and returned from functions? Explain object assignment, with a program. [10 marks]

**Passing objects to functions**

@1 sec 1.12

**Returning objects**

@1 sec 1.13

**Object assignment**

@1 sec 1.14

@1 sec Program 9:

@drop :::note Common mistakes

# Module 2: Arrays, Pointers, References and Function Overloading

## Arrays of Objects :: Explain arrays of objects and their initialization, with a program. [8 marks]

@2 sec 2.1

@2 sec Program 1:

## Pointers to Objects :: Explain pointers to objects, the arrow operator and pointer arithmetic, with a program. [6 marks]

@2 sec 2.2

## The this Pointer :: What is the this pointer? When is it needed? Explain with a program. [8 marks]

@2 sec 2.3

## Pointers to Derived Types :: Explain pointers to derived types and their restrictions, with a program. [8 marks]

@2 sec 2.4

## Pointers to Class Members :: Explain pointers to class members and the operators `.\*` and `->\*`, with a program. [6 marks]

@2 sec 2.5

## References :: What is a reference? Explain reference parameters, returning references and the restrictions. Compare a pointer and a reference. [10 marks]

@2 sec 2.6.1

## The Operators new and delete :: Explain the dynamic allocation operators new and delete, with a program. What are their advantages over malloc( ) and free( )? [8 marks]

@2 sec 2.6.2

@2 sec Program 2:

## Function Overloading :: What is function overloading? Write a C++ program to overload the function add. How is the address of an overloaded function found? [8 marks]

@2 sec 2.7

@2 sec Program 3:

**Address of an overloaded function**

@2 sec 2.12

@drop **Question.**

@drop :::note Common mistakes

## Overloading Constructor Functions :: Why are constructors overloaded? Explain with a program. [6 marks]

@2 sec 2.8

## Copy Constructors :: What is a copy constructor? When is it called? Explain with a program for a safe array. [10 marks]

@2 sec 2.9

@2 sec Program 4:

## Default Function Arguments :: Explain default function arguments: rules, uses and a program. [8 marks]

@2 sec 2.10

## Ambiguity in Function Overloading :: What is ambiguity in function overloading? Explain its causes with examples. [6 marks]

@2 sec 2.11

# Module 3: Operator Overloading and Inheritance

## Member Operator Functions :: What is operator overloading? Write a C++ program to overload +, −, = and ++ with member functions. [10 marks]

@3 sec 3.1

**Member operator function**

@3 sec 3.2

@3 sec Program 1:

## Overloading the Unary Minus, Restrictions :: Write a C++ program to overload the unary minus operator. Write the restrictions of operator overloading. [8 marks]

@3 sec Program 2:

**Restrictions of operator overloading**

@3 sec 3.2.1

@drop **Question.**

## Operator Overloading with a Friend Function :: Explain operator overloading using a friend function, with a program. Compare member and friend operator functions. [10 marks]

@3 sec 3.3

@3 sec Program 3:

## Overloading new and delete :: How are new and delete overloaded? Explain with a program. [10 marks]

@3 sec 3.4

@3 sec Program 4:

## Inheritance and its Types :: What is inheritance? Explain the types of inheritance, with diagrams. [8 marks]

@3 sec 3.5

## Base-Class Access Control and Protected Members :: Explain public, private and protected inheritance, with a table. Explain protected members, with a program. [10 marks]

@3 sec 3.6

**Protected members**

@3 sec 3.7

## Multiple Inheritance :: What is multiple inheritance? Write a C++ program that performs arithmetic operations of two numbers with multiple inheritance. [8 marks]

@3 sec 3.8

@3 sec Program 5:

@drop **Question.**

## Constructors and Destructors in Inheritance :: In which order are constructors and destructors executed in inheritance? How are parameters passed to base-class constructors? Explain with programs. [10 marks]

@3 sec 3.9.1

**Passing parameters to base-class constructors**

@3 sec 3.9.2

@3 sec Program 6:

## Granting Access :: What is granting access? Explain with an example. [6 marks]

@3 sec 3.10

## Virtual Base Classes :: What is a virtual base class? Explain the problem and the solution, with a program. [10 marks]

@3 sec 3.11

@3 sec Program 7:

@drop :::note Common mistakes

# Module 4: Virtual Functions, Polymorphism and Templates

## Virtual Functions :: What is a virtual function? Explain run-time polymorphism with a program. Write the rules for virtual functions. Compare overloading and overriding. [10 marks]

@4 sec 4.1

@4 sec Program 1:

## Inherited and Hierarchical Virtual Functions :: Explain with a program: the virtual attribute is inherited, and virtual functions are hierarchical. [8 marks]

@4 sec 4.2

**Virtual functions are hierarchical**

@4 sec 4.3

@4 sec Program 2:

## Pure Virtual Functions and Abstract Classes :: What is a pure virtual function? What is an abstract class? Write a program with an abstract class Shape. [10 marks]

@4 sec 4.4

@4 sec Program 3:

## Using Virtual Functions :: How are virtual functions used to get one interface with multiple methods? Explain with a program. [8 marks]

@4 sec 4.5

## Early and Late Binding :: Compare early binding and late binding. [6 marks]

@4 sec 4.6

## Generic Functions :: What is a generic function? Write a template function to swap two values. Compare overloaded functions and generic functions. [10 marks]

@4 sec 4.7

@4 sec Program 4:

## Applying Generic Functions :: Write a generic function to sort an array and a generic function to compact an array. [8 marks]

@4 sec 4.8

@4 sec Program 5:

## Generic Classes :: What is a generic class? Write a C++ program for a generic stack. [10 marks]

@4 sec 4.9

@4 sec Program 6:

## Generic Classes with Non-Type and Default Arguments :: Explain generic classes with two types, with non-type arguments and with default arguments. Write a program. [8 marks]

@4 sec 4.9.1

@4 sec Program 7:

## typename, export and the Power of Templates :: Explain the keywords typename and export. What is the power of templates? [6 marks]

@4 sec 4.10

**The power of templates**

@4 sec 4.11

@drop :::note Common mistakes

# Module 5: Exception Handling, C++ I/O and File I/O

## Exception Handling :: What is an exception? Explain try, throw and catch, with a program for division by zero. [10 marks]

@5 sec 5.1

@5 sec Program 1:

@drop **Question.**

## Catching Class Types and Derived-Class Exceptions :: How are exceptions of class types caught? How are derived-class exceptions handled? Explain with programs. [10 marks]

**Catching class types**

@5 sec 5.1.1

**Multiple catch statements**

@5 sec 5.1.2

**Derived-class exceptions**

@5 sec 5.2

## Exception Handling Options :: Explain the exception handling options: catching all exceptions, restricting exceptions and rethrowing an exception. What do terminate( ) and unexpected( ) do? [10 marks]

**Catching all exceptions**

@5 sec 5.3.1

**Restricting exceptions**

@5 sec 5.3.2

**Rethrowing an exception**

@5 sec 5.3.3

@5 sec Program 2:

**Functions terminate( ) and unexpected( )**

@5 sec 5.3.4

## Array Out of Bounds :: How is exception handling applied? Write a C++ program that handles the array out of bounds exception. [8 marks]

@5 sec 5.4

@5 sec Program 3:

@drop **Question.**

## Streams and the Stream Classes :: What is a stream? Explain the predefined streams. Draw and explain the hierarchy of the C++ stream classes. [10 marks]

@5 sec 5.5

**Stream classes**

@5 sec 5.6

## Formatted I/O with the ios Members :: Explain the format flags and the functions setf( ), unsetf( ), width( ), precision( ) and fill( ), with a program. [10 marks]

@5 sec 5.7.1

## Manipulators :: What are manipulators? Explain with a table and a program. [8 marks]

@5 sec 5.7.2

## File Classes, Opening and Closing a File :: Explain the file classes and the modes of opening a file. How is a file opened and closed? [8 marks]

@5 sec 5.8

**Opening and closing a file**

@5 sec 5.9

## Reading and Writing Text Files :: How are text files read and written? Write a C++ program to create a text file, write into it and read it. [10 marks]

@5 sec 5.10

@5 sec Program 4:

@drop **Question.**

## Detecting EOF :: How is the end of a file detected? Write a program that counts the characters, words and lines of a file. [8 marks]

@5 sec 5.11

@5 sec Program 5:

@drop **Binary files.**

## Binary Files :: How is data written to and read from a binary file? Write a C++ program to write and read time in a binary file. [8 marks]

A block of bytes is written and read with the functions `write()` and `read()` of the stream. The file is opened with `ios::binary`.

@5 sec Program 6:

@drop **Question.**

@drop :::note Common mistakes

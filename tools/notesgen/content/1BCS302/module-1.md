---
code: 1BCS302
subject: Object Oriented Programming with Java
scheme: VTU 2025 Scheme
module: 1
title: Overview of Java, Data Types, Operators and Control Statements
syllabus: An Overview of Java: object-oriented programming (two paradigms, abstraction, the three OOP principles), using blocks of code, lexical issues (whitespace, identifiers, literals, comments, separators, the Java keywords). Data types, variables and arrays: the primitive types (integers, floating-point types, characters, booleans), variables, type conversion and casting, automatic type promotion in expressions, arrays, introducing type inference with local variables. Operators: arithmetic, relational, Boolean logical operators, the assignment operator, the ? operator, operator precedence, using parentheses. Control statements: selection (if, the traditional switch), iteration (while, do-while, for, the for-each version of the for loop, local variable type inference in a for loop, nested loops), jump statements (break, continue, return). (Text: Herbert Schildt and Danny Coward, Java: The Complete Reference, 13th edition, chapters 2 to 5) 
---

# 1.1 An Overview of Java

**Java** was developed by James Gosling and his team at Sun Microsystems. The work started in 1991 under the name **Oak**, for programs inside consumer devices. In 1995 it was renamed Java and became popular with the World Wide Web. It is now owned by Oracle.

## 1.1.1 How a Java program is run

A Java compiler does not produce machine code. It produces **bytecode**, a set of instructions for the **Java Virtual Machine (JVM)**. Every kind of computer has its own JVM, so the same .class file runs everywhere: **"write once, run anywhere"**.

:::fig One bytecode file runs on every machine that has a JVM
type: draw
size: 460 123.6
poly 8 62.6 88 62.6 88 96.6 8 96.6 thin fill=blue
text 48 76.9 "Welcome.java" center bold size=7.6
text 48 49 "source code" center size=7
arrow 88 79.6 124 79.6 navy
text 106 83 "javac" center size=7
poly 125 62.6 211 62.6 211 96.6 125 96.6 thin fill=cream
text 168 76.9 "Welcome.class" center bold size=7.6
text 168 49 "bytecode, the same" center size=7
text 168 40 "for every machine" center size=7
arrow 211 79.6 262 105.6 navy
poly 263 93.6 349 93.6 349 117.6 263 117.6 thin fill=green
text 306 102.9 "JVM for Windows" center size=7.4
arrow 349 105.6 376 105.6 navy
poly 377 93.6 443 93.6 443 117.6 377 117.6 thin fill=pink
text 410 103.2 "machine code" center size=6.8
arrow 211 79.6 262 71.6 navy
poly 263 59.6 349 59.6 349 83.6 263 83.6 thin fill=green
text 306 68.9 "JVM for Linux" center size=7.4
arrow 349 71.6 376 71.6 navy
poly 377 59.6 443 59.6 443 83.6 377 83.6 thin fill=pink
text 410 69.2 "machine code" center size=6.8
arrow 211 79.6 262 37.6 navy
poly 263 25.6 349 25.6 349 49.6 263 49.6 thin fill=green
text 306 34.9 "JVM for Mac" center size=7.4
arrow 349 37.6 376 37.6 navy
poly 377 25.6 443 25.6 443 49.6 377 49.6 thin fill=pink
text 410 35.2 "machine code" center size=6.8
text 300 7 "verify the bytecode, interpret it, and use the JIT compiler for the parts used often" center size=7
:::

- **JVM:** loads the class file, checks (verifies) the bytecode and executes it. Its **just-in-time (JIT) compiler** changes the parts that are used often into machine code, so the program runs fast.
- **JRE:** the JVM together with the class libraries. It is enough to run programs.
- **JDK:** the JRE together with the tools for developers (javac, java, javadoc, jar).

**Java buzzwords (features)**

| Feature | Meaning |
|---|---|
| Simple | Syntax close to C and C++, but no pointers, no operator overloading, no manual freeing of memory |
| Object-oriented | Nearly everything is an object; code and data stay inside classes |
| Robust | Strong type checking, exception handling, automatic garbage collection |
| Secure | Bytecode is verified; a program stays inside the JVM |
| Multithreaded | One program can do many things at the same time |
| Architecture-neutral and portable | Bytecode and the sizes of the data types are the same on every machine |
| High performance | JIT compiler |
| Distributed | Library classes for networks (TCP/IP, HTTP) |
| Dynamic | Classes are loaded when they are needed |

## 1.1.2 The first program

```
// Welcome.java : the first program
class Welcome {
    public static void main(String[] args) {
        System.out.println("Welcome to Java");
        System.out.print("Result: ");
        System.out.println(25 * 4);
    }
}
```

**Output:**

```
Welcome to Java
Result: 100
```

**To compile and run:** `javac Welcome.java` makes Welcome.class, and `java Welcome` runs it.

| Word | Meaning |
|---|---|
| class Welcome | Defines a class. The file has the same name as the class that holds main( ) |
| public | main( ) can be called from outside the class (by the JVM) |
| static | main( ) is called without an object, because no object exists yet |
| void | main( ) returns no value |
| String[] args | An array of strings: the command line arguments |
| System.out.println | Prints a text and then goes to a new line; print( ) stays in the same line |

# 1.2 Object-Oriented Programming

## 1.2.1 Two paradigms

Every program has two parts: **code** and **data**. A program can be organized around either of them.

| Point | Process-oriented model | Object-oriented model |
|---|---|---|
| Organized around | Code: "what is happening" | Data: "who is being affected" |
| Idea | Code acting on data | Data controlling access to code |
| Unit | Function | Class and object |
| Data | Often global; any function can change it | Hidden inside the object |
| Design | Top-down | Bottom-up |
| Growth | Hard to manage when the program becomes large | Easier to extend and to reuse |
| Languages | C, Pascal | Java, C++, Python |

## 1.2.2 Abstraction

**Abstraction** means showing the important features and hiding the inner details. A person who drives a car uses the steering wheel, the pedals and the gear. The person does not think about the thousands of parts in the engine. The car is managed as **one object**.

Abstraction is handled by **hierarchical classification**: a car has a brake system, a sound system and a fuel system, and each of these has its own smaller parts. In a program, the data become objects, and the steps of the process become messages between the objects.

## 1.2.3 The three OOP principles

:::fig The three principles of object-oriented programming
type: cards
cols: 3
Encapsulation | data and methods in one class; private data, public methods; example: a bank account changes only by deposit and withdraw | blue
Inheritance | a subclass gets the members of its superclass; keyword extends; example: Dog extends Animal | cream
Polymorphism | one name, many forms; overloading and overriding; example: area( ) of a circle and of a square | green
:::

**1. Encapsulation** binds code and the data it works on, and keeps both safe from misuse from outside. It is like a capsule or a protective wrapper. In Java the base of encapsulation is the **class**. Variables are made **private**, and the outside code can use them only through **public** methods.

**2. Inheritance** is the process by which one object gets the properties of another object. It supports hierarchical classification: a labrador is a dog, a dog is a mammal, a mammal is an animal. Without it, every object would have to define all its characteristics again. With it, a class defines only what makes it special.

**3. Polymorphism** ("many forms") lets one interface be used for a general class of actions: **"one interface, multiple methods"**. Example: three stacks for integers, floating-point values and characters can all use the same names push( ) and pop( ). The compiler or the JVM chooses the right method.

**Together:** encapsulation lets us change the inside of a class without breaking the code that uses it. Inheritance lets us reuse tested code. Polymorphism gives clean and readable code.

### Program 1: The three principles in one program

```
class Animal {                                   // encapsulation
    private final String name;                   // hidden data
    Animal(String name) { this.name = name; }
    public String getName() { return name; }
    public String sound() { return "some sound"; }
}
class Dog extends Animal {                       // inheritance
    Dog(String name) { super(name); }
    @Override public String sound() { return "bow bow"; }
}
class Cat extends Animal {
    Cat(String name) { super(name); }
    @Override public String sound() { return "meow"; }
}
class Zoo {
    public static void main(String[] args) {
        Animal[] list = { new Dog("Tommy"), new Cat("Kitty") };
        for (Animal a : list)                    // polymorphism: one call, two results
            System.out.println(a.getName() + " says " + a.sound());
    }
}
```

**Output:**

```
Tommy says bow bow
Kitty says meow
```

# 1.3 Blocks of Code and Lexical Issues

## 1.3.1 Blocks of code

Two or more statements can be joined into a **block** with the braces { and }. A block can be used at every place where one statement can be used. It makes the target of an if or a loop.

```
if (marks >= 40) {            // the block has two statements
    passed = passed + 1;
    System.out.println("Pass");
}
```

## 1.3.2 Lexical issues

A Java program is a collection of the following elements (**tokens** and spaces).

**1. Whitespace.** Java is a **free-form** language: no special indentation is needed. There must be at least one whitespace character (space, tab or new line) between two tokens that are not already separated by an operator or a separator.

**2. Identifiers.** They are the names of classes, methods and variables. Rules:

- letters, digits, the underscore _ and the dollar sign $ may be used;
- an identifier **must not begin with a digit**;
- Java is **case-sensitive**: total and Total are two names;
- a keyword cannot be used. A single underscore alone is not allowed (from JDK 9).

| Valid | Not valid | Reason |
|---|---|---|
| avgTemp | 2count | Begins with a digit |
| a4, count_2 | high-temp | The minus sign is not allowed |
| $test | Not/ok | The slash is not allowed |
| thisIsOk | class | Keyword |

**3. Literals.** A constant value written in the program: 100 (integer), 98.6 (floating point), 'X' (character), "This is a test" (string), true (boolean).

**4. Comments.** Three types:

```
// single-line comment: up to the end of the line

/* multiline comment:
   everything up to the closing mark is ignored */

/** documentation comment: the tool javadoc makes
    an HTML page from it */
```

**5. Separators**

| Symbol | Name | Purpose |
|---|---|---|
| ( ) | Parentheses | Parameter lists, order of evaluation, conditions, casts |
| { } | Braces | Blocks, classes, methods, values of an array |
| [ ] | Brackets | Array types and array elements |
| ; | Semicolon | Ends a statement |
| , | Comma | Separates variables in a declaration; joins statements in a for |
| . | Period | Separates package names; selects a variable or a method of an object |
| :: | Colons | Reference to a method or a constructor |
| ... | Ellipsis | Variable number of parameters |
| @ | At sign | Begins an annotation |

**6. Keywords.** They are reserved words with a fixed meaning. Examples by group:

| Group | Keywords |
|---|---|
| Data types | byte, short, int, long, float, double, char, boolean, void |
| Control | if, else, switch, case, default, for, while, do, break, continue, return |
| Classes and objects | class, interface, enum, extends, implements, new, this, super, instanceof |
| Access and properties | public, protected, private, static, final, abstract, synchronized, volatile, transient, native |
| Exceptions | try, catch, finally, throw, throws, assert |
| Packages | package, import |
| Reserved, but not used | const, goto |

**true, false and null** are also reserved. Words such as var, record, sealed and yield are **context-sensitive** keywords: they have a special meaning only at some places.

# 1.4 Data Types and Variables

Java is a **strongly typed** language: every variable and every expression has a type, every type is strictly defined, and every assignment is checked by the compiler.

## 1.4.1 The primitive types

:::fig The eight primitive types (sizes in bits)
type: draw
size: 460 120.6
poly 170 94.6 280 94.6 280 114.6 170 114.6 thin fill=lav
text 225 101.8 "Primitive types" center bold size=7.8
line 225 94.6 62 80.6 thin
poly 16 60.6 108 60.6 108 80.6 16 80.6 thin fill=blue
text 62 67.9 "Integers" center bold size=7.4
text 62 46 "byte 8" center size=7.2
text 62 33 "short 16" center size=7.2
text 62 20 "int 32" center size=7.2
text 62 7 "long 64" center size=7.2
line 225 94.6 176 80.6 thin
poly 130 60.6 222 60.6 222 80.6 130 80.6 thin fill=cream
text 176 67.9 "Floating point" center bold size=7.4
text 176 46 "float 32" center size=7.2
text 176 33 "double 64" center size=7.2
line 225 94.6 286 80.6 thin
poly 240 60.6 332 60.6 332 80.6 240 80.6 thin fill=green
text 286 67.9 "Characters" center bold size=7.4
text 286 46 "char 16" center size=7.2
line 225 94.6 388 80.6 thin
poly 342 60.6 434 60.6 434 80.6 342 80.6 thin fill=pink
text 388 67.9 "Booleans" center bold size=7.4
text 388 46 "boolean" center size=7.2
:::

| Type | Size in bits | Range | Default value of a field |
|---|---|---|---|
| byte | 8 | −128 to 127 | 0 |
| short | 16 | −32,768 to 32,767 | 0 |
| int | 32 | −2,147,483,648 to 2,147,483,647 | 0 |
| long | 64 | −2^{63} to 2^{63} − 1 (about ±9.2 × 10^{18}) | 0L |
| float | 32 | about 1.4 × 10^{−45} to 3.4 × 10^{38} | 0.0f |
| double | 64 | about 4.9 × 10^{−324} to 1.8 × 10^{308} | 0.0 |
| char | 16 | 0 to 65,535 (Unicode) | '\u0000' |
| boolean | JVM decides | true, false | false |

- **Integers:** all are **signed**. Java has no unsigned int. An int is used for most whole numbers, a long for very large ones (population, distance in metres, time in milliseconds).
- **Floating-point types:** double has about 15 digits and is used for scientific work; all mathematical functions such as sqrt( ) return double. float has about 7 digits.
- **Characters:** Java uses **Unicode**, so a char is 16 bits wide. It can also be used in arithmetic: 'A' + 1 is 66, the code of 'B'.
- **Booleans:** the type of every comparison and every condition. In Java 1 and 0 are **not** used for true and false.

**Literals**

| Kind | Examples |
|---|---|
| Decimal, octal, hexadecimal, binary | 42, 052, 0x2A, 0b101010 (all four are 42) |
| long and float | 9876543210L, 3.5F |
| With underscores | 12_34_567 |
| Scientific | 6.022E23, 314159E−05 |
| Escape sequences | '\n' new line, '\t' tab, '\\\\' backslash, '\'' quote, '\"' double quote, '\u0041' = 'A' |

### Program 2: Distance of light and characters

**Question.** Find the distance travelled by light in 1000 days (speed 186000 miles per second). Show that a char can be used as an integer.

```
class TypesDemo {
    public static void main(String[] args) {
        int speed = 186_000;                     // miles per second
        long days = 1000;
        long seconds = days * 24 * 60 * 60;
        long distance = speed * seconds;         // too large for an int
        System.out.println("Distance = " + distance + " miles");

        char c = 'A';
        c++;                                     // arithmetic on a char
        int code = c;
        System.out.println("c = " + c + ", code = " + code);

        boolean big = distance > Integer.MAX_VALUE;
        System.out.println("Larger than an int: " + big);
        System.out.println(0x2A + " " + 052 + " " + 0b101010);
    }
}
```

**Output:**

```
Distance = 16070400000000 miles
c = B, code = 66
Larger than an int: true
42 42 42
```

## 1.4.2 Variables

A **variable** is a named place in memory. It has a type, a name, a scope and a lifetime.

**type identifier [= value] [, identifier [= value]] … ;**

```
int a, b, c;                   // three declarations
int d = 3, e, f = 5;           // d and f are initialized
double area = Math.PI * r * r; // dynamic initialization: any expression
```

**Scope and lifetime:** a block defines a **scope**. A variable declared inside a block is not visible outside it. It is created when its declaration is reached, and destroyed when the block is left. Scopes can be **nested**: the inner block sees the variables of the outer block, but not the other way. An inner block **cannot** declare a variable with the same name as a local variable of the outer block.

```
class ScopeDemo {
    public static void main(String[] args) {
        int x = 10;                      // known in all of main
        for (int i = 1; i <= 2; i++) {
            int y = -1;                  // created again in every pass
            System.out.print("y = " + y);
            y = x * i;
            System.out.println(", now " + y);
        }
        // y = 5;   error: y is not known here
        System.out.println("x = " + x);
    }
}
```

**Output:**

```
y = -1, now 10
y = -1, now 20
x = 10
```

# 1.5 Type Conversion, Casting and Promotion

## 1.5.1 Automatic (widening) conversion

Java converts one type into another automatically if

1. the two types are **compatible**, and
2. the destination type is **larger** than the source type.

:::fig Widening is automatic, narrowing needs a cast
type: draw
size: 460 93.4
poly 6 47 54 47 54 69 6 69 thin fill=blue
text 30 55.3 "byte" center bold size=7.6
poly 80 47 128 47 128 69 80 69 thin fill=blue
text 104 55.3 "short" center bold size=7.6
poly 154 47 202 47 202 69 154 69 thin fill=blue
text 178 55.3 "int" center bold size=7.6
poly 228 47 276 47 276 69 228 69 thin fill=blue
text 252 55.3 "long" center bold size=7.6
poly 302 47 350 47 350 69 302 69 thin fill=cream
text 326 55.3 "float" center bold size=7.6
poly 384 47 432 47 432 69 384 69 thin fill=cream
text 408 55.3 "double" center bold size=7.6
arrow 54 58 80 58 navy
arrow 128 58 154 58 navy
arrow 202 58 228 58 navy
arrow 276 58 302 58 navy
arrow 350 58 384 58 navy
poly 80 7 128 7 128 29 80 29 thin fill=green
text 104 15.3 "char" center bold size=7.6
arrow 128 22 166 46 navy
text 220 81.4 "automatic (widening) conversion: from left to right" center size=7.2
arrow 408 32 252 32 red
text 330 15.4 "cast needed (narrowing)" center size=7.2
:::

Numeric types are compatible with each other. They are not compatible with boolean, and there is no automatic conversion from a numeric type to char.

## 1.5.2 Casting (narrowing conversion)

To put a larger type into a smaller one, an explicit **cast** is needed:

**(target-type) value**

- **double to int:** the fraction is lost (**truncation**): (int) 323.142 is 323.
- **int to byte:** if the value is outside the range, it is reduced **modulo 256**: (byte) 257 is 1.

### Program 3: Casting

```
class CastDemo {
    public static void main(String[] args) {
        int i = 257;
        double d = 323.142;
        byte b = (byte) i;
        System.out.println("int 257 to byte       = " + b);       // 257 - 256
        int j = (int) d;
        System.out.println("double 323.142 to int = " + j);       // fraction is lost
        b = (byte) d;
        System.out.println("323.142 to byte       = " + b);       // 323 - 256
        System.out.println("(char) 66             = " + (char) 66);
    }
}
```

**Output:**

```
int 257 to byte       = 1
double 323.142 to int = 323
323.142 to byte       = 67
(char) 66             = B
```

## 1.5.3 Automatic type promotion in expressions

In an expression, the values are promoted before the calculation:

1. All **byte, short and char** values are promoted to **int**.
2. If one operand is **long**, the whole expression becomes long.
3. If one operand is **float**, it becomes float. If one operand is **double**, it becomes double.

```
byte b = 50;
b = b * 2;              // ERROR: b * 2 is an int and cannot be stored in a byte
b = (byte)(b * 2);      // correct: 100
```

### Program 4: Promotion

```
class Promote {
    public static void main(String[] args) {
        byte b = 42;
        char c = 'a';
        short s = 1024;
        int i = 50000;
        float f = 5.67f;
        double d = .1234;
        double result = (f * b) + (i / c) - (d * s);
        // float + int - double : the result is double
        System.out.println((f * b) + " + " + (i / c) + " - " + (d * s));
        System.out.println("result = " + result);
    }
}
```

**Output:**

```
238.14 + 515 - 126.3616
result = 626.7784146484375
```

f × b is float. i / c is int (50000/97 = 515). float + int is float. d × s is double. float − double is **double**.

# 1.6 Arrays

An **array** is a group of variables of the same type with one common name. An element is reached by its **index**, which starts from **0**.

## 1.6.1 One-dimensional arrays

Two steps are needed: declare the variable, and get memory with **new**.

```
int[] marks;                    // declaration (also: int marks[];)
marks = new int[5];             // memory for 5 elements, all 0
int[] days = {31, 28, 31, 30};  // array initializer: size 4, no new
```

:::fig The variable refers to the array; the index starts from 0
type: draw
size: 460 61
text 24 49 "marks" center bold size=7.8
poly 4 21.6 44 21.6 44 41.6 4 41.6 thin fill=lav
text 24 29 "ref" center size=7.2
arrow 44 31.6 98 31.6 navy
poly 98 19.6 146 19.6 146 43.6 98 43.6 thin fill=blue
text 122 28.7 "56" center size=8
text 122 7 "marks[0]" center size=6.8
text 122 49 "index 0" center size=6.8
poly 146 19.6 194 19.6 194 43.6 146 43.6 thin fill=blue
text 170 28.7 "72" center size=8
text 170 7 "marks[1]" center size=6.8
text 170 49 "index 1" center size=6.8
poly 194 19.6 242 19.6 242 43.6 194 43.6 thin fill=blue
text 218 28.7 "0" center size=8
text 218 7 "marks[2]" center size=6.8
text 218 49 "index 2" center size=6.8
poly 242 19.6 290 19.6 290 43.6 242 43.6 thin fill=blue
text 266 28.7 "91" center size=8
text 266 7 "marks[3]" center size=6.8
text 266 49 "index 3" center size=6.8
poly 290 19.6 338 19.6 338 43.6 290 43.6 thin fill=blue
text 314 28.7 "65" center size=8
text 314 7 "marks[4]" center size=6.8
text 314 49 "index 4" center size=6.8
text 402 33 "marks.length = 5" center size=7.2
text 402 21 "last index = 4" center size=7.2
:::

- `days.length` gives the number of elements.
- Java checks every index while the program runs. An index outside the range gives an **ArrayIndexOutOfBoundsException**.
- The elements made by new are set to 0, false or null.

### Program 5: Sorting an array with for loops

```
class SortDemo {
    public static void main(String[] args) {
        int[] a = {64, 25, 12, 22, 11};
        for (int i = 0; i < a.length - 1; i++)           // bubble sort
            for (int j = 0; j < a.length - 1 - i; j++)
                if (a[j] > a[j + 1]) {
                    int t = a[j]; a[j] = a[j + 1]; a[j + 1] = t;
                }
        int sum = 0;
        System.out.print("Sorted:");
        for (int x : a) { System.out.print(" " + x); sum += x; }
        System.out.println("\nAverage = " + (double) sum / a.length);
    }
}
```

**Output:**

```
Sorted: 11 12 22 25 64
Average = 26.8
```

## 1.6.2 Multidimensional arrays

In Java a two-dimensional array is an **array of arrays**. `int[][] m = new int[4][5];` has 4 rows and 5 columns. Only the first (leftmost) size must be given; the rows can have **different lengths** (an irregular or ragged array).

:::fig A two-dimensional array is an array of arrays
type: draw
size: 460 117.4
text 28 105.4 "t" center bold size=8
poly 8 79 48 79 48 101 8 101 thin fill=lav
text 28 87.5 "t[0]" center size=7
arrow 48 90 92 90 navy
poly 94 80 134 80 134 100 94 100 thin fill=blue
text 114 87.3 "0" center size=7.6
poly 8 55 48 55 48 77 8 77 thin fill=lav
text 28 63.5 "t[1]" center size=7
arrow 48 66 92 66 navy
poly 94 56 134 56 134 76 94 76 thin fill=blue
text 114 63.3 "1" center size=7.6
poly 134 56 174 56 174 76 134 76 thin fill=blue
text 154 63.3 "2" center size=7.6
poly 8 31 48 31 48 53 8 53 thin fill=lav
text 28 39.5 "t[2]" center size=7
arrow 48 42 92 42 navy
poly 94 32 134 32 134 52 94 52 thin fill=blue
text 114 39.3 "3" center size=7.6
poly 134 32 174 32 174 52 134 52 thin fill=blue
text 154 39.3 "4" center size=7.6
poly 174 32 214 32 214 52 174 52 thin fill=blue
text 194 39.3 "5" center size=7.6
poly 8 7 48 7 48 29 8 29 thin fill=lav
text 28 15.5 "t[3]" center size=7
arrow 48 18 92 18 navy
poly 94 8 134 8 134 28 94 28 thin fill=blue
text 114 15.3 "6" center size=7.6
poly 134 8 174 8 174 28 134 28 thin fill=blue
text 154 15.3 "7" center size=7.6
poly 174 8 214 8 214 28 174 28 thin fill=blue
text 194 15.3 "8" center size=7.6
poly 214 8 254 8 254 28 214 28 thin fill=blue
text 234 15.3 "9" center size=7.6
text 300 77.4 "int[][] t = new int[4][];" left bold size=7.6
text 300 61.4 "only the number of rows is fixed" left size=7
text 300 41.4 "t[i] = new int[i + 1];" left bold size=7.6
text 300 25.4 "each row has its own length" left size=7
:::

```
class Ragged {
    public static void main(String[] args) {
        int[][] t = new int[4][];                // only the number of rows
        int k = 0;
        for (int i = 0; i < 4; i++) {
            t[i] = new int[i + 1];               // row i has i + 1 columns
            for (int j = 0; j < t[i].length; j++) t[i][j] = k++;
        }
        for (int[] row : t) {
            for (int x : row) System.out.print(x + " ");
            System.out.println();
        }
    }
}
```

**Output:**

```
0 
1 2 
3 4 5 
6 7 8 9 
```

### Program 6: Addition of two matrices

**Question.** Write a Java program to add two matrices of order N. Read N from the command line.

```
class MatrixAdd {
    static void show(String title, int[][] m) {
        System.out.println(title);
        for (int[] row : m) {
            for (int x : row) System.out.printf("%4d", x);
            System.out.println();
        }
    }
    public static void main(String[] args) {
        if (args.length != 1) {
            System.out.println("Usage: java MatrixAdd N");
            return;
        }
        int n = Integer.parseInt(args[0]);
        int[][] a = new int[n][n], b = new int[n][n], c = new int[n][n];
        for (int i = 0; i < n; i++)
            for (int j = 0; j < n; j++) {
                a[i][j] = i + j;
                b[i][j] = i * j + 1;
                c[i][j] = a[i][j] + b[i][j];     // the addition
            }
        show("Matrix A", a);
        show("Matrix B", b);
        show("A + B", c);
    }
}
```

**Output:**

```
Matrix A
   0   1   2
   1   2   3
   2   3   4
Matrix B
   1   1   1
   1   2   3
   1   3   5
A + B
   1   2   3
   2   4   6
   3   6   9
```

Run with `java MatrixAdd 3`. To read the elements from the keyboard, use a Scanner: `Scanner in = new Scanner(System.in); a[i][j] = in.nextInt();`.

## 1.6.3 Type inference with local variables (var)

From JDK 10 the type of a **local variable** can be found by the compiler from its initial value. The word **var** is written in place of the type.

```
var avg = 10.0;              // double
var count = 10;              // int
var list = new int[10];      // int[]   (not var[] list)
```

**Rules**

- It works only for local variables with an initial value. `var x;` is an error.
- It cannot be used for fields, parameters or return types.
- `var n = null;` and `var a = {1, 2};` are errors, because no type can be found.
- Only one variable can be declared at a time.
- The type is fixed after that: Java is still strongly typed. `count = 2.5;` is an error.

# 1.7 Operators

## 1.7.1 Arithmetic operators

| Operator | Meaning | Example (a = 17, b = 5) |
|---|---|---|
| + − * | Addition, subtraction, multiplication | 22, 12, 85 |
| / | Division; for integers the fraction is dropped | 17 / 5 = 3, 17 / 5.0 = 3.4 |
| % | Modulus (remainder), also for floating point | 17 % 5 = 2, 42.25 % 10 = 2.25 |
| `++ --` | Increment, decrement | a++ makes a = 18 |
| += −= *= /= %= | Compound assignment | a += 4 means a = a + 4 |

**Prefix and postfix:** `y = ++x;` first adds 1 and then gives the value. `y = x++;` first gives the old value and then adds 1. A compound assignment also makes the cast: `byte b = 10; b += 5;` is allowed.

## 1.7.2 Relational operators

==, !=, >, <, >=, <= compare two values. The result is a **boolean**. All types can be compared with == and !=; only numeric types (and char) can be compared with the other four.

```
if (done) ...            // correct
if (count != 0) ...      // correct
if (count) ...           // ERROR in Java (allowed in C)
```

## 1.7.3 Boolean logical operators

| Operator | Name | True when |
|---|---|---|
| & | Logical AND | Both are true (both sides are always evaluated) |
| `\|` | Logical OR | At least one is true (both sides are always evaluated) |
| ^ | Logical XOR | The two are different |
| ! | NOT | The operand is false |
| && | Short-circuit AND | Both are true; the right side is skipped if the left is false |
| `\|\|` | Short-circuit OR | At least one is true; the right side is skipped if the left is true |

**Use of the short circuit:** `if (d != 0 && n / d > 10)` is safe. When d is 0, the division is not done. With a single & the program would stop with an ArithmeticException.

## 1.7.4 Bitwise and shift operators

These operators work on the bits of integers. They are also asked in examinations.

| Operator | Meaning | Example |
|---|---|---|
| & `\|` ^ ~ | AND, OR, XOR, complement of bits | 42 & 15 = 10, 42 ^ 15 = 37, ~42 = −43 |
| << | Left shift: each step multiplies by 2 | 13 << 2 = 52 |
| >> | Right shift with the sign bit: each step divides by 2 | −8 >> 1 = −4 |
| >>> | Right shift with zeros (unsigned) | −1 >>> 24 = 255 |

:::fig Left shift and right shift
type: draw
size: 460 114.1
text 8 94 "13" left bold size=7.6
poly 53.5 91.1 70.5 91.1 70.5 108.1 53.5 108.1 thin fill=blue
text 62 96.9 "0" center size=7.4
poly 70.5 91.1 87.5 91.1 87.5 108.1 70.5 108.1 thin fill=blue
text 79 96.9 "0" center size=7.4
poly 87.5 91.1 104.5 91.1 104.5 108.1 87.5 108.1 thin fill=blue
text 96 96.9 "0" center size=7.4
poly 104.5 91.1 121.5 91.1 121.5 108.1 104.5 108.1 thin fill=blue
text 113 96.9 "0" center size=7.4
poly 121.5 91.1 138.5 91.1 138.5 108.1 121.5 108.1 thin fill=blue
text 130 96.9 "1" center size=7.4
poly 138.5 91.1 155.5 91.1 155.5 108.1 138.5 108.1 thin fill=blue
text 147 96.9 "1" center size=7.4
poly 155.5 91.1 172.5 91.1 172.5 108.1 155.5 108.1 thin fill=blue
text 164 96.9 "0" center size=7.4
poly 172.5 91.1 189.5 91.1 189.5 108.1 172.5 108.1 thin fill=blue
text 181 96.9 "1" center size=7.4
text 8 64 "13 << 2" left bold size=7.6
poly 53.5 61.1 70.5 61.1 70.5 78.1 53.5 78.1 thin fill=green
text 62 66.9 "0" center size=7.4
poly 70.5 61.1 87.5 61.1 87.5 78.1 70.5 78.1 thin fill=green
text 79 66.9 "0" center size=7.4
poly 87.5 61.1 104.5 61.1 104.5 78.1 87.5 78.1 thin fill=green
text 96 66.9 "1" center size=7.4
poly 104.5 61.1 121.5 61.1 121.5 78.1 104.5 78.1 thin fill=green
text 113 66.9 "1" center size=7.4
poly 121.5 61.1 138.5 61.1 138.5 78.1 121.5 78.1 thin fill=green
text 130 66.9 "0" center size=7.4
poly 138.5 61.1 155.5 61.1 155.5 78.1 138.5 78.1 thin fill=green
text 147 66.9 "1" center size=7.4
poly 155.5 61.1 172.5 61.1 172.5 78.1 155.5 78.1 thin fill=green
text 164 66.9 "0" center size=7.4
poly 172.5 61.1 189.5 61.1 189.5 78.1 172.5 78.1 thin fill=green
text 181 66.9 "0" center size=7.4
text 206 64 "= 52, zeros enter from the right" left size=7
text 8 34 "-8 >> 1" left bold size=7.6
poly 53.5 31.1 70.5 31.1 70.5 48.1 53.5 48.1 thin fill=cream
text 62 36.9 "1" center size=7.4
poly 70.5 31.1 87.5 31.1 87.5 48.1 70.5 48.1 thin fill=cream
text 79 36.9 "1" center size=7.4
poly 87.5 31.1 104.5 31.1 104.5 48.1 87.5 48.1 thin fill=cream
text 96 36.9 "1" center size=7.4
poly 104.5 31.1 121.5 31.1 121.5 48.1 104.5 48.1 thin fill=cream
text 113 36.9 "1" center size=7.4
poly 121.5 31.1 138.5 31.1 138.5 48.1 121.5 48.1 thin fill=cream
text 130 36.9 "1" center size=7.4
poly 138.5 31.1 155.5 31.1 155.5 48.1 138.5 48.1 thin fill=cream
text 147 36.9 "1" center size=7.4
poly 155.5 31.1 172.5 31.1 172.5 48.1 155.5 48.1 thin fill=cream
text 164 36.9 "0" center size=7.4
poly 172.5 31.1 189.5 31.1 189.5 48.1 172.5 48.1 thin fill=cream
text 181 36.9 "0" center size=7.4
text 206 34 "= -4, the sign bit is copied" left size=7
text 206 94 "(only the last 8 of the 32 bits are shown)" left size=7
text 8 7 ">>> fills with zeros from the left, so the result of a negative number becomes positive" left size=7
:::

## 1.7.5 The assignment operator and the ? operator

**var = expression;** An assignment also has a value, so a chain is possible: `x = y = z = 100;`.

The **ternary operator** is a short form of if-else:

**expression1 ? expression2 : expression3**

If expression1 (a boolean) is true, expression2 is evaluated, otherwise expression3. Both must give values of compatible types.

```
ratio = (d == 0) ? 0 : n / d;
String r = (marks >= 40) ? "Pass" : "Fail";
```

### Program 7: Operators

```
class Ops {
    public static void main(String[] args) {
        int a = 17, b = 5;
        System.out.println(a / b + " " + a % b + " " + 42.25 % 10);
        int x = 10;
        int y = x++ + ++x;                  // 10 + 12
        System.out.println("x = " + x + ", y = " + y);
        int d = 0;
        if (d != 0 && a / d > 2) System.out.println("not printed");
        else System.out.println("short circuit: no division by zero");
        System.out.println((13 << 2) + " " + (-8 >> 1) + " " + (-1 >>> 24));
        int big = (a > b) ? a : b;          // the ? operator
        System.out.println("larger = " + big);
    }
}
```

**Output:**

```
3 2 2.25
x = 12, y = 22
short circuit: no division by zero
52 -4 255
larger = 17
```

## 1.7.6 Operator precedence and parentheses

| Level | Operators | Associativity |
|---|---|---|
| 1 (highest) | `++` and `--` (postfix) | Left to right |
| 2 | `++ --` (prefix), `~ !`, `+` and `-` (unary), (cast) | Right to left |
| 3 | * / % | Left to right |
| 4 | + − | Left to right |
| 5 | >> >>> << | Left to right |
| 6 | > >= < <= instanceof | Left to right |
| 7 | == != | Left to right |
| 8 to 10 | & then ^ then `\|` | Left to right |
| 11, 12 | && then `\|\|` | Left to right |
| 13 | ?: | Right to left |
| 14 | `->` (lambda) | Right to left |
| 15 (lowest) | = and the compound assignments | Right to left |

**Parentheses** raise the precedence: a >> b + 3 means a >> (b + 3). Write (a >> b) + 3 if the shift must come first. Extra parentheses do not make the program slower, and they make it easier to read.

# 1.8 Control Statements: Selection

## 1.8.1 The if statement

```
if (condition) statement1;
else statement2;
```

- **Nested if:** an else belongs to the **nearest** if in the same block that has no else.
- **if-else-if ladder:** the conditions are tested from the top. The first one that is true is executed, and the rest is skipped. The last else is the default.

## 1.8.2 The traditional switch

```
switch (expression) {
    case value1:
        statements
        break;
    case value2:
        statements
        break;
    default:
        statements
}
```

:::fig Flow of a switch statement
type: draw
size: 460 128
poly 28 100 112 100 112 122 28 122 thin fill=blue
text 70 108.3 "expression" center bold size=7.4
poly 28 71 112 71 112 91 28 91 thin fill=cream
text 70 78.3 "case 1?" center size=7.4
arrow 112 81 164 81 navy
poly 164 71 260 71 260 91 164 91 thin fill=green
text 212 78.3 "statements 1" center size=7.4
text 138 83.9 "yes" center size=6.8
arrow 260 81 306 81 navy
text 283 83.9 "break" center size=6.8
arrow 70 71 70 59 navy
text 76 60.4 "no" left size=6.8
poly 28 39 112 39 112 59 28 59 thin fill=cream
text 70 46.3 "case 2?" center size=7.4
arrow 112 49 164 49 navy
poly 164 39 260 39 260 59 164 59 thin fill=green
text 212 46.3 "statements 2" center size=7.4
text 138 51.9 "yes" center size=6.8
arrow 260 49 306 49 navy
text 283 51.9 "break" center size=6.8
arrow 70 39 70 27 navy
text 76 28.4 "no" left size=6.8
poly 28 7 112 7 112 27 28 27 thin fill=cream
text 70 14.3 "default" center size=7.4
arrow 112 17 164 17 navy
poly 164 7 260 7 260 27 164 27 thin fill=green
text 212 14.3 "statements 3" center size=7.4
arrow 260 17 306 17 navy
arrow 70 100 70 91 navy
line 306 81 306 17 navy
arrow 306 49 344 49 navy
poly 344 38 444 38 444 60 344 60 thin fill=lav
text 394 46.3 "next statement" center size=7.4
line 222 71 222 67 dash
arrow 222 71 222 59 red
text 228 59.9 "no break: fall through" left size=6.6
:::

- The expression may be byte, short, int, char, a **String** or an **enum**. Each case value must be a constant, and no value may be repeated.
- Without **break**, execution **falls through** into the next case. Several cases can share the same statements in this way.
- switch tests only **equality**; an if can test any boolean expression. A switch is usually faster than a long ladder.
- A switch can be nested in another switch.

### Program 8: Ladder and switch

```
class Season {
    public static void main(String[] args) {
        int month = 4, marks = 72;
        String s;
        switch (month) {
            case 12: case 1: case 2:  s = "Winter"; break;
            case 3: case 4: case 5:   s = "Summer"; break;
            case 6: case 7: case 8: case 9: s = "Monsoon"; break;
            case 10: case 11:         s = "Autumn"; break;
            default:                  s = "Wrong month";
        }
        System.out.println("Month " + month + ": " + s);

        String g;
        if (marks >= 90) g = "O";
        else if (marks >= 80) g = "A+";
        else if (marks >= 70) g = "A";
        else if (marks >= 40) g = "B or C";
        else g = "F";
        System.out.println("Grade " + g);
    }
}
```

**Output:**

```
Month 4: Summer
Grade A
```

# 1.9 Control Statements: Iteration

| Loop | Condition is tested | Minimum passes | Use |
|---|---|---|---|
| while | Before the body | 0 | Number of passes is not known |
| do-while | After the body | 1 | Menus, reading input |
| for | Before the body | 0 | Number of passes is known |
| for-each | For every element | 0 | Reading all the elements of an array or a collection |

:::fig The three basic loops
type: draw
size: 460 166.4
text 60 154.4 "while" center bold size=7.8
arrow 60 147 60 117 navy
poly 29 102 60 117 91 102 60 87 thin fill=cream
text 60 96.8 "condition" center size=6.8
arrow 60 87 60 73 navy
text 65 74.4 "true" left size=6.6
poly 29 55 91 55 91 73 29 73 thin fill=green
text 60 61.5 "body" center size=7
line 29 64 16 64 navy
line 16 64 16 102 navy
arrow 16 102 29 102 navy
line 91 102 106 102 navy
line 106 102 106 15 navy
arrow 106 15 106 7 navy
text 94 104.4 "false" left size=6.6
text 360 154.4 "for" center bold size=7.8
poly 329 129 391 129 391 145 329 145 thin fill=lav
text 360 134.6 "initialization" center size=6.8
arrow 360 129 360 117 navy
poly 329 102 360 117 391 102 360 87 thin fill=cream
text 360 96.8 "condition" center size=6.8
arrow 360 87 360 73 navy
text 365 74.4 "true" left size=6.6
poly 329 55 391 55 391 73 329 73 thin fill=green
text 360 61.5 "body" center size=7
arrow 360 55 360 43 navy
poly 329 27 391 27 391 43 329 43 thin fill=cream
text 360 32.6 "iteration" center size=6.8
line 329 35 316 35 navy
line 316 35 316 102 navy
arrow 316 102 329 102 navy
line 391 102 406 102 navy
line 406 102 406 15 navy
arrow 406 15 406 7 navy
text 394 104.4 "false" left size=6.6
text 208 154.4 "do-while" center bold size=7.8
arrow 208 147 208 131 navy
poly 177 113 239 113 239 131 177 131 thin fill=green
text 208 119.5 "body" center size=7
arrow 208 113 208 97 navy
poly 177 82 208 97 239 82 208 67 thin fill=cream
text 208 76.8 "condition" center size=6.8
line 177 82 164 82 navy
line 164 82 164 122 navy
arrow 164 122 177 122 navy
text 174 84.4 "true" right size=6.6
arrow 208 67 208 7 navy
text 213 50.4 "false" left size=6.6
:::

```
while (condition) { body }
do { body } while (condition);
for (initialization; condition; iteration) { body }
for (type var : collection) { body }
```

- **Variations of for:** the control variable can be declared in the loop; several variables can be joined with commas: `for (a = 1, b = 4; a < b; a++, b--)`; any of the three parts may be empty: `for ( ; ; )` is an endless loop.
- A **nested loop** is a loop inside the body of another loop.

### Program 9: while, do-while and nested for

```
class Loops {
    public static void main(String[] args) {
        int n = 1729, sum = 0;
        while (n > 0) { sum += n % 10; n /= 10; }     // sum of the digits
        System.out.println("Sum of digits = " + sum);

        int i = 5;
        do System.out.print(i + " "); while (--i > 0);
        System.out.println();

        for (int r = 1; r <= 4; r++) {                // nested loop
            for (int c = 1; c <= r; c++) System.out.print("* ");
            System.out.println();
        }

        System.out.print("Primes:");
        for (int p = 2; p <= 30; p++) {
            boolean prime = true;
            for (int k = 2; k * k <= p; k++)
                if (p % k == 0) { prime = false; break; }
            if (prime) System.out.print(" " + p);
        }
        System.out.println();
    }
}
```

**Output:**

```
Sum of digits = 19
5 4 3 2 1 
* 
* * 
* * * 
* * * * 
Primes: 2 3 5 7 11 13 17 19 23 29
```

## 1.9.1 The for-each loop

The **for-each** form goes through a collection from start to end, without an index.

**for (type itr-var : collection) statement**

- In each pass, the next element is **copied** into the iteration variable. A change of this variable does **not** change the array.
- It works for multidimensional arrays: the outer variable is then a one-dimensional array.
- break can be used to stop early.

**Type inference in a for loop:** `for (var x = 2.5; x < 100; x = x * 2)` and `for (var v : nums)` are allowed from JDK 10.

### Program 10: for-each and var

```
class ForEach {
    public static void main(String[] args) {
        int[] nums = {3, 8, 1, 9, 4};
        int max = nums[0];
        for (int x : nums) if (x > max) max = x;
        System.out.println("Largest = " + max);

        for (int x : nums) x = x * 10;              // changes only the copy
        System.out.println("nums[0] is still " + nums[0]);

        int[][] m = {{1, 2, 3}, {4, 5, 6}};
        int total = 0;
        for (var row : m)                           // row is int[]
            for (var v : row) total += v;
        System.out.println("Sum of the matrix = " + total);
    }
}
```

**Output:**

```
Largest = 9
nums[0] is still 3
Sum of the matrix = 21
```

# 1.10 Jump Statements

## 1.10.1 break

It has three uses:

1. It ends a case in a switch.
2. It leaves a loop at once. In nested loops only the **inner** loop is left.
3. **Labelled break:** `break label;` leaves the labelled block, and with it all the loops inside. It is a civilized form of goto.

## 1.10.2 continue

`continue;` skips the rest of the body and starts the next pass. In while and do-while the control goes to the condition, in for it goes to the iteration part. `continue label;` continues the labelled outer loop.

## 1.10.3 return

`return;` or `return value;` leaves the current method and goes back to the caller. Code directly after a return gives the error "unreachable code".

### Program 11: Jump statements

```
class Jumps {
    static int find(int[] a, int key) {
        for (int i = 0; i < a.length; i++)
            if (a[i] == key) return i;              // leaves the method
        return -1;
    }
    public static void main(String[] args) {
        for (int i = 1; i <= 10; i++) {
            if (i % 2 == 0) continue;               // skip the even numbers
            if (i > 7) break;                       // stop the loop
            System.out.print(i + " ");
        }
        System.out.println();

        outer:
        for (int i = 1; i <= 3; i++) {
            for (int j = 1; j <= 3; j++) {
                if (i * j == 4) break outer;        // leaves both loops
                System.out.print(i * j + " ");
            }
        }
        System.out.println("\nIndex of 30: " + find(new int[]{10, 20, 30}, 30));
    }
}
```

**Output:**

```
1 3 5 7 
1 2 3 2 
Index of 30: 2
```

| Point | break | continue |
|---|---|---|
| Effect | Ends the loop | Ends only the present pass |
| Control goes to | The statement after the loop | The next pass |
| Used in | Loops, switch, labelled blocks | Loops only |

:::note Common mistakes in this module
- Writing `if (x = 5)` in place of `if (x == 5)`. In Java this is a compile error for an int.
- Storing the result of byte or short arithmetic in a byte without a cast.
- Forgetting L or F: `long x = 9876543210;` and `float f = 3.5;` are errors.
- Expecting 5 / 2 to be 2.5. Integer division gives 2.
- Leaving out break in a switch: the next case is also executed.
- Using an index equal to the length of the array. The last index is length − 1.
- Using a local variable before it has a value. Only fields get default values.
:::

# 1.11 Practice (with answers)

:::panel
1. **What is the value of (byte) 300?** 300 − 256 = 44.
2. **What does 7 + 3 + "5" + 7 + 3 print?** 10573. The first + is an addition; after the string all are joins.
3. **int x = 5; what is x++ * 2 + x?** 5 × 2 + 6 = 16.
4. **Which are valid identifiers: _sum, 3rd, my-name, $a, Int?** _sum, $a and Int.
5. **How many times does for (int i = 10; i > 0; i −= 3) run?** 4 times (10, 7, 4, 1).
6. **What is the type of 'a' + 1?** int (98).
7. **What is the type of 10 / 4.0f?** float (2.5).
8. **What does −17 % 5 give?** −2. The sign of the result is the sign of the left operand.
9. **What is printed by System.out.println(5 > 3 ? "yes" : "no")?** yes.
:::

# Quick Revision

:::panel
- Java source → javac → bytecode (.class) → JVM of each machine. JDK = JRE + tools; JRE = JVM + libraries.
- OOP: encapsulation (class, private), inheritance (extends), polymorphism (one interface, many methods), abstraction.
- Lexical issues: whitespace, identifiers, literals, comments (3 types), separators, keywords.
- Eight primitive types: byte 8, short 16, int 32, long 64, float 32, double 64, char 16, boolean.
- Widening is automatic; narrowing needs a cast. byte, short and char become int in expressions.
- Array: declare, new, index from 0, length. Two-dimensional = array of arrays; rows can differ.
- var: type of a local variable from its first value (JDK 10).
- && and || are short-circuit operators; & and | always evaluate both sides.
- ? : is a short if-else. >> keeps the sign; >>> fills with zeros.
- Selection: if, switch. Iteration: while, do-while, for, for-each. Jump: break, continue, return.
:::

# 1.12 Important Exam Questions

:::panel
1. Explain the three principles of object-oriented programming, with examples.
2. Compare the process-oriented and the object-oriented model. What is abstraction?
3. Explain the lexical issues of Java (whitespace, identifiers, literals, comments, separators, keywords).
4. What is bytecode? How does it make Java portable and secure?
5. List the primitive data types of Java with their sizes and ranges.
6. Explain type conversion and casting. Write the rules of automatic type promotion, with an example.
7. Define an array. Write a Java program to add two matrices of order N.
8. Write a Java program to sort the elements of an array with for loops.
9. Explain the arithmetic, relational and logical operators of Java. What is a short-circuit operator?
10. Explain the operators <<, >> and >>> with examples.
11. Explain the ? operator and operator precedence.
12. Explain the selection statements if and switch, with a program.
13. Explain the iteration statements of Java, with the for-each version of for.
14. Explain break, continue and return, with examples. What is a labelled break?
15. Explain type inference with local variables (var) and its rules.
:::

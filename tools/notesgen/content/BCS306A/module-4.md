---
code: BCS306A
subject: Object Oriented Programming with Java
scheme: VTU 2022 Scheme
module: 4
title: Packages and Exceptions
syllabus: Packages: packages, packages and member access, importing packages. Exceptions: exception-handling fundamentals, exception types, uncaught exceptions, using try and catch, multiple catch clauses, nested try statements, throw, throws, finally, built-in exceptions of Java, creating your own exception subclasses, chained exceptions. (Text: Herbert Schildt, Java: The Complete Reference, 12th edition, chapters 9 and 10) 
---

# 4.1 Packages

A **package** is a group of related classes and interfaces with one name. It has two purposes:

- **Naming:** two classes with the same name can exist in two different packages (no name collision).
- **Visibility control:** classes and members can be hidden from code outside the package.

## 4.1.1 Defining a package

The first statement of the file names the package:

```
package pkg;                       // one package
package pkg1.pkg2.pkg3;            // a hierarchy of packages
```

- Without a package statement, the classes are in the **default package** (only good for small programs).
- The files of the package mypack must be in a **folder** with exactly the name mypack. For a.b.c the folder is a/b/c.
- Many files can belong to the same package.

## 4.1.2 Finding packages and CLASSPATH

The Java run-time system looks for packages in three ways:

1. from the **current working directory** (mypack must be a folder below it);
2. in the paths of the environment variable **CLASSPATH**;
3. in the path given with the option **-classpath** (or -cp) of java and javac.

```
javac mypack/Balance.java          compile
java mypack.Balance                run from the folder above mypack
```

## 4.1.3 Packages and member access

A class can be **public** (used everywhere) or without modifier (used only in its own package). For the members there are four categories:

:::fig Members of a class that are visible in two packages
type: draw
size: 460 133
poly 6 7 214 7 214 127 6 127 thin fill=blue
poly 240 7 444 7 444 127 240 127 thin fill=cream
text 110 112.4 "package p1" center bold size=7.8
text 342 112.4 "package p2" center bold size=7.8
poly 14 45 106 45 106 101 14 101 thin fill=white
text 60 79.1 "class Protection" center size=7
text 60 70.5 "n, n_pri" center size=7
text 60 61.9 "n_pro, n_pub" center size=7
poly 124 77 204 77 204 101 124 101 thin fill=white
text 164 90.9 "Derived extends" center size=6.8
text 164 82.3 "Protection" center size=6.8
poly 124 41 204 41 204 61 124 61 thin fill=white
text 164 48.5 "SamePackage" center size=7
poly 250 67 334 67 334 91 250 91 thin fill=white
text 292 80.9 "Protection2 extends" center size=6.8
text 292 72.3 "p1.Protection" center size=6.8
poly 362 69 434 69 434 89 362 89 thin fill=white
text 398 76.5 "OtherPackage" center size=7
text 164 28.4 "n, n_pro, n_pub" center size=7
text 292 52.4 "n_pro, n_pub" center size=7
text 398 56.4 "n_pub" center size=7
text 60 28.4 "all four" center size=7
text 342 18.4 "members that can be used here" center italic size=7
text 110 12.4 "members that can be used here" center italic size=7
:::

In the figure, the class Protection has four variables: n (no modifier), n_pri (private), n_pro (protected) and n_pub (public).

| Where is the code? | private | no modifier | protected | public |
|---|---|---|---|---|
| Same class | Yes | Yes | Yes | Yes |
| Same package, subclass | No | Yes | Yes | Yes |
| Same package, not a subclass | No | Yes | Yes | Yes |
| Different package, subclass | No | No | Yes | Yes |
| Different package, not a subclass | No | No | No | Yes |

## 4.1.4 Importing packages

The import statements are written after the package statement and before the classes.

```
import java.util.Date;             // one class
import java.util.*;                // all the classes of the package
```

- Without import, the full name is needed: `java.util.Date d = new java.util.Date();`
- **java.lang** is imported automatically (String, System, Math, Integer, Thread …).
- The form with * does not include the sub-packages. It has no effect on the size or speed of the program.
- Only the **public** classes and members of an imported package can be used.

### Program 1: Own package mypack

**Question.** Create a package mypack and import it in a suitable class.

```
// file: mypack/Balance.java
package mypack;
public class Balance {                          // public: used outside the package
    private final String name;
    protected double bal;
    public Balance(String name, double bal) { this.name = name; this.bal = bal; }
    public void show() {
        System.out.println((bal < 0 ? "--> " : "    ") + name + ": Rs " + bal);
    }
}
// file: BankDemo.java
import mypack.Balance;
class Savings extends Balance {                 // subclass in another package
    Savings(String n, double b) { super(n, b); }
    void addInterest(double rate) { bal += bal * rate / 100; }   // protected: allowed
}
class BankDemo {
    public static void main(String[] args) {
        Balance a = new Balance("Asha", 1200.5);
        Balance b = new Balance("Ravi", -50);
        a.show(); b.show();
        Savings s = new Savings("Meena", 1000);
        s.addInterest(5);
        s.show();
    }
}
```

**Output:**

```
    Asha: Rs 1200.5
--> Ravi: Rs -50.0
    Meena: Rs 1050.0
```

# 4.2 Exception-Handling Fundamentals

An **exception** is an abnormal condition that happens while the program runs, for example a division by zero, a wrong array index or a missing file. In Java an exception is an **object** that describes the error. Without handling, the program stops.

Five keywords are used:

| Keyword | Purpose |
|---|---|
| try | The block with the statements that are watched |
| catch | The block that handles an exception of a given type |
| throw | Throws an exception by hand |
| throws | Lists the exceptions that a method may pass to its caller |
| finally | The block that is always executed at the end |

```
try {
    // code that may cause an error
} catch (ExceptionType1 e) {
    // handler for ExceptionType1
} catch (ExceptionType2 e) {
    // handler for ExceptionType2
} finally {
    // always executed
}
```

**Advantages:** the error code is separate from the normal code, the program does not stop suddenly, and an error can be handled at a suitable place up the chain of calls.

# 4.3 Exception Types

All exception types are subclasses of **Throwable**.

:::fig Hierarchy of the exception types
type: draw
size: 460 173.6
poly 180 147.6 270 147.6 270 167.6 180 167.6 thin fill=lav
text 225 154.8 "Throwable" center bold size=7.8
poly 65 111.6 155 111.6 155 131.6 65 131.6 thin fill=blue
text 110 118.8 "Exception" center bold size=7.8
poly 315 111.6 405 111.6 405 131.6 315 131.6 thin fill=pink
text 360 118.8 "Error" center bold size=7.8
line 120 131.6 206.1 146.3 thin
poly 214 147.6 205.4 150.4 206.8 142.1 thin fill=white
line 350 131.6 245.9 146.5 thin
poly 238 147.6 245.3 142.3 246.5 150.6 thin fill=white
poly 10 71.6 114 71.6 114 91.6 10 91.6 thin fill=cream
text 62 78.9 "RuntimeException" center bold size=7.4
poly 140 65.6 260 65.6 260 97.6 140 97.6 thin fill=white
text 200 83.4 "IOException" center size=7
text 200 74.8 "ClassNotFoundException …" center size=7
line 66 91.6 96.9 107.9 thin
poly 104 111.6 95 111.6 98.9 104.2 thin fill=white
line 194 97.6 125.9 110.2 thin
poly 118 111.6 125.1 106 126.6 114.3 thin fill=white
poly 3 15.6 121 15.6 121 59.6 3 59.6 thin fill=white
text 62 43.7 "ArithmeticException" center size=7
text 62 35.1 "NullPointerException" center size=7
text 62 26.5 "IndexOutOfBounds …" center size=7
line 62 59.6 62 63.6 thin
poly 62 71.6 57.8 63.6 66.2 63.6 thin fill=white
poly 297 61.6 423 61.6 423 93.6 297 93.6 thin fill=white
text 360 79.4 "StackOverflowError" center size=7
text 360 70.8 "OutOfMemoryError" center size=7
line 360 93.6 360 103.6 thin
poly 360 111.6 355.8 103.6 364.2 103.6 thin fill=white
text 62 7 "unchecked" center bold size=7.4
text 200 53 "checked" center bold size=7.4
text 360 49 "unchecked, not handled" center bold size=7.4
:::

- **Exception:** conditions that a program should catch. Own exceptions are made from it.
- **RuntimeException:** a subclass of Exception for programming errors. They are **unchecked**.
- **Error:** problems of the run-time environment (StackOverflowError, OutOfMemoryError). A program normally does not handle them.

# 4.4 Uncaught Exceptions

If no handler is found, the **default handler** of the JVM prints the type, the message and the **stack trace** (the methods that were active), and ends the program.

```
class Uncaught {
    static int divide(int a) { return 42 / a; }
    public static void main(String[] args) {
        System.out.println("before");
        System.out.println(divide(0));
        System.out.println("after");            // never printed
    }
}
```

**Output:**

```
before
Exception in thread "main" java.lang.ArithmeticException: / by zero
    at Uncaught.divide(Uncaught.java:2)
    at Uncaught.main(Uncaught.java:5)
```

The trace shows that the error was in divide( ), which was called by main( ).

# 4.5 Using try and catch

Our own handler has two advantages: we can **correct the error**, and the program **does not end**.

- When an exception is thrown in the try block, the rest of this block is **skipped** and the catch block runs. The control never returns to the try block.
- After the catch, the program continues with the next statement.
- try and catch form a unit; the braces are necessary.

```
class TryDemo {
    public static void main(String[] args) {
        int[] d = {4, 0, 5};
        for (int x : d) {
            try {
                int r = 100 / x;
                System.out.println("100 / " + x + " = " + r);   // skipped on an error
            } catch (ArithmeticException e) {
                System.out.println("Handled: " + e);
            }
        }
        System.out.println("The program goes on");
    }
}
```

**Output:**

```
100 / 4 = 25
Handled: java.lang.ArithmeticException: / by zero
100 / 5 = 20
The program goes on
```

`println(e)` uses toString( ) of the exception: the type and the message. `e.getMessage()` gives only the message, `e.printStackTrace()` the complete trace.

# 4.6 Multiple catch Clauses

One try block can have several catch clauses. They are checked **in order**, and only the **first one that matches** is executed.

**Rule:** a subclass must come **before** its superclass. After `catch (Exception e)` a `catch (ArithmeticException e)` can never be reached, and this is a **compile error**.

### Program 2: Multiple catch

```
class MultiCatch {
    static void test(int k) {
        int[] a = {10, 20, 30};
        String s = (k == 3) ? null : "abc";
        try {
            if (k == 0) a[1] = a[0] / k;                 // ArithmeticException
            if (k == 1) a[5] = 99;                       // wrong index
            if (k == 2) a[0] = Integer.parseInt(s);      // not a number
            System.out.println(s.length());              // null for k = 3
        } catch (ArithmeticException e) {
            System.out.println("Arithmetic: " + e.getMessage());
        } catch (ArrayIndexOutOfBoundsException | NumberFormatException e) {
            System.out.println("Index or format: " + e.getMessage());
        } catch (Exception e) {                          // superclass at the end
            System.out.println("Other: " + e.getClass().getName());
        }
    }
    public static void main(String[] args) {
        for (int k = 0; k <= 4; k++) test(k);
    }
}
```

**Output:**

```
Arithmetic: / by zero
Index or format: Index 5 out of bounds for length 3
Index or format: For input string: "abc"
Other: java.lang.NullPointerException
3
```

With the symbol | one catch clause can handle several types (**multi-catch**, from JDK 7).

# 4.7 Nested try Statements

A try can be inside another try, also by a call of a method that has its own try. If the **inner** try has no matching catch, the catch clauses of the **outer** try are checked. This goes on until a match is found or the default handler takes the exception.

:::fig Search for a handler in nested try statements
type: draw
size: 460 158
poly 10 7 236 7 236 123 10 123 thin fill=blue
text 24 106.4 "outer try" left bold size=7.6
poly 40 31 170 31 170 95 40 95 thin fill=cream
text 52 78.4 "inner try" left bold size=7.6
poly 52 43 158 43 158 63 52 63 thin fill=pink
text 105 50.4 "exception happens" center size=7.2
arrow 158 53 262 53 navy
poly 263 42 373 42 373 64 263 64 thin fill=white
text 318 50.4 "inner catch matches?" center size=7.2
arrow 318 65 318 87 navy
text 326 72.4 "no" left size=7
poly 263 88 373 88 373 110 263 110 thin fill=white
text 318 96.4 "outer catch matches?" center size=7.2
arrow 374 53 392 53 navy
poly 395 42 441 42 441 64 395 64 thin fill=green
text 418 50.4 "handled" center size=7.2
text 383 56.4 "yes" center size=6.6
arrow 374 99 392 99 navy
text 383 102.4 "yes" center size=6.6
poly 395 88 441 88 441 110 395 110 thin fill=green
text 418 96.4 "handled" center size=7.2
arrow 318 111 318 129 navy
text 326 114.4 "no" left size=7
poly 263 130 373 130 373 152 263 152 thin fill=pink
text 318 138.4 "default handler" center size=7.2
:::

### Program 3: Nested try

```
class NestTry {
    static void test(int a) {
        try {                                             // outer try
            int b = 42 / a;                               // error if a = 0
            System.out.println("a = " + a + ", b = " + b);
            try {                                         // inner try
                if (a == 1) a = a / (a - a);              // division by zero
                int[] c = {1};
                c[42] = 99;                               // wrong index
            } catch (ArrayIndexOutOfBoundsException e) {
                System.out.println("  inner catch: " + e.getMessage());
            }
        } catch (ArithmeticException e) {
            System.out.println("  outer catch: " + e.getMessage());
        }
    }
    public static void main(String[] args) {
        test(0); test(1); test(2);
    }
}
```

**Output:**

```
  outer catch: / by zero
a = 1, b = 42
  outer catch: / by zero
a = 2, b = 21
  inner catch: Index 42 out of bounds for length 1
```

For a = 1 the inner try has no handler for the division by zero, so the outer one handles it.

# 4.8 throw, throws and finally

## 4.8.1 throw

With **throw** the program itself throws an exception. The object must be of type Throwable or a subclass.

```
throw new IllegalArgumentException("age must be positive");
```

The statements after throw are not executed. The nearest matching catch is used. An exception that was caught can be thrown again (**rethrow**): `catch (Exception e) { throw e; }`.

```
class ThrowDemo {
    static void demo() {
        try {
            throw new NullPointerException("demo");
        } catch (NullPointerException e) {
            System.out.println("Caught inside demo");
            throw e;                                  // rethrow
        }
    }
    public static void main(String[] args) {
        try { demo(); }
        catch (NullPointerException e) { System.out.println("Caught again: " + e); }
    }
}
```

**Output:**

```
Caught inside demo
Caught again: java.lang.NullPointerException: demo
```

## 4.8.2 throws

If a method can cause an exception that it does not handle, it must say so with **throws**. This is needed for all exceptions **except** Error, RuntimeException and their subclasses. The caller then must handle the exception or declare it too.

```
type name(parameter-list) throws ExceptionType1, ExceptionType2 { … }
```

### Program 4: throw and throws with IllegalAccessException

**Question.** Write a program that throws IllegalAccessException and handles it.

```
class ThrowsDemo {
    static void check(int pin) throws IllegalAccessException {      // declared
        System.out.println("Checking " + pin);
        if (pin != 1234) throw new IllegalAccessException("wrong PIN");
        System.out.println("Access allowed");
    }
    public static void main(String[] args) {
        try {
            check(1234);
            check(9999);
        } catch (IllegalAccessException e) {                        // handled
            System.out.println("Caught: " + e.getMessage());
        }
    }
}
```

**Output:**

```
Checking 1234
Access allowed
Checking 9999
Caught: wrong PIN
```

## 4.8.3 finally

The **finally** block is executed after try and catch **in every case**: with an exception or without, and also when the method is left with return. It is used to close files and connections.

- Each try needs at least one catch **or** a finally.
- finally is executed just before the method returns.

```
class FinallyDemo {
    static void a() {
        try { System.out.println("in a"); throw new RuntimeException("demo"); }
        finally { System.out.println("finally of a"); }
    }
    static int b() {
        try { System.out.println("in b"); return 1; }
        finally { System.out.println("finally of b"); }
    }
    static void c() {
        try { System.out.println("in c"); }
        finally { System.out.println("finally of c"); }
    }
    public static void main(String[] args) {
        try { a(); } catch (Exception e) { System.out.println("caught " + e.getMessage()); }
        b();
        c();
    }
}
```

**Output:**

```
in a
finally of a
caught demo
in b
finally of b
in c
finally of c
```

| Point | throw | throws |
|---|---|---|
| Purpose | Throws an exception | Declares possible exceptions |
| Place | Inside a method | In the heading of a method |
| Followed by | One exception object | One or more class names |
| Example | `throw new IOException();` | `void f() throws IOException` |

| Point | final | finally | finalize( ) |
|---|---|---|---|
| Is a | Keyword (modifier) | Block | Method of Object |
| Use | Constant, no overriding, no subclass | Code that is always executed after try | Called before garbage collection (deprecated) |

# 4.9 Java's Built-in Exceptions

They are defined in java.lang. **Unchecked** exceptions need no throws; the compiler does not check them. **Checked** exceptions must be caught or declared.

| Unchecked (RuntimeException) | Meaning |
|---|---|
| ArithmeticException | Integer division by zero |
| ArrayIndexOutOfBoundsException | Wrong array index |
| ArrayStoreException | Wrong type stored in an array |
| ClassCastException | Cast that is not allowed |
| IllegalArgumentException | Wrong argument for a method |
| NegativeArraySizeException | Array with a negative size |
| NullPointerException | Use of a null reference |
| NumberFormatException | Text that is not a number |

| Checked | Meaning |
|---|---|
| ClassNotFoundException | Class is not found |
| CloneNotSupportedException | clone( ) without the interface Cloneable |
| IllegalAccessException | Access to a class is denied |
| InstantiationException | Object of an abstract class or an interface |
| InterruptedException | A thread was interrupted by another thread |
| NoSuchFieldException, NoSuchMethodException | Field or method does not exist |

# 4.10 Creating Your Own Exception Subclasses

An own exception is a subclass of **Exception** (checked) or RuntimeException (unchecked). It needs no methods; it gets them from Throwable. Often the constructor passes a message with super( ), or toString( ) is overridden.

| Method of Throwable | Purpose |
|---|---|
| `String getMessage()` | The description |
| `String toString()` | Type and description |
| `void printStackTrace()` | Prints the stack trace |
| `Throwable getCause()` | The exception behind this one |

### Program 5: Own exception for division by zero

**Question.** Develop a program that raises a custom exception (user-defined) for division by zero, with try, catch, throw and finally.

```
class DivisionByZeroException extends Exception {
    private static final long serialVersionUID = 1L;
    DivisionByZeroException(String message) { super(message); }
}
class CustomDemo {
    static double divide(int a, int b) throws DivisionByZeroException {
        if (b == 0) throw new DivisionByZeroException(a + " cannot be divided by zero");
        return (double) a / b;
    }
    public static void main(String[] args) {
        int[][] pairs = { {10, 4}, {7, 0} };
        for (int[] p : pairs) {
            try {
                System.out.println("Result = " + divide(p[0], p[1]));
            } catch (DivisionByZeroException e) {
                System.out.println("Error: " + e.getMessage());
            } finally {
                System.out.println("finally: pair " + p[0] + ", " + p[1] + " is done");
            }
        }
    }
}
```

**Output:**

```
Result = 2.5
finally: pair 10, 4 is done
Error: 7 cannot be divided by zero
finally: pair 7, 0 is done
```

# 4.11 Chained Exceptions

A **chained exception** has a second exception as its **cause**. Example: a method throws an ArithmeticException, but the real cause is an error while a file was read. Both pieces of information are kept.

- Constructors: `Throwable(Throwable cause)` and `Throwable(String message, Throwable cause)`
- Methods: `initCause(cause)` sets the cause (only once), `getCause()` returns it.

```
class ChainDemo {
    static void demo() {
        NullPointerException e = new NullPointerException("top layer");
        e.initCause(new ArithmeticException("real cause"));
        throw e;
    }
    public static void main(String[] args) {
        try {
            demo();
        } catch (NullPointerException e) {
            System.out.println("Caught: " + e);
            System.out.println("Original cause: " + e.getCause());
        }
    }
}
```

**Output:**

```
Caught: java.lang.NullPointerException: top layer
Original cause: java.lang.ArithmeticException: real cause
```

:::note Common mistakes in this module
- Writing the import statement before the package statement. package is always the first.
- Keeping the class of a package in a folder with another name.
- Using a class without public from another package.
- Writing catch (Exception e) before a catch of a subclass: compile error.
- Mixing throw and throws. throw needs an object, throws needs class names.
- Leaving a catch block empty. The error is then hidden.
- Calling a method with a checked exception without try or throws.
- Expecting that the program continues inside the try block after the catch.
:::

# 4.12 Practice (with answers)

:::panel
1. **Which package is imported automatically?** java.lang.
2. **Where must the class file of a.b.C be?** In the folder a/b.
3. **Is NullPointerException checked or unchecked?** Unchecked: it is a subclass of RuntimeException.
4. **What happens with int[] a = new int[−2];?** NegativeArraySizeException at run time.
5. **Does finally run if try has a return?** Yes, before the method returns.
6. **What does Integer.parseInt("12a") throw?** NumberFormatException.
7. **Can a try stand alone, without catch and finally?** No. (Only try-with-resources can.)
8. **The inner try does not catch the exception. What is next?** The catch clauses of the outer try are checked.
:::

# Quick Revision

:::panel
- package name; is the first statement; folder name = package name; CLASSPATH or -cp helps to find it.
- Access: private (class) < default (package) < protected (package + subclasses) < public.
- import pkg.Class; or import pkg.*; java.lang is automatic.
- Exception = object that describes an error. Throwable → Exception (RuntimeException) and Error.
- try, catch, throw, throws, finally.
- Catch clauses: first match only; subclass before superclass; multi-catch with |.
- Nested try: inner first, then outer, then the default handler.
- Checked: caught or declared. Unchecked: RuntimeException and Error.
- Own exception: extends Exception, constructor with super(message).
- Chained: initCause( ), getCause( ).
:::

# 4.13 Important Exam Questions

:::panel
1. What is a package? Write the steps to create and import an own package, with a program.
2. Explain how packages are found. What is CLASSPATH?
3. Explain the access protection of packages, with a table.
4. What is an exception? Explain the exception handling of Java with its five keywords.
5. Draw the hierarchy of the exception types. Compare checked and unchecked exceptions.
6. Explain multiple catch clauses, with a program.
7. Explain nested try statements, with a program.
8. Explain throw, throws and finally, with programs. Compare throw and throws.
9. Write a program that throws an IllegalAccessException and handles it.
10. List the built-in exceptions of Java, with their meaning.
11. How is an own exception created? Write a program with a custom exception for division by zero.
12. What are chained exceptions? Explain with an example.
13. What is an uncaught exception? What does the default handler do?
:::

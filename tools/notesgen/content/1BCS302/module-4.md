---
code: 1BCS302
subject: Object Oriented Programming with Java
scheme: VTU 2025 Scheme
module: 4
title: Exceptions and Multithreading
syllabus: Exceptions: exception-handling fundamentals, exception types, uncaught exceptions, using try and catch, multiple catch clauses, nested try statements, throw, throws, finally, built-in exceptions of Java, creating your own exception subclasses, chained exceptions. Multithreaded programming: the Java thread model, the main thread, creating a thread, creating multiple threads, using isAlive( ) and join( ), thread priorities, obtaining the state of a thread. (Text: Herbert Schildt and Danny Coward, Java: The Complete Reference, 13th edition, chapters 10 and 11) 
---

# 4.1 Exception-Handling Fundamentals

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

# 4.2 Exception Types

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

# 4.3 Uncaught Exceptions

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

# 4.4 Using try and catch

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

# 4.5 Multiple catch Clauses

One try block can have several catch clauses. They are checked **in order**, and only the **first one that matches** is executed.

**Rule:** a subclass must come **before** its superclass. After `catch (Exception e)` a `catch (ArithmeticException e)` can never be reached, and this is a **compile error**.

### Program 1: Multiple catch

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

# 4.6 Nested try Statements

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

### Program 2: Nested try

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

# 4.7 throw, throws and finally

## 4.7.1 throw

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

## 4.7.2 throws

If a method can cause an exception that it does not handle, it must say so with **throws**. This is needed for all exceptions **except** Error, RuntimeException and their subclasses. The caller then must handle the exception or declare it too.

```
type name(parameter-list) throws ExceptionType1, ExceptionType2 { … }
```

### Program 3: throw and throws with IllegalAccessException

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

## 4.7.3 finally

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

# 4.8 Java's Built-in Exceptions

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

# 4.9 Creating Your Own Exception Subclasses

An own exception is a subclass of **Exception** (checked) or RuntimeException (unchecked). It needs no methods; it gets them from Throwable. Often the constructor passes a message with super( ), or toString( ) is overridden.

| Method of Throwable | Purpose |
|---|---|
| `String getMessage()` | The description |
| `String toString()` | Type and description |
| `void printStackTrace()` | Prints the stack trace |
| `Throwable getCause()` | The exception behind this one |

### Program 4: Own exception for division by zero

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

# 4.10 Chained Exceptions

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

# 4.11 Multithreaded Programming

A **thread** is one path of execution in a program. A **multithreaded** program has two or more parts that run at the same time.

| Point | Process-based multitasking | Thread-based multitasking |
|---|---|---|
| Unit | Program (process) | Thread, a part of a program |
| Memory | Own address space | All threads share the memory of the process |
| Communication | Expensive | Cheap |
| Switching | Slow (heavyweight) | Fast (lightweight) |
| Example | Music player and editor at the same time | An editor prints and checks the spelling at the same time |

**Advantage:** while one thread waits (for the network, a file or the user), another one works. So the idle time of the CPU is small.

## 4.11.1 The Java thread model

- **Single-threaded systems** use an **event loop with polling**: one event at a time. If one part waits, the complete program waits.
- In Java only the **waiting thread** stops; the others continue.
- **Priorities:** each thread has a number that says how important it is. It is used when the system decides about a **context switch** (change from one thread to another).
- **Synchronization:** with a **monitor** only one thread at a time can be in the protected code.
- **Messaging:** threads talk to each other with wait( ), notify( ) and notifyAll( ).
- The class **Thread** and the interface **Runnable** are the base of everything.

| Method of Thread | Purpose |
|---|---|
| `getName()`, `setName()` | Name of the thread |
| `getPriority()`, `setPriority()` | Priority |
| `isAlive()` | Is the thread still running? |
| `join()` | Waits for the end of the thread |
| `run()` | The code of the thread (entry point) |
| `sleep(ms)` | Stops the thread for a time (static) |
| `start()` | Starts the thread; it calls run( ) |
| `currentThread()` | The thread that is running now (static) |

## 4.11.2 The main thread

When a program starts, one thread runs at once: the **main thread**. The other threads are started from it, and often it must finish last.

```
class MainThread {
    public static void main(String[] args) throws InterruptedException {
        Thread t = Thread.currentThread();
        System.out.println("Current thread: " + t);
        t.setName("My Thread");
        System.out.println("After the change: " + t);
        for (int n = 3; n > 0; n--) {
            System.out.print(n + " ");
            Thread.sleep(200);                 // 200 milliseconds
        }
        System.out.println("end");
    }
}
```

**Output:**

```
Current thread: Thread[main,5,main]
After the change: Thread[My Thread,5,main]
3 2 1 end
```

In `Thread[main,5,main]` the parts are the **name**, the **priority** (5 is normal) and the name of the **thread group**.

# 4.12 Creating a Thread

There are two ways: implement **Runnable** or extend **Thread**. In both cases the code is in run( ), and **start( )** starts the thread.

## 4.12.1 Implementing Runnable

1. Write a class that implements Runnable and give it `public void run()`.
2. Make a Thread object: `Thread t = new Thread(runnableObject, "name");`
3. Call `t.start();`

### Program 5: Threads with Runnable and sleep

**Question.** Create threads with the Runnable interface. Call start( ) on them. In run( ) use sleep(500).

```
class Task implements Runnable {
    private final int wait;
    Task(int wait) { this.wait = wait; }
    public void run() {                              // code of the thread
        String name = Thread.currentThread().getName();
        try {
            Thread.sleep(wait);
            for (int i = 1; i <= 2; i++) {
                System.out.println(name + ": step " + i);
                Thread.sleep(500);
            }
        } catch (InterruptedException e) {
            System.out.println(name + " was interrupted");
        }
        System.out.println(name + " ends");
    }
}
class RunnableDemo {
    public static void main(String[] args) {
        new Thread(new Task(0), "One").start();
        new Thread(new Task(150), "Two").start();    // starts 150 ms later
        new Thread(new Task(300), "Three").start();
        System.out.println("main ends first");
    }
}
```

**Output:**

```
main ends first
One: step 1
Two: step 1
Three: step 1
One: step 2
Two: step 2
Three: step 2
One ends
Two ends
Three ends
```

The threads run at the same time, so their lines are mixed. Without the different waiting times the order could change from run to run.

## 4.12.2 Extending Thread

### Program 6: The class MyThread

**Question.** Create a class MyThread. Its constructor calls the constructor of the base class with super and starts the thread. Show that the main thread and the child thread run at the same time.

```
class MyThread extends Thread {
    MyThread(String name) {
        super(name);                       // constructor of Thread
        start();                           // starts the new thread
    }
    @Override public void run() {
        for (int i = 1; i <= 3; i++) {
            pause(100);
            System.out.println("   " + getName() + ": " + i);
            pause(300);
        }
    }
    static void pause(int ms) {
        try { Thread.sleep(ms); } catch (InterruptedException e) { return; }
    }
}
class ExtendDemo {
    public static void main(String[] args) {
        new MyThread("child");
        for (int i = 1; i <= 3; i++) {
            MyThread.pause(300);
            System.out.println("main: " + i);
            MyThread.pause(100);
        }
    }
}
```

**Output:**

```
   child: 1
main: 1
   child: 2
main: 2
   child: 3
main: 3
```

| Point | implements Runnable | extends Thread |
|---|---|---|
| Other superclass | Possible | Not possible (only one superclass) |
| Objects | One Runnable can be used by several threads | One object, one thread |
| Design | The task and the thread are separate | The class is itself a thread |
| Use | Normally preferred | Only if methods of Thread are changed |

**start( ) and run( ):** start( ) makes a new thread, which then executes run( ). A direct call of run( ) makes **no** new thread; it is a normal method call. start( ) can be called only **once** for a thread (otherwise IllegalThreadStateException).

# 4.13 isAlive( ), join( ) and Priorities

- `final boolean isAlive()` gives true while the thread is running.
- `final void join() throws InterruptedException` waits until the thread has ended. This is the normal way to let the main thread finish last.

### Program 7: isAlive and join

```
class Sum extends Thread {
    private final int from, to;
    long result;
    Sum(int from, int to) { this.from = from; this.to = to; }
    @Override public void run() {
        try { Thread.sleep(200); } catch (InterruptedException e) { return; }
        for (int i = from; i <= to; i++) result += i;
    }
}
class JoinDemo {
    public static void main(String[] args) throws InterruptedException {
        Sum a = new Sum(1, 500), b = new Sum(501, 1000);
        a.start(); b.start();
        System.out.println("a alive: " + a.isAlive() + ", b alive: " + b.isAlive());
        a.join(); b.join();                       // wait for both
        System.out.println("a alive: " + a.isAlive() + ", b alive: " + b.isAlive());
        System.out.println("Sum 1 to 1000 = " + (a.result + b.result));
    }
}
```

**Output:**

```
a alive: true, b alive: true
a alive: false, b alive: false
Sum 1 to 1000 = 500500
```

**Thread priorities.** A thread with a higher priority normally gets more CPU time.

```
final void setPriority(int level)      // 1 to 10
final int getPriority()
```

Constants: **MIN_PRIORITY = 1, NORM_PRIORITY = 5, MAX_PRIORITY = 10**. The effect depends on the operating system, so a correct program must not depend on priorities. Use synchronization instead.

# 4.14 Obtaining a Thread's State

`Thread.State getState()` returns the present state of the thread.

:::fig States of a thread
type: draw
size: 460 115.6
poly 16 85.6 80 85.6 80 109.6 16 109.6 thin fill=lav
text 48 94.8 "NEW" center bold size=7.8
poly 145 85.6 235 85.6 235 109.6 145 109.6 thin fill=green
text 190 94.8 "RUNNABLE" center bold size=7.8
poly 343 85.6 433 85.6 433 109.6 343 109.6 thin fill=grey
text 388 94.8 "TERMINATED" center bold size=7.8
arrow 81 97.6 144 97.6 navy
text 112 101 "start( )" center size=7
arrow 236 97.6 342 97.6 navy
text 289 101 "run( ) ends" center size=7
poly 22 17.6 114 17.6 114 41.6 22 41.6 thin fill=pink
text 68 26.9 "BLOCKED" center bold size=7.6
poly 144 17.6 236 17.6 236 41.6 144 41.6 thin fill=cream
text 190 26.9 "WAITING" center bold size=7.6
poly 274 17.6 386 17.6 386 41.6 274 41.6 thin fill=cream
text 330 26.9 "TIMED_WAITING" center bold size=7.6
arrow 158 84.6 78 42.6 navy
arrow 92 42.6 172 84.6 navy
arrow 185 84.6 185 42.6 navy
arrow 197 42.6 197 84.6 navy
arrow 212 84.6 310 42.6 navy
arrow 328 42.6 230 84.6 navy
text 90 65 "wants a lock" right size=7
text 204 57 "wait( )" left size=6.8
text 302 65 "sleep(ms), wait(ms), join(ms)" left size=7
text 68 7 "gets the lock: back" center size=6.8
text 190 7 "notify( ): back" center size=6.8
text 330 7 "time is over: back" center size=6.8
:::

| State | Meaning |
|---|---|
| NEW | Created, but start( ) was not yet called |
| RUNNABLE | Running, or ready to run when it gets the CPU |
| BLOCKED | Waits for a monitor (lock) |
| WAITING | Waits without time limit: wait( ), join( ) |
| TIMED_WAITING | Waits for a given time: sleep(ms), wait(ms), join(ms) |
| TERMINATED | run( ) has ended |

```
class StateDemo {
    public static void main(String[] args) throws InterruptedException {
        Thread t = new Thread(() -> {
            try { Thread.sleep(300); } catch (InterruptedException e) { return; }
        });
        System.out.println("Before start : " + t.getState());
        t.start();
        Thread.sleep(100);
        System.out.println("While asleep : " + t.getState());
        t.join();
        System.out.println("At the end   : " + t.getState());
    }
}
```

**Output:**

```
Before start : NEW
While asleep : TIMED_WAITING
At the end   : TERMINATED
```

The state can change directly after the call. So it is good for testing, not for synchronization.

:::note Common mistakes in this module
- Writing catch (Exception e) before a catch of a subclass: compile error.
- Mixing throw and throws. throw needs an object, throws needs class names.
- Leaving a catch block empty. The error is then hidden.
- Calling a method with a checked exception without try or throws.
- Expecting that the program continues inside the try block after the catch.
- Calling run( ) in place of start( ). No new thread is made.
- Calling start( ) two times for the same thread.
- Depending on thread priorities for a correct result.
:::

# 4.15 Practice (with answers)

:::panel
1. **Is NullPointerException checked or unchecked?** Unchecked: it is a subclass of RuntimeException.
2. **What happens with int[] a = new int[−2];?** NegativeArraySizeException at run time.
3. **Does finally run if try has a return?** Yes, before the method returns.
4. **What does Integer.parseInt("12a") throw?** NumberFormatException.
5. **Can a try stand alone, without catch and finally?** No. (Only try-with-resources can.)
6. **The inner try does not catch the exception. What is next?** The catch clauses of the outer try are checked.
7. **What is the normal priority of a thread?** 5. A new thread gets the priority of the thread that made it.
8. **Which thread runs when a program starts?** The main thread.
9. **What is the state of a thread during sleep(1000)?** TIMED_WAITING.
:::

# Quick Revision

:::panel
- Exception = object that describes an error. Throwable → Exception (RuntimeException) and Error.
- try, catch, throw, throws, finally.
- Catch clauses: first match only; subclass before superclass; multi-catch with |.
- Nested try: inner first, then outer, then the default handler.
- Checked: caught or declared. Unchecked: RuntimeException and Error.
- Own exception: extends Exception, constructor with super(message).
- Chained: initCause( ), getCause( ).
- Thread = path of execution; lightweight; shares the memory of the process.
- Create: implements Runnable (preferred) or extends Thread; code in run( ), started with start( ).
- isAlive( ) = running? join( ) = wait for the end. Priorities 1 to 10, normal 5.
- States: NEW, RUNNABLE, BLOCKED, WAITING, TIMED_WAITING, TERMINATED.
:::

# 4.16 Important Exam Questions

:::panel
1. What is an exception? Explain the exception handling of Java with its five keywords.
2. Draw the hierarchy of the exception types. Compare checked and unchecked exceptions.
3. Explain multiple catch clauses, with a program.
4. Explain nested try statements, with a program.
5. Explain throw, throws and finally, with programs. Compare throw and throws.
6. Write a program that throws an IllegalAccessException and handles it.
7. List the built-in exceptions of Java, with their meaning.
8. How is an own exception created? Write a program with a custom exception for division by zero.
9. What are chained exceptions? Explain with an example.
10. What is an uncaught exception? What does the default handler do?
11. What is a thread? Compare multithreading and multitasking with processes.
12. Explain the Java thread model. What is the main thread?
13. Explain the two ways to create a thread, with programs.
14. Explain isAlive( ) and join( ), with a program.
15. What is the use of thread priorities? How are they set and read?
16. Explain the states of a thread, with a diagram.
:::

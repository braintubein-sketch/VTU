---
code: BCS306A
subject: Object Oriented Programming with Java
scheme: VTU 2022 Scheme
module: 5
title: Multithreading, Enumerations and Type Wrappers
syllabus: Multithreaded programming: the Java thread model, the main thread, creating a thread, creating multiple threads, using isAlive( ) and join( ), thread priorities, synchronization, interthread communication, suspending, resuming and stopping threads, obtaining the state of a thread. Enumerations, type wrappers and autoboxing: enumerations (fundamentals, the values( ) and valueOf( ) methods), type wrappers (Character, Boolean, the numeric type wrappers), autoboxing (and methods, in expressions, Boolean and Character values, prevention of errors). (Text: Herbert Schildt, Java: The Complete Reference, 12th edition, chapters 11 and 12) 
---

# 5.1 Multithreaded Programming

A **thread** is one path of execution in a program. A **multithreaded** program has two or more parts that run at the same time.

| Point | Process-based multitasking | Thread-based multitasking |
|---|---|---|
| Unit | Program (process) | Thread, a part of a program |
| Memory | Own address space | All threads share the memory of the process |
| Communication | Expensive | Cheap |
| Switching | Slow (heavyweight) | Fast (lightweight) |
| Example | Music player and editor at the same time | An editor prints and checks the spelling at the same time |

**Advantage:** while one thread waits (for the network, a file or the user), another one works. So the idle time of the CPU is small.

## 5.1.1 The Java thread model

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

## 5.1.2 The main thread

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

# 5.2 Creating a Thread

There are two ways: implement **Runnable** or extend **Thread**. In both cases the code is in run( ), and **start( )** starts the thread.

## 5.2.1 Implementing Runnable

1. Write a class that implements Runnable and give it `public void run()`.
2. Make a Thread object: `Thread t = new Thread(runnableObject, "name");`
3. Call `t.start();`

### Program 1: Threads with Runnable and sleep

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

## 5.2.2 Extending Thread

### Program 2: The class MyThread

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

# 5.3 isAlive( ), join( ) and Priorities

- `final boolean isAlive()` gives true while the thread is running.
- `final void join() throws InterruptedException` waits until the thread has ended. This is the normal way to let the main thread finish last.

### Program 3: isAlive and join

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

# 5.4 Synchronization

If two threads use the same data at the same time, the result can be wrong: a **race condition**. **Synchronization** makes sure that only one thread at a time uses the resource.

**Monitor:** an object that works as a lock. Every Java object has its own monitor. Only one thread can **own** it at a time. All the other threads that try to enter must wait until it is free.

:::fig Only one thread at a time owns the monitor
type: draw
size: 460 95.4
poly 157 9 307 9 307 79 157 79 thin fill=blue
text 232 83.4 "object with a monitor (lock)" center bold size=7.4
poly 177 32 287 32 287 56 177 56 thin fill=green
text 232 41.3 "Thread 1 owns it" center bold size=7.4
poly 20 59 92 59 92 77 20 77 thin fill=cream
text 56 65.4 "Thread 2" center size=7.2
poly 20 33 92 33 92 51 20 51 thin fill=cream
text 56 39.4 "Thread 3" center size=7.2
poly 20 7 92 7 92 25 20 25 thin fill=cream
text 56 13.4 "Thread 4" center size=7.2
arrow 94 44 154 44 navy
text 124 46.9 "wait" center size=7
text 56 83.4 "blocked threads" center bold size=7.2
arrow 310 44 366 44 navy
text 338 46.9 "leaves" center size=7
poly 368 32 440 32 440 56 368 56 thin fill=white
text 404 45.8 "lock is free" center size=7
text 404 37.2 "for the next" center size=7
:::

## 5.4.1 Synchronized methods and the synchronized statement

```
synchronized void call(String msg) { … }        // synchronized method

synchronized (object) {                         // synchronized statement
    // code that is protected by the monitor of object
}
```

- When a thread is inside a synchronized method of an object, no other thread can enter **any** synchronized method of the **same object**. Methods without synchronized can still be called.
- The **synchronized statement** is used when the class was written by others and its methods are not synchronized.

### Program 4: Synchronized method

```
class Printer {
    synchronized void print(String msg) {          // only one thread at a time
        System.out.print("[" + msg);
        try { Thread.sleep(100); } catch (InterruptedException e) { return; }
        System.out.println("]");
    }
}
class Account {
    int balance = 0;
    synchronized void add() { balance++; }         // without synchronized: too small
}
class SyncDemo {
    public static void main(String[] args) throws InterruptedException {
        Printer p = new Printer();
        Thread[] t = new Thread[3];
        for (int i = 0; i < 3; i++) {
            t[i] = new Thread(() -> p.print("message"));
            t[i].start();
        }
        for (Thread x : t) x.join();
        Account a = new Account();
        Runnable r = () -> { for (int i = 0; i < 50000; i++) a.add(); };
        Thread t1 = new Thread(r), t2 = new Thread(r);
        t1.start(); t2.start(); t1.join(); t2.join();
        System.out.println("Balance = " + a.balance);
    }
}
```

**Output:**

```
[message]
[message]
[message]
Balance = 100000
```

**Without synchronized** the output could be `[message[message[message]` and so on, and the balance would normally be less than 100000, because some additions get lost.

# 5.5 Interthread Communication

**Polling** (asking again and again in a loop) wastes CPU time. Java has a better way with three methods of Object. They can be called **only inside synchronized code**.

| Method | Effect |
|---|---|
| `wait()` | The thread **leaves the monitor** and sleeps until another thread calls notify( ) for the same object |
| `notify()` | Wakes up **one** thread that waits for the object |
| `notifyAll()` | Wakes up **all** the threads that wait; one of them gets the monitor |

**wait( ) is always called in a while loop** that checks the condition again, because a thread can also wake up without a notify (spurious wakeup).

:::fig Producer and consumer with wait and notify
type: draw
size: 460 83.6
poly 19 40.6 105 40.6 105 70.6 19 70.6 thin fill=blue
text 62 52.7 "Producer" center bold size=8
poly 345 40.6 431 40.6 431 70.6 345 70.6 thin fill=green
text 388 52.7 "Consumer" center bold size=8
poly 170 33.6 280 33.6 280 77.6 170 77.6 thin fill=cream
text 225 61.5 "Queue" center size=7.4
text 225 52.9 "one value n" center size=7.4
text 225 44.3 "flag full" center size=7.4
arrow 106 63.6 168 63.6 navy
text 137 67 "put(n)" center size=7
arrow 282 63.6 344 63.6 navy
text 313 67 "get( )" center size=7
text 62 23 "full: wait( )" center size=7.2
text 388 23 "not full: wait( )" center size=7.2
line 106 47.6 168 47.6 dash
line 282 47.6 344 47.6 dash
text 225 7 "after each put( ) and get( ): notify( ) wakes up the other thread" center size=7.2
:::

### Program 5: Producer and consumer

**Question.** Solve the producer–consumer problem with interthread communication.

```
class Queue {
    private int n;
    private boolean full = false;
    synchronized void put(int n) throws InterruptedException {
        while (full) wait();                 // the old value is not yet used
        this.n = n;
        full = true;
        System.out.println("Put: " + n);
        notify();                            // wake up the consumer
    }
    synchronized int get() throws InterruptedException {
        while (!full) wait();                // no value yet
        full = false;
        System.out.println("Got: " + n);
        notify();                            // wake up the producer
        return n;
    }
}
class PCDemo {
    public static void main(String[] args) {
        Queue q = new Queue();
        new Thread(() -> {
            try { for (int i = 1; i <= 4; i++) q.put(i); }
            catch (InterruptedException e) { return; }
        }, "Producer").start();
        new Thread(() -> {
            try { for (int i = 1; i <= 4; i++) q.get(); }
            catch (InterruptedException e) { return; }
        }, "Consumer").start();
    }
}
```

**Output:**

```
Put: 1
Got: 1
Put: 2
Got: 2
Put: 3
Got: 3
Put: 4
Got: 4
```

Without wait( ) and notify( ) the producer could write several values before the consumer reads one, or the consumer could read the same value twice.

## 5.5.1 Deadlock

A **deadlock** happens when two threads wait for each other for ever. Thread 1 owns the monitor of X and wants Y. Thread 2 owns Y and wants X. Neither can continue.

:::fig Deadlock of two threads
type: draw
size: 460 105
poly 45 75 135 75 135 99 45 99 thin fill=blue
text 90 84.2 "Thread 1" center bold size=7.8
poly 315 75 405 75 405 99 315 99 thin fill=blue
text 360 84.2 "Thread 2" center bold size=7.8
poly 45 7 135 7 135 31 45 31 thin fill=green
text 90 16.3 "monitor of X" center size=7.6
poly 315 7 405 7 405 31 315 31 thin fill=cream
text 360 16.3 "monitor of Y" center size=7.6
arrow 90 74 90 32 navy
text 84 48.4 "owns" right size=7.2
arrow 360 74 360 32 navy
text 366 48.4 "owns" left size=7.2
arrow 136 79 314 27 red
arrow 314 79 136 27 red
text 225 74.4 "each one wants the other monitor" center size=7.2
:::

```
// thread 1                              // thread 2
synchronized (x) {                       synchronized (y) {
    synchronized (y) { … }                   synchronized (x) { … }
}                                        }
```

**To avoid it:** all the threads take the locks in the **same order**, hold them only for a short time, and take as few locks as possible. A deadlock is hard to find, because it happens only when the timing is just right.

# 5.6 Suspending, Resuming and Stopping Threads

Early Java had suspend( ), resume( ) and stop( ). They are **deprecated and must not be used**:

- **suspend( )** keeps all the locks, so a deadlock is possible;
- **resume( )** is useless without suspend( );
- **stop( )** can leave data in a wrong, half-changed state.

**Modern way:** the thread itself checks a flag in run( ). wait( ) and notify( ) are used for suspend and resume.

### Program 6: Suspend, resume and stop with flags

```
class Worker extends Thread {
    private boolean suspended = false, stopped = false;
    private int count = 0;
    @Override public void run() {
        try {
            while (true) {
                synchronized (this) {
                    while (suspended && !stopped) wait();
                    if (stopped) break;
                    count++;
                }
                Thread.sleep(50);
            }
        } catch (InterruptedException e) { return; }
        System.out.println("Worker stopped");
    }
    synchronized int getCount() { return count; }
    synchronized void mySuspend() { suspended = true; }
    synchronized void myResume() { suspended = false; notify(); }
    synchronized void myStop() { stopped = true; suspended = false; notify(); }
}
class SuspendDemo {
    public static void main(String[] args) throws InterruptedException {
        Worker w = new Worker();
        w.start();
        Thread.sleep(300);
        w.mySuspend();
        int a = w.getCount();
        Thread.sleep(300);
        System.out.println("No work while suspended: " + (w.getCount() == a));
        w.myResume();
        Thread.sleep(300);
        System.out.println("Work after resume: " + (w.getCount() > a));
        w.myStop();
        w.join();
    }
}
```

**Output:**

```
No work while suspended: true
Work after resume: true
Worker stopped
```

# 5.7 Obtaining a Thread's State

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

# 5.8 Enumerations

An **enumeration** is a list of named constants that defines a new type. It is made with the keyword **enum**.

```
enum Apple { JONATHAN, GOLDEN, RED, WINESAP }

Apple ap = Apple.RED;             // no new is used
if (ap == Apple.RED) …            // compare with ==
switch (ap) { case RED: … }       // only the name, without Apple.
```

The constants are automatically **public, static and final**. A variable of the type can hold only these values, so wrong values are impossible.

## 5.8.1 values( ) and valueOf( )

- `static EnumType[] values()` gives an array of all the constants.
- `static EnumType valueOf(String str)` gives the constant with exactly this name; otherwise an IllegalArgumentException.

## 5.8.2 Java enumerations are class types

An enum can have **constructors, fields and methods**. The constructor is called once for each constant. Limits: an enum **cannot extend** a class, and it cannot be a superclass. Every enum is a subclass of **java.lang.Enum**, which gives:

| Method | Result |
|---|---|
| `int ordinal()` | Position in the list, from 0 |
| `int compareTo(e)` | Negative, 0 or positive, by the position |
| `boolean equals(Object o)` | true for the same constant |

### Program 7: Enumeration with constructor, fields and methods

```
enum Department {
    CSE("Computer Science", 120), ECE("Electronics", 90), MECH("Mechanical", 60);
    private final String title;              // field of every constant
    private final int seats;
    Department(String title, int seats) {    // constructor
        this.title = title; this.seats = seats;
    }
    String getTitle() { return title; }
    int getSeats() { return seats; }
}
class EnumDemo {
    public static void main(String[] args) {
        for (Department d : Department.values())              // values()
            System.out.println(d.ordinal() + " " + d + ": " + d.getTitle());
        Department x = Department.valueOf("ECE");             // valueOf()
        System.out.println("Seats in " + x + " = " + x.getSeats());
        System.out.println("CSE before ECE: " + (Department.CSE.compareTo(x) < 0));
        switch (x) {
            case CSE: System.out.println("Block A"); break;
            case ECE: System.out.println("Block B"); break;
            default:  System.out.println("Block C");
        }
        try {
            Department.valueOf("CIVIL");
        } catch (IllegalArgumentException e) {
            System.out.println("CIVIL is not in the list");
        }
    }
}
```

**Output:**

```
0 CSE: Computer Science
1 ECE: Electronics
2 MECH: Mechanical
Seats in ECE = 90
CSE before ECE: true
Block B
CIVIL is not in the list
```

# 5.9 Type Wrappers

Primitive types are not objects. They cannot be passed by reference, and collections such as ArrayList can hold only objects. A **type wrapper** is a class that puts a primitive value into an object.

| Primitive | Wrapper | Get the value |
|---|---|---|
| char | Character | `charValue()` |
| boolean | Boolean | `booleanValue()` |
| byte, short | Byte, Short | `byteValue()`, `shortValue()` |
| int, long | Integer, Long | `intValue()`, `longValue()` |
| float, double | Float, Double | `floatValue()`, `doubleValue()` |

- **Boxing:** value into an object: `Integer iOb = Integer.valueOf(100);`
- **Unboxing:** value out of the object: `int i = iOb.intValue();`
- The numeric wrappers are subclasses of the abstract class **Number**.
- Text into a number: `Integer.parseInt("25")`, `Double.parseDouble("2.5")`. Number into text: `iOb.toString()`.
- The constructors such as `new Integer(100)` are deprecated since JDK 9; valueOf( ) is used.

# 5.10 Autoboxing and Auto-Unboxing

From JDK 5 boxing and unboxing are done automatically.

```
Integer iOb = 100;        // autobox
int i = iOb;              // auto-unbox
```

It happens in assignments, when **arguments** are passed, when a method **returns** a value, and in **expressions**: in `iOb++` the value is unboxed, increased and boxed again. Boolean and Character are treated in the same way, so a Boolean can be used in if and a Character in switch.

**Prevention of errors:** with hand-made unboxing a wrong method gives a wrong value: `Integer iOb = 1000; iOb.byteValue()` is −24. Auto-unboxing always takes the right type.

**Warning:** do not use wrappers in place of primitive types everywhere. Each boxing costs time and memory.

### Program 8: Wrappers and autoboxing

```
import java.util.ArrayList;
class BoxingDemo {
    static int half(Integer v) { return v / 2; }        // unboxing in the method
    public static void main(String[] args) {
        Integer a = Integer.valueOf(100);               // boxing by hand
        int b = a.intValue();                           // unboxing by hand
        Integer c = 250;                                // autoboxing
        c++;                                            // unbox, add, box
        Integer h = half(c);                            // argument and return value
        System.out.println(a + " " + b + " " + c + " " + h);
        Integer i = 100;
        Double d = 98.6;
        d = d + i;                                      // mixed types in an expression
        System.out.println("d = " + d);
        String[] marks = {"72", "88", "65"};            // marks as text
        ArrayList<Integer> list = new ArrayList<>();
        for (String s : marks) list.add(Integer.parseInt(s));     // autoboxing
        int sum = 0;
        for (int m : list) sum += m;                    // auto-unboxing
        System.out.println(list + " average = " + (double) sum / list.size());
        Integer big = 1000;
        System.out.println("byteValue of 1000 = " + big.byteValue());
        Boolean ok = true; Character ch = 'x';
        if (ok) System.out.println("ch = " + ch);
    }
}
```

**Output:**

```
100 100 251 125
d = 198.6
[72, 88, 65] average = 75.0
byteValue of 1000 = -24
ch = x
```

:::note Common mistakes in this module
- Calling run( ) in place of start( ). No new thread is made.
- Calling start( ) two times for the same thread.
- Using wait( ) or notify( ) outside synchronized code: IllegalMonitorStateException.
- Using if in place of while around wait( ).
- Depending on thread priorities for a correct result.
- Using suspend( ), resume( ) or stop( ), which are deprecated.
- Writing `case Apple.RED:` in a traditional switch. Only RED is written.
- Comparing two Integer objects with ==. Use equals( ), because == compares the references.
:::

# 5.11 Practice (with answers)

:::panel
1. **What is the normal priority of a thread?** 5. A new thread gets the priority of the thread that made it.
2. **Which thread runs when a program starts?** The main thread.
3. **What is the state of a thread during sleep(1000)?** TIMED_WAITING.
4. **Does a thread keep the monitor during wait( )? And during sleep( )?** wait( ) gives it up; sleep( ) keeps it.
5. **What does Apple.valueOf("Red") give for enum Apple { RED }?** IllegalArgumentException, because the name must be exactly RED.
6. **What is the ordinal of the first constant?** 0.
7. **What is printed by Integer x = 5; x += 3; System.out.println(x);?** 8 (unboxing, addition, boxing).
8. **Which wrapper belongs to char?** Character.
:::

# Quick Revision

:::panel
- Thread = path of execution; lightweight; shares the memory of the process.
- Create: implements Runnable (preferred) or extends Thread; code in run( ), started with start( ).
- isAlive( ) = running? join( ) = wait for the end. Priorities 1 to 10, normal 5.
- synchronized method or statement: one thread at a time in the monitor of an object.
- wait( ) leaves the monitor; notify( ) wakes one; notifyAll( ) wakes all; always in synchronized code.
- Deadlock: two threads wait for each other; take the locks in the same order.
- suspend, resume, stop are deprecated; use flags with wait and notify.
- States: NEW, RUNNABLE, BLOCKED, WAITING, TIMED_WAITING, TERMINATED.
- enum: constants are public static final; values( ), valueOf( ), ordinal( ); can have constructors, fields and methods.
- Wrappers: Integer, Double, Character …; boxing and unboxing are automatic from JDK 5.
:::

# 5.12 Important Exam Questions

:::panel
1. What is a thread? Compare multithreading and multitasking with processes.
2. Explain the Java thread model. What is the main thread?
3. Explain the two ways to create a thread, with programs.
4. Explain isAlive( ) and join( ), with a program.
5. What is the use of thread priorities? How are they set and read?
6. What is synchronization? Explain the synchronized method and the synchronized statement, with a program.
7. Explain interthread communication. Write a program for the producer–consumer problem.
8. What is a deadlock? How can it be avoided?
9. Why are suspend( ), resume( ) and stop( ) deprecated? Show the modern way.
10. Explain the states of a thread, with a diagram.
11. What is an enumeration? Explain values( ) and valueOf( ), with a program.
12. Show that an enumeration can have constructors, fields and methods.
13. What are type wrappers? Explain boxing and unboxing.
14. Explain autoboxing and auto-unboxing in methods and expressions, with a program.
:::

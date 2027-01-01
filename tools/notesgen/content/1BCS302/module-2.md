---
code: 1BCS302
subject: Object Oriented Programming with Java
scheme: VTU 2025 Scheme
module: 2
title: Classes, Objects, Constructors and Methods
syllabus: Introducing classes: class fundamentals, declaring objects, assigning object reference variables, introducing methods, constructors, the this keyword, garbage collection. Methods and classes: overloading methods, objects as parameters, argument passing, returning objects, recursion, access control, understanding static, introducing final, introducing nested and inner classes. (Text: Herbert Schildt and Danny Coward, Java: The Complete Reference, 13th edition, chapters 6 and 7) 
---

# 2.1 Class Fundamentals

A **class** is a new data type made by the programmer. It is a **template (blueprint)** for objects. An **object** is an **instance** of a class. A class is a logical idea; an object is a real thing with a place in memory.

## 2.1.1 The general form of a class

```
class ClassName {
    type instanceVariable1;              // data
    type instanceVariable2;

    type methodName(parameter-list) {    // code
        // body of the method
    }
}
```

- The data are called **instance variables (fields)**, because every object has its own copy.
- The code is in the **methods**. Variables and methods together are the **members** of the class.
- The **dot operator** is used to reach a member: `object.variable`, `object.method(…)`.

### Program 1: A class with two objects

```
class Box {
    double width, height, depth;           // instance variables
}
class BoxDemo {
    public static void main(String[] args) {
        Box b1 = new Box();
        Box b2 = new Box();
        b1.width = 10; b1.height = 20; b1.depth = 15;
        b2.width = 3;  b2.height = 6;  b2.depth = 9;
        System.out.println("Volume of b1 = " + b1.width * b1.height * b1.depth);
        System.out.println("Volume of b2 = " + b2.width * b2.height * b2.depth);
    }
}
```

**Output:**

```
Volume of b1 = 3000.0
Volume of b2 = 162.0
```

The change of b1 has no effect on b2. The compiler makes one class file for each class: Box.class and BoxDemo.class.

## 2.1.2 Declaring objects

An object is made in two steps, which are usually written together.

```
Box mybox;              // 1. a reference variable (no object yet)
mybox = new Box();      // 2. new makes the object and gives its address
Box b = new Box();      // both steps in one line
```

:::fig Declaring a reference variable and creating the object
type: draw
size: 460 128.4
text 8 98.4 "Box mybox;" left bold size=7.6
poly 122 93 178 93 178 113 122 113 thin fill=lav
text 150 100.3 "null" center size=7.4
text 150 116.4 "mybox" center size=7
text 196 98.4 "a reference variable, no object yet" left size=7
text 8 42.4 "mybox = new Box();" left bold size=7.6
poly 122 37 178 37 178 57 122 57 thin fill=lav
text 150 44.3 "address" center size=7.4
text 150 60.4 "mybox" center size=7
arrow 178 47 252 47 navy
poly 254 55 358 55 358 71 254 71 thin fill=cream
text 306 60.5 "Box object" center bold size=7
poly 254 39 358 39 358 55 254 55 thin fill=white
text 306 44.5 "width" center size=7
poly 254 23 358 23 358 39 254 39 thin fill=white
text 306 28.5 "height" center size=7
poly 254 7 358 7 358 23 254 23 thin fill=white
text 306 12.5 "depth" center size=7
:::

- **new** gets memory for the object while the program runs (**dynamic allocation**) and returns a **reference** to it.
- **Box( )** is a call of the **constructor**. If the class has no constructor, Java gives a default one.
- If there is not enough memory, new gives an exception (error) at run time.
- Primitive types (int, char, …) are not objects. They do not need new, and this makes them fast.

## 2.1.3 Assigning object reference variables

```
Box b1 = new Box();
Box b2 = b1;            // no new object: both refer to the SAME object
b2.width = 50;          // b1.width is now also 50
b1 = null;              // b2 still refers to the object
```

:::fig Two reference variables that refer to one object
type: draw
size: 460 92.4
poly 12 57 68 57 68 77 12 77 thin fill=lav
text 40 64.4 "address" center size=7.2
text 40 80.4 "b1" center bold size=7.8
poly 12 7 68 7 68 27 12 27 thin fill=lav
text 40 14.4 "address" center size=7.2
text 40 30.4 "b2" center bold size=7.8
arrow 68 67 146 49 navy
arrow 68 17 146 35 navy
poly 147 59 249 59 249 75 147 75 thin fill=cream
text 198 64.5 "one Box object" center bold size=7
poly 147 43 249 43 249 59 147 59 thin fill=white
text 198 48.5 "width = 50" center size=7
poly 147 27 249 27 249 43 147 43 thin fill=white
text 198 32.5 "height = 20" center size=7
poly 147 11 249 11 249 27 147 27 thin fill=white
text 198 16.5 "depth = 15" center size=7
text 276 58.4 "b2 = b1; copies only the address" left bold size=7.2
text 276 42.4 "b2.width = 50; is also seen with b1" left size=7.2
text 276 26.4 "b1 = null; does not remove the object" left size=7.2
:::

**Remember:** an assignment of one reference variable to another copies only the reference, not the object.

# 2.2 Introducing Methods

```
type name(parameter-list) {
    // body
    return value;
}
```

- **type** is the type of the returned value. If nothing is returned, it is **void**.
- A **parameter** is a variable in the definition of the method. An **argument** is the value given in the call.
- Inside a method of the same class, the instance variables are used directly, without an object and the dot operator.

### Program 2: Methods with parameters and a return value

```
class Box {
    double width, height, depth;
    void setDim(double w, double h, double d) {     // parameters
        width = w; height = h; depth = d;
    }
    double volume() {                               // returns a value
        return width * height * depth;
    }
}
class MethodDemo {
    public static void main(String[] args) {
        Box b = new Box();
        b.setDim(10, 20, 15);                       // arguments
        double v = b.volume();
        System.out.println("Volume = " + v);
    }
}
```

**Output:**

```
Volume = 3000.0
```

# 2.3 Constructors

A **constructor** initializes an object at the moment when it is created.

- It has the **same name as the class**.
- It has **no return type**, not even void. Its implicit type is the class itself.
- It is called automatically by new, before new returns.

| Type | Explanation | Example |
|---|---|---|
| Default constructor | Given by Java if the class has no constructor; the fields get 0, false or null | `Box b = new Box();` |
| No-argument constructor | Written by the programmer, without parameters | `Box() { width = 10; }` |
| Parameterized constructor | Gets values for the fields | `Box(double w, double h, double d)` |

As soon as the class has one constructor of its own, Java does **not** give the default constructor.

### Program 3: Constructors

```
class Box {
    double width, height, depth;
    Box() {                                        // no-argument constructor
        width = height = depth = 1;
    }
    Box(double w, double h, double d) {            // parameterized constructor
        width = w; height = h; depth = d;
    }
    double volume() { return width * height * depth; }
}
class ConsDemo {
    public static void main(String[] args) {
        Box unit = new Box();
        Box big = new Box(10, 20, 15);
        System.out.println("Unit box: " + unit.volume());
        System.out.println("Big box : " + big.volume());
    }
}
```

**Output:**

```
Unit box: 1.0
Big box : 3000.0
```

| Point | Constructor | Method |
|---|---|---|
| Name | Same as the class | Any name |
| Return type | None | Must be given (or void) |
| Call | Automatic, by new | By the programmer, with the dot operator |
| Purpose | To initialize an object | To do some work |
| Inherited | No | Yes |

## 2.3.1 Array of objects

An array can hold references to objects. First the array is made with new, then **every object** is made with new. Before that, each element is null.

```
Student[] s = new Student[n];           // n references, all null
s[0] = new Student(…);                  // the first object
```

### Program 4: N Student objects

**Question.** Create a class Student with USN, name, branch and phone. Create N Student objects and print their details with suitable headings.

```
import java.util.Scanner;
class Student {
    private final String usn, name, branch, phone;
    Student(String usn, String name, String branch, String phone) {
        this.usn = usn; this.name = name; this.branch = branch; this.phone = phone;
    }
    void show() { System.out.printf("%-12s%-8s%-8s%s%n", usn, name, branch, phone); }
}
class StudentDemo {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        int n = in.nextInt();                          // number of students
        Student[] s = new Student[n];                  // array of references
        for (int i = 0; i < n; i++)
            s[i] = new Student(in.next(), in.next(), in.next(), in.next());
        System.out.printf("%-12s%-8s%-8s%s%n", "USN", "Name", "Branch", "Phone");
        for (Student x : s) x.show();
        in.close();
    }
}
```

**Output:**

```
USN         Name    Branch  Phone
1VT25CS001  Asha    CSE     9000000001
1VT25IS014  Ravi    ISE     9000000002
1VT25EC020  Meena   ECE     9000000003
```

The input was 3 and then one line for each student, for example `1VT25CS001 Asha CSE 9000000001`.

# 2.4 The this Keyword

**this** is a reference to the **current object**, the object for which the method was called. Its uses:

1. **To solve name conflicts (instance variable hiding).** If a parameter has the same name as an instance variable, the parameter hides the variable. `this.width` is then the instance variable.
2. **To call another constructor of the same class:** `this(…)`. It must be the first statement of the constructor.
3. To pass the current object to another method, or to return it: `return this;`.

```
class Student {
    String usn, name;
    int marks;
    Student(String usn, String name, int marks) {
        this.usn = usn;                         // field = parameter
        this.name = name;
        this.marks = marks;
    }
    Student(String usn, String name) {
        this(usn, name, 0);                     // calls the first constructor
    }
    Student addMarks(int m) {
        marks += m;
        return this;                            // the current object
    }
    void show() { System.out.println(usn + " " + name + " " + marks); }
}
class ThisDemo {
    public static void main(String[] args) {
        new Student("1VT24CS001", "Asha", 78).show();
        Student s = new Student("1VT24CS002", "Ravi");
        s.addMarks(30).addMarks(25).show();     // chain of calls
    }
}
```

**Output:**

```
1VT24CS001 Asha 78
1VT24CS002 Ravi 55
```

# 2.5 Garbage Collection

In C++ the programmer must free the memory with delete. Java does it automatically: **garbage collection**. When no reference to an object exists any more, the object is not needed, and its memory can be taken back.

```
Box b = new Box();
b = null;                 // the object can now be collected
b = new Box();
b = new Box();            // the first of these two can be collected
```

- The collector runs **from time to time**, when memory is needed, not at a fixed moment. `System.gc()` is only a request.
- **Advantages:** no memory leaks by forgotten delete, no use of memory that is already freed.
- The old method **finalize( )** was called before an object was removed. It is **deprecated** since JDK 9 and should not be used. Use AutoCloseable with try-with-resources to close files.

### Program 5: A stack class

**Question.** Develop a stack class that holds a maximum of 10 integers, with suitable methods. Show the stack operations in main( ).

```
class Stack {
    private final int[] stck = new int[10];
    private int tos = -1;                          // top of stack
    void push(int item) {
        if (tos == 9) System.out.println("Stack is full: " + item + " not added");
        else stck[++tos] = item;
    }
    int pop() {
        if (tos < 0) { System.out.println("Stack is empty"); return 0; }
        return stck[tos--];
    }
    int peek() { return tos < 0 ? 0 : stck[tos]; }
    boolean isEmpty() { return tos < 0; }
    void display() {
        System.out.print("Stack (top first):");
        for (int i = tos; i >= 0; i--) System.out.print(" " + stck[i]);
        System.out.println();
    }
}
class StackDemo {
    public static void main(String[] args) {
        Stack s = new Stack();
        for (int i = 1; i <= 11; i++) s.push(i * 10);    // the 11th does not fit
        s.display();
        System.out.println("Popped " + s.pop() + " and " + s.pop());
        System.out.println("Top is now " + s.peek());
        while (!s.isEmpty()) s.pop();
        s.pop();                                         // underflow
    }
}
```

**Output:**

```
Stack is full: 110 not added
Stack (top first): 100 90 80 70 60 50 40 30 20 10
Popped 100 and 90
Top is now 80
Stack is empty
```

The array and tos are **private**, so a wrong index can never be set from outside. This is **encapsulation**.

# 2.6 Overloading Methods

Two or more methods of one class can have the **same name**, if their **parameter lists are different** (in number, type or order of the parameters). This is **method overloading**, one way in which Java gives polymorphism (compile-time polymorphism).

- The compiler chooses the method by the arguments of the call.
- The **return type alone is not enough** to make two versions different.
- If there is no exact match, Java uses **automatic type conversion**: a method for double can be called with an int.

### Program 6: Method overloading

```
class Area {
    double area(double r) { return Math.PI * r * r; }            // circle
    double area(double l, double b) { return l * b; }            // rectangle
    int area(int side) { return side * side; }                   // square
    String area(String s) { return "no area for " + s; }
}
class OverDemo {
    public static void main(String[] args) {
        Area a = new Area();
        System.out.println("Square    " + a.area(5));
        System.out.printf("Circle    %.3f%n", a.area(5.0));
        System.out.println("Rectangle " + a.area(4, 2.5));       // 4 becomes 4.0
        System.out.println(a.area("a point"));
    }
}
```

**Output:**

```
Square    25
Circle    78.540
Rectangle 10.0
no area for a point
```

**Constructors can also be overloaded** (see Box and Student above). Then objects can be created in different ways.

## 2.6.1 Objects as parameters

An object can be given to a method or to a constructor. A common use is a constructor that makes a **copy** of another object.

### Program 7: The class MyPoint

**Question.** Develop the class MyPoint for a point with the coordinates x and y: two constructors, setXY( ), getXY( ), toString( ) and three overloaded distance( ) methods. Test all of them.

```
class MyPoint {
    private int x, y;
    MyPoint() { this(0, 0); }                            // the point (0, 0)
    MyPoint(int x, int y) { this.x = x; this.y = y; }
    void setXY(int x, int y) { this.x = x; this.y = y; }
    int[] getXY() { return new int[]{x, y}; }
    public String toString() { return "(" + x + ", " + y + ")"; }
    double distance(int x, int y) {
        int dx = this.x - x, dy = this.y - y;
        return Math.sqrt(dx * dx + dy * dy);
    }
    double distance(MyPoint another) {                   // object as parameter
        return distance(another.x, another.y);
    }
    double distance() { return distance(0, 0); }         // from the origin
}
class TestMyPoint {
    public static void main(String[] args) {
        MyPoint p = new MyPoint(), q = new MyPoint(3, 4);
        System.out.println("p = " + p + ", q = " + q);
        p.setXY(6, 8);
        System.out.println("p is now (" + p.getXY()[0] + ", " + p.getXY()[1] + ")");
        System.out.println("p to (6, 0)  : " + p.distance(6, 0));
        System.out.println("p to q       : " + p.distance(q));
        System.out.println("q to origin  : " + q.distance());
    }
}
```

**Output:**

```
p = (0, 0), q = (3, 4)
p is now (6, 8)
p to (6, 0)  : 8.0
p to q       : 5.0
q to origin  : 5.0
```

# 2.7 Argument Passing

There are two general ways to pass an argument: **call-by-value** (the method gets a copy) and **call-by-reference** (the method gets the address of the argument).

**Java uses only call-by-value.** But the effect depends on what is copied:

| Argument | What is copied | Effect |
|---|---|---|
| Primitive type | The value | A change inside the method does **not** change the argument |
| Object | The reference (address) | The method works on the **same object**, so a change of its fields is seen outside |

:::fig Passing a primitive value and passing an object
type: draw
size: 460 139.6
text 104 125 "Primitive type" center bold size=7.8
poly 26 91.6 82 91.6 82 111.6 26 111.6 thin fill=blue
text 54 98.9 "a = 15" center size=7.4
arrow 82 101.6 126 101.6 navy
text 104 104 "copy" center size=6.8
poly 126 91.6 182 91.6 182 111.6 126 111.6 thin fill=cream
text 154 98.9 "i = 15" center size=7.4
arrow 154 91.6 154 75.6 navy
poly 126 55.6 182 55.6 182 75.6 126 75.6 thin fill=pink
text 154 62.9 "i = 30" center size=7.4
text 54 61 "a is still 15" center bold size=7.2
text 54 81 "caller" center italic size=6.8
text 104 45 "the method changes only its copy" center size=7
line 222 133.6 222 7.6 dash
text 336 125 "Object" center bold size=7.8
poly 237 91.6 287 91.6 287 111.6 237 111.6 thin fill=blue
text 262 98.9 "n" center size=7.4
poly 385 91.6 435 91.6 435 111.6 385 111.6 thin fill=cream
text 410 99 "n (copy)" center size=7.2
arrow 276 91.6 310 67.6 navy
arrow 396 91.6 362 67.6 navy
poly 298 50.6 374 50.6 374 66.6 298 66.6 thin fill=green
text 336 56.1 "Num object" center bold size=7
poly 298 34.6 374 34.6 374 50.6 298 50.6 thin fill=white
text 336 40.1 "a = 30" center size=7
poly 298 18.6 374 18.6 374 34.6 298 34.6 thin fill=white
text 336 24.1 "b = 10" center size=7
text 336 7 "both references lead to the same object" center size=7
text 262 81 "caller" center italic size=6.8
text 412 81 "method" center italic size=6.8
:::

```
class Num {
    int a, b;
    Num(int i, int j) { a = i; b = j; }
}
class PassDemo {
    static void change(int i, int j) { i *= 2; j /= 2; }          // primitive
    static void change(Num n) { n.a *= 2; n.b /= 2; }             // object
    static void replace(Num n) { n = new Num(0, 0); }             // only the copy
    public static void main(String[] args) {
        int a = 15, b = 20;
        change(a, b);
        System.out.println("int   : " + a + " " + b);
        Num n = new Num(15, 20);
        change(n);
        System.out.println("object: " + n.a + " " + n.b);
        replace(n);
        System.out.println("after replace: " + n.a + " " + n.b);
    }
}
```

**Output:**

```
int   : 15 20
object: 30 10
after replace: 30 10
```

## 2.7.1 Returning objects

A method can return an object. The object lives as long as some reference to it exists, even when the method is over.

```
Box doubleSize() {                       // a method of Box
    return new Box(width * 2, height * 2, depth * 2);
}
Box b2 = b1.doubleSize();
```

# 2.8 Recursion

A method that calls **itself** is **recursive**. Every call gets new local variables and parameters on the **stack**. There must be an if statement with a **base case** that returns without a new call. Without it the stack becomes full: **StackOverflowError**.

:::fig Recursive calls of fact(4)
type: draw
size: 460 93
poly 16 43.6 88 43.6 88 67.6 16 67.6 thin fill=blue
text 52 52.8 "fact(4)" center bold size=7.8
text 52 7 "4 × 6 = 24" center size=7.4
arrow 88 59.6 128 59.6 navy
arrow 128 50.6 88 50.6 red
poly 128 43.6 200 43.6 200 67.6 128 67.6 thin fill=blue
text 164 52.8 "fact(3)" center bold size=7.8
text 164 7 "3 × 2 = 6" center size=7.4
arrow 200 59.6 240 59.6 navy
arrow 240 50.6 200 50.6 red
poly 240 43.6 312 43.6 312 67.6 240 67.6 thin fill=blue
text 276 52.8 "fact(2)" center bold size=7.8
text 276 7 "2 × 1 = 2" center size=7.4
arrow 312 59.6 352 59.6 navy
arrow 352 50.6 312 50.6 red
poly 352 43.6 424 43.6 424 67.6 352 67.6 thin fill=green
text 388 52.8 "fact(1)" center bold size=7.8
text 388 7 "returns 1" center size=7.4
text 220 81 "calls go down to the base case" center size=7.2
text 220 23 "results come back" center size=7.2
:::

### Program 8: Factorial, Fibonacci and GCD

```
class RecDemo {
    static long fact(int n) {
        if (n <= 1) return 1;                    // base case
        return n * fact(n - 1);
    }
    static int fib(int n) {                      // 0, 1, 1, 2, 3, 5, ...
        return n < 2 ? n : fib(n - 1) + fib(n - 2);
    }
    static int gcd(int a, int b) { return b == 0 ? a : gcd(b, a % b); }
    public static void main(String[] args) {
        System.out.println("5! = " + fact(5) + ", 20! = " + fact(20));
        System.out.print("Fibonacci:");
        for (int i = 0; i < 10; i++) System.out.print(" " + fib(i));
        System.out.println("\ngcd(48, 36) = " + gcd(48, 36));
    }
}
```

**Output:**

```
5! = 120, 20! = 2432902008176640000
Fibonacci: 0 1 1 2 3 5 8 13 21 34
gcd(48, 36) = 12
```

| Point | Recursion | Iteration (loop) |
|---|---|---|
| Repeats by | Calling itself | A loop |
| Ends with | Base case | Condition of the loop |
| Memory | New stack area for every call | Fixed |
| Speed | Slower, because of the calls | Faster |
| Code | Short and clear for trees, sorting (quicksort), puzzles | Better for simple repetition |

# 2.9 Access Control

Encapsulation also gives **access control**: we decide which parts of the program can use a member. Java has three **access modifiers** and a default level.

| Modifier | Same class | Same package | Subclass in another package | Everywhere |
|---|---|---|---|---|
| private | Yes | No | No | No |
| (no modifier) | Yes | Yes | No | No |
| protected | Yes | Yes | Yes | No |
| public | Yes | Yes | Yes | Yes |

Normally the data are private, and public methods control every change.

### Program 9: The class Employee

**Question.** The class Employee has an ID, a name and a salary. The method raiseSalary(percent) increases the salary by the given percentage. Develop the class and a main method.

```
class Employee {
    private final int id;
    private final String name;
    private double salary;                             // hidden data
    public Employee(int id, String name, double salary) {
        this.id = id; this.name = name; this.salary = salary;
    }
    public void raiseSalary(double percent) {
        if (percent <= 0) System.out.println("Percentage must be positive");
        else salary += salary * percent / 100;
    }
    public double getSalary() { return salary; }
    public void show() { System.out.printf("%d %-6s %.2f%n", id, name, salary); }
}
class EmployeeDemo {
    public static void main(String[] args) {
        Employee e = new Employee(101, "Kavya", 40000);
        e.show();
        e.raiseSalary(10);
        e.show();
        e.raiseSalary(-5);
        // e.salary = 90000;   error: salary has private access in Employee
        System.out.println("Salary read by a method: " + e.getSalary());
    }
}
```

**Output:**

```
101 Kavya  40000.00
101 Kavya  44000.00
Percentage must be positive
Salary read by a method: 44000.0
```

# 2.10 Understanding static

Normally a member is used with an object. A member that is declared **static** belongs to the **class** and not to an object. It can be used before any object exists.

- **Static variable:** there is only **one copy**, shared by all the objects of the class.
- **Static method:** called as `ClassName.method()`. Rules: it can **directly call only other static methods** of its class, it can **directly use only static variables**, and it cannot use **this or super**.
- **Static block:** runs **once**, when the class is loaded. It initializes static variables.
- **main( )** is static, because it is called before any object exists.

:::fig A static variable is shared by all the objects
type: draw
size: 460 129
poly 150 87.6 300 87.6 300 111.6 150 111.6 thin fill=green
text 225 96.7 "static count = 3" center bold size=8
text 225 117 "class Counter: one copy for all" center size=7.2
line 225 87.6 75 61.6 dash
poly 27 45.6 123 45.6 123 61.6 27 61.6 thin fill=blue
text 75 51.1 "object a" center bold size=7
poly 27 29.6 123 29.6 123 45.6 27 45.6 thin fill=white
text 75 35.1 "id = 1" center size=7
line 225 87.6 225 61.6 dash
poly 177 45.6 273 45.6 273 61.6 177 61.6 thin fill=blue
text 225 51.1 "object b" center bold size=7
poly 177 29.6 273 29.6 273 45.6 177 45.6 thin fill=white
text 225 35.1 "id = 2" center size=7
line 225 87.6 375 61.6 dash
poly 327 45.6 423 45.6 423 61.6 327 61.6 thin fill=blue
text 375 51.1 "object c" center bold size=7
poly 327 29.6 423 29.6 423 45.6 327 45.6 thin fill=white
text 375 35.1 "id = 3" center size=7
text 225 7 "every object has its own instance variables" center size=7.2
:::

### Program 10: Static members

```
class Counter {
    static int count;                       // one copy for the class
    static final String COLLEGE;            // static constant
    int id;                                 // one copy for every object
    static {                                // runs once
        COLLEGE = "VTU";
        System.out.println("Static block: class is loaded");
    }
    Counter() { id = ++count; }
    static void total() {                   // uses only static data
        System.out.println(count + " objects of " + COLLEGE);
    }
}
class StaticDemo {
    public static void main(String[] args) {
        Counter.total();                    // no object yet
        Counter a = new Counter(), b = new Counter(), c = new Counter();
        System.out.println("ids: " + a.id + " " + b.id + " " + c.id);
        Counter.total();
    }
}
```

**Output:**

```
Static block: class is loaded
0 objects of VTU
ids: 1 2 3
3 objects of VTU
```

# 2.11 Introducing final

A **final** variable is a **constant**: its value cannot be changed. It must get its value when it is declared, or (a field) in every constructor. By convention, constants are written in capital letters.

```
final int MAX = 100;
MAX = 200;                       // ERROR
void show(final int n) { }       // the parameter cannot be changed
```

A **final reference** always refers to the same object, but the fields of that object can be changed. Final is also used with methods (no overriding) and classes (no subclasses).

# 2.12 Nested and Inner Classes

A class can be defined inside another class: a **nested class**. Its scope is the enclosing class.

:::fig Types of nested classes
type: draw
size: 460 126
poly 170 100 280 100 280 120 170 120 thin fill=lav
text 225 107.2 "Nested classes" center bold size=7.8
line 225 100 90 86 thin
poly 25 66 155 66 155 86 25 86 thin fill=cream
text 90 73.3 "Static nested class" center bold size=7.4
text 90 51.4 "declared with static" center size=7
text 90 40.4 "like a normal class inside" center size=7
line 225 100 330 86 thin
poly 265 66 395 66 395 86 265 86 thin fill=blue
text 330 73.3 "Inner class (not static)" center bold size=7.4
text 330 51.4 "belongs to an object of the outer class" center size=7
text 330 40.4 "uses its private members directly" center size=7
line 330 38 270 26 thin
poly 225 7 315 7 315 25 225 25 thin fill=green
text 270 13.5 "Local class" center size=7
line 330 38 390 26 thin
poly 345 7 435 7 435 25 345 25 thin fill=green
text 390 13.5 "Anonymous class" center size=7
:::

| Point | Static nested class | Inner class |
|---|---|---|
| Keyword static | Yes | No |
| Members of the outer class | Only through an object of the outer class | **All, also the private ones, directly** |
| Object of the outer class | Not needed | Needed |
| Creation | `new Outer.Nested()` | `outer.new Inner()` |

- The outer class **cannot** use the members of the inner class directly; it needs an object of the inner class.
- An inner class can also be defined inside a method or a block (**local class**).
- Inner classes are useful for event handling and for helper classes.

### Program 11: Outer and inner class

**Question.** Create an outer class with a function display( ). Create a class Inner inside it with a function display( ). Call both functions in the main class.

```
class Outer {
    private final int x = 100;
    void display() {
        System.out.println("display of Outer, x = " + x);
    }
    class Inner {                                   // inner class
        int y = 10;
        void display() {
            System.out.println("display of Inner, x + y = " + (x + y));
        }
    }
    static class Nested {                           // static nested class
        void show() { System.out.println("show of the static nested class"); }
    }
}
class InnerDemo {
    public static void main(String[] args) {
        Outer out = new Outer();
        out.display();
        Outer.Inner in = out.new Inner();           // needs an Outer object
        in.display();
        new Outer.Nested().show();                  // needs no Outer object
    }
}
```

**Output:**

```
display of Outer, x = 100
display of Inner, x + y = 110
show of the static nested class
```

:::note Common mistakes in this module
- Giving a constructor a return type. `void Box()` is a normal method, not a constructor.
- Using `new Box()` after writing only a parameterized constructor. The default constructor does not exist any more.
- Thinking that b2 = b1 makes a copy of the object. Only the reference is copied.
- Overloading two methods only by the return type.
- Using an instance variable or this in a static method.
- Writing width = width in a constructor in place of this.width = width.
- Leaving out the base case of a recursive method.
- Using an element of an array of objects before the object was made with new: NullPointerException.
:::

# 2.13 Practice (with answers)

:::panel
1. **How many objects are made by Box a = new Box(); Box b = a; Box c = new Box();?** Two.
2. **What is the value of an int field that is not initialized?** 0. A local variable has no default value.
3. **Can a constructor be private?** Yes. Then objects can be made only inside the class (for example by a static method).
4. **What does `static int n = 0;` with n++ in the constructor count?** The number of objects that were made.
5. **f(n) = n + f(n − 1), f(0) = 0. What is f(4)?** 4 + 3 + 2 + 1 + 0 = 10.
6. **Which method is called by show(5) if show(long) and show(double) exist?** show(long): the nearest wider type.
7. **Which members can be used by any class of the same package?** Default, protected and public members.
8. **How is an object of the inner class B of A made outside A?** `A.B b = a.new B();` with an object a of A.
9. **What is in Student[ ] s = new Student[5]; before any object is made?** Five null references.
:::

# Quick Revision

:::panel
- Class = template; object = instance. new gets the memory and calls the constructor.
- Reference assignment copies the address, not the object.
- Constructor: name of the class, no return type, called by new; default, no-argument, parameterized; can be overloaded.
- this = current object; this.x = field; this(…) = another constructor.
- Garbage collection frees objects without references. finalize( ) is deprecated.
- Overloading: same name, different parameter lists; chosen by the compiler.
- Java is always call-by-value; for an object the reference is copied.
- Recursion needs a base case.
- private < default < protected < public.
- static: one copy for the class; no this; static block runs once. final: constant.
- Inner class uses all the members of the outer class; a static nested class does not.
- Array of objects: first new for the array, then new for every object.
:::

# 2.14 Important Exam Questions

:::panel
1. Define class and object. Write the general form of a class, with an example.
2. Explain how objects are declared with new. What happens when one reference variable is assigned to another?
3. What are constructors? Explain the types of constructors, with examples. Compare a constructor and a method.
4. Explain the uses of the this keyword, with examples.
5. What is garbage collection? Write its advantages.
6. Write a Java program for stack operations, with a suitable class and methods.
7. What is method overloading? Write a program to overload a method area( ).
8. Explain call-by-value and call-by-reference. How are primitive types and objects passed in Java?
9. Define recursion. Write a recursive program to find the n-th Fibonacci number.
10. Explain the access modifiers of Java, with a table.
11. Explain static variables, static methods and static blocks, with a program.
12. Explain the use of final with variables.
13. Explain nested and inner classes, with a program.
14. Develop the class MyPoint with overloaded constructors and distance( ) methods.
15. Write a program that creates N Student objects and prints the USN, name, branch and phone.
:::

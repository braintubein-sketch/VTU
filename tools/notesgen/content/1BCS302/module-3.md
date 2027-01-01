---
code: 1BCS302
subject: Object Oriented Programming with Java
scheme: VTU 2025 Scheme
module: 3
title: Inheritance, Packages and Interfaces
syllabus: Inheritance: inheritance basics, using super, creating a multilevel hierarchy, when constructors are executed, method overriding, dynamic method dispatch, using abstract classes, using final with inheritance, local variable type inference and inheritance, the Object class. Packages: packages, packages and member access, importing packages. Interfaces: interfaces, default interface methods, use static methods in an interface, private interface methods. (Text: Herbert Schildt and Danny Coward, Java: The Complete Reference, 13th edition, chapters 8 and 9) 
---

# 3.1 Inheritance

**Inheritance** lets a new class take over the fields and methods of an existing class. The existing class is the **superclass**, the new class is the **subclass**. The subclass adds only what is special.

```
class Subclass extends Superclass {
    // new fields and methods
}
```

- A class can extend only **one** superclass. Java has **no multiple inheritance of classes**.
- A subclass can be the superclass of another class (a hierarchy of any depth).
- No class can be a superclass of itself.
- **private** members of the superclass exist in the object, but the subclass **cannot use them directly**. It needs the public or protected methods of the superclass.

:::fig Types of inheritance
type: draw
size: 460 132.4
text 36 120.4 "Single" center bold size=7.6
poly 18 87 54 87 54 107 18 107 thin fill=blue
text 36 94.3 "A" center bold size=7.4
poly 18 41 54 41 54 61 18 61 thin fill=cream
text 36 48.3 "B" center bold size=7.4
line 36 61 36 79 thin
poly 36 87 31.8 79 40.2 79 thin fill=white
text 112 120.4 "Multilevel" center bold size=7.6
poly 94 87 130 87 130 107 94 107 thin fill=blue
text 112 94.3 "A" center bold size=7.4
poly 94 47 130 47 130 67 94 67 thin fill=cream
text 112 54.3 "B" center bold size=7.4
poly 94 7 130 7 130 27 94 27 thin fill=green
text 112 14.3 "C" center bold size=7.4
line 112 67 112 79 thin
poly 112 87 107.8 79 116.2 79 thin fill=white
line 112 27 112 39 thin
poly 112 47 107.8 39 116.2 39 thin fill=white
text 214 120.4 "Hierarchical" center bold size=7.6
poly 196 87 232 87 232 107 196 107 thin fill=blue
text 214 94.3 "A" center bold size=7.4
poly 162 41 194 41 194 61 162 61 thin fill=cream
text 178 48.3 "B" center bold size=7.4
poly 198 41 230 41 230 61 198 61 thin fill=cream
text 214 48.3 "C" center bold size=7.4
poly 234 41 266 41 266 61 234 61 thin fill=cream
text 250 48.3 "D" center bold size=7.4
line 178 61 202 81.8 thin
poly 208 87 199.2 84.9 204.7 78.6 thin fill=white
line 214 61 214 79 thin
poly 214 87 209.8 79 218.2 79 thin fill=white
line 250 61 226 81.8 thin
poly 220 87 223.3 78.6 228.8 84.9 thin fill=white
text 374 120.4 "Multiple (only interfaces)" center bold size=7.6
poly 313 86 367 86 367 108 313 108 thin fill=lav
text 340 94.6 "interface A" center size=6.8
poly 381 86 435 86 435 108 381 108 thin fill=lav
text 408 94.6 "interface B" center size=6.8
poly 354 41 394 41 394 61 354 61 thin fill=cream
text 374 48.3 "C" center bold size=7.4
line 366 61 349.3 80 thin
poly 344 86 346.1 77.2 352.4 82.8 thin fill=white
line 382 61 398.7 80 thin
poly 404 86 395.6 82.8 401.9 77.2 thin fill=white
text 374 26.4 "class C implements A, B" center size=7
text 214 26.4 "B, C and D extend A" center size=7
text 36 26.4 "B extends A" center size=7
:::

**Advantages:** tested code is used again, changes are made at one place, and overriding becomes possible (run-time polymorphism).

### Program 1: Single inheritance

```
class Box {
    private double width, height, depth;          // private: not seen in BoxWeight
    Box(double w, double h, double d) { width = w; height = h; depth = d; }
    double volume() { return width * height * depth; }
}
class BoxWeight extends Box {
    double weight;                                // the new field
    BoxWeight(double w, double h, double d, double m) {
        super(w, h, d);                           // calls the constructor of Box
        weight = m;
    }
}
class InheritDemo {
    public static void main(String[] args) {
        BoxWeight b = new BoxWeight(10, 20, 15, 34.3);
        System.out.println("Volume = " + b.volume());     // inherited method
        System.out.println("Weight = " + b.weight);
        Box ref = b;                              // superclass variable, subclass object
        System.out.println("Volume by ref = " + ref.volume());
        // ref.weight   error: Box has no field weight
    }
}
```

**Output:**

```
Volume = 3000.0
Weight = 34.3
Volume by ref = 3000.0
```

**A superclass variable can refer to a subclass object.** The **type of the variable** decides which members can be used, not the type of the object. So `ref.weight` is an error.

# 3.2 Using super

The keyword **super** has two uses.

| Form | Use |
|---|---|
| `super(arguments);` | Calls a constructor of the superclass. It must be the **first statement** in the constructor of the subclass. |
| `super.member` | Uses a field or method of the superclass that is hidden by a member with the same name in the subclass. |

```
class A {
    int i = 1;
    void show() { System.out.println("show of A, i = " + i); }
}
class B extends A {
    int i;                                 // hides the i of A
    B(int a, int b) {
        super.i = a;                       // i of A
        i = b;                             // i of B
    }
    void show() {
        super.show();                      // method of A
        System.out.println("show of B, i = " + i + ", super.i = " + super.i);
    }
}
class SuperDemo {
    public static void main(String[] args) {
        new B(10, 20).show();
    }
}
```

**Output:**

```
show of A, i = 10
show of B, i = 20, super.i = 10
```

| Point | this | super |
|---|---|---|
| Refers to | The current object | The superclass part of the current object |
| `this( )` / `super( )` | Another constructor of the same class | A constructor of the superclass |
| Common use | Field hidden by a parameter | Member hidden by the subclass |

Only one of this( ) and super( ) can be written in a constructor, because each must be the first statement. In a static method neither can be used.

# 3.3 Multilevel Hierarchy and Constructor Order

In a **multilevel hierarchy** C extends B, and B extends A. C has all the members of A and B.

**Order of execution:** the constructors are executed **from the superclass to the subclass**, because the superclass knows nothing about the subclass and must be ready first. If super( ) is not written, Java calls the constructor of the superclass without parameters. If that does not exist, there is a compile error.

### Program 2: Multilevel inheritance and the order of constructors

```
class Person {
    String name;
    Person(String name) {
        this.name = name;
        System.out.println("1. constructor of Person");
    }
}
class Student extends Person {
    String usn;
    Student(String name, String usn) {
        super(name);
        this.usn = usn;
        System.out.println("2. constructor of Student");
    }
}
class Result extends Student {
    int marks;
    Result(String name, String usn, int marks) {
        super(name, usn);
        this.marks = marks;
        System.out.println("3. constructor of Result");
    }
    void show() {
        String r = marks >= 40 ? "Pass" : "Fail";
        System.out.println(usn + " " + name + " " + marks + " " + r);
    }
}
class MultiDemo {
    public static void main(String[] args) {
        Result r = new Result("Asha", "1VT24CS001", 82);
        r.show();                              // uses the members of all three levels
    }
}
```

**Output:**

```
1. constructor of Person
2. constructor of Student
3. constructor of Result
1VT24CS001 Asha 82 Pass
```

# 3.4 Method Overriding

If a subclass has a method with the **same name and the same parameter list** as a method of the superclass, the method of the subclass **overrides** the other one. A call with a subclass object runs the version of the subclass. The old version is reached with `super.method()`.

**Rules**

- Same name, same parameters, same return type (or a subclass of it).
- The access level cannot be made smaller: a public method must stay public.
- private, static and final methods are not overridden.
- The annotation **@Override** asks the compiler to check that a method is really overridden.

| Point | Overloading | Overriding |
|---|---|---|
| Parameter lists | Different | Same |
| Classes | In one class (or a subclass) | In the superclass and the subclass |
| Decided | At **compile time**, by the arguments | At **run time**, by the object |
| Return type | May differ | Same, or a subclass |
| Polymorphism | Compile-time (static) | Run-time (dynamic) |
| Inheritance needed | No | Yes |

# 3.5 Dynamic Method Dispatch

**Dynamic method dispatch** is the mechanism by which a call to an overridden method is decided **at run time**, not at compile time. It is how Java gives **run-time polymorphism**.

1. A superclass variable can refer to an object of any subclass.
2. When an overridden method is called with this variable, Java looks at the **type of the object**, not at the type of the variable.
3. So the same call can run different methods: "one interface, multiple methods".

:::fig Dynamic method dispatch
type: draw
size: 460 130.6
poly 27 61.6 113 61.6 113 85.6 27 85.6 thin fill=lav
text 70 70.8 "Shape ref" center bold size=7.8
text 70 93 "one variable" center size=7
arrow 113 73.6 172 113.6 navy
poly 173 102.6 259 102.6 259 124.6 173 124.6 thin fill=cream
text 216 110.9 "Circle object" center size=7.4
arrow 260 113.6 300 113.6 navy
poly 301 102.6 431 102.6 431 124.6 301 124.6 thin fill=green
text 366 110.9 "draw( ) of Circle" center size=7.4
arrow 113 73.6 172 73.6 navy
poly 173 62.6 259 62.6 259 84.6 173 84.6 thin fill=cream
text 216 70.9 "Triangle object" center size=7.4
arrow 260 73.6 300 73.6 navy
poly 301 62.6 431 62.6 431 84.6 301 84.6 thin fill=green
text 366 70.9 "draw( ) of Triangle" center size=7.4
arrow 113 73.6 172 33.6 navy
poly 173 22.6 259 22.6 259 44.6 173 44.6 thin fill=cream
text 216 30.9 "Square object" center size=7.4
arrow 260 33.6 300 33.6 navy
poly 301 22.6 431 22.6 431 44.6 301 44.6 thin fill=green
text 366 30.9 "draw( ) of Square" center size=7.4
text 216 7 "the object decides" center size=7
text 366 7 "the version that runs" center size=7
text 70 49 "ref.draw( );" center bold size=7.4
:::

### Program 3: The class Shape with draw( ) and erase( )

**Question.** Develop a class Shape and three subclasses Circle, Triangle and Square. Each class has the methods draw( ) and erase( ). Show polymorphism.

```
class Shape {
    void draw()  { System.out.println("Drawing a shape"); }
    void erase() { System.out.println("Erasing a shape"); }
}
class Circle extends Shape {
    @Override void draw()  { System.out.println("Drawing a circle"); }
    @Override void erase() { System.out.println("Erasing a circle"); }
}
class Triangle extends Shape {
    @Override void draw()  { System.out.println("Drawing a triangle"); }
    @Override void erase() { System.out.println("Erasing a triangle"); }
}
class Square extends Shape {
    @Override void draw()  { System.out.println("Drawing a square"); }
    @Override void erase() { System.out.println("Erasing a square"); }
}
class ShapeDemo {
    public static void main(String[] args) {
        Shape[] s = { new Circle(), new Triangle(), new Square() };
        for (Shape ref : s) {          // one variable, three kinds of objects
            ref.draw();                // decided at run time
            ref.erase();
        }
    }
}
```

**Output:**

```
Drawing a circle
Erasing a circle
Drawing a triangle
Erasing a triangle
Drawing a square
Erasing a square
```

**Why overridden methods?** The superclass fixes the common interface. Each subclass gives its own version. Old code that uses a Shape variable also works with new subclasses without any change.

# 3.6 Abstract Classes

Sometimes the superclass can only give the form of a method, but no useful body. What is the area of a "shape"? Such a method is declared **abstract**.

```
abstract type name(parameter-list);       // no body
```

- A class with an abstract method must be declared **abstract**.
- **No object** of an abstract class can be made with new. A reference variable of its type is allowed.
- A subclass must implement **all** the abstract methods, or it is abstract too.
- An abstract class can also have fields, constructors and **normal methods**.
- Constructors and static methods cannot be abstract. `abstract final` is not possible.

### Program 4: Abstract class Shape with area and perimeter

**Question.** Create an abstract class Shape with the abstract methods calculateArea( ) and calculatePerimeter( ). Create the subclasses Circle and Triangle that implement them.

```
abstract class Shape {
    private final String name;
    Shape(String name) { this.name = name; }
    abstract double calculateArea();
    abstract double calculatePerimeter();
    void show() {                                   // a normal method
        System.out.printf("%-8s area = %.2f, perimeter = %.2f%n",
                name, calculateArea(), calculatePerimeter());
    }
}
class Circle extends Shape {
    private final double r;
    Circle(double r) { super("Circle"); this.r = r; }
    double calculateArea() { return Math.PI * r * r; }
    double calculatePerimeter() { return 2 * Math.PI * r; }
}
class Triangle extends Shape {
    private final double a, b, c;
    Triangle(double a, double b, double c) {
        super("Triangle"); this.a = a; this.b = b; this.c = c;
    }
    double calculateArea() {                        // Heron's formula
        double s = (a + b + c) / 2;
        return Math.sqrt(s * (s - a) * (s - b) * (s - c));
    }
    double calculatePerimeter() { return a + b + c; }
}
class AbstractDemo {
    public static void main(String[] args) {
        // Shape s = new Shape("x");   error: Shape is abstract
        Shape[] list = { new Circle(5), new Triangle(3, 4, 5) };
        for (Shape s : list) s.show();
    }
}
```

**Output:**

```
Circle   area = 78.54, perimeter = 31.42
Triangle area = 6.00, perimeter = 12.00
```

# 3.7 Using final with Inheritance

| Use | Meaning | Example |
|---|---|---|
| final variable | Constant | `final int MAX = 10;` |
| final method | **Cannot be overridden** | `final void show() { }` |
| final class | **Cannot be extended** | `final class A { }` (String is final) |

A call of a final method can be decided at compile time (**early binding**), and the compiler can put its code directly at the place of the call (inline). Normal methods use **late binding**: the decision is made at run time. A final class has only final methods. A class cannot be both abstract and final.

# 3.8 Local Variable Type Inference and Inheritance

With **var**, the type of the variable is the **declared type of the initializer**, not the type of the real object.

```
static Shape getShape(int k) {             // return type: Shape
    return k == 0 ? new Circle(1) : new Triangle(3, 4, 5);
}
var s = getShape(0);      // s has the type Shape, although the object is a Circle
var c = new Circle(1);    // c has the type Circle
```

So only the members of Shape can be used with s.

# 3.9 The Object Class

**Object** (in java.lang) is the superclass of **all** classes. A class without extends is a direct subclass of Object. So a variable of type Object can refer to any object, also to an array.

| Method | Purpose |
|---|---|
| `boolean equals(Object o)` | Are two objects equal? |
| `String toString()` | Text that describes the object; called by println |
| `int hashCode()` | Hash code of the object |
| `Object clone()` | New object with the same contents |
| `Class<?> getClass()` | Class of the object at run time (final) |
| `void finalize()` | Called before the object is removed (deprecated) |
| `notify(), notifyAll(), wait()` | Communication of threads (final) |

```
class Point {
    final int x, y;
    Point(int x, int y) { this.x = x; this.y = y; }
    @Override public String toString() { return "(" + x + ", " + y + ")"; }
    @Override public boolean equals(Object o) {
        return o instanceof Point && ((Point) o).x == x && ((Point) o).y == y;
    }
    @Override public int hashCode() { return 31 * x + y; }
}
class ObjectDemo {
    public static void main(String[] args) {
        Point p = new Point(3, 4), q = new Point(3, 4);
        System.out.println(p + " is of " + p.getClass());
        System.out.println("p == q     : " + (p == q));        // two objects
        System.out.println("p.equals(q): " + p.equals(q));     // same contents
    }
}
```

**Output:**

```
(3, 4) is of class Point
p == q     : false
p.equals(q): true
```

# 3.10 Packages

A **package** is a group of related classes and interfaces with one name. It has two purposes:

- **Naming:** two classes with the same name can exist in two different packages (no name collision).
- **Visibility control:** classes and members can be hidden from code outside the package.

## 3.10.1 Defining a package

The first statement of the file names the package:

```
package pkg;                       // one package
package pkg1.pkg2.pkg3;            // a hierarchy of packages
```

- Without a package statement, the classes are in the **default package** (only good for small programs).
- The files of the package mypack must be in a **folder** with exactly the name mypack. For a.b.c the folder is a/b/c.
- Many files can belong to the same package.

## 3.10.2 Finding packages and CLASSPATH

The Java run-time system looks for packages in three ways:

1. from the **current working directory** (mypack must be a folder below it);
2. in the paths of the environment variable **CLASSPATH**;
3. in the path given with the option **-classpath** (or -cp) of java and javac.

```
javac mypack/Balance.java          compile
java mypack.Balance                run from the folder above mypack
```

## 3.10.3 Packages and member access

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

## 3.10.4 Importing packages

The import statements are written after the package statement and before the classes.

```
import java.util.Date;             // one class
import java.util.*;                // all the classes of the package
```

- Without import, the full name is needed: `java.util.Date d = new java.util.Date();`
- **java.lang** is imported automatically (String, System, Math, Integer, Thread …).
- The form with * does not include the sub-packages. It has no effect on the size or speed of the program.
- Only the **public** classes and members of an imported package can be used.

### Program 5: Own package mypack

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

# 3.11 Interfaces

An **interface** says **what** a class must do, but not **how**. It is like an abstract class with abstract methods only. Any number of classes can implement an interface, and one class can implement **any number of interfaces**.

```
access interface Name {
    type FINAL_VARIABLE = value;              // public, static and final
    returntype method1(parameter-list);       // public and abstract
}

class ClassName extends Superclass implements Interface1, Interface2 {
    // public bodies of all the methods
}
```

- The methods of an interface are automatically **public**. In the class they must be written with **public**.
- The variables are automatically **public static final**, so they need a value.
- An interface has no constructor and no instance variables; no object of it can be made.
- A class that does not implement all the methods must be declared **abstract**.
- An interface can be declared inside a class or another interface (**nested interface**).

### Program 6: The interface Resizable

**Question.** Develop an interface Resizable with the methods resizeWidth(int width) and resizeHeight(int height). Create a class Rectangle that implements it.

```
interface Resizable {
    void resizeWidth(int width);
    void resizeHeight(int height);
}
class Rectangle implements Resizable {
    private int width, height;
    Rectangle(int width, int height) { this.width = width; this.height = height; }
    public void resizeWidth(int width) { this.width = width; }      // public is needed
    public void resizeHeight(int height) { this.height = height; }
    void show() {
        System.out.println(width + " x " + height + ", area " + width * height);
    }
}
class ResizeDemo {
    public static void main(String[] args) {
        Rectangle r = new Rectangle(10, 5);
        r.show();
        Resizable ref = r;                 // interface reference
        ref.resizeWidth(20);
        ref.resizeHeight(8);
        r.show();
    }
}
```

**Output:**

```
10 x 5, area 50
20 x 8, area 160
```

**Interface references:** a variable of an interface type can refer to an object of every class that implements the interface. The method is found **at run time**, as with overriding. Only the methods of the interface can be called with it.

## 3.11.1 Multiple inheritance with interfaces

A class cannot extend two classes, but it can **implement two interfaces**. In this way Java supports multiple inheritance of type.

:::fig One superclass and two interfaces
type: draw
size: 460 106
poly 25 76 135 76 135 100 25 100 thin fill=blue
text 80 85.3 "class Student" center bold size=7.6
poly 170 76 280 76 280 100 170 100 thin fill=lav
text 225 85.3 "interface Exam" center bold size=7.6
poly 315 76 425 76 425 100 315 100 thin fill=lav
text 370 85.3 "interface Sports" center bold size=7.6
poly 150 7 300 7 300 33 150 33 thin fill=cream
text 225 17.1 "class Result" center bold size=8
line 180 33 95.2 72.6 thin
poly 88 76 93.5 68.8 97 76.4 thin fill=white
line 225 33 225 68 thin
poly 225 76 220.8 68 229.2 68 thin fill=white
line 270 33 354.8 72.6 thin
poly 362 76 353 76.4 356.5 68.8 thin fill=white
text 104 47.4 "extends" center size=7.2
text 252 53.4 "implements" center size=7.2
text 346 47.4 "implements" center size=7.2
:::

### Program 7: Multiple inheritance

```
interface Exam {
    int PASS = 40;                         // constant: public static final
    int getMarks();
}
interface Sports { int getPoints(); }
class Student {
    final String name;
    Student(String name) { this.name = name; }
}
class Result extends Student implements Exam, Sports {
    private final int marks, points;
    Result(String n, int m, int p) { super(n); marks = m; points = p; }
    public int getMarks() { return marks; }
    public int getPoints() { return points; }
    void show() {
        System.out.println(name + ": total " + (getMarks() + getPoints())
                + (getMarks() >= PASS ? ", pass" : ", fail"));
    }
}
class MultipleDemo {
    public static void main(String[] args) {
        new Result("Ravi", 65, 10).show();
        new Result("Meena", 35, 20).show();
    }
}
```

**Output:**

```
Ravi: total 75, pass
Meena: total 55, fail
```

## 3.11.2 Applying interfaces and variables in interfaces

One interface can have several implementations. Example: `interface IntStack { void push(int item); int pop(); }` can be implemented by FixedStack (an array of fixed size) and by DynStack (an array that grows). The program that uses an IntStack variable works with both.

An interface can also give **shared constants** to many classes: `interface Const { int MIN = 0; int MAX = 10; }`. Every class that implements Const can use MIN and MAX directly. They cannot be changed.

## 3.11.3 Interfaces can be extended

An interface can extend one **or more** interfaces. A class that implements the last one must give bodies for the methods of all of them.

```
interface A { void meth1(); void meth2(); }
interface B extends A { void meth3(); }
class MyClass implements B {
    public void meth1() { }    public void meth2() { }    public void meth3() { }
}
```

# 3.12 Default, Static and Private Interface Methods

| Kind | From | Keyword | Body | Called by |
|---|---|---|---|---|
| Abstract | Start | (none) | No | Object of the class |
| **Default** | JDK 8 | default | Yes | Object of the class; may be overridden |
| **Static** | JDK 8 | static | Yes | `InterfaceName.method()`; **not inherited** |
| **Private** | JDK 9 | private | Yes | Only default (or private) methods of the same interface |

**Why default methods?** If a new abstract method is added to an interface, all the old classes that implement it stop compiling. A default method has a body, so the old classes still work.

**Why private methods?** Two default methods can share common code without showing it outside.

### Program 8: Default, static and private interface methods

```
interface Greeting {
    String getName();                                     // abstract
    default void hello() { print("Hello"); }              // default
    default void bye() { print("Goodbye"); }
    private void print(String word) {                     // private: common code
        System.out.println(word + ", " + getName());
    }
    static String version() { return "version 1"; }       // static
}
class Guest implements Greeting {
    public String getName() { return "guest"; }
}
class Friend implements Greeting {
    public String getName() { return "Kiran"; }
    @Override public void hello() { System.out.println("Hi " + getName() + "!"); }
}
class DefaultDemo {
    public static void main(String[] args) {
        Greeting g = new Guest();
        g.hello(); g.bye();
        g = new Friend();
        g.hello(); g.bye();
        System.out.println(Greeting.version());           // name of the interface
    }
}
```

**Output:**

```
Hello, guest
Goodbye, guest
Hi Kiran!
Goodbye, Kiran
version 1
```

## 3.12.1 Two default methods with the same name

- A method of the **class** has priority over a default method of the interface.
- If a class implements two interfaces with the same default method, it **must override** the method; otherwise there is a compile error.
- If one interface extends the other, the version of the **extending** interface is used.
- One of the versions is called with `InterfaceName.super.method()`.

```
interface Alpha { default void reset() { System.out.println("reset of Alpha"); } }
interface Beta { default void reset() { System.out.println("reset of Beta"); } }
class Both implements Alpha, Beta {
    public void reset() {                     // must be written
        Alpha.super.reset();
        Beta.super.reset();
    }
}
class ConflictDemo {
    public static void main(String[] args) { new Both().reset(); }
}
```

**Output:**

```
reset of Alpha
reset of Beta
```

## 3.12.2 Abstract class and interface

| Point | Abstract class | Interface |
|---|---|---|
| Keyword | abstract class, extends | interface, implements |
| Number | A class extends only one | A class implements many |
| Variables | Any kind; has state | Only public static final |
| Constructor | Yes | No |
| Methods | Abstract and normal, any access | Abstract, default, static, private |
| Access of members | Any | public (private only for helper methods) |
| Use | Closely related classes with common data | A common ability of different classes |

:::note Common mistakes in this module
- Using a private field of the superclass in the subclass. Use a method of the superclass or protected.
- Writing super( ) after another statement in a constructor.
- Forgetting public for a method of an interface in the class: "attempting to assign weaker access privileges".
- Changing the parameter list and thinking that the method is overridden. It is only overloaded. @Override shows this error.
- Making an object of an abstract class or of an interface.
- Calling a static interface method with an object. It is called with the name of the interface.
- Thinking that the type of the variable decides which overridden method runs. The object decides.
- Writing the import statement before the package statement. package is always the first.
- Keeping the class of a package in a folder with another name.
:::

# 3.13 Practice (with answers)

:::panel
1. **Class B extends A and has no constructor; A has only A(int x). What happens?** Compile error: the default constructor of B calls A( ), which does not exist.
2. **In which order do the constructors of A, B extends A, C extends B run for new C( )?** A, B, C.
3. **A a = new B(); a.show(); — both classes have show( ). Which one runs?** The one of B.
4. **Can an abstract class have no abstract method?** Yes. It only means that no object can be made.
5. **What is the complete form of int MAX = 10; in an interface?** public static final int MAX = 10;
6. **Can an interface extend a class?** No, only other interfaces.
7. **Which class is the superclass of class Test { }?** Object.
8. **Can a static method be overridden?** No. A static method with the same name in the subclass only hides the other one.
9. **Which package is imported automatically?** java.lang.
10. **Where must the class file of a.b.C be?** In the folder a/b.
:::

# Quick Revision

:::panel
- extends: one superclass only; private members are not accessible in the subclass.
- super( ) = constructor of the superclass, first statement; super.x = hidden member.
- Constructors run from superclass to subclass.
- Overriding: same signature; decided at run time by the object (dynamic method dispatch).
- Abstract method: no body. Abstract class: no objects; subclass implements all abstract methods.
- final method: no overriding. final class: no subclass.
- Object is the root of all classes: toString, equals, hashCode, getClass …
- Interface: public abstract methods, public static final variables; a class can implement many.
- default (body, can be overridden), static (called by the interface name), private (helper, JDK 9).
- Same default method in two interfaces: the class must override it; Alpha.super.reset( ).
- package name; is the first statement; folder name = package name; CLASSPATH or -cp helps to find it.
- Access: private (class) < default (package) < protected (package + subclasses) < public.
- import pkg.Class; or import pkg.*; java.lang is automatic.
:::

# 3.14 Important Exam Questions

:::panel
1. What is inheritance? Explain it with a program. Write its advantages.
2. Explain the two uses of super, with examples.
3. Explain multilevel inheritance and the order in which constructors are executed, with a program.
4. What is method overriding? Compare overloading and overriding.
5. What is dynamic method dispatch? Show run-time polymorphism with the class Shape.
6. What is an abstract class? Write a program with an abstract class Shape and the subclasses Circle and Triangle.
7. Explain the uses of final with variables, methods and classes.
8. Explain the Object class and its methods.
9. What is an interface? Explain how it is defined and implemented, with the interface Resizable.
10. How does Java support multiple inheritance? Explain with a program.
11. Explain default, static and private interface methods, with a program.
12. What happens if two interfaces have the same default method? How is it solved?
13. Compare an abstract class and an interface.
14. How can an interface be extended? What is the use of variables in interfaces?
15. What is a package? Write the steps to create and import an own package, with a program.
16. Explain how packages are found. What is CLASSPATH?
17. Explain the access protection of packages, with a table.
:::

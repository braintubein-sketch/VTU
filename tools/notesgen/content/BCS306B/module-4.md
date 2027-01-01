---
code: BCS306B
subject: Object Oriented Programming with C++
scheme: VTU 2022 Scheme
module: 4
title: Virtual Functions, Polymorphism and Templates
syllabus: Virtual functions and polymorphism: virtual functions, the virtual attribute is inherited, virtual functions are hierarchical, pure virtual functions, using virtual functions, early vs late binding. Templates: generic functions, applying generic functions, generic classes, the typename and export keywords, the power of templates. (Text: Herbert Schildt, The Complete Reference C++, 4th edition, chapters 17, 18) 
---

# 4.1 Virtual Functions

C++ supports polymorphism in two ways:

| Point | Compile-time polymorphism | Run-time polymorphism |
|---|---|---|
| With | Overloaded functions and operators, templates | Inheritance and **virtual functions** |
| The function is chosen | By the compiler | While the program runs |
| Speed | Faster | A little slower |
| Flexibility | Less | More |

A **virtual function** is a member function that is declared with the keyword **virtual** in a base class and **redefined (overridden)** by a derived class. The base version defines the form of the interface; each redefinition implements the operation for its own class.

**What makes it special?** When it is called through a **base class pointer** (or reference), C++ decides **at run time** which version is called. The decision is based on the **type of the object that the pointer points to**, not on the type of the pointer.

:::fig A virtual function is chosen at run time
type: draw
size: 460 142.6
poly 16 67.6 100 67.6 100 91.6 16 91.6 thin fill=lav
text 58 76.8 "base *p" center bold size=7.8
text 58 51 "p->vfunc( );" center bold size=7.6
arrow 100 79.6 160 125.6 navy
poly 162 114.6 246 114.6 246 136.6 162 136.6 thin fill=blue
text 204 123 "object of base" center size=7.2
arrow 246 125.6 286 125.6 navy
poly 288 114.6 424 114.6 424 136.6 288 136.6 thin fill=blue
text 356 122.9 "vfunc( ) of base" center size=7.4
arrow 100 79.6 160 79.6 navy
poly 162 68.6 246 68.6 246 90.6 162 90.6 thin fill=cream
text 204 77 "object of derived1" center size=7.2
arrow 246 79.6 286 79.6 navy
poly 288 68.6 424 68.6 424 90.6 288 90.6 thin fill=cream
text 356 76.9 "vfunc( ) of derived1" center size=7.4
arrow 100 79.6 160 33.6 navy
poly 162 22.6 246 22.6 246 44.6 162 44.6 thin fill=green
text 204 31 "object of derived2" center size=7.2
arrow 246 33.6 286 33.6 navy
poly 288 22.6 424 22.6 424 44.6 288 44.6 thin fill=green
text 356 30.9 "vfunc( ) of derived2" center size=7.4
text 204 7 "the object that p points to ..." center size=7
text 356 7 "... decides which version runs" center size=7
:::

### Program 1: A virtual function through a base pointer

```
#include <iostream>
using namespace std;

class base {
public:
    virtual void vfunc() { cout << "This is vfunc() of base\n"; }
    void normal() { cout << "normal() of base\n"; }
    virtual ~base() { }
};
class derived1 : public base {
public:
    void vfunc() override { cout << "This is vfunc() of derived1\n"; }
    void normal() { cout << "normal() of derived1\n"; }
};
class derived2 : public base {
public:
    void vfunc() override { cout << "This is vfunc() of derived2\n"; }
};
int main()
{
    base b, *p;
    derived1 d1;
    derived2 d2;
    p = &b;   p->vfunc();
    p = &d1;  p->vfunc();                   // derived1 version
    p = &d2;  p->vfunc();                   // derived2 version
    p = &d1;  p->normal();                  // not virtual: type of the pointer
    return 0;
}
```

**Output:**

```
This is vfunc() of base
This is vfunc() of derived1
This is vfunc() of derived2
normal() of base
```

**Rules for virtual functions:**

1. The prototype in the derived class must be **exactly the same** (name, parameters, return type). If the parameters are different, the function is only overloaded, and the virtual nature is lost.
2. It must be a **non-static member** of a class. It cannot be a friend (but it can be a friend of another class).
3. A **constructor cannot be virtual**, a **destructor can**. A class with virtual functions should have a virtual destructor, so that `delete p;` calls the destructor of the derived class.
4. The word virtual is needed only in the base class. In modern C++ the word **override** in the derived class lets the compiler check rule 1.

| Point | Function overloading | Function overriding (virtual) |
|---|---|---|
| Where | In one scope (class) | In a base and a derived class |
| Parameters | Must be different | Must be the same |
| Return type | Can be different | The same |
| Chosen | At compile time | At run time |
| Keyword | None | virtual |

**Calling through a base class reference.** A reference is an implicit pointer, so a virtual function called through a base class **reference** is also selected at run time. This is mostly used with function parameters:

```
#include <iostream>
using namespace std;

class Animal {
public:
    virtual void sound() const { cout << "Some sound\n"; }
    virtual ~Animal() { }
};
class Dog : public Animal {
public:
    void sound() const override { cout << "Bow wow\n"; }
};
class Cat : public Animal {
public:
    void sound() const override { cout << "Meow\n"; }
};
void speak(const Animal &a) { a.sound(); }      // base class reference

int main()
{
    Animal a; Dog d; Cat c;
    speak(a); speak(d); speak(c);
    return 0;
}
```

**Output:**

```
Some sound
Bow wow
Meow
```

# 4.2 The Virtual Attribute is Inherited

If a virtual function is inherited, its virtual nature is inherited too. So a class that is derived from a derived class can override the function again, **no matter how many times** it has been inherited.

# 4.3 Virtual Functions are Hierarchical

If a derived class does **not** override a virtual function, the function of the **first base class above it** in the order of derivation is used.

### Program 2: Inherited and hierarchical

```
#include <iostream>
using namespace std;

class base {
public:
    virtual void f() { cout << "f() of base\n"; }
    virtual void g() { cout << "g() of base\n"; }
    virtual ~base() { }
};
class derived1 : public base {
public:
    void f() override { cout << "f() of derived1\n"; }
};
class derived2 : public derived1 {              // derived from derived1
public:
    void g() override { cout << "g() of derived2\n"; }   // f() is not overridden
};
int main()
{
    derived1 d1;
    derived2 d2;
    base *p = &d1;
    p->f(); p->g();                             // g() of base is used
    p = &d2;
    p->f(); p->g();                             // f() of derived1 is used
    return 0;
}
```

**Output:**

```
f() of derived1
g() of base
f() of derived1
g() of derived2
```

# 4.4 Pure Virtual Functions

Often the base class cannot give a meaningful definition of a virtual function, or we want **every** derived class to override it. Then a **pure virtual function** is used. It has **no definition** in the base class:

```
virtual type func-name(parameter-list) = 0;
```

**Every derived class must supply its own definition.** Otherwise it is a compile-time error to create an object of it.

**Abstract class:** a class with at least one pure virtual function.

- **No objects** of an abstract class can be created.
- **Pointers and references** to it can be created. They are needed for run-time polymorphism.

### Program 3: Abstract class Shape

```
#include <iostream>
using namespace std;

class Shape {                                   // abstract class
protected:
    double a, b;
public:
    Shape(double x, double y = 0) { a = x; b = y; }
    virtual double area() const = 0;            // pure virtual functions
    virtual const char *name() const = 0;
    virtual ~Shape() { }
};
class Rectangle : public Shape {
public:
    Rectangle(double l, double w) : Shape(l, w) { }
    double area() const override { return a * b; }
    const char *name() const override { return "Rectangle"; }
};
class Triangle : public Shape {
public:
    Triangle(double base, double h) : Shape(base, h) { }
    double area() const override { return a * b / 2; }
    const char *name() const override { return "Triangle"; }
};
class Circle : public Shape {
public:
    Circle(double r) : Shape(r) { }
    double area() const override { return 3.1416 * a * a; }
    const char *name() const override { return "Circle"; }
};
int main()
{
    // Shape s(1);                              // error: abstract class
    Shape *p[3] = { new Rectangle(6, 4), new Triangle(6, 4), new Circle(5) };
    for (int i = 0; i < 3; i++)
        cout << p[i]->name() << ": area " << p[i]->area() << endl;
    for (int i = 0; i < 3; i++) delete p[i];
    return 0;
}
```

**Output:**

```
Rectangle: area 24
Triangle: area 12
Circle: area 78.54
```

# 4.5 Using Virtual Functions

A central idea of OOP is **"one interface, multiple methods"**. A general class of actions has one constant interface, and each derived class defines its own operations.

- The **base class** contains all the elements that the derived classes can use directly, and the virtual functions that the derived classes must define themselves.
- The derived classes supply the special methods. Once a programmer knows the interface, all derived classes can be used in the same way.
- It helps to write **class libraries**: the library provides the abstract base class, and users add their own derived classes. The code that uses the interface need **not be changed or compiled again**.

**Example.** An abstract class *convert* holds a value val1 and the result val2. The pure virtual function compute( ) makes the conversion. To add a new conversion, only one new class is written:

```
#include <iostream>
using namespace std;

class convert {
protected:
    double val1, val2;                          // initial and converted value
public:
    convert(double i) { val1 = i; val2 = 0; }
    double getinit() const { return val1; }
    double getconv() const { return val2; }
    virtual void compute() = 0;
    virtual ~convert() { }
};
class km_to_miles : public convert {
public:
    km_to_miles(double i) : convert(i) { }
    void compute() override { val2 = val1 / 1.609; }
};
class c_to_f : public convert {
public:
    c_to_f(double i) : convert(i) { }
    void compute() override { val2 = val1 * 9 / 5 + 32; }
};
void run(convert &c, const char *from, const char *to)
{
    c.compute();
    cout << c.getinit() << from << " = " << c.getconv() << to << endl;
}
int main()
{
    km_to_miles k(42);
    c_to_f t(37);
    run(k, " km", " miles");
    run(t, " C", " F");
    return 0;
}
```

**Output:**

```
42 km = 26.1032 miles
37 C = 98.6 F
```

# 4.6 Early vs Late Binding

| Point | Early binding (static) | Late binding (dynamic) |
|---|---|---|
| Meaning | All information for the call is known at **compile time**. Object and function call are bound then | The function call is resolved only at **run time** |
| Examples | Normal function calls, overloaded functions and operators, templates, non-virtual members | Virtual functions called through a base pointer or reference |
| Advantage | **Efficiency:** calls are very fast | **Flexibility:** the program can respond to events that occur while it runs |
| Disadvantage | Less flexible | Slower, because the call is not resolved until run time |
| Mechanism | The address is written directly into the code | Virtual table (vtable): each class has a table with the addresses of its virtual functions, and each object has a pointer to it |

# 4.7 Templates: Generic Functions

With **templates**, functions and classes can be written for **generic data**: the type of the data is a **parameter**. So one function or class works with several types, without writing a separate version for each of them.

A **generic function** defines a general set of operations that can be applied to various types of data. The compiler generates the correct code for the type that is really used. In effect, a generic function **overloads itself automatically**.

```
template <class Ttype> ret-type func-name(parameter-list)
{
    // body of the function
}
```

**Ttype** is a placeholder for a data type. The compiler replaces it. Instead of the word class, **typename** can be used.

### Program 4: Generic swap

```
#include <iostream>
using namespace std;

template <class X> void swapargs(X &a, X &b)
{
    X temp = a;
    a = b;
    b = temp;
}
int main()
{
    int i = 10, j = 20;
    double x = 10.1, y = 23.3;
    char a = 'x', b = 'z';
    swapargs(i, j);                             // integers
    swapargs(x, y);                             // floating-point values
    swapargs(a, b);                             // characters
    cout << i << " " << j << endl;
    cout << x << " " << y << endl;
    cout << a << " " << b << endl;
    return 0;
}
```

**Output:**

```
20 10
23.3 10.1
z x
```

**Terms:** a generic function is also called a **template function**. When the compiler creates a specific version of it, this version is a **specialization** or a *generated function*. The act is called **instantiating** the function.

No other statement may stand between the template line and the start of the function definition.

**Further possibilities**

| Feature | Example |
|---|---|
| Two generic types | `template <class T1, class T2> void show(T1 x, T2 y)` |
| Explicit overloading (**explicit specialization**) | `template<> void swapargs<int>(int &a, int &b)`: a special version for int hides the generic one |
| Overloading the template itself | A second template with the same name but other parameters |
| Standard and generic parameters together | `template <class X> void tab(X data, int width)` |

**Restrictions:** a generic function must do the **same general action** for all versions; only the type of the data differs. Overloaded functions can do different things in each version.

| Point | Overloaded functions | Generic function |
|---|---|---|
| Code | Written for each type | Written once |
| Actions | Can be different | Must be the same |
| Number of parameters | Can be different | The same |
| Versions made by | The programmer | The compiler, only for the types that are used |

# 4.8 Applying Generic Functions

Generic functions are very useful for **algorithms** whose logic is the same for every type: sorting, searching, compacting an array, finding the maximum.

### Program 5: A generic sort

```
#include <iostream>
#include <string>
using namespace std;

template <class X> void sortItems(X *items, int count)
{
    for (int a = 1; a < count; a++)
        for (int b = count - 1; b >= a; b--)
            if (items[b - 1] > items[b]) {
                X t = items[b - 1];
                items[b - 1] = items[b];
                items[b] = t;
            }
}
template <class X> void show(const X *items, int count)
{
    for (int i = 0; i < count; i++) cout << items[i] << " ";
    cout << endl;
}
int main()
{
    int n[] = { 7, 5, 4, 3, 9, 8, 6 };
    double d[] = { 4.3, 2.5, -0.9, 10.2, 3.0 };
    string s[] = { "Mysuru", "Hubballi", "Ballari" };
    sortItems(n, 7); show(n, 7);
    sortItems(d, 5); show(d, 5);
    sortItems(s, 3); show(s, 3);
    return 0;
}
```

**Output:**

```
3 4 5 6 7 8 9
-0.9 2.5 3 4.3 10.2
Ballari Hubballi Mysuru
```

**Compacting an array:** a generic function can also delete the elements from start to end and move the remaining ones to the left:

```
#include <iostream>
using namespace std;

template <class X> void compact(X *items, int count, int start, int end)
{
    for (int i = end + 1; i < count; i++, start++) items[start] = items[i];
    for (; start < count; start++) items[start] = X();      // fill with zero values
}
int main()
{
    int a[7] = { 10, 11, 12, 13, 14, 15, 16 };
    compact(a, 7, 2, 4);                        // delete 12, 13, 14
    for (int i = 0; i < 7; i++) cout << a[i] << " ";
    cout << endl;
    return 0;
}
```

**Output:**

```
10 11 15 16 0 0 0
```

# 4.9 Generic Classes

A **generic class** defines all the algorithms of the class, but the actual type of the data is given as a **parameter when objects are created**. It is useful if the class contains logic that can be generalized: a queue, a stack or a linked list works in the same way for every type of data.

```
template <class Ttype> class class-name {
    ...
};
class-name <type> ob;                           // creating an object
```

Member functions of a generic class are automatically generic. If they are defined outside the class, they need the template line again: `template <class T> void stack<T>::push(T ob)`.

:::fig One generic class, a version for each type that is used
type: draw
size: 460 124.6
poly 20 48.6 156 48.6 156 94.6 20 94.6 thin fill=lav
text 88 73.2 "template <class T>" center bold size=7.6
text 88 64.6 "class stack { ... };" center bold size=7.6
text 88 33 "written once" center italic size=7
arrow 156 71.6 212 107.6 navy
poly 213 96.6 311 96.6 311 118.6 213 118.6 thin fill=blue
text 262 104.9 "stack<char>" center size=7.6
arrow 311 107.6 346 107.6 navy
poly 347 96.6 441 96.6 441 118.6 347 118.6 thin fill=white
text 394 105 "char stck[10]" center size=7.2
arrow 156 71.6 212 71.6 navy
poly 213 60.6 311 60.6 311 82.6 213 82.6 thin fill=cream
text 262 68.9 "stack<double>" center size=7.6
arrow 311 71.6 346 71.6 navy
poly 347 60.6 441 60.6 441 82.6 347 82.6 thin fill=white
text 394 69 "double stck[10]" center size=7.2
arrow 156 71.6 212 35.6 navy
poly 213 24.6 311 24.6 311 46.6 213 46.6 thin fill=green
text 262 32.9 "stack<string>" center size=7.6
arrow 311 35.6 346 35.6 navy
poly 347 24.6 441 24.6 441 46.6 347 46.6 thin fill=white
text 394 33 "string stck[10]" center size=7.2
text 262 7 "made by the compiler" center italic size=7
:::

### Program 6: A generic stack

```
#include <iostream>
#include <string>
using namespace std;
const int SIZE = 10;

template <class StackType> class stack {
    StackType stck[SIZE];
    int tos;                                    // index of the top of the stack
public:
    stack() { tos = 0; }
    void push(StackType ob);
    StackType pop();
    bool empty() const { return tos == 0; }
};
template <class StackType> void stack<StackType>::push(StackType ob)
{
    if (tos == SIZE) { cout << "Stack is full\n"; return; }
    stck[tos++] = ob;
}
template <class StackType> StackType stack<StackType>::pop()
{
    if (tos == 0) { cout << "Stack is empty\n"; return StackType(); }
    return stck[--tos];
}
int main()
{
    stack<char> s1;
    stack<double> s2;
    stack<string> s3;
    s1.push('a'); s1.push('b');
    s2.push(1.1); s2.push(2.2);
    s3.push("first"); s3.push("last");
    while (!s1.empty()) cout << s1.pop() << " ";
    while (!s2.empty()) cout << s2.pop() << " ";
    while (!s3.empty()) cout << s3.pop() << " ";
    cout << endl;
    return 0;
}
```

**Output:**

```
b a 2.2 1.1 last first
```

## 4.9.1 More about generic classes

| Feature | Form |
|---|---|
| Two generic types | `template <class T1, class T2> class myclass { ... };` and `myclass<int, double> ob(10, 0.23);` |
| Non-type argument | `template <class T, int size> class atype { ... };` and `atype<int, 10> a;`. Allowed: integers, pointers, references. The value must be a **constant** |
| Default argument | `template <class T = int, int size = 10> class atype` and `atype<> a;` |
| Explicit specialization | `template<> class myclass<int> { ... };`: a special version for int |

### Program 7: Safe array with a non-type and a default argument

```
#include <iostream>
#include <cstdlib>
using namespace std;

template <class T = int, int size = 5> class atype {
    T a[size];                                  // the size is a parameter
public:
    atype() { for (int i = 0; i < size; i++) a[i] = T(); }
    T &operator[](int i)
    {
        if (i < 0 || i > size - 1) {
            cout << "Index value of " << i << " is out of bounds\n";
            exit(0);
        }
        return a[i];
    }
};
int main()
{
    atype<double, 3> d;
    atype<> n;                                  // int and 5 are used
    for (int i = 0; i < 3; i++) d[i] = i * 1.5;
    for (int i = 0; i < 5; i++) n[i] = i * i;
    for (int i = 0; i < 3; i++) cout << d[i] << " ";
    for (int i = 0; i < 5; i++) cout << n[i] << " ";
    cout << endl;
    n[12] = 7;                                  // found at run time
    return 0;
}
```

**Output:**

```
0 1.5 3 0 1 4 9 16
Index value of 12 is out of bounds
```

# 4.10 The typename and export Keywords

**typename** has two uses:

1. In a template declaration it can **replace the word class**: `template <typename X> void swapargs(X &a, X &b)`. Both words mean the same here.
2. It tells the compiler that a name inside a template is a **type name** and not an object: `typename X::Name someObject;`. X::Name is then treated as the name of a type.

**export** can stand before a template declaration. It allows other files to use a template that is declared in a different file by giving only its declaration, without duplicating the whole definition.

**Note for today:** the use of export for templates was never supported by most compilers and was removed in C++11. Templates are written completely in header files.

# 4.11 The Power of Templates

- Templates help to achieve one of the most difficult goals in programming: **reusable code**. A generic algorithm is written and tested once, and can be used for any type, also for types that are created later.
- They save the time of writing separate versions, and there is only **one place** where an error must be corrected.
- They are checked at compile time, so they are type-safe, unlike void pointers or macros.
- The **Standard Template Library (STL)** is built on them: vector, list, map, and algorithms such as sort( ).

**Disadvantages:** error messages can be long, and every new type makes new code, so the compiled program becomes larger.

:::note Common mistakes in this module
- Overriding a virtual function with other parameters. This is only overloading.
- Calling a virtual function with an object and expecting run-time polymorphism. A base pointer or reference is needed.
- Creating an object of an abstract class.
- Forgetting to override a pure virtual function. The derived class is then also abstract.
- Declaring a constructor as virtual.
- Forgetting `<type>` when an object of a generic class is created.
- Forgetting the template line before each member function that is defined outside a generic class.
- Using a variable as a non-type argument. It must be a constant.
:::

# 4.12 Practice (with answers)

:::panel
1. **A base pointer points to a derived object. Which version of a non-virtual function is called?** The base version.
2. **Which version of a virtual function?** The derived version.
3. **Can a virtual function be static?** No.
4. **What is the difference between a virtual and a pure virtual function?** The pure one has no definition in the base (= 0) and must be overridden.
5. **Can a pointer to an abstract class be declared?** Yes.
6. **Name two examples of early binding.** Normal function calls and overloaded functions.
7. **How many versions does the compiler generate for swapargs(int), swapargs(int), swapargs(char)?** Two: for int and for char.
8. **May the actions of a generic function differ for two types?** Not in the generic version; only with an explicit specialization.
9. **Write the object creation for a generic stack of int.** `stack<int> s;`
10. **Which word can replace class in template <class T>?** typename.
:::

# Quick Revision

:::panel
- Virtual function: same prototype in base and derived; chosen at run time by the type of the object.
- Needs a base pointer or a base reference. Constructor: never virtual. Destructor: can be.
- The virtual attribute is inherited; the nearest version above is used if it is not overridden.
- Pure virtual: `virtual void f() = 0;`. Class with it: abstract, no objects, only pointers.
- Early binding: compile time, fast. Late binding: run time, flexible.
- Template function: `template <class X> void f(X a)`. The compiler makes the versions.
- Overloading: different actions; template: the same action for all types.
- Generic class: `template <class T> class stack`, object `stack<int> s;`.
- Non-type and default arguments; explicit specialization with `template<>`.
- typename = class in a template; export: removed in C++11.
:::

# 4.13 Important Exam Questions

:::panel
1. What is a virtual function? Explain run-time polymorphism with a program.
2. Write the rules for virtual functions. Compare overloading and overriding.
3. Explain with a program: the virtual attribute is inherited, and virtual functions are hierarchical.
4. What is a pure virtual function? What is an abstract class? Write a program with the class Shape.
5. How are virtual functions used? Explain "one interface, multiple methods".
6. Compare early and late binding.
7. What is a generic function? Write template functions to swap two values and to sort an array.
8. Compare overloaded functions and generic functions. Write the restrictions of generic functions.
9. What is a generic class? Write a program for a generic stack.
10. Explain generic classes with two types, with non-type arguments and with default arguments.
11. Explain the keywords typename and export. What is the power of templates?
:::

---
code: BCS306B
subject: Object Oriented Programming with C++
scheme: VTU 2022 Scheme
module: 2
title: Arrays, Pointers, References and Function Overloading
syllabus: Arrays, pointers, references and the dynamic allocation operators: arrays of objects, pointers to objects, the this pointer, pointers to derived types, pointers to class members. Function overloading and copy constructors: function overloading, overloading constructor functions, copy constructors, default function arguments, function overloading and ambiguity. (Text: Herbert Schildt, The Complete Reference C++, 4th edition, chapters 13, 14) 
---

# 2.1 Arrays of Objects

An array can have elements of any type, also of a class type. The syntax is the same as for other arrays, and a member is used with the index and the dot: `s[i].get()`.

If the class has a **parameterized constructor**, each object of the array can get an **initialization list**:

```
Item a[3] = { 10, 20, 30 };                          // constructor with one parameter
Item b[2] = { Item(1, 5), Item(2, 8) };              // two or more parameters
```

**Uninitialized arrays.** `Item c[10];` needs a **default constructor** (without parameters). If the class has only a parameterized constructor, this line is an error. So a class often has both constructors.

### Program 1: Array of employee objects

```
#include <iostream>
#include <string>
using namespace std;

class Employee {
    string name;
    int pay;
public:
    Employee() { name = "none"; pay = 0; }           // for uninitialized arrays
    Employee(string n, int p) { name = n; pay = p; }
    int getPay() const { return pay; }
    void show() const { cout << name << " " << pay << endl; }
};
int main()
{
    Employee e[3] = { Employee("Asha", 42000), Employee("Ravi", 51000),
                      Employee("Meena", 47000) };
    Employee empty[2];                               // default constructor
    int best = 0;
    for (int i = 0; i < 3; i++) {
        e[i].show();
        if (e[i].getPay() > e[best].getPay()) best = i;
    }
    cout << "Highest pay: "; e[best].show();
    cout << "Empty element: "; empty[1].show();
    return 0;
}
```

**Output:**

```
Asha 42000
Ravi 51000
Meena 47000
Highest pay: Ravi 51000
Empty element: none 0
```

# 2.2 Pointers to Objects

A pointer can point to an object, just like to other variables. A member is then used with the **arrow operator** `->` instead of the dot: `p->show()` is the same as `(\*p).show()`.

- **Pointer arithmetic** is relative to the type of the pointer: if p points to an object, `p++` makes it point to the **next object** of the array.
- The address of a public member can be assigned to a pointer: `int \*q = &ob.i;`.

```
#include <iostream>
using namespace std;

class Box {
    int side;
public:
    Box(int s) { side = s; }
    int area() const { return side * side; }
};
int main()
{
    Box one(7), b[3] = { 2, 3, 4 };
    Box *p = &one;                          // address of an object
    cout << p->area() << " " << (*p).area() << endl;
    p = b;                                  // start of the array
    for (int i = 0; i < 3; i++) {
        cout << p->area() << " ";
        p++;                                // next object
    }
    cout << endl;
    return 0;
}
```

**Output:**

```
49 49
4 9 16
```

**Type checking of pointers:** a pointer can be assigned to another one only if the two types are compatible. `int \*pi; float \*pf; pi = pf;` is an error. A cast would remove the error, but also the protection.

# 2.3 The this Pointer

When a member function is called, it automatically receives an invisible argument: a pointer to the **object that invoked the call**. This pointer is called **this**.

:::fig The this pointer contains the address of the calling object
type: draw
size: 460 111.6
text 62 89 "a.show( );" center bold size=7.8
text 62 31 "b.show( );" center bold size=7.8
poly 351 89.6 441 89.6 441 105.6 351 105.6 thin fill=blue
text 396 95.1 "object a" center bold size=7
poly 351 73.6 441 73.6 441 89.6 351 89.6 thin fill=white
text 396 79.1 "value = 10" center size=7
poly 351 31.6 441 31.6 441 47.6 351 47.6 thin fill=cream
text 396 37.1 "object b" center bold size=7
poly 351 15.6 441 15.6 441 31.6 351 31.6 thin fill=white
text 396 21.1 "value = 25" center size=7
poly 141 41.6 291 41.6 291 85.6 141 85.6 thin fill=green
text 216 65.2 "void show( )" center size=7.4
text 216 56.6 "{ cout << this->value; }" center size=7.4
arrow 92 91.6 146 77.6 navy
arrow 92 35.6 146 51.6 navy
arrow 291 73.6 350 91.6 navy
arrow 291 53.6 350 37.6 navy
text 322 97 "this" center bold size=7.2
text 322 29 "this" center bold size=7.2
text 216 7 "one function, but this points to the calling object" center size=7
:::

Inside a member function, `side` is a short form of `this->side`. The pointer is needed when

1. a parameter or a local variable has the **same name** as a data member;
2. the function must return the object itself (`return \*this;`), as in overloaded operators;
3. an object must be passed or compared, for example to check self-assignment (`if (this == &other)`).

**Friend functions and static member functions have no this pointer.**

```
#include <iostream>
using namespace std;

class Counter {
    int value;
public:
    Counter(int value) { this->value = value; }     // member = parameter
    Counter &add(int n) { value += n; return *this; }
    bool same(const Counter &c) const { return this == &c; }
    void show() const { cout << "value = " << value << endl; }
};
int main()
{
    Counter a(10), b(10);
    a.add(5).add(7);                        // works because add returns *this
    a.show();
    cout << a.same(a) << " " << a.same(b) << endl;
    return 0;
}
```

**Output:**

```
value = 22
1 0
```

# 2.4 Pointers to Derived Types

In general, a pointer of one type cannot point to an object of another type. There is one important exception: a **base class pointer** can also point to an object of **any class derived from this base**.

```
base *bp;
derived d;
bp = &d;            // correct
derived *dp;
dp = new base;      // ERROR: not the other way round
```

**Restrictions:**

- With the base pointer, only the members that were **inherited from the base** can be used. The members added by the derived class are not visible. A **cast** makes them visible: `((derived \*)bp)->setj(5);`.
- Pointer arithmetic is relative to the **base type**. If a base pointer points to a derived object, `bp++` does **not** point to the next derived object.

Base pointers are the key to **run-time polymorphism** with virtual functions (Module 4).

```
#include <iostream>
using namespace std;

class base {
    int i;
public:
    void seti(int n) { i = n; }
    int geti() const { return i; }
};
class derived : public base {
    int j;
public:
    void setj(int n) { j = n; }
    int getj() const { return j; }
};
int main()
{
    derived d;
    base *bp = &d;                          // base pointer, derived object
    bp->seti(10);
    // bp->setj(88);                        // error: setj is not in base
    ((derived *)bp)->setj(88);              // correct with a cast
    cout << bp->geti() << " " << ((derived *)bp)->getj() << endl;
    return 0;
}
```

**Output:**

```
10 88
```

# 2.5 Pointers to Class Members

A **pointer to member** is not a real pointer. It contains only an **offset**: the place of a member inside any object of the class. So it must be used together with an object.

| Operator | Used with | Example |
|---|---|---|
| `.\*` | An object | `ob.\*data` |
| `->\*` | A pointer to an object | `p->\*data` |

```
#include <iostream>
using namespace std;

class cl {
public:
    int val;
    cl(int i) { val = i; }
    int doubled() { return val + val; }
};
int main()
{
    int cl::*data = &cl::val;               // pointer to a data member
    int (cl::*func)() = &cl::doubled;       // pointer to a member function
    cl a(4), b(9), *p = &b;
    cout << a.*data << " " << p->*data << endl;
    cout << (a.*func)() << " " << (p->*func)() << endl;
    return 0;
}
```

**Output:**

```
4 9
8 18
```

In the call, the parentheses are necessary, because the operator ( ) has a higher precedence than `.\*`.

# 2.6 References and Dynamic Allocation

## 2.6.1 References

A **reference** is an **implicit pointer**: another name for an existing variable. It is declared with `&`.

**1. Reference parameters.** By default C++ passes arguments by value. With a reference parameter, the **address** of the argument is passed automatically (**call by reference**), so the function works with the original variable.

```
#include <iostream>
using namespace std;

void swapP(int *x, int *y) { int t = *x; *x = *y; *y = t; }     // with pointers
void swapR(int &x, int &y) { int t = x; x = y; y = t; }         // with references

int main()
{
    int a = 10, b = 20;
    swapP(&a, &b);
    cout << a << " " << b << endl;
    swapR(a, b);                            // no & and no *
    cout << a << " " << b << endl;
    return 0;
}
```

**Output:**

```
20 10
10 20
```

**2. Passing objects by reference.** No copy is made, so no constructor and **no destructor** is called for the parameter. It is faster, and the original object can be changed. With `const Box &b` the function cannot change it.

**3. Returning references.** A function that returns a reference can be used on the **left side** of an assignment: `replace(5) = 'X';`. The referenced object must still exist after the function has ended, so never return a reference to a local variable.

**4. Independent references:** `int &r = a;` makes r another name for a. It must be initialized.

**Restrictions:** there is no reference to a reference, no array of references, no pointer to a reference, and no null reference.

| Point | Pointer | Reference |
|---|---|---|
| Declaration | `int \*p;` | `int &r = a;` |
| Initialization | Can be done later | Must be done at once |
| Can refer to another variable later | Yes | No |
| Null value | Possible | Not possible |
| Access | `\*p` | `r` |
| Arithmetic | Possible | Not possible |

## 2.6.2 The operators new and delete

C++ has two operators for **dynamic allocation**. **new** allocates memory from the free store (heap) and returns a pointer of the correct type. **delete** frees it.

```
p = new type;                p = new type(value);           p = new type[size];
delete p;                                                   delete [] p;
```

- If there is not enough memory, new throws the exception **bad_alloc** (header `<new>`).
- delete must be used only with a pointer that was returned by new.

**Advantages over malloc( ) and free( ):** the size is calculated automatically (no sizeof); no type cast is needed; both can be **overloaded**; and for objects the **constructor and the destructor** are called.

**Allocating objects:** `new` calls the constructor, and `delete` calls the destructor. An array of objects needs a default constructor, and `delete []` calls the destructor for **each** element.

### Program 2: Dynamic objects

```
#include <iostream>
#include <new>
using namespace std;

class Account {
    int no; double bal;
public:
    Account() { no = 0; bal = 0; }
    Account(int n, double b) { no = n; bal = b; }
    ~Account() { cout << "Destructing " << no << endl; }
    void set(int n, double b) { no = n; bal = b; }
    void show() const { cout << no << ": " << bal << endl; }
};
int main()
{
    Account *p, *q;
    try {
        p = new Account(101, 2500);         // one object
        q = new Account[2];                 // array of objects
    } catch (bad_alloc &) {
        cout << "No memory\n";
        return 1;
    }
    q[0].set(201, 400);
    q[1].set(202, 900);
    p->show(); q[0].show(); q[1].show();
    delete p;
    delete [] q;
    return 0;
}
```

**Output:**

```
101: 2500
201: 400
202: 900
Destructing 101
Destructing 202
Destructing 201
```

# 2.7 Function Overloading

**Function overloading** means using the **same name for two or more functions**. The functions must differ in the **types** or in the **number of their parameters**. The compiler compares the arguments of the call with the parameters and selects the right function. It is one of the ways in which C++ achieves **compile-time polymorphism**.

### Program 3: Overloading add

**Question.** Develop a C++ program to demonstrate function overloading for the prototypes add(int a, int b) and add(double a, double b).

```
#include <iostream>
#include <string>
using namespace std;

int add(int a, int b) { cout << "int version:    "; return a + b; }
double add(double a, double b) { cout << "double version: "; return a + b; }
int add(int a, int b, int c) { cout << "three numbers:  "; return a + b + c; }
string add(string a, string b) { cout << "string version: "; return a + " " + b; }

int main()
{
    cout << add(12, 30) << endl;
    cout << add(2.5, 4.25) << endl;
    cout << add(1, 2, 3) << endl;
    cout << add(string("Exam"), string("time")) << endl;
    return 0;
}
```

**Output:**

```
int version:    42
double version: 6.75
three numbers:  6
string version: Exam time
```

**What is not enough for overloading?**

- Functions that differ **only in the return type** cannot be overloaded: `int f(int i);` and `float f(int i);` is an error.
- Two declarations that only look different: `void f(int \*p);` and `void f(int p[]);` are the same for the compiler.

**Advantages:** the programmer remembers one name for a general action (abs, print, area); programs are easier to read and to change.

# 2.8 Overloading Constructor Functions

Constructors can be overloaded. There are three main reasons:

1. **To gain flexibility:** the object can be created in several ways, for example a date from three numbers or from a string.
2. **To allow both initialized and uninitialized objects**, especially for (dynamic) arrays.
3. **To define copy constructors.**

```
#include <iostream>
#include <cstdio>
using namespace std;

class Date {
    int day, month, year;
public:
    Date() { day = 1; month = 1; year = 2027; }                  // no value given
    Date(int d, int m, int y) { day = d; month = m; year = y; }  // three numbers
    Date(const char *s) { sscanf(s, "%d/%d/%d", &day, &month, &year); }
    void show() const { cout << day << "/" << month << "/" << year << endl; }
};
int main()
{
    Date a, b(26, 1, 2027), c("15/8/2027");
    a.show(); b.show(); c.show();
    return 0;
}
```

**Output:**

```
1/1/2027
26/1/2027
15/8/2027
```

# 2.9 Copy Constructors

When one object initializes another one, C++ makes a **bitwise copy** by default: all data members are copied. This is a problem if a member is a **pointer to allocated memory**: both objects then point to the **same** memory. If one changes or frees it, the other one is damaged too.

:::fig Copying an object with a pointer member
type: draw
size: 460 143
text 112 130.4 "(a) bitwise copy" center bold size=7.8
text 340 130.4 "(b) own copy constructor" center bold size=7.8
line 228 137 228 17 dash
poly 13 99 75 99 75 115 13 115 thin fill=blue
text 44 104.5 "num" center bold size=7
poly 13 83 75 83 75 99 13 99 thin fill=white
text 44 88.5 "p" center size=7
poly 13 67 75 67 75 83 13 83 thin fill=white
text 44 72.5 "size = 3" center size=7
poly 13 39 75 39 75 55 13 55 thin fill=cream
text 44 44.5 "x" center bold size=7
poly 13 23 75 23 75 39 13 39 thin fill=white
text 44 28.5 "p" center size=7
poly 13 7 75 7 75 23 13 23 thin fill=white
text 44 12.5 "size = 3" center size=7
poly 141 68 159 68 159 86 141 86 thin fill=green
text 150 74.5 "5" center size=7
poly 159 68 177 68 177 86 159 86 thin fill=green
text 168 74.5 "6" center size=7
poly 177 68 195 68 195 86 177 86 thin fill=green
text 186 74.5 "7" center size=7
arrow 76 91 139 81 navy
arrow 76 33 139 71 red
text 166 52.4 "the same memory" center italic size=7
poly 241 99 303 99 303 115 241 115 thin fill=blue
text 272 104.5 "num" center bold size=7
poly 241 83 303 83 303 99 241 99 thin fill=white
text 272 88.5 "p" center size=7
poly 241 67 303 67 303 83 241 83 thin fill=white
text 272 72.5 "size = 3" center size=7
poly 241 39 303 39 303 55 241 55 thin fill=cream
text 272 44.5 "x" center bold size=7
poly 241 23 303 23 303 39 241 39 thin fill=white
text 272 28.5 "p" center size=7
poly 241 7 303 7 303 23 241 23 thin fill=white
text 272 12.5 "size = 3" center size=7
poly 363 84 381 84 381 102 363 102 thin fill=green
text 372 90.5 "5" center size=7
poly 381 84 399 84 399 102 381 102 thin fill=green
text 390 90.5 "6" center size=7
poly 399 84 417 84 417 102 399 102 thin fill=green
text 408 90.5 "7" center size=7
poly 363 24 381 24 381 42 363 42 thin fill=pink
text 372 30.5 "5" center size=7
poly 381 24 399 24 399 42 381 42 thin fill=pink
text 390 30.5 "6" center size=7
poly 399 24 417 24 417 42 399 42 thin fill=pink
text 408 30.5 "7" center size=7
arrow 304 91 361 93 navy
arrow 304 31 361 33 red
text 390 64.4 "own memory for each object" center italic size=7
:::

The solution is a **copy constructor**. Its general form is:

```
class-name(const class-name &o) {
    // body of the constructor
}
```

The parameter is a **reference** to the object on the right side. If the object were passed by value, a copy would be needed for the call, and the copy constructor would call itself without end.

**The copy constructor is called only for initializations.** There are three cases:

1. An object explicitly initializes another one: `Array y = x;` or `Array y(x);`.
2. A copy is made for a **parameter** (call by value): `func(y);`.
3. A **temporary object** is created, mostly as a return value: `y = func();`.

It is **not** called for an **assignment** (`y = x;` when y already exists). This needs an overloaded operator =.

### Program 4: A safe array with a copy constructor

```
#include <iostream>
using namespace std;

class Array {
    int *p;
    int size;
public:
    Array(int n)
    {
        size = n; p = new int[n];
        for (int i = 0; i < n; i++) p[i] = 0;
        cout << "Normal constructor\n";
    }
    Array(const Array &a)                       // copy constructor
    {
        size = a.size; p = new int[size];       // own memory for the copy
        for (int i = 0; i < size; i++) p[i] = a.p[i];
        cout << "Copy constructor\n";
    }
    ~Array() { delete [] p; }
    void put(int i, int j) { if (i >= 0 && i < size) p[i] = j; }
    int get(int i) const { return i >= 0 && i < size ? p[i] : 0; }
};
int sum(Array a, int n)                         // the object is passed by value
{
    int s = 0;
    for (int i = 0; i < n; i++) s += a.get(i);
    return s;
}
int main()
{
    Array num(3);
    for (int i = 0; i < 3; i++) num.put(i, i + 5);
    Array x = num;                              // calls the copy constructor
    x.put(0, 100);
    cout << num.get(0) << " " << x.get(0) << endl;
    int s = sum(num, 3);                        // and again for the parameter
    cout << "Sum = " << s << endl;
    return 0;
}
```

**Output:**

```
Normal constructor
Copy constructor
5 100
Copy constructor
Sum = 18
```

| Point | Default (bitwise) copy | Own copy constructor |
|---|---|---|
| Members | Copied one by one | Copied as we define it |
| Pointer member | Both point to the same memory (**shallow copy**) | New memory is allocated (**deep copy**) |
| Destructor with delete | The same memory is freed two times: error | Each object frees its own memory |

# 2.10 Default Function Arguments

A parameter can have a **default value**. It is used when the call gives no argument for this parameter.

```
void report(double amount, int copies = 1);
report(250.5);          // copies is 1
report(250.5, 3);       // copies is 3
```

**Rules:**

1. Default values are given **only once**: in the prototype or, if there is none, in the definition.
2. All parameters with default values must stand to the **right** of the normal ones: `void f(int a = 1, int b);` is wrong.
3. Default values must be constants, global variables or function calls, not local variables.

**Two uses:** simple calls of functions with many parameters; and sometimes one function with default arguments can replace several **overloaded functions**. A constructor with default arguments for all parameters is also a default constructor.

```
#include <iostream>
using namespace std;

class Cube {
    int x, y, z;
public:
    Cube(int i = 0, int j = 0, int k = 0) { x = i; y = j; z = k; }
    int volume() const { return x * y * z; }
};
double interest(double p, int years, double rate = 8.0)
{
    return p * years * rate / 100;
}
int main()
{
    Cube a(2, 3, 4), b;
    cout << a.volume() << " " << b.volume() << endl;
    cout << interest(10000, 2) << endl;             // rate 8
    cout << interest(10000, 2, 6.5) << endl;
    return 0;
}
```

**Output:**

```
24 0
1600
1300
```

**Use them correctly:** a default value must be a value that is used most of the time. If there is no such value, default arguments confuse the reader. A wrong default value must never cause harm.

# 2.11 Function Overloading and Ambiguity

A situation is **ambiguous** if the compiler cannot choose between two or more overloaded functions. It is an **error**, and the program is not compiled. Most often the reason is the **automatic type conversion** of C++.

| Cause | Example | Why? |
|---|---|---|
| Type conversion | `float f(float i); double f(double i);` and the call `f(10)` | The int 10 can become a float or a double. `f(10.1)` is correct: it is a double |
| char and unsigned char | `char g(unsigned char c); char g(char c);` and the call `g(88)` | 88 can become both |
| Default arguments | `int f(int i); int f(int i, int j = 1);` and the call `f(10)` | Both can be called with one argument. `f(4, 5)` is correct |
| Value and reference | `void f(int x); void f(int &x);` and the call `f(a)` | The two calls look the same |

**How to avoid it:** write a cast or a literal of the right type (`f(10.0f)`), do not mix default arguments with overloading, and never overload only by a reference.

# 2.12 Finding the Address of an Overloaded Function

The address of a function is assigned with its name only. For an overloaded function, the **type of the pointer** decides which version is taken:

```
int myfunc(int a);
int myfunc(int a, int b);
int (*fp)(int a);           // pointer to a function with one int parameter
fp = myfunc;                // points to myfunc(int)
```

:::note Common mistakes in this module
- Using the dot with a pointer. Write `p->show()` or `(\*p).show()`.
- Declaring an array of objects without a default constructor.
- Assigning the address of a base object to a derived pointer. Only the other direction is allowed.
- Using `delete p;` for an array. It must be `delete [] p;`.
- Overloading two functions that differ only in the return type.
- Saying that `y = x;` calls the copy constructor. This is an assignment; `Array y = x;` calls it.
- Passing the parameter of a copy constructor by value. It must be a reference.
- Writing a default argument to the left of a parameter without a default value.
:::

# 2.13 Practice (with answers)

:::panel
1. **How do you write (*p).get( ) in a shorter way?** `p->get()`.
2. **Which functions have no this pointer?** Friend functions and static member functions.
3. **What does `p++` do if p points to an object of 12 bytes?** It increases the address by 12 bytes, to the next object.
4. **Which operators are used with a pointer to member?** `.\*` with an object and `->\*` with a pointer to an object.
5. **Can a reference be changed to refer to another variable?** No.
6. **How many constructors are called by `new Box[5]`?** Five default constructors.
7. **Is `void f(int a, int b = 2, int c);` correct?** No. All parameters after b also need default values.
8. **f(float) and f(double) exist. Is f(7) correct?** No, it is ambiguous. `f(7.0)` calls f(double).
9. **What is the difference between a shallow and a deep copy?** Shallow: the pointer is copied. Deep: the memory it points to is copied.
10. **When does C++ supply a copy constructor itself?** When the class does not define one. It copies bitwise.
:::

# Quick Revision

:::panel
- Arrays of objects: initialization list; uninitialized arrays need a default constructor.
- Pointer to object: `->`; arithmetic in units of the object.
- this: pointer to the calling object; `return \*this;`.
- A base pointer can point to derived objects, but it sees only the inherited members.
- Pointer to member: an offset; `.\*` and `->\*`.
- Reference: another name; no copy for reference parameters. new and delete call constructor and destructor.
- Overloading: same name, different parameters; not only a different return type.
- Copy constructor: `cl(const cl &o)`; for initialization, parameters and return values, not for assignment.
- Default arguments: on the right side, only once.
- Ambiguity: type conversion, default arguments, value and reference.
:::

# 2.14 Important Exam Questions

:::panel
1. Explain arrays of objects, with a program.
2. Explain pointers to objects. What is the use of the arrow operator?
3. What is the this pointer? Explain with a program.
4. Explain pointers to derived types, with their restrictions.
5. Explain pointers to class members, with a program.
6. What is a reference? Compare references and pointers. Explain call by reference.
7. Explain new and delete. Write their advantages over malloc( ) and free( ).
8. What is function overloading? Write a program to overload the function add.
9. Why are constructors overloaded? Explain with a program.
10. What is a copy constructor? When is it called? Explain with a program.
11. Explain default function arguments, with their rules and an example.
12. What is ambiguity in function overloading? Explain its causes with examples.
:::

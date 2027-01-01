---
code: BCS306B
subject: Object Oriented Programming with C++
scheme: VTU 2022 Scheme
module: 3
title: Operator Overloading and Inheritance
syllabus: Operator overloading: creating a member operator function, operator overloading using a friend function, overloading new and delete. Inheritance: base-class access control, inheritance and protected members, inheriting multiple base classes, constructors, destructors and inheritance, granting access, virtual base classes. (Text: Herbert Schildt, The Complete Reference C++, 4th edition, chapters 15, 16) 
---

# 3.1 Operator Overloading

**Operator overloading** gives an operator a special meaning for the objects of a class. For example, `a + b` can add two complex numbers, two matrices or two strings. It lets new classes work like the built-in types, so expressions are short and easy to read. The operator keeps its original meaning for all other types.

Operators are overloaded with **operator functions**. An operator function is either a **member** of the class or a **friend** of it.

# 3.2 Creating a Member Operator Function

```
ret-type class-name::operator#(arg-list)
{
    // operations
}
```

`#` stands for the operator, for example `operator+`. Often the function returns an object of its class.

| Operator | Member function: parameters | Left operand | Right operand |
|---|---|---|---|
| Binary (+, −, =, ...) | **One** | The object that calls the function (this) | The parameter |
| Unary (++, −, !, ...) | **None** | The operand is the calling object (this) | - |

:::fig How a member operator function is called
type: draw
size: 460 83
text 66 60.4 "c = a + b;" center bold size=9
arrow 104 65 150 65 navy
text 222 60.4 "c = a.operator+(b);" center bold size=9
arrow 296 65 330 65 navy
poly 332 53 444 53 444 77 332 77 thin fill=green
text 388 62.5 "return loc(x + r.x, ...)" center size=7
arrow 196 55 160 27 navy
arrow 252 55 292 27 navy
poly 84 7 196 7 196 27 84 27 thin fill=blue
text 140 14.5 "a: calls, this points to it" center size=7
poly 246 7 358 7 358 27 246 27 thin fill=cream
text 302 14.5 "b: the parameter r" center size=7
:::

### Program 1: Overloading +, −, = and ++ with member functions

```
#include <iostream>
using namespace std;

class loc {
    int x, y;
public:
    loc(int a = 0, int b = 0) { x = a; y = b; }
    void show() const { cout << "(" << x << ", " << y << ")\n"; }
    loc operator+(const loc &r) const { return loc(x + r.x, y + r.y); }
    loc operator-(const loc &r) const { return loc(x - r.x, y - r.y); }
    loc &operator=(const loc &r) { x = r.x; y = r.y; return *this; }
    loc &operator++() { x++; y++; return *this; }               // prefix
    loc operator++(int) { loc t(*this); x++; y++; return t; }   // postfix
    loc(const loc &o) { x = o.x; y = o.y; }
};
int main()
{
    loc a(10, 20), b(5, 30), c, d;
    c = a + b;              c.show();       // a.operator+(b)
    c = a - b;              c.show();       // the order is important
    d = c = b;              d.show();       // works, because = returns *this
    ++a;                    a.show();
    d = a++;                d.show();  a.show();
    return 0;
}
```

**Output:**

```
(15, 50)
(5, -10)
(5, 30)
(11, 21)
(11, 21)
(12, 22)
```

- The left operand **generates the call**: `a + b` means `a.operator+(b)`.
- The operator + does not change its operands. It creates a new (temporary) object and returns it. So `(a + b).show()` and `a + b + c` are possible.
- The operator = returns `\*this`, so that `a = b = c;` works.

**Prefix and postfix forms of ++ and −−**

```
type operator++() { ... }           // prefix:  ++ob
type operator++(int x) { ... }      // postfix: ob++  (the int is a dummy, it gets 0)
```

**Shorthand operators** (+=, −= ...) combine the operation with an assignment: `loc &operator+=(const loc &r) { x += r.x; y += r.y; return \*this; }`.

### Program 2: Overloading the unary minus

**Question.** Develop a C++ program using operator overloading for overloading the unary minus operator.

```
#include <iostream>
using namespace std;

class Vec {
    int x, y, z;
public:
    void read() { cin >> x >> y >> z; }
    void show() const { cout << x << " " << y << " " << z << endl; }
    Vec operator-() const                   // unary: no parameter
    {
        Vec t;
        t.x = -x; t.y = -y; t.z = -z;
        return t;
    }
};
int main()
{
    Vec a, b;
    cout << "Enter x, y and z: ";
    a.read();
    b = -a;                                 // a.operator-()
    cout << "a  = "; a.show();
    cout << "-a = "; b.show();
    return 0;
}
```

**Output:**

```
Enter x, y and z: 4 -7 12
a  = 4 -7 12
-a = -4 7 -12
```

## 3.2.1 Restrictions

1. The **precedence** of an operator cannot be changed.
2. The **number of operands** cannot be changed.
3. Operator functions cannot have default arguments (except the function call operator).
4. These operators **cannot be overloaded**: `.` `::` `.\*` `?:` (and also sizeof and the preprocessor operators # and ##).
5. New operators (such as `\*\*`) cannot be created. At least one operand must be of a class type.
6. Operator functions are inherited by derived classes, **except operator=**.

# 3.3 Operator Overloading Using a Friend Function

A friend function has **no this pointer**. So it gets all operands as parameters: **two for a binary** and **one for a unary** operator. The left operand is the first parameter.

**Operators that cannot be overloaded with a friend:** `=` `( )` `[ ]` `->`. They must be members.

**Friend for ++ and −−:** the operand must be a **reference parameter**; otherwise only a copy is increased.

**Friends add flexibility.** With a member function, `ob + 100` works, but `100 + ob` does not: 100 is an int and has no member functions. With two friend functions both forms work.

### Program 3: Friend operators

```
#include <iostream>
using namespace std;

class Complex {
    double re, im;
public:
    Complex(double r = 0, double i = 0) { re = r; im = i; }
    friend Complex operator+(const Complex &a, const Complex &b);
    friend Complex operator+(const Complex &a, double d);       // object + number
    friend Complex operator+(double d, const Complex &a);       // number + object
    friend Complex &operator++(Complex &a);                     // reference needed
    friend ostream &operator<<(ostream &os, const Complex &a);  // inserter
};
Complex operator+(const Complex &a, const Complex &b)
{
    return Complex(a.re + b.re, a.im + b.im);
}
Complex operator+(const Complex &a, double d) { return Complex(a.re + d, a.im); }
Complex operator+(double d, const Complex &a) { return Complex(a.re + d, a.im); }
Complex &operator++(Complex &a) { a.re++; return a; }
ostream &operator<<(ostream &os, const Complex &a)
{
    return os << a.re << " + " << a.im << "i";
}
int main()
{
    Complex a(2, 3), b(1.5, 4);
    cout << a + b << endl;
    cout << a + 10 << endl;
    cout << 10 + a << endl;
    ++a;
    cout << a << endl;
    return 0;
}
```

**Output:**

```
3.5 + 7i
12 + 3i
12 + 3i
3 + 3i
```

| Point | Member operator function | Friend operator function |
|---|---|---|
| Binary operator | One parameter | Two parameters |
| Unary operator | No parameter | One parameter |
| this pointer | Yes: the left operand | No |
| Left operand | Must be an object of the class | Can also be a built-in type |
| = ( ) [ ] −> | Possible (only here) | Not possible |
| Call | `a.operator+(b)` | `operator+(a, b)` |

# 3.4 Overloading new and delete

new and delete can be overloaded to use a **special allocation method**, for example a fast allocation from a fixed array, or a disk file as virtual memory when the heap is full.

```
void *operator new(size_t size)
{
    /* Allocate memory. Throw bad_alloc on failure.
       The constructor is called automatically. */
    return pointer_to_memory;
}
void operator delete(void *p)
{
    /* Free the memory pointed to by p.
       The destructor is called automatically. */
}
```

- The type **size_t** is an unsigned integer type that can hold the largest allocation. The parameter size contains the number of bytes that are needed.
- new returns a pointer to the memory, or throws **bad_alloc**.
- They can be overloaded **globally** (outside any class: for all types) or **as members of a class** (only for objects of this class). If the class version exists, it is used first.
- For arrays, the forms `operator new[]` and `operator delete[]` are overloaded.
- The **nothrow** version `new(nothrow) type` returns a null pointer instead of an exception.

### Program 4: new and delete for one class

```
#include <iostream>
#include <cstdlib>
#include <new>
using namespace std;

class loc {
    int x, y;
public:
    loc(int a, int b) { x = a; y = b; }
    void show() const { cout << x << " " << y << endl; }
    void *operator new(size_t size)
    {
        cout << "Own new: " << size << " bytes\n";
        void *p = malloc(size);
        if (!p) throw bad_alloc();
        return p;
    }
    void operator delete(void *p)
    {
        cout << "Own delete\n";
        free(p);
    }
};
int main()
{
    loc *p = new loc(10, 20);               // class version
    int *q = new int(5);                    // normal version
    p->show();
    cout << *q << endl;
    delete p;
    delete q;
    return 0;
}
```

**Output:**

```
Own new: 8 bytes
10 20
5
Own delete
```

# 3.5 Inheritance

**Inheritance** lets us create a general class with the features that are common to a set of related items. Other, more specific classes **inherit** it and add only what is special. A class that is inherited is a **base class**; the class that inherits is a **derived class**.

```
class derived-class-name : access base-class-name {
    // body of the class
};
```

:::fig Types of inheritance
type: draw
size: 460 147
text 34 135 "Single" center bold size=7.6
poly 17 101.6 51 101.6 51 121.6 17 121.6 thin fill=blue
text 34 108.9 "A" center bold size=7.4
poly 17 55.6 51 55.6 51 75.6 17 75.6 thin fill=cream
text 34 62.9 "B" center bold size=7.4
line 34 75.6 34 93.6 thin
poly 34 101.6 29.8 93.6 38.2 93.6 thin fill=white
text 104 135 "Multilevel" center bold size=7.6
poly 87 101.6 121 101.6 121 121.6 87 121.6 thin fill=blue
text 104 108.9 "A" center bold size=7.4
poly 87 61.6 121 61.6 121 81.6 87 81.6 thin fill=cream
text 104 68.9 "B" center bold size=7.4
poly 87 21.6 121 21.6 121 41.6 87 41.6 thin fill=green
text 104 28.9 "C" center bold size=7.4
line 104 81.6 104 93.6 thin
poly 104 101.6 99.8 93.6 108.2 93.6 thin fill=white
line 104 41.6 104 53.6 thin
poly 104 61.6 99.8 53.6 108.2 53.6 thin fill=white
text 192 135 "Hierarchical" center bold size=7.6
poly 175 101.6 209 101.6 209 121.6 175 121.6 thin fill=blue
text 192 108.9 "A" center bold size=7.4
poly 146 55.6 174 55.6 174 75.6 146 75.6 thin fill=cream
text 160 62.9 "B" center bold size=7.4
poly 178 55.6 206 55.6 206 75.6 178 75.6 thin fill=cream
text 192 62.9 "C" center bold size=7.4
poly 210 55.6 238 55.6 238 75.6 210 75.6 thin fill=cream
text 224 62.9 "D" center bold size=7.4
line 160 75.6 180.3 95.9 thin
poly 186 101.6 177.4 98.9 183.3 93 thin fill=white
line 192 75.6 192 93.6 thin
poly 192 101.6 187.8 93.6 196.2 93.6 thin fill=white
line 224 75.6 203.7 95.9 thin
poly 198 101.6 200.7 93 206.6 98.9 thin fill=white
text 302 135 "Multiple" center bold size=7.6
poly 264 101.6 296 101.6 296 121.6 264 121.6 thin fill=blue
text 280 108.9 "A" center bold size=7.4
poly 308 101.6 340 101.6 340 121.6 308 121.6 thin fill=blue
text 324 108.9 "B" center bold size=7.4
poly 285 55.6 319 55.6 319 75.6 285 75.6 thin fill=cream
text 302 62.9 "C" center bold size=7.4
line 296 75.6 285.8 94.6 thin
poly 282 101.6 282.1 92.6 289.5 96.5 thin fill=white
line 308 75.6 318.2 94.6 thin
poly 322 101.6 314.5 96.5 321.9 92.6 thin fill=white
text 406 135 "Hybrid" center bold size=7.6
poly 389 101.6 423 101.6 423 121.6 389 121.6 thin fill=blue
text 406 108.9 "A" center bold size=7.4
poly 366 61.6 398 61.6 398 81.6 366 81.6 thin fill=cream
text 382 68.9 "B" center bold size=7.4
poly 414 61.6 446 61.6 446 81.6 414 81.6 thin fill=cream
text 430 68.9 "C" center bold size=7.4
poly 389 21.6 423 21.6 423 41.6 389 41.6 thin fill=green
text 406 28.9 "D" center bold size=7.4
line 384 81.6 395 95.4 thin
poly 400 101.6 391.7 98 398.3 92.7 thin fill=white
line 428 81.6 417 95.4 thin
poly 412 101.6 413.7 92.7 420.3 98 thin fill=white
line 400 41.6 389 55.4 thin
poly 384 61.6 385.7 52.7 392.3 58 thin fill=white
line 412 41.6 423 55.4 thin
poly 428 61.6 419.7 58 426.3 52.7 thin fill=white
text 225 7 "the arrow points from the derived class to its base class" center size=7
:::

**Advantages:** reuse of tested code, less repetition, a clear classification, and run-time polymorphism.

# 3.6 Base-Class Access Control

The **access specifier** of the base class must be public, private or protected. If it is missing, it is **private** for a class and **public** for a struct.

| Member of the base | public inheritance | protected inheritance | private inheritance |
|---|---|---|---|
| **public** | public in the derived class | protected | private |
| **protected** | protected | protected | private |
| **private** | Not accessible | Not accessible | Not accessible |

Private members of the base always remain **private to the base**. They exist in the derived object, but only the functions of the base can use them.

```
#include <iostream>
using namespace std;

class base {
    int i, j;
public:
    void set(int a, int b) { i = a; j = b; }
    void show() const { cout << i << " " << j << endl; }
};
class derived : public base {
    int k;
public:
    derived(int x) { k = x; }
    void showk() const { cout << k << endl; }
};
int main()
{
    derived ob(3);
    ob.set(1, 2);                           // member of base
    ob.show();                              // member of base
    ob.showk();                             // member of derived
    return 0;
}
```

**Output:**

```
1 2
3
```

If base is inherited as **private**, the calls `ob.set(1, 2);` and `ob.show();` in main( ) become **errors**, because both functions are now private members of derived.

# 3.7 Inheritance and Protected Members

The keyword **protected** gives more flexibility. A protected member is like a private one for the rest of the program, but a **derived class can use it**.

- **Public inheritance:** protected members stay protected, so they can also be inherited by a further derived class.
- **Private inheritance:** they become private members of the derived class. A further derived class cannot use them.
- **Protected inheritance:** the public and the protected members of the base become protected members of the derived class.

```
#include <iostream>
using namespace std;

class base {
protected:
    int i, j;                               // private, but usable by derived
public:
    void set(int a, int b) { i = a; j = b; }
};
class derived1 : public base {
    int k;
public:
    void setk() { k = i * j; }              // may use i and j
    void showk() const { cout << "k = " << k << endl; }
};
class derived2 : public derived1 {
    int m;
public:
    void setm() { m = i - j; }              // also legal: i and j are still protected
    void showm() const { cout << "m = " << m << endl; }
};
int main()
{
    derived2 ob;
    ob.set(8, 3);
    ob.setk(); ob.setm();
    ob.showk(); ob.showm();
    return 0;
}
```

**Output:**

```
k = 24
m = 5
```

# 3.8 Inheriting Multiple Base Classes

A derived class can inherit **two or more base classes**. They are written in a list, separated by commas, and **each** one needs its own access specifier.

### Program 5: Multiple inheritance for arithmetic

**Question.** Develop a C++ program to implement multiple inheritance for performing arithmetic operations of two numbers.

```
#include <iostream>
using namespace std;

class First {
protected:
    double a;
public:
    void geta() { cout << "First number: "; cin >> a; }
};
class Second {
protected:
    double b;
public:
    void getb() { cout << "Second number: "; cin >> b; }
};
class Arithmetic : public First, public Second {
public:
    void calculate() const
    {
        cout << "Sum        = " << a + b << endl;
        cout << "Difference = " << a - b << endl;
        cout << "Product    = " << a * b << endl;
        if (b != 0) cout << "Quotient   = " << a / b << endl;
        else cout << "Division by zero is not possible\n";
    }
};
int main()
{
    Arithmetic ob;
    ob.geta();
    ob.getb();
    ob.calculate();
    return 0;
}
```

**Output:**

```
First number: 24
Second number: 6
Sum        = 30
Difference = 18
Product    = 144
Quotient   = 4
```

# 3.9 Constructors, Destructors and Inheritance

## 3.9.1 When are they executed?

- **Constructors are executed in the order of derivation:** first the base class, then the derived class. The base knows nothing about the derived class, so its initialization must be finished first.
- **Destructors are executed in the reverse order:** first the derived class, then the base class.
- **Multiple base classes:** constructors from **left to right** as in the inheritance list, destructors from right to left.

```
#include <iostream>
using namespace std;

class base1 {
public:
    base1() { cout << "Constructing base1\n"; }
    ~base1() { cout << "Destructing base1\n"; }
};
class base2 {
public:
    base2() { cout << "Constructing base2\n"; }
    ~base2() { cout << "Destructing base2\n"; }
};
class derived : public base1, public base2 {
public:
    derived() { cout << "Constructing derived\n"; }
    ~derived() { cout << "Destructing derived\n"; }
};
int main()
{
    derived ob;
    cout << "The object is ready\n";
    return 0;
}
```

**Output:**

```
Constructing base1
Constructing base2
Constructing derived
The object is ready
Destructing derived
Destructing base2
Destructing base1
```

## 3.9.2 Passing parameters to base-class constructors

If only the derived class needs arguments, it is simple. To pass arguments to the **base** constructor, an expanded form of the derived constructor is used:

```
derived-constructor(arg-list) : base1(arg-list), base2(arg-list), ... baseN(arg-list)
{
    // body of the derived constructor
}
```

The derived constructor must declare all the parameters: its own and those for the base classes. Parameters for the base are only passed along; the derived class can use them too.

### Program 6: alpha, beta and gamma

**Question.** Develop a C++ program using constructors in derived classes to initialize alpha, beta and gamma and display the corresponding values.

```
#include <iostream>
using namespace std;

class Alpha {
    int x;
public:
    Alpha(int i) { x = i; cout << "alpha initialized\n"; }
    void showX() const { cout << "x = " << x << endl; }
};
class Beta {
    float y;
public:
    Beta(float j) { y = j; cout << "beta initialized\n"; }
    void showY() const { cout << "y = " << y << endl; }
};
class Gamma : public Beta, public Alpha {
    int m, n;
public:
    Gamma(int a, float b, int c, int d) : Beta(b), Alpha(a)
    {
        m = c; n = d;
        cout << "gamma initialized\n";
    }
    void showMN() const { cout << "m = " << m << ", n = " << n << endl; }
};
int main()
{
    Gamma g(5, 10.75f, 20, 30);
    g.showX(); g.showY(); g.showMN();
    return 0;
}
```

**Output:**

```
beta initialized
alpha initialized
gamma initialized
x = 5
y = 10.75
m = 20, n = 30
```

Beta is initialized first, because it is the first class in the inheritance list `: public Beta, public Alpha`.

# 3.10 Granting Access

If a base class is inherited as **private**, all its public and protected members become private in the derived class. Sometimes some of them must get their **original access** back. There are two ways:

1. A **using** statement (preferred): `using base::f;`.
2. An **access declaration** in the derived class: `base::j;`. It works in old programs, but it is deprecated.

It can only **restore** the original access. It can never raise or lower it: a private member of the base cannot be made public.

```
#include <iostream>
using namespace std;

class base {
    int i;                                  // private in base
public:
    int j;
    void seti(int x) { i = x; }
    int geti() const { return i; }
    void hidden() const { cout << "not visible in main\n"; }
};
class derived : private base {
public:
    using base::j;                          // j is public again
    using base::seti;                       // seti and geti too
    using base::geti;
};
int main()
{
    derived ob;
    ob.j = 20;
    ob.seti(10);
    // ob.hidden();                         // error: private in derived
    cout << ob.geti() << " " << ob.j << endl;
    return 0;
}
```

**Output:**

```
10 20
```

# 3.11 Virtual Base Classes

**Problem.** A class derived3 inherits derived1 and derived2, and both inherit the same class base. Then **two copies** of base exist in each object of derived3. The access `ob.i` is **ambiguous**: which i?

:::fig A base class that is inherited twice
type: draw
size: 460 151
text 108 138.4 "(a) without virtual" center bold size=7.8
poly 33 49 95 49 95 69 33 69 thin fill=cream
text 64 56.3 "derived1" center bold size=7.4
poly 121 49 183 49 183 69 121 69 thin fill=cream
text 152 56.3 "derived2" center bold size=7.4
poly 75 9 141 9 141 29 75 29 thin fill=green
text 108 16.3 "derived3" center bold size=7.4
line 98 29 76.5 44.4 thin
poly 70 49 74.1 40.9 79 47.8 thin fill=white
line 118 29 139.5 44.4 thin
poly 146 49 137 47.8 141.9 40.9 thin fill=white
poly 29 95 99 95 99 115 29 115 thin fill=pink
text 64 102.3 "base: i" center bold size=7.4
poly 117 95 187 95 187 115 117 115 thin fill=pink
text 152 102.3 "base: i" center bold size=7.4
line 64 69 64 87 thin
poly 64 95 59.8 87 68.2 87 thin fill=white
line 152 69 152 87 thin
poly 152 95 147.8 87 156.2 87 thin fill=white
text 108 80.4 "2 copies" center italic size=7
line 228 145 228 7 dash
text 342 138.4 "(b) with virtual" center bold size=7.8
poly 267 49 329 49 329 69 267 69 thin fill=cream
text 298 56.3 "derived1" center bold size=7.4
poly 355 49 417 49 417 69 355 69 thin fill=cream
text 386 56.3 "derived2" center bold size=7.4
poly 309 9 375 9 375 29 309 29 thin fill=green
text 342 16.3 "derived3" center bold size=7.4
line 332 29 310.5 44.4 thin
poly 304 49 308.1 40.9 313 47.8 thin fill=white
line 352 29 373.5 44.4 thin
poly 380 49 371 47.8 375.9 40.9 thin fill=white
poly 304 95 380 95 380 115 304 115 thin fill=blue
text 342 102.3 "base: i" center bold size=7.4
line 302 69 326 89.8 thin
poly 332 95 323.2 92.9 328.7 86.6 thin fill=white
line 382 69 358 89.8 thin
poly 352 95 355.3 86.6 360.8 92.9 thin fill=white
text 342 76.4 "1 copy" center italic size=7
:::

**Two solutions:**

1. The scope resolution operator: `ob.derived1::i = 10;`. Still two copies exist.
2. A **virtual base class**: the keyword **virtual** before the access specifier when base is inherited. Then **only one copy** of base is included in the object.

### Program 7: Virtual base class

```
#include <iostream>
using namespace std;

class base {
public:
    int i;
};
class derived1 : virtual public base {
public:
    int j;
};
class derived2 : virtual public base {
public:
    int k;
};
class derived3 : public derived1, public derived2 {
public:
    int sum;
};
int main()
{
    derived3 ob;
    ob.i = 10;                              // not ambiguous: only one copy of i
    ob.j = 20;
    ob.k = 30;
    ob.sum = ob.i + ob.j + ob.k;
    cout << ob.i << " " << ob.j << " " << ob.k << " " << ob.sum << endl;
    ob.derived1::i = 77;                    // the same i on both ways
    cout << "i through derived2: " << ob.derived2::i << endl;
    return 0;
}
```

**Output:**

```
10 20 30 60
i through derived2: 77
```

The only difference between a normal and a virtual base class appears when an object inherits the base **more than once**. If a class inherits base only once, `virtual` changes nothing for it.

:::note Common mistakes in this module
- Giving a binary member operator two parameters. The left operand is this.
- Trying to overload `.`, `::`, `.\*` or `?:`.
- Overloading = with a friend function. It must be a member.
- Writing a friend operator++ with a value parameter. It needs a reference.
- Writing `class C : public A, B`. B is then private; each base needs its own specifier.
- Saying that a derived class can use private members of the base. Only public and protected ones.
- Saying that destructors run in the order of derivation. They run in the reverse order.
- Writing the word virtual only in the last derived class. It must be where the base is inherited by derived1 and derived2.
:::

# 3.12 Practice (with answers)

:::panel
1. **How many parameters has a friend function for a binary operator?** Two.
2. **How does the compiler distinguish ++a and a++?** The postfix form has an int parameter that is not used.
3. **Why does operator= return *this?** So that `a = b = c;` is possible.
4. **Which operator function makes `5 + ob` possible?** A friend function with the parameters (int, class).
5. **What is the default access of a base class?** private for a class, public for a struct.
6. **A protected member is inherited as public. What is it in the derived class?** protected.
7. **class C : public A, public B. In which order are the constructors called?** A, B, C. Destructors: C, B, A.
8. **What does `using base::f;` do?** It restores the original access of f in the derived class.
9. **How many copies of a virtual base class does an object contain?** One.
10. **Can operator[ ] be a friend?** No, it must be a member.
:::

# Quick Revision

:::panel
- Operator function: `type cl::operator#(args)`. Member: binary 1, unary 0 parameters. Friend: 2 and 1.
- Not overloadable: `.` `::` `.\*` `?:`. Only members: `=` `( )` `[ ]` `->`.
- Postfix ++ has a dummy int. + returns a new object; = returns `\*this`.
- new and delete: global or for one class; `void \*operator new(size\_t)`, `void operator delete(void \*)`.
- Inheritance: public, protected, private; private members of the base are never accessible.
- protected: private for the program, usable by derived classes.
- Constructors: base first; destructors: derived first. Arguments for the base: after a colon.
- Granting access: `using base::member;`.
- Virtual base class: only one copy of a base that is inherited twice.
:::

# 3.13 Important Exam Questions

:::panel
1. What is operator overloading? Write a program to overload + and ++ with member functions.
2. Write a C++ program to overload the unary minus operator.
3. Explain operator overloading with a friend function. Why is a friend sometimes necessary?
4. Which operators cannot be overloaded? Write the restrictions of operator overloading.
5. How are new and delete overloaded? Explain with a program.
6. What is inheritance? Explain its types with diagrams.
7. Explain base-class access control, with a table.
8. Explain protected members in inheritance, with a program.
9. Explain multiple inheritance. Write a program for arithmetic operations of two numbers.
10. Explain the order of constructors and destructors in inheritance. How are parameters passed to a base-class constructor?
11. Explain granting access, with an example.
12. What is a virtual base class? Explain the problem and the solution with a program.
:::

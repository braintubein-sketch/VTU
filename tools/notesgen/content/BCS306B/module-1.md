---
code: BCS306B
subject: Object Oriented Programming with C++
scheme: VTU 2022 Scheme
module: 1
title: Overview of C++, Classes and Objects
syllabus: An overview of C++: what is object-oriented programming, introducing C++ classes, the general form of a C++ program. Classes and objects: classes, friend functions, friend classes, inline functions, parameterized constructors, static class members, when constructors and destructors are executed, the scope resolution operator, passing objects to functions, returning objects, object assignment. (Text: Herbert Schildt, The Complete Reference C++, 4th edition, chapters 11, 12) 
---

# 1.1 What is Object-Oriented Programming?

**C++** was developed by **Bjarne Stroustrup** at Bell Laboratories, starting in 1979. It was first called "C with Classes" and was renamed C++ in 1983. It is an extension of C: nearly every C program is also a C++ program, and C++ adds support for **object-oriented programming (OOP)**.

A program has two parts: **code** and **data**. In structured programming, a program is organized around its **code** ("code acting on data"). In object-oriented programming it is organized around its **data** ("data controlling access to code"). The data and the functions that may use them are defined together.

| Point | Procedure-oriented (C) | Object-oriented (C++) |
|---|---|---|
| Organized around | Functions | Objects |
| Data | Move freely from function to function; often global | Hidden inside an object; used only by its own functions |
| Design | Top-down | Bottom-up |
| New data and functions | Difficult to add | Easy to add with new classes |
| Reuse | Function libraries | Inheritance, templates |
| Overloading | No | Functions and operators |
| Examples | C, Pascal, FORTRAN | C++, Java, Python |

## 1.1.1 The three main ideas

:::fig The three main ideas of object-oriented programming
type: cards
cols: 3
Encapsulation | code and data are bound together in a class; private data, public functions; example: a bank account changes only by deposit and withdraw | blue
Polymorphism | one interface, multiple methods; overloading, virtual functions; example: abs( ) for int, long and double | green
Inheritance | a derived class gets the members of its base class; example: apple, fruit, food | cream
:::

**1. Encapsulation** is the mechanism that binds together code and the data it works with, and keeps both safe from outside interference and misuse. When code and data are linked in this way, an **object** is created. Inside an object, code and data can be **private** (known only to the other parts of the object) or **public** (can be used by the rest of the program). The public part is a controlled interface to the private part.

**2. Polymorphism** is characterized by the phrase **"one interface, multiple methods"**. One general class of actions has one name, and the compiler selects the specific action. Example: in C, three different functions are needed for the absolute value: abs( ), labs( ) and fabs( ). In C++ all of them can have the same name. C++ supports **compile-time** polymorphism (function and operator overloading) and **run-time** polymorphism (virtual functions).

**3. Inheritance** is the process by which one object can acquire the properties of another one. It supports **classification**: a red apple belongs to the class *apple*, which belongs to the class *fruit*, which belongs to the larger class *food*. An object has to define only the qualities that make it unique.

# 1.2 A First C++ Program

```
#include <iostream>                 // header for input and output
#include <string>
using namespace std;                // use the standard namespace

int main()
{
    string name;                    // declare where it is needed
    cout << "Enter name and age: ";
    int age;
    cin >> name >> age;             // input from the keyboard
    cout << "Hello " << name << "!\n";
    cout << "Next year you are " << age + 1 << endl;
    return 0;
}
```

**Output:**

```
Enter name and age: Asha 20
Hello Asha!
Next year you are 21
```

- `cout <<` **inserts** a value into the output stream (the screen). `cin >>` **extracts** a value from the input stream (the keyboard). No format string such as `%d` is needed, because the compiler knows the type.
- `//` starts a comment that ends at the end of the line. `/\* ... \*/` also works, as in C.
- `endl` writes a new line and flushes the output.

**New features compared with C**

| Feature | In C++ |
|---|---|
| Headers | Modern headers have no .h: `<iostream>`; the C headers are `<cstdio>`, `<cmath>`, `<cstring>` |
| Namespace | The names of the library are in the namespace `std`. `using namespace std;` makes them visible |
| Declarations | A variable can be declared anywhere in a block, not only at its start |
| Empty parameter list | `int f()` means that f has no parameters |
| Prototypes | Every function must be declared before it is called |
| Return type | It must always be written; the default int of old C is not allowed |
| Type bool | With the constants true and false |

**Old-style and modern C++.** Old programs use `#include <iostream.h>` and no namespace. Modern (standard) C++ uses `#include <iostream>` with `using namespace std;`. A modern compiler rejects the old form.

### Program 1: Largest of three numbers

**Question.** Develop a C++ program to find the largest of three numbers.

```
#include <iostream>
using namespace std;

int main()
{
    int a, b, c;
    cout << "Enter three numbers: ";
    cin >> a >> b >> c;
    int big = a;
    if (b > big) big = b;
    if (c > big) big = c;
    cout << "Largest = " << big << endl;
    return 0;
}
```

**Output:**

```
Enter three numbers: 45 78 62
Largest = 78
```

### Program 2: Sorting in ascending and descending order

**Question.** Develop a C++ program to sort the elements in ascending and descending order.

```
#include <iostream>
using namespace std;

void sort(int a[], int n, bool up)          // bubble sort
{
    for (int i = 0; i < n - 1; i++)
        for (int j = 0; j < n - 1 - i; j++)
            if (up ? a[j] > a[j + 1] : a[j] < a[j + 1]) {
                int t = a[j]; a[j] = a[j + 1]; a[j + 1] = t;
            }
}
void show(const char *title, const int a[], int n)
{
    cout << title;
    for (int i = 0; i < n; i++) cout << " " << a[i];
    cout << endl;
}
int main()
{
    int a[50], n;
    cout << "How many elements? ";
    cin >> n;
    cout << "Enter the elements: ";
    for (int i = 0; i < n; i++) cin >> a[i];
    sort(a, n, true);
    show("Ascending: ", a, n);
    sort(a, n, false);
    show("Descending:", a, n);
    return 0;
}
```

**Output:**

```
How many elements? 5
Enter the elements: 42 17 88 5 63
Ascending:  5 17 42 63 88
Descending: 88 63 42 17 5
```

# 1.3 Introducing C++ Classes

A **class** is a logical description that defines a new data type. It contains **data members** and **member functions**. An **object** is a variable of this type; only an object occupies memory. A class is the basis of encapsulation in C++.

```
class class-name {
    private data and functions
public:
    public data and functions
} object-list;
```

- The object list is optional. Objects can be declared later: `stack a, b;`.
- By default, everything in a class is **private**. The word `public:` starts the public part.
- Only the prototypes of the member functions are written inside the class. The function itself is defined outside with the **scope resolution operator** `::`, which tells the compiler to which class it belongs.
- A public member is used with the **dot operator**: `a.push(10);`. Inside a member function, other members are used directly, without an object and a dot.

### Program 3: A class for a stack

```
#include <iostream>
using namespace std;
const int SIZE = 4;

class stack {
    int st[SIZE];                   // private
    int top;
public:
    stack();                        // constructor
    ~stack();                       // destructor
    void push(int x);
    int pop();
};
stack::stack() { top = 0; cout << "Stack created\n"; }
stack::~stack() { cout << "Stack destroyed\n"; }

void stack::push(int x)
{
    if (top == SIZE) { cout << "Stack is full, no place for " << x << endl; return; }
    st[top++] = x;
}
int stack::pop()
{
    if (top == 0) { cout << "Stack is empty\n"; return 0; }
    return st[--top];
}
int main()
{
    stack a, b;                     // two independent objects
    a.push(1); b.push(20);
    a.push(3); b.push(40);
    cout << a.pop() << " " << a.pop() << endl;
    cout << b.pop() << " " << b.pop() << endl;
    b.pop();
    for (int i = 1; i <= 5; i++) a.push(i);
    return 0;
}
```

**Output:**

```
Stack created
Stack created
3 1
40 20
Stack is empty
Stack is full, no place for 5
Stack destroyed
Stack destroyed
```

:::fig Two objects of the class stack
type: draw
size: 460 132.6
poly 35 104.6 165 104.6 165 126.6 35 126.6 thin fill=lav
text 100 112.9 "class stack (one plan)" center bold size=7.6
poly 14 71.6 106 71.6 106 87.6 14 87.6 thin fill=blue
text 60 77.1 "object a" center bold size=7
poly 14 55.6 106 55.6 106 71.6 14 71.6 thin fill=white
text 60 61.1 "st: 1 3" center size=7
poly 14 39.6 106 39.6 106 55.6 14 55.6 thin fill=white
text 60 45.1 "top = 2" center size=7
poly 144 71.6 236 71.6 236 87.6 144 87.6 thin fill=cream
text 190 77.1 "object b" center bold size=7
poly 144 55.6 236 55.6 236 71.6 144 71.6 thin fill=white
text 190 61.1 "st: 20 40" center size=7
poly 144 39.6 236 39.6 236 55.6 144 55.6 thin fill=white
text 190 45.1 "top = 2" center size=7
line 80 104.6 64 87.6 dash
line 130 104.6 182 87.6 dash
text 125 21 "each object has its own data" center size=7
poly 306 87.6 426 87.6 426 103.6 306 103.6 thin fill=green
text 366 93.1 "functions (only once)" center bold size=7
poly 306 71.6 426 71.6 426 87.6 306 87.6 thin fill=white
text 366 77.1 "push( )" center size=7
poly 306 55.6 426 55.6 426 71.6 306 71.6 thin fill=white
text 366 61.1 "pop( )" center size=7
poly 306 39.6 426 39.6 426 55.6 306 55.6 thin fill=white
text 366 45.1 "stack( )" center size=7
poly 306 23.6 426 23.6 426 39.6 306 39.6 thin fill=white
text 366 29.1 "~stack( )" center size=7
arrow 304 55.6 238 63.6 navy
arrow 304 79.6 238 79.6 navy
text 366 7 "shared by all objects" center size=7
:::

- `a.top = 5;` in main( ) is an **error**: top is private. So nobody can destroy the stack from outside.
- A **constructor** is a special function with the same name as the class. It has no return type and is called automatically when an object is created. It **initializes** the object.
- A **destructor** has the same name with a tilde (~) before it. It is called automatically when the object is destroyed, for example to free memory or to close a file.

### Program 4: Student with marks of two subjects

**Question.** Develop a C++ program using classes to display student name, roll number, marks obtained in two subjects and total score of student.

```
#include <iostream>
#include <string>
using namespace std;

class Student {
    string name;
    int roll;
    float m1, m2;
public:
    void read()
    {
        cout << "Enter name, roll number and marks of two subjects: ";
        cin >> name >> roll >> m1 >> m2;
    }
    void display() const
    {
        cout << "Name        : " << name << endl;
        cout << "Roll number : " << roll << endl;
        cout << "Marks       : " << m1 << ", " << m2 << endl;
        cout << "Total score : " << m1 + m2 << endl;
    }
};
int main()
{
    Student s;
    s.read();
    s.display();
    return 0;
}
```

**Output:**

```
Enter name, roll number and marks of two subjects: Ravi 23 78 85
Name        : Ravi
Roll number : 23
Marks       : 78, 85
Total score : 163
```

### Program 5: Bank employee with deposit and withdraw

**Question.** Develop a C++ program for a bank employee to print the name, the account number and the balance. Print "Invalid balance" if the amount is less than 500. Display the balance after withdraw and deposit.

```
#include <iostream>
#include <string>
using namespace std;

class Account {
    string name;
    long accno;
    double balance;
public:
    Account(string n, long a, double b) { name = n; accno = a; balance = b; }
    bool valid() const { return balance >= 500; }
    void display() const
    {
        cout << "Name: " << name << ", account number: " << accno;
        if (valid()) cout << ", balance: " << balance << endl;
        else cout << ", Invalid balance\n";
    }
    void deposit(double amt) { balance += amt; }
    void withdraw(double amt)
    {
        if (balance - amt < 500) cout << "Not possible: 500 must remain\n";
        else balance -= amt;
    }
};
int main()
{
    string n; long a; double b, d, w;
    cout << "Enter name, account number and balance: ";
    cin >> n >> a >> b;
    Account acc(n, a, b);
    acc.display();
    cout << "Enter the amounts to deposit and to withdraw: ";
    cin >> d >> w;
    acc.deposit(d);  cout << "After deposit  - ";  acc.display();
    acc.withdraw(w); cout << "After withdraw - ";  acc.display();
    acc.withdraw(3200);
    Account low("Kiran", 1205, 300);
    low.display();
    return 0;
}
```

**Output:**

```
Enter name, account number and balance: Meena 1204 5000
Name: Meena, account number: 1204, balance: 5000
Enter the amounts to deposit and to withdraw: 1500 3000
After deposit  - Name: Meena, account number: 1204, balance: 6500
After withdraw - Name: Meena, account number: 1204, balance: 3500
Not possible: 500 must remain
Name: Kiran, account number: 1205, Invalid balance
```

# 1.4 The General Form of a C++ Program

```
#includes
base-class declarations
derived class declarations
nonmember function prototypes
int main( )
{
    //...
}
nonmember function definitions
```

In most larger projects all class declarations are put into a **header file** and included with each module. The member functions are in separate .cpp files. But the general form of the program remains the same.

# 1.5 Classes

The complete general form of a class declaration is:

```
class class-name {
    private data and functions
access-specifier:
    data and functions
access-specifier:
    data and functions
// ...
} object-list;
```

| Access specifier | Who can use the members? |
|---|---|
| **private** (default) | Only the member functions and the friends of the class |
| **protected** | Like private, but also the derived classes (used with inheritance) |
| **public** | All parts of the program |

An access specifier is valid until the next one or until the end of the class. They can be written in any order and as often as we want.

**Restrictions for members:**

- A non-static member variable cannot be an object of the class that is being declared (but it can be a **pointer** to it).
- No member can be declared as auto, extern or register.
- It is good style to make all data private and to use public functions for the access.

## 1.5.1 Structures and classes are related

In C++ a **struct** is also a class type: it can have member functions, constructors and destructors. The only difference: the members of a **class are private by default**, and the members of a **struct are public by default** (for compatibility with C). A struct is normally used only for plain data.

## 1.5.2 Unions and classes are related

A **union** is also a class type. All its data members share the **same memory location**. Like in a struct, the members are public by default. Restrictions: a union cannot inherit another class and cannot be a base class; it cannot have virtual functions, static data members or references.

An **anonymous union** has no name and no variables. Its members are used directly, like normal variables of the block, but they share one location.

# 1.6 Friend Functions

A **friend function** is not a member of a class, but it has access to its **private and protected members**. Its prototype is written inside the class with the keyword **friend**.

### Program 6: One friend of two classes

```
#include <iostream>
using namespace std;

class Girls;                                // forward declaration

class Boys {
    int n; double total;
public:
    Boys(int a, double t) { n = a; total = t; }
    friend double average(Boys b, Girls g);
};
class Girls {
    int n; double total;
public:
    Girls(int a, double t) { n = a; total = t; }
    friend double average(Boys b, Girls g);
};
double average(Boys b, Girls g)             // no Boys:: and no keyword friend
{
    return (b.total + g.total) / (b.n + g.n);
}
int main()
{
    Boys b(30, 1800);
    Girls g(20, 1400);
    cout << "Class average = " << average(b, g) << endl;
    return 0;
}
```

**Output:**

```
Class average = 64
```

- Because Boys uses the name Girls before Girls is declared, a **forward declaration** `class Girls;` is needed.
- A friend is called like a normal function: `average(b, g)`, not `b.average(g)`. It has **no this pointer**, so the objects are passed as arguments.

**Uses of friend functions:**

1. Overloading certain operators.
2. Creating some input and output functions.
3. Two or more classes contain members that are related to each other, so that one function needs the private parts of all of them.

**Restrictions:** a derived class does not inherit friend functions. A friend function cannot have a storage class specifier (static or extern).

A **member function of one class** can be a friend of another class: `friend double Girls::compare(Boys b);`.

## 1.6.1 Friend classes

A class can be a **friend of another class**. Then all member functions of the friend class have access to the private members of the other class.

```
#include <iostream>
using namespace std;

class Marks {
    int theory, lab;
public:
    Marks(int t, int l) { theory = t; lab = l; }
    friend class Result;                    // Result may use theory and lab
};
class Result {
public:
    int total(Marks m) { return m.theory + m.lab; }
    const char *grade(Marks m) { return total(m) >= 40 ? "Pass" : "Fail"; }
};
int main()
{
    Marks m(38, 21);
    Result r;
    cout << "Total " << r.total(m) << ": " << r.grade(m) << endl;
    return 0;
}
```

**Output:**

```
Total 59: Pass
```

- Friendship is **not mutual**: Marks cannot use the private members of Result.
- Friendship is **not inherited** and **not transitive**: a friend of my friend is not my friend.
- Friend classes are rarely used, because they weaken the encapsulation.

# 1.7 Inline Functions

An **inline function** is a short function that is not really called. Its code is **expanded in line** at the point of each call. It is created with the keyword **inline** before the definition.

```
#include <iostream>
using namespace std;

inline int maxi(int a, int b) { return a > b ? a : b; }

class Point {
    int x, y;
public:
    void set(int a, int b) { x = a; y = b; }        // automatically inline
    int getx() const;
    int gety() const;
};
inline int Point::getx() const { return x; }        // explicitly inline
inline int Point::gety() const { return y; }

int main()
{
    Point p;
    p.set(4, 9);
    cout << "Larger coordinate: " << maxi(p.getx(), p.gety()) << endl;
    return 0;
}
```

**Output:**

```
Larger coordinate: 9
```

- **Why?** A function call needs time: the arguments are pushed on the stack, registers are saved, and everything is restored at the return. An inline function has no such **overhead**, so the program is **faster**.
- **Disadvantage:** the code is duplicated at every call, so the program becomes **larger**. Only very small functions should be inline.
- `inline` is only a **request**, not a command. The compiler may ignore it, for example if the function is recursive or contains loops, a switch or static variables.
- A function that is **defined inside the class declaration** is automatically inline, if possible.
- Compared with a **macro** (#define), an inline function checks the types and evaluates each argument only once.

# 1.8 Parameterized Constructors

Arguments can be passed to a constructor to initialize the object when it is created. There are two forms:

```
Book b("Networks", 450);
Book b = Book("Networks", 450);
```

### Program 7: Constructors and a destructor

```
#include <iostream>
#include <string>
using namespace std;

class Book {
    string title;
    int price;
public:
    Book() { title = "no title"; price = 0; }               // default constructor
    Book(string t, int p) { title = t; price = p; }         // parameterized
    Book(int p) { title = "Guide"; price = p; }             // one parameter
    ~Book() { cout << "End of " << title << endl; }
    void show() const { cout << title << ", Rs. " << price << endl; }
};
int main()
{
    Book a;
    Book b("Networks", 450);
    Book c = 199;                       // special case: calls Book(199)
    a.show(); b.show(); c.show();
    return 0;
}
```

**Output:**

```
no title, Rs. 0
Networks, Rs. 450
Guide, Rs. 199
End of Guide
End of Networks
End of no title
```

**One parameter: a special case.** If a constructor has only one parameter, the value can also be given with an equal sign: `Book c = 199;`. It is an **automatic conversion** from the type of the argument to the class. The keyword **explicit** before the constructor prevents it.

**Rules for constructors and destructors:**

| Point | Constructor | Destructor |
|---|---|---|
| Name | Same as the class | ~ and the name of the class |
| Return type | None, not even void | None |
| Arguments | Possible | Not possible |
| Overloading | Possible; many in one class | Only one in a class |
| Called | When the object is created | When the object is destroyed |
| Inherited, virtual | Cannot be virtual | Can be virtual |
| Use | Initialize, allocate memory, open a file | Free memory, close a file |

# 1.9 Static Class Members

Both data and functions of a class can be **static**.

## 1.9.1 Static data members

If a data member is static, **only one copy** of it exists for the whole class, and all objects **share** it. It is created before any object exists and is initialized to zero.

- Inside the class it is only **declared**. It must be **defined** once outside the class, with the scope resolution operator: `int Student::count;`.
- It can be used without an object: `Student::count` (if it is public).
- **Uses:** counting the objects of a class, or controlling the access to a shared resource, such as a file or a printer. They remove the need for global variables.

:::fig A static data member is shared by all the objects
type: draw
size: 460 129
poly 150 87.6 300 87.6 300 111.6 150 111.6 thin fill=green
text 225 96.7 "static count = 3" center bold size=8
text 225 117 "class Student: one copy for all" center size=7.2
line 225 87.6 75 61.6 dash
poly 27 45.6 123 45.6 123 61.6 27 61.6 thin fill=blue
text 75 51.1 "object a" center bold size=7
poly 27 29.6 123 29.6 123 45.6 27 45.6 thin fill=white
text 75 35.1 "roll = 1" center size=7
line 225 87.6 225 61.6 dash
poly 177 45.6 273 45.6 273 61.6 177 61.6 thin fill=blue
text 225 51.1 "object b" center bold size=7
poly 177 29.6 273 29.6 273 45.6 177 45.6 thin fill=white
text 225 35.1 "roll = 2" center size=7
line 225 87.6 375 61.6 dash
poly 327 45.6 423 45.6 423 61.6 327 61.6 thin fill=blue
text 375 51.1 "object c" center bold size=7
poly 327 29.6 423 29.6 423 45.6 327 45.6 thin fill=white
text 375 35.1 "roll = 3" center size=7
text 225 7 "every object has its own roll number" center size=7.2
:::

## 1.9.2 Static member functions

A static member function can be called **without an object**: `class-name::function( )`.

**Restrictions:**

1. It can directly use only the other **static** members of the class.
2. It has no **this** pointer.
3. There cannot be a static and a non-static version of the same function.
4. It cannot be virtual, and it cannot be declared as const or volatile.

### Program 8: Counting the objects

```
#include <iostream>
using namespace std;

class Student {
    int roll;
    static int count;                       // declaration
public:
    Student() { roll = ++count; }
    ~Student() { count--; }
    void show() const { cout << "Roll number " << roll << endl; }
    static int howMany() { return count; }
};
int Student::count = 0;                     // definition

int main()
{
    cout << "Objects at the start: " << Student::howMany() << endl;
    Student a, b;
    a.show(); b.show();
    {
        Student c;
        c.show();
        cout << "Inside the block: " << Student::howMany() << endl;
    }                                       // c is destroyed here
    cout << "After the block: " << Student::howMany() << endl;
    return 0;
}
```

**Output:**

```
Objects at the start: 0
Roll number 1
Roll number 2
Roll number 3
Inside the block: 3
After the block: 2
```

# 1.10 When Constructors and Destructors are Executed

| Object | Constructor | Destructor |
|---|---|---|
| **Local** | When the declaration is executed | When the block ends, in the **reverse order** |
| **Global** | Before main( ) begins, in the order of the declarations in the file | After main( ) has ended, in the reverse order |
| **Dynamic** | With new | With delete |

```
#include <iostream>
using namespace std;

class Show {
    int id;
public:
    Show(int i) { id = i; cout << "Initializing " << id << endl; }
    ~Show() { cout << "Destructing " << id << endl; }
};
Show glob1(1), glob2(2);                    // global objects

int main()
{
    Show local1(3);
    cout << "This is not the first line displayed\n";
    Show local2(4);
    return 0;
}
```

**Output:**

```
Initializing 1
Initializing 2
Initializing 3
This is not the first line displayed
Initializing 4
Destructing 4
Destructing 3
Destructing 2
Destructing 1
```

:::fig Order of the constructors and the destructors
type: draw
size: 460 107
arrow 14 55.6 440 55.6 navy
text 440 61 "time" center italic size=7
poly 17 65.6 55 65.6 55 81.6 17 81.6 thin fill=blue
text 36 71.2 "glob1" center size=6.8
arrow 36 64.6 36 56.6 green
poly 395 29.6 433 29.6 433 45.6 395 45.6 thin fill=blue
text 414 35.2 "glob1" center size=6.8
arrow 414 54.6 414 46.6 red
poly 59 65.6 97 65.6 97 81.6 59 81.6 thin fill=blue
text 78 71.2 "glob2" center size=6.8
arrow 78 64.6 78 56.6 green
poly 353 29.6 391 29.6 391 45.6 353 45.6 thin fill=blue
text 372 35.2 "glob2" center size=6.8
arrow 372 54.6 372 46.6 red
poly 111 65.6 149 65.6 149 81.6 111 81.6 thin fill=cream
text 130 71.2 "local1" center size=6.8
arrow 130 64.6 130 56.6 green
poly 299 29.6 337 29.6 337 45.6 299 45.6 thin fill=cream
text 318 35.2 "local1" center size=6.8
arrow 318 54.6 318 46.6 red
poly 153 65.6 191 65.6 191 81.6 153 81.6 thin fill=cream
text 172 71.2 "local2" center size=6.8
arrow 172 64.6 172 56.6 green
poly 257 29.6 295 29.6 295 45.6 257 45.6 thin fill=cream
text 276 35.2 "local2" center size=6.8
arrow 276 54.6 276 46.6 red
line 104 99.6 104 19.6 dash
line 345 99.6 345 19.6 dash
text 224 95 "main( ) runs" center bold size=7.4
text 56 95 "before main( )" center size=7
text 394 95 "after main( )" center size=7
text 104 7 "above the line: constructors" center size=7
text 345 7 "below the line: destructors, reverse order" center size=7
:::

# 1.11 The Scope Resolution Operator

The operator `::` has two uses:

1. It links a **class name with a member name**: `void stack::push(int x)`. It tells the compiler to which class the member belongs.
2. It allows access to a name in an **enclosing scope** that is hidden by a local declaration of the same name.

```
#include <iostream>
using namespace std;

int i = 100;                                // global i

int main()
{
    int i = 5;                              // local i hides the global i
    cout << "Local i = " << i << endl;
    cout << "Global i = " << ::i << endl;
    ::i++;
    cout << "Global i = " << ::i << endl;
    return 0;
}
```

**Output:**

```
Local i = 5
Global i = 100
Global i = 101
```

**Nested classes** are declared inside another class and are valid only there. **Local classes** are declared inside a function: all their member functions must be defined inside the class, they cannot use the local variables of the function (except static ones), and they have no static data members. Both are seldom used.

# 1.12 Passing Objects to Functions

An object can be passed to a function like any other variable. It is passed by **call by value**: a **copy** of the object is made.

- **Is the constructor called for the copy?** The normal constructor is **not** called. Otherwise the object would be initialized again, and its current state would be lost. Instead the **copy constructor** is called. If the class does not define one, C++ supplies a default one that makes an identical copy, bit by bit.
- **Is the destructor called?** **Yes.** The copy is destroyed when the function ends.

```
#include <iostream>
using namespace std;

class Num {
    int n;
public:
    Num(int a) { n = a; cout << "Constructing " << n << endl; }
    ~Num() { cout << "Destroying " << n << endl; }
    void set(int a) { n = a; }
    int get() const { return n; }
};
void change(Num x)                          // x is a copy
{
    x.set(2);
    cout << "Inside the function: " << x.get() << endl;
}
int main()
{
    Num a(1);
    change(a);
    cout << "In main: " << a.get() << endl;
    return 0;
}
```

**Output:**

```
Constructing 1
Inside the function: 2
Destroying 2
In main: 1
Destroying 1
```

The output shows **one** construction and **two** destructions. The object a in main( ) is not changed.

:::fig An object is passed by value
type: draw
size: 460 101
poly 24 62.6 108 62.6 108 84.6 24 84.6 thin fill=blue
text 66 70.9 "a : n = 1" center size=7.6
text 66 89 "main( )" center bold size=7.2
arrow 108 73.6 186 73.6 navy
text 147 77 "copy constructor" center size=6.8
poly 186 62.6 270 62.6 270 84.6 186 84.6 thin fill=cream
text 228 70.9 "x : n = 1" center size=7.6
text 228 89 "change( )" center bold size=7.2
arrow 228 61.6 228 43.6 navy
text 234 47 "x.set(2)" left size=6.8
poly 186 20.6 270 20.6 270 42.6 186 42.6 thin fill=cream
text 228 28.9 "x : n = 2" center size=7.6
arrow 270 31.6 334 31.6 red
text 302 35 "end" center size=6.8
poly 335 20.6 437 20.6 437 42.6 335 42.6 thin fill=pink
text 386 28.9 "destructor for x" center size=7.4
poly 24 20.6 108 20.6 108 42.6 24 42.6 thin fill=blue
text 66 28.9 "a : n = 1" center size=7.6
arrow 66 61.6 66 43.6 navy
text 66 7 "a is not changed" center italic size=7
text 228 7 "only the copy is changed" center italic size=7
:::

**Possible problem:** if the object has allocated memory and frees it in its destructor, then the destructor of the copy frees the memory that is still used by the original. Solutions: pass a **reference**, or define a **copy constructor** (Module 2).

# 1.13 Returning Objects

A function can **return an object** to the caller. A temporary object is created automatically that holds the returned value. After the value has been returned, this temporary object is destroyed. The same problem with dynamic memory can occur as above.

# 1.14 Object Assignment

If two objects have the **same type**, one can be assigned to the other: `b = a;`. By default, all data members of a are copied into b, **member by member** (bitwise copy). The two objects stay **independent** after the assignment. The assignment operator can be overloaded to change this.

### Program 9: Passing, returning and assigning objects

```
#include <iostream>
using namespace std;

class Time {
    int hr, min;
public:
    Time() { hr = min = 0; }
    Time(int h, int m) { hr = h; min = m; }
    void show() const { cout << hr << " h " << min << " min" << endl; }
    Time add(Time t) const                  // object as argument and as result
    {
        Time r;
        r.min = min + t.min;
        r.hr = hr + t.hr + r.min / 60;
        r.min %= 60;
        return r;
    }
};
int main()
{
    Time a(2, 45), b(1, 30), c, d;
    c = a.add(b);                           // returned object is assigned to c
    d = c;                                  // object assignment
    c = Time(0, 5);
    cout << "c = "; c.show();
    cout << "d = "; d.show();
    return 0;
}
```

**Output:**

```
c = 0 h 5 min
d = 4 h 15 min
```

:::note Common mistakes in this module
- Forgetting the semicolon after the closing brace of a class.
- Forgetting `class-name::` when a member function is defined outside the class.
- Writing a return type for a constructor or a destructor.
- Calling a friend function with an object and a dot. It is not a member.
- Declaring a static data member, but not defining it outside the class.
- Writing `Book b();` to create an object. This declares a function; write `Book b;`.
- Saying that the constructor is called when an object is passed by value. The copy constructor is called, and the destructor.
:::

# 1.15 Practice (with answers)

:::panel
1. **What is the default access of a class and of a struct?** class: private; struct: public.
2. **Can a constructor be private?** Yes, but then objects can be created only by members and friends.
3. **How many copies of a static data member exist for 50 objects?** Only one.
4. **Three local objects a, b, c are created in this order. In which order are they destroyed?** c, b, a.
5. **What does `::x` mean?** The global variable x.
6. **Why has a static member function no this pointer?** It is not called for an object.
7. **When is an inline function a bad idea?** When it is large or is called at many places: the program grows.
8. **Is a friend function affected by the access specifiers private and public?** No. It can be declared in any part of the class.
9. **How many destructors can a class have?** Only one, without arguments.
10. **What happens to b after `b = a; a.set(7);`?** Nothing. b keeps the old value of a.
:::

# Quick Revision

:::panel
- OOP: encapsulation (class), polymorphism (one interface, multiple methods), inheritance (classification).
- cout and cin with the operators << and >>; `using namespace std;`.
- Class: data members and member functions; private by default. struct: public by default.
- Friend function: not a member, no this pointer, can use private members; friend class.
- Inline: expanded at the call; faster but larger; only a request.
- Constructor: same name, no return type, initializes. Destructor: ~name, no arguments.
- Static data: one shared copy, defined outside. Static function: only static members, no this.
- Local objects: destroyed in reverse order. Global objects: constructed before main( ).
- Passing by value: copy constructor and destructor are called. Assignment: member by member.
:::

# 1.16 Important Exam Questions

:::panel
1. Explain the features of object-oriented programming. Compare it with procedure-oriented programming.
2. Explain the general form of a class and of a C++ program.
3. Write a C++ program to implement a stack with a class.
4. What is a friend function? Write a program for a friend function of two classes. What is a friend class?
5. What are inline functions? Write their advantages and restrictions.
6. Explain constructors and destructors. What is a parameterized constructor?
7. Explain static data members and static member functions, with a program.
8. When are constructors and destructors executed? Explain with a program.
9. Explain the scope resolution operator, with examples.
10. How are objects passed to functions and returned from functions? Explain with a program.
11. Explain object assignment.
12. Write a C++ program for a class Student that displays the name, the roll number, the marks and the total.
13. Write a C++ program for a bank account with deposit and withdraw.
:::

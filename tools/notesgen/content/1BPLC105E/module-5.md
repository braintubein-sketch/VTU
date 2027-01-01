---
code: 1BPLC105E
subject: Introduction to C Programming
scheme: VTU 2025 Scheme
module: 5
title: Structures and Pointers
syllabus: Defining a structure, declaring and accessing structure variables and members, structure initialization, copying and comparing structure variables, array of structures, arrays within structures. Pointers: understanding pointers, accessing the address of a variable, declaring and initializing pointer variables, accessing variables through a pointer. (Text: E. Balagurusamy, Programming in ANSI C)
---

# 5.1 Structures

An array can store many items of one type. But the record of a student has a roll number (integer), a name (string) and marks (real number). A **structure** keeps such different items together.

A **structure** is a user-defined data type that groups data items of **different types** under one name. Each item is called a **member** (field).

| Array | Structure |
|---|---|
| All the elements are of the same type | Members can be of different types |
| Derived data type | User-defined data type |
| Elements are reached by an index: `a[2]` | Members are reached by name: `s.marks` |
| It is only declared | It is first defined, and then variables are declared |

**Defining a structure**

```
struct tag_name
{
    data_type member1;
    data_type member2;
    ...
};                               /* the semicolon is necessary */
```

The definition only describes a **template**. It does not occupy any memory.

**Declaring structure variables**

```
struct student s1, s2;           /* after the definition */
```

Variables may also be declared together with the definition, between `}` and `;`.

:::fig Structure variable s1 of type struct student in memory
type: draw
size: 460 55
poly 78 16 142 16 142 38 78 38 thin fill=blue
text 110 24.1 "21" center size=8
poly 142 16 332 16 332 38 142 38 thin fill=cream
text 237 24.1 "Asha" center size=8
poly 332 16 396 16 396 38 332 38 thin fill=green
text 364 24.1 "88.5" center size=8
text 110 43 "roll" center bold size=7.4
text 237 43 "name" center bold size=7.4
text 364 43 "marks" center bold size=7.4
text 110 7 "4 bytes" center size=6.8
text 237 7 "20 bytes" center size=6.8
text 364 7 "4 bytes" center size=6.8
text 70 24 "s1" right bold size=7.6
:::

**Accessing the members**

The **dot operator** (`.`) links a variable with its member: `s1.roll = 21;` or `scanf("%f", &s1.marks);`.

**Initialization**

The values are given in braces, in the order of the members: `struct student s1 = {21, "Asha", 88.5};`. Members that are not given a value become zero.

```
#include <stdio.h>
struct student
{
    int roll;
    char name[20];
    float marks;
};

int main()
{
    struct student s1 = {21, "Asha", 88.5}, s2;
    printf("Enter roll number, name and marks: ");
    scanf("%d %s %f", &s2.roll, s2.name, &s2.marks);
    printf("%d %s %.1f\n", s1.roll, s1.name, s1.marks);
    printf("%d %s %.1f\n", s2.roll, s2.name, s2.marks);
    return 0;
}
```

**Output**

```
Enter roll number, name and marks: 34 Kiran 76.5
21 Asha 88.5
34 Kiran 76.5
```

## 5.1.1 Short name with typedef

`typedef` gives a new name to a type, so that the word `struct` need not be written every time.

```
typedef struct
{
    int day, month, year;
} DATE;

DATE d1 = {15, 8, 1947};
```

## 5.1.2 Size of a structure and slack bytes

The compiler may leave some bytes unused between the members, so that each member begins at an address that the processor can read quickly. These are the **slack bytes**. So the size of a structure can be more than the sum of the sizes of its members.

:::fig struct item in memory: 1 byte + 3 slack bytes + 4 bytes
type: draw
size: 460 54.4
poly 70 16 110 16 110 38 70 38 thin fill=blue
text 90 24.1 "B" center size=8
text 90 7 "byte 0" center size=6.8
poly 110 16 150 16 150 38 110 38 thin fill=grey
text 130 7 "byte 1" center size=6.8
poly 150 16 190 16 190 38 150 38 thin fill=grey
text 170 7 "byte 2" center size=6.8
poly 190 16 230 16 230 38 190 38 thin fill=grey
text 210 7 "byte 3" center size=6.8
poly 230 16 270 16 270 38 230 38 thin fill=cream
text 250 7 "byte 4" center size=6.8
poly 270 16 310 16 310 38 270 38 thin fill=cream
text 290 7 "byte 5" center size=6.8
poly 310 16 350 16 350 38 310 38 thin fill=cream
text 330 7 "byte 6" center size=6.8
poly 350 16 390 16 390 38 350 38 thin fill=cream
text 370 7 "byte 7" center size=6.8
text 90 42.4 "code" center bold size=7.4
text 170 42.4 "slack bytes" center size=7.4
text 310 42.4 "stock = 40" center bold size=7.4
:::

:::note Example 1 (Size of a structure)
```
#include <stdio.h>
struct item
{
    char code;
    int stock;
};

int main()
{
    struct item x = {'B', 40};
    printf("%c %d\n", x.code, x.stock);
    printf("char + int  = %d bytes\n", (int)(sizeof(char) + sizeof(int)));
    printf("struct item = %d bytes\n", (int)sizeof(struct item));
    return 0;
}
```

**Output**

```
B 40
char + int  = 5 bytes
struct item = 8 bytes
```

Three slack bytes follow the member code. The exact size depends on the compiler.
:::

:::note Example 2 (Add two times given in hours and minutes)
```
#include <stdio.h>
struct time
{
    int h, m;
};

int main()
{
    struct time a, b, c;
    printf("Enter two times (hours minutes): ");
    scanf("%d %d %d %d", &a.h, &a.m, &b.h, &b.m);
    c.m = a.m + b.m;
    c.h = a.h + b.h + c.m / 60;         /* 60 minutes make one more hour */
    c.m = c.m % 60;
    printf("Total = %d h %d min\n", c.h, c.m);
    return 0;
}
```

**Output**

```
Enter two times (hours minutes): 2 45 3 30
Total = 6 h 15 min
```

Check: 45 + 30 = 75 minutes = 1 h 15 min, and 2 + 3 + 1 = **6 h**.
:::

# 5.2 Copying and Comparing Structure Variables

**Copying**

Two variables of the **same structure type** can be copied with the assignment operator:

```
s2 = s1;                         /* all the members are copied */
```

Every member is copied, even an array member such as a name. (A normal array cannot be copied like this.)

**Comparing**

C does **not** allow `s1 == s2` or `s1 != s2`. Two structure variables are compared **member by member**. The compiler may leave unused bytes (**slack bytes**) between members, and these bytes have no fixed value. So a direct comparison would not be reliable.

- Numbers are compared with `==`.
- Strings are compared with `strcmp`.

**Operations on members**

A member can be used like any other variable of its type: `s1.marks = s1.marks + 5;`, `s1.roll++;`, `total = s1.marks + s2.marks;`.

**Program**

```
#include <stdio.h>
#include <string.h>
struct book
{
    char title[20];
    int pages;
    float price;
};

int main()
{
    struct book b1 = {"C Basics", 320, 250.0}, b2, b3 = {"C Basics", 280, 250.0};
    b2 = b1;                                          /* copy */
    printf("b2: %s %d %.2f\n", b2.title, b2.pages, b2.price);

    if (strcmp(b1.title, b2.title) == 0 && b1.pages == b2.pages && b1.price == b2.price)
        printf("b1 and b2 are the same\n");
    else
        printf("b1 and b2 are different\n");

    if (strcmp(b1.title, b3.title) == 0 && b1.pages == b3.pages && b1.price == b3.price)
        printf("b1 and b3 are the same\n");
    else
        printf("b1 and b3 are different\n");
    return 0;
}
```

**Output**

```
b2: C Basics 320 250.00
b1 and b2 are the same
b1 and b3 are different
```

b1 and b3 have the same title and price, but their pages differ, so they are different.

## 5.2.1 Lab program 10: employee with the higher salary

**Design**

- A structure `employee` with the members id, name and salary.
- Two variables `e1` and `e2`, read from the keyboard.
- A third variable `high`, which gets a copy of the record with the higher salary.

**Algorithm**

1. Define the structure employee.
2. Read the records of e1 and e2.
3. If e1.salary is greater than or equal to e2.salary, copy e1 into high. Otherwise copy e2 into high.
4. Display the members of high.

**Program**

```
#include <stdio.h>
struct employee
{
    int id;
    char name[20];
    float salary;
};

int main()
{
    struct employee e1, e2, high;
    printf("Enter id, name and salary of employee 1: ");
    scanf("%d %s %f", &e1.id, e1.name, &e1.salary);
    printf("Enter id, name and salary of employee 2: ");
    scanf("%d %s %f", &e2.id, e2.name, &e2.salary);

    if (e1.salary >= e2.salary)
        high = e1;                       /* the whole record is copied */
    else
        high = e2;

    printf("\nEmployee with the higher salary\n");
    printf("Id     : %d\n", high.id);
    printf("Name   : %s\n", high.name);
    printf("Salary : %.2f\n", high.salary);
    return 0;
}
```

**Output**

```
Enter id, name and salary of employee 1: 101 Ravi 42000
Enter id, name and salary of employee 2: 102 Meena 56500

Employee with the higher salary
Id     : 102
Name   : Meena
Salary : 56500.00
```

**Working:** 42000 >= 56500 is false, so e2 is copied into high, and the record of Meena is displayed. If the two salaries are equal, the first record is displayed.

# 5.3 Array of Structures

An array in which every element is a structure is called an **array of structures**. It is used to store the records of many persons or things of the same kind.

```
struct book
{
    char title[30], author[20];
    int copies;
};
struct book b[3];
```

`b[0]`, `b[1]` and `b[2]` are three structure variables. The members of the element i are `b[i].title`, `b[i].author` and `b[i].copies`.

:::fig The array of structures b as a table: one row for each book
type: draw
size: 460 83
text 150 71 "title" center bold size=7.4
text 260 71 "author" center bold size=7.4
text 350 71 "copies" center bold size=7.4
poly 95 47 205 47 205 67 95 67 thin fill=blue
text 150 54.4 "Programming" center size=7.2
poly 205 47 315 47 315 67 205 67 thin fill=cream
text 260 54.4 "Balagurusamy" center size=7.2
poly 315 47 385 47 385 67 315 67 thin fill=green
text 350 54.4 "4" center size=7.2
text 88 54.5 "b[0]" right bold size=7.4
poly 95 27 205 27 205 47 95 47 thin fill=blue
text 150 34.4 "Physics" center size=7.2
poly 205 27 315 27 315 47 205 47 thin fill=cream
text 260 34.4 "Avadhanulu" center size=7.2
poly 315 27 385 27 385 47 315 47 thin fill=green
text 350 34.4 "0" center size=7.2
text 88 34.5 "b[1]" right bold size=7.4
poly 95 7 205 7 205 27 95 27 thin fill=blue
text 150 14.4 "Drawing" center size=7.2
poly 205 7 315 7 315 27 205 27 thin fill=cream
text 260 14.4 "Bhatt" center size=7.2
poly 315 7 385 7 385 27 315 27 thin fill=green
text 350 14.4 "2" center size=7.2
text 88 14.5 "b[2]" right bold size=7.4
:::

**Lab program 14: is the book available?**

```
#include <stdio.h>
#include <string.h>
struct book
{
    char title[30], author[20];
    int copies;
};

int main()
{
    struct book b[50];
    char key[30];
    int n, i, found = 0;
    printf("Number of books: ");
    scanf("%d", &n);
    for (i = 0; i < n; i++)
    {
        printf("Title, author and copies of book %d: ", i + 1);
        scanf("%s %s %d", b[i].title, b[i].author, &b[i].copies);
    }
    printf("Which title do you want? ");
    scanf("%s", key);
    for (i = 0; i < n; i++)
    {
        if (strcmp(b[i].title, key) == 0 && b[i].copies > 0)
        {
            found = 1;
            printf("Available: %s by %s, %d copies\n", b[i].title, b[i].author, b[i].copies);
            break;
        }
    }
    if (!found)
        printf("%s is not available\n", key);
    return 0;
}
```

**Output**

```
Number of books: 3
Title, author and copies of book 1: Programming Balagurusamy 4
Title, author and copies of book 2: Physics Avadhanulu 0
Title, author and copies of book 3: Drawing Bhatt 2
Which title do you want? Drawing
Available: Drawing by Bhatt, 2 copies
```

It is a **linear search** on the member title. If the user asks for Physics, the result is "Physics is not available", because no copy is left.

:::note Example 3 (Average, and the record with the highest value)
```
#include <stdio.h>
struct city
{
    char name[15];
    float rain;                  /* rainfall in mm */
};

int main()
{
    struct city c[4] = {{"Agumbe", 7620}, {"Mysuru", 785},
                        {"Bengaluru", 970}, {"Mangaluru", 3480}};
    int i, max = 0;
    float sum = 0;
    for (i = 0; i < 4; i++)
    {
        sum = sum + c[i].rain;
        if (c[i].rain > c[max].rain)
            max = i;             /* remember the index, not the value */
    }
    printf("Average = %.2f mm\n", sum / 4);
    printf("Highest = %s, %.0f mm\n", c[max].name, c[max].rain);
    return 0;
}
```

**Output**

```
Average = 3213.75 mm
Highest = Agumbe, 7620 mm
```

The index of the largest record is stored, so its name can be printed too. (The rainfall values are only an example.)
:::

# 5.4 Arrays within Structures

A structure can have an **array as a member**. A character array for a name is the simplest case. An array of numbers can be a member too.

```
struct marks
{
    char name[20];
    int sub[3];                  /* array inside the structure */
    int total;
};
struct marks s[2];
```

- `s[0].sub[2]` is the mark of the **first student** in the **third subject**.
- The subscript after the variable selects the student. The subscript after the member selects the subject.

**Program**

```
#include <stdio.h>
struct marks
{
    char name[20];
    int sub[3];
    int total;
};

int main()
{
    struct marks s[2];
    int i, j;
    for (i = 0; i < 2; i++)
    {
        printf("Name and three marks of student %d: ", i + 1);
        scanf("%s", s[i].name);
        s[i].total = 0;
        for (j = 0; j < 3; j++)
        {
            scanf("%d", &s[i].sub[j]);
            s[i].total = s[i].total + s[i].sub[j];
        }
    }
    printf("\n%-10s %5s %8s\n", "Name", "Total", "Average");
    for (i = 0; i < 2; i++)
        printf("%-10s %5d %8.2f\n", s[i].name, s[i].total, s[i].total / 3.0);
    return 0;
}
```

**Output**

```
Name and three marks of student 1: Asha 78 85 92
Name and three marks of student 2: Kiran 66 71 59

Name       Total  Average
Asha         255    85.00
Kiran        196    65.33
```

Check: 78 + 85 + 92 = **255** and 66 + 71 + 59 = **196**.

| Point | Array of structures | Array within a structure |
|---|---|---|
| Meaning | Many records of the same kind | One record that has a list inside it |
| Declaration | `struct marks s[2];` | `int sub[3];` as a member |
| Access | `s[1].total` | `s1.sub[2]` |

Both can be used together: `s[1].sub[2]` is the mark of the **second** student in the **third** subject.

# 5.5 Understanding Pointers

The memory of a computer is a long row of bytes. Each byte has a number, which is its **address**. When a variable is declared, the compiler gives it a place in memory. So every variable has three things: a **name**, a **value** and an **address**.

:::fig Variables in memory (the addresses are an example)
type: draw
size: 460 88
poly 42.5 23.6 117.5 23.6 117.5 47.6 42.5 47.6 thin fill=blue
text 80 32.7 "12" center size=8
text 80 51 "x" center bold size=7.8
text 80 9 "4000" center italic size=7
poly 117.5 23.6 192.5 23.6 192.5 47.6 117.5 47.6 thin fill=green
text 155 32.7 "30" center size=8
text 155 51 "y" center bold size=7.8
text 155 9 "4004" center italic size=7
poly 192.5 23.6 267.5 23.6 267.5 47.6 192.5 47.6 thin fill=white
text 230 51 "" center bold size=7.8
text 230 9 "4008" center italic size=7
poly 267.5 23.6 342.5 23.6 342.5 47.6 267.5 47.6 thin fill=white
text 305 51 "" center bold size=7.8
text 305 9 "4012" center italic size=7
poly 342.5 23.6 417.5 23.6 417.5 47.6 342.5 47.6 thin fill=cream
text 380 32.7 "4000" center size=8
text 380 51 "p" center bold size=7.8
text 380 9 "4016" center italic size=7
text 34 30.5 "value" right size=7
text 34 48.5 "name" right size=7
text 34 7 "address" right italic size=7
pline 392 48.6 392 71.6 66 71.6 navy
arrow 66 71.6 66 49.6 navy
text 230 76 "p has the address of x, so p points to x" center size=7
:::

A **pointer** is a variable that stores the **memory address** of another variable.

Every variable is stored in some memory location, and each location has an address. In the figure the variable `stock` has the value 85 and the address 6420. The pointer `p` has the value 6420, so `p` **points to** `stock`.

:::fig The pointer p holds the address of stock
type: draw
size: 460 54
text 130 42 "p" center bold size=7.6
poly 95 16 165 16 165 36 95 36 thin fill=cream
text 130 23.1 "6420" center size=8
text 130 7 "address 6880" center italic size=6.8
arrow 165 26 289 26 navy
text 228 31 "points to" center size=7
text 325 42 "stock" center bold size=7.6
poly 290 16 360 16 360 36 290 36 thin fill=blue
text 325 23.1 "85" center size=8
text 325 7 "address 6420" center italic size=6.8
:::

**Accessing the address of a variable**

The **address operator** `&` gives the address: `p = &stock;`. It can be used only with a variable or an array element, not with a constant or an expression.

**Declaring a pointer**

```
data_type *pointer_name;
int *p;                          /* p can point to an int */
float *x;                        /* x can point to a float */
```

The `\*` tells that the variable is a pointer. The data type is the type of the variable it points to.

**Initializing a pointer**

```
int stock = 85;
int *p;
p = &stock;                   /* or: int *p = &stock; */
```

- The types must agree: an `int` pointer must be given the address of an `int` variable.
- A pointer that is not initialized has an unknown address and must not be used. `p = NULL;` makes it point to nothing.

**Accessing a variable through its pointer**

The **indirection operator** `\*` gives the value stored at the address: `n = \*p;` is the same as `n = stock;`. Similarly `\*p = 200;` changes stock to 200.

```
#include <stdio.h>

int main()
{
    int stock = 85, n;
    int *p = &stock;
    n = *p;                                  /* value at the address in p */
    printf("n = %d\n", n);
    *p = 200;                                /* changes stock */
    printf("stock = %d\n", stock);
    if (p == &stock)
        printf("p holds the address of stock\n");
    return 0;
}
```

**Output**

```
n = 85
stock = 200
p holds the address of stock
```

An address is printed with the format `%p`. It may be different each time the program is run.

**Advantages of pointers**

- A function can return more than one value and can change the variables of the calling function.
- Arrays and strings are handled more efficiently.
- Memory can be allocated while the program is running (dynamic memory).
- They are needed for linked lists, trees and other data structures.
- They reduce the length and the execution time of a program.

## 5.5.1 The operators & and *

| Expression | Meaning | Value in the figure of memory |
|---|---|---|
| `x` | Value of x | 12 |
| `&x` | Address of x | 4000 |
| `p` | Value of p, that is, the address of x | 4000 |
| `\*p` | Value at the address 4000 | 12 |
| `&p` | Address of p itself | 4016 |
| `\*&x` | The same as x | 12 |

`&` and `\*` are opposite to each other: one goes from the variable to its address, and the other goes from the address to the variable.

:::note Example 4 (Trace of a program with two pointers)
```
#include <stdio.h>

int main()
{
    int x = 12, y = 30;
    int *p = &x, *q = &y;
    *p = *p + 5;                 /* x = 17 */
    printf("x = %d, y = %d\n", x, y);
    *q = *p * 2;                 /* y = 34 */
    printf("x = %d, y = %d\n", x, y);
    q = p;                       /* now q also points to x */
    *q = 50;                     /* x = 50, y is not changed */
    printf("x = %d, y = %d\n", x, y);
    printf("%d\n", p == q);      /* both have the same address */
    return 0;
}
```

**Output**

```
x = 17, y = 30
x = 17, y = 34
x = 50, y = 34
1
```

`\*q = \*p` copies a **value**. `q = p` copies an **address**, so both the pointers point to the same variable.
:::

:::note Example 5 (Pointers in expressions)
```
#include <stdio.h>

int main()
{
    int a = 12, b = 4, s;
    int *p = &a, *q = &b;
    printf("%d\n", *p * *q - 6);
    printf("%d\n", 4 * - *q / *p + 10);
    s = *p / *q;
    printf("%d\n", s);
    *q = *q + 3;
    (*p)++;
    printf("a = %d, b = %d\n", a, b);
    return 0;
}
```

**Output**

```
42
9
3
a = 13, b = 7
```

- `\*p \* \*q - 6` is 12 × 4 − 6 = 42.
- `4 \* - \*q / \*p + 10` is 4 × (−4)/12 + 10 = −16/12 + 10 = −1 + 10 = 9.
- A blank is needed in `\*p / \*q`, because `/\*` would begin a comment.
- The brackets in `(\*p)++` are necessary. `\*p++` moves the pointer, not the value.
:::

# 5.6 Programs with Pointers

**Lab program 11: addition using pointers**

```
#include <stdio.h>

int main()
{
    int a, b, sum;
    int *p = &a, *q = &b;                /* p points to a, q points to b */
    printf("Enter two numbers: ");
    scanf("%d %d", p, q);                /* p and q are already addresses */
    sum = *p + *q;
    printf("Sum = %d\n", sum);
    return 0;
}
```

**Output**

```
Enter two numbers: 25 17
Sum = 42
```

`\*p` is the value of a and `\*q` is the value of b, so `\*p + \*q` is a + b.

**Call by reference**

When the **addresses** of the variables are passed to a function, the formal parameters must be pointers. The function then works on the original variables, not on copies. So the changes remain after the function ends.

:::fig Call by reference: x and y point to a and b, so the originals are exchanged
type: draw
size: 460 119
text 114 107 "Before the exchange" center bold size=7.8
text 60 89 "a" center bold size=7.6
poly 25 63 95 63 95 83 25 83 thin fill=blue
text 60 70.1 "25" center size=8
text 168 89 "b" center bold size=7.6
poly 133 63 203 63 203 83 133 83 thin fill=green
text 168 70.1 "17" center size=8
poly 25 16 95 16 95 34 25 34 thin fill=cream
text 60 22.4 "address of a" center size=7.2
poly 133 16 203 16 203 34 133 34 thin fill=cream
text 168 22.4 "address of b" center size=7.2
text 60 7 "x" center bold size=7.6
text 168 7 "y" center bold size=7.6
arrow 60 34 60 62.5 navy
arrow 168 34 168 62.5 navy
text 346 107 "After the exchange" center bold size=7.8
text 292 89 "a" center bold size=7.6
poly 257 63 327 63 327 83 257 83 thin fill=blue
text 292 70.1 "17" center size=8
text 400 89 "b" center bold size=7.6
poly 365 63 435 63 435 83 365 83 thin fill=green
text 400 70.1 "25" center size=8
poly 257 16 327 16 327 34 257 34 thin fill=cream
text 292 22.4 "address of a" center size=7.2
poly 365 16 435 16 435 34 365 34 thin fill=cream
text 400 22.4 "address of b" center size=7.2
text 292 7 "x" center bold size=7.6
text 400 7 "y" center bold size=7.6
arrow 292 34 292 62.5 navy
arrow 400 34 400 62.5 navy
:::

```
#include <stdio.h>
void exchange(int *x, int *y);

int main()
{
    int a, b;
    printf("Enter a and b: ");
    scanf("%d %d", &a, &b);
    exchange(&a, &b);                    /* addresses are passed */
    printf("After exchange: a = %d, b = %d\n", a, b);
    return 0;
}

void exchange(int *x, int *y)
{
    int temp;
    temp = *x;                           /* temp = a */
    *x = *y;                             /* a = b    */
    *y = temp;                           /* b = temp */
}
```

**Output**

```
Enter a and b: 25 17
After exchange: a = 17, b = 25
```

| Call by value | Call by reference |
|---|---|
| Values are passed | Addresses are passed |
| The function works on copies | The function works on the original variables |
| Actual parameters do not change | Actual parameters can change |
| `exchange(a, b)` has no effect in main | `exchange(&a, &b)` exchanges a and b |

:::note Example 6 (One function, two results)
A return statement sends back only one value. With pointers, a function can send back as many as are needed.

```
#include <stdio.h>
void divide(int a, int b, int *q, int *r);

int main()
{
    int a, b, quo, rem;
    printf("Enter two numbers: ");
    scanf("%d %d", &a, &b);
    divide(a, b, &quo, &rem);
    printf("Quotient = %d, remainder = %d\n", quo, rem);
    return 0;
}

void divide(int a, int b, int *q, int *r)
{
    *q = a / b;                  /* stored in quo */
    *r = a % b;                  /* stored in rem */
}
```

**Output**

```
Enter two numbers: 17 5
Quotient = 3, remainder = 2
```
:::

:::note Common mistakes in this module
- Leaving out the semicolon after the closing brace of a structure definition.
- Giving a value to a member inside the definition.
- Writing `student.roll` with the tag name. The dot needs a variable: `s1.roll`.
- Comparing two structure variables with `==`.
- Writing `&s1.name` with `%s` in scanf. Only `s1.name` is needed for a string.
- Using a pointer that has not been given an address.
- Giving the address of a float to an int pointer.
- Writing `p = 200;` in place of `\*p = 200;`.
- Calling `exchange(a, b)` where addresses are needed: `exchange(&a, &b)`.
:::

# 5.7 Practice (with answers)

:::panel
1. How many members can be reached with `struct marks s[2];`, where the members are name, sub[3] and total? Count each subject separately. (**2 × 5 = 10**)
2. Write the statement that reads the second subject of the first student. (**`scanf("%d", &s[0].sub[1]);`**)
3. `int x = 8, \*p = &x; \*p = \*p \* 3;` What is x? (**24**)
4. `int a = 5, b = 9, \*p = &a, \*q = &b; p = q; \*p = 1;` Find a and b. (**a = 5, b = 1**)
5. x is stored at 5000 and has the value 75, and `p = &x`. Find `p`, `\*p` and `&x`. (**5000, 75, 5000**)
6. Two times are 4 h 50 min and 1 h 25 min. Find their sum. (**6 h 15 min**)
7. Is `s2 = s1;` allowed for two structure variables of the same type? (**Yes**)
:::

# Quick Revision

:::panel
- **Structure:** different types under one name. Define, declare, and use the dot operator.
- **Initialization:** values in braces, in the order of the members.
- **Copy** with `=`; **compare** member by member, with `strcmp` for strings.
- **Array of structures:** `b[i].title`. **Array in a structure:** `s1.sub[j]`.
- **Slack bytes** make a structure larger than the sum of its members.
- **Pointer:** a variable that stores an address. `&` gives the address, `\*` gives the value at it.
- **Declare** `int \*p;`, **initialize** `p = &x;`, **use** `\*p`.
- **Call by reference:** addresses are passed, so the original variables change.
:::

# 5.8 Important Exam Questions

:::panel
1. What is a structure? How is it different from an array?
2. Explain how a structure is defined, declared, initialized and accessed.
3. Explain how structure variables are copied and compared.
4. Write a C program to display the record of the employee with the higher salary among two employees.
5. Explain the array of structures. Write a program to check whether a book is available.
6. Explain arrays within structures with a program.
7. What is a pointer? Explain the declaration and initialization of pointers.
8. Explain the operators `&` and `\*` with an example.
9. How is a variable accessed through its pointer? Explain with a program.
10. Write a C program to add two numbers using pointers.
11. Explain call by value and call by reference with programs.
12. List the advantages of pointers.
:::

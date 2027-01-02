---
code: 1BCS305
subject: Data Structures and Applications
scheme: VTU 2025 Scheme
module: 1
title: Introduction, Arrays, Structures and Sparse Matrices
syllabus: Introduction: Data Structures, Classifications (Primitive and Non-Primitive). Pointers and Dynamic Memory Allocation, Arrays, Dynamically Allocated Arrays, Structures and Unions, Polynomials. Sparse Matrices: Sparse Matrix Representation and Transposing a Matrix. (Textbook: E. Horowitz, S. Sahni and S. Anderson-Freed, Fundamentals of Data Structures in C, 2nd edition, sections 1.2, 2.1 to 2.4, 2.5.2, 2.5.3) 
---

# 1.1 Introduction to Data Structures

**Data** are values or sets of values, such as a mark, a name or a date. A program is useful only when its data are arranged so that they can be found and changed quickly.

A **data structure** is a way of organizing data in the memory of a computer, together with the **relations** between the items and the **operations** that can be done on them. The choice of the data structure decides how simple and how fast a program is:

**Algorithm + Data structure = Program**

**Examples:** a list of marks is kept in an array. The pages opened in a browser are kept in a stack, because Back must return to the last page. Print jobs wait in a queue. The folders of a disk form a tree. Cities and roads form a graph.

## 1.1.1 Classification of data structures

:::fig Classification of data structures
type: draw
size: 450 158
poly 177 131 273 131 273 149 177 149 thin fill=pink
text 225 137.2 "Data structures" center bold size=7.8
poly 62 95 158 95 158 113 62 113 thin fill=blue
text 110 101.3 "Primitive" center bold size=7.6
poly 277 95 373 95 373 113 277 113 thin fill=blue
text 325 101.3 "Non-primitive" center bold size=7.6
line 225 131 225 122 navy
line 110 122 325 122 navy
arrow 110 122 110 113 navy
arrow 325 122 325 113 navy
poly 16 58 60 58 60 74 16 74 thin fill=cream
text 38 63.6 "integer" center size=6.8
arrow 38 84 38 74 navy
poly 64 58 108 58 108 74 64 74 thin fill=cream
text 86 63.6 "float" center size=6.8
arrow 86 84 86 74 navy
poly 112 58 156 58 156 74 112 74 thin fill=cream
text 134 63.6 "character" center size=6.8
arrow 134 84 134 74 navy
poly 160 58 204 58 204 74 160 74 thin fill=cream
text 182 63.6 "pointer" center size=6.8
arrow 182 84 182 74 navy
line 110 95 110 84 navy
line 38 84 182 84 navy
poly 244 58 306 58 306 74 244 74 thin fill=green
text 275 63.4 "Linear" center bold size=7.2
arrow 275 84 275 74 navy
poly 354 58 416 58 416 74 354 74 thin fill=green
text 385 63.4 "Non-linear" center bold size=7.2
arrow 385 84 385 74 navy
line 325 95 325 84 navy
line 275 84 385 84 navy
line 275 58 275 46 navy
line 385 58 385 46 navy
poly 207 18 241 18 241 34 207 34 thin fill=white
text 224 23.6 "array" center size=6.8
arrow 224 46 224 34 navy
poly 245 18 279 18 279 34 245 34 thin fill=white
text 262 23.6 "list" center size=6.8
arrow 262 46 262 34 navy
poly 281 18 315 18 315 34 281 34 thin fill=white
text 298 23.6 "stack" center size=6.8
arrow 298 46 298 34 navy
poly 319 18 353 18 353 34 319 34 thin fill=white
text 336 23.6 "queue" center size=6.8
arrow 336 46 336 34 navy
poly 357 18 391 18 391 34 357 34 thin fill=white
text 374 23.6 "tree" center size=6.8
arrow 374 46 374 34 navy
poly 395 18 429 18 429 34 395 34 thin fill=white
text 412 23.6 "graph" center size=6.8
arrow 412 46 412 34 navy
line 224 46 336 46 navy
line 374 46 412 46 navy
:::

**Primitive data structures** are the basic types that the machine instructions can work on directly: **integer, floating-point number, character and pointer**. In C they are `int`, `float`, `double`, `char` and the pointer types.

**Non-primitive data structures** are built from the primitive ones. They hold a group of values. They are of two kinds:

- **Linear:** the items form a **sequence**. Every item except the first has one item before it, and every item except the last has one item after it. Examples: **array, linked list, stack, queue**.
- **Non-linear:** an item may be connected with **several** other items, so they do not form a sequence. Examples: **tree, graph**.

| Point | Primitive | Non-primitive |
|---|---|---|
| Meaning | Basic types of the language | Built from the basic types |
| Contents | One value | A group of values, of the same or of different types |
| Operations | Directly by machine instructions | By functions that the programmer writes |
| Size | Fixed for each type | Depends on the number of items |
| Examples | int, float, char, pointer | array, structure, list, stack, queue, tree, graph |

Data structures may also be called **static**, if the size is fixed when the program is compiled (array), or **dynamic**, if they can grow and shrink while the program runs (linked list).

## 1.1.2 Operations on data structures

| Operation | Meaning |
|---|---|
| **Traversing** | Visiting every item exactly once, for example to print it |
| **Searching** | Finding the place of an item with a given value |
| **Inserting** | Adding a new item |
| **Deleting** | Removing an item |
| **Sorting** | Arranging the items in order |
| **Merging** | Combining two sorted groups into one sorted group |

An **abstract data type (ADT)** is a data type described only by its objects and its operations. It says **what** each operation does, but not **how** the data are stored or how the operations are written. A stack, for example, is an ADT with the operations push and pop. It can be implemented with an array or with a linked list.

# 1.2 Pointers

A **pointer** is a variable whose value is the **address** of another variable. For every type T in C there is a type **pointer to T**.

Two operators are used with pointers:

- **&** is the **address operator**: `&i` is the address of i.
- **\*** is the **dereferencing (indirection) operator**: `\*pi` is the variable to which pi points.

:::fig The pointer pi holds the address of i
type: draw
size: 450 60
poly 92 20 148 20 148 40 92 40 thin fill=cream
text 120 27.1 "1000" center bold size=8
poly 272 20 328 20 328 40 272 40 thin fill=blue
text 300 27.1 "10" center bold size=8
arrow 148 30 272 30 navy
text 120 45.4 "pi" center bold size=8
text 300 45.4 "i" center bold size=8
text 120 9.4 "address 2000" center size=6.8
text 300 9.4 "address 1000" center size=6.8
text 210 35.4 "points to" center italic size=7
:::

```
int i, *pi;       /* i is an integer, pi is a pointer to an integer */
pi = &i;          /* pi now holds the address of i */
i = 10;           /* these two statements */
*pi = 10;         /* do the same thing */
```

**The null pointer** points to no object or function. It is written `NULL` and has the value 0 in a test:

```
if (pi == NULL)   /* the same as if (!pi) */
```

**What can be done with pointers**

- A pointer can be assigned to another pointer of the same type, and compared with it.
- An integer can be added or subtracted: if p points to a[2], then p + 1 points to a[3]. C multiplies the integer by the size of the object.
- Two pointers into the same array can be subtracted. The result is the number of elements between them.
- A pointer can be passed to a function, so that the function can change a variable of the caller (**call by reference**).
- A pointer may point to another pointer: `int \*\*p`.

```
#include <stdio.h>

void swap(int *x, int *y)          /* x and y are pointers */
{
    int temp = *x;
    *x = *y;
    *y = temp;
}

int main(void)
{
    int a = 5, b = 9, list[] = {10, 20, 30, 40};
    int *p = list;

    swap(&a, &b);
    printf("a = %d, b = %d\n", a, b);
    printf("*p = %d, *(p + 2) = %d, p[3] = %d\n", *p, *(p + 2), p[3]);
    p++;
    printf("after p++: *p = %d, index = %d\n", *p, (int)(p - list));
    return 0;
}
```

**Output**

```
a = 9, b = 5
*p = 10, *(p + 2) = 30, p[3] = 40
after p++: *p = 20, index = 1
```

**Pointers can be dangerous.** A pointer that is used before it gets a valid address may read or destroy any part of the memory. Good habits: set a pointer to `NULL` when it does not point to an object, and use an explicit type cast when one pointer type is changed into another.

# 1.3 Dynamic Memory Allocation

Often the amount of memory that a program needs is known only when it runs. C gives the program memory from an area called the **heap**. The functions are declared in `stdlib.h`:

| Function | What it does |
|---|---|
| `malloc(size)` | Allocates size bytes and returns a pointer to the first byte. The contents are **not initialized**. |
| `calloc(n, size)` | Allocates memory for n objects of the given size, and sets **all bits to 0** |
| `realloc(p, s)` | Changes the size of the memory pointed to by p to s bytes. The old contents are kept (up to the smaller size). The block may move. |
| `free(p)` | Returns the memory to the system |

If there is not enough memory, `malloc`, `calloc` and `realloc` return **NULL**. So the result must always be tested. Macros make this short:

```
#define MALLOC(p, s) \
    if (!((p) = malloc(s))) { \
        fprintf(stderr, "Insufficient memory\n"); \
        exit(EXIT_FAILURE); \
    }
```

Then `MALLOC(pi, sizeof(int));` allocates one integer and stops the program if this fails. `CALLOC(p, n, s)` and `REALLOC(p, s)` are written in the same way.

```
#include <stdio.h>
#include <stdlib.h>

int main(void)
{
    int i, *p, *q;

    p = malloc(3 * sizeof(int));           /* room for three integers */
    if (p == NULL) exit(EXIT_FAILURE);
    for (i = 0; i < 3; i++) p[i] = 10 * (i + 1);

    q = realloc(p, 5 * sizeof(int));       /* now room for five */
    if (q == NULL) exit(EXIT_FAILURE);
    p = q;
    p[3] = 40; p[4] = 50;
    for (i = 0; i < 5; i++) printf("%d ", p[i]);
    printf("\n");
    free(p);

    p = calloc(4, sizeof(int));            /* four integers, all zero */
    if (p == NULL) exit(EXIT_FAILURE);
    for (i = 0; i < 4; i++) printf("%d ", p[i]);
    printf("\n");
    free(p);
    return 0;
}
```

**Output**

```
10 20 30 40 50 
0 0 0 0 
```

**Two common errors**

- **Memory leak (lost storage):** if a pointer to an allocated block is changed before `free`, no pointer leads to the block any more, and it can never be returned.
- **Dangling reference:** if a block is freed, every other pointer that still holds its address is a dangling pointer. It must not be used.

| Point | malloc | calloc |
|---|---|---|
| Arguments | One: number of bytes | Two: number of objects and size of one |
| Initial contents | Not defined | All bits 0 |
| Speed | Slightly faster | Slightly slower, because the memory is cleared |
| Example | `malloc(10 \* sizeof(int))` | `calloc(10, sizeof(int))` |

# 1.4 Arrays

An **array** is a set of pairs **<index, value>**: for every index there is one value. In mathematics this is called a **correspondence** or a mapping. In most languages the elements of an array have the **same type** and are stored in **consecutive memory locations**.

**The array as an abstract data type**

| Operation | Result |
|---|---|
| **Create(j, list)** | An array of j dimensions. list gives the size of each dimension. The items are undefined. |
| **Retrieve(A, i)** | The item with the index i, if i is in the index set; otherwise an error |
| **Store(A, i, x)** | The array A with the new pair <i, x> in it, if i is in the index set; otherwise an error |

**Arrays in C.** The declaration

```
int list[5], *plist[5];
```

gives an array of five integers and an array of five pointers to integers. The indices start at **0**, so the elements are list[0] to list[4].

:::fig Storage of the array int list[5]
type: draw
size: 450 60
poly 110 30 160 30 160 50 110 50 thin fill=blue
text 135 37.5 "list[0]" center bold size=7
poly 160 30 210 30 210 50 160 50 thin fill=blue
text 185 37.5 "list[1]" center bold size=7
poly 210 30 260 30 260 50 210 50 thin fill=blue
text 235 37.5 "list[2]" center bold size=7
poly 260 30 310 30 310 50 260 50 thin fill=blue
text 285 37.5 "list[3]" center bold size=7
poly 310 30 360 30 360 50 310 50 thin fill=blue
text 335 37.5 "list[4]" center bold size=7
text 135 19.4 "α" center size=7
text 185 19.4 "α + 4" center size=7
text 235 19.4 "α + 8" center size=7
text 285 19.4 "α + 12" center size=7
text 335 19.4 "α + 16" center size=7
text 100 19.4 "address" right italic size=6.8
text 235 5.4 "with sizeof(int) = 4 bytes" center italic size=6.8
:::

If the **base address** of list is α, the address of list[i] is

**address of list[i] = α + i × sizeof(int)**

The name `list` is a pointer to list[0]. So `list + i` is the same as `&list[i]`, and `\*(list + i)` is the same as `list[i]`. C does **not check** whether an index is inside the array. The programmer must do it.

**Arrays as parameters.** When an array is passed to a function, only the **address of its first element** is copied. So the function works on the original array, and its size must be passed as another parameter.

```
#include <stdio.h>

float sum(float list[], int n)     /* list[] is the same as *list */
{
    int i;
    float temp = 0;
    for (i = 0; i < n; i++)
        temp += list[i];
    return temp;
}

int main(void)
{
    float marks[] = {72.5f, 64, 81.5f, 90};
    int i, n = sizeof(marks) / sizeof(marks[0]);

    for (i = 0; i < n; i++)
        printf("marks[%d] = %.1f\n", i, *(marks + i));
    printf("sum = %.1f, average = %.2f\n", sum(marks, n), sum(marks, n) / n);
    return 0;
}
```

**Output**

```
marks[0] = 72.5
marks[1] = 64.0
marks[2] = 81.5
marks[3] = 90.0
sum = 308.0, average = 77.00
```

:::note Example 1 (address of an element)
**Question.** An array `double d[50]` starts at the address 2000, and a double has 8 bytes. Find the address of d[12] and the last byte of the array.

**Solution.** Address of d[12] = 2000 + 12 × 8 = **2096**.
The array has 50 × 8 = 400 bytes, so its last byte is at 2000 + 400 − 1 = **2399**.
:::

# 1.5 Dynamically Allocated Arrays

## 1.5.1 One-dimensional arrays

With `#define MAX\_SIZE 100` the size of an array is fixed in the program. If it is too small the program fails, and if it is too large memory is wasted. It is better to **ask for the size at run time** and to allocate the array then:

```
int i, n, *list;
printf("Enter the number of numbers to generate: ");
scanf("%d", &n);
if (n < 1) {
    fprintf(stderr, "Improper value of n\n");
    exit(EXIT_FAILURE);
}
MALLOC(list, n * sizeof(int));
```

The program now fails only if n < 1 or if there is not enough memory. The array is used in the normal way: list[0], list[1], and so on.

## 1.5.2 Two-dimensional arrays

C represents a two-dimensional array as a one-dimensional array in which **every element is itself a one-dimensional array**. For

```
int x[3][5];
```

x is an array of length 3. Each of x[0], x[1] and x[2] is an array of five integers. To find x[i][j], C first uses the **pointer in x[i]**, and then the element j of that row.

:::fig A 3 × 5 array as an array of arrays
type: draw
size: 450 102
poly 57 49 83 49 83 67 57 67 thin fill=white
text 70 55.1 "x" center bold size=8
arrow 83 58 118 76 navy
poly 118 66 152 66 152 86 118 86 thin fill=cream
text 135 73.5 "x[0]" center bold size=7
arrow 152 76 200 76 navy
poly 200 67.5 230 67.5 230 84.5 200 84.5 thin fill=blue
text 215 73.8 "x[0][0]" center size=6.2
poly 230 67.5 260 67.5 260 84.5 230 84.5 thin fill=blue
text 245 73.8 "x[0][1]" center size=6.2
poly 260 67.5 290 67.5 290 84.5 260 84.5 thin fill=blue
text 275 73.8 "x[0][2]" center size=6.2
poly 290 67.5 320 67.5 320 84.5 290 84.5 thin fill=blue
text 305 73.8 "x[0][3]" center size=6.2
poly 320 67.5 350 67.5 350 84.5 320 84.5 thin fill=blue
text 335 73.8 "x[0][4]" center size=6.2
poly 118 42 152 42 152 62 118 62 thin fill=cream
text 135 49.5 "x[1]" center bold size=7
arrow 152 52 200 52 navy
poly 200 43.5 230 43.5 230 60.5 200 60.5 thin fill=blue
text 215 49.8 "x[1][0]" center size=6.2
poly 230 43.5 260 43.5 260 60.5 230 60.5 thin fill=blue
text 245 49.8 "x[1][1]" center size=6.2
poly 260 43.5 290 43.5 290 60.5 260 60.5 thin fill=blue
text 275 49.8 "x[1][2]" center size=6.2
poly 290 43.5 320 43.5 320 60.5 290 60.5 thin fill=blue
text 305 49.8 "x[1][3]" center size=6.2
poly 320 43.5 350 43.5 350 60.5 320 60.5 thin fill=blue
text 335 49.8 "x[1][4]" center size=6.2
poly 118 18 152 18 152 38 118 38 thin fill=cream
text 135 25.5 "x[2]" center bold size=7
arrow 152 28 200 28 navy
poly 200 19.5 230 19.5 230 36.5 200 36.5 thin fill=blue
text 215 25.8 "x[2][0]" center size=6.2
poly 230 19.5 260 19.5 260 36.5 230 36.5 thin fill=blue
text 245 25.8 "x[2][1]" center size=6.2
poly 260 19.5 290 19.5 290 36.5 260 36.5 thin fill=blue
text 275 25.8 "x[2][2]" center size=6.2
poly 290 19.5 320 19.5 320 36.5 290 36.5 thin fill=blue
text 305 25.8 "x[2][3]" center size=6.2
poly 320 19.5 350 19.5 350 36.5 320 36.5 thin fill=blue
text 335 25.8 "x[2][4]" center size=6.2
text 135 91.4 "row pointers" center italic size=6.8
text 275 91.4 "rows" center italic size=6.8
:::

A two-dimensional array is made at run time in the same way: first the array of **row pointers**, and then the **rows**.

```
#include <stdio.h>
#include <stdlib.h>

int **make2dArray(int rows, int cols)
{
    int **x, i;
    x = malloc(rows * sizeof(*x));             /* the row pointers */
    if (x == NULL) exit(EXIT_FAILURE);
    for (i = 0; i < rows; i++) {
        x[i] = malloc(cols * sizeof(**x));     /* one row */
        if (x[i] == NULL) exit(EXIT_FAILURE);
    }
    return x;
}

int main(void)
{
    int **a, r, c, i, j;

    printf("Rows and columns: ");
    scanf("%d%d", &r, &c);
    a = make2dArray(r, c);
    for (i = 0; i < r; i++)
        for (j = 0; j < c; j++)
            a[i][j] = 10 * i + j;
    for (i = 0; i < r; i++) {
        for (j = 0; j < c; j++) printf("%4d", a[i][j]);
        printf("\n");
    }
    for (i = 0; i < r; i++) free(a[i]);        /* first the rows */
    free(a);                                   /* then the pointers */
    return 0;
}
```

**Output**

```
Rows and columns: 2 3
   0   1   2
  10  11  12
```

**calloc and realloc** are also useful for arrays. `x = calloc(n, sizeof(int));` gives an array of n integers that are all 0. `realloc` makes an array longer when it is full, as will be done for stacks and queues.

# 1.6 Structures and Unions

## 1.6.1 Structures

An array holds items of the same type. A **structure** groups items of **different types** under one name. Each item (**member** or field) has a type and a name.

```
struct {
    char  name[10];
    int   age;
    float salary;
} person;
```

The members are reached with the **dot operator**: `person.age = 20;`. A string member is set with `strcpy(person.name, "asha");`.

**typedef** makes a new type name, so that several variables can be declared easily:

```
typedef struct {
    char  name[10];
    int   age;
    float salary;
} humanBeing;

humanBeing person1, person2;
```

**Rules:**

- A structure can be **assigned**: `person1 = person2;` copies all the members.
- Two structures **cannot be compared** with `==` or `!=`. A function must compare them member by member.
- A structure can be a member of another structure (**nested structure**): `person1.dob.month = 2;`.
- If p is a pointer to a structure, a member is reached with the **arrow operator**: `p->age`, which means `(\*p).age`.

```
#include <stdio.h>
#include <string.h>

typedef struct { int day, month, year; } date;
typedef struct {
    char name[10];
    int  age;
    date dob;                      /* a structure inside a structure */
} humanBeing;

int humansEqual(humanBeing p, humanBeing q)
{   /* returns 1 if p and q are the same person, otherwise 0 */
    if (strcmp(p.name, q.name)) return 0;
    if (p.age != q.age) return 0;
    if (p.dob.day != q.dob.day || p.dob.month != q.dob.month) return 0;
    return p.dob.year == q.dob.year;
}

int main(void)
{
    humanBeing a = {"asha", 19, {12, 5, 2007}}, b, *p = &b;

    b = a;                         /* all the members are copied */
    printf("%s\n", humansEqual(a, b) ? "same person" : "different");
    p->age = 20;                   /* the same as b.age = 20 */
    printf("%s, %d and %d\n", humansEqual(a, b) ? "same person" : "different",
           a.age, b.age);
    return 0;
}
```

**Output**

```
same person
different, 19 and 20
```

## 1.6.2 Unions

A **union** is declared like a structure, but its members **share the same memory**. Only **one member is active** at a time. It is used when an item can have one of several forms.

```
typedef struct {
    enum {student, teacher} kind;    /* the tag: which member is valid */
    union {
        int   usnNumber;             /* only for a student */
        float salary;                /* only for a teacher */
    } u;
} member;
```

For a variable m we write `m.kind = student; m.u.usnNumber = 45;`. C does not check that the right member is used, so the program keeps a **tag** such as kind.

| Point | Structure | Union |
|---|---|---|
| Keyword | `struct` | `union` |
| Memory | Every member has its own place | All the members share one place |
| Size | At least the sum of the sizes of the members | The size of the largest member (plus padding) |
| Use of members | All can be used at the same time | Only one is valid at a time |
| Change of a member | Does not affect the others | Overwrites the others |

## 1.6.3 Internal implementation of structures

The members of a structure are stored **in the order of their declaration**, with increasing addresses. There may be **holes (padding)** between them or at the end, because an `int` must often start at an address that is a multiple of 4. So two structures with the same members can have different sizes.

:::fig Two structures with the same members (grey = padding)
type: draw
size: 450 80
text 152 59.4 "char a; int b; char c;" right size=7
poly 160 54 175 54 175 70 160 70 thin fill=pink
text 167.5 59.6 "a" center bold size=6.8
text 167.5 46.4 "0" center size=5.8
poly 175 54 190 54 190 70 175 70 thin fill=grey
text 182.5 46.4 "1" center size=5.8
poly 190 54 205 54 205 70 190 70 thin fill=grey
text 197.5 46.4 "2" center size=5.8
poly 205 54 220 54 220 70 205 70 thin fill=grey
text 212.5 46.4 "3" center size=5.8
poly 220 54 235 54 235 70 220 70 thin fill=blue
text 227.5 59.6 "b" center bold size=6.8
text 227.5 46.4 "4" center size=5.8
poly 235 54 250 54 250 70 235 70 thin fill=blue
text 242.5 59.6 "b" center bold size=6.8
text 242.5 46.4 "5" center size=5.8
poly 250 54 265 54 265 70 250 70 thin fill=blue
text 257.5 59.6 "b" center bold size=6.8
text 257.5 46.4 "6" center size=5.8
poly 265 54 280 54 280 70 265 70 thin fill=blue
text 272.5 59.6 "b" center bold size=6.8
text 272.5 46.4 "7" center size=5.8
poly 280 54 295 54 295 70 280 70 thin fill=green
text 287.5 59.6 "c" center bold size=6.8
text 287.5 46.4 "8" center size=5.8
poly 295 54 310 54 310 70 295 70 thin fill=grey
text 302.5 46.4 "9" center size=5.8
poly 310 54 325 54 325 70 310 70 thin fill=grey
text 317.5 46.4 "10" center size=5.8
poly 325 54 340 54 340 70 325 70 thin fill=grey
text 332.5 46.4 "11" center size=5.8
text 350 59.4 "12 bytes" left bold size=7.4
text 152 21.4 "int b; char a; char c;" right size=7
poly 160 16 175 16 175 32 160 32 thin fill=blue
text 167.5 21.6 "b" center bold size=6.8
text 167.5 8.4 "0" center size=5.8
poly 175 16 190 16 190 32 175 32 thin fill=blue
text 182.5 21.6 "b" center bold size=6.8
text 182.5 8.4 "1" center size=5.8
poly 190 16 205 16 205 32 190 32 thin fill=blue
text 197.5 21.6 "b" center bold size=6.8
text 197.5 8.4 "2" center size=5.8
poly 205 16 220 16 220 32 205 32 thin fill=blue
text 212.5 21.6 "b" center bold size=6.8
text 212.5 8.4 "3" center size=5.8
poly 220 16 235 16 235 32 220 32 thin fill=pink
text 227.5 21.6 "a" center bold size=6.8
text 227.5 8.4 "4" center size=5.8
poly 235 16 250 16 250 32 235 32 thin fill=green
text 242.5 21.6 "c" center bold size=6.8
text 242.5 8.4 "5" center size=5.8
poly 250 16 265 16 265 32 250 32 thin fill=grey
text 257.5 8.4 "6" center size=5.8
poly 265 16 280 16 280 32 265 32 thin fill=grey
text 272.5 8.4 "7" center size=5.8
text 350 21.4 "8 bytes" left bold size=7.4
:::

:::note Example 2 (size of a structure)
**Question.** A char has 1 byte, and an int has 4 bytes and is aligned at multiples of 4. Find the sizes of `struct {char a; int b; char c;}` and `struct {int b; char a; char c;}`.

**Solution.** First structure: a at 0, padding 1 to 3, b at 4 to 7, c at 8, padding 9 to 11. Size = **12 bytes**.
Second structure: b at 0 to 3, a at 4, c at 5, padding 6 and 7. Size = **8 bytes**.
A union of an int and a char would need 4 bytes.
:::

## 1.6.4 Self-referential structures

A structure in which one or more members are **pointers to the structure itself** is a **self-referential structure**. It is the basis of linked lists and trees.

```
typedef struct list {
    char         data;
    struct list *link;          /* points to another list node */
} list;

list item1, item2, item3;
item1.data = 'a'; item2.data = 'b'; item3.data = 'c';
item1.link = &item2;            /* a -> b */
item2.link = &item3;            /* b -> c */
item3.link = NULL;
```

# 1.7 Polynomials

An array can also represent an **ordered (linear) list** of items. An important example is a **polynomial**: a sum of terms, each of the form **a x^{e}**. Here x is the variable, a is the **coefficient** and e is the **exponent**. The largest exponent of a term with a nonzero coefficient is the **degree**.

If A(x) = Σ a_{i}x^{i} and B(x) = Σ b_{i}x^{i}, then A(x) + B(x) = Σ (a_{i} + b_{i})x^{i}.

**Operations of the ADT:** Zero( ), IsZero(p), Coef(p, e), LeadExp(p), Attach(p, c, e), Remove(p, e), SingleMult(p, c, e), Add(p, q), Mult(p, q).

## 1.7.1 First representation: an array of coefficients

```
#define MAX_DEGREE 101
typedef struct {
    int   degree;
    float coef[MAX_DEGREE];
} polynomial;
```

The terms are stored in **decreasing order of exponents**: for a polynomial a of degree n, `a.coef[i]` is the coefficient of x^{n−i}. The operations are simple, but **much memory is wasted** if the degree is large and most coefficients are zero, as in x^{1000} + 1.

## 1.7.2 Second representation: one global array of terms

Only the **nonzero terms** are stored. All the polynomials share one array, and each one is given by the indices of its first and last term.

```
#define MAX_TERMS 100
typedef struct {
    float coef;
    int   expon;
} polynomial;
polynomial terms[MAX_TERMS];
int avail = 0;                  /* the next free place */
```

For A(x) = 5x^{50} + 2x^{3} + 7 and B(x) = 4x^{3} + 6x^{2} + 1:

:::fig Two polynomials in the global array terms
type: draw
size: 450 94
poly 100 46 138 46 138 62 100 62 thin fill=blue
text 119 51.3 "5" center bold size=7.6
poly 100 30 138 30 138 46 100 46 thin fill=blue
text 119 35.3 "50" center bold size=7.6
text 119 22.4 "0" center size=6.6
poly 138 46 176 46 176 62 138 62 thin fill=blue
text 157 51.3 "2" center bold size=7.6
poly 138 30 176 30 176 46 138 46 thin fill=blue
text 157 35.3 "3" center bold size=7.6
text 157 22.4 "1" center size=6.6
poly 176 46 214 46 214 62 176 62 thin fill=blue
text 195 51.3 "7" center bold size=7.6
poly 176 30 214 30 214 46 176 46 thin fill=blue
text 195 35.3 "0" center bold size=7.6
text 195 22.4 "2" center size=6.6
poly 214 46 252 46 252 62 214 62 thin fill=cream
text 233 51.3 "4" center bold size=7.6
poly 214 30 252 30 252 46 214 46 thin fill=cream
text 233 35.3 "3" center bold size=7.6
text 233 22.4 "3" center size=6.6
poly 252 46 290 46 290 62 252 62 thin fill=cream
text 271 51.3 "6" center bold size=7.6
poly 252 30 290 30 290 46 252 46 thin fill=cream
text 271 35.3 "2" center bold size=7.6
text 271 22.4 "4" center size=6.6
poly 290 46 328 46 328 62 290 62 thin fill=cream
text 309 51.3 "1" center bold size=7.6
poly 290 30 328 30 328 46 290 46 thin fill=cream
text 309 35.3 "0" center bold size=7.6
text 309 22.4 "5" center size=6.6
poly 328 46 366 46 366 62 328 62 thin fill=white
poly 328 30 366 30 366 46 328 46 thin fill=white
text 347 22.4 "6" center size=6.6
poly 366 46 404 46 404 62 366 62 thin fill=white
poly 366 30 404 30 404 46 366 46 thin fill=white
text 385 22.4 "7" center size=6.6
text 92 51.4 "coef" right bold size=7.2
text 92 35.4 "expon" right bold size=7.2
arrow 119 78 119 63 navy
text 119 81.4 "startA" center size=7
arrow 195 78 195 63 navy
text 195 81.4 "finishA" center size=7
arrow 233 78 233 63 navy
text 233 81.4 "startB" center size=7
arrow 309 78 309 63 navy
text 309 81.4 "finishB" center size=7
arrow 347 78 347 63 navy
text 347 81.4 "avail" center size=7
text 157 7.4 "A(x)" center bold size=7.4
text 271 7.4 "B(x)" center bold size=7.4
line 102 17 212 17 navy
line 216 17 326 17 navy
:::

The number of nonzero terms of A is finishA − startA + 1. A polynomial with n nonzero terms needs 2n numbers and the two indices. If **all** the terms are nonzero, this representation needs about **twice** the memory of the first one.

## 1.7.3 Addition of two polynomials

The two lists are scanned together, like a merge:

1. Compare the exponents of the present terms of A and B.
2. If A has the **smaller** exponent, attach the term of B and advance in B.
3. If the exponents are **equal**, add the coefficients. Attach the term if the sum is not zero. Advance in both.
4. If A has the **larger** exponent, attach the term of A and advance in A.
5. At the end, attach the terms that remain in A or in B.

```
#include <stdio.h>
#include <stdlib.h>
#define MAX_TERMS 100
#define COMPARE(x, y) (((x) < (y)) ? -1 : ((x) == (y)) ? 0 : 1)

typedef struct { float coef; int expon; } polynomial;
polynomial terms[MAX_TERMS] = {{5, 50}, {2, 3}, {7, 0}, {4, 3}, {6, 2}, {1, 0}};
int avail = 6;

void attach(float coefficient, int exponent)
{   /* add a new term to the polynomial */
    if (avail >= MAX_TERMS) {
        fprintf(stderr, "Too many terms in the polynomial\n");
        exit(EXIT_FAILURE);
    }
    terms[avail].coef = coefficient;
    terms[avail++].expon = exponent;
}

void padd(int startA, int finishA, int startB, int finishB,
          int *startD, int *finishD)
{   /* add A(x) and B(x) to obtain D(x) */
    float coefficient;
    *startD = avail;
    while (startA <= finishA && startB <= finishB)
        switch (COMPARE(terms[startA].expon, terms[startB].expon)) {
        case -1:                             /* a expon < b expon */
            attach(terms[startB].coef, terms[startB].expon);
            startB++;
            break;
        case 0:                              /* equal exponents */
            coefficient = terms[startA].coef + terms[startB].coef;
            if (coefficient)
                attach(coefficient, terms[startA].expon);
            startA++; startB++;
            break;
        case 1:                              /* a expon > b expon */
            attach(terms[startA].coef, terms[startA].expon);
            startA++;
        }
    for (; startA <= finishA; startA++)      /* rest of A(x) */
        attach(terms[startA].coef, terms[startA].expon);
    for (; startB <= finishB; startB++)      /* rest of B(x) */
        attach(terms[startB].coef, terms[startB].expon);
    *finishD = avail - 1;
}

void print(int s, int f)
{
    for (; s <= f; s++)
        printf("%g x^%d%s", terms[s].coef, terms[s].expon, s < f ? " + " : "\n");
}

int main(void)
{
    int startD, finishD;
    padd(0, 2, 3, 5, &startD, &finishD);
    printf("A = "); print(0, 2);
    printf("B = "); print(3, 5);
    printf("D = "); print(startD, finishD);
    return 0;
}
```

**Output**

```
A = 5 x^50 + 2 x^3 + 7 x^0
B = 4 x^3 + 6 x^2 + 1 x^0
D = 5 x^50 + 6 x^3 + 6 x^2 + 8 x^0
```

**Analysis.** Let m and n be the numbers of nonzero terms in A and B. In each turn of the while loop startA or startB or both increase, so there are at most m + n − 1 turns. The two for loops add the rest. The time is **O(m + n)**.

# 1.8 Sparse Matrices

A matrix with m rows and n columns has m × n elements. If **many of the elements are zero**, it is a **sparse matrix**. Storing it as a two-dimensional array wastes memory and time. A 1000 × 1000 matrix with only 2000 nonzero elements needs a million places, but only 2000 hold useful data.

## 1.8.1 Representation by triples

Each nonzero element is stored as a **triple <row, col, value>**. The triples are kept in an array, ordered **by rows, and inside a row by columns**. The first place a[0] holds the number of rows, the number of columns and the number of nonzero elements.

```
#define MAX_TERMS 101            /* maximum number of terms + 1 */
typedef struct {
    int row;
    int col;
    int value;
} term;
term a[MAX_TERMS];
```

Take this matrix with 5 rows, 6 columns and 8 nonzero elements:

$$ A = ⟦0 & 0 & 9 & 0 & 0 & 4; 0 & 7 & 0 & 0 & 0 & 0; 5 & 0 & 0 & 3 & 0 & 0; 0 & 6 & 0 & 0 & 8 & 0; 0 & 0 & 2 & 0 & 0 & 0⟧

| Place | row | col | value | Place | row | col | value |
|---|---|---|---|---|---|---|---|
| **a[0]** | 5 | 6 | 8 | **b[0]** | 6 | 5 | 8 |
| a[1] | 0 | 2 | 9 | b[1] | 0 | 2 | 5 |
| a[2] | 0 | 5 | 4 | b[2] | 1 | 1 | 7 |
| a[3] | 1 | 1 | 7 | b[3] | 1 | 3 | 6 |
| a[4] | 2 | 0 | 5 | b[4] | 2 | 0 | 9 |
| a[5] | 2 | 3 | 3 | b[5] | 2 | 4 | 2 |
| a[6] | 3 | 1 | 6 | b[6] | 3 | 2 | 3 |
| a[7] | 3 | 4 | 8 | b[7] | 4 | 3 | 8 |
| a[8] | 4 | 2 | 2 | b[8] | 5 | 0 | 4 |

The left half is the matrix A, and the right half is its **transpose B**, in the same order by rows.

## 1.8.2 Transposing a matrix

To transpose a matrix, the rows and columns are interchanged: element a[i][j] becomes b[j][i]. It is not enough to exchange row and col in every triple, because then the triples are no longer in the order of rows.

**Simple method:** for all the elements in column 0 of A, place them in row 0 of B. Then do the same for column 1, and so on. Since A is ordered by rows, the elements of one column are found in the right order.

```
void transpose(term a[], term b[])
{   /* b is set to the transpose of a */
    int n, i, j, currentb;
    n = a[0].value;                   /* number of elements */
    b[0].row = a[0].col;              /* rows in b = columns in a */
    b[0].col = a[0].row;              /* columns in b = rows in a */
    b[0].value = n;
    if (n > 0) {
        currentb = 1;
        for (i = 0; i < a[0].col; i++)        /* by the columns of a */
            for (j = 1; j <= n; j++)          /* elements of column i */
                if (a[j].col == i) {
                    b[currentb].row = a[j].col;
                    b[currentb].col = a[j].row;
                    b[currentb].value = a[j].value;
                    currentb++;
                }
    }
}
```

The triples are scanned once for every column, so the time is **O(columns × elements)**. For a matrix with rows × columns nonzero elements this becomes O(columns^{2} × rows), which is worse than the O(rows × columns) of a normal array.

## 1.8.3 Fast transpose

A little extra memory makes it much faster. First count the elements in every column of A. These counts are the sizes of the rows of B, so the **starting position** of each row of B is known in advance:

- rowTerms[i] = number of elements in column i of A
- startingPos[0] = 1 and **startingPos[i] = startingPos[i − 1] + rowTerms[i − 1]**

For the matrix A above:

| i (column of A) | 0 | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|---|
| **rowTerms** | 1 | 2 | 2 | 1 | 1 | 1 |
| **startingPos** | 1 | 2 | 4 | 6 | 7 | 8 |

Now every triple of A can be moved directly to its place in B, in **one scan**.

```
#include <stdio.h>
#define MAX_TERMS 101
#define MAX_COL 50
typedef struct { int row, col, value; } term;

void fastTranspose(term a[], term b[])
{   /* the transpose of a is placed in b */
    int rowTerms[MAX_COL], startingPos[MAX_COL];
    int i, j, numCols = a[0].col, numTerms = a[0].value;
    b[0].row = numCols;
    b[0].col = a[0].row;
    b[0].value = numTerms;
    if (numTerms > 0) {
        for (i = 0; i < numCols; i++)
            rowTerms[i] = 0;
        for (i = 1; i <= numTerms; i++)
            rowTerms[a[i].col]++;
        startingPos[0] = 1;
        for (i = 1; i < numCols; i++)
            startingPos[i] = startingPos[i - 1] + rowTerms[i - 1];
        for (i = 1; i <= numTerms; i++) {
            j = startingPos[a[i].col]++;
            b[j].row = a[i].col;
            b[j].col = a[i].row;
            b[j].value = a[i].value;
        }
    }
}

int main(void)
{
    term a[MAX_TERMS] = {{5, 6, 8}, {0, 2, 9}, {0, 5, 4}, {1, 1, 7}, {2, 0, 5},
                         {2, 3, 3}, {3, 1, 6}, {3, 4, 8}, {4, 2, 2}};
    term b[MAX_TERMS];
    int i;

    fastTranspose(a, b);
    for (i = 0; i <= b[0].value; i++)
        printf("b[%d]  %d  %d  %d\n", i, b[i].row, b[i].col, b[i].value);
    return 0;
}
```

**Output**

```
b[0]  6  5  8
b[1]  0  2  5
b[2]  1  1  7
b[3]  1  3  6
b[4]  2  0  9
b[5]  2  4  2
b[6]  3  2  3
b[7]  4  3  8
b[8]  5  0  4
```

**Analysis.** There are four loops one after the other. They run numCols, numTerms, numCols − 1 and numTerms times. So the time is **O(columns + elements)**. Even for a full matrix this is only O(columns × rows), the same as for a normal array.

:::note Example 3 (is the triple form worth it?)
**Question.** A 200 × 300 matrix of integers has 900 nonzero elements. An integer needs 4 bytes. Compare the memory of the two-dimensional array and of the triples. From how many nonzero elements on is the triple form no longer better?

**Solution.** Two-dimensional array: 200 × 300 × 4 = **240 000 bytes**.
Triples: (900 + 1) × 3 × 4 = **10 812 bytes**, about 4.5% of it.
The triple form needs 12(t + 1) bytes. 12(t + 1) < 240 000 gives t < 19 999. So with **20 000 or more** nonzero elements, one third of all, the normal array is better.
:::

:::note Example 4 (addition of polynomials by hand)
**Question.** Show the steps of padd for A(x) = 3x^{14} + 2x^{8} + 1 and B(x) = 8x^{14} − 2x^{8} + 10x^{6}.

**Solution.** The exponents of the present terms are compared:

| A term | B term | Comparison | Attached to D |
|---|---|---|---|
| 3x^{14} | 8x^{14} | equal | 11x^{14} |
| 2x^{8} | −2x^{8} | equal, sum 0 | nothing |
| 1 (x^{0}) | 10x^{6} | A smaller | 10x^{6} |
| 1 | none | rest of A | 1 |

**D(x) = 11x^{14} + 10x^{6} + 1.**
:::

:::note Common mistakes in this module
- `\*p` must not be used before p has a valid address. Always set or allocate the pointer first.
- The result of `malloc`, `calloc` and `realloc` must be tested for NULL.
- Write `malloc(n \* sizeof(int))`, not `malloc(n)`. The argument is the number of bytes.
- A two-dimensional array made with `malloc` is freed in the opposite order: first the rows, then the array of pointers.
- Structures cannot be compared with `==`. Compare them member by member.
- In the triple form a[0] does not hold an element. It holds the numbers of rows, columns and nonzero elements.
- Exchanging row and col in every triple is not the transpose yet: the triples must also be in the order of rows.
:::

# 1.9 Practice (with answers)

:::panel
1. **Is a pointer a primitive or a non-primitive data structure?** Primitive.
2. **Classify: queue, graph, array, tree.** Linear: queue, array. Non-linear: graph, tree.
3. **int a[10]; the base address is 1000 and an int has 4 bytes. Find the address of a[7].** 1000 + 7 × 4 = 1028.
4. **What is the difference between `malloc` and `calloc`?** calloc takes two arguments and sets the memory to zero. malloc does not initialize it.
5. **What is a dangling pointer?** A pointer that holds the address of memory that was already freed.
6. **What is the size of a union of `char c[10]` and `int i` (4-byte alignment)?** 12 bytes: the largest member has 10 bytes, rounded up to a multiple of 4.
7. **How many numbers are stored for x^{1000} + 1 in the two representations?** With an array of coefficients: 1001 coefficients and the degree. With terms: 4 numbers and two indices.
8. **In `padd`, A has 4 nonzero terms and B has 6. What is the largest number of terms in D?** 10.
9. **A sparse matrix has rowTerms = 2, 0, 3, 1. Find startingPos.** 1, 3, 3, 6.
10. **What is the time of the simple transpose and of the fast transpose?** O(columns × elements) and O(columns + elements).
:::

# Quick Revision

:::panel
- Data structure: organization of data + relations + operations. ADT: what the operations do, not how.
- Primitive: int, float, char, pointer. Non-primitive: linear (array, list, stack, queue) and non-linear (tree, graph).
- `&` gives the address, `\*` gives the object. NULL points to nothing.
- malloc: bytes, not initialized. calloc: n objects, set to 0. realloc: new size. free: give back.
- Address of list[i] = base + i × size of one element.
- Two-dimensional array at run time: an array of row pointers and one array for each row.
- Structure: own memory for every member. Union: shared memory, one active member.
- Self-referential structure: has a pointer to its own type.
- Polynomial: coefficients in an array, or <coef, expon> terms in a global array with start and finish. padd is O(m + n).
- Sparse matrix: triples <row, col, value> ordered by rows; a[0] = rows, columns, number of elements.
- Fast transpose: rowTerms, startingPos[i] = startingPos[i − 1] + rowTerms[i − 1]; O(columns + elements).
:::

# 1.10 Important Exam Questions

:::panel
1. Define a data structure. Explain the classification of data structures with a neat diagram.
2. Differentiate between primitive and non-primitive data structures, and between linear and non-linear ones.
3. What is a pointer? Explain the pointer operators and pointer arithmetic with a program.
4. Explain the dynamic memory allocation functions malloc, calloc, realloc and free with examples.
5. Explain the array as an ADT. How is the address of an element computed?
6. How are one-dimensional and two-dimensional arrays allocated dynamically? Write a function for a two-dimensional array.
7. Differentiate between structures and unions with examples.
8. What is a self-referential structure? Give an example.
9. Explain the two representations of polynomials with arrays. Write a function to add two polynomials.
10. What is a sparse matrix? Explain its representation by triples with an example.
11. Write a function to transpose a sparse matrix and analyse its time.
12. Explain the fast transpose of a sparse matrix with rowTerms and startingPos.
:::

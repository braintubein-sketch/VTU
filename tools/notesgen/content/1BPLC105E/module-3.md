---
code: 1BPLC105E
subject: Introduction to C Programming
scheme: VTU 2025 Scheme
module: 3
title: Arrays and Strings
syllabus: Declaration and initialization of one-dimensional and two-dimensional arrays, example programs using arrays. Strings: declaring and initializing string variables, reading strings from the terminal, writing strings to the screen, arithmetic operations on characters, comparison of two strings, string-handling functions. (Text: E. Balagurusamy, Programming in ANSI C)
---

# 3.1 One-dimensional Arrays

To store the ages of 50 students we would need 50 variables: `age1`, `age2` and so on. An array stores all of them under **one name**, and a loop can work on them.

An **array** is a group of related data items of the **same type** that share one name. The items are stored in **continuous memory locations**. Each item is reached by its **index** (subscript), which begins at **0**.

**Declaration**

```
type variable-name[size];
int marks[5];                 /* elements marks[0] to marks[4] */
```

:::fig The array marks in memory (4 bytes for each int; the addresses are an example)
type: draw
size: 460 52
poly 90 16 154 16 154 36 90 36 thin fill=cream
text 122 23.1 "67" center size=8
text 122 7 "marks[0]" center size=6.8
poly 154 16 218 16 218 36 154 36 thin fill=cream
text 186 23.1 "89" center size=8
text 186 7 "marks[1]" center size=6.8
poly 218 16 282 16 282 36 218 36 thin fill=cream
text 250 23.1 "45" center size=8
text 250 7 "marks[2]" center size=6.8
poly 282 16 346 16 346 36 282 36 thin fill=cream
text 314 23.1 "92" center size=8
text 314 7 "marks[3]" center size=6.8
poly 346 16 410 16 410 36 346 36 thin fill=cream
text 378 23.1 "78" center size=8
text 378 7 "marks[4]" center size=6.8
text 122 40 "2000" center italic size=6.6
text 186 40 "2004" center italic size=6.6
text 250 40 "2008" center italic size=6.6
text 314 40 "2012" center italic size=6.6
text 378 40 "2016" center italic size=6.6
text 82 23 "value" right size=6.8
text 82 40 "address" right italic size=6.6
:::

**Initialization**

1. At **compile time**: `int marks[5] = {67, 89, 45, 92, 78};`
   - If fewer values are given, the remaining elements become zero.
   - The size may be left out: `int a[] = {1, 2, 3};` makes an array of 3 elements.
2. At **run time**, with a loop: `for (i = 0; i < n; i++) scanf("%d", &a[i]);`

C does not check the limits of an array. Using `marks[5]` in an array of size 5 is an error that the compiler may not report.

**Program**

```
#include <stdio.h>

int main()
{
    int a[50], n, i, sum = 0, large;
    printf("How many numbers? ");
    scanf("%d", &n);
    printf("Enter %d numbers: ", n);
    for (i = 0; i < n; i++)
        scanf("%d", &a[i]);
    large = a[0];
    for (i = 0; i < n; i++)
    {
        sum = sum + a[i];
        if (a[i] > large)
            large = a[i];
    }
    printf("Sum = %d\n", sum);
    printf("Average = %.2f\n", (float)sum / n);
    printf("Largest = %d\n", large);
    return 0;
}
```

**Output**

```
How many numbers? 5
Enter 5 numbers: 67 89 45 92 78
Sum = 371
Average = 74.20
Largest = 92
```

`(float)sum` changes the sum into a real number, so that the fraction of the average is not lost.

**Address of an element**

The elements are next to one another in memory, so the address of any element can be calculated:

address of a[i] = address of a[0] + i × size of one element

If `marks[0]` is at 2000 and an int has 4 bytes, `marks[3]` is at 2000 + 3 × 4 = **2012**.

:::note Example 1 (Numbers above the average)
The numbers are needed twice: first to find the average and then to compare them with it. So they must be stored in an array.

```
#include <stdio.h>

int main()
{
    int a[50], n, i, sum = 0, count = 0;
    float avg;
    printf("How many numbers? ");
    scanf("%d", &n);
    printf("Enter the numbers: ");
    for (i = 0; i < n; i++)
    {
        scanf("%d", &a[i]);
        sum = sum + a[i];
    }
    avg = (float)sum / n;
    printf("Average = %.2f\nAbove the average: ", avg);
    for (i = 0; i < n; i++)
        if (a[i] > avg)
        {
            printf("%d ", a[i]);
            count++;
        }
    printf("\nCount = %d\n", count);
    return 0;
}
```

**Output**

```
How many numbers? 6
Enter the numbers: 12 45 30 27 50 16
Average = 30.00
Above the average: 45 50 
Count = 2
```

Check: 12 + 45 + 30 + 27 + 50 + 16 = 180 and 180/6 = **30**. The number 30 itself is not above the average.
:::

:::note Example 2 (Reverse an array in the same array)
The first element is exchanged with the last, the second with the last but one, and so on up to the middle.

```
#include <stdio.h>

int main()
{
    int a[] = {3, 8, 5, 9, 1}, n = 5, i, temp;
    for (i = 0; i < n / 2; i++)
    {
        temp = a[i];
        a[i] = a[n - 1 - i];
        a[n - 1 - i] = temp;
    }
    printf("Reversed: ");
    for (i = 0; i < n; i++)
        printf("%d ", a[i]);
    printf("\n");
    return 0;
}
```

**Output**

```
Reversed: 1 9 5 8 3 
```
:::

# 3.2 Searching an Array

**Linear search** compares the key with each element of the array, one after another, from the first element. The search ends when the key is found or when the array ends. The array need not be sorted.

:::fig Linear search for the key 38
type: draw
size: 460 76
poly 74 16 126 16 126 36 74 36 thin fill=white
text 100 23.1 "25" center size=8
text 100 7 "a[0]" center size=6.8
poly 126 16 178 16 178 36 126 36 thin fill=white
text 152 23.1 "12" center size=8
text 152 7 "a[1]" center size=6.8
poly 178 16 230 16 230 36 178 36 thin fill=white
text 204 23.1 "60" center size=8
text 204 7 "a[2]" center size=6.8
poly 230 16 282 16 282 36 230 36 thin fill=green
text 256 23.1 "38" center size=8
text 256 7 "a[3]" center size=6.8
poly 282 16 334 16 334 36 282 36 thin fill=grey
text 308 23.1 "71" center size=8
text 308 7 "a[4]" center size=6.8
poly 334 16 386 16 386 36 334 36 thin fill=grey
text 360 23.1 "9" center size=8
text 360 7 "a[5]" center size=6.8
arrow 100 60 100 37.5 navy
text 100 64 "not equal" center size=6.6
arrow 152 60 152 37.5 navy
text 152 64 "not equal" center size=6.6
arrow 204 60 204 37.5 navy
text 204 64 "not equal" center size=6.6
arrow 256 60 256 37.5 navy
text 256 64 "equal: stop" center size=6.6
:::

**Algorithm**

1. Read n, the n elements and the key.
2. For i = 0 to n − 1: if a[i] is equal to the key, note the position and leave the loop.
3. If the key was found, print its position. Otherwise print "not found".

**Lab program 4: linear search**

```
#include <stdio.h>

int main()
{
    int a[50], n, key, i, pos = -1;
    printf("Enter the number of elements: ");
    scanf("%d", &n);
    printf("Enter the elements: ");
    for (i = 0; i < n; i++)
        scanf("%d", &a[i]);
    printf("Enter the key: ");
    scanf("%d", &key);
    for (i = 0; i < n; i++)
    {
        if (a[i] == key)
        {
            pos = i;
            break;
        }
    }
    if (pos >= 0)
        printf("%d found at position %d\n", key, pos + 1);
    else
        printf("%d not found\n", key);
    return 0;
}
```

**Output**

```
Enter the number of elements: 6
Enter the elements: 25 12 60 38 71 9
Enter the key: 38
38 found at position 4
```

In the best case the key is the first element (1 comparison). In the worst case it is the last element or absent (n comparisons).

:::note Example 3 (Binary search in a sorted array)
If the array is **sorted**, the key is compared with the middle element. If they are not equal, one half of the array can be left out. This is repeated until the key is found or nothing is left.

```
#include <stdio.h>

int main()
{
    int a[] = {9, 12, 25, 38, 60, 71, 84}, low = 0, high = 6, mid, key;
    printf("Enter the key: ");
    scanf("%d", &key);
    while (low <= high)
    {
        mid = (low + high) / 2;
        if (a[mid] == key)
        {
            printf("%d found at position %d\n", key, mid + 1);
            return 0;
        }
        if (key > a[mid])
            low = mid + 1;          /* search the right half */
        else
            high = mid - 1;         /* search the left half */
    }
    printf("%d not found\n", key);
    return 0;
}
```

**Output**

```
Enter the key: 38
38 found at position 4
```

For 1000 elements, binary search needs at most 10 comparisons, but linear search may need 1000.
:::

# 3.3 Sorting an Array

**Bubble sort** compares each pair of neighbouring elements and exchanges them if they are in the wrong order. After the first pass the largest element is at the end. After the second pass the second largest is in its place, and so on. For n elements, n − 1 passes are needed.

**Example: 40, 10, 50, 20**

| Pass | Comparisons and exchanges | Array after the pass |
|---|---|---|
| 1 | 40 > 10: exchange; 40 < 50; 50 > 20: exchange | 10, 40, 20, 50 |
| 2 | 10 < 40; 40 > 20: exchange | 10, 20, 40, 50 |
| 3 | 10 < 20 | 10, 20, 40, 50 |

:::fig The first pass of bubble sort on 40, 10, 50, 20 (shaded: the pair that is compared)
type: draw
size: 460 117
poly 110 91 150 91 150 111 110 111 thin fill=pink
text 130 98.1 "40" center size=8
poly 150 91 190 91 190 111 150 111 thin fill=pink
text 170 98.1 "10" center size=8
poly 190 91 230 91 230 111 190 111 thin fill=white
text 210 98.1 "50" center size=8
poly 230 91 270 91 270 111 230 111 thin fill=white
text 250 98.1 "20" center size=8
text 284 96 "40 > 10: exchange" left size=7.2
text 100 96 "Compare" right size=7
poly 110 63 150 63 150 83 110 83 thin fill=white
text 130 70.1 "10" center size=8
poly 150 63 190 63 190 83 150 83 thin fill=pink
text 170 70.1 "40" center size=8
poly 190 63 230 63 230 83 190 83 thin fill=pink
text 210 70.1 "50" center size=8
poly 230 63 270 63 270 83 230 83 thin fill=white
text 250 70.1 "20" center size=8
text 284 68 "40 < 50: no change" left size=7.2
text 100 68 "Compare" right size=7
poly 110 35 150 35 150 55 110 55 thin fill=white
text 130 42.1 "10" center size=8
poly 150 35 190 35 190 55 150 55 thin fill=white
text 170 42.1 "40" center size=8
poly 190 35 230 35 230 55 190 55 thin fill=pink
text 210 42.1 "50" center size=8
poly 230 35 270 35 270 55 230 55 thin fill=pink
text 250 42.1 "20" center size=8
text 284 40 "50 > 20: exchange" left size=7.2
text 100 40 "Compare" right size=7
poly 110 7 150 7 150 27 110 27 thin fill=white
text 130 14.1 "10" center size=8
poly 150 7 190 7 190 27 150 27 thin fill=white
text 170 14.1 "40" center size=8
poly 190 7 230 7 230 27 190 27 thin fill=white
text 210 14.1 "20" center size=8
poly 230 7 270 7 270 27 230 27 thin fill=green
text 250 14.1 "50" center size=8
text 284 12 "the largest is now at the end" left size=7.2
text 100 12 "After pass 1" right size=7
:::

**Program**

```
#include <stdio.h>

int main()
{
    int a[50], n, i, j, temp;
    printf("Enter the number of elements: ");
    scanf("%d", &n);
    printf("Enter the elements: ");
    for (i = 0; i < n; i++)
        scanf("%d", &a[i]);
    for (i = 0; i < n - 1; i++)              /* passes */
    {
        for (j = 0; j < n - 1 - i; j++)      /* comparisons of one pass */
        {
            if (a[j] > a[j + 1])
            {
                temp = a[j];
                a[j] = a[j + 1];
                a[j + 1] = temp;
            }
        }
    }
    printf("Sorted array: ");
    for (i = 0; i < n; i++)
        printf("%d ", a[i]);
    printf("\n");
    return 0;
}
```

**Output**

```
Enter the number of elements: 4
Enter the elements: 40 10 50 20
Sorted array: 10 20 40 50 
```

The number of comparisons is (n − 1) + (n − 2) + … + 1 = n(n − 1)/2. For 4 elements it is **6**.

# 3.4 Two-dimensional Arrays

A **two-dimensional array** stores data in rows and columns, like a table or a matrix. It needs two subscripts: the first is the row and the second is the column.

```
type array-name[row_size][column_size];
int m[2][3];                       /* 2 rows and 3 columns: 6 elements */
```

:::fig The array m[2][3] as a table and in memory
type: draw
size: 460 67
poly 60 29 94 29 94 51 60 51 thin fill=blue
text 77 37.1 "4" center size=8
poly 94 29 128 29 128 51 94 51 thin fill=blue
text 111 37.1 "7" center size=8
poly 128 29 162 29 162 51 128 51 thin fill=blue
text 145 37.1 "1" center size=8
text 54 37 "row 0" right size=6.8
poly 60 7 94 7 94 29 60 29 thin fill=cream
text 77 15.1 "2" center size=8
poly 94 7 128 7 128 29 94 29 thin fill=cream
text 111 15.1 "9" center size=8
poly 128 7 162 7 162 29 128 29 thin fill=cream
text 145 15.1 "5" center size=8
text 54 15 "row 1" right size=6.8
text 77 55 "col 0" center size=6.6
text 111 55 "col 1" center size=6.6
text 145 55 "col 2" center size=6.6
arrow 172 29 206 29 navy
text 189 34 "in memory" center size=6.6
poly 212 18 250 18 250 40 212 40 thin fill=blue
text 231 26.1 "4" center size=8
text 231 9 "m[0][0]" center size=6.6
poly 250 18 288 18 288 40 250 40 thin fill=blue
text 269 26.1 "7" center size=8
text 269 9 "m[0][1]" center size=6.6
poly 288 18 326 18 326 40 288 40 thin fill=blue
text 307 26.1 "1" center size=8
text 307 9 "m[0][2]" center size=6.6
poly 326 18 364 18 364 40 326 40 thin fill=cream
text 345 26.1 "2" center size=8
text 345 9 "m[1][0]" center size=6.6
poly 364 18 402 18 402 40 364 40 thin fill=cream
text 383 26.1 "9" center size=8
text 383 9 "m[1][1]" center size=6.6
poly 402 18 440 18 440 40 402 40 thin fill=cream
text 421 26.1 "5" center size=8
text 421 9 "m[1][2]" center size=6.6
:::

**Initialization**

```
int m[2][3] = {{4, 7, 1}, {2, 9, 5}};
int m[2][3] = {4, 7, 1, 2, 9, 5};      /* the same, filled row by row */
int m[][3]  = {{4, 7, 1}, {2, 9, 5}};  /* the row size may be left out */
```

In memory the elements are stored **row after row**.

**Transpose**

The transpose of a matrix is found by changing its rows into columns: t[j][i] = a[i][j].

**Lab program 7: transpose**

```
#include <stdio.h>

int main()
{
    int a[10][10], t[10][10], m, n, i, j;
    printf("Enter rows and columns: ");
    scanf("%d %d", &m, &n);
    printf("Enter the matrix:\n");
    for (i = 0; i < m; i++)
        for (j = 0; j < n; j++)
            scanf("%d", &a[i][j]);
    for (i = 0; i < m; i++)
        for (j = 0; j < n; j++)
            t[j][i] = a[i][j];
    printf("Transpose:\n");
    for (i = 0; i < n; i++)
    {
        for (j = 0; j < m; j++)
            printf("%4d", t[i][j]);
        printf("\n");
    }
    return 0;
}
```

**Output**

```
Enter rows and columns: 2 3
Enter the matrix:
4 7 1
2 9 5
Transpose:
   4   2
   7   9
   1   5
```

:::note Example 4 (Sum of each row, and trace of a square matrix)
The trace is the sum of the elements on the main diagonal, where the row and the column numbers are equal.

```
#include <stdio.h>

int main()
{
    int a[3][3] = {{2, 4, 1}, {0, 5, 7}, {6, 3, 8}}, i, j, row, trace = 0;
    for (i = 0; i < 3; i++)
    {
        row = 0;                     /* start again for each row */
        for (j = 0; j < 3; j++)
            row = row + a[i][j];
        trace = trace + a[i][i];
        printf("Sum of row %d = %d\n", i + 1, row);
    }
    printf("Trace = %d\n", trace);
    return 0;
}
```

**Output**

```
Sum of row 1 = 7
Sum of row 2 = 12
Sum of row 3 = 17
Trace = 15
```

Check: 2 + 5 + 8 = **15**.
:::

# 3.5 Matrix Multiplication

Two matrices A (m × n) and B (p × q) can be multiplied only if **n = p**, that is, the number of columns of A is equal to the number of rows of B. The product C has the order m × q, and

c[i][j] = Σ a[i][k] × b[k][j], for k = 0 to n − 1

:::fig Each element of the product needs one row of A and one column of B
type: draw
size: 460 69.4
poly 40 29 74 29 74 51 40 51 thin fill=pink
text 57 37.1 "1" center size=8
poly 74 29 108 29 108 51 74 51 thin fill=pink
text 91 37.1 "2" center size=8
poly 40 7 74 7 74 29 40 29 thin fill=white
text 57 15.1 "3" center size=8
poly 74 7 108 7 108 29 74 29 thin fill=white
text 91 15.1 "4" center size=8
text 74 57.4 "A" center bold size=8
text 122 23.4 "×" center size=10
poly 136 29 170 29 170 51 136 51 thin fill=pink
text 153 37.1 "5" center size=8
poly 170 29 204 29 204 51 170 51 thin fill=white
text 187 37.1 "6" center size=8
poly 136 7 170 7 170 29 136 29 thin fill=pink
text 153 15.1 "7" center size=8
poly 170 7 204 7 204 29 170 29 thin fill=white
text 187 15.1 "8" center size=8
text 170 57.4 "B" center bold size=8
text 218 23.4 "=" center size=10
poly 232 29 266 29 266 51 232 51 thin fill=pink
text 249 37.1 "19" center size=8
poly 266 29 300 29 300 51 266 51 thin fill=white
text 283 37.1 "22" center size=8
poly 232 7 266 7 266 29 232 29 thin fill=white
text 249 15.1 "43" center size=8
poly 266 7 300 7 300 29 266 29 thin fill=white
text 283 15.1 "50" center size=8
text 266 57.4 "C" center bold size=8
text 320 35.4 "row 0 of A with column 0 of B:" left size=7
text 320 21.4 "1 × 5 + 2 × 7 = 19" left bold size=7.8
:::

**Algorithm**

1. Read the orders m, n and p, q.
2. If n ≠ p, print "Multiplication is not possible" and stop.
3. Read the elements of A and B.
4. For each row i of A and each column j of B: set c[i][j] = 0, and add a[i][k] × b[k][j] for all k.
5. Print C and stop.

**Lab program 13: matrix multiplication**

```
#include <stdio.h>

int main()
{
    int a[10][10], b[10][10], c[10][10], m, n, p, q, i, j, k;
    printf("Rows and columns of A: ");
    scanf("%d %d", &m, &n);
    printf("Rows and columns of B: ");
    scanf("%d %d", &p, &q);
    if (n != p)
    {
        printf("Multiplication is not possible\n");
        return 0;
    }
    printf("Enter matrix A:\n");
    for (i = 0; i < m; i++)
        for (j = 0; j < n; j++)
            scanf("%d", &a[i][j]);
    printf("Enter matrix B:\n");
    for (i = 0; i < p; i++)
        for (j = 0; j < q; j++)
            scanf("%d", &b[i][j]);
    for (i = 0; i < m; i++)
        for (j = 0; j < q; j++)
        {
            c[i][j] = 0;
            for (k = 0; k < n; k++)
                c[i][j] = c[i][j] + a[i][k] * b[k][j];
        }
    printf("Product:\n");
    for (i = 0; i < m; i++)
    {
        for (j = 0; j < q; j++)
            printf("%5d", c[i][j]);
        printf("\n");
    }
    return 0;
}
```

**Output**

```
Rows and columns of A: 2 2
Rows and columns of B: 2 2
Enter matrix A:
1 2
3 4
Enter matrix B:
5 6
7 8
Product:
   19   22
   43   50
```

Check: c[0][0] = 1 × 5 + 2 × 7 = **19** and c[1][1] = 3 × 6 + 4 × 8 = **50**.

# 3.6 Strings: Declaration, Reading and Writing

A **string** is a sequence of characters treated as one item. In C it is stored in a **character array**, and its end is marked by the **null character** `'\\0'`.

**Declaration and initialization**

```
char city[10];
char city[10] = "NEW DELHI";
char city[10] = {'N','E','W',' ','D','E','L','H','I','\0'};
```

:::fig The string stored in the array city (the empty cell is the blank space)
type: draw
size: 460 42
poly 70 16 104 16 104 36 70 36 thin fill=cream
text 87 23.1 "N" center size=8
text 87 7 "[0]" center size=6.8
poly 104 16 138 16 138 36 104 36 thin fill=cream
text 121 23.1 "E" center size=8
text 121 7 "[1]" center size=6.8
poly 138 16 172 16 172 36 138 36 thin fill=cream
text 155 23.1 "W" center size=8
text 155 7 "[2]" center size=6.8
poly 172 16 206 16 206 36 172 36 thin fill=cream
text 189 23.1 " " center size=8
text 189 7 "[3]" center size=6.8
poly 206 16 240 16 240 36 206 36 thin fill=cream
text 223 23.1 "D" center size=8
text 223 7 "[4]" center size=6.8
poly 240 16 274 16 274 36 240 36 thin fill=cream
text 257 23.1 "E" center size=8
text 257 7 "[5]" center size=6.8
poly 274 16 308 16 308 36 274 36 thin fill=cream
text 291 23.1 "L" center size=8
text 291 7 "[6]" center size=6.8
poly 308 16 342 16 342 36 308 36 thin fill=cream
text 325 23.1 "H" center size=8
text 325 7 "[7]" center size=6.8
poly 342 16 376 16 376 36 342 36 thin fill=cream
text 359 23.1 "I" center size=8
text 359 7 "[8]" center size=6.8
poly 376 16 410 16 410 36 376 36 thin fill=pink
text 393 23.1 "\\0" center size=8
text 393 7 "[9]" center size=6.8
text 64 23 "city" right bold size=7.4
:::

The size must be at least **one more** than the number of characters, to leave room for `'\\0'`. "NEW DELHI" has 9 characters (with the space), so the size is 10.

**Reading strings**

- `scanf("%s", name);` reads one word. It stops at the first blank space. No `&` is needed, because the array name is itself an address.
- `scanf("%[^\\n]", line);` reads a full line with spaces.
- `fgets(line, size, stdin);` reads a full line, but never more than size − 1 characters, so it is safe. It also stores the new-line character. (The older function `gets` is unsafe and has been removed from the language since C11.)
- `getchar()` in a loop reads the characters one by one.

**Writing strings**

- `printf("%s", name);` writes the string. `%10s` uses 10 columns, and `%-10.4s` writes only the first 4 characters from the left.
- `puts(name);` writes the string and moves to a new line.
- `putchar()` in a loop writes the characters one by one.

```
#include <stdio.h>

int main()
{
    char name[20], place[40];
    printf("Enter a name: ");
    scanf("%s", name);
    printf("Enter a place: ");
    scanf(" %[^\n]", place);
    printf("%s lives at %s\n", name, place);
    printf("|%10s|%-10.2s|\n", name, name);
    return 0;
}
```

**Output**

```
Enter a name: Asha
Enter a place: Mysuru Road, Bengaluru
Asha lives at Mysuru Road, Bengaluru
|      Asha|As        |
```

| To read | Use | Stops at |
|---|---|---|
| One word | `scanf("%s", s)` | The first white space |
| A line | `scanf("%[^\\n]", s)` | The new line |
| A line, with a limit | `fgets(s, size, stdin)` | The new line or size − 1 characters |
| One character | `getchar()` | After one character |

:::note Example 5 (Count the vowels, digits and spaces of a line)
```
#include <stdio.h>
#include <ctype.h>

int main()
{
    char s[80], ch;
    int i, v = 0, d = 0, sp = 0;
    printf("Enter a line: ");
    scanf("%[^\n]", s);
    for (i = 0; s[i] != '\0'; i++)
    {
        ch = tolower(s[i]);
        if (ch == 'a' || ch == 'e' || ch == 'i' || ch == 'o' || ch == 'u')
            v++;
        else if (isdigit(ch))
            d++;
        else if (ch == ' ')
            sp++;
    }
    printf("Vowels = %d, digits = %d, spaces = %d\n", v, d, sp);
    return 0;
}
```

**Output**

```
Enter a line: Room 24 is on floor 3
Vowels = 6, digits = 3, spaces = 5
```

The loop stops at the null character, so the length of the line need not be known.
:::

# 3.7 Arithmetic Operations on Characters

A character in an expression is changed into its integer (ASCII) value: 'A' is 65, 'a' is 97 and '0' is 48.

- `x = 'd' - 1;` gives 99, the value of 'c'.
- `ch >= 'A' && ch <= 'Z'` tests for a capital letter.
- `ch + 32` (or `ch - 'A' + 'a'`) changes a capital letter into a small letter.
- `'7' - '0'` gives the number 7. The function `atoi("2025")` changes a string of digits into the integer 2025.

:::note Example 6 (Change a word into capital letters without a library function)
```
#include <stdio.h>

int main()
{
    char s[30];
    int i;
    printf("Enter a word: ");
    scanf("%s", s);
    for (i = 0; s[i] != '\0'; i++)
        if (s[i] >= 'a' && s[i] <= 'z')
            s[i] = s[i] - 'a' + 'A';       /* the same as s[i] - 32 */
    printf("In capitals: %s\n", s);
    return 0;
}
```

**Output**

```
Enter a word: Mysuru
In capitals: MYSURU
```

The letter M is already a capital letter, so the test is false and it is not changed.
:::

# 3.8 Comparison of Two Strings

Two strings **cannot** be compared with `==`, because the name of an array gives only its address. They are compared **character by character** until two characters differ or a null character is reached.

:::note Example 7 (Compare two strings without strcmp)
```
#include <stdio.h>

int main()
{
    char a[30], b[30];
    int i = 0;
    printf("Enter two words: ");
    scanf("%s %s", a, b);
    while (a[i] == b[i] && a[i] != '\0')
        i++;                            /* go on while they are equal */
    if (a[i] == b[i])
        printf("The words are equal\n");
    else if (a[i] < b[i])
        printf("%s comes before %s\n", a, b);
    else
        printf("%s comes after %s\n", a, b);
    return 0;
}
```

**Output**

```
Enter two words: board boat
board comes before boat
```

The first three letters b, o, a are equal. Then r (114) is less than t (116), so board comes first, as in a dictionary.
:::

# 3.9 String-handling Functions

The header file `string.h` has the functions that work on strings.

| Function | Action | Example |
|---|---|---|
| `strlen(s)` | Returns the number of characters, without `'\\0'` | `strlen("VTU")` is 3 |
| `strcpy(s1, s2)` | Copies s2 into s1 | `strcpy(city, "MYSURU")` |
| `strcat(s1, s2)` | Joins s2 at the end of s1 | "NEW " and "DELHI" give "NEW DELHI" |
| `strcmp(s1, s2)` | Compares two strings: 0 if equal, negative if s1 comes first, positive if s2 comes first | `strcmp("ram", "ram")` is 0 |

- s1 must be large enough to hold the result of `strcpy` and `strcat`.
- Strings cannot be copied with `=` or compared with `==`.
- `strncpy`, `strncat` and `strncmp` work on the first n characters only. `strstr(s1, s2)` finds s2 inside s1.

```
#include <stdio.h>
#include <string.h>

int main()
{
    char s1[30] = "Good ", s2[] = "Morning", s3[30];
    printf("Length of s2 = %d\n", (int)strlen(s2));
    strcpy(s3, s2);
    printf("Copy of s2   = %s\n", s3);
    strcat(s1, s2);
    printf("Joined       = %s\n", s1);
    if (strcmp(s2, s3) == 0)
        printf("s2 and s3 are equal\n");
    return 0;
}
```

**Output**

```
Length of s2 = 7
Copy of s2   = Morning
Joined       = Good Morning
s2 and s3 are equal
```

:::fig strcat(s1, s2): the null character of s1 is replaced by the first letter of s2
type: draw
size: 460 105
poly 62 81 88 81 88 99 62 99 thin fill=blue
text 75 87.1 "G" center size=8
poly 88 81 114 81 114 99 88 99 thin fill=blue
text 101 87.1 "o" center size=8
poly 114 81 140 81 140 99 114 99 thin fill=blue
text 127 87.1 "o" center size=8
poly 140 81 166 81 166 99 140 99 thin fill=blue
text 153 87.1 "d" center size=8
poly 166 81 192 81 192 99 166 99 thin fill=blue
text 179 87.1 " " center size=8
poly 192 81 218 81 218 99 192 99 thin fill=pink
text 205 87.1 "\\0" center size=8
text 54 84.9 "s1 before" right size=7
poly 62 47 88 47 88 65 62 65 thin fill=cream
text 75 53.1 "M" center size=8
poly 88 47 114 47 114 65 88 65 thin fill=cream
text 101 53.1 "o" center size=8
poly 114 47 140 47 140 65 114 65 thin fill=cream
text 127 53.1 "r" center size=8
poly 140 47 166 47 166 65 140 65 thin fill=cream
text 153 53.1 "n" center size=8
poly 166 47 192 47 192 65 166 65 thin fill=cream
text 179 53.1 "i" center size=8
poly 192 47 218 47 218 65 192 65 thin fill=cream
text 205 53.1 "n" center size=8
poly 218 47 244 47 244 65 218 65 thin fill=cream
text 231 53.1 "g" center size=8
poly 244 47 270 47 270 65 244 65 thin fill=pink
text 257 53.1 "\\0" center size=8
text 54 50.9 "s2" right size=7
poly 62 7 88 7 88 25 62 25 thin fill=blue
text 75 13.1 "G" center size=8
poly 88 7 114 7 114 25 88 25 thin fill=blue
text 101 13.1 "o" center size=8
poly 114 7 140 7 140 25 114 25 thin fill=blue
text 127 13.1 "o" center size=8
poly 140 7 166 7 166 25 140 25 thin fill=blue
text 153 13.1 "d" center size=8
poly 166 7 192 7 192 25 166 25 thin fill=blue
text 179 13.1 " " center size=8
poly 192 7 218 7 218 25 192 25 thin fill=cream
text 205 13.1 "M" center size=8
poly 218 7 244 7 244 25 218 25 thin fill=cream
text 231 13.1 "o" center size=8
poly 244 7 270 7 270 25 244 25 thin fill=cream
text 257 13.1 "r" center size=8
poly 270 7 296 7 296 25 270 25 thin fill=cream
text 283 13.1 "n" center size=8
poly 296 7 322 7 322 25 296 25 thin fill=cream
text 309 13.1 "i" center size=8
poly 322 7 348 7 348 25 322 25 thin fill=cream
text 335 13.1 "n" center size=8
poly 348 7 374 7 374 25 348 25 thin fill=cream
text 361 13.1 "g" center size=8
poly 374 7 400 7 400 25 374 25 thin fill=pink
text 387 13.1 "\\0" center size=8
text 54 10.9 "s1 after" right size=7
arrow 75 46 203 26 navy
text 214 31.4 "s2 is copied from the place of the null character" left size=6.8
:::

**Lab program 8: length, copy and joining without the library functions**

```
#include <stdio.h>

int main()
{
    char s1[50], s2[50], s3[100];
    int i, j;
    printf("Enter two strings: ");
    scanf("%s %s", s1, s2);

    for (i = 0; s1[i] != '\0'; i++)          /* length of s1 */
        ;
    printf("Length of the first string = %d\n", i);

    for (i = 0; s1[i] != '\0'; i++)          /* copy s1 into s3 */
        s3[i] = s1[i];
    s3[i] = '\0';
    printf("Copy = %s\n", s3);

    for (j = 0; s2[j] != '\0'; j++)          /* join s2 at the end of s3 */
        s3[i + j] = s2[j];
    s3[i + j] = '\0';
    printf("Joined = %s\n", s3);
    return 0;
}
```

**Output**

```
Enter two strings: Good Morning
Length of the first string = 4
Copy = Good
Joined = GoodMorning
```

:::note Example 8 (Sort names in alphabetical order)
A list of names is stored in a two-dimensional character array: one row for each name. `strcmp` compares two rows and `strcpy` copies them.

```
#include <stdio.h>
#include <string.h>

int main()
{
    char name[4][10] = {"Kiran", "Asha", "Ravi", "Deepa"}, temp[10];
    int i, j;
    for (i = 0; i < 3; i++)
        for (j = 0; j < 3 - i; j++)
            if (strcmp(name[j], name[j + 1]) > 0)
            {
                strcpy(temp, name[j]);
                strcpy(name[j], name[j + 1]);
                strcpy(name[j + 1], temp);
            }
    for (i = 0; i < 4; i++)
        printf("%s\n", name[i]);
    return 0;
}
```

**Output**

```
Asha
Deepa
Kiran
Ravi
```
:::

:::note Common mistakes in this module
- Using `a[n]` in an array of size n. The last element is `a[n - 1]`.
- Forgetting to make the sum zero before adding. In a matrix program, `c[i][j]` must be made zero for every element.
- Giving a size that is not enough for the null character.
- Copying a string with `=` or comparing strings with `==`.
- Writing `&name` with `%s` in scanf. Only `name` is needed.
- Using `%s` to read a name that has blank spaces.
- Using binary search on an array that is not sorted.
- Multiplying matrices without checking that the columns of A are equal to the rows of B.
:::

# 3.10 Practice (with answers)

:::panel
1. How many elements has `float x[4][5]`, and how many bytes does it need? (**20 elements, 80 bytes**)
2. `int a[10]` starts at the address 3000. Find the address of `a[6]` if an int has 4 bytes. (**3024**)
3. What are the values in `int a[5] = {4, 9};`? (**4, 9, 0, 0, 0**)
4. How many comparisons does bubble sort make for 6 elements? (**15**)
5. Write the array 7, 3, 9, 1 after the first pass of bubble sort. (**3, 7, 1, 9**)
6. What is the value of `strlen("C Program")`? (**9**)
7. What is the least size of an array that can store "BENGALURU"? (**10**)
8. A has the order 2 × 3 and B has the order 3 × 4. What is the order of the product? (**2 × 4**)
:::

# Quick Revision

:::panel
- **Array:** items of the same type, one name, continuous memory, index from 0.
- **Address** of a[i] = base address + i × size of one element.
- **Linear search:** any array, up to n comparisons. **Binary search:** sorted array only.
- **Bubble sort:** n − 1 passes and n(n − 1)/2 comparisons.
- **Transpose:** `t[j][i] = a[i][j]`.
- **Product:** `c[i][j] += a[i][k] \* b[k][j]`, possible only if the columns of A are equal to the rows of B.
- **String:** characters ending with `'\\0'`.
- **Functions:** `strlen` length, `strcpy` copy, `strcat` join, `strcmp` compare (0 if equal).
:::

# 3.11 Important Exam Questions

:::panel
1. What is an array? Explain the declaration and initialization of one-dimensional arrays.
2. Write a C program to find the sum, average and largest of N numbers.
3. Explain linear search and write a C program for it.
4. Explain the bubble sort technique with an example and a program.
5. Explain the declaration and initialization of two-dimensional arrays.
6. Write a C program to find the transpose of a matrix.
7. Write a C program to multiply two matrices.
8. What is a string? Explain the ways of reading and writing strings.
9. Explain arithmetic operations on characters with examples.
10. Explain any four string-handling functions with examples.
11. Write a C program to compare two strings without using the library function.
12. Write a C program to find the length of a string, copy it and join two strings without library functions.
:::

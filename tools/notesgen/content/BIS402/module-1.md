---
code: BIS402
subject: Advanced Java
scheme: VTU 2022 Scheme
module: 1
title: The Collections Framework
syllabus: The collections and Framework: Collections Overview, The Collection Interfaces, The Collection Classes, Accessing a collection Via an Iterator, Storing User Defined Classes in Collections, The Random Access Interface, Working With Maps, Comparators, The Collection Algorithms, Arrays, The legacy Classes and Interfaces, Parting Thoughts on Collections. (Text Book 1: Ch. 20)
---

# 1.1 Collections Overview

A **collection** is an object that holds a group of other objects, its **elements**. The **Collections Framework** is the set of interfaces, classes and algorithms in the package **java.util** that Java offers for storing and handling groups of objects.

Before the framework, Java had only separate classes such as `Vector`, `Stack`, `Hashtable` and `Properties`. Each had its own style, and they could not easily be extended or combined. The framework was designed with these **goals**:

1. **High performance:** the basic collections (dynamic arrays, linked lists, trees, hash tables) are very efficient, so programmers rarely have to write their own.
2. **The same way of working:** different types of collections are used in a similar manner, and they work together.
3. **Easy to extend:** a new collection can be made from the ready abstract classes such as `AbstractList`.
4. **Arrays fit in:** there are ways to move between arrays and collections.

The framework has these parts:

| Part | Meaning | Examples |
|---|---|---|
| **Interfaces** | Say what a collection can do | Collection, List, Set, Queue, Map |
| **Classes** | Ready implementations | ArrayList, HashSet, TreeMap |
| **Algorithms** | Static methods that work on collections | Collections.sort(), Collections.max() |
| **Iterators** | One standard way to visit the elements one by one | Iterator, ListIterator, Spliterator |
| **Maps** | Store key and value pairs; not collections in the strict sense, but fully integrated | HashMap, TreeMap |

**Generics.** All collections are generic: the type of the elements is given in angle brackets, as in `ArrayList<String>`. The compiler then refuses wrong types, and no cast is needed when an element is taken out.

**Autoboxing.** A collection can store only references, not primitive values. Java changes an `int` into an `Integer` and back by itself, so `list.add(5)` works.

**The for-each loop** can go through every collection, because `Collection` extends the interface `Iterable`.

# 1.2 The Collection Interfaces

:::fig The collection interfaces and the main classes
type: draw
size: 460 192.5
poly 197 168.5 263 168.5 263 186.5 197 186.5 thin fill=blue
text 230 175.1 "Iterable" center bold size=6.8
line 230 168.5 230 158.5 thin
poly 197 140.5 263 140.5 263 158.5 197 158.5 thin fill=blue
text 230 147.1 "Collection" center bold size=6.8
line 230 140.5 230 131.5 thin
line 70 131.5 390 131.5 thin
line 70 131.5 70 124.5 thin
line 230 131.5 230 124.5 thin
line 390 131.5 390 124.5 thin
poly 37 106.5 103 106.5 103 124.5 37 124.5 thin fill=blue
text 70 113.1 "List" center bold size=6.8
poly 197 106.5 263 106.5 263 124.5 197 124.5 thin fill=blue
text 230 113.1 "Set" center bold size=6.8
poly 357 106.5 423 106.5 423 124.5 357 124.5 thin fill=blue
text 390 113.1 "Queue" center bold size=6.8
line 230 106.5 230 96.5 thin
poly 197 78.5 263 78.5 263 96.5 197 96.5 thin fill=blue
text 230 85.1 "SortedSet" center bold size=6.8
line 230 78.5 230 68.5 thin
poly 192 50.5 268 50.5 268 68.5 192 68.5 thin fill=blue
text 230 57.1 "NavigableSet" center bold size=6.8
line 390 106.5 390 96.5 thin
poly 357 78.5 423 78.5 423 96.5 357 96.5 thin fill=blue
text 390 85.1 "Deque" center bold size=6.8
line 70 106.5 70 96.5 dash
line 36 96.5 104 96.5 dash
line 36 96.5 36 89.5 dash
line 104 96.5 104 89.5 dash
poly 5 73.5 67 73.5 67 89.5 5 89.5 thin fill=cream
text 36 79.2 "ArrayList" center size=6.4
poly 73 73.5 135 73.5 135 89.5 73 89.5 thin fill=cream
text 104 79.2 "LinkedList" center size=6.4
line 230 50.5 230 40.5 dash
poly 199 23.5 261 23.5 261 39.5 199 39.5 thin fill=cream
text 230 29.2 "TreeSet" center size=6.4
pline 197.0 115.5 184.0 115.5 184.0 55.5 177.0 55.5 dash
poly 124 47.5 176 47.5 176 63.5 124 63.5 thin fill=cream
text 150 53.2 "HashSet" center size=6.4
line 150 47.5 150 39.5 thin
poly 115 23.5 181 23.5 181 39.5 115 39.5 thin fill=cream
text 148 29.2 "LinkedHashSet" center size=6.4
line 390 78.5 390 59.5 dash
poly 359 43.5 421 43.5 421 59.5 359 59.5 thin fill=cream
text 390 49.2 "ArrayDeque" center size=6.4
pline 423.0 115.5 438.0 115.5 438.0 31.5 426.0 31.5 dash
poly 358 23.5 426 23.5 426 39.5 358 39.5 thin fill=cream
text 392 29.2 "PriorityQueue" center size=6.4
poly 23 7 37 7 37 16 23 16 thin fill=blue
text 41 8.9 "interface" left size=6.4
poly 89 7 103 7 103 16 89 16 thin fill=cream
text 107 8.9 "class" left size=6.4
line 150 11.5 170 11.5 dash
text 174 8.9 "implements" left size=6.4
text 250 8.9 "(LinkedList also implements Deque)" left italic size=6.4
:::

| Interface | What it describes |
|---|---|
| **Collection** | Top of the hierarchy: works with groups of objects |
| **List** | A sequence: elements have positions, duplicates are allowed |
| **Set** | A group with **unique** elements |
| **SortedSet** | A set that is kept in sorted order |
| **NavigableSet** | A sorted set in which the closest matches can be found |
| **Queue** | Elements are normally removed only from the head |
| **Deque** | A double-ended queue: both ends can be used |

Collections that can be changed are **modifiable**; the others are **unmodifiable**. If a program tries to change an unmodifiable collection, an **UnsupportedOperationException** is thrown. All the usual collection classes are modifiable.

## 1.2.1 The Collection interface

`interface Collection<E>` declares the methods that every collection has. `E` is the type of the elements.

| Method | Use |
|---|---|
| `boolean add(E obj)` | Adds obj; false if it is already there and duplicates are not allowed |
| `boolean addAll(Collection c)` | Adds all elements of c (**union**) |
| `boolean remove(Object obj)` | Removes one occurrence of obj |
| `boolean removeAll(Collection c)` | Removes all elements of c (**difference**) |
| `boolean retainAll(Collection c)` | Keeps only the elements of c (**intersection**) |
| `boolean removeIf(Predicate p)` | Removes the elements for which the condition is true |
| `boolean contains(Object obj)` | True if obj is an element |
| `int size()`, `boolean isEmpty()` | Number of elements; is it empty? |
| `void clear()` | Removes all elements |
| `Iterator<E> iterator()` | Returns an iterator |
| `Object[] toArray()`, `T[] toArray(T[] a)` | Returns an array with the elements |
| `Stream<E> stream()` | Returns a stream that uses the collection as its source |

**Exceptions:** `UnsupportedOperationException` (the collection cannot be changed), `ClassCastException` (incompatible object), `NullPointerException` (null is not allowed), `IllegalArgumentException` (invalid argument), `IllegalStateException` (no room in a collection of fixed length).

## 1.2.2 The List interface

A **List** keeps its elements in a sequence. An element is inserted or read by its **position (index), which starts at 0**. It may contain duplicates.

| Method | Use |
|---|---|
| `void add(int i, E obj)` | Inserts at index i; the later elements move up |
| `E get(int i)` | Returns the element at index i |
| `E set(int i, E obj)` | Replaces the element at index i, returns the old one |
| `E remove(int i)` | Removes the element at index i; the later elements move down |
| `int indexOf(Object obj)`, `lastIndexOf` | First or last index of obj, or -1 |
| `List<E> subList(int a, int b)` | A view of the elements a to b - 1 |
| `void sort(Comparator c)` | Sorts the list with the comparator |
| `void replaceAll(UnaryOperator op)` | Replaces every element by the result of op |
| `ListIterator<E> listIterator()` | An iterator for both directions |
| `static List<E> of(...)` | Makes an unmodifiable list |

A wrong index gives an **IndexOutOfBoundsException**.

## 1.2.3 The Set, SortedSet and NavigableSet interfaces

**Set** adds no important methods of its own, but it changes the rule of `add()`: the method returns **false** if the element is already in the set.

**SortedSet** keeps the elements in ascending order: `first()`, `last()`, `headSet(end)` (elements less than end), `tailSet(start)` (elements from start on), `subSet(start, end)`. `first()` and `last()` throw a **NoSuchElementException** if the set is empty.

**NavigableSet** finds the closest matches:

| Method | Returns |
|---|---|
| `lower(x)` | The largest element **less than** x |
| `floor(x)` | The largest element **less than or equal to** x |
| `ceiling(x)` | The smallest element **greater than or equal to** x |
| `higher(x)` | The smallest element **greater than** x |
| `pollFirst()`, `pollLast()` | The first or last element, which is also removed |
| `descendingSet()` | The set in reverse order |

If there is no such element, the result is **null**.

:::note Example 1 (closest matches)
The TreeSet s contains 10, 25, 40, 55. Find s.lower(25), s.floor(30), s.ceiling(40), s.higher(55) and s.headSet(40).
lower(25) = **10**, floor(30) = **25**, ceiling(40) = **40**, higher(55) = **null**, headSet(40) = **[10, 25]** (40 itself is not included).
:::

## 1.2.4 The Queue and Deque interfaces

A **Queue** is often a first-in, first-out list. Its methods come in pairs: one throws an exception on failure, the other returns a special value.

| Task | Throws an exception | Returns null or false |
|---|---|---|
| Insert | `add(e)` | `offer(e)` |
| Remove the head | `remove()` | `poll()` |
| Look at the head | `element()` | `peek()` |

A **Deque** can be used at both ends: `addFirst`, `addLast`, `offerFirst`, `offerLast`, `getFirst`, `getLast`, `peekFirst`, `peekLast`, `removeFirst`, `removeLast`, `pollFirst`, `pollLast`. With **`push(e)`** and **`pop()`** it works as a **stack** (last in, first out). `descendingIterator()` goes from the last element to the first.

# 1.3 The Collection Classes

| Class | Implements | Structure and order |
|---|---|---|
| **ArrayList** | List | Dynamic array; insertion order |
| **LinkedList** | List, Deque | Doubly linked list; insertion order |
| **HashSet** | Set | Hash table; **no** guaranteed order |
| **LinkedHashSet** | Set | Hash table and linked list; insertion order |
| **TreeSet** | NavigableSet | Balanced tree; sorted order |
| **PriorityQueue** | Queue | Heap; the smallest element is at the head |
| **ArrayDeque** | Deque | Dynamic circular array |
| **EnumSet** | Set | For elements of an enum type |

The abstract classes `AbstractCollection`, `AbstractList`, `AbstractSet`, `AbstractQueue` and `AbstractSequentialList` contain most of the work and are a starting point for own collections. The collection classes are **not synchronized**.

## 1.3.1 The ArrayList class

An ordinary array has a fixed length. An **ArrayList** is an array of references that **grows** when it is needed. Constructors:

- `ArrayList()` makes an empty list;
- `ArrayList(Collection c)` makes a list with the elements of c;
- `ArrayList(int capacity)` sets the initial **capacity**, the size of the array inside. It grows automatically.

:::fig How an ArrayList grows and inserts
type: draw
size: 460 101
text 20 89 "(a) add at the end: the array is full, a larger array is made and the elements are copied" left bold size=6.8
poly 30 63.6 56 63.6 56 79.6 30 79.6 thin fill=blue
text 43 69.1 "A" center size=7
poly 56 63.6 82 63.6 82 79.6 56 79.6 thin fill=blue
text 69 69.1 "B" center size=7
poly 82 63.6 108 63.6 108 79.6 82 79.6 thin fill=blue
text 95 69.1 "C" center size=7
poly 108 63.6 134 63.6 134 79.6 108 79.6 thin fill=blue
text 121 69.1 "D" center size=7
text 24 69 "old" right size=6.4
arrow 140 71.6 176 71.6 navy
poly 182 63.6 208 63.6 208 79.6 182 79.6 thin fill=blue
text 195 69.1 "A" center size=7
poly 208 63.6 234 63.6 234 79.6 208 79.6 thin fill=blue
text 221 69.1 "B" center size=7
poly 234 63.6 260 63.6 260 79.6 234 79.6 thin fill=blue
text 247 69.1 "C" center size=7
poly 260 63.6 286 63.6 286 79.6 260 79.6 thin fill=blue
text 273 69.1 "D" center size=7
poly 286 63.6 312 63.6 312 79.6 286 79.6 thin fill=green
text 299 69.1 "E" center size=7
poly 312 63.6 338 63.6 338 79.6 312 79.6 thin fill=white
poly 338 63.6 364 63.6 364 79.6 338 79.6 thin fill=white
text 370 69 "size 5, capacity grows" left italic size=6.4
text 20 43 "(b) add(1, X): the elements from index 1 on move one place to the right" left bold size=6.8
poly 30 15.6 56 15.6 56 31.6 30 31.6 thin fill=blue
text 43 21.1 "A" center size=7
poly 56 15.6 82 15.6 82 31.6 56 31.6 thin fill=blue
text 69 21.1 "B" center size=7
poly 82 15.6 108 15.6 108 31.6 82 31.6 thin fill=blue
text 95 21.1 "C" center size=7
poly 108 15.6 134 15.6 134 31.6 108 31.6 thin fill=blue
text 121 21.1 "D" center size=7
arrow 140 23.6 176 23.6 navy
poly 182 15.6 208 15.6 208 31.6 182 31.6 thin fill=blue
text 195 21.1 "A" center size=7
poly 208 15.6 234 15.6 234 31.6 208 31.6 thin fill=green
text 221 21.1 "X" center size=7
poly 234 15.6 260 15.6 260 31.6 234 31.6 thin fill=blue
text 247 21.1 "B" center size=7
poly 260 15.6 286 15.6 286 31.6 260 31.6 thin fill=blue
text 273 21.1 "C" center size=7
poly 286 15.6 312 15.6 312 31.6 286 31.6 thin fill=blue
text 299 21.1 "D" center size=7
poly 312 15.6 338 15.6 338 31.6 312 31.6 thin fill=white
poly 338 15.6 364 15.6 364 31.6 338 31.6 thin fill=white
arrow 221 36.6 247 33.6 red
arrow 247 36.6 273 33.6 red
arrow 273 36.6 299 33.6 red
text 195 7 "0" center size=6
text 221 7 "1" center size=6
text 247 7 "2" center size=6
text 273 7 "3" center size=6
text 299 7 "4" center size=6
text 325 7 "5" center size=6
text 351 7 "6" center size=6
text 176 7 "index" right size=6
:::

`ensureCapacity(n)` increases the capacity in one step, before many elements are added; `trimToSize()` reduces it to the present size.

**From a collection to an array.** `toArray()` is used to pass the data to a method that needs an array, to work faster in some operations, or to use older code. `toArray()` without an argument returns `Object[]`; `list.toArray(new String[0])` returns a `String[]`.

**Java program: add, remove, sort and toArray() (laboratory program)**

```
import java.util.*;

public class ListDemo {
    public static void main(String[] args) {
        ArrayList<String> city = new ArrayList<>();
        city.add("Mysuru"); city.add("Belagavi"); city.add("Udupi");
        city.add("Hassan"); city.add("Bidar");
        city.add(1, "Ballari");                      // insert at index 1
        System.out.println("List    " + city + "  size " + city.size());

        city.remove("Udupi");                        // remove an object
        city.remove(0);                              // remove by index
        System.out.println("Removed " + city);

        Collections.sort(city);                      // natural order
        System.out.println("Sorted  " + city);
        city.sort(Comparator.reverseOrder());
        System.out.println("Reverse " + city);

        String[] a = city.toArray(new String[0]);    // collection to array
        int letters = 0;
        for (String s : a) letters += s.length();
        System.out.println("Array   " + a.length + " elements, " + letters + " letters");
    }
}
```

**Output:**

```
List    [Mysuru, Ballari, Belagavi, Udupi, Hassan, Bidar]  size 6
Removed [Ballari, Belagavi, Hassan, Bidar]
Sorted  [Ballari, Belagavi, Bidar, Hassan]
Reverse [Hassan, Bidar, Belagavi, Ballari]
Array   4 elements, 26 letters
```

## 1.3.2 The LinkedList class

A **LinkedList** consists of nodes. Each node has the data, a reference to the next node and a reference to the previous node.

:::fig Inserting 30 into a doubly linked list
type: draw
size: 460 111
poly 43 68.6 57 68.6 57 86.6 43 86.6 thin fill=grey
poly 57 68.6 83 68.6 83 86.6 57 86.6 thin fill=blue
text 70 75 "10" center bold size=7.2
poly 83 68.6 97 68.6 97 86.6 83 86.6 thin fill=grey
poly 163 68.6 177 68.6 177 86.6 163 86.6 thin fill=grey
poly 177 68.6 203 68.6 203 86.6 177 86.6 thin fill=blue
text 190 75 "20" center bold size=7.2
poly 203 68.6 217 68.6 217 86.6 203 86.6 thin fill=grey
poly 363 68.6 377 68.6 377 86.6 363 86.6 thin fill=grey
poly 377 68.6 403 68.6 403 86.6 377 86.6 thin fill=blue
text 390 75 "40" center bold size=7.2
poly 403 68.6 417 68.6 417 86.6 403 86.6 thin fill=grey
poly 263 22.6 277 22.6 277 40.6 263 40.6 thin fill=grey
poly 277 22.6 303 22.6 303 40.6 277 40.6 thin fill=green
text 290 29 "30" center bold size=7.2
poly 303 22.6 317 22.6 317 40.6 303 40.6 thin fill=grey
arrow 90 81.6 163 81.6 navy
arrow 170 73.6 97 73.6 navy
text 130 86 "next" center size=6.2
text 130 63 "previous" center size=6.2
line 210 81.6 363 81.6 dash
line 370 73.6 217 73.6 dash
text 290 86 "old links (removed)" center italic size=6.2
arrow 212 69.6 263 35.6 red
arrow 312 35.6 364 68.6 red
pline 268.0 27.6 190.0 27.6 190.0 59.6 red
arrow 190 61.6 190 67.6 red
pline 312.0 27.6 390.0 27.6 390.0 59.6 red
arrow 390 61.6 390 67.6 red
text 50 99 "first" center bold size=6.6
arrow 50 96.6 62 88.6 navy
text 410 99 "last" center bold size=6.6
arrow 410 96.6 398 88.6 navy
text 290 7 "only four references change (red)" center italic size=6.6
:::

Inserting or removing at the ends, or at the position of an iterator, is fast, because only references are changed. But `get(i)` is slow: the list must be followed node by node.

| Point | ArrayList | LinkedList |
|---|---|---|
| Structure | Dynamic array | Doubly linked nodes |
| `get(i)`, `set(i)` | Fast: O(1) | Slow: O(n) |
| Insert or remove at the front | Slow: all elements move, O(n) | Fast: O(1) |
| Add at the end | Fast (O(1) on average) | Fast: O(1) |
| Memory | Little | More: two references for each element |
| Also used as | List only | List, queue, stack |

## 1.3.3 HashSet and LinkedHashSet

A **HashSet** uses a **hash table**. The method `hashCode()` of the element gives a number, and this number selects the **bucket** in which the element is stored. So `add()`, `contains()`, `remove()` and `size()` take about the **same time even for large sets**.

:::fig A hash table with 8 buckets: elements of the same bucket are linked
type: draw
size: 460 144.9
text 62 132.9 "element" center bold size=6.8
text 168 132.9 "hash code gives the bucket" center bold size=6.8
text 276 132.9 "bucket" center bold size=6.8
text 376 132.9 "elements" center bold size=6.8
poly 261 112 291 112 291 127 261 127 thin fill=grey
text 276 117.1 "0" center size=6.8
poly 261 97 291 97 291 112 261 112 thin fill=grey
text 276 102.1 "1" center size=6.8
poly 261 82 291 82 291 97 261 97 thin fill=grey
text 276 87.1 "2" center size=6.8
poly 261 67 291 67 291 82 261 82 thin fill=grey
text 276 72.1 "3" center size=6.8
poly 261 52 291 52 291 67 261 67 thin fill=grey
text 276 57.1 "4" center size=6.8
poly 261 37 291 37 291 52 261 52 thin fill=grey
text 276 42.1 "5" center size=6.8
poly 261 22 291 22 291 37 261 37 thin fill=grey
text 276 27.1 "6" center size=6.8
poly 261 7 291 7 291 22 261 22 thin fill=grey
text 276 12.1 "7" center size=6.8
poly 40 103.5 84 103.5 84 119.5 40 119.5 thin fill=blue
text 62 108.9 "cap" center bold size=7.2
arrow 86 111.5 258 74.5 navy
poly 40 81.5 84 81.5 84 97.5 40 97.5 thin fill=blue
text 62 86.9 "pen" center bold size=7.2
arrow 86 89.5 258 119.5 navy
poly 40 59.5 84 59.5 84 75.5 40 75.5 thin fill=blue
text 62 64.9 "map" center bold size=7.2
arrow 86 67.5 258 44.5 navy
poly 40 37.5 84 37.5 84 53.5 40 53.5 thin fill=blue
text 62 42.9 "cup" center bold size=7.2
arrow 86 45.5 258 14.5 navy
poly 40 15.5 84 15.5 84 31.5 40 31.5 thin fill=blue
text 62 20.9 "ink" center bold size=7.2
arrow 86 23.5 258 14.5 navy
arrow 291 74.5 313 74.5 navy
poly 313 68 349 68 349 81 313 81 thin fill=green
text 331 72.1 "cap" center size=6.8
arrow 291 119.5 313 119.5 navy
poly 313 113 349 113 349 126 313 126 thin fill=green
text 331 117.1 "pen" center size=6.8
arrow 291 44.5 313 44.5 navy
poly 313 38 349 38 349 51 313 51 thin fill=green
text 331 42.1 "map" center size=6.8
arrow 291 14.5 313 14.5 navy
poly 313 8 349 8 349 21 313 21 thin fill=green
text 331 12.1 "cup" center size=6.8
arrow 349 14.5 371 14.5 navy
poly 371 8 407 8 407 21 371 21 thin fill=green
text 389 12.1 "ink" center size=6.8
:::

- **Capacity:** the number of buckets (default 16).
- **Fill ratio (load factor):** between 0.0 and 1.0 (default **0.75**). If the number of elements is greater than capacity × fill ratio, the table is enlarged.

:::note Example 2 (enlarging a hash set)
A HashSet is made with the default values. After how many elements is it enlarged for the first time? What is the limit when the capacity is 64?
16 × 0.75 = **12**, so it is enlarged when the 13th element is added. For 64 buckets: 64 × 0.75 = **48**.
:::

A HashSet does not keep any order. A **LinkedHashSet** also links its entries in a list, so an iterator returns the elements in the order in which they were **inserted**.

## 1.3.4 The TreeSet class

A **TreeSet** stores its elements in a balanced **search tree** in **ascending order**. Access is quite fast: O(log n). It is a good choice for large sorted data that must be found quickly.

:::fig A TreeSet is stored as a search tree
type: draw
size: 460 109.6
line 218.8 87.4 161.2 65.8 navy
line 241.2 87.4 298.8 65.8 navy
line 140.6 54.1 119.4 37.1 navy
line 159.4 54.1 180.6 37.1 navy
line 319.4 54.1 340.6 37.1 navy
circle 230 91.6 12 thin fill=blue
text 230 89 "40" center bold size=7.4
circle 150 61.6 12 thin fill=blue
text 150 59 "25" center bold size=7.4
circle 310 61.6 12 thin fill=blue
text 310 59 "55" center bold size=7.4
circle 110 29.6 12 thin fill=blue
text 110 27 "10" center bold size=7.4
circle 190 29.6 12 thin fill=blue
text 190 27 "30" center bold size=7.4
circle 350 29.6 12 thin fill=blue
text 350 27 "70" center bold size=7.4
text 20 89 "smaller: left" left italic size=6.6
text 440 89 "larger: right" right italic size=6.6
text 230 7 "in order (left, node, right): 10, 25, 30, 40, 55, 70" center size=6.8
:::

The elements must be **comparable** (the class implements `Comparable`, as String and Integer do), or a comparator must be given to the constructor: `TreeSet(Comparator c)`.

## 1.3.5 PriorityQueue, ArrayDeque and EnumSet

- **PriorityQueue:** the head is always the element with the highest priority; without a comparator this is the **smallest** element. The elements must be taken with `poll()`; an iterator does **not** give them in sorted order.
- **ArrayDeque:** a dynamic array for both ends, without a capacity limit. It is the recommended class for a **stack** or a queue. `null` is not allowed.
- **EnumSet:** a very compact set for enum constants. It has no constructors, only methods such as `EnumSet.of(...)`, `allOf(...)`, `noneOf(...)`, `range(...)`.

**Java program: sets, queues and stacks**

```
import java.util.*;

public class SetQueueDemo {
    public static void main(String[] args) {
        String[] in = {"pen", "ink", "map", "pen", "cap", "ink", "box"};
        List<String> data = Arrays.asList(in);

        System.out.println("HashSet       size " + new HashSet<>(data).size());
        System.out.println("LinkedHashSet " + new LinkedHashSet<>(data));
        TreeSet<String> t = new TreeSet<>(data);
        System.out.println("TreeSet       " + t);
        System.out.println("  first " + t.first() + ", ceiling(d) " + t.ceiling("d")
                + ", headSet(ink) " + t.headSet("ink"));

        LinkedList<Integer> list = new LinkedList<>(List.of(20, 30, 40));
        list.addFirst(10); list.addLast(50); list.removeFirst();
        System.out.println("LinkedList    " + list);

        PriorityQueue<Integer> pq = new PriorityQueue<>(List.of(42, 7, 19, 3));
        System.out.print("PriorityQueue ");
        while (!pq.isEmpty()) System.out.print(pq.poll() + " ");

        ArrayDeque<String> stack = new ArrayDeque<>();
        for (String s : new String[]{"A", "B", "C"}) stack.push(s);
        System.out.print("\nArrayDeque    ");
        while (!stack.isEmpty()) System.out.print(stack.pop() + " ");
        System.out.println();
    }
}
```

**Output:**

```
HashSet       size 5
LinkedHashSet [pen, ink, map, cap, box]
TreeSet       [box, cap, ink, map, pen]
  first box, ceiling(d) ink, headSet(ink) [box, cap]
LinkedList    [20, 30, 40, 50]
PriorityQueue 3 7 19 42 
ArrayDeque    C B A 
```

# 1.4 Accessing a Collection via an Iterator

An **iterator** is an object that goes through a collection and returns the elements one by one. Every collection has a method **`iterator()`**.

| Iterator | ListIterator (only for lists) |
|---|---|
| `boolean hasNext()` | also `boolean hasPrevious()` |
| `E next()` | also `E previous()` |
| `void remove()` | `void remove()` |
| `void forEachRemaining(Consumer c)` | `void add(E obj)`, `void set(E obj)` |
| One direction | Both directions; `nextIndex()`, `previousIndex()` |

**Three steps:**

1. Get an iterator to the start of the collection with `iterator()`.
2. Make a loop that runs as long as `hasNext()` returns true.
3. In the loop, get each element with `next()`.

:::fig The cursor of an iterator stands between the elements
type: draw
size: 460 97
poly 90 35.6 140 35.6 140 55.6 90 55.6 thin fill=blue
text 115 42.7 "A" center bold size=8
poly 140 35.6 190 35.6 190 55.6 140 55.6 thin fill=blue
text 165 42.7 "B" center bold size=8
poly 190 35.6 240 35.6 240 55.6 190 55.6 thin fill=blue
text 215 42.7 "C" center bold size=8
poly 240 35.6 290 35.6 290 55.6 240 55.6 thin fill=blue
text 265 42.7 "D" center bold size=8
line 90 31.6 90 61.6 dash
text 90 21 "0" center size=6.4
line 140 31.6 140 61.6 dash
text 140 21 "1" center size=6.4
line 190 31.6 190 61.6 dash
text 190 21 "2" center size=6.4
line 240 31.6 240 61.6 dash
text 240 21 "3" center size=6.4
line 290 31.6 290 61.6 dash
text 290 21 "4" center size=6.4
arrow 90 81.6 90 63.6 red
text 90 85 "start" center size=6.6
arrow 140 81.6 140 63.6 gold
text 140 85 "after next()" center size=6.6
arrow 290 81.6 290 63.6 navy
text 290 85 "end: hasNext() is false" center size=6.6
arrow 150 9.6 190 9.6 navy
text 194 7 "next() goes over one element and returns it" left size=6.6
:::

- `next()` without a further element throws a **NoSuchElementException**.
- `remove()` removes the element that was returned last. A call without a `next()` before it throws an **IllegalStateException**.
- If the collection itself is changed during the loop, for example with `list.remove(x)`, the iterator throws a **ConcurrentModificationException**. So elements are removed with the iterator, or with `removeIf()`.

**The for-each loop** is shorter: `for (int x : list) sum += x;`. It is enough if the elements are only read, in the forward direction. It cannot remove elements or go backwards.

**Spliterators** were added in JDK 8. They can also **split** the elements into parts for parallel processing (`trySplit()`). The method **`tryAdvance(action)`** joins `hasNext()` and `next()`: it performs the action on the next element and returns false if there is none. `forEachRemaining(action)` handles all the remaining elements.

**Java program: Iterator, ListIterator and Spliterator**

```
import java.util.*;

public class IterDemo {
    public static void main(String[] args) {
        ArrayList<Integer> m = new ArrayList<>(List.of(35, 72, 18, 90, 44));

        Iterator<Integer> it = m.iterator();
        while (it.hasNext())
            if (it.next() < 40) it.remove();         // safe removal
        System.out.println("After Iterator " + m);

        ListIterator<Integer> li = m.listIterator();
        while (li.hasNext()) li.set(li.next() + 5);  // change the elements
        System.out.print("Backwards ");
        while (li.hasPrevious()) System.out.print(li.previous() + " ");

        System.out.print("\nfor-each  ");
        for (int x : m) System.out.print(x + " ");

        System.out.print("\nSpliterator ");
        Spliterator<Integer> sp = m.spliterator();
        while (sp.tryAdvance(x -> System.out.print(x + " ")));

        try {
            for (Integer x : m) if (x == 77) m.remove(x);
        } catch (ConcurrentModificationException e) {
            System.out.println("\nRemoval inside for-each: " + e.getClass().getSimpleName());
        }
    }
}
```

**Output:**

```
After Iterator [72, 90, 44]
Backwards 49 95 77 
for-each  77 95 49 
Spliterator 77 95 49 
Removal inside for-each: ConcurrentModificationException
```

# 1.5 Storing User-Defined Classes in Collections

Collections can store objects of any class, including your own. The following points are important:

- **`toString()`** should be overridden, so that the objects can be printed.
- For **HashSet** and as a key of a **HashMap**, both **`equals()`** and **`hashCode()`** must be overridden. **Equal objects must have equal hash codes.** Otherwise two equal students would be stored twice.
- For **TreeSet**, **TreeMap** and sorting, the class must implement **`Comparable`**, or a **Comparator** must be given.

**Java program: student objects in a LinkedList and a HashSet (laboratory program)**

```
import java.util.*;

class Student {
    private final String usn, name;
    private final double cgpa;
    Student(String usn, String name, double cgpa) {
        this.usn = usn; this.name = name; this.cgpa = cgpa;
    }
    String getName() { return name; }
    double getCgpa() { return cgpa; }
    @Override public boolean equals(Object o) {
        return o instanceof Student s && usn.equals(s.usn);
    }
    @Override public int hashCode() { return usn.hashCode(); }
    @Override public String toString() { return usn + " " + name + " " + cgpa; }
}

public class StudentDemo {
    public static void main(String[] args) {
        LinkedList<Student> list = new LinkedList<>();
        list.add(new Student("IS07", "Meena", 8.4));
        list.add(new Student("IS02", "Arjun", 9.1));
        list.add(new Student("IS11", "Farha", 8.4));
        list.sort(Comparator.comparingDouble(Student::getCgpa).reversed()
                            .thenComparing(Student::getName));
        for (Student s : list) System.out.println(s);

        Set<Student> set = new HashSet<>(list);
        System.out.println("Duplicate added? " + set.add(new Student("IS07", "Meena", 8.4)));
        System.out.println("Contains IS11?   " + set.contains(new Student("IS11", "", 0)));
    }
}
```

**Output:**

```
IS02 Arjun 9.1
IS11 Farha 8.4
IS07 Meena 8.4
Duplicate added? false
Contains IS11?   true
```

The second student IS07 is a different object, but `equals()` returns true, so the set refuses it.

# 1.6 The RandomAccess Interface

**RandomAccess** contains **no methods**: it is a **marker interface**. A collection that implements it signals that it supports **efficient random access** to its elements by index. `ArrayList` and the legacy class `Vector` implement it; `LinkedList` does not.

A program can test it at run time and choose the better method:

```
if (list instanceof RandomAccess)
    for (int i = 0; i < list.size(); i++) use(list.get(i));
else
    for (Object x : list) use(x);          // iterator: no search from the start
```

The following program shows the difference. It counts the steps that a linked list needs to reach every index, always from the nearer end.

```
import java.util.*;

public class Cost {
    // counts the steps that a linked list needs to reach an index (from the nearer end)
    static long steps(int n) {
        long s = 0;
        for (int i = 0; i < n; i++) s += Math.min(i, n - 1 - i);
        return s;
    }
    public static void main(String[] args) {
        System.out.println("     n   ArrayList get(i)   LinkedList get(i): steps for all elements");
        for (int n : new int[]{100, 1000, 10000})
            System.out.printf("%6d %18d %18d%n", n, n, steps(n));
        List<Integer> a = new ArrayList<>(), b = new LinkedList<>();
        System.out.println("ArrayList is RandomAccess? " + (a instanceof RandomAccess));
        System.out.println("LinkedList is RandomAccess? " + (b instanceof RandomAccess));
    }
}
```

**Output:**

```
     n   ArrayList get(i)   LinkedList get(i): steps for all elements
   100                100               2450
  1000               1000             249500
 10000              10000           24995000
ArrayList is RandomAccess? true
LinkedList is RandomAccess? false
```

# 1.7 Working with Maps

A **map** stores associations between **keys** and **values**. Both are objects. The **keys must be unique**; values may be repeated. With a key you can find its value.

Maps do **not** implement `Iterable`, so a for-each loop cannot run over a map directly. But a map gives **collection views**, which can be used in a loop: `entrySet()`, `keySet()` and `values()`.

## 1.7.1 The map interfaces

:::fig Map interfaces and classes; entries of a map
type: draw
size: 460 124
poly 117 100 183 100 183 118 117 118 thin fill=blue
text 150 106.6 "Map" center bold size=6.8
line 150 100 150 91 thin
line 60 91 240 91 thin
line 60 91 60 84 thin
line 240 91 240 84 thin
poly 27 67 93 67 93 83 27 83 thin fill=cream
text 60 72.7 "HashMap" center size=6.4
line 60 67 60 53 thin
poly 24 37 96 37 96 53 24 53 thin fill=cream
text 60 42.7 "LinkedHashMap" center size=6.4
poly 207 66 273 66 273 84 207 84 thin fill=blue
text 240 72.6 "SortedMap" center bold size=6.8
line 240 66 240 54 thin
poly 202 36 278 36 278 54 202 54 thin fill=blue
text 240 42.6 "NavigableMap" center bold size=6.8
line 240 36 240 23 dash
poly 207 7 273 7 273 23 207 23 thin fill=cream
text 240 12.7 "TreeMap" center size=6.4
poly 327 75.5 373 75.5 373 90.5 327 90.5 thin fill=blue
text 350 80.6 "IS02" center size=6.8
arrow 374 83 396 83 navy
poly 397 75.5 443 75.5 443 90.5 397 90.5 thin fill=green
text 420 80.6 "Arjun" center size=6.8
poly 327 55.5 373 55.5 373 70.5 327 70.5 thin fill=blue
text 350 60.6 "IS07" center size=6.8
arrow 374 63 396 63 navy
poly 397 55.5 443 55.5 443 70.5 397 70.5 thin fill=green
text 420 60.6 "Meena" center size=6.8
poly 327 35.5 373 35.5 373 50.5 327 50.5 thin fill=blue
text 350 40.6 "IS11" center size=6.8
arrow 374 43 396 43 navy
poly 397 35.5 443 35.5 443 50.5 397 50.5 thin fill=green
text 420 40.6 "Farha" center size=6.8
text 350 102.4 "key (unique)" center bold size=6.8
text 420 102.4 "value" center bold size=6.8
text 385 20.4 "each line is a Map.Entry" center italic size=6.6
:::

| Interface | Description |
|---|---|
| **Map** | Maps unique keys to values |
| **Map.Entry** | One entry (key and value); an inner interface of Map |
| **SortedMap** | The entries are in ascending order of the keys |
| **NavigableMap** | Finds the entries with the closest keys |

| Method of Map | Use |
|---|---|
| `V put(K k, V v)` | Stores the entry; returns the old value of the key, or null |
| `V get(Object k)` | Returns the value, or **null** if the key is not found |
| `V getOrDefault(Object k, V d)` | Returns the value, or d if the key is not found |
| `boolean containsKey(k)`, `containsValue(v)` | Is the key or the value there? |
| `V remove(Object k)` | Removes the entry |
| `V putIfAbsent(K k, V v)` | Stores the entry only if the key is not there |
| `V merge(K k, V v, BiFunction f)` | Stores v, or joins it with the old value |
| `Set<Map.Entry<K,V>> entrySet()` | The set of all entries |
| `Set<K> keySet()`, `Collection<V> values()` | The keys; the values |
| `int size()`, `boolean isEmpty()`, `void clear()` | As in Collection |

**SortedMap:** `firstKey()`, `lastKey()`, `headMap(end)`, `tailMap(start)`, `subMap(start, end)`. **NavigableMap:** `lowerKey`, `floorKey`, `ceilingKey`, `higherKey`, the same methods with `Entry`, and `pollFirstEntry()`. **Map.Entry:** `getKey()`, `getValue()`, `setValue(v)`.

## 1.7.2 The map classes

| Class | Structure and order |
|---|---|
| **HashMap** | Hash table; no guaranteed order; one null key is allowed; get and put take constant time |
| **TreeMap** | Tree; sorted by key; O(log n) |
| **LinkedHashMap** | Hash table with a linked list; insertion order, or order of **last access** |
| **EnumMap** | For keys of an enum type |
| **WeakHashMap** | An entry can be removed by the garbage collector if its key is no longer used elsewhere |
| **IdentityHashMap** | Compares the keys with == instead of equals() |

If the third argument of the constructor `LinkedHashMap(capacity, fillRatio, true)` is **true**, the entries are in the order of the last access. The method **`removeEldestEntry()`** is called after each insertion; if it returns true, the oldest entry is removed. This makes a simple cache.

**Java program: counting words, sorted map and a small cache**

```
import java.util.*;

public class MapDemo {
    public static void main(String[] args) {
        String text = "to be or not to be that is the question";
        Map<String, Integer> count = new HashMap<>();
        for (String w : text.split(" ")) count.merge(w, 1, Integer::sum);
        System.out.println("to = " + count.get("to") + ", java = " + count.get("java")
                + ", default " + count.getOrDefault("java", 0));

        TreeMap<String, Integer> t = new TreeMap<>(count);      // sorted by key
        for (Map.Entry<String, Integer> e : t.entrySet())
            System.out.print(e.getKey() + ":" + e.getValue() + " ");
        System.out.println("\nfirst " + t.firstKey() + ", last " + t.lastKey()
                + ", headMap(is) " + t.headMap("is"));

        // access order: a small cache that forgets the least recently used entry
        Map<String, Integer> lru = new LinkedHashMap<>(8, 0.75f, true) {
            private static final long serialVersionUID = 1L;
            @Override protected boolean removeEldestEntry(Map.Entry<String, Integer> e) {
                return size() > 3;
            }
        };
        lru.put("A", 1); lru.put("B", 2); lru.put("C", 3);
        lru.get("A"); lru.put("D", 4);
        System.out.println("LRU cache " + lru.keySet());
    }
}
```

**Output:**

```
to = 2, java = null, default 0
be:2 is:1 not:1 or:1 question:1 that:1 the:1 to:2 
first be, last to, headMap(is) {be=2}
LRU cache [C, A, D]
```

# 1.8 Comparators

`TreeSet`, `TreeMap` and the sorting methods use the **natural order** (A before B, 1 before 2). A **Comparator** defines another order. It is a generic functional interface with the method:

**int compare(T a, T b)**

| Result | Meaning |
|---|---|
| **Negative** | a comes before b |
| **0** | a and b are equal in this order |
| **Positive** | a comes after b |

Useful methods since JDK 8: `reversed()`, `Comparator.reverseOrder()`, `Comparator.naturalOrder()`, `Comparator.comparing(key)`, `comparingInt`, `comparingDouble`, `thenComparing(...)` (second criterion if the first gives 0), `nullsFirst`, `nullsLast`. A comparator can be a class or a **lambda expression**, for example `(a, b) -> b.compareTo(a)`.

| Comparable | Comparator |
|---|---|
| `int compareTo(T o)` | `int compare(T a, T b)` |
| Package java.lang | Package java.util |
| Written **inside** the class of the objects | Written in a **separate** class or as a lambda |
| One natural order | Any number of orders |
| `Collections.sort(list)` | `Collections.sort(list, comparator)` |

**Java program: random multiples of 2 and 5, sorted by the tens place (laboratory program)**

```
import java.util.*;

public class TensDemo {
    static class TensComparator implements Comparator<Integer> {
        @Override public int compare(Integer a, Integer b) {
            return Integer.compare(a / 10 % 10, b / 10 % 10);
        }
    }
    public static void main(String[] args) {
        int low = 100, high = 999;
        Random r = new Random(1);                   // fixed seed: same numbers each time
        List<Integer> list = new ArrayList<>();
        while (list.size() < 8) {
            int n = low + r.nextInt(high - low + 1);
            if (n % 2 == 0 && n % 5 == 0) list.add(n);
        }
        System.out.println("Numbers       " + list);
        list.sort(new TensComparator());
        System.out.println("By tens place " + list);
        list.sort((a, b) -> {                        // tens place, then the value
            int c = Integer.compare(a / 10 % 10, b / 10 % 10);
            return c != 0 ? c : a.compareTo(b);
        });
        System.out.println("Then by value " + list);
    }
}
```

**Output:**

```
Numbers       [410, 400, 520, 960, 220, 200, 100, 910]
By tens place [400, 200, 100, 410, 910, 520, 220, 960]
Then by value [100, 200, 400, 410, 910, 220, 520, 960]
```

The first sort is **stable**: numbers with the same tens digit keep their old order. For example, 400, 200 and 100 all have the tens digit 0 and stay in the order of the list. The second sort also compares the values, so they become 100, 200, 400.

:::note Example 3 (a comparator by hand)
Sort 47, 12, 95, 33 by the units digit. Which comparator is needed for the descending order of the units digit?
Units digits: 7, 2, 5, 3. Ascending: **12, 33, 95, 47**. Descending: `(a, b) -> Integer.compare(b % 10, a % 10)`, which gives 47, 95, 33, 12.
:::

# 1.9 The Collection Algorithms

The class **Collections** (with an s) contains **static** methods that work on collections and maps.

| Algorithm | Use |
|---|---|
| `sort(list)`, `sort(list, comp)` | Sorts the list |
| `binarySearch(list, value)` | Index of the value in a **sorted** list, or a negative number |
| `max(c)`, `min(c)` | Largest and smallest element; also with a comparator |
| `reverse(list)`, `shuffle(list)` | Reverses the order; random order |
| `rotate(list, n)` | Moves every element n places to the right |
| `swap(list, i, j)` | Exchanges two elements |
| `fill(list, x)`, `copy(to, from)` | Sets all elements to x; copies a list |
| `frequency(c, x)` | Counts how often x occurs |
| `disjoint(a, b)` | True if a and b have no common element |
| `nCopies(n, x)` | An unmodifiable list with n copies of x |
| `reverseOrder()` | A comparator for the reverse order |
| `synchronizedList(list)`, `synchronizedMap(m)` | A **thread-safe** view |
| `unmodifiableList(list)`, `unmodifiableSet(s)` | A **read-only** view |
| `checkedList(list, type)` | A view that checks the type of each element at run time |
| `emptyList()`, `EMPTY_LIST` | An empty unmodifiable list |

For a collection that is used by several threads, the program must also synchronize the loop with an iterator on the synchronized view.

# 1.10 Arrays

The class **Arrays** has static methods for ordinary arrays. It is a bridge between collections and arrays.

| Method | Use |
|---|---|
| `asList(a, b, ...)` | A list of **fixed size** that is backed by the array |
| `sort(a)`, `sort(a, from, to)` | Sorts the array, or a part of it |
| `parallelSort(a)` | Sorts parts at the same time and joins them |
| `binarySearch(a, x)` | Index of x in a **sorted** array, or a negative number |
| `copyOf(a, n)`, `copyOfRange(a, i, j)` | A copy with n elements (zeros are added if necessary); a part |
| `fill(a, x)` | Sets all elements to x |
| `equals(a, b)`, `deepEquals(a, b)` | Same contents? `deepEquals` is for nested arrays |
| `toString(a)`, `deepToString(a)` | The array as text |
| `setAll(a, f)` | Element i becomes f(i) |
| `stream(a)` | A stream of the elements |

**Java program: algorithms for lists and arrays**

```
import java.util.*;

public class AlgoDemo {
    public static void main(String[] args) {
        List<Integer> l = new ArrayList<>(List.of(12, 5, 30, 5, 21, 8));
        System.out.println("max " + Collections.max(l) + ", min " + Collections.min(l)
                + ", frequency of 5: " + Collections.frequency(l, 5));
        Collections.sort(l);
        System.out.println("sorted " + l + ", 21 is at " + Collections.binarySearch(l, 21));
        Collections.reverse(l);  System.out.println("reversed " + l);
        Collections.rotate(l, 2); System.out.println("rotated  " + l);
        Collections.swap(l, 0, 5); System.out.println("swapped  " + l);
        try { Collections.unmodifiableList(l).add(1); }
        catch (UnsupportedOperationException e) { System.out.println("read-only list: add fails"); }

        int[] a = {9, 4, 7, 1};
        int[] b = Arrays.copyOf(a, 6);               // two zeros are added
        Arrays.fill(b, 4, 6, 3);
        System.out.println("copy " + Arrays.toString(b));
        Arrays.sort(b);
        System.out.println("sort " + Arrays.toString(b) + ", 7 is at " + Arrays.binarySearch(b, 7));
        System.out.println("equal? " + Arrays.equals(a, b)
                + ", sum " + Arrays.stream(b).sum());
    }
}
```

**Output:**

```
max 30, min 5, frequency of 5: 2
sorted [5, 5, 8, 12, 21, 30], 21 is at 4
reversed [30, 21, 12, 8, 5, 5]
rotated  [5, 5, 30, 21, 12, 8]
swapped  [8, 5, 30, 21, 12, 5]
read-only list: add fails
copy [9, 4, 7, 1, 3, 3]
sort [1, 3, 3, 4, 7, 9], 7 is at 4
equal? false, sum 27
```

:::note Example 4 (binary search)
The sorted list is 4, 9, 15, 22, 31. What do Collections.binarySearch(list, 22) and binarySearch(list, 10) return?
22 is at index **3**. The value 10 is missing; it would be inserted at index 2, and the result is -(2) - 1 = **-3**.
:::

# 1.11 The Legacy Classes and Interfaces

The first versions of java.util had some classes and one interface for groups of objects. They were changed so that they fit into the framework, and they still work. All legacy classes are **synchronized**; the newer collection classes are not.

| Legacy type | Description | Replacement |
|---|---|---|
| **Enumeration** | Interface: `hasMoreElements()`, `nextElement()` | Iterator |
| **Vector** | Dynamic array, synchronized | ArrayList |
| **Stack** | Subclass of Vector, last in first out | ArrayDeque |
| **Dictionary** | Abstract class for key and value pairs | Map |
| **Hashtable** | Hash table of keys and values, synchronized; no null key or value | HashMap |
| **Properties** | Subclass of Hashtable; keys and values are strings | (still used) |

**Vector** has an initial capacity and an **increment**: `Vector(int size, int incr)`. When it is full, the capacity grows by the increment; without an increment it is **doubled**. Old methods: `addElement`, `elementAt`, `removeElement`, `firstElement`, `capacity`, `elements()`.

**Stack** adds `push(e)`, `pop()`, `peek()`, `empty()` and `search(e)` (1 for the top element, -1 if it is not found). `pop()` on an empty stack throws an **EmptyStackException**.

**Properties** is used for settings. `getProperty(key, default)` returns the default if the key is missing. The settings can be written to a file with **`store()`** and read again with **`load()`**.

**Java program: Vector, Enumeration, Stack and Properties**

```
import java.util.*;

public class LegacyDemo {
    public static void main(String[] args) {
        Vector<Integer> v = new Vector<>(3, 2);      // capacity 3, increment 2
        for (int i = 1; i <= 4; i++) v.addElement(i * i);
        System.out.println("Vector " + v + " capacity " + v.capacity());
        Enumeration<Integer> e = v.elements();
        int sum = 0;
        while (e.hasMoreElements()) sum += e.nextElement();
        System.out.println("Sum with Enumeration " + sum);

        Stack<Character> st = new Stack<>();         // check the brackets
        for (String s : new String[]{"{[()]}", "{[(])}"}) {
            boolean ok = true; st.clear();
            for (char c : s.toCharArray()) {
                if ("([{".indexOf(c) >= 0) st.push(c);
                else if (st.empty() || "([{".indexOf(st.pop()) != ")]}".indexOf(c)) ok = false;
            }
            System.out.println(s + " " + (ok && st.empty() ? "balanced" : "not balanced"));
        }
        Properties p = new Properties();
        p.setProperty("college", "VTU");
        System.out.println(p.getProperty("college") + ", " + p.getProperty("sem", "not set"));
    }
}
```

**Output:**

```
Vector [1, 4, 9, 16] capacity 5
Sum with Enumeration 30
{[()]} balanced
{[(])} not balanced
VTU, not set
```

| ArrayList | Vector |
|---|---|
| Not synchronized, faster | Synchronized, slower |
| Grows by about one half | Is doubled, or grows by the increment |
| Iterator, ListIterator | Also Enumeration |
| Collection class from the start | Legacy class |

# 1.12 Parting Thoughts on Collections

The framework gives powerful, tested solutions for the most common programming tasks. Collections are not only for large jobs such as company databases, mailing lists or inventory systems. They also help in small ones: a **TreeMap** is ideal for the folder structure of files, and a **TreeSet** for project data. Think of a collection whenever you store and look up groups of objects.

**How to choose a collection:**

:::panel
**Position is important, duplicates allowed:** ArrayList (many reads), LinkedList (many changes at the ends).
**No duplicates:** HashSet (fast), LinkedHashSet (insertion order), TreeSet (sorted).
**Look up by key:** HashMap (fast), LinkedHashMap (insertion order), TreeMap (sorted).
**Work in turn:** ArrayDeque (stack, queue), PriorityQueue (smallest first).
:::

# 1.13 Practice (with answers)

:::panel
1. **Which package contains the Collections Framework?** java.util.
2. **Is Map a subinterface of Collection?** No. It is a separate hierarchy.
3. **What does add() of a Set return for a duplicate?** false.
4. **Difference between poll() and remove() of an empty queue?** poll() returns null; remove() throws a NoSuchElementException.
5. **Which class gives sorted unique elements?** TreeSet.
6. **Which methods must be overridden for keys of a HashMap?** equals() and hashCode().
7. **What is a marker interface?** An interface without methods, such as RandomAccess.
8. **When is a ConcurrentModificationException thrown?** If the collection is changed directly while an iterator is used.
9. **A HashSet has 32 buckets and the fill ratio 0.75. When is it enlarged?** With more than 24 elements.
10. **Difference between Collection and Collections?** Collection is an interface; Collections is a class with static algorithms.
:::

# Quick Revision

:::panel
- Framework: interfaces, classes, algorithms, iterators, maps. All are generic.
- List: positions and duplicates. Set: unique. Queue: from the head. Deque: both ends.
- ArrayList: dynamic array, fast get. LinkedList: fast at the ends.
- HashSet: hashing, no order. LinkedHashSet: insertion order. TreeSet: sorted tree.
- Iterator: hasNext, next, remove. ListIterator: also backwards, add, set. Spliterator: tryAdvance, trySplit.
- Own classes: toString, equals, hashCode, Comparable or a Comparator.
- Map: unique keys. HashMap, LinkedHashMap, TreeMap. Views: entrySet, keySet, values.
- Comparator: compare(a, b) negative, zero, positive; reversed, thenComparing.
- Collections: sort, binarySearch, max, reverse, synchronizedList, unmodifiableList. Arrays: asList, sort, copyOf, fill.
- Legacy: Enumeration, Vector, Stack, Dictionary, Hashtable, Properties (synchronized).
:::

# 1.14 Important Exam Questions

:::panel
1. What is the Collections Framework? Explain its goals and its parts.
2. Explain the collection interfaces with a diagram of the hierarchy.
3. List and explain the methods of the Collection interface.
4. Explain the ArrayList class with a program for adding, removing and sorting elements and for toArray().
5. Compare ArrayList and LinkedList.
6. Explain HashSet, LinkedHashSet and TreeSet with examples.
7. What is an iterator? Explain Iterator and ListIterator with a program.
8. Write a program to store objects of a user-defined class in a collection.
9. Explain the map interfaces and the map classes. Write a program that counts the words of a text.
10. What is a comparator? Write a program that sorts random numbers by the tens place.
11. Compare Comparable and Comparator.
12. Explain any eight collection algorithms.
13. Explain the methods of the Arrays class.
14. Explain the legacy classes Vector, Stack, Hashtable and Properties.
15. Write short notes on: RandomAccess interface, Spliterator, PriorityQueue.
:::

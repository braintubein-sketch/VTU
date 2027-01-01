---
code: 1BCS302
subject: Object Oriented Programming with Java
scheme: VTU 2025 Scheme
module: 5
title: Enumerations, Type Wrappers and Generics
syllabus: Enumerations, type wrappers and autoboxing: enumerations (enumeration fundamentals, the values( ) and valueOf( ) methods), type wrappers (Character, Boolean, the numeric type wrappers), autoboxing (autoboxing and methods, in expressions, Boolean and Character values). Generics: a simple generics example, a generic class with two type parameters, the general form of a generic class. (Text: Herbert Schildt and Danny Coward, Java: The Complete Reference, 13th edition, chapters 12 and 14) 
---

# 5.1 Enumerations

An **enumeration** is a list of named constants that defines a new type. It is made with the keyword **enum**.

```
enum Apple { JONATHAN, GOLDEN, RED, WINESAP }

Apple ap = Apple.RED;             // no new is used
if (ap == Apple.RED) …            // compare with ==
switch (ap) { case RED: … }       // only the name, without Apple.
```

The constants are automatically **public, static and final**. A variable of the type can hold only these values, so wrong values are impossible.

## 5.1.1 values( ) and valueOf( )

- `static EnumType[] values()` gives an array of all the constants.
- `static EnumType valueOf(String str)` gives the constant with exactly this name; otherwise an IllegalArgumentException.

## 5.1.2 Java enumerations are class types

An enum can have **constructors, fields and methods**. The constructor is called once for each constant. Limits: an enum **cannot extend** a class, and it cannot be a superclass. Every enum is a subclass of **java.lang.Enum**, which gives:

| Method | Result |
|---|---|
| `int ordinal()` | Position in the list, from 0 |
| `int compareTo(e)` | Negative, 0 or positive, by the position |
| `boolean equals(Object o)` | true for the same constant |

### Program 1: Enumeration with constructor, fields and methods

```
enum Department {
    CSE("Computer Science", 120), ECE("Electronics", 90), MECH("Mechanical", 60);
    private final String title;              // field of every constant
    private final int seats;
    Department(String title, int seats) {    // constructor
        this.title = title; this.seats = seats;
    }
    String getTitle() { return title; }
    int getSeats() { return seats; }
}
class EnumDemo {
    public static void main(String[] args) {
        for (Department d : Department.values())              // values()
            System.out.println(d.ordinal() + " " + d + ": " + d.getTitle());
        Department x = Department.valueOf("ECE");             // valueOf()
        System.out.println("Seats in " + x + " = " + x.getSeats());
        System.out.println("CSE before ECE: " + (Department.CSE.compareTo(x) < 0));
        switch (x) {
            case CSE: System.out.println("Block A"); break;
            case ECE: System.out.println("Block B"); break;
            default:  System.out.println("Block C");
        }
        try {
            Department.valueOf("CIVIL");
        } catch (IllegalArgumentException e) {
            System.out.println("CIVIL is not in the list");
        }
    }
}
```

**Output:**

```
0 CSE: Computer Science
1 ECE: Electronics
2 MECH: Mechanical
Seats in ECE = 90
CSE before ECE: true
Block B
CIVIL is not in the list
```

### Program 2: Department from the keyboard

**Question.** Write a program with an enumeration Department that has CSE, ISE, ECE and MECH. Accept the name of a department as input and display it with valueOf( ).

```
import java.util.Scanner;
enum Department { CSE, ISE, ECE, MECH }
class DeptDemo {
    public static void main(String[] args) {
        System.out.print("Departments:");
        for (Department d : Department.values()) System.out.print(" " + d);
        System.out.println();
        Scanner in = new Scanner(System.in);
        String name = in.next().toUpperCase();            // ise becomes ISE
        try {
            Department d = Department.valueOf(name);
            System.out.println("Selected: " + d + ", position " + d.ordinal());
        } catch (IllegalArgumentException e) {
            System.out.println(name + " is not a department");
        }
        in.close();
    }
}
```

**Output:**

```
Departments: CSE ISE ECE MECH
Selected: ISE, position 1
```

The input was ise. With the input CIVIL the program prints "CIVIL is not a department".

# 5.2 Type Wrappers

Primitive types are not objects. They cannot be passed by reference, and collections such as ArrayList can hold only objects. A **type wrapper** is a class that puts a primitive value into an object.

| Primitive | Wrapper | Get the value |
|---|---|---|
| char | Character | `charValue()` |
| boolean | Boolean | `booleanValue()` |
| byte, short | Byte, Short | `byteValue()`, `shortValue()` |
| int, long | Integer, Long | `intValue()`, `longValue()` |
| float, double | Float, Double | `floatValue()`, `doubleValue()` |

- **Boxing:** value into an object: `Integer iOb = Integer.valueOf(100);`
- **Unboxing:** value out of the object: `int i = iOb.intValue();`
- The numeric wrappers are subclasses of the abstract class **Number**.
- Text into a number: `Integer.parseInt("25")`, `Double.parseDouble("2.5")`. Number into text: `iOb.toString()`.
- The constructors such as `new Integer(100)` are deprecated since JDK 9; valueOf( ) is used.

## 5.2.1 Character and Boolean

```
Character ch = Character.valueOf('a');    char c = ch.charValue();
Boolean b = Boolean.valueOf("true");      boolean v = b.booleanValue();
```

- `Boolean.valueOf(String)` gives true only for the text "true" (small or capital letters). Every other text gives false.
- Useful static methods: `Character.isDigit(c)`, `Character.isLetter(c)`, `Character.toUpperCase(c)`.

## 5.2.2 The numeric wrappers

All of them (Byte, Short, Integer, Long, Float, Double) are made with valueOf( ), from a value or from a text. Each has all the methods of **Number**: byteValue( ), shortValue( ), intValue( ), longValue( ), floatValue( ), doubleValue( ).

| Statement | Result |
|---|---|
| `Integer.valueOf("42")` | Integer object 42 |
| `Integer.parseInt("42")` | int 42 |
| `Integer.toBinaryString(10)` | "1010" |
| `Integer.MAX_VALUE` | 2147483647 |
| `Double.valueOf("3.7").intValue()` | 3 |
| `Integer.valueOf("4x")` | NumberFormatException |

# 5.3 Autoboxing and Auto-Unboxing

**Autoboxing** puts a primitive value into its wrapper object automatically, when an object is needed. **Auto-unboxing** takes the value out again, when a primitive value is needed. Both exist since JDK 5.

```
Integer iOb = 100;        // autobox:   Integer.valueOf(100)
int i = iOb;              // auto-unbox: iOb.intValue()
```

**Advantages:** shorter code, fewer errors, and primitive values can be used easily with collections and generics.

## 5.3.1 Autoboxing and methods

It also happens when an **argument** is passed to a method and when a method **returns** a value.

```
static int half(Integer v) { return v / 2; }    // v is unboxed
Integer h = half(50);                           // 50 is boxed, the result is boxed
```

## 5.3.2 Autoboxing in expressions

In an expression the objects are unboxed, the calculation is done, and the result is boxed again if necessary. Different numeric types can be mixed; the normal promotion rules are used.

```
Integer a = 100;
a++;                        // unbox, add 1, box
Integer b = a + a / 3;      // 101 + 33 = 134
Double d = 98.6;
d = d + a;                  // 199.6
```

An Integer can also control a **switch**: it is unboxed first.

## 5.3.3 Boolean and Character values

A Boolean is unboxed automatically in the condition of an if, a loop or the ? operator. A Character can be used like a char.

```
Boolean ok = true;
if (ok) …                   // ok is unboxed
Character ch = 'x';         // box a char
char c = ch;                // unbox
```

## 5.3.4 Warnings

- **Errors by hand:** with hand-made unboxing a wrong method gives a wrong value: `Integer iOb = 1000; iOb.byteValue()` is −24. Auto-unboxing always takes the right type.
- **null:** unboxing of a null reference gives a **NullPointerException**.
- **Comparison:** == compares two wrapper references, not the values. Use equals( ).
- **Speed:** each boxing costs time and memory. Use wrappers only when an object is needed.

### Program 3: Autoboxing in methods and expressions

```
import java.util.ArrayList;
class BoxingDemo {
    static int half(Integer v) { return v / 2; }        // unboxing in the method
    public static void main(String[] args) {
        Integer a = Integer.valueOf(100);               // boxing by hand
        int b = a.intValue();                           // unboxing by hand
        Integer c = 250;                                // autoboxing
        c++;                                            // unbox, add, box
        Integer h = half(c);                            // argument and return value
        System.out.println(a + " " + b + " " + c + " " + h);
        Integer i = 100;
        Double d = 98.6;
        d = d + i;                                      // mixed types in an expression
        System.out.println("d = " + d);
        String[] marks = {"72", "88", "65"};            // marks as text
        ArrayList<Integer> list = new ArrayList<>();
        for (String s : marks) list.add(Integer.parseInt(s));     // autoboxing
        int sum = 0;
        for (int m : list) sum += m;                    // auto-unboxing
        System.out.println(list + " average = " + (double) sum / list.size());
        Integer big = 1000;
        System.out.println("byteValue of 1000 = " + big.byteValue());
        Boolean ok = true; Character ch = 'x';
        if (ok) System.out.println("ch = " + ch);
    }
}
```

**Output:**

```
100 100 251 125
d = 198.6
[72, 88, 65] average = 75.0
byteValue of 1000 = -24
ch = x
```

### Program 4: Total and average of marks

**Question.** Read the marks of three subjects as strings, convert them into wrapper objects, and calculate the total and the average with autoboxing and unboxing.

```
import java.util.Scanner;
class MarksDemo {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        Integer[] marks = new Integer[3];
        for (int i = 0; i < 3; i++) {
            String text = in.next();                 // marks as a string
            marks[i] = Integer.valueOf(text);        // string to wrapper object
        }
        Integer total = 0;
        for (Integer m : marks) total += m;          // unbox, add, box
        Double average = total / 3.0;                // the double is boxed
        System.out.println("Marks   = " + marks[0] + ", " + marks[1] + ", " + marks[2]);
        System.out.println("Total   = " + total);
        System.out.printf("Average = %.2f%n", average);
        in.close();
    }
}
```

**Output:**

```
Marks   = 78, 85, 91
Total   = 254
Average = 84.67
```

# 5.4 Generics: A Simple Example

**Generics** means **parameterized types**. A class, an interface or a method gets the type of its data as a **parameter**. One class then works safely with many types. Generics were added in JDK 5.

:::fig One generic class is used for many types
type: draw
size: 460 135
poly 150 92.6 300 92.6 300 118.6 150 118.6 thin fill=lav
text 225 102.6 "class Holder<T>" center bold size=8.2
text 225 123 "one generic class" center size=7
arrow 170 92.6 70 61.6 navy
poly 12 37.6 128 37.6 128 61.6 12 61.6 thin fill=blue
text 70 46.9 "Holder<Integer>" center bold size=7.6
text 70 25 "T is Integer" center size=7.2
arrow 225 92.6 225 61.6 navy
poly 167 37.6 283 37.6 283 61.6 167 61.6 thin fill=cream
text 225 46.9 "Holder<String>" center bold size=7.6
text 225 25 "T is String" center size=7.2
arrow 280 92.6 380 61.6 navy
poly 322 37.6 438 37.6 438 61.6 322 61.6 thin fill=green
text 380 46.9 "Holder<Double>" center bold size=7.6
text 380 25 "T is Double" center size=7.2
text 225 7 "three different types, all checked by the compiler" center size=7
:::

- `class Holder<T>`: **T** is the **type parameter**, a placeholder for the real type. By convention it is one capital letter (T type, E element, K key, V value).
- `Holder<Integer>`: **Integer** is the **type argument**. In this object, T is Integer everywhere.
- The compiler makes only **one** class Holder. It removes the type information and puts the necessary casts into the program. This is called **erasure**.

### Program 5: A simple generic class

```
class Holder<T> {                                 // T: type parameter
    private final T value;
    Holder(T value) { this.value = value; }
    T getValue() { return value; }
    void showType() {
        System.out.println("T is " + value.getClass().getName());
    }
}
class GenDemo {
    public static void main(String[] args) {
        Holder<Integer> a = new Holder<Integer>(88);      // 88 is autoboxed
        a.showType();
        int v = a.getValue();                             // no cast is needed
        System.out.println("value = " + v);
        Holder<String> b = new Holder<String>("Generics");
        b.showType();
        String s = b.getValue();
        System.out.println("value = " + s + ", length " + s.length());
        // a = b;   error: Holder<String> is not a Holder<Integer>
    }
}
```

**Output:**

```
T is java.lang.Integer
value = 88
T is java.lang.String
value = Generics, length 8
```

## 5.4.1 Generics work only with reference types

The type argument must be a class or an interface. **Primitive types are not allowed:**

```
Holder<int> x = new Holder<int>(53);              // ERROR
Holder<Integer> y = new Holder<Integer>(53);      // correct: wrapper and autoboxing
```

## 5.4.2 Generic types differ by their type arguments

`Holder<Integer>` and `Holder<String>` are **different types**, although they come from the same class. So `a = b;` is a compile error. This is how generics prevent mistakes.

## 5.4.3 How generics improve type safety

The same class can be written without generics, with **Object** as the type. Then there are two problems: a **cast** is needed to get the value back, and a wrong cast is found only **at run time**.

### Program 6: The same class without generics

```
class ObjHolder {
    private final Object value;                   // any object
    ObjHolder(Object value) { this.value = value; }
    Object getValue() { return value; }
}
class NonGenDemo {
    public static void main(String[] args) {
        ObjHolder a = new ObjHolder(88);
        ObjHolder b = new ObjHolder("Non-generic");
        int v = (Integer) a.getValue();           // a cast is necessary
        System.out.println("value = " + v);
        a = b;                                    // compiles, but is a mistake
        try {
            v = (Integer) a.getValue();           // error only at run time
        } catch (ClassCastException e) {
            System.out.println("ClassCastException at run time");
        }
    }
}
```

**Output:**

```
value = 88
ClassCastException at run time
```

| Point | With Object | With generics |
|---|---|---|
| Cast | Needed by hand | Automatic |
| Wrong type is found | At **run time** (ClassCastException) | At **compile time** |
| Type safety | No | Yes |
| Code is used again for many types | Yes | Yes |
| Reading | Type of the data is not visible | Type is visible: `Holder<String>` |

# 5.5 A Generic Class with Two Type Parameters

More than one type parameter can be given, separated by commas.

### Program 7: The class Pair

```
class Pair<K, V> {                                // two type parameters
    private final K key;
    private final V value;
    Pair(K key, V value) { this.key = key; this.value = value; }
    K getKey() { return key; }
    V getValue() { return value; }
    void showTypes() {
        System.out.println(key.getClass().getSimpleName() + " and "
                + value.getClass().getSimpleName());
    }
}
class PairDemo {
    public static void main(String[] args) {
        Pair<String, Integer> p = new Pair<String, Integer>("Asha", 91);
        p.showTypes();
        System.out.println(p.getKey() + " has " + p.getValue() + " marks");
        Pair<Integer, Integer> q = new Pair<>(3, 4);          // both may be equal
        q.showTypes();
        System.out.println("sum = " + (q.getKey() + q.getValue()));
    }
}
```

**Output:**

```
String and Integer
Asha has 91 marks
Integer and Integer
sum = 7
```

Two type arguments must be given: `Pair<String, Integer>`. They may be different or the same. If both are always the same, one type parameter is enough.

# 5.6 The General Form of a Generic Class

```
class ClassName<type-parameter-list> {
    // fields and methods that use the type parameters
}

ClassName<type-argument-list> variable =
        new ClassName<type-argument-list>(constructor-arguments);
```

**Diamond operator.** From JDK 7 the type arguments on the right side can be left out. The compiler finds them: `Pair<Integer, String> p = new Pair<>(1, "one");`

| Part | Example |
|---|---|
| Type parameter list | `<T>`, `<K, V>` |
| Type argument list | `<Integer>`, `<String, Integer>` |
| Object creation | `new Holder<String>("Hi")` or `new Holder<>("Hi")` |

**What is not possible:** `new T()`, an array `new T[10]`, and a static field of the type T, because the real type is not known in the class at run time.

### Program 8: A generic stack

```
import java.util.ArrayList;
class GenStack<E> {
    private final ArrayList<E> list = new ArrayList<>();
    void push(E item) { list.add(item); }
    E pop() {
        if (list.isEmpty()) throw new RuntimeException("stack is empty");
        return list.remove(list.size() - 1);
    }
    boolean isEmpty() { return list.isEmpty(); }
}
class GenStackDemo {
    public static void main(String[] args) {
        GenStack<Integer> n = new GenStack<>();           // stack of integers
        for (int i = 1; i <= 4; i++) n.push(i * i);
        while (!n.isEmpty()) System.out.print(n.pop() + " ");
        System.out.println();
        GenStack<String> s = new GenStack<>();            // stack of strings
        for (String w : "generics are useful".split(" ")) s.push(w);
        while (!s.isEmpty()) System.out.print(s.pop() + " ");
        System.out.println();
        // n.push("text");   error at compile time
    }
}
```

**Output:**

```
16 9 4 1 
useful are generics 
```

One class gives a stack for every type, and a wrong type is refused by the compiler.

:::note Common mistakes in this module
- Writing `case Apple.RED:` in a traditional switch. Only RED is written.
- Comparing two Integer objects with ==. Use equals( ), because == compares the references.
- Giving valueOf( ) a name in small letters. The name must be exactly the same.
- Writing `new Department()` for an enumeration. Its constructor is called only by Java.
- Unboxing a null reference.
- Using a primitive type as a type argument: `Holder<int>`.
- Writing `new T()` or `new T[10]` in a generic class.
- Assigning a Holder<String> to a variable of the type Holder<Integer>.
:::

# 5.7 Practice (with answers)

:::panel
1. **What does Apple.valueOf("Red") give for enum Apple { RED }?** IllegalArgumentException, because the name must be exactly RED.
2. **What is the ordinal of the first constant?** 0.
3. **What is printed by Integer x = 5; x += 3; System.out.println(x);?** 8 (unboxing, addition, boxing).
4. **Which wrapper belongs to char?** Character.
5. **What does Boolean.valueOf("yes") give?** false. Only the text "true" gives true.
6. **Integer a = 1000, b = 1000; what is a.equals(b)?** true, because the values are equal. a == b compares the references and is normally false here.
7. **Which type is T in Holder<Double>?** Double.
8. **Is ArrayList<char> allowed?** No. ArrayList<Character> is correct.
9. **What is the name of the operator <> in new Pair<>(1, 2)?** Diamond operator.
10. **When is a wrong type found with generics?** At compile time.
:::

# Quick Revision

:::panel
- enum: constants are public static final; values( ), valueOf( ), ordinal( ); can have constructors, fields and methods.
- Wrappers: Integer, Double, Character …; boxing and unboxing are automatic from JDK 5.
- Number is the superclass of the numeric wrappers; parseInt( ) gives an int, valueOf( ) an object.
- Autoboxing happens in assignments, arguments, return values and expressions.
- Generics = parameterized types: class Holder<T>; T is the type parameter, Integer the type argument.
- Only reference types as type arguments; use the wrappers for primitive values.
- Advantages: type safety at compile time, no casts, one class for many types.
- Two parameters: class Pair<K, V>. Diamond operator: new Pair<>( … ).
- Erasure: one class file; the compiler adds the casts.
:::

# 5.8 Important Exam Questions

:::panel
1. What is an enumeration? Explain values( ) and valueOf( ), with a program.
2. Show that an enumeration can have constructors, fields and methods.
3. What are type wrappers? Explain boxing and unboxing.
4. Explain autoboxing and auto-unboxing in methods and expressions, with a program.
5. Write a program that accepts the name of a department and displays it with valueOf( ).
6. Write a program to read three marks as strings and to find the total and the average with wrapper objects.
7. What are generics? Explain a simple generic class, with a program.
8. How do generics improve type safety? Compare with a class that uses Object.
9. Write a program for a generic class with two type parameters.
10. Write the general form of a generic class. What is the diamond operator?
11. Why can a primitive type not be used as a type argument? What is the solution?
:::

---
code: BIS402
subject: Advanced Java
scheme: VTU 2022 Scheme
module: 2
title: String Handling
syllabus: String Handling: The String Constructors, String Length, Special String Operations, Character Extraction, String Comparison, Searching Strings, Modifying a String, Data Conversion Using valueOf(), Changing the Case of Characters Within a String, joining strings, Additional String Methods, StringBuffer, StringBuilder. (Text Book 1: Ch. 18)
---

# 2.1 Strings in Java

A **string** is a sequence of characters. In Java a string is not an array of characters, as in C, but an **object of the class String**. This has advantages: the class offers many ready methods for comparing, searching, joining and changing text.

**Strings are immutable.** After a String object has been created, its characters cannot be changed. Each method that seems to change a string makes a **new** String object with the result; the old one stays as it is. A String **variable**, on the other hand, can refer to another object at any time.

:::fig A String object never changes: the variable refers to a new object
type: draw
size: 460 125.6
text 20 113 "String s = \"VTU\";" left bold size=7.2
text 250 113 "s = s.concat(\" Belagavi\");" left bold size=7.2
text 30 77 "s" center bold size=7.4
poly 41 71.6 59 71.6 59 87.6 41 87.6 thin fill=grey
arrow 50 79.6 97 79.6 navy
poly 182 79.6 181.8 80.9 181.1 82.1 179.9 83.3 178.4 84.5 176.4 85.6 174 86.7 171.2 87.6 168.1 88.5 164.7 89.3 161 90 157.1 90.6 153 91 148.7 91.3 144.4 91.5 140 91.6 135.6 91.5 131.3 91.3 127 91 122.9 90.6 119 90 115.3 89.3 111.9 88.5 108.8 87.6 106 86.7 103.6 85.6 101.6 84.5 100.1 83.3 98.9 82.1 98.2 80.9 98 79.6 98.2 78.3 98.9 77.1 100.1 75.9 101.6 74.7 103.6 73.6 106 72.5 108.8 71.6 111.9 70.7 115.3 69.9 119 69.2 122.9 68.6 127 68.2 131.3 67.9 135.6 67.7 140 67.6 144.4 67.7 148.7 67.9 153 68.2 157.1 68.6 161 69.2 164.7 69.9 168.1 70.7 171.2 71.6 174 72.5 176.4 73.6 178.4 74.7 179.9 75.9 181.1 77.1 181.8 78.3 thin fill=blue
text 140 74 "\"VTU\"" center bold size=7.4
text 258 53 "s" center bold size=7.4
poly 269 47.6 287 47.6 287 63.6 269 63.6 thin fill=grey
line 287 61.6 328 83.6 dash
arrow 278 51.6 327 35.6 navy
poly 424 87.6 423.7 88.9 423 90.1 421.7 91.3 419.9 92.5 417.6 93.6 414.8 94.7 411.7 95.6 408.1 96.5 404.2 97.3 400 98 395.5 98.6 390.8 99 386 99.3 381 99.5 376 99.6 371 99.5 366 99.3 361.2 99 356.5 98.6 352 98 347.8 97.3 343.9 96.5 340.3 95.6 337.2 94.7 334.4 93.6 332.1 92.5 330.3 91.3 329 90.1 328.3 88.9 328 87.6 328.3 86.3 329 85.1 330.3 83.9 332.1 82.7 334.4 81.6 337.2 80.5 340.3 79.6 343.9 78.7 347.8 77.9 352 77.2 356.5 76.6 361.2 76.2 366 75.9 371 75.7 376 75.6 381 75.7 386 75.9 390.8 76.2 395.5 76.6 400 77.2 404.2 77.9 408.1 78.7 411.7 79.6 414.8 80.5 417.6 81.6 419.9 82.7 421.7 83.9 423 85.1 423.7 86.3 thin fill=grey
text 376 82 "\"VTU\"" center bold size=7.4
poly 424 31.6 423.7 32.9 423 34.1 421.7 35.3 419.9 36.5 417.6 37.6 414.8 38.7 411.7 39.6 408.1 40.5 404.2 41.3 400 42 395.5 42.6 390.8 43 386 43.3 381 43.5 376 43.6 371 43.5 366 43.3 361.2 43 356.5 42.6 352 42 347.8 41.3 343.9 40.5 340.3 39.6 337.2 38.7 334.4 37.6 332.1 36.5 330.3 35.3 329 34.1 328.3 32.9 328 31.6 328.3 30.3 329 29.1 330.3 27.9 332.1 26.7 334.4 25.6 337.2 24.5 340.3 23.6 343.9 22.7 347.8 21.9 352 21.2 356.5 20.6 361.2 20.2 366 19.9 371 19.7 376 19.6 381 19.7 386 19.9 390.8 20.2 395.5 20.6 400 21.2 404.2 21.9 408.1 22.7 411.7 23.6 414.8 24.5 417.6 25.6 419.9 26.7 421.7 27.9 423 29.1 423.7 30.3 thin fill=green
text 376 26 "\"VTU Belagavi\"" center bold size=7.4
line 218 11.6 218 119.6 thin
text 376 64 "the old object is not changed" center italic size=6.4
text 376 7 "a new object is made" center italic size=6.4
:::

**Reasons for immutable strings:**

1. They can be implemented more efficiently than changeable ones.
2. Equal literals can **share** one object (string pool).
3. They are safe for several threads and as keys of a HashMap, because they can never change.
4. They are safe for file names, addresses and class names.

For text that must be changed often, Java has the classes **StringBuffer** and **StringBuilder**. All three classes are in the package **java.lang**, so no import is needed. They are declared **final**: no subclass can be made. They implement the interface **CharSequence**.

:::fig The three string classes and their common interface
type: draw
size: 460 123.6
poly 175 97.6 285 97.6 285 117.6 175 117.6 thin fill=blue
text 230 104.9 "CharSequence" center bold size=7.4
text 296 102 "interface" left italic size=6.4
line 230 97.6 230 85.6 dash
line 80 85.6 380 85.6 dash
line 80 85.6 80 67.6 dash
poly 28 43.6 132 43.6 132 67.6 28 67.6 thin fill=cream
text 80 52.9 "String" center bold size=7.6
text 80 29 "immutable" center size=6.8
line 230 85.6 230 67.6 dash
poly 178 43.6 282 43.6 282 67.6 178 67.6 thin fill=cream
text 230 52.9 "StringBuffer" center bold size=7.6
text 230 29 "changeable, thread-safe" center size=6.8
line 380 85.6 380 67.6 dash
poly 328 43.6 432 43.6 432 67.6 328 67.6 thin fill=cream
text 380 52.9 "StringBuilder" center bold size=7.6
text 380 29 "changeable, fast" center size=6.8
text 230 7 "all three: final classes in java.lang" center italic size=6.6
:::

| Point | String | StringBuffer | StringBuilder |
|---|---|---|---|
| Can be changed? | No (immutable) | Yes | Yes |
| Thread-safe? | Yes | Yes (synchronized) | **No** |
| Speed when text is changed | Slow | Medium | **Fast** |
| Since | JDK 1.0 | JDK 1.0 | JDK 5 |
| Comparing the contents | `equals()` | `compareTo()` (JDK 11) | `compareTo()` (JDK 11) |

# 2.2 The String Constructors

The class String has several constructors:

| Constructor | Makes a string from |
|---|---|
| `String()` | Nothing: the empty string |
| `String(char[] chars)` | All characters of the array |
| `String(char[] chars, int start, int num)` | num characters, beginning at index start |
| `String(String s)` | A copy of another string |
| `String(byte[] a)`, `String(byte[] a, int start, int num)` | Bytes, using the default character set |
| `String(byte[] a, Charset cs)` | Bytes, using the given character set |
| `String(int[] codePoints, int start, int num)` | Unicode code points |
| `String(StringBuffer b)`, `String(StringBuilder b)` | The contents of a buffer or builder |

**Why bytes?** Java stores characters as 16-bit Unicode, but files and networks often use 8-bit bytes (ASCII, UTF-8). The byte constructors convert the 8-bit values into characters.

**Copies are independent.** The contents of the array are copied. If the array is changed later, the string stays the same.

**Java program: the String constructors (laboratory program)**

```
import java.nio.charset.StandardCharsets;

public class StrCtor {
    public static void main(String[] args) {
        char[] c = {'B', 'e', 'n', 'g', 'a', 'l', 'u', 'r', 'u'};
        byte[] ascii = {74, 97, 118, 97, 33};
        int[] points = {0x56, 0x54, 0x55, 0x20, 0x1F393};      // VTU and a cap symbol

        String s1 = new String();                    // empty string
        String s2 = new String(c);                   // from a char array
        String s3 = new String(c, 4, 5);             // 5 characters from index 4
        String s4 = new String(s2);                  // copy of another string
        String s5 = new String(ascii, StandardCharsets.US_ASCII);
        String s6 = new String(ascii, 0, 4, StandardCharsets.US_ASCII);
        String s7 = new String(points, 0, 3);        // from Unicode code points
        String s8 = new String(new StringBuffer("buffer"));
        String s9 = new String(new StringBuilder("builder"));

        c[0] = 'X';                                  // the strings do not change
        System.out.println("s1 [" + s1 + "] length " + s1.length());
        System.out.println("s2 " + s2 + "\ns3 " + s3 + "\ns4 " + s4);
        System.out.println("s5 " + s5 + "\ns6 " + s6 + "\ns7 " + s7);
        System.out.println("s8 " + s8 + "\ns9 " + s9);
        System.out.println("s2 == s4 " + (s2 == s4) + ", equals " + s2.equals(s4));
        System.out.println("With the symbol: " + new String(points, 0, 5).length() + " char values, "
            + new String(points, 0, 5).codePointCount(0, 6) + " code points");
    }
}
```

**Output:**

```
s1 [] length 0
s2 Bengaluru
s3 aluru
s4 Bengaluru
s5 Java!
s6 Java
s7 VTU
s8 buffer
s9 builder
s2 == s4 false, equals true
With the symbol: 6 char values, 5 code points
```

:::note Example 1 (start and number)
char[] c = {'n','o','t','e','b','o','o','k'}; What is new String(c, 4, 4)? What happens with new String(c, 6, 4)?
From index 4 four characters: **book**. The second call needs the indexes 6 to 9, but the last index is 7: **StringIndexOutOfBoundsException**.
:::

# 2.3 String Length

The **length** of a string is the number of characters in it: **`int length()`**.

`"Udupi".length()` is 5; the empty string has length 0. Spaces are counted too. Note the difference: for an array, `length` is a **field** (`a.length`), for a string it is a **method** (`s.length()`).

A character outside the basic Unicode range (for example an emoji) needs **two** char values. Then `length()` counts 2, while `codePointCount()` counts 1 (see the last line of the program above).

# 2.4 Special String Operations

Strings are used so often that Java supports them directly in the language.

## 2.4.1 String literals

For every text in quotation marks, Java makes a String object automatically. So a literal can be used wherever a String object is allowed: `String s = "abc";` or even `"abc".length()`.

Equal literals refer to the **same** object in the **string pool**. `new String("abc")` always makes a **new** object outside the pool. The method `intern()` returns the pool object with the same text.

:::fig String pool: a == b is true, a == c is false
type: draw
size: 460 121
poly 195 43 385 43 385 115 195 115 thin fill=blue
text 203 100.4 "string pool" left italic size=6.6
poly 333 75 332.8 76.4 332.1 77.7 330.9 79 329.3 80.3 327.2 81.5 324.8 82.6 322 83.7 318.8 84.7 315.3 85.5 311.5 86.3 307.5 86.9 303.3 87.4 298.9 87.7 294.5 87.9 290 88 285.5 87.9 281.1 87.7 276.7 87.4 272.5 86.9 268.5 86.3 264.7 85.5 261.2 84.7 258 83.7 255.2 82.6 252.8 81.5 250.7 80.3 249.1 79 247.9 77.7 247.2 76.4 247 75 247.2 73.6 247.9 72.3 249.1 71 250.7 69.7 252.8 68.5 255.2 67.4 258 66.3 261.2 65.3 264.7 64.5 268.5 63.7 272.5 63.1 276.7 62.6 281.1 62.3 285.5 62.1 290 62 294.5 62.1 298.9 62.3 303.3 62.6 307.5 63.1 311.5 63.7 315.3 64.5 318.8 65.3 322 66.3 324.8 67.4 327.2 68.5 329.3 69.7 330.9 71 332.1 72.3 332.8 73.6 thin fill=white
text 290 69.4 "\"abc\"" center bold size=7.6
poly 333 19 332.8 20.3 332.1 21.5 330.9 22.7 329.3 23.9 327.2 25 324.8 26.1 322 27 318.8 27.9 315.3 28.7 311.5 29.4 307.5 30 303.3 30.4 298.9 30.7 294.5 30.9 290 31 285.5 30.9 281.1 30.7 276.7 30.4 272.5 30 268.5 29.4 264.7 28.7 261.2 27.9 258 27 255.2 26.1 252.8 25 250.7 23.9 249.1 22.7 247.9 21.5 247.2 20.3 247 19 247.2 17.7 247.9 16.5 249.1 15.3 250.7 14.1 252.8 13 255.2 11.9 258 11 261.2 10.1 264.7 9.3 268.5 8.6 272.5 8 276.7 7.6 281.1 7.3 285.5 7.1 290 7 294.5 7.1 298.9 7.3 303.3 7.6 307.5 8 311.5 8.6 315.3 9.3 318.8 10.1 322 11 324.8 11.9 327.2 13 329.3 14.1 330.9 15.3 332.1 16.5 332.8 17.7 thin fill=green
text 290 13.4 "\"abc\"" center bold size=7.6
text 340 13.4 "new object outside the pool" left italic size=6.4
text 20 91.4 "a = \"abc\"" left bold size=7.2
poly 131 89 149 89 149 105 131 105 thin fill=grey
text 20 57.4 "b = \"abc\"" left bold size=7.2
poly 131 55 149 55 149 71 131 71 thin fill=grey
text 20 13.4 "c = new String(\"abc\")" left bold size=7.2
poly 131 11 149 11 149 27 131 27 thin fill=grey
arrow 140 97 247 78 navy
arrow 140 63 247 72 navy
arrow 140 19 247 19 navy
:::

**Text blocks** (since JDK 15) are literals over several lines between three quotation marks. Line breaks and inner quotation marks are kept, and the common indentation is removed.

## 2.4.2 String concatenation

Operators are not applied to String objects in general, with one exception: the operator **+** joins two strings and gives a new String object. It is also useful for splitting a long text over several program lines.

**With other types:** if one operand is a string, the other operand is changed into a string automatically. The operands are taken **from left to right**, so brackets can be important:

| Expression | Result | Reason |
|---|---|---|
| `"sum: " + 2 + 3` | sum: 23 | The string comes first, so 2 and then 3 are added as text |
| `"sum: " + (2 + 3)` | sum: 5 | The brackets are calculated first |
| `2 + 3 + " is the sum"` | 5 is the sum | Two numbers are added first |

## 2.4.3 String conversion and toString()

During concatenation Java calls **`String.valueOf()`**. For primitive types it gives the readable value; for objects it calls the method **`toString()`** of the object. Every class inherits `toString()` from **Object**, but the inherited version prints only the class name and a hash code, such as `Book@1b6d3586`. So a class should **override** it:

**`public String toString()`**

Then the object can be used in print statements and in concatenation.

**Java program: literals, concatenation and toString()**

```
class Book {
    private final String title; private final int pages;
    Book(String title, int pages) { this.title = title; this.pages = pages; }
    @Override public String toString() { return title + " (" + pages + " pages)"; }
}

public class StrOps {
    public static void main(String[] args) {
        System.out.println("Udupi".length());        // a literal is an object
        int age = 19;
        String s = "He is " + age + " years old.";   // concatenation
        System.out.println(s);
        System.out.println("sum: " + 2 + 3);         // text first: 23
        System.out.println("sum: " + (2 + 3));       // brackets: 5
        System.out.println(2 + 3 + " is the sum");   // numbers first: 5
        Book b = new Book("Advanced Java", 420);
        System.out.println("Book: " + b);            // calls b.toString()
        String t = """
            Name:  Asha
            Class: IV Sem ISE""";                    // text block
        System.out.println(t);
    }
}
```

**Output:**

```
5
He is 19 years old.
sum: 23
sum: 5
5 is the sum
Book: Advanced Java (420 pages)
Name:  Asha
Class: IV Sem ISE
```

:::note Example 2 (order of the + operator)
What is printed by System.out.println(1 + 2 + "3" + 4 * 5 + 6)?
The multiplication first: 4 * 5 = 20. Then from the left: 1 + 2 = 3, 3 + "3" = "33", "33" + 20 = "3320", and + 6 gives **33206**.
:::

# 2.5 Character Extraction

The characters of a string cannot be read with [ ] as in an array, but the index still starts at **0**.

| Method | Use |
|---|---|
| `char charAt(int where)` | The character at index where |
| `void getChars(int start, int end, char[] target, int tStart)` | Copies the characters start to **end - 1** into the array target from tStart on |
| `byte[] getBytes()` | The characters as bytes, for example for an 8-bit file |
| `char[] toCharArray()` | All characters as a new array |

:::fig Index of the characters: from 0 to length() - 1
type: draw
size: 460 92
poly 64 40.6 100 40.6 100 62.6 64 62.6 thin fill=blue
text 82 48.4 "B" center bold size=9
text 82 29 "0" center size=7
poly 100 40.6 136 40.6 136 62.6 100 62.6 thin fill=blue
text 118 48.4 "A" center bold size=9
text 118 29 "1" center size=7
poly 136 40.6 172 40.6 172 62.6 136 62.6 thin fill=blue
text 154 48.4 "N" center bold size=9
text 154 29 "2" center size=7
poly 172 40.6 208 40.6 208 62.6 172 62.6 thin fill=green
text 190 48.4 "G" center bold size=9
text 190 29 "3" center size=7
poly 208 40.6 244 40.6 244 62.6 208 62.6 thin fill=green
text 226 48.4 "A" center bold size=9
text 226 29 "4" center size=7
poly 244 40.6 280 40.6 280 62.6 244 62.6 thin fill=green
text 262 48.4 "L" center bold size=9
text 262 29 "5" center size=7
poly 280 40.6 316 40.6 316 62.6 280 62.6 thin fill=blue
text 298 48.4 "O" center bold size=9
text 298 29 "6" center size=7
poly 316 40.6 352 40.6 352 62.6 316 62.6 thin fill=blue
text 334 48.4 "R" center bold size=9
text 334 29 "7" center size=7
poly 352 40.6 388 40.6 388 62.6 352 62.6 thin fill=blue
text 370 48.4 "E" center bold size=9
text 370 29 "8" center size=7
text 40 29 "index" center italic size=7
pline 172.0 67.6 172.0 75.6 280.0 75.6 280.0 67.6 red
text 226 80 "substring(3, 6) = \"GAL\": index 3 to 5" center bold size=7
text 82 7 "charAt(0)" center size=6.8
arrow 82 15.6 82 27.6 navy
text 370 7 "charAt(length() - 1)" center size=6.8
arrow 370 15.6 370 27.6 navy
:::

- With `getChars()` the target array must be large enough.
- `charAt()` with a negative index, or an index that is not less than the length, throws a **StringIndexOutOfBoundsException**.

**Java program: character extraction**

```
import java.util.Arrays;

public class StrExtract {
    public static void main(String[] args) {
        String s = "Visvesvaraya Technological University";
        System.out.println("charAt(0)     " + s.charAt(0));
        char[] buf = new char[13];
        s.getChars(13, 26, buf, 0);                  // index 13 to 25
        System.out.println("getChars      " + new String(buf));
        System.out.println("getBytes      " + Arrays.toString("Java".getBytes()));
        int vowels = 0;
        for (char c : s.toCharArray())
            if ("aeiouAEIOU".indexOf(c) >= 0) vowels++;
        System.out.println("vowels        " + vowels);
        try {
            s.charAt(99);
        } catch (StringIndexOutOfBoundsException e) {
            System.out.println("charAt(99)    " + e.getClass().getSimpleName());
        }
    }
}
```

**Output:**

```
charAt(0)     V
getChars      Technological
getBytes      [74, 97, 118, 97]
vowels        14
charAt(99)    StringIndexOutOfBoundsException
```

# 2.6 String Comparison

## 2.6.1 equals() and equalsIgnoreCase()

**`boolean equals(Object str)`** returns true if both strings contain the **same characters in the same order**. Upper and lower case are different. **`boolean equalsIgnoreCase(String str)`** treats A to Z the same as a to z.

## 2.6.2 regionMatches(), startsWith() and endsWith()

**`boolean regionMatches(int start, String str2, int start2, int num)`** compares a part of this string with a part of str2. A second version has the first parameter **`boolean ignoreCase`**.

**`startsWith(str)`** and **`endsWith(str)`** are special cases: does the string begin or end with str? **`startsWith(str, index)`** begins the test at the given index.

## 2.6.3 equals() versus ==

| `equals()` | `==` |
|---|---|
| Compares the **characters** | Compares the **references** |
| True if the texts are equal | True only if both variables refer to the **same object** |
| The right choice for texts | Rarely useful for strings |

`"Hello" == new String("Hello")` is **false**, although the characters are the same (see the figure of the string pool).

## 2.6.4 compareTo()

For sorting, it is not enough to know that two strings are different. **`int compareTo(String str)`** also says which one comes first in dictionary order. The method belongs to the interface **Comparable**.

| Result | Meaning |
|---|---|
| Less than 0 | The calling string comes **before** str |
| 0 | The strings are equal |
| Greater than 0 | The calling string comes **after** str |

**How the number is found:** at the first position with different characters, the result is the difference of the two character codes. If one string is the beginning of the other, the result is the difference of the lengths. All capital letters come **before** the small letters (Z = 90, a = 97). `compareToIgnoreCase()` ignores this difference.

:::note Example 3 (values of compareTo)
Find "car".compareTo("cap"), "java".compareTo("javac") and "Z".compareTo("a").
r - p = 114 - 112 = **2**. Beginning is the same: 4 - 5 = **-1**. Z - a = 90 - 97 = **-7**, so Z comes before a.
:::

**Java program: comparing and sorting strings**

```
public class StrCompare {
    public static void main(String[] args) {
        String a = "Hello", b = "hello", c = "Hello", d = new String("Hello");
        System.out.println("equals            " + a.equals(d) + " " + a.equals(b));
        System.out.println("equalsIgnoreCase  " + a.equalsIgnoreCase(b));
        System.out.println("==                " + (a == c) + " " + (a == d) + " " + (a == d.intern()));

        String s = "Mangaluru port";
        System.out.println("startsWith        " + s.startsWith("Man") + " " + s.startsWith("port", 10));
        System.out.println("endsWith          " + s.endsWith("port"));
        System.out.println("regionMatches     " + s.regionMatches(10, "airport", 3, 4)
            + " " + s.regionMatches(true, 10, "PORTAL", 0, 4));

        System.out.println("compareTo         " + "apple".compareTo("banana") + " "
            + "car".compareTo("cap") + " " + "java".compareTo("javac") + " " + "Z".compareTo("a"));
        System.out.println("ignoring case     " + "Z".compareToIgnoreCase("a"));

        String[] n = {"Tumakuru", "Kolar", "Udupi", "Hassan", "Gadag"};
        for (int i = 0; i < n.length - 1; i++)       // exchange sort with compareTo
            for (int j = i + 1; j < n.length; j++)
                if (n[j].compareTo(n[i]) < 0) { String t = n[i]; n[i] = n[j]; n[j] = t; }
        System.out.println("sorted            " + String.join(", ", n));
    }
}
```

**Output:**

```
equals            true false
equalsIgnoreCase  true
==                true false true
startsWith        true true
endsWith          true
regionMatches     true true
compareTo         -1 2 -1 -7
ignoring case     25
sorted            Gadag, Hassan, Kolar, Tumakuru, Udupi
```

# 2.7 Searching Strings

| Method | Returns |
|---|---|
| `int indexOf(int ch)`, `int indexOf(String str)` | The index of the **first** occurrence |
| `int lastIndexOf(int ch)`, `int lastIndexOf(String str)` | The index of the **last** occurrence |
| `int indexOf(x, int start)` | The first occurrence from index start **to the end** |
| `int lastIndexOf(x, int start)` | The last occurrence from index start **back to 0** |

All of them return **-1** if nothing is found.

**Java program: searching**

```
public class StrSearch {
    public static void main(String[] args) {
        String s = "the cat and the dog and the bird";
        System.out.println("indexOf('t')           " + s.indexOf('t'));
        System.out.println("lastIndexOf('t')       " + s.lastIndexOf('t'));
        System.out.println("indexOf(\"the\")         " + s.indexOf("the"));
        System.out.println("lastIndexOf(\"the\")     " + s.lastIndexOf("the"));
        System.out.println("indexOf(\"the\", 1)      " + s.indexOf("the", 1));
        System.out.println("lastIndexOf(\"the\", 23) " + s.lastIndexOf("the", 23));
        System.out.println("indexOf(\"fish\")        " + s.indexOf("fish"));
        System.out.println("contains(\"dog\")        " + s.contains("dog"));
        int count = 0;                               // count all occurrences
        for (int i = s.indexOf("the"); i >= 0; i = s.indexOf("the", i + 1)) count++;
        System.out.println("\"the\" occurs           " + count + " times");
    }
}
```

**Output:**

```
indexOf('t')           0
lastIndexOf('t')       24
indexOf("the")         0
lastIndexOf("the")     24
indexOf("the", 1)      12
lastIndexOf("the", 23) 12
indexOf("fish")        -1
contains("dog")        true
"the" occurs           3 times
```

# 2.8 Modifying a String

String objects are immutable, so each of these methods returns a **new** string. The result must be used or stored; the call `s.toUpperCase();` alone has no effect on s.

| Method | Use |
|---|---|
| `String substring(int start)` | From start to the end |
| `String substring(int start, int end)` | From start to **end - 1** |
| `String concat(String str)` | Adds str at the end (same as +) |
| `String replace(char old, char new)` | Replaces every old character |
| `String replace(CharSequence old, CharSequence new)` | Replaces every old text |
| `String trim()` | Without spaces at the beginning and the end |
| `String strip()`, `stripLeading()`, `stripTrailing()` | The same for all Unicode white space; only in front; only at the end (JDK 11) |

The length of `substring(start, end)` is **end - start**.

**Java program: modifying strings**

```
public class StrModify {
    public static void main(String[] args) {
        String s = "programming";
        System.out.println("substring(3)      " + s.substring(3));
        System.out.println("substring(3, 7)   " + s.substring(3, 7));
        System.out.println("concat            " + "Java ".concat(s));
        System.out.println("replace char      " + s.replace('g', 'G'));
        System.out.println("replace text      " + "red car, red bus".replace("red", "blue"));
        System.out.println("trim              [" + "  \t VTU  ".trim() + "]");
        System.out.println("strip             [" + "  VTU  ".stripLeading() + "] ["
            + "  VTU  ".stripTrailing() + "]");
        s.toUpperCase();                             // result not used: s is unchanged
        System.out.println("s is still        " + s);

        String text = "This is a test. This is, too.", old = "is", neu = "was";
        String r = text; int i = 0;                  // replace all by hand, with substring
        while ((i = r.indexOf(old, i)) >= 0) {
            r = r.substring(0, i) + neu + r.substring(i + old.length());
            i += neu.length();
        }
        System.out.println(r);
    }
}
```

**Output:**

```
substring(3)      gramming
substring(3, 7)   gram
concat            Java programming
replace char      proGramminG
replace text      blue car, blue bus
trim              [VTU]
strip             [VTU  ] [  VTU]
s is still        programming
Thwas was a test. Thwas was, too.
```

The first sentence becomes "Thwas was a test", because "is" is also a part of the word "This". A program that must replace only whole words uses a regular expression: `text.replaceAll("\\\\bis\\\\b", "was")`.

:::note Example 4 (parts of a string)
s = "2BU24IS042". Take the year, the branch and the number out of this USN.
Year: s.substring(3, 5) = **24**. Branch: s.substring(5, 7) = **IS**. Number: s.substring(7) = **042**, and Integer.parseInt("042") = **42**.
:::

# 2.9 Data Conversion Using valueOf()

**`String.valueOf()`** changes data from the inner form into readable text. It is a **static, overloaded** method for all primitive types, for objects and for char arrays:

| Method | Result |
|---|---|
| `static String valueOf(double num)`, `valueOf(long num)`, ... | The number as text |
| `static String valueOf(Object ob)` | The result of `ob.toString()`; the text null for a null reference |
| `static String valueOf(char[] chars)` | The characters as a string |
| `static String valueOf(char[] chars, int start, int num)` | num characters from index start |

`valueOf()` is called when another type is joined with a string by +, and by `print()` and `println()`. For most arrays the result is only a cryptic text such as `[I@4e50df2e`; for a **char** array it is the text itself.

The other direction, from text to number, is done by the wrapper classes: `Integer.parseInt("42")`, `Double.parseDouble("3.5")`. A wrong text gives a **NumberFormatException**.

# 2.10 Changing the Case of Characters

**`String toLowerCase()`** and **`String toUpperCase()`** return a new string with small or capital letters. Digits and signs are not changed. Both methods also have a version with a **Locale**, because some languages have special rules.

# 2.11 Joining Strings

JDK 8 added the static method **`join()`**. It joins two or more strings and puts a **delimiter** between them, but not at the end:

**`static String join(CharSequence delim, CharSequence... strs)`**

A second version joins the elements of a collection: `String.join(", ", list)`.

# 2.12 Additional String Methods

| Method | Use |
|---|---|
| `boolean contains(CharSequence s)` | Does the string contain s? |
| `boolean contentEquals(CharSequence s)` | Same characters as s (also for a StringBuffer) |
| `boolean isEmpty()`, `boolean isBlank()` | Length 0; only white space (JDK 11) |
| `boolean matches(String regex)` | Does the whole string match the regular expression? |
| `String replaceAll(String regex, String s)`, `replaceFirst(...)` | Replaces all matches, or the first one |
| `String[] split(String regex)` | Splits the string at each match |
| `static String format(String fmt, Object... args)` | A formatted string, as in printf |
| `int codePointAt(int i)`, `int codePointCount(int a, int b)` | Unicode code point; number of code points |
| `IntStream chars()`, `Stream<String> lines()` | Streams of the characters and of the lines |
| `String repeat(int n)` | The string n times (JDK 11) |
| `String indent(int n)` | Moves every line n places (JDK 12) |

**Java program: conversion, case, joining and more methods**

```
import java.util.*;

public class StrMore {
    public static void main(String[] args) {
        char[] v = {'a', 'b', 'c', 'd'};
        System.out.println(String.valueOf(3.5) + " " + String.valueOf(true) + " "
            + String.valueOf(v) + " " + String.valueOf(v, 1, 2) + " "
            + String.valueOf((Object) null));
        System.out.println(Integer.parseInt("42") + 1);                    // text to number
        System.out.println("VTU Belagavi".toLowerCase() + " / " + "VTU Belagavi".toUpperCase());

        System.out.println(String.join(" -> ", "login", "search", "pay"));
        System.out.println(String.join("/", List.of("2026", "12", "28")));

        String line = "IS07, Meena , 8.4";
        for (String p : line.split("\\s*,\\s*")) System.out.print("[" + p + "] ");
        System.out.println();
        System.out.println(String.format("%-8s|%5d|%6.2f", "Meena", 7, 8.4));
        System.out.println("isEmpty " + "".isEmpty() + ", isBlank " + "  ".isBlank()
            + ", repeat " + "ab".repeat(3) + ", matches " + "IS07".matches("[A-Z]{2}\\d{2}"));
        System.out.println("lines " + "one\ntwo\nthree".lines().count()
            + ", codePointAt " + "A".codePointAt(0)
            + ", upper case letters " + "Java Server Pages".chars()
                .filter(Character::isUpperCase).count());
    }
}
```

**Output:**

```
3.5 true abcd bc null
43
vtu belagavi / VTU BELAGAVI
login -> search -> pay
2026/12/28
[IS07] [Meena] [8.4] 
Meena   |    7|  8.40
isEmpty true, isBlank true, repeat ababab, matches true
lines 3, codePointAt 65, upper case letters 3
```

# 2.13 StringBuffer

A **StringBuffer** is a string that can **grow and be changed**. Characters can be inserted in the middle or added at the end. It has two sizes:

- **`length()`**: the number of characters in it now;
- **`capacity()`**: the number of characters for which there is room.

| Constructor | Room |
|---|---|
| `StringBuffer()` | 16 characters |
| `StringBuffer(int size)` | size characters |
| `StringBuffer(String str)` | Contains str, and has room for **16 more** |
| `StringBuffer(CharSequence chars)` | Contains chars, and has room for 16 more |

:::fig new StringBuffer("Java"): length and capacity
type: draw
size: 460 86
poly 40.5 34.6 59.5 34.6 59.5 56.6 40.5 56.6 thin fill=blue
text 50 42.7 "J" center bold size=8
poly 59.5 34.6 78.5 34.6 78.5 56.6 59.5 56.6 thin fill=blue
text 69 42.7 "a" center bold size=8
poly 78.5 34.6 97.5 34.6 97.5 56.6 78.5 56.6 thin fill=blue
text 88 42.7 "v" center bold size=8
poly 97.5 34.6 116.5 34.6 116.5 56.6 97.5 56.6 thin fill=blue
text 107 42.7 "a" center bold size=8
poly 116.5 34.6 135.5 34.6 135.5 56.6 116.5 56.6 thin fill=white
poly 135.5 34.6 154.5 34.6 154.5 56.6 135.5 56.6 thin fill=white
poly 154.5 34.6 173.5 34.6 173.5 56.6 154.5 56.6 thin fill=white
poly 173.5 34.6 192.5 34.6 192.5 56.6 173.5 56.6 thin fill=white
poly 192.5 34.6 211.5 34.6 211.5 56.6 192.5 56.6 thin fill=white
poly 211.5 34.6 230.5 34.6 230.5 56.6 211.5 56.6 thin fill=white
poly 230.5 34.6 249.5 34.6 249.5 56.6 230.5 56.6 thin fill=white
poly 249.5 34.6 268.5 34.6 268.5 56.6 249.5 56.6 thin fill=white
poly 268.5 34.6 287.5 34.6 287.5 56.6 268.5 56.6 thin fill=white
poly 287.5 34.6 306.5 34.6 306.5 56.6 287.5 56.6 thin fill=white
poly 306.5 34.6 325.5 34.6 325.5 56.6 306.5 56.6 thin fill=white
poly 325.5 34.6 344.5 34.6 344.5 56.6 325.5 56.6 thin fill=white
poly 344.5 34.6 363.5 34.6 363.5 56.6 344.5 56.6 thin fill=white
poly 363.5 34.6 382.5 34.6 382.5 56.6 363.5 56.6 thin fill=white
poly 382.5 34.6 401.5 34.6 401.5 56.6 382.5 56.6 thin fill=white
poly 401.5 34.6 420.5 34.6 420.5 56.6 401.5 56.6 thin fill=white
pline 40.5 61.6 40.5 69.6 116.5 69.6 116.5 61.6 navy
text 78.5 74 "length() = 4" center bold size=7
pline 40.5 29.6 40.5 21.6 420.5 21.6 420.5 29.6 red
text 230 7 "capacity() = 4 + 16 = 20" center bold size=7
text 268 63 "room for 16 more characters" center italic size=7
:::

The extra room is important: new memory does not have to be allocated for every small change. That costs time and splits the memory into small pieces.

| Method | Use |
|---|---|
| `void ensureCapacity(int min)` | Makes room in advance |
| `void setLength(int len)` | Sets the length: cuts the text, or adds null characters |
| `char charAt(int i)`, `void setCharAt(int i, char ch)` | Reads or changes one character |
| `void getChars(int a, int b, char[] t, int s)` | Copies characters into an array |
| `StringBuffer append(x)` | Adds any type at the end |
| `StringBuffer insert(int i, x)` | Inserts any type at index i |
| `StringBuffer reverse()` | Reverses the characters |
| `StringBuffer delete(int start, int end)` | Removes start to **end - 1** |
| `StringBuffer deleteCharAt(int i)` | Removes one character |
| `StringBuffer replace(int start, int end, String s)` | Puts s in place of start to end - 1 |
| `String substring(int a)`, `substring(int a, int b)` | A part as a String |
| `int indexOf(String s)`, `lastIndexOf(String s)` | Searches a text |
| `void trimToSize()` | Reduces the capacity to the length |
| `String toString()` | The contents as a String |

`append()`, `insert()`, `delete()`, `replace()` and `reverse()` return the **same buffer**, so the calls can be **chained**: `b.append(a).append(" = ").append(42);`

:::fig Changing one and the same StringBuffer (new characters in green)
type: draw
size: 460 126
text 24 105.9 "b = \"I Java\"" left bold size=7.2
poly 180.5 103 199.5 103 199.5 120 180.5 120 thin fill=blue
text 190 108.8 "I" center bold size=7.6
poly 199.5 103 218.5 103 218.5 120 199.5 120 thin fill=blue
poly 218.5 103 237.5 103 237.5 120 218.5 120 thin fill=blue
text 228 108.8 "J" center bold size=7.6
poly 237.5 103 256.5 103 256.5 120 237.5 120 thin fill=blue
text 247 108.8 "a" center bold size=7.6
poly 256.5 103 275.5 103 275.5 120 256.5 120 thin fill=blue
text 266 108.8 "v" center bold size=7.6
poly 275.5 103 294.5 103 294.5 120 275.5 120 thin fill=blue
text 285 108.8 "a" center bold size=7.6
text 24 81.9 "b.insert(2, \"like \")" left bold size=7.2
poly 180.5 79 199.5 79 199.5 96 180.5 96 thin fill=blue
text 190 84.8 "I" center bold size=7.6
poly 199.5 79 218.5 79 218.5 96 199.5 96 thin fill=blue
poly 218.5 79 237.5 79 237.5 96 218.5 96 thin fill=green
text 228 84.8 "l" center bold size=7.6
poly 237.5 79 256.5 79 256.5 96 237.5 96 thin fill=green
text 247 84.8 "i" center bold size=7.6
poly 256.5 79 275.5 79 275.5 96 256.5 96 thin fill=green
text 266 84.8 "k" center bold size=7.6
poly 275.5 79 294.5 79 294.5 96 275.5 96 thin fill=green
text 285 84.8 "e" center bold size=7.6
poly 294.5 79 313.5 79 313.5 96 294.5 96 thin fill=green
poly 313.5 79 332.5 79 332.5 96 313.5 96 thin fill=blue
text 323 84.8 "J" center bold size=7.6
poly 332.5 79 351.5 79 351.5 96 332.5 96 thin fill=blue
text 342 84.8 "a" center bold size=7.6
poly 351.5 79 370.5 79 370.5 96 351.5 96 thin fill=blue
text 361 84.8 "v" center bold size=7.6
poly 370.5 79 389.5 79 389.5 96 370.5 96 thin fill=blue
text 380 84.8 "a" center bold size=7.6
text 24 57.9 "b.append(\"!\")" left bold size=7.2
poly 180.5 55 199.5 55 199.5 72 180.5 72 thin fill=blue
text 190 60.8 "I" center bold size=7.6
poly 199.5 55 218.5 55 218.5 72 199.5 72 thin fill=blue
poly 218.5 55 237.5 55 237.5 72 218.5 72 thin fill=blue
text 228 60.8 "l" center bold size=7.6
poly 237.5 55 256.5 55 256.5 72 237.5 72 thin fill=blue
text 247 60.8 "i" center bold size=7.6
poly 256.5 55 275.5 55 275.5 72 256.5 72 thin fill=blue
text 266 60.8 "k" center bold size=7.6
poly 275.5 55 294.5 55 294.5 72 275.5 72 thin fill=blue
text 285 60.8 "e" center bold size=7.6
poly 294.5 55 313.5 55 313.5 72 294.5 72 thin fill=blue
poly 313.5 55 332.5 55 332.5 72 313.5 72 thin fill=blue
text 323 60.8 "J" center bold size=7.6
poly 332.5 55 351.5 55 351.5 72 332.5 72 thin fill=blue
text 342 60.8 "a" center bold size=7.6
poly 351.5 55 370.5 55 370.5 72 351.5 72 thin fill=blue
text 361 60.8 "v" center bold size=7.6
poly 370.5 55 389.5 55 389.5 72 370.5 72 thin fill=blue
text 380 60.8 "a" center bold size=7.6
poly 389.5 55 408.5 55 408.5 72 389.5 72 thin fill=green
text 399 60.8 "!" center bold size=7.6
text 24 33.9 "b.replace(2, 6, \"love\")" left bold size=7.2
poly 180.5 31 199.5 31 199.5 48 180.5 48 thin fill=blue
text 190 36.8 "I" center bold size=7.6
poly 199.5 31 218.5 31 218.5 48 199.5 48 thin fill=blue
poly 218.5 31 237.5 31 237.5 48 218.5 48 thin fill=green
text 228 36.8 "l" center bold size=7.6
poly 237.5 31 256.5 31 256.5 48 237.5 48 thin fill=green
text 247 36.8 "o" center bold size=7.6
poly 256.5 31 275.5 31 275.5 48 256.5 48 thin fill=green
text 266 36.8 "v" center bold size=7.6
poly 275.5 31 294.5 31 294.5 48 275.5 48 thin fill=green
text 285 36.8 "e" center bold size=7.6
poly 294.5 31 313.5 31 313.5 48 294.5 48 thin fill=blue
poly 313.5 31 332.5 31 332.5 48 313.5 48 thin fill=blue
text 323 36.8 "J" center bold size=7.6
poly 332.5 31 351.5 31 351.5 48 332.5 48 thin fill=blue
text 342 36.8 "a" center bold size=7.6
poly 351.5 31 370.5 31 370.5 48 351.5 48 thin fill=blue
text 361 36.8 "v" center bold size=7.6
poly 370.5 31 389.5 31 389.5 48 370.5 48 thin fill=blue
text 380 36.8 "a" center bold size=7.6
poly 389.5 31 408.5 31 408.5 48 389.5 48 thin fill=blue
text 399 36.8 "!" center bold size=7.6
text 24 9.9 "b.delete(1, 6)" left bold size=7.2
poly 180.5 7 199.5 7 199.5 24 180.5 24 thin fill=blue
text 190 12.8 "I" center bold size=7.6
poly 199.5 7 218.5 7 218.5 24 199.5 24 thin fill=blue
poly 218.5 7 237.5 7 237.5 24 218.5 24 thin fill=blue
text 228 12.8 "J" center bold size=7.6
poly 237.5 7 256.5 7 256.5 24 237.5 24 thin fill=blue
text 247 12.8 "a" center bold size=7.6
poly 256.5 7 275.5 7 275.5 24 256.5 24 thin fill=blue
text 266 12.8 "v" center bold size=7.6
poly 275.5 7 294.5 7 294.5 24 275.5 24 thin fill=blue
text 285 12.8 "a" center bold size=7.6
poly 294.5 7 313.5 7 313.5 24 294.5 24 thin fill=blue
text 304 12.8 "!" center bold size=7.6
:::

**Java program: the StringBuffer methods (laboratory program)**

```
public class BufDemo {
    static void show(String what, StringBuffer b) {
        System.out.printf("%-26s %-22s length %2d, capacity %2d%n", what, b, b.length(), b.capacity());
    }
    public static void main(String[] args) {
        StringBuffer b = new StringBuffer("Java");   // capacity 4 + 16
        show("new", b);
        b.append(' ').append(17).append(" is fun");
        show("append", b);
        b.insert(8, "really ");
        show("insert(8, ...)", b);
        b.replace(8, 14, "is");
        show("replace(8, 14, \"is\")", b);
        b.delete(10, 13);
        show("delete(10, 13)", b);
        b.deleteCharAt(4);
        show("deleteCharAt(4)", b);
        b.setCharAt(0, 'L');
        show("setCharAt(0, 'L')", b);
        b.reverse();
        show("reverse", b);
        b.setLength(5);
        show("setLength(5)", b);
        b.ensureCapacity(60);
        show("ensureCapacity(60)", b);
        b.trimToSize();
        show("trimToSize", b);
        System.out.println(new StringBuffer().capacity() + " " + new StringBuffer(50).capacity());

        StringBuffer t = new StringBuffer("one two one");
        System.out.println(t.indexOf("one") + " " + t.lastIndexOf("one") + " "
            + t.substring(4, 7) + " " + t.charAt(4));
        String w = "madam";
        System.out.println(w + " palindrome? " + w.contentEquals(new StringBuffer(w).reverse()));
    }
}
```

**Output:**

```
new                        Java                   length  4, capacity 20
append                     Java 17 is fun         length 14, capacity 20
insert(8, ...)             Java 17 really is fun  length 21, capacity 42
replace(8, 14, "is")       Java 17 is is fun      length 17, capacity 42
delete(10, 13)             Java 17 is fun         length 14, capacity 42
deleteCharAt(4)            Java17 is fun          length 13, capacity 42
setCharAt(0, 'L')          Lava17 is fun          length 13, capacity 42
reverse                    nuf si 71avaL          length 13, capacity 42
setLength(5)               nuf s                  length  5, capacity 42
ensureCapacity(60)         nuf s                  length  5, capacity 86
trimToSize                 nuf s                  length  5, capacity  5
16 50
0 8 two t
madam palindrome? true
```

**New capacity:** when the room is not enough, the usual implementation makes the new capacity **2 × old + 2**. So 20 became 42, and 42 became 86.

:::note Example 5 (capacity)
A StringBuffer is made with new StringBuffer("Module"). What are its length and capacity? Twenty letters are added with one append(). What are they now?
Length **6**, capacity 6 + 16 = **22**. After the call the length is **26**. This is more than 22, so the capacity is 2 × 22 + 2 = **46**.
:::

# 2.14 StringBuilder

**StringBuilder** was added in JDK 5. It has the **same constructors and methods** as StringBuffer, with one important difference: it is **not synchronized**, which means that it is not thread-safe. Its advantage is **speed**.

- One thread works with the text: use **StringBuilder** (the normal case).
- Several threads change the same text without other synchronization: use **StringBuffer**.

**Why not simply +?** In a loop, `s = s + "x"` makes a new object in every step and copies the whole old text. The following program counts the characters that are copied.

```
public class Copies {
    public static void main(String[] args) {
        int n = 10_000;
        long plus = 0;                               // s = s + "x": the whole text is copied each time
        for (int len = 1; len <= n; len++) plus += len;

        long builder = n;                            // each character is written once ...
        StringBuilder b = new StringBuilder();
        for (int i = 0; i < n; i++) {
            int before = b.capacity();
            b.append('x');
            if (b.capacity() != before) builder += b.length() - 1;   // ... and moved when it grows
        }
        System.out.println("Characters copied with +       " + plus);
        System.out.println("Characters copied with builder " + builder);
        System.out.println("Capacity at the end            " + b.capacity());
    }
}
```

**Output:**

```
Characters copied with +       50005000
Characters copied with builder 28394
Capacity at the end            18430
```

With + the number is 1 + 2 + ... + n = **n(n + 1)/2**, which is O(n²). With a builder it is O(n): here about 1760 times fewer copies.

| Task | Good choice |
|---|---|
| Fixed text, keys, parameters | String |
| A few parts in one statement | String with + |
| Building text in a loop | StringBuilder |
| Building text that is shared by threads | StringBuffer |

# 2.15 Practice (with answers)

:::panel
1. **What does immutable mean?** The contents of the object cannot be changed after it has been created.
2. **What is the result of "Hello".substring(1, 3)?** el (index 1 and 2).
3. **What does "banana".lastIndexOf('a', 4) return?** 3, because the search goes from index 4 back.
4. **"abc" == new String("abc")?** false: different objects.
5. **How do you turn a String into a char array?** With toCharArray().
6. **What does "a,b,,c".split(",") contain?** a, b, an empty string and c: 4 elements.
7. **What is String.join("-", "a", "b", "c")?** a-b-c.
8. **What is the capacity of new StringBuffer()?** 16.
9. **How is a string reversed?** new StringBuilder(s).reverse().toString().
10. **Which class is thread-safe, StringBuffer or StringBuilder?** StringBuffer.
:::

# Quick Revision

:::panel
- String: object, immutable, final, in java.lang. Equal literals share one object in the pool.
- Constructors: empty, char array, part of an array, copy, bytes, code points, buffer, builder.
- length() is a method; index from 0 to length() - 1.
- + joins from left to right; objects are converted with toString().
- Extraction: charAt, getChars, getBytes, toCharArray.
- Comparison: equals, equalsIgnoreCase, regionMatches, startsWith, endsWith, compareTo. == compares references.
- Search: indexOf, lastIndexOf; -1 if not found.
- Modify: substring, concat, replace, trim, strip. All return new strings.
- valueOf: other types to text; parseInt: text to number. join: text with a delimiter.
- StringBuffer: capacity 16 more than the text; append, insert, delete, replace, reverse, setCharAt.
- StringBuilder: the same methods, faster, not thread-safe.
:::

# 2.16 Important Exam Questions

:::panel
1. Explain the String constructors with an example for each.
2. Why are strings immutable in Java? Explain with a diagram.
3. Explain string literals, concatenation and string conversion with toString().
4. Explain the character extraction methods with a program.
5. Explain the string comparison methods with examples.
6. Differentiate between equals() and ==.
7. Write a program that sorts an array of strings with compareTo().
8. Explain indexOf() and lastIndexOf() with their different forms.
9. Explain the methods for modifying a string: substring(), concat(), replace(), trim().
10. What is the use of valueOf()? Explain its forms.
11. Explain join() and any six additional String methods.
12. Explain the StringBuffer constructors and the difference between length() and capacity().
13. Explain append(), insert(), reverse(), delete(), deleteCharAt() and replace() of StringBuffer with a program.
14. Compare String, StringBuffer and StringBuilder.
15. Write a program that checks whether a string is a palindrome.
:::

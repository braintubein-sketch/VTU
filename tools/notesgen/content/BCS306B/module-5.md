---
code: BCS306B
subject: Object Oriented Programming with C++
scheme: VTU 2022 Scheme
module: 5
title: Exception Handling, C++ I/O and File I/O
syllabus: Exception handling: exception handling fundamentals, handling derived-class exceptions, exception handling options, applying exception handling. The C++ I/O system basics: C++ streams, the C++ classes, formatted I/O. File I/O: fstream and file classes, opening and closing a file, reading and writing text files, detecting EOF. (Text: Herbert Schildt, The Complete Reference C++, 4th edition, chapters 19, 20, 21) 
---

# 5.1 Exception Handling Fundamentals

An **exception** is an error that occurs while the program runs, for example a division by zero, no free memory, or a wrong index. **Exception handling** lets the program manage such errors in an orderly way: an error-handling routine is called automatically when an error occurs.

C++ uses three keywords:

- **try:** the statements that we want to monitor for exceptions are put into a try block.
- **throw:** if an exception (an error) occurs inside the try block, it is thrown.
- **catch:** the exception is caught and processed.

```
try {
    // try block
}
catch (type1 arg) {
    // catch block
}
catch (type2 arg) {
    // catch block
}
...
```

:::fig Flow of try, throw and catch
type: draw
size: 460 134
poly 26 106 146 106 146 128 26 128 thin fill=blue
text 86 114.3 "try block" center bold size=7.6
arrow 86 106 86 91 navy
poly 46 73 86 90 126 73 86 56 thin fill=cream
text 86 68.4 "error?" center size=7
arrow 126 73 186 73 red
text 156 75.4 "yes: throw" center size=6.8
poly 188 73 232 90 276 73 232 56 thin fill=cream
text 232 68.4 "type matches?" center size=6.6
arrow 276 73 330 73 navy
text 303 75.4 "yes" center size=6.8
poly 332 62 440 62 440 84 332 84 thin fill=cream
text 386 70.3 "catch block" center bold size=7.6
arrow 232 56 232 39 red
text 238 44.4 "no" left size=6.8
poly 171 17 293 17 293 37 171 37 thin fill=pink
text 232 24.4 "terminate( ), abort( )" center size=7.2
arrow 86 56 86 39 navy
text 80 44.4 "no" right size=6.8
poly 24 17 148 17 148 37 24 37 thin fill=green
text 86 24.4 "rest of the program" center size=7.2
line 386 62 386 7 navy
line 386 7 86 7 navy
arrow 86 7 86 16 navy
:::

**Rules:**

1. A try block can be as short as a few statements or as long as the whole main( ).
2. When an exception is thrown, it is caught by the catch statement whose **type matches** the type of the exception. Its argument receives the value. All other catch statements are bypassed.
3. After the catch block, the program continues **after the last catch**. The rest of the try block is **not** executed: catch is not called, the program is transferred to it.
4. `throw exception;` must be executed inside a try block or in a function that is called from one.
5. If no catch matches, the function **terminate( )** is called. It calls **abort( )**, and the program ends abnormally.
6. If no exception is thrown, no catch block is executed.

### Program 1: Division by zero

**Question.** Develop a function which throws a division by zero exception and catch it in a catch block. Demonstrate try, catch and throw.

```
#include <iostream>
using namespace std;

double divide(double a, double b)
{
    if (b == 0) throw "Division by zero is not possible";
    return a / b;
}
int main()
{
    double x, y;
    cout << "Enter two numbers: ";
    cin >> x >> y;
    try {
        cout << "First: " << divide(x, 4) << endl;
        cout << "Second: ";
        cout << divide(x, y) << endl;           // throws if y is 0
        cout << "This line is skipped\n";
    }
    catch (const char *msg) {
        cout << "Error: " << msg << endl;
    }
    cout << "The program continues\n";
    return 0;
}
```

**Output:**

```
Enter two numbers: 20 0
First: 5
Second: Error: Division by zero is not possible
The program continues
```

The exception is thrown in the function divide( ), outside the try block. This works, because divide( ) is **called from** the try block.

**The type must match exactly.** If a throw gives an int and the only catch has the type double, the exception is not caught, and the program is aborted.

## 5.1.1 Catching class types

An exception can have any type, also a **class type**. In real programs, most exceptions are objects of classes, because an object can describe the error with several values.

```
#include <iostream>
#include <string>
using namespace std;

class MyException {
public:
    string what;
    int value;
    MyException(string s, int v) { what = s; value = v; }
};
void setMarks(int m)
{
    if (m < 0 || m > 100) throw MyException("Marks not valid", m);
    cout << "Marks accepted: " << m << endl;
}
int main()
{
    try {
        setMarks(81);
        setMarks(135);
    }
    catch (MyException &e) {                    // by reference: no copy
        cout << e.what << ": " << e.value << endl;
    }
    return 0;
}
```

**Output:**

```
Marks accepted: 81
Marks not valid: 135
```

## 5.1.2 Using multiple catch statements

More than one catch can follow a try. They are checked in the order in which they stand in the program. Each one must have a **different type**.

# 5.2 Handling Derived-Class Exceptions

A catch clause for a **base class also matches every class derived from it**. So if exceptions of a base and of a derived class are both caught, the **derived class must come first**. Otherwise the base class catch takes all of them, and the second one is never reached.

```
#include <iostream>
using namespace std;

class Error { };
class FileError : public Error { };

void test(int n)
{
    try {
        if (n == 1) throw FileError();
        if (n == 2) throw Error();
        cout << "No error\n";
    }
    catch (FileError &) { cout << "Caught the derived class FileError\n"; }
    catch (Error &) { cout << "Caught the base class Error\n"; }
}
int main()
{
    test(0); test(1); test(2);
    return 0;
}
```

**Output:**

```
No error
Caught the derived class FileError
Caught the base class Error
```

# 5.3 Exception Handling Options

## 5.3.1 Catching all exceptions

`catch (...)` (three dots) catches **every type** of exception. It is often used as the **last** catch, as a default.

## 5.3.2 Restricting exceptions

An exception specification lists the types that a function may throw to the outside:

```
ret-type func-name(arg-list) throw(type-list) { ... }

void handler(int test) throw(int, char, double);     // only these three types
void quiet(int test) throw();                        // no exceptions
```

If the function throws another type, the library function **unexpected( )** is called, which calls **terminate( )** by default. Only the types that leave the function are restricted. A try block inside the function can catch anything.

**Note for today:** these type lists were deprecated in C++11 and removed in C++17. Only `noexcept` (the modern form of `throw()`) is used now.

## 5.3.3 Rethrowing an exception

If a catch block contains `throw;` without a value, the **current exception is thrown again** to the outer try/catch. So several handlers can manage different aspects of the same error. A rethrown exception is not caught again by the same catch, but goes outward.

### Program 2: Several types, catch all and rethrow

```
#include <iostream>
using namespace std;

void handler(int test)
{
    try {
        if (test == 0) throw test;              // int
        if (test == 1) throw 'a';               // char
        if (test == 2) throw 123.23;            // double
    }
    catch (int i) { cout << "Integer " << i << endl; }
    catch (char) {
        cout << "Character inside handler, thrown again\n";
        throw;                                  // rethrow to main
    }
    catch (...) { cout << "Caught another type\n"; }
}
int main()
{
    for (int i = 0; i < 3; i++) {
        try { handler(i); }
        catch (char c) { cout << "Character " << c << " inside main\n"; }
    }
    return 0;
}
```

**Output:**

```
Integer 0
Character inside handler, thrown again
Character a inside main
Caught another type
```

## 5.3.4 terminate, unexpected and the class exception

| Function or class | Meaning |
|---|---|
| terminate( ) | Called if no catch matches an exception. It calls abort( ) |
| unexpected( ) | Called if a function throws a type that is not in its list. It calls terminate( ) |
| set_terminate( ), set_unexpected( ) | Set an own handler for these cases. The handler must stop the program |
| uncaught_exception( ) | Returns true if an exception has been thrown but not yet caught |
| exception (header `<exception>`) | Base class of all exceptions of the standard library, such as bad_alloc and out_of_range. The function **what( )** returns a description |

# 5.4 Applying Exception Handling

Exception handling is a structured way to handle **abnormal events**. So the program must do something rational in the catch block: correct the error, ask again, or stop with a message. It should not be used just as another way to leave a loop.

### Program 3: Array out of bounds

**Question.** Develop a C++ program that handles the array out of bounds exception.

```
#include <iostream>
#include <stdexcept>
#include <vector>
using namespace std;

class SafeArray {
    int a[5];
public:
    int &operator[](int i)
    {
        if (i < 0 || i >= 5) throw out_of_range("Index out of bounds");
        return a[i];
    }
};
int main()
{
    SafeArray s;
    try {
        for (int i = 0; i <= 5; i++) {          // one step too far
            s[i] = i * 10;
            cout << "s[" << i << "] = " << s[i] << endl;
        }
    }
    catch (out_of_range &e) { cout << "Exception: " << e.what() << endl; }

    vector<int> v(3);
    try { v.at(7) = 1; }                        // at() checks the index
    catch (exception &) { cout << "The vector has no element 7\n"; }
    return 0;
}
```

**Output:**

```
s[0] = 0
s[1] = 10
s[2] = 20
s[3] = 30
s[4] = 40
Exception: Index out of bounds
The vector has no element 7
```

A normal C++ array does **not** check the index. So the check must be written by us, or the function at( ) of the library is used.

# 5.5 The C++ I/O System: Streams

A **stream** is a logical device that either produces or consumes information. It is linked to a physical device (keyboard, screen, file) by the I/O system. All streams behave in the same way, so the same functions work for a screen and for a file.

:::fig Streams link the program with the devices and the files
type: draw
size: 460 108
poly 13 49 91 49 91 73 13 73 thin fill=blue
text 52 58.3 "keyboard" center size=7.4
arrow 91 61 150 61 navy
text 121 64.4 "cin >>" center bold size=7.2
poly 153 41 259 41 259 81 153 81 thin fill=cream
text 206 62.6 "program" center size=7.6
text 206 54 "(variables)" center size=7.6
arrow 259 69 320 89 navy
text 286 86.4 "cout <<" center bold size=7.2
poly 324 80 408 80 408 102 324 102 thin fill=green
text 366 88.3 "screen" center size=7.4
arrow 259 53 320 33 navy
text 286 26.4 "out <<" center bold size=7.2
poly 324 20 408 20 408 42 324 42 thin fill=lav
text 366 28.3 "file" center size=7.4
line 366 20 366 7 navy
line 366 7 206 7 navy
arrow 206 7 206 40 navy
text 286 9.4 "in >>" center bold size=7.2
:::

C++ supports the whole I/O system of C (printf, scanf), but its own system is **object-oriented**, checks the types, and can be extended for own classes by overloading `<<` and `>>`.

**When a C++ program begins, four streams are opened automatically:**

| Stream | Meaning | Default device |
|---|---|---|
| cin | Standard input | Keyboard |
| cout | Standard output | Screen |
| cerr | Standard error output, not buffered: it appears at once | Screen |
| clog | Buffered version of cerr | Screen |

For wide characters (16 bits) there are wcin, wcout, wcerr and wclog.

**Old and modern library:** the old one has the header `<iostream.h>`; the modern one has `<iostream>`, is in the namespace std and contains more features.

# 5.6 The C++ Stream Classes

The modern library is built from **template classes**. There are two related, but different hierarchies:

- **basic_streambuf** is the low-level one. It supplies the basic input and output operations.
- **basic_ios** is the high-level one. It supplies formatting, error checking and status information.

:::fig The stream classes (for 8-bit characters)
type: draw
size: 460 167
poly 164 141 248 141 248 161 164 161 thin fill=lav
text 206 148.3 "ios_base" center bold size=7.4
poly 164 109 248 109 248 129 164 129 thin fill=blue
text 206 116.3 "ios" center bold size=7.4
line 206 129 206 133 thin
poly 206 141 201.8 133 210.2 133 thin fill=white
poly 14 109 98 109 98 129 14 129 thin fill=pink
text 56 116.3 "streambuf" center bold size=7.4
text 56 98.4 "low level" center italic size=6.8
poly 84 73 168 73 168 93 84 93 thin fill=cream
text 126 80.3 "istream" center bold size=7.4
poly 244 73 328 73 328 93 244 93 thin fill=cream
text 286 80.3 "ostream" center bold size=7.4
line 138 93 178.4 106.5 thin
poly 186 109 177.1 110.5 179.7 102.5 thin fill=white
line 274 93 233.6 106.5 thin
poly 226 109 232.3 102.5 234.9 110.5 thin fill=white
poly 14 33 98 33 98 53 14 53 thin fill=green
text 56 40.3 "ifstream" center bold size=7.4
poly 164 41 248 41 248 61 164 61 thin fill=cream
text 206 48.3 "iostream" center bold size=7.4
poly 324 33 408 33 408 53 324 53 thin fill=green
text 366 40.3 "ofstream" center bold size=7.4
poly 164 7 248 7 248 27 164 27 thin fill=green
text 206 14.3 "fstream" center bold size=7.4
line 66 53 104.7 69.8 thin
poly 112 73 103 73.7 106.3 66 thin fill=white
line 192 61 145.8 71.3 thin
poly 138 73 144.9 67.2 146.7 75.4 thin fill=white
line 220 61 266.2 71.3 thin
poly 274 73 265.3 75.4 267.1 67.2 thin fill=white
line 356 53 307.5 70.3 thin
poly 300 73 306.1 66.4 308.9 74.3 thin fill=white
line 206 27 206 33 thin
poly 206 41 201.8 33 210.2 33 thin fill=white
text 412 116.4 "green: for files" center size=7
text 412 80.4 "cout, cerr: ostream" center size=7
text 44 80.4 "cin: istream" center size=7
:::

| Template class | Class for 8-bit characters |
|---|---|
| basic_streambuf | streambuf |
| basic_ios | ios |
| basic_istream | istream |
| basic_ostream | ostream |
| basic_iostream | iostream |
| basic_fstream | fstream |
| basic_ifstream | ifstream |
| basic_ofstream | ofstream |

The class **ios** contains many member functions and variables that control and monitor a stream.

# 5.7 Formatted I/O

There are two ways to format data: with **members of the class ios** and with **manipulators**.

## 5.7.1 Formatting with the ios members

Each stream has a set of **format flags** that control the format:

| Flag | Effect when it is set |
|---|---|
| skipws | Leading white space is skipped at input |
| left, right, internal | Alignment of the output in its field |
| dec, oct, hex | Base of the numbers: 10, 8, 16 |
| showbase | The base is shown: 0x1f, 037 |
| uppercase | E and X in capital letters |
| showpos | A + sign before positive numbers |
| showpoint | The decimal point and the zeros at the end are always shown |
| scientific, fixed | Exponent form or normal form |
| boolalpha | true and false instead of 1 and 0 |
| unitbuf | The buffer is flushed after each output |

**Groups:** basefield = dec, oct, hex; adjustfield = left, right, internal; floatfield = scientific, fixed.

| Function | Use |
|---|---|
| `setf(ios::showpos)` | Sets a flag. Several flags: `ios::hex \| ios::showbase` |
| `setf(ios::hex, ios::basefield)` | Clears the flags of the group, then sets the flag |
| `unsetf(ios::showpos)` | Clears a flag |
| `flags()` | Returns the current flags; `flags(f)` sets all of them |
| `width(w)` | Minimum field width, only for the **next** output |
| `precision(p)` | Number of digits (with fixed: digits after the point); the default is 6 |
| `fill(ch)` | Fill character; the default is a space |

```
#include <iostream>
using namespace std;

int main()
{
    cout.setf(ios::showpos);
    cout.setf(ios::scientific);
    cout << 123 << " " << 123.23 << endl;
    cout.unsetf(ios::showpos);
    cout.setf(ios::fixed, ios::floatfield);
    cout.precision(2);
    cout.width(10);
    cout << 123.234 << endl;                    // right-aligned
    cout.fill('*');
    cout.width(10);
    cout << 123.234 << endl;
    cout.width(10);
    cout.setf(ios::left, ios::adjustfield);
    cout << 123.234 << endl;                    // left-aligned
    cout.setf(ios::hex, ios::basefield);
    cout.setf(ios::showbase);
    cout << 100 << endl;
    return 0;
}
```

**Output:**

```
+123 +1.232300e+02
    123.23
****123.23
123.23****
0x64
```

## 5.7.2 Formatting with manipulators

**Manipulators** are special functions that are written **inside an I/O expression**. Manipulators with arguments need the header `<iomanip>`.

| Manipulator | Purpose |
|---|---|
| endl, ends, flush | New line and flush; null character; flush |
| dec, oct, hex | Base of the numbers |
| setw(w) | Field width |
| setprecision(p) | Number of digits |
| setfill(ch) | Fill character |
| setiosflags(f), resetiosflags(f) | Set or clear flags |
| fixed, scientific, left, right, showpos, boolalpha | Set the flag with the same name |
| ws | Skips leading white space (input) |

```
#include <iostream>
#include <iomanip>
#include <string>
using namespace std;

int main()
{
    string item[3] = { "Pen", "Notebook", "Bag" };
    double price[3] = { 12.5, 60, 849.999 };
    cout << left << setw(12) << "Item" << right << setw(10) << "Price" << endl;
    cout << setfill('-') << setw(22) << "" << setfill(' ') << endl;
    cout << fixed << setprecision(2);
    for (int i = 0; i < 3; i++)
        cout << left << setw(12) << item[i] << right << setw(10) << price[i] << endl;
    cout << hex << 255 << " " << oct << 255 << " " << dec << 255 << endl;
    cout << boolalpha << (5 > 3) << endl;
    return 0;
}
```

**Output:**

```
Item             Price
----------------------
Pen              12.50
Notebook         60.00
Bag             850.00
ff 377 255
true
```

**Advantage of manipulators:** the code is more compact. **Advantage of the ios members:** several flags can be set with one call, and the old state can be stored and restored.

# 5.8 File I/O: fstream and the File Classes

For files the header `<fstream>` is included. It defines three classes, which are derived from istream, ostream and iostream. So everything that we know about cin and cout also works with files.

| Class | Use | Default mode |
|---|---|---|
| **ifstream** | Input (read) | ios::in |
| **ofstream** | Output (write) | ios::out |
| **fstream** | Input and output | ios::in \| ios::out |

# 5.9 Opening and Closing a File

A file is opened by linking it to a stream:

```
ofstream out;
out.open("test.txt", ios::out);         // with the function open()
ofstream out2("test.txt");              // in one step with the constructor
```

| Mode | Meaning |
|---|---|
| ios::in | The file can be read |
| ios::out | The file can be written. An existing file is overwritten |
| ios::app | All output is added at the **end** |
| ios::ate | Seek to the end of the file when it is opened |
| ios::binary | Binary mode: no character translations |
| ios::trunc | The old contents of the file are destroyed |

**Did it work?** If open( ) fails, the stream is false in a Boolean expression. Always test it:

```
if (!out) { cout << "Cannot open file.\n"; return 1; }
if (!out.is_open()) { ... }             // the same test with is_open()
```

**Closing:** `out.close();`. The destructor of the stream also closes the file.

# 5.10 Reading and Writing Text Files

It is very easy: use `<<` and `>>` in the same way as with cout and cin, only with the **stream of the file**.

- `>>` stops at white space (space, tab, new line). So "Exam hall" is read as two words.
- A **whole line** is read with `getline(in, str)`.
- `in.get(ch)` reads one character, also white space. `out.put(ch)` writes one character.

### Program 4: Create, write and read a text file

**Question.** Develop a C++ program to create a text file, check whether the file is created or not; if it is created, write some text into the file and then read the text from the file.

```
#include <iostream>
#include <fstream>
#include <string>
using namespace std;

int main()
{
    ofstream out("notes.txt");                  // create the file
    if (!out) {
        cout << "File not created\n";
        return 1;
    }
    cout << "File created\n";
    out << "Computer Science" << endl;
    out << "Semester " << 3 << endl;
    out.close();

    out.open("notes.txt", ios::app);            // open again to append
    out << "Good luck" << endl;
    out.close();

    ifstream in("notes.txt");                   // read the file
    if (!in) {
        cout << "Cannot open the file\n";
        return 1;
    }
    string line;
    int n = 0;
    while (getline(in, line)) cout << ++n << ": " << line << endl;
    in.close();
    return 0;
}
```

**Output:**

```
File created
1: Computer Science
2: Semester 3
3: Good luck
```

# 5.11 Detecting EOF

The end of a file is detected with the member function **eof( )**: `bool eof();`. It returns **true** when the end of the file **has been reached**, otherwise false.

**Be careful:** eof( ) becomes true only **after a read operation has failed** at the end of the file. So test it after reading and before using the value:

```
while (!in.eof()) {
    in.get(ch);
    if (!in.eof()) cout << ch;      // without this test the last character is used twice
}
```

A shorter way: the stream itself is false when a read operation has failed: `while (in.get(ch)) cout << ch;`.

### Program 5: Counting characters, words and lines

```
#include <iostream>
#include <fstream>
#include <cctype>
using namespace std;

int main()
{
    ofstream out("poem.txt");
    out << "Work hard today\nEnjoy tomorrow\n";
    out.close();

    ifstream in("poem.txt");
    if (!in) { cout << "Cannot open the file\n"; return 1; }
    int chars = 0, words = 0, lines = 0;
    bool inWord = false;
    char ch;
    while (!in.eof()) {
        in.get(ch);
        if (in.eof()) break;                    // nothing was read
        cout << ch;
        chars++;
        if (ch == '\n') lines++;
        if (isspace(ch)) inWord = false;
        else if (!inWord) { inWord = true; words++; }
    }
    in.close();
    cout << chars << " characters, " << words << " words, " << lines << " lines\n";
    return 0;
}
```

**Output:**

```
Work hard today
Enjoy tomorrow
31 characters, 5 words, 2 lines
```

**Binary files.** A block of bytes is written and read with `out.write((char \*)&ob, sizeof ob);` and `in.read((char \*)&ob, sizeof ob);`. The file is opened with ios::binary. The cast is needed, because the two functions have parameters of the type char *.

### Program 6: Time in a binary file

**Question.** Develop a C++ program to write and read time in/from a binary file using fstream.

```
#include <iostream>
#include <fstream>
#include <iomanip>
using namespace std;

class Time {
    int h, m, s;
public:
    void read() { cout << "Enter hours, minutes, seconds: "; cin >> h >> m >> s; }
    void show() const
    {
        cout << setfill('0') << setw(2) << h << ":" << setw(2) << m << ":"
             << setw(2) << s << endl;
    }
};
int main()
{
    Time a, b;
    a.read();
    fstream file("time.dat", ios::in | ios::out | ios::binary | ios::trunc);
    if (!file) { cout << "Cannot open the file\n"; return 1; }
    file.write((char *)&a, sizeof a);           // write the object
    file.seekg(0);                              // back to the start
    file.read((char *)&b, sizeof b);            // read it into another object
    if (file) { cout << "Time in the file: "; b.show(); }
    file.close();
    return 0;
}
```

**Output:**

```
Enter hours, minutes, seconds: 10 45 30
Time in the file: 10:45:30
```

:::note Common mistakes in this module
- Writing the catch for the base class before the catch for the derived class.
- Expecting a conversion: an int exception is not caught by catch (double).
- Thinking that the program returns into the try block after the catch.
- Writing `throw e;` instead of `throw;` to rethrow. This makes a copy of the base type.
- Forgetting to check whether the file was opened.
- Using eof( ) before reading. It becomes true only after a read has failed.
- Expecting width( ) to stay. It is valid only for the next output.
- Forgetting `<iomanip>` for setw and setprecision.
- Opening an existing file with ofstream to add data. Use ios::app; otherwise the old data are lost.
:::

# 5.12 Practice (with answers)

:::panel
1. **What happens if an exception is not caught?** terminate( ) is called, which calls abort( ).
2. **Which catch block catches everything?** `catch (...)`. It must be the last one.
3. **Can a function throw an exception that is caught in main( )?** Yes, if it is called from the try block in main( ).
4. **What is cerr?** The standard error stream. It is not buffered.
5. **What is printed by `cout << setw(5) << setfill('#') << 42;`?** ###42
6. **What does cout.precision(3) do together with fixed?** Three digits after the decimal point.
7. **Which class is used to only read a file?** ifstream.
8. **Which mode keeps the old data and adds new data at the end?** ios::app.
9. **How is a whole line read from a file?** `getline(in, str);`
10. **From which class are istream and ostream derived?** From ios (basic_ios).
:::

# Quick Revision

:::panel
- try (monitor), throw (raise), catch (handle). The types must match exactly.
- No matching catch: terminate( ), then abort( ).
- Derived class before base class; `catch (...)` last; `throw;` throws again.
- `throw(list)` restricts the types; today only noexcept.
- Streams: cin, cout, cerr (unbuffered), clog (buffered).
- Classes: streambuf (low level), ios, then istream, ostream, iostream, and the file classes.
- Format: setf, unsetf, width, precision, fill; manipulators setw, setprecision, setfill.
- Files: `<fstream>`; ifstream, ofstream, fstream; open( ), close( ), test with `if (!in)`.
- Modes: in, out, app, ate, binary, trunc.
- Text: `<<`, `>>`, getline, get, put. EOF: eof( ) after reading. Binary: read, write.
:::

# 5.13 Important Exam Questions

:::panel
1. What is an exception? Explain try, throw and catch with a program for division by zero.
2. Explain multiple catch statements and catching class types.
3. How are derived-class exceptions handled? Explain with a program.
4. Explain the exception handling options: catch all, restricting exceptions and rethrowing.
5. Write a C++ program that handles the array out of bounds exception.
6. What is a stream? Explain the predefined streams of C++.
7. Draw and explain the hierarchy of the C++ stream classes.
8. Explain formatted I/O with the ios members: flags, width, precision and fill.
9. What are manipulators? Explain with a program.
10. Explain the file classes and the modes of opening a file.
11. Write a C++ program to create a text file, write into it and read it.
12. How is the end of a file detected? Explain with a program.
13. Write a C++ program to write and read time in a binary file.
:::

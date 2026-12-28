---
code: BEC302
subject: Digital System Design using Verilog
scheme: VTU 2022 Scheme
module: 4
title: Introduction to Verilog and Data Flow Description
syllabus: Introduction to Verilog - structure of Verilog module, operators, data types, styles of description. Verilog data flow description - highlights of data flow description, structure of data flow description.
---

# 4.1 Hardware Description Languages

A **hardware description language (HDL)** describes the **structure and the behaviour of digital hardware** in the form of text. A drawing of a circuit with thousands of gates is difficult to make and to read. A text of a few lines can describe the same circuit.

**Uses of an HDL**

- **Design entry:** the function of the circuit is written as a program.
- **Simulation:** a computer calculates the outputs before the hardware is built.
- **Synthesis:** a tool converts the description into gates and flip-flops for an FPGA, CPLD or ASIC.
- **Documentation:** the text describes the design clearly and does not depend on a manufacturer.

The two standard languages are **VHDL** (IEEE 1076) and **Verilog** (IEEE 1364).

| Software language (C) | Hardware description language |
|---|---|
| Describes the steps of an algorithm | Describes hardware |
| Statements are executed one after the other | Many statements work **at the same time (concurrently)** |
| No idea of time | Has **time and delay** |
| Is compiled into machine code | Is simulated or synthesized into a circuit |

| Point | Verilog | VHDL |
|---|---|---|
| Similar to | C | Ada, Pascal |
| Upper and lower case | **Case sensitive** | Not case sensitive |
| Basic unit | `module` | `entity` and `architecture` |
| Data types | Few, built in; easy to learn | Many, the user can define new types |
| Type checking | Loose | Strict |

**Design flow**

:::fig From the idea to the circuit
type: draw
size: 460 65.6
poly 17 31.6 79 31.6 79 59.6 17 59.6 thin fill=grey
text 48 40.5 "Specification" center bold size=6.6
arrow 79 45.6 90 45.6 navy
poly 90 31.6 152 31.6 152 59.6 90 59.6 thin fill=blue
text 121 40.5 "Verilog code" center bold size=6.6
arrow 152 45.6 163 45.6 navy
poly 163 31.6 225 31.6 225 59.6 163 59.6 thin fill=cream
text 194 40.5 "Simulation" center bold size=6.6
arrow 225 45.6 236 45.6 navy
poly 236 31.6 298 31.6 298 59.6 236 59.6 thin fill=blue
text 267 40.5 "Synthesis" center bold size=6.6
arrow 298 45.6 309 45.6 navy
poly 309 31.6 371 31.6 371 59.6 309 59.6 thin fill=cream
text 340 40.5 "Place and route" center bold size=6.6
arrow 371 45.6 382 45.6 navy
poly 382 31.6 444 31.6 444 59.6 382 59.6 thin fill=grey
text 413 40.5 "FPGA / ASIC" center bold size=6.6
pline 194.0 31.6 194.0 17.6 121.0 17.6 navy
arrow 121 17.6 121 31.6 navy
text 157 7 "correct the errors" center italic size=6.4
:::

# 4.2 Structure of a Verilog Module

A Verilog design consists of one or more **modules**. A module describes one hardware block. It has two parts: the **declaration** (name, inputs, outputs, internal signals) and the **body** (what the block does).

:::fig A module is a block with ports
type: draw
size: 460 77
poly 155 7 305 7 305 71 155 71 thin fill=blue
text 230 56.4 "module half_adder" center bold size=7.4
text 230 38.4 "s = a ^ b" center size=7.4
text 230 25.4 "c = a & b" center size=7.4
arrow 110 53 155 53 navy
arrow 110 25 155 25 navy
text 106 50.4 "input a" right size=7.4
text 106 22.4 "input b" right size=7.4
arrow 305 53 350 53 navy
arrow 305 25 350 25 navy
text 354 50.4 "output s" left size=7.4
text 354 22.4 "output c" left size=7.4
:::

```
module name_of_module (list of ports);
  // 1. declaration of the ports
  // 2. declaration of internal wires, registers and parameters
  // 3. body: the statements that describe the circuit
endmodule
```

**Example:** a half adder.

```
module half_adder (a, b, s, c);
  input  a, b;          // input ports
  output s, c;          // output ports
  assign s = a ^ b;     // sum
  assign c = a & b;     // carry
endmodule
```

The newer style writes the direction in the port list:

```
module half_adder2 (input a, b, output s, c);
  assign s = a ^ b;
  assign c = a & b;
endmodule
```

**Rules**

- A module starts with `module` and ends with `endmodule` (without a semicolon). Every other statement ends with **;**.
- **Names (identifiers)** start with a letter or an underscore. They can contain letters, digits, _ and $. A keyword cannot be a name.
- Verilog is **case sensitive**: `Sum` and `sum` are different. Keywords are written in small letters.
- `//` starts a comment of one line. `/*` and `*/` enclose a longer comment.
- The **order of the ports** in the list is free, but it must be the same when the module is used in another module.
- The **order of the `assign` statements is not important**, because they are concurrent.

**Port types**

| Port | Direction | Remark |
|---|---|---|
| `input` | Into the module | Cannot be changed inside the module |
| `output` | Out of the module | Is a wire, or `output reg` when it is assigned in an `always` or `initial` block |
| `inout` | Both directions | For buses, always a wire |

# 4.3 Data Types

**Values.** A Verilog signal has one of four values: **0**, **1**, **x** (unknown) and **z** (high impedance, not connected).

**Numbers** are written as **size ' base value**. The bases are b (binary), o (octal), d (decimal) and h (hexadecimal). An underscore makes long numbers easy to read.

| Number | Bits | Value |
|---|---|---|
| `4'b1010` | 4 | 10 |
| `8'hA5` | 8 | 1010 0101 = 165 |
| `6'o52` | 6 | 101 010 = 42 |
| `10'd25` | 10 | 25 |
| `4'bx` | 4 | xxxx |
| `16'b1010_0000_1111_0101` | 16 | A0F5 in hexadecimal |

## 4.3.1 Nets

A **net** is a connection between parts of the circuit. Its value is **driven continuously** by a gate or an `assign` statement. It has no memory. The most common net is `wire`. A port without another declaration is a wire.

```
module net_example (input a, b, c, output y);
  wire w1;             // connection inside the module
  assign w1 = a & b;
  assign y  = w1 | c;
endmodule
```

## 4.3.2 Registers

A **register** (`reg`) **keeps its value** until a new value is assigned. All signals that are assigned inside an `always` or `initial` block must be declared as `reg`. The word does not always mean a flip-flop: after synthesis a `reg` can also be a combinational output.

```
module reg_example (input d, clk, output reg q);
  always @(posedge clk) q <= d;    // q keeps its value between the edges
endmodule
```

## 4.3.3 Vectors, arrays and other types

| Type | Example | Meaning |
|---|---|---|
| **Vector** | `wire [3:0] a;` | 4-bit bus, `a[3]` is the most significant bit |
| Part of a vector | `a[2:1]` | Two bits of a |
| **Memory (array)** | `reg [7:0] mem [0:255];` | 256 words of 8 bits, `mem[5]` is one word |
| **Integer** | `integer k;` | 32-bit signed number, used for loops |
| **Real** | `real x; initial x = 2.5;` | Decimal number, only for simulation |
| **Time** | `time t;` | 64-bit value for `$time` |
| **Parameter** | `parameter N = 4;` | Constant, can be changed for each instance |
| **Signed** | `reg signed [7:0] s;` | Two's complement number |

```
module vector_example #(parameter N = 4)
                      (input [N-1:0] a, b, output [N:0] sum);
  assign sum = a + b;      // the sum has one bit more: the carry
endmodule
```

| Net (wire) | Register (reg) |
|---|---|
| Is driven continuously | Stores the last assigned value |
| Assigned with `assign` or connected to an output of a gate or module | Assigned inside `always` or `initial` |
| Starting value z | Starting value x |
| Describes a connection | Describes a variable, often a flip-flop |

# 4.4 Operators

For the examples in the tables: **A = 4'b1010, B = 4'b0011**.

**Bitwise operators** work on every bit separately. **Logical operators** treat the whole operand as true (not zero) or false (zero) and give one bit.

| Group | Operator | Meaning | Example | Result |
|---|---|---|---|---|
| **Bitwise** | `~` | NOT | `~A` | 0101 |
| | `&` | AND | `A & B` | 0010 |
| | `\|` | OR | `A \| B` | 1011 |
| | `^` | XOR | `A ^ B` | 1001 |
| | `~^` | XNOR | `A ~^ B` | 0110 |
| **Logical** | `!` | NOT | `!A` | 0 |
| | `&&` | AND | `A && B` | 1 |
| | `\|\|` | OR | `A \|\| B` | 1 |
| **Reduction** | `&` | AND of all bits | `&A` | 0 |
| | `\|` | OR of all bits | `\|A` | 1 |
| | `^` | XOR of all bits (parity) | `^A` | 0 |
| **Arithmetic** | `+  -` | Add, subtract | `A - B` | 0111 |
| | `*  /` | Multiply, divide | `A / B` | 3 |
| | `%` | Remainder | `A % B` | 1 |
| **Relational** | `>  <  >=  <=` | Comparison | `A > B` | 1 |
| **Equality** | `==  !=` | Equal, not equal | `A == B` | 0 |
| | `===  !==` | Equal with x and z included | `4'b1x0 === 4'b1x0` | 1 |
| **Shift** | `<<` | Shift left, fill with 0 | `A << 1` | 0100 |
| | `>>` | Shift right, fill with 0 | `A >> 1` | 0101 |
| | `>>>` | Arithmetic right (signed): copies the sign bit | `-8 >>> 1` | −4 |
| **Concatenation** | `{ }` | Joins bits | `{A, B}` | 10100011 |
| **Replication** | `{n{ }}` | Repeats bits | `{2{B}}` | 00110011 |
| **Conditional** | `? :` | Chooses one of two values | `(A > B) ? A : B` | 1010 |

**Rotation** has no operator of its own in Verilog. It is made with concatenation: rotate A left by one place: `{A[2:0], A[3]}` = 0101.

**Priority** (highest first): `!  ~` and reduction, `*  /  %`, `+  -`, `<<  >>`, `<  <=  >  >=`, `==  !=`, `&`, `^  ~^`, `|`, `&&`, `||`, `? :`. Brackets make an expression clear and safe.

:::note Example 1 (operators)
X = 4'b1100, Y = 4'b0101. Find (a) X & Y, (b) X && Y, (c) ^Y, (d) {X[3:2], Y[1:0]}, (e) X >> 2, (f) (X < Y) ? X : Y.
(a) **0100**. (b) both are not zero: **1**. (c) two 1s, even: **0**. (d) 11 and 01: **1101**. (e) **0011**. (f) 12 < 5 is false: **Y = 0101**.
:::

:::note Example 2 (difference of & and &&)
P = 4'b0001, Q = 4'b0010. P & Q = 0000, because no bit position has two 1s. P && Q = **1**, because both numbers are different from zero. So `if (P & Q)` is false and `if (P && Q)` is true.
:::

# 4.5 Styles of Description

The same circuit can be described in different ways. There are five styles.

| Style | Describes | Main statement | Best for |
|---|---|---|---|
| **Data flow** | How the data move from input to output: Boolean equations | `assign` | Combinational circuits with known equations |
| **Behavioral** | What the outputs do when the inputs change: an algorithm | `always`, `initial` | Complex and sequential circuits |
| **Structural (gate level)** | Which gates or modules are used and how they are connected | Gate and module instances | Circuits with a known diagram |
| **Switch level** | Transistors as switches | `nmos`, `pmos`, `tran` | CMOS circuits |
| **Mixed type** | A combination of the styles | All | Large designs |

:::fig Logic diagram of the half adder
type: draw
size: 460 71
text 116 57.4 "a" right bold size=7.6
text 116 47.4 "b" right bold size=7.6
line 120 60 200 60 navy
line 120 50 200 50 navy
poly 200 65 202.6 64.9 205.2 64.8 207.8 64.4 210.4 63.8 213 63 215.6 61.9 218.2 60.6 220.8 59 223.4 57.2 226 55 226 55 223.4 52.8 220.8 51 218.2 49.4 215.6 48.1 213 47 210.4 46.2 207.8 45.6 205.2 45.2 202.6 45.1 200 45 202.2 47.5 203.8 50 204.7 52.5 205 55 204.7 57.5 203.8 60 202.2 62.5 fill=blue
pline 196.0 45 198.2 47.5 199.8 50 200.7 52.5 201.0 55 200.7 57.5 199.8 60 198.2 62.5 196.0 65 thick
line 196 60 199.8 60 navy
line 196 50 199.8 50 navy
dot 160 60
dot 145 50
pline 160.0 60 160.0 22 204.0 22 navy
pline 145.0 50 145.0 12 204.0 12 navy
poly 204 7 218 7 219.7 7.2 221.4 7.6 223 8.3 224.4 9.3 225.7 10.6 226.7 12 227.4 13.6 227.8 15.3 228 17 227.8 18.7 227.4 20.4 226.7 22 225.7 23.4 224.4 24.7 223 25.7 221.4 26.4 219.7 26.8 218 27 204 27 fill=blue
line 226 55 280 55 navy
line 228 17 280 17 navy
text 284 52.4 "s = a XOR b" left bold size=7.4
text 284 14.4 "c = ab" left bold size=7.4
:::

The half adder in the four main styles:

**Data flow**

```
module ha_dataflow (input a, b, output s, c);
  assign s = a ^ b;
  assign c = a & b;
endmodule
```

**Behavioral**

```
module ha_behavioral (input a, b, output reg s, c);
  always @(a, b)
    begin
      s = a ^ b;
      c = a & b;
    end
endmodule
```

**Structural**

```
module ha_structural (input a, b, output s, c);
  xor X1 (s, a, b);     // output first, then the inputs
  and A1 (c, a, b);
endmodule
```

**Switch level** (CMOS inverter; `supply1` is the supply voltage, `supply0` is ground)

```
module inverter_switch (input a, output y);
  supply1 vdd;
  supply0 gnd;
  pmos P1 (y, vdd, a);   // output, source, gate
  nmos N1 (y, gnd, a);
endmodule
```

**Mixed type:** a full adder with one half adder as a module and equations for the rest.

```
module fa_mixed (input x, y, z, output s, c);
  wire s1, c1;
  ha_structural H1 (x, y, s1, c1);   // structural
  assign s = s1 ^ z;                 // data flow
  assign c = c1 | (s1 & z);
endmodule
module ha_structural (input a, b, output s, c);
  xor X1 (s, a, b);
  and A1 (c, a, b);
endmodule
```

# 4.6 Highlights of Data Flow Description

:::panel
- Data flow description simulates the system by showing **how the signal flows from the inputs to the outputs**.
- The outputs are written as **Boolean functions** or logical expressions.
- The signal assignment statements are **concurrent**. They are executed at the same time, whenever a signal on the right side changes (an **event**).
- So the order of the statements has no influence on the result.
- The main statement is the **continuous assignment** with the keyword `assign`.
:::

# 4.7 Structure of Data Flow Description

## 4.7.1 Signal declaration and signal assignment

A signal inside the module is declared with `wire`. The assignment has the form:

```
assign target = expression;
```

- The **target** (left side) must be a **net** (a wire or an output that is not reg), a part of a vector or a concatenation of nets.
- The **expression** (right side) can contain nets, registers, constants and operators.
- The statement is executed **every time a signal on the right side changes**.

**Concurrent execution.** In the module below both statements see the event on the inputs at the same moment. Their order can be changed without any effect.

:::fig Circuit y = ab + cd with the internal signals s1 and s2
type: draw
size: 460 77.6
poly 170 49.6 185 49.6 186.9 49.8 188.8 50.3 190.5 51.1 192.1 52.2 193.4 53.5 194.5 55.1 195.3 56.8 195.8 58.7 196 60.6 195.8 62.5 195.3 64.4 194.5 66.1 193.4 67.7 192.1 69 190.5 70.1 188.8 70.9 186.9 71.4 185 71.6 170 71.6 fill=blue
line 130 66.1 170 66.1 navy
line 130 55.1 170 55.1 navy
text 126 63.5 "a" right bold size=7.6
text 126 52.5 "b" right bold size=7.6
text 212 63 "s1" center bold size=7.2
poly 170 9.6 185 9.6 186.9 9.8 188.8 10.3 190.5 11.1 192.1 12.2 193.4 13.5 194.5 15.1 195.3 16.8 195.8 18.7 196 20.6 195.8 22.5 195.3 24.4 194.5 26.1 193.4 27.7 192.1 29 190.5 30.1 188.8 30.9 186.9 31.4 185 31.6 170 31.6 fill=blue
line 130 26.1 170 26.1 navy
line 130 15.1 170 15.1 navy
text 126 23.5 "c" right bold size=7.6
text 126 12.5 "d" right bold size=7.6
text 212 7 "s2" center bold size=7.2
pline 196.0 60.6 240.0 60.6 240.0 45.6 258.0 45.6 navy
pline 196.0 20.6 240.0 20.6 240.0 35.6 258.0 35.6 navy
poly 256 52.6 258.8 52.5 261.6 52.3 264.4 51.8 267.2 51.1 270 50.2 272.8 48.9 275.6 47.3 278.4 45.4 281.2 43.2 284 40.6 284 40.6 281.2 38 278.4 35.8 275.6 33.9 272.8 32.3 270 31 267.2 30.1 264.4 29.4 261.6 28.9 258.8 28.7 256 28.6 258.2 31.6 259.8 34.6 260.7 37.6 261 40.6 260.7 43.6 259.8 46.6 258.2 49.6 fill=blue
line 256 46.6 259.8 46.6 navy
line 256 34.6 259.8 34.6 navy
line 284 40.6 320 40.6 navy
text 324 38 "y" left bold size=7.6
:::

```
module and_or (input a, b, c, d, output y);
  wire s1, s2;
  assign s1 = a & b;
  assign s2 = c & d;
  assign y  = s1 | s2;
endmodule
```

A signal assignment has two phases: first the right side is **calculated** with the values of that moment, then the result is **assigned** to the target. Without a delay the assignment is made after an infinitely small time, which is called a **delta delay**.

## 4.7.2 Constant declaration and assignment

A constant is declared with `parameter` or `localparam`. The value is used in place of a number everywhere in the module. So only one line must be changed when the value changes.

```
parameter period = 100;
localparam N = 8;
```

## 4.7.3 Assigning a delay

The delay is written after `#`, in units of the time scale of the simulator:

```
`timescale 1ns/1ps
module half_adder_delay (input a, b, output s, c);
  parameter dly = 10;
  assign #dly s = a ^ b;    // s changes 10 ns after a or b
  assign #dly c = a & b;
endmodule
```

:::fig Simulation of the half adder: s and c follow 10 ns after the inputs (time in ns)
type: draw
size: 460 101.6
line 100 18.6 100 95.6 cons
line 125 18.6 125 95.6 cons
line 150 18.6 150 95.6 cons
line 175 18.6 175 95.6 cons
line 200 18.6 200 95.6 cons
line 225 18.6 225 95.6 cons
line 250 18.6 250 95.6 cons
line 275 18.6 275 95.6 cons
line 300 18.6 300 95.6 cons
line 325 18.6 325 95.6 cons
line 350 18.6 350 95.6 cons
line 375 18.6 375 95.6 cons
line 400 18.6 400 95.6 cons
pline 100.0 81.6 125.0 81.6 125.0 81.6 150.0 81.6 150.0 92.6 175.0 92.6 175.0 92.6 200.0 92.6 200.0 92.6 225.0 92.6 225.0 92.6 250.0 92.6 250.0 92.6 275.0 92.6 275.0 92.6 300.0 92.6 300.0 81.6 325.0 81.6 325.0 81.6 350.0 81.6 350.0 81.6 375.0 81.6 375.0 81.6 400.0 81.6 navy
text 94 84.5 "a" right bold size=7.4
pline 100.0 61.6 125.0 61.6 125.0 61.6 150.0 61.6 150.0 61.6 175.0 61.6 175.0 61.6 200.0 61.6 200.0 61.6 225.0 61.6 225.0 72.6 250.0 72.6 250.0 72.6 275.0 72.6 275.0 72.6 300.0 72.6 300.0 72.6 325.0 72.6 325.0 72.6 350.0 72.6 350.0 72.6 375.0 72.6 375.0 72.6 400.0 72.6 navy
text 94 64.5 "b" right bold size=7.4
pline 100.0 41.6 125.0 41.6 125.0 41.6 150.0 41.6 150.0 41.6 175.0 41.6 175.0 52.6 200.0 52.6 200.0 52.6 225.0 52.6 225.0 52.6 250.0 52.6 250.0 41.6 275.0 41.6 275.0 41.6 300.0 41.6 300.0 41.6 325.0 41.6 325.0 52.6 350.0 52.6 350.0 52.6 375.0 52.6 375.0 52.6 400.0 52.6 red
text 94 44.5 "s" right bold size=7.4
pline 100.0 21.6 125.0 21.6 125.0 21.6 150.0 21.6 150.0 21.6 175.0 21.6 175.0 21.6 200.0 21.6 200.0 21.6 225.0 21.6 225.0 21.6 250.0 21.6 250.0 32.6 275.0 32.6 275.0 32.6 300.0 32.6 300.0 32.6 325.0 32.6 325.0 21.6 350.0 21.6 350.0 21.6 375.0 21.6 375.0 21.6 400.0 21.6 blue
text 94 24.5 "c" right bold size=7.4
text 100 7 "0" center size=6.4
text 150 7 "20" center size=6.4
text 200 7 "40" center size=6.4
text 250 7 "60" center size=6.4
text 300 7 "80" center size=6.4
text 350 7 "100" center size=6.4
text 400 7 "120" center size=6.4
:::

:::note Example 3 (delay in a two-level circuit)
In the circuit y = ab + cd each AND gate and the OR gate have a delay of 7 ns. At t = 100 ns a and b change from 0 to 1; c = d = 0. When does y change?
s1 changes at 100 + 7 = 107 ns. This event starts the statement of y, which changes at 107 + 7 = **114 ns**.
:::

Delays are used only in **simulation**. A synthesis tool ignores them, because the delay of the real gates is fixed by the hardware.

## 4.7.4 Data types: vectors

A bus is declared with `[msb:lsb]`. One statement then works on all bits:

```
module and4 (input [3:0] a, b, output [3:0] y);
  assign y = a & b;     // four AND gates
endmodule
```

# 4.8 Data Flow Examples

## 4.8.1 Two-to-one multiplexer with active-low enable

S = select, Gbar = enable (active low). When Gbar = 1 the output is 0. When Gbar = 0: Y = A for S = 0 and Y = B for S = 1.

| Gbar | S | Y |
|---|---|---|
| 1 | X | 0 |
| 0 | 0 | A |
| 0 | 1 | B |

**Y = Gbar′ (S′A + SB)**

:::fig Two-to-one multiplexer with active-low enable
type: draw
size: 460 114.6
text 56 100 "A" right bold size=7.6
line 60 102.6 250 102.6 navy
poly 250 84.6 264 84.6 266.1 84.8 268.1 85.3 270 86.2 271.7 87.4 273.2 88.9 274.4 90.6 275.3 92.5 275.8 94.5 276 96.6 275.8 98.7 275.3 100.7 274.4 102.6 273.2 104.3 271.7 105.8 270 107 268.1 107.9 266.1 108.4 264 108.6 250 108.6 fill=blue
text 56 58 "S" right bold size=7.6
line 60 60.6 96 60.6 navy
dot 84 60.6
pline 84.0 60.6 84.0 48.6 250.0 48.6 navy
poly 96 54.6 108 60.6 96 66.6 fill=blue
circle 110.3 60.6 2.3 thin fill=white
text 120 64 "S2" center size=6.8
pline 112.6 60.6 214.0 60.6 214.0 96.6 250.0 96.6 navy
text 56 34 "B" right bold size=7.6
pline 60.0 36.6 230.0 36.6 230.0 40.6 250.0 40.6 navy
poly 250 36.6 264 36.6 266.1 36.8 268.1 37.3 270 38.2 271.7 39.4 273.2 40.9 274.4 42.6 275.3 44.5 275.8 46.5 276 48.6 275.8 50.7 275.3 52.7 274.4 54.6 273.2 56.3 271.7 57.8 270 59 268.1 59.9 266.1 60.4 264 60.6 250 60.6 fill=blue
text 56 16 "Gbar" right bold size=7.6
line 60 18.6 96 18.6 navy
poly 96 12.6 108 18.6 96 24.6 fill=blue
circle 110.3 18.6 2.3 thin fill=white
text 120 7 "S1" center size=6.8
pline 112.6 18.6 240.0 18.6 240.0 90.6 250.0 90.6 navy
pline 240.0 56.6 250.0 56.6 navy
dot 240 56.6
pline 276.0 96.6 300.0 96.6 300.0 77.6 320.0 77.6 navy
pline 276.0 48.6 300.0 48.6 300.0 67.6 320.0 67.6 navy
text 290 99 "S4" center size=6.8
text 290 37 "S5" center size=6.8
poly 317 84.6 319.8 84.5 322.6 84.3 325.4 83.8 328.2 83.1 331 82.2 333.8 80.9 336.6 79.3 339.4 77.4 342.2 75.2 345 72.6 345 72.6 342.2 70 339.4 67.8 336.6 65.9 333.8 64.3 331 63 328.2 62.1 325.4 61.4 322.6 60.9 319.8 60.7 317 60.6 319.2 63.6 320.8 66.6 321.7 69.6 322 72.6 321.7 75.6 320.8 78.6 319.2 81.6 fill=blue
line 317 78.6 320.8 78.6 navy
line 317 66.6 320.8 66.6 navy
line 345 72.6 372 72.6 navy
text 376 70 "Y" left bold size=7.6
:::

```
module mux2x1 (input A, B, S, Gbar, output Y);
  wire S1, S2, S3, S4, S5;
  assign #7 Y  = S4 | S5;
  assign #7 S4 = A & S2 & S1;
  assign #7 S5 = B & S & S1;
  assign #7 S2 = ~S;
  assign #7 S1 = ~Gbar;
endmodule
```

With the conditional operator one line is enough: `assign Y = Gbar ? 1'b0 : (S ? B : A);`

## 4.8.2 Full adder and ripple-carry adder

```
module full_adder (input x, y, z, output s, c);
  assign s = x ^ y ^ z;
  assign c = (x & y) | (y & z) | (x & z);
endmodule
```

```
module adder4_dataflow (input [3:0] a, b, input cin,
                        output [3:0] sum, output cout);
  assign {cout, sum} = a + b + cin;   // 5-bit result
endmodule
```

## 4.8.3 Carry lookahead adder

With g_{i} = a_{i}b_{i} and p_{i} = a_{i} + b_{i} every carry is a two-level function of the inputs:

```
module adder3_cla (input [2:0] a, b, input cin,
                   output [2:0] sum, output cout);
  wire [2:0] g, p;
  wire c0, c1;
  assign g = a & b;
  assign p = a | b;
  assign c0   = g[0] | (p[0] & cin);
  assign c1   = g[1] | (p[1] & g[0]) | (p[1] & p[0] & cin);
  assign cout = g[2] | (p[2] & g[1]) | (p[2] & p[1] & g[0])
                     | (p[2] & p[1] & p[0] & cin);
  assign sum[0] = a[0] ^ b[0] ^ cin;
  assign sum[1] = a[1] ^ b[1] ^ c0;
  assign sum[2] = a[2] ^ b[2] ^ c1;
endmodule
```

## 4.8.4 Two-bit multiplier

A = A_{1}A_{0} and B = B_{1}B_{0} give a 4-bit product P. The partial products are added as in multiplication by hand:

:::panel
P_{0} = A_{0}B_{0}
P_{1} = A_{1}B_{0} ⊕ A_{0}B_{1}
P_{2} = A_{1}B_{1} ⊕ (A_{1}B_{0} · A_{0}B_{1})
P_{3} = A_{1}B_{1} · A_{1}B_{0} · A_{0}B_{1} = A_{1}A_{0}B_{1}B_{0}
:::

:::fig Two-bit multiplier: partial products and two half adders
type: draw
size: 460 104
text 76 88 "A1" right bold size=7.4
text 110 88 "A0" right bold size=7.4
text 40 74 "×" right size=8
text 76 74 "B1" right bold size=7.4
text 110 74 "B0" right bold size=7.4
line 30 71.6 114 71.6 navy
text 76 58 "A1B0" right size=7
text 110 58 "A0B0" right size=7
text 42 44 "A1B1" right size=7
text 76 44 "A0B1" right size=7
line 4 41.6 114 41.6 navy
text 14 28 "P3" right bold size=7.2
text 42 28 "P2" right bold size=7.2
text 76 28 "P1" right bold size=7.2
text 110 28 "P0" right bold size=7.2
poly 304 35.6 356 35.6 356 69.6 304 69.6 thin fill=blue
text 330 52 "half" center bold size=7
text 330 42.5 "adder" center bold size=7
arrow 342 90.6 342 69.6 navy
text 342 92 "A1B0" center size=6.8
arrow 330 35.6 330 18.6 navy
text 330 7 "P1" center bold size=7.2
arrow 318 90.6 318 69.6 navy
text 316 92 "A0B1" center size=6.8
poly 204 35.6 256 35.6 256 69.6 204 69.6 thin fill=blue
text 230 52 "half" center bold size=7
text 230 42.5 "adder" center bold size=7
arrow 242 90.6 242 69.6 navy
text 242 92 "A1B1" center size=6.8
arrow 230 35.6 230 18.6 navy
text 230 7 "P2" center bold size=7.2
pline 304.0 52.6 270.0 52.6 270.0 80.6 218.0 80.6 navy
arrow 218 80.6 218 69.6 navy
text 280 55 "c1" center size=6.8
pline 204.0 52.6 180.0 52.6 180.0 35.6 navy
arrow 180 35.6 180 18.6 navy
text 180 7 "P3" center bold size=7.2
arrow 410 90.6 410 18.6 navy
text 410 92 "A0B0" center size=6.8
text 410 7 "P0" center bold size=7.2
:::

```
module multiplier2x2 (input [1:0] A, B, output [3:0] P);
  wire c1;
  assign P[0] = A[0] & B[0];
  assign P[1] = (A[1] & B[0]) ^ (A[0] & B[1]);
  assign c1   = (A[1] & B[0]) & (A[0] & B[1]);
  assign P[2] = (A[1] & B[1]) ^ c1;
  assign P[3] = (A[1] & B[1]) & c1;
endmodule
```

:::note Example 4 (check of the multiplier)
A = 11 (3), B = 10 (2). P_{0} = 1·0 = 0. P_{1} = (1·0) ⊕ (1·1) = 1. c1 = 0·1 = 0. P_{2} = 1·1 ⊕ 0 = 1. P_{3} = 1·0 = 0. **P = 0110 = 6** ✓
:::

## 4.8.5 Two-bit magnitude comparator

```
module comparator2 (input [1:0] A, B, output G, E, L);
  assign G = (A[1] & ~B[1]) | (A[0] & ~B[1] & ~B[0])
                            | (A[1] & A[0] & ~B[0]);
  assign L = (~A[1] & B[1]) | (~A[0] & B[1] & B[0])
                            | (~A[1] & ~A[0] & B[0]);
  assign E = ~(G | L);
endmodule
```

With relational operators: `assign G = (A > B); assign E = (A == B); assign L = (A < B);`

## 4.8.6 Decoder with enable

```
module decoder2x4 (input [1:0] A, input En, output [3:0] D);
  assign D[0] = En & ~A[1] & ~A[0];
  assign D[1] = En & ~A[1] &  A[0];
  assign D[2] = En &  A[1] & ~A[0];
  assign D[3] = En &  A[1] &  A[0];
endmodule
```

A shorter form: `assign D = En ? (4'b0001 << A) : 4'b0000;`

## 4.8.7 Half and full subtractor (laboratory)

```
module half_subtractor (input x, y, output d, b);
  assign d = x ^ y;
  assign b = ~x & y;
endmodule
module full_subtractor (input x, y, z, output d, b);
  assign d = x ^ y ^ z;
  assign b = (~x & y) | (~x & z) | (y & z);
endmodule
```

## 4.8.8 Code converters (laboratory)

**Binary to Gray:** the first bit stays, every other Gray bit is the XOR of two neighbour binary bits: G_{3} = B_{3}, G_{i} = B_{i+1} ⊕ B_{i}.
**Gray to binary:** B_{3} = G_{3}, B_{i} = B_{i+1} ⊕ G_{i}.
**Binary to excess-3:** E = B + 3 (for BCD digits).

```
module bin_to_gray (input [3:0] b, output [3:0] g);
  assign g = b ^ (b >> 1);
endmodule
module gray_to_bin (input [3:0] g, output [3:0] b);
  assign b[3] = g[3];
  assign b[2] = b[3] ^ g[2];
  assign b[1] = b[2] ^ g[1];
  assign b[0] = b[1] ^ g[0];
endmodule
module bin_to_excess3 (input [3:0] b, output [3:0] e);
  assign e = b + 4'd3;
endmodule
module excess3_to_bin (input [3:0] e, output [3:0] b);
  assign b = e - 4'd3;
endmodule
```

:::note Example 5 (code conversion)
Convert the binary number 1011 to Gray code and back.
G_{3} = 1, G_{2} = 1 ⊕ 0 = 1, G_{1} = 0 ⊕ 1 = 1, G_{0} = 1 ⊕ 1 = 0: Gray = **1110**.
Back: B_{3} = 1, B_{2} = 1 ⊕ 1 = 0, B_{1} = 0 ⊕ 1 = 1, B_{0} = 1 ⊕ 0 = 1: **1011** ✓
:::

# 4.9 Test Bench

A **test bench** is a module without ports. It applies input values to the design (the unit under test) and shows the outputs. Inputs of the design are `reg`, outputs are `wire`.

```
`timescale 1ns/1ps
module full_adder_tb;
  reg  x, y, z;
  wire s, c;
  integer k;
  full_adder UUT (x, y, z, s, c);     // unit under test
  initial begin
    for (k = 0; k < 8; k = k + 1) begin
      {x, y, z} = k;                  // the lower 3 bits of k
      #10;
    end
    $finish;
  end
  initial $monitor ("%0t: %b%b%b  c=%b s=%b", $time, x, y, z, c, s);
endmodule
```

| System task | Action |
|---|---|
| `$display` | Prints once when it is executed |
| `$monitor` | Prints whenever one of its signals changes |
| `$time` | The present simulation time |
| `$stop`, `$finish` | Stops, ends the simulation |

**Common errors in programs**

- A semicolon is missing, or a semicolon stands after `endmodule`.
- A signal that is assigned with `assign` is declared as `reg`.
- A capital letter is used in a keyword or in a name that was declared with a small letter.
- `=` is used in place of `==` in a comparison.
- The size of a vector is forgotten. An undeclared name becomes a **1-bit** wire.

# 4.10 Practice (with answers)

:::panel
1. How many bits has `8'h3C`, and what is its binary value? (**8 bits, 00111100**)
2. A = 4'b1001. Find ~A, !A and ^A. (**0110, 0, 0**)
3. A = 4'b0110, B = 4'b0011. Find A ^ B and A && B. (**0101, 1**)
4. Find {2{2'b10}}. (**1010**)
5. Which data type is necessary for the target of `assign`? (**wire (net)**)
6. Which data type is necessary for a signal assigned in `always`? (**reg**)
7. y = ab + c with a delay of 5 ns for each gate. a changes at 20 ns (b = 1, c = 0). When does y change? (**30 ns**)
8. Write the Gray code of 0110. (**0101**)
9. Write one statement for a 4-to-1 multiplexer with inputs I[3:0] and select S[1:0]. (**assign Y = I[S];**)
10. What is the value of an unconnected wire? (**z**)
:::

# 4.11 Quick Revision

:::panel
**HDL:** text that describes hardware; statements are concurrent; used for simulation and synthesis.
**Module:** `module name (ports); ... endmodule`. Ports: input, output, inout.
**Values:** 0, 1, x, z. **Numbers:** size'base value.
**Data types:** wire (driven), reg (stores), vector, array, integer, real, parameter.
**Operators:** bitwise, logical, reduction, arithmetic, relational, equality, shift, concatenation, replication, conditional.
**Styles:** data flow, behavioral, structural, switch level, mixed.
**Data flow:** `assign target = expression;` runs when a signal on the right side changes; order is not important; `#` gives the delay.
:::

# 4.12 Important Exam Questions

:::panel
1. What is an HDL? Compare Verilog and VHDL.
2. Explain the structure of a Verilog module with an example.
3. Explain the data types of Verilog with examples. Compare nets and registers.
4. Explain the operators of Verilog with examples.
5. Explain the styles of description with a half adder as an example.
6. Write the highlights of data flow description.
7. Explain signal declaration, signal assignment, constant declaration and delay in data flow description.
8. Write a data flow description of a 2 × 1 multiplexer with active-low enable.
9. Write a data flow description of a 2 × 2 multiplier. Derive the equations.
10. Write a data flow description of a full adder and of a carry lookahead adder.
11. Write a data flow description of a 2-bit magnitude comparator.
12. Write Verilog programs for binary to Gray and Gray to binary conversion.
:::

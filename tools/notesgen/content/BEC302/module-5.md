---
code: BEC302
subject: Digital System Design using Verilog
scheme: VTU 2022 Scheme
module: 5
title: Behavioral and Structural Description
syllabus: Verilog behavioral description - structure, variable assignment statement, sequential statements, loop statements, Verilog behavioral description of multiplexers (2:1, 4:1, 8:1). Verilog structural description - highlights of structural description, organization of structural description, structural description of ripple carry adder.
---

# 5.1 Highlights of Behavioral Description

:::panel
- Behavioral description tells **how the outputs behave** when the inputs change. The details of the logic circuit need not be known.
- It looks like a program in C: it has `if`, `case` and loops.
- The main statements are **`always`** and **`initial`**.
- The statements **inside** an `always` or `initial` block are **sequential**: they are executed in the order in which they are written.
- Several `always` blocks in one module work **at the same time**.
- It is the best style for complex circuits and for sequential circuits (flip-flops, counters, state machines).
:::

# 5.2 Structure of Behavioral Description

```
module half_adder (input a, b, output reg s, c);
  always @(a, b)          // sensitivity list
    begin
      s = a ^ b;          // statement 1
      c = a & b;          // statement 2
    end
endmodule
```

- Every signal on the **left side** of an assignment in the block must be declared as **`reg`**.
- `@(a, b)` is the **sensitivity list**. The block waits until one of these signals changes. Then all its statements are executed once from top to bottom, and the block waits again.
- `begin` and `end` group two or more statements. They are not necessary for one statement.
- `always @(*)` puts all signals that are read in the block into the list. This is the safest form for **combinational** circuits.
- `always @(posedge clk)` reacts to the rising edge only, `negedge` to the falling edge. This is used for **sequential** circuits.

| `initial` | `always` |
|---|---|
| Starts at time 0 and runs **once** | Runs **again and again** during the whole simulation |
| Used in test benches and for starting values | Used to describe the hardware |
| Usually cannot be synthesized | Can be synthesized |

:::fig The blocks of a module work at the same time, the statements inside a block one after the other
type: draw
size: 460 105.6
poly 34 23.6 146 23.6 146 99.6 34 99.6 thin fill=blue
text 90 85 "always block 1" center bold size=7.4
poly 48 64.6 132 64.6 132 78.6 48 78.6 thin fill=white
text 90 69.2 "statement 1" center size=6.6
poly 48 46.6 132 46.6 132 60.6 48 60.6 thin fill=white
text 90 51.2 "statement 2" center size=6.6
poly 48 28.6 132 28.6 132 42.6 48 42.6 thin fill=white
text 90 33.2 "statement 3" center size=6.6
arrow 90 64.6 90 61 navy
arrow 90 46.6 90 43 navy
poly 174 23.6 286 23.6 286 99.6 174 99.6 thin fill=cream
text 230 85 "always block 2" center bold size=7.4
poly 188 64.6 272 64.6 272 78.6 188 78.6 thin fill=white
text 230 69.2 "statement 1" center size=6.6
poly 188 46.6 272 46.6 272 60.6 188 60.6 thin fill=white
text 230 51.2 "statement 2" center size=6.6
poly 188 28.6 272 28.6 272 42.6 188 42.6 thin fill=white
text 230 33.2 "statement 3" center size=6.6
arrow 230 64.6 230 61 navy
arrow 230 46.6 230 43 navy
poly 314 23.6 426 23.6 426 99.6 314 99.6 thin fill=grey
text 370 85 "initial block" center bold size=7.4
poly 328 64.6 412 64.6 412 78.6 328 78.6 thin fill=white
text 370 69.2 "statement 1" center size=6.6
poly 328 46.6 412 46.6 412 60.6 328 60.6 thin fill=white
text 370 51.2 "statement 2" center size=6.6
poly 328 28.6 412 28.6 412 42.6 328 42.6 thin fill=white
text 370 33.2 "statement 3" center size=6.6
arrow 370 64.6 370 61 navy
arrow 370 46.6 370 43 navy
text 230 7 "concurrent: all blocks start together" center italic size=7
:::

# 5.3 Assignment Statements

Inside a block there are two kinds of assignment.

| Blocking assignment `=` | Non-blocking assignment `<=` |
|---|---|
| The next statement waits until the assignment is finished | All right sides are calculated first; the values are assigned together at the end |
| The new value can be used at once in the next line | The next lines still use the **old** values |
| Used for **combinational** circuits | Used for **sequential** circuits (clocked blocks) |

:::note Example 1 (blocking and non-blocking)
Before the clock edge a = 1, b = 0, c = 0. Find the values after the edge for both blocks.

| Block 1: `b = a; c = b;` | Block 2: `b <= a; c <= b;` |
|---|---|
| b becomes 1 at once, then c = b = 1 | b gets the old a = 1, c gets the old b = 0 |
| **b = 1, c = 1** | **b = 1, c = 0** |

Block 2 describes a **2-bit shift register** with two flip-flops. In block 1 both outputs get the same value, so it is only one flip-flop.
:::

```
module shift2 (input clk, a, output reg b, c);
  always @(posedge clk) begin
    b <= a;        // non-blocking: two flip-flops
    c <= b;
  end
endmodule
```

**Swap of two values:** `a <= b; b <= a;` exchanges a and b in one clock pulse. With `=` both would become equal to b.

**Delays in a block:** `#5 s = a ^ b;` waits 5 time units and then calculates and assigns. `s = #5 a ^ b;` calculates now and assigns after 5 units.

# 5.4 Sequential Statements

## 5.4.1 The if statement

```
if (condition)
  statement1;
else
  statement2;
```

The condition is true when its value is not zero. For more than one statement use `begin ... end`. The form **else-if** tests several conditions one after the other. The first true condition wins, so it describes a circuit with **priority**.

```
if (condition1)      statement1;
else if (condition2) statement2;
else                 statement3;
```

**D latch with if:** when E = 0 nothing is assigned, so q keeps its value. The synthesis tool makes a **latch**.

```
module d_latch (input d, E, output reg q, output qbar);
  always @(d, E)
    if (E) q = d;        // no else: the value is stored
  assign qbar = ~q;
endmodule
```

:::note Example 2 (unwanted latch)
What is wrong in `always @(*) if (s) y = a;` when a combinational circuit is wanted?
For s = 0 no value is given to y, so y must be stored: the tool adds a latch. Correct: `if (s) y = a; else y = b;`, or give y a default value at the beginning of the block.
:::

## 5.4.2 The case statement

```
case (expression)
  value1:  statement1;
  value2:  statement2;
  default: statement3;
endcase
```

The expression is compared with each value from top to bottom. The statement of the first equal value is executed. `default` is used for all other values.

- **`casez`** treats **z** (also written as ?) in a value as don't care.
- **`casex`** treats **z and x** as don't care.

**Priority encoder with casex:** the highest input that is 1 decides.

```
module priority_encoder (input [3:0] D, output reg [1:0] Y, output reg V);
  always @(D) begin
    V = 1'b1;
    casex (D)
      4'b1xxx: Y = 2'd3;
      4'b01xx: Y = 2'd2;
      4'b001x: Y = 2'd1;
      4'b0001: Y = 2'd0;
      default: begin Y = 2'd0; V = 1'b0; end
    endcase
  end
endmodule
```

| if - else if | case |
|---|---|
| Tests different conditions one after the other | Compares **one** expression with several values |
| Has priority | All values are equal in rank when they do not overlap |
| Good for few or complex conditions | Good for multiplexers, decoders, state machines |

# 5.5 Loop Statements

| Loop | Form | Number of repetitions |
|---|---|---|
| **for** | `for (i = 0; i < 8; i = i + 1)` | Fixed by a counter |
| **while** | `while (condition)` | As long as the condition is true |
| **repeat** | `repeat (n)` | Exactly n times |
| **forever** | `forever` | Without end; needs a delay inside |

**For loop:** counts the 1s in an 8-bit word.

```
module count_ones (input [7:0] a, output reg [3:0] n);
  integer i;
  always @(a) begin
    n = 4'd0;
    for (i = 0; i < 8; i = i + 1)
      if (a[i]) n = n + 4'd1;
  end
endmodule
```

A for loop does not mean that something is repeated in time. The synthesis tool makes a **copy of the hardware for each step** of the loop.

**While loop:** finds the largest power of 2 (its exponent) that is not greater than a.

```
i = 0;
while ((a >> i) > 1)
  i = i + 1;
```

**Repeat loop:** adds a to itself b times (multiplication by addition).

```
p = 0;
repeat (b)
  p = p + a;
```

**Forever loop:** makes a clock with a period of 20 units in a test bench.

```
initial begin
  clk = 1'b0;
  forever #10 clk = ~clk;
end
```

:::note Example 3 (for loop)
Find n of the module count_ones for a = 1011_0010.
The bits a[1], a[4], a[5] and a[7] are 1. n is increased four times: **n = 0100 (4)**.
:::

:::note Example 4 (factorial with a loop)
Write statements that calculate N! for N = 5. Show the steps.
`y = 1; for (i = 2; i <= N; i = i + 1) y = y * i;`
i = 2: y = 2; i = 3: y = 6; i = 4: y = 24; i = 5: y = **120**.
:::

# 5.6 Behavioral Description of Multiplexers

:::fig Multiplexers with 2, 4 and 8 inputs
type: draw
size: 460 130.6
poly 60.0 50.6 60.0 100.6 94.0 91.6 94.0 59.6 thin fill=blue
text 77.0 75 "2:1" center bold size=7
text 77.0 66 "MUX" center size=6.4
line 42.0 93.6 60.0 93.6 navy
text 39.0 91 "A" right bold size=6.6
line 42.0 57.6 60.0 57.6 navy
text 39.0 55 "B" right bold size=6.6
line 94.0 75.6 112.0 75.6 navy
text 115.0 73 "Y" left bold size=7.2
pline 77.0 55.1 77.0 42.6 navy
text 77.0 31 "SEL" center bold size=6.8
poly 205.0 42.6 205.0 108.6 239.0 99.6 239.0 51.6 thin fill=blue
text 222.0 75 "4:1" center bold size=7
text 222.0 66 "MUX" center size=6.4
line 187.0 101.6 205.0 101.6 navy
text 184.0 99 "I[0]" right bold size=6.6
line 187.0 84.3 205.0 84.3 navy
text 184.0 81.7 "I[1]" right bold size=6.6
line 187.0 66.9 205.0 66.9 navy
text 184.0 64.3 "I[2]" right bold size=6.6
line 187.0 49.6 205.0 49.6 navy
text 184.0 47 "I[3]" right bold size=6.6
line 239.0 75.6 257.0 75.6 navy
text 260.0 73 "Y" left bold size=7.2
pline 222.0 47.1 222.0 34.6 navy
text 222.0 23 "S[1:0]" center bold size=6.8
poly 350.0 26.6 350.0 124.6 384.0 115.6 384.0 35.6 thin fill=blue
text 367.0 75 "8:1" center bold size=7
text 367.0 66 "MUX" center size=6.4
line 332.0 117.6 350.0 117.6 navy
text 329.0 115 "I[0]" right bold size=6.6
line 332.0 105.6 350.0 105.6 navy
text 329.0 103 "I[1]" right bold size=6.6
line 332.0 93.6 350.0 93.6 navy
text 329.0 91 "I[2]" right bold size=6.6
line 332.0 81.6 350.0 81.6 navy
text 329.0 79 "I[3]" right bold size=6.6
line 332.0 69.6 350.0 69.6 navy
text 329.0 67 "I[4]" right bold size=6.6
line 332.0 57.6 350.0 57.6 navy
text 329.0 55 "I[5]" right bold size=6.6
line 332.0 45.6 350.0 45.6 navy
text 329.0 43 "I[6]" right bold size=6.6
line 332.0 33.6 350.0 33.6 navy
text 329.0 31 "I[7]" right bold size=6.6
line 384.0 75.6 402.0 75.6 navy
text 405.0 73 "Y" left bold size=7.2
pline 367.0 31.1 367.0 18.6 navy
text 367.0 7 "S[2:0]" center bold size=6.8
:::

## 5.6.1 Two-to-one multiplexer

**With if-else** (with active-low enable Gbar):

```
module mux2x1_if (input A, B, SEL, Gbar, output reg Y);
  always @(SEL, A, B, Gbar)
    begin
      if (Gbar == 1'b1)
        Y = 1'b0;          // not enabled
      else if (SEL)
        Y = B;
      else
        Y = A;
    end
endmodule
```

**With case:**

```
module mux2x1_case (input A, B, SEL, output reg Y);
  always @(*)
    case (SEL)
      1'b0:    Y = A;
      default: Y = B;
    endcase
endmodule
```

## 5.6.2 Four-to-one multiplexer

| S_{1} | S_{0} | Y |
|---|---|---|
| 0 | 0 | I_{0} |
| 0 | 1 | I_{1} |
| 1 | 0 | I_{2} |
| 1 | 1 | I_{3} |

```
module mux4x1 (input [3:0] I, input [1:0] S, output reg Y);
  always @(I, S)
    case (S)
      2'b00: Y = I[0];
      2'b01: Y = I[1];
      2'b10: Y = I[2];
      2'b11: Y = I[3];
    endcase
endmodule
```

## 5.6.3 Eight-to-one multiplexer

```
module mux8x1 (input [7:0] I, input [2:0] S, input En,
               output reg Y);
  always @(*)
    if (!En) Y = 1'b0;
    else
      case (S)
        3'd0: Y = I[0];
        3'd1: Y = I[1];
        3'd2: Y = I[2];
        3'd3: Y = I[3];
        3'd4: Y = I[4];
        3'd5: Y = I[5];
        3'd6: Y = I[6];
        3'd7: Y = I[7];
      endcase
endmodule
```

**Test bench for the 8:1 multiplexer**

```
module mux8x1_tb;
  reg  [7:0] I;
  reg  [2:0] S;
  reg  En;
  wire Y;
  integer k;
  mux8x1 UUT (I, S, En, Y);
  initial begin
    I = 8'b1010_0110; En = 1'b1;
    for (k = 0; k < 8; k = k + 1) begin
      S = k; #10;
    end
    En = 1'b0; #10 $finish;
  end
  initial $monitor ("%0t En=%b S=%d Y=%b", $time, En, S, Y);
endmodule
```

:::note Example 5 (result of the test bench)
Which values of Y does the test bench show?
I[0] = 0, I[1] = 1, I[2] = 1, I[3] = 0, I[4] = 0, I[5] = 1, I[6] = 0, I[7] = 1. So Y = **0, 1, 1, 0, 0, 1, 0, 1** for S = 0 to 7. After that En = 0 gives Y = **0**.
:::

# 5.7 Behavioral Description of Other Circuits (Laboratory)

## 5.7.1 Demultiplexer, decoder and encoder

```
module demux1x8 (input d, input [2:0] S, output reg [7:0] Y);
  always @(*) begin
    Y = 8'b0;
    Y[S] = d;              // the data go to the selected line
  end
endmodule
module decoder3x8 (input [2:0] A, input En, output reg [7:0] D);
  always @(*)
    if (En) D = 8'b0000_0001 << A;
    else    D = 8'b0;
endmodule
module encoder8x3 (input [7:0] D, output reg [2:0] Y);
  always @(D)
    case (D)               // exactly one input is 1
      8'h01: Y = 3'd0;
      8'h02: Y = 3'd1;
      8'h04: Y = 3'd2;
      8'h08: Y = 3'd3;
      8'h10: Y = 3'd4;
      8'h20: Y = 3'd5;
      8'h40: Y = 3'd6;
      8'h80: Y = 3'd7;
      default: Y = 3'bxxx;
    endcase
endmodule
```

## 5.7.2 Four-bit ALU

An **arithmetic logic unit** performs one of several operations. The operation code `op` chooses it.

| op | Operation | op | Operation |
|---|---|---|---|
| 000 | A + B | 100 | A AND B |
| 001 | A − B | 101 | A OR B |
| 010 | A + 1 | 110 | A XOR B |
| 011 | A − 1 | 111 | NOT A |

```
module alu4 (input [3:0] A, B, input [2:0] op, output reg [4:0] F);
  always @(*)
    case (op)
      3'b000: F = A + B;
      3'b001: F = A - B;
      3'b010: F = A + 1;
      3'b011: F = A - 1;
      3'b100: F = A & B;
      3'b101: F = A | B;
      3'b110: F = A ^ B;
      3'b111: F = {1'b0, ~A};
    endcase
endmodule
```

:::note Example 6 (ALU)
A = 1001, B = 0011. Find F for op = 000, 001, 100 and 110.
000: 9 + 3 = 12 = **01100**. 001: 9 − 3 = 6 = **00110**. 100: **00001**. 110: **01010**.
:::

## 5.7.3 Flip-flops

```
module d_ff (input d, clk, reset, output reg q);
  always @(posedge clk)
    if (reset) q <= 1'b0;      // synchronous reset
    else       q <= d;
endmodule
module t_ff (input t, clk, reset, output reg q);
  always @(posedge clk, posedge reset)
    if (reset)  q <= 1'b0;     // asynchronous reset
    else if (t) q <= ~q;
endmodule
module jk_ff (input J, K, clk, output reg q, output qbar);
  always @(posedge clk)
    case ({J, K})
      2'b00: q <= q;           // no change
      2'b01: q <= 1'b0;        // reset
      2'b10: q <= 1'b1;        // set
      2'b11: q <= ~q;          // toggle
    endcase
  assign qbar = ~q;
endmodule
module sr_ff (input S, R, clk, output reg q);
  always @(posedge clk)
    case ({S, R})
      2'b00: q <= q;
      2'b01: q <= 1'b0;
      2'b10: q <= 1'b1;
      2'b11: q <= 1'bx;        // not allowed
    endcase
endmodule
```

:::fig D latch (open while clk = 1) and D flip-flop (positive edge)
type: draw
size: 460 93
line 100 7 100 87 cons
line 140 7 140 87 cons
line 180 7 180 87 cons
line 220 7 220 87 cons
line 260 7 260 87 cons
line 300 7 300 87 cons
line 340 7 340 87 cons
line 380 7 380 87 cons
line 420 7 420 87 cons
pline 100.0 73 110.0 73 110.0 73 120.0 73 120.0 73 130.0 73 130.0 73 140.0 73 140.0 84 150.0 84 150.0 84 160.0 84 160.0 84 170.0 84 170.0 84 180.0 84 180.0 73 190.0 73 190.0 73 200.0 73 200.0 73 210.0 73 210.0 73 220.0 73 220.0 84 230.0 84 230.0 84 240.0 84 240.0 84 250.0 84 250.0 84 260.0 84 260.0 73 270.0 73 270.0 73 280.0 73 280.0 73 290.0 73 290.0 73 300.0 73 300.0 84 310.0 84 310.0 84 320.0 84 320.0 84 330.0 84 330.0 84 340.0 84 340.0 73 350.0 73 350.0 73 360.0 73 360.0 73 370.0 73 370.0 73 380.0 73 380.0 84 390.0 84 390.0 84 400.0 84 400.0 84 410.0 84 410.0 84 420.0 84 navy
text 94 75.9 "clk" right bold size=7.4
pline 100.0 52 110.0 52 110.0 52 120.0 52 120.0 63 130.0 63 130.0 63 140.0 63 140.0 63 150.0 63 150.0 63 160.0 63 160.0 63 170.0 63 170.0 63 180.0 63 180.0 52 190.0 52 190.0 52 200.0 52 200.0 52 210.0 52 210.0 52 220.0 52 220.0 52 230.0 52 230.0 63 240.0 63 240.0 63 250.0 63 250.0 63 260.0 63 260.0 63 270.0 63 270.0 63 280.0 63 280.0 63 290.0 63 290.0 52 300.0 52 300.0 52 310.0 52 310.0 52 320.0 52 320.0 52 330.0 52 330.0 52 340.0 52 340.0 52 350.0 52 350.0 63 360.0 63 360.0 63 370.0 63 370.0 52 380.0 52 380.0 63 390.0 63 390.0 63 400.0 63 400.0 63 410.0 63 410.0 63 420.0 63 navy
text 94 54.9 "d" right bold size=7.4
pline 100.0 31 110.0 31 110.0 31 120.0 31 120.0 31 130.0 31 130.0 31 140.0 31 140.0 42 150.0 42 150.0 42 160.0 42 160.0 42 170.0 42 170.0 42 180.0 42 180.0 42 190.0 42 190.0 42 200.0 42 200.0 42 210.0 42 210.0 42 220.0 42 220.0 31 230.0 31 230.0 42 240.0 42 240.0 42 250.0 42 250.0 42 260.0 42 260.0 42 270.0 42 270.0 42 280.0 42 280.0 42 290.0 42 290.0 42 300.0 42 300.0 31 310.0 31 310.0 31 320.0 31 320.0 31 330.0 31 330.0 31 340.0 31 340.0 31 350.0 31 350.0 31 360.0 31 360.0 31 370.0 31 370.0 31 380.0 31 380.0 42 390.0 42 390.0 42 400.0 42 400.0 42 410.0 42 410.0 42 420.0 42 blue
text 94 33.9 "latch q" right bold size=7.4
pline 100.0 10 110.0 10 110.0 10 120.0 10 120.0 10 130.0 10 130.0 10 140.0 10 140.0 21 150.0 21 150.0 21 160.0 21 160.0 21 170.0 21 170.0 21 180.0 21 180.0 21 190.0 21 190.0 21 200.0 21 200.0 21 210.0 21 210.0 21 220.0 21 220.0 10 230.0 10 230.0 10 240.0 10 240.0 10 250.0 10 250.0 10 260.0 10 260.0 10 270.0 10 270.0 10 280.0 10 280.0 10 290.0 10 290.0 10 300.0 10 300.0 10 310.0 10 310.0 10 320.0 10 320.0 10 330.0 10 330.0 10 340.0 10 340.0 10 350.0 10 350.0 10 360.0 10 360.0 10 370.0 10 370.0 10 380.0 10 380.0 21 390.0 21 390.0 21 400.0 21 400.0 21 410.0 21 410.0 21 420.0 21 red
text 94 12.9 "flip-flop q" right bold size=7.4
:::

## 5.7.4 Counters

```
module up_down_counter (input clk, reset, up, output reg [3:0] q);
  always @(posedge clk)
    if (reset)   q <= 4'd0;
    else if (up) q <= q + 4'd1;
    else         q <= q - 4'd1;
endmodule
module bcd_counter (input clk, reset, output reg [3:0] q);
  always @(posedge clk)
    if (reset || q == 4'd9) q <= 4'd0;    // after 9 comes 0
    else                    q <= q + 4'd1;
endmodule
```

A 4-bit register returns from 15 to 0 by itself. The BCD counter must be set to 0 after 9.

## 5.7.5 Stepper motor and LEDs with an FPGA

A **stepper motor** has four windings. It turns by one step when the next winding gets current. The FPGA cannot supply the current of the motor, so a **driver** (for example ULN2003) is connected between them. The order of the pattern gives the direction, and the frequency of the clock gives the speed.

:::fig Stepper motor connected to an FPGA
type: draw
size: 460 86.4
arrow 26 51 66 51 navy
text 23 48.4 "clk" right bold size=7
arrow 26 31 66 31 navy
text 23 28.4 "dir" right bold size=7
poly 66 14 134 14 134 68 66 68 thin fill=blue
text 100 40.4 "FPGA" center bold size=8
text 100 29.4 "(module stepper)" center size=6
line 134 62 170 62 navy
text 152 65 "w[0]" center size=5.6
line 230 62 262 62 navy
line 134 48 170 48 navy
text 152 51 "w[1]" center size=5.6
line 230 48 262 48 navy
line 134 34 170 34 navy
text 152 37 "w[2]" center size=5.6
line 230 34 262 34 navy
line 134 20 170 20 navy
text 152 23 "w[3]" center size=5.6
line 230 20 262 20 navy
poly 170 14 230 14 230 68 170 68 thin fill=cream
text 200 40.4 "driver" center bold size=7.4
text 200 30.4 "ULN2003" center size=6.6
circle 296 41 34 fill=grey
text 296 40.4 "stepper" center bold size=7.2
text 296 30.9 "motor" center bold size=7.2
text 400 74.4 "w for one direction" center bold size=7
text 400 60.4 "0001" center size=7.4
arrow 425 64 425 55 navy
text 400 47.4 "0010" center size=7.4
arrow 425 51 425 42 navy
text 400 34.4 "0100" center size=7.4
arrow 425 38 425 29 navy
text 400 21.4 "1000" center size=7.4
arrow 425 25 425 16 navy
text 400 8.4 "0001" center size=7.4
:::

```
module stepper (input clk, reset, dir, output reg [3:0] w);
  reg [19:0] div;                       // slows down the clock
  always @(posedge clk)
    if (reset) begin
      div <= 0; w <= 4'b0001;
    end else begin
      div <= div + 1;
      if (div == 0)
        w <= dir ? {w[2:0], w[3]} : {w[0], w[3:1]};   // rotate
    end
endmodule
module switch_led (input [7:0] sw, output [7:0] led);
  assign led = sw;                      // each switch controls its LED
endmodule
```

:::note Example 7 (speed of the stepper motor)
The clock of the board is 50 MHz and the counter div has 20 bits. The motor makes 200 steps per revolution. Find the speed.
div is 0 once in 2^{20} = 1 048 576 pulses: 50 000 000/1 048 576 = 47.7 steps per second. Speed = 47.7/200 = 0.238 revolutions per second = **14.3 rpm**.
:::

# 5.8 Highlights of Structural Description

:::panel
- Structural description describes the circuit by its **components and their connections**. It is the text form of a logic diagram.
- It is used when the **digital logic diagram is known**.
- Components are **primitive gates** that are built into Verilog, or **modules** written by the user.
- All component statements are **concurrent**: their order has no influence.
- Large systems are built from small, tested modules. This is called **hierarchical design**.
:::

# 5.9 Organization of Structural Description

```
module system (input a, b, output s, c);
  xor X1 (s, a, b);      // gate name, instance name, (output, inputs)
  and A1 (c, a, b);
endmodule
```

**Built-in gates**

| Gate | Statement | Remark |
|---|---|---|
| `and`, `nand`, `or`, `nor`, `xor`, `xnor` | `and A1 (y, a, b, c);` | One output, then any number of inputs |
| `not`, `buf` | `not N1 (y, a);` | One input, the input is the last |
| `bufif1`, `bufif0` | `bufif1 B1 (y, a, en);` | Three-state buffer: y = a or z |
| `notif1`, `notif0` | `notif1 B2 (y, a, en);` | Three-state inverter |

- The **output always comes first** in the list of a gate.
- The instance name (X1, A1) is optional for gates, but necessary for modules.
- A delay can be added: `and #5 A1 (y, a, b);`

**Using a module in another module (instantiation).** The ports can be connected in two ways:

```
half_adder H1 (x, y, s1, c1);                       // by position
half_adder H2 (.a(s1), .b(z), .s(s), .c(c2));       // by name
```

- **By position:** the order must be the same as in the module.
- **By name:** `.port(signal)`; the order is free. This is safer for modules with many ports.

## 5.9.1 Structural description of small circuits

**Two-to-one multiplexer with active-low enable** (logic diagram in Module 4):

```
module mux2x1_str (input A, B, SEL, Gbar, output Y);
  wire S1, S2, S4, S5;
  not N1 (S1, Gbar);
  not N2 (S2, SEL);
  and A1 (S4, A, S2, S1);
  and A2 (S5, B, SEL, S1);
  or  R1 (Y, S4, S5);
endmodule
```

**Two-to-four decoder with enable:**

```
module decoder2x4_str (input [1:0] A, input En, output [3:0] D);
  wire n1, n0;
  not N1 (n1, A[1]);
  not N0 (n0, A[0]);
  and A0 (D[0], En, n1, n0);
  and A1 (D[1], En, n1, A[0]);
  and A2 (D[2], En, A[1], n0);
  and A3 (D[3], En, A[1], A[0]);
endmodule
```

**SR latch with NOR gates** (the outputs are fed back):

```
module sr_latch (input S, R, output Q, Qbar);
  nor N1 (Q, R, Qbar);
  nor N2 (Qbar, S, Q);
endmodule
```

# 5.10 Structural Description of a Ripple Carry Adder

The adder is built in three levels: **gates → half adder → full adder → 4-bit adder**.

:::fig Full adder made with two half adders and an OR gate
type: draw
size: 460 91
text 46 72.4 "x" right bold size=7.6
text 46 56.4 "y" right bold size=7.6
line 50 75 100 75 navy
line 50 59 100 59 navy
poly 100 49 150 49 150 85 100 85 thin fill=blue
text 125 66.4 "HA" center bold size=7.6
text 125 56.9 "H1" center size=6.6
line 150 75 230 75 navy
text 190 78.9 "s0" center bold size=7
poly 230 49 280 49 280 85 230 85 thin fill=blue
text 255 66.4 "HA" center bold size=7.6
text 255 56.9 "H2" center size=6.6
text 46 20.4 "cin" right bold size=7.6
pline 50.0 23 210.0 23 210.0 59 230.0 59 navy
line 280 75 390 75 navy
text 394 72.4 "sum" left bold size=7.6
pline 280.0 59 300.0 59 300.0 38 316.0 38 navy
text 306 47.4 "c1" left bold size=7
pline 150.0 59 170.0 59 170.0 7 300.0 7 300.0 28 316.0 28 navy
text 176 38.4 "c0" left bold size=7
poly 313 45 315.8 44.9 318.6 44.7 321.4 44.2 324.2 43.5 327 42.6 329.8 41.3 332.6 39.7 335.4 37.8 338.2 35.6 341 33 341 33 338.2 30.4 335.4 28.2 332.6 26.3 329.8 24.7 327 23.4 324.2 22.5 321.4 21.8 318.6 21.3 315.8 21.1 313 21 315.2 24 316.8 27 317.7 30 318 33 317.7 36 316.8 39 315.2 42 fill=blue
line 313 39 316.8 39 navy
line 313 27 316.8 27 navy
text 327 46.4 "R1" center size=6.4
line 341 33 390 33 navy
text 394 30.4 "cout" left bold size=7.6
:::

```
module HA (input a, b, output s, c);
  xor X1 (s, a, b);
  and A1 (c, a, b);
endmodule
module FULL_ADDER (input x, y, cin, output sum, cout);
  wire s0, c0, c1;
  HA H1 (x, y, s0, c0);
  HA H2 (s0, cin, sum, c1);
  or R1 (cout, c0, c1);
endmodule
module ripple_adder4 (input [3:0] a, b, input cin,
                      output [3:0] sum, output cout);
  wire c0, c1, c2;                       // carries between the stages
  FULL_ADDER M0 (a[0], b[0], cin, sum[0], c0);
  FULL_ADDER M1 (a[1], b[1], c0,  sum[1], c1);
  FULL_ADDER M2 (a[2], b[2], c1,  sum[2], c2);
  FULL_ADDER M3 (a[3], b[3], c2,  sum[3], cout);
endmodule
```

:::fig Four-bit ripple-carry adder
type: draw
size: 460 108
poly 357 37.6 413 37.6 413 73.6 357 73.6 thin fill=blue
text 385 55 "full adder" center bold size=6.8
text 385 45.5 "M0" center size=6.6
arrow 372 93.6 372 74.6 navy
arrow 398 93.6 398 74.6 navy
text 371 96 "a[0]" center bold size=6.6
text 399 96 "b[0]" center bold size=6.6
arrow 385 37.6 385 19.6 navy
text 385 7 "sum[0]" center bold size=6.8
arrow 357 55.6 319 55.6 navy
text 338 58 "c0" center bold size=6.8
poly 262 37.6 318 37.6 318 73.6 262 73.6 thin fill=blue
text 290 55 "full adder" center bold size=6.8
text 290 45.5 "M1" center size=6.6
arrow 277 93.6 277 74.6 navy
arrow 303 93.6 303 74.6 navy
text 276 96 "a[1]" center bold size=6.6
text 304 96 "b[1]" center bold size=6.6
arrow 290 37.6 290 19.6 navy
text 290 7 "sum[1]" center bold size=6.8
arrow 262 55.6 224 55.6 navy
text 243 58 "c1" center bold size=6.8
poly 167 37.6 223 37.6 223 73.6 167 73.6 thin fill=blue
text 195 55 "full adder" center bold size=6.8
text 195 45.5 "M2" center size=6.6
arrow 182 93.6 182 74.6 navy
arrow 208 93.6 208 74.6 navy
text 181 96 "a[2]" center bold size=6.6
text 209 96 "b[2]" center bold size=6.6
arrow 195 37.6 195 19.6 navy
text 195 7 "sum[2]" center bold size=6.8
arrow 167 55.6 129 55.6 navy
text 148 58 "c2" center bold size=6.8
poly 72 37.6 128 37.6 128 73.6 72 73.6 thin fill=blue
text 100 55 "full adder" center bold size=6.8
text 100 45.5 "M3" center size=6.6
arrow 87 93.6 87 74.6 navy
arrow 113 93.6 113 74.6 navy
text 86 96 "a[3]" center bold size=6.6
text 114 96 "b[3]" center bold size=6.6
arrow 100 37.6 100 19.6 navy
text 100 7 "sum[3]" center bold size=6.8
arrow 72 55.6 50 55.6 navy
text 48 53 "cout" right bold size=7
arrow 436 55.6 414 55.6 navy
text 438 53 "cin" left bold size=7
:::

**Working:** each full adder adds one bit pair and the carry of the stage before. The carry runs like a ripple from the first to the last stage. So the delay of an n-bit adder is about n times the carry delay of one stage.

:::note Example 8 (addition in the ripple-carry adder)
a = 1011 (11), b = 0110 (6), cin = 0. Find the carries and the sum.
Stage 0: 1 + 0 + 0 = 01: sum[0] = 1, c0 = 0. Stage 1: 1 + 1 + 0 = 10: sum[1] = 0, c1 = 1.
Stage 2: 0 + 1 + 1 = 10: sum[2] = 0, c2 = 1. Stage 3: 1 + 0 + 1 = 10: sum[3] = 0, cout = 1.
Result: **1 0001 = 17** ✓
:::

:::note Example 9 (delay)
One full adder needs 6 ns to make its carry and 8 ns to make its sum. When is the result of a 4-bit ripple-carry adder ready?
The carry c2 is ready after 3 × 6 = 18 ns. Then sum[3] needs 8 ns more: **26 ns**. A 16-bit adder needs 15 × 6 + 8 = 98 ns.
:::

**With a generate loop** the adder can have any number of bits:

```
module ripple_adder_n #(parameter N = 8)
    (input [N-1:0] a, b, input cin, output [N-1:0] sum, output cout);
  wire [N:0] c;
  genvar i;
  assign c[0] = cin;
  generate
    for (i = 0; i < N; i = i + 1) begin : stage
      assign sum[i] = a[i] ^ b[i] ^ c[i];
      assign c[i+1] = (a[i] & b[i]) | (c[i] & (a[i] ^ b[i]));
    end
  endgenerate
  assign cout = c[N];
endmodule
```

## 5.10.1 Four-bit adder-subtractor

With M = 0 the circuit adds, with M = 1 it subtracts: each bit of b passes an XOR gate with M, and M is also the input carry.

```
module add_sub4 (input [3:0] a, b, input M,
                 output [3:0] s, output cout);
  wire [3:0] bx;
  xor X0 (bx[0], b[0], M);
  xor X1 (bx[1], b[1], M);
  xor X2 (bx[2], b[2], M);
  xor X3 (bx[3], b[3], M);
  ripple_adder4 U1 (.a(a), .b(bx), .cin(M), .sum(s), .cout(cout));
endmodule
```

## 5.10.2 Comparison of the styles

| Point | Data flow | Behavioral | Structural |
|---|---|---|---|
| Describes | Boolean equations | Behaviour, algorithm | Components and connections |
| Main words | `assign` | `always`, `initial`, `if`, `case` | Gate and module names |
| Execution | Concurrent | Sequential inside a block | Concurrent |
| Output type | wire | reg | wire |
| Must be known | Equations | Function only | Logic diagram |
| Typical use | Small combinational circuits | Sequential and complex circuits | Joining of tested modules |

# 5.11 Practice (with answers)

:::panel
1. Which type has a signal that is assigned in an `always` block? (**reg**)
2. Which assignment is used for flip-flops? (**non-blocking, <=**)
3. x = 0, y = 1. What are x and y after `x <= y; y <= x;`? (**x = 1, y = 0**)
4. How many times does `for (i = 1; i < 10; i = i + 2)` run? (**5**: i = 1, 3, 5, 7, 9)
5. Y = 1 is needed for S = 101 in mux8x1. Which input must be 1? (**I[5]**)
6. Which values does casex treat as don't care? (**x and z**)
7. What is the first port of a built-in gate? (**the output**)
8. How many half adders are used in ripple_adder4? (**8**)
9. A BCD counter shows 9. What does it show after 3 more pulses? (**2**)
10. Write the port connection by name for port clk and signal ck. (**.clk(ck)**)
:::

# 5.12 Quick Revision

:::panel
**Behavioral:** `always @(list)` with sequential statements; left side is `reg`; `initial` runs once.
**Blocking =** one after the other (combinational). **Non-blocking <=** all together (sequential).
**if:** priority. **case:** compares one expression. **casez:** z is don't care, **casex:** x and z.
**Loops:** for, while, repeat, forever.
**Missing else or default** in a combinational block makes an unwanted latch.
**Structural:** gates and modules with connections; output first; by position or by name.
**Ripple-carry adder:** 2 half adders + OR = full adder; 4 full adders in a chain = 4-bit adder.
:::

# 5.13 Important Exam Questions

:::panel
1. Write the highlights of behavioral description. Explain its structure with an example.
2. Compare blocking and non-blocking assignments with an example.
3. Explain the if, else-if and case statements with syntax and examples. What are casex and casez?
4. Explain the loop statements of Verilog with examples.
5. Write a behavioral description of a 2:1 multiplexer with if-else and with case.
6. Write behavioral descriptions of 4:1 and 8:1 multiplexers.
7. Write a behavioral description of a D latch, a D flip-flop and a JK flip-flop.
8. Write Verilog programs for a 4-bit up/down counter and a BCD counter.
9. Write a Verilog program for a 4-bit ALU with eight operations.
10. Write the highlights of structural description. Explain its organization and the built-in gates.
11. Write a structural description of a full adder with two half adders and of a 4-bit ripple carry adder.
12. Compare data flow, behavioral and structural descriptions.
13. Write a Verilog program that turns a stepper motor in both directions.
:::

---
code: BDS402
subject: Computer Networks and Security
scheme: VTU 2022 Scheme
module: 2
title: The Data Link Layer and Medium Access Control
syllabus: The Data Link Layer: design issues of DLL, error detection and correction, elementary data link protocols, sliding window protocols. The medium access control sublayer: the channel allocation problem, multiple access protocols.
---

# 2.1 Data Link Layer Design Issues

The data link layer achieves reliable, efficient communication of whole units of information, the **frames**, between two **adjacent** machines (connected by a channel that acts like a wire: the bits arrive in the order in which they are sent). Its functions:

1. provide a well-defined **service interface** to the network layer;
2. deal with **transmission errors**;
3. regulate the **flow of data**, so that fast senders do not swamp slow receivers.

:::fig Relationship between packets and frames
type: draw
size: 460 111
text 110 99 "sending machine" center bold size=7.4
text 350 99 "receiving machine" center bold size=7.4
poly 65 71.6 155 71.6 155 91.6 65 91.6 thin fill=blue
text 110 79 "packet" center bold size=7.2
poly 35 23.6 71 23.6 71 43.6 35 43.6 thin fill=pink
text 53 31.2 "header" center bold size=6.8
poly 71 23.6 149 23.6 149 43.6 71 43.6 thin fill=blue
text 110 31.2 "payload field" center bold size=6.8
poly 149 23.6 185 23.6 185 43.6 149 43.6 thin fill=pink
text 167 31.2 "trailer" center bold size=6.8
poly 305 71.6 395 71.6 395 91.6 305 91.6 thin fill=green
text 350 79 "packet" center bold size=7.2
poly 275 23.6 311 23.6 311 43.6 275 43.6 thin fill=pink
text 293 31.2 "header" center bold size=6.8
poly 311 23.6 389 23.6 389 43.6 311 43.6 thin fill=green
text 350 31.2 "payload field" center bold size=6.8
poly 389 23.6 425 23.6 425 43.6 389 43.6 thin fill=pink
text 407 31.2 "trailer" center bold size=6.8
arrow 110 71.1 110 44.1 navy
arrow 350 44.1 350 71.1 navy
arrow 186 33.6 274 33.6 navy
text 230 38 "frame" center size=6.8
text 230 79 "network layer" center italic size=6.8
text 230 7 "the data link layer puts each packet into a frame" center italic size=6.8
:::

## 2.1.1 Services provided to the network layer

| Service | How it works | Used for |
|---|---|---|
| **Unacknowledged connectionless** | Independent frames, no acknowledgement; a lost frame is not recovered here | Lines with a low error rate (Ethernet), voice |
| **Acknowledged connectionless** | Each frame is acknowledged separately; it is sent again if the ack does not arrive in time | Unreliable channels (Wi-Fi) |
| **Acknowledged connection-oriented** | A connection is set up; frames are numbered; each frame arrives **exactly once** and in the right order | Long, unreliable links (satellite) |

The acknowledged connection-oriented service has **three phases**: the connection is established (variables and counters are initialized), the frames are sent, and the connection is released.

## 2.1.2 Framing

The physical layer accepts a raw bit stream. The data link layer breaks it up into frames and adds a checksum to each. There are four methods to mark the start and the end of a frame.

**(1) Byte count.** A field in the header gives the number of bytes in the frame. Problem: if the count is changed by an error, the receiver gets **out of step** and cannot find the start of the next frame. This method is rarely used alone.

:::fig Framing with a byte count
type: draw
size: 460 113.4
text 230 101.4 "(a) without errors" center bold size=7
poly 65.5 61 86.5 61 86.5 79 65.5 79 thin fill=cream
text 76 67.4 "5" center bold size=7.2
poly 86.5 61 107.5 61 107.5 79 86.5 79 thin fill=blue
text 97 67.4 "A" center size=7.2
poly 107.5 61 128.5 61 128.5 79 107.5 79 thin fill=blue
text 118 67.4 "B" center size=7.2
poly 128.5 61 149.5 61 149.5 79 128.5 79 thin fill=blue
text 139 67.4 "C" center size=7.2
poly 149.5 61 170.5 61 170.5 79 149.5 79 thin fill=blue
text 160 67.4 "D" center size=7.2
poly 170.5 61 191.5 61 191.5 79 170.5 79 thin fill=cream
text 181 67.4 "3" center bold size=7.2
poly 191.5 61 212.5 61 212.5 79 191.5 79 thin fill=blue
text 202 67.4 "X" center size=7.2
poly 212.5 61 233.5 61 233.5 79 212.5 79 thin fill=blue
text 223 67.4 "Y" center size=7.2
poly 233.5 61 254.5 61 254.5 79 233.5 79 thin fill=cream
text 244 67.4 "6" center bold size=7.2
poly 254.5 61 275.5 61 275.5 79 254.5 79 thin fill=blue
text 265 67.4 "H" center size=7.2
poly 275.5 61 296.5 61 296.5 79 275.5 79 thin fill=blue
text 286 67.4 "E" center size=7.2
poly 296.5 61 317.5 61 317.5 79 296.5 79 thin fill=blue
text 307 67.4 "L" center size=7.2
poly 317.5 61 338.5 61 338.5 79 317.5 79 thin fill=blue
text 328 67.4 "L" center size=7.2
poly 338.5 61 359.5 61 359.5 79 338.5 79 thin fill=blue
text 349 67.4 "O" center size=7.2
line 67.5 82 168.5 82 navy
text 118 85.4 "frame 1 (5 bytes)" center size=6.4
line 172.5 82 231.5 82 navy
text 202 85.4 "frame 2 (3)" center size=6.4
line 235.5 82 357.5 82 navy
text 296.5 85.4 "frame 3 (6 bytes)" center size=6.4
text 230 47.4 "(b) with one error: the count 5 has become 7" center bold size=7
poly 65.5 7 86.5 7 86.5 25 65.5 25 thin fill=pink
text 76 13.4 "7" center bold size=7.2
poly 86.5 7 107.5 7 107.5 25 86.5 25 thin fill=blue
text 97 13.4 "A" center size=7.2
poly 107.5 7 128.5 7 128.5 25 107.5 25 thin fill=blue
text 118 13.4 "B" center size=7.2
poly 128.5 7 149.5 7 149.5 25 128.5 25 thin fill=blue
text 139 13.4 "C" center size=7.2
poly 149.5 7 170.5 7 170.5 25 149.5 25 thin fill=blue
text 160 13.4 "D" center size=7.2
poly 170.5 7 191.5 7 191.5 25 170.5 25 thin fill=cream
text 181 13.4 "3" center bold size=7.2
poly 191.5 7 212.5 7 212.5 25 191.5 25 thin fill=blue
text 202 13.4 "X" center size=7.2
poly 212.5 7 233.5 7 233.5 25 212.5 25 thin fill=blue
text 223 13.4 "Y" center size=7.2
poly 233.5 7 254.5 7 254.5 25 233.5 25 thin fill=cream
text 244 13.4 "6" center bold size=7.2
poly 254.5 7 275.5 7 275.5 25 254.5 25 thin fill=blue
text 265 13.4 "H" center size=7.2
poly 275.5 7 296.5 7 296.5 25 275.5 25 thin fill=blue
text 286 13.4 "E" center size=7.2
poly 296.5 7 317.5 7 317.5 25 296.5 25 thin fill=blue
text 307 13.4 "L" center size=7.2
poly 317.5 7 338.5 7 338.5 25 317.5 25 thin fill=blue
text 328 13.4 "L" center size=7.2
poly 338.5 7 359.5 7 359.5 25 338.5 25 thin fill=blue
text 349 13.4 "O" center size=7.2
line 67.5 28 210.5 28 red
text 139 31.4 "frame 1 (wrong: 7 bytes)" center size=6.4
line 214.5 28 357.5 28 red
text 286 31.4 "Y is taken for a count: out of step" center size=6.4
:::

**(2) Flag bytes with byte stuffing.** Each frame starts and ends with a special byte, the **FLAG**. If the flag occurs in the data, the sender inserts an escape byte **ESC** before it; an ESC in the data is also preceded by an ESC. The receiver removes them (**byte destuffing**). It is used in PPP.

| Original data | After stuffing |
|---|---|
| A FLAG B | A ESC FLAG B |
| A ESC B | A ESC ESC B |
| A ESC FLAG B | A ESC ESC ESC FLAG B |
| A ESC ESC B | A ESC ESC ESC ESC B |

**(3) Flag bits with bit stuffing.** Each frame begins and ends with the pattern **01111110** (0x7E). Whenever the sender finds **five consecutive 1s** in the data, it stuffs a 0 bit. When the receiver sees five 1s followed by a 0, it deletes the 0. Used in HDLC and USB.

:::fig Bit stuffing: a 0 is inserted after five consecutive 1 bits
type: draw
size: 460 92.4
text 230 80.4 "(a) original data (16 bits)" center bold size=6.8
poly 110.5 59 125.5 59 125.5 75 110.5 75 thin fill=blue
text 118 64.5 "0" center size=7
poly 125.5 59 140.5 59 140.5 75 125.5 75 thin fill=blue
text 133 64.5 "1" center size=7
poly 140.5 59 155.5 59 155.5 75 140.5 75 thin fill=blue
text 148 64.5 "1" center size=7
poly 155.5 59 170.5 59 170.5 75 155.5 75 thin fill=blue
text 163 64.5 "1" center size=7
poly 170.5 59 185.5 59 185.5 75 170.5 75 thin fill=blue
text 178 64.5 "1" center size=7
poly 185.5 59 200.5 59 200.5 75 185.5 75 thin fill=blue
text 193 64.5 "1" center size=7
poly 200.5 59 215.5 59 215.5 75 200.5 75 thin fill=blue
text 208 64.5 "1" center size=7
poly 215.5 59 230.5 59 230.5 75 215.5 75 thin fill=blue
text 223 64.5 "0" center size=7
poly 230.5 59 245.5 59 245.5 75 230.5 75 thin fill=blue
text 238 64.5 "1" center size=7
poly 245.5 59 260.5 59 260.5 75 245.5 75 thin fill=blue
text 253 64.5 "1" center size=7
poly 260.5 59 275.5 59 275.5 75 260.5 75 thin fill=blue
text 268 64.5 "1" center size=7
poly 275.5 59 290.5 59 290.5 75 275.5 75 thin fill=blue
text 283 64.5 "1" center size=7
poly 290.5 59 305.5 59 305.5 75 290.5 75 thin fill=blue
text 298 64.5 "1" center size=7
poly 305.5 59 320.5 59 320.5 75 305.5 75 thin fill=blue
text 313 64.5 "0" center size=7
poly 320.5 59 335.5 59 335.5 75 320.5 75 thin fill=blue
text 328 64.5 "1" center size=7
poly 335.5 59 350.5 59 350.5 75 335.5 75 thin fill=blue
text 343 64.5 "0" center size=7
text 230 42.4 "(b) after bit stuffing (18 bits)" center bold size=6.8
poly 95.5 21 110.5 21 110.5 37 95.5 37 thin fill=blue
text 103 26.5 "0" center size=7
poly 110.5 21 125.5 21 125.5 37 110.5 37 thin fill=blue
text 118 26.5 "1" center size=7
poly 125.5 21 140.5 21 140.5 37 125.5 37 thin fill=blue
text 133 26.5 "1" center size=7
poly 140.5 21 155.5 21 155.5 37 140.5 37 thin fill=blue
text 148 26.5 "1" center size=7
poly 155.5 21 170.5 21 170.5 37 155.5 37 thin fill=blue
text 163 26.5 "1" center size=7
poly 170.5 21 185.5 21 185.5 37 170.5 37 thin fill=blue
text 178 26.5 "1" center size=7
poly 185.5 21 200.5 21 200.5 37 185.5 37 thin fill=pink
text 193 26.5 "0" center bold size=7
poly 200.5 21 215.5 21 215.5 37 200.5 37 thin fill=blue
text 208 26.5 "1" center size=7
poly 215.5 21 230.5 21 230.5 37 215.5 37 thin fill=blue
text 223 26.5 "0" center size=7
poly 230.5 21 245.5 21 245.5 37 230.5 37 thin fill=blue
text 238 26.5 "1" center size=7
poly 245.5 21 260.5 21 260.5 37 245.5 37 thin fill=blue
text 253 26.5 "1" center size=7
poly 260.5 21 275.5 21 275.5 37 260.5 37 thin fill=blue
text 268 26.5 "1" center size=7
poly 275.5 21 290.5 21 290.5 37 275.5 37 thin fill=blue
text 283 26.5 "1" center size=7
poly 290.5 21 305.5 21 305.5 37 290.5 37 thin fill=blue
text 298 26.5 "1" center size=7
poly 305.5 21 320.5 21 320.5 37 305.5 37 thin fill=pink
text 313 26.5 "0" center bold size=7
poly 320.5 21 335.5 21 335.5 37 320.5 37 thin fill=blue
text 328 26.5 "0" center size=7
poly 335.5 21 350.5 21 350.5 37 335.5 37 thin fill=blue
text 343 26.5 "1" center size=7
poly 350.5 21 365.5 21 365.5 37 350.5 37 thin fill=blue
text 358 26.5 "0" center size=7
arrow 193 7 193 20 red
arrow 313 7 313 20 red
text 395 26.4 "pink: stuffed 0" left size=6.6
:::

**(4) Physical layer coding violations.** Some signals never occur in regular data, because the line code has redundancy (for example 4 data bits are sent as 5 signal bits). These reserved signals mark the start and the end of frames; no stuffing is needed.

Many protocols use a combination. Ethernet and 802.11 start with a **preamble** and then have a length field.

:::note Example 1 (stuffing by hand)
(a) Stuff the bits 01111110111111110. (b) The receiver gets 0111110111110011 between the flags. Remove the stuffed bits.
(a) A 0 is inserted after each run of five 1s: 0 11111 [0] 1 0 11111 [0] 111 0 = **0111110101111101110**.
(b) 0 11111 [0] 11111 [0] 011 → **01111111111011**.
:::

**Python program: byte count, byte stuffing and bit stuffing**

```
FLAG, ESC = "F", "E"                       # printable symbols for the two bytes

def count_frames(chunks):                  # character (byte) count
    return "".join(str(len(c) + 1) + c for c in chunks)

def byte_stuff(data):                      # flag bytes with byte stuffing
    body = "".join(ESC + c if c in (FLAG, ESC) else c for c in data)
    return FLAG + body + FLAG

def byte_unstuff(frame):
    out, i, body = "", 0, frame[1:-1]
    while i < len(body):
        if body[i] == ESC: i += 1          # skip the escape, keep the next byte
        out += body[i]; i += 1
    return out

def bit_stuff(bits):                       # a 0 after five consecutive 1s
    out, ones = "", 0
    for b in bits:
        out += b
        ones = ones + 1 if b == "1" else 0
        if ones == 5: out += "0"; ones = 0
    return "01111110" + out + "01111110"

def bit_unstuff(frame):
    out, ones, skip = "", 0, False
    for b in frame[8:-8]:
        if skip: skip = False; ones = 0; continue
        out += b
        ones = ones + 1 if b == "1" else 0
        if ones == 5: skip = True
    return out

print("count  :", count_frames(["ABCD", "XY", "HELLO"]))
data = "AFBEC"
frame = byte_stuff(data)
print("bytes  :", data, "->", frame, "->", byte_unstuff(frame))
bits = "0111111011111010"
frame = bit_stuff(bits)
print("bits   :", bits, "->", frame)
print("back   :", bit_unstuff(frame), bit_unstuff(frame) == bits)
```

**Output:**

```
count  : 5ABCD3XY6HELLO
bytes  : AFBEC -> FAEFBEECF -> AFBEC
bits   : 0111111011111010 -> 0111111001111101011111001001111110
back   : 0111111011111010 True
```

## 2.1.3 Error control and flow control

- **Error control** makes sure that all the frames are delivered to the network layer of the destination **exactly once** and in the proper order. The tools are **acknowledgements** (positive or negative), **timers** (a lost frame or a lost ack must not block the sender for ever) and **sequence numbers** (to recognize duplicates).
- **Flow control** prevents a fast sender from drowning a slow receiver. In **feedback-based** flow control the receiver gives the sender permission to send more data. In **rate-based** flow control the protocol limits the rate without feedback (used in the transport layer).

# 2.2 Error Detection and Correction

There are two strategies. Both add redundant information to the data:

- **Error-correcting codes** (forward error correction, **FEC**): enough redundancy to deduce what the data must have been. Used on noisy channels such as wireless links.
- **Error-detecting codes:** enough redundancy to notice an error, and then ask for a retransmission. Used on reliable channels such as fibre.

Errors may be **single-bit** errors or come in **bursts**. In an **erasure** channel the position of the lost bits is known.

A frame has m data bits and r check bits. The n = m + r bits form an n-bit **code word**, and the code is described as an **(n, m) code**. The **code rate** is m/n.

## 2.2.1 Hamming distance

The number of bit positions in which two code words differ is the **Hamming distance**. It is found by an XOR of the two words and a count of the 1s. The distance of a complete code is the smallest distance between any two code words.

:::panel
To **detect d errors** a code needs the distance **d + 1**.
To **correct d errors** a code needs the distance **2d + 1**.
:::

:::note Example 2 (distance of a code)
A code has the four words 000000, 000111, 111000 and 111111. How many errors can it detect and correct? The word 000101 arrives. What was sent?
The smallest distance is **3** (000000 and 000111). It can detect **2** errors or correct **1** error. 000101 has the distance 1 from 000111 and at least 2 from the others, so **000111** was sent (if there was only one error).
:::

## 2.2.2 Error-correcting codes

**Hamming codes** correct single errors with the minimum number of check bits:

**m + r + 1 ≤ 2^{r}**

The bits are numbered from 1. The positions that are powers of 2 (1, 2, 4, 8, ...) are **check bits**; the rest are the data bits. Each check bit makes the parity of a group of bits even. The bit k is checked by the check bits whose numbers add up to k: 11 = 1 + 2 + 8.

- P1 checks 1, 3, 5, 7, 9, 11; P2 checks 2, 3, 6, 7, 10, 11;
- P4 checks 4, 5, 6, 7; P8 checks 8, 9, 10, 11.

The receiver computes the checks again. The set of the results is the **error syndrome**. If it is zero, the word is accepted; otherwise it gives the **position** of the wrong bit, which is inverted.

:::note Example 3 (Hamming code)
Encode 1011001 with even parity. Bit 9 is changed on the way. Show how it is corrected.
Data in positions 3, 5, 6, 7, 9, 10, 11 = 1, 0, 1, 1, 0, 0, 1.
P1 = parity of (1, 0, 1, 0, 1) = 1. P2 = (1, 1, 1, 0, 1) = 0. P4 = (0, 1, 1) = 0. P8 = (0, 0, 1) = 1. Code word: **10100111001**.
The word 10100111101 arrives. Checks: P1 group has five 1s: fails. P2 group: four 1s: correct. P4 group: two 1s: correct. P8 group: three 1s: fails. Syndrome = 1 + 8 = **9**. Invert bit 9; the data are 1011001 again.
:::

:::fig Hamming code of the data 1011001: the failed checks give the position of the error
type: draw
size: 460 99.6
poly 45 77.6 79 77.6 79 93.6 45 93.6 thin fill=grey
text 62 83.2 "1" center size=6.8
poly 45 58.6 79 58.6 79 76.6 45 76.6 thin fill=cream
text 62 64.9 "1" center bold size=7.6
poly 45 18.6 79 18.6 79 36.6 45 36.6 thin fill=cream
text 62 24.9 "1" center bold size=7.6
text 62 49 "P1" center italic size=6.2
poly 79 77.6 113 77.6 113 93.6 79 93.6 thin fill=grey
text 96 83.2 "2" center size=6.8
poly 79 58.6 113 58.6 113 76.6 79 76.6 thin fill=cream
text 96 64.9 "0" center bold size=7.6
poly 79 18.6 113 18.6 113 36.6 79 36.6 thin fill=cream
text 96 24.9 "0" center bold size=7.6
text 96 49 "P2" center italic size=6.2
poly 113 77.6 147 77.6 147 93.6 113 93.6 thin fill=grey
text 130 83.2 "3" center size=6.8
poly 113 58.6 147 58.6 147 76.6 113 76.6 thin fill=blue
text 130 64.9 "1" center bold size=7.6
poly 113 18.6 147 18.6 147 36.6 113 36.6 thin fill=blue
text 130 24.9 "1" center bold size=7.6
text 130 49 "data" center italic size=6.2
poly 147 77.6 181 77.6 181 93.6 147 93.6 thin fill=grey
text 164 83.2 "4" center size=6.8
poly 147 58.6 181 58.6 181 76.6 147 76.6 thin fill=cream
text 164 64.9 "0" center bold size=7.6
poly 147 18.6 181 18.6 181 36.6 147 36.6 thin fill=cream
text 164 24.9 "0" center bold size=7.6
text 164 49 "P4" center italic size=6.2
poly 181 77.6 215 77.6 215 93.6 181 93.6 thin fill=grey
text 198 83.2 "5" center size=6.8
poly 181 58.6 215 58.6 215 76.6 181 76.6 thin fill=blue
text 198 64.9 "0" center bold size=7.6
poly 181 18.6 215 18.6 215 36.6 181 36.6 thin fill=blue
text 198 24.9 "0" center bold size=7.6
text 198 49 "data" center italic size=6.2
poly 215 77.6 249 77.6 249 93.6 215 93.6 thin fill=grey
text 232 83.2 "6" center size=6.8
poly 215 58.6 249 58.6 249 76.6 215 76.6 thin fill=blue
text 232 64.9 "1" center bold size=7.6
poly 215 18.6 249 18.6 249 36.6 215 36.6 thin fill=blue
text 232 24.9 "1" center bold size=7.6
text 232 49 "data" center italic size=6.2
poly 249 77.6 283 77.6 283 93.6 249 93.6 thin fill=grey
text 266 83.2 "7" center size=6.8
poly 249 58.6 283 58.6 283 76.6 249 76.6 thin fill=blue
text 266 64.9 "1" center bold size=7.6
poly 249 18.6 283 18.6 283 36.6 249 36.6 thin fill=blue
text 266 24.9 "1" center bold size=7.6
text 266 49 "data" center italic size=6.2
poly 283 77.6 317 77.6 317 93.6 283 93.6 thin fill=grey
text 300 83.2 "8" center size=6.8
poly 283 58.6 317 58.6 317 76.6 283 76.6 thin fill=cream
text 300 64.9 "1" center bold size=7.6
poly 283 18.6 317 18.6 317 36.6 283 36.6 thin fill=cream
text 300 24.9 "1" center bold size=7.6
text 300 49 "P8" center italic size=6.2
poly 317 77.6 351 77.6 351 93.6 317 93.6 thin fill=grey
text 334 83.2 "9" center size=6.8
poly 317 58.6 351 58.6 351 76.6 317 76.6 thin fill=blue
text 334 64.9 "0" center bold size=7.6
poly 317 18.6 351 18.6 351 36.6 317 36.6 thin fill=pink
text 334 24.9 "1" center bold size=7.6
text 334 49 "data" center italic size=6.2
poly 351 77.6 385 77.6 385 93.6 351 93.6 thin fill=grey
text 368 83.2 "10" center size=6.8
poly 351 58.6 385 58.6 385 76.6 351 76.6 thin fill=blue
text 368 64.9 "0" center bold size=7.6
poly 351 18.6 385 18.6 385 36.6 351 36.6 thin fill=blue
text 368 24.9 "0" center bold size=7.6
text 368 49 "data" center italic size=6.2
poly 385 77.6 419 77.6 419 93.6 385 93.6 thin fill=grey
text 402 83.2 "11" center size=6.8
poly 385 58.6 419 58.6 419 76.6 385 76.6 thin fill=blue
text 402 64.9 "1" center bold size=7.6
poly 385 18.6 419 18.6 419 36.6 385 36.6 thin fill=blue
text 402 24.9 "1" center bold size=7.6
text 402 49 "data" center italic size=6.2
text 40 83 "position" right size=6.4
text 40 65 "sent" right size=6.4
text 40 25 "received" right size=6.4
text 334 7 "error" center bold size=6.8
text 200 7 "failed checks: P1 and P8, so 1 + 8 = 9" center italic size=6.8
:::

:::note Example 4 (number of check bits)
How many check bits are needed for 16 data bits?
r = 4: 16 + 4 + 1 = 21 > 16, not enough. r = 5: 16 + 5 + 1 = 22 ≤ 32. So **5 check bits**; the code rate is 16/21 = 76%.
:::

**Python program: Hamming code**

```
def encode(data):                          # even parity, positions from 1
    r = 0
    while 2 ** r < len(data) + r + 1: r += 1
    n, code, bits = len(data) + r, {}, iter(data)
    for i in range(1, n + 1):
        code[i] = 0 if i & (i - 1) == 0 else int(next(bits))
    for k in range(r):
        p = 2 ** k
        code[p] = sum(code[i] for i in range(1, n + 1) if i & p) % 2
    return "".join(str(code[i]) for i in range(1, n + 1))

def correct(word):
    bad, w = 0, [0] + list(map(int, word))
    for i, b in enumerate(w):
        if b: bad ^= i                     # XOR of the positions that hold a 1
    if bad: w[bad] ^= 1
    data = "".join(str(w[i]) for i in range(1, len(w)) if i & (i - 1))
    return bad, data

data = "1011001"
word = encode(data)
print("data", data, "-> code word", word)
received = word[:8] + ("0" if word[8] == "1" else "1") + word[9:]
position, fixed = correct(received)
print("received", received, "-> error at position", position, "-> data", fixed)
```

**Output:**

```
data 1011001 -> code word 10100111001
received 10100111101 -> error at position 9 -> data 1011001
```

Other error-correcting codes:

- **Binary convolutional codes:** the output depends on the current and on previous input bits (the constraint length). They are decoded with the **Viterbi algorithm**; used in GSM and 802.11.
- **Reed-Solomon codes:** work on symbols of m bits, based on the fact that a polynomial of degree n is determined by n + 1 points. Good against bursts; used in CDs, DVDs, DSL and satellite links.
- **LDPC codes** (low-density parity check): each output bit is formed from only a few input bits. Used in 10-Gbps Ethernet and digital television.

## 2.2.3 Error-detecting codes

**(1) Parity.** One parity bit is added so that the number of 1s is even (or odd). It detects single errors (distance 2). A burst is detected with the probability of only 0.5. With **interleaving** the block is treated as a matrix of n columns; a parity bit is computed for each column, and the matrix is sent row by row. Then any burst of up to n bits is detected.

**(2) Checksum.** The data are added up as words, and the sum (or its complement) is sent at the end. The **Internet checksum** uses 16-bit words in **one's complement arithmetic**: a carry out of the top is added to the lowest bit.

:::note Example 5 (Internet checksum)
Find the checksum of the words E34F, 8B12 and 4C27 (hexadecimal).
E34F + 8B12 = 16E61; add the carry: 6E61 + 1 = 6E62. 6E62 + 4C27 = BA89. Complement: **4576**.
Check at the receiver: BA89 + 4576 = FFFF, so no error is detected.
:::

**(3) Cyclic redundancy check (CRC)** or polynomial code. A bit string is treated as a polynomial with the coefficients 0 and 1: 10011 is x^{4} + x + 1. Arithmetic is done **modulo 2**: addition and subtraction are both the XOR operation. Sender and receiver agree on a **generator polynomial G(x)** of degree r. Its first and last bits must be 1.

**Algorithm:**

1. Append r zero bits to the data M(x): this gives x^{r}M(x).
2. Divide this bit string by G(x), modulo 2.
3. Subtract the **remainder** (modulo 2). The result is the frame T(x) to be sent. It is divisible by G(x).

The receiver divides the frame by G(x). If the remainder is not 0, there was an error.

:::note Example 6 (CRC by long division)
Data 101101, generator G(x) = x^{4} + x + 1. Find the frame.
:::

```
            101010      quotient
10011 ) 1011010000      data and 4 zero bits
        10011
         01011
         00000
          10110
          10011
           01010
           00000
            10100
            10011
             01110
             00000
              1110      remainder
```

The remainder is **1110**, so the frame is **1011011110**.

**What does a CRC detect?** An error E(x) is missed only if it is divisible by G(x).

- All single-bit errors, if G(x) has two or more terms.
- All double errors, if G(x) does not divide x^{k} + 1 for any k up to the frame length.
- All errors with an **odd number** of bits, if x + 1 is a factor of G(x).
- All **bursts of length ≤ r**. A burst of length r + 1 is missed with the probability 1/2^{r−1}, and longer bursts with 1/2^{r}.

| Name | Generator polynomial | Use |
|---|---|---|
| **CRC-12** | x^{12} + x^{11} + x^{3} + x^{2} + x + 1 | 6-bit characters |
| **CRC-16** | x^{16} + x^{15} + x^{2} + 1 | USB, Modbus |
| **CRC-CCITT** | x^{16} + x^{12} + x^{5} + 1 | HDLC, X.25, Bluetooth |
| **CRC-32** | degree 32 | Ethernet, 802.11 |

CRC is computed in hardware with a simple **shift register** and XOR gates.

**Python program: CRC-12, CRC-16 and CRC-CCITT on a set of characters**

```
def remainder(bits, generator):            # modulo 2 division
    work, g = list(map(int, bits)), list(map(int, generator))
    for i in range(len(work) - len(g) + 1):
        if work[i]:
            for j, b in enumerate(g): work[i + j] ^= b
    return "".join(map(str, work[-(len(g) - 1):]))

def bits_of(powers):                       # x^4 + x + 1 -> [4, 1, 0] -> 10011
    return "".join("1" if i in powers else "0" for i in range(max(powers), -1, -1))

def send(data, g): return data + remainder(data + "0" * (len(g) - 1), g)

g = bits_of([4, 1, 0])
frame = send("1101101011", g)
print("G =", g, " frame =", frame, " check =", remainder(frame, g))
bad = frame[:3] + ("0" if frame[3] == "1" else "1") + frame[4:]
print("one bit changed:", bad, " check =", remainder(bad, g))

STANDARD = {"CRC-12": [12, 11, 3, 2, 1, 0], "CRC-16": [16, 15, 2, 0],
            "CRC-CCITT": [16, 12, 5, 0]}
text = "VTU"
data = "".join(format(ord(c), "08b") for c in text)
for name, powers in STANDARD.items():
    g = bits_of(powers)
    frame = send(data, g)
    r = frame[len(data):]
    print(f"{name:10} remainder {r} = {int(r, 2):X} hex,",
          "accepted" if int(remainder(frame, g), 2) == 0 else "rejected")
```

**Output:**

```
G = 10011  frame = 11011010110001  check = 0000
one bit changed: 11001010110001  check = 0111
CRC-12     remainder 011001001010 = 64A hex, accepted
CRC-16     remainder 1111110111000000 = FDC0 hex, accepted
CRC-CCITT  remainder 0010010001000101 = 2445 hex, accepted
```

# 2.3 Elementary Data Link Protocols

**Assumptions:** the physical, data link and network layers are independent processes that exchange messages. Machine A wants to send a long stream of data to B, and A always has data ready. The machines do not crash.

A frame has the fields **kind** (data, ack, nak), **seq** (sequence number), **ack** (acknowledgement number) and **info** (one packet). The procedures used below: *from_network_layer, to_network_layer, to_physical_layer, from_physical_layer, wait_for_event, start_timer* and *stop_timer*.

## 2.3.1 A utopian simplex protocol

Data go in one direction only, the channel never makes errors, the network layers are always ready and the buffers are infinite. There are no sequence numbers and no acknowledgements.

```
sender:                                 receiver:
  loop                                    loop
    from_network_layer(buffer)              wait_for_event(frame_arrival)
    s.info = buffer                         from_physical_layer(r)
    to_physical_layer(s)                    to_network_layer(r.info)
```

It is unrealistic, because it does no flow control and no error correction.

## 2.3.2 A simplex stop-and-wait protocol for an error-free channel

Now the receiver has finite buffers and needs time. After passing a packet to its network layer, the receiver sends a small **dummy frame** (acknowledgement) back. The sender sends one frame and then **waits** for the acknowledgement. Protocols of this kind are called **stop-and-wait**. A half-duplex channel is sufficient.

## 2.3.3 A simplex stop-and-wait protocol for a noisy channel

Frames may now be damaged or lost. A **timer** alone is not enough: if the **ack** is lost, the sender times out and sends the frame again, and the receiver would pass the same packet twice to its network layer. So each frame gets a **sequence number**. Because the only doubt is between a frame and its direct successor, a **1-bit** number (0 or 1) is sufficient.

Protocols in which the sender waits for a positive acknowledgement before it goes on are called **ARQ (automatic repeat request)** or **PAR (positive acknowledgement with retransmission)**.

```
sender:                                   receiver:
  next = 0                                  expected = 0
  from_network_layer(buffer)                loop
  loop                                        wait_for_event(event)
    s.info = buffer; s.seq = next             if event == frame_arrival
    to_physical_layer(s)                        from_physical_layer(r)
    start_timer(s.seq)                          if r.seq == expected
    wait_for_event(event)                         to_network_layer(r.info)
    if event == frame_arrival                     expected = 1 - expected
      from_physical_layer(a)                    a.ack = 1 - expected
      if a.ack == next                          to_physical_layer(a)
        stop_timer(a.ack)
        from_network_layer(buffer)
        next = 1 - next
```

If the timeout or a damaged ack occurs, the sender goes round the loop and sends the **same** buffer again.

:::fig Stop-and-wait with sequence numbers and a timer
type: draw
size: 460 211.6
poly 11 190.6 57 190.6 57 205.6 11 205.6 thin fill=blue
text 34 195.8 "sender" center bold size=6.4
line 34 190.6 34 18.6 thin
poly 107 190.6 153 190.6 153 205.6 107 205.6 thin fill=green
text 130 195.8 "receiver" center bold size=6.4
line 130 190.6 130 18.6 thin
text 82 7 "(a) normal" center bold size=7
arrow 34 180.6 130 168.6 navy
text 82 179 "frame 0" center size=6.4
arrow 130 160.6 34 148.6 red
text 82 159 "ack 0" center size=6.4
arrow 34 140.6 130 128.6 navy
text 82 139 "frame 1" center size=6.4
arrow 130 120.6 34 108.6 red
text 82 119 "ack 1" center size=6.4
arrow 34 100.6 130 88.6 navy
text 82 99 "frame 0" center size=6.4
arrow 130 80.6 34 68.6 red
text 82 79 "ack 0" center size=6.4
poly 163 190.6 209 190.6 209 205.6 163 205.6 thin fill=blue
text 186 195.8 "sender" center bold size=6.4
line 186 190.6 186 18.6 thin
poly 259 190.6 305 190.6 305 205.6 259 205.6 thin fill=green
text 282 195.8 "receiver" center bold size=6.4
line 282 190.6 282 18.6 thin
text 234 7 "(b) frame lost" center bold size=7
arrow 186 180.6 242 173.6 navy
text 220 183 "frame 0" center size=6.4
line 244 168.6 252 176.6 red
line 244 176.6 252 168.6 red
arrow 186 120.6 282 108.6 navy
text 234 119 "frame 0 again" center size=6.4
arrow 282 100.6 186 88.6 red
text 234 99 "ack 0" center size=6.4
arrow 186 80.6 282 68.6 navy
text 234 79 "frame 1" center size=6.4
arrow 282 60.6 186 48.6 red
text 234 59 "ack 1" center size=6.4
poly 315 190.6 361 190.6 361 205.6 315 205.6 thin fill=blue
text 338 195.8 "sender" center bold size=6.4
line 338 190.6 338 18.6 thin
poly 411 190.6 457 190.6 457 205.6 411 205.6 thin fill=green
text 434 195.8 "receiver" center bold size=6.4
line 434 190.6 434 18.6 thin
text 386 7 "(c) ack lost" center bold size=7
arrow 338 180.6 434 168.6 navy
text 386 179 "frame 0" center size=6.4
arrow 434 160.6 382 153.6 red
text 404 163 "ack 0" center size=6.4
line 372 148.6 380 156.6 red
line 372 156.6 380 148.6 red
arrow 338 120.6 434 108.6 navy
text 386 119 "frame 0 again" center size=6.4
arrow 434 96.6 338 84.6 red
text 386 95 "ack 0" center size=6.4
arrow 338 76.6 434 64.6 navy
text 386 75 "frame 1" center size=6.4
line 180 180.6 180 120.6 gold
text 176 150 "time-" right size=6.2
text 176 142 "out" right size=6.2
line 332 180.6 332 120.6 gold
text 328 150 "time-" right size=6.2
text 328 142 "out" right size=6.2
text 386 48 "second copy of frame 0:" center italic size=6
text 386 40 "it is discarded, but" center italic size=6
text 386 32 "acknowledged again" center italic size=6
:::

The timeout interval must be long enough for the frame to reach the receiver, to be processed, and for the ack to come back. If it is too short, unnecessary frames are sent.

# 2.4 Sliding Window Protocols

In practice data flow in **both** directions. The receiver waits until its network layer has a packet and attaches the acknowledgement to the outgoing data frame. This is **piggybacking**. It saves frames, headers and interrupts. If no packet comes within a short time (the **ack timer**), a separate ack is sent.

In a **sliding window protocol** each outbound frame has a sequence number from 0 to 2^{n} − 1 (an n-bit field).

- **Sending window:** the numbers of the frames that the sender may send, or has sent and that are not yet acknowledged. These frames must be kept in **buffers** for a retransmission.
- **Receiving window:** the numbers of the frames that the receiver may accept. A frame outside the window is discarded.

:::fig Sliding windows with 3-bit sequence numbers
type: draw
size: 460 130
text 210 118 "sender window (size 4)" center bold size=7
text 385 118 "receiver window (size 1)" center bold size=7
text 4 100 "start" left size=6.6
poly 141.5 94.6 158.5 94.6 158.5 110.6 141.5 110.6 thin fill=cream
text 150 100.1 "0" center bold size=7
poly 158.5 94.6 175.5 94.6 175.5 110.6 158.5 110.6 thin fill=cream
text 167 100.1 "1" center bold size=7
poly 175.5 94.6 192.5 94.6 192.5 110.6 175.5 110.6 thin fill=cream
text 184 100.1 "2" center bold size=7
poly 192.5 94.6 209.5 94.6 209.5 110.6 192.5 110.6 thin fill=cream
text 201 100.1 "3" center bold size=7
poly 209.5 94.6 226.5 94.6 226.5 110.6 209.5 110.6 thin fill=white
text 218 100.1 "4" center size=7
poly 226.5 94.6 243.5 94.6 243.5 110.6 226.5 110.6 thin fill=white
text 235 100.1 "5" center size=7
poly 243.5 94.6 260.5 94.6 260.5 110.6 243.5 110.6 thin fill=white
text 252 100.1 "6" center size=7
poly 260.5 94.6 277.5 94.6 277.5 110.6 260.5 110.6 thin fill=white
text 269 100.1 "7" center size=7
poly 316.5 94.6 333.5 94.6 333.5 110.6 316.5 110.6 thin fill=green
text 325 100.1 "0" center bold size=7
poly 333.5 94.6 350.5 94.6 350.5 110.6 333.5 110.6 thin fill=white
text 342 100.1 "1" center size=7
poly 350.5 94.6 367.5 94.6 367.5 110.6 350.5 110.6 thin fill=white
text 359 100.1 "2" center size=7
poly 367.5 94.6 384.5 94.6 384.5 110.6 367.5 110.6 thin fill=white
text 376 100.1 "3" center size=7
poly 384.5 94.6 401.5 94.6 401.5 110.6 384.5 110.6 thin fill=white
text 393 100.1 "4" center size=7
poly 401.5 94.6 418.5 94.6 418.5 110.6 401.5 110.6 thin fill=white
text 410 100.1 "5" center size=7
poly 418.5 94.6 435.5 94.6 435.5 110.6 418.5 110.6 thin fill=white
text 427 100.1 "6" center size=7
poly 435.5 94.6 452.5 94.6 452.5 110.6 435.5 110.6 thin fill=white
text 444 100.1 "7" center size=7
text 4 76 "frames 0, 1, 2 sent" left size=6.6
poly 141.5 70.6 158.5 70.6 158.5 86.6 141.5 86.6 thin fill=pink
text 150 76.1 "0" center bold size=7
poly 158.5 70.6 175.5 70.6 175.5 86.6 158.5 86.6 thin fill=pink
text 167 76.1 "1" center bold size=7
poly 175.5 70.6 192.5 70.6 192.5 86.6 175.5 86.6 thin fill=pink
text 184 76.1 "2" center bold size=7
poly 192.5 70.6 209.5 70.6 209.5 86.6 192.5 86.6 thin fill=cream
text 201 76.1 "3" center bold size=7
poly 209.5 70.6 226.5 70.6 226.5 86.6 209.5 86.6 thin fill=white
text 218 76.1 "4" center size=7
poly 226.5 70.6 243.5 70.6 243.5 86.6 226.5 86.6 thin fill=white
text 235 76.1 "5" center size=7
poly 243.5 70.6 260.5 70.6 260.5 86.6 243.5 86.6 thin fill=white
text 252 76.1 "6" center size=7
poly 260.5 70.6 277.5 70.6 277.5 86.6 260.5 86.6 thin fill=white
text 269 76.1 "7" center size=7
poly 316.5 70.6 333.5 70.6 333.5 86.6 316.5 86.6 thin fill=green
text 325 76.1 "0" center bold size=7
poly 333.5 70.6 350.5 70.6 350.5 86.6 333.5 86.6 thin fill=white
text 342 76.1 "1" center size=7
poly 350.5 70.6 367.5 70.6 367.5 86.6 350.5 86.6 thin fill=white
text 359 76.1 "2" center size=7
poly 367.5 70.6 384.5 70.6 384.5 86.6 367.5 86.6 thin fill=white
text 376 76.1 "3" center size=7
poly 384.5 70.6 401.5 70.6 401.5 86.6 384.5 86.6 thin fill=white
text 393 76.1 "4" center size=7
poly 401.5 70.6 418.5 70.6 418.5 86.6 401.5 86.6 thin fill=white
text 410 76.1 "5" center size=7
poly 418.5 70.6 435.5 70.6 435.5 86.6 418.5 86.6 thin fill=white
text 427 76.1 "6" center size=7
poly 435.5 70.6 452.5 70.6 452.5 86.6 435.5 86.6 thin fill=white
text 444 76.1 "7" center size=7
text 4 52 "frame 0 received, ack 0 sent" left size=6.6
poly 141.5 46.6 158.5 46.6 158.5 62.6 141.5 62.6 thin fill=pink
text 150 52.1 "0" center bold size=7
poly 158.5 46.6 175.5 46.6 175.5 62.6 158.5 62.6 thin fill=pink
text 167 52.1 "1" center bold size=7
poly 175.5 46.6 192.5 46.6 192.5 62.6 175.5 62.6 thin fill=pink
text 184 52.1 "2" center bold size=7
poly 192.5 46.6 209.5 46.6 209.5 62.6 192.5 62.6 thin fill=cream
text 201 52.1 "3" center bold size=7
poly 209.5 46.6 226.5 46.6 226.5 62.6 209.5 62.6 thin fill=white
text 218 52.1 "4" center size=7
poly 226.5 46.6 243.5 46.6 243.5 62.6 226.5 62.6 thin fill=white
text 235 52.1 "5" center size=7
poly 243.5 46.6 260.5 46.6 260.5 62.6 243.5 62.6 thin fill=white
text 252 52.1 "6" center size=7
poly 260.5 46.6 277.5 46.6 277.5 62.6 260.5 62.6 thin fill=white
text 269 52.1 "7" center size=7
poly 316.5 46.6 333.5 46.6 333.5 62.6 316.5 62.6 thin fill=white
text 325 52.1 "0" center size=7
poly 333.5 46.6 350.5 46.6 350.5 62.6 333.5 62.6 thin fill=green
text 342 52.1 "1" center bold size=7
poly 350.5 46.6 367.5 46.6 367.5 62.6 350.5 62.6 thin fill=white
text 359 52.1 "2" center size=7
poly 367.5 46.6 384.5 46.6 384.5 62.6 367.5 62.6 thin fill=white
text 376 52.1 "3" center size=7
poly 384.5 46.6 401.5 46.6 401.5 62.6 384.5 62.6 thin fill=white
text 393 52.1 "4" center size=7
poly 401.5 46.6 418.5 46.6 418.5 62.6 401.5 62.6 thin fill=white
text 410 52.1 "5" center size=7
poly 418.5 46.6 435.5 46.6 435.5 62.6 418.5 62.6 thin fill=white
text 427 52.1 "6" center size=7
poly 435.5 46.6 452.5 46.6 452.5 62.6 435.5 62.6 thin fill=white
text 444 52.1 "7" center size=7
text 4 28 "ack 0 received" left size=6.6
poly 141.5 22.6 158.5 22.6 158.5 38.6 141.5 38.6 thin fill=white
text 150 28.1 "0" center size=7
poly 158.5 22.6 175.5 22.6 175.5 38.6 158.5 38.6 thin fill=pink
text 167 28.1 "1" center bold size=7
poly 175.5 22.6 192.5 22.6 192.5 38.6 175.5 38.6 thin fill=pink
text 184 28.1 "2" center bold size=7
poly 192.5 22.6 209.5 22.6 209.5 38.6 192.5 38.6 thin fill=cream
text 201 28.1 "3" center bold size=7
poly 209.5 22.6 226.5 22.6 226.5 38.6 209.5 38.6 thin fill=cream
text 218 28.1 "4" center bold size=7
poly 226.5 22.6 243.5 22.6 243.5 38.6 226.5 38.6 thin fill=white
text 235 28.1 "5" center size=7
poly 243.5 22.6 260.5 22.6 260.5 38.6 243.5 38.6 thin fill=white
text 252 28.1 "6" center size=7
poly 260.5 22.6 277.5 22.6 277.5 38.6 260.5 38.6 thin fill=white
text 269 28.1 "7" center size=7
poly 316.5 22.6 333.5 22.6 333.5 38.6 316.5 38.6 thin fill=white
text 325 28.1 "0" center size=7
poly 333.5 22.6 350.5 22.6 350.5 38.6 333.5 38.6 thin fill=green
text 342 28.1 "1" center bold size=7
poly 350.5 22.6 367.5 22.6 367.5 38.6 350.5 38.6 thin fill=white
text 359 28.1 "2" center size=7
poly 367.5 22.6 384.5 22.6 384.5 38.6 367.5 38.6 thin fill=white
text 376 28.1 "3" center size=7
poly 384.5 22.6 401.5 22.6 401.5 38.6 384.5 38.6 thin fill=white
text 393 28.1 "4" center size=7
poly 401.5 22.6 418.5 22.6 418.5 38.6 401.5 38.6 thin fill=white
text 410 28.1 "5" center size=7
poly 418.5 22.6 435.5 22.6 435.5 38.6 418.5 38.6 thin fill=white
text 427 28.1 "6" center size=7
poly 435.5 22.6 452.5 22.6 452.5 38.6 435.5 38.6 thin fill=white
text 444 28.1 "7" center size=7
text 230 7 "pink: sent but not acknowledged; cream: may be sent; green: may be received" center italic size=6.6
:::

## 2.4.1 A one-bit sliding window protocol

Both windows have the size 1, so it is a stop-and-wait protocol in both directions. Each frame has the fields seq (0 or 1) and ack (the number of the last frame received without error). If both sides start at the same time, half of the frames can be duplicates, but the protocol is still correct.

## 2.4.2 Link utilization

Stop-and-wait is inefficient if the round-trip time is long. The **bandwidth-delay product BD** is the bandwidth × the one-way delay, divided by the frame size: the number of frames that fit in the channel in one direction. With a window of w frames:

:::panel
**Link utilization ≤ w/(1 + 2BD)**
Full utilization needs **w = 2BD + 1**.
:::

:::note Example 7 (window size)
A 2-Mbps link has a one-way delay of 20 ms. The frames have 2000 bits. (a) Find the utilization of stop-and-wait. (b) What window keeps the link busy? (c) How many bits has the sequence number for go-back-n and for selective repeat?
(a) BD = 2 × 10^{6} × 0.02/2000 = 20 frames. Utilization = 1/(1 + 40) = **2.4%**.
(b) w = 2 × 20 + 1 = **41 frames**.
(c) Go-back-n: w ≤ 2^{n} − 1, so **6 bits** (63 ≥ 41). Selective repeat: w ≤ 2^{n−1}, so **7 bits** (64 ≥ 41).
:::

Sending several frames before the first ack arrives is called **pipelining**. There are two ways to deal with errors in the middle of a stream.

:::fig Two ways of handling an error in a pipelined protocol
type: draw
size: 460 193
text 230 181 "(a) go-back-n: the receiver window is 1" center bold size=7.2
text 50 161 "sender" right size=6.8
text 50 117 "receiver" right size=6.8
poly 53.5 156.6 78.5 156.6 78.5 170.6 53.5 170.6 thin fill=blue
text 66 161.1 "0" center size=7
poly 78.5 156.6 103.5 156.6 103.5 170.6 78.5 170.6 thin fill=blue
text 91 161.1 "1" center size=7
poly 103.5 156.6 128.5 156.6 128.5 170.6 103.5 170.6 thin fill=blue
text 116 161.1 "2" center size=7
poly 128.5 156.6 153.5 156.6 153.5 170.6 128.5 170.6 thin fill=blue
text 141 161.1 "3" center size=7
poly 153.5 156.6 178.5 156.6 178.5 170.6 153.5 170.6 thin fill=blue
text 166 161.1 "4" center size=7
poly 178.5 156.6 203.5 156.6 203.5 170.6 178.5 170.6 thin fill=blue
text 191 161.1 "5" center size=7
poly 203.5 156.6 228.5 156.6 228.5 170.6 203.5 170.6 thin fill=blue
text 216 161.1 "6" center size=7
poly 228.5 156.6 253.5 156.6 253.5 170.6 228.5 170.6 thin fill=cream
text 241 161.1 "2" center size=7
poly 253.5 156.6 278.5 156.6 278.5 170.6 253.5 170.6 thin fill=cream
text 266 161.1 "3" center size=7
poly 278.5 156.6 303.5 156.6 303.5 170.6 278.5 170.6 thin fill=cream
text 291 161.1 "4" center size=7
poly 303.5 156.6 328.5 156.6 328.5 170.6 303.5 170.6 thin fill=cream
text 316 161.1 "5" center size=7
poly 328.5 156.6 353.5 156.6 353.5 170.6 328.5 170.6 thin fill=cream
text 341 161.1 "6" center size=7
poly 353.5 156.6 378.5 156.6 378.5 170.6 353.5 170.6 thin fill=cream
text 366 161.1 "7" center size=7
poly 378.5 156.6 403.5 156.6 403.5 170.6 378.5 170.6 thin fill=cream
text 391 161.1 "8" center size=7
poly 93.5 112.6 118.5 112.6 118.5 126.6 93.5 126.6 thin fill=green
text 106 117.1 "0" center size=7
poly 118.5 112.6 143.5 112.6 143.5 126.6 118.5 126.6 thin fill=green
text 131 117.1 "1" center size=7
poly 143.5 112.6 168.5 112.6 168.5 126.6 143.5 126.6 thin fill=pink
text 156 117.1 "E" center bold size=7
poly 168.5 112.6 193.5 112.6 193.5 126.6 168.5 126.6 thin fill=grey
text 181 117.1 "D" center bold size=7
poly 193.5 112.6 218.5 112.6 218.5 126.6 193.5 126.6 thin fill=grey
text 206 117.1 "D" center bold size=7
poly 218.5 112.6 243.5 112.6 243.5 126.6 218.5 126.6 thin fill=grey
text 231 117.1 "D" center bold size=7
poly 243.5 112.6 268.5 112.6 268.5 126.6 243.5 126.6 thin fill=grey
text 256 117.1 "D" center bold size=7
poly 268.5 112.6 293.5 112.6 293.5 126.6 268.5 126.6 thin fill=green
text 281 117.1 "2" center size=7
poly 293.5 112.6 318.5 112.6 318.5 126.6 293.5 126.6 thin fill=green
text 306 117.1 "3" center size=7
poly 318.5 112.6 343.5 112.6 343.5 126.6 318.5 126.6 thin fill=green
text 331 117.1 "4" center size=7
poly 343.5 112.6 368.5 112.6 368.5 126.6 343.5 126.6 thin fill=green
text 356 117.1 "5" center size=7
poly 368.5 112.6 393.5 112.6 393.5 126.6 368.5 126.6 thin fill=green
text 381 117.1 "6" center size=7
poly 393.5 112.6 418.5 112.6 418.5 126.6 393.5 126.6 thin fill=green
text 406 117.1 "7" center size=7
line 66 156.1 106 127.1 cons
line 91 156.1 131 127.1 cons
line 116 156.1 156 127.1 red
line 141 156.1 181 127.1 cons
line 166 156.1 206 127.1 cons
line 191 156.1 231 127.1 cons
line 216 156.1 256 127.1 cons
line 241 156.1 281 127.1 cons
line 266 156.1 306 127.1 cons
line 291 156.1 331 127.1 cons
line 316 156.1 356 127.1 cons
line 341 156.1 381 127.1 cons
line 366 156.1 406 127.1 cons
text 230 101 "E: error; D: discarded. After the timeout frame 2 and all later frames are sent again." center italic size=6.6
text 230 87 "(b) selective repeat: the receiver buffers 3, 4 and 5" center bold size=7.2
text 50 67 "sender" right size=6.8
text 50 23 "receiver" right size=6.8
poly 53.5 62.6 78.5 62.6 78.5 76.6 53.5 76.6 thin fill=blue
text 66 67.1 "0" center size=7
poly 78.5 62.6 103.5 62.6 103.5 76.6 78.5 76.6 thin fill=blue
text 91 67.1 "1" center size=7
poly 103.5 62.6 128.5 62.6 128.5 76.6 103.5 76.6 thin fill=blue
text 116 67.1 "2" center size=7
poly 128.5 62.6 153.5 62.6 153.5 76.6 128.5 76.6 thin fill=blue
text 141 67.1 "3" center size=7
poly 153.5 62.6 178.5 62.6 178.5 76.6 153.5 76.6 thin fill=blue
text 166 67.1 "4" center size=7
poly 178.5 62.6 203.5 62.6 203.5 76.6 178.5 76.6 thin fill=blue
text 191 67.1 "5" center size=7
poly 203.5 62.6 228.5 62.6 228.5 76.6 203.5 76.6 thin fill=cream
text 216 67.1 "2" center size=7
poly 228.5 62.6 253.5 62.6 253.5 76.6 228.5 76.6 thin fill=blue
text 241 67.1 "6" center size=7
poly 253.5 62.6 278.5 62.6 278.5 76.6 253.5 76.6 thin fill=blue
text 266 67.1 "7" center size=7
poly 278.5 62.6 303.5 62.6 303.5 76.6 278.5 76.6 thin fill=blue
text 291 67.1 "8" center size=7
poly 303.5 62.6 328.5 62.6 328.5 76.6 303.5 76.6 thin fill=blue
text 316 67.1 "9" center size=7
poly 328.5 62.6 353.5 62.6 353.5 76.6 328.5 76.6 thin fill=blue
text 341 67.1 "10" center size=7
poly 353.5 62.6 378.5 62.6 378.5 76.6 353.5 76.6 thin fill=blue
text 366 67.1 "11" center size=7
poly 378.5 62.6 403.5 62.6 403.5 76.6 378.5 76.6 thin fill=blue
text 391 67.1 "12" center size=7
poly 93.5 18.6 118.5 18.6 118.5 32.6 93.5 32.6 thin fill=green
text 106 23.1 "0" center size=7
poly 118.5 18.6 143.5 18.6 143.5 32.6 118.5 32.6 thin fill=green
text 131 23.1 "1" center size=7
poly 143.5 18.6 168.5 18.6 168.5 32.6 143.5 32.6 thin fill=pink
text 156 23.1 "E" center bold size=7
poly 168.5 18.6 193.5 18.6 193.5 32.6 168.5 32.6 thin fill=green
text 181 23.1 "3" center size=7
poly 193.5 18.6 218.5 18.6 218.5 32.6 193.5 32.6 thin fill=green
text 206 23.1 "4" center size=7
poly 218.5 18.6 243.5 18.6 243.5 32.6 218.5 32.6 thin fill=green
text 231 23.1 "5" center size=7
poly 243.5 18.6 268.5 18.6 268.5 32.6 243.5 32.6 thin fill=green
text 256 23.1 "2" center size=7
poly 268.5 18.6 293.5 18.6 293.5 32.6 268.5 32.6 thin fill=green
text 281 23.1 "6" center size=7
poly 293.5 18.6 318.5 18.6 318.5 32.6 293.5 32.6 thin fill=green
text 306 23.1 "7" center size=7
poly 318.5 18.6 343.5 18.6 343.5 32.6 318.5 32.6 thin fill=green
text 331 23.1 "8" center size=7
poly 343.5 18.6 368.5 18.6 368.5 32.6 343.5 32.6 thin fill=green
text 356 23.1 "9" center size=7
poly 368.5 18.6 393.5 18.6 393.5 32.6 368.5 32.6 thin fill=green
text 381 23.1 "10" center size=7
poly 393.5 18.6 418.5 18.6 418.5 32.6 393.5 32.6 thin fill=green
text 406 23.1 "11" center size=7
line 66 62.1 106 33.1 cons
line 91 62.1 131 33.1 cons
line 116 62.1 156 33.1 red
line 141 62.1 181 33.1 cons
line 166 62.1 206 33.1 cons
line 191 62.1 231 33.1 cons
line 216 62.1 256 33.1 cons
line 241 62.1 281 33.1 cons
line 266 62.1 306 33.1 cons
line 291 62.1 331 33.1 cons
line 316 62.1 356 33.1 cons
line 341 62.1 381 33.1 cons
line 366 62.1 406 33.1 cons
text 230 7 "Only frame 2 is sent again. Then 2, 3, 4 and 5 are passed to the network layer in order." center italic size=6.6
:::

## 2.4.3 A protocol using go-back-n

- The receiver discards all the frames after an error and sends no acknowledgement for them. Its window has the **size 1**: it accepts only the next frame in order.
- When the timer of the sender runs out, it sends **all** unacknowledged frames again, starting with the damaged one.
- **Cumulative acknowledgement:** an ack for the frame n also acknowledges n − 1, n − 2 and so on. So a lost ack is repaired by the next one.
- The sender needs a **timer for each outstanding frame**. They are simulated with one hardware clock and a linked list.
- With the sequence numbers 0 to MAX_SEQ (MAX_SEQ + 1 different numbers) the maximum window is **MAX_SEQ**, not MAX_SEQ + 1.

:::note Example 8 (why not 8 frames with 3-bit numbers?)
The sender sends the frames 0 to 7. An ack for the frame 7 comes back. It sends eight new frames, again 0 to 7, and another ack for 7 arrives. What does it mean?
There are two cases: all eight new frames arrived, or **all eight were lost** and the ack is only a repetition of the old one. The sender cannot distinguish them. With a window of **7** the second ack would be 6, and the problem disappears.
:::

## 2.4.4 A protocol using selective repeat

- The receiver also has a **window larger than 1**. It buffers correct frames that come after a damaged one. Packets are passed to the network layer only in order.
- Only the damaged frame is sent again. A **negative acknowledgement (NAK)** asks for it before the timer expires.
- The windows must not overlap after they move. So the maximum window is **(MAX_SEQ + 1)/2 = 2^{n−1}**, half of the number range.
- The receiver needs as many buffers as the window size.

:::fig Receiver windows of selective repeat with 3-bit numbers, after all the acknowledgements are lost
type: draw
size: 460 91
text 120 79 "(a) window 7: wrong" center bold size=7.2
text 350 79 "(b) window 4: correct" center bold size=7.2
text 230 57 "old window" center size=6.6
text 230 29 "new window" center size=6.6
poly 53.5 51.6 70.5 51.6 70.5 67.6 53.5 67.6 thin fill=green
text 62 57.1 "0" center bold size=7
poly 70.5 51.6 87.5 51.6 87.5 67.6 70.5 67.6 thin fill=green
text 79 57.1 "1" center bold size=7
poly 87.5 51.6 104.5 51.6 104.5 67.6 87.5 67.6 thin fill=green
text 96 57.1 "2" center bold size=7
poly 104.5 51.6 121.5 51.6 121.5 67.6 104.5 67.6 thin fill=green
text 113 57.1 "3" center bold size=7
poly 121.5 51.6 138.5 51.6 138.5 67.6 121.5 67.6 thin fill=green
text 130 57.1 "4" center bold size=7
poly 138.5 51.6 155.5 51.6 155.5 67.6 138.5 67.6 thin fill=green
text 147 57.1 "5" center bold size=7
poly 155.5 51.6 172.5 51.6 172.5 67.6 155.5 67.6 thin fill=green
text 164 57.1 "6" center bold size=7
poly 172.5 51.6 189.5 51.6 189.5 67.6 172.5 67.6 thin fill=white
text 181 57.1 "7" center size=7
poly 53.5 23.6 70.5 23.6 70.5 39.6 53.5 39.6 thin fill=cream
text 62 29.1 "0" center bold size=7
poly 70.5 23.6 87.5 23.6 87.5 39.6 70.5 39.6 thin fill=cream
text 79 29.1 "1" center bold size=7
poly 87.5 23.6 104.5 23.6 104.5 39.6 87.5 39.6 thin fill=cream
text 96 29.1 "2" center bold size=7
poly 104.5 23.6 121.5 23.6 121.5 39.6 104.5 39.6 thin fill=cream
text 113 29.1 "3" center bold size=7
poly 121.5 23.6 138.5 23.6 138.5 39.6 121.5 39.6 thin fill=cream
text 130 29.1 "4" center bold size=7
poly 138.5 23.6 155.5 23.6 155.5 39.6 138.5 39.6 thin fill=cream
text 147 29.1 "5" center bold size=7
poly 155.5 23.6 172.5 23.6 172.5 39.6 155.5 39.6 thin fill=white
text 164 29.1 "6" center size=7
poly 172.5 23.6 189.5 23.6 189.5 39.6 172.5 39.6 thin fill=cream
text 181 29.1 "7" center bold size=7
poly 281.5 51.6 298.5 51.6 298.5 67.6 281.5 67.6 thin fill=green
text 290 57.1 "0" center bold size=7
poly 298.5 51.6 315.5 51.6 315.5 67.6 298.5 67.6 thin fill=green
text 307 57.1 "1" center bold size=7
poly 315.5 51.6 332.5 51.6 332.5 67.6 315.5 67.6 thin fill=green
text 324 57.1 "2" center bold size=7
poly 332.5 51.6 349.5 51.6 349.5 67.6 332.5 67.6 thin fill=green
text 341 57.1 "3" center bold size=7
poly 349.5 51.6 366.5 51.6 366.5 67.6 349.5 67.6 thin fill=white
text 358 57.1 "4" center size=7
poly 366.5 51.6 383.5 51.6 383.5 67.6 366.5 67.6 thin fill=white
text 375 57.1 "5" center size=7
poly 383.5 51.6 400.5 51.6 400.5 67.6 383.5 67.6 thin fill=white
text 392 57.1 "6" center size=7
poly 400.5 51.6 417.5 51.6 417.5 67.6 400.5 67.6 thin fill=white
text 409 57.1 "7" center size=7
poly 281.5 23.6 298.5 23.6 298.5 39.6 281.5 39.6 thin fill=white
text 290 29.1 "0" center size=7
poly 298.5 23.6 315.5 23.6 315.5 39.6 298.5 39.6 thin fill=white
text 307 29.1 "1" center size=7
poly 315.5 23.6 332.5 23.6 332.5 39.6 315.5 39.6 thin fill=white
text 324 29.1 "2" center size=7
poly 332.5 23.6 349.5 23.6 349.5 39.6 332.5 39.6 thin fill=white
text 341 29.1 "3" center size=7
poly 349.5 23.6 366.5 23.6 366.5 39.6 349.5 39.6 thin fill=cream
text 358 29.1 "4" center bold size=7
poly 366.5 23.6 383.5 23.6 383.5 39.6 366.5 39.6 thin fill=cream
text 375 29.1 "5" center bold size=7
poly 383.5 23.6 400.5 23.6 400.5 39.6 383.5 39.6 thin fill=cream
text 392 29.1 "6" center bold size=7
poly 400.5 23.6 417.5 23.6 417.5 39.6 400.5 39.6 thin fill=cream
text 409 29.1 "7" center bold size=7
text 120 7 "0 to 5 are in both: an old copy is accepted as new" center italic size=6.4
text 350 7 "no common number: old copies are recognized" center italic size=6.4
:::

| Point | Go-back-n | Selective repeat |
|---|---|---|
| Receiver window | 1 | More than 1 |
| Maximum sender window (n bits) | 2^{n} − 1 | 2^{n−1} |
| After an error | The frame and all later ones are repeated | Only the bad frame is repeated |
| Buffers at the receiver | 1 | As many as the window |
| Bandwidth | Wasted if there are many errors | Used well |
| Complexity | Simple | Frames must be stored and sorted |

**Python program: how many frames are sent?**

```
import random

def go_back_n(frames, W, loss):
    base, sent = 0, 0
    while base < frames:
        window = range(base, min(base + W, frames))
        good = True
        for i in window:
            sent += 1
            lost = random.random() < loss
            if good and not lost: base += 1    # accepted in order
            else: good = False                 # later frames are discarded
    return sent

def selective_repeat(frames, W, loss):
    got, base, sent = set(), 0, 0
    while base < frames:
        for i in range(base, min(base + W, frames)):
            if i not in got:
                sent += 1
                if random.random() >= loss: got.add(i)
        while base in got: base += 1
    return sent

random.seed(4)
print(" loss   go-back-n   selective repeat   (frames sent for 1000 frames, W = 7)")
for loss in (0, 0.01, 0.05, 0.1, 0.2):
    print(f"{loss:5} {go_back_n(1000, 7, loss):9} {selective_repeat(1000, 7, loss):14}")
```

**Output:**

```
 loss   go-back-n   selective repeat   (frames sent for 1000 frames, W = 7)
    0      1000           1000
 0.01      1055           1007
 0.05      1228           1051
  0.1      1435           1112
  0.2      2180           1243
```

At a loss of 20% go-back-n sends more than twice as many frames as needed.

**Example protocols.** **HDLC** is bit-oriented with a 3-bit sequence number and three kinds of frames: information, supervisory and unnumbered. **PPP** is byte-oriented; it is used on the Internet over fibre (SONET) and DSL lines.

# 2.5 The MAC Sublayer: The Channel Allocation Problem

In a broadcast network the key question is **who gets to use the channel** when several stations want it. The protocols that decide this belong to the **medium access control (MAC)** sublayer, the bottom part of the data link layer.

## 2.5.1 Static channel allocation

The channel is divided once: with **FDM** each of the N users gets a frequency band, with **TDM** a time slot. This is simple and efficient for a small, constant number of users with steady traffic (radio stations). But computer traffic is **bursty**: most of the subchannels are idle most of the time, while a busy user cannot get more.

For a channel of C bps, frames with a mean length of 1/μ bits and λ arriving frames/s, queueing theory gives the mean delay **T = 1/(μC − λ)**. If the channel is divided into N subchannels, each with the capacity C/N and the arrival rate λ/N:

**T_{N} = 1/(μC/N − λ/N) = N/(μC − λ) = N T**

The mean delay is **N times worse** than with one common queue.

:::note Example 9 (static division)
A 10-Mbps channel carries 500 frames/s with a mean length of 10 000 bits. Find the mean delay with one channel and with ten FDM channels.
μC = 10^{7}/10^{4} = 1000 frames/s. T = 1/(1000 − 500) = **2 ms**. With N = 10: T_{N} = **20 ms**.
:::

## 2.5.2 Assumptions for dynamic channel allocation

1. **Independent traffic:** N independent stations generate frames; a station is blocked until its frame has been sent.
2. **Single channel:** all the stations use one channel to send and to receive.
3. **Observable collisions:** if two frames overlap in time, both are destroyed, and all stations can detect the collision. A collided frame must be sent again.
4. **Continuous or slotted time:** transmission can begin at any time, or only at the start of a slot.
5. **Carrier sense or no carrier sense:** the stations can tell if the channel is in use before they try, or they cannot.

# 2.6 Multiple Access Protocols

## 2.6.1 ALOHA

**ALOHA** was developed at the University of Hawaii in the 1970s for radio links between the islands.

**Pure ALOHA:** the users send whenever they have data. If a frame collides, the sender waits a **random** time and sends it again.

:::fig In pure ALOHA the stations send at arbitrary times
type: draw
size: 460 111.1
text 8 97 "A" left bold size=7.2
line 20 91.6 440 91.6 cons
text 8 77 "B" left bold size=7.2
line 20 71.6 440 71.6 cons
text 8 57 "C" left bold size=7.2
line 20 51.6 440 51.6 cons
text 8 37 "D" left bold size=7.2
line 20 31.6 440 31.6 cons
poly 30 92.1 74 92.1 74 105.1 30 105.1 thin fill=blue
poly 82 72.1 126 72.1 126 85.1 82 85.1 thin fill=blue
poly 136 52.1 180 52.1 180 65.1 136 65.1 thin fill=blue
poly 190 92.1 234 92.1 234 105.1 190 105.1 thin fill=pink
poly 222 32.1 266 32.1 266 45.1 222 45.1 thin fill=pink
poly 300 72.1 344 72.1 344 85.1 300 85.1 thin fill=blue
poly 352 52.1 396 52.1 396 65.1 352 65.1 thin fill=pink
poly 378 92.1 422 92.1 422 105.1 378 105.1 thin fill=pink
arrow 20 17.6 440 17.6 thin
text 446 15 "t" left italic size=7
text 230 7 "pink frames overlap in time: collision, both are lost" center italic size=6.8
:::

Let the **frame time** T be the time to send one frame, S the throughput (successful frames per frame time) and G the load (all attempts, old and new, per frame time). The attempts have a **Poisson** distribution, so the probability of k frames in one frame time is G^{k}e^{−G}/k!. A frame is successful if no other frame starts in the **vulnerable period** of two frame times:

:::fig Vulnerable period of pure ALOHA (T = time to send a frame)
type: draw
size: 460 138.4
line 80 7 80 103 dash
line 180 7 180 103 dash
line 280 7 280 103 dash
line 380 7 380 103 dash
poly 180 41 280 41 280 65 180 65 thin fill=cream
text 230 50.3 "our frame" center bold size=7.4
poly 108 75 208 75 208 95 108 95 thin fill=pink
text 158 82.7 "collides with the start" center size=6.4
poly 252 11 352 11 352 31 252 31 thin fill=pink
text 302 18.7 "collides with the end" center size=6.4
text 80 106.4 "t0 - T" center size=6.8
text 180 106.4 "t0" center size=6.8
text 280 106.4 "t0 + T" center size=6.8
text 380 106.4 "t0 + 2T" center size=6.8
arrow 80 123 280 123 red
arrow 280 123 80 123 red
text 180 126.4 "vulnerable period 2T: no other frame may start here" center bold size=6.8
:::

**P_{0} = e^{−2G}, so S = G e^{−2G}**. The maximum is at G = 0.5: S = 1/(2e) = **0.184**. The best channel utilization is 18.4%.

**Slotted ALOHA:** time is divided into slots of one frame time. A station must wait for the beginning of the next slot. The vulnerable period is halved: **S = G e^{−G}**. The maximum is at G = 1: S = 1/e = **0.368**. At this point 37% of the slots are successful, 37% are empty and 26% are collisions.

:::note Example 10 (ALOHA)
200 stations share a 100-kbps channel. Each station sends a 1000-bit frame every 20 s on average (all attempts). (a) Find G and S for pure ALOHA. (b) What is the largest possible throughput in frames/s for pure and for slotted ALOHA?
(a) Frame time = 1000/10^{5} = 10 ms. Attempts: 200/20 = 10 per s = 0.1 per frame time, so G = **0.1**. S = 0.1 × e^{−0.2} = **0.082**, or 8.2 frames/s.
(b) The channel can carry 100 frames/s. Pure: **18.4 frames/s**. Slotted: **36.8 frames/s**.
:::

**Python program: simulation of ALOHA**

```
import random
from math import exp

def simulate(G, slotted, T=100000):
    random.seed(1)
    t, starts = 0, []
    while t < T:
        t += random.expovariate(G)          # Poisson arrivals, G per frame time
        starts.append(int(t) + 1 if slotted else t)
    good = 0
    for i, s in enumerate(starts):
        before = i == 0 or s - starts[i - 1] >= 1
        after = i == len(starts) - 1 or starts[i + 1] - s >= 1
        good += before and after
    return good / T

print("  G    pure ALOHA (formula)   slotted ALOHA (formula)")
for G in (0.25, 0.5, 1, 2):
    p, s = simulate(G, False), simulate(G, True)
    print(f"{G:4}   {p:.3f}      ({G * exp(-2 * G):.3f})     {s:.3f}         ({G * exp(-G):.3f})")
```

**Output:**

```
  G    pure ALOHA (formula)   slotted ALOHA (formula)
0.25   0.150      (0.152)     0.193         (0.195)
 0.5   0.183      (0.184)     0.301         (0.303)
   1   0.133      (0.135)     0.366         (0.368)
   2   0.037      (0.037)     0.272         (0.271)
```

## 2.6.2 Carrier sense multiple access (CSMA)

In a LAN a station can **listen** before it sends. Protocols in which stations listen for a carrier are **carrier sense protocols**.

| Protocol | If the channel is idle | If the channel is busy |
|---|---|---|
| **1-persistent** | Send at once (probability 1) | Listen all the time and send as soon as it becomes idle |
| **Nonpersistent** | Send at once | Wait a random time, then sense again |
| **p-persistent** (slotted) | Send with the probability p; with q = 1 − p wait for the next slot | Wait for the next slot |

- **1-persistent:** if two stations wait for the end of a third transmission, both begin at the same moment and collide.
- **Nonpersistent:** less greedy, so better utilization at high load, but longer delays.
- **p-persistent:** a small p gives few collisions at high load.
- The **propagation delay** matters: just after a station begins, another station may still sense an idle channel.

:::fig Throughput S against the load G (CSMA with a propagation delay of 0.01 frame time)
type: draw
size: 460 159
arrow 46 17.6 410 17.6 thin
arrow 46 17.6 46 147.6 thin
pline 46.0 17.6 48.2 23 50.4 27.4 52.6 30.9 54.8 33.7 56.9 35.8 59.1 37.4 61.3 38.5 63.5 39.2 65.7 39.6 67.9 39.7 70.1 39.6 72.2 39.3 74.4 38.9 76.6 38.3 78.8 37.7 81.0 37 83.2 36.2 85.4 35.5 87.6 34.7 89.8 33.8 91.9 33 94.1 32.2 96.3 31.4 98.5 30.7 100.7 29.9 102.9 29.2 105.1 28.5 107.2 27.8 109.4 27.2 111.6 26.6 113.8 26 116.0 25.4 118.2 24.9 120.4 24.4 122.6 23.9 124.8 23.5 126.9 23.1 129.1 22.7 131.3 22.3 133.5 22 135.7 21.7 137.9 21.4 140.1 21.1 142.2 20.8 144.4 20.6 146.6 20.4 148.8 20.2 151.0 20 153.2 19.8 155.4 19.6 157.6 19.5 159.8 19.3 161.9 19.2 164.1 19.1 166.3 18.9 168.5 18.8 170.7 18.7 172.9 18.7 175.1 18.6 177.2 18.5 179.4 18.4 181.6 18.4 183.8 18.3 186.0 18.2 188.2 18.2 190.4 18.1 192.6 18.1 194.8 18.1 196.9 18 199.1 18 201.3 18 203.5 17.9 205.7 17.9 207.9 17.9 210.1 17.8 212.2 17.8 214.4 17.8 216.6 17.8 218.8 17.8 221.0 17.8 223.2 17.7 225.4 17.7 227.6 17.7 229.8 17.7 231.9 17.7 234.1 17.7 236.3 17.7 238.5 17.7 240.7 17.7 242.9 17.7 245.1 17.7 247.2 17.7 249.4 17.7 251.6 17.6 253.8 17.6 256.0 17.6 258.2 17.6 260.4 17.6 262.6 17.6 264.8 17.6 266.9 17.6 269.1 17.6 271.3 17.6 273.5 17.6 275.7 17.6 277.9 17.6 280.1 17.6 282.2 17.6 284.4 17.6 286.6 17.6 288.8 17.6 291.0 17.6 293.2 17.6 295.4 17.6 297.6 17.6 299.8 17.6 301.9 17.6 304.1 17.6 306.3 17.6 308.5 17.6 310.7 17.6 312.9 17.6 315.1 17.6 317.2 17.6 319.4 17.6 321.6 17.6 323.8 17.6 326.0 17.6 328.2 17.6 330.4 17.6 332.6 17.6 334.8 17.6 336.9 17.6 339.1 17.6 341.3 17.6 343.5 17.6 345.7 17.6 347.9 17.6 350.1 17.6 352.2 17.6 354.4 17.6 356.6 17.6 358.8 17.6 361.0 17.6 363.2 17.6 365.4 17.6 367.6 17.6 369.8 17.6 371.9 17.6 374.1 17.6 376.3 17.6 378.5 17.6 380.7 17.6 382.9 17.6 385.1 17.6 387.2 17.6 389.4 17.6 391.6 17.6 393.8 17.6 396.0 17.6 red
text 133.5 24 "pure ALOHA" left bold size=6.6
pline 46.0 17.6 48.2 23.3 50.4 28.5 52.6 33.1 54.8 37.2 56.9 41 59.1 44.3 61.3 47.2 63.5 49.8 65.7 52 67.9 54 70.1 55.7 72.2 57.1 74.4 58.3 76.6 59.3 78.8 60.1 81.0 60.7 83.2 61.2 85.4 61.5 87.6 61.7 89.8 61.7 91.9 61.7 94.1 61.5 96.3 61.3 98.5 61 100.7 60.6 102.9 60.1 105.1 59.6 107.2 59 109.4 58.4 111.6 57.8 113.8 57.1 116.0 56.4 118.2 55.6 120.4 54.9 122.6 54.1 124.8 53.3 126.9 52.5 129.1 51.7 131.3 50.9 133.5 50.1 135.7 49.3 137.9 48.5 140.1 47.7 142.2 46.9 144.4 46.1 146.6 45.3 148.8 44.5 151.0 43.7 153.2 43 155.4 42.2 157.6 41.5 159.8 40.8 161.9 40.1 164.1 39.4 166.3 38.7 168.5 38 170.7 37.4 172.9 36.7 175.1 36.1 177.2 35.5 179.4 34.9 181.6 34.4 183.8 33.8 186.0 33.3 188.2 32.7 190.4 32.2 192.6 31.7 194.8 31.2 196.9 30.7 199.1 30.3 201.3 29.8 203.5 29.4 205.7 29 207.9 28.6 210.1 28.2 212.2 27.8 214.4 27.4 216.6 27.1 218.8 26.7 221.0 26.4 223.2 26.1 225.4 25.8 227.6 25.5 229.8 25.2 231.9 24.9 234.1 24.6 236.3 24.3 238.5 24.1 240.7 23.8 242.9 23.6 245.1 23.4 247.2 23.1 249.4 22.9 251.6 22.7 253.8 22.5 256.0 22.3 258.2 22.2 260.4 22 262.6 21.8 264.8 21.6 266.9 21.5 269.1 21.3 271.3 21.2 273.5 21 275.7 20.9 277.9 20.8 280.1 20.6 282.2 20.5 284.4 20.4 286.6 20.3 288.8 20.2 291.0 20.1 293.2 20 295.4 19.9 297.6 19.8 299.8 19.7 301.9 19.6 304.1 19.5 306.3 19.5 308.5 19.4 310.7 19.3 312.9 19.2 315.1 19.2 317.2 19.1 319.4 19 321.6 19 323.8 18.9 326.0 18.9 328.2 18.8 330.4 18.8 332.6 18.7 334.8 18.7 336.9 18.6 339.1 18.6 341.3 18.5 343.5 18.5 345.7 18.5 347.9 18.4 350.1 18.4 352.2 18.4 354.4 18.3 356.6 18.3 358.8 18.3 361.0 18.2 363.2 18.2 365.4 18.2 367.6 18.2 369.8 18.1 371.9 18.1 374.1 18.1 376.3 18.1 378.5 18.1 380.7 18 382.9 18 385.1 18 387.2 18 389.4 18 391.6 18 393.8 17.9 396.0 17.9 gold
text 99.4 34.8 "slotted ALOHA" left bold size=6.6
pline 46.0 17.6 48.2 23.6 50.4 29.5 52.6 35.2 54.8 40.7 56.9 45.8 59.1 50.7 61.3 55.2 63.5 59.4 65.7 63.1 67.9 66.5 70.1 69.4 72.2 72 74.4 74.2 76.6 76.1 78.8 77.6 81.0 78.9 83.2 79.8 85.4 80.4 87.6 80.9 89.8 81 91.9 81 94.1 80.8 96.3 80.4 98.5 79.9 100.7 79.2 102.9 78.5 105.1 77.6 107.2 76.6 109.4 75.6 111.6 74.5 113.8 73.3 116.0 72.2 118.2 70.9 120.4 69.7 122.6 68.4 124.8 67.1 126.9 65.8 129.1 64.5 131.3 63.2 133.5 61.9 135.7 60.6 137.9 59.3 140.1 58.1 142.2 56.8 144.4 55.6 146.6 54.4 148.8 53.2 151.0 52.1 153.2 50.9 155.4 49.8 157.6 48.7 159.8 47.7 161.9 46.7 164.1 45.7 166.3 44.7 168.5 43.7 170.7 42.8 172.9 41.9 175.1 41 177.2 40.2 179.4 39.4 181.6 38.6 183.8 37.8 186.0 37 188.2 36.3 190.4 35.6 192.6 34.9 194.8 34.3 196.9 33.7 199.1 33 201.3 32.5 203.5 31.9 205.7 31.3 207.9 30.8 210.1 30.3 212.2 29.8 214.4 29.3 216.6 28.9 218.8 28.4 221.0 28 223.2 27.6 225.4 27.2 227.6 26.8 229.8 26.4 231.9 26.1 234.1 25.8 236.3 25.4 238.5 25.1 240.7 24.8 242.9 24.5 245.1 24.2 247.2 24 249.4 23.7 251.6 23.5 253.8 23.2 256.0 23 258.2 22.8 260.4 22.6 262.6 22.4 264.8 22.2 266.9 22 269.1 21.8 271.3 21.6 273.5 21.4 275.7 21.3 277.9 21.1 280.1 21 282.2 20.8 284.4 20.7 286.6 20.6 288.8 20.5 291.0 20.3 293.2 20.2 295.4 20.1 297.6 20 299.8 19.9 301.9 19.8 304.1 19.7 306.3 19.6 308.5 19.5 310.7 19.5 312.9 19.4 315.1 19.3 317.2 19.2 319.4 19.2 321.6 19.1 323.8 19 326.0 19 328.2 18.9 330.4 18.9 332.6 18.8 334.8 18.7 336.9 18.7 339.1 18.7 341.3 18.6 343.5 18.6 345.7 18.5 347.9 18.5 350.1 18.4 352.2 18.4 354.4 18.4 356.6 18.3 358.8 18.3 361.0 18.3 363.2 18.2 365.4 18.2 367.6 18.2 369.8 18.2 371.9 18.1 374.1 18.1 376.3 18.1 378.5 18.1 380.7 18.1 382.9 18 385.1 18 387.2 18 389.4 18 391.6 18 393.8 17.9 396.0 17.9 blue
text 164.1 54.6 "1-persistent CSMA" left bold size=6.6
pline 46.0 17.6 48.2 23.3 50.4 28.5 52.6 33.2 54.8 37.5 56.9 41.5 59.1 45.1 61.3 48.5 63.5 51.7 65.7 54.6 67.9 57.3 70.1 59.8 72.2 62.2 74.4 64.4 76.6 66.5 78.8 68.4 81.0 70.3 83.2 72 85.4 73.7 87.6 75.2 89.8 76.7 91.9 78.1 94.1 79.4 96.3 80.7 98.5 81.9 100.7 83.1 102.9 84.2 105.1 85.2 107.2 86.2 109.4 87.2 111.6 88.1 113.8 89 116.0 89.8 118.2 90.6 120.4 91.4 122.6 92.2 124.8 92.9 126.9 93.6 129.1 94.2 131.3 94.9 133.5 95.5 135.7 96.1 137.9 96.7 140.1 97.2 142.2 97.7 144.4 98.3 146.6 98.8 148.8 99.2 151.0 99.7 153.2 100.2 155.4 100.6 157.6 101 159.8 101.4 161.9 101.8 164.1 102.2 166.3 102.6 168.5 102.9 170.7 103.3 172.9 103.6 175.1 104 177.2 104.3 179.4 104.6 181.6 104.9 183.8 105.2 186.0 105.5 188.2 105.7 190.4 106 192.6 106.3 194.8 106.5 196.9 106.8 199.1 107 201.3 107.2 203.5 107.5 205.7 107.7 207.9 107.9 210.1 108.1 212.2 108.3 214.4 108.5 216.6 108.7 218.8 108.9 221.0 109.1 223.2 109.3 225.4 109.4 227.6 109.6 229.8 109.8 231.9 109.9 234.1 110.1 236.3 110.2 238.5 110.4 240.7 110.5 242.9 110.7 245.1 110.8 247.2 111 249.4 111.1 251.6 111.2 253.8 111.3 256.0 111.5 258.2 111.6 260.4 111.7 262.6 111.8 264.8 111.9 266.9 112 269.1 112.1 271.3 112.2 273.5 112.3 275.7 112.4 277.9 112.5 280.1 112.6 282.2 112.7 284.4 112.8 286.6 112.9 288.8 113 291.0 113 293.2 113.1 295.4 113.2 297.6 113.3 299.8 113.3 301.9 113.4 304.1 113.5 306.3 113.6 308.5 113.6 310.7 113.7 312.9 113.7 315.1 113.8 317.2 113.9 319.4 113.9 321.6 114 323.8 114 326.0 114.1 328.2 114.1 330.4 114.2 332.6 114.2 334.8 114.3 336.9 114.3 339.1 114.4 341.3 114.4 343.5 114.5 345.7 114.5 347.9 114.5 350.1 114.6 352.2 114.6 354.4 114.7 356.6 114.7 358.8 114.7 361.0 114.8 363.2 114.8 365.4 114.8 367.6 114.9 369.8 114.9 371.9 114.9 374.1 114.9 376.3 115 378.5 115 380.7 115 382.9 115 385.1 115.1 387.2 115.1 389.4 115.1 391.6 115.1 393.8 115.1 396.0 115.2 navy
text 203.5 115.8 "nonpersistent CSMA" left bold size=6.6
line 89.8 15.6 89.8 19.6 thin
text 89.8 7 "1" center size=6.4
line 133.5 15.6 133.5 19.6 thin
text 133.5 7 "2" center size=6.4
line 177.2 15.6 177.2 19.6 thin
text 177.2 7 "3" center size=6.4
line 221 15.6 221 19.6 thin
text 221 7 "4" center size=6.4
line 264.8 15.6 264.8 19.6 thin
text 264.8 7 "5" center size=6.4
line 308.5 15.6 308.5 19.6 thin
text 308.5 7 "6" center size=6.4
line 352.2 15.6 352.2 19.6 thin
text 352.2 7 "7" center size=6.4
line 396 15.6 396 19.6 thin
text 396 7 "8" center size=6.4
line 44 41.6 48 41.6 thin
text 40 39 "0.2" right size=6.4
line 44 65.6 48 65.6 thin
text 40 63 "0.4" right size=6.4
line 44 89.6 48 89.6 thin
text 40 87 "0.6" right size=6.4
line 44 113.6 48 113.6 thin
text 40 111 "0.8" right size=6.4
line 44 137.6 48 137.6 thin
text 40 135 "1" right size=6.4
text 414 15 "G" left italic size=7.2
text 52 147 "S (throughput per frame time)" left italic size=6.8
:::

## 2.6.3 CSMA with collision detection (CSMA/CD)

The stations also **listen while they are sending**. If the signal they read back is different from the signal they send, there is a collision, and they stop **at once**. This saves time and bandwidth. It is the basis of the classic Ethernet.

:::fig CSMA/CD is in one of three states: transmission, contention or idle
type: draw
size: 460 85
poly 14 29.6 96 29.6 96 53.6 14 53.6 thin fill=blue
text 55 39.2 "transmission" center bold size=6.8
poly 96 29.6 150 29.6 150 53.6 96 53.6 thin fill=cream
poly 150 29.6 232 29.6 232 53.6 150 53.6 thin fill=blue
text 191 39.2 "transmission" center bold size=6.8
poly 232 29.6 286 29.6 286 53.6 232 53.6 thin fill=cream
poly 286 29.6 368 29.6 368 53.6 286 53.6 thin fill=blue
text 327 39.2 "transmission" center bold size=6.8
poly 368 29.6 430 29.6 430 53.6 368 53.6 thin fill=white
text 399 39.2 "idle" center bold size=6.8
line 109.5 29.6 109.5 53.6 thin
line 123 29.6 123 53.6 thin
line 136.5 29.6 136.5 53.6 thin
line 245.5 29.6 245.5 53.6 thin
line 259 29.6 259 53.6 thin
line 272.5 29.6 272.5 53.6 thin
arrow 140 13.6 130 27.6 thin
text 190 7 "contention slots, each 2 × propagation time" center size=6.6
arrow 210 15.6 236 27.6 thin
text 123 58 "contention" center bold size=6.6
text 259 58 "contention" center bold size=6.6
text 230 73 "time" center italic size=6.8
arrow 200 68.6 262 68.6 thin
:::

- Let τ be the propagation time between the two farthest stations. In the worst case a station needs **2τ** to be sure that it has seized the channel: just before its signal reaches the far end, the other station begins to send, and the collision has to travel back.
- So a frame must last at least 2τ: **minimum frame size = 2τ × bit rate**.
- After a collision the station waits a random time: **binary exponential backoff**. After the i-th collision a random number of slots between 0 and 2^{i} − 1 is chosen.

:::note Example 11 (minimum frame of CSMA/CD)
A CSMA/CD network runs at 100 Mbps over 1 km of cable. The signal speed is 2 × 10^{8} m/s. (a) Find the minimum frame size. (b) Find the efficiency for frames of 12 000 bits, if the mean contention interval is 2τe.
(a) τ = 1000/(2 × 10^{8}) = 5 microseconds; 2τ = 10 microseconds. Minimum: 10^{8} × 10^{−5} = **1000 bits = 125 bytes**.
(b) Time of a frame: 120 microseconds. Contention: 10 × 2.718 = 27.2 microseconds. Efficiency = 120/(120 + 27.2) = **81.5%**.
:::

## 2.6.4 Collision-free protocols

There are N stations with the addresses 0 to N − 1.

**(1) The bit-map protocol.** Each contention period has exactly N slots. The station j announces that it has a frame by sending a 1 bit in the slot j. After N slots every station knows who wants to send, and they send in numerical order. This is a **reservation protocol**. Efficiency with d data bits per frame: d/(d + N) at low load and **d/(d + 1)** at high load.

:::fig The basic bit-map protocol with 8 stations
type: draw
size: 460 75
poly 14 26.6 29 26.6 29 44.6 14 44.6 thin fill=white
text 21.5 33.2 "0" center size=6.8
text 21.5 48 "0" center size=6
poly 29 26.6 44 26.6 44 44.6 29 44.6 thin fill=white
text 36.5 33.2 "0" center size=6.8
text 36.5 48 "1" center size=6
poly 44 26.6 59 26.6 59 44.6 44 44.6 thin fill=cream
text 51.5 33.2 "1" center bold size=6.8
text 51.5 48 "2" center size=6
poly 59 26.6 74 26.6 74 44.6 59 44.6 thin fill=white
text 66.5 33.2 "0" center size=6.8
text 66.5 48 "3" center size=6
poly 74 26.6 89 26.6 89 44.6 74 44.6 thin fill=white
text 81.5 33.2 "0" center size=6.8
text 81.5 48 "4" center size=6
poly 89 26.6 104 26.6 104 44.6 89 44.6 thin fill=cream
text 96.5 33.2 "1" center bold size=6.8
text 96.5 48 "5" center size=6
poly 104 26.6 119 26.6 119 44.6 104 44.6 thin fill=cream
text 111.5 33.2 "1" center bold size=6.8
text 111.5 48 "6" center size=6
poly 119 26.6 134 26.6 134 44.6 119 44.6 thin fill=white
text 126.5 33.2 "0" center size=6.8
text 126.5 48 "7" center size=6
poly 134 26.6 172 26.6 172 44.6 134 44.6 thin fill=blue
text 153 33.1 "2" center bold size=7
poly 172 26.6 210 26.6 210 44.6 172 44.6 thin fill=blue
text 191 33.1 "5" center bold size=7
poly 210 26.6 248 26.6 248 44.6 210 44.6 thin fill=blue
text 229 33.1 "6" center bold size=7
poly 250 26.6 265 26.6 265 44.6 250 44.6 thin fill=white
text 257.5 33.2 "0" center size=6.8
text 257.5 48 "0" center size=6
poly 265 26.6 280 26.6 280 44.6 265 44.6 thin fill=cream
text 272.5 33.2 "1" center bold size=6.8
text 272.5 48 "1" center size=6
poly 280 26.6 295 26.6 295 44.6 280 44.6 thin fill=white
text 287.5 33.2 "0" center size=6.8
text 287.5 48 "2" center size=6
poly 295 26.6 310 26.6 310 44.6 295 44.6 thin fill=white
text 302.5 33.2 "0" center size=6.8
text 302.5 48 "3" center size=6
poly 310 26.6 325 26.6 325 44.6 310 44.6 thin fill=white
text 317.5 33.2 "0" center size=6.8
text 317.5 48 "4" center size=6
poly 325 26.6 340 26.6 340 44.6 325 44.6 thin fill=white
text 332.5 33.2 "0" center size=6.8
text 332.5 48 "5" center size=6
poly 340 26.6 355 26.6 355 44.6 340 44.6 thin fill=white
text 347.5 33.2 "0" center size=6.8
text 347.5 48 "6" center size=6
poly 355 26.6 370 26.6 370 44.6 355 44.6 thin fill=cream
text 362.5 33.2 "1" center bold size=6.8
text 362.5 48 "7" center size=6
text 74 63 "8 contention slots" center bold size=6.8
text 191 63 "data frames" center bold size=6.8
text 310 63 "8 contention slots" center bold size=6.8
poly 372 26.6 406 26.6 406 44.6 372 44.6 thin fill=blue
text 389 33.1 "1" center bold size=7
poly 406 26.6 440 26.6 440 44.6 406 44.6 thin fill=blue
text 423 33.1 "7" center bold size=7
text 230 7 "stations 2, 5 and 6 have announced a frame, so they send in this order" center italic size=6.8
:::

**(2) Token passing.** A small message, the **token**, is passed from station to station in a fixed order. It represents the permission to send. A station with a frame sends it and then passes on the token; otherwise it passes the token at once. Examples: IEEE 802.5 token ring, FDDI, and 802.4 token bus.

:::fig Token passing: the permission to send travels around the ring
type: draw
size: 460 116.4
arrow 239.9 91.6 297.9 83.3 navy
arrow 315.5 75.5 332.3 61.4 navy
arrow 332.3 48.6 315.5 34.5 navy
arrow 297.9 26.7 239.9 18.4 navy
arrow 220.1 18.4 162.1 26.7 navy
arrow 144.5 34.5 127.7 48.6 navy
arrow 127.7 61.4 144.5 75.5 navy
arrow 162.1 83.3 220.1 91.6 navy
circle 230 93 10 thin fill=cream
text 230 90.4 "A" center bold size=7
circle 152.218 81.9 10 thin fill=blue
text 152.2 79.3 "H" center bold size=7
circle 120 55 10 thin fill=blue
text 120 52.4 "G" center bold size=7
circle 152.218 28.1 10 thin fill=blue
text 152.2 25.5 "F" center bold size=7
circle 230 17 10 thin fill=blue
text 230 14.4 "E" center bold size=7
circle 307.782 28.1 10 thin fill=blue
text 307.8 25.5 "D" center bold size=7
circle 340 55 10 thin fill=blue
text 340 52.4 "C" center bold size=7
circle 307.782 81.9 10 thin fill=blue
text 307.8 79.3 "B" center bold size=7
text 230 104.4 "token" center bold size=6.8
text 230 56.9 "the station with the token" center size=6.8
text 230 48.3 "may send one frame" center size=6.8
:::

**(3) Binary countdown.** All the addresses have the same length. A station that wants the channel broadcasts its address bit by bit, starting with the high-order bit. The channel makes the **OR** of the bits. A station gives up as soon as it sees that a high-order bit that is **0 in its address has been overwritten with a 1**. The station with the **highest** address wins. Efficiency: d/(d + log_{2}N).

:::note Example 12 (binary countdown)
The stations 0111, 1010, 1100 and 1101 want the channel. Who wins?
| Bit time | 0111 | 1010 | 1100 | 1101 | Channel (OR) |
|---|---|---|---|---|---|
| 1 | 0 | 1 | 1 | 1 | 1: 0111 gives up |
| 2 | - | 0 | 1 | 1 | 1: 1010 gives up |
| 3 | - | - | 0 | 0 | 0 |
| 4 | - | - | 0 | 1 | 1: 1100 gives up |
The station **1101** wins and sends its frame. Then a new round begins.
:::

## 2.6.5 Limited-contention protocols

Contention (ALOHA, CSMA) is good at **low** load: low delay. Collision-free methods are good at **high** load: good efficiency. **Limited-contention protocols** combine both. The stations are divided into groups; only the members of the group 0 may compete for the slot 0, and so on. The fewer competitors in a slot, the greater the chance of success. For k stations that each send with the best probability 1/k, the probability of success is ((k − 1)/k)^{k−1}: 0.5 for k = 2, 0.41 for k = 5, and 1/e = 0.37 for very large k.

**The adaptive tree walk protocol.** The stations are the leaves of a binary tree. In the slot 0 all the stations may try. If there is a collision, only the stations under the node 2 may try in the next slot; then those under the node 3, and so on: a **depth-first search** for all ready stations.

:::fig Adaptive tree walk: stations 1, 4 and 5 want to send
type: draw
size: 460 140.6
line 78.8 50.2 65.2 31 thin
line 89.2 50.2 102.8 31 thin
line 174.8 50.2 161.2 31 thin
line 185.2 50.2 198.8 31 thin
line 270.8 50.2 257.2 31 thin
line 281.2 50.2 294.8 31 thin
line 366.8 50.2 353.2 31 thin
line 377.2 50.2 390.8 31 thin
line 124.7 86.4 91.3 62.8 thin
line 139.3 86.4 172.7 62.8 thin
line 316.7 86.4 283.3 62.8 thin
line 331.3 86.4 364.7 62.8 thin
line 219.5 122.6 140.5 94.6 thin
line 236.5 122.6 315.5 94.6 thin
circle 228 125.6 9 thin fill=pink
text 228 123 "1" center bold size=7
circle 132 91.6 9 thin fill=green
text 132 89 "2" center bold size=7
circle 324 91.6 9 thin fill=pink
text 324 89 "3" center bold size=7
circle 84 57.6 9 thin fill=white
text 84 55 "4" center bold size=7
circle 180 57.6 9 thin fill=white
text 180 55 "5" center bold size=7
circle 276 57.6 9 thin fill=pink
text 276 55 "6" center bold size=7
circle 372 57.6 9 thin fill=grey
text 372 55 "7" center bold size=7
poly 49 16.1 71 16.1 71 31.1 49 31.1 thin fill=white
text 60 21.1 "0" center bold size=7
poly 97 16.1 119 16.1 119 31.1 97 31.1 thin fill=cream
text 108 21.1 "1" center bold size=7
poly 145 16.1 167 16.1 167 31.1 145 31.1 thin fill=white
text 156 21.1 "2" center bold size=7
poly 193 16.1 215 16.1 215 31.1 193 31.1 thin fill=white
text 204 21.1 "3" center bold size=7
poly 241 16.1 263 16.1 263 31.1 241 31.1 thin fill=cream
text 252 21.1 "4" center bold size=7
poly 289 16.1 311 16.1 311 31.1 289 31.1 thin fill=cream
text 300 21.1 "5" center bold size=7
poly 337 16.1 359 16.1 359 31.1 337 31.1 thin fill=white
text 348 21.1 "6" center bold size=7
poly 385 16.1 407 16.1 407 31.1 385 31.1 thin fill=white
text 396 21.1 "7" center bold size=7
text 242 125 "slot 0: collision" left size=6.6
text 119 93 "slot 1: station 1 sends" right size=6.6
text 337 93 "slot 2: collision" left size=6.6
text 264 63 "slot 3: collision" right size=6.4
text 384 63 "slot 6: idle" left size=6.4
text 252 7 "slot 4" center size=6.4
text 300 7 "slot 5" center size=6.4
text 108 7 "ready" center size=6.4
:::

At high load it is not useful to start at the root. If about q stations are ready, the search should begin at the level **i = log_{2}q**.

## 2.6.6 Wireless LAN protocols

A station in a wireless LAN usually cannot detect a collision while it is sending, because its own signal is about a million times stronger. The important point is the interference at the **receiver**, not at the sender.

- **Hidden terminal problem:** A sends to B. C cannot hear A, so C believes that the channel is free, and also sends to B. The frames collide at B.
- **Exposed terminal problem:** B sends to A. C wants to send to D. C hears B and wrongly waits, although its transmission would not disturb A.

:::fig The hidden and the exposed terminal problem (circles: radio range of the senders)
type: draw
size: 460 125.6
circle 54 69.6 50 cons
circle 142 69.6 50 cons
circle 54 69.6 9 thin fill=blue
text 54 67 "A" center bold size=7.4
circle 98 69.6 9 thin fill=blue
text 98 67 "B" center bold size=7.4
circle 142 69.6 9 thin fill=blue
text 142 67 "C" center bold size=7.4
circle 186 69.6 9 thin fill=blue
text 186 67 "D" center bold size=7.4
arrow 64 69.6 88 69.6 navy
arrow 132 69.6 108 69.6 red
text 120 7 "(a) A and C are hidden from each other" center bold size=7
circle 332 69.6 50 cons
circle 376 69.6 50 cons
circle 288 69.6 9 thin fill=blue
text 288 67 "A" center bold size=7.4
circle 332 69.6 9 thin fill=blue
text 332 67 "B" center bold size=7.4
circle 376 69.6 9 thin fill=blue
text 376 67 "C" center bold size=7.4
circle 420 69.6 9 thin fill=blue
text 420 67 "D" center bold size=7.4
arrow 322 69.6 298 69.6 navy
arrow 386 69.6 410 69.6 red
text 354 7 "(b) B and C are exposed" center bold size=7
:::

**MACA (Multiple Access with Collision Avoidance):**

1. A sends a short **RTS** (request to send) frame to B. It contains the length of the data frame.
2. B answers with a **CTS** (clear to send) frame, which also contains the length.
3. When A has the CTS, it sends the data frame.

A station that hears the **RTS** is near A and must be silent until the CTS is back. A station that hears the **CTS** is near B and must be silent during the data frame. Two RTS frames can still collide; then the senders wait a random time (binary exponential backoff). IEEE 802.11 uses these ideas in **CSMA/CA**.

:::fig The MACA protocol
type: draw
size: 460 85
circle 40 43.6 10 thin fill=blue
text 40 41 "C" center bold size=7.4
circle 90 43.6 10 thin fill=cream
text 90 41 "A" center bold size=7.4
circle 160 43.6 10 thin fill=cream
text 160 41 "B" center bold size=7.4
circle 210 43.6 10 thin fill=blue
text 210 41 "D" center bold size=7.4
arrow 101 43.6 149 43.6 navy
arrow 79 43.6 51 43.6 navy
text 125 48 "RTS" center bold size=6.6
text 130 73 "(a) A sends RTS to B" center bold size=7
text 40 23 "hears RTS" center size=6.4
text 210 23 "" center size=6.4
circle 250 43.6 10 thin fill=blue
text 250 41 "C" center bold size=7.4
circle 300 43.6 10 thin fill=cream
text 300 41 "A" center bold size=7.4
circle 370 43.6 10 thin fill=cream
text 370 41 "B" center bold size=7.4
circle 420 43.6 10 thin fill=blue
text 420 41 "D" center bold size=7.4
arrow 359 43.6 311 43.6 red
arrow 381 43.6 409 43.6 red
text 335 48 "CTS" center bold size=6.6
text 340 73 "(b) B answers with CTS" center bold size=7
text 250 23 "" center size=6.4
text 420 23 "hears CTS" center size=6.4
text 130 7 "C must be silent until the CTS is back" center italic size=6.4
text 340 7 "D must be silent during the data frame" center italic size=6.4
:::

| Protocol | Carrier sense | Collisions | Best at |
|---|---|---|---|
| **Pure ALOHA** | No | Many (maximum 18.4%) | Very low load |
| **Slotted ALOHA** | No | Fewer (maximum 36.8%) | Low load |
| **CSMA** | Yes | Only within the propagation time | Short networks |
| **CSMA/CD** | Yes | Detected and stopped at once | Wired LANs |
| **Token ring, bit map** | Not needed | None | High load |
| **MACA, CSMA/CA** | Virtual (RTS, CTS) | Mostly avoided | Wireless LANs |

# 2.7 Practice (with answers)

:::panel
1. **Which framing method uses the pattern 01111110?** Flag bits with bit stuffing.
2. **Stuff the bits 111111.** 1111101.
3. **How many errors can a code with distance 5 correct?** 2, because 2d + 1 = 5.
4. **How many check bits does a Hamming code need for 64 data bits?** 7, because 64 + 7 + 1 = 72 ≤ 128.
5. **What is the CRC remainder if there is no error?** Zero.
6. **Why does stop-and-wait need a 1-bit sequence number?** To distinguish a new frame from a retransmission.
7. **Give the maximum windows for 4-bit numbers.** Go-back-n: 15. Selective repeat: 8.
8. **What is piggybacking?** An ack travels in an outgoing data frame.
9. **What is the maximum throughput of slotted ALOHA?** 1/e = 36.8% at G = 1.
10. **Which problem do RTS and CTS solve?** The hidden terminal problem.
:::

# Quick Revision

:::panel
- Services: unacknowledged connectionless, acknowledged connectionless, acknowledged connection-oriented.
- Framing: byte count, byte stuffing, bit stuffing, coding violations.
- Distance d + 1 detects d errors, 2d + 1 corrects d errors. Hamming: m + r + 1 ≤ 2^{r}.
- CRC: append r zeros, divide modulo 2, the remainder is the checksum.
- Stop-and-wait: one frame, timer, 1-bit number (ARQ).
- Utilization ≤ w/(1 + 2BD). Go-back-n: 2^{n} − 1. Selective repeat: 2^{n−1}.
- Static FDM: the delay is N times worse.
- Pure ALOHA S = G e^{−2G}; slotted S = G e^{−G}.
- CSMA: 1-persistent, nonpersistent, p-persistent. CSMA/CD: 2τ, binary exponential backoff.
- Collision-free: bit map, token, binary countdown. Limited contention: adaptive tree walk.
- Wireless: hidden and exposed terminals, MACA with RTS and CTS.
:::

# 2.8 Important Exam Questions

:::panel
1. Explain the design issues of the data link layer.
2. Explain the framing methods with examples. Write a program for bit stuffing.
3. Explain the Hamming code. Encode given data and correct a single error.
4. Explain CRC with an example of long division.
5. Explain parity, checksum and CRC as error-detecting codes.
6. Explain the stop-and-wait protocol for a noisy channel.
7. What is a sliding window? Explain the one-bit sliding window protocol and piggybacking.
8. Explain go-back-n and selective repeat. Compare them.
9. Explain static and dynamic channel allocation with the assumptions.
10. Explain pure and slotted ALOHA. Derive the throughput.
11. Explain the persistent and nonpersistent CSMA protocols and CSMA/CD.
12. Explain the collision-free protocols: bit map, token passing and binary countdown.
13. Explain the adaptive tree walk protocol.
14. Explain the hidden and exposed terminal problems and the MACA protocol.
:::

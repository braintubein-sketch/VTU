---
code: BCS502
subject: Computer Networks
scheme: VTU 2022 Scheme
module: 2
title: Data Link Layer and Media Access Control
syllabus: Data link layer: error detection and correction: introduction, block coding, cyclic codes. Data link control: DLC services: framing, flow control, error control, connectionless and connection-oriented; data link layer protocols; high-level data link control. Media access control: random access, controlled access. Checksum and point-to-point protocol. (Text: Behrouz A. Forouzan, Data Communications and Networking, 5th edition, chapters 10.1 to 10.4, 11.1 to 11.4, 12.1 to 12.2) 
---

# 2.1 Error Detection and Correction: Introduction

Networks must transfer data with acceptable accuracy. Bits can change on the way because of **interference**, which changes the shape of the signal.

## 2.1.1 Types of errors

:::fig Single-bit error and burst error (red: changed bits)
type: draw
size: 460 121.1
text 10 97 "single-bit error" left bold size=7.2
text 128 102 "sent" right size=6.8
text 128 80 "received" right size=6.8
poly 134.5 100.1 149.5 100.1 149.5 115.1 134.5 115.1 thin fill=blue
text 142 104.9 "0" center size=7.4
poly 149.5 100.1 164.5 100.1 164.5 115.1 149.5 115.1 thin fill=blue
text 157 104.9 "0" center size=7.4
poly 164.5 100.1 179.5 100.1 179.5 115.1 164.5 115.1 thin fill=blue
text 172 104.9 "0" center size=7.4
poly 179.5 100.1 194.5 100.1 194.5 115.1 179.5 115.1 thin fill=blue
text 187 104.9 "0" center size=7.4
poly 194.5 100.1 209.5 100.1 209.5 115.1 194.5 115.1 thin fill=blue
text 202 104.9 "1" center size=7.4
poly 209.5 100.1 224.5 100.1 224.5 115.1 209.5 115.1 thin fill=blue
text 217 104.9 "0" center size=7.4
poly 224.5 100.1 239.5 100.1 239.5 115.1 224.5 115.1 thin fill=blue
text 232 104.9 "1" center size=7.4
poly 239.5 100.1 254.5 100.1 254.5 115.1 239.5 115.1 thin fill=blue
text 247 104.9 "0" center size=7.4
poly 134.5 78.1 149.5 78.1 149.5 93.1 134.5 93.1 thin fill=blue
text 142 82.9 "0" center size=7.4
poly 149.5 78.1 164.5 78.1 164.5 93.1 149.5 93.1 thin fill=blue
text 157 82.9 "0" center size=7.4
poly 164.5 78.1 179.5 78.1 179.5 93.1 164.5 93.1 thin fill=blue
text 172 82.9 "0" center size=7.4
poly 179.5 78.1 194.5 78.1 194.5 93.1 179.5 93.1 thin fill=blue
text 187 82.9 "0" center size=7.4
poly 194.5 78.1 209.5 78.1 209.5 93.1 194.5 93.1 thin fill=pink
text 202 82.9 "0" center bold size=7.4
poly 209.5 78.1 224.5 78.1 224.5 93.1 209.5 93.1 thin fill=blue
text 217 82.9 "0" center size=7.4
poly 224.5 78.1 239.5 78.1 239.5 93.1 224.5 93.1 thin fill=blue
text 232 82.9 "1" center size=7.4
poly 239.5 78.1 254.5 78.1 254.5 93.1 239.5 93.1 thin fill=blue
text 247 82.9 "0" center size=7.4
text 10 43 "burst error, length 5" left bold size=7.2
text 128 48 "sent" right size=6.8
text 128 26 "received" right size=6.8
poly 134.5 46.1 149.5 46.1 149.5 61.1 134.5 61.1 thin fill=blue
text 142 50.9 "0" center size=7.4
poly 149.5 46.1 164.5 46.1 164.5 61.1 149.5 61.1 thin fill=blue
text 157 50.9 "1" center size=7.4
poly 164.5 46.1 179.5 46.1 179.5 61.1 164.5 61.1 thin fill=blue
text 172 50.9 "0" center size=7.4
poly 179.5 46.1 194.5 46.1 194.5 61.1 179.5 61.1 thin fill=blue
text 187 50.9 "0" center size=7.4
poly 194.5 46.1 209.5 46.1 209.5 61.1 194.5 61.1 thin fill=blue
text 202 50.9 "0" center size=7.4
poly 209.5 46.1 224.5 46.1 224.5 61.1 209.5 61.1 thin fill=blue
text 217 50.9 "1" center size=7.4
poly 224.5 46.1 239.5 46.1 239.5 61.1 224.5 61.1 thin fill=blue
text 232 50.9 "0" center size=7.4
poly 239.5 46.1 254.5 46.1 254.5 61.1 239.5 61.1 thin fill=blue
text 247 50.9 "0" center size=7.4
poly 254.5 46.1 269.5 46.1 269.5 61.1 254.5 61.1 thin fill=blue
text 262 50.9 "0" center size=7.4
poly 269.5 46.1 284.5 46.1 284.5 61.1 269.5 61.1 thin fill=blue
text 277 50.9 "1" center size=7.4
poly 284.5 46.1 299.5 46.1 299.5 61.1 284.5 61.1 thin fill=blue
text 292 50.9 "0" center size=7.4
poly 299.5 46.1 314.5 46.1 314.5 61.1 299.5 61.1 thin fill=blue
text 307 50.9 "0" center size=7.4
poly 314.5 46.1 329.5 46.1 329.5 61.1 314.5 61.1 thin fill=blue
text 322 50.9 "0" center size=7.4
poly 329.5 46.1 344.5 46.1 344.5 61.1 329.5 61.1 thin fill=blue
text 337 50.9 "0" center size=7.4
poly 344.5 46.1 359.5 46.1 359.5 61.1 344.5 61.1 thin fill=blue
text 352 50.9 "1" center size=7.4
poly 359.5 46.1 374.5 46.1 374.5 61.1 359.5 61.1 thin fill=blue
text 367 50.9 "1" center size=7.4
poly 134.5 24.1 149.5 24.1 149.5 39.1 134.5 39.1 thin fill=blue
text 142 28.9 "0" center size=7.4
poly 149.5 24.1 164.5 24.1 164.5 39.1 149.5 39.1 thin fill=blue
text 157 28.9 "1" center size=7.4
poly 164.5 24.1 179.5 24.1 179.5 39.1 164.5 39.1 thin fill=blue
text 172 28.9 "0" center size=7.4
poly 179.5 24.1 194.5 24.1 194.5 39.1 179.5 39.1 thin fill=pink
text 187 28.9 "1" center bold size=7.4
poly 194.5 24.1 209.5 24.1 209.5 39.1 194.5 39.1 thin fill=blue
text 202 28.9 "0" center size=7.4
poly 209.5 24.1 224.5 24.1 224.5 39.1 209.5 39.1 thin fill=pink
text 217 28.9 "0" center bold size=7.4
poly 224.5 24.1 239.5 24.1 239.5 39.1 224.5 39.1 thin fill=blue
text 232 28.9 "0" center size=7.4
poly 239.5 24.1 254.5 24.1 254.5 39.1 239.5 39.1 thin fill=pink
text 247 28.9 "1" center bold size=7.4
poly 254.5 24.1 269.5 24.1 269.5 39.1 254.5 39.1 thin fill=blue
text 262 28.9 "0" center size=7.4
poly 269.5 24.1 284.5 24.1 284.5 39.1 269.5 39.1 thin fill=blue
text 277 28.9 "1" center size=7.4
poly 284.5 24.1 299.5 24.1 299.5 39.1 284.5 39.1 thin fill=blue
text 292 28.9 "0" center size=7.4
poly 299.5 24.1 314.5 24.1 314.5 39.1 299.5 39.1 thin fill=blue
text 307 28.9 "0" center size=7.4
poly 314.5 24.1 329.5 24.1 329.5 39.1 314.5 39.1 thin fill=blue
text 322 28.9 "0" center size=7.4
poly 329.5 24.1 344.5 24.1 344.5 39.1 329.5 39.1 thin fill=blue
text 337 28.9 "0" center size=7.4
poly 344.5 24.1 359.5 24.1 359.5 39.1 344.5 39.1 thin fill=blue
text 352 28.9 "1" center size=7.4
poly 359.5 24.1 374.5 24.1 374.5 39.1 359.5 39.1 thin fill=blue
text 367 28.9 "1" center size=7.4
line 180 19.6 254 19.6 red
text 217 7 "length of the burst: 5 bits" center size=6.6
:::

- **Single-bit error:** only **one** bit of a data unit is changed from 1 to 0 or from 0 to 1.
- **Burst error:** **two or more** bits of the data unit have changed. The length of the burst is measured from the first to the last corrupted bit; some bits in between may be correct.

A burst error is more likely than a single-bit error, because the noise normally lasts longer than one bit. The number of affected bits depends on the **data rate** and on the **duration of the noise**.

:::note Example 1 (length of a burst)
A noise of 1/100 s disturbs a line. How many bits can be affected at (a) 1 kbps and (b) 1 Mbps?
(a) 1000 × 0.01 = **10 bits**. (b) 10^{6} × 0.01 = **10 000 bits**.
:::

## 2.1.2 Redundancy, detection and correction

- **Redundancy** is the central idea: some extra bits are sent with the data. They are added by the sender and removed by the receiver.
- **Error detection:** we only look whether an error has occurred: yes or no. The number of errors does not matter.
- **Error correction:** we need the **exact number** of corrupted bits and their **location**. It is more difficult. For one error in 8 bits there are 8 possible locations; for two errors there are 28.
- **Coding:** redundancy is achieved by **block coding** or by **convolution coding**.

| Method of correction | How |
|---|---|
| **Forward error correction** | The receiver guesses the message with the help of the redundant bits |
| **Retransmission** | The receiver detects the error and asks the sender to send the message again |

# 2.2 Block Coding

The message is divided into blocks of k bits, the **datawords**. To each block r redundant bits are added. The result has n = k + r bits and is called a **codeword**.

- There are 2^{k} datawords and 2^{n} codewords. Because n > k, the number of possible codewords is larger: **2^{n} − 2^{k} codewords are not used**. They are invalid (illegal).

## 2.2.1 Error detection

The receiver can detect a change in a codeword if (1) it has a list of the valid codewords and (2) the original codeword has changed to an **invalid** one.

:::fig Error detection with block coding
type: draw
size: 460 109
poly 10 7 160 7 160 103 10 103 thin fill=white
poly 300 7 450 7 450 103 300 103 thin fill=white
text 85 88.4 "Sender: encoder" center bold size=7.4
text 375 88.4 "Receiver: decoder" center bold size=7.4
poly 50 66.5 120 66.5 120 83.5 50 83.5 thin fill=blue
text 85 72.6 "k bits dataword" center size=6.6
arrow 85 66 85 57 navy
poly 50 38 120 38 120 56 50 56 thin fill=lav
text 85 44.5 "generator" center bold size=7
arrow 85 38 85 29 navy
poly 43 11.5 127 11.5 127 28.5 43 28.5 thin fill=cream
text 85 17.6 "n bits codeword" center size=6.6
poly 333 11.5 417 11.5 417 28.5 333 28.5 thin fill=cream
text 375 17.6 "n bits codeword" center size=6.6
arrow 375 29 375 38 navy
poly 340 38 410 38 410 56 340 56 thin fill=lav
text 375 44.5 "checker" center bold size=7
arrow 375 57 375 66 navy
poly 340 66.5 410 66.5 410 83.5 340 83.5 thin fill=blue
text 375 72.6 "k bits dataword" center size=6.6
arrow 411 47 436 47 red
text 437 34.4 "discard" right size=6.4
arrow 128 20 332 20 navy
text 230 24.4 "unreliable transmission" center size=7
:::

| Dataword (k = 2) | Codeword (n = 3) |
|---|---|
| 00 | 000 |
| 01 | 011 |
| 10 | 101 |
| 11 | 110 |

The sender codes 01 as 011. Three cases: (1) the receiver gets 011: valid, it takes 01. (2) 111 arrives (one bit changed): not valid, it is **discarded**. (3) 000 arrives (two bits changed): this is a valid codeword, so the receiver wrongly takes 00. **Two errors make this code useless.** An error-detecting code detects only the types of errors for which it was designed.

## 2.2.2 Hamming distance

The **Hamming distance d(x, y)** between two words of the same size is the number of the corresponding bits that are different. It is found by an XOR of the two words and counting the 1s.

- d(110, 011) = 2, because 110 XOR 011 = 101 has two 1s. d(11010, 10011) = 2.
- It is the number of bits that were corrupted on the way. If it is not zero, the codeword was corrupted.

**Minimum Hamming distance d_{min}** is the smallest distance between all possible pairs of codewords.

:::panel
To guarantee the **detection** of up to s errors: **d_{min} = s + 1**
To guarantee the **correction** of up to t errors: **d_{min} = 2t + 1**
:::

:::fig Geometric meaning of the minimum Hamming distance (x, y: valid codewords)
type: draw
size: 460 113.6
circle 93 63.6 44 thin fill=blue
circle 93 63.6 2 thick
circle 137 63.6 2 thick
text 93 67 "x" center bold size=8
text 145 67 "y" center bold size=8
arrow 93 63.6 62.2 32.8 red
text 75.2 33.2 "radius s" left size=6.4
text 115 7 "(a) detection: distance = s + 1" center bold size=7.2
circle 313 63.6 30 thin fill=blue
circle 377 63.6 30 thin fill=green
circle 313 63.6 2 thick
circle 377 63.6 2 thick
text 313 67 "x" center bold size=8
text 377 67 "y" center bold size=8
arrow 313 63.6 292 42.6 red
text 304 45 "radius t" left size=6.4
text 345 7 "(b) correction: distance = 2t + 1" center bold size=7.2
:::

**Why?** If s errors occur, the distance between the sent and the received word is s. With d_{min} = s + 1 the received word cannot be another valid codeword. Geometrically, all words with up to s errors lie in a circle of radius s around the codeword, and no other valid codeword is in this circle.

:::note Example 2 (minimum distance)
(a) Find d_{min} of the code 00000, 00111, 11001, 11110. (b) How many errors can it detect and how many can it correct? (c) A code has d_{min} = 4. What can it do?
(a) d(00000, 00111) = 3, d(00000, 11001) = 3, d(00000, 11110) = 4, d(00111, 11001) = 4, d(00111, 11110) = 3, d(11001, 11110) = 3. So **d_{min} = 3**.
(b) It detects up to s = **2** errors or corrects t = **1** error.
(c) It detects up to **3** errors but corrects only **1**. For correction d_{min} should be odd.
:::

## 2.2.3 Linear block codes

Almost all block codes used today are **linear**: the XOR of two valid codewords gives another valid codeword. The **minimum Hamming distance** of a linear code is the number of 1s in the nonzero valid codeword with the **smallest number of 1s**.

**Parity-check code.** A k-bit dataword becomes an n-bit codeword with n = k + 1. The extra bit, the **parity bit**, makes the total number of 1s **even**. Its d_{min} is 2, so it is a **single-bit error-detecting code**.

- **Encoder:** r_{0} = a_{3} + a_{2} + a_{1} + a_{0} (modulo 2).
- **Checker:** the **syndrome** s_{0} = b_{3} + b_{2} + b_{1} + b_{0} + q_{0} (modulo 2). If it is 0, the dataword is accepted; if it is 1, it is discarded.

:::note Example 3 (parity check)
The dataword 1101 is sent. What does the receiver conclude in each case? (a) No error. (b) a_{1} is changed. (c) r_{0} is changed. (d) r_{0} and a_{3} are changed. (e) a_{3}, a_{2} and a_{1} are changed.
Parity bit: 1 + 1 + 0 + 1 = 1 (mod 2), so the codeword is **11011**.
(a) 11011: syndrome 0, the dataword **1101 is accepted**. (b) 11111: syndrome 1, discarded. (c) 11010: syndrome 1, discarded, although the data bits were correct.
(d) 01010: syndrome 0, so the **wrong** dataword 0101 is accepted: an even number of errors is not detected. (e) 00111: syndrome 1, discarded.
A parity-check code detects an **odd** number of errors.
:::

**Hamming code.** It can correct single-bit errors.

The bits are numbered from 1. The positions that are powers of 2 (1, 2, 4, 8, ...) are **check bits**; the rest are the data bits. Each check bit makes the parity of a group of bits even. The bit k is checked by the check bits whose numbers add up to k: 11 = 1 + 2 + 8.

- P1 checks 1, 3, 5, 7, 9, 11; P2 checks 2, 3, 6, 7, 10, 11;
- P4 checks 4, 5, 6, 7; P8 checks 8, 9, 10, 11.

The receiver computes the checks again. The set of the results is the **error syndrome**. If it is zero, the word is accepted; otherwise it gives the **position** of the wrong bit, which is inverted.

:::note Example 4 (Hamming code)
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

:::note Example 5 (number of check bits)
How many check bits are needed for 16 data bits?
r = 4: 16 + 4 + 1 = 21 > 16, not enough. r = 5: 16 + 5 + 1 = 22 ≤ 32. So **5 check bits**; the code rate is 16/21 = 76%.
:::

# 2.3 Cyclic Codes

**Cyclic codes** are linear block codes with one extra property: if a codeword is **rotated (cyclically shifted)**, the result is another codeword. Example: if 1011000 is a codeword and we shift it left, then 0110001 is also a codeword.

## 2.3.1 Cyclic redundancy check (CRC)

CRC is a class of cyclic codes that is used in LANs and WANs.

:::fig CRC encoder and decoder
type: draw
size: 460 125
text 112 113 "Sender" center bold size=7.6
text 348 113 "Receiver" center bold size=7.6
poly 40 89.1 120 89.1 120 106.1 40 106.1 thin fill=blue
text 80 95.1 "dataword 1010" center size=7
poly 120 89.1 160 89.1 160 106.1 120 106.1 thin fill=grey
text 140 95.1 "000" center size=7
arrow 110 87.6 110 73.6 navy
poly 64 52.6 156 52.6 156 72.6 64 72.6 thin fill=lav
text 110 60.1 "divide by 1011" center bold size=7
arrow 110 51.6 110 37.6 navy
text 116 40 "remainder 011" left size=6.6
poly 40 19.1 120 19.1 120 36.1 40 36.1 thin fill=blue
text 80 25.1 "1010" center size=7
poly 120 19.1 160 19.1 160 36.1 120 36.1 thin fill=cream
text 140 25.1 "011" center size=7
text 110 7 "codeword" center size=6.8
poly 278 19.1 358 19.1 358 36.1 278 36.1 thin fill=blue
text 318 25.1 "1010" center size=7
poly 358 19.1 398 19.1 398 36.1 358 36.1 thin fill=cream
text 378 25.1 "011" center size=7
arrow 348 37.6 348 51.6 navy
poly 302 52.6 394 52.6 394 72.6 302 72.6 thin fill=lav
text 348 60.1 "divide by 1011" center bold size=7
arrow 348 73.6 348 87.6 navy
text 354 76 "syndrome" left size=6.6
poly 283 89.1 413 89.1 413 106.1 283 106.1 thin fill=green
text 348 95.2 "000: accept, else discard" center size=6.8
arrow 162 27.6 276 27.6 navy
text 219 31 "unreliable line" center size=6.6
:::

- **Encoder:** the dataword has k bits and the codeword n bits. The dataword is augmented by **n − k zeros** and divided (modulo 2) by the **divisor (generator)**, which has n − k + 1 bits and is agreed upon. The quotient is discarded; the **remainder** is appended to the dataword.
- **Decoder:** the received codeword is divided by the same generator. The remainder is the **syndrome**. If it is all 0s, the dataword is accepted; otherwise it is discarded.
- **Modulo-2 division:** addition and subtraction are both the XOR operation, without a carry. If the leftmost bit of the part that is divided is 0, an all-0 divisor is used.

:::note Example 6 (CRC encoder and decoder)
The dataword is 1010 and the divisor 1011. (a) Find the codeword. (b) Check the codeword without an error. (c) The codeword 1000011 is received.
:::

```
(a) encoder                   (b) no error                  (c) one bit changed
          1001                          1001                          1011
1011 ) 1010000                1011 ) 1010011                1011 ) 1000011
       1011                          1011                          1011
        0010                          0010                          0110
        0000                          0000                          0000
         0100                          0101                          1101
         0000                          0000                          1011
          1000                          1011                          1101
          1011                          1011                          1011
           011  remainder                000  syndrome                 110  syndrome
```

(a) The remainder is 011, so the codeword is **1010011**. (b) The syndrome is 000: the dataword **1010 is accepted**. (c) The syndrome is 110, not zero: the word is **discarded**.

:::note Example 7 (CRC by long division)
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

## 2.3.2 Polynomials

A pattern of 0s and 1s can be written as a **polynomial** with the coefficients 0 and 1. The power of each term shows the position of the bit. Example: 1000011 is x^{6} + x + 1. The **degree** is the highest power.

- **Adding and subtracting** is the same: combine the terms and delete pairs of identical terms.
- **Multiplying and dividing** terms: add or subtract the powers. **Shifting** left by m bits means multiplying by x^{m}.

With d(x) = dataword, g(x) = **generator**, c(x) = codeword, s(x) = syndrome and e(x) = error:

:::panel
Received codeword = c(x) + e(x). **If s(x) is not 0, one or more bits are corrupted.**
If s(x) = 0, either no bit is corrupted, or some bits are corrupted but the decoder failed to detect them, because **e(x) is divisible by g(x)**.
:::

| Type of error | Condition for detection |
|---|---|
| **Single-bit**, e(x) = x^{i} | g(x) has more than one term and the coefficient of x^{0} is 1 |
| **Two isolated single-bit errors**, x^{j} + x^{i} | g(x) cannot divide x^{t} + 1, with t between 2 and n − 1 |
| **Odd number of errors** | g(x) has the factor x + 1 |
| **Burst of length L ≤ r** (r = degree of g) | All are detected |
| **Burst of length L = r + 1** | Detected with the probability 1 − (1/2)^{r−1} |
| **Burst of length L > r + 1** | Detected with the probability 1 − (1/2)^{r} |

**A good generator:** (1) has at least two terms; (2) the coefficient of x^{0} is 1; (3) does not divide x^{t} + 1 for t between 2 and n − 1; (4) has the factor x + 1.

| Name | Polynomial | Used in |
|---|---|---|
| **CRC-8** | x^{8} + x^{2} + x + 1 | ATM header |
| **CRC-10** | x^{10} + x^{9} + x^{5} + x^{4} + x^{2} + 1 | ATM AAL |
| **CRC-16 (CCITT)** | x^{16} + x^{12} + x^{5} + 1 | HDLC |
| **CRC-32** | x^{32} + x^{26} + x^{23} + x^{22} + x^{16} + x^{12} + x^{11} + x^{10} + x^{8} + x^{7} + x^{5} + x^{4} + x^{2} + x + 1 | LANs (Ethernet) |

**Advantages of cyclic codes:** very good at detecting single-bit errors, double errors, an odd number of errors and burst errors; easy to implement in hardware with **shift registers** and XOR gates, so they are very fast.

### Program 8: CRC-CCITT (16 bits)

**Question.** Write a program for an error-detecting code with CRC-CCITT (16 bits).

```
class Crc16 {
    static final String GEN = "10001000000100001";        // x^16 + x^12 + x^5 + 1

    static String divide(String bits) {                   // modulo 2 division
        char[] w = bits.toCharArray();
        for (int i = 0; i + GEN.length() <= w.length; i++)
            if (w[i] == '1')
                for (int j = 0; j < GEN.length(); j++)
                    w[i + j] = w[i + j] == GEN.charAt(j) ? '0' : '1';      // XOR
        return new String(w, w.length - 16, 16);          // remainder: last 16 bits
    }
    static void check(String word) {
        String s = divide(word);
        System.out.println("Received " + word + "\n  syndrome " + s
                + (s.contains("1") ? "  ERROR: discarded" : "  accepted"));
    }
    public static void main(String[] args) {
        String data = args[0];
        String crc = divide(data + "0".repeat(16));       // 16 zeros are added
        String sent = data + crc;
        System.out.println("Dataword " + data + "\nRemainder " + crc);
        System.out.println("Codeword " + sent);
        check(sent);
        char[] e = sent.toCharArray();
        e[3] = e[3] == '0' ? '1' : '0';                   // the line changes one bit
        check(new String(e));
    }
}
```

**Output:**

```
Dataword 1011001110001011
Remainder 0110101110111101
Codeword 10110011100010110110101110111101
Received 10110011100010110110101110111101
  syndrome 0000000000000000  accepted
Received 10100011100010110110101110111101
  syndrome 0000001101110011  ERROR: discarded
```

Run with `java Crc16 1011001110001011`.

# 2.4 Checksum

The **checksum** is an error-detecting technique that can be applied to a message of any length. In the Internet it is mostly used at the **network and transport layer**, not at the data-link layer.

- **Sender:** the message is divided into m-bit units. The generator creates an extra m-bit unit, the **checksum**, which is sent with the message.
- **Receiver:** the checker creates a new checksum from the message and the sent checksum. If it is all 0s, the message is accepted.

**Concept.** The data are 5, 9, 13, 2, 8 (4-bit numbers). The sum is 37. The sender sends (5, 9, 13, 2, 8, **37**), and the receiver adds the numbers and compares. But 37 needs 6 bits. Solution: **one's complement arithmetic**. Numbers from 0 to 2^{m} − 1 are represented with m bits; if a number has more bits, the extra leftmost bits are added to the m rightmost bits (**wrapping**): 37 = 100101, so 0101 + 10 = 0111 = **7**.

It is even easier if the sender sends the **complement** of the sum: 15 − 7 = **8**. The receiver adds all: 5 + 9 + 13 + 2 + 8 + 8 = 45 = 101101, wrapped 1101 + 10 = 1111. The complement is 0000: **no error**.

| Step | Sender (Internet checksum) | Receiver |
|---|---|---|
| 1 | Divide the message into **16-bit** words | Divide the message and the checksum into 16-bit words |
| 2 | Set the checksum word to 0 | Add all words with one's complement addition |
| 3 | Add all words with one's complement addition | Complement the sum: this is the new checksum |
| 4 | Complement the sum: this is the **checksum** | If it is 0, accept the message; otherwise reject it |
| 5 | Send the checksum with the data | |

:::note Example 9 (Internet checksum)
Find the checksum of the words E34F, 8B12 and 4C27 (hexadecimal).
E34F + 8B12 = 16E61; add the carry: 6E61 + 1 = 6E62. 6E62 + 4C27 = BA89. Complement: **4576**.
Check at the receiver: BA89 + 4576 = FFFF, so no error is detected.
:::

**Performance.** It is not as strong as the CRC. If one word is increased and another is decreased by the same amount, or if words are exchanged, the sum does not change, and the error is not detected. **Fletcher** and **Adler** checksums weight each data item according to its position and solve this problem. But the tendency in the Internet is to replace the checksum with a CRC.

# 2.5 Data Link Control Services

**Data link control (DLC)** deals with the communication between two **adjacent nodes** (node-to-node). Its functions are **framing**, **flow control** and **error control**.

## 2.5.1 Framing

Framing separates a message from one source to a destination by adding a sender address and a destination address. If the whole message were one frame, a single-bit error would require the retransmission of the whole message. So a message is divided into smaller frames.

- **Fixed-size framing:** no boundaries are needed; the size is the delimiter. Example: ATM cells.
- **Variable-size framing:** the end of one frame and the beginning of the next must be defined. Two approaches: **character-oriented** and **bit-oriented**.

**Character-oriented (byte-oriented) framing.** The data are 8-bit characters. An 8-bit **flag** is added at the beginning and the end of the frame. If the pattern of the flag appears in the data, the receiver would think that the frame has ended. Solution: **byte stuffing (character stuffing)**.

:::fig Byte stuffing and unstuffing
type: draw
size: 460 116
poly 118 93 162 93 162 110 118 110 thin fill=blue
text 140 99.1 "data" center size=6.8
poly 162 93 196 93 196 110 162 110 thin fill=pink
text 179 99.1 "FLAG" center size=6.8
poly 196 93 240 93 240 110 196 110 thin fill=blue
text 218 99.1 "data" center size=6.8
poly 240 93 274 93 274 110 240 110 thin fill=pink
text 257 99.1 "ESC" center size=6.8
poly 274 93 318 93 318 110 274 110 thin fill=blue
text 296 99.1 "data" center size=6.8
text 108 96.4 "data from the upper layer" right size=6.6
poly 70 49 98 49 98 66 70 66 thin fill=lav
text 84 55.1 "Flag" center size=6.6
poly 98 49 136 49 136 66 98 66 thin fill=cream
text 117 55.1 "Header" center size=6.6
poly 136 49 176 49 176 66 136 66 thin fill=blue
text 156 55.1 "data" center size=6.6
poly 176 49 206 49 206 66 176 66 thin fill=pink
text 191 55.1 "ESC" center size=6.6
poly 206 49 236 49 236 66 206 66 thin fill=pink
text 221 55.1 "FLAG" center size=6.6
poly 236 49 276 49 276 66 236 66 thin fill=blue
text 256 55.1 "data" center size=6.6
poly 276 49 306 49 306 66 276 66 thin fill=pink
text 291 55.1 "ESC" center size=6.6
poly 306 49 336 49 336 66 306 66 thin fill=pink
text 321 55.1 "ESC" center size=6.6
poly 336 49 376 49 376 66 336 66 thin fill=blue
text 356 55.1 "data" center size=6.6
poly 376 49 414 49 414 66 376 66 thin fill=cream
text 395 55.1 "Trailer" center size=6.6
poly 414 49 442 49 442 66 414 66 thin fill=lav
text 428 55.1 "Flag" center size=6.6
text 62 56.9 "frame" right size=6.6
text 62 47.9 "that is sent" right size=6.6
arrow 215 91.5 215 69.5 navy
text 222 74.9 "stuff: one ESC before each FLAG and ESC" left size=6.6
poly 118 7 162 7 162 24 118 24 thin fill=blue
text 140 13.1 "data" center size=6.8
poly 162 7 196 7 196 24 162 24 thin fill=pink
text 179 13.1 "FLAG" center size=6.8
poly 196 7 240 7 240 24 196 24 thin fill=blue
text 218 13.1 "data" center size=6.8
poly 240 7 274 7 274 24 240 24 thin fill=pink
text 257 13.1 "ESC" center size=6.8
poly 274 7 318 7 318 24 274 24 thin fill=blue
text 296 13.1 "data" center size=6.8
arrow 215 47.5 215 26.5 red
text 222 31.9 "unstuff: remove the extra ESC" left size=6.6
text 108 10.4 "data to the upper layer" right size=6.6
:::

**Byte stuffing** is the process of adding one extra byte, the **escape character (ESC)**, whenever there is a flag or an escape character in the text. The receiver removes the ESC and takes the next character as data.

**Bit-oriented framing.** The data are a sequence of bits. The flag is the 8-bit pattern **01111110**. **Bit stuffing** is the process of adding one extra 0 whenever **five consecutive 1s follow a 0** in the data, so that the receiver does not mistake the pattern for a flag. The stuffed bit is added even if the next bit is a 0.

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

:::note Example 10 (stuffing by hand)
(a) Stuff the bits 01111110111111110. (b) The receiver gets 0111110111110011 between the flags. Remove the stuffed bits.
(a) A 0 is inserted after each run of five 1s: 0 11111 [0] 1 0 11111 [0] 111 0 = **0111110101111101110**.
(b) 0 11111 [0] 11111 [0] 011 → **01111111111011**.
:::

## 2.5.2 Flow control and error control

- **Flow control:** a set of procedures that restricts the amount of data that the sender can send before it waits for an acknowledgement. If the items are produced faster than they can be consumed, the consumer is overwhelmed. It is normally implemented with two **buffers** (memory), one at the sender and one at the receiver. When the buffer of the receiver is full, it tells the sender to stop.
- **Error control:** both **error detection and retransmission**. A **CRC** is added to the frame header (or trailer) by the sender and checked by the receiver. Two methods: (1) a corrupted frame is silently discarded, and a good one is passed to the network layer (wired LANs, Ethernet); (2) as before, but an **acknowledgement** is sent for a good frame.
- Both can be combined: the acknowledgement for error control also says that the receiver is ready for the next frame.

## 2.5.3 Connectionless and connection-oriented protocols

- **Connectionless protocol:** the frames are sent without any relationship between them; each frame is independent. There is no connection between the **frames** (not between the nodes). The frames are not numbered. Most LAN protocols are connectionless.
- **Connection-oriented protocol:** a **logical connection** is established between the two nodes. All the frames that are related are numbered and sent in order, and then the connection is terminated. It is rare in wired LANs, but found in point-to-point protocols, some wireless LANs and WANs.

# 2.6 Data Link Layer Protocols

Four protocols are traditionally defined: **Simple**, **Stop-and-Wait**, **Go-Back-N** and **Selective-Repeat**. The behaviour is shown by a **finite state machine (FSM)**: a machine with a finite number of states that is always in one of them until an **event** occurs. Each event has two reactions: a list of **actions** and the **next state**.

## 2.6.1 The Simple protocol

It has **neither flow control nor error control**. We assume that the receiver can handle every frame immediately.

- **Sender site:** waits until its network layer has a packet, makes a frame and sends it.
- **Receiver site:** waits until a frame arrives, extracts the packet and delivers it to the network layer.

Each site has only one state, **ready**.

## 2.6.2 The Stop-and-Wait protocol

It uses **both flow control and error control**. The sender sends **one frame at a time** and waits for an acknowledgement before it sends the next one. A CRC is added to each data frame. The sender keeps a **copy** of the frame and starts a **timer**.

:::fig Sender of the Stop-and-Wait protocol
type: draw
size: 460 139
circle 140 71.6 26 thin fill=green
text 140 66.4 "Ready" center bold size=7
circle 345 71.6 26 thin fill=pink
text 345 66.4 "Blocking" center bold size=7
pline 162.0 87.6 167.5 89.9 172.9 92.2 178.4 94.4 183.9 96.5 189.3 98.6 194.8 100.5 200.3 102.3 205.7 103.9 211.2 105.4 216.7 106.7 222.1 107.7 227.6 108.5 233.1 109.1 238.5 109.5 244.0 109.6 249.5 109.5 254.9 109.1 260.4 108.5 265.9 107.7 271.3 106.7 276.8 105.4 282.3 103.9 287.7 102.3 293.2 100.5 298.7 98.6 304.1 96.5 309.6 94.4 315.1 92.2 320.5 89.9 326.0 87.6 navy
arrow 323 90.1 326 87.6 navy
text 244 127 "packet from the network layer" center bold size=6.8
text 244 115.5 "make a frame, save a copy, send it, start the timer" center size=6.6
pline 326.0 55.6 320.5 53.3 315.1 51 309.6 48.8 304.1 46.7 298.7 44.6 293.2 42.7 287.7 40.9 282.3 39.3 276.8 37.8 271.3 36.5 265.9 35.5 260.4 34.7 254.9 34.1 249.5 33.7 244.0 33.6 238.5 33.7 233.1 34.1 227.6 34.7 222.1 35.5 216.7 36.5 211.2 37.8 205.7 39.3 200.3 40.9 194.8 42.7 189.3 44.6 183.9 46.7 178.4 48.8 172.9 51 167.5 53.3 162.0 55.6 red
arrow 165 53.1 162 55.6 red
text 244 19 "error-free ACK arrives" center bold size=6.8
text 244 7 "stop the timer, discard the saved copy" center size=6.6
pline 358.0 94.6 361.6 93.1 365.1 91.5 368.5 90 371.8 88.5 375.0 86.9 378.0 85.4 380.8 83.9 383.3 82.3 385.5 80.8 387.4 79.3 389.1 77.7 390.3 76.2 391.3 74.7 391.8 73.1 392.0 71.6 391.8 70.1 391.3 68.5 390.3 67 389.1 65.5 387.4 63.9 385.5 62.4 383.3 60.9 380.8 59.3 378.0 57.8 375.0 56.3 371.8 54.7 368.5 53.2 365.1 51.7 361.6 50.1 358.0 48.6 navy
arrow 361 50.1 358 48.6 navy
text 398 83 "timeout: resend," left size=6.6
text 398 74 "restart the timer" left size=6.6
text 398 59 "corrupted ACK:" left size=6.6
text 398 50 "discard it" left size=6.6
arrow 92 71.6 113 71.6 navy
text 88 66.5 "start" right size=6.8
:::

**Sender states:**

- **Ready:** only waiting for a packet from the network layer. Then it makes a frame, saves a copy, starts the timer, sends the frame and goes to *blocking*.
- **Blocking:** three events are possible. (1) **Timeout:** send the saved copy again and restart the timer. (2) A **corrupted ACK** arrives: discard it. (3) An **error-free ACK** arrives: stop the timer, discard the copy and go to *ready*.

**Receiver:** always in the state *ready*. An error-free frame: deliver the packet and send an ACK. A corrupted frame: discard it. The silence of the receiver tells the sender that the frame was corrupted or lost.

**Problem:** if the ACK is lost, the frame is sent again, and the network layer of the receiver gets a **duplicate** packet. Solution: **sequence numbers** (0, 1, 0, 1, ...) for the data frames and **acknowledgement numbers** (1, 0, 1, 0, ...) for the ACKs. The acknowledgement number always gives the sequence number of the **next frame expected**.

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
text 82 159 "ack 1" center size=6.4
arrow 34 140.6 130 128.6 navy
text 82 139 "frame 1" center size=6.4
arrow 130 120.6 34 108.6 red
text 82 119 "ack 0" center size=6.4
arrow 34 100.6 130 88.6 navy
text 82 99 "frame 0" center size=6.4
arrow 130 80.6 34 68.6 red
text 82 79 "ack 1" center size=6.4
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
text 234 99 "ack 1" center size=6.4
arrow 186 80.6 282 68.6 navy
text 234 79 "frame 1" center size=6.4
arrow 282 60.6 186 48.6 red
text 234 59 "ack 0" center size=6.4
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
text 404 163 "ack 1" center size=6.4
line 372 148.6 380 156.6 red
line 372 156.6 380 148.6 red
arrow 338 120.6 434 108.6 navy
text 386 119 "frame 0 again" center size=6.4
arrow 434 96.6 338 84.6 red
text 386 95 "ack 1" center size=6.4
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

**Piggybacking:** for communication in both directions, the acknowledgement for the data that were received is carried by a data frame in the other direction. It makes the communication more efficient.

## 2.6.3 Sliding window: Go-Back-N and Selective-Repeat

In a **sliding window protocol** each outbound frame has a sequence number from 0 to 2^{n} − 1 (an n-bit field).

- **Sending window:** the numbers of the frames that the sender may send, or has sent and that are not yet acknowledged. These frames must be kept in **buffers** for a retransmission.
- **Receiving window:** the numbers of the frames that the receiver may accept. A frame outside the window is discarded.

- **Go-Back-N:** several frames are sent without waiting. The size of the send window is at most **2^{n} − 1**; the receive window is **1**. The ACKs are cumulative. After a timeout **all** outstanding frames are sent again.
- **Selective-Repeat:** only the damaged frame is sent again. Both windows have the same size, at most **2^{n−1}**.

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

### Program 11: Sliding window protocol

**Question.** Write a program to implement a sliding window protocol in the data link layer.

```
import java.util.Set;
import java.util.TreeSet;
class SlidingWindow {
    public static void main(String[] args) {
        int frames = Integer.parseInt(args[0]), window = Integer.parseInt(args[1]);
        Set<Integer> lost = new TreeSet<>();                // frames lost the first time
        for (int i = 2; i < args.length; i++) lost.add(Integer.parseInt(args[i]));
        int base = 0, sent = 0;                             // base: first frame without ACK
        while (base < frames) {
            int last = Math.min(base + window, frames) - 1;
            System.out.println("Send frames " + base + " to " + last);
            int expected = base;                            // receive window of size 1
            for (int f = base; f <= last; f++) {
                sent++;
                if (lost.remove(f)) System.out.println("  frame " + f + " is lost");
                else if (f == expected) expected++;         // in order: accepted
                else System.out.println("  frame " + f + " out of order, discarded");
            }
            if (expected > base) System.out.println("  ACK " + expected);
            if (expected <= last) System.out.println("  timeout: go back to " + expected);
            base = expected;                                // the window slides
        }
        System.out.println(frames + " frames delivered, " + sent + " frames sent");
    }
}
```

**Output:**

```
Send frames 0 to 3
  frame 2 is lost
  frame 3 out of order, discarded
  ACK 2
  timeout: go back to 2
Send frames 2 to 5
  frame 5 is lost
  ACK 5
  timeout: go back to 5
Send frames 5 to 7
  ACK 8
8 frames delivered, 11 frames sent
```

Run with `java SlidingWindow 8 4 2 5`: 8 frames, window 4, the frames 2 and 5 are lost the first time.

# 2.7 High-Level Data Link Control (HDLC)

**HDLC** is a **bit-oriented** protocol for point-to-point and multipoint links. It implements the Stop-and-Wait protocol. Today it is the basis of other protocols such as PPP.

## 2.7.1 Configurations and transfer modes

:::fig Transfer modes of HDLC
type: draw
size: 460 100.4
text 115 88.4 "(a) normal response mode" center bold size=7.4
poly 14 50 76 50 76 72 14 72 thin fill=blue
text 45 58.4 "Primary" center bold size=7.2
line 76 61 215 61 navy
line 125 61 125 29 navy
poly 94 7 156 7 156 29 94 29 thin fill=green
text 125 15.6 "Secondary 1" center size=6.8
line 190 61 190 29 navy
poly 159 7 221 7 221 29 159 29 thin fill=green
text 190 15.6 "Secondary 2" center size=6.8
arrow 84 73 140 73 navy
text 144 68.4 "command" left size=6.6
arrow 110 43 90 51 red
text 86 38.4 "response" right size=6.6
text 350 88.4 "(b) asynchronous balanced mode" center bold size=7.4
poly 254 38 316 38 316 60 254 60 thin fill=blue
text 285 46.4 "Combined" center bold size=7.2
poly 384 38 446 38 446 60 384 60 thin fill=blue
text 415 46.4 "Combined" center bold size=7.2
arrow 317 54 383 54 navy
arrow 383 44 317 44 red
text 350 58.4 "command, response" center size=6.4
text 350 29.4 "command, response" center size=6.4
:::

- **Normal response mode (NRM):** the configuration is **unbalanced**: one **primary** station and one or more **secondary** stations. The primary sends **commands**; a secondary can only **respond**. Used for point-to-point and multipoint links.
- **Asynchronous balanced mode (ABM):** the configuration is **balanced**. The link is point-to-point, and each station can work as a primary and a secondary (**combined station**). This is the common mode today.

## 2.7.2 Frames

There are three types: **information frames (I-frames)** carry user data and control information about them (piggybacking), **supervisory frames (S-frames)** carry only control information, and **unnumbered frames (U-frames)** are for managing the link.

:::fig The three types of HDLC frames
type: draw
size: 460 94
text 62 74.4 "I-frame" right bold size=7.2
poly 76 71 112 71 112 88 76 88 thin fill=grey
text 94 77.1 "Flag" center size=6.8
poly 112 71 158 71 158 88 112 88 thin fill=cream
text 135 77.1 "Address" center size=6.8
poly 158 71 204 71 204 88 158 88 thin fill=pink
text 181 77.1 "Control" center size=6.8
poly 204 71 314 71 314 88 204 88 thin fill=blue
text 259 77.1 "User information" center size=6.8
poly 314 71 354 71 354 88 314 88 thin fill=green
text 334 77.1 "FCS" center size=6.8
poly 354 71 390 71 390 88 354 88 thin fill=grey
text 372 77.1 "Flag" center size=6.8
text 62 42.4 "S-frame" right bold size=7.2
poly 76 39 112 39 112 56 76 56 thin fill=grey
text 94 45.1 "Flag" center size=6.8
poly 112 39 158 39 158 56 112 56 thin fill=cream
text 135 45.1 "Address" center size=6.8
poly 158 39 204 39 204 56 158 56 thin fill=pink
text 181 45.1 "Control" center size=6.8
poly 204 39 244 39 244 56 204 56 thin fill=green
text 224 45.1 "FCS" center size=6.8
poly 244 39 280 39 280 56 244 56 thin fill=grey
text 262 45.1 "Flag" center size=6.8
text 62 10.4 "U-frame" right bold size=7.2
poly 76 7 112 7 112 24 76 24 thin fill=grey
text 94 13.1 "Flag" center size=6.8
poly 112 7 158 7 158 24 112 24 thin fill=cream
text 135 13.1 "Address" center size=6.8
poly 158 7 204 7 204 24 158 24 thin fill=pink
text 181 13.1 "Control" center size=6.8
poly 204 7 314 7 314 24 204 24 thin fill=lav
text 259 13.1 "Management information" center size=6.8
poly 314 7 354 7 354 24 314 24 thin fill=green
text 334 13.1 "FCS" center size=6.8
poly 354 7 390 7 390 24 354 24 thin fill=grey
text 372 13.1 "Flag" center size=6.8
:::

| Field | Meaning |
|---|---|
| **Flag** | 01111110, marks the beginning and the end of the frame |
| **Address** | Address of the **secondary** station. From the primary: a *to* address; from the secondary: a *from* address. One or several bytes |
| **Control** | One or two bytes for flow and error control; defines the type of the frame |
| **Information** | User data from the network layer (I-frame) or management information (U-frame) |
| **FCS** | Frame check sequence: the error-detection field, a 2- or 4-byte CRC |

**Control field:**

:::fig The control field of the three frames (8 bits)
type: draw
size: 460 111.9
text 120 82.4 "I-frame" right bold size=7.2
poly 136 79 162 79 162 96 136 96 thin fill=grey
text 149 85.1 "0" center size=6.8
poly 162 79 240 79 240 96 162 96 thin fill=blue
text 201 85.1 "N(S)" center size=6.8
poly 240 79 268 79 268 96 240 96 thin fill=pink
text 254 85.1 "P/F" center size=6.8
poly 268 79 346 79 346 96 268 96 thin fill=green
text 307 85.1 "N(R)" center size=6.8
text 120 46.4 "S-frame" right bold size=7.2
poly 136 43 162 43 162 60 136 60 thin fill=grey
text 149 49.1 "1" center size=6.8
poly 162 43 188 43 188 60 162 60 thin fill=grey
text 175 49.1 "0" center size=6.8
poly 188 43 240 43 240 60 188 60 thin fill=cream
text 214 49.1 "Code" center size=6.8
poly 240 43 268 43 268 60 240 60 thin fill=pink
text 254 49.1 "P/F" center size=6.8
poly 268 43 346 43 346 60 268 60 thin fill=green
text 307 49.1 "N(R)" center size=6.8
text 120 10.4 "U-frame" right bold size=7.2
poly 136 7 162 7 162 24 136 24 thin fill=grey
text 149 13.1 "1" center size=6.8
poly 162 7 188 7 188 24 162 24 thin fill=grey
text 175 13.1 "1" center size=6.8
poly 188 7 240 7 240 24 188 24 thin fill=cream
text 214 13.1 "Code" center size=6.8
poly 240 7 268 7 268 24 240 24 thin fill=pink
text 254 13.1 "P/F" center size=6.8
poly 268 7 346 7 346 24 268 24 thin fill=cream
text 307 13.1 "Code" center size=6.8
text 149 99.9 "1 bit" center size=6.4
text 201 99.9 "3 bits" center size=6.4
text 254 99.9 "1 bit" center size=6.4
text 307 99.9 "3 bits" center size=6.4
:::

- **I-frame:** the first bit is 0. **N(S)** (3 bits) is the sequence number of the frame, from 0 to 7. **N(R)** is the acknowledgement number for piggybacking.
- **P/F bit:** it has a meaning only when it is 1. **Poll** when the frame is sent by the primary to a secondary, **final** when it is sent by a secondary to the primary.
- **S-frame:** the first two bits are 10. Two code bits give the type, and N(R) is the acknowledgement or negative acknowledgement number.

| Code | S-frame | Meaning |
|---|---|---|
| **00** | **Receive ready (RR)** | Acknowledges the receipt of a good frame or group of frames |
| **10** | **Receive not ready (RNR)** | Acknowledges, and says that the receiver is **busy**: a kind of congestion control |
| **01** | **Reject (REJ)** | NAK for Go-Back-N: the last frame is lost or damaged |
| **11** | **Selective reject (SREJ)** | NAK for Selective-Repeat |

- **U-frame:** the first two bits are 11. The code bits are divided into two parts (2 bits before and 3 bits after the P/F bit), so there are up to 32 types. Examples: **SABM** (set asynchronous balanced mode, opens a connection), **UA** (unnumbered acknowledgement), **DISC** (disconnect).

:::note Example 12 (connection with HDLC)
Show how node A opens a connection with node B, sends two I-frames and closes the connection.
1. A sends the U-frame **SABM**; B answers with the U-frame **UA**.
2. A sends the I-frames **N(S) = 0, N(R) = 0** and **N(S) = 1, N(R) = 0**. B has no data and answers with the S-frame **RR with N(R) = 2**: both frames arrived, frame 2 is expected.
3. A sends the U-frame **DISC**; B answers with **UA**.
:::

# 2.8 Point-to-Point Protocol (PPP)

**PPP** is the most common protocol for point-to-point access. Millions of users connect their home computers to the server of an ISP with PPP.

| Services provided by PPP | Services not provided |
|---|---|
| Defines the **format of the frame** | **No flow control**: a sender can send several frames one after another |
| Defines how two devices **negotiate** the link and the exchange of data | Very simple error control: a **CRC** field; a corrupted frame is silently discarded |
| Takes payloads from **several network layers**, not only IP | No sequence numbers, so packets may arrive out of order |
| **Authentication** (optional) | No addressing for multipoint links |
| **Multilink PPP**: connections over several links; **temporary network addresses** | |

## 2.8.1 Framing

PPP uses a **character-oriented (byte-oriented)** frame.

:::fig The PPP frame
type: draw
size: 460 55
poly 20 19.6 62 19.6 62 39.6 20 39.6 thin fill=grey
text 41 27.1 "Flag" center size=7
poly 62 19.6 114 19.6 114 39.6 62 39.6 thin fill=cream
text 88 27.1 "Address" center size=7
poly 114 19.6 166 19.6 166 39.6 114 39.6 thin fill=pink
text 140 27.1 "Control" center size=7
poly 166 19.6 222 19.6 222 39.6 166 39.6 thin fill=lav
text 194 27.1 "Protocol" center size=7
poly 222 19.6 352 19.6 352 39.6 222 39.6 thin fill=blue
text 287 27.1 "Payload and padding" center size=7
poly 352 19.6 396 19.6 396 39.6 352 39.6 thin fill=green
text 374 27.1 "FCS" center size=7
poly 396 19.6 438 19.6 438 39.6 396 39.6 thin fill=grey
text 417 27.1 "Flag" center size=7
text 41 43 "1 byte" center size=6
text 41 7 "01111110" center size=6.4
text 88 43 "1 byte" center size=6
text 88 7 "11111111" center size=6.4
text 140 43 "1 byte" center size=6
text 140 7 "00000011" center size=6.4
text 194 43 "1 or 2 bytes" center size=6
text 194 7 "" center size=6.4
text 287 43 "up to 1500 bytes" center size=6
text 287 7 "byte-stuffed" center size=6.4
text 374 43 "2 or 4 bytes" center size=6
text 374 7 "CRC" center size=6.4
text 417 43 "1 byte" center size=6
text 417 7 "01111110" center size=6.4
:::

- **Flag:** 01111110 at the beginning and the end.
- **Address:** constant 11111111 (broadcast address). **Control:** constant 00000011 (like the unnumbered frame in HDLC). The two parties can agree to omit these two bytes.
- **Protocol:** defines what is carried in the data field: user data or other information. 2 bytes, or 1 byte by agreement.
- **Payload:** user data or other information; the default maximum is **1500 bytes**. It is byte-stuffed with the escape byte **01111101**.
- **FCS:** a 2-byte or 4-byte standard CRC.

## 2.8.2 Transition phases

:::fig Transition phases of PPP
type: draw
size: 460 119
poly 21 52 79 52 79 76 21 76 thin fill=grey
text 50 61.3 "Dead" center bold size=7.4
poly 129 52 191 52 191 76 129 76 thin fill=blue
text 160 61.3 "Establish" center bold size=7.4
poly 245 91 319 91 319 113 245 113 thin fill=cream
text 282 99.3 "Authenticate" center bold size=7.4
poly 369 52 431 52 431 76 369 76 thin fill=green
text 400 61.3 "Network" center bold size=7.4
poly 271 7 329 7 329 29 271 29 thin fill=green
text 300 15.3 "Open" center bold size=7.4
poly 127 7 193 7 193 29 127 29 thin fill=pink
text 160 15.3 "Terminate" center bold size=7.4
arrow 80 64 128 64 navy
text 104 68.4 "carrier" center size=6.2
arrow 190 77 244 98 navy
text 200 94.4 "options" right size=6.4
text 200 86.4 "agreed" right size=6.4
arrow 320 98 374 77 navy
text 354 94.4 "success" left size=6.4
arrow 192 64 368 64 navy
text 300 68.9 "no authentication needed" center size=6.4
arrow 390 51 330 25 navy
text 376 29.4 "configured" left size=6.4
arrow 270 18 194 18 navy
text 232 21.4 "done" center size=6.4
arrow 127 23 62 51 red
text 72 27.4 "carrier dropped" right size=6.4
arrow 160 51 160 30 red
text 154 35.4 "failed" right size=6.4
arrow 264 90 186 30 red
text 246 46.4 "failed" center size=6.4
:::

| Phase | What happens |
|---|---|
| **Dead** | No active carrier; the line is quiet |
| **Establish** | One of the nodes starts the communication; options are negotiated with **LCP** |
| **Authenticate** | Optional; PAP or CHAP |
| **Network** | Negotiation for the network-layer protocols with **NCP** |
| **Open** | Data packets are exchanged, until one endpoint wants to terminate |
| **Terminate** | Packets are exchanged for closing the link |

## 2.8.3 Multiplexing

PPP is a link-layer protocol, but it uses another set of protocols to establish the link, authenticate the parties and carry the network-layer data. At any moment a PPP frame can carry data from one of them in its payload.

- **Link Control Protocol (LCP),** protocol field C021: establishes, maintains, configures and terminates links. Three categories of packets: link **configuration** (configure-request, -ack, -nak, -reject), link **termination** (terminate-request, -ack) and link **monitoring and debugging** (code-reject, protocol-reject, echo-request, echo-reply, discard-request).
- **Authentication protocols** (PAP and CHAP): validate the identity of a user.
- **Network Control Protocols (NCPs):** configure the link to carry network-layer data. Example: **IPCP** (Internet Protocol Control Protocol), field 8021.
- **Data from the network layer:** after the configuration. The protocol field for IP is 0021.

| Point | PAP | CHAP |
|---|---|---|
| Name | Password Authentication Protocol | Challenge Handshake Authentication Protocol |
| Steps | Two: (1) the user sends the name and the **password**; (2) the system accepts or denies | Three: (1) the system sends a **challenge**; (2) the user applies a function to the challenge and the password and sends the **response**; (3) the system does the same and compares |
| Password | Sent over the line | **Never sent** online, it is kept secret |
| Security | Less secure | More secure; the challenge changes each time |

# 2.9 Media Access Control: Random Access

When several nodes use a common (**multipoint or broadcast**) link, a **multiple-access protocol** is needed to coordinate the access to the link, as in a meeting: the right to speak is upheld, two people do not speak at the same time, and nobody monopolizes the discussion.

| Group | Protocols |
|---|---|
| **Random access** | ALOHA, CSMA, CSMA/CD, CSMA/CA |
| **Controlled access** | Reservation, polling, token passing |
| **Channelization** | FDMA, TDMA, CDMA |

In **random access (contention)** methods **no station is superior** to another one and none controls another. A station that has data uses a procedure of the protocol to decide whether to send. There is no scheduled time. If more than one station tries to send, there is an access conflict: a **collision**.

## 2.9.1 ALOHA

**ALOHA**, the earliest random access method, was developed at the University of Hawaii in early 1970 for a radio (wireless) LAN.

**Pure ALOHA:** each station sends a frame whenever it has one. It waits for an acknowledgement. If none arrives after the **time-out period** (twice the maximum propagation delay, 2T_{p}), it waits a random **back-off time T_{B}** and sends again. After a maximum number of attempts K_{max} (often 15) it gives up.

- **Binary exponential back-off:** after the K-th failure choose a random number R between 0 and 2^{K} − 1; T_{B} = R × T_{p} or R × T_{fr}.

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

- **Vulnerable time of pure ALOHA = 2 × T_{fr}**, where T_{fr} is the average transmission time of a frame.
- G is the average number of frames generated by the system during one frame transmission time.

:::panel
**Pure ALOHA: S = G × e^{−2G}**, maximum S = **0.184** at G = 1/2
**Slotted ALOHA: S = G × e^{−G}**, maximum S = **0.368** at G = 1
:::

**Maximum throughput.** At the maximum the derivative dS/dG is zero.

- **Pure:** dS/dG = e^{−2G} (1 − 2G) = 0 gives G = 1/2. Then S = (1/2) e^{−1} = 1/(2e) = **0.184**: at most 18.4% of the time is used.
- **Slotted:** dS/dG = e^{−G} (1 − G) = 0 gives G = 1. Then S = e^{−1} = 1/e = **0.368**: two times as much.

**Slotted ALOHA:** the time is divided into slots of T_{fr} seconds, and a station can send only at the **beginning of a slot**. If it misses this moment, it must wait for the next slot. So the **vulnerable time is halved to T_{fr}**.

:::note Example 13 (throughput of ALOHA)
A network sends frames of 500 bits on a shared channel of 1 Mbps. Find the throughput of pure and slotted ALOHA if all the stations together produce (a) 2000, (b) 1000, (c) 500 frames per second.
Frame time = 500/10^{6} = 0.5 ms, so the channel can carry at most 2000 frames/s. The throughput is S × 2000 frames/s.
(a) G = 1. Pure: S = e^{−2} = 0.135, **271 frames/s**. Slotted: S = e^{−1} = 0.368, **736 frames/s**.
(b) G = 1/2. Pure: S = 0.184, **368 frames/s**. Slotted: S = 0.303, **607 frames/s**.
(c) G = 1/4. Pure: S = 0.152, **303 frames/s**. Slotted: S = 0.195, **389 frames/s**.
Note: some books multiply S by the number of generated frames (1000 or 500) instead of by the capacity. Then the results of (b) and (c) are smaller.
:::

:::note Example 14 (ALOHA)
200 stations share a 100-kbps channel. Each station sends a 1000-bit frame every 20 s on average (all attempts). (a) Find G and S for pure ALOHA. (b) What is the largest possible throughput in frames/s for pure and for slotted ALOHA?
(a) Frame time = 1000/10^{5} = 10 ms. Attempts: 200/20 = 10 per s = 0.1 per frame time, so G = **0.1**. S = 0.1 × e^{−0.2} = **0.082**, or 8.2 frames/s.
(b) The channel can carry 100 frames/s. Pure: **18.4 frames/s**. Slotted: **36.8 frames/s**.
:::

## 2.9.2 CSMA

**Carrier sense multiple access:** each station first **listens** to the medium ("sense before transmit", "listen before talk"). It reduces the possibility of a collision but cannot eliminate it, because of the **propagation delay**: a station may sense an idle medium although another station has just begun to send. The **vulnerable time** is the propagation time **T_{p}**.

**Persistence methods:** what should a station do if the channel is busy or idle?

| Protocol | If the channel is idle | If the channel is busy |
|---|---|---|
| **1-persistent** | Send at once (probability 1) | Listen all the time and send as soon as it becomes idle |
| **Nonpersistent** | Send at once | Wait a random time, then sense again |
| **p-persistent** (slotted) | Send with the probability p; with q = 1 − p wait for the next slot | Wait for the next slot |

- **1-persistent:** if two stations wait for the end of a third transmission, both begin at the same moment and collide.
- **Nonpersistent:** less greedy, so better utilization at high load, but longer delays.
- **p-persistent:** a small p gives few collisions at high load.

## 2.9.3 CSMA/CD

**Carrier sense multiple access with collision detection:** a station **monitors the medium after it sends a frame**. If there is a collision, it stops and sends the frame again later.

:::fig Flow of CSMA/CD (K: number of attempts)
type: draw
size: 460 169
poly 22 145 98 145 98 163 22 163 thin fill=green
text 60 151.6 "Station has a frame" center size=6.6
arrow 60 144 60 134 navy
poly 30 115 90 115 90 133 30 133 thin fill=blue
text 60 121.5 "K = 0" center size=7
arrow 91 124 128 124 navy
poly 129 114 235 114 235 134 129 134 thin fill=cream
text 182 121.6 "apply a persistence method" center size=6.6
arrow 182 113 182 102 navy
poly 129 79 235 79 235 101 129 101 thin fill=blue
text 182 91.9 "send and listen" center size=6.6
text 182 83.3 "at the same time" center size=6.6
arrow 182 78 182 66 navy
poly 142 48 182 65 222 48 182 31 thin fill=cream
text 182 45.4 "collision?" center size=6.6
arrow 223 48 268 48 navy
text 244 49.4 "no" center size=6.6
poly 269 39 355 39 355 57 269 57 thin fill=green
text 312 45.6 "done: success" center size=6.8
arrow 141 48 112 48 red
text 128 49.4 "yes" center size=6.6
poly 37 38 111 38 111 58 37 58 thin fill=pink
text 74 45.6 "jamming signal" center size=6.8
arrow 74 37 74 26 red
poly 36 7 148 7 148 25 36 25 thin fill=pink
text 92 13.6 "K = K + 1; K > 15: abort" center size=6.6
line 149 16 420 16 red
arrow 420 16 420 80 red
poly 336 81 448 81 448 111 336 111 thin fill=lav
text 392 97.9 "wait the back-off time" center size=6.6
text 392 89.3 "R from 0 to (2 power K) - 1" center size=6.6
line 392 112 392 124 red
arrow 392 124 236 124 red
:::

**Minimum frame size.** Before the last bit of the frame is sent, the station must detect a collision, because it does not keep a copy of the frame. So the frame transmission time must be at least two times the maximum propagation time:

:::panel
**T_{fr} = 2 × T_{p}**
:::

:::note Example 15 (minimum frame size)
A CSMA/CD network has 10 Mbps. The maximum propagation time (including the delays in the devices) is 25.6 microseconds. What is the minimum size of a frame?
T_{fr} = 2 × 25.6 = 51.2 microseconds. Size = 10 × 10^{6} × 51.2 × 10^{−6} = **512 bits = 64 bytes**. This is the minimum frame of standard Ethernet.
:::

**Differences between ALOHA and CSMA/CD:** (1) the carrier is sensed with a persistence method before sending; (2) the station sends and **receives at the same time** and looks for a collision, instead of waiting for an acknowledgement; (3) a short **jamming signal** makes sure that all other stations know about the collision.

- **Energy level:** zero = idle, normal = one station is sending, abnormal (twice the normal level) = collision.
- **Throughput:** greater than that of ALOHA. About 50% for the 1-persistent method at G = 1, and up to 90% for the nonpersistent method at G between 3 and 8.

## 2.9.4 CSMA/CA

**Carrier sense multiple access with collision avoidance** was invented for **wireless networks**. Collisions are avoided with three strategies: the **interframe space**, the **contention window** and **acknowledgements**.

:::fig CSMA/CA: frame exchange and the network allocation vector (NAV)
type: draw
size: 460 176.4
text 60 164.4 "A (source)" center bold size=7.2
line 60 163 60 7 thin
text 170 164.4 "B (destination)" center bold size=7.2
line 170 163 170 7 thin
text 290 164.4 "C" center bold size=7.2
line 290 163 290 7 thin
text 400 164.4 "D" center bold size=7.2
line 400 163 400 7 thin
poly 55 143 65 143 65 159 55 159 thin fill=cream
text 50 146.4 "DIFS" right size=6.4
arrow 60 141 170 133 navy
text 112 139.4 "RTS" center bold size=6.8
poly 166 122 174 122 174 130 166 130 thin fill=pink
text 178 121.4 "SIFS" left size=6.2
arrow 170 119 60 111 red
arrow 170 119 290 111 red
arrow 290 111 400 105 red
text 112 117.4 "CTS" center bold size=6.8
text 230 117.4 "CTS" center bold size=6.8
poly 56 101 64 101 64 109 56 109 thin fill=pink
text 50 100.4 "SIFS" right size=6.2
poly 60 99 170 91 170 47 60 55 thin fill=blue
text 115 67.4 "Data" center bold size=7.4
poly 166 37 174 37 174 45 166 45 thin fill=pink
text 178 36.4 "SIFS" left size=6.2
arrow 170 35 60 27 green
arrow 170 35 400 21 green
text 112 33.4 "ACK" center bold size=6.8
poly 284 109 296 109 296 23 284 23 thin fill=grey
poly 394 103 406 103 406 19 394 19 thin fill=grey
text 302 64.4 "NAV:" left bold size=6.8
text 302 55.4 "no carrier" left size=6.4
text 302 47.4 "sensing" left size=6.4
:::

1. **Interframe space (IFS):** if the channel is idle, the station does **not** send at once. It waits for a period, because a distant station may already have started. The **DIFS** is longer than the **SIFS**. A shorter IFS gives a higher priority.
2. **Contention window:** an amount of time divided into slots. The station chooses a **random number of slots** as its waiting time. The number of slots doubles each time the station cannot detect an idle channel (binary exponential back-off). If the channel becomes busy, the timer is **stopped**, and it is restarted when the channel is idle again.
3. **Acknowledgement:** the positive acknowledgement and the time-out timer guarantee that the receiver has received the frame.

**Frame exchange:** after DIFS the source sends **RTS** (request to send). After SIFS the destination sends **CTS** (clear to send). After SIFS the source sends the **data**. After SIFS the destination sends an **ACK**.

- **Network allocation vector (NAV):** the RTS contains the duration for which the channel will be occupied. All other stations set a timer, the NAV, and do not sense the channel before it has expired. This is the collision avoidance.
- **Collision during the handshake:** two RTS frames may collide. The sender gets no CTS, assumes a collision and tries again after a back-off.

**Hidden-station problem:** A and C both want to send to B, but they cannot hear each other. The **CTS** from B reaches both of them; it contains the duration, so C knows that a hidden station uses the channel.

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

# 2.10 Controlled Access

In **controlled access** the stations consult one another to find which station has the right to send. A station cannot send unless it has been **authorized** by the others.

## 2.10.1 Reservation

A station must make a reservation before it sends. Time is divided into intervals; in each interval a **reservation frame** precedes the data frames. With N stations there are exactly **N minislots** in the reservation frame, one for each station. A station that wants to send makes a reservation in its own minislot.

:::fig Reservation with 8 stations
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

## 2.10.2 Polling

One device is the **primary station**, and the others are **secondary stations**. All exchanges go through the primary, which controls the link. It decides who may use the channel. **Drawback:** if the primary fails, the system goes down.

:::fig Select and poll functions
type: draw
size: 460 146.4
text 115 134.4 "(a) select" center bold size=7.4
text 45 120.4 "Primary" center bold size=7
text 175 120.4 "Secondary B" center bold size=7
line 45 118 45 7 thin
line 175 118 175 7 thin
arrow 45 111 175 103 navy
text 110 111.4 "SEL B" center size=6.8
arrow 175 85 45 77 red
text 110 85.4 "ACK" center size=6.8
arrow 45 59 175 51 navy
text 110 59.4 "Data" center size=6.8
arrow 175 33 45 25 red
text 110 33.4 "ACK" center size=6.8
text 345 134.4 "(b) poll" center bold size=7.4
text 275 120.4 "Primary" center bold size=7
text 405 120.4 "A, then B" center bold size=7
line 275 118 275 7 thin
line 405 118 405 7 thin
arrow 275 111 405 103 navy
text 340 111.4 "Poll A" center size=6.8
arrow 405 90.2 275 82.2 red
text 340 90.6 "NAK from A" center size=6.8
arrow 275 69.4 405 61.4 navy
text 340 69.8 "Poll B" center size=6.8
arrow 405 48.6 275 40.6 red
text 340 49 "Data from B" center size=6.8
arrow 275 27.8 405 19.8 navy
text 340 28.2 "ACK" center size=6.8
:::

- **Select:** used when the **primary has something to send**. It sends a SEL frame with the address of the secondary and waits for the ACK that the secondary is ready. Then it sends the data.
- **Poll:** used when the **primary wants to receive**. It asks each secondary in turn. The secondary answers with a **NAK** (nothing to send) or with **data**; the primary acknowledges the data.

## 2.10.3 Token passing

The stations are organized in a **logical ring**: each station has a **predecessor** and a **successor**. A special packet, the **token**, circulates. Possession of the token gives the right to send. When a station has no more data, it passes the token to its successor.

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

- **Token management** is needed: limit the time a station can have the token, monitor that the token is not lost or destroyed, assign priorities, and make low-priority stations release the token.
- **Logical ring, four physical topologies:** **physical ring** (if a link fails, the whole system fails), **dual ring** (a second ring in the other direction for emergencies; FDDI), **bus ring (token bus)** and **star ring** (a hub in the middle; IBM token ring).

| Point | Random access | Controlled access |
|---|---|---|
| Right to send | Every station may try | Only the authorized station |
| Collisions | Possible | None |
| Low load | Small delay | Must wait for the turn |
| High load | Many collisions | Efficient |
| Examples | ALOHA, CSMA/CD, CSMA/CA | Reservation, polling, token passing |

:::note Common mistakes in this module
- Writing 2t for the correction condition. It is d_{min} = 2t + 1, and for detection s + 1.
- Appending n zeros in CRC. The number of zeros is the degree of the generator: bits of the divisor − 1.
- Using normal subtraction in the CRC division. It is XOR, without a borrow.
- Forgetting the complement at the end of a checksum, or the carry that must be added to the right end.
- Stuffing a bit after six 1s. A 0 is stuffed after five 1s, also if the next bit is a 0.
- Saying that PPP does flow control, or that PPP is bit-oriented. PPP is byte-oriented.
- Mixing CSMA/CD (wired, detects collisions) and CSMA/CA (wireless, avoids collisions).
:::

# 2.11 Practice (with answers)

:::panel
1. **How many errors can a code with d_{min} = 5 detect and correct?** It detects 4 and corrects 2.
2. **How many redundant bits does CRC-32 add?** 32.
3. **Is 11011 accepted by an even-parity checker?** Yes; it has four 1s.
4. **Stuff the bits 0111111111110.** There are eleven 1s, so two 0s are stuffed: 0 11111 [0] 11111 [0] 1 0.
5. **What is the flag of HDLC and PPP?** 01111110.
6. **Which S-frame says that the receiver is busy?** RNR.
7. **Which PPP protocol never sends the password?** CHAP.
8. **Vulnerable time of slotted ALOHA for frames of 2 ms?** One frame time: 2 ms. In pure ALOHA 4 ms.
9. **What does a station do after a collision in CSMA/CD?** It sends a jamming signal, waits a random back-off time and tries again.
10. **Who may send in token passing?** Only the station that has the token.
:::

# Quick Revision

:::panel
- Detection of s errors: d_{min} = s + 1; correction of t errors: d_{min} = 2t + 1.
- CRC: append r zeros, divide modulo 2, append the remainder; syndrome 0 = accepted.
- Internet checksum: one's complement sum of 16-bit words, then the complement.
- Framing: byte stuffing (flag, ESC) and bit stuffing (0 after five 1s).
- Stop-and-wait: one frame, timer, copy, sequence number 0 and 1; ACK number = next frame expected.
- HDLC: bit-oriented; NRM and ABM; I-, S- and U-frames; RR, RNR, REJ, SREJ.
- PPP: byte-oriented; dead, establish, authenticate, network, open, terminate; LCP, PAP, CHAP, NCP.
- Pure ALOHA S = G e^{−2G} (18.4%); slotted S = G e^{−G} (36.8%).
- CSMA/CD: T_{fr} = 2T_{p}, jamming signal. CSMA/CA: IFS, contention window, ACK, RTS, CTS, NAV.
- Controlled access: reservation, polling (select, poll), token passing.
:::

# 2.12 Important Exam Questions

:::panel
1. Explain the types of errors. What is redundancy? Compare detection and correction.
2. Explain block coding. What is the Hamming distance? Derive the conditions for detection and correction.
3. Explain the parity-check code, with an example.
4. Explain the CRC encoder and decoder. Find the CRC codeword for a given dataword and generator.
5. Explain the types of errors that a cyclic code can detect, with polynomials.
6. Explain the Internet checksum with an example.
7. Explain framing with byte stuffing and bit stuffing.
8. Explain the Simple and the Stop-and-Wait protocol with FSMs.
9. Explain HDLC: transfer modes, frame format and control field.
10. Explain PPP: services, frame format and transition phases. Compare PAP and CHAP.
11. Explain pure and slotted ALOHA. Derive their maximum throughput. Solve the numerical problem.
12. Explain CSMA and its persistence methods.
13. Explain CSMA/CD with the flow diagram and the minimum frame size.
14. Explain CSMA/CA, with RTS, CTS and NAV. What is the hidden-station problem?
15. Explain the controlled access methods: reservation, polling and token passing.
16. Write a program for CRC-CCITT and for a sliding window protocol.
:::

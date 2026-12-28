---
code: BDS402
subject: Computer Networks and Security
scheme: VTU 2022 Scheme
module: 5
title: Network Security and Cryptography
syllabus: Network Security: overview of network security, security attacks, security services, model for network security, classical encryption techniques. Introduction to number theory, public-key cryptography, principles of public-key cryptosystems, RSA algorithm, key management, distribution of public keys, public-key distribution of secret keys, elliptic curve cryptography, message authentication.
---

# 5.1 Overview of Network Security

**Computer security** is the protection of an information system in order to preserve the **confidentiality**, the **integrity** and the **availability** of its resources (hardware, software, data and communications). **Network security** protects the data during their transmission.

:::panel
**The CIA triad**
**Confidentiality:** private information is not disclosed to unauthorized persons (data confidentiality, privacy).
**Integrity:** information and programs are changed only in an authorized way (data integrity, system integrity).
**Availability:** the systems work promptly, and service is not denied to authorized users.
Two more goals: **authenticity** (being genuine; the source can be verified) and **accountability** (actions can be traced to one entity).
:::

**Why is security difficult?** The requirements sound simple but the mechanisms are complex; possible attacks on the mechanisms themselves must be considered; secret information (keys) must be created and distributed; the attacker needs only **one** weak point, but the designer must remove **all** of them; security is often added only after the design is complete; and it needs constant monitoring.

**The OSI security architecture (X.800)** has three concepts:

- **Security attack:** any action that compromises the security of information.
- **Security mechanism:** a process that detects, prevents or recovers from an attack.
- **Security service:** a service that improves security; it uses one or more mechanisms.

A **threat** is a possible danger that might exploit a vulnerability. An **attack** is an intelligent act, a deliberate attempt to violate the security policy.

## 5.1.1 Security attacks

:::fig Passive attacks (a, b) and active attacks (c to f) by an attacker X
type: draw
size: 460 162.6
circle 26 115.6 9 thin fill=blue
text 26 113 "A" center bold size=6.8
circle 126 115.6 9 thin fill=green
text 126 113 "B" center bold size=6.8
circle 76 147.6 9 thin fill=pink
text 76 145 "X" center bold size=6.8
text 76 91 "(a) release of contents" center bold size=6.6
arrow 35 115.6 117 115.6 navy
arrow 76 115.6 76 137.6 red
text 89 144 "reads the message" left size=5.8
circle 180 115.6 9 thin fill=blue
text 180 113 "A" center bold size=6.8
circle 280 115.6 9 thin fill=green
text 280 113 "B" center bold size=6.8
circle 230 147.6 9 thin fill=pink
text 230 145 "X" center bold size=6.8
text 230 91 "(b) traffic analysis" center bold size=6.6
arrow 189 115.6 271 115.6 navy
arrow 230 115.6 230 137.6 red
text 243 147 "sees who, when and" left size=5.8
text 243 140 "how much" left size=5.8
circle 334 115.6 9 thin fill=blue
text 334 113 "A" center bold size=6.8
circle 434 115.6 9 thin fill=green
text 434 113 "B" center bold size=6.8
circle 384 147.6 9 thin fill=pink
text 384 145 "X" center bold size=6.8
text 384 91 "(c) masquerade" center bold size=6.6
arrow 391.6 142.7 426.4 120.5 red
text 371 144 "acts as A" right size=5.8
circle 26 31.6 9 thin fill=blue
text 26 29 "A" center bold size=6.8
circle 126 31.6 9 thin fill=green
text 126 29 "B" center bold size=6.8
circle 76 63.6 9 thin fill=pink
text 76 61 "X" center bold size=6.8
text 76 7 "(d) replay" center bold size=6.6
arrow 35 31.6 117 31.6 navy
arrow 68 31.6 68 56.6 red
arrow 83.6 58.7 118.4 36.5 red
text 89 63 "sends it again later" left size=5.8
circle 180 31.6 9 thin fill=blue
text 180 29 "A" center bold size=6.8
circle 280 31.6 9 thin fill=green
text 280 29 "B" center bold size=6.8
circle 230 63.6 9 thin fill=pink
text 230 61 "X" center bold size=6.8
text 230 7 "(e) modification" center bold size=6.6
arrow 187.6 36.5 222.4 58.7 navy
arrow 237.6 58.7 272.4 36.5 red
text 243 63 "changes the message" left size=5.8
circle 334 31.6 9 thin fill=blue
text 334 29 "A" center bold size=6.8
circle 434 31.6 9 thin fill=green
text 434 29 "B" center bold size=6.8
circle 384 63.6 9 thin fill=pink
text 384 61 "X" center bold size=6.8
text 384 7 "(f) denial of service" center bold size=6.6
arrow 343 31.6 406 31.6 navy
line 404 27.6 412 35.6 red
line 404 35.6 412 27.6 red
arrow 391.6 58.7 426.4 36.5 red
text 397 63 "floods the server" left size=5.8
:::

**Passive attacks** try to learn information without affecting the system:

- **Release of message contents:** a telephone call, an email or a file is read by the opponent.
- **Traffic analysis:** the messages are encrypted, but the opponent observes the location and identity of the hosts and the frequency and length of the messages.

They are very **difficult to detect**, because the data are not changed. The emphasis is on **prevention**, usually by encryption.

**Active attacks** change the data stream or create a false stream:

- **Masquerade:** one entity pretends to be another.
- **Replay:** a captured data unit is sent again later to produce an unauthorized effect.
- **Modification of messages:** a part of a message is changed, or messages are delayed or reordered.
- **Denial of service:** the normal use of communication facilities is prevented, for example by overloading a server.

They are difficult to prevent absolutely, so the goal is to **detect** them and to **recover**.

## 5.1.2 Security services

| Service | Protection |
|---|---|
| **Authentication** | The communicating entity is the one that it claims to be. *Peer entity authentication* (in a connection) and *data-origin authentication* (source of a data unit) |
| **Access control** | Prevents the unauthorized use of a resource |
| **Data confidentiality** | Protects data from disclosure: connection, connectionless, selective-field and traffic-flow confidentiality |
| **Data integrity** | Data are received exactly as sent: no modification, insertion, deletion or replay; with or without recovery |
| **Nonrepudiation** | Neither the sender nor the receiver can deny the message: proof of origin, proof of delivery |

**Availability service** protects a system so that it is available; it addresses denial-of-service attacks.

**Security mechanisms.** *Specific:* encipherment, digital signature, access control, data integrity, authentication exchange, traffic padding, routing control, notarization. *Pervasive:* trusted functionality, security labels, event detection, security audit trail, security recovery.

| Attack | Main services against it |
|---|---|
| Release of contents, traffic analysis | Confidentiality |
| Masquerade | Authentication, access control |
| Replay, modification | Integrity, authentication |
| Denial of service | Availability, access control |

## 5.1.3 A model for network security

:::fig Model for network security
type: draw
size: 460 153
poly 100 129 360 129 360 147 100 147 thin fill=cream
text 230 135.6 "trusted third party (distributes the secret information)" center bold size=6.8
text 66 103.4 "sender" center bold size=7.2
poly 12 19 120 19 120 97 12 97 thin fill=grey
poly 36 79 96 79 96 93 36 93 thin fill=blue
text 66 83.6 "message" center size=6.6
poly 18 49 114 49 114 67 18 67 thin fill=lav
text 66 55.7 "security transformation" center size=6.4
poly 24 21 108 21 108 35 24 35 thin fill=pink
text 66 25.6 "secret information" center size=6.6
arrow 66 35 66 49 navy
text 394 103.4 "recipient" center bold size=7.2
poly 340 19 448 19 448 97 340 97 thin fill=grey
poly 364 79 424 79 424 93 364 93 thin fill=green
text 394 83.6 "message" center size=6.6
poly 346 49 442 49 442 67 346 67 thin fill=lav
text 394 55.7 "security transformation" center size=6.4
poly 352 21 436 21 436 35 352 35 thin fill=pink
text 394 25.6 "secret information" center size=6.6
arrow 394 35 394 49 navy
arrow 66 79 66 67 navy
arrow 394 67 394 79 navy
arrow 114 58 186 58 navy
arrow 274 58 346 58 navy
poly 187 45 273 45 273 71 187 71 thin fill=white
text 230 59.9 "information" center bold size=6.8
text 230 51.3 "channel" center bold size=6.8
poly 195 7 265 7 265 25 195 25 thin fill=pink
text 230 13.6 "opponent" center bold size=6.8
arrow 230 25 230 45 red
arrow 130 128.5 100 98 dash
arrow 330 128.5 360 98 dash
:::

The two parties agree on a route (a logical information channel). Every technique has two parts: a **security-related transformation** of the message (encryption, or an added code) and some **secret information** shared by the two parties (a key). A **trusted third party** may distribute the secret information or settle disputes.

**Four basic tasks** in designing a security service:

1. design an **algorithm** for the security transformation that an opponent cannot defeat;
2. generate the **secret information** for the algorithm;
3. develop methods for the **distribution** and sharing of the secret information;
4. specify a **protocol** for the two parties that uses the algorithm and the secret information.

The second model protects an information system from **unwanted access** by hackers and by malicious software such as viruses and worms:

:::fig Network access security model
type: draw
size: 460 118.4
poly 9 33 103 33 103 77 9 77 thin fill=pink
text 56 61.2 "opponent:" center bold size=6.8
text 56 52.6 "person (hacker)" center bold size=6.8
text 56 44 "or software (virus)" center bold size=6.8
poly 129 42 191 42 191 68 129 68 thin fill=white
text 160 56.9 "access" center bold size=6.8
text 160 48.3 "channel" center bold size=6.8
poly 203 33 269 33 269 77 203 77 thin fill=cream
text 236 56.9 "gatekeeper" center bold size=6.8
text 236 48.3 "function" center bold size=6.8
poly 292 7 452 7 452 103 292 103 thin fill=grey
text 372 106.4 "information system" center bold size=7
arrow 103.5 55 128 55 red
arrow 191.5 55 202 55 red
arrow 269.5 55 291.5 55 navy
poly 307 73 437 73 437 89 307 89 thin fill=blue
text 372 78.6 "computing resources" center bold size=6.8
poly 307 49 437 49 437 65 307 65 thin fill=blue
text 372 54.6 "data, processes, software" center bold size=6.8
poly 307 19 437 19 437 39 307 39 thin fill=green
text 372 26.6 "internal security controls" center bold size=6.8
:::

# 5.2 Classical Encryption Techniques

In **symmetric encryption** (conventional, single-key encryption) sender and receiver use the **same** secret key. It has five parts: plaintext, encryption algorithm, secret key, ciphertext, decryption algorithm.

:::fig Model of symmetric encryption
type: draw
size: 460 119.4
poly 17 45 79 45 79 73 17 73 thin fill=blue
text 48 60.9 "plaintext" center bold size=6.8
text 48 52.3 "X" center bold size=6.8
poly 111 42 189 42 189 76 111 76 thin fill=cream
text 150 60.9 "encryption" center bold size=6.8
text 150 52.3 "algorithm E" center bold size=6.8
poly 273 42 351 42 351 76 273 76 thin fill=cream
text 312 60.9 "decryption" center bold size=6.8
text 312 52.3 "algorithm D" center bold size=6.8
poly 383 45 445 45 445 73 383 73 thin fill=green
text 414 60.9 "plaintext" center bold size=6.8
text 414 52.3 "X" center bold size=6.8
arrow 79.5 59 110.5 59 navy
arrow 189.5 59 272.5 59 navy
arrow 351.5 59 382.5 59 navy
text 231 72.4 "ciphertext" center size=6.8
text 231 63.4 "Y = E(K, X)" center italic size=6.6
poly 114 97 186 97 186 113 114 113 thin fill=pink
text 150 102.6 "secret key K" center bold size=6.8
poly 276 97 348 97 348 113 276 113 thin fill=pink
text 312 102.6 "secret key K" center bold size=6.8
arrow 150 96.5 150 76.5 navy
arrow 312 96.5 312 76.5 navy
line 186.5 105 275.5 105 dash
text 231 107.4 "the same key" center italic size=6.6
poly 195 7 267 7 267 23 195 23 thin fill=white
text 231 12.6 "cryptanalyst" center bold size=6.8
arrow 231 57 231 23.5 red
:::

**Two requirements:** a strong encryption algorithm (the opponent cannot find the key even with a number of ciphertexts and plaintexts), and a secure way to share the key. Only the key is secret, not the algorithm.

**Cryptographic systems** are classified by the operations (substitution, transposition), the number of keys (one or two) and the way of processing (block cipher, stream cipher).

**Two ways of attack:** *cryptanalysis* uses the nature of the algorithm and some knowledge of the plaintext; a *brute-force attack* tries every key (on average half of all the keys).

| Type of attack | Known to the cryptanalyst (besides the algorithm) |
|---|---|
| Ciphertext only | Ciphertext |
| Known plaintext | One or more pairs of plaintext and ciphertext |
| Chosen plaintext | Plaintext chosen by the cryptanalyst, with its ciphertext |
| Chosen ciphertext | Ciphertext chosen by the cryptanalyst, with its plaintext |

A scheme is **unconditionally secure** if no amount of ciphertext gives enough information to find the plaintext. It is **computationally secure** if breaking it costs more than the information is worth or takes longer than its useful life.

## 5.2.1 Substitution techniques

The letters of the plaintext are **replaced** by other letters, numbers or symbols. The letters have the numbers A = 0 to Z = 25.

**(1) Caesar cipher.** Each letter is replaced by the letter k places further on:

**C = (p + k) mod 26, p = (C − k) mod 26**

With k = 3: MEET AT NOON becomes PHHW DW QRRQ. There are only **25 keys**, so brute force is easy.

**(2) Monoalphabetic cipher.** Any permutation of the 26 letters is the key: 26! (more than 4 × 10^{26}) keys. But the letters keep their **frequencies** (E is the most frequent letter in English, then T), so statistics break it.

**(3) Playfair cipher.** Pairs of letters are encrypted with a 5 × 5 matrix made from a keyword (I and J share one cell).

1. A pair of equal letters is separated by a filler such as X.
2. Letters in the same **row** are replaced by the letters to the **right**.
3. Letters in the same **column** are replaced by the letters **below**.
4. Otherwise each letter is replaced by the letter in its **own row** and the **column of the other** letter.

:::fig Playfair matrix with the key NETWORK
type: draw
size: 460 114.4
poly 41 87 63 87 63 107 41 107 thin fill=cream
text 52 94.3 "N" center bold size=7.6
poly 63 87 85 87 85 107 63 107 thin fill=cream
text 74 94.3 "E" center bold size=7.6
poly 85 87 107 87 107 107 85 107 thin fill=cream
text 96 94.3 "T" center bold size=7.6
poly 107 87 129 87 129 107 107 107 thin fill=cream
text 118 94.3 "W" center bold size=7.6
poly 129 87 151 87 151 107 129 107 thin fill=cream
text 140 94.3 "O" center bold size=7.6
poly 41 67 63 67 63 87 41 87 thin fill=cream
text 52 74.3 "R" center bold size=7.6
poly 63 67 85 67 85 87 63 87 thin fill=cream
text 74 74.3 "K" center bold size=7.6
poly 85 67 107 67 107 87 85 87 thin fill=blue
text 96 74.3 "A" center bold size=7.6
poly 107 67 129 67 129 87 107 87 thin fill=blue
text 118 74.3 "B" center bold size=7.6
poly 129 67 151 67 151 87 129 87 thin fill=blue
text 140 74.3 "C" center bold size=7.6
poly 41 47 63 47 63 67 41 67 thin fill=blue
text 52 54.3 "D" center bold size=7.6
poly 63 47 85 47 85 67 63 67 thin fill=blue
text 74 54.3 "F" center bold size=7.6
poly 85 47 107 47 107 67 85 67 thin fill=blue
text 96 54.3 "G" center bold size=7.6
poly 107 47 129 47 129 67 107 67 thin fill=blue
text 118 54.3 "H" center bold size=7.6
poly 129 47 151 47 151 67 129 67 thin fill=blue
text 140 54.3 "I/J" center bold size=7.6
poly 41 27 63 27 63 47 41 47 thin fill=blue
text 52 34.3 "L" center bold size=7.6
poly 63 27 85 27 85 47 63 47 thin fill=blue
text 74 34.3 "M" center bold size=7.6
poly 85 27 107 27 107 47 85 47 thin fill=blue
text 96 34.3 "P" center bold size=7.6
poly 107 27 129 27 129 47 107 47 thin fill=blue
text 118 34.3 "Q" center bold size=7.6
poly 129 27 151 27 151 47 129 47 thin fill=blue
text 140 34.3 "S" center bold size=7.6
poly 41 7 63 7 63 27 41 27 thin fill=blue
text 52 14.3 "U" center bold size=7.6
poly 63 7 85 7 85 27 63 27 thin fill=blue
text 74 14.3 "V" center bold size=7.6
poly 85 7 107 7 107 27 85 27 thin fill=blue
text 96 14.3 "X" center bold size=7.6
poly 107 7 129 7 129 27 107 27 thin fill=blue
text 118 14.3 "Y" center bold size=7.6
poly 129 7 151 7 151 27 129 27 thin fill=blue
text 140 14.3 "Z" center bold size=7.6
text 200 102.4 "pair" left bold size=7
text 236 102.4 "position" left bold size=7
text 310 102.4 "ciphertext" left bold size=7
text 200 86.4 "CO" left size=7
text 236 86.4 "same column" left size=7
text 310 86.4 "letters below: IC" left size=7
text 200 69.4 "LX" left size=7
text 236 69.4 "rectangle" left size=7
text 310 69.4 "own row, column of the other: PU" left size=7
text 200 52.4 "LE" left size=7
text 236 52.4 "rectangle" left size=7
text 310 52.4 "MN" left size=7
text 200 35.4 "GE" left size=7
text 236 35.4 "rectangle" left size=7
text 310 35.4 "FT" left size=7
text 200 14.4 "COLLEGE = CO LX LE GE (X separates LL)" left italic size=7
:::

**(4) Hill cipher.** m letters are encrypted together with an m × m matrix K: **C = P K mod 26, P = C K^{−1} mod 26**. It hides single-letter frequencies, but a known-plaintext attack breaks it, because it is linear.

:::note Example 1 (Hill cipher)
Encrypt HELP with K = [7 3; 2 5] (rows separated by the semicolon), with P as a row vector. Find the inverse key.
HE = (7, 4): (7 × 7 + 4 × 2, 7 × 3 + 4 × 5) = (57, 41) mod 26 = (5, 15) = **FP**.
LP = (11, 15): (77 + 30, 33 + 75) = (107, 108) mod 26 = (3, 4) = **DE**. Ciphertext: **FPDE**.
det K = 35 − 6 = 29 = 3 mod 26. The inverse of 3 is 9, because 27 mod 26 = 1.
K^{−1} = 9 × [5 −3; −2 7] mod 26 = **[19 25; 8 11]**.
:::

**(5) Polyalphabetic ciphers: Vigenère cipher.** The key letters give a different shift for each position: C_{i} = (p_{i} + k_{i mod m}) mod 26. The same plaintext letter gets different ciphertext letters.

| Key | L | A | B | L | A | B | L | A | B | L |
|---|---|---|---|---|---|---|---|---|---|---|
| Plaintext | S | E | N | D | R | E | P | O | R | T |
| Ciphertext | D | E | O | O | R | F | A | O | S | E |

In the **autokey** system the plaintext itself follows the keyword, so the key is not repeated. The **Vernam cipher** works on bits: C = P XOR K.

**(6) One-time pad.** A **random** key as long as the message, used only **once**. It is **unbreakable** (perfect secrecy), because every plaintext of the same length is possible. Problems: many random keys must be made, and the key distribution is as difficult as sending the message itself.

## 5.2.2 Transposition techniques

The letters stay the same, but their **order** is changed.

:::fig Transposition ciphers
type: draw
size: 460 129.1
text 34 107 "N" center bold size=8
text 47 85 "E" center bold size=8
text 60 107 "T" center bold size=8
text 73 85 "W" center bold size=8
text 86 107 "O" center bold size=8
text 99 85 "R" center bold size=8
text 112 107 "K" center bold size=8
text 125 85 "S" center bold size=8
text 138 107 "E" center bold size=8
text 151 85 "C" center bold size=8
text 164 107 "U" center bold size=8
text 177 85 "R" center bold size=8
text 190 107 "I" center bold size=8
text 203 85 "T" center bold size=8
text 216 107 "Y" center bold size=8
pline 34.0 103.6 47.0 95.6 60.0 103.6 73.0 95.6 86.0 103.6 99.0 95.6 112.0 103.6 125.0 95.6 138.0 103.6 151.0 95.6 164.0 103.6 177.0 95.6 190.0 103.6 203.0 95.6 216.0 103.6 cons
text 125 63 "NTOKEUIY EWRSCRT" center size=7.4
text 125 47 "(a) rail fence, depth 2" center bold size=7
poly 290 108.1 310 108.1 310 123.1 290 123.1 thin fill=pink
text 300 113 "3" center bold size=7.2
poly 310 108.1 330 108.1 330 123.1 310 123.1 thin fill=pink
text 320 113 "1" center bold size=7.2
poly 330 108.1 350 108.1 350 123.1 330 123.1 thin fill=pink
text 340 113 "4" center bold size=7.2
poly 350 108.1 370 108.1 370 123.1 350 123.1 thin fill=pink
text 360 113 "2" center bold size=7.2
poly 290 93.1 310 93.1 310 108.1 290 108.1 thin fill=blue
text 300 98 "M" center size=7.2
poly 310 93.1 330 93.1 330 108.1 310 108.1 thin fill=blue
text 320 98 "E" center size=7.2
poly 330 93.1 350 93.1 350 108.1 330 108.1 thin fill=blue
text 340 98 "E" center size=7.2
poly 350 93.1 370 93.1 370 108.1 350 108.1 thin fill=blue
text 360 98 "T" center size=7.2
poly 290 78.1 310 78.1 310 93.1 290 93.1 thin fill=blue
text 300 83 "I" center size=7.2
poly 310 78.1 330 78.1 330 93.1 310 93.1 thin fill=blue
text 320 83 "N" center size=7.2
poly 330 78.1 350 78.1 350 93.1 330 93.1 thin fill=blue
text 340 83 "L" center size=7.2
poly 350 78.1 370 78.1 370 93.1 350 93.1 thin fill=blue
text 360 83 "A" center size=7.2
poly 290 63.1 310 63.1 310 78.1 290 78.1 thin fill=blue
text 300 68 "B" center size=7.2
poly 310 63.1 330 63.1 330 78.1 310 78.1 thin fill=blue
text 320 68 "F" center size=7.2
poly 330 63.1 350 63.1 350 78.1 330 78.1 thin fill=blue
text 340 68 "I" center size=7.2
poly 350 63.1 370 63.1 370 78.1 350 78.1 thin fill=blue
text 360 68 "V" center size=7.2
poly 290 48.1 310 48.1 310 63.1 290 63.1 thin fill=blue
text 300 53 "E" center size=7.2
poly 310 48.1 330 48.1 330 63.1 310 63.1 thin fill=white
text 320 53 "X" center size=7.2
poly 330 48.1 350 48.1 350 63.1 330 63.1 thin fill=white
text 340 53 "X" center size=7.2
poly 350 48.1 370 48.1 370 63.1 350 63.1 thin fill=white
text 360 53 "X" center size=7.2
text 286 113 "key" right italic size=6.8
text 330 31 "read the columns 1, 2, 3, 4:" center size=6.8
text 330 21 "ENFX TAVX MIBE ELIX" center size=7.2
text 330 7 "(b) columnar transposition" center bold size=7
:::

A transposition is easily recognized, because the letters have the same frequencies as the plaintext. It becomes more secure if it is done more than once.

**Rotor machines** (Enigma) used several rotating substitution cylinders: three rotors give 26^{3} = 17 576 different alphabets. **Steganography** hides the **existence** of a message, for example in the low-order bits of a picture.

**Python program: classical ciphers**

```
A = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"
num, let = A.index, lambda n: A[n % 26]

def caesar(text, k): return "".join(let(num(c) + k) for c in text)

def playfair(text, key):
    grid = "".join(dict.fromkeys((key + A).replace("J", "I")))     # 25 letters
    text, pairs = text.replace("J", "I"), []
    while text:                                  # split into pairs, X as filler
        a, b = text[0], text[1] if len(text) > 1 else "X"
        if a == b: b, text = "X", text[1:]
        else: text = text[2:]
        pairs.append((a, b))
    out = ""
    for a, b in pairs:
        (r1, c1), (r2, c2) = divmod(grid.index(a), 5), divmod(grid.index(b), 5)
        if r1 == r2: c1, c2 = (c1 + 1) % 5, (c2 + 1) % 5       # same row: right
        elif c1 == c2: r1, r2 = (r1 + 1) % 5, (r2 + 1) % 5     # same column: down
        else: c1, c2 = c2, c1                                  # rectangle
        out += grid[5 * r1 + c1] + grid[5 * r2 + c2]
    return out

def hill(text, K):
    out = ""
    for i in range(0, len(text), 2):
        p, q = num(text[i]), num(text[i + 1])
        out += let(p * K[0][0] + q * K[1][0]) + let(p * K[0][1] + q * K[1][1])
    return out

def vigenere(text, key, s=1):
    return "".join(let(num(c) + s * num(key[i % len(key)])) for i, c in enumerate(text))

def rail_fence(text): return text[::2] + text[1::2]

def columns(text, key):
    n = len(key)
    text += "X" * (-len(text) % n)
    return "".join(text[key.index(str(k))::n] for k in range(1, n + 1))

print("Caesar    ", caesar("MEETATNOON", 3), "->", caesar(caesar("MEETATNOON", 3), -3))
print("Playfair  ", playfair("COLLEGE", "NETWORK"))
print("Hill      ", hill("HELP", [[7, 3], [2, 5]]), "->", hill("FPDE", [[19, 25], [8, 11]]))
c = vigenere("SENDREPORT", "LAB")
print("Vigenere  ", c, "->", vigenere(c, "LAB", -1))
print("Rail fence", rail_fence("NETWORKSECURITY"))
print("Columns   ", columns("MEETINLABFIVE", "3142"))
```

**Output:**

```
Caesar     PHHWDWQRRQ -> MEETATNOON
Playfair   ICPUMNFT
Hill       FPDE -> HELP
Vigenere   DEOORFAOSE -> SENDREPORT
Rail fence NTOKEUIYEWRSCRT
Columns    ENFXTAVXMIBEELIX
```

## 5.2.3 DES (for the laboratory)

The **Data Encryption Standard** encrypts blocks of **64 bits** with a key of **56 bits** (64 bits with 8 parity bits). It has the **Feistel structure** with **16 rounds**:

**L_{i} = R_{i−1}, R_{i} = L_{i−1} XOR F(R_{i−1}, K_{i})**

:::fig The Data Encryption Standard (DES)
type: draw
size: 460 212.4
poly 40 177 144 177 144 193 40 193 thin fill=blue
text 92 182.6 "64-bit plaintext" center bold size=6.8
poly 40 153 144 153 144 169 40 169 thin fill=cream
text 92 158.6 "initial permutation IP" center bold size=6.8
poly 40 129 144 129 144 145 40 145 thin fill=lav
text 92 134.6 "round 1" center bold size=6.8
poly 40 105 144 105 144 121 40 121 thin fill=lav
text 92 110.6 "round 2" center bold size=6.8
poly 40 67 144 67 144 83 40 83 thin fill=lav
text 92 72.6 "round 16" center bold size=6.8
poly 40 43 144 43 144 59 40 59 thin fill=cream
text 92 48.6 "32-bit swap" center bold size=6.8
poly 40 19 144 19 144 35 40 35 thin fill=cream
text 92 24.6 "inverse of IP" center bold size=6.8
arrow 92 177 92 169 navy
arrow 92 153 92 145 navy
arrow 92 129 92 121 navy
arrow 92 67 92 59 navy
arrow 92 43 92 35 navy
line 92 105 92 101 navy
text 92 91.4 "..." center bold size=8
arrow 92 89 92 83 navy
arrow 92 19 92 7 navy
text 98 7.4 "64-bit ciphertext" left size=6.4
arrow 170 137 144.5 137 gold
text 174 134.4 "K1" left bold size=6.8
arrow 170 113 144.5 113 gold
text 174 110.4 "K2" left bold size=6.8
arrow 170 75 144.5 75 gold
text 174 72.4 "K16" left bold size=6.8
poly 268 165 332 165 332 181 268 181 thin fill=blue
text 300 170.6 "L (32 bits)" center bold size=6.6
poly 398 165 462 165 462 181 398 181 thin fill=green
text 430 170.6 "R (32 bits)" center bold size=6.6
poly 318 137.5 418 137.5 418 152.5 318 152.5 thin fill=cream
text 368 142.7 "expansion E: 48 bits" center size=6.4
poly 318 113.5 418 113.5 418 128.5 318 128.5 thin fill=pink
text 368 118.7 "XOR with the subkey K" center size=6.4
poly 318 89.5 418 89.5 418 104.5 318 104.5 thin fill=cream
text 368 94.7 "8 S-boxes: 32 bits" center size=6.4
poly 318 65.5 418 65.5 418 80.5 318 80.5 thin fill=cream
text 368 70.7 "permutation P" center size=6.4
line 430 165 430 159 navy
pline 430 159 368 159 navy
arrow 368 159 368 153 navy
arrow 368 137 368 129 navy
arrow 368 113 368 105 navy
arrow 368 89 368 81 navy
circle 300 49 6 thin fill=white
text 300 46.4 "+" center bold size=8
arrow 300 165 300 55.5 navy
pline 368 65 368 49 navy
arrow 368 49 306.5 49 navy
line 430 165 430 47 navy
arrow 300 42.5 424 23 navy
arrow 430 47 306 23 red
text 294 12.4 "new L" center bold size=6.6
text 434 12.4 "new R" center bold size=6.6
text 92 200.4 "(a) the algorithm" center bold size=7.2
text 365 192.4 "(b) one round" center bold size=7.2
:::

- **Subkeys:** the key goes through the permutation PC-1; the two halves of 28 bits are rotated left by 1 or 2 bits in each round, and PC-2 selects 48 bits.
- **S-box:** 6 bits in, 4 bits out. The first and the last bit select the row, the four middle bits the column.
- **Decryption** is the same algorithm with the subkeys in reverse order.
- 2^{56} = 7.2 × 10^{16} keys are too few today; a special machine broke DES in 1998 in less than three days. **AES** (128, 192 or 256 bits) is used now.

**Python program: DES encryption of 64-bit text**

```
IP = [58,50,42,34,26,18,10,2,60,52,44,36,28,20,12,4,62,54,46,38,30,22,14,6,64,56,48,40,
      32,24,16,8,57,49,41,33,25,17,9,1,59,51,43,35,27,19,11,3,61,53,45,37,29,21,13,5,
      63,55,47,39,31,23,15,7]
FP = [IP.index(i) + 1 for i in range(1, 65)]              # inverse of IP
E = [(4 * i + j - 1) % 32 + 1 for i in range(8) for j in range(6)]
P = [16,7,20,21,29,12,28,17,1,15,23,26,5,18,31,10,2,8,24,14,32,27,3,9,19,13,30,6,22,11,4,25]
PC1 = [57,49,41,33,25,17,9,1,58,50,42,34,26,18,10,2,59,51,43,35,27,19,11,3,60,52,44,36,
       63,55,47,39,31,23,15,7,62,54,46,38,30,22,14,6,61,53,45,37,29,21,13,5,28,20,12,4]
PC2 = [14,17,11,24,1,5,3,28,15,6,21,10,23,19,12,4,26,8,16,7,27,20,13,2,
       41,52,31,37,47,55,30,40,51,45,33,48,44,49,39,56,34,53,46,42,50,36,29,32]
S = ["E4D12FB83A6C59070F74E2D1A6CB953841E8D62BFC973A50FC8249175B3EA06D",
     "F18E6B34972DC05A3D47F28EC01A69B50E7BA4D158C6932FD8A13F42B67C05E9",
     "A09E63F51DC7B428D709346A285ECBF1D6498F30B12C5AE71AD069874FE3B52C",
     "7DE3069A1285BC4FD8B56F03472C1AE9A690CB7DF13E52843F06A1D8945BC72E",
     "2C417AB6853FD0E9EB2C47D150FA3986421BAD78F9C5630EB8C71E2D6F09A453",
     "C1AF92680D34E75BAF427C9561DE0B389EF528C3704A1DB6432C95FABE17608D",
     "4B2EF08D3C975A61D0B7491AE35C2F8614BDC37EAF6805926BD814A7950FE23C",
     "D2846FB1A93E50C71FD8A374C56B0E927B419CE206ADF35821E74A8DFC90356B"]
SHIFTS = [1, 1, 2, 2, 2, 2, 2, 2, 1, 2, 2, 2, 2, 2, 2, 1]

def bits(value, n): return [value >> i & 1 for i in range(n - 1, -1, -1)]
def value(b): return int("".join(map(str, b)), 2)
def permute(b, table): return [b[i - 1] for i in table]
def xor(a, b): return [x ^ y for x, y in zip(a, b)]

def round_keys(key):
    k = permute(bits(key, 64), PC1); C, D, keys = k[:28], k[28:], []
    for s in SHIFTS:
        C, D = C[s:] + C[:s], D[s:] + D[:s]
        keys.append(permute(C + D, PC2))
    return keys

def F_function(R, K):
    x, out = xor(permute(R, E), K), []
    for i in range(8):
        b = x[6 * i:6 * i + 6]
        row, column = 2 * b[0] + b[5], value(b[1:5])
        out += bits(int(S[i][16 * row + column], 16), 4)
    return permute(out, P)

def des(block, key, decrypt=False):
    keys = round_keys(key)
    b = permute(bits(block, 64), IP); L, R = b[:32], b[32:]
    for K in reversed(keys) if decrypt else keys:
        L, R = R, xor(L, F_function(R, K))
    return value(permute(R + L, FP))

plain = int.from_bytes(b"NETWORKS", "big")                  # 8 characters = 64 bits
key = int.from_bytes(b"VTU LAB5", "big")
cipher = des(plain, key)
if __name__ == "__main__":
    print(f"plain  {plain:016X}\ncipher {cipher:016X}")
    print("back  ", des(cipher, key, True).to_bytes(8, "big").decode())
```

**Output:**

```
plain  4E4554574F524B53
cipher 15DE83DD87323DCA
back   NETWORKS
```

**Python program: breaking the DES coding.** A search through all 2^{56} keys takes too long on a PC. Here the first six bytes of the key are known, and the last two bytes (14 key bits) are searched with a **known plaintext**.

```
from des import des, plain, cipher, key          # the program of experiment 5

known = key & ~0xFFFF                             # the last two key bytes are unknown
for guess in range(2 ** 14):                      # 14 key bits (bit 8 is only parity)
    k = known | (guess >> 7) * 512 | (guess & 127) * 2
    if des(plain, k) == cipher: break             # known-plaintext attack
print(f"key found after {guess + 1} trials: {k:016X}")
print(f"real key                  : {key:016X}")
print("test decryption:", des(cipher, k, True).to_bytes(8, "big").decode())
```

**Output:**

```
key found after 4251 trials: 565455204C414234
real key                  : 565455204C414235
test decryption: NETWORKS
```

The key that was found differs from the real key only in a parity bit, which DES ignores. Each additional unknown key bit doubles the time.

# 5.3 Introduction to Number Theory

**Divisibility.** b divides a (b | a) if a = m b for an integer m. A **prime** number has only the divisors 1 and itself. Each integer greater than 1 has exactly one factorization into primes: 360 = 2^{3} × 3^{2} × 5.

**Greatest common divisor.** gcd(a, b) is the largest integer that divides both. If gcd(a, b) = 1, the numbers are **relatively prime**.

**Euclidean algorithm:** gcd(a, b) = gcd(b, a mod b), until the remainder is 0.

:::note Example 2 (Euclidean algorithm)
Find gcd(888, 312).
888 = 2 × 312 + 264; 312 = 1 × 264 + 48; 264 = 5 × 48 + 24; 48 = 2 × 24 + 0. So gcd = **24**.
:::

**Modular arithmetic.** a ≡ b (mod n) if n divides a − b. Then (a + b) mod n = [(a mod n) + (b mod n)] mod n, and the same is true for subtraction and multiplication.

**Multiplicative inverse.** a^{−1} mod n exists only if gcd(a, n) = 1. The **extended Euclidean algorithm** finds it.

:::note Example 3 (inverse)
Find the inverse of 37 modulo 120.
120 = 3 × 37 + 9 and 37 = 4 × 9 + 1. Backwards: 1 = 37 − 4 × 9 = 37 − 4 × (120 − 3 × 37) = **13** × 37 − 4 × 120.
So 37^{−1} = **13**. Check: 37 × 13 = 481 = 4 × 120 + 1.
:::

:::panel
**Fermat's theorem:** if p is prime and a is not divisible by p, then a^{p−1} ≡ 1 (mod p).
**Euler's totient φ(n):** how many positive integers less than n are relatively prime to n. φ(p) = p − 1; φ(pq) = (p − 1)(q − 1).
**Euler's theorem:** if gcd(a, n) = 1, then a^{φ(n)} ≡ 1 (mod n).
:::

:::note Example 4 (Fermat and Euler)
(a) Find 3^{202} mod 11. (b) Find φ(60). (c) Find 7^{18} mod 60.
(a) 3^{10} ≡ 1, so 3^{202} = (3^{10})^{20} × 3^{2} ≡ **9**.
(b) 60 = 2^{2} × 3 × 5: φ = 60 × (1/2) × (2/3) × (4/5) = **16**.
(c) 7^{16} ≡ 1, so 7^{18} ≡ 7^{2} = **49**.
:::

**Testing for primality.** The **Miller-Rabin** test writes n − 1 = 2^{k} q with q odd, takes a random a and computes a^{q}, a^{2q}, ... mod n. If the first value is not 1 and none of them is n − 1, then n is certainly **composite**. A composite number passes one test with a probability below 1/4, so after t tests below (1/4)^{t}.

**Chinese remainder theorem.** A number is determined by its remainders with respect to relatively prime moduli. Example: x ≡ 2 (mod 5) and x ≡ 3 (mod 7) gives x = 17 (mod 35).

**Discrete logarithms.** If the powers a, a^{2}, ..., a^{p−1} mod p are all different, a is a **primitive root** of p. Example: the powers of 3 modulo 7 are 3, 2, 6, 4, 5, 1. For b ≡ a^{i} (mod p) the exponent i is the **discrete logarithm** of b. It is easy to compute b from i, but for large primes it is infeasible to compute i from b.

# 5.4 Principles of Public-Key Cryptosystems

Public-key (asymmetric) cryptography was proposed by **Diffie and Hellman in 1976** to solve two problems of symmetric encryption: **key distribution** and **digital signatures**. Each user has **two related keys**: a **public key PU**, which everybody may know, and a **private key PR**, which is kept secret.

:::fig The two uses of public-key cryptography
type: draw
size: 460 142.6
poly 12 94.6 68 94.6 68 112.6 12 112.6 thin fill=blue
text 40 101.2 "message X" center bold size=6.8
poly 107 92.6 173 92.6 173 114.6 107 114.6 thin fill=lav
text 140 101.2 "encryption" center bold size=6.8
poly 287 92.6 353 92.6 353 114.6 287 114.6 thin fill=lav
text 320 101.2 "decryption" center bold size=6.8
poly 392 94.6 448 94.6 448 112.6 392 112.6 thin fill=green
text 420 101.2 "message X" center bold size=6.8
arrow 68.5 103.6 106.5 103.6 navy
arrow 173.5 103.6 286.5 103.6 navy
arrow 353.5 103.6 391.5 103.6 navy
text 230 106 "ciphertext Y" center size=6.6
poly 94 122.6 186 122.6 186 136.6 94 136.6 thin fill=cream
text 140 127.2 "B's public key PUb" center size=6.6
poly 274 122.6 366 122.6 366 136.6 274 136.6 thin fill=pink
text 320 127.2 "B's private key PRb" center size=6.6
arrow 140 122.6 140 115.1 navy
arrow 320 122.6 320 115.1 navy
text 230 79 "(a) confidentiality: everybody can encrypt, only B can decrypt" center bold size=7
text 40 114 "A" center bold size=7
text 420 114 "B" center bold size=7
poly 12 22.6 68 22.6 68 40.6 12 40.6 thin fill=blue
text 40 29.2 "message X" center bold size=6.8
poly 107 20.6 173 20.6 173 42.6 107 42.6 thin fill=lav
text 140 29.2 "encryption" center bold size=6.8
poly 287 20.6 353 20.6 353 42.6 287 42.6 thin fill=lav
text 320 29.2 "decryption" center bold size=6.8
poly 392 22.6 448 22.6 448 40.6 392 40.6 thin fill=green
text 420 29.2 "message X" center bold size=6.8
arrow 68.5 31.6 106.5 31.6 navy
arrow 173.5 31.6 286.5 31.6 navy
arrow 353.5 31.6 391.5 31.6 navy
text 230 34 "ciphertext Y" center size=6.6
poly 94 50.6 186 50.6 186 64.6 94 64.6 thin fill=pink
text 140 55.2 "A's private key PRa" center size=6.6
poly 274 50.6 366 50.6 366 64.6 274 64.6 thin fill=cream
text 320 55.2 "A's public key PUa" center size=6.6
arrow 140 50.6 140 43.1 navy
arrow 320 50.6 320 43.1 navy
text 230 7 "(b) authentication: only A can encrypt, everybody can check" center bold size=7
text 40 42 "A" center bold size=7
text 420 42 "B" center bold size=7
:::

- (a) **Confidentiality:** Y = E(PU_{b}, X), X = D(PR_{b}, Y).
- (b) **Authentication** (digital signature): Y = E(PR_{a}, X), X = D(PU_{a}, Y). It gives no confidentiality, because everybody can decrypt with the public key.
- Both together need two encryptions:

:::fig Confidentiality and authentication together: Z = E(PUb, E(PRa, X))
type: draw
size: 460 78.6
poly 11 23.6 41 23.6 41 43.6 11 43.6 thin fill=blue
text 26 31.2 "X" center bold size=6.8
poly 75 23.6 125 23.6 125 43.6 75 43.6 thin fill=lav
text 100 31.2 "encrypt" center bold size=6.8
poly 167 23.6 217 23.6 217 43.6 167 43.6 thin fill=lav
text 192 31.2 "encrypt" center bold size=6.8
poly 259 23.6 309 23.6 309 43.6 259 43.6 thin fill=lav
text 284 31.2 "decrypt" center bold size=6.8
poly 345 23.6 395 23.6 395 43.6 345 43.6 thin fill=lav
text 370 31.2 "decrypt" center bold size=6.8
poly 421 23.6 451 23.6 451 43.6 421 43.6 thin fill=green
text 436 31.2 "X" center bold size=6.8
arrow 41.7 33.6 74.3 33.6 navy
arrow 125.7 33.6 166.3 33.6 navy
arrow 217.7 33.6 258.3 33.6 navy
arrow 309.7 33.6 344.3 33.6 navy
arrow 395.7 33.6 420.3 33.6 navy
poly 80 58.6 120 58.6 120 72.6 80 72.6 thin fill=pink
text 100 63.2 "PRa" center bold size=6.8
arrow 100 58.6 100 44.6 navy
poly 172 58.6 212 58.6 212 72.6 172 72.6 thin fill=cream
text 192 63.2 "PUb" center bold size=6.8
arrow 192 58.6 192 44.6 navy
poly 264 58.6 304 58.6 304 72.6 264 72.6 thin fill=pink
text 284 63.2 "PRb" center bold size=6.8
arrow 284 58.6 284 44.6 navy
poly 350 58.6 390 58.6 390 72.6 350 72.6 thin fill=cream
text 370 63.2 "PUa" center bold size=6.8
arrow 370 58.6 370 44.6 navy
text 146 37 "Y" center size=6.8
text 238 37 "Z" center size=6.8
text 327 37 "Y" center size=6.8
text 100 7 "signature of A" center italic size=6.6
text 192 7 "secret for B" center italic size=6.6
text 284 7 "only B can" center italic size=6.6
text 370 7 "proof: from A" center italic size=6.6
:::

**Applications:** encryption and decryption, digital signature, and key exchange.

| Algorithm | Encryption | Digital signature | Key exchange |
|---|---|---|---|
| RSA | Yes | Yes | Yes |
| Elliptic curve | Yes | Yes | Yes |
| Diffie-Hellman | No | No | Yes |
| DSS | No | Yes | No |

**Requirements:** it must be easy to (1) generate a key pair, (2) encrypt with the public key, (3) decrypt with the private key; it must be infeasible to find (4) the private key from the public key, or (5) the message from the public key and the ciphertext. (6) Useful: the two keys can be applied in either order.

A **trap-door one-way function** is easy to compute in one direction and infeasible in the other direction, unless some additional information (the trap-door, the private key) is known.

| Point | Symmetric encryption | Public-key encryption |
|---|---|---|
| Keys | One key for both directions | Two keys, one of them public |
| Secrecy | The key must be secret at both ends | Only the private key is secret |
| Speed | Fast | Slow |
| Use | Large amounts of data | Session keys, signatures |
| Examples | DES, AES | RSA, elliptic curves |

**Attacks:** brute force (so large keys are used), computing the private key from the public key, and the probable-message attack (all possible short messages are encrypted and compared; remedy: random bits are added).

# 5.5 The RSA Algorithm

Published by **Rivest, Shamir and Adleman** (MIT, 1978). It is a block cipher in which the plaintext and the ciphertext are integers between 0 and n − 1.

:::panel
**Key generation**
1. Select two primes p and q (p ≠ q).
2. Compute n = p q.
3. Compute φ(n) = (p − 1)(q − 1).
4. Select e with gcd(φ(n), e) = 1 and 1 < e < φ(n).
5. Compute d ≡ e^{−1} (mod φ(n)).
6. **Public key PU = {e, n}. Private key PR = {d, n}.**
**Encryption:** C = M^{e} mod n (M < n). **Decryption:** M = C^{d} mod n.
:::

**Why does it work?** C^{d} = M^{ed} mod n. Because ed = k φ(n) + 1, M^{ed} = (M^{φ(n)})^{k} × M ≡ M (mod n) by Euler's theorem.

:::note Example 5 (RSA)
p = 13, q = 23, e = 5. Find the keys. Encrypt M = 100.
n = 13 × 23 = **299**. φ(n) = 12 × 22 = **264**. gcd(264, 5) = 1.
d: 5 × 53 = 265 = 264 + 1, so **d = 53**. PU = {5, 299}, PR = {53, 299}.
Encryption: 100^{2} mod 299 = 133; 100^{4} mod 299 = 133^{2} mod 299 = 48; C = 48 × 100 mod 299 = **16**.
Decryption: 16^{53} mod 299 = **100**.
:::

:::fig The RSA example with small numbers
type: draw
size: 460 63
poly 11 22.6 69 22.6 69 48.6 11 48.6 thin fill=blue
text 40 37.5 "plaintext" center bold size=6.8
text 40 28.9 "100" center bold size=6.8
poly 102 22.6 190 22.6 190 48.6 102 48.6 thin fill=lav
text 133 33 "100" right bold size=7.2
text 134 36.4 "5" left bold size=5
text 137.6 33 " mod 299" left bold size=7.2
poly 215 25.6 245 25.6 245 45.6 215 45.6 thin fill=cream
text 230 33.2 "16" center bold size=6.8
poly 270 22.6 358 22.6 358 48.6 270 48.6 thin fill=lav
text 297 33 "16" right bold size=7.2
text 298 36.4 "53" left bold size=5
text 305.2 33 " mod 299" left bold size=7.2
poly 391 22.6 449 22.6 449 48.6 391 48.6 thin fill=green
text 420 37.5 "plaintext" center bold size=6.8
text 420 28.9 "100" center bold size=6.8
arrow 69.5 35.6 101.5 35.6 navy
arrow 190.5 35.6 214.5 35.6 navy
arrow 245.5 35.6 269.5 35.6 navy
arrow 358.5 35.6 390.5 35.6 navy
text 146 7 "PU = {5, 299}" center size=7
text 314 7 "PR = {53, 299}" center size=7
text 230 51 "ciphertext" center size=6.6
:::

**Fast exponentiation (square and multiply).** The exponent is read in binary from the left. For each bit the result is squared; if the bit is 1, it is also multiplied by the base. 53 = 110101 in binary, so 16^{53} needs only 5 squarings and 3 multiplications after the first bit.

| Bit of 53 | 1 | 1 | 0 | 1 | 0 | 1 |
|---|---|---|---|---|---|---|
| Exponent so far | 1 | 3 | 6 | 13 | 26 | 53 |
| 16^{exponent} mod 299 | 16 | 209 | 27 | 3 | 9 | 100 |

**Security of RSA:**

- **Brute force:** all possible private keys; prevented by a large d.
- **Mathematical attacks:** the factorization of n into p and q. Today n should have at least **2048 bits**. p and q should have similar lengths, and p − 1 and q − 1 should have a large prime factor.
- **Timing attacks:** the running time of the decryption gives information about d. Remedies: constant time, random delay, **blinding** (multiplying by a random number).
- **Chosen ciphertext attacks:** prevented by random padding (OAEP).

**Python program: RSA with small and with large keys**

```
import math, secrets

def is_prime(n, rounds=20):                    # Miller-Rabin test
    if n < 4 or n % 2 == 0: return n in (2, 3)
    q, k = n - 1, 0
    while q % 2 == 0: q, k = q // 2, k + 1
    for _ in range(rounds):
        x = pow(2 + secrets.randbelow(n - 3), q, n)
        if x in (1, n - 1): continue
        for _ in range(k - 1):
            x = x * x % n
            if x == n - 1: break
        else: return False                     # composite for certain
    return True

def inverse(a, m):                             # extended Euclidean algorithm
    r0, r1, t0, t1 = m, a % m, 0, 1
    while r1:
        q = r0 // r1
        r0, r1, t0, t1 = r1, r0 - q * r1, t1, t0 - q * t1
    return t0 % m

def make_keys(p, q, e):
    n, phi = p * q, (p - 1) * (q - 1)
    assert math.gcd(e, phi) == 1
    return (e, n), (inverse(e, phi), n)

public, private = make_keys(13, 23, 5)
c = pow(100, *public)                          # C = M^e mod n
print("public", public, "private", private)
print("M = 100  C =", c, " decrypted:", pow(c, *private))

def prime(bits):
    while True:
        n = secrets.randbits(bits) | 1
        if n >= 2 ** (bits - 1) and is_prime(n): return n

public, private = make_keys(prime(256), prime(256), 65537)
message = "Computer networks"
m = int.from_bytes(message.encode(), "big")
c = pow(m, *public)
back = pow(c, *private)
print("decrypted text:", back.to_bytes(len(message), "big").decode())
```

**Output:**

```
public (5, 299) private (53, 299)
M = 100  C = 16  decrypted: 100
decrypted text: Computer networks
```

(256-bit primes are used here for speed. Real keys need primes of 1024 bits or more, and random padding.)

# 5.6 Key Management

There are two aspects: the distribution of **public** keys, and the use of public-key encryption to distribute **secret** keys.

## 5.6.1 Distribution of public keys

**(1) Public announcement.** Each user sends the public key to everybody, for example at the end of an email. Weakness: anyone can forge such an announcement and pretend to be another user.

**(2) Publicly available directory.** A trusted organization keeps a directory with {name, public key} entries. The users register in person or by secure communication and can replace their keys. Weakness: an opponent who gets the private key of the authority can give out false keys.

**(3) Public-key authority.** It gives tighter control. Each user knows the public key of the authority.

:::fig Public-key distribution by an authority
type: draw
size: 460 130.6
poly 175 104.6 285 104.6 285 124.6 175 124.6 thin fill=cream
text 230 112.2 "public-key authority" center bold size=6.8
poly 26 16.6 86 16.6 86 40.6 26 40.6 thin fill=blue
text 56 25.7 "A" center bold size=8
poly 374 16.6 434 16.6 434 40.6 374 40.6 thin fill=green
text 404 25.7 "B" center bold size=8
arrow 60 41.6 176 107.6 navy
text 90 78 "1 request, time T1" center size=6.4
arrow 192 103.6 78 41.6 red
text 150 62 "2 PUb, T1 (signed)" left size=6.4
arrow 400 41.6 284 107.6 navy
text 372 78 "4 request, time T2" center size=6.4
arrow 268 103.6 382 41.6 red
text 314 62 "5 PUa, T2 (signed)" right size=6.4
arrow 86.5 38.6 373.5 38.6 navy
text 230 41 "3 E(PUb, [ID of A, N1])" center size=6.4
arrow 373.5 28.6 86.5 28.6 red
text 230 19.5 "6 E(PUa, [N1, N2])" center size=6.4
arrow 86.5 16.6 373.5 16.6 navy
text 230 7 "7 E(PUb, N2)" center size=6.4
:::

- 1, 2: A asks for the key of B. The authority answers with a message encrypted with its private key. The timestamp T1 shows that the answer is not old.
- 3: A sends its identity and a **nonce** N1 (a number used once) to B.
- 4, 5: B gets the key of A in the same way.
- 6, 7: The nonces N1 and N2 prove to both that the partner is really there.

Weakness: the authority is a **bottleneck**, because it is needed for every new partner.

**(4) Public-key certificates.** A **certificate** contains the public key, the identity of the owner and a time of validity, signed with the private key of a trusted **certificate authority (CA)**:

**C_{A} = E(PR_{auth}, [T, ID_{A}, PU_{a}])**

:::fig Exchange of public-key certificates (CA and CB: certificates of A and B)
type: draw
size: 460 117.6
poly 170 91.6 290 91.6 290 111.6 170 111.6 thin fill=cream
text 230 99.2 "certificate authority (CA)" center bold size=6.8
poly 26 13.6 86 13.6 86 37.6 26 37.6 thin fill=blue
text 56 22.7 "A" center bold size=8
poly 374 13.6 434 13.6 434 37.6 374 37.6 thin fill=green
text 404 22.7 "B" center bold size=8
arrow 60 38.6 176 94.6 navy
text 100 73 "PUa" center size=6.6
arrow 196 90.6 82 38.6 red
text 146 53 "certificate CA" left size=6.6
arrow 400 38.6 284 94.6 navy
text 362 73 "PUb" center size=6.6
arrow 264 90.6 378 38.6 red
text 314 53 "certificate CB" right size=6.6
arrow 86.5 30.6 373.5 30.6 navy
text 230 34 "(1) certificate CA" center size=6.6
arrow 373.5 17.6 86.5 17.6 red
text 230 7 "(2) certificate CB" center size=6.6
:::

- Any participant can read a certificate and verify that it comes from the authority and is current.
- Only the authority can create and update certificates.
- The users exchange certificates directly, without contacting the authority. The standard format is **X.509**, used in TLS and S/MIME.

## 5.6.2 Public-key distribution of secret keys

Public-key encryption is slow, so it is used to distribute a secret **session key** for fast symmetric encryption.

**(1) Simple secret key distribution (Merkle).** A generates {PU_{a}, PR_{a}} and sends PU_{a} and its identity to B. B generates the secret key K_{s} and sends E(PU_{a}, K_{s}). Only A can decrypt it. No keys exist before and after the communication. But it is open to a **man-in-the-middle attack**: an opponent D replaces PU_{a} by its own key PU_{d}, learns K_{s}, and sends E(PU_{a}, K_{s}) to A. A and B do not notice it.

**(2) Secret key distribution with confidentiality and authentication.** A and B have already exchanged their public keys by one of the methods above.

:::fig Secret key distribution with confidentiality and authentication
type: draw
size: 460 141
poly 55 115 125 115 125 135 55 135 thin fill=blue
text 90 122.4 "A" center bold size=7.2
line 90 115 90 7 thin
poly 335 115 405 115 405 135 335 135 thin fill=green
text 370 122.4 "B" center bold size=7.2
line 370 115 370 7 thin
arrow 90 101 370 95 navy
text 230 101.4 "1 E(PUb, [N1, ID of A])" center size=6.8
arrow 370 77 90 71 red
text 230 77.4 "2 E(PUa, [N1, N2])" center size=6.8
arrow 90 53 370 47 navy
text 230 53.4 "3 E(PUb, N2)" center size=6.8
arrow 90 29 370 23 navy
text 230 29.4 "4 E(PUb, E(PRa, Ks))" center size=6.8
text 382 64.4 "proof: B" left italic size=6.2
text 382 42.4 "proof: A" left italic size=6.2
text 382 20.4 "session key Ks" left italic size=6.2
:::

In step 4, the encryption with PU_{b} makes sure that only B can read the key; the encryption with PR_{a} makes sure that only A could have sent it.

**(3) Hybrid scheme.** A key distribution centre (KDC) shares a master key with each user. Public-key encryption is used only to distribute the master keys; the session keys are encrypted with the master keys.

## 5.6.3 Diffie-Hellman key exchange

Two users agree on a secret key over an open channel. The security depends on the difficulty of the **discrete logarithm**. A prime q and a primitive root α of q are public.

:::fig Diffie-Hellman key exchange
type: draw
size: 460 125
poly 8 7 172 7 172 119 8 119 thin fill=blue
poly 288 7 452 7 452 119 288 119 thin fill=green
text 90 106.4 "user A" center bold size=7.4
text 370 106.4 "user B" center bold size=7.4
text 90 90.4 "private key XA = 8" center size=6.8
text 66 72.4 "YA = 5" right size=6.8
text 67 75.8 "8" left size=5
text 70.6 72.4 " mod 47 = 8" left size=6.8
text 66 36.4 "K = 41" right size=6.8
text 67 39.8 "8" left size=5
text 70.6 36.4 " mod 47 = 24" left size=6.8
text 370 90.4 "private key XB = 15" center size=6.8
text 346 72.4 "YB = 5" right size=6.8
text 347 75.8 "15" left size=5
text 354.2 72.4 " mod 47 = 41" left size=6.8
text 346 36.4 "K = 8" right size=6.8
text 347 39.8 "15" left size=5
text 354.2 36.4 " mod 47 = 24" left size=6.8
arrow 172.5 73 287.5 73 navy
text 230 75.4 "YA = 8" center bold size=6.8
arrow 287.5 49 172.5 49 red
text 230 51.4 "YB = 41" center bold size=6.8
text 230 28.4 "public: q = 47," center italic size=6.6
text 230 19.4 "primitive root 5" center italic size=6.6
text 90 14.4 "shared key 24" center bold size=6.8
text 370 14.4 "shared key 24" center bold size=6.8
:::

**Y_{A} = α^{XA} mod q, Y_{B} = α^{XB} mod q, K = (Y_{B})^{XA} mod q = (Y_{A})^{XB} mod q**

Both get the same key, because both compute α^{XA·XB} mod q. An attacker knows q, α, Y_{A} and Y_{B}, but would need a discrete logarithm to find XA or XB.

**Man-in-the-middle attack:** the protocol does not authenticate the partners. An attacker D exchanges one key with A and another key with B, and can read or change all the messages. Remedy: digital signatures and certificates.

:::fig Man-in-the-middle attack on Diffie-Hellman
type: draw
size: 460 121
poly 25 95 95 95 95 115 25 115 thin fill=blue
text 60 102.4 "A" center bold size=7.2
line 60 95 60 7 thin
poly 195 95 265 95 265 115 195 115 thin fill=pink
text 230 102.4 "attacker D" center bold size=7.2
line 230 95 230 7 thin
poly 365 95 435 95 435 115 365 115 thin fill=green
text 400 102.4 "B" center bold size=7.2
line 400 95 400 7 thin
arrow 60 85 230 79 navy
text 145 85.4 "YA" center size=6.8
arrow 230 67 400 61 red
text 315 67.4 "YD1" center size=6.8
arrow 400 47 230 41 navy
text 315 47.4 "YB" center size=6.8
arrow 230 47 60 41 red
text 145 47.4 "YD2" center size=6.8
text 145 14.4 "key K2 with A" center italic size=6.8
text 315 14.4 "key K1 with B" center italic size=6.8
:::

# 5.7 Elliptic Curve Cryptography

ECC offers the **same security with much smaller keys** than RSA, so less computation, storage and bandwidth. It is used in smart cards, phones and TLS.

| Symmetric key (bits) | RSA modulus (bits) | ECC key (bits) |
|---|---|---|
| 80 | 1024 | 160 |
| 112 | 2048 | 224 |
| 128 | 3072 | 256 |
| 192 | 7680 | 384 |
| 256 | 15360 | 512 |

An elliptic curve is described by **y^{2} = x^{3} + a x + b** with 4a^{3} + 27b^{2} ≠ 0, together with the **point at infinity O**, which acts as the zero.

:::fig Adding points on an elliptic curve (here with real numbers)
type: draw
size: 460 127
arrow 34 63 212 63 thin
arrow 120 7 120 121 thin
pline 54.1 63.2 54.2 64.6 54.3 66.3 54.5 67.9 54.8 69.5 55.2 71.1 55.6 72.6 56.1 74.2 56.8 75.7 57.5 77.2 58.2 78.7 59.1 80.1 60.0 81.5 61.1 82.8 62.2 84.1 63.4 85.3 64.7 86.5 66.0 87.6 67.5 88.6 69.0 89.6 70.6 90.5 72.3 91.3 74.0 92.1 75.9 92.7 77.8 93.3 79.8 93.8 81.9 94.2 84.1 94.5 86.4 94.7 88.7 94.8 91.1 94.8 93.7 94.7 96.2 94.5 98.9 94.2 101.7 93.8 104.5 93.2 107.4 92.6 110.4 91.8 113.5 91 116.7 90.1 119.9 89 123.3 87.9 126.7 86.8 130.2 85.6 133.8 84.4 137.4 83.4 141.2 82.4 145.0 81.7 148.9 81.4 152.9 81.5 157.0 82.2 161.1 83.4 165.3 85.2 169.7 87.6 174.1 90.4 178.5 93.7 183.1 97.4 187.8 101.4 192.5 105.8 197.3 110.6 202.2 115.6 navy
pline 54.1 62.8 54.2 61.4 54.3 59.7 54.5 58.1 54.8 56.5 55.2 54.9 55.6 53.4 56.1 51.8 56.8 50.3 57.5 48.8 58.2 47.3 59.1 45.9 60.0 44.5 61.1 43.2 62.2 41.9 63.4 40.7 64.7 39.5 66.0 38.4 67.5 37.4 69.0 36.4 70.6 35.5 72.3 34.7 74.0 33.9 75.9 33.3 77.8 32.7 79.8 32.2 81.9 31.8 84.1 31.5 86.4 31.3 88.7 31.2 91.1 31.2 93.7 31.3 96.2 31.5 98.9 31.8 101.7 32.2 104.5 32.8 107.4 33.4 110.4 34.2 113.5 35 116.7 35.9 119.9 37 123.3 38.1 126.7 39.2 130.2 40.4 133.8 41.6 137.4 42.6 141.2 43.6 145.0 44.3 148.9 44.6 152.9 44.5 157.0 43.8 161.1 42.6 165.3 40.8 169.7 38.4 174.1 35.6 178.5 32.3 183.1 28.6 187.8 24.6 192.5 20.2 197.3 15.4 202.2 10.4 navy
line 45 69.6 195 108.4 red
line 195.2 108.5 195.2 17.5 dash
circle 55.5 72.3 2.4 thin fill=pink
text 46.5 75.7 "P" center bold size=7
circle 120 89 2.4 thin fill=pink
text 114 93.4 "Q" center bold size=7
circle 195.2 108.5 2.4 thin fill=pink
text 203.2 100.9 "-(P + Q)" left bold size=7
circle 195.2 17.5 2.4 thin fill=pink
text 203.2 19.9 "P + Q" left bold size=7
text 262 104.4 "1. Draw the line through P and Q." left size=7
text 262 87.4 "2. It meets the curve in a third point." left size=7
text 262 70.4 "3. Reflect this point at the x axis:" left size=7
text 262 53.4 "  the result is P + Q." left size=7
text 262 36.4 "For P + P use the tangent at P." left size=7
text 262 19.4 "P + (-P) = O, the point at infinity." left size=7
:::

**Elliptic curves over Z_{p}.** In cryptography the variables are integers modulo a prime p: E_{p}(a, b). The rules for P = (x_{P}, y_{P}) and Q = (x_{Q}, y_{Q}):

:::panel
λ = (y_{Q} − y_{P})/(x_{Q} − x_{P}) mod p, if P ≠ Q
λ = (3(x_{P})^{2} + a)/(2y_{P}) mod p, if P = Q
x_{R} = λ^{2} − x_{P} − x_{Q} mod p; y_{R} = λ(x_{P} − x_{R}) − y_{P} mod p
The negative of (x, y) is (x, −y mod p). Division means multiplication by the inverse.
:::

:::note Example 6 (adding points)
On E_{19}(2, 9), y^{2} = x^{3} + 2x + 9 mod 19, take G = (0, 3). Find 2G and 3G. (All calculations are modulo 19.)
2G: λ = (3 × 0 + 2)/(2 × 3) = 2 × 6^{−1} = 2 × 16 = 32 = 13. x = 13^{2} − 0 − 0 = 169 = 17; y = 13 × (0 − 17) − 3 = −224 = 4. **2G = (17, 4)**.
3G = G + 2G: λ = (4 − 3)/(17 − 0) = 17^{−1} = 9. x = 81 − 0 − 17 = 64 = 7; y = 9 × (0 − 7) − 3 = −66 = 10. **3G = (7, 10)**.
The curve has 23 points together with O.
:::

**The hard problem:** Q = kP is easy to compute from k and P (repeated addition), but it is infeasible to find k from Q and P: the **elliptic curve discrete logarithm problem**.

**Key exchange with elliptic curves (ECDH).** Public: E_{q}(a, b) and a base point G of a large order n.

1. A selects a private key n_{A} < n and computes the public key P_{A} = n_{A} G. B does the same: P_{B} = n_{B} G.
2. They exchange P_{A} and P_{B}.
3. A computes K = n_{A} P_{B}, B computes K = n_{B} P_{A}. Both are equal to n_{A} n_{B} G.

**Encryption:** the message is encoded as a point P_{m}. A chooses a random k and sends the two points **C_{m} = {kG, P_{m} + kP_{B}}**. B subtracts n_{B}(kG) from the second point: P_{m} + kP_{B} − n_{B}(kG) = P_{m}.

**Python program: Diffie-Hellman and elliptic curves**

```
q, alpha = 47, 5                               # Diffie-Hellman
xa, xb = 8, 15                                 # private keys
ya, yb = pow(alpha, xa, q), pow(alpha, xb, q)  # public keys
print("DH  : YA =", ya, " YB =", yb, " K =", pow(yb, xa, q), "and", pow(ya, xb, q))

P, a, b = 19, 2, 9                             # curve y^2 = x^3 + ax + b mod P

def add(S, T):
    if S is None: return T                     # None is the point O
    if T is None: return S
    (x1, y1), (x2, y2) = S, T
    if x1 == x2 and (y1 + y2) % P == 0: return None
    if S == T: s = (3 * x1 * x1 + a) * pow(2 * y1, -1, P) % P
    else:      s = (y2 - y1) * pow(x2 - x1, -1, P) % P
    x3 = (s * s - x1 - x2) % P
    return x3, (s * (x1 - x3) - y1) % P

def times(k, S):                               # double and add
    R = None
    while k:
        if k & 1: R = add(R, S)
        S, k = add(S, S), k >> 1
    return R

points = [(x, y) for x in range(P) for y in range(P)
          if (y * y - x ** 3 - a * x - b) % P == 0]
print("ECC :", len(points) + 1, "points with O")
G = points[0]
print("kG  :", *[times(k, G) for k in range(1, 7)])
na, nb = 6, 9                                  # private keys
PA, PB = times(na, G), times(nb, G)            # public keys
print("PA =", PA, " PB =", PB, " K =", times(na, PB), "and", times(nb, PA))
M, k = times(5, G), 4                          # message point and random k
C1, C2 = times(k, G), add(M, times(k, PB))     # encryption for B
x, y = times(nb, C1)
print("cipher", C1, C2, " decrypted", add(C2, (x, -y % P)), "=", M)
```

**Output:**

```
DH  : YA = 8  YB = 41  K = 24 and 24
ECC : 23 points with O
kG  : (0, 3) (17, 4) (7, 10) (13, 3) (6, 16) (14, 11)
PA = (14, 11)  PB = (5, 12)  K = (4, 10) and (4, 10)
cipher (13, 3) (6, 3)  decrypted (6, 16) = (6, 16)
```

# 5.8 Message Authentication

**Message authentication** verifies that a received message comes from the **claimed source** and has **not been altered**. It can also check the order and the time. It protects against masquerade, content modification, sequence modification and timing modification. A **digital signature** also protects against **repudiation** by the source.

There are three classes of functions that produce an authenticator:

| Function | Authenticator |
|---|---|
| **Message encryption** | The ciphertext of the complete message |
| **Message authentication code (MAC)** | A value of fixed length, a function of the message **and a secret key** |
| **Hash function** | A value of fixed length, a function of the message only (no key) |

**(1) Message encryption.** With symmetric encryption, B knows that the message comes from A, because only A has the key K. But B must be able to recognize a correct plaintext, so a structure such as an error-detecting code (frame check sequence) is added **before** the encryption. With public-key encryption, E(PR_{a}, M) gives authentication and a signature.

**(2) MAC.** The two parties share a key K. The sender computes **MAC = C(K, M)** and sends it with the message. The receiver computes the MAC again and compares.

:::fig Message authentication code: MAC = C(K, M)
type: draw
size: 460 100.6
poly 23 72.6 97 72.6 97 94.6 23 94.6 thin fill=blue
text 60 81.2 "message M" center bold size=6.8
poly 23 14.6 97 14.6 97 40.6 23 40.6 thin fill=lav
text 60 29.5 "MAC" center bold size=6.8
text 60 20.9 "algorithm C" center bold size=6.8
arrow 60 72.1 60 41.1 navy
text 66 55 "key K" left bold size=6.6
poly 150 72.6 224 72.6 224 94.6 150 94.6 thin fill=blue
text 187 81.2 "message M" center bold size=6.8
poly 224 72.6 258 72.6 258 94.6 224 94.6 thin fill=pink
text 241 81.2 "MAC" center bold size=6.8
arrow 97.5 83.6 149 83.6 navy
pline 97.5 27.6 241 27.6 red
arrow 241 27.6 241 72.1 red
arrow 258.5 83.6 300 83.6 navy
text 279 87 "sent" center italic size=6.4
poly 301 72.6 375 72.6 375 94.6 301 94.6 thin fill=green
text 338 81.2 "message M" center bold size=6.8
poly 301 14.6 375 14.6 375 40.6 301 40.6 thin fill=lav
text 338 29.5 "MAC" center bold size=6.8
text 338 20.9 "algorithm C" center bold size=6.8
arrow 338 72.1 338 41.1 navy
text 344 55 "key K" left bold size=6.6
poly 403 16.6 453 16.6 453 38.6 403 38.6 thin fill=cream
text 428 25.2 "compare" center bold size=6.8
arrow 375.5 27.6 402.5 27.6 navy
poly 411 72.6 445 72.6 445 94.6 411 94.6 thin fill=pink
text 428 81.2 "MAC" center bold size=6.8
line 375.5 83.6 410.5 83.6 navy
arrow 428 72.1 428 39.1 red
text 428 7 "equal: accept" center bold size=6.6
:::

If they are equal, the message was not altered, and it comes from the right sender. If it contains a sequence number, the order is also correct. Differences from encryption: a MAC does not have to be reversible; it gives no confidentiality; it gives no digital signature, because both parties have the same key.

**Why a MAC and not simply encryption?** The same message goes to many receivers and only one has to check it; checking can be done selectively; a program can be run without decrypting it every time; authentication and confidentiality can be placed in different layers.

**(3) Hash function.** h = H(M) is the **message digest**, a kind of fingerprint. It needs protection, for example E(K, H(M)), or E(PR_{a}, H(M)), which is a **digital signature**. Requirements for H:

- it can be applied to data of any size and gives a fixed length; it is easy to compute;
- **one-way:** it is infeasible to find M from h;
- **weak collision resistance:** for a given x it is infeasible to find y ≠ x with H(y) = H(x);
- **strong collision resistance:** it is infeasible to find any pair with H(x) = H(y).

For an m-bit hash code a collision is found after about 2^{m/2} trials (**birthday attack**). Example: SHA-256 has 256 bits.

**HMAC** makes a MAC from a hash function. It is used in IPsec and TLS.

:::fig HMAC(K, M) = H[(K+ XOR opad) joined with H[(K+ XOR ipad) joined with M]]
type: draw
size: 460 109
poly 22 84.6 98 84.6 98 102.6 22 102.6 thin fill=pink
text 60 91.2 "K+ XOR ipad" center bold size=6.8
poly 102 84.6 190 84.6 190 102.6 102 102.6 thin fill=blue
text 146 91.2 "message M" center bold size=6.8
poly 270 84.6 330 84.6 330 102.6 270 102.6 thin fill=lav
text 300 91.2 "hash H" center bold size=6.8
arrow 190.5 93.6 269.5 93.6 navy
text 230 97 "joined" center italic size=6.2
poly 22 30.6 98 30.6 98 48.6 22 48.6 thin fill=pink
text 60 37.2 "K+ XOR opad" center bold size=6.8
poly 102 30.6 190 30.6 190 48.6 102 48.6 thin fill=cream
text 146 37.2 "inner hash" center bold size=6.8
poly 270 30.6 330 30.6 330 48.6 270 48.6 thin fill=lav
text 300 37.2 "hash H" center bold size=6.8
arrow 190.5 39.6 269.5 39.6 navy
pline 300 84.1 300 66.6 146 66.6 red
arrow 146 66.6 146 49.1 red
arrow 330.5 39.6 374 39.6 navy
poly 375 30.6 449 30.6 449 48.6 375 48.6 thin fill=green
text 412 37.2 "HMAC" center bold size=6.8
text 230 7 "K+: key with zeros added to the block size b; ipad = 36 hex, opad = 5C hex, repeated" center italic size=6.6
:::

**Python program: HMAC with SHA-256**

```
import hashlib, hmac

def my_hmac(key, message):                       # HMAC with SHA-256
    block = 64                                   # block size b of SHA-256 in bytes
    if len(key) > block: key = hashlib.sha256(key).digest()
    key = key.ljust(block, b"\0")
    inner = bytes(k ^ 0x36 for k in key)         # K+ XOR ipad
    outer = bytes(k ^ 0x5C for k in key)         # K+ XOR opad
    return hashlib.sha256(outer + hashlib.sha256(inner + message).digest()).hexdigest()

key, message = b"shared secret", b"Pay 500 rupees to Ravi"
tag = my_hmac(key, message)
print("tag      ", tag[:32], "...")
print("library  ", hmac.new(key, message, "sha256").hexdigest() == tag)
print("changed  ", my_hmac(key, b"Pay 900 rupees to Ravi") == tag)
print("wrong key", my_hmac(b"guess", message) == tag)
```

**Output:**

```
tag       75985d690ce2148fe73471dad3da863d ...
library   True
changed   False
wrong key False
```

# 5.9 Practice (with answers)

:::panel
1. **Which attacks are passive?** Release of message contents and traffic analysis.
2. **Encrypt VTU with the Caesar cipher, k = 3.** YWX.
3. **How many keys does the Caesar cipher have?** 25.
4. **Which cipher is unbreakable?** The one-time pad.
5. **Find φ(77).** 6 × 10 = 60.
6. **Find the inverse of 3 modulo 26.** 9.
7. **RSA with p = 5, q = 11, e = 3. Find d.** φ = 40; 3 × 27 = 81 = 2 × 40 + 1, so d = 27.
8. **With which key does A sign a message?** With its own private key.
9. **What does a certificate connect?** An identity with a public key.
10. **What is the difference between a MAC and a hash?** A MAC needs a secret key.
:::

# Quick Revision

:::panel
- CIA: confidentiality, integrity, availability. X.800: attacks, services, mechanisms.
- Passive: contents, traffic analysis (prevent). Active: masquerade, replay, modification, denial of service (detect).
- Services: authentication, access control, confidentiality, integrity, nonrepudiation.
- Substitution: Caesar, monoalphabetic, Playfair, Hill, Vigenère, one-time pad. Transposition: rail fence, columns.
- Fermat: a^{p−1} ≡ 1. Euler: a^{φ(n)} ≡ 1. φ(pq) = (p − 1)(q − 1).
- RSA: C = M^{e} mod n, M = C^{d} mod n, ed ≡ 1 mod φ(n).
- Public keys: announcement, directory, authority, certificates.
- Secret keys: simple (man in the middle), with confidentiality and authentication, hybrid.
- Diffie-Hellman: discrete logarithm. ECC: Q = kP, small keys.
- Authentication: encryption, MAC = C(K, M), hash; HMAC.
:::

# 5.10 Important Exam Questions

:::panel
1. Explain passive and active security attacks with diagrams.
2. Explain the security services and mechanisms of X.800.
3. Explain the model for network security with a diagram. List the four design tasks.
4. Explain the model of symmetric encryption and the types of cryptanalytic attacks.
5. Explain the Caesar, Playfair and Hill ciphers with examples.
6. Explain the Vigenère cipher, the one-time pad and transposition techniques.
7. State and explain Fermat's theorem and Euler's theorem. Find an inverse with the Euclidean algorithm.
8. Explain the principles of public-key cryptosystems: confidentiality and authentication.
9. Explain the RSA algorithm with an example. Discuss its security.
10. Explain the four methods for the distribution of public keys.
11. Explain the public-key distribution of secret keys.
12. Explain the Diffie-Hellman key exchange with an example and the man-in-the-middle attack.
13. Explain elliptic curve cryptography: addition of points, key exchange and encryption.
14. Explain message authentication: MAC, hash functions and HMAC.
15. Explain the structure of DES with a diagram.
:::

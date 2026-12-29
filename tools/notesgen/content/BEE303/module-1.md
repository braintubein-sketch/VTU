---
code: BEE303
subject: Analog Electronic Circuits
scheme: VTU 2022 Scheme
module: 1
title: Diode Circuits, Transistor Biasing and Stabilization
syllabus: Diode circuits: diode clipping and clamping circuits. Transistor biasing and stabilization: operating point, dc load line, analysis and design of fixed bias circuit, emitter-stabilized bias circuit, collector to base bias circuit, voltage divider bias circuit, modified dc bias with voltage feedback. Bias stabilization and stability factors for fixed bias, collector to base bias and voltage divider bias circuits, bias compensation, transistor switching circuits.
---

# 1.1 Diode Clipping Circuits

A **clipper (limiter)** cuts off a part of the input wave above or below a certain level. The rest of the wave keeps its shape. It needs a diode and a resistor; a battery sets the level.

:::fig Clipping circuits and their output waves
type: draw
size: 460 195.4
circle 20.0 177 2 thin fill=white
text 15.0 174.4 "v_{i}" right size=7.2
pline 22.0 177 36.0 177 navy
pline 22.0 111 112.0 111 navy
circle 20.0 111 2 thin fill=white
circle 114.0 177 2 thin fill=white
circle 114.0 111 2 thin fill=white
text 119.0 174.4 "v_{o}" left size=7.2
line 36.0 177 50.6 177 navy
line 61.4 177 76.0 177 navy
poly 50.6 182.4 50.6 171.6 61.4 177 thin fill=cream
line 61.4 171.6 61.4 182.4 navy
pline 76.0 177 112.0 177 navy
pline 86.0 177 86.0 154 89.6 152.3 82.4 149 89.6 145.7 82.4 142.3 89.6 139 82.4 135.7 86.0 134 86.0 111 navy
text 98.0 141.4 "R" left size=7.2
dot 86.0 177
dot 86.0 111
text 68.0 86.4 "series clipper" center bold size=7
circle 176.0 177 2 thin fill=white
text 171.0 174.4 "v_{i}" right size=7.2
pline 178.0 177 192.0 177 navy
pline 178.0 111 268.0 111 navy
circle 176.0 111 2 thin fill=white
circle 270.0 177 2 thin fill=white
circle 270.0 111 2 thin fill=white
text 275.0 174.4 "v_{o}" left size=7.2
pline 190.0 177 199.0 177 200.7 180.6 204.0 173.4 207.3 180.6 210.7 173.4 214.0 180.6 217.3 173.4 219.0 177 228.0 177 navy
text 209.0 183.4 "R" center size=7.2
pline 228.0 177 268.0 177 navy
line 242.0 177 242.0 167.4 navy
line 242.0 156.6 242.0 147 navy
poly 247.4 167.4 236.6 167.4 242.0 156.6 thin fill=cream
line 236.6 156.6 247.4 156.6 navy
line 242.0 147 242.0 132 navy
line 242.0 126 242.0 111 navy
line 234.0 132 250.0 132 navy
line 237.5 126 246.5 126 thick
text 254.0 126.4 "V" left size=7.2
dot 242.0 177
dot 242.0 111
text 224.0 86.4 "shunt clipper with bias" center bold size=7
circle 332.0 177 2 thin fill=white
text 327.0 174.4 "v_{i}" right size=7.2
pline 334.0 177 348.0 177 navy
pline 334.0 111 424.0 111 navy
circle 332.0 111 2 thin fill=white
circle 426.0 177 2 thin fill=white
circle 426.0 111 2 thin fill=white
text 431.0 174.4 "v_{o}" left size=7.2
pline 346.0 177 352.0 177 353.7 180.6 357.0 173.4 360.3 180.6 363.7 173.4 367.0 180.6 370.3 173.4 372.0 177 378.0 177 navy
text 362.0 183.4 "R" center size=7.2
pline 378.0 177 424.0 177 navy
line 384.0 177 384.0 167.4 navy
line 384.0 156.6 384.0 147 navy
poly 389.4 167.4 378.6 167.4 384.0 156.6 thin fill=cream
line 378.6 156.6 389.4 156.6 navy
line 384.0 147 384.0 132 navy
line 384.0 126 384.0 111 navy
line 376.0 132 392.0 132 navy
line 379.5 126 388.5 126 thick
text 373.0 126.4 "V_{1}" right size=7.2
line 412.0 147 412.0 156.6 navy
line 412.0 167.4 412.0 177 navy
poly 406.6 156.6 417.4 156.6 412.0 167.4 thin fill=cream
line 417.4 167.4 406.6 167.4 navy
line 412.0 147 412.0 132 navy
line 412.0 126 412.0 111 navy
line 407.5 132 416.5 132 navy
line 404.0 126 420.0 126 navy
text 424.0 126.4 "V_{2}" left size=7.2
dot 384.0 177
dot 384.0 111
dot 412.0 177
dot 412.0 111
text 380.0 86.4 "two-level clipper" center bold size=7
arrow 26.0 37 122.0 37 navy
arrow 26.0 7 26.0 71 navy
pline 26.0 37 26.9 40.3 27.7 43.5 28.6 46.6 29.4 49.5 30.3 52.3 31.2 54.8 32.0 57 32.9 59 33.7 60.5 34.6 61.7 35.5 62.5 36.3 62.9 37.2 62.9 38.0 62.5 38.9 61.7 39.8 60.5 40.6 59 41.5 57 42.3 54.8 43.2 52.3 44.1 49.5 44.9 46.6 45.8 43.5 46.6 40.3 47.5 37 48.4 33.7 49.2 30.5 50.1 27.4 50.9 24.5 51.8 21.7 52.7 19.2 53.5 17 54.4 15 55.2 13.5 56.1 12.3 57.0 11.5 57.8 11.1 58.7 11.1 59.5 11.5 60.4 12.3 61.3 13.5 62.1 15 63.0 17 63.8 19.2 64.7 21.7 65.6 24.5 66.4 27.4 67.3 30.5 68.1 33.7 69.0 37 69.9 40.3 70.7 43.5 71.6 46.6 72.4 49.5 73.3 52.3 74.2 54.8 75.0 57 75.9 59 76.7 60.5 77.6 61.7 78.5 62.5 79.3 62.9 80.2 62.9 81.0 62.5 81.9 61.7 82.8 60.5 83.6 59 84.5 57 85.3 54.8 86.2 52.3 87.1 49.5 87.9 46.6 88.8 43.5 89.6 40.3 90.5 37 91.4 33.7 92.2 30.5 93.1 27.4 93.9 24.5 94.8 21.7 95.7 19.2 96.5 17 97.4 15 98.2 13.5 99.1 12.3 100.0 11.5 100.8 11.1 101.7 11.1 102.5 11.5 103.4 12.3 104.3 13.5 105.1 15 106.0 17 106.8 19.2 107.7 21.7 108.6 24.5 109.4 27.4 110.3 30.5 111.1 33.7 112.0 37 hidden
arrow 26.0 37 122.0 37 navy
arrow 26.0 7 26.0 71 navy
pline 26.0 37 26.9 37.3 27.7 40.5 28.6 43.6 29.4 46.5 30.3 49.3 31.2 51.8 32.0 54 32.9 56 33.7 57.5 34.6 58.7 35.5 59.5 36.3 59.9 37.2 59.9 38.0 59.5 38.9 58.7 39.8 57.5 40.6 56 41.5 54 42.3 51.8 43.2 49.3 44.1 46.5 44.9 43.6 45.8 40.5 46.6 37.3 47.5 37 48.4 37 49.2 37 50.1 37 50.9 37 51.8 37 52.7 37 53.5 37 54.4 37 55.2 37 56.1 37 57.0 37 57.8 37 58.7 37 59.5 37 60.4 37 61.3 37 62.1 37 63.0 37 63.8 37 64.7 37 65.6 37 66.4 37 67.3 37 68.1 37 69.0 37 69.9 37.3 70.7 40.5 71.6 43.6 72.4 46.5 73.3 49.3 74.2 51.8 75.0 54 75.9 56 76.7 57.5 77.6 58.7 78.5 59.5 79.3 59.9 80.2 59.9 81.0 59.5 81.9 58.7 82.8 57.5 83.6 56 84.5 54 85.3 51.8 86.2 49.3 87.1 46.5 87.9 43.6 88.8 40.5 89.6 37.3 90.5 37 91.4 37 92.2 37 93.1 37 93.9 37 94.8 37 95.7 37 96.5 37 97.4 37 98.2 37 99.1 37 100.0 37 100.8 37 101.7 37 102.5 37 103.4 37 104.3 37 105.1 37 106.0 37 106.8 37 107.7 37 108.6 37 109.4 37 110.3 37 111.1 37 112.0 37 red
text 22.0 62.4 "v_{o}" right size=7
arrow 182.0 37 278.0 37 navy
arrow 182.0 7 182.0 71 navy
pline 182.0 37 182.9 40.3 183.7 43.5 184.6 46.6 185.4 49.5 186.3 52.3 187.2 54.8 188.0 57 188.9 59 189.7 60.5 190.6 61.7 191.5 62.5 192.3 62.9 193.2 62.9 194.0 62.5 194.9 61.7 195.8 60.5 196.6 59 197.5 57 198.3 54.8 199.2 52.3 200.1 49.5 200.9 46.6 201.8 43.5 202.6 40.3 203.5 37 204.4 33.7 205.2 30.5 206.1 27.4 206.9 24.5 207.8 21.7 208.7 19.2 209.5 17 210.4 15 211.2 13.5 212.1 12.3 213.0 11.5 213.8 11.1 214.7 11.1 215.5 11.5 216.4 12.3 217.3 13.5 218.1 15 219.0 17 219.8 19.2 220.7 21.7 221.6 24.5 222.4 27.4 223.3 30.5 224.1 33.7 225.0 37 225.9 40.3 226.7 43.5 227.6 46.6 228.4 49.5 229.3 52.3 230.2 54.8 231.0 57 231.9 59 232.7 60.5 233.6 61.7 234.5 62.5 235.3 62.9 236.2 62.9 237.0 62.5 237.9 61.7 238.8 60.5 239.6 59 240.5 57 241.3 54.8 242.2 52.3 243.1 49.5 243.9 46.6 244.8 43.5 245.6 40.3 246.5 37 247.4 33.7 248.2 30.5 249.1 27.4 249.9 24.5 250.8 21.7 251.7 19.2 252.5 17 253.4 15 254.2 13.5 255.1 12.3 256.0 11.5 256.8 11.1 257.7 11.1 258.5 11.5 259.4 12.3 260.3 13.5 261.1 15 262.0 17 262.8 19.2 263.7 21.7 264.6 24.5 265.4 27.4 266.3 30.5 267.1 33.7 268.0 37 hidden
arrow 182.0 37 278.0 37 navy
arrow 182.0 7 182.0 71 navy
pline 182.0 37 182.9 40.3 183.7 43.5 184.6 46.6 185.4 49.5 186.3 51 187.2 51 188.0 51 188.9 51 189.7 51 190.6 51 191.5 51 192.3 51 193.2 51 194.0 51 194.9 51 195.8 51 196.6 51 197.5 51 198.3 51 199.2 51 200.1 49.5 200.9 46.6 201.8 43.5 202.6 40.3 203.5 37 204.4 33.7 205.2 30.5 206.1 27.4 206.9 24.5 207.8 21.7 208.7 19.2 209.5 17 210.4 15 211.2 13.5 212.1 12.3 213.0 11.5 213.8 11.1 214.7 11.1 215.5 11.5 216.4 12.3 217.3 13.5 218.1 15 219.0 17 219.8 19.2 220.7 21.7 221.6 24.5 222.4 27.4 223.3 30.5 224.1 33.7 225.0 37 225.9 40.3 226.7 43.5 227.6 46.6 228.4 49.5 229.3 51 230.2 51 231.0 51 231.9 51 232.7 51 233.6 51 234.5 51 235.3 51 236.2 51 237.0 51 237.9 51 238.8 51 239.6 51 240.5 51 241.3 51 242.2 51 243.1 49.5 243.9 46.6 244.8 43.5 245.6 40.3 246.5 37 247.4 33.7 248.2 30.5 249.1 27.4 249.9 24.5 250.8 21.7 251.7 19.2 252.5 17 253.4 15 254.2 13.5 255.1 12.3 256.0 11.5 256.8 11.1 257.7 11.1 258.5 11.5 259.4 12.3 260.3 13.5 261.1 15 262.0 17 262.8 19.2 263.7 21.7 264.6 24.5 265.4 27.4 266.3 30.5 267.1 33.7 268.0 37 red
text 178.0 62.4 "v_{o}" right size=7
arrow 338.0 37 434.0 37 navy
arrow 338.0 7 338.0 71 navy
pline 338.0 37 338.9 40.3 339.7 43.5 340.6 46.6 341.4 49.5 342.3 52.3 343.2 54.8 344.0 57 344.9 59 345.7 60.5 346.6 61.7 347.5 62.5 348.3 62.9 349.2 62.9 350.0 62.5 350.9 61.7 351.8 60.5 352.6 59 353.5 57 354.3 54.8 355.2 52.3 356.1 49.5 356.9 46.6 357.8 43.5 358.6 40.3 359.5 37 360.4 33.7 361.2 30.5 362.1 27.4 362.9 24.5 363.8 21.7 364.7 19.2 365.5 17 366.4 15 367.2 13.5 368.1 12.3 369.0 11.5 369.8 11.1 370.7 11.1 371.5 11.5 372.4 12.3 373.3 13.5 374.1 15 375.0 17 375.8 19.2 376.7 21.7 377.6 24.5 378.4 27.4 379.3 30.5 380.1 33.7 381.0 37 381.9 40.3 382.7 43.5 383.6 46.6 384.4 49.5 385.3 52.3 386.2 54.8 387.0 57 387.9 59 388.7 60.5 389.6 61.7 390.5 62.5 391.3 62.9 392.2 62.9 393.0 62.5 393.9 61.7 394.8 60.5 395.6 59 396.5 57 397.3 54.8 398.2 52.3 399.1 49.5 399.9 46.6 400.8 43.5 401.6 40.3 402.5 37 403.4 33.7 404.2 30.5 405.1 27.4 405.9 24.5 406.8 21.7 407.7 19.2 408.5 17 409.4 15 410.2 13.5 411.1 12.3 412.0 11.5 412.8 11.1 413.7 11.1 414.5 11.5 415.4 12.3 416.3 13.5 417.1 15 418.0 17 418.8 19.2 419.7 21.7 420.6 24.5 421.4 27.4 422.3 30.5 423.1 33.7 424.0 37 hidden
arrow 338.0 37 434.0 37 navy
arrow 338.0 7 338.0 71 navy
pline 338.0 37 338.9 40.3 339.7 43.5 340.6 46.6 341.4 49.5 342.3 51 343.2 51 344.0 51 344.9 51 345.7 51 346.6 51 347.5 51 348.3 51 349.2 51 350.0 51 350.9 51 351.8 51 352.6 51 353.5 51 354.3 51 355.2 51 356.1 49.5 356.9 46.6 357.8 43.5 358.6 40.3 359.5 37 360.4 33.7 361.2 30.5 362.1 27.4 362.9 25 363.8 25 364.7 25 365.5 25 366.4 25 367.2 25 368.1 25 369.0 25 369.8 25 370.7 25 371.5 25 372.4 25 373.3 25 374.1 25 375.0 25 375.8 25 376.7 25 377.6 25 378.4 27.4 379.3 30.5 380.1 33.7 381.0 37 381.9 40.3 382.7 43.5 383.6 46.6 384.4 49.5 385.3 51 386.2 51 387.0 51 387.9 51 388.7 51 389.6 51 390.5 51 391.3 51 392.2 51 393.0 51 393.9 51 394.8 51 395.6 51 396.5 51 397.3 51 398.2 51 399.1 49.5 399.9 46.6 400.8 43.5 401.6 40.3 402.5 37 403.4 33.7 404.2 30.5 405.1 27.4 405.9 25 406.8 25 407.7 25 408.5 25 409.4 25 410.2 25 411.1 25 412.0 25 412.8 25 413.7 25 414.5 25 415.4 25 416.3 25 417.1 25 418.0 25 418.8 25 419.7 25 420.6 25 421.4 27.4 422.3 30.5 423.1 33.7 424.0 37 red
text 334.0 62.4 "v_{o}" right size=7
:::

- **Series clipper:** the diode is in series with the load. The positive half passes (less 0.7 V), the negative half is cut. With the diode turned round, the positive half is cut.
- **Shunt (parallel) clipper:** the diode is parallel to the output. While the diode is off, v_{o} = v_{i}. When it conducts, v_{o} stays at the diode level.
- **Biased clipper:** a battery V moves the level: the output is clipped at **V + 0.7 V**.
- **Two-level clipper (slicer):** two diodes with batteries keep the output between **+(V_{1} + 0.7)** and **−(V_{2} + 0.7)**.

**How to solve a clipper:** 1. Find the input voltage at which the diode changes its state. 2. Diode off: open circuit. 3. Diode on: replace it by 0.7 V. 4. Draw the output.

**Uses:** protection of inputs, shaping of waves, noise limiter in receivers.

:::note Example 1 (biased clipper)
A shunt clipper with silicon diode and V = 4 V gets a sine wave of 10 V peak. Find the output levels. What changes for a two-level clipper with V_{1} = 4 V and V_{2} = 3 V?
The diode conducts for v_{i} above 4 + 0.7 = 4.7 V. Output: from **−10 V to +4.7 V**. Two-level: from **−3.7 V to +4.7 V**.
:::

# 1.2 Clamping Circuits

A **clamper** moves the whole wave up or down by a dc voltage. The shape and the peak-to-peak value stay the same. It needs a **capacitor, a diode and a resistor**.

:::fig Clamping circuits: the whole wave is moved up or down
type: draw
size: 460 191.4
circle 20.0 169 2 thin fill=white
text 15.0 166.4 "v_{i}" right size=7.2
pline 22.0 169 30.0 169 navy
pline 30.0 169 45.0 169 navy
pline 49.0 169 64.0 169 navy
pline 45.0 161 45.0 177 thick
pline 49.0 161 49.0 177 thick
text 47.0 179.4 "C" center size=7.2
pline 64.0 169 124.0 169 navy
pline 22.0 107 124.0 107 navy
circle 20.0 107 2 thin fill=white
circle 126.0 169 2 thin fill=white
circle 126.0 107 2 thin fill=white
text 131.0 166.4 "v_{o}" left size=7.2
line 76.0 107 76.0 132.6 navy
line 76.0 143.4 76.0 169 navy
poly 70.6 132.6 81.4 132.6 76.0 143.4 thin fill=cream
line 81.4 143.4 70.6 143.4 navy
pline 104.0 169 104.0 148 107.6 146.3 100.4 143 107.6 139.7 100.4 136.3 107.6 133 100.4 129.7 104.0 128 104.0 107 navy
text 116.0 135.4 "R" left size=7.2
dot 76.0 169
dot 76.0 107
dot 104.0 169
dot 104.0 107
text 74.0 82.4 "positive clamper" center bold size=7
circle 250.0 169 2 thin fill=white
text 245.0 166.4 "v_{i}" right size=7.2
pline 252.0 169 260.0 169 navy
pline 260.0 169 275.0 169 navy
pline 279.0 169 294.0 169 navy
pline 275.0 161 275.0 177 thick
pline 279.0 161 279.0 177 thick
text 277.0 179.4 "C" center size=7.2
pline 294.0 169 354.0 169 navy
pline 252.0 107 354.0 107 navy
circle 250.0 107 2 thin fill=white
circle 356.0 169 2 thin fill=white
circle 356.0 107 2 thin fill=white
text 361.0 166.4 "v_{o}" left size=7.2
line 306.0 169 306.0 143.4 navy
line 306.0 132.6 306.0 107 navy
poly 311.4 143.4 300.6 143.4 306.0 132.6 thin fill=cream
line 300.6 132.6 311.4 132.6 navy
pline 334.0 169 334.0 148 337.6 146.3 330.4 143 337.6 139.7 330.4 136.3 337.6 133 330.4 129.7 334.0 128 334.0 107 navy
text 346.0 135.4 "R" left size=7.2
dot 306.0 169
dot 306.0 107
dot 334.0 169
dot 334.0 107
text 304.0 82.4 "negative clamper" center bold size=7
arrow 30.0 35 104.0 35 navy
arrow 30.0 7 30.0 67 navy
pline 30.0 47 30.0 47 46.0 47 46.0 23 62.0 23 62.0 47 78.0 47 78.0 23 94.0 23 blue
text 26.0 44.4 "+V_{m}" right size=6.6
text 26.0 20.4 "−V_{m}" right size=6.6
text 34.0 63.4 "v_{i}" left size=7
arrow 134.0 35 208.0 35 navy
arrow 134.0 7 134.0 67 navy
pline 134.0 57 134.0 57 150.0 57 150.0 33 166.0 33 166.0 57 182.0 57 182.0 33 198.0 33 red
text 130.0 54.4 "2V_{m}" right size=6.6
text 130.0 30.4 "" right size=6.6
text 138.0 63.4 "v_{o}" left size=7
arrow 266.0 35 340.0 35 navy
arrow 266.0 7 266.0 67 navy
pline 266.0 47 266.0 47 282.0 47 282.0 23 298.0 23 298.0 47 314.0 47 314.0 23 330.0 23 blue
text 262.0 44.4 "+V_{m}" right size=6.6
text 262.0 20.4 "−V_{m}" right size=6.6
text 270.0 63.4 "v_{i}" left size=7
arrow 376.0 35 450.0 35 navy
arrow 376.0 7 376.0 67 navy
pline 376.0 37 376.0 37 392.0 37 392.0 13 408.0 13 408.0 37 424.0 37 424.0 13 440.0 13 red
text 372.0 34.4 "" right size=6.6
text 372.0 10.4 "−2V_{m}" right size=6.6
text 380.0 63.4 "v_{o}" left size=7
:::

**Working of the positive clamper:** in the negative half cycle the diode conducts and the capacitor charges to V_{m} − 0.7 V. In the positive half cycle the diode is off and the capacitor is in series with the input:

**v_{o} = v_{i} + (V_{m} − 0.7)**

- The output goes from **−0.7 V to 2V_{m} − 0.7 V**. A **negative clamper** has the diode turned round: from +0.7 V to −(2V_{m} − 0.7 V).
- **Condition:** the capacitor must hold its charge, so **RC must be much larger than the period** (at least 10 times).
- With a **battery** in series with the diode the level can be chosen.
- **Uses:** dc restorer in television receivers, voltage doubler.

:::note Example 2 (clamper)
A square wave of ±10 V and 1 kHz goes to a positive clamper with R = 100 kΩ, C = 0.1 µF. Find the output and check the time constant.
Capacitor: 10 − 0.7 = 9.3 V. Output: from −10 + 9.3 = **−0.7 V** to 10 + 9.3 = **19.3 V**. RC = 10^{5} × 10^{−7} = 10 ms = 10 periods: **enough**.
:::

| | Clipper | Clamper |
|---|---|---|
| **Effect** | Cuts a part of the wave | Moves the whole wave |
| **Shape** | Changed | Not changed |
| **Capacitor** | No | Yes |

# 1.3 Operating Point and DC Load Line

**Biasing** sets the dc currents and voltages of a transistor without signal. This point (I_{CQ}, V_{CEQ}) is the **operating point or Q point**.

:::fig Fixed bias circuit, dc load line and operating point
type: draw
size: 460 154
circle 89.0 77.6 14.5 thin fill=cream
line 74.0 77.6 84.0 77.6 navy
line 84.0 69.6 84.0 85.6 thick
line 84.0 81.6 96.0 88.6 navy
arrow 84.0 73.6 96.0 66.6 navy
line 90.0 137.6 102.0 137.6 thick
text 96.0 142 "+V_{CC}" center bold size=7.2
pline 40.0 137.6 40.0 120.6 43.6 118.4 36.4 114.1 43.6 109.8 36.4 105.4 43.6 101.1 36.4 96.8 40.0 94.6 40.0 77.6 navy
text 28.0 105 "R_{B}" right size=7.2
pline 40.0 77.6 74.0 77.6 navy
pline 96.0 137.6 96.0 126.1 99.6 123.9 92.4 119.6 99.6 115.3 92.4 110.9 99.6 106.6 92.4 102.3 96.0 100.1 96.0 88.6 navy
text 108.0 110.5 "R_{C}" left size=7.2
pline 40.0 137.6 96.0 137.6 navy
dot 96.0 137.6
pline 96.0 66.6 96.0 31.6 navy
line 89.0 25.6 103.0 25.6 navy
line 91.5 22.6 100.5 22.6 navy
line 94.0 19.6 98.0 19.6 navy
line 96.0 31.6 96.0 25.6 navy
arrow 48.0 77.6 64.0 77.6 red
text 56.0 83 "I_{B}" center size=7
text 114.0 75 "V_{CE}" left size=7.2
text 72.0 7 "fixed bias" center bold size=7
arrow 190.0 37.6 404.0 37.6 navy
arrow 190.0 37.6 190.0 145.6 navy
text 404.0 26 "V_{CE}" right size=7
text 194.0 141 "I_{C}" left size=7
pline 190.0 37.6 194.0 49.5 199.0 51.6 386.0 52.3 blue
text 390.0 49.7 "I_{B} = 0" left size=6.6
pline 190.0 37.6 194.0 66.5 199.0 71.6 386.0 73.3 blue
text 390.0 70.7 "I_{B1}" left size=6.6
pline 190.0 37.6 194.0 83.5 199.0 91.6 386.0 94.3 blue
text 390.0 91.7 "I_{B2}" left size=6.6
pline 190.0 37.6 194.0 100.5 199.0 111.6 386.0 115.3 blue
text 390.0 112.7 "I_{B3}" left size=6.6
pline 190.0 129.6 360.0 37.6 red
dot 257.4 93.1
text 261.4 98 "Q" left bold size=7.6
line 257.4 37.6 257.4 93.1 hidden
line 190.0 93.1 257.4 93.1 hidden
text 186.0 90.5 "I_{CQ}" right size=7
text 257.4 26 "V_{CEQ}" center size=7
text 186.0 127 "V_{CC}/R_{C}" right size=7
text 360.0 26 "V_{CC}" center size=7
line 192.0 128.6 214.0 141.6 thin
dot 192.0 128.6
text 214.0 139 "saturation" 6.8 size=6.8
line 359.0 38.6 368.0 61.6 thin
dot 359.0 38.6
text 368.0 59 "cutoff" 6.8 size=6.8
:::

The loop V_{CC} – R_{C} – transistor gives **V_{CE} = V_{CC} − I_{C}R_{C}**. This is a straight line in the output characteristics, the **dc load line**, with the ends **V_{CC}/R_{C}** (saturation) and **V_{CC}** (cutoff). The Q point is where the line meets the curve of the given I_{B}.

- **Q in the middle:** the signal can swing equally in both directions: best for amplifiers.
- **Q near saturation:** the lower half of v_{o} is clipped. **Q near cutoff:** the upper half is clipped.
- **What moves the Q point:** temperature (I_{CO} doubles every 10 °C, V_{BE} falls by about 2 mV per °C, β grows) and a new transistor with another β.
- **Requirements of a bias circuit:** Q point in the active region, stable against temperature and β.

# 1.4 Fixed Bias

In the circuit of the last figure the base current comes through R_{B} directly from V_{CC}.

**I_{B} = (V_{CC} − V_{BE})/R_{B}, I_{C} = βI_{B}, V_{CE} = V_{CC} − I_{C}R_{C}**

- **Advantage:** simple, few parts. **Disadvantage:** I_{C} is proportional to β, so the Q point is unstable. It is used only for switches.
- **Design:** R_{C} = (V_{CC} − V_{CE})/I_{C}, R_{B} = (V_{CC} − V_{BE})/I_{B}.

:::note Example 3 (fixed bias)
V_{CC} = 12 V, R_{B} = 390 kΩ, R_{C} = 2 kΩ, β = 100. Find the Q point. What happens with β = 150?
I_{B} = 11.3/390 kΩ = 29 µA. I_{C} = **2.9 mA**. V_{CE} = 12 − 2.9 × 2 = **6.2 V**. With β = 150: I_{C} = 4.35 mA, V_{CE} = **3.3 V**. The Q point moves a lot.
:::

# 1.5 Emitter-Stabilized Bias

:::fig Bias circuits with better stability
type: draw
size: 460 154
circle 73.0 77.6 14.5 thin fill=cream
line 58.0 77.6 68.0 77.6 navy
line 68.0 69.6 68.0 85.6 thick
line 68.0 81.6 80.0 88.6 navy
arrow 68.0 73.6 80.0 66.6 navy
line 74.0 137.6 86.0 137.6 thick
text 80.0 142 "+V_{CC}" center bold size=7.2
line 73.0 25.6 87.0 25.6 navy
line 75.5 22.6 84.5 22.6 navy
line 78.0 19.6 82.0 19.6 navy
line 80.0 31.6 80.0 25.6 navy
pline 28.0 137.6 80.0 137.6 navy
pline 28.0 137.6 28.0 120.6 31.6 118.4 24.4 114.1 31.6 109.8 24.4 105.4 31.6 101.1 24.4 96.8 28.0 94.6 28.0 77.6 navy
text 16.0 105 "R_{B}" right size=7.2
pline 28.0 77.6 58.0 77.6 navy
pline 80.0 137.6 80.0 126.1 83.6 123.9 76.4 119.6 83.6 115.3 76.4 110.9 83.6 106.6 76.4 102.3 80.0 100.1 80.0 88.6 navy
text 92.0 110.5 "R_{C}" left size=7.2
pline 80.0 66.6 80.0 62.1 83.6 59.9 76.4 55.6 83.6 51.3 76.4 46.9 83.6 42.6 76.4 38.3 80.0 36.1 80.0 31.6 navy
text 92.0 46.5 "R_{E}" left size=7.2
dot 80.0 137.6
text 62.0 7 "emitter stabilized" center bold size=7
circle 189.0 77.6 14.5 thin fill=cream
line 174.0 77.6 184.0 77.6 navy
line 184.0 69.6 184.0 85.6 thick
line 184.0 81.6 196.0 88.6 navy
arrow 184.0 73.6 196.0 66.6 navy
line 190.0 137.6 202.0 137.6 thick
text 196.0 142 "+V_{CC}" center bold size=7.2
line 189.0 25.6 203.0 25.6 navy
line 191.5 22.6 200.5 22.6 navy
line 194.0 19.6 198.0 19.6 navy
line 196.0 31.6 196.0 25.6 navy
pline 144.0 107.6 196.0 107.6 navy
pline 144.0 107.6 144.0 105.6 147.6 103.4 140.4 99.1 147.6 94.8 140.4 90.4 147.6 86.1 140.4 81.8 144.0 79.6 144.0 77.6 navy
text 132.0 90 "R_{B}" right size=7.2
pline 144.0 77.6 174.0 77.6 navy
pline 196.0 137.6 196.0 135.6 199.6 133.4 192.4 129.1 199.6 124.8 192.4 120.4 199.6 116.1 192.4 111.8 196.0 109.6 196.0 107.6 navy
text 208.0 120 "R_{C}" left size=7.2
pline 196.0 107.6 196.0 88.6 navy
pline 196.0 66.6 196.0 31.6 navy
dot 196.0 107.6
text 178.0 7 "collector to base" center bold size=7
circle 307.0 77.6 14.5 thin fill=cream
line 292.0 77.6 302.0 77.6 navy
line 302.0 69.6 302.0 85.6 thick
line 302.0 81.6 314.0 88.6 navy
arrow 302.0 73.6 314.0 66.6 navy
line 308.0 137.6 320.0 137.6 thick
text 314.0 142 "+V_{CC}" center bold size=7.2
line 307.0 25.6 321.0 25.6 navy
line 309.5 22.6 318.5 22.6 navy
line 312.0 19.6 316.0 19.6 navy
line 314.0 31.6 314.0 25.6 navy
pline 262.0 107.6 314.0 107.6 navy
pline 262.0 107.6 262.0 105.6 265.6 103.4 258.4 99.1 265.6 94.8 258.4 90.4 265.6 86.1 258.4 81.8 262.0 79.6 262.0 77.6 navy
text 250.0 90 "R_{B}" right size=7.2
pline 262.0 77.6 292.0 77.6 navy
pline 314.0 137.6 314.0 135.6 317.6 133.4 310.4 129.1 317.6 124.8 310.4 120.4 317.6 116.1 310.4 111.8 314.0 109.6 314.0 107.6 navy
text 326.0 120 "R_{C}" left size=7.2
pline 314.0 107.6 314.0 88.6 navy
pline 314.0 66.6 314.0 62.1 317.6 59.9 310.4 55.6 317.6 51.3 310.4 46.9 317.6 42.6 310.4 38.3 314.0 36.1 314.0 31.6 navy
text 326.0 46.5 "R_{E}" left size=7.2
dot 314.0 107.6
text 296.0 7 "with voltage feedback" center bold size=7
circle 425.0 77.6 14.5 thin fill=cream
line 410.0 77.6 420.0 77.6 navy
line 420.0 69.6 420.0 85.6 thick
line 420.0 81.6 432.0 88.6 navy
arrow 420.0 73.6 432.0 66.6 navy
line 426.0 137.6 438.0 137.6 thick
text 432.0 142 "+V_{CC}" center bold size=7.2
line 425.0 25.6 439.0 25.6 navy
line 427.5 22.6 436.5 22.6 navy
line 430.0 19.6 434.0 19.6 navy
line 432.0 31.6 432.0 25.6 navy
pline 380.0 137.6 432.0 137.6 navy
pline 380.0 137.6 380.0 120.6 383.6 118.4 376.4 114.1 383.6 109.8 376.4 105.4 383.6 101.1 376.4 96.8 380.0 94.6 380.0 77.6 navy
text 368.0 105 "R_{1}" right size=7.2
pline 380.0 77.6 380.0 67.6 383.6 65.4 376.4 61.1 383.6 56.8 376.4 52.4 383.6 48.1 376.4 43.8 380.0 41.6 380.0 31.6 navy
text 368.0 52 "R_{2}" right size=7.2
line 373.0 25.6 387.0 25.6 navy
line 375.5 22.6 384.5 22.6 navy
line 378.0 19.6 382.0 19.6 navy
line 380.0 31.6 380.0 25.6 navy
pline 380.0 77.6 410.0 77.6 navy
pline 432.0 137.6 432.0 126.1 435.6 123.9 428.4 119.6 435.6 115.3 428.4 110.9 435.6 106.6 428.4 102.3 432.0 100.1 432.0 88.6 navy
text 444.0 110.5 "R_{C}" left size=7.2
pline 432.0 66.6 432.0 62.1 435.6 59.9 428.4 55.6 435.6 51.3 428.4 46.9 435.6 42.6 428.4 38.3 432.0 36.1 432.0 31.6 navy
text 444.0 46.5 "R_{E}" left size=7.2
dot 432.0 137.6
dot 380.0 77.6
text 414.0 7 "voltage divider" center bold size=7
:::

A resistor **R_{E}** in the emitter lead improves the stability. The base loop gives V_{CC} = I_{B}R_{B} + V_{BE} + (β + 1)I_{B}R_{E}, so

**I_{B} = (V_{CC} − V_{BE})/[R_{B} + (β + 1)R_{E}]**

**V_{CE} = V_{CC} − I_{C}(R_{C} + R_{E})**

**Stabilizing:** when I_{C} grows, the voltage across R_{E} grows. Less voltage is left for R_{B}, I_{B} falls and I_{C} goes back. This is negative feedback. The **input resistance** (β + 1)R_{E} is seen at the base.

:::note Example 4 (emitter-stabilized bias)
V_{CC} = 15 V, R_{B} = 330 kΩ, R_{C} = 2 kΩ, R_{E} = 1 kΩ, β = 100. Find the Q point.
I_{B} = 14.3/(330 + 101) kΩ = 33.2 µA. I_{C} = **3.32 mA**. V_{CE} = 15 − 3.32 × 3 = **5.05 V**.
:::

# 1.6 Collector-to-Base Bias and Bias with Voltage Feedback

R_{B} is connected to the **collector** and not to V_{CC}. The current through R_{C} is I_{C} + I_{B} ≈ I_{C}:

**I_{B} = (V_{CC} − V_{BE})/[R_{B} + β(R_{C} + R_{E})]** and **V_{CE} = V_{CC} − I_{C}(R_{C} + R_{E})**

R_{E} = 0 gives the simple collector-to-base bias; with R_{E} it is the **modified bias with voltage feedback**.

- **Stabilizing:** when I_{C} grows, the collector voltage falls, so I_{B} falls too.
- The transistor can never go into saturation, because R_{B} feeds the base from the collector.
- **Disadvantage:** the ac signal is also fed back, so the voltage gain is smaller. Remedy: split R_{B} into two parts and connect a capacitor from the middle to ground.
- **Design:** R_{C} = (V_{CC} − V_{CE})/(I_{C} + I_{B}), R_{B} = (V_{CE} − V_{BE})/I_{B}.

:::note Example 5 (collector-to-base bias)
V_{CC} = 12 V, R_{C} = 3 kΩ, R_{B} = 250 kΩ, β = 100. Find the Q point.
I_{B} = 11.3/(250 + 101 × 3) kΩ = 20.4 µA. I_{C} = **2.04 mA**. V_{CE} = 12 − 2.06 × 3 = **5.8 V**.
:::
:::note Example 6 (design)
Design a collector-to-base bias for V_{CC} = 12 V, I_{C} = 2 mA, V_{CE} = 6 V, β = 100.
I_{B} = 20 µA. R_{C} = 6 V/2.02 mA = **2.97 kΩ**. R_{B} = (6 − 0.7)/20 µA = **265 kΩ**.
:::

# 1.7 Voltage Divider Bias

The base voltage is set by the divider R_{1}, R_{2}. It is the **most used bias circuit**, because the Q point is almost independent of β.

:::fig Voltage divider bias and its Thevenin equivalent
type: draw
size: 460 162
circle 133.0 89.6 14.5 thin fill=cream
line 118.0 89.6 128.0 89.6 navy
line 128.0 81.6 128.0 97.6 thick
line 128.0 93.6 140.0 100.6 navy
arrow 128.0 85.6 140.0 78.6 navy
line 134.0 145.6 146.0 145.6 thick
text 140.0 150 "+V_{CC}" center bold size=7.2
pline 40.0 145.6 40.0 130.6 43.6 128.4 36.4 124.1 43.6 119.8 36.4 115.4 43.6 111.1 36.4 106.8 40.0 104.6 40.0 89.6 navy
text 28.0 115 "R_{1}" right size=7.2
pline 40.0 89.6 40.0 75.6 43.6 73.4 36.4 69.1 43.6 64.8 36.4 60.4 43.6 56.1 36.4 51.8 40.0 49.6 40.0 35.6 navy
text 28.0 60 "R_{2}" right size=7.2
pline 40.0 89.6 92.0 89.6 118.0 89.6 navy
dot 40.0 89.6
pline 140.0 145.6 40.0 145.6 navy
dot 140.0 145.6
pline 140.0 145.6 140.0 136.1 143.6 133.9 136.4 129.6 143.6 125.3 136.4 120.9 143.6 116.6 136.4 112.3 140.0 110.1 140.0 100.6 navy
text 152.0 120.5 "R_{C}" left size=7.2
pline 140.0 78.6 140.0 70.1 143.6 67.9 136.4 63.6 143.6 59.3 136.4 54.9 143.6 50.6 136.4 46.3 140.0 44.1 140.0 35.6 navy
text 152.0 54.5 "R_{E}" left size=7.2
line 33.0 29.6 47.0 29.6 navy
line 35.5 26.6 44.5 26.6 navy
line 38.0 23.6 42.0 23.6 navy
line 40.0 35.6 40.0 29.6 navy
line 133.0 29.6 147.0 29.6 navy
line 135.5 26.6 144.5 26.6 navy
line 138.0 23.6 142.0 23.6 navy
line 140.0 35.6 140.0 29.6 navy
arrow 74.0 89.6 83.0 89.6 red
text 79.0 94 "I_{B}" center bold size=7.2
text 166.0 99 "V_{C}" left size=7
text 166.0 73 "V_{E}" left size=7
line 140.0 101 164.0 101 thin
line 140.0 75.6 164.0 75.6 thin
text 92.0 75 "V_{B}" center size=7
text 92.0 7 "voltage divider bias" center bold size=7
circle 343.0 89.6 14.5 thin fill=cream
line 328.0 89.6 338.0 89.6 navy
line 338.0 81.6 338.0 97.6 thick
line 338.0 93.6 350.0 100.6 navy
arrow 338.0 85.6 350.0 78.6 navy
line 344.0 145.6 356.0 145.6 thick
text 350.0 150 "+V_{CC}" center bold size=7.2
pline 250.0 89.6 250.0 71.6 navy
pline 250.0 53.6 250.0 35.6 navy
circle 250.0 62.6 9 fill=white
text 250.0 64.4 "+" center bold size=8
text 250.0 55.4 "−" center bold size=8
text 266.0 60 "V_{TH}" left size=7.2
pline 250.0 89.6 276.0 89.6 278.2 93.2 282.5 86 286.8 93.2 291.2 86 295.5 93.2 299.8 86 302.0 89.6 328.0 89.6 navy
text 289.0 96 "R_{TH}" center size=7.2
pline 350.0 145.6 350.0 136.1 353.6 133.9 346.4 129.6 353.6 125.3 346.4 120.9 353.6 116.6 346.4 112.3 350.0 110.1 350.0 100.6 navy
text 362.0 120.5 "R_{C}" left size=7.2
pline 350.0 78.6 350.0 70.1 353.6 67.9 346.4 63.6 353.6 59.3 346.4 54.9 353.6 50.6 346.4 46.3 350.0 44.1 350.0 35.6 navy
text 362.0 54.5 "R_{E}" left size=7.2
pline 250.0 35.6 350.0 35.6 navy
line 293.0 29.6 307.0 29.6 navy
line 295.5 26.6 304.5 26.6 navy
line 298.0 23.6 302.0 23.6 navy
line 300.0 35.6 300.0 29.6 navy
text 300.0 7 "with the Thevenin equivalent" center bold size=7
text 366.0 87 "V_{BE} = 0.7 V" left size=7
:::

**Approximate analysis** (when βR_{E} ≥ 10R_{2}):

- V_{B} = V_{CC}R_{2}/(R_{1} + R_{2}), V_{E} = V_{B} − V_{BE}
- I_{C} ≈ I_{E} = V_{E}/R_{E}, V_{CE} = V_{CC} − I_{C}(R_{C} + R_{E})

**Exact analysis** with the Thevenin circuit: V_{TH} = V_{CC}R_{2}/(R_{1} + R_{2}), R_{TH} = R_{1}∥R_{2}

**I_{B} = (V_{TH} − V_{BE})/[R_{TH} + (β + 1)R_{E}]**

**Design rules:** V_{E} = 0.1V_{CC}; V_{CE} = 0.5V_{CC}; R_{C} = 0.4V_{CC}/I_{C}; R_{2} ≤ 0.1βR_{E}; R_{1} = R_{2}(V_{CC} − V_{B})/V_{B}.

:::note Example 7 (voltage divider bias)
V_{CC} = 10 V, R_{1} = 10 kΩ, R_{2} = 2.2 kΩ, R_{C} = 3.6 kΩ, R_{E} = 1 kΩ, β = 100. Find the Q point with both methods.
Approximate: V_{B} = 1.80 V, V_{E} = 1.10 V, I_{C} = **1.10 mA**, V_{CE} = 10 − 1.10 × 4.6 = **4.94 V**.
Exact: R_{TH} = 1.8 kΩ. I_{B} = 1.10/(1.8 + 101) kΩ = 10.7 µA. I_{C} = **1.07 mA**. V_{CE} = **5.07 V**. The difference is only 3 %.
:::

# 1.8 Stability Factors

The **stability factor** tells how much I_{C} changes with I_{CO}, V_{BE} or β. A **small value is good**.

- **S = ΔI_{C}/ΔI_{CO}** (V_{BE}, β constant)
- **S′ = ΔI_{C}/ΔV_{BE}** (I_{CO}, β constant)
- **S″ = ΔI_{C}/Δβ** (I_{CO}, V_{BE} constant)

**Total change: ΔI_{C} = S ΔI_{CO} + S′ ΔV_{BE} + S″ Δβ**

**General formula:** from I_{C} = βI_{B} + (1 + β)I_{CO}:

**S = (1 + β)/[1 − β(ΔI_{B}/ΔI_{C})]**

| Circuit | S | S′ |
|---|---|---|
| **Fixed bias** | 1 + β | −β/R_{B} |
| **Collector-to-base** | (1 + β)/[1 + βR_{C}/(R_{C} + R_{B})] | −β/[R_{B} + (1 + β)R_{C}] |
| **Voltage divider** | (1 + β)(1 + R_{TH}/R_{E})/(1 + β + R_{TH}/R_{E}) | −β/[R_{TH} + (1 + β)R_{E}] |

**Derivation for fixed bias:** I_{B} = (V_{CC} − V_{BE})/R_{B} does not depend on I_{C}, so ΔI_{B}/ΔI_{C} = 0 and S = 1 + β.

**Derivation for collector-to-base bias:** V_{CC} = (I_{C} + I_{B})R_{C} + I_{B}R_{B} + V_{BE}. So ΔI_{B}/ΔI_{C} = −R_{C}/(R_{C} + R_{B}).

**Derivation for voltage divider bias:** V_{TH} = I_{B}R_{TH} + V_{BE} + (I_{B} + I_{C})R_{E}. So ΔI_{B}/ΔI_{C} = −R_{E}/(R_{TH} + R_{E}). For small R_{TH}/R_{E}, S goes to its best value **1**.

**S″ for fixed bias** is I_{C1}/β_{1}. **S″ for emitter and divider bias** is I_{C1}(1 + R/R_{E})/[β_{1}(1 + β_{2} + R/R_{E})], with R = R_{B} or R_{TH}.

:::note Example 8 (stability factor S)
β = 100. Find S for fixed bias, for collector-to-base bias with R_{B} = 250 kΩ, R_{C} = 3 kΩ, and for a divider with R_{TH} = 1.8 kΩ, R_{E} = 1 kΩ. I_{CO} grows by 20 µA: find ΔI_{C}.
Fixed: S = **101**, ΔI_{C} = 2.02 mA. Collector-to-base: 101/(1 + 300/253) = **46.2**, ΔI_{C} = 0.92 mA. Divider: 101 × 2.8/102.8 = **2.75**, ΔI_{C} = **0.055 mA**: best.
:::

# 1.9 Bias Compensation

**Stabilization** uses resistors and negative feedback. **Compensation** uses a temperature-sensitive part (diode, thermistor, sensistor) that changes in the opposite way.

:::fig Bias compensation with diode, thermistor and sensistor
type: draw
size: 460 154
circle 85.0 77.6 14.5 thin fill=cream
line 70.0 77.6 80.0 77.6 navy
line 80.0 69.6 80.0 85.6 thick
line 80.0 81.6 92.0 88.6 navy
arrow 80.0 73.6 92.0 66.6 navy
line 86.0 137.6 98.0 137.6 thick
text 92.0 142 "+V_{CC}" center bold size=7.2
pline 36.0 137.6 92.0 137.6 navy
pline 36.0 137.6 36.0 120.6 39.6 118.4 32.4 114.1 39.6 109.8 32.4 105.4 39.6 101.1 32.4 96.8 36.0 94.6 36.0 77.6 navy
text 24.0 105 "R_{1}" right size=7.2
pline 36.0 77.6 70.0 77.6 navy
pline 92.0 137.6 92.0 126.1 95.6 123.9 88.4 119.6 95.6 115.3 88.4 110.9 95.6 106.6 88.4 102.3 92.0 100.1 92.0 88.6 navy
text 104.0 110.5 "R_{C}" left size=7.2
pline 92.0 66.6 92.0 62.1 95.6 59.9 88.4 55.6 95.6 51.3 88.4 46.9 95.6 42.6 88.4 38.3 92.0 36.1 92.0 31.6 navy
text 104.0 46.5 "R_{E}" left size=7.2
line 85.0 25.6 99.0 25.6 navy
line 87.5 22.6 96.5 22.6 navy
line 90.0 19.6 94.0 19.6 navy
line 92.0 31.6 92.0 25.6 navy
dot 36.0 77.6
dot 92.0 137.6
line 36.0 77.6 36.0 71 navy
line 36.0 60.2 36.0 53.6 navy
poly 41.4 71 30.6 71 36.0 60.2 thin fill=cream
line 30.6 60.2 41.4 60.2 navy
pline 36.0 53.6 36.0 49.6 39.6 48.4 32.4 46.1 39.6 43.8 32.4 41.4 39.6 39.1 32.4 36.8 36.0 35.6 36.0 31.6 navy
text 24.0 40 "R_{2}" right size=7.2
line 36.0 31.6 36.0 25.6 navy
line 29.0 25.6 43.0 25.6 navy
line 31.5 22.6 40.5 22.6 navy
line 34.0 19.6 38.0 19.6 navy
text 26.0 63 "D" right size=7.2
text 66.0 7 "diode compensation" center bold size=7
circle 245.0 77.6 14.5 thin fill=cream
line 230.0 77.6 240.0 77.6 navy
line 240.0 69.6 240.0 85.6 thick
line 240.0 81.6 252.0 88.6 navy
arrow 240.0 73.6 252.0 66.6 navy
line 246.0 137.6 258.0 137.6 thick
text 252.0 142 "+V_{CC}" center bold size=7.2
pline 196.0 137.6 252.0 137.6 navy
pline 196.0 137.6 196.0 120.6 199.6 118.4 192.4 114.1 199.6 109.8 192.4 105.4 199.6 101.1 192.4 96.8 196.0 94.6 196.0 77.6 navy
text 182.0 105 "R_{1}" right size=7.2
pline 196.0 77.6 230.0 77.6 navy
pline 252.0 137.6 252.0 126.1 255.6 123.9 248.4 119.6 255.6 115.3 248.4 110.9 255.6 106.6 248.4 102.3 252.0 100.1 252.0 88.6 navy
text 264.0 110.5 "R_{C}" left size=7.2
pline 252.0 66.6 252.0 62.1 255.6 59.9 248.4 55.6 255.6 51.3 248.4 46.9 255.6 42.6 248.4 38.3 252.0 36.1 252.0 31.6 navy
text 264.0 46.5 "R_{E}" left size=7.2
line 245.0 25.6 259.0 25.6 navy
line 247.5 22.6 256.5 22.6 navy
line 250.0 19.6 254.0 19.6 navy
line 252.0 31.6 252.0 25.6 navy
dot 196.0 77.6
dot 252.0 137.6
pline 196.0 77.6 196.0 64.6 199.6 62.9 192.4 59.6 199.6 56.3 192.4 52.9 199.6 49.6 192.4 46.3 196.0 44.6 196.0 31.6 navy
text 178.0 52 "R_{T}" right size=7.2
arrow 186.0 42.6 207.0 66.6 navy
line 186.0 42.6 181.0 42.6 navy
line 196.0 31.6 196.0 25.6 navy
line 189.0 25.6 203.0 25.6 navy
line 191.5 22.6 200.5 22.6 navy
line 194.0 19.6 198.0 19.6 navy
text 226.0 7 "thermistor" center bold size=7
circle 405.0 77.6 14.5 thin fill=cream
line 390.0 77.6 400.0 77.6 navy
line 400.0 69.6 400.0 85.6 thick
line 400.0 81.6 412.0 88.6 navy
arrow 400.0 73.6 412.0 66.6 navy
line 406.0 137.6 418.0 137.6 thick
text 412.0 142 "+V_{CC}" center bold size=7.2
pline 356.0 137.6 412.0 137.6 navy
pline 356.0 77.6 356.0 67.6 359.6 65.4 352.4 61.1 359.6 56.8 352.4 52.4 359.6 48.1 352.4 43.8 356.0 41.6 356.0 31.6 navy
text 342.0 52 "R_{2}" right size=7.2
pline 356.0 77.6 390.0 77.6 navy
pline 412.0 137.6 412.0 126.1 415.6 123.9 408.4 119.6 415.6 115.3 408.4 110.9 415.6 106.6 408.4 102.3 412.0 100.1 412.0 88.6 navy
text 424.0 110.5 "R_{C}" left size=7.2
pline 412.0 66.6 412.0 62.1 415.6 59.9 408.4 55.6 415.6 51.3 408.4 46.9 415.6 42.6 408.4 38.3 412.0 36.1 412.0 31.6 navy
text 424.0 46.5 "R_{E}" left size=7.2
line 405.0 25.6 419.0 25.6 navy
line 407.5 22.6 416.5 22.6 navy
line 410.0 19.6 414.0 19.6 navy
line 412.0 31.6 412.0 25.6 navy
line 349.0 25.6 363.0 25.6 navy
line 351.5 22.6 360.5 22.6 navy
line 354.0 19.6 358.0 19.6 navy
line 356.0 31.6 356.0 25.6 navy
dot 356.0 77.6
dot 412.0 137.6
pline 356.0 137.6 356.0 117.6 359.6 115.9 352.4 112.6 359.6 109.3 352.4 105.9 359.6 102.6 352.4 99.3 356.0 97.6 356.0 77.6 navy
text 338.0 105 "R_{S}" right size=7.2
arrow 346.0 95.6 367.0 119.6 navy
line 346.0 95.6 341.0 95.6 navy
text 386.0 7 "sensistor" center bold size=7
:::

- **Diode compensation for V_{BE}:** a diode of the same material is in series with R_{2}. V_{D} falls with temperature exactly as V_{BE}, so the current stays constant.
- **Diode compensation for I_{CO}:** in fixed bias a reverse-biased diode between base and emitter takes away a current I_{O} that grows as I_{CO}: I_{C} = βI − βI_{O} + (1 + β)I_{CO} ≈ βI. Used for germanium transistors.
- **Thermistor R_{T} (negative temperature coefficient)** in place of R_{2}: when it gets warm, its resistance and so V_{B} falls, and I_{C} stays constant.
- **Sensistor R_{S} (positive temperature coefficient)** in place of R_{1}: when it gets warm, its resistance grows and V_{B} falls.

**Thermal runaway:** a higher I_{C} heats the transistor, the heat raises I_{CO} and I_{C} grows again, until the transistor is destroyed. It is avoided when **V_{CE} < V_{CC}/2**, with a heat sink and with a small S.

# 1.10 Transistor Switching Circuits

A transistor works as a **switch** when it is either in **cutoff (open)** or in **saturation (closed)**.

:::fig Transistor as a switch
type: draw
size: 460 152
circle 97.0 73.6 14.5 thin fill=cream
line 82.0 73.6 92.0 73.6 navy
line 92.0 65.6 92.0 81.6 thick
line 92.0 77.6 104.0 84.6 navy
arrow 92.0 69.6 104.0 62.6 navy
line 98.0 135.6 110.0 135.6 thick
text 104.0 140 "+V_{CC}" center bold size=7.2
pline 22.0 73.6 26.0 73.6 28.2 77.2 32.5 70 36.8 77.2 41.2 70 45.5 77.2 49.8 70 52.0 73.6 56.0 73.6 navy
text 39.0 80 "R_{B}" center size=7.2
pline 56.0 73.6 82.0 73.6 navy
pline 104.0 135.6 104.0 132.6 107.6 130.4 100.4 126.1 107.6 121.8 100.4 117.4 107.6 113.1 100.4 108.8 104.0 106.6 104.0 103.6 navy
text 116.0 117 "R_{C}" left size=7.2
pline 104.0 103.6 104.0 84.6 navy
pline 104.0 62.6 104.0 31.6 navy
line 97.0 25.6 111.0 25.6 navy
line 99.5 22.6 108.5 22.6 navy
line 102.0 19.6 106.0 19.6 navy
line 104.0 31.6 104.0 25.6 navy
dot 104.0 103.6
circle 20.0 73.6 2 thin fill=white
text 15.0 71 "v_{i}" right size=7.2
pline 104.0 103.6 124.0 103.6 navy
circle 126.0 103.6 2 thin fill=white
text 132.0 101 "v_{o}" left size=7.2
text 76.0 7 "transistor switch (inverter)" center bold size=7
arrow 196.0 111.6 416.0 111.6 navy
pline 196.0 111.6 216.0 111.6 216.0 135.6 306.0 135.6 306.0 111.6 406.0 111.6 blue
text 192.0 121 "v_{i}" right size=7.2
arrow 196.0 41.6 416.0 41.6 navy
pline 196.0 41.6 228.0 41.6 232.0 45.6 250.0 77.6 254.0 81.6 328.0 81.6 333.0 77.6 354.0 45.6 360.0 41.6 406.0 41.6 red
text 192.0 61 "i_{C}" right size=7.2
line 216.0 27.6 216.0 135.6 cons
line 232.0 27.6 232.0 81.6 cons
line 250.0 27.6 250.0 81.6 cons
line 306.0 27.6 306.0 135.6 cons
line 333.0 27.6 333.0 81.6 cons
line 354.0 27.6 354.0 81.6 cons
text 224.0 31 "t_{d}" center size=7
text 241.0 31 "t_{r}" center size=7
text 319.5 31 "t_{s}" center size=7
text 343.5 31 "t_{f}" center size=7
text 233.0 19 "t_{on}" center size=7
text 330.0 19 "t_{off}" center size=7
text 291.0 85 "I_{C(sat)}" center size=6.8
text 296.0 7 "switching times" center bold size=7
:::

- **v_{i} = 0:** no base current, I_{C} ≈ 0, v_{o} = V_{CC}. **Open switch.**
- **v_{i} high:** the base current is large, the transistor saturates, v_{o} = V_{CE(sat)} ≈ 0.2 V. **Closed switch.** The circuit is an **inverter**.

**I_{C(sat)} = (V_{CC} − V_{CE(sat)})/R_{C}**, condition for saturation: **I_{B} > I_{C(sat)}/β**. For safety I_{B} is made about twice this value.

**Switching times:** **t_{on} = t_{d} + t_{r}** (delay time: charging of the junctions; rise time from 10 % to 90 %). **t_{off} = t_{s} + t_{f}** (storage time: the extra charge of the saturated base must go away; fall time from 90 % to 10 %).

:::note Example 9 (design of a transistor switch)
V_{CC} = 5 V, v_{i} = 5 V, R_{C} = 1 kΩ, β = 100. Find R_{B}.
I_{C(sat)} = (5 − 0.2)/1 kΩ = 4.8 mA. I_{B} must be above 48 µA; choose 100 µA. R_{B} = (5 − 0.7)/100 µA = 43 kΩ, choose **39 kΩ** (I_{B} = 110 µA).
:::

# 1.11 Practice (with answers)

:::panel
1. What does a clipper do? (**It cuts off a part of the wave**)
2. At which level does a biased shunt clipper with V = 4 V clip? (**4.7 V**)
3. Which part must a clamper have that a clipper does not need? (**A capacitor**)
4. Which condition must RC fulfil in a clamper? (**Much larger than the period**)
5. Where should the Q point of an amplifier lie? (**Near the middle of the load line**)
6. Which three quantities change with temperature? (**I_{CO}, V_{BE} and β**)
7. Why is fixed bias unstable? (**I_{C} is proportional to β**)
8. What does the emitter resistor do? (**It makes the Q point more stable by negative feedback**)
9. Why can a transistor with collector-to-base bias not saturate? (**The base is fed from the collector**)
10. Which bias circuit is used most? (**Voltage divider bias**)
11. What is S of a fixed bias circuit? (**1 + β**)
12. What is the best possible value of S? (**1**)
13. Where is a thermistor connected in a divider bias? (**In place of R_{2}**)
14. What is thermal runaway? (**The heating of a transistor by its own growing collector current until it is destroyed**)
:::

# 1.12 Quick Revision

:::panel
**Clipper:** cuts at V + 0.7 V; series or shunt; two levels: +(V_{1} + 0.7), −(V_{2} + 0.7).
**Clamper:** C + diode + R; v_{o} = v_{i} ± (V_{m} − 0.7); RC ≫ T.
**Load line:** V_{CE} = V_{CC} − I_{C}R_{C}, from V_{CC}/R_{C} to V_{CC}; Q in the middle.
**Fixed bias:** I_{B} = (V_{CC} − V_{BE})/R_{B}; S = 1 + β, poor.
**Emitter bias:** I_{B} = (V_{CC} − V_{BE})/[R_{B} + (β + 1)R_{E}].
**Collector-to-base bias:** I_{B} = (V_{CC} − V_{BE})/[R_{B} + β(R_{C} + R_{E})].
**Voltage divider bias:** V_{B} = V_{CC}R_{2}/(R_{1} + R_{2}), I_{E} = (V_{B} − V_{BE})/R_{E}; exact with V_{TH}, R_{TH}.
**Stability:** S = ΔI_{C}/ΔI_{CO} = (1 + β)/[1 − β ΔI_{B}/ΔI_{C}]; fixed 1 + β, divider near 1.
**Compensation:** diode (V_{BE}, I_{CO}), thermistor for R_{2}, sensistor for R_{1}; V_{CE} < V_{CC}/2 avoids thermal runaway.
**Switch:** cutoff = open, saturation = closed; I_{B} > I_{C(sat)}/β; t_{on} = t_{d} + t_{r}, t_{off} = t_{s} + t_{f}.
:::

# 1.13 Important Exam Questions

:::panel
1. Explain series, shunt and two-level clipping circuits with their waveforms.
2. Explain positive and negative clamping circuits with waveforms. Compare clippers and clampers.
3. What is the operating point? Explain the dc load line and the factors that move the Q point.
4. Explain and analyse the fixed bias circuit. Write its design steps.
5. Analyse the emitter-stabilized bias circuit. How does R_{E} stabilize the Q point?
6. Analyse the collector-to-base bias circuit and the bias with voltage feedback. How do they stabilize the Q point?
7. Analyse the voltage divider bias circuit by the approximate and the exact method. Write its design steps.
8. Define the stability factors. Derive S for fixed bias, collector-to-base bias and voltage divider bias.
9. Explain bias compensation with diodes, thermistor and sensistor. What is thermal runaway?
10. Explain the transistor as a switch with circuit and waveforms. Design the base resistor.
:::

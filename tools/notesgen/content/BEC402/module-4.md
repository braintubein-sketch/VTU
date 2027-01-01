---
code: BEC402
subject: Principles of Communication Systems
scheme: VTU 2022 Scheme
module: 4
title: Digital Representation of Analog Signals
syllabus: Introduction, why digitize analog sources, the sampling process, pulse amplitude modulation, time-division multiplexing, pulse position modulation: generation and detection of PPM wave, the quantization process. Pulse code modulation: sampling, quantization, encoding, line codes, differential encoding, regeneration, decoding, filtering, multiplexing. (Texts: 1. L. E. Frenzel, Principles of Electronic Communication Systems; 2. S. Haykin and M. Moher, Communication Systems)
---

# 4.1 Introduction

Speech, music and video are analog signals: they can take any value at any time. Most systems today send them in digital form, as a stream of 1s and 0s. This module follows a signal through the change from analog to digital and back.

| Step | What becomes discrete | Result |
|---|---|---|
| Sampling | Time | Samples at regular instants (PAM) |
| Quantization | Amplitude | Each sample is one of L levels |
| Encoding | – | Each level is a group of R bits (PCM) |

**Why digitize analog sources?**

- Digital signals are less affected by noise. **Regenerative repeaters** remove the noise instead of amplifying it.
- Different sources (speech, video, data) can be sent in one common format and multiplexed easily.
- Error-control coding, encryption and data compression can be used.
- Digital circuits are cheap, reliable and flexible.

The price is a larger bandwidth and the need for synchronisation. Three steps are needed: **sampling, quantizing and encoding**.

# 4.2 The Sampling Process

**Sampling theorem**

1. A signal with no frequency components above W hertz is completely described by its samples taken at uniform intervals of not more than **1/(2W) seconds**.
2. The signal can be completely recovered from these samples, taken at a rate of **2W samples per second or more**, by an ideal low-pass filter.

2W is the **Nyquist rate** and 1/(2W) is the **Nyquist interval**.

**Proof**

Let g(t) be sampled every T_{s} seconds, with f_{s} = 1/T_{s}. The ideal sampled signal is a train of impulses weighted by the samples:

g_{δ}(t) = Σ g(nT_{s}) δ(t − nT_{s}) = g(t) × Σ δ(t − nT_{s})

The spectrum of the impulse train is f_{s} Σ δ(f − mf_{s}). Multiplication in time is convolution in frequency, so

**G_{δ}(f) = f_{s} Σ G(f − mf_{s})**, m = 0, ±1, ±2, …

Sampling therefore repeats the spectrum G(f) at every multiple of f_{s}.

:::fig Spectrum of the message and of the sampled signal
type: draw
size: 460 214
text 60 202 "(a) message G(f)" left bold size=7.2
arrow 60 163.6 425 163.6 thin
text 429 161 "f" left italic size=7
poly 196 163.6 230 197.6 264 163.6 thin fill=blue
text 196 152 "−W" center size=7.2
text 264 152 "W" center size=7.2
text 230 152 "0" center size=7.2
text 60 137 "(b) fs > 2W: the copies are separate" left bold size=7.2
arrow 60 93.6 425 93.6 thin
text 429 91 "f" left italic size=7
poly 86 93.6 120 127.6 154 93.6 thin fill=cream
poly 196 93.6 230 127.6 264 93.6 thin fill=blue
poly 306 93.6 340 127.6 374 93.6 thin fill=cream
text 230 82 "0" center size=7.2
text 120 82 "−fs" center size=7.2
text 340 82 "fs" center size=7.2
text 264 82 "W" center size=7.2
pline 188.0 93.6 188.0 130.6 272.0 130.6 272.0 93.6 red hidden
text 278 126 "recovery filter" left size=6.8
text 60 63 "(c) fs < 2W: the copies overlap (aliasing)" left bold size=7.2
arrow 60 18.6 425 18.6 thin
text 429 16 "f" left italic size=7
poly 88 18.6 122 52.6 156 18.6 navy
poly 142 18.6 176 52.6 210 18.6 navy
poly 196 18.6 230 52.6 264 18.6 navy fill=blue
poly 250 18.6 284 52.6 318 18.6 navy
poly 304 18.6 338 52.6 372 18.6 navy
poly 142 18.6 149 25.6 156 18.6 thin fill=pink
poly 196 18.6 203 25.6 210 18.6 thin fill=pink
poly 250 18.6 257 25.6 264 18.6 thin fill=pink
poly 304 18.6 311 25.6 318 18.6 thin fill=pink
text 230 7 "0" center size=7.2
text 284 7 "fs" center size=7.2
text 176 7 "−fs" center size=7.2
:::

If f_{s} ≥ 2W the copies do not overlap. A low-pass filter then selects the copy around f = 0. For f_{s} = 2W,

G(f) = (1/2W) G_{δ}(f), for −W < f < W

G_{δ}(f) can also be written directly from the samples as Σ g(n/2W) exp(−jπnf/W). Putting this in the inverse Fourier transform of G(f) and integrating from −W to W gives the **interpolation formula**

**g(t) = Σ g(n/2W) sinc(2Wt − n)**, n = −∞ to ∞

So g(t) is found for every value of t from its samples alone, and the theorem is proved.

### Example 1: Nyquist rate of a sum of tones

**Question.** Find the Nyquist rate and the Nyquist interval of g(t) = 3 cos 200πt + 5 sin 600πt + 10 cos 1200πt.

**Solution.**

The frequencies are 200π/2π = 100 Hz, 600π/2π = 300 Hz and 1200π/2π = 600 Hz. The highest is W = 600 Hz.

**Nyquist rate = 2W = 1200 samples per second**

**Nyquist interval = 1/1200 = 0.833 ms**

:::note Example 2 (Nyquist rate of other signals)
**Question.** Find the Nyquist rate of (a) cos 2000πt cos 6000πt, (b) sinc(200t), (c) sinc²(200t).

**Solution.** (a) The product is ½[cos 4000πt + cos 8000πt]. The frequencies are 2000 Hz and 4000 Hz, so W = 4000 Hz and the Nyquist rate is **8000 samples per second**.

(b) The spectrum of sinc(200t) is a rectangle from −100 Hz to 100 Hz. W = 100 Hz, so the rate is **200 samples per second**.

(c) Squaring in time doubles the bandwidth: W = 200 Hz, and the rate is **400 samples per second**.

Always change a product into a sum before reading the highest frequency.
:::

## 4.2.1 Aliasing

If f_{s} < 2W the copies overlap. A high-frequency component then appears as a **lower frequency** in the recovered signal, and it cannot be removed afterwards. For example, a 600 Hz tone sampled at 1000 Hz appears as 1000 − 600 = 400 Hz.

To prevent it: (i) a **low-pass anti-aliasing filter** removes the unimportant components above W before sampling, and (ii) the signal is sampled at a rate **slightly higher than 2W**, so that the recovery filter can have a gradual cut-off.

:::fig Tones of 700 Hz and 1300 Hz give the same samples at 2000 samples per second
type: draw
size: 460 105.6
arrow 60 53.6 404 53.6 thin
text 408 51 "t" left italic size=7
pline 60.0 87.6 61.6 87.5 63.3 87.3 65.0 86.9 66.6 86.4 68.2 85.8 69.9 85 71.5 84 73.2 83 74.8 81.8 76.5 80.5 78.2 79 79.8 77.5 81.5 75.8 83.1 74.1 84.8 72.3 86.4 70.4 88.0 68.4 89.7 66.3 91.3 64.2 93.0 62.1 94.7 59.9 96.3 57.6 98.0 55.4 99.6 53.2 101.2 50.9 102.9 48.7 104.5 46.5 106.2 44.3 107.8 42.2 109.5 40.1 111.2 38.1 112.8 36.1 114.5 34.2 116.1 32.4 117.8 30.7 119.4 29.1 121.0 27.6 122.7 26.2 124.3 25 126.0 23.8 127.7 22.8 129.3 21.9 130.9 21.2 132.6 20.6 134.2 20.1 135.9 19.8 137.6 19.6 139.2 19.6 140.8 19.7 142.5 20 144.2 20.4 145.8 21 147.4 21.7 149.1 22.6 150.8 23.6 152.4 24.7 154.1 25.9 155.7 27.3 157.3 28.7 159.0 30.3 160.7 32 162.3 33.8 163.9 35.7 165.6 37.6 167.2 39.6 168.9 41.7 170.6 43.8 172.2 46 173.8 48.2 175.5 50.4 177.2 52.6 178.8 54.9 180.4 57.1 182.1 59.3 183.8 61.5 185.4 63.7 187.1 65.8 188.7 67.9 190.3 69.9 192.0 71.8 193.7 73.7 195.3 75.4 196.9 77.1 198.6 78.7 200.2 80.1 201.9 81.5 203.6 82.7 205.2 83.8 206.8 84.8 208.5 85.6 210.2 86.3 211.8 86.8 213.4 87.2 215.1 87.5 216.8 87.6 218.4 87.6 220.1 87.4 221.7 87 223.3 86.6 225.0 85.9 226.7 85.2 228.3 84.3 229.9 83.2 231.6 82.1 233.2 80.8 234.9 79.4 236.6 77.9 238.2 76.2 239.8 74.5 241.5 72.7 243.2 70.8 244.8 68.8 246.4 66.8 248.1 64.7 249.8 62.6 251.4 60.4 253.1 58.2 254.7 55.9 256.4 53.7 258.0 51.5 259.6 49.2 261.3 47 262.9 44.8 264.6 42.7 266.2 40.6 267.9 38.5 269.6 36.6 271.2 34.7 272.9 32.8 274.5 31.1 276.1 29.5 277.8 28 279.4 26.5 281.1 25.2 282.8 24.1 284.4 23 286.1 22.1 287.7 21.3 289.4 20.7 291.0 20.2 292.6 19.9 294.3 19.7 295.9 19.6 297.6 19.7 299.2 19.9 300.9 20.3 302.6 20.9 304.2 21.5 305.9 22.4 307.5 23.3 309.1 24.4 310.8 25.6 312.4 26.9 314.1 28.4 315.8 29.9 317.4 31.6 319.1 33.4 320.7 35.2 322.4 37.1 324.0 39.1 325.6 41.2 327.3 43.3 328.9 45.5 330.6 47.6 332.2 49.9 333.9 52.1 335.6 54.3 337.2 56.6 338.9 58.8 340.5 61 342.1 63.2 343.8 65.3 345.4 67.4 347.1 69.4 348.8 71.4 350.4 73.2 352.1 75 353.7 76.7 355.4 78.3 357.0 79.8 358.6 81.2 360.3 82.4 361.9 83.5 363.6 84.5 365.2 85.4 366.9 86.1 368.6 86.7 370.2 87.1 371.9 87.4 373.5 87.6 375.1 87.6 376.8 87.4 378.4 87.1 380.1 86.7 381.8 86.1 383.4 85.4 385.1 84.5 386.7 83.5 388.4 82.4 390.0 81.1 navy thick
pline 60.0 87.6 61.4 87.4 62.8 86.9 64.1 86 65.5 84.8 66.9 83.3 68.2 81.4 69.6 79.3 71.0 76.9 72.4 74.2 73.8 71.4 75.1 68.3 76.5 65.1 77.9 61.8 79.2 58.4 80.6 54.9 82.0 51.5 83.4 48 84.8 44.6 86.1 41.3 87.5 38.2 88.9 35.2 90.2 32.3 91.6 29.7 93.0 27.4 94.4 25.3 95.8 23.6 97.1 22.1 98.5 21 99.9 20.2 101.2 19.7 102.6 19.6 104.0 19.9 105.4 20.5 106.8 21.4 108.1 22.7 109.5 24.3 110.9 26.3 112.2 28.5 113.6 30.9 115.0 33.6 116.4 36.5 117.8 39.6 119.1 42.8 120.5 46.2 121.9 49.6 123.2 53.1 124.6 56.5 126.0 60 127.4 63.3 128.8 66.6 130.1 69.7 131.5 72.7 132.9 75.5 134.2 78 135.6 80.3 137.0 82.3 138.4 84 139.8 85.4 141.1 86.5 142.5 87.2 143.9 87.5 145.2 87.6 146.6 87.2 148.0 86.5 149.4 85.5 150.8 84.1 152.1 82.4 153.5 80.5 154.9 78.2 156.2 75.7 157.6 72.9 159.0 70 160.4 66.9 161.8 63.6 163.1 60.2 164.5 56.8 165.9 53.3 167.2 49.9 168.6 46.4 170.0 43.1 171.4 39.9 172.8 36.8 174.1 33.8 175.5 31.1 176.9 28.6 178.2 26.4 179.6 24.5 181.0 22.8 182.4 21.5 183.8 20.5 185.1 19.9 186.5 19.6 187.9 19.7 189.2 20.1 190.6 20.9 192.0 22 193.4 23.4 194.8 25.2 196.1 27.2 197.5 29.6 198.9 32.1 200.2 34.9 201.6 37.9 203.0 41.1 204.4 44.4 205.8 47.8 207.1 51.2 208.5 54.7 209.9 58.1 211.2 61.5 212.6 64.9 214.0 68.1 215.4 71.1 216.8 74 218.1 76.7 219.5 79.1 220.9 81.3 222.2 83.1 223.6 84.7 225.0 85.9 226.4 86.8 227.8 87.4 229.1 87.6 230.5 87.4 231.9 86.9 233.2 86.1 234.6 84.9 236.0 83.4 237.4 81.6 238.8 79.5 240.1 77.1 241.5 74.4 242.9 71.6 244.2 68.6 245.6 65.4 247.0 62.1 248.4 58.7 249.8 55.2 251.1 51.7 252.5 48.3 253.9 44.9 255.2 41.6 256.6 38.4 258.0 35.4 259.4 32.6 260.8 29.9 262.1 27.6 263.5 25.5 264.9 23.7 266.2 22.2 267.6 21 269.0 20.2 270.4 19.7 271.8 19.6 273.1 19.8 274.5 20.4 275.9 21.3 277.2 22.6 278.6 24.2 280.0 26.1 281.4 28.3 282.8 30.7 284.1 33.4 285.5 36.3 286.9 39.4 288.2 42.6 289.6 45.9 291.0 49.3 292.4 52.8 293.8 56.3 295.1 59.7 296.5 63.1 297.9 66.4 299.2 69.5 300.6 72.5 302.0 75.3 303.4 77.8 304.8 80.1 306.1 82.2 307.5 83.9 308.9 85.3 310.2 86.4 311.6 87.1 313.0 87.5 314.4 87.6 315.8 87.3 317.1 86.6 318.5 85.6 319.9 84.2 321.2 82.6 322.6 80.6 324.0 78.4 325.4 75.9 326.8 73.2 328.1 70.2 329.5 67.1 330.9 63.9 332.2 60.5 333.6 57.1 335.0 53.6 336.4 50.1 337.8 46.7 339.1 43.3 340.5 40.1 341.9 37 343.2 34 344.6 31.3 346.0 28.8 347.4 26.6 348.8 24.6 350.1 23 351.5 21.6 352.9 20.6 354.2 19.9 355.6 19.6 357.0 19.7 358.4 20.1 359.8 20.8 361.1 21.9 362.5 23.3 363.9 25 365.2 27.1 366.6 29.4 368.0 31.9 369.4 34.7 370.8 37.7 372.1 40.8 373.5 44.1 374.9 47.5 376.2 50.9 377.6 54.4 379.0 57.9 380.4 61.3 381.8 64.6 383.1 67.8 384.5 70.9 385.9 73.8 387.2 76.5 388.6 78.9 390.0 81.1 red
circle 60 87.6 2.6 fill=cream
circle 115 33.6 2.6 fill=cream
circle 170 43.1 2.6 fill=cream
circle 225 85.9 2.6 fill=cream
circle 280 26.1 2.6 fill=cream
circle 335 53.6 2.6 fill=cream
circle 390 81.1 2.6 fill=cream
text 120 7 "700 Hz" center bold size=7.2
line 138 11.6 148 19.6 thin
text 300 7 "1300 Hz" center bold size=7.2
line 282 11.6 268 20.6 thin
dim 60 99.6 115 99.6 "0.5 ms"
:::

:::note Example 3 (Finding the alias frequency)
**Question.** Tones of 700 Hz, 1300 Hz and 2300 Hz are sampled at 2000 samples per second. Which frequencies appear at the output of a 1000 Hz low-pass filter?

**Solution.** The highest frequency that can be recovered is f_{s}/2 = 1000 Hz.

- 700 Hz is below 1000 Hz: it appears as **700 Hz**.
- 1300 Hz appears as 2000 − 1300 = **700 Hz**.
- 2300 Hz appears as 2300 − 2000 = **300 Hz**.

The first two tones cannot be told apart after sampling. So a low-pass filter must remove everything above 1000 Hz **before** sampling.
:::

## 4.2.2 Practical sampling

:::fig Ideal, natural and flat-top sampling
type: draw
size: 460 159.5
arrow 110 121.6 420 121.6 thin
text 424 119 "t" left italic size=7
pline 110.0 145.6 113.0 146.4 115.9 147.2 118.9 148 121.8 148.7 124.8 149.4 127.8 150 130.7 150.6 133.7 151.1 136.6 151.6 139.6 152.1 142.6 152.4 145.5 152.8 148.5 153 151.4 153.3 154.4 153.4 157.4 153.5 160.3 153.5 163.3 153.5 166.2 153.4 169.2 153.2 172.2 153 175.1 152.7 178.1 152.4 181.0 152 184.0 151.6 187.0 151.1 189.9 150.5 192.9 149.9 195.8 149.3 198.8 148.6 201.8 147.9 204.7 147.1 207.7 146.3 210.6 145.5 213.6 144.7 216.6 143.8 219.5 143 222.5 142.1 225.4 141.2 228.4 140.3 231.4 139.4 234.3 138.5 237.3 137.7 240.2 136.8 243.2 135.9 246.2 135.1 249.1 134.3 252.1 133.6 255.0 132.8 258.0 132.1 261.0 131.5 263.9 130.9 266.9 130.3 269.8 129.8 272.8 129.3 275.8 128.9 278.7 128.6 281.7 128.3 284.6 128 287.6 127.9 290.6 127.7 293.5 127.7 296.5 127.7 299.4 127.8 302.4 127.9 305.4 128.1 308.3 128.3 311.3 128.6 314.2 129 317.2 129.4 320.2 129.9 323.1 130.4 326.1 131 329.0 131.6 332.0 132.3 335.0 133 337.9 133.7 340.9 134.5 343.8 135.3 346.8 136.1 349.8 137 352.7 137.8 355.7 138.7 358.6 139.6 361.6 140.5 364.6 141.4 367.5 142.3 370.5 143.2 373.4 144 376.4 144.9 379.4 145.7 382.3 146.5 385.3 147.3 388.2 148 391.2 148.8 394.2 149.4 397.1 150.1 400.1 150.6 403.0 151.2 406.0 151.7 red hidden
arrow 114 121.6 114 146.7 navy
arrow 144 121.6 144 152.6 navy
arrow 174 121.6 174 152.8 navy
arrow 204 121.6 204 147.3 navy
arrow 234 121.6 234 138.6 navy
arrow 264 121.6 264 130.9 navy
arrow 294 121.6 294 127.7 navy
arrow 324 121.6 324 130.6 navy
arrow 354 121.6 354 138.2 navy
arrow 384 121.6 384 147 navy
arrow 110 65.6 420 65.6 thin
text 424 63 "t" left italic size=7
pline 110.0 89.6 113.0 90.4 115.9 91.2 118.9 92 121.8 92.7 124.8 93.4 127.8 94 130.7 94.6 133.7 95.1 136.6 95.6 139.6 96.1 142.6 96.4 145.5 96.8 148.5 97 151.4 97.3 154.4 97.4 157.4 97.5 160.3 97.5 163.3 97.5 166.2 97.4 169.2 97.2 172.2 97 175.1 96.7 178.1 96.4 181.0 96 184.0 95.6 187.0 95.1 189.9 94.5 192.9 93.9 195.8 93.3 198.8 92.6 201.8 91.9 204.7 91.1 207.7 90.3 210.6 89.5 213.6 88.7 216.6 87.8 219.5 87 222.5 86.1 225.4 85.2 228.4 84.3 231.4 83.4 234.3 82.5 237.3 81.7 240.2 80.8 243.2 79.9 246.2 79.1 249.1 78.3 252.1 77.6 255.0 76.8 258.0 76.1 261.0 75.5 263.9 74.9 266.9 74.3 269.8 73.8 272.8 73.3 275.8 72.9 278.7 72.6 281.7 72.3 284.6 72 287.6 71.9 290.6 71.7 293.5 71.7 296.5 71.7 299.4 71.8 302.4 71.9 305.4 72.1 308.3 72.3 311.3 72.6 314.2 73 317.2 73.4 320.2 73.9 323.1 74.4 326.1 75 329.0 75.6 332.0 76.3 335.0 77 337.9 77.7 340.9 78.5 343.8 79.3 346.8 80.1 349.8 81 352.7 81.8 355.7 82.7 358.6 83.6 361.6 84.5 364.6 85.4 367.5 86.3 370.5 87.2 373.4 88 376.4 88.9 379.4 89.7 382.3 90.5 385.3 91.3 388.2 92 391.2 92.8 394.2 93.4 397.1 94.1 400.1 94.6 403.0 95.2 406.0 95.7 red hidden
poly 114 65.6 114 90.7 117 91.5 120 92.2 123 93 126 93.6 126 65.6 thin fill=blue
poly 144 65.6 144 96.6 147 96.9 150 97.2 153 97.3 156 97.5 156 65.6 thin fill=blue
poly 174 65.6 174 96.8 177 96.5 180 96.2 183 95.7 186 95.2 186 65.6 thin fill=blue
poly 204 65.6 204 91.3 207 90.5 210 89.7 213 88.9 216 88 216 65.6 thin fill=blue
poly 234 65.6 234 82.6 237 81.7 240 80.9 243 80 246 79.2 246 65.6 thin fill=blue
poly 264 65.6 264 74.9 267 74.3 270 73.8 273 73.3 276 72.9 276 65.6 thin fill=blue
poly 294 65.6 294 71.7 297 71.7 300 71.8 303 71.9 306 72.1 306 65.6 thin fill=blue
poly 324 65.6 324 74.6 327 75.2 330 75.8 333 76.5 336 77.2 336 65.6 thin fill=blue
poly 354 65.6 354 82.2 357 83.1 360 84 363 84.9 366 85.8 366 65.6 thin fill=blue
poly 384 65.6 384 91 387 91.7 390 92.5 393 93.2 396 93.8 396 65.6 thin fill=blue
arrow 110 9.6 420 9.6 thin
text 424 7 "t" left italic size=7
pline 110.0 33.6 113.0 34.4 115.9 35.2 118.9 36 121.8 36.7 124.8 37.4 127.8 38 130.7 38.6 133.7 39.1 136.6 39.6 139.6 40.1 142.6 40.4 145.5 40.8 148.5 41 151.4 41.3 154.4 41.4 157.4 41.5 160.3 41.5 163.3 41.5 166.2 41.4 169.2 41.2 172.2 41 175.1 40.7 178.1 40.4 181.0 40 184.0 39.6 187.0 39.1 189.9 38.5 192.9 37.9 195.8 37.3 198.8 36.6 201.8 35.9 204.7 35.1 207.7 34.3 210.6 33.5 213.6 32.7 216.6 31.8 219.5 31 222.5 30.1 225.4 29.2 228.4 28.3 231.4 27.4 234.3 26.5 237.3 25.7 240.2 24.8 243.2 23.9 246.2 23.1 249.1 22.3 252.1 21.6 255.0 20.8 258.0 20.1 261.0 19.5 263.9 18.9 266.9 18.3 269.8 17.8 272.8 17.3 275.8 16.9 278.7 16.6 281.7 16.3 284.6 16 287.6 15.9 290.6 15.7 293.5 15.7 296.5 15.7 299.4 15.8 302.4 15.9 305.4 16.1 308.3 16.3 311.3 16.6 314.2 17 317.2 17.4 320.2 17.9 323.1 18.4 326.1 19 329.0 19.6 332.0 20.3 335.0 21 337.9 21.7 340.9 22.5 343.8 23.3 346.8 24.1 349.8 25 352.7 25.8 355.7 26.7 358.6 27.6 361.6 28.5 364.6 29.4 367.5 30.3 370.5 31.2 373.4 32 376.4 32.9 379.4 33.7 382.3 34.5 385.3 35.3 388.2 36 391.2 36.8 394.2 37.4 397.1 38.1 400.1 38.6 403.0 39.2 406.0 39.7 red hidden
poly 114 9.6 114 34.7 126 34.7 126 9.6 thin fill=blue
poly 144 9.6 144 40.6 156 40.6 156 9.6 thin fill=blue
poly 174 9.6 174 40.8 186 40.8 186 9.6 thin fill=blue
poly 204 9.6 204 35.3 216 35.3 216 9.6 thin fill=blue
poly 234 9.6 234 26.6 246 26.6 246 9.6 thin fill=blue
poly 264 9.6 264 18.9 276 18.9 276 9.6 thin fill=blue
poly 294 9.6 294 15.7 306 15.7 306 9.6 thin fill=blue
poly 324 9.6 324 18.6 336 18.6 336 9.6 thin fill=blue
poly 354 9.6 354 26.2 366 26.2 366 9.6 thin fill=blue
poly 384 9.6 384 35 396 35 396 9.6 thin fill=blue
text 100 135 "ideal" right bold size=7.4
text 100 79 "natural" right bold size=7.4
text 100 23 "flat-top" right bold size=7.4
:::

| Type | Shape of the samples | Remarks |
|---|---|---|
| Ideal (instantaneous) | Impulses | Used in theory only |
| Natural | Short pulses whose tops follow the message | Made by a switch; the message is recovered without distortion |
| Flat-top | Short pulses with flat tops | Made by sample and hold; easiest to use, but has the aperture effect |

# 4.3 Pulse Amplitude Modulation

In **pulse amplitude modulation (PAM)** the amplitudes of regularly spaced pulses change in proportion to the sample values of the message.

**Flat-top PAM: sample and hold**

Two operations are done:

1. **Instantaneous sampling** of m(t) every T_{s} seconds, where f_{s} is chosen by the sampling theorem.
2. **Lengthening (holding)** each sample to a constant duration T.

The samples are lengthened because very short pulses would need a very large bandwidth.

:::fig Sample-and-hold circuit and flat-top PAM wave
type: draw
size: 460 111.4
circle 24 73 2 fill=white
text 24 81.4 "m(t)" center size=7.2
pline 26 73 52 73
pline 70 73 96 73
pline 52 73 69 81 thick
circle 52 73 1.6 fill=white
circle 70 73 1.6 fill=white
text 60 99.4 "sampling" center size=7.2
text 60 90.4 "switch" center size=7.2
pline 140 73 140 54
pline 140 36 140 17
pline 140 54 148 37 thick
circle 140 54 1.6 fill=white
circle 140 36 1.6 fill=white
text 150 42.4 "discharge" left size=6.8
text 150 34.4 "switch" left size=6.8
pline 96 73 96 47
pline 96 43 96 17
pline 88 47 104 47 thick
pline 88 43 104 43 thick
text 109 42.4 "C" left size=7.2
line 96 73 190 73 navy
line 26 17 190 17 navy
circle 24 17 2 fill=white
circle 192 73 2 fill=white
circle 192 17 2 fill=white
text 192 81.4 "s(t)" center size=7.2
dot 96 73
dot 140 73
dot 96 17
dot 140 17
line 59 17 73 17 navy
line 61.5 14 70.5 14 navy
line 64 11 68 11 navy
arrow 240 21 430 21 thin
text 435 18.4 "t" left italic size=7
arrow 240 21 240 95 thin
poly 240 21 240 65.3 248.8 65.3 248.8 21 thin fill=blue
poly 259.6 21 259.6 85.1 268.4 85.1 268.4 21 thin fill=blue
poly 279.1 21 279.1 74.1 287.9 74.1 287.9 21 thin fill=blue
poly 298.7 21 298.7 61.5 307.5 61.5 307.5 21 thin fill=blue
poly 318.2 21 318.2 59.4 327 59.4 327 21 thin fill=blue
poly 337.8 21 337.8 44.3 346.6 44.3 346.6 21 thin fill=blue
poly 357.3 21 357.3 33.1 366.1 33.1 366.1 21 thin fill=blue
poly 376.9 21 376.9 53.7 385.7 53.7 385.7 21 thin fill=blue
poly 396.4 21 396.4 75.6 405.2 75.6 405.2 21 thin fill=blue
pline 240.0 65.3 241.8 68 243.5 70.6 245.3 73.1 247.0 75.5 248.8 77.7 250.6 79.6 252.3 81.3 254.1 82.7 255.8 83.8 257.6 84.6 259.4 85.1 261.1 85.3 262.9 85.2 264.6 84.8 266.4 84.1 268.2 83.2 269.9 82.1 271.7 80.8 273.4 79.3 275.2 77.8 277.0 76.1 278.7 74.4 280.5 72.8 282.2 71.1 284.0 69.6 285.8 68.1 287.5 66.7 289.3 65.5 291.0 64.4 292.8 63.5 294.6 62.7 296.3 62.1 298.1 61.6 299.8 61.3 301.6 61 303.4 60.9 305.1 60.8 306.9 60.7 308.6 60.7 310.4 60.6 312.2 60.5 313.9 60.3 315.7 60 317.4 59.6 319.2 59 321.0 58.3 322.7 57.5 324.5 56.4 326.2 55.2 328.0 53.8 329.8 52.3 331.5 50.7 333.3 49 335.0 47.2 336.8 45.3 338.6 43.5 340.3 41.7 342.1 40 343.8 38.3 345.6 36.9 347.4 35.6 349.1 34.5 350.9 33.7 352.6 33.1 354.4 32.9 356.2 32.9 357.9 33.3 359.7 34 361.4 35 363.2 36.2 365.0 37.8 366.7 39.7 368.5 41.7 370.2 44 372.0 46.4 373.8 49 375.5 51.6 377.3 54.3 379.0 57 380.8 59.6 382.6 62.1 384.3 64.6 386.1 66.8 387.8 68.9 389.6 70.7 391.4 72.4 393.1 73.7 394.9 74.8 396.6 75.7 398.4 76.3 400.2 76.7 401.9 76.9 403.7 76.8 405.4 76.6 407.2 76.2 409.0 75.7 410.7 75.1 412.5 74.5 414.2 73.8 416.0 73.1 red
text 300 92.4 "m(t)" left italic size=7.2
dim 259.6 7 279.1 7 "Ts"
dim 318.2 7 327 7 "T"
:::

**Spectrum**

Let h(t) be a rectangular pulse of unit height and duration T. The PAM wave is

s(t) = Σ m(nT_{s}) h(t − nT_{s})

This is the convolution of the ideal sampled signal m_{δ}(t) with h(t): s(t) = m_{δ}(t) * h(t). So in the frequency domain S(f) = M_{δ}(f)H(f), and

**S(f) = f_{s} Σ M(f − kf_{s}) H(f)**

where H(f) = T sinc(fT) exp(−jπfT).

**Aperture effect**

If the PAM wave is passed through a low-pass filter of bandwidth W, the output spectrum is M(f)H(f), not M(f). The factor sinc(fT) reduces the high frequencies of the message, and the phase factor gives a delay of T/2. This distortion, caused by the finite pulse duration, is the **aperture effect**.

:::fig Aperture effect: sinc factor for T = Ts, and the equalizer response
type: draw
size: 460 108
arrow 90 17 368 17 navy
arrow 90 17 90 101 navy
pline 90.0 61.7 95.1 61.7 100.3 61.6 105.4 61.4 110.6 61.2 115.7 61 120.9 60.7 126.0 60.3 131.1 59.8 136.3 59.4 141.4 58.8 146.6 58.2 151.7 57.6 156.9 56.9 162.0 56.2 167.1 55.4 172.3 54.5 177.4 53.7 182.6 52.8 187.7 51.8 192.9 50.8 198.0 49.8 203.1 48.8 208.3 47.7 213.4 46.6 218.6 45.5 223.7 44.3 228.9 43.1 234.0 42 239.1 40.8 244.3 39.6 249.4 38.3 254.6 37.1 259.7 35.9 264.9 34.7 270.0 33.4 275.1 32.2 280.3 31 285.4 29.8 290.6 28.6 295.7 27.5 300.9 26.3 306.0 25.2 311.1 24 316.3 23 321.4 21.9 326.6 20.8 331.7 19.8 336.9 18.9 342.0 17.9 347.1 17 navy thick
pline 90.0 61.7 94.3 61.7 98.6 61.8 102.9 61.9 107.1 62 111.4 62.2 115.7 62.4 120.0 62.7 124.3 63 128.6 63.4 132.9 63.8 137.1 64.3 141.4 64.8 145.7 65.4 150.0 66 154.3 66.7 158.6 67.4 162.9 68.2 167.1 69.1 171.4 70 175.7 71.1 180.0 72.2 184.3 73.4 188.6 74.7 192.9 76.1 197.1 77.6 201.4 79.2 205.7 81 210.0 82.9 214.3 85 218.6 87.2 red thick
pline 199.3 17 199.3 78.7 hidden
pline 90.0 61.7 360.0 61.7 hidden
dot 199.3 49.5
text 207.3 51.9 "0.728" left bold size=7.5
text 84 59.1 "1" right size=7
text 199.3 7.4 "3.4 kHz" center size=7
text 347.1 7.4 "1" center size=7
text 227.7 81.2 "equalizer 1/sinc(fT)" left size=7
text 288.3 34.5 "sinc(fT)" left size=7
text 366 7 "f/fs" right size=7.4
text 95 96 "magnitude" left size=7.4
:::

**Correction:** an **equalizer** after the recovery filter raises the high frequencies. Its magnitude response is

**1/|H(f)| = 1/[T sinc(fT)] = πf/sin(πfT)**

If the duty ratio T/T_{s} is less than about 0.1, the loss is below 0.5% and the equalizer can be left out.

### Example 4: Aperture effect

**Question.** Speech of 3.4 kHz is sampled at 8 kHz. Find the loss at 3.4 kHz when the pulse duration is (a) T = 0.1T_{s} and (b) T = T_{s}.

**Solution.**

T_{s} = 1/8000 = 125 μs

(a) T = 12.5 μs: πfT = π × 3400 × 12.5 × 10^{−6} = 0.1335

sinc(fT) = sin 0.1335/0.1335 = 0.997: a loss of only **0.3% (0.026 dB)**

(b) T = 125 μs: πfT = 1.335

sinc(fT) = sin 1.335/1.335 = 0.728: a loss of **27% (2.75 dB)**, so an equalizer is needed

:::note Example 5 (Equalizer for flat-top PAM)
**Question.** In the same system the pulse duration is one-quarter of the sampling interval. Find the loss at 3.4 kHz and the gain the equalizer must have there, compared with its gain at zero frequency.

**Solution.** T = 125/4 = 31.25 μs and πfT = π × 3400 × 31.25 × 10^{−6} = 0.3338

sinc(fT) = sin 0.3338/0.3338 = 0.9815: a loss of **1.85% (0.16 dB)**

Equalizer gain = 1/0.9815 = **1.019**. Such a small correction is often left out.
:::

**Limits of PAM:** the information is in the amplitude, so noise affects it directly. For this reason PAM is not often sent over long distances. It is mostly a first step towards PCM, or a step in time-division multiplexing.

# 4.4 Time-Division Multiplexing

A PAM pulse occupies the channel only for a small part of the sampling interval. The free time between two samples can be used by samples of other signals. In **time-division multiplexing (TDM)** several signals share one channel by being sent **one after another in different time slots**.

:::fig Time-division multiplexing system
type: draw
size: 460 145.6
text 30 127 "input 1" right size=6.8
arrow 33 129.6 46 129.6 navy
poly 46 119.6 78 119.6 78 139.6 46 139.6 thin fill=blue
text 62 127 "LPF" center size=7.2
line 78 129.6 92 129.6 navy
circle 94 129.6 2 fill=white
circle 366 129.6 2 fill=white
arrow 368 129.6 386 129.6 navy
poly 386 119.6 418 119.6 418 139.6 386 139.6 thin fill=blue
text 402 127 "LPF" center size=7.2
arrow 418 129.6 428 129.6 navy
text 430 127 "out 1" left size=6.8
text 30 95 "input 2" right size=6.8
arrow 33 97.6 46 97.6 navy
poly 46 87.6 78 87.6 78 107.6 46 107.6 thin fill=blue
text 62 95 "LPF" center size=7.2
line 78 97.6 92 97.6 navy
circle 94 97.6 2 fill=white
circle 366 97.6 2 fill=white
arrow 368 97.6 386 97.6 navy
poly 386 87.6 418 87.6 418 107.6 386 107.6 thin fill=blue
text 402 95 "LPF" center size=7.2
arrow 418 97.6 428 97.6 navy
text 430 95 "out 2" left size=6.8
text 30 27 "input N" right size=6.8
arrow 33 29.6 46 29.6 navy
poly 46 19.6 78 19.6 78 39.6 46 39.6 thin fill=blue
text 62 27 "LPF" center size=7.2
line 78 29.6 92 29.6 navy
circle 94 29.6 2 fill=white
circle 366 29.6 2 fill=white
arrow 368 29.6 386 29.6 navy
poly 386 19.6 418 19.6 418 39.6 386 39.6 thin fill=blue
text 402 27 "LPF" center size=7.2
arrow 418 29.6 428 29.6 navy
text 430 27 "out N" left size=6.8
dot 62 69.6
dot 62 63.6
dot 62 57.6
dot 402 69.6
dot 402 63.6
dot 402 57.6
line 114 79.6 96 97.6 thick
circle 114 79.6 2.4 fill=white
arrow 114 79.6 142 79.6 navy
text 108 57 "commutator" center size=6.8
poly 142 64.6 202 64.6 202 94.6 142 94.6 thin fill=cream
text 172 81.4 "pulse" center size=7
text 172 72.8 "modulator" center size=7
poly 212 64.6 248 64.6 248 94.6 212 94.6 thin fill=grey
text 230 77.1 "channel" center size=7
arrow 202 79.6 212 79.6 navy
poly 258 64.6 318 64.6 318 94.6 258 94.6 thin fill=cream
text 288 81.4 "pulse" center size=7
text 288 72.8 "demodulator" center size=7
arrow 248 79.6 258 79.6 navy
line 318 79.6 346 79.6 navy
circle 346 79.6 2.4 fill=white
line 346 79.6 364 97.6 thick
text 350 57 "decommutator" center size=6.8
text 114 7 "timing pulses" center size=6.8
arrow 114 15.6 114 53.6 thin
text 346 7 "timing pulses" center size=6.8
arrow 346 15.6 346 53.6 thin
line 148 9.6 310 9.6 hidden
text 230 15 "synchronised" center size=6.8
:::

**Working**

- Each input is first limited in frequency by a **low-pass (anti-aliasing) filter**.
- The **commutator** is an electronic switch that takes one sample from each of the N inputs in turn, at the rate f_{s} (a little more than 2W). It also **interleaves** these N samples within one sampling interval T_{s}. One full set is called a **frame**.
- The **pulse modulator** changes the multiplexed signal into a form suitable for the channel.
- At the receiver the **pulse demodulator** does the opposite operation.
- The **decommutator** works in step with the commutator and gives each sample to its own low-pass **reconstruction filter**, which recovers the message.

**Bandwidth:** N samples have to be sent in the time T_{s} of one sample, so TDM increases the bandwidth N times.

**Synchronisation:** the commutator and the decommutator must turn at the same speed and start at the same position. Otherwise the samples go to the wrong receivers. So a **synchronising pulse** (or code) is added in every frame, and the receiver uses it to find the start of the frame.

### Example 6: PAM time-division multiplexing

**Question.** Ten signals of 5 kHz bandwidth and one synchronising pulse are multiplexed. The sampling rate is 12 kHz and the pulses are 2 μs wide. Find the gap between pulses and the minimum bandwidth.

**Solution.**

One frame T_{s} = 1/12 000 = 83.33 μs

It holds 10 + 1 = 11 pulses, so each time slot is 83.33/11 = 7.58 μs.

**Gap between pulses = 7.58 − 2 = 5.58 μs**

Number of pulses per second = 11 × 12 000 = 132 000

**Minimum bandwidth = ½ × 132 000 = 66 kHz**, because a channel of bandwidth B can carry at most 2B independent pulses per second

At the Nyquist rate of 10 kHz the frame is 100 μs, the slot is 9.09 μs and the gap is 7.09 μs.

:::note Example 7 (Signals of different bandwidths)
**Question.** One signal of 3.6 kHz and three signals of 1.2 kHz are to be multiplexed, each at its Nyquist rate. Suggest a commutator, and find the number of samples per second and the minimum bandwidth.

**Solution.** The Nyquist rates are 7200 for the first signal and 2400 for each of the others.

7200/2400 = 3. So the commutator turns **2400 times per second** and has 6 contacts. The first signal is joined to **3 equally spaced contacts** and the others to one contact each.

Samples per second = 7200 + 3 × 2400 = **14 400**

Minimum bandwidth = ½ × 14 400 = **7.2 kHz**. This is the sum of the four bandwidths: 3.6 + 3 × 1.2.
:::

| Point | TDM | FDM |
|---|---|---|
| What is shared | Time | Bandwidth |
| Signals are sent | One after another, each using the full bandwidth | At the same time, each in its own band |
| Needs | Synchronisation | Many band-pass filters and guard bands |
| Crosstalk | Small | Caused by nonlinearity |

# 4.5 Pulse Position Modulation

In **pulse-time modulation** the amplitude of the pulses stays constant and their timing carries the message.

- **Pulse-duration modulation (PDM or PWM):** the samples change the **duration** of the pulses. Long pulses use much power without carrying extra information.
- **Pulse-position modulation (PPM):** the samples change the **position** of a pulse of constant width and amplitude, measured from its unmodulated position. PPM needs less power than PDM.

The PPM wave is

**s(t) = Σ g(t − nT_{s} − k_{p}m(nT_{s}))**

where g(t) is a standard pulse and k_{p} is the sensitivity of the modulator. The pulses must not overlap, so **k_{p}|m(t)|_{max} < T_{s}/2**.

:::fig Message, PAM, PDM and PPM waves
type: draw
size: 460 189
line 110 13 110 183 cons
line 140 13 140 183 cons
line 170 13 170 183 cons
line 200 13 200 183 cons
line 230 13 230 183 cons
line 260 13 260 183 cons
line 290 13 290 183 cons
line 320 13 320 183 cons
line 350 13 350 183 cons
line 380 13 380 183 cons
arrow 110 143 400 143 thin
text 405 140.4 "t" left italic size=7
pline 110.0 164.5 112.2 165.6 114.5 166.7 116.8 167.7 119.0 168.7 121.2 169.7 123.5 170.5 125.8 171.3 128.0 172 130.2 172.6 132.5 173.2 134.8 173.6 137.0 173.9 139.2 174.1 141.5 174.2 143.8 174.2 146.0 174.1 148.2 173.9 150.5 173.7 152.8 173.3 155.0 172.9 157.2 172.4 159.5 171.8 161.8 171.2 164.0 170.6 166.2 169.9 168.5 169.2 170.8 168.5 173.0 167.9 175.2 167.2 177.5 166.6 179.8 166 182.0 165.4 184.2 164.9 186.5 164.4 188.8 164 191.0 163.6 193.2 163.3 195.5 163 197.8 162.8 200.0 162.7 202.2 162.5 204.5 162.4 206.8 162.4 209.0 162.3 211.2 162.3 213.5 162.3 215.8 162.3 218.0 162.3 220.2 162.2 222.5 162.1 224.8 162 227.0 161.9 229.2 161.7 231.5 161.5 233.8 161.2 236.0 160.9 238.2 160.5 240.5 160 242.8 159.5 245.0 158.9 247.2 158.3 249.5 157.7 251.8 157 254.0 156.3 256.2 155.6 258.5 154.8 260.8 154.1 263.0 153.3 265.2 152.6 267.5 151.9 269.8 151.3 272.0 150.7 274.2 150.2 276.5 149.7 278.8 149.3 281.0 149.1 283.2 148.9 285.5 148.8 287.8 148.8 290.0 148.9 292.2 149.1 294.5 149.4 296.8 149.9 299.0 150.4 301.2 151 303.5 151.8 305.8 152.6 308.0 153.4 310.2 154.4 312.5 155.4 314.8 156.4 317.0 157.4 319.2 158.5 321.5 159.6 323.8 160.7 326.0 161.7 328.2 162.8 330.5 163.8 332.8 164.7 335.0 165.6 337.2 166.4 339.5 167.2 341.8 167.8 344.0 168.4 346.2 168.9 348.5 169.3 350.8 169.6 353.0 169.9 355.2 170 357.5 170.1 359.8 170.1 362.0 170.1 364.2 170 366.5 169.8 368.8 169.6 371.0 169.4 373.2 169.1 375.5 168.9 377.8 168.6 380.0 168.3 red thick
text 100 155.4 "message m(t)" right size=7.2
arrow 110 103 400 103 thin
text 405 100.4 "t" left italic size=7
poly 110 103 110 122 117.5 122 117.5 103 thin fill=blue
poly 140 103 140 130.5 147.5 130.5 147.5 103 thin fill=blue
poly 170 103 170 125.7 177.5 125.7 177.5 103 thin fill=blue
poly 200 103 200 120.3 207.5 120.3 207.5 103 thin fill=blue
poly 230 103 230 119.4 237.5 119.4 237.5 103 thin fill=blue
poly 260 103 260 113 267.5 113 267.5 103 thin fill=blue
poly 290 103 290 108.2 297.5 108.2 297.5 103 thin fill=blue
poly 320 103 320 117 327.5 117 327.5 103 thin fill=blue
poly 350 103 350 126.4 357.5 126.4 357.5 103 thin fill=blue
text 100 108.4 "PAM" right bold size=7.4
arrow 110 61 400 61 thin
text 405 58.4 "t" left italic size=7
pline 110.0 61 110.0 81 125.6 81 125.6 61 140.0 61 140.0 81 162.0 81 162.0 61 170.0 61 170.0 81 188.4 81 188.4 61 200.0 61 200.0 81 214.4 81 214.4 61 230.0 61 230.0 81 243.7 81 243.7 61 260.0 61 260.0 81 268.8 81 268.8 61 290.0 61 290.0 81 295.2 81 295.2 61 320.0 61 320.0 81 331.9 81 331.9 61 350.0 61 350.0 81 368.9 81 368.9 61 380.0 61 navy thick
text 100 66.4 "PDM" right bold size=7.4
arrow 110 19 400 19 thin
text 405 16.4 "t" left italic size=7
pline 110.0 19 125.6 19 125.6 39 129.0 39 129.0 19 162.0 19 162.0 39 165.4 39 165.4 19 188.4 19 188.4 39 191.8 39 191.8 19 214.4 19 214.4 39 217.8 39 217.8 19 243.7 19 243.7 39 247.1 39 247.1 19 268.8 19 268.8 39 272.2 39 272.2 19 295.2 19 295.2 39 298.6 39 298.6 19 331.9 19 331.9 39 335.3 39 335.3 19 368.9 19 368.9 39 372.3 39 372.3 19 380.0 19 navy thick
text 100 24.4 "PPM" right bold size=7.4
dim 110 7 140 7 "Ts"
:::

**Generation of PPM**

:::fig Generation of PPM
type: draw
size: 460 84
text 22 60.4 "m(t)" center bold size=7.4
arrow 34 63 50 63 navy
poly 50 48 114 48 114 78 50 78 thin fill=blue
text 82 64.7 "sample" center size=7.2
text 82 56.1 "and hold" center size=7.2
arrow 114 63 140 63 navy
circle 149 63 9 thin fill=white
text 149 60.7 "+" center bold size=10
arrow 158 63 184 63 navy
poly 184 48 260 48 260 78 184 78 thin fill=cream
text 222 64.7 "threshold" center size=7.2
text 222 56.1 "detector" center size=7.2
arrow 260 63 296 63 navy
text 278 68.4 "PDM" center bold size=7
poly 296 48 380 48 380 78 296 78 thin fill=green
text 338 64.7 "monostable" center size=7.2
text 338 56.1 "multivibrator" center size=7.2
arrow 380 63 408 63 navy
text 412 60.4 "PPM" left bold size=7.4
poly 107 7 191 7 191 31 107 31 thin fill=pink
text 149 16.4 "sawtooth generator" center size=7.2
arrow 149 31 149 53.6 navy
:::

1. The message m(t) is sampled and held, giving a **staircase** wave.
2. A **sawtooth** wave of period T_{s} is added to the staircase.
3. The sum goes to a **threshold detector (comparator)**. It gives a pulse as long as the sum is above the threshold. The length of this pulse depends on the sample, so the output is a **PDM** wave.
4. The edge of each PDM pulse that moves with the message triggers a **monostable multivibrator**. It gives a short pulse of fixed width and amplitude. The position of this pulse follows the sample: this is the **PPM** wave.

**Detection of PPM**

:::fig Detection of PPM
type: draw
size: 460 66.6
text 24 43 "PPM" center bold size=7.4
arrow 38 45.6 54 45.6 navy
poly 54 30.6 118 30.6 118 60.6 54 60.6 thin fill=blue
text 86 47.4 "PPM to PDM" center size=7
text 86 38.8 "(flip-flop)" center size=7
poly 144 30.6 204 30.6 204 60.6 144 60.6 thin fill=cream
text 174 43.1 "integrator" center size=7
arrow 118 45.6 144 45.6 navy
poly 228 30.6 288 30.6 288 60.6 228 60.6 thin fill=cream
text 258 43.1 "sampler" center size=7
arrow 204 45.6 228 45.6 navy
poly 314 30.6 374 30.6 374 60.6 314 60.6 thin fill=green
text 344 47.4 "low-pass" center size=7
text 344 38.8 "filter" center size=7
arrow 288 45.6 314 45.6 navy
text 130 52 "PDM" center bold size=7
text 301 52 "PAM" center bold size=7
arrow 374 45.6 400 45.6 navy
text 404 43 "m(t)" left bold size=7.4
text 86 7 "timing pulses" center size=7.2
arrow 86 14.6 86 30.2 thin
text 258 7 "just before reset" center size=7.2
arrow 258 14.6 258 30.2 thin
:::

1. The received PPM wave is changed into a **PDM** wave: a flip-flop is set by a timing pulse at the start of each interval and reset by the PPM pulse.
2. The PDM wave is **integrated** for a limited time. The voltage reached is proportional to the area, and so to the duration, of each pulse.
3. The integrator output is **sampled** at a uniform rate just before it is reset. This gives a **PAM** wave.
4. A **low-pass filter** recovers the message from the PAM wave.

**Noise in PPM:** the information is in the position of the edges. If the pulses were perfectly rectangular, additive noise would have no effect. Real pulses have a finite rise time, so noise shifts the instant at which the edge crosses the threshold. A larger bandwidth gives steeper edges and less noise.

| Point | PAM | PDM | PPM |
|---|---|---|---|
| Changed by the message | Amplitude | Duration | Position |
| Amplitude and width | Width constant | Amplitude constant | Both constant |
| Transmitted power | Changes | Changes with the width | Constant |
| Noise immunity | Low | High | High |
| Synchronisation with the transmitter | Not needed for detection | Not needed | Needed |

:::note Example 8 (Largest message for PPM)
**Question.** A PPM system has T_{s} = 100 μs and k_{p} = 10 μs/V. Is a message of 4 V peak allowed? Find the largest peak value.

**Solution.** The pulses stay in their own intervals if k_{p}|m(t)|_{max} < T_{s}/2 = 50 μs.

For 4 V the shift is 10 × 4 = 40 μs, which is less than 50 μs: **it is allowed**.

Largest peak value = 50/10 = **5 V**. In practice a little less is used, because the pulse also has a width.
:::

# 4.6 The Quantization Process

**Quantization** is the process of changing the sample amplitude m(nT_{s}) into one of a finite set of allowed amplitudes. The amplitude range is divided into **L levels**. Every sample that falls in one interval is replaced by the level of that interval. The spacing of the levels is the **step size Δ**.

A quantizer is **uniform** if all the steps are equal, and nonuniform otherwise. There are two types of uniform quantizer:

- **Midtread:** the origin lies in the middle of a tread of the staircase, so a very small input gives zero output.
- **Midrise:** the origin lies in the middle of a rising part, so the output is never zero; it is ±Δ/2 for a small input.

:::fig Midtread and midrise quantizers, and the quantization error
type: draw
size: 460 139
arrow 30 75.6 134 75.6 thin
arrow 80 23.6 80 129.6 thin
text 136 65 "input" right size=6.8
text 84 127 "output" left size=6.8
line 36 31.6 124 119.6 hidden
pline 41.5 42.6 52.5 42.6 52.5 53.6 63.5 53.6 63.5 64.6 74.5 64.6 74.5 75.6 85.5 75.6 85.5 86.6 96.5 86.6 96.5 97.6 107.5 97.6 107.5 108.6 118.5 108.6 navy thick
text 80 7 "midtread" center bold size=7.4
arrow 170 75.6 274 75.6 thin
arrow 220 23.6 220 129.6 thin
text 276 65 "input" right size=6.8
text 224 127 "output" left size=6.8
line 176 31.6 264 119.6 hidden
pline 176.0 37.1 187.0 37.1 187.0 48.1 198.0 48.1 198.0 59.1 209.0 59.1 209.0 70.1 220.0 70.1 220.0 81.1 231.0 81.1 231.0 92.1 242.0 92.1 242.0 103.1 253.0 103.1 253.0 114.1 264.0 114.1 navy thick
text 220 7 "midrise" center bold size=7.4
arrow 300 75.6 440 75.6 thin
text 446 73 "m" left italic size=7
arrow 310 39.6 310 117.6 thin
text 306 119 "error q" left size=7
pline 316.0 59.6 340.0 91.6 340.0 59.6 364.0 91.6 364.0 59.6 388.0 91.6 388.0 59.6 412.0 91.6 412.0 59.6 436.0 91.6 red thick
text 304 89 "Δ/2" right size=6.8
text 304 57 "−Δ/2" right size=6.8
line 310 91.6 436 91.6 cons
line 310 59.6 436 59.6 cons
dim 340 45.6 364 45.6 "Δ"
text 376 7 "error" center bold size=7.4
:::

**Quantization noise**

The quantization error q = m − v is the difference between the input and output samples. For a uniform quantizer −Δ/2 ≤ q ≤ Δ/2.

If Δ is small, q can be treated as a **uniform random variable** with zero mean and density f_{Q}(q) = 1/Δ. Its variance (noise power) is

σ_{Q}² = ∫_{−Δ/2}^{Δ/2} q² (1/Δ) dq = (1/Δ)[q³/3]_{−Δ/2}^{Δ/2}

**σ_{Q}² = Δ²/12**

**Signal-to-quantization noise ratio**

For a message in the range −m_{max} to m_{max}, Δ = 2m_{max}/L. With R bits per sample, L = 2^{R}. So

Δ = 2m_{max}/2^{R}, and σ_{Q}² = (1/3) m_{max}² 2^{−2R}

If P is the average power of the message,

**(SNR)_{O} = P/σ_{Q}² = (3P/m_{max}²) 2^{2R}**

It increases exponentially with the number of bits R, and so with the bandwidth.

**Sinusoidal message:** with amplitude A_{m} = m_{max}, P = A_{m}²/2 and

(SNR)_{O} = (3/2) 2^{2R}

**10 log_{10}(SNR)_{O} = 1.8 + 6R dB**

Each extra bit adds **6 dB**.

| L | R (bits) | SNR (dB) |
|---|---|---|
| 32 | 5 | 31.8 |
| 64 | 6 | 37.8 |
| 128 | 7 | 43.8 |
| 256 | 8 | 49.8 |

### Example 9: Number of bits for a given SNR

**Question.** A sinusoid of 5 V peak needs a signal-to-quantization noise ratio of at least 40 dB. Find the number of bits, the step size and the noise power.

**Solution.**

1.8 + 6R ≥ 40 gives R ≥ 6.37, so **R = 7 bits** and L = 128 levels (the ratio is then about 43.8 dB).

Δ = 2 × 5/128 = **78.1 mV**

σ_{Q}² = Δ²/12 = (0.0781)²/12 = **5.09 × 10^{−4} V²**

:::note Example 10 (A 3-bit quantizer)
**Question.** A uniform midrise quantizer covers −1 V to +1 V with 3 bits. Find the step size. Give the output level, the code and the error for the samples 0.30, −0.62, 0.91 and 0.05 V.

**Solution.** L = 2³ = 8 levels and Δ = 2/8 = **0.25 V**. The levels are ±0.125, ±0.375, ±0.625 and ±0.875 V, with the codes 000 to 111 from the lowest to the highest.

| Sample (V) | 0.30 | −0.62 | 0.91 | 0.05 |
|---|---|---|---|---|
| Level (V) | 0.375 | −0.625 | 0.875 | 0.125 |
| Code | 101 | 001 | 111 | 100 |
| Error (V) | −0.075 | 0.005 | 0.035 | −0.075 |

Every error is smaller than Δ/2 = 0.125 V. The bits sent are 101 001 111 100.
:::

## 4.6.1 Nonuniform quantization

In speech, weak passages are much more common than loud ones. With equal steps the weak passages have a poor signal-to-noise ratio. A **nonuniform quantizer** has small steps near zero and large steps at the ends, so the ratio stays nearly the same for weak and loud speech.

:::fig Compressor curves of the μ-law
type: draw
size: 460 160.6
arrow 110 19.6 348 19.6 navy
arrow 110 19.6 110 153.6 navy
pline 110.0 19.6 333.3 138.5 navy
pline 110.0 19.6 113.7 24.9 117.4 29.8 121.2 34.4 124.9 38.7 128.6 42.7 132.3 46.5 136.1 50.1 139.8 53.5 143.5 56.7 147.2 59.8 150.9 62.8 154.7 65.6 158.4 68.3 162.1 70.9 165.8 73.4 169.5 75.8 173.3 78.1 177.0 80.4 180.7 82.6 184.4 84.7 188.2 86.7 191.9 88.7 195.6 90.6 199.3 92.5 203.0 94.3 206.8 96.1 210.5 97.8 214.2 99.5 217.9 101.1 221.7 102.7 225.4 104.3 229.1 105.8 232.8 107.3 236.5 108.7 240.3 110.2 244.0 111.6 247.7 112.9 251.4 114.3 255.1 115.6 258.9 116.9 262.6 118.1 266.3 119.4 270.0 120.6 273.8 121.8 277.5 123 281.2 124.1 284.9 125.3 288.6 126.4 292.4 127.5 296.1 128.5 299.8 129.6 303.5 130.7 307.2 131.7 311.0 132.7 314.7 133.7 318.4 134.7 322.1 135.6 325.9 136.6 329.6 137.5 333.3 138.5 navy
pline 110.0 19.6 110.1 21.1 110.2 24.9 110.6 30.2 111.0 35.8 111.6 41.4 112.2 46.8 113.0 51.7 114.0 56.3 115.0 60.5 116.2 64.4 117.5 68 118.9 71.4 120.5 74.5 122.2 77.5 124.0 80.3 125.9 82.9 127.9 85.3 130.1 87.7 132.4 89.9 134.8 92 137.4 94.1 140.0 96 142.8 97.8 145.7 99.6 148.8 101.3 151.9 103 155.2 104.6 158.6 106.1 162.2 107.6 165.8 109 169.6 110.4 173.5 111.7 177.5 113 181.7 114.3 186.0 115.5 190.4 116.7 194.9 117.9 199.6 119 204.3 120.1 209.2 121.2 214.3 122.2 219.4 123.3 224.7 124.3 230.1 125.2 235.6 126.2 241.3 127.1 247.0 128.1 252.9 128.9 258.9 129.8 265.1 130.7 271.3 131.5 277.7 132.4 284.2 133.2 290.9 134 297.6 134.8 304.5 135.5 311.5 136.3 318.7 137 325.9 137.8 333.3 138.5 red thick
text 104 135.9 "1" right size=7
text 333.3 9 "1" center size=7
text 165.8 127.5 "μ = 255" center size=7
text 188.2 100.2 "μ = 5" center size=7
text 252.4 76.4 "μ = 0 (uniform)" left size=7
text 115 148.6 "output |v|" left size=7.4
text 225 7 "input |m|" center size=7.2
:::

The same result is obtained with a **compressor** followed by a uniform quantizer. For the μ-law with μ = 255 an input of 0.01 gives an output of 0.228, an input of 0.1 gives 0.591 and an input of 0.5 gives 0.876. So weak signals are raised most of all. The **expander** in the receiver has the opposite curve and brings the signal back.

# 4.7 Pulse Code Modulation

In **pulse code modulation (PCM)** the message is represented by a sequence of coded pulses. The signal is made discrete in both time and amplitude.

:::fig Elements of a PCM system
type: draw
size: 460 179.4
text 20 143.4 "m(t)" center bold size=7.4
arrow 32 146 48 146 navy
poly 48 131 108 131 108 161 48 161 thin fill=blue
text 78 147.8 "low-pass" center size=7
text 78 139.2 "filter" center size=7
poly 132 131 188 131 188 161 132 161 thin fill=cream
text 160 143.5 "sampler" center size=7
arrow 108 146 132 146 navy
poly 212 131 272 131 272 161 212 161 thin fill=cream
text 242 143.5 "quantizer" center size=7
arrow 188 146 212 146 navy
poly 296 131 352 131 352 161 296 161 thin fill=green
text 324 143.5 "encoder" center size=7
arrow 272 146 296 146 navy
arrow 352 146 384 146 navy
text 388 147.4 "PCM" left bold size=7.4
text 388 138.4 "signal" left size=7.2
text 200 167.4 "(a) transmitter" center bold size=7.4
arrow 48 86 72 86 navy
poly 74 71 146 71 146 101 74 101 thin fill=pink
text 110 87.8 "regenerative" center size=7
text 110 79.2 "repeater" center size=7
poly 190 71 262 71 262 101 190 101 thin fill=pink
text 226 87.8 "regenerative" center size=7
text 226 79.2 "repeater" center size=7
arrow 146 86 190 86 navy
arrow 262 86 300 86 navy
dot 310 86
dot 318 86
dot 326 86
arrow 336 86 384 86 navy
text 388 83.4 "to receiver" left size=7.2
text 200 107.4 "(b) transmission path" center bold size=7.4
text 44 83.4 "line" right size=7.2
arrow 28 22 40 22 navy
poly 40 7 116 7 116 37 40 37 thin fill=pink
text 78 23.8 "regeneration" center size=7
text 78 15.2 "circuit" center size=7
poly 140 7 196 7 196 37 140 37 thin fill=green
text 168 19.5 "decoder" center size=7
arrow 116 22 140 22 navy
poly 220 7 292 7 292 37 220 37 thin fill=blue
text 256 23.8 "reconstruction" center size=7
text 256 15.2 "filter" center size=7
arrow 196 22 220 22 navy
arrow 292 22 330 22 navy
text 334 19.4 "destination" left size=7.2
text 200 43.4 "(c) receiver" center bold size=7.4
:::

**Transmitter**

- **Low-pass filter:** removes the frequencies above W, to prevent aliasing.
- **Sampling:** narrow pulses sample the message at a rate greater than 2W. For telephone speech W is about 3.4 kHz and f_{s} = 8 kHz.
- **Quantization:** each sample is rounded to the nearest of L levels. For speech a **nonuniform quantizer** is used, with small steps for weak signals and large steps for loud ones. It is the same as passing the signal through a **compressor** followed by a uniform quantizer. The receiver has an **expander**; the two together are called a **compander**.
- **Encoding:** each quantized level is changed into a binary **code word** of R bits, where L = 2^{R}. Binary symbols are used because they are easy to regenerate and resist noise well. A **line code** then gives the electrical shape of the bits.

**Compression laws** (m and v are normalised input and output)

- μ-law (North America, Japan): |v| = log(1 + μ|m|)/log(1 + μ), with μ = 255
- A-law (Europe, India): |v| = A|m|/(1 + log A) for 0 ≤ |m| ≤ 1/A, and (1 + log(A|m|))/(1 + log A) for 1/A ≤ |m| ≤ 1, with A = 87.6

## 4.7.1 Regeneration

The greatest advantage of PCM is that distortion and noise do not add up along the path. **Regenerative repeaters** placed along the line do three things:

:::fig Regenerative repeater
type: draw
size: 460 87.4
arrow 8 61 48 61 navy
text 24 75.4 "distorted" center size=7.2
text 24 67.4 "pulses" center size=7.2
poly 48 46 124 46 124 76 48 76 thin fill=blue
text 86 62.8 "amplifier and" center size=7
text 86 54.2 "equalizer" center size=7
poly 194 46 278 46 278 76 194 76 thin fill=green
text 236 62.8 "decision-making" center size=7
text 236 54.2 "device" center size=7
arrow 124 61 194 61 navy
line 278 61 330 61 navy
arrow 300 61 372 61 navy
text 376 62.4 "regenerated" left size=7.2
text 376 53.4 "pulses" left size=7.2
dot 156 61
line 156 61 156 19 navy
arrow 156 19 192 19 navy
poly 192 7 280 7 280 31 192 31 thin fill=cream
text 236 16.4 "timing circuit" center size=7.2
arrow 236 31 236 45.6 navy
:::

1. **Equalization:** shapes the received pulses to correct the distortion of the line.
2. **Timing:** recovers a clock from the pulses, so that they are sampled where the S/N ratio is greatest.
3. **Decision making:** compares each sample with a threshold, decides between 1 and 0, and sends a new clean pulse.

## 4.7.2 Decoding, filtering and multiplexing

- **Regeneration:** the pulses are cleaned and reshaped once more.
- **Decoding:** the bits are grouped into code words, and each word gives a pulse whose amplitude is the sum of the weights of its bits (a quantized PAM signal). The expander follows.
- **Filtering:** a low-pass filter of cut-off W recovers the message.

**Multiplexing:** several PCM sources can be interleaved in time. As the number of sources grows, the time slot and pulses of each become shorter, so there is a limit to the number. The transmitter and receiver must be **synchronised**, usually by a framing bit or word in each frame.

### Example 11: Bit rate of a PCM system

**Question.** Find the bit rate of one voice channel sampled at 8 kHz with 8 bits, and of a 24-channel system with one framing bit per frame.

**Solution.**

One channel: 8000 × 8 = **64 kb/s**

24 channels: one frame has 24 × 8 + 1 = 193 bits and lasts 1/8000 s = 125 μs

Bit rate = 193 × 8000 = **1.544 Mb/s**, and each bit lasts 1/(1.544 × 10⁶) = 0.648 μs

This is the T1 carrier system.

:::fig One frame of the 24-channel PCM system
type: draw
size: 460 103
poly 40 61 60 61 60 85 40 85 thin fill=pink
text 50 70.4 "F" center size=7.2
poly 60 61 90 61 90 85 60 85 thin fill=cream
text 75 70.4 "1" center size=7.2
poly 90 61 120 61 120 85 90 85 thin fill=blue
text 105 70.4 "2" center size=7.2
poly 120 61 150 61 150 85 120 85 thin fill=cream
text 135 70.4 "3" center size=7.2
poly 150 61 180 61 180 85 150 85 thin fill=blue
text 165 70.4 "4" center size=7.2
poly 180 61 210 61 210 85 180 85 thin fill=cream
text 195 70.4 "5" center size=7.2
text 228 70.4 "…" center size=12
poly 240 61 270 61 270 85 240 85 thin fill=cream
text 255 70.4 "20" center size=7.2
poly 270 61 300 61 300 85 270 85 thin fill=blue
text 285 70.4 "21" center size=7.2
poly 300 61 330 61 330 85 300 85 thin fill=cream
text 315 70.4 "22" center size=7.2
poly 330 61 360 61 360 85 330 85 thin fill=blue
text 345 70.4 "23" center size=7.2
poly 360 61 390 61 390 85 360 85 thin fill=cream
text 375 70.4 "24" center size=7.2
dim 40 97 390 97 "193 bits in 125 μs"
poly 92.5 7 117.5 7 117.5 27 92.5 27 thin fill=white
text 105 14.4 "b1" center size=7.2
poly 117.5 7 142.5 7 142.5 27 117.5 27 thin fill=white
text 130 14.4 "b2" center size=7.2
poly 142.5 7 167.5 7 167.5 27 142.5 27 thin fill=white
text 155 14.4 "b3" center size=7.2
poly 167.5 7 192.5 7 192.5 27 167.5 27 thin fill=white
text 180 14.4 "b4" center size=7.2
poly 192.5 7 217.5 7 217.5 27 192.5 27 thin fill=white
text 205 14.4 "b5" center size=7.2
poly 217.5 7 242.5 7 242.5 27 217.5 27 thin fill=white
text 230 14.4 "b6" center size=7.2
poly 242.5 7 267.5 7 267.5 27 242.5 27 thin fill=white
text 255 14.4 "b7" center size=7.2
poly 267.5 7 292.5 7 292.5 27 267.5 27 thin fill=white
text 280 14.4 "b8" center size=7.2
line 90 61 92.5 27 hidden
line 120 61 292.5 27 hidden
text 304 14.4 "8 bits of one sample" left size=7.2
text 50 48.4 "framing bit" center size=6.4
:::

## 4.7.3 Bandwidth and noise of PCM

With f_{s} samples per second and R bits per sample, the **bit rate is R_{b} = Rf_{s}**. A channel of bandwidth B can carry at most 2B pulses per second. So

**B ≥ Rf_{s}/2 ≥ RW**

One extra bit raises the signal-to-quantization noise ratio by 6 dB, but the bandwidth only by W. So PCM exchanges bandwidth for noise performance very efficiently.

Two kinds of noise affect PCM:

- **Channel noise** causes wrong bits. Above a certain S/N ratio (the threshold) the errors become so rare that they can be neglected.
- **Quantization noise** is produced in the transmitter. It depends only on the number of levels, not on the length of the path.

:::note Example 12 (PCM of a video signal)
**Question.** A video signal of 4.2 MHz is sampled at a rate 20% above the Nyquist rate and is quantized into 512 levels. Find the bit rate and the minimum bandwidth.

**Solution.** f_{s} = 1.2 × 2 × 4.2 = **10.08 MHz**

512 = 2⁹, so R = 9 bits

R_{b} = 9 × 10.08 = **90.72 Mb/s**

Minimum bandwidth = 90.72/2 = **45.36 MHz**, about 11 times the bandwidth of the analog signal.
:::

:::note Example 13 (Compact disc)
**Question.** A compact disc uses 44 100 samples per second, 16 bits per sample and two channels. Find the bit rate, the storage for 60 minutes and the signal-to-quantization noise ratio for a full-scale sine wave.

**Solution.** R_{b} = 44 100 × 16 × 2 = **1.411 Mb/s**

Storage = 1.411 × 10⁶ × 3600/8 = **635 megabytes**

SNR = 1.8 + 6 × 16 = **about 98 dB**
:::

| Advantages of PCM | Disadvantages of PCM |
|---|---|
| Noise does not add up, because of regeneration | Large bandwidth |
| All sources have one common format and are easy to multiplex | Quantization noise cannot be removed |
| Data can be stored, encrypted and protected with codes | Synchronisation is needed |
| Exchanges bandwidth for S/N efficiently | More complex than analog systems |

# 4.8 Line Codes and Differential Encoding

A **line code** is the electrical form in which a binary sequence is sent over the channel. It decides the bandwidth, the dc content and how easily the clock can be recovered.

:::fig Line codes for the data 1 0 1 1 0 0 1 0
type: draw
size: 460 232.4
line 120 7 120 215 cons
line 154 7 154 215 cons
line 188 7 188 215 cons
line 222 7 222 215 cons
line 256 7 256 215 cons
line 290 7 290 215 cons
line 324 7 324 215 cons
line 358 7 358 215 cons
line 392 7 392 215 cons
text 137 220.4 "1" center bold size=8
text 171 220.4 "0" center bold size=8
text 205 220.4 "1" center bold size=8
text 239 220.4 "1" center bold size=8
text 273 220.4 "0" center bold size=8
text 307 220.4 "0" center bold size=8
text 341 220.4 "1" center bold size=8
text 375 220.4 "0" center bold size=8
text 112 220.4 "data" right bold size=7.4
arrow 120 191 402 191 thin
pline 120.0 205 137.0 205 137.0 205 154.0 205 154.0 191 171.0 191 171.0 191 188.0 191 188.0 205 205.0 205 205.0 205 222.0 205 222.0 205 239.0 205 239.0 205 256.0 205 256.0 191 273.0 191 273.0 191 290.0 191 290.0 191 307.0 191 307.0 191 324.0 191 324.0 205 341.0 205 341.0 205 358.0 205 358.0 191 375.0 191 375.0 191 392.0 191 navy thick
text 112 191.4 "unipolar NRZ" right size=7.2
arrow 120 151 402 151 thin
pline 120.0 162 137.0 162 137.0 162 154.0 162 154.0 140 171.0 140 171.0 140 188.0 140 188.0 162 205.0 162 205.0 162 222.0 162 222.0 162 239.0 162 239.0 162 256.0 162 256.0 140 273.0 140 273.0 140 290.0 140 290.0 140 307.0 140 307.0 140 324.0 140 324.0 162 341.0 162 341.0 162 358.0 162 358.0 140 375.0 140 375.0 140 392.0 140 navy thick
text 112 151.4 "polar NRZ" right size=7.2
arrow 120 109 402 109 thin
pline 120.0 123 137.0 123 137.0 109 154.0 109 154.0 109 171.0 109 171.0 109 188.0 109 188.0 123 205.0 123 205.0 109 222.0 109 222.0 123 239.0 123 239.0 109 256.0 109 256.0 109 273.0 109 273.0 109 290.0 109 290.0 109 307.0 109 307.0 109 324.0 109 324.0 123 341.0 123 341.0 109 358.0 109 358.0 109 375.0 109 375.0 109 392.0 109 navy thick
text 112 109.4 "unipolar RZ" right size=7.2
arrow 120 69 402 69 thin
pline 120.0 80 137.0 80 137.0 69 154.0 69 154.0 69 171.0 69 171.0 69 188.0 69 188.0 58 205.0 58 205.0 69 222.0 69 222.0 80 239.0 80 239.0 69 256.0 69 256.0 69 273.0 69 273.0 69 290.0 69 290.0 69 307.0 69 307.0 69 324.0 69 324.0 58 341.0 58 341.0 69 358.0 69 358.0 69 375.0 69 375.0 69 392.0 69 navy thick
text 112 69.4 "bipolar RZ (AMI)" right size=7.2
arrow 120 25 402 25 thin
pline 120.0 36 137.0 36 137.0 14 154.0 14 154.0 14 171.0 14 171.0 36 188.0 36 188.0 36 205.0 36 205.0 14 222.0 14 222.0 36 239.0 36 239.0 14 256.0 14 256.0 14 273.0 14 273.0 36 290.0 36 290.0 14 307.0 14 307.0 36 324.0 36 324.0 36 341.0 36 341.0 14 358.0 14 358.0 14 375.0 14 375.0 36 392.0 36 navy thick
text 112 25.4 "Manchester" right size=7.2
:::

| Line code | Symbol 1 | Symbol 0 | Remarks |
|---|---|---|---|
| Unipolar NRZ (on–off) | +A for the whole bit | 0 | Simple; has a dc component that wastes power |
| Polar NRZ | +A | −A | Easy to generate; large power near zero frequency |
| Unipolar RZ | +A for half the bit, then 0 | 0 | Has a spectral line at 1/T_{b} that helps to recover the clock; needs 3 dB more power than polar RZ for the same error rate |
| Bipolar RZ (AMI) | +A and −A alternately, for half the bit | 0 | No dc component; low power at low frequencies; an error can be noticed when the alternation is broken |
| Split-phase (Manchester) | +A in the first half, −A in the second | −A in the first half, +A in the second | No dc component for any data; always has a transition in the middle; needs about twice the bandwidth |

**Requirements of a good line code**

- small bandwidth and no dc component
- enough transitions for clock recovery, even in long runs of 1s or 0s
- some error-detecting ability and good noise immunity

**Differential encoding**

The information is put in the **transitions** of the signal, not in its level. The rule is:

- a **0** in the input is shown by a **change** of level;
- a **1** in the input is shown by **no change**.

One reference bit is needed at the start.

| Input b_{k} | – | 1 | 0 | 1 | 1 | 0 | 0 | 1 | 0 |
|---|---|---|---|---|---|---|---|---|---|
| Encoded d_{k} | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 0 | 1 |

**Decoding:** the receiver compares two neighbouring bits. If they are the same, the input was 1; if they are different, it was 0. From 1 1 0 0 0 1 0 0 1 we get 1 0 1 1 0 0 1 0, the original data.

**Advantage:** if the whole signal is inverted in the channel, the transitions do not change. So the data is still decoded correctly.

:::fig Differential encoding of 1 0 1 1 0 0 1 0 with reference bit 1
type: draw
size: 460 110.4
line 120 7 120 95 cons
line 150 7 150 95 cons
line 180 7 180 95 cons
line 210 7 210 95 cons
line 240 7 240 95 cons
line 270 7 270 95 cons
line 300 7 300 95 cons
line 330 7 330 95 cons
line 360 7 360 95 cons
line 390 7 390 95 cons
text 165 98.4 "1" center bold size=7.6
text 195 98.4 "0" center bold size=7.6
text 225 98.4 "1" center bold size=7.6
text 255 98.4 "1" center bold size=7.6
text 285 98.4 "0" center bold size=7.6
text 315 98.4 "0" center bold size=7.6
text 345 98.4 "1" center bold size=7.6
text 375 98.4 "0" center bold size=7.6
text 135 98.4 "ref." center size=6.8
pline 150.0 84 180.0 84 180.0 58 210.0 58 210.0 84 240.0 84 240.0 84 270.0 84 270.0 58 300.0 58 300.0 58 330.0 58 330.0 84 360.0 84 360.0 58 390.0 58 navy thick
line 150 71 390 71 cons
text 112 68.4 "input" right bold size=7.2
pline 120.0 36 150.0 36 150.0 36 180.0 36 180.0 10 210.0 10 210.0 10 240.0 10 240.0 10 270.0 10 270.0 36 300.0 36 300.0 10 330.0 10 330.0 10 360.0 10 360.0 36 390.0 36 navy thick
line 120 23 390 23 cons
text 112 20.4 "encoded" right bold size=7.2
circle 180 23 2.6 fill=pink
circle 270 23 2.6 fill=pink
circle 300 23 2.6 fill=pink
circle 360 23 2.6 fill=pink
:::

:::note Example 14 (Differential encoding and an inverted channel)
**Question.** Encode the data 0 1 1 0 1 0 0 1 with the reference bit 1. Show that the data is recovered correctly even if the channel inverts every bit.

**Solution.** A 0 changes the level and a 1 keeps it.

| Input | – | 0 | 1 | 1 | 0 | 1 | 0 | 0 | 1 |
|---|---|---|---|---|---|---|---|---|---|
| Encoded | 1 | 0 | 0 | 0 | 1 | 1 | 0 | 1 | 1 |
| Inverted in the channel | 0 | 1 | 1 | 1 | 0 | 0 | 1 | 0 | 0 |
| Decoded | – | 0 | 1 | 1 | 0 | 1 | 0 | 0 | 1 |

Each decoded bit is 1 if the received bit is the same as the one before it, and 0 if it is different. The result is the **original data**.
:::

:::note Common mistakes in this module
- Taking the Nyquist rate as W. It is 2W, where W is the highest frequency.
- Reading 1200π as the frequency. Divide by 2π: it is 600 Hz.
- Putting the anti-aliasing filter after the sampler. It must come before it.
- Forgetting the synchronising pulse when the time slots of a TDM frame are counted.
- Saying that the width of a PPM pulse changes. Width and amplitude are constant; only the position changes.
- Writing L = 2R. The correct relation is L = 2^{R}.
- Using the peak value and not the full range 2m_{max} in Δ = 2m_{max}/L.
- Saying that regeneration removes quantization noise. It removes only the channel noise and distortion.
- Drawing bipolar RZ with every 1 positive. The 1s must alternate between +A and −A.
:::

# 4.9 Practice (with answers)

:::panel
1. Find the Nyquist rate of 4 cos 500πt + 2 sin 900πt. **Answer:** 900 samples per second
2. A 900 Hz tone is sampled at 1500 samples per second. Which frequency appears after a 750 Hz low-pass filter? **Answer:** 600 Hz
3. Twelve voice signals are sampled at 10 kHz and multiplexed by PAM. Find the time slot and the minimum bandwidth. **Answer:** 8.33 μs and 60 kHz
4. A PPM system has T_{s} = 125 μs and k_{p} = 12.5 μs/V. Find the largest message peak. **Answer:** 5 V
5. An 8-bit quantizer covers −4 V to +4 V. Find the step size and the noise power. **Answer:** 31.25 mV and 8.14 × 10^{−5} V²
6. Find the signal-to-quantization noise ratio of a sine wave with 10 bits. **Answer:** 61.8 dB
7. How many bits are needed for at least 55 dB with a sine wave? **Answer:** 9
8. A signal of 15 kHz is sampled at 32 kHz with 12 bits. Find the bit rate. **Answer:** 384 kb/s
9. A European 32-channel system has 8 bits per channel and 8000 frames per second. Find the bit rate. **Answer:** 2.048 Mb/s
10. Encode 1 1 0 0 1 0 differentially with the reference bit 0. **Answer:** 0 | 0 0 1 0 0 1
:::

# Quick Revision

:::panel
- Three steps: sampling (time), quantization (amplitude), encoding (bits).
- Sampling theorem: f_{s} ≥ 2W. Nyquist rate 2W, Nyquist interval 1/(2W).
- Spectrum: G_{δ}(f) = f_{s} Σ G(f − mf_{s}). Recovery: g(t) = Σ g(n/2W) sinc(2Wt − n).
- Aliasing: a tone f above f_{s}/2 appears as f_{s} − f. Use an anti-aliasing filter before sampling.
- Flat-top PAM: S(f) = f_{s} Σ M(f − kf_{s})H(f). Aperture effect: factor sinc(fT); equalizer 1/[T sinc(fT)].
- TDM: samples are interleaved in time; synchronisation is needed; minimum bandwidth = half the pulse rate.
- PPM: sample and hold + sawtooth → comparator (PDM) → monostable (PPM). Detection: PPM → PDM → PAM → filter.
- Quantization: Δ = 2m_{max}/L, L = 2^{R}, noise Δ²/12. Sine wave: SNR = 1.8 + 6R dB.
- PCM: bit rate Rf_{s}, minimum bandwidth Rf_{s}/2. One voice channel: 64 kb/s. T1: 1.544 Mb/s.
- Regenerative repeater: equalization, timing, decision making.
- Line codes: unipolar NRZ, polar NRZ, unipolar RZ, bipolar RZ, Manchester.
- Differential encoding: 0 = change, 1 = no change; not affected by inversion.
:::

# 4.10 Important Exam Questions

:::panel
1. Why are analog sources digitized? State and prove the sampling theorem for a band-limited signal.
2. What is aliasing? How is it prevented? Explain with spectra.
3. Explain the generation of flat-top PAM and derive its spectrum. What is the aperture effect?
4. With a neat block diagram, explain a PAM time-division multiplexing system.
5. Explain the generation and the detection of PPM waves with waveforms.
6. Explain midtread and midrise quantizers. Derive the signal-to-quantization noise ratio of a uniform quantizer.
7. With a block diagram, explain the elements of a PCM system.
8. Explain the regenerative repeater and its three functions.
9. Explain companding with the μ-law and the A-law.
10. Draw the unipolar NRZ, polar NRZ, unipolar RZ, bipolar RZ and Manchester waveforms for a given bit sequence.
11. Explain differential encoding and decoding with an example.
:::

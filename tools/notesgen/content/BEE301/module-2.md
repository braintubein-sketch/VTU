---
code: BEE301
subject: Engineering Mathematics for EEE
scheme: VTU 2022 Scheme
module: 2
title: Curve Fitting, Correlation and Regression
syllabus: Principles of least squares, curve fitting by the method of least squares in the form y = a + bx, y = a + bx + cx², and y = ax^{b}. Correlation, coefficient of correlation, lines of regression, angle between regression lines, standard error of estimate, rank correlation. Self-study: fitting of curves in the form y = ae^{bx}. (Texts: B. S. Grewal, Higher Engineering Mathematics; E. Kreyszig, Advanced Engineering Mathematics)
---

# 2.1 Curve Fitting and the Principle of Least Squares

An experiment gives pairs of values (x_{1}, y_{1}), (x_{2}, y_{2}), ..., (x_{n}, y_{n}). **Curve fitting** is the process of finding the equation of a curve that represents these values as closely as possible. The equation is then used to estimate y for other values of x.

Because of errors of measurement the points do not lie exactly on a simple curve. Let y = f(x) be the curve. At x = x_{i} the observed value is y_{i} and the value given by the curve is f(x_{i}). The difference **e_{i} = y_{i} − f(x_{i})** is the **residual** (error).

**Principle of least squares:** the curve of best fit is the one for which the sum of the squares of the residuals

**S = Σ e_{i}^{2} = Σ [y_{i} − f(x_{i})]^{2}**

is the least. The squares are used because the residuals themselves may be positive and negative and would cancel each other.

:::fig The line of best fit makes the sum of the squares of the residuals least
type: draw
size: 460 109
arrow 100 18.6 420 18.6 navy
arrow 110 10.6 110 102.6 navy
text 418 7 "x" right size=7.2
text 115 97 "y" left size=7.2
line 128 40.8 407 89 red
line 155 52.9 155 45.5 gold
circle 155 52.9 2.4 thin fill=blue
line 200 38.9 200 53.2 gold
circle 200 38.9 2.4 thin fill=blue
line 245 70.4 245 61 gold
circle 245 70.4 2.4 thin fill=blue
line 290 57.8 290 68.8 gold
circle 290 57.8 2.4 thin fill=blue
line 335 90.7 335 76.6 gold
circle 335 90.7 2.4 thin fill=blue
line 380 78.8 380 84.4 gold
circle 380 78.8 2.4 thin fill=blue
text 251 72.8 "given point" left size=6.8
text 295 60.1 "residual" left size=6.8
text 411 86.4 "line of best fit" left size=6.8
:::

## 2.1.1 Fitting a straight line y = a + bx

S = Σ(y − a − bx)^{2} depends on a and b. For a minimum

∂S/∂a = −2 Σ(y − a − bx) = 0   and   ∂S/∂b = −2 Σ x(y − a − bx) = 0

These give the two **normal equations**

**Σy = na + bΣx**

**Σxy = aΣx + bΣx^{2}**

**To remember them:** sum up the equation y = a + bx. Then multiply it by x and sum up again.

### Example 1: Straight line

**Question.** Fit a straight line y = a + bx to the points (1, 3), (2, 5), (3, 6), (4, 9), (5, 12), and estimate y when x = 6.

**Solution.**

| x | y | xy | x^{2} |
|---|---|---|---|
| 1 | 3 | 3 | 1 |
| 2 | 5 | 10 | 4 |
| 3 | 6 | 18 | 9 |
| 4 | 9 | 36 | 16 |
| 5 | 12 | 60 | 25 |
| **15** | **35** | **127** | **55** |

Here n = 5. The normal equations are

5a + 15b = 35   and   15a + 55b = 127

Multiply the first by 3: 15a + 45b = 105. Subtract from the second: 10b = 22, so **b = 2.2**

5a = 35 − 33 = 2, so **a = 0.4**

**The line of best fit is y = 0.4 + 2.2x**

When x = 6, y = 0.4 + 13.2 = **13.6**

**Large values of x.** If x increases in equal steps h, put **X = (x − middle value)/h**. For an odd number of points ΣX = 0, and the equations become very simple: a = Σy/n and b = ΣXy/ΣX^{2}.

:::note Example 2 (change of origin)
The sales of a company in lakh rupees for the years 2018 to 2022 were 12, 15, 17, 22, 24. Fit a straight line and estimate the sales of 2025.
Put X = x − 2020, so X = −2, −1, 0, 1, 2. ΣX = 0 and ΣX^{2} = 10.
Σy = 90 and ΣXy = −24 − 15 + 0 + 22 + 48 = 31.
a = 90/5 = 18 and b = 31/10 = 3.1.
**y = 18 + 3.1(x − 2020)**
For 2025: y = 18 + 3.1 × 5 = **33.5 lakh rupees**.
:::

## 2.1.2 Fitting a parabola y = a + bx + cx²

Now S = Σ(y − a − bx − cx^{2})^{2}, and ∂S/∂a = ∂S/∂b = ∂S/∂c = 0 give three normal equations:

**Σy = na + bΣx + cΣx^{2}**

**Σxy = aΣx + bΣx^{2} + cΣx^{3}**

**Σx^{2}y = aΣx^{2} + bΣx^{3} + cΣx^{4}**

### Example 3: Parabola

**Question.** Fit a second-degree parabola y = a + bx + cx^{2} to the points (0, 2), (1, 3), (2, 7), (3, 12), (4, 20) by the method of least squares.

**Solution.**

| x | y | x^{2} | x^{3} | x^{4} | xy | x^{2}y |
|---|---|---|---|---|---|---|
| 0 | 2 | 0 | 0 | 0 | 0 | 0 |
| 1 | 3 | 1 | 1 | 1 | 3 | 3 |
| 2 | 7 | 4 | 8 | 16 | 14 | 28 |
| 3 | 12 | 9 | 27 | 81 | 36 | 108 |
| 4 | 20 | 16 | 64 | 256 | 80 | 320 |
| **10** | **44** | **30** | **100** | **354** | **133** | **459** |

With n = 5 the equations are

5a + 10b + 30c = 44   ... (1)

10a + 30b + 100c = 133   ... (2)

30a + 100b + 354c = 459   ... (3)

(2) − 2 × (1): 10b + 40c = 45   ... (4)

(3) − 6 × (1): 40b + 174c = 195   ... (5)

(5) − 4 × (4): 14c = 15, so **c = 1.0714**

From (4): b = (45 − 42.857)/10 = **0.2143**

From (1): a = (44 − 2.143 − 32.143)/5 = **1.9429**

**y = 1.943 + 0.214x + 1.071x^{2}**

**Check:** at x = 4, y = 1.943 + 0.857 + 17.143 = 19.94, close to the given value 20.

:::fig The parabola of best fit and the given points
type: draw
size: 460 108
arrow 100 19.6 400 19.6 navy
arrow 110 11.6 110 101.6 navy
text 398 8 "x" right size=7.2
text 115 96 "y" left size=7.2
pline 110.0 26.6 112.1 26.6 114.3 26.7 116.4 26.7 118.6 26.8 120.7 26.8 122.9 26.9 125.0 27 127.2 27.1 129.3 27.2 131.4 27.3 133.6 27.4 135.7 27.6 137.9 27.7 140.0 27.9 142.2 28 144.3 28.2 146.5 28.4 148.6 28.6 150.7 28.8 152.9 29 155.0 29.2 157.2 29.4 159.3 29.6 161.5 29.9 163.6 30.1 165.7 30.4 167.9 30.7 170.0 31 172.2 31.2 174.3 31.5 176.5 31.9 178.6 32.2 180.8 32.5 182.9 32.8 185.0 33.2 187.2 33.5 189.3 33.9 191.5 34.3 193.6 34.6 195.8 35 197.9 35.4 200.1 35.8 202.2 36.3 204.3 36.7 206.5 37.1 208.6 37.6 210.8 38 212.9 38.5 215.1 39 217.2 39.5 219.4 39.9 221.5 40.4 223.6 41 225.8 41.5 227.9 42 230.1 42.5 232.2 43.1 234.4 43.7 236.5 44.2 238.7 44.8 240.8 45.4 242.9 46 245.1 46.6 247.2 47.2 249.4 47.8 251.5 48.4 253.7 49.1 255.8 49.7 257.9 50.4 260.1 51.1 262.2 51.7 264.4 52.4 266.5 53.1 268.7 53.8 270.8 54.5 273.0 55.3 275.1 56 277.2 56.7 279.4 57.5 281.5 58.2 283.7 59 285.8 59.8 288.0 60.6 290.1 61.4 292.3 62.2 294.4 63 296.5 63.8 298.7 64.6 300.8 65.5 303.0 66.3 305.1 67.2 307.3 68.1 309.4 69 311.6 69.8 313.7 70.7 315.8 71.7 318.0 72.6 320.1 73.5 322.3 74.4 324.4 75.4 326.6 76.3 328.7 77.3 330.8 78.3 333.0 79.2 335.1 80.2 337.3 81.2 339.4 82.2 341.6 83.3 343.7 84.3 345.9 85.3 348.0 86.4 350.1 87.4 352.3 88.5 354.4 89.6 356.6 90.6 358.7 91.7 360.9 92.8 363.0 93.9 365.2 95.1 367.3 96.2 red
circle 110 26.8 2.4 thin fill=blue
text 110 7 "0" center size=6.6
circle 172 30.4 2.4 thin fill=blue
text 172 7 "1" center size=6.6
circle 234 44.8 2.4 thin fill=blue
text 234 7 "2" center size=6.6
circle 296 62.8 2.4 thin fill=blue
text 296 7 "3" center size=6.6
circle 358 91.6 2.4 thin fill=blue
text 358 7 "4" center size=6.6
text 140 81 "y = 1.943 + 0.214x + 1.071x²" left size=7
:::

:::note Example 4 (parabola with a change of origin)
Fit a parabola to x = 20, 25, 30, 35, 40 and y = 11, 13, 16, 20, 26.
Put X = (x − 30)/5, so X = −2, −1, 0, 1, 2. Then ΣX = ΣX^{3} = 0, ΣX^{2} = 10, ΣX^{4} = 34.
Σy = 86, ΣXy = −22 − 13 + 20 + 52 = 37, ΣX^{2}y = 44 + 13 + 20 + 104 = 181.
Normal equations: 5a + 10c = 86, 10b = 37, 10a + 34c = 181.
b = 3.7. Second − 2 × first gives 14c = 9, so c = 0.643. a = (86 − 6.43)/5 = 15.914.
**y = 15.914 + 3.7X + 0.643X^{2}, with X = (x − 30)/5**
Check at x = 40: 15.914 + 7.4 + 2.571 = 25.9, close to 26.
:::

## 2.1.3 Fitting the power curve y = ax^{b}

Take logarithms: log y = log a + b log x. With Y = log y, X = log x and A = log a this is the straight line **Y = A + bX**. Solve the normal equations for A and b, and then find a = antilog A. Logarithms to the base 10 or to the base e can be used, but the same base must be used throughout.

### Example 5: Power curve (natural logarithms)

**Question.** Fit a curve of the form y = ax^{b} to the data below by the method of least squares.

| x | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|
| y | 1.5 | 4.2 | 7.9 | 11.8 | 16.6 |

**Solution.**

Take natural logarithms on both sides of y = ax^{b}:

log y = log a + b log x

Put **Y = log y, X = log x and A = log a**. The curve becomes the straight line **Y = A + bX**, with the normal equations

ΣY = nA + bΣX   and   ΣXY = AΣX + bΣX^{2}

| x | y | X = log x | Y = log y | XY | X^{2} |
|---|---|---|---|---|---|
| 1 | 1.5 | 0 | 0.4055 | 0 | 0 |
| 2 | 4.2 | 0.6931 | 1.4351 | 0.9947 | 0.4805 |
| 3 | 7.9 | 1.0986 | 2.0669 | 2.2707 | 1.2069 |
| 4 | 11.8 | 1.3863 | 2.4681 | 3.4215 | 1.9218 |
| 5 | 16.6 | 1.6094 | 2.8094 | 4.5216 | 2.5903 |
| **Sum** | | **4.7875** | **9.1849** | **11.2085** | **6.1995** |

The normal equations are

5A + 4.7875b = 9.1849   and   4.7875A + 6.1995b = 11.2085

b = (nΣXY − ΣXΣY)/(nΣX^{2} − (ΣX)^{2}) = (56.0425 − 43.9727)/(30.9975 − 22.9202) = 12.0698/8.0773 = **1.494**

A = (9.1849 − 4.7875 × 1.494)/5 = (9.1849 − 7.1525)/5 = 0.4065

a = e^{A} = e^{0.4065} = **1.50**

**The curve of best fit is y = 1.50 x^{1.494}**

**Check:** at x = 4, y = 1.50 × 4^{1.494} = 1.50 × 7.93 = 11.9, close to 11.8.

### Example 6: Power curve with common logarithms

**Question.** The current I (mA) through a varistor at the voltage V (volt) is given below. Fit a curve I = aV^{b}.

| V | 2 | 4 | 6 | 8 |
|---|---|---|---|---|
| I | 3.1 | 17 | 47 | 96 |

**Solution.** log_{10} I = log_{10} a + b log_{10} V. Put X = log_{10} V, Y = log_{10} I, A = log_{10} a.

| V | I | X | Y | XY | X^{2} |
|---|---|---|---|---|---|
| 2 | 3.1 | 0.3010 | 0.4914 | 0.1479 | 0.0906 |
| 4 | 17 | 0.6021 | 1.2304 | 0.7408 | 0.3625 |
| 6 | 47 | 0.7782 | 1.6721 | 1.3011 | 0.6055 |
| 8 | 96 | 0.9031 | 1.9823 | 1.7902 | 0.8156 |
| **Sum** | | **2.5843** | **5.3762** | **3.9800** | **1.8742** |

b = (nΣXY − ΣXΣY)/(nΣX^{2} − (ΣX)^{2}) = (15.9200 − 13.8937)/(7.4968 − 6.6786) = 2.0263/0.8182 = **2.477**

A = (ΣY − bΣX)/n = (5.3762 − 6.4013)/4 = −0.2563, so a = 10^{−0.2563} = **0.554**

**I = 0.554 V^{2.477}**

**Check:** at V = 6, I = 0.554 × 84.6 = 46.9, close to 47.

## 2.1.4 Fitting the exponential curve y = ae^{bx}

This is a self-study topic of the syllabus. Take natural logarithms: ln y = ln a + bx. With **Y = ln y** and **A = ln a** this is the straight line **Y = A + bx**. Its normal equations are

**ΣY = nA + bΣx   and   ΣxY = AΣx + bΣx^{2}**

Then a = e^{A}. Here x itself is used, not log x.

### Example 7: Discharge of a capacitor

**Question.** A capacitor discharges through a resistor. The voltage v at the time t is given. Fit a curve v = ae^{bt}. Find the time constant of the circuit, and estimate the voltage at t = 5 ms.

| t (ms) | 0 | 1 | 2 | 3 | 4 |
|---|---|---|---|---|---|
| v (volt) | 10.1 | 6.0 | 3.7 | 2.2 | 1.4 |

**Solution.** Y = ln v.

| t | v | Y = ln v | tY | t^{2} |
|---|---|---|---|---|
| 0 | 10.1 | 2.3125 | 0 | 0 |
| 1 | 6.0 | 1.7918 | 1.7918 | 1 |
| 2 | 3.7 | 1.3083 | 2.6166 | 4 |
| 3 | 2.2 | 0.7885 | 2.3655 | 9 |
| 4 | 1.4 | 0.3365 | 1.3460 | 16 |
| **10** | | **6.5376** | **8.1199** | **30** |

b = (5 × 8.1199 − 10 × 6.5376)/(5 × 30 − 10^{2}) = −24.7765/50 = **−0.4955**

A = (6.5376 + 0.4955 × 10)/5 = 2.2985, so a = e^{2.2985} = **9.96**

**v = 9.96 e^{−0.4955t}**

The theory says v = V_{0}e^{−t/RC}, so 1/RC = 0.4955 and the **time constant RC = 2.02 ms**.

At t = 5 ms: v = 9.96 e^{−2.4775} = 9.96 × 0.0840 = **0.84 V**

:::fig The fitted discharge curve and the time constant
type: draw
size: 460 122
arrow 100 19.6 410 19.6 navy
arrow 110 15.6 110 115.6 navy
text 408 8 "t (ms)" right size=7.2
text 115 110 "v (volt)" left size=7.2
pline 110.0 101.3 112.2 99.4 114.5 97.6 116.7 95.8 119.0 94.1 121.2 92.4 123.4 90.7 125.7 89.1 127.9 87.5 130.2 85.9 132.4 84.4 134.6 82.9 136.9 81.5 139.1 80.1 141.4 78.7 143.6 77.3 145.8 76 148.1 74.7 150.3 73.5 152.6 72.2 154.8 71 157.0 69.9 159.3 68.7 161.5 67.6 163.8 66.5 166.0 65.4 168.2 64.4 170.5 63.3 172.7 62.3 175.0 61.4 177.2 60.4 179.4 59.5 181.7 58.6 183.9 57.7 186.2 56.8 188.4 56 190.6 55.1 192.9 54.3 195.1 53.5 197.4 52.7 199.6 52 201.8 51.2 204.1 50.5 206.3 49.8 208.6 49.1 210.8 48.5 213.0 47.8 215.3 47.1 217.5 46.5 219.8 45.9 222.0 45.3 224.2 44.7 226.5 44.1 228.7 43.6 231.0 43 233.2 42.5 235.4 42 237.7 41.5 239.9 41 242.2 40.5 244.4 40 246.6 39.5 248.9 39.1 251.1 38.6 253.4 38.2 255.6 37.8 257.8 37.4 260.1 36.9 262.3 36.6 264.6 36.2 266.8 35.8 269.0 35.4 271.3 35.1 273.5 34.7 275.8 34.4 278.0 34 280.2 33.7 282.5 33.4 284.7 33.1 287.0 32.7 289.2 32.4 291.4 32.2 293.7 31.9 295.9 31.6 298.2 31.3 300.4 31 302.6 30.8 304.9 30.5 307.1 30.3 309.4 30 311.6 29.8 313.8 29.6 316.1 29.3 318.3 29.1 320.6 28.9 322.8 28.7 325.0 28.5 327.3 28.3 329.5 28.1 331.8 27.9 334.0 27.7 336.2 27.5 338.5 27.3 340.7 27.1 343.0 27 345.2 26.8 347.4 26.6 349.7 26.5 351.9 26.3 354.2 26.2 356.4 26 358.6 25.9 360.9 25.7 363.1 25.6 365.4 25.5 367.6 25.3 369.8 25.2 372.1 25.1 374.3 24.9 376.6 24.8 378.8 24.7 red
circle 110 102.4 2.4 thin fill=blue
text 110 7 "0" center size=6.6
circle 158 68.8 2.4 thin fill=blue
text 158 7 "1" center size=6.6
circle 206 49.9 2.4 thin fill=blue
text 206 7 "2" center size=6.6
circle 254 37.6 2.4 thin fill=blue
text 254 7 "3" center size=6.6
circle 302 31.1 2.4 thin fill=blue
text 302 7 "4" center size=6.6
line 110 49.6 206.9 49.6 hidden
line 206.9 49.6 206.9 19.6 dash
text 211.9 52 "36.8% after one time constant" left size=7
text 350 7 "5" center size=6.6
circle 350 26.5 2.6 thin fill=pink
text 350 32.9 "0.84 V" center bold size=7
:::

| Curve | Put | Straight line | At the end |
|---|---|---|---|
| y = ax^{b} | Y = log y, X = log x | Y = A + bX | a = antilog A |
| y = ae^{bx} | Y = ln y | Y = A + bx | a = e^{A} |

# 2.2 Correlation

If a change in one variable goes together with a change in another variable, the two variables are **correlated**. Example: the height and the weight of students.

- **Positive correlation:** both increase together (temperature and sale of cold drinks).
- **Negative correlation:** one increases while the other decreases (speed and travel time).
- **No correlation:** the variables are not connected (height and marks).

A picture with the points (x, y) is a **scatter diagram**.

:::fig Scatter diagrams
type: draw
size: 460 108
arrow 18 29.6 140 29.6 navy
arrow 24 23.6 24 101.6 navy
text 138 18 "x" right size=7.2
text 29 96 "y" left size=7.2
circle 54.4 58.6 1.8 thin fill=blue
circle 45.7 50.6 1.8 thin fill=blue
circle 42.2 42.2 1.8 thin fill=blue
circle 121.1 80.8 1.8 thin fill=blue
circle 90.3 69.1 1.8 thin fill=blue
circle 74 61.5 1.8 thin fill=blue
circle 51.4 55.2 1.8 thin fill=blue
circle 42.5 42.1 1.8 thin fill=blue
circle 36.5 39.6 1.8 thin fill=blue
circle 70 65.5 1.8 thin fill=blue
circle 67.6 52.8 1.8 thin fill=blue
circle 57.1 60.4 1.8 thin fill=blue
circle 40.3 46.6 1.8 thin fill=blue
circle 67.4 60.7 1.8 thin fill=blue
circle 64 59.5 1.8 thin fill=blue
circle 77.8 65.7 1.8 thin fill=blue
circle 112.7 82 1.8 thin fill=blue
text 78 7 "positive correlation" center bold size=7
arrow 168 29.6 290 29.6 navy
arrow 174 23.6 174 101.6 navy
text 288 18 "x" right size=7.2
text 179 96 "y" left size=7.2
circle 197.1 72.6 1.8 thin fill=blue
circle 266.5 44.3 1.8 thin fill=blue
circle 201.5 83.2 1.8 thin fill=blue
circle 234.8 63.6 1.8 thin fill=blue
circle 260.9 44.2 1.8 thin fill=blue
circle 215.6 75.2 1.8 thin fill=blue
circle 196.5 83.1 1.8 thin fill=blue
circle 193.2 83.6 1.8 thin fill=blue
circle 245.5 61.5 1.8 thin fill=blue
circle 257.7 48.9 1.8 thin fill=blue
circle 201.9 71.5 1.8 thin fill=blue
circle 230.5 62.5 1.8 thin fill=blue
circle 191 87.8 1.8 thin fill=blue
circle 228.6 66.2 1.8 thin fill=blue
circle 203.8 71.9 1.8 thin fill=blue
circle 185.8 82.2 1.8 thin fill=blue
circle 207.9 72.5 1.8 thin fill=blue
text 228 7 "negative correlation" center bold size=7
arrow 318 29.6 440 29.6 navy
arrow 324 23.6 324 101.6 navy
text 438 18 "x" right size=7.2
text 329 96 "y" left size=7.2
circle 367.4 80.4 1.8 thin fill=blue
circle 411.8 47.2 1.8 thin fill=blue
circle 369 46.8 1.8 thin fill=blue
circle 392.1 87.5 1.8 thin fill=blue
circle 352.2 77 1.8 thin fill=blue
circle 360.7 39.1 1.8 thin fill=blue
circle 400.8 55.6 1.8 thin fill=blue
circle 349.5 60.4 1.8 thin fill=blue
circle 354.8 59.1 1.8 thin fill=blue
circle 373.3 59.5 1.8 thin fill=blue
circle 385.6 53 1.8 thin fill=blue
circle 343 42.7 1.8 thin fill=blue
circle 344 64.7 1.8 thin fill=blue
circle 365.9 79.1 1.8 thin fill=blue
circle 378.4 74.1 1.8 thin fill=blue
circle 419.5 41.6 1.8 thin fill=blue
circle 336.3 45.5 1.8 thin fill=blue
text 378 7 "no correlation" center bold size=7
:::

## 2.2.1 Karl Pearson's coefficient of correlation

Let x̄ and ȳ be the means, σ_{x} and σ_{y} the standard deviations, X = x − x̄ and Y = y − ȳ. Then

**r = Σ(x − x̄)(y − ȳ)/(n σ_{x}σ_{y}) = ΣXY/√(ΣX^{2} ΣY^{2})**

where σ_{x}^{2} = ΣX^{2}/n = Σx^{2}/n − x̄^{2}, and in the same way for y.

**Direct formula**, without finding the means:

**r = [nΣxy − Σx Σy]/√{[nΣx^{2} − (Σx)^{2}][nΣy^{2} − (Σy)^{2}]}**

**Formula with the variance of the difference:** if z = x − y, then

**r = (σ_{x}^{2} + σ_{y}^{2} − σ_{x−y}^{2})/(2σ_{x}σ_{y})**

**Proof:** z − z̄ = X − Y. So σ_{z}^{2} = Σ(X − Y)^{2}/n = ΣX^{2}/n + ΣY^{2}/n − 2ΣXY/n = σ_{x}^{2} + σ_{y}^{2} − 2rσ_{x}σ_{y}. Solve for r.

## 2.2.2 Properties of r

- **r lies between −1 and +1.**
- r = +1: perfect positive correlation. r = −1: perfect negative correlation. r = 0: no linear correlation.
- r has no unit. It does not change if the origin or the scale (by a positive factor) of x or y is changed.
- r measures only a **linear** relation. A large r does not prove that one variable causes the other.

**Proof that r lies between −1 and 1:** the sum Σ(X/σ_{x} ± Y/σ_{y})^{2} cannot be negative. Expand it: ΣX^{2}/σ_{x}^{2} + ΣY^{2}/σ_{y}^{2} ± 2ΣXY/(σ_{x}σ_{y}) = n + n ± 2nr = 2n(1 ± r). So 1 + r ≥ 0 and 1 − r ≥ 0, that is **−1 ≤ r ≤ 1**.

:::note Example 8 (from given sums)
For 10 pairs, Σx = 60, Σy = 50, Σxy = 330, Σx^{2} = 400 and Σy^{2} = 290. Find r.
nΣxy − ΣxΣy = 3300 − 3000 = 300.
nΣx^{2} − (Σx)^{2} = 4000 − 3600 = 400, and nΣy^{2} − (Σy)^{2} = 2900 − 2500 = 400.
**r = 300/√(400 × 400) = 0.75**
:::

# 2.3 Regression

**Regression** is the average relation between two variables. The **line of regression of y on x** is the line of best fit that is used to estimate y from x. The **line of regression of x on y** is used to estimate x from y.

## 2.3.1 Equations of the lines of regression

Let y = a + bx be the line of best fit. The first normal equation divided by n is ȳ = a + bx̄. So **the line passes through (x̄, ȳ)**. With the origin at this point the line is Y = bX, and the second normal equation gives ΣXY = bΣX^{2}. So

b = ΣXY/ΣX^{2} = (n r σ_{x}σ_{y})/(nσ_{x}^{2}) = r σ_{y}/σ_{x}

| Line | Equation | Regression coefficient |
|---|---|---|
| **y on x** | y − ȳ = b_{yx}(x − x̄) | b_{yx} = r σ_{y}/σ_{x} = ΣXY/ΣX^{2} |
| **x on y** | x − x̄ = b_{xy}(y − ȳ) | b_{xy} = r σ_{x}/σ_{y} = ΣXY/ΣY^{2} |

**Properties of the regression coefficients**

- b_{yx} × b_{xy} = r^{2}, so **r = ±√(b_{yx} b_{xy})**. The sign is the common sign of the two coefficients.
- Both coefficients have the same sign, and this is also the sign of r.
- The product is never more than 1. If one coefficient is greater than 1, the other must be less than 1.
- The two lines cross at the point (x̄, ȳ).

### Example 9: Correlation and lines of regression

**Question.** Find the coefficient of correlation and the two lines of regression for the points (2, 5), (4, 7), (6, 9), (8, 8), (10, 11). Estimate y when x = 7.

**Solution.**

x̄ = 30/5 = 6 and ȳ = 40/5 = 8. Let X = x − x̄ and Y = y − ȳ.

| x | y | X | Y | X^{2} | Y^{2} | XY |
|---|---|---|---|---|---|---|
| 2 | 5 | −4 | −3 | 16 | 9 | 12 |
| 4 | 7 | −2 | −1 | 4 | 1 | 2 |
| 6 | 9 | 0 | 1 | 0 | 1 | 0 |
| 8 | 8 | 2 | 0 | 4 | 0 | 0 |
| 10 | 11 | 4 | 3 | 16 | 9 | 12 |
| **30** | **40** | **0** | **0** | **40** | **20** | **26** |

**Coefficient of correlation**

**r = ΣXY/√(ΣX^{2} ΣY^{2})** = 26/√(40 × 20) = 26/28.284 = **0.919**

There is a high positive correlation between x and y.

**Lines of regression**

**Regression coefficients:** b_{yx} = ΣXY/ΣX^{2} = 26/40 = 0.65 and b_{xy} = ΣXY/ΣY^{2} = 26/20 = 1.3

**y on x:** y − ȳ = b_{yx}(x − x̄): y − 8 = 0.65(x − 6), so **y = 0.65x + 4.1**

**x on y:** x − x̄ = b_{xy}(y − ȳ): x − 6 = 1.3(y − 8), so **x = 1.3y − 4.4**

**Check:** r = √(b_{yx} b_{xy}) = √(0.65 × 1.3) = √0.845 = 0.919

**Estimate:** when x = 7, y = 0.65 × 7 + 4.1 = **8.65**

:::fig The two lines of regression pass through the point of the means
type: draw
size: 460 123
arrow 100 18.6 400 18.6 navy
arrow 110 14.6 110 116.6 navy
text 398 7 "x" right size=7.2
text 115 111 "y" left size=7.2
line 130 34.8 385 101.1 red
line 130 28.6 385 107.1 navy
circle 160 38.6 2.2 thin fill=blue
circle 210 58.6 2.2 thin fill=blue
circle 260 78.6 2.2 thin fill=blue
circle 310 68.6 2.2 thin fill=blue
circle 360 98.6 2.2 thin fill=blue
circle 260 68.6 2.8 thin fill=pink
text 268 57 "(6, 8): the means" left size=6.8
text 389 96.5 "y on x" left size=7
text 389 106 "x on y" left size=7
:::

:::note Example 10 (the same r from the variance of the difference)
Find r for the points of the last example with the formula for σ_{x−y}.
x − y = −3, −3, −3, 0, −1. The mean is −2, so σ_{x−y}^{2} = (1 + 1 + 1 + 4 + 1)/5 = 1.6.
σ_{x}^{2} = 40/5 = 8 and σ_{y}^{2} = 20/5 = 4.
**r = (8 + 4 − 1.6)/(2√(8 × 4)) = 10.4/11.314 = 0.919**, as before.
:::

## 2.3.2 Angle between the lines of regression

### Example 11: Angle between the Regression Lines

**Question.** Show that if θ is the angle between the two lines of regression, then tan θ = [(1 − r^{2})/r] × [σ_{x}σ_{y}/(σ_{x}^{2} + σ_{y}^{2})]. Explain the cases r = 0 and r = ±1.

**Solution.**

**Slopes of the two lines**

**y on x:** y − ȳ = r(σ_{y}/σ_{x})(x − x̄), with slope m_{1} = r σ_{y}/σ_{x}

**x on y:** x − x̄ = r(σ_{x}/σ_{y})(y − ȳ), that is y − ȳ = (σ_{y}/(r σ_{x}))(x − x̄), with slope m_{2} = σ_{y}/(r σ_{x})

**Proof**

tan θ = (m_{2} − m_{1})/(1 + m_{1}m_{2})

m_{2} − m_{1} = (σ_{y}/σ_{x})(1/r − r) = (σ_{y}/σ_{x})(1 − r^{2})/r

m_{1}m_{2} = (r σ_{y}/σ_{x}) × σ_{y}/(r σ_{x}) = σ_{y}^{2}/σ_{x}^{2}

1 + m_{1}m_{2} = (σ_{x}^{2} + σ_{y}^{2})/σ_{x}^{2}

tan θ = (σ_{y}/σ_{x}) × [(1 − r^{2})/r] × σ_{x}^{2}/(σ_{x}^{2} + σ_{y}^{2})

**tan θ = [(1 − r^{2})/r] × [σ_{x}σ_{y}/(σ_{x}^{2} + σ_{y}^{2})]**

**Meaning of the special cases**

- **r = 0:** tan θ = ∞, so θ = 90°. The lines are perpendicular (y = ȳ and x = x̄). The variables are not correlated, and neither can be estimated from the other.
- **r = ±1:** tan θ = 0, so θ = 0. The two lines coincide. The correlation is perfect, and each variable gives the other exactly.
- For the values in between, the smaller the angle, the stronger the correlation.

**Example**

If σ_{x} = σ_{y} and r = 0.5, then tan θ = (0.75/0.5) × (1/2) = 0.75, so θ = 36.87°.

## 2.3.3 Standard error of estimate

The line of regression gives an estimate y_{e} of y. The **standard error of estimate** measures how much the observed values scatter about the line:

**S_{y} = √[Σ(y − y_{e})^{2}/n] = σ_{y}√(1 − r^{2})   and   S_{x} = σ_{x}√(1 − r^{2})**

**Proof:** y − y_{e} = Y − bX with b = rσ_{y}/σ_{x}. So Σ(Y − bX)^{2}/n = σ_{y}^{2} − 2b(rσ_{x}σ_{y}) + b^{2}σ_{x}^{2} = σ_{y}^{2} − 2r^{2}σ_{y}^{2} + r^{2}σ_{y}^{2} = σ_{y}^{2}(1 − r^{2}).

If r = ±1 the standard error is 0: all points lie on the line. If r = 0, S_{y} = σ_{y}: the line is of no help for the estimate.

:::note Example 12 (standard error from the data)
Find the standard error of estimate of y for the points (2, 5), (4, 7), (6, 9), (8, 8), (10, 11), with y_{e} = 0.65x + 4.1.
| x | 2 | 4 | 6 | 8 | 10 |
|---|---|---|---|---|---|
| y | 5 | 7 | 9 | 8 | 11 |
| y_{e} | 5.4 | 6.7 | 8.0 | 9.3 | 10.6 |
| (y − y_{e})^{2} | 0.16 | 0.09 | 1.00 | 1.69 | 0.16 |
Σ(y − y_{e})^{2} = 3.10, so S_{y} = √(3.10/5) = **0.787**.
Check: σ_{y}√(1 − r^{2}) = 2 × √(1 − 0.845) = 2 × 0.3937 = 0.787.
:::

### Example 13: Means and Correlation from Regression Lines

**Question.** The two regression lines are x − 2y + 12 = 0 and 25x − 32y + 102 = 0, and the variance of x is 16. Find the means of x and y, the coefficient of correlation, the standard deviation of y and the standard error of estimate of y.

**Solution.**

**Means**

Both lines pass through the point (x̄, ȳ). So

x̄ − 2ȳ = −12   and   25x̄ − 32ȳ = −102

From the first, x̄ = 2ȳ − 12. Put this in the second: 50ȳ − 300 − 32ȳ = −102, so 18ȳ = 198

**ȳ = 11   and   x̄ = 10**

**Coefficient of correlation**

Let the first line be y on x: y = x/2 + 6, so b_{yx} = 0.5

Let the second line be x on y: x = (32/25)y − 102/25, so b_{xy} = 1.28

r^{2} = b_{yx} b_{xy} = 0.5 × 1.28 = 0.64, which is less than 1, so the choice of the lines is right.

Both coefficients are positive, so **r = +0.8**

(With the opposite choice, b_{xy} = 2 and b_{yx} = 25/32, and the product 1.5625 is more than 1, which is impossible.)

**Standard deviation of y**

σ_{x} = √16 = 4, and b_{yx} = r σ_{y}/σ_{x}

σ_{y} = b_{yx} σ_{x}/r = (0.5 × 4)/0.8 = **2.5**

**Standard error of estimate of y**

It measures the average scatter of the observed values of y about the line of regression of y on x:

S_{y} = σ_{y} √(1 − r^{2}) = 2.5 × √(1 − 0.64) = 2.5 × 0.6 = **1.5**

# 2.4 Rank Correlation

### Example 14: Spearman's rank correlation

**Question.** Define rank correlation. The marks of eight students in Mathematics and Physics are given below. Find the coefficient of rank correlation and comment on it.

| Student | A | B | C | D | E | F | G | H |
|---|---|---|---|---|---|---|---|---|
| Mathematics | 62 | 75 | 48 | 90 | 55 | 81 | 40 | 68 |
| Physics | 58 | 84 | 60 | 76 | 52 | 70 | 45 | 66 |

**Solution.**

**Rank correlation** is the correlation between the ranks (positions) of the items in two orders of merit, and not between their actual values. It is useful for qualities that can be ranked but not measured, such as beauty or honesty.

**Spearman's formula: ρ = 1 − 6Σd^{2}/[n(n^{2} − 1)]**, where d is the difference of the two ranks of an item and n is the number of items.

Give rank 1 to the highest mark in each subject.

| Student | Maths | Physics | Rank R_{1} | Rank R_{2} | d = R_{1} − R_{2} | d^{2} |
|---|---|---|---|---|---|---|
| A | 62 | 58 | 5 | 6 | −1 | 1 |
| B | 75 | 84 | 3 | 1 | 2 | 4 |
| C | 48 | 60 | 7 | 5 | 2 | 4 |
| D | 90 | 76 | 1 | 2 | −1 | 1 |
| E | 55 | 52 | 6 | 7 | −1 | 1 |
| F | 81 | 70 | 2 | 3 | −1 | 1 |
| G | 40 | 45 | 8 | 8 | 0 | 0 |
| H | 68 | 66 | 4 | 4 | 0 | 0 |
| **Sum** | | | | | **0** | **12** |

ρ = 1 − (6 × 12)/[8(64 − 1)] = 1 − 72/504 = 1 − 0.143 = **0.857**

**Comment:** ρ is positive and close to 1. So a student who is good in Mathematics is generally good in Physics also.

**Derivation of the formula.** Let x and y be the ranks. Both are the numbers 1, 2, ..., n in some order, so x̄ = ȳ = (n + 1)/2 and σ_{x}^{2} = σ_{y}^{2} = (n^{2} − 1)/12. Let d = x − y. The formula with the variance of the difference gives r = 1 − σ_{d}^{2}/(2σ_{x}^{2}), and σ_{d}^{2} = Σd^{2}/n because d̄ = 0. Hence ρ = 1 − (Σd^{2}/n) × 6/(n^{2} − 1) = **1 − 6Σd^{2}/[n(n^{2} − 1)]**.

## 2.4.1 Equal ranks

If m items have the same value, each of them gets the **average of the ranks** that they would occupy, and the correction **(m^{3} − m)/12** is added to Σd^{2} for every such group.

### Example 15: Rank correlation with ties

**Question.** Find the coefficient of rank correlation for the data

| x | 20 | 25 | 25 | 30 | 35 | 40 |
|---|---|---|---|---|---|---|
| y | 12 | 15 | 18 | 15 | 22 | 15 |

**Solution.** Give rank 1 to the highest value. In x the value 25 comes twice, at the places 4 and 5: each gets the rank 4.5. In y the value 15 comes three times, at the places 3, 4 and 5: each gets the rank 4.

| x | y | Rank of x | Rank of y | d | d^{2} |
|---|---|---|---|---|---|
| 20 | 12 | 6 | 6 | 0 | 0 |
| 25 | 15 | 4.5 | 4 | 0.5 | 0.25 |
| 25 | 18 | 4.5 | 2 | 2.5 | 6.25 |
| 30 | 15 | 3 | 4 | −1 | 1 |
| 35 | 22 | 2 | 1 | 1 | 1 |
| 40 | 15 | 1 | 4 | −3 | 9 |
| **Sum** | | | | **0** | **17.5** |

Correction for x: (2^{3} − 2)/12 = 0.5. Correction for y: (3^{3} − 3)/12 = 2. Total Σd^{2} = 17.5 + 0.5 + 2 = 20.

ρ = 1 − (6 × 20)/[6(36 − 1)] = 1 − 120/210 = **0.429**

:::note Example 16 (three judges)
Three judges A, B and C rank six competitors as follows. Which pair of judges has the nearest taste?
A: 1, 2, 3, 4, 5, 6. B: 2, 1, 4, 3, 6, 5. C: 3, 1, 2, 6, 4, 5.
A and B: Σd^{2} = 1 + 1 + 1 + 1 + 1 + 1 = 6, so ρ = 1 − 36/210 = **0.829**.
B and C: Σd^{2} = 1 + 0 + 4 + 9 + 4 + 0 = 18, so ρ = 1 − 108/210 = **0.486**.
A and C: Σd^{2} = 4 + 1 + 1 + 4 + 1 + 1 = 12, so ρ = 1 − 72/210 = **0.657**.
The largest value is for **A and B**, so these two judges have the nearest taste.
:::

:::note Common mistakes in this module
Using two different bases of logarithms in the same problem.
Forgetting to change A back into a: a = 10^{A} for common logarithms, a = e^{A} for natural logarithms.
Using the line of y on x to estimate x. For x use the line of x on y.
Taking r = +√(b_{yx}b_{xy}) when both coefficients are negative. Then r is negative.
Choosing the lines so that b_{yx}b_{xy} is more than 1. Then the choice must be exchanged.
Leaving out the correction for equal ranks.
:::

# 2.5 Practice (with answers)

:::panel
1. **Write the normal equations for y = a + bx.** Σy = na + bΣx, Σxy = aΣx + bΣx^{2}.
2. **Fit a straight line to (1, 2), (2, 5), (3, 8), (4, 11).** y = 3x − 1. All points lie on it, so S = 0.
3. **n = 5, Σx = 15, Σy = 30, Σxy = 110, Σx^{2} = 55. Find the line.** b = (550 − 450)/(275 − 225) = 2, a = (30 − 30)/5 = 0: y = 2x.
4. **b_{yx} = 0.8 and b_{xy} = 0.45. Find r.** √0.36 = 0.6.
5. **b_{yx} = −0.9 and b_{xy} = −0.4. Find r.** −√0.36 = −0.6.
6. **Can b_{yx} = 1.6 and b_{xy} = 0.8 belong to the same data?** No. The product 1.28 is more than 1.
7. **The lines are y = x + 2 and x = 0.5y + 1. Find the means.** x = 0.5x + 1 + 1, so x̄ = 4 and ȳ = 6.
8. **σ_{y} = 5 and r = 0.6. Find the standard error of estimate of y.** 5√(1 − 0.36) = 4.
9. **For 10 students Σd^{2} = 33. Find ρ.** 1 − 198/990 = 0.8.
10. **What is the angle between the lines of regression if r = 0?** 90°.
:::

# Quick Revision

:::panel
- Least squares: the sum S = Σ(y − f(x))^{2} is made least.
- Line: Σy = na + bΣx, Σxy = aΣx + bΣx^{2}. Parabola: three equations with Σx^{3}, Σx^{4}, Σx^{2}y.
- y = ax^{b}: Y = A + bX with Y = log y, X = log x, a = antilog A.
- y = ae^{bx}: Y = A + bx with Y = ln y, a = e^{A}.
- r = ΣXY/√(ΣX^{2}ΣY^{2}), −1 ≤ r ≤ 1.
- r = (σ_{x}^{2} + σ_{y}^{2} − σ_{x−y}^{2})/(2σ_{x}σ_{y}).
- y on x: y − ȳ = r(σ_{y}/σ_{x})(x − x̄). x on y: x − x̄ = r(σ_{x}/σ_{y})(y − ȳ).
- r = ±√(b_{yx}b_{xy}), with the sign of the coefficients.
- Both lines pass through (x̄, ȳ).
- tan θ = [(1 − r^{2})/r] × σ_{x}σ_{y}/(σ_{x}^{2} + σ_{y}^{2}).
- Standard error: S_{y} = σ_{y}√(1 − r^{2}).
- Rank correlation: ρ = 1 − 6Σd^{2}/[n(n^{2} − 1)]. For ties add (m^{3} − m)/12 to Σd^{2}.
:::

# 2.6 Important Exam Questions

:::panel
1. State the principle of least squares and derive the normal equations of y = a + bx.
2. Fit a straight line to given data and estimate y for another x.
3. Fit a second-degree parabola y = a + bx + cx^{2} to given data.
4. Fit a curve y = ax^{b} or y = ae^{bx} to given data.
5. Define the coefficient of correlation and show that it lies between −1 and 1.
6. Prove that r = (σ_{x}^{2} + σ_{y}^{2} − σ_{x−y}^{2})/(2σ_{x}σ_{y}).
7. Find the coefficient of correlation and the lines of regression for given data.
8. Derive the equations of the lines of regression.
9. Show that tan θ = [(1 − r^{2})/r] × σ_{x}σ_{y}/(σ_{x}^{2} + σ_{y}^{2}). Explain r = 0 and r = ±1.
10. From two given lines of regression find the means, r and the standard error of estimate.
11. Find the rank correlation of the marks of students in two subjects.
12. Three judges rank the competitors in a contest. Find which pair has the nearest taste.
13. Find the coefficient of rank correlation when some ranks are equal.
:::

---
code: 1BMATCV301
subject: Probability and Statistics
scheme: VTU 2025 Scheme
module: 5
title: Correlation and Regression
syllabus: Curve fitting by the method of least squares, fitting the curves of the form y = a + bx, y = a + bx + cx², y = ax^{b}, and y = ae^{bx}. Correlation, coefficient of correlation, lines of regression, angle between regression lines, rank correlation. Introduction to multiple regression. (Texts: B. S. Grewal, Higher Engineering Mathematics; S. C. Gupta and V. K. Kapoor, Fundamentals of Mathematical Statistics)
---

# 5.1 Curve Fitting and the Principle of Least Squares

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

## 5.1.1 Fitting a straight line y = a + bx

S = Σ(y − a − bx)^{2} depends on a and b. For a minimum

∂S/∂a = −2 Σ(y − a − bx) = 0   and   ∂S/∂b = −2 Σ x(y − a − bx) = 0

These give the two **normal equations**

**Σy = na + bΣx**

**Σxy = aΣx + bΣx^{2}**

**To remember them:** sum up the equation y = a + bx. Then multiply it by x and sum up again.

### Example 1: Rainfall and runoff

**Question.** The rainfall x (cm) and the runoff y (cm) of five storms in a catchment are given. Fit a straight line y = a + bx and estimate the runoff for a rainfall of 7 cm.

| x | 2 | 4 | 6 | 8 | 10 |
|---|---|---|---|---|---|
| y | 0.8 | 1.9 | 3.1 | 4.0 | 5.2 |

**Solution.**

| x | y | xy | x^{2} |
|---|---|---|---|
| 2 | 0.8 | 1.6 | 4 |
| 4 | 1.9 | 7.6 | 16 |
| 6 | 3.1 | 18.6 | 36 |
| 8 | 4.0 | 32.0 | 64 |
| 10 | 5.2 | 52.0 | 100 |
| **30** | **15.0** | **111.8** | **220** |

Normal equations with n = 5: 5a + 30b = 15 and 30a + 220b = 111.8

Second − 6 × first: 40b = 21.8, so **b = 0.545**

5a = 15 − 16.35 = −1.35, so **a = −0.27**

**y = −0.27 + 0.545x**. For x = 7: y = −0.27 + 3.815 = **3.55 cm**

### Example 2: Straight line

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

:::note Example 3 (change of origin)
The daily traffic on a road (in thousand vehicles) in the years 2018 to 2022 was 12, 15, 17, 22, 24. Fit a straight line and estimate the traffic of 2025.
Put X = x − 2020, so X = −2, −1, 0, 1, 2. ΣX = 0 and ΣX^{2} = 10.
Σy = 90 and ΣXy = −24 − 15 + 0 + 22 + 48 = 31.
a = 90/5 = 18 and b = 31/10 = 3.1.
**y = 18 + 3.1(x − 2020)**
For 2025: y = 18 + 3.1 × 5 = **33.5 thousand vehicles a day**.
:::

## 5.1.2 Fitting a parabola y = a + bx + cx²

Now S = Σ(y − a − bx − cx^{2})^{2}, and ∂S/∂a = ∂S/∂b = ∂S/∂c = 0 give three normal equations:

**Σy = na + bΣx + cΣx^{2}**

**Σxy = aΣx + bΣx^{2} + cΣx^{3}**

**Σx^{2}y = aΣx^{2} + bΣx^{3} + cΣx^{4}**

### Example 4: Parabola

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

### Example 5: Optimum moisture content of a soil

**Question.** In a compaction test the dry density y (g/cm^{3}) of a soil at the moisture content w (%) was measured. Fit a parabola, and find the moisture content for the greatest dry density.

| w | 8 | 10 | 12 | 14 | 16 |
|---|---|---|---|---|---|
| y | 1.70 | 1.80 | 1.86 | 1.84 | 1.75 |

**Solution.** Put X = (w − 12)/2, so X = −2, −1, 0, 1, 2. Then ΣX = ΣX^{3} = 0, ΣX^{2} = 10 and ΣX^{4} = 34.

| X | y | Xy | X^{2}y |
|---|---|---|---|
| −2 | 1.70 | −3.40 | 6.80 |
| −1 | 1.80 | −1.80 | 1.80 |
| 0 | 1.86 | 0 | 0 |
| 1 | 1.84 | 1.84 | 1.84 |
| 2 | 1.75 | 3.50 | 7.00 |
| **Sum** | **8.95** | **0.14** | **17.44** |

Normal equations: 5a + 10c = 8.95, 10b = 0.14, 10a + 34c = 17.44

b = 0.014. Third − 2 × first: 14c = −0.46, so c = −0.0329. a = (8.95 + 0.329)/5 = 1.856.

**y = 1.856 + 0.014X − 0.0329X^{2}, with X = (w − 12)/2**

Greatest value: dy/dX = 0.014 − 0.0658X = 0, so X = 0.213 and w = 12 + 2 × 0.213 = **12.4%**. This is the **optimum moisture content**.

Greatest dry density: y = 1.856 + 0.003 − 0.0015 = **1.857 g/cm^{3}**

:::fig The fitted parabola gives the optimum moisture content
type: draw
size: 460 112
arrow 100 19.6 426 19.6 navy
arrow 110 15.6 110 105.6 navy
text 424 8 "w (%)" right size=7.2
text 115 100 "y (g/cc)" left size=7.2
pline 122.4 21.8 125.5 24.7 128.6 27.5 131.7 30.3 134.8 33 137.9 35.7 141.0 38.3 144.1 40.8 147.2 43.3 150.3 45.7 153.4 48.1 156.5 50.4 159.6 52.6 162.7 54.8 165.8 56.9 168.9 58.9 172.0 60.9 175.1 62.9 178.2 64.7 181.3 66.5 184.4 68.3 187.5 70 190.6 71.6 193.7 73.2 196.8 74.7 199.9 76.1 203.0 77.5 206.1 78.8 209.2 80.1 212.3 81.3 215.4 82.4 218.5 83.5 221.6 84.5 224.7 85.5 227.8 86.4 230.9 87.2 234.0 88 237.1 88.7 240.2 89.4 243.3 90 246.4 90.5 249.5 91 252.6 91.4 255.7 91.7 258.8 92 261.9 92.2 265.0 92.4 268.1 92.5 271.2 92.6 274.3 92.5 277.4 92.5 280.5 92.3 283.6 92.1 286.7 91.9 289.8 91.6 292.9 91.2 296.0 90.7 299.1 90.2 302.2 89.7 305.3 89.1 308.4 88.4 311.5 87.6 314.6 86.8 317.7 86 320.8 85 323.9 84 327.0 83 330.1 81.9 333.2 80.7 336.3 79.5 339.4 78.2 342.5 76.8 345.6 75.4 348.7 74 351.8 72.4 354.9 70.8 358.0 69.2 361.1 67.5 364.2 65.7 367.3 63.8 370.4 61.9 373.5 60 376.6 58 379.7 55.9 382.8 53.7 385.9 51.5 389.0 49.3 392.1 46.9 395.2 44.6 red
circle 134.8 34.4 2.4 thin fill=blue
text 134.8 7 "8" center size=6.6
circle 196.8 71.4 2.4 thin fill=blue
text 196.8 7 "10" center size=6.6
circle 258.8 93.6 2.4 thin fill=blue
text 258.8 7 "12" center size=6.6
circle 320.8 86.2 2.4 thin fill=blue
text 320.8 7 "14" center size=6.6
circle 382.8 52.9 2.4 thin fill=blue
text 382.8 7 "16" center size=6.6
line 272 19.6 272 92.5 dash
text 278 31 "optimum 12.4%" left size=7
:::

## 5.1.3 Fitting the power curve y = ax^{b}

Take logarithms: log y = log a + b log x. With Y = log y, X = log x and A = log a this is the straight line **Y = A + bX**. Solve the normal equations for A and b, and then find a = antilog A. Logarithms to the base 10 or to the base e can be used, but the same base must be used throughout.

### Example 6: Power curve (natural logarithms)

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

### Example 7: Flow over a V-notch

**Question.** The head H (cm) over a V-notch and the discharge Q (litre/s) are given. Fit a curve Q = aH^{b}, and estimate Q for H = 22 cm.

| H | 10 | 15 | 20 | 25 |
|---|---|---|---|---|
| Q | 4.4 | 12.6 | 25.1 | 44.8 |

**Solution.** log_{10} Q = log_{10} a + b log_{10} H. Put X = log_{10} H, Y = log_{10} Q, A = log_{10} a.

| H | Q | X | Y | XY | X^{2} |
|---|---|---|---|---|---|
| 10 | 4.4 | 1.0000 | 0.6435 | 0.6435 | 1.0000 |
| 15 | 12.6 | 1.1761 | 1.1004 | 1.2942 | 1.3832 |
| 20 | 25.1 | 1.3010 | 1.3997 | 1.8210 | 1.6926 |
| 25 | 44.8 | 1.3979 | 1.6513 | 2.3084 | 1.9541 |
| **Sum** | | **4.8750** | **4.7949** | **6.0671** | **6.0299** |

b = (nΣXY − ΣXΣY)/(nΣX^{2} − (ΣX)^{2}) = (24.2684 − 23.3751)/(24.1196 − 23.7656) = 0.8933/0.3540 = **2.523**

A = (ΣY − bΣX)/n = (4.7949 − 12.2996)/4 = −1.8762, so a = 10^{−1.8762} = **0.0133**

**Q = 0.0133 H^{2.523}**. For H = 22 cm: Q = 0.0133 × 2437 = **32.4 litre/s**

(The theory of the V-notch gives the power 2.5, very near to our result.)

## 5.1.4 Fitting the exponential curve y = ae^{bx}

Take natural logarithms: ln y = ln a + bx. With **Y = ln y** and **A = ln a** this is the straight line **Y = A + bx**. Its normal equations are

**ΣY = nA + bΣx   and   ΣxY = AΣx + bΣx^{2}**

Then a = e^{A}. Here x itself is used, not log x.

### Example 8: Growth of a town

**Question.** The population y (in thousands) of a town was counted every ten years. x is the number of decades after the first count. Fit a curve y = ae^{bx} and estimate the population after 5 decades, for which the water supply is to be designed.

| x | 0 | 1 | 2 | 3 | 4 |
|---|---|---|---|---|---|
| y | 20 | 27 | 36 | 48 | 66 |

**Solution.**

| x | y | Y = ln y | xY | x^{2} |
|---|---|---|---|---|
| 0 | 20 | 2.9957 | 0 | 0 |
| 1 | 27 | 3.2958 | 3.2958 | 1 |
| 2 | 36 | 3.5835 | 7.1670 | 4 |
| 3 | 48 | 3.8712 | 11.6136 | 9 |
| 4 | 66 | 4.1897 | 16.7588 | 16 |
| **10** | | **17.9359** | **38.8352** | **30** |

b = (5 × 38.8352 − 10 × 17.9359)/(5 × 30 − 10^{2}) = 14.817/50 = **0.2963**

A = (17.9359 − 0.2963 × 10)/5 = 2.9945, so a = e^{2.9945} = **19.98**

**y = 19.98 e^{0.2963x}**. The population grows by the factor e^{0.2963} = 1.345 in a decade.

For x = 5: y = 19.98 e^{1.4817} = 19.98 × 4.400 = **87.9 thousand**

:::fig The exponential curve of the population and the estimate for the fifth decade
type: draw
size: 460 114
arrow 100 19.6 432 19.6 navy
arrow 110 15.6 110 107.6 navy
text 430 8 "x (decades)" right size=7.2
text 115 102 "y (thousand)" left size=7.2
pline 110.0 37.6 112.1 37.8 114.2 38 116.2 38.3 118.3 38.5 120.4 38.7 122.5 39 124.6 39.2 126.7 39.4 128.8 39.7 130.8 39.9 132.9 40.2 135.0 40.5 137.1 40.7 139.2 41 141.2 41.2 143.3 41.5 145.4 41.8 147.5 42.1 149.6 42.3 151.7 42.6 153.8 42.9 155.8 43.2 157.9 43.5 160.0 43.8 162.1 44.1 164.2 44.4 166.2 44.7 168.3 45 170.4 45.3 172.5 45.6 174.6 46 176.7 46.3 178.8 46.6 180.8 47 182.9 47.3 185.0 47.6 187.1 48 189.2 48.3 191.2 48.7 193.3 49.1 195.4 49.4 197.5 49.8 199.6 50.2 201.7 50.6 203.8 50.9 205.8 51.3 207.9 51.7 210.0 52.1 212.1 52.5 214.2 52.9 216.2 53.4 218.3 53.8 220.4 54.2 222.5 54.6 224.6 55.1 226.7 55.5 228.8 55.9 230.8 56.4 232.9 56.9 235.0 57.3 237.1 57.8 239.2 58.3 241.2 58.7 243.3 59.2 245.4 59.7 247.5 60.2 249.6 60.7 251.7 61.2 253.8 61.7 255.8 62.3 257.9 62.8 260.0 63.3 262.1 63.9 264.2 64.4 266.2 65 268.3 65.6 270.4 66.1 272.5 66.7 274.6 67.3 276.7 67.9 278.8 68.5 280.8 69.1 282.9 69.7 285.0 70.3 287.1 71 289.2 71.6 291.2 72.2 293.3 72.9 295.4 73.6 297.5 74.2 299.6 74.9 301.7 75.6 303.8 76.3 305.8 77 307.9 77.7 310.0 78.4 312.1 79.2 314.2 79.9 316.2 80.6 318.3 81.4 320.4 82.2 322.5 82.9 324.6 83.7 326.7 84.5 328.8 85.3 330.8 86.2 332.9 87 335.0 87.8 337.1 88.7 339.2 89.5 341.2 90.4 343.3 91.3 345.4 92.2 347.5 93.1 349.6 94 351.7 94.9 353.8 95.8 355.8 96.8 357.9 97.7 360.0 98.7 red
circle 110 37.6 2.4 thin fill=blue
text 110 7 "0" center size=6.6
circle 160 43.9 2.4 thin fill=blue
text 160 7 "1" center size=6.6
circle 210 52 2.4 thin fill=blue
text 210 7 "2" center size=6.6
circle 260 62.8 2.4 thin fill=blue
text 260 7 "3" center size=6.6
circle 310 79 2.4 thin fill=blue
text 310 7 "4" center size=6.6
text 360 7 "5" center size=6.6
line 360 19.6 360 98.7 dash
circle 360 98.7 2.8 thin fill=pink
text 352 96.1 "estimate 87.9" right bold size=7
:::

:::note Example 9 (strength and water-cement ratio)
The strength y (N/mm^{2}) of concrete for the water-cement ratios x = 0.4, 0.5, 0.6, 0.7 is 42, 33, 26, 20. Fit y = ae^{bx} and estimate the strength for x = 0.55.
Y = ln y = 3.7377, 3.4965, 3.2581, 2.9957. Σx = 2.2, ΣY = 13.488, ΣxY = 7.2952, Σx^{2} = 1.26.
b = (4 × 7.2952 − 2.2 × 13.488)/(4 × 1.26 − 2.2^{2}) = −0.4928/0.2 = **−2.464**.
A = (13.488 + 2.464 × 2.2)/4 = 4.7272, so a = e^{4.7272} = **113.0**.
**y = 113.0 e^{−2.464x}**. For x = 0.55: y = 113.0 × 0.2579 = **29.1 N/mm^{2}**.
:::

| Curve | Put | Straight line | At the end |
|---|---|---|---|
| y = ax^{b} | Y = log y, X = log x | Y = A + bX | a = antilog A |
| y = ae^{bx} | Y = ln y | Y = A + bx | a = e^{A} |

# 5.2 Correlation

If a change in one variable goes together with a change in another variable, the two variables are **correlated**. Example: rainfall and runoff.

- **Positive correlation:** both increase together (cement content and strength).
- **Negative correlation:** one increases while the other decreases (traffic volume and speed).
- **No correlation:** the variables are not connected (colour number of a car and its speed).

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

## 5.2.1 Karl Pearson's coefficient of correlation

Let x̄ and ȳ be the means, σ_{x} and σ_{y} the standard deviations, X = x − x̄ and Y = y − ȳ. Then

**r = Σ(x − x̄)(y − ȳ)/(n σ_{x}σ_{y}) = ΣXY/√(ΣX^{2} ΣY^{2})**

where σ_{x}^{2} = ΣX^{2}/n = Σx^{2}/n − x̄^{2}, and in the same way for y.

**Direct formula**, without finding the means:

**r = [nΣxy − Σx Σy]/√{[nΣx^{2} − (Σx)^{2}][nΣy^{2} − (Σy)^{2}]}**

**Formula with the variance of the difference:** if z = x − y, then

**r = (σ_{x}^{2} + σ_{y}^{2} − σ_{x−y}^{2})/(2σ_{x}σ_{y})**

**Proof:** z − z̄ = X − Y. So σ_{z}^{2} = Σ(X − Y)^{2}/n = ΣX^{2}/n + ΣY^{2}/n − 2ΣXY/n = σ_{x}^{2} + σ_{y}^{2} − 2rσ_{x}σ_{y}. Solve for r.

## 5.2.2 Properties of r

- **r lies between −1 and +1.**
- r = +1: perfect positive correlation. r = −1: perfect negative correlation. r = 0: no linear correlation.
- r has no unit. It does not change if the origin or the scale (by a positive factor) of x or y is changed.
- r measures only a **linear** relation. A large r does not prove that one variable causes the other.

**Proof that r lies between −1 and 1:** the sum Σ(X/σ_{x} ± Y/σ_{y})^{2} cannot be negative. Expand it: ΣX^{2}/σ_{x}^{2} + ΣY^{2}/σ_{y}^{2} ± 2ΣXY/(σ_{x}σ_{y}) = n + n ± 2nr = 2n(1 ± r). So 1 + r ≥ 0 and 1 − r ≥ 0, that is **−1 ≤ r ≤ 1**.

:::note Example 10 (from given sums)
For 10 pairs, Σx = 60, Σy = 50, Σxy = 330, Σx^{2} = 400 and Σy^{2} = 290. Find r.
nΣxy − ΣxΣy = 3300 − 3000 = 300.
nΣx^{2} − (Σx)^{2} = 4000 − 3600 = 400, and nΣy^{2} − (Σy)^{2} = 2900 − 2500 = 400.
**r = 300/√(400 × 400) = 0.75**
:::

# 5.3 Regression

**Regression** is the average relation between two variables. The **line of regression of y on x** is the line of best fit that is used to estimate y from x. The **line of regression of x on y** is used to estimate x from y.

## 5.3.1 Equations of the lines of regression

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

### Example 11: Correlation and lines of regression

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

### Example 12: Traffic volume and speed

**Question.** The volume x (hundred vehicles per hour) and the mean speed y (km/h) on a road are given. Find r and the two lines of regression. Estimate the speed for 700 vehicles per hour.

| x | 2 | 4 | 6 | 8 | 10 |
|---|---|---|---|---|---|
| y | 60 | 54 | 50 | 41 | 35 |

**Solution.** x̄ = 30/5 = 6 and ȳ = 240/5 = 48. X = x − 6 and Y = y − 48.

| X | −4 | −2 | 0 | 2 | 4 | Sum |
|---|---|---|---|---|---|---|
| Y | 12 | 6 | 2 | −7 | −13 | 0 |
| XY | −48 | −12 | 0 | −14 | −52 | −126 |
| X^{2} | 16 | 4 | 0 | 4 | 16 | 40 |
| Y^{2} | 144 | 36 | 4 | 49 | 169 | 402 |

r = ΣXY/√(ΣX^{2}ΣY^{2}) = −126/√(40 × 402) = −126/126.8 = **−0.994**

A strong negative correlation: the speed falls when the volume grows.

b_{yx} = −126/40 = −3.15 and b_{xy} = −126/402 = −0.313

**y on x:** y − 48 = −3.15(x − 6), that is **y = 66.9 − 3.15x**

**x on y:** x − 6 = −0.313(y − 48), that is **x = 21.04 − 0.313y**

For x = 7: y = 66.9 − 22.05 = **44.9 km/h**

:::note Example 13 (the same r from the variance of the difference)
Find r for the points (2, 5), (4, 7), (6, 9), (8, 8), (10, 11) with the formula for σ_{x−y}.
x − y = −3, −3, −3, 0, −1. The mean is −2, so σ_{x−y}^{2} = (1 + 1 + 1 + 4 + 1)/5 = 1.6.
σ_{x}^{2} = 40/5 = 8 and σ_{y}^{2} = 20/5 = 4.
**r = (8 + 4 − 1.6)/(2√(8 × 4)) = 10.4/11.314 = 0.919**, as before.
:::

## 5.3.2 Angle between the lines of regression

### Example 14: Angle between the Regression Lines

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

### Example 15: Means and correlation from the lines of regression

**Question.** The two lines of regression are x − 2y + 12 = 0 and 25x − 32y + 102 = 0, and the variance of x is 16. Find the means of x and y, the coefficient of correlation and the standard deviation of y.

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

# 5.4 Rank Correlation

### Example 16: Spearman's rank correlation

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

## 5.4.1 Equal ranks

If m items have the same value, each of them gets the **average of the ranks** that they would occupy, and the correction **(m^{3} − m)/12** is added to Σd^{2} for every such group.

### Example 17: Rank correlation with ties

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

### Example 18: Two engineers judge seven sites

**Question.** Two engineers gave points to seven sites for a dam. Find the coefficient of rank correlation.

| Site | A | B | C | D | E | F | G |
|---|---|---|---|---|---|---|---|
| Engineer 1 | 85 | 62 | 78 | 55 | 90 | 70 | 66 |
| Engineer 2 | 80 | 60 | 72 | 58 | 76 | 75 | 50 |

**Solution.** Give rank 1 to the highest number of points.

| Site | A | B | C | D | E | F | G | Sum |
|---|---|---|---|---|---|---|---|---|
| Rank 1 | 2 | 6 | 3 | 7 | 1 | 4 | 5 | |
| Rank 2 | 1 | 5 | 4 | 6 | 2 | 3 | 7 | |
| d | 1 | 1 | −1 | 1 | −1 | 1 | −2 | 0 |
| d^{2} | 1 | 1 | 1 | 1 | 1 | 1 | 4 | 10 |

ρ = 1 − (6 × 10)/[7(49 − 1)] = 1 − 60/336 = **0.821**. The two engineers agree well.

:::note Example 19 (three judges)
Three judges A, B and C rank six competitors as follows. Which pair of judges has the nearest taste?
A: 1, 2, 3, 4, 5, 6. B: 2, 1, 4, 3, 6, 5. C: 3, 1, 2, 6, 4, 5.
A and B: Σd^{2} = 1 + 1 + 1 + 1 + 1 + 1 = 6, so ρ = 1 − 36/210 = **0.829**.
B and C: Σd^{2} = 1 + 0 + 4 + 9 + 4 + 0 = 18, so ρ = 1 − 108/210 = **0.486**.
A and C: Σd^{2} = 4 + 1 + 1 + 4 + 1 + 1 = 12, so ρ = 1 − 72/210 = **0.657**.
The largest value is for **A and B**, so these two judges have the nearest taste.
:::

# 5.5 Introduction to Multiple Regression

In practice y often depends on more than one variable. The strength of concrete depends on the cement content, the water and the age. **Multiple regression** gives one equation with several independent variables. For two variables:

**y = a + b_{1}x_{1} + b_{2}x_{2}**

This is the equation of a **plane** (the regression plane). b_{1} and b_{2} are the **partial regression coefficients**: b_{1} is the change of y when x_{1} grows by 1 and x_{2} stays the same.

## 5.5.1 Normal equations

S = Σ(y − a − b_{1}x_{1} − b_{2}x_{2})^{2} must be least. ∂S/∂a = ∂S/∂b_{1} = ∂S/∂b_{2} = 0 give

**Σy = na + b_{1}Σx_{1} + b_{2}Σx_{2}**

**Σx_{1}y = aΣx_{1} + b_{1}Σx_{1}^{2} + b_{2}Σx_{1}x_{2}**

**Σx_{2}y = aΣx_{2} + b_{1}Σx_{1}x_{2} + b_{2}Σx_{2}^{2}**

**To remember them:** sum up the equation, then multiply it by x_{1} and sum up, then multiply it by x_{2} and sum up.

### Example 20: Trips made by households

**Question.** In a transport survey the number of trips per day y, the family size x_{1} and the number of vehicles x_{2} of five households were noted. Fit y = a + b_{1}x_{1} + b_{2}x_{2}. Estimate the trips of a family of 4 persons with 2 vehicles.

| x_{1} | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|
| x_{2} | 0 | 0 | 1 | 2 | 2 |
| y | 5 | 7 | 9 | 12 | 12 |

**Solution.**

| x_{1} | x_{2} | y | x_{1}^{2} | x_{2}^{2} | x_{1}x_{2} | x_{1}y | x_{2}y |
|---|---|---|---|---|---|---|---|
| 2 | 0 | 5 | 4 | 0 | 0 | 10 | 0 |
| 3 | 0 | 7 | 9 | 0 | 0 | 21 | 0 |
| 4 | 1 | 9 | 16 | 1 | 4 | 36 | 9 |
| 5 | 2 | 12 | 25 | 4 | 10 | 60 | 24 |
| 6 | 2 | 12 | 36 | 4 | 12 | 72 | 24 |
| **20** | **5** | **45** | **90** | **9** | **26** | **199** | **57** |

Normal equations:

5a + 20b_{1} + 5b_{2} = 45   (1)

20a + 90b_{1} + 26b_{2} = 199   (2)

5a + 26b_{1} + 9b_{2} = 57   (3)

(2) − 4 × (1): 10b_{1} + 6b_{2} = 19. (3) − (1): 6b_{1} + 4b_{2} = 12.

Multiply them by 2 and 3 and subtract: 2b_{1} = 38 − 36 = 2, so **b_{1} = 1**. Then 4b_{2} = 6 and **b_{2} = 1.5**.

From (1): 5a = 45 − 20 − 7.5 = 17.5, so **a = 3.5**

**y = 3.5 + x_{1} + 1.5x_{2}**

For x_{1} = 4 and x_{2} = 2: y = 3.5 + 4 + 3 = **10.5 trips per day**

## 5.5.2 How good is the fit?

The **coefficient of determination R^{2}** is the part of the variation of y that the equation explains:

**R^{2} = 1 − Σ(y − y_{e})^{2}/Σ(y − ȳ)^{2}**

Here y_{e} is the value given by the equation. R^{2} lies between 0 and 1. For one independent variable R^{2} = r^{2}.

:::note Example 21 (R² of the last example)
The equation gives y_{e} = 5.5, 6.5, 9, 11.5, 12.5. The residuals are −0.5, 0.5, 0, 0.5, −0.5, so Σ(y − y_{e})^{2} = 1.
ȳ = 9 and Σ(y − ȳ)^{2} = 16 + 4 + 0 + 9 + 9 = 38.
**R^{2} = 1 − 1/38 = 0.974**: the equation explains 97.4% of the variation.
:::

## 5.5.3 Assumptions and limits

- The relation is linear, and the errors are independent, with mean 0 and the same variance.
- The independent variables should not be strongly correlated with each other (no **multicollinearity**).
- The number of observations must be much larger than the number of coefficients.
- The equation should not be used far outside the range of the data (**extrapolation**).
- A high R^{2} does not prove a cause.

:::note Common mistakes in this module
Using log x in place of x for the curve y = ae^{bx}.
Using two different bases of logarithms in the same problem.
Forgetting to change A back into a.
Using the line of y on x to estimate x. For x use the line of x on y.
Taking r = +√(b_{yx}b_{xy}) when both coefficients are negative. Then r is negative.
Choosing the lines so that b_{yx}b_{xy} is more than 1. Then exchange the choice.
Leaving out the correction for equal ranks.
:::

# 5.6 Practice (with answers)

:::panel
1. **Write the normal equations for y = a + bx.** Σy = na + bΣx, Σxy = aΣx + bΣx^{2}.
2. **Fit a straight line to (1, 2), (2, 5), (3, 8), (4, 11).** y = 3x − 1. All points lie on it, so S = 0.
3. **n = 5, Σx = 15, Σy = 30, Σxy = 110, Σx^{2} = 55. Find the line.** b = (550 − 450)/(275 − 225) = 2, a = (30 − 30)/5 = 0: y = 2x.
4. **b_{yx} = 0.8 and b_{xy} = 0.45. Find r.** √0.36 = 0.6.
5. **b_{yx} = −0.9 and b_{xy} = −0.4. Find r.** −√0.36 = −0.6.
6. **Can b_{yx} = 1.6 and b_{xy} = 0.8 belong to the same data?** No. The product 1.28 is more than 1.
7. **The lines are y = x + 2 and x = 0.5y + 1. Find the means.** x = 0.5x + 1 + 1, so x̄ = 4 and ȳ = 6.
8. **ln y = 0.6931 + 0.5x. Write y = ae^{bx}.** a = e^{0.6931} = 2: y = 2e^{0.5x}.
9. **For 10 students Σd^{2} = 33. Find ρ.** 1 − 198/990 = 0.8.
10. **y = 2 + 3x_{1} − x_{2}. Find y for x_{1} = 4, x_{2} = 5.** 2 + 12 − 5 = 9.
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
- Rank correlation: ρ = 1 − 6Σd^{2}/[n(n^{2} − 1)]. For ties add (m^{3} − m)/12 to Σd^{2}.
- Multiple regression: y = a + b_{1}x_{1} + b_{2}x_{2}, three normal equations. R^{2} = 1 − Σ(y − y_{e})^{2}/Σ(y − ȳ)^{2}.
:::

# 5.7 Important Exam Questions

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
10. From two given lines of regression find the means, r and the standard deviation of y.
11. Find the rank correlation of the marks of students in two subjects.
12. Three judges rank the competitors in a contest. Find which pair has the nearest taste.
13. Find the coefficient of rank correlation when some ranks are equal.
14. Explain multiple regression. Derive the normal equations of y = a + b_{1}x_{1} + b_{2}x_{2}.
15. Fit a regression plane y = a + b_{1}x_{1} + b_{2}x_{2} to given data.
:::

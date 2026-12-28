---
code: 1BMATCV301
subject: Probability and Statistics
scheme: VTU 2025 Scheme
module: 1
title: Descriptive Statistics
syllabus: Role of statistics in engineering; types of data, scales of measurement, collection and presentation of data. Frequency distribution, histograms, bar diagrams, pie charts, and box plots. Measures of central tendency: mean, median, and mode for grouped and ungrouped data. Measures of dispersion: range, variance, standard deviation, and coefficient of variation. Concept of skewness and kurtosis. (Texts: S. C. Gupta and V. K. Kapoor, Fundamentals of Mathematical Statistics; B. S. Grewal, Higher Engineering Mathematics)
---

# 1.1 Role of Statistics in Engineering

**Statistics** is the science of collecting, organising, presenting, analysing and interpreting numerical data, so that good decisions can be made when there is uncertainty.

No two concrete cubes from the same mix have exactly the same strength. No two years have the same rainfall. An engineer must therefore work with values that vary, and statistics is the tool for this.

| Branch | Meaning | Example |
|---|---|---|
| **Descriptive statistics** | Describes and summarises the data that were collected | The mean strength of 40 cubes is 30.1 N/mm^{2} |
| **Inferential statistics** | Uses a sample to draw a conclusion about the whole population | From 40 cubes we judge the concrete of the whole dam |

## 1.1.1 Uses in civil engineering

- **Quality control:** the strength of concrete, steel and bricks is judged from test samples. The characteristic strength of concrete is fixed with the standard deviation.
- **Hydrology:** flood discharge and rainfall records of many years are used to design dams, bridges and storm drains.
- **Transportation:** traffic counts and spot speeds are used to design roads and signals.
- **Geotechnical engineering:** soil properties change from place to place, so average values and their variation are needed.
- **Surveying:** errors of measurement are studied, and the most probable value is found.
- **Structural safety:** loads and strengths are uncertain. Safety factors come from their distributions.
- **Planning and management:** cost estimates, project time and material demand are forecast from earlier data.

## 1.1.2 Steps of a statistical study

1. Define the problem and decide what must be measured.
2. Collect the data.
3. Classify and tabulate the data.
4. Present them in diagrams and graphs.
5. Calculate averages, dispersion and other measures.
6. Interpret the result and draw a conclusion.

## 1.1.3 Limitations of statistics

- It deals with groups, not with a single item.
- It studies only facts that can be expressed in numbers, directly or by ranks.
- Its results are true on the average, not in every case.
- Wrong or biased data give wrong conclusions. The results must be interpreted by a person who knows the subject.

# 1.2 Types of Data and Scales of Measurement

**Data** are the facts and figures that are collected for a study. A quantity that changes from item to item is a **variable** (or variate).

| Basis | Type | Meaning | Example |
|---|---|---|---|
| Source | **Primary data** | Collected for the first time by the investigator | Cube test results from your own site |
| | **Secondary data** | Collected earlier by somebody else | Rainfall figures from the weather department |
| Nature | **Qualitative data** | Describe a quality, not a number | Type of soil, colour, condition of a road |
| | **Quantitative data** | Are numbers from counting or measuring | Strength, depth, number of vehicles |
| Values | **Discrete data** | Take only separate values, usually from counting | Number of cracks in a beam |
| | **Continuous data** | Can take any value in an interval, from measuring | Length, weight, water level |
| Time | **Time series data** | Values of one item at different times | Water level of a dam on each day |
| | **Cross-sectional data** | Values of many items at the same time | Strength of 40 cubes tested today |

## 1.2.1 Scales of measurement

The scale tells how much information a value carries and which calculations are allowed.

| Scale | What it does | Allowed | Example |
|---|---|---|---|
| **Nominal** | Gives only names or labels | Counting, mode | Type of soil: clay, silt, sand |
| **Ordinal** | Gives an order, but the gaps are not equal | Ranking, median | Road condition: good, fair, poor |
| **Interval** | Equal gaps, but no true zero | Difference, mean, SD | Temperature in °C |
| **Ratio** | Equal gaps and a true zero | All calculations, also ratios | Length, load, strength, cost |

**Interval or ratio?** 40 °C is not "twice as hot" as 20 °C, because 0 °C does not mean "no temperature". So it is an interval scale. A load of 40 kN is twice a load of 20 kN, so load is on a ratio scale.

:::note Example 1 (find the scale)
State the scale of measurement of (a) pin code, (b) grade of concrete ranked as low, medium, high, (c) reduced level above an assumed datum, (d) span of a bridge.
(a) **Nominal**: it is only a label. (b) **Ordinal**: there is an order only.
(c) **Interval**: the zero is chosen by us. (d) **Ratio**: zero span means no length.
:::

# 1.3 Collection and Presentation of Data

## 1.3.1 Collection of data

**Methods for primary data:**

- **Direct observation or measurement:** laboratory tests, traffic counts, instruments at the site.
- **Personal interview:** the investigator asks the questions.
- **Questionnaire:** a list of questions is sent by post, e-mail or a web form.
- **Information from local agents** or through trained enumerators.

**Sources of secondary data:** government publications, reports of the weather and highway departments, research papers, records of companies, websites. They must be checked for reliability, suitability and completeness before use.

**Census and sample.** In a **census** every item of the population is studied. In a **sample** survey only some items are studied. Testing often destroys the item (a cube is crushed), so a sample is the only possible way.

## 1.3.2 Classification and tabulation

**Classification** arranges the data in groups that have a common property: by place (geographical), by time (chronological), by quality (qualitative) or by size (quantitative).

**Tabulation** puts classified data in rows and columns. A good table has: table number, title, headings of columns (captions), headings of rows (stubs), body, units, footnote and source.

## 1.3.3 Frequency distribution

The number of times a value occurs is its **frequency**. A table of values or classes with their frequencies is a **frequency distribution**.

| Term | Meaning |
|---|---|
| Class limits | The smallest and the largest value of a class, e.g. 20 and 24 |
| Class width h | Upper boundary − lower boundary |
| Mid-value x | (lower limit + upper limit)/2 |
| Exclusive classes | 20–24, 24–28, ... The upper limit is not included. The value 24 goes to 24–28 |
| Inclusive classes | 20–23, 24–27, ... Both limits are included. For calculations change them to boundaries 19.5–23.5, 23.5–27.5, ... |
| Cumulative frequency (cf) | Total of the frequencies up to a class |
| Relative frequency | f/N, where N = Σf |

**Number of classes.** Usually 5 to 15 classes are taken. **Sturges' rule** gives k = 1 + 3.322 log_{10} N, and then h = range/k, rounded to a convenient number.

### Example 2: Forming a frequency distribution

**Question.** The compressive strengths (in N/mm^{2}) of 40 concrete cubes are given. Form a frequency distribution with cumulative and relative frequencies.

27.7, 39.7, 24.1, 25.8, 23.7, 33.1, 27.6, 28.8, 35.4, 28.5, 30.1, 32.8, 29.0, 25.8, 31.0, 36.8, 30.2, 39.8, 24.4, 32.8, 23.1, 35.8, 31.1, 28.6, 35.4, 22.4, 29.1, 38.7, 38.6, 35.7, 34.1, 26.9, 28.1, 26.5, 27.5, 28.0, 28.5, 22.9, 31.6, 30.4

**Solution.** The smallest value is 22.4 and the largest is 39.8, so the range is 17.4. Sturges' rule gives k = 1 + 3.322 × 1.602 = 6.3, and 17.4/6.3 = 2.8. We take the convenient width h = 4, which gives 5 classes from 20 to 40.

| Strength (N/mm^{2}) | Tally | Frequency f | Cumulative frequency | Relative frequency |
|---|---|---|---|---|
| 20–24 | IIII | 4 | 4 | 0.100 |
| 24–28 | IIIII IIII | 9 | 13 | 0.225 |
| 28–32 | IIIII IIIII IIII | 14 | 27 | 0.350 |
| 32–36 | IIIII III | 8 | 35 | 0.200 |
| 36–40 | IIIII | 5 | 40 | 0.125 |
| **Total** | | **40** | | **1.000** |

The value 28.0 is counted in 28–32, because the classes are exclusive. **We use this table again in the next sections.**

# 1.4 Diagrams and Graphs

Diagrams give a quick picture of the data, are easy to remember and make comparison easy.

## 1.4.1 Bar diagram

A **bar diagram** shows the values of separate items by bars of equal width. The heights are proportional to the values, and there are equal gaps between the bars.

- **Simple bar diagram:** one value for each item.
- **Multiple bar diagram:** two or more bars side by side for each item, e.g. rainfall in two towns.
- **Subdivided (component) bar diagram:** each bar is divided into its parts.
- **Percentage bar diagram:** every bar has the height 100, and the parts are shown in percent.

:::fig A simple bar diagram: rainfall of a town in five months
type: draw
size: 460 118
arrow 90 18.6 90 110.6 navy
line 90 18.6 390 18.6 navy
text 84 106 "mm" right size=7
line 87 37.6 90 37.6 thin
text 84 33 "50" right size=6.6
line 87 56.6 90 56.6 thin
text 84 52 "100" right size=6.6
line 87 75.6 90 75.6 thin
text 84 71 "150" right size=6.6
line 87 94.6 90 94.6 thin
text 84 90 "200" right size=6.6
poly 113 18.6 143 18.6 143 64.2 113 64.2 thin fill=blue
text 128 7 "June" center size=7
text 128 67.6 "120" center bold size=7
poly 169 18.6 199 18.6 199 98.4 169 98.4 thin fill=blue
text 184 7 "July" center size=7
text 184 101.8 "210" center bold size=7
poly 225 18.6 255 18.6 255 87 225 87 thin fill=blue
text 240 7 "Aug" center size=7
text 240 90.4 "180" center bold size=7
poly 281 18.6 311 18.6 311 71.8 281 71.8 thin fill=blue
text 296 7 "Sept" center size=7
text 296 75.2 "140" center bold size=7
poly 337 18.6 367 18.6 367 52.8 337 52.8 thin fill=blue
text 352 7 "Oct" center size=7
text 352 56.2 "90" center bold size=7
:::

## 1.4.2 Pie chart

A **pie chart** shows the parts of a whole by the sectors of a circle.

**Angle of a sector = (value of the item/total) × 360°**

### Example 3: Pie chart

**Question.** The cost of a small house (in lakh rupees) is: labour 15, steel 12, cement 9, bricks 6, other items 3. Draw a pie chart.

**Solution.** The total is 45 lakh rupees. So one lakh is 360°/45 = 8°.

| Item | Cost (lakh rupees) | Angle | Percent |
|---|---|---|---|
| Labour | 15 | 120° | 33.3 |
| Steel | 12 | 96° | 26.7 |
| Cement | 9 | 72° | 20.0 |
| Bricks | 6 | 48° | 13.3 |
| Other | 3 | 24° | 6.7 |
| **Total** | **45** | **360°** | **100** |

:::fig Pie chart of the cost of a house (total 45 lakh rupees)
type: draw
size: 460 109
poly 150 55 150 103 153.3 102.9 156.7 102.5 160 102 163.2 101.1 166.4 100.1 169.5 98.9 172.5 97.4 175.4 95.7 178.2 93.8 180.9 91.8 183.3 89.5 185.7 87.1 187.8 84.6 189.8 81.8 191.6 79 193.1 76 194.5 73 195.7 69.8 196.6 66.6 197.3 63.3 197.7 60 198 56.7 198 53.3 197.7 50 197.3 46.7 196.6 43.4 195.7 40.2 194.5 37 193.1 34 191.6 31 fill=blue
text 175.8 65.3 "120°" center bold size=7
poly 150 55 191.6 31 190.2 28.7 188.6 26.5 187 24.4 185.2 22.4 183.3 20.5 181.4 18.7 179.3 17 177.1 15.4 174.9 13.9 172.5 12.6 170.1 11.4 167.7 10.4 165.2 9.5 162.6 8.7 160 8 157.3 7.6 154.7 7.2 152 7 149.3 7 146.7 7.1 144 7.4 141.3 7.8 138.7 8.3 136.1 9 133.6 9.9 131.1 10.9 128.7 12 126.3 13.3 124 14.7 121.8 16.2 fill=cream
text 156.2 21.3 "96°" center bold size=7
poly 150 55 121.8 16.2 120.2 17.4 118.6 18.7 117.1 20 115.7 21.4 114.3 22.9 113 24.4 111.8 26 110.6 27.6 109.5 29.3 108.4 31 107.5 32.8 106.6 34.6 105.8 36.4 105 38.3 104.3 40.2 103.8 42.1 103.3 44 102.9 46 102.5 48 102.3 50 102.1 52 102 54 102 56 102.1 58 102.3 60 102.5 62 102.9 64 103.3 66 103.8 67.9 104.3 69.8 fill=green
text 121.7 41.2 "72°" center bold size=7
poly 150 55 104.3 69.8 104.8 71.1 105.2 72.4 105.8 73.6 106.3 74.8 106.9 76 107.5 77.2 108.1 78.4 108.8 79.6 109.5 80.7 110.2 81.8 111 82.9 111.8 84 112.6 85.1 113.4 86.1 114.3 87.1 115.2 88.1 116.2 89.1 117.1 90 118.1 90.9 119.1 91.8 120.2 92.6 121.2 93.4 122.3 94.2 123.4 95 124.6 95.7 125.7 96.4 126.9 97.1 128.1 97.7 129.3 98.3 130.5 98.9 fill=pink
text 127.9 70.3 "48°" center bold size=7
poly 150 55 130.5 98.9 131.1 99.1 131.7 99.4 132.3 99.6 133 99.9 133.6 100.1 134.2 100.3 134.8 100.5 135.5 100.8 136.1 101 136.8 101.1 137.4 101.3 138.1 101.5 138.7 101.7 139.4 101.8 140 102 140.7 102.1 141.3 102.2 142 102.3 142.7 102.4 143.3 102.5 144 102.6 144.6 102.7 145.3 102.8 146 102.8 146.7 102.9 147.3 102.9 148 103 148.7 103 149.3 103 150 103 fill=grey
text 142 88 "24°" center bold size=7
poly 246 86 258 86 258 96 246 96 thin fill=blue
text 264 85.9 "Labour: 15 lakh" left size=7.4
poly 246 68 258 68 258 78 246 78 thin fill=cream
text 264 67.9 "Steel: 12 lakh" left size=7.4
poly 246 50 258 50 258 60 246 60 thin fill=green
text 264 49.9 "Cement: 9 lakh" left size=7.4
poly 246 32 258 32 258 42 246 42 thin fill=pink
text 264 31.9 "Bricks: 6 lakh" left size=7.4
poly 246 14 258 14 258 24 246 24 thin fill=grey
text 264 13.9 "Other: 3 lakh" left size=7.4
:::

## 1.4.3 Histogram, frequency polygon and ogives

A **histogram** shows a continuous frequency distribution. Rectangles are drawn on the class intervals without gaps. If all classes have the same width, the heights are proportional to the frequencies. If the widths are different, the heights must be proportional to the **frequency density** f/h, because the **area** stands for the frequency.

A **frequency polygon** joins the middle points of the tops of the rectangles by straight lines. A smooth curve through these points is the **frequency curve**.

:::fig Histogram and frequency polygon of the strengths of 40 cubes
type: draw
size: 460 125
arrow 82 19.6 390 19.6 navy
arrow 90 15.6 90 117.6 navy
text 388 7 "strength" right size=7
text 84 113 "f" right size=7
poly 110 19.6 156 19.6 156 43.6 110 43.6 thin fill=blue
text 133 24 "4" center bold size=7
poly 156 19.6 202 19.6 202 73.6 156 73.6 thin fill=blue
text 179 24 "9" center bold size=7
poly 202 19.6 248 19.6 248 103.6 202 103.6 thin fill=blue
text 225 24 "14" center bold size=7
poly 248 19.6 294 19.6 294 67.6 248 67.6 thin fill=blue
text 271 24 "8" center bold size=7
poly 294 19.6 340 19.6 340 49.6 294 49.6 thin fill=blue
text 317 24 "5" center bold size=7
text 110 8 "20" center size=6.6
text 156 8 "24" center size=6.6
text 202 8 "28" center size=6.6
text 248 8 "32" center size=6.6
text 294 8 "36" center size=6.6
text 340 8 "40" center size=6.6
pline 87.0 19.6 133.0 43.6 179.0 73.6 225.0 103.6 271.0 67.6 317.0 49.6 363.0 19.6 red
line 202 73.6 248 103.6 thin
line 202 103.6 248 67.6 thin
line 222.9 31.6 222.9 87.2 dash
text 264.1 99 "mode = 29.8 (dashed line)" left size=7
text 307.8 65 "frequency polygon (red)" left size=7
:::

**The mode from the histogram:** in the highest rectangle join the top corners crosswise with the corners of the neighbouring rectangles. The x-value of the crossing point is the mode.

An **ogive** is the graph of the cumulative frequencies.

- **Less-than ogive:** plot the cumulative frequency against the **upper** limit of each class. The curve rises.
- **More-than ogive:** plot the number of items that are not less than the **lower** limit. The curve falls.

**The two ogives cross at the median.**

:::fig The less-than ogive and the more-than ogive cross at the median
type: draw
size: 460 121
arrow 92 19.6 390 19.6 navy
arrow 100 15.6 100 113.6 navy
text 388 7 "strength" right size=7
text 94 109 "cf" right size=7
line 97 39.6 100 39.6 thin
text 94 35 "10" right size=6.6
line 97 59.6 100 59.6 thin
text 94 55 "20" right size=6.6
line 97 79.6 100 79.6 thin
text 94 75 "30" right size=6.6
line 97 99.6 100 99.6 thin
text 94 95 "40" right size=6.6
line 120 17.6 120 21.6 thin
text 120 8 "20" center size=6.6
line 166 17.6 166 21.6 thin
text 166 8 "24" center size=6.6
line 212 17.6 212 21.6 thin
text 212 8 "28" center size=6.6
line 258 17.6 258 21.6 thin
text 258 8 "32" center size=6.6
line 304 17.6 304 21.6 thin
text 304 8 "36" center size=6.6
line 350 17.6 350 21.6 thin
text 350 8 "40" center size=6.6
pline 120.0 19.6 166.0 27.6 212.0 45.6 258.0 73.6 304.0 89.6 350.0 99.6 red
pline 120.0 99.6 166.0 91.6 212.0 73.6 258.0 45.6 304.0 29.6 350.0 19.6 navy
circle 120 19.6 1.7 thin fill=white
circle 166 27.6 1.7 thin fill=white
circle 212 45.6 1.7 thin fill=white
circle 258 73.6 1.7 thin fill=white
circle 304 89.6 1.7 thin fill=white
circle 350 99.6 1.7 thin fill=white
circle 120 99.6 1.7 thin fill=white
circle 166 91.6 1.7 thin fill=white
circle 212 73.6 1.7 thin fill=white
circle 258 45.6 1.7 thin fill=white
circle 304 29.6 1.7 thin fill=white
circle 350 19.6 1.7 thin fill=white
line 235 19.6 235 59.6 dash
line 100 59.6 235 59.6 dash
text 240 22 "median 30" left bold size=7
text 355 95 "less than" left size=7
text 344 30 "more than" left size=7
:::

| Bar diagram | Histogram |
|---|---|
| For separate items (discrete or qualitative data) | For continuous data in classes |
| There are gaps between the bars | There are no gaps |
| Only the height has a meaning | The area has a meaning |
| The order of the bars can be changed | The order is fixed |

# 1.5 Measures of Central Tendency

An **average** is one value that represents the whole data. The values are usually crowded around it, so it is called a measure of **central tendency**. A good average is clearly defined, easy to find, based on all the values and not much affected by extreme values.

## 1.5.1 Arithmetic mean

| Data | Formula |
|---|---|
| Ungrouped | x̄ = Σx/n |
| Frequency distribution | x̄ = Σfx/N, with N = Σf |
| Short-cut method (assumed mean A) | x̄ = A + Σfd/N, with d = x − A |
| Step-deviation method | x̄ = A + h Σfd/N, with d = (x − A)/h |
| Weighted mean | x̄_{w} = Σwx/Σw |
| Combined mean of two groups | x̄ = (n_{1}x̄_{1} + n_{2}x̄_{2})/(n_{1} + n_{2}) |

In a grouped distribution x is the **mid-value** of the class.

**Properties of the mean**

- The sum of the deviations from the mean is zero: Σ(x − x̄) = Σx − n x̄ = 0.
- The sum of the squares of the deviations is least when it is taken about the mean. For any number a, Σ(x − a)^{2} = Σ(x − x̄)^{2} + n(x̄ − a)^{2}, and the last term is never negative.
- If y = a + bx, then ȳ = a + b x̄.

### Example 4: Mean by the step-deviation method

**Question.** Find the mean strength of the 40 cubes from the frequency distribution.

**Solution.** Take A = 30 and h = 4.

| Class | Mid-value x | f | d = (x − 30)/4 | fd | fd^{2} |
|---|---|---|---|---|---|
| 20–24 | 22 | 4 | −2 | −8 | 16 |
| 24–28 | 26 | 9 | −1 | −9 | 9 |
| 28–32 | 30 | 14 | 0 | 0 | 0 |
| 32–36 | 34 | 8 | 1 | 8 | 8 |
| 36–40 | 38 | 5 | 2 | 10 | 20 |
| **Total** | | **40** | | **1** | **53** |

x̄ = A + h Σfd/N = 30 + 4 × 1/40 = **30.1 N/mm^{2}**

(The last column is used later for the standard deviation. The mean of the raw values is 30.25. The small difference comes from replacing the values by mid-values.)

:::note Example 5 (missing frequencies)
The mean of the distribution below is 24.6 and the total frequency is 50. Find the missing frequencies p and q.
| Class | 0–10 | 10–20 | 20–30 | 30–40 | 40–50 |
|---|---|---|---|---|---|
| f | 5 | p | 15 | q | 6 |

Total: 5 + p + 15 + q + 6 = 50, so p + q = 24.
Mean: 5×5 + 15p + 25×15 + 35q + 45×6 = 50 × 24.6 = 1230, so 15p + 35q = 560, that is 3p + 7q = 112.
From the first equation 3p + 3q = 72. Subtract: 4q = 40. **q = 10 and p = 14.**
:::

:::note Example 6 (weighted mean)
A contractor buys 200 bags of cement at 380 rupees, 300 bags at 400 rupees and 500 bags at 360 rupees. Find the average price of a bag.
x̄_{w} = (200×380 + 300×400 + 500×360)/(200 + 300 + 500) = (76000 + 120000 + 180000)/1000 = **376 rupees**.
The simple mean of the three prices, 380 rupees, is wrong here, because the quantities are different.
:::

## 1.5.2 Median

The **median** is the middle value when the values are arranged in order. Half of the values lie below it and half above it.

**Ungrouped data:** arrange the n values in order. If n is odd, the median is the value at the place (n + 1)/2. If n is even, it is the mean of the values at the places n/2 and n/2 + 1.

**Grouped data:** the median class is the first class whose cumulative frequency is N/2 or more. Then

**Median = l + [(N/2 − c)/f] × h**

where l = lower limit of the median class, f = its frequency, h = its width, c = cumulative frequency of the class **before** it.

**Why:** N/2 − c items of the median class lie below the median. If the f items are spread evenly over the width h, they take the length (N/2 − c)h/f from l.

**Quartiles** divide the data into four equal parts, deciles into ten and percentiles into a hundred parts:

**Q_{1} = l + [(N/4 − c)/f] h,   Q_{3} = l + [(3N/4 − c)/f] h,   P_{k} = l + [(kN/100 − c)/f] h**

Here l, f and c belong to the class that contains the place. Q_{2} is the median.

### Example 7: Median and quartiles

**Question.** Find the median, the quartiles and the 90th percentile of the strengths of the 40 cubes.

**Solution.** The cumulative frequencies are 4, 13, 27, 35, 40.

**Median:** N/2 = 20. The first cf that reaches 20 is 27, so the class is 28–32.

Median = 28 + [(20 − 13)/14] × 4 = 28 + 2 = **30 N/mm^{2}**

**Q_{1}:** N/4 = 10, class 24–28. Q_{1} = 24 + [(10 − 4)/9] × 4 = **26.67**

**Q_{3}:** 3N/4 = 30, class 32–36. Q_{3} = 32 + [(30 − 27)/8] × 4 = **33.5**

**P_{90}:** 90N/100 = 36, class 36–40. P_{90} = 36 + [(36 − 35)/5] × 4 = **36.8**

So half of the cubes have a strength of more than 30 N/mm^{2}, and 10% have more than 36.8 N/mm^{2}.

## 1.5.3 Mode

The **mode** is the value that occurs most often. Data can have one mode, two modes (bimodal) or no mode.

**Grouped data:** the modal class is the class with the highest frequency. Then

**Mode = l + [(f_{1} − f_{0})/(2f_{1} − f_{0} − f_{2})] × h**

where f_{1} = frequency of the modal class, f_{0} = frequency of the class before it, f_{2} = frequency of the class after it.

**Empirical relation** (for a distribution that is only a little skewed):

**Mode = 3 Median − 2 Mean**

:::note Example 8 (mode of the cube strengths)
The highest frequency is 14, so the modal class is 28–32, with f_{0} = 9 and f_{2} = 8.
Mode = 28 + [(14 − 9)/(28 − 9 − 8)] × 4 = 28 + (5/11) × 4 = **29.82 N/mm^{2}**
Check with the empirical relation: 3 × 30 − 2 × 30.1 = 29.8. The two values agree well.
:::

:::note Example 9 (ungrouped data)
The numbers of vehicles that passed a point in ten minutes were 8, 12, 15, 11, 14, 12, 19, 13, 12, 14. Find the mean, median and mode.
In order: 8, 11, 12, 12, 12, 13, 14, 14, 15, 19. Σx = 130.
**Mean** = 130/10 = 13. **Median** = mean of the 5th and the 6th value = (12 + 13)/2 = 12.5. **Mode** = 12 (it occurs three times).
:::

## 1.5.4 Comparison of the averages

| Average | Good points | Weak points | Used for |
|---|---|---|---|
| **Mean** | Uses all values, good for algebra | Pulled by extreme values | Strength, cost, most calculations |
| **Median** | Not affected by extreme values, works with open classes | Does not use all values | Income, travel time, ordinal data |
| **Mode** | Easy to see, works for names also | May not exist or may not be unique | Most common size, most used route |

# 1.6 Measures of Dispersion

Two sets can have the same mean but be very different. **Dispersion** (variation) tells how far the values are scattered about the average. A small dispersion means uniform, reliable material.

| Type | Measures |
|---|---|
| **Absolute** (has the unit of the data) | Range, quartile deviation, mean deviation, standard deviation |
| **Relative** (a pure number, for comparison) | Coefficient of range, coefficient of quartile deviation, coefficient of variation |

## 1.6.1 Range and quartile deviation

**Range = L − S** (largest − smallest).   **Coefficient of range = (L − S)/(L + S)**

The range is easy to find, but it depends on two values only.

**Interquartile range IQR = Q_{3} − Q_{1}.   Quartile deviation = (Q_{3} − Q_{1})/2.   Coefficient = (Q_{3} − Q_{1})/(Q_{3} + Q_{1})**

For the cubes: range of the raw values = 39.8 − 22.4 = 17.4, quartile deviation = (33.5 − 26.67)/2 = 3.42, coefficient = 6.83/60.17 = 0.114.

## 1.6.2 Variance and standard deviation

The **variance** is the mean of the squares of the deviations from the mean. The **standard deviation (SD)** σ is its positive square root.

**σ^{2} = Σ(x − x̄)^{2}/n**   or, for a frequency distribution,   **σ^{2} = Σf(x − x̄)^{2}/N**

**Easier form.** Σ(x − x̄)^{2} = Σx^{2} − 2x̄Σx + n x̄^{2} = Σx^{2} − n x̄^{2}. So

**σ^{2} = Σx^{2}/n − (Σx/n)^{2}**

**Step-deviation method**, with d = (x − A)/h:

**σ = h √[Σfd^{2}/N − (Σfd/N)^{2}]**

**Sample variance.** If the data are a sample and σ^{2} of the population must be estimated, we divide by n − 1 in place of n: s^{2} = Σ(x − x̄)^{2}/(n − 1). See Module 4.

**Properties of the standard deviation**

- σ ≥ 0, and σ = 0 only if all values are equal.
- Adding the same number to all values does not change σ. If y = a + bx, then **σ_{y} = |b| σ_{x}**.
- **Combined SD** of two groups with means x̄_{1}, x̄_{2} and SDs σ_{1}, σ_{2}: with d_{1} = x̄_{1} − x̄ and d_{2} = x̄_{2} − x̄,

**σ^{2} = [n_{1}(σ_{1}^{2} + d_{1}^{2}) + n_{2}(σ_{2}^{2} + d_{2}^{2})]/(n_{1} + n_{2})**

:::note Example 10 (SD of ungrouped data)
Find the variance and the standard deviation of 8, 12, 15, 11, 14, 12, 19, 13, 12, 14.
x̄ = 13. The deviations are −5, −1, 2, −2, 1, −1, 6, 0, −1, 1.
Their squares are 25, 1, 4, 4, 1, 1, 36, 0, 1, 1, with the sum 74.
σ^{2} = 74/10 = **7.4** and σ = √7.4 = **2.72 vehicles**.
:::

:::note Example 11 (SD of the cube strengths)
From the table of the mean: Σfd = 1, Σfd^{2} = 53, N = 40, h = 4.
σ = 4 √[53/40 − (1/40)^{2}] = 4 √(1.325 − 0.000625) = 4 × 1.1508 = **4.60 N/mm^{2}**
The variance is 4.603^{2} = 21.19 (N/mm^{2})^{2}.
:::

:::note Example 12 (combined mean and SD)
60 cubes from plant A have the mean 28 and SD 3. 40 cubes from plant B have the mean 33 and SD 4. Find the mean and SD of all 100 cubes.
x̄ = (60×28 + 40×33)/100 = (1680 + 1320)/100 = **30**
d_{1} = 28 − 30 = −2 and d_{2} = 33 − 30 = 3.
σ^{2} = [60(9 + 4) + 40(16 + 9)]/100 = (780 + 1000)/100 = 17.8, so σ = **4.22**.
:::

## 1.6.3 Coefficient of variation

**CV = (σ/x̄) × 100%**

It has no unit. So it can compare sets with different means or different units. **The set with the smaller CV is more uniform (more consistent).**

For concrete, a low CV shows good quality control. For the 40 cubes CV = 4.603/30.1 × 100 = **15.3%**.

### Example 13: Which contractor is more consistent?

**Question.** The strengths (in N/mm^{2}) of five cubes from each of two contractors are A: 28, 30, 32, 29, 31 and B: 24, 36, 30, 38, 22. Who is more consistent?

**Solution.**

| A | (x − 30)^{2} | B | (x − 30)^{2} |
|---|---|---|---|
| 28 | 4 | 24 | 36 |
| 30 | 0 | 36 | 36 |
| 32 | 4 | 30 | 0 |
| 29 | 1 | 38 | 64 |
| 31 | 1 | 22 | 64 |
| **150** | **10** | **150** | **200** |

Both means are 150/5 = 30.

σ_{A} = √(10/5) = 1.414 and CV_{A} = 1.414/30 × 100 = **4.7%**

σ_{B} = √(200/5) = 6.325 and CV_{B} = 6.325/30 × 100 = **21.1%**

**Contractor A is more consistent**, although both have the same average strength.

# 1.7 Box Plot

A **box plot** (box-and-whisker plot) shows five numbers: the minimum, Q_{1}, the median, Q_{3} and the maximum.

1. Draw a box from Q_{1} to Q_{3}, and a line in it at the median.
2. Find IQR = Q_{3} − Q_{1}, the lower fence Q_{1} − 1.5 IQR and the upper fence Q_{3} + 1.5 IQR.
3. A value outside the fences is an **outlier**. It is shown by a separate point.
4. Draw the whiskers from the box to the smallest and to the largest value inside the fences.

**How to read it:** the box holds the middle 50% of the data. A long box means a large spread. If the median is not in the middle of the box, or one whisker is much longer, the data are skewed. Box plots drawn side by side are very good for comparing groups.

### Example 14: Box plot with an outlier

**Question.** The delays (in minutes) of 11 trucks at a site were 12, 15, 17, 18, 20, 21, 23, 24, 26, 28, 45. Draw the box plot and find the outliers.

**Solution.** The data are in order, n = 11.

Q_{1} is at the place (n + 1)/4 = 3, so **Q_{1} = 17**. The median is at the place 6, so **M = 21**. Q_{3} is at the place 9, so **Q_{3} = 26**.

IQR = 26 − 17 = 9, and 1.5 × 9 = 13.5

Fences: 17 − 13.5 = 3.5 and 26 + 13.5 = 39.5

**45 is more than 39.5, so it is an outlier.** The whiskers go from 17 down to 12 and from 26 up to 28.

:::fig Box plot of the delays of 11 trucks
type: draw
size: 460 79
line 56 18.6 424 18.6 navy
line 80 16.6 80 20.6 thin
text 80 7 "5" center size=6.6
line 120 16.6 120 20.6 thin
text 120 7 "10" center size=6.6
line 160 16.6 160 20.6 thin
text 160 7 "15" center size=6.6
line 200 16.6 200 20.6 thin
text 200 7 "20" center size=6.6
line 240 16.6 240 20.6 thin
text 240 7 "25" center size=6.6
line 280 16.6 280 20.6 thin
text 280 7 "30" center size=6.6
line 320 16.6 320 20.6 thin
text 320 7 "35" center size=6.6
line 360 16.6 360 20.6 thin
text 360 7 "40" center size=6.6
line 400 16.6 400 20.6 thin
text 400 7 "45" center size=6.6
line 136 42.6 176 42.6 navy
line 248 42.6 264 42.6 navy
line 136 35.6 136 49.6 navy
line 264 35.6 264 49.6 navy
poly 176 30.6 248 30.6 248 54.6 176 54.6 thin fill=blue
line 208 30.6 208 54.6 red
circle 400 42.6 2.6 fill=pink
text 136 56 "12" center size=7
text 176 56 "Q1 = 17" center size=7
text 211.2 67 "median 21" center bold size=7
text 248 56 "Q3 = 26" center size=7
text 270 37.5 "28" left size=7
text 400 50 "outlier 45" center size=7
line 356 24.6 356 66.6 dash
text 356 67 "upper fence 39.5" center size=7
:::

An outlier may be a mistake of measurement or a real, unusual case. Look for the reason before you leave it out.

# 1.8 Skewness

**Skewness** is the lack of symmetry of a distribution.

:::fig Skewness and the positions of the mean (Me), median (M) and mode (Mo)
type: draw
size: 460 97.1
line 20 31.6 150 31.6 navy
pline 21.0 31.6 22.1 32.1 23.1 33.3 24.2 35.2 25.3 37.6 26.3 40.4 27.4 43.4 28.5 46.6 29.5 50 30.6 53.3 31.7 56.7 32.7 60 33.8 63.2 34.9 66.3 35.9 69.3 37.0 72.1 38.1 74.7 39.1 77.1 40.2 79.3 41.3 81.3 42.3 83.1 43.4 84.8 44.5 86.2 45.5 87.4 46.6 88.5 47.7 89.3 48.7 90 49.8 90.5 50.9 90.9 51.9 91.1 53.0 91.1 54.1 91.1 55.1 90.9 56.2 90.6 57.3 90.2 58.3 89.7 59.4 89.1 60.5 88.4 61.5 87.6 62.6 86.8 63.7 86 64.7 85 65.8 84 66.9 83 67.9 82 69.0 80.9 70.1 79.8 71.1 78.7 72.2 77.5 73.3 76.4 74.3 75.2 75.4 74 76.5 72.9 77.5 71.7 78.6 70.6 79.7 69.4 80.7 68.3 81.8 67.1 82.9 66 83.9 64.9 85.0 63.8 86.1 62.8 87.1 61.7 88.2 60.7 89.3 59.7 90.3 58.7 91.4 57.7 92.5 56.8 93.5 55.9 94.6 55 95.7 54.1 96.7 53.3 97.8 52.5 98.9 51.7 99.9 50.9 101.0 50.1 102.1 49.4 103.1 48.7 104.2 48 105.3 47.3 106.3 46.7 107.4 46.1 108.5 45.5 109.5 44.9 110.6 44.4 111.7 43.8 112.7 43.3 113.8 42.8 114.9 42.3 115.9 41.9 117.0 41.4 118.1 41 119.1 40.6 120.2 40.2 121.3 39.8 122.3 39.4 123.4 39.1 124.5 38.8 125.5 38.4 126.6 38.1 127.7 37.8 128.7 37.5 129.8 37.3 130.9 37 131.9 36.8 133.0 36.5 134.1 36.3 135.1 36.1 136.2 35.9 137.3 35.7 138.3 35.5 139.4 35.3 140.5 35.1 141.5 34.9 142.6 34.8 143.7 34.6 144.7 34.5 145.8 34.3 146.9 34.2 147.9 34.1 149.0 34 red
line 53 31.6 53 91.1 dash
text 46 19 "Mo" center size=6.8
line 63.7 31.6 63.7 85.9 dash
text 64.7 19 "M" center size=6.8
line 69 31.6 69 80.9 dash
text 79 19 "Me" center size=6.8
text 85 7 "positively skewed" center bold size=7
line 172 31.6 302 31.6 navy
pline 173.0 32.3 174.1 32.5 175.1 32.6 176.2 32.7 177.3 32.9 178.3 33.1 179.4 33.3 180.5 33.5 181.5 33.8 182.6 34.1 183.7 34.4 184.7 34.8 185.8 35.2 186.9 35.6 187.9 36.1 189.0 36.6 190.1 37.2 191.1 37.8 192.2 38.5 193.3 39.2 194.3 40 195.4 40.9 196.5 41.8 197.5 42.8 198.6 43.8 199.7 44.9 200.7 46.1 201.8 47.3 202.9 48.6 203.9 50 205.0 51.4 206.1 52.9 207.1 54.4 208.2 56 209.3 57.7 210.3 59.3 211.4 61 212.5 62.8 213.5 64.5 214.6 66.3 215.7 68.1 216.7 69.8 217.8 71.6 218.9 73.4 219.9 75.1 221.0 76.7 222.1 78.4 223.1 79.9 224.2 81.4 225.3 82.9 226.3 84.2 227.4 85.4 228.5 86.5 229.5 87.6 230.6 88.4 231.7 89.2 232.7 89.9 233.8 90.4 234.9 90.7 235.9 90.9 237.0 91 238.1 90.9 239.1 90.7 240.2 90.4 241.3 89.9 242.3 89.2 243.4 88.4 244.5 87.6 245.5 86.5 246.6 85.4 247.7 84.2 248.7 82.9 249.8 81.4 250.9 79.9 251.9 78.4 253.0 76.7 254.1 75.1 255.1 73.4 256.2 71.6 257.3 69.8 258.3 68.1 259.4 66.3 260.5 64.5 261.5 62.8 262.6 61 263.7 59.3 264.7 57.7 265.8 56 266.9 54.4 267.9 52.9 269.0 51.4 270.1 50 271.1 48.6 272.2 47.3 273.3 46.1 274.3 44.9 275.4 43.8 276.5 42.8 277.5 41.8 278.6 40.9 279.7 40 280.7 39.2 281.8 38.5 282.9 37.8 283.9 37.2 285.0 36.6 286.1 36.1 287.1 35.6 288.2 35.2 289.3 34.8 290.3 34.4 291.4 34.1 292.5 33.8 293.5 33.5 294.6 33.3 295.7 33.1 296.7 32.9 297.8 32.7 298.9 32.6 299.9 32.5 301.0 32.3 red
line 237 31.6 237 91 dash
text 237 19 "mean = median = mode" center size=6.8
text 237 7 "symmetrical" center bold size=7
line 324 31.6 454 31.6 navy
pline 325.0 34 326.1 34.1 327.1 34.2 328.2 34.3 329.3 34.5 330.3 34.6 331.4 34.8 332.5 34.9 333.5 35.1 334.6 35.3 335.7 35.5 336.7 35.7 337.8 35.9 338.9 36.1 339.9 36.3 341.0 36.5 342.1 36.8 343.1 37 344.2 37.3 345.3 37.5 346.3 37.8 347.4 38.1 348.5 38.4 349.5 38.8 350.6 39.1 351.7 39.4 352.7 39.8 353.8 40.2 354.9 40.6 355.9 41 357.0 41.4 358.1 41.9 359.1 42.3 360.2 42.8 361.3 43.3 362.3 43.8 363.4 44.4 364.5 44.9 365.5 45.5 366.6 46.1 367.7 46.7 368.7 47.3 369.8 48 370.9 48.7 371.9 49.4 373.0 50.1 374.1 50.9 375.1 51.7 376.2 52.5 377.3 53.3 378.3 54.1 379.4 55 380.5 55.9 381.5 56.8 382.6 57.7 383.7 58.7 384.7 59.7 385.8 60.7 386.9 61.7 387.9 62.8 389.0 63.8 390.1 64.9 391.1 66 392.2 67.1 393.3 68.3 394.3 69.4 395.4 70.6 396.5 71.7 397.5 72.9 398.6 74 399.7 75.2 400.7 76.4 401.8 77.5 402.9 78.7 403.9 79.8 405.0 80.9 406.1 82 407.1 83 408.2 84 409.3 85 410.3 86 411.4 86.8 412.5 87.6 413.5 88.4 414.6 89.1 415.7 89.7 416.7 90.2 417.8 90.6 418.9 90.9 419.9 91.1 421.0 91.1 422.1 91.1 423.1 90.9 424.2 90.5 425.3 90 426.3 89.3 427.4 88.5 428.5 87.4 429.5 86.2 430.6 84.8 431.7 83.1 432.7 81.3 433.8 79.3 434.9 77.1 435.9 74.7 437.0 72.1 438.1 69.3 439.1 66.3 440.2 63.2 441.3 60 442.3 56.7 443.4 53.3 444.5 50 445.5 46.6 446.6 43.4 447.7 40.4 448.7 37.6 449.8 35.2 450.9 33.3 451.9 32.1 453.0 31.6 red
line 421 31.6 421 91.1 dash
text 428 19 "Mo" center size=6.8
line 410.3 31.6 410.3 85.9 dash
text 409.3 19 "M" center size=6.8
line 405 31.6 405 80.9 dash
text 395 19 "Me" center size=6.8
text 389 7 "negatively skewed" center bold size=7
:::

| Distribution | Position of the averages | Longer tail |
|---|---|---|
| Symmetrical | Mean = Median = Mode | None |
| Positively skewed | Mean > Median > Mode | On the right |
| Negatively skewed | Mean < Median < Mode | On the left |

**Measures of skewness**

- **Karl Pearson's coefficient:** S_{k} = (Mean − Mode)/σ, or S_{k} = 3(Mean − Median)/σ if the mode is not clear.
- **Bowley's coefficient:** S_{B} = (Q_{3} + Q_{1} − 2 Median)/(Q_{3} − Q_{1}). It lies between −1 and 1 and is used with open classes.
- **Coefficient based on moments:** γ_{1} = μ_{3}/σ^{3}, and β_{1} = μ_{3}^{2}/μ_{2}^{3}.

:::note Example 15 (skewness of the cube strengths)
Mean 30.1, median 30, mode 29.82, σ = 4.60, Q_{1} = 26.67, Q_{3} = 33.5.
Pearson: S_{k} = (30.1 − 29.82)/4.60 = **0.06**.
Bowley: S_{B} = (33.5 + 26.67 − 60)/(33.5 − 26.67) = 0.17/6.83 = **0.02**.
Both are positive but almost zero. The strengths are nearly symmetrical.
:::

# 1.9 Moments and Kurtosis

## 1.9.1 Moments

The r-th **central moment** is the mean of the r-th powers of the deviations from the mean:

**μ_{r} = Σf(x − x̄)^{r}/N**

So μ_{1} = 0 and μ_{2} = σ^{2}. The r-th moment about any point A is **μ'_{r} = Σf(x − A)^{r}/N**. The central moments follow from it:

**μ_{2} = μ'_{2} − μ'_{1}^{2}**

**μ_{3} = μ'_{3} − 3μ'_{2}μ'_{1} + 2μ'_{1}^{3}**

**μ_{4} = μ'_{4} − 4μ'_{3}μ'_{1} + 6μ'_{2}μ'_{1}^{2} − 3μ'_{1}^{4}**

## 1.9.2 Kurtosis

**Kurtosis** tells how peaked a distribution is and how heavy its tails are, compared with the normal curve.

**β_{2} = μ_{4}/μ_{2}^{2}   and   γ_{2} = β_{2} − 3**

| Type | β_{2} | Shape |
|---|---|---|
| **Leptokurtic** | More than 3 | High peak, heavy tails |
| **Mesokurtic** | Equal to 3 | The normal curve |
| **Platykurtic** | Less than 3 | Flat top, light tails |

:::fig Three curves with different kurtosis
type: draw
size: 460 90.5
line 60 7 370 7 navy
pline 68.0 7.1 70.4 7.1 72.9 7.2 75.3 7.2 77.8 7.2 80.2 7.3 82.7 7.3 85.2 7.4 87.6 7.5 90.0 7.6 92.5 7.7 95.0 7.8 97.4 8 99.8 8.2 102.3 8.4 104.8 8.6 107.2 8.9 109.7 9.1 112.1 9.5 114.5 9.9 117.0 10.3 119.5 10.7 121.9 11.3 124.4 11.9 126.8 12.5 129.2 13.2 131.7 14 134.1 14.8 136.6 15.7 139.1 16.7 141.5 17.8 143.9 18.9 146.4 20.1 148.9 21.4 151.3 22.8 153.8 24.2 156.2 25.7 158.6 27.3 161.1 28.9 163.6 30.5 166.0 32.3 168.4 34 170.9 35.7 173.3 37.5 175.8 39.3 178.2 41 180.7 42.7 183.2 44.4 185.6 46 188.1 47.6 190.5 49.1 192.9 50.4 195.4 51.7 197.8 52.9 200.3 53.9 202.8 54.8 205.2 55.5 207.7 56.1 210.1 56.5 212.6 56.8 215.0 56.9 217.4 56.8 219.9 56.5 222.3 56.1 224.8 55.5 227.2 54.8 229.7 53.9 232.2 52.9 234.6 51.7 237.1 50.4 239.5 49.1 241.9 47.6 244.4 46 246.9 44.4 249.3 42.7 251.8 41 254.2 39.3 256.6 37.5 259.1 35.7 261.6 34 264.0 32.3 266.4 30.5 268.9 28.9 271.4 27.3 273.8 25.7 276.2 24.2 278.7 22.8 281.1 21.4 283.6 20.1 286.0 18.9 288.5 17.8 291.0 16.7 293.4 15.7 295.9 14.8 298.3 14 300.8 13.2 303.2 12.5 305.6 11.9 308.1 11.3 310.6 10.7 313.0 10.3 315.4 9.9 317.9 9.5 320.4 9.1 322.8 8.9 325.2 8.6 327.7 8.4 330.1 8.2 332.6 8 335.1 7.8 337.5 7.7 339.9 7.6 342.4 7.5 344.9 7.4 347.3 7.3 349.8 7.3 352.2 7.2 354.6 7.2 357.1 7.2 359.5 7.1 362.0 7.1 navy
pline 68.0 7.6 70.4 7.6 72.9 7.7 75.3 7.8 77.8 7.9 80.2 8 82.7 8.1 85.2 8.2 87.6 8.3 90.0 8.4 92.5 8.6 95.0 8.7 97.4 8.9 99.8 9.1 102.3 9.3 104.8 9.6 107.2 9.8 109.7 10.1 112.1 10.4 114.5 10.7 117.0 11.1 119.5 11.5 121.9 11.9 124.4 12.4 126.8 12.9 129.2 13.4 131.7 14 134.1 14.7 136.6 15.4 139.1 16.1 141.5 16.9 143.9 17.8 146.4 18.8 148.9 19.8 151.3 20.9 153.8 22.1 156.2 23.4 158.6 24.8 161.1 26.2 163.6 27.8 166.0 29.5 168.4 31.3 170.9 33.2 173.3 35.2 175.8 37.4 178.2 39.7 180.7 42.1 183.2 44.7 185.6 47.3 188.1 50.1 190.5 53.1 192.9 56.1 195.4 59.3 197.8 62.6 200.3 65.9 202.8 69.3 205.2 72.7 207.7 76 210.1 79.3 212.6 82.3 215.0 84.5 217.4 82.3 219.9 79.3 222.3 76 224.8 72.7 227.2 69.3 229.7 65.9 232.2 62.6 234.6 59.3 237.1 56.1 239.5 53.1 241.9 50.1 244.4 47.3 246.9 44.7 249.3 42.1 251.8 39.7 254.2 37.4 256.6 35.2 259.1 33.2 261.6 31.3 264.0 29.5 266.4 27.8 268.9 26.2 271.4 24.8 273.8 23.4 276.2 22.1 278.7 20.9 281.1 19.8 283.6 18.8 286.0 17.8 288.5 16.9 291.0 16.1 293.4 15.4 295.9 14.7 298.3 14 300.8 13.4 303.2 12.9 305.6 12.4 308.1 11.9 310.6 11.5 313.0 11.1 315.4 10.7 317.9 10.4 320.4 10.1 322.8 9.8 325.2 9.6 327.7 9.3 330.1 9.1 332.6 8.9 335.1 8.7 337.5 8.6 339.9 8.4 342.4 8.3 344.9 8.2 347.3 8.1 349.8 8 352.2 7.9 354.6 7.8 357.1 7.7 359.5 7.6 362.0 7.6 red
pline 68.0 7.5 70.4 7.6 72.9 7.7 75.3 7.8 77.8 7.9 80.2 8 82.7 8.1 85.2 8.3 87.6 8.4 90.0 8.6 92.5 8.8 95.0 9.1 97.4 9.4 99.8 9.8 102.3 10.2 104.8 10.6 107.2 11.2 109.7 11.8 112.1 12.5 114.5 13.3 117.0 14.3 119.5 15.3 121.9 16.5 124.4 17.8 126.8 19.2 129.2 20.8 131.7 22.4 134.1 24.1 136.6 25.9 139.1 27.6 141.5 29.3 143.9 30.9 146.4 32.4 148.9 33.8 151.3 34.9 153.8 36 156.2 36.8 158.6 37.5 161.1 38.1 163.6 38.5 166.0 38.9 168.4 39.1 170.9 39.3 173.3 39.5 175.8 39.6 178.2 39.6 180.7 39.7 183.2 39.7 185.6 39.7 188.1 39.7 190.5 39.7 192.9 39.7 195.4 39.7 197.8 39.7 200.3 39.7 202.8 39.7 205.2 39.7 207.7 39.7 210.1 39.7 212.6 39.7 215.0 39.8 217.4 39.7 219.9 39.7 222.3 39.7 224.8 39.7 227.2 39.7 229.7 39.7 232.2 39.7 234.6 39.7 237.1 39.7 239.5 39.7 241.9 39.7 244.4 39.7 246.9 39.7 249.3 39.7 251.8 39.6 254.2 39.6 256.6 39.5 259.1 39.3 261.6 39.1 264.0 38.9 266.4 38.5 268.9 38.1 271.4 37.5 273.8 36.8 276.2 36 278.7 34.9 281.1 33.8 283.6 32.4 286.0 30.9 288.5 29.3 291.0 27.6 293.4 25.9 295.9 24.1 298.3 22.4 300.8 20.8 303.2 19.2 305.6 17.8 308.1 16.5 310.6 15.3 313.0 14.3 315.4 13.3 317.9 12.5 320.4 11.8 322.8 11.2 325.2 10.6 327.7 10.2 330.1 9.8 332.6 9.4 335.1 9.1 337.5 8.8 339.9 8.6 342.4 8.4 344.9 8.3 347.3 8.1 349.8 8 352.2 7.9 354.6 7.8 357.1 7.7 359.5 7.6 362.0 7.5 gold
text 231 76.4 "leptokurtic (red): more than 3" left size=7
text 259 48.4 "mesokurtic (blue): equal to 3" left size=7
text 307 32.4 "platykurtic (yellow): less than 3" left size=7
:::

### Example 16: Skewness and kurtosis from moments

**Question.** The first four moments of a distribution about the value 10 are 1, 5, 14 and 62. Find the mean, the central moments, β_{1} and β_{2}, and comment on the shape.

**Solution.** Mean = A + μ'_{1} = 10 + 1 = **11**

μ_{2} = 5 − 1^{2} = **4**, so σ = 2

μ_{3} = 14 − 3×5×1 + 2×1 = **1**

μ_{4} = 62 − 4×14×1 + 6×5×1 − 3×1 = 62 − 56 + 30 − 3 = **33**

β_{1} = μ_{3}^{2}/μ_{2}^{3} = 1/64 = **0.0156**, and γ_{1} = μ_{3}/σ^{3} = 1/8 = **0.125**

β_{2} = μ_{4}/μ_{2}^{2} = 33/16 = **2.06**

γ_{1} is positive and small: the distribution is slightly skewed to the right. β_{2} < 3: it is **platykurtic**.

:::note Example 17 (kurtosis of the cube strengths)
With d = (x − 30)/4: Σfd = 1, Σfd^{2} = 53, Σfd^{3} = 7, Σfd^{4} = 161, N = 40.
The moments of d about 0 are 0.025, 1.325, 0.175 and 4.025.
μ_{2} = 1.325 − 0.0006 = 1.3244
μ_{3} = 0.175 − 3 × 1.325 × 0.025 + 2 × 0.025^{3} = 0.0757
μ_{4} = 4.025 − 4 × 0.175 × 0.025 + 6 × 1.325 × 0.025^{2} − 3 × 0.025^{4} = 4.0125
β_{1} = 0.0757^{2}/1.3244^{3} = **0.0025** and β_{2} = 4.0125/1.3244^{2} = **2.29**.
β_{1} and β_{2} do not change with the scale, so these are also the values for the strengths: nearly symmetrical and platykurtic.
:::

## 1.9.3 The same work with a computer

Python has these measures ready to use. The program gives the results for the ten vehicle counts.

```python
import statistics as st
x = [8, 12, 15, 11, 14, 12, 19, 13, 12, 14]
print("mean  ", st.mean(x))
print("median", st.median(x))
print("mode  ", st.mode(x))
print("var   ", st.pvariance(x))
print("SD    ", round(st.pstdev(x), 3))
print("CV    ", round(100 * st.pstdev(x) / st.mean(x), 2), "%")
```

```text
mean   13
median 12.5
mode   12
var    7.4
SD     2.72
CV     20.93 %
```

:::note Common mistakes in this module
Using the class limits of inclusive classes. First change them to boundaries.
Using the cf of the median class in the formula. The c is the cf of the class before it.
Forgetting to multiply by h in the step-deviation method (once in σ, twice in σ^{2}).
Comparing two sets by σ when their means are different. Use the CV.
Drawing gaps in a histogram, or heights proportional to f when the class widths are different.
:::

# 1.10 Practice (with answers)

:::panel
1. **Name the scale: condition of a road (good, fair, poor), soil type, temperature in °C, weight.** Ordinal, nominal, interval, ratio.
2. **An item is 18% of a total. Find its angle in a pie chart.** 0.18 × 360° = 64.8°.
3. **Find the mean, median and mode of 5, 7, 7, 9, 12.** 8, 7, 7.
4. **Σx = 200, Σx^{2} = 4100, n = 10. Find the SD.** √(410 − 400) = 3.16.
5. **Mean 50 and CV 12%. Find the SD.** 0.12 × 50 = 6.
6. **All values are increased by 5. What happens to the mean and SD?** The mean increases by 5, the SD stays the same.
7. **All values are doubled. What happens to the variance?** It becomes four times as large.
8. **Mean 40, median 42, SD 6. Find the skewness.** 3(40 − 42)/6 = −1: negatively skewed.
9. **Q_{1} = 20, median = 26, Q_{3} = 40. Find Bowley's coefficient.** (60 − 52)/20 = 0.4.
10. **μ_{2} = 5 and μ_{4} = 75. What is the kurtosis?** 75/25 = 3: mesokurtic.
:::

# Quick Revision

:::panel
- Data: primary or secondary, qualitative or quantitative, discrete or continuous.
- Scales: nominal, ordinal, interval, ratio.
- Bar diagram: gaps, height counts. Histogram: no gaps, area counts. The ogives cross at the median.
- Mean = A + hΣfd/N. Median = l + (N/2 − c)h/f. Mode = l + (f_{1} − f_{0})h/(2f_{1} − f_{0} − f_{2}).
- Mode = 3 Median − 2 Mean.
- σ = h√[Σfd^{2}/N − (Σfd/N)^{2}]. CV = 100σ/x̄: the smaller, the more consistent.
- Box plot: Q_{1}, median, Q_{3}, fences at 1.5 IQR, points outside are outliers.
- Skewness: (Mean − Mode)/σ or 3(Mean − Median)/σ or μ_{3}/σ^{3}.
- Kurtosis: β_{2} = μ_{4}/μ_{2}^{2}. More than 3 leptokurtic, 3 mesokurtic, less than 3 platykurtic.
:::

# 1.11 Important Exam Questions

:::panel
1. Explain the role of statistics in civil engineering with examples.
2. Distinguish between primary and secondary data, and between discrete and continuous data.
3. Explain the four scales of measurement with examples.
4. Form a frequency distribution from given raw data and draw the histogram and the frequency polygon.
5. Draw a pie chart and a bar diagram for given data.
6. Draw the two ogives and find the median from the graph.
7. Find the mean, median and mode of a grouped distribution.
8. Find the missing frequencies when the mean (or the median) is given.
9. Find the standard deviation and the coefficient of variation of grouped data.
10. Two sets of test results are given. Find which one is more consistent.
11. Find the combined mean and the combined standard deviation of two groups.
12. What is a box plot? Draw it for given data and find the outliers.
13. Explain skewness. Find Karl Pearson's and Bowley's coefficients for given data.
14. The first four moments about a point are given. Find β_{1} and β_{2} and comment on the shape.
15. Explain the three types of kurtosis with a figure.
:::

---
code: BAIL504
subject: Data Visualization Lab
scheme: VTU 2022 Scheme
module: 3
title: Analysis of a Sales Dataset (Experiment 9)
syllabus: Expt 9: choropleth map of the highest revenue state, line chart of revenue by month, bins of size 10 for age, donut chart of revenue share per region, butterfly chart of female and male revenue by product category, calculated field for the average revenue per state with profitable and non-profitable states, and a dashboard. (VTU gives a list of 12 experiments for this lab. They are grouped here in five parts.)
---

# 3.1 Experiment 9: The Dataset

**Aim:** To analyse the revenue of a sales dataset and to show it with a map, a line chart, a histogram, a donut chart, a butterfly chart, calculated fields and a dashboard.

**Software:** Tableau

The table below is a small practice dataset. Type it in Excel, save it as *sales.xlsx* and connect Tableau to it. The large dataset of your college has the same kind of columns, so the steps are the same.

| Order | Date | State | Region | Gender | Age | Category | Revenue | Cost |
|---|---|---|---|---|---|---|---|---|
| 1 | 05-01-2025 | Karnataka | South | F | 24 | Clothing | 12000 | 9000 |
| 2 | 18-01-2025 | Maharashtra | West | M | 35 | Bikes | 45000 | 34000 |
| 3 | 09-02-2025 | Delhi | North | M | 41 | Accessories | 8000 | 5000 |
| 4 | 21-02-2025 | Tamil Nadu | South | F | 29 | Bikes | 38000 | 30000 |
| 5 | 11-03-2025 | West Bengal | East | M | 52 | Clothing | 9000 | 9500 |
| 6 | 27-03-2025 | Karnataka | South | M | 33 | Bikes | 52000 | 40000 |
| 7 | 08-04-2025 | Gujarat | West | F | 46 | Accessories | 11000 | 7000 |
| 8 | 19-04-2025 | Delhi | North | F | 27 | Clothing | 15000 | 11000 |
| 9 | 06-05-2025 | Maharashtra | West | F | 38 | Accessories | 14000 | 9000 |
| 10 | 23-05-2025 | Odisha | East | F | 22 | Accessories | 6000 | 6500 |
| 11 | 04-06-2025 | Tamil Nadu | South | M | 57 | Clothing | 10000 | 8000 |
| 12 | 25-06-2025 | Karnataka | South | F | 31 | Accessories | 16000 | 10000 |

**Preparation**

1. **Connect** → Microsoft Excel → *sales.xlsx* → drag the sheet to the canvas.
2. Check the types: Date = date, State = geographic role **State/Province**, Revenue, Cost and Age = number.
3. Create the calculated field **Profit**:

```
[Revenue] - [Cost]
```

4. Click **Sheet 1**. Use a new sheet for every chart and rename it.

**Totals for checking your work**

| Total | Value |
|---|---|
| Number of orders | 12 |
| Total revenue | ₹2,36,000 |
| Total cost | ₹1,79,000 |
| Total profit | ₹57,000 |
| Profit margin | 24.2% |

# 3.2 Choropleth Map of the Highest Revenue State

**Task (i):** Create a choropleth map (fill the map) to spot the state that has the highest revenue.

A **choropleth map** fills each region with a colour. The depth of the colour shows the value.

## 3.2.1 Procedure for the map

1. New sheet. Rename it **Map**.
2. Double-click **State**. Tableau draws a map with a dot for each state.
3. If some states are not found, click the message *unknown* at the bottom right → **Edit Locations** → Country = India → match the names.
4. On the Marks card change the type from Automatic to **Map** (filled map).
5. Drag **Revenue** to **Colour**. The aggregation is SUM(Revenue).
6. Colour → **Edit Colours** → choose a palette with one colour from light to dark.
7. Drag **State** and **Revenue** to **Label**.
8. To mark the highest state, create the calculated field **Highest State**:

```
IF SUM([Revenue]) = WINDOW_MAX(SUM([Revenue]))
THEN "Highest" ELSE "Other" END
```

9. Drag it to **Colour** → right-click the pill → **Compute Using** → **State**. Give the value *Highest* a strong colour.
10. Title: *Karnataka has the highest revenue*.

:::fig Expected result: states shaded by revenue (sketch, not to scale)
type: draw
size: 460 171
poly 158 141 234 141 234 165 158 165 thin fill=lav
text 196 154.4 "Delhi" center size=6.6
text 196 146 "₹23,000" center size=6.6
poly 82 107 158 107 158 131 82 131 thin fill=lav
text 120 120.4 "Gujarat" center size=6.6
text 120 112 "₹11,000" center size=6.6
poly 262 103 338 103 338 127 262 127 thin fill=white
text 300 116.4 "West Bengal" center size=6.6
text 300 108 "₹9,000" center size=6.6
poly 238 75 314 75 314 99 238 99 thin fill=white
text 276 88.4 "Odisha" center size=6.6
text 276 80 "₹6,000" center size=6.6
poly 120 71 196 71 196 95 120 95 thin fill=blue
text 158 84.4 "Maharashtra" center size=6.6
text 158 76 "₹59,000" center size=6.6
poly 134 37 210 37 210 61 134 61 thin fill=cream
text 172 50.4 "Karnataka" center bold size=6.6
text 172 42 "₹80,000" center bold size=6.6
poly 174 7 250 7 250 31 174 31 thin fill=blue
text 212 20.4 "Tamil Nadu" center size=6.6
text 212 12 "₹48,000" center size=6.6
poly 374 98 386 98 386 108 374 108 thin fill=cream
text 390 100.2 "highest" left size=6.6
poly 374 80 386 80 386 90 374 90 thin fill=blue
text 390 82.2 "above 40,000" left size=6.6
poly 374 62 386 62 386 72 374 72 thin fill=lav
text 390 64.2 "10,000 to 40,000" left size=6.6
poly 374 44 386 44 386 54 374 54 thin fill=white
text 390 46.2 "below 10,000" left size=6.6
:::

| State | Revenue (₹) | Share |
|---|---|---|
| Karnataka | 80,000 | 33.9% |
| Maharashtra | 59,000 | 25.0% |
| Tamil Nadu | 48,000 | 20.3% |
| Delhi | 23,000 | 9.7% |
| Gujarat | 11,000 | 4.7% |
| West Bengal | 9,000 | 3.8% |
| Odisha | 6,000 | 2.5% |

**Result:** **Karnataka** has the highest revenue, ₹80,000, which is 33.9% of the total.

**Take care:** a large state looks important only because of its size. Always add labels.

# 3.3 Line Chart of Revenue by Month

**Task (ii):** Create a line chart to show the revenue based on the month of the year.

## 3.3.1 Procedure for the line chart

1. New sheet: **Monthly Revenue**.
2. Drag **Date** to **Columns**. Click the arrow of the pill and choose **Month** from the first group (discrete, blue).
3. Drag **Revenue** to **Rows**.
4. On the Marks card choose **Line**.
5. Click **Colour** → Markers → choose the line with dots. Drag Revenue to **Label**.
6. Right-click the axis → **Format** → Numbers → Currency (Custom), prefix ₹, no decimals.
7. Analytics pane → drag **Average Line** to the view → Table.
8. Write the title.

:::fig Expected result: revenue by month
type: draw
size: 460 134
line 52 18.4 430 18.4 navy
text 47 15.6 "0" right size=6.6
line 52 47.7 430 47.7 cons
text 47 44.9 "20" right size=6.6
line 52 77.1 430 77.1 cons
text 47 74.3 "40" right size=6.6
line 52 106.4 430 106.4 cons
text 47 103.6 "60" right size=6.6
text 67 7 "January" center size=6.6
text 136.6 7 "February" center size=6.6
text 206.2 7 "March" center size=6.6
text 275.8 7 "April" center size=6.6
text 345.4 7 "May" center size=6.6
text 415 7 "June" center size=6.6
pline 67.0 102 136.6 85.9 206.2 107.9 275.8 56.5 345.4 47.7 415.0 56.5 thick
circle 67 102 2.2 thin fill=white
text 67 107.6 "57" center bold size=6.4
circle 136.6 85.9 2.2 thin fill=white
text 136.6 91.5 "46" center bold size=6.4
circle 206.2 107.9 2.2 thin fill=white
text 206.2 113.5 "61" center bold size=6.4
circle 275.8 56.5 2.2 thin fill=white
text 282.8 62.1 "26" center bold size=6.4
circle 345.4 47.7 2.2 thin fill=white
text 345.4 53.3 "20" center bold size=6.4
circle 415 56.5 2.2 thin fill=white
text 415 62.1 "26" center bold size=6.4
text 52 122 "Revenue (₹ thousand)" left italic size=6.6
:::

:::note Example 1 (Average and growth)
**Question.** Find the average revenue per month and the change from February to March.

**Solution.**

**Average** = 2,36,000/6 = **₹39,333**

**Change** = 61,000 − 46,000 = ₹15,000

**Growth** = 15,000/46,000 = **32.6%**

January, February and March are above the average. April, May and June are below it.
:::

**Discrete or continuous month?** The blue pill MONTH(Date) adds the same month of all years together. The green pill (Month and year) keeps the years separate. For a dataset of several years, use the green one to see the trend.

**Result:** The revenue was highest in **March** (₹61,000) and lowest in **May** (₹20,000).

# 3.4 Bins of Size 10 for Age

**Task (iii):** Create a bin of size 10 for the age measure to create a new dimension to show the revenue.

A **bin** groups the values of a measure into equal steps. It changes a measure into a dimension. A chart of bins is a **histogram**.

## 3.4.1 Procedure for the bins

1. In the Data pane right-click **Age** → **Create** → **Bins**.
2. Name: **Age (bin)**. **Size of bins: 10**. Click OK. The new field appears under the dimensions.
3. New sheet: **Age Groups**. Drag **Age (bin)** to Columns.
4. Drag **Revenue** to Rows. For the number of customers use COUNT(Order) instead.
5. Drag Revenue to Label.
6. To write 20–29 in place of 20: right-click the header → **Edit Alias**.

:::fig Expected result: revenue of each age group (bin size 10)
type: draw
size: 460 112.4
text 47 16 "0" right size=6.6
line 52 39.6 440 39.6 cons
text 47 36.8 "40" right size=6.6
line 52 60.4 440 60.4 cons
text 47 57.6 "80" right size=6.6
line 52 81.2 440 81.2 cons
text 47 78.4 "120" right size=6.6
poly 73.3 18.8 127.7 18.8 127.7 55.7 73.3 55.7 thin fill=green
text 100.5 59.3 "71" center bold size=6.6
text 100.5 7 "20–29" center size=6.6
poly 170.3 18.8 224.7 18.8 224.7 84.8 170.3 84.8 thin fill=green
text 197.5 88.4 "127" center bold size=6.6
text 197.5 7 "30–39" center size=6.6
poly 267.3 18.8 321.7 18.8 321.7 28.7 267.3 28.7 thin fill=green
text 294.5 32.3 "19" center bold size=6.6
text 294.5 7 "40–49" center size=6.6
poly 364.3 18.8 418.7 18.8 418.7 28.7 364.3 28.7 thin fill=green
text 391.5 32.3 "19" center bold size=6.6
text 391.5 7 "50–59" center size=6.6
line 52 18.8 440 18.8 navy
text 52 100.4 "Revenue (₹ thousand)" left italic size=6.6
:::

| Age group | Customers | Revenue (₹) | Revenue per customer (₹) |
|---|---|---|---|
| 20–29 | 4 | 71,000 | 17,750 |
| 30–39 | 4 | 1,27,000 | 31,750 |
| 40–49 | 2 | 19,000 | 9,500 |
| 50–59 | 2 | 19,000 | 9,500 |

The same bin with a formula:

```
INT([Age] / 10) * 10
```

*Check:* for the age 38, 38/10 = 3.8, INT gives 3, and 3 × 10 = 30. So the customer is in the group 30–39.

**Result:** The group **30–39** gives the highest revenue, ₹1,27,000 (53.8%), though the group 20–29 has the same number of customers.

# 3.5 Donut Chart of Revenue per Region

**Task (iv):** Create a donut chart view to show the percentage of revenue per region by creating a zero axis.

Tableau has no ready donut chart. It is made of **two marks on a dual axis**: a pie, and a white circle in front of it.

## 3.5.1 Procedure for the donut chart

1. New sheet: **Region Donut**.
2. Create the calculated field **Zero Axis**:

```
0
```

3. Drag **Zero Axis** to **Rows** two times. Change both to **Minimum** (MIN(Zero Axis)). Two empty graphs appear.
4. On the first Marks card choose **Pie**. Drag **Region** to **Colour** and **Revenue** to **Angle**. Increase the size.
5. Drag **Revenue** to **Label** → right-click the pill → **Quick Table Calculation** → **Percent of Total**. Drag **Region** to Label as well.
6. On the second Marks card choose **Circle**. Remove its fields. Make the size smaller and the colour **white**.
7. Drag **Revenue** to Label of the circle, to write the total in the centre.
8. Right-click the second pill on Rows → **Dual Axis**. The white circle comes in front of the pie.
9. Right-click both axes → untick **Show Header**. Format → Lines → remove the zero line and grid lines.

:::fig Expected result: share of revenue per region
type: draw
size: 460 111.2
poly 230 51 230 95 234.5 94.8 239 94.1 243.4 92.9 247.7 91.3 251.7 89.3 255.6 86.8 259.1 84 262.4 80.8 265.3 77.3 267.8 73.6 269.9 69.5 271.6 65.3 272.9 61 273.7 56.5 274 52 273.9 47.4 273.3 42.9 272.2 38.5 270.7 34.2 268.7 30.1 266.4 26.2 263.6 22.6 260.5 19.3 257.1 16.3 253.4 13.7 249.4 11.5 245.2 9.7 240.9 8.4 236.4 7.5 231.9 7 227.4 7.1 222.9 7.6 218.4 8.6 thin fill=blue
text 281.5 41.3 "South: 54.2%" left size=6.6
poly 230 51 218.4 8.6 214.1 10 209.9 11.8 206 14.1 202.3 16.8 198.9 19.8 195.9 23.2 193.2 26.9 190.9 30.8 189 35 187.6 39.3 186.6 43.7 186.1 48.3 186 52.8 186.5 57.4 187.4 61.8 188.7 66.2 190.5 70.4 192.7 74.3 thin fill=cream
text 181.6 29.3 "West: 29.7%" right size=6.6
poly 230 51 192.7 74.3 195.3 78 198.2 81.4 201.5 84.5 205 87.2 208.9 89.6 212.9 91.5 thin fill=green
text 196.3 87.8 "North: 9.7%" right size=6.6
poly 230 51 212.9 91.5 217 93 221.3 94.1 225.6 94.8 230 95 thin fill=pink
text 219.7 99.2 "East: 6.4%" right size=6.6
circle 230 51 24 thin fill=white
text 230 52.4 "Total" center bold size=7.0
text 230 44 "₹2,36,000" center bold size=7.0
:::

:::note Example 2 (Angles of the slices)
**Question.** Find the angle of each slice of the donut.

**Solution.**

Angle = 360° × revenue of the region/total revenue

| Region | Revenue (₹) | Share | Angle |
|---|---|---|---|
| South | 1,28,000 | 54.2% | 195.3° |
| West | 70,000 | 29.7% | 106.8° |
| North | 23,000 | 9.7% | 35.1° |
| East | 15,000 | 6.4% | 22.9° |

The sum of the angles is 360°, so the values are right.
:::

**Result:** The **South** gives 54.2% of the revenue and the East only 6.4%.

# 3.6 Butterfly Chart by Product Category

**Task (v):** Create a butterfly chart by reversing the bar chart to compare female and male revenue based on the product category.

A **butterfly chart** (tornado chart) has two bar charts with a common centre. The left bars are reversed.

## 3.6.1 Procedure for the butterfly chart

1. Create two calculated fields:

```
Female Revenue :  IF [Gender] = "F" THEN [Revenue] END
Male Revenue   :  IF [Gender] = "M" THEN [Revenue] END
```

2. New sheet: **Butterfly**. Drag **Category** to **Rows**.
3. Drag **Female Revenue** and then **Male Revenue** to **Columns**. Two bar charts stand side by side.
4. Right-click the axis of Female Revenue → **Edit Axis** → tick **Reversed**. The bars now grow to the left.
5. To put the names in the middle, drag **Zero Axis** (minimum) to Columns between the two pills. On its Marks card choose **Text**, drag Category to Text, and hide the header of the rows.
6. Give a different colour to each side. Show the labels.
7. Set the **same range** on both axes, for example 0 to 1,00,000, so that the lengths can be compared.
8. Hide the axes and the grid lines. Sort the categories by the total revenue.

:::fig Expected result: butterfly chart of revenue by category
type: draw
size: 460 93.6
text 230 59.2 "Bikes" center bold size=7
poly 145.1 55 196 55 196 69 145.1 69 thin fill=pink
text 141.1 59.2 "38,000" right size=6.6
poly 264 55 394 55 394 69 264 69 thin fill=blue
text 398 59.2 "97,000" left size=6.6
text 230 35.2 "Accessories" center bold size=7
poly 133 31 196 31 196 45 133 45 thin fill=pink
text 129 35.2 "47,000" right size=6.6
poly 264 31 274.7 31 274.7 45 264 45 thin fill=blue
text 278.7 35.2 "8,000" left size=6.6
text 230 11.2 "Clothing" center bold size=7
poly 159.8 7 196 7 196 21 159.8 21 thin fill=pink
text 155.8 11.2 "27,000" right size=6.6
poly 264 7 289.5 7 289.5 21 264 21 thin fill=blue
text 293.5 11.2 "19,000" left size=6.6
text 140 81.6 "Female revenue (₹)" center bold size=7
text 320 81.6 "Male revenue (₹)" center bold size=7
:::

| Category | Female (₹) | Male (₹) | Total (₹) | Share of female |
|---|---|---|---|---|
| Bikes | 38,000 | 97,000 | 1,35,000 | 28.1% |
| Accessories | 47,000 | 8,000 | 55,000 | 85.5% |
| Clothing | 27,000 | 19,000 | 46,000 | 58.7% |

**Result:** Male customers spend most on **bikes**. Female customers spend more on **accessories** and **clothing**.

# 3.7 Average Revenue per State

**Task (vi):** Create a calculated field to show the average revenue per state and display profitable and non-profitable states.

## 3.7.1 Procedure for the average revenue

1. Create the calculated field **Average Revenue per State**:

```
{ FIXED [State] : AVG([Revenue]) }
```

2. Create the calculated field **Profit Status**:

```
IF { FIXED [State] : SUM([Profit]) } > 0
THEN "Profitable" ELSE "Non-profitable" END
```

3. New sheet: **State Average**. Drag **State** to Rows and **Average Revenue per State** to Columns. Change the aggregation to **Average**.
4. Drag **Profit Status** to **Colour**. Green for profitable, red for non-profitable.
5. Sort in descending order. Show the labels.
6. Analytics pane → **Reference line** → average of the table.

:::fig Expected result: average revenue per state (₹); pink = non-profitable
type: draw
size: 460 132
poly 120 112.5 390 112.5 390 123.5 120 123.5 thin fill=green
text 114 115.2 "Maharashtra" right size=6.8
text 395 115.2 "29,500" left bold size=6.8
poly 120 95.5 364.1 95.5 364.1 106.5 120 106.5 thin fill=green
text 114 98.2 "Karnataka" right size=6.8
text 369.1 98.2 "26,667" left bold size=6.8
poly 120 78.5 339.7 78.5 339.7 89.5 120 89.5 thin fill=green
text 114 81.2 "Tamil Nadu" right size=6.8
text 344.7 81.2 "24,000" left bold size=6.8
poly 120 61.5 225.3 61.5 225.3 72.5 120 72.5 thin fill=green
text 114 64.2 "Delhi" right size=6.8
text 230.3 64.2 "11,500" left bold size=6.8
poly 120 44.5 220.7 44.5 220.7 55.5 120 55.5 thin fill=green
text 114 47.2 "Gujarat" right size=6.8
text 225.7 47.2 "11,000" left bold size=6.8
poly 120 27.5 202.4 27.5 202.4 38.5 120 38.5 thin fill=pink
text 114 30.2 "West Bengal" right size=6.8
text 207.4 30.2 "9,000" left bold size=6.8
poly 120 10.5 174.9 10.5 174.9 21.5 120 21.5 thin fill=pink
text 114 13.2 "Odisha" right size=6.8
text 179.9 13.2 "6,000" left bold size=6.8
line 120 7 120 126 navy
:::

| State | Orders | Average revenue (₹) | Total profit (₹) | Status |
|---|---|---|---|---|
| Karnataka | 3 | 26,667 | 21,000 | Profitable |
| Maharashtra | 2 | 29,500 | 16,000 | Profitable |
| Tamil Nadu | 2 | 24,000 | 10,000 | Profitable |
| Delhi | 2 | 11,500 | 7,000 | Profitable |
| Gujarat | 1 | 11,000 | 4,000 | Profitable |
| West Bengal | 1 | 9,000 | −500 | **Non-profitable** |
| Odisha | 1 | 6,000 | −500 | **Non-profitable** |

:::note Example 3 (Two kinds of average)
**Question.** Find the average revenue per order of the whole company, and the average of the seven state averages. Why are they different?

**Solution.**

**Per order** = 2,36,000/12 = **₹19,667**

**Average of the state averages** = (26,667 + 29,500 + 24,000 + 11,500 + 11,000 + 9,000 + 6,000)/7 = **₹16,810**

In the second method every state has the same weight, though Karnataka has three orders and Odisha has one. For the company the first value is the right one.
:::

**What does FIXED do?** It calculates the value for each state, whatever other fields are in the view. A normal AVG(Revenue) changes when more dimensions are added.

**Result:** **Maharashtra** has the highest average revenue. **West Bengal and Odisha** make a loss, so their cost must be checked.

# 3.8 Dashboard of the Sales Data

**Task (vii):** Build a dashboard.

:::fig Layout of the sales dashboard
type: draw
size: 460 150.5
poly 10 129.5 450 129.5 450 144.5 10 144.5 thin fill=grey
text 230 134.2 "Sales dashboard, January to June 2025" center bold size=7.2
poly 13 101 117 101 117 125 13 125 thin fill=cream
text 65 114.4 "Revenue" center size=6.8
text 65 106 "₹2,36,000" center size=6.8
poly 123 101 227 101 227 125 123 125 thin fill=cream
text 175 114.4 "Profit" center size=6.8
text 175 106 "₹57,000" center size=6.8
poly 233 101 337 101 337 125 233 125 thin fill=cream
text 285 114.4 "Orders" center size=6.8
text 285 106 "12" center size=6.8
poly 343 101 447 101 447 125 343 125 thin fill=cream
text 395 114.4 "Profit margin" center size=6.8
text 395 106 "24.2%" center size=6.8
poly 13 42 157 42 157 96 13 96 thin fill=green
text 85 70.4 "Map by state" center size=6.8
text 85 62 "(filter action)" center size=6.8
poly 163 42 303 42 303 96 163 96 thin fill=blue
text 233 66.2 "Line chart by month" center size=6.8
poly 309 42 449 42 449 96 309 96 thin fill=lav
text 379 66.2 "Donut by region" center size=6.8
poly 13 7 157 7 157 39 13 39 thin fill=pink
text 85 20.2 "Age histogram" center size=6.8
poly 163 7 303 7 303 39 163 39 thin fill=pink
text 233 20.2 "Butterfly chart" center size=6.8
poly 309 7 449 7 449 39 309 39 thin fill=pink
text 379 24.4 "Average revenue," center size=6.8
text 379 16 "profitable or not" center size=6.8
:::

1. **Dashboard** → **New Dashboard** → size 1200 × 800.
2. Make four small sheets for the KPIs: put SUM(Revenue), SUM(Profit), COUNTD(Order) and the profit margin on **Text**, with a large font.
3. Drag a horizontal container to the top and place the KPI sheets in it.
4. Drag the sheets Map, Monthly Revenue and Region Donut in the second row, and the other three in the third row.
5. Click the Map → **Use as Filter**.
6. Add the filter **Category** and apply it to all worksheets of the data source.
7. Write the title, align the sheets and hide the sheet titles that are not needed.
8. **Test:** click Karnataka on the map. The KPI of revenue must change to ₹80,000 and the profit to ₹21,000.
9. Save as *sales.twbx*.

**Conclusion:** The company earns ₹2,36,000 with a profit margin of 24.2%. Karnataka and the South region lead. Bikes bring 57.2% of the revenue. The revenue falls after March, and two states make a loss. The company should review the cost in the East and plan offers from April to June.

# 3.9 Viva Questions with Answers

1. **What is a choropleth map?** A map in which the regions are filled with colours according to a value.
2. **Why is State shown with a globe symbol?** It has a geographic role, so Tableau can find its position.
3. **What are Latitude (generated) and Longitude (generated)?** Positions that Tableau finds from the names of the places.
4. **What is a bin?** A group of equal width made from a measure. It is a dimension.
5. **Why is a zero axis used in the donut chart?** To get two marks at the same place, so that a white circle can be put in front of the pie with a dual axis.
6. **What is a dual axis?** Two measures drawn in the same area with two axes.
7. **When is Synchronize Axis used?** When both axes have the same unit and must have the same scale.
8. **What is a butterfly chart?** Two bar charts back to back, used to compare two groups.
9. **How is the left side made?** By ticking *Reversed* in Edit Axis.
10. **What does FIXED mean?** It is a level of detail expression that calculates at the given dimension.
11. **What is a quick table calculation?** A ready calculation on the values of the view, such as percent of total, running total or rank.
12. **What is the difference between SUM and WINDOW_SUM?** SUM adds the rows of one mark; WINDOW_SUM adds the values of all marks in the window.
13. **Why should a bar chart start from zero?** The length shows the value; a cut axis makes a small difference look large.

:::note Common mistakes in this module
- Leaving the type of mark as a dot in the map. Choose the filled map for a choropleth map.
- Forgetting to change the Zero Axis to minimum. SUM of zero also works, but a new dimension can then disturb the view.
- Using different ranges on the two axes of the butterfly chart. The bars cannot be compared.
- Showing more than five slices in a donut chart. Use a bar chart then.
- Taking the average of averages as the average of the company.
:::

# 3.10 Practice (with answers)

:::panel
1. In which bin of size 10 is the age 46? **Answer:** 40, that is the group 40–49.
2. A region has a revenue of ₹70,000 out of ₹2,36,000. Find the angle of its slice. **Answer:** 360 × 70,000/2,36,000 = 106.8°.
3. The revenue falls from ₹61,000 in March to ₹26,000 in April. Find the change in percent. **Answer:** (26,000 − 61,000)/61,000 = −57.4%.
4. Write a calculated field for the total revenue of each region that does not change with the view. **Answer:** { FIXED [Region] : SUM([Revenue]) }.
5. A state has a revenue of ₹9,000 and a cost of ₹9,500. What is its status? **Answer:** Profit = −₹500, so it is non-profitable.
6. Which option shows the shares in percent on the labels of a pie? **Answer:** Quick Table Calculation → Percent of Total.
7. Which option reverses the bars of a butterfly chart? **Answer:** Edit Axis → Reversed.
:::

# Quick Revision

:::panel
- **Map:** State → filled map → Revenue on Colour → label.
- **Line chart:** Month on Columns, Revenue on Rows.
- **Bins:** right-click Age → Create → Bins → size 10.
- **Donut:** zero axis twice → pie + white circle → dual axis → percent of total.
- **Butterfly:** two IF fields → reverse the left axis → same range.
- **Average per state:** { FIXED [State] : AVG([Revenue]) }.
- **Status:** profit above zero is profitable.
- **Dashboard:** KPIs, map as filter, line, donut, butterfly.
:::

# 3.11 Important Exam Questions

:::panel
1. Create a choropleth map to spot the state with the highest revenue.
2. Create a line chart to show the revenue by month and add an average line.
3. Create a bin of size 10 for the age and show the revenue of each age group.
4. Create a donut chart that shows the percentage of revenue per region with a zero axis.
5. Create a butterfly chart that compares female and male revenue by product category.
6. Create a calculated field for the average revenue per state and show profitable and non-profitable states.
7. Build a dashboard with the charts of the sales dataset and use the map as a filter.
:::

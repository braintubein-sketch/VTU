---
code: BAIL504
subject: Data Visualization Lab
scheme: VTU 2022 Scheme
module: 4
title: Analysis of a GDP Dataset (Experiment 10)
syllabus: Expt 10: symbol map with latitude, longitude and country name, bar graph of the GDP of Belgium, pie chart of the GDP of India, Nepal, Romania, South Asia and Singapore in 2010, Bhutan and Costa Rica compared, scatter and circle views of Mexico, Algeria, Fiji and Estonia, and an interactive dashboard. (VTU gives a list of 12 experiments for this lab. They are grouped here in five parts.)
---

# 4.1 Experiment 10: The Dataset

**Aim:** To analyse the gross domestic product (GDP) of countries and to show it with a symbol map, bar graphs, a pie chart, scatter and circle views and an interactive dashboard.

**Software:** Tableau

**GDP** is the total value of the goods and services produced in a country in one year. It is given here in billion US dollars.

## 4.1.1 Sample of the data

| Country Name | Year | GDP | Latitude | Longitude |
|---|---|---|---|---|
| India | 2010 | 1680 | 20 | 77 |
| Belgium | 2010 | 480 | 50.5 | 4.5 |
| Mexico | 2006 | 975 | 23 | -102 |
| Bhutan | 2010 | 1.6 | 27.5 | 90.5 |
| Costa Rica | 2010 | 38 | 10 | -84 |
| Fiji | 2006 | 3.1 | -18 | 178 |

The numbers in this part are **rounded practice values** close to the real ones. In the examination use the values of the dataset that is given. Values for the latest years are often estimates.

## 4.1.2 Getting the data into the right shape

GDP files usually have **one column for each year** (wide form). Tableau needs **one row for each country and year** (long form).

| Wide form: Country | 2004 | 2005 | 2006 |
|---|---|---|---|
| Mexico | 780 | 880 | 975 |
| Algeria | 85 | 103 | 117 |

| Long form: Country | Year | GDP |
|---|---|---|
| Mexico | 2004 | 780 |
| Mexico | 2005 | 880 |
| Mexico | 2006 | 975 |
| Algeria | 2004 | 85 |
| Algeria | 2005 | 103 |
| Algeria | 2006 | 117 |

**Steps to pivot**

1. Connect to the file. In the Data Source page select the first year column.
2. Hold **Shift** and select the last year column.
3. Click the arrow of a column → **Pivot**.
4. Rename *Pivot Field Names* to **Year** and *Pivot Field Values* to **GDP**.
5. Set Year as a number (whole) and GDP as a number (decimal).
6. Right-click **Year** → **Convert to Dimension**, so that Tableau does not add the years.

:::note Example 1 (Number of rows after the pivot)
**Question.** A wide file has 200 countries and the years 2000 to 2024. How many rows does the long table have?

**Solution.**

Number of years = 2024 − 2000 + 1 = 25

Rows = 200 × 25 = **5000 rows**, each with the country, the year and the GDP.
:::

**Check the names:** the file may contain groups such as *South Asia*, *World* or *High income* in the same column as the countries. Do not add a group and its members together.

# 4.2 Symbol Map with Latitude and Longitude

**Task (i):** Visualize the countries data with latitude and longitude along with the country name using a symbol map.

A **symbol map** places a mark at each position. The size of the mark can show a value.

## 4.2.1 Procedure for the symbol map

1. New sheet: **Symbol Map**.
2. If the file has the columns Latitude and Longitude: right-click them → **Geographic Role** → Latitude, Longitude. Change both to **Continuous** and set the aggregation to **Average**.
3. Drag **Longitude** to **Columns** and **Latitude** to **Rows**. A map appears with one mark.
4. Drag **Country Name** to **Detail**. There is now one mark for each country.
5. Marks card: choose **Circle** or **Shape**.
6. Drag **Country Name** to **Label**.
7. Drag **GDP** to **Size** and **Country Name** (or GDP) to **Colour**.
8. Drag **Year** to **Filters** and choose one year, for example 2010.
9. Map menu → **Background Maps** → Light. Edit the tooltip.

**If the file has no latitude and longitude:** give the role **Country/Region** to Country Name and double-click it. Tableau uses its own Latitude (generated) and Longitude (generated).

:::fig Expected result: symbol map (each circle is placed by latitude and longitude)
type: draw
size: 460 168.8
poly 20 16.8 440 16.8 440 162.8 20 162.8 thin fill=white
line 20 47.8 440 47.8 cons
text 16 45 "30°S" right size=6
line 20 81.4 440 81.4 cons
text 16 78.6 "0°" right size=6
line 20 115 440 115 cons
text 16 112.2 "30°N" right size=6
line 20 148.6 440 148.6 cons
text 16 145.8 "60°N" right size=6
line 95.6 16.8 95.6 162.8 cons
text 95.6 7 "120°W" center size=6
line 162.8 16.8 162.8 162.8 cons
text 162.8 7 "60°W" center size=6
line 230 16.8 230 162.8 cons
text 230 7 "0°" center size=6
line 297.2 16.8 297.2 162.8 cons
text 297.2 7 "60°E" center size=6
line 364.4 16.8 364.4 162.8 cons
text 364.4 7 "120°E" center size=6
circle 235 138 5 thin fill=cream
text 228 135.2 "Belgium" right size=6.4
circle 316.2 103.8 7 thin fill=cream
text 325.2 101 "India" left size=6.4
circle 115.8 107.2 6 thin fill=cream
text 123.8 104.4 "Mexico" left size=6.4
circle 233.4 112.8 3.2 thin fill=cream
text 238.6 110 "Algeria" left size=6.4
circle 135.9 92.6 3.2 thin fill=cream
text 141.1 89.8 "Costa Rica" left size=6.4
circle 331.4 112.2 3.2 thin fill=cream
text 336.6 109.4 "Bhutan" left size=6.4
circle 259.1 147.5 3.2 thin fill=cream
text 264.3 144.7 "Estonia" left size=6.4
circle 346.3 83 3.2 thin fill=cream
text 341.1 80.2 "Singapore" right size=6.4
circle 258 132.9 3.2 thin fill=cream
text 263.2 130.1 "Romania" left size=6.4
circle 429.4 61.2 3.2 thin fill=cream
text 424.2 58.4 "Fiji" right size=6.4
:::

**Longitude is x and latitude is y.** Longitude tells how far east or west a place is, from −180 to 180. Latitude tells how far north or south, from −90 to 90. If they are placed on the wrong shelves, the map is turned.

| Point | Filled map | Symbol map |
|---|---|---|
| Mark | The whole region | A circle or a shape |
| Value shown by | Colour | Size, and also colour |
| Small countries | Difficult to see | Easy to see |
| Good for | Rates, percentages | Totals, cities |

**Result:** The countries are shown at their positions with their names.

# 4.3 Bar Graph of the GDP of Belgium

**Task (ii):** Create a bar graph to compare the GDP of Belgium between 2006 and 2026.

## 4.3.1 Procedure for the bar graph

1. New sheet: **Belgium**.
2. Drag **Country Name** to **Filters** → None → tick **Belgium** → OK.
3. Drag **Year** to **Columns** (discrete, blue).
4. Drag **GDP** to **Rows**.
5. Drag **Year** to **Filters** → Range of values → **2006 to 2026**.
6. Marks card: **Bar**. Drag GDP to **Label**.
7. Show the change: drag GDP to **Tooltip** → Quick Table Calculation → **Percent Difference**.
8. To mark the highest year, use the field below on Colour:

```
SUM([GDP]) = WINDOW_MAX(SUM([GDP]))
```

9. Title: *GDP of Belgium, 2006 to 2026*. Axis title: *Billion US$*.

:::fig Expected result: GDP of Belgium, 2006 to 2026 (practice values)
type: draw
size: 460 126.4
text 47 16 "0" right size=6.6
line 52 41 440 41 cons
text 47 38.2 "200" right size=6.6
line 52 63.2 440 63.2 cons
text 47 60.4 "400" right size=6.6
line 52 85.5 440 85.5 cons
text 47 82.7 "600" right size=6.6
poly 59.8 18.8 79.5 18.8 79.5 64.4 59.8 64.4 thin fill=blue
text 69.6 68 "410" center bold size=6.6
text 69.6 7 "2006" center size=6.6
poly 95 18.8 114.8 18.8 114.8 76.6 95 76.6 thin fill=blue
text 104.9 80.2 "520" center bold size=6.6
text 104.9 7 "2008" center size=6.6
poly 130.3 18.8 150.1 18.8 150.1 72.1 130.3 72.1 thin fill=blue
text 140.2 75.7 "480" center bold size=6.6
text 140.2 7 "2010" center size=6.6
poly 165.6 18.8 185.3 18.8 185.3 73.8 165.6 73.8 thin fill=blue
text 175.5 77.4 "495" center bold size=6.6
text 175.5 7 "2012" center size=6.6
poly 200.9 18.8 220.6 18.8 220.6 78.2 200.9 78.2 thin fill=blue
text 210.7 81.8 "535" center bold size=6.6
text 210.7 7 "2014" center size=6.6
poly 236.1 18.8 255.9 18.8 255.9 71.6 236.1 71.6 thin fill=blue
text 246 75.2 "475" center bold size=6.6
text 246 7 "2016" center size=6.6
poly 271.4 18.8 291.1 18.8 291.1 79.4 271.4 79.4 thin fill=blue
text 281.3 83 "545" center bold size=6.6
text 281.3 7 "2018" center size=6.6
poly 306.7 18.8 326.4 18.8 326.4 77.1 306.7 77.1 thin fill=blue
text 316.5 80.7 "525" center bold size=6.6
text 316.5 7 "2020" center size=6.6
poly 341.9 18.8 361.7 18.8 361.7 83.8 341.9 83.8 thin fill=blue
text 351.8 87.4 "585" center bold size=6.6
text 351.8 7 "2022" center size=6.6
poly 377.2 18.8 397 18.8 397 92.7 377.2 92.7 thin fill=blue
text 387.1 96.3 "665" center bold size=6.6
text 387.1 7 "2024" center size=6.6
poly 412.5 18.8 432.2 18.8 432.2 98.8 412.5 98.8 thin fill=blue
text 422.4 102.4 "720" center bold size=6.6
text 422.4 7 "2026" center size=6.6
line 52 18.8 440 18.8 navy
text 52 114.4 "GDP (billion US$)" left italic size=6.6
:::

:::note Example 2 (Total growth and yearly growth)
**Question.** With the practice values, the GDP of Belgium was 410 in 2006 and 665 in 2024. Find the total growth and the average growth per year.

**Solution.**

**Total growth** = (665 − 410)/410 = **62.2%**

**Average growth per year** (CAGR), for 18 years = (665/410)^(1/18) − 1 = **2.7%**

The values are in US dollars. A part of the change comes from the exchange rate between the euro and the dollar and not from production.
:::

**Result:** The GDP of Belgium has risen over the period, with falls in some years such as 2016 and 2020. The bar of the last year is an estimate and must be marked as such.

# 4.4 Pie Chart of the GDP in 2010

**Task (iii):** Using a pie chart, visualize the GDP of India, Nepal, Romania, South Asia and Singapore in the year 2010.

## 4.4.1 Procedure for the pie chart

1. New sheet: **GDP 2010**.
2. Drag **Country Name** to Filters and tick India, Nepal, Romania, South Asia and Singapore.
3. Drag **Year** to Filters and choose **2010**.
4. Marks card: **Pie**.
5. Drag **Country Name** to **Colour** and **GDP** to **Angle**.
6. Drag **Country Name** and **GDP** to **Label**. For GDP choose Quick Table Calculation → **Percent of Total**.
7. Fit: **Entire View**. Make the pie larger with Ctrl + Shift + B.
8. Sort: click the Country pill → Sort → Field → GDP, descending.

:::fig Expected result: GDP in 2010 (practice values)
type: draw
size: 460 119.6
poly 230 53 230 99 234.8 98.8 239.5 98 244.1 96.8 248.5 95.1 252.8 93 256.8 90.4 260.5 87.4 263.9 84.1 267 80.4 269.6 76.4 271.8 72.2 273.6 67.8 274.9 63.2 275.7 58.5 276 53.7 275.8 48.9 275.2 44.2 274 39.6 272.4 35.1 270.3 30.8 267.8 26.8 264.9 23 261.6 19.6 258 16.5 254 13.8 249.8 11.5 245.4 9.7 240.9 8.3 236.2 7.4 231.4 7 thin fill=blue
text 284 51 "South Asia: 49.5%" left size=6.6
poly 230 53 231.4 7 226.8 7.1 222.1 7.7 217.6 8.7 213.2 10.2 208.9 12.1 204.9 14.5 201.1 17.2 197.6 20.3 194.5 23.8 191.7 27.5 189.3 31.5 187.4 35.8 185.8 40.2 184.8 44.7 184.1 49.3 184 54 184.3 58.7 185.2 63.3 186.4 67.7 188.1 72.1 190.3 76.2 192.8 80.1 195.8 83.7 199.1 87.1 202.7 90 thin fill=cream
text 179 32.5 "India: 40.4%" right size=6.6
poly 230 53 202.7 90 206.1 92.3 209.8 94.3 213.6 96 217.6 97.3 thin fill=green
text 206.3 98.7 "Singapore: 5.8%" right size=6.6
poly 230 53 217.6 97.3 221.3 98.2 225.1 98.7 228.9 99 thin fill=pink
poly 230 53 228.9 99 229.4 99 230 99 thin fill=lav
line 228 100.5 212 110 thin
text 209 107.6 "Romania: 4.0%" right size=6.6
line 229.6 100.5 246 110 thin
text 249 107.6 "Nepal: 0.4%" left size=6.6
:::

| Name | GDP 2010 | Share of the pie | Angle |
|---|---|---|---|
| South Asia | 2,060 | 49.5% | 178.2° |
| India | 1,680 | 40.4% | 145.3° |
| Singapore | 240 | 5.8% | 20.8° |
| Romania | 165 | 4.0% | 14.3° |
| Nepal | 16 | 0.4% | 1.4° |
| **Total** | **4,161** | **100%** | **360°** |

:::note Example 3 (A trap in this pie chart)
**Question.** Is this pie chart correct as a picture of shares? Give a better way.

**Solution.**

A pie must show parts of a whole that do not overlap. **South Asia is a region that already contains India and Nepal.** So India and Nepal are counted twice in the total of 4,161.

**Real share of India in South Asia** = 1,680/2,060 = **81.6%**

**Better:** a bar chart of the five values, or a pie of India, Nepal and "rest of South Asia". In the examination make the pie that is asked, and write this remark in the result.
:::

**Result:** South Asia and India have the largest slices. The slice of Nepal is so small (0.4%) that it can hardly be seen.

# 4.5 Bhutan and Costa Rica

**Task (iv):** Visualize the countries Bhutan and Costa Rica competing in terms of GDP.

## 4.5.1 Procedure for the comparison

1. New sheet: **Bhutan and Costa Rica**.
2. Country Name → Filters → tick **Bhutan** and **Costa Rica**.
3. Drag **Year** to Columns.
4. Drag **GDP** to Rows.
5. Drag **Country Name** to **Colour**, and choose **Bar** or **Line**.
6. For bars side by side, drag **Country Name** to Columns after Year.
7. The bars of Bhutan are very small. Drag **Country Name** to **Rows** instead, right-click the axis → **Edit Axis** → **Independent axis ranges for each row**.
8. Drag GDP to Label.

:::fig Expected result: Bhutan and Costa Rica
type: draw
size: 460 112.4
text 27 16 "0" right size=6.2
line 32 41.6 215 41.6 cons
text 27 38.8 "1" right size=6.2
line 32 64.3 215 64.3 cons
text 27 61.5 "2" right size=6.2
poly 40.1 18.8 60.5 18.8 60.5 39.3 40.1 39.3 thin fill=pink
text 50.3 42.9 "0.9" center bold size=6.2
text 50.3 7 "2006" center size=6.2
poly 76.7 18.8 97.1 18.8 97.1 55.2 76.7 55.2 thin fill=pink
text 86.9 58.8 "1.6" center bold size=6.2
text 86.9 7 "2010" center size=6.2
poly 113.3 18.8 133.7 18.8 133.7 62 113.3 62 thin fill=pink
text 123.5 65.6 "1.9" center bold size=6.2
text 123.5 7 "2014" center size=6.2
poly 149.9 18.8 170.3 18.8 170.3 73.4 149.9 73.4 thin fill=pink
text 160.1 77 "2.4" center bold size=6.2
text 160.1 7 "2018" center size=6.2
poly 186.5 18.8 206.9 18.8 206.9 84.8 186.5 84.8 thin fill=pink
text 196.7 88.4 "2.9" center bold size=6.2
text 196.7 7 "2022" center size=6.2
line 32 18.8 215 18.8 navy
text 32 100.4 "Bhutan (billion US$)" left italic size=6.2
text 257 16 "0" right size=6.2
line 262 37.9 445 37.9 cons
text 257 35.1 "20" right size=6.2
line 262 57.1 445 57.1 cons
text 257 54.3 "40" right size=6.2
line 262 76.2 445 76.2 cons
text 257 73.4 "60" right size=6.2
poly 270.1 18.8 290.5 18.8 290.5 40.8 270.1 40.8 thin fill=blue
text 280.3 44.4 "23" center bold size=6.2
text 280.3 7 "2006" center size=6.2
poly 306.7 18.8 327.1 18.8 327.1 55.1 306.7 55.1 thin fill=blue
text 316.9 58.7 "38" center bold size=6.2
text 316.9 7 "2010" center size=6.2
poly 343.3 18.8 363.7 18.8 363.7 68.5 343.3 68.5 thin fill=blue
text 353.5 72.1 "52" center bold size=6.2
text 353.5 7 "2014" center size=6.2
poly 379.9 18.8 400.3 18.8 400.3 78.1 379.9 78.1 thin fill=blue
text 390.1 81.7 "62" center bold size=6.2
text 390.1 7 "2018" center size=6.2
poly 416.5 18.8 436.9 18.8 436.9 84.8 416.5 84.8 thin fill=blue
text 426.7 88.4 "69" center bold size=6.2
text 426.7 7 "2022" center size=6.2
line 262 18.8 445 18.8 navy
text 262 100.4 "Costa Rica (billion US$)" left italic size=6.2
:::

| Year | Bhutan | Costa Rica | How many times larger |
|---|---|---|---|
| 2006 | 0.9 | 23 | 25.6 |
| 2010 | 1.6 | 38 | 23.8 |
| 2014 | 1.9 | 52 | 27.4 |
| 2018 | 2.4 | 62 | 25.8 |
| 2022 | 2.9 | 69 | 23.8 |

**Take care:** the two graphs above have **different axes**. The heights cannot be compared across the graphs. They compare only the growth of each country. State this in the title or in a note.

:::note Example 4 (Comparing the growth)
**Question.** Which country grew faster from 2006 to 2022?

**Solution.**

**Bhutan:** 2.9/0.9 = **3.22 times**

**Costa Rica:** 69/23 = **3.00 times**

Costa Rica has a much larger GDP, but Bhutan grew a little faster. To show this in one chart, use an **index:** set the first year to 100 for both countries (Add Table Calculation → Percent From → relative to First).
:::

**Result:** The GDP of Costa Rica is more than twenty times that of Bhutan in all the years.

# 4.6 Scatter and Circle Views

**Task (v):** Create a scatter plot or circle view of the GDP of Mexico, Algeria, Fiji and Estonia from 2004 to 2006.

## 4.6.1 Procedure for the circle view

1. New sheet: **Circle View**.
2. Country Name → Filters → tick the four countries. Year → Filters → **2004 to 2006**.
3. Drag **Country Name** to Columns and then **Year** to Columns.
4. Drag **GDP** to Rows.
5. Marks card: **Circle**. Or select the fields and choose **side-by-side circles** in Show Me.
6. Drag **Year** to **Colour** (discrete) and GDP to **Label**.
7. The values lie between 3 and 975. Right-click the axis → **Edit Axis** → tick **Logarithmic**.

:::fig Expected result: circle view on a logarithmic axis
type: draw
size: 460 143.8
line 60 20.4 430 20.4 cons
text 55 17.6 "1" right size=6.6
line 60 50.4 430 50.4 cons
text 55 47.6 "10" right size=6.6
line 60 80.4 430 80.4 cons
text 55 77.6 "100" right size=6.6
line 60 110.4 430 110.4 cons
text 55 107.6 "1000" right size=6.6
text 130 7 "Mexico" center bold size=7
circle 110 107.2 3.6 thin fill=blue
text 110 112.8 "780" center size=6
circle 130 108.7 3.6 thin fill=cream
text 130 114.3 "880" center size=6
circle 150 110.1 3.6 thin fill=green
text 150 115.7 "975" center size=6
text 222 7 "Algeria" center bold size=7
circle 202 78.3 3.6 thin fill=blue
text 202 83.9 "85" center size=6
circle 222 80.8 3.6 thin fill=cream
text 222 86.4 "103" center size=6
circle 242 82.4 3.6 thin fill=green
text 242 88 "117" center size=6
text 314 7 "Estonia" center bold size=7
circle 294 52.8 3.6 thin fill=blue
text 294 58.4 "12" center size=6
circle 314 54.8 3.6 thin fill=cream
text 314 60.4 "14" center size=6
circle 334 57.3 3.6 thin fill=green
text 334 62.9 "17" center size=6
text 406 7 "Fiji" center bold size=7
circle 386 33.3 3.6 thin fill=blue
text 386 38.9 "2.7" center size=6
circle 406 34.7 3.6 thin fill=cream
text 406 40.3 "3" center size=6
circle 426 35.1 3.6 thin fill=green
text 426 40.7 "3.1" center size=6
circle 330 134.4 3.4 thin fill=blue
text 336 131.6 "2004" left size=6.6
circle 368 134.4 3.4 thin fill=cream
text 374 131.6 "2005" left size=6.6
circle 406 134.4 3.4 thin fill=green
text 412 131.6 "2006" left size=6.6
line 60 20.4 430 20.4 navy
text 60 131.6 "GDP (billion US$), logarithmic axis" left italic size=6.6
:::

| Country | 2004 | 2005 | 2006 | Growth 2004 to 2006 |
|---|---|---|---|---|
| Mexico | 780 | 880 | 975 | 25.0% |
| Algeria | 85 | 103 | 117 | 37.6% |
| Estonia | 12 | 14 | 17 | 41.7% |
| Fiji | 2.7 | 3.0 | 3.1 | 14.8% |

## 4.6.2 Procedure for the scatter plot

A **scatter plot** needs two measures.

1. Create two calculated fields:

```
GDP 2004 :  IF [Year] = 2004 THEN [GDP] END
GDP 2006 :  IF [Year] = 2006 THEN [GDP] END
```

2. Drag **GDP 2004** to Columns and **GDP 2006** to Rows.
3. Drag **Country Name** to **Detail**, **Colour** and **Label**.
4. Use a logarithmic scale on both axes.
5. Analytics pane → **Trend Line** → Linear.

All the points lie above the line y = x, because the GDP of every country rose.

**Why a logarithmic axis?** On a normal axis Mexico (975) presses Fiji (3) down to the bottom. On a logarithmic axis equal steps mean equal **multiples** (1, 10, 100, 1000), so small and large values can be read in the same chart.

**Result:** Mexico has the highest GDP and Fiji the lowest. **Estonia** has the fastest growth, 41.7% in two years.

# 4.7 Interactive Dashboard

**Task (vi):** Build an interactive dashboard.

:::fig Layout of the GDP dashboard
type: draw
size: 460 136
poly 10 116 450 116 450 130 10 130 thin fill=grey
text 230 120.2 "World GDP dashboard" center bold size=7.2
poly 13 51 227 51 227 111 13 111 thin fill=green
text 120 82.4 "Symbol map" center size=6.8
text 120 74 "(click a country to filter)" center size=6.8
poly 232 51 338 51 338 111 232 111 thin fill=blue
text 285 82.4 "Bar graph" center size=6.8
text 285 74 "of the chosen country" center size=6.8
poly 343 51 447 51 447 111 343 111 thin fill=cream
text 395 78.2 "Pie chart 2010" center size=6.8
poly 13 7 227 7 227 47 13 47 thin fill=pink
text 120 24.2 "Bhutan and Costa Rica" center size=6.8
poly 232 7 338 7 338 47 232 47 thin fill=lav
text 285 24.2 "Circle view" center size=6.8
poly 343 7 447 7 447 47 343 47 thin fill=grey
text 395 28.4 "Filters:" center size=6.8
text 395 20 "country, year" center size=6.8
:::

## 4.7.1 Procedure for the dashboard

1. **Dashboard** → **New Dashboard**. Size: Automatic.
2. Drag the sheets to their places. Use a horizontal container for each row.
3. Add the filter **Year** from the map sheet → show it as a **slider**.
4. **Dashboard** → **Actions** → Add Action → **Filter**: source = Symbol Map, target = bar graph, run on **Select**.
5. For this action the bar graph must not have a fixed country. Remove the filter *Belgium* from the copy of the sheet that is used in the dashboard.
6. Add a **Highlight** action on Country Name.
7. Add a parameter **Choose country** if the user should type the name.
8. Add the title, a text box with the unit (*billion US$*) and the source of the data.
9. **Test:** click Mexico on the map. The bar graph must show only Mexico. Press Esc to clear it.

**What makes a dashboard interactive?** Filters, parameters, actions, tooltips, drill-down in a hierarchy (Region → Country) and navigation buttons.

**Conclusion:** The dashboard shows where the countries are, how the GDP of one country changes with time, and how countries of very different size can be compared.

# 4.8 Viva Questions with Answers

1. **What is a symbol map?** A map with a mark at each place. The size or the colour of the mark shows a value.
2. **Which field goes to Columns, latitude or longitude?** Longitude goes to Columns (x) and latitude to Rows (y).
3. **What is a pivot in Tableau?** It changes several columns into two columns: names and values.
4. **Why is Year made a dimension?** Years should divide the data; they should not be added.
5. **When is a pie chart suitable?** For the shares of one total with a few parts that do not overlap.
6. **What is wrong with India and South Asia in the same pie?** India is a part of South Asia, so it is counted twice.
7. **What is a logarithmic axis?** An axis on which equal distances mean equal multiples.
8. **When are independent axes used?** To see the pattern of each row when the sizes are very different.
9. **What is the difference between a scatter plot and a circle view?** A scatter plot has two measures; a circle view has one measure and one or more dimensions.
10. **What does a trend line show?** The general relation between two measures. R² tells how well the line fits.
11. **What is a filter action?** A click on one sheet filters another sheet.
12. **What is the difference between a filter and a highlight action?** A filter removes the other marks; a highlight only makes them pale.
13. **What is a hierarchy?** An order of fields such as Region → Country → City that can be opened with the plus sign.

:::note Common mistakes in this module
- Placing latitude on Columns and longitude on Rows. The map is then wrong.
- Leaving Year as a measure, so that Tableau shows the sum of the years.
- Adding a region such as South Asia and its countries in one total without a remark.
- Comparing the heights of two graphs that have different axes.
- Leaving out the unit. Write "billion US$" on the axis.
:::

# 4.9 Practice (with answers)

:::panel
1. A wide file has 50 countries and 10 year columns. How many rows are there after the pivot? **Answer:** 50 × 10 = 500 rows.
2. The GDP rises from 85 to 117. Find the growth. **Answer:** (117 − 85)/85 = 37.6%.
3. On a logarithmic axis, 1 is at 0 cm and 10 is at 3 cm. Where is 1000? **Answer:** At 9 cm, because 1000 = 10³.
4. A slice has a share of 5.8%. Find its angle. **Answer:** 0.058 × 360 = 20.9°.
5. Which geographic role is given to Country Name? **Answer:** Country/Region.
6. The longitude of a place is −84. Is it in the east or the west? **Answer:** In the west.
7. Which key clears the selection of a filter action? **Answer:** Esc (or a click on an empty place).
:::

# Quick Revision

:::panel
- **Shape:** pivot the year columns; one row for each country and year.
- **Symbol map:** longitude on Columns, latitude on Rows, country on Detail and Label, GDP on Size.
- **Bar graph:** filter Belgium, Year on Columns, GDP on Rows.
- **Pie 2010:** country on Colour, GDP on Angle, percent of total.
- **Overlap:** India and Nepal are inside South Asia.
- **Very different sizes:** independent axes, index or logarithmic axis.
- **Scatter:** two measures; **circle view:** one measure.
- **Interactive:** filters, parameters, actions, tooltips, drill-down.
:::

# 4.10 Important Exam Questions

:::panel
1. Create a symbol map of the countries with latitude, longitude and country name.
2. Create a bar graph to compare the GDP of Belgium between 2006 and 2026.
3. Create a pie chart of the GDP of India, Nepal, Romania, South Asia and Singapore in 2010.
4. Compare the GDP of Bhutan and Costa Rica with a suitable chart.
5. Create a scatter plot or circle view of Mexico, Algeria, Fiji and Estonia from 2004 to 2006.
6. Build an interactive dashboard for the GDP dataset with a filter action.
7. Explain the pivot of data with an example.
:::

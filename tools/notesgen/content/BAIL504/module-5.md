---
code: BAIL504
subject: Data Visualization Lab
scheme: VTU 2022 Scheme
module: 5
title: Analysis of HR and Amazon Prime Datasets (Experiments 11 and 12)
syllabus: Expt 11: KPIs of an HR dataset, lollipop chart, pie chart, age groups, highlight table, horizontal bars and multiple donut charts of attrition. Expt 12: Amazon Prime titles: donut chart, area chart, top 10 genres, map, text sheet and an interactive dashboard. (VTU gives a list of 12 experiments for this lab. They are grouped here in five parts.)
---

# 5.1 Experiment 11: HR Dataset

**Aim:** To analyse a human resources (HR) dataset: KPIs, attrition rate by gender, attrition by department, age groups, job satisfaction, education field, and attrition by gender and age group.

**Software:** Tableau

**Attrition** means that an employee leaves the company. The **attrition rate** is the share of employees who left.

The practice dataset has 20 employees.

| No. | Gender | Age | Department | Education field | Job role | Satisfaction | Attrition |
|---|---|---|---|---|---|---|---|
| 1 | F | 26 | Sales | Marketing | Sales Executive | 2 | Yes |
| 2 | M | 34 | R&D | Life Sciences | Research Scientist | 4 | No |
| 3 | F | 41 | R&D | Medical | Research Scientist | 3 | No |
| 4 | M | 29 | Sales | Marketing | Sales Executive | 1 | Yes |
| 5 | M | 47 | HR | Human Resources | HR Executive | 4 | No |
| 6 | F | 32 | R&D | Life Sciences | Lab Technician | 3 | No |
| 7 | M | 23 | R&D | Technical | Lab Technician | 2 | Yes |
| 8 | F | 38 | Sales | Life Sciences | Sales Executive | 4 | No |
| 9 | M | 52 | R&D | Medical | Research Scientist | 4 | No |
| 10 | F | 45 | Sales | Marketing | Sales Executive | 3 | No |
| 11 | M | 31 | R&D | Medical | Lab Technician | 2 | No |
| 12 | F | 28 | HR | Human Resources | HR Executive | 1 | Yes |
| 13 | M | 36 | R&D | Technical | Research Scientist | 3 | No |
| 14 | M | 43 | Sales | Marketing | Sales Executive | 2 | No |
| 15 | F | 24 | R&D | Life Sciences | Lab Technician | 4 | No |
| 16 | M | 57 | Sales | Medical | Sales Executive | 3 | No |
| 17 | F | 35 | R&D | Technical | Research Scientist | 1 | Yes |
| 18 | M | 39 | R&D | Life Sciences | Lab Technician | 4 | No |
| 19 | F | 30 | Sales | Marketing | Sales Executive | 3 | No |
| 20 | M | 48 | HR | Human Resources | HR Executive | 3 | No |

Job satisfaction goes from 1 (low) to 4 (very high).

## 5.1.1 KPIs

**Task (i):** Create KPIs to show employee count, attrition count, attrition rate, active employees and average age.

A **KPI** (key performance indicator) is one number that tells how well the organisation is doing.

**Calculated fields**

```
Employee Count   :  1
Attrition Count  :  IF [Attrition] = "Yes" THEN 1 ELSE 0 END
Attrition Rate   :  SUM([Attrition Count]) / SUM([Employee Count])
Active Employees :  SUM([Employee Count]) - SUM([Attrition Count])
```

**Procedure**

1. Create the four calculated fields. (In many HR files the field Employee Count, with the value 1 in each row, is already there.)
2. Right-click **Attrition Rate** → Default Properties → Number Format → **Percentage**.
3. New sheet: **KPI**. Double-click **Measure Names** and **Measure Values**. Keep only the five measures in the Filters.
4. Put Measure Names on Columns and Measure Values on Text. Set the aggregation of Age to **Average**.
5. Text → increase the font, align to the centre. Hide the field labels.

For separate cards, make one sheet for each KPI and put them in a horizontal container.

:::fig Expected result: KPI cards
type: draw
size: 460 45
poly 4 7 88 7 88 39 4 39 thin fill=cream
text 46 26.6 "20" center bold size=10
text 46 12.6 "Employees" center size=6.6
poly 96 7 180 7 180 39 96 39 thin fill=cream
text 138 26.6 "5" center bold size=10
text 138 12.6 "Attrition count" center size=6.6
poly 188 7 272 7 272 39 188 39 thin fill=cream
text 230 26.6 "25%" center bold size=10
text 230 12.6 "Attrition rate" center size=6.6
poly 280 7 364 7 364 39 280 39 thin fill=cream
text 322 26.6 "15" center bold size=10
text 322 12.6 "Active employees" center size=6.6
poly 372 7 456 7 456 39 372 39 thin fill=cream
text 414 26.6 "36.9" center bold size=10
text 414 12.6 "Average age" center size=6.6
:::

:::note Example 1 (Checking the KPIs)
**Question.** Check the KPIs from the table.

**Solution.**

**Employee count** = 20

**Attrition count** = number of "Yes" (employees 1, 4, 7, 12, 17) = **5**

**Attrition rate** = 5/20 = **25%**

**Active employees** = 20 − 5 = **15**

**Average age** = 738/20 = **36.9 years**
:::

## 5.1.2 Lollipop chart of the attrition rate by gender

**Task (ii):** Create a lollipop chart to show the attrition rate based on gender.

A **lollipop chart** is a thin bar with a circle at its end. It uses less ink than a bar chart.

1. New sheet. Drag **Gender** to **Rows**.
2. Drag **Attrition Rate** to **Columns** two times.
3. First Marks card: **Bar**; make the size very thin.
4. Second Marks card: **Circle**; make it large.
5. Right-click the second pill → **Dual Axis**. Right-click the axis → **Synchronize Axis**.
6. Drag Gender to Colour of the circle and Attrition Rate to Label. Hide the second axis.

:::fig Expected result: lollipop chart of the attrition rate
type: draw
size: 460 61
line 110 7 110 55 navy
line 110 41 403 41 thick
circle 410 41 9 thin fill=pink
text 423 38.2 "33.3%" left bold size=7
text 104 38.2 "Female" right size=7
line 110 17 266.6 17 thick
circle 273.6 17 9 thin fill=blue
text 286.6 14.2 "18.2%" left bold size=7
text 104 14.2 "Male" right size=7
:::

| Gender | Employees | Left | Attrition rate |
|---|---|---|---|
| Female | 9 | 3 | 33.3% |
| Male | 11 | 2 | 18.2% |

**Take care:** compare the **rates** and not the counts, because the groups have different sizes.

## 5.1.3 Pie chart of attrition by department

**Task (iii):** Create a pie chart to show the attrition percentage based on department. Drag Department into Colour, change the type to Pie, and use the total attrition count with a quick table calculation.

1. New sheet. Marks card: **Pie**.
2. Drag **Department** to **Colour**.
3. Drag **Attrition Count** to **Angle**.
4. Drag **Department** and **Attrition Count** to **Label**.
5. Right-click the Attrition Count on Label → **Quick Table Calculation** → **Percent of Total**.
6. Fit: Entire View.

:::fig Expected result: share of the attrition by department
type: draw
size: 460 100
poly 230 50.3 230 92.3 234.2 92.1 238.4 91.5 242.5 90.4 246.4 88.9 250.2 87.1 253.8 84.9 257.2 82.3 260.3 79.4 263 76.3 265.5 72.8 267.5 69.1 269.2 65.3 270.5 61.3 271.4 57.1 271.9 52.9 272 48.7 271.6 44.5 270.8 40.4 269.6 36.3 268 32.4 266 28.7 263.7 25.2 261 21.9 258 19 254.7 16.3 thin fill=blue
text 277.6 63 "Sales: 2 (40%)" left size=6.6
poly 230 50.3 254.7 16.3 251.2 14 247.4 12.1 243.5 10.5 239.4 9.4 235.3 8.6 231.1 8.3 226.8 8.4 222.6 8.9 218.5 9.9 214.5 11.2 210.7 13 207.1 15.1 203.6 17.6 200.5 20.4 197.6 23.5 195.1 26.9 192.9 30.5 191.1 34.3 189.7 38.3 188.7 42.4 188.2 46.6 188 50.8 188.3 55 189 59.2 190.1 63.3 thin fill=cream
text 200.6 7 "R&D: 2 (40%)" right size=6.6
poly 230 50.3 190.1 63.3 191.5 67.1 193.3 70.7 195.4 74.2 197.9 77.4 200.7 80.4 203.7 83 207 85.4 210.5 87.5 214.2 89.2 218 90.5 221.9 91.5 225.9 92.1 230 92.3 thin fill=green
text 200.6 88 "HR: 1 (20%)" right size=6.6
:::

| Department | Employees | Left | Share of all who left | Rate inside the department |
|---|---|---|---|---|
| Sales | 7 | 2 | 40% | 28.6% |
| R&D | 10 | 2 | 40% | 20.0% |
| HR | 3 | 1 | 20% | 33.3% |

**Two different questions.** HR has only 20% of the leavers, but its rate inside the department (33.3%) is the highest. The pie shows the share, not the rate.

## 5.1.4 Employees by age group

**Task (iv):** Create a bar chart to display the number of employees by age group.

```
Age Group :
IF [Age] < 25 THEN "Under 25"
ELSEIF [Age] <= 34 THEN "25-34"
ELSEIF [Age] <= 44 THEN "35-44"
ELSEIF [Age] <= 54 THEN "45-54"
ELSE "Over 54" END
```

1. Create the field **Age Group**.
2. Drag it to **Columns** and **Employee Count** to **Rows**. Marks: Bar. Show the labels.
3. Order: right-click the pill → **Sort** → **Manual**, so that *Under 25* comes first.

:::fig Expected result: employees by age group
type: draw
size: 460 108.4
text 47 16 "0" right size=6.6
line 52 36.5 440 36.5 cons
text 47 33.7 "2" right size=6.6
line 52 54.2 440 54.2 cons
text 47 51.4 "4" right size=6.6
line 52 71.9 440 71.9 cons
text 47 69.1 "6" right size=6.6
poly 69.1 18.8 112.5 18.8 112.5 36.5 69.1 36.5 thin fill=green
text 90.8 40.1 "2" center bold size=6.6
text 90.8 7 "Under 25" center size=6.6
poly 146.7 18.8 190.1 18.8 190.1 80.8 146.7 80.8 thin fill=green
text 168.4 84.4 "7" center bold size=6.6
text 168.4 7 "25–34" center size=6.6
poly 224.3 18.8 267.7 18.8 267.7 71.9 224.3 71.9 thin fill=green
text 246 75.5 "6" center bold size=6.6
text 246 7 "35–44" center size=6.6
poly 301.9 18.8 345.3 18.8 345.3 54.2 301.9 54.2 thin fill=green
text 323.6 57.8 "4" center bold size=6.6
text 323.6 7 "45–54" center size=6.6
poly 379.5 18.8 422.9 18.8 422.9 27.7 379.5 27.7 thin fill=green
text 401.2 31.3 "1" center bold size=6.6
text 401.2 7 "Over 54" center size=6.6
line 52 18.8 440 18.8 navy
text 52 96.4 "Number of employees" left italic size=6.6
:::

## 5.1.5 Highlight table of job satisfaction

**Task (v):** Create a highlight table to show the job satisfaction rating for each job role based on employee count.

1. Drag **Job Role** to **Rows** and **Job Satisfaction** to **Columns** (discrete dimension).
2. Drag **Employee Count** to **Text**.
3. Marks card: **Square**. Drag **Employee Count** to **Colour** as well.
4. Analysis → **Totals** → Show Row Grand Totals.
5. Colour → Edit Colours → one palette from light to dark.

:::fig Expected result: highlight table (the colour shows the number of employees)
type: draw
size: 460 102.6
poly 184 72 236 72 236 86 184 86 thin fill=grey
text 210 76.2 "1" center bold size=7
poly 236 72 288 72 288 86 236 86 thin fill=grey
text 262 76.2 "2" center bold size=7
poly 288 72 340 72 340 86 288 86 thin fill=grey
text 314 76.2 "3" center bold size=7
poly 340 72 392 72 392 86 340 86 thin fill=grey
text 366 76.2 "4" center bold size=7
text 288 90.6 "Job satisfaction" center bold size=7
poly 84 55 184 55 184 71 84 71 thin fill=grey
text 134 60.2 "Research Scientist" center size=6.8
poly 184 55 236 55 236 71 184 71 thin fill=lav
text 210 60.2 "1" center bold size=7.2
poly 236 55 288 55 288 71 236 71 thin fill=white
text 262 60.2 "0" center bold size=7.2
poly 288 55 340 55 340 71 288 71 thin fill=blue
text 314 60.2 "2" center bold size=7.2
poly 340 55 392 55 392 71 340 71 thin fill=blue
text 366 60.2 "2" center bold size=7.2
poly 84 39 184 39 184 55 84 55 thin fill=grey
text 134 44.2 "Lab Technician" center size=6.8
poly 184 39 236 39 236 55 184 55 thin fill=white
text 210 44.2 "0" center bold size=7.2
poly 236 39 288 39 288 55 236 55 thin fill=blue
text 262 44.2 "2" center bold size=7.2
poly 288 39 340 39 340 55 288 55 thin fill=lav
text 314 44.2 "1" center bold size=7.2
poly 340 39 392 39 392 55 340 55 thin fill=blue
text 366 44.2 "2" center bold size=7.2
poly 84 23 184 23 184 39 84 39 thin fill=grey
text 134 28.2 "Sales Executive" center size=6.8
poly 184 23 236 23 236 39 184 39 thin fill=lav
text 210 28.2 "1" center bold size=7.2
poly 236 23 288 23 288 39 236 39 thin fill=blue
text 262 28.2 "2" center bold size=7.2
poly 288 23 340 23 340 39 288 39 thin fill=green
text 314 28.2 "3" center bold size=7.2
poly 340 23 392 23 392 39 340 39 thin fill=lav
text 366 28.2 "1" center bold size=7.2
poly 84 7 184 7 184 23 84 23 thin fill=grey
text 134 12.2 "HR Executive" center size=6.8
poly 184 7 236 7 236 23 184 23 thin fill=lav
text 210 12.2 "1" center bold size=7.2
poly 236 7 288 7 288 23 236 23 thin fill=white
text 262 12.2 "0" center bold size=7.2
poly 288 7 340 7 340 23 288 23 thin fill=lav
text 314 12.2 "1" center bold size=7.2
poly 340 7 392 7 392 23 340 23 thin fill=lav
text 366 12.2 "1" center bold size=7.2
:::

**Result:** The largest group is the Sales Executives with the rating 3 (3 employees).

## 5.1.6 Attrition by education field

**Task (vi):** Create a horizontal bar chart to show the attrition count for each education field.

1. Drag **Education Field** to **Rows** and **Attrition Count** to **Columns**.
2. Sort in descending order. Show the labels.
3. Drag Education Field to Colour if colours are asked, and hide the legend.

:::fig Expected result: attrition by education field
type: draw
size: 460 98
poly 120 78.5 390 78.5 390 89.5 120 89.5 thin fill=lav
text 114 81.2 "Marketing" right size=6.8
text 395 81.2 "2" left bold size=6.8
poly 120 61.5 390 61.5 390 72.5 120 72.5 thin fill=lav
text 114 64.2 "Technical" right size=6.8
text 395 64.2 "2" left bold size=6.8
poly 120 44.5 255 44.5 255 55.5 120 55.5 thin fill=lav
text 114 47.2 "Human Resources" right size=6.8
text 260 47.2 "1" left bold size=6.8
text 114 30.2 "Life Sciences" right size=6.8
text 125 30.2 "0" left bold size=6.8
text 114 13.2 "Medical" right size=6.8
text 125 13.2 "0" left bold size=6.8
line 120 7 120 92 navy
:::

Horizontal bars are used because the names are long and can be read without turning the head.

## 5.1.7 Donut charts of attrition by gender for each age group

**Task (vii):** Create multiple donut charts to show the attrition rate by gender for different age groups.

1. Drag **Age Group** to **Columns**. This gives one chart for each age group.
2. Drag **Zero Axis** (0, Minimum) to **Rows** two times.
3. First Marks card: **Pie**; **Gender** on Colour, **Attrition Count** on Angle, **Attrition Rate** on Label.
4. Second Marks card: **Circle**, white, smaller; **Attrition Count** on Label.
5. Second pill → **Dual Axis**. Hide the axes.

:::fig Expected result: attrition by gender in each age group
type: draw
size: 460 92.9
poly 48 71.4 50.7 71.3 53.3 70.9 55.9 70.2 58.4 69.2 60.8 68 63.1 66.6 65.2 64.9 67.1 63.1 68.8 61 70.3 58.8 71.5 56.4 72.6 53.9 73.3 51.4 73.8 48.7 74 46.1 73.9 43.4 73.6 40.7 73 38.1 72.1 35.6 70.9 33.2 69.6 30.9 68 28.7 66.1 26.8 64.1 25 62 23.5 59.6 22.1 57.2 21.1 54.6 20.3 52 19.7 49.3 19.4 46.7 19.4 44 19.7 41.4 20.3 38.8 21.1 36.4 22.1 34 23.5 31.9 25 29.9 26.8 28 28.7 26.4 30.9 25.1 33.2 23.9 35.6 23 38.1 22.4 40.7 22.1 43.4 22 46.1 22.2 48.7 22.7 51.4 23.4 53.9 24.5 56.4 25.7 58.8 27.2 61 28.9 63.1 30.8 64.9 32.9 66.6 35.2 68 37.6 69.2 40.1 70.2 42.7 70.9 45.3 71.3 48 71.4 thin fill=blue
circle 48 45.4 14 thin fill=white
text 48 42.6 "1" center bold size=7.0
text 48 7 "Under 25" center bold size=6.8
poly 140 45.4 140 71.4 142.7 71.3 145.3 70.9 147.8 70.2 150.3 69.3 152.7 68.1 155 66.7 157 65 159 63.2 160.7 61.2 162.2 59 163.4 56.6 164.5 54.2 165.2 51.6 165.7 49 166 46.4 165.9 43.7 165.6 41.1 165.1 38.5 164.2 36 163.2 33.6 161.8 31.3 160.3 29.1 158.5 27.1 156.5 25.3 154.4 23.8 152.1 22.4 149.7 21.3 147.2 20.4 144.6 19.8 142 19.5 139.3 19.4 136.7 19.6 134.1 20.1 131.5 20.8 129.1 21.8 126.7 23.1 124.5 24.5 122.5 26.2 120.6 28.1 118.9 30.2 117.5 32.4 thin fill=pink
poly 140 45.4 117.5 32.4 116.3 34.7 115.4 37.1 114.7 39.6 114.2 42.2 114 44.8 114.1 47.3 114.4 49.9 115 52.4 115.8 54.9 116.9 57.3 118.2 59.5 119.7 61.6 121.4 63.6 123.3 65.3 125.4 66.9 127.6 68.2 129.9 69.4 132.3 70.2 134.8 70.9 137.4 71.3 140 71.4 thin fill=blue
circle 140 45.4 14 thin fill=white
text 140 42.6 "3" center bold size=7.0
text 140 7 "25–34" center bold size=6.8
poly 232 71.4 234.7 71.3 237.3 70.9 239.9 70.2 242.4 69.2 244.8 68 247.1 66.6 249.2 64.9 251.1 63.1 252.8 61 254.3 58.8 255.5 56.4 256.6 53.9 257.3 51.4 257.8 48.7 258 46.1 257.9 43.4 257.6 40.7 257 38.1 256.1 35.6 254.9 33.2 253.6 30.9 252 28.7 250.1 26.8 248.1 25 246 23.5 243.6 22.1 241.2 21.1 238.6 20.3 236 19.7 233.3 19.4 230.7 19.4 228 19.7 225.4 20.3 222.8 21.1 220.4 22.1 218 23.5 215.9 25 213.9 26.8 212 28.7 210.4 30.9 209.1 33.2 207.9 35.6 207 38.1 206.4 40.7 206.1 43.4 206 46.1 206.2 48.7 206.7 51.4 207.4 53.9 208.5 56.4 209.7 58.8 211.2 61 212.9 63.1 214.8 64.9 216.9 66.6 219.2 68 221.6 69.2 224.1 70.2 226.7 70.9 229.3 71.3 232 71.4 thin fill=pink
circle 232 45.4 14 thin fill=white
text 232 42.6 "1" center bold size=7.0
text 232 7 "35–44" center bold size=6.8
circle 324 45.4 26 thin fill=white
circle 324 45.4 14 thin fill=white
text 324 42.6 "0" center bold size=7
text 324 7 "45–54" center bold size=6.8
circle 416 45.4 26 thin fill=white
circle 416 45.4 14 thin fill=white
text 416 42.6 "0" center bold size=7
text 416 7 "Over 54" center bold size=6.8
poly 175.5 79.9 184.5 79.9 184.5 86.9 175.5 86.9 thin fill=pink
text 188 80.6 "female" left size=6.6
poly 235.5 79.9 244.5 79.9 244.5 86.9 235.5 86.9 thin fill=blue
text 248 80.6 "male" left size=6.6
:::

| Age group | Female left | Male left | Employees | Rate of the group |
|---|---|---|---|---|
| Under 25 | 0 | 1 | 2 | 50.0% |
| 25–34 | 2 | 1 | 7 | 42.9% |
| 35–44 | 1 | 0 | 6 | 16.7% |
| 45–54 | 0 | 0 | 4 | 0.0% |
| Over 54 | 0 | 0 | 1 | 0.0% |

**Dashboard:** KPIs at the top, pie and lollipop in the second row, age groups and donuts in the third row, highlight table at the right. Use Department and Education Field as filters.

**Conclusion of Experiment 11:** One employee in four has left. The rate is higher for women (33.3%) than for men (18.2%). The group 25–34 loses the most employees. All who left had a satisfaction of 1 or 2. The company should ask the young employees why they are not satisfied. (With only 20 rows this is an exercise and not proof.)

# 5.2 Experiment 12: Amazon Prime Dataset

**Aim:** To analyse the titles of Amazon Prime Video and to show them with a donut chart, an area chart, a bar chart of genres, a map, a text sheet and a dashboard.

The columns of the usual file are: *show_id, type, title, director, cast, country, date_added, release_year, rating, duration, listed_in* (genres) and *description*. The practice table has 12 invented titles.

| show_id | Type | Title | Country | Year | Genres (listed_in) |
|---|---|---|---|---|---|
| s1 | Movie | River Road | India | 2017 | Drama |
| s2 | TV Show | Code Hostel | India | 2019 | Comedy, Drama |
| s3 | Movie | Night Bus | India | 2018 | Thriller, Drama |
| s4 | Movie | Paper Moon Cafe | United States | 2017 | Comedy |
| s5 | TV Show | Harbour Six | United Kingdom | 2020 | Drama, Thriller |
| s6 | Movie | The Long Pitch | India | 2019 | Drama, Sport |
| s7 | Movie | Red Valley | United States | 2018 | Action, Thriller |
| s8 | TV Show | Little Robots | Japan | 2018 | Kids, Animation |
| s9 | Movie | Summer Tracks | United Kingdom | 2019 | Comedy, Romance |
| s10 | Movie | Deep Signal | United States | 2020 | Action, Science Fiction |
| s11 | TV Show | Village Doctor | India | 2020 | Drama, Comedy |
| s12 | Movie | Monsoon Letters | India | 2020 | Romance, Drama |

**Cleaning:** many rows of the real file have no country or director. Give the null values the alias *Not given*, or filter them out, and state it in the record.

## 5.2.1 Donut chart of movies and TV shows

**Task (i):** Create a donut chart to show the percentage of movies and TV shows.

1. Create **Zero Axis** = 0 and drag it to Rows two times (Minimum).
2. First card: **Pie**; **Type** on Colour; **show_id** on Angle → Measure → **Count (Distinct)**.
3. Label: Type, and CNTD(show_id) → Quick Table Calculation → **Percent of Total**.
4. Second card: **Circle**, white, smaller; CNTD(show_id) on Label for the total.
5. **Dual Axis**; hide the axes and lines.

:::fig Expected result: movies and TV shows
type: draw
size: 460 93
poly 230 47 230 87 234.1 86.8 238.1 86.2 242.1 85.1 245.9 83.7 249.6 81.9 253 79.7 256.2 77.2 259.2 74.4 261.8 71.2 264.1 67.9 266.1 64.3 267.6 60.5 268.8 56.6 269.6 52.6 270 48.5 269.9 44.4 269.5 40.4 268.6 36.4 267.3 32.5 265.6 28.8 263.6 25.3 261.2 21.9 258.5 18.9 255.4 16.1 252.2 13.7 248.7 11.6 245 9.9 241.1 8.6 237.1 7.6 233.1 7.1 229 7 224.9 7.3 220.9 8.1 217 9.2 213.2 10.7 209.6 12.6 206.2 14.9 203 17.5 200.1 20.4 197.6 23.6 195.4 27 thin fill=blue
text 271.6 20.2 "Movie: 8 (66.7%)" left size=6.6
poly 230 47 195.4 27 193.5 30.5 192.1 34.3 191 38.1 190.3 42 190 46 190.1 50 190.6 53.9 191.5 57.8 192.8 61.6 194.4 65.2 196.4 68.7 198.7 71.9 201.4 74.9 204.3 77.6 207.5 80 210.9 82.1 214.5 83.9 218.2 85.2 222.1 86.2 226 86.8 230 87 thin fill=cream
text 188.4 68.2 "TV Show: 4 (33.3%)" right size=6.6
circle 230 47 21 thin fill=white
text 230 48.4 "12" center bold size=7.0
text 230 40 "titles" center bold size=7.0
:::

## 5.2.2 Area chart by release year and type

**Task (ii):** Create an area chart to show the titles by release year and type.

1. Drag **release_year** to **Columns** → Continuous dimension.
2. Drag **show_id** to **Rows** → Count (Distinct).
3. Marks card: **Area**.
4. Drag **Type** to **Colour**.
5. Filter: release_year from 2017 onwards, if the older years have very few titles.

:::fig Expected result: titles by release year and type
type: draw
size: 460 115.6
line 70 40.4 410 40.4 cons
text 65 37.6 "1" right size=6.6
line 70 62.4 410 62.4 cons
text 65 59.6 "2" right size=6.6
line 70 84.4 410 84.4 cons
text 65 81.6 "3" right size=6.6
line 70 106.4 410 106.4 cons
text 65 103.6 "4" right size=6.6
poly 90 18.4 90 18.4 190 40.4 290 40.4 390 62.4 390 18.4 thin fill=pink
poly 90 62.4 190 84.4 290 84.4 390 106.4 390 62.4 290 40.4 190 40.4 90 18.4 thin fill=blue
text 90 7 "2017" center size=6.8
text 190 7 "2018" center size=6.8
text 290 7 "2019" center size=6.8
text 390 7 "2020" center size=6.8
line 70 18.4 410 18.4 navy
text 330 31.2 "TV shows" center bold size=6.8
text 240 55.4 "Movies" center bold size=6.8
:::

| Year | Movies | TV shows | Total |
|---|---|---|---|
| 2017 | 2 | 0 | 2 |
| 2018 | 2 | 1 | 3 |
| 2019 | 2 | 1 | 3 |
| 2020 | 2 | 2 | 4 |

In a **stacked** area chart the top line shows the total. The thickness of a colour shows the value of that type.

## 5.2.3 Top 10 genres

**Task (iii):** Create a horizontal bar chart to show the top 10 genres.

1. Drag **listed_in** to **Rows** and CNTD(**show_id**) to **Columns**.
2. Drag **listed_in** to **Filters** → **Top** tab → By field → **Top 10** by show_id, Count (Distinct).
3. Sort in descending order. Show the labels.

**One cell can hold many genres** ("Drama, Comedy"). To count each genre:

1. In the Data Source page: arrow of listed_in → **Split**. New columns Split 1, Split 2 appear.
2. Select these columns → **Pivot** → rename the values to **Genre**.
3. Filter out the null values, and always use **COUNTD(show_id)**.

:::fig Expected result: top genres
type: draw
size: 460 166
poly 120 146.5 390 146.5 390 157.5 120 157.5 thin fill=green
text 114 149.2 "Drama" right size=6.8
text 395 149.2 "7" left bold size=6.8
poly 120 129.5 274.3 129.5 274.3 140.5 120 140.5 thin fill=green
text 114 132.2 "Comedy" right size=6.8
text 279.3 132.2 "4" left bold size=6.8
poly 120 112.5 235.7 112.5 235.7 123.5 120 123.5 thin fill=green
text 114 115.2 "Thriller" right size=6.8
text 240.7 115.2 "3" left bold size=6.8
poly 120 95.5 197.1 95.5 197.1 106.5 120 106.5 thin fill=green
text 114 98.2 "Action" right size=6.8
text 202.1 98.2 "2" left bold size=6.8
poly 120 78.5 197.1 78.5 197.1 89.5 120 89.5 thin fill=green
text 114 81.2 "Romance" right size=6.8
text 202.1 81.2 "2" left bold size=6.8
poly 120 61.5 158.6 61.5 158.6 72.5 120 72.5 thin fill=green
text 114 64.2 "Animation" right size=6.8
text 163.6 64.2 "1" left bold size=6.8
poly 120 44.5 158.6 44.5 158.6 55.5 120 55.5 thin fill=green
text 114 47.2 "Kids" right size=6.8
text 163.6 47.2 "1" left bold size=6.8
poly 120 27.5 158.6 27.5 158.6 38.5 120 38.5 thin fill=green
text 114 30.2 "Science Fiction" right size=6.8
text 163.6 30.2 "1" left bold size=6.8
poly 120 10.5 158.6 10.5 158.6 21.5 120 21.5 thin fill=green
text 114 13.2 "Sport" right size=6.8
text 163.6 13.2 "1" left bold size=6.8
line 120 7 120 160 navy
:::

:::note Example 2 (Why COUNTD is needed)
**Question.** After the pivot, the practice table has one row for each title and genre. How many rows are there, and what do COUNT(show_id) and COUNTD(show_id) give?

**Solution.**

Number of genre entries = 7 + 4 + 3 + 2 + 2 + 1 + 1 + 1 + 1 = **22 rows**

**COUNT(show_id)** = 22, because every row is counted.

**COUNTD(show_id)** = **12**, the true number of titles.

So the bars of the genres add up to more than the number of titles. This is correct, because one title can belong to two genres.
:::

## 5.2.4 Map of titles by country

**Task (iv):** Create a map to display the total shows by country.

1. Give **country** the geographic role **Country/Region**. Double-click it.
2. Marks card: **Map** (filled), or Circle for a symbol map.
3. Drag CNTD(**show_id**) to **Colour** (or Size) and to **Label**.
4. Edit Locations for the names that are not found.
5. If a cell has many countries ("India, Japan"), split the column first.

:::fig Titles per country (the numbers shown on the map)
type: draw
size: 460 81
poly 120 61.5 390 61.5 390 72.5 120 72.5 thin fill=blue
text 114 64.2 "India" right size=6.8
text 395 64.2 "6" left bold size=6.8
poly 120 44.5 255 44.5 255 55.5 120 55.5 thin fill=blue
text 114 47.2 "United States" right size=6.8
text 260 47.2 "3" left bold size=6.8
poly 120 27.5 210 27.5 210 38.5 120 38.5 thin fill=blue
text 114 30.2 "United Kingdom" right size=6.8
text 215 30.2 "2" left bold size=6.8
poly 120 10.5 165 10.5 165 21.5 120 21.5 thin fill=blue
text 114 13.2 "Japan" right size=6.8
text 170 13.2 "1" left bold size=6.8
line 120 7 120 75 navy
:::

## 5.2.5 Text sheet with the description

**Task (v):** Create a text sheet to show the description of any movie or TV show.

1. New sheet: **Title Details**. Drag **title** to **Filters** → right-click → **Show Filter** → **Single Value (dropdown)**.
2. Drag **title**, **type**, **country**, **release_year** and **description** to **Text**.
3. Click **Text** → the three dots, and arrange the text:

```
<title>   (<type>, <release_year>)
Country: <country>
<description>
```

4. Fit: Entire View. Turn off the tooltip.

*Output for the practice data:* **River Road** (Movie, 2017), Country: India, followed by its description.

## 5.2.6 Interactive dashboard

**Task (vi):** Build an interactive dashboard.

:::fig Layout of the Amazon Prime dashboard
type: draw
size: 460 136
poly 10 116 450 116 450 130 10 130 thin fill=grey
text 230 120.2 "Amazon Prime titles" center bold size=7.2
poly 13 51 137 51 137 111 13 111 thin fill=cream
text 75 82.4 "Donut: movies" center size=6.8
text 75 74 "and TV shows" center size=6.8
poly 142 51 298 51 298 111 142 111 thin fill=green
text 220 82.4 "Map of titles by country" center size=6.8
text 220 74 "(filter action)" center size=6.8
poly 302 51 448 51 448 111 302 111 thin fill=blue
text 375 82.4 "Area chart by" center size=6.8
text 375 74 "release year and type" center size=6.8
poly 13 7 283 7 283 47 13 47 thin fill=lav
text 148 24.2 "Top 10 genres" center size=6.8
poly 286 7 448 7 448 47 286 47 thin fill=pink
text 367 28.4 "Text sheet: title," center size=6.8
text 367 20 "country, year, description" center size=6.8
:::

1. New dashboard with a dark background and light text, if a cinema look is wanted.
2. Place the sheets with two horizontal containers.
3. Add the filters **Type**, **Genre** and **title** (drop-down). Apply Type and Genre to all worksheets.
4. Click the map → **Use as Filter**.
5. Add a filter action from the genre bars to the text sheet.
6. **Test:** choose *TV Show*. The number in the donut must be 4. Click India on the map: with both types the number of titles must be 6.
7. Save as .twbx.

**Conclusion of Experiment 12:** Movies are 66.7% of the titles. India has the most titles (6), and **Drama** is the most common genre (7 titles).

# 5.3 Viva Questions with Answers

1. **What is a KPI?** A key performance indicator: one number that shows how well a goal is reached.
2. **What is the attrition rate?** Employees who left divided by the total number of employees.
3. **Why is it an aggregate calculation?** Both the numerator and the denominator must be added before the division.
4. **What are Measure Names and Measure Values?** Fields made by Tableau to show many measures in one view.
5. **What is a lollipop chart?** A thin bar with a circle at its end, made with a dual axis.
6. **Why synchronize the axes?** So that the circle sits exactly at the end of the bar.
7. **What is a highlight table?** A table whose cells are coloured by their value. It is also called a heat table.
8. **What is the difference between a heat map and a highlight table?** A heat map uses colour and size of a mark without numbers; a highlight table shows the numbers with colour.
9. **What is the difference between COUNT and COUNTD?** COUNT counts all the rows; COUNTD counts the different values.
10. **How are the top 10 found?** Filter → Top tab → By field → 10, and sort in descending order.
11. **What is an area chart?** A line chart filled with colour below the line, used for totals over time.
12. **Why is the genre column split?** One cell holds several genres separated by commas.
13. **How is a dashboard made interactive?** With filters, parameters, filter actions, highlight actions and tooltips.
14. **How do you share a Tableau workbook?** As a .twbx file, on Tableau Public or on Tableau Server, or as a PDF or an image.

:::note Common mistakes in this module
- Showing the attrition count when the question asks for the rate. Divide by the number of employees of the group.
- Writing AVG([Attrition Rate]) over groups of different size. Use SUM of the count divided by SUM of the employees.
- Letting Tableau sort the age groups by letters. Sort them manually.
- Counting the titles with COUNT after a pivot. Use COUNTD(show_id).
- Forgetting the null values of country and genre.
:::

# 5.4 Practice (with answers)

:::panel
1. A company has 1,470 employees and 237 have left. Find the attrition rate and the active employees. **Answer:** 237/1470 = 16.1%; active = 1470 − 237 = 1233.
2. A department has 40 employees and 6 left. Find its attrition rate. **Answer:** 6/40 = 15%.
3. Write a calculated field that gives 1 for an employee who left and 0 otherwise. **Answer:** IF [Attrition] = "Yes" THEN 1 ELSE 0 END.
4. In which age group is an employee of 44 years? **Answer:** 35–44.
5. A file has 9,000 titles, of which 7,200 are movies. What is the percentage of TV shows? **Answer:** (9000 − 7200)/9000 = 20%.
6. The genres "Drama, Comedy" are in one cell. Which two steps give one row for each genre? **Answer:** Split and Pivot.
7. Which chart is best to compare the ratings of job roles in rows and columns? **Answer:** A highlight table.
:::

# Quick Revision

:::panel
- **KPIs:** count, attrition count, rate, active, average age.
- **Rate** = SUM(attrition count)/SUM(employee count).
- **Lollipop:** measure twice → thin bar + circle → dual axis → synchronize.
- **Pie:** department on Colour, count on Angle, percent of total.
- **Highlight table:** square marks, count on Text and Colour.
- **Many donuts:** age group on Columns + donut steps.
- **Amazon Prime:** COUNTD(show_id) everywhere.
- **Genres:** split → pivot → Top 10 filter → sort.
- **Text sheet:** single value filter and fields on Text.
- **Dashboard:** map and bars as filters.
:::

# 5.5 Important Exam Questions

:::panel
1. Create KPIs for employee count, attrition count, attrition rate, active employees and average age.
2. Create a lollipop chart to show the attrition rate by gender.
3. Create a pie chart to show the attrition percentage by department.
4. Create a highlight table of the job satisfaction rating for each job role.
5. Create multiple donut charts of the attrition rate by gender for different age groups.
6. Create a donut chart of the percentage of movies and TV shows and an area chart by release year and type.
7. Create a horizontal bar chart of the top 10 genres and a map of the shows by country.
8. Create a text sheet with the description of a title and build an interactive dashboard.
:::

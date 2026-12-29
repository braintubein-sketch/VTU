---
code: BAIL504
subject: Data Visualization Lab
scheme: VTU 2022 Scheme
kind: lab
module: 0
title: All 12 experiments with viva questions
syllabus: This manual has all 12 experiments of the VTU list for the Data Visualization Lab, done with Tableau and Power BI. Each experiment has the aim, the steps, the formulas, the expected output, the result and viva questions with answers. The practice data are small, so every total can be checked by hand.
---

# List of Experiments

| No. | Experiment | Tool |
|---|---|---|
| 1 | Tableau workspace, terminology and basic functions | Tableau |
| 2 | Connecting to files and databases, Tableau joins | Tableau |
| 3 | Creating a view: formatting, filters, calculated fields, parameters | Tableau |
| 4 | Dashboard design, containers, actions and storytelling | Tableau |
| 5 | Components of Power BI, flow of work, five main areas | Power BI |
| 6 | Querying, cleaning and transforming data from CSV and Excel | Power BI |
| 7 | Reports, chart types, formatting of titles and colours | Power BI |
| 8 | Dashboards, filters and formatting in Power BI | Power BI |
| 9 | Sales dataset: map, line chart, bins, donut, butterfly chart, dashboard | Tableau |
| 10 | GDP dataset: symbol map, bar graph, pie chart, scatter plot, dashboard | Tableau |
| 11 | HR dataset: KPIs, lollipop chart, pie, highlight table, multiple donuts | Tableau |
| 12 | Amazon Prime dataset: donut, area chart, top 10 genres, map, text sheet | Tableau |

# About This Lab

**Data visualization** is the display of data as charts, maps and dashboards so that people can see patterns quickly and take decisions. In this laboratory two tools are used: **Tableau** and **Microsoft Power BI**.

**What to write in the record for each experiment:** aim, dataset, procedure (steps), formula of the calculated fields, output (screenshot of the chart) and result (one or two sentences on what the chart shows).

**In the practical examination** you get one experiment. The steps are: write the procedure, do it on the computer, show the output, and answer the viva questions.

:::note Before you start
The steps in this manual use the usual names of the menus. The names and the places of some buttons change a little between versions of Tableau and Power BI. The practice data in this manual are small so that every total can be checked by hand. Use the dataset given by your college in the examination.
:::

**Which chart for which question?**

| Question | Chart |
|---|---|
| Which is bigger? | Bar or column chart |
| How does it change with time? | Line or area chart |
| What is the share of each part? | Pie or donut chart (up to five parts) |
| How are the values spread? | Histogram (bins) |
| Are two measures related? | Scatter plot |
| Where does it happen? | Filled map or symbol map |
| Compare two groups side by side | Butterfly chart |
| Many numbers in rows and columns | Highlight table |

# Experiment 1: Getting Started with Tableau

**Aim:** To study the Tableau workspace, the terminology and the basic functions.

**Software:** Tableau (Public or Desktop)

## 1.1 The Tableau workspace

:::fig The Tableau workspace
type: draw
size: 460 216.5
poly 5 197.5 455 197.5 455 210.5 5 210.5 thin fill=grey
text 230 201.2 "Menu bar: File  Data  Worksheet  Dashboard  Story  Analysis  Map  Format" center size=6.8
poly 5 182.5 455 182.5 455 195.5 5 195.5 thin fill=cream
text 230 186.2 "Toolbar: undo, save, new data, swap rows and columns, sort, fit, Show Me" center size=6.8
poly 5 25 95 25 95 179 5 179 thin fill=blue
text 50 120.2 "DATA PANE" center size=6.8
text 50 111.8 "(Analytics pane beside it)" center size=6.8
text 50 103.4 "Dimensions: blue" center size=6.8
text 50 95 "Measures: green" center size=6.8
text 50 86.6 "Calculated fields" center size=6.8
text 50 78.2 "Sets, Parameters" center size=6.8
poly 98 149 182 149 182 179 98 179 thin fill=lav
text 140 161.2 "Pages shelf" center size=6.8
poly 98 113 182 113 182 147 98 147 thin fill=lav
text 140 127.2 "Filters shelf" center size=6.8
poly 98 27 182 27 182 111 98 111 thin fill=pink
text 140 78.8 "Marks card" center size=6.8
text 140 70.4 "Colour, Size, Label" center size=6.8
text 140 62 "Detail, Tooltip" center size=6.8
text 140 53.6 "Shape" center size=6.8
poly 185 164.5 361 164.5 361 179.5 185 179.5 thin fill=green
text 273 169.2 "Columns shelf" center size=6.8
poly 185 146.5 361 146.5 361 161.5 185 161.5 thin fill=green
text 273 151.2 "Rows shelf" center size=6.8
poly 185 25 361 25 361 143 185 143 thin fill=white
text 273 85.4 "VIEW" center size=7.4
text 273 77 "(the chart is drawn here)" center size=7.4
poly 365 25 455 25 455 179 365 179 thin fill=cream
text 410 111.8 "SHOW ME" center size=6.8
text 410 103.4 "24 chart types" center size=6.8
text 410 95 "suggested by the" center size=6.8
text 410 86.6 "chosen fields" center size=6.8
poly 5 7 455 7 455 21 5 21 thin fill=grey
text 230 11.2 "Data Source tab | Sheet 1 | new worksheet, dashboard, story   and   Status bar: marks, rows, total" center size=6.8
:::

1. **Menu bar and toolbar:** commands such as save, undo, new data source, swap rows and columns, sort, fit and presentation mode.
2. **Data pane:** the tables and fields of the data source. **Analytics pane:** average line, trend line, forecast, totals.
3. **Shelves:** *Columns* and *Rows* make the structure of the view. *Filters* limits the data. *Pages* splits the view into a series of pages.
4. **Marks card:** controls the look of the marks: type of mark, colour, size, label, detail, tooltip, shape.
5. **View (canvas):** the place where the chart appears.
6. **Show Me:** suggests charts that suit the selected fields.
7. **Sheet tabs:** worksheets, dashboards and stories. The **Data Source** tab is at the left.
8. **Status bar:** number of marks, rows and the total.

## 1.2 Terminology

| Term | Meaning | Example |
|---|---|---|
| Dimension | A field that describes; it divides the data | State, Gender, Category |
| Measure | A number that is added or averaged | Revenue, Profit, Age |
| Discrete (blue pill) | Separate values; makes headers | Month name |
| Continuous (green pill) | A range of values; makes an axis | Revenue |
| Aggregation | Joins many rows into one value | SUM, AVG, COUNT, MIN, MAX |
| Granularity | The level of detail of the view | Per state, per order |
| Mark | One data point in the view | One bar, one circle |
| Pill | A field placed on a shelf | SUM(Revenue) |
| Worksheet | One chart | Revenue by state |
| Dashboard | Many sheets on one screen | Sales dashboard |
| Story | A sequence of sheets or dashboards | Three story points |

**Blue is not "dimension" and green is not "measure".** Blue means discrete and green means continuous. A date can be blue or green.

**Data types in Tableau:** string (Abc), number (#), date (calendar), date and time, boolean (T|F), geographic (globe).

## 1.3 File types

| File | Contents |
|---|---|
| .twb | Workbook only (needs the data file) |
| .twbx | Packaged workbook with the data; use this for submission |
| .tds, .tdsx | Data source, alone or with the data |
| .hyper | Extract: a compressed copy of the data |

## 1.4 Basic functions

| Type | Functions | Example |
|---|---|---|
| Aggregate | SUM, AVG, MIN, MAX, COUNT, COUNTD | COUNTD([Order ID]) |
| String | LEFT, RIGHT, LEN, UPPER, CONTAINS, SPLIT | LEFT([State], 3) |
| Date | TODAY, YEAR, MONTH, DATEDIFF, DATEADD | YEAR([Order Date]) |
| Logical | IF, IIF, CASE, AND, OR, ISNULL | IF [Profit] > 0 THEN "Yes" ELSE "No" END |
| Number | ROUND, ABS, CEILING, FLOOR | ROUND([Revenue], 0) |
| Type change | INT, STR, DATE, FLOAT | STR([Year]) |

**COUNT and COUNTD.** COUNT counts all the rows that are not null. COUNTD counts only the different values. For the values A, A, B, COUNT is 3 and COUNTD is 2.

## 1.5 Procedure: the first chart

1. Open Tableau. In the **Connect** pane choose **Text file** or **Microsoft Excel** and open the sales file.
2. In the Data Source page check the table and the data types. Click **Sheet 1**.
3. Drag **State** to **Rows** and **Revenue** to **Columns**. Tableau writes SUM(Revenue) and draws bars.
4. Click the **sort descending** button on the toolbar.
5. Drag **Revenue** to **Label** on the Marks card.
6. Drag **Category** to **Colour** and see how the bars are divided. Use **Undo**.
7. Rename the sheet: right-click the tab → **Rename**.
8. Save the workbook as **.twbx**.

:::fig Expected view: revenue by state (₹)
type: draw
size: 460 132
poly 120 112.5 390 112.5 390 123.5 120 123.5 thin fill=blue
text 114 115.2 "Karnataka" right size=6.8
text 395 115.2 "80,000" left bold size=6.8
poly 120 95.5 319.1 95.5 319.1 106.5 120 106.5 thin fill=blue
text 114 98.2 "Maharashtra" right size=6.8
text 324.1 98.2 "59,000" left bold size=6.8
poly 120 78.5 282 78.5 282 89.5 120 89.5 thin fill=blue
text 114 81.2 "Tamil Nadu" right size=6.8
text 287 81.2 "48,000" left bold size=6.8
poly 120 61.5 197.6 61.5 197.6 72.5 120 72.5 thin fill=blue
text 114 64.2 "Delhi" right size=6.8
text 202.6 64.2 "23,000" left bold size=6.8
poly 120 44.5 157.1 44.5 157.1 55.5 120 55.5 thin fill=blue
text 114 47.2 "Gujarat" right size=6.8
text 162.1 47.2 "11,000" left bold size=6.8
poly 120 27.5 150.4 27.5 150.4 38.5 120 38.5 thin fill=blue
text 114 30.2 "West Bengal" right size=6.8
text 155.4 30.2 "9,000" left bold size=6.8
poly 120 10.5 140.2 10.5 140.2 21.5 120 21.5 thin fill=blue
text 114 13.2 "Odisha" right size=6.8
text 145.2 13.2 "6,000" left bold size=6.8
line 120 7 120 126 navy
:::

**Result:** The workspace was studied and a sorted bar chart was made. Karnataka has the highest revenue, ₹80,000.

## 1.6 Viva Questions with Answers

1. **What is Tableau?** A tool that connects to data and makes interactive charts, dashboards and stories by drag and drop.
2. **What is the difference between a dimension and a measure?** A dimension describes and divides the data; a measure is a number that is aggregated.
3. **What do blue and green pills mean?** Blue is discrete and gives headers; green is continuous and gives an axis.
4. **What is the difference between .twb and .twbx?** The .twb file has no data; the .twbx file contains the data.
5. **What is a null value?** A missing value. It is not the same as zero.
6. **What is the Marks card?** The box that controls the type, colour, size, label, detail and tooltip of the marks.
7. **What does Show Me do?** It suggests the chart types that suit the selected fields.
8. **What is the difference between COUNT and COUNTD?** COUNT counts all the values that are not null; COUNTD counts only the different ones.

# Experiment 2: Connecting to Data Sources and Joins

**Aim:** To connect to data sources, to understand the connection to a database and to learn the types of Tableau joins.

**Software:** Tableau (Public or Desktop)

## 2.1 Kinds of connections

- **To a file:** Excel, text or CSV, JSON, PDF, spatial file, statistical file, Access.
- **To a server:** Microsoft SQL Server, MySQL, PostgreSQL, Oracle, Google BigQuery, Snowflake, Tableau Server. (Tableau Public connects mainly to files and a few web sources.)

| Point | Live connection | Extract |
|---|---|---|
| Where is the data? | In the source; read each time | A copy in a .hyper file |
| Freshness | Always the latest | Latest at the last refresh |
| Speed | Depends on the database | Usually fast |
| Work offline | No | Yes |

## 2.2 Procedure: connecting to a file

1. Open Tableau → **Connect** → **To a File** → **Microsoft Excel** or **Text file**.
2. Select the file and click **Open**. The sheets are listed at the left.
3. Drag a sheet to the canvas. The rows are shown below in the data grid.
4. Choose **Live** or **Extract** at the top right.
5. Correct the names and the data types. Click **Sheet 1**.

If the file has titles or empty rows at the top, use **Data Interpreter** (Cleaned with Data Interpreter).

## 2.3 Procedure: connecting to a database

1. **Connect** → **To a Server** → for example **MySQL**. Install the driver if Tableau asks for it.
2. Enter the **server name**, the **port** (MySQL uses 3306), the **database**, the user name and the password.
3. Click **Sign In**. Select the database (schema).
4. Drag a table to the canvas, or use **New Custom SQL**:

```
SELECT o.order_id, o.revenue, c.city
FROM orders o
INNER JOIN customers c ON o.customer_id = c.customer_id;
```

5. Click **Update Now** and go to the sheet.

## 2.4 Tableau joins

A **join** puts the columns of two tables side by side, by matching a common field (key).

:::fig Types of joins (the coloured rows are kept)
type: draw
size: 460 83
poly 59.5 23.2 61.3 24.4 63.1 25.8 64.6 27.3 66 29.1 67.2 30.9 68.2 32.9 69 34.9 69.5 37 69.9 39.2 70 41.4 69.9 43.6 69.5 45.8 69 47.9 68.2 49.9 67.2 51.9 66 53.7 64.6 55.5 63.1 57 61.3 58.4 59.5 59.6 60.5 59.6 58.7 58.4 56.9 57 55.4 55.5 54 53.7 52.8 51.9 51.8 49.9 51 47.9 50.5 45.8 50.1 43.6 50 41.4 50.1 39.2 50.5 37 51 34.9 51.8 32.9 52.8 30.9 54 29.1 55.4 27.3 56.9 25.8 58.7 24.4 60.5 23.2 thin fill=cream
circle 49 41.4 21 navy
circle 71 41.4 21 navy
text 60 7 "Inner join" center bold size=7
poly 171.5 59.6 169.5 60.6 167.5 61.4 165.4 61.9 163.2 62.3 161 62.4 158.8 62.3 156.6 61.9 154.5 61.4 152.5 60.6 150.5 59.6 148.7 58.4 146.9 57 145.4 55.5 144 53.7 142.8 51.9 141.8 49.9 141 47.9 140.5 45.8 140.1 43.6 140 41.4 140.1 39.2 140.5 37 141 34.9 141.8 32.9 142.8 30.9 144 29.1 145.4 27.3 146.9 25.8 148.7 24.4 150.5 23.2 152.5 22.2 154.5 21.4 156.6 20.9 158.8 20.5 161 20.4 163.2 20.5 165.4 20.9 167.5 21.4 169.5 22.2 171.5 23.2 172.5 23.2 170.7 24.4 168.9 25.8 167.4 27.3 166 29.1 164.8 30.9 163.8 32.9 163 34.9 162.5 37 162.1 39.2 162 41.4 162.1 43.6 162.5 45.8 163 47.9 163.8 49.9 164.8 51.9 166 53.7 167.4 55.5 168.9 57 170.7 58.4 172.5 59.6 thin fill=blue
poly 171.5 23.2 173.3 24.4 175.1 25.8 176.6 27.3 178 29.1 179.2 30.9 180.2 32.9 181 34.9 181.5 37 181.9 39.2 182 41.4 181.9 43.6 181.5 45.8 181 47.9 180.2 49.9 179.2 51.9 178 53.7 176.6 55.5 175.1 57 173.3 58.4 171.5 59.6 172.5 59.6 170.7 58.4 168.9 57 167.4 55.5 166 53.7 164.8 51.9 163.8 49.9 163 47.9 162.5 45.8 162.1 43.6 162 41.4 162.1 39.2 162.5 37 163 34.9 163.8 32.9 164.8 30.9 166 29.1 167.4 27.3 168.9 25.8 170.7 24.4 172.5 23.2 thin fill=cream
circle 161 41.4 21 navy
circle 183 41.4 21 navy
text 172 7 "Left join" center bold size=7
poly 288.5 23.2 290.5 22.2 292.5 21.4 294.6 20.9 296.8 20.5 299 20.4 301.2 20.5 303.4 20.9 305.5 21.4 307.5 22.2 309.5 23.2 311.3 24.4 313.1 25.8 314.6 27.3 316 29.1 317.2 30.9 318.2 32.9 319 34.9 319.5 37 319.9 39.2 320 41.4 319.9 43.6 319.5 45.8 319 47.9 318.2 49.9 317.2 51.9 316 53.7 314.6 55.5 313.1 57 311.3 58.4 309.5 59.6 307.5 60.6 305.5 61.4 303.4 61.9 301.2 62.3 299 62.4 296.8 62.3 294.6 61.9 292.5 61.4 290.5 60.6 288.5 59.6 287.5 59.6 289.3 58.4 291.1 57 292.6 55.5 294 53.7 295.2 51.9 296.2 49.9 297 47.9 297.5 45.8 297.9 43.6 298 41.4 297.9 39.2 297.5 37 297 34.9 296.2 32.9 295.2 30.9 294 29.1 292.6 27.3 291.1 25.8 289.3 24.4 287.5 23.2 thin fill=blue
poly 287.5 23.2 289.3 24.4 291.1 25.8 292.6 27.3 294 29.1 295.2 30.9 296.2 32.9 297 34.9 297.5 37 297.9 39.2 298 41.4 297.9 43.6 297.5 45.8 297 47.9 296.2 49.9 295.2 51.9 294 53.7 292.6 55.5 291.1 57 289.3 58.4 287.5 59.6 288.5 59.6 286.7 58.4 284.9 57 283.4 55.5 282 53.7 280.8 51.9 279.8 49.9 279 47.9 278.5 45.8 278.1 43.6 278 41.4 278.1 39.2 278.5 37 279 34.9 279.8 32.9 280.8 30.9 282 29.1 283.4 27.3 284.9 25.8 286.7 24.4 288.5 23.2 thin fill=cream
circle 277 41.4 21 navy
circle 299 41.4 21 navy
text 288 7 "Right join" center bold size=7
poly 399.5 59.6 397.5 60.6 395.5 61.4 393.4 61.9 391.2 62.3 389 62.4 386.8 62.3 384.6 61.9 382.5 61.4 380.5 60.6 378.5 59.6 376.7 58.4 374.9 57 373.4 55.5 372 53.7 370.8 51.9 369.8 49.9 369 47.9 368.5 45.8 368.1 43.6 368 41.4 368.1 39.2 368.5 37 369 34.9 369.8 32.9 370.8 30.9 372 29.1 373.4 27.3 374.9 25.8 376.7 24.4 378.5 23.2 380.5 22.2 382.5 21.4 384.6 20.9 386.8 20.5 389 20.4 391.2 20.5 393.4 20.9 395.5 21.4 397.5 22.2 399.5 23.2 400.5 23.2 398.7 24.4 396.9 25.8 395.4 27.3 394 29.1 392.8 30.9 391.8 32.9 391 34.9 390.5 37 390.1 39.2 390 41.4 390.1 43.6 390.5 45.8 391 47.9 391.8 49.9 392.8 51.9 394 53.7 395.4 55.5 396.9 57 398.7 58.4 400.5 59.6 thin fill=blue
poly 400.5 23.2 402.5 22.2 404.5 21.4 406.6 20.9 408.8 20.5 411 20.4 413.2 20.5 415.4 20.9 417.5 21.4 419.5 22.2 421.5 23.2 423.3 24.4 425.1 25.8 426.6 27.3 428 29.1 429.2 30.9 430.2 32.9 431 34.9 431.5 37 431.9 39.2 432 41.4 431.9 43.6 431.5 45.8 431 47.9 430.2 49.9 429.2 51.9 428 53.7 426.6 55.5 425.1 57 423.3 58.4 421.5 59.6 419.5 60.6 417.5 61.4 415.4 61.9 413.2 62.3 411 62.4 408.8 62.3 406.6 61.9 404.5 61.4 402.5 60.6 400.5 59.6 399.5 59.6 401.3 58.4 403.1 57 404.6 55.5 406 53.7 407.2 51.9 408.2 49.9 409 47.9 409.5 45.8 409.9 43.6 410 41.4 409.9 39.2 409.5 37 409 34.9 408.2 32.9 407.2 30.9 406 29.1 404.6 27.3 403.1 25.8 401.3 24.4 399.5 23.2 thin fill=blue
poly 399.5 23.2 401.3 24.4 403.1 25.8 404.6 27.3 406 29.1 407.2 30.9 408.2 32.9 409 34.9 409.5 37 409.9 39.2 410 41.4 409.9 43.6 409.5 45.8 409 47.9 408.2 49.9 407.2 51.9 406 53.7 404.6 55.5 403.1 57 401.3 58.4 399.5 59.6 400.5 59.6 398.7 58.4 396.9 57 395.4 55.5 394 53.7 392.8 51.9 391.8 49.9 391 47.9 390.5 45.8 390.1 43.6 390 41.4 390.1 39.2 390.5 37 391 34.9 391.8 32.9 392.8 30.9 394 29.1 395.4 27.3 396.9 25.8 398.7 24.4 400.5 23.2 thin fill=cream
circle 389 41.4 21 navy
circle 411 41.4 21 navy
text 400 7 "Full outer join" center bold size=7
text 20 71 "left table" left italic size=6.4
text 66 71 "right table" left italic size=6.4
:::

| Join | Rows that are kept |
|---|---|
| Inner | Only the rows that match in both tables |
| Left | All rows of the left table and the matching rows of the right |
| Right | All rows of the right table and the matching rows of the left |
| Full outer | All rows of both tables |

Where there is no match, the empty cells are filled with **null**.

:::note Example 1 (Rows given by each join)
**Question.** The table Orders has the order numbers 1, 2, 3, 4. The table Returns has the order numbers 2, 4, 5. How many rows does each join give?

**Solution.**

The numbers 2 and 4 are in both tables.

| Join | Order numbers | Rows |
|---|---|---|
| Inner | 2, 4 | 2 |
| Left (Orders is left) | 1, 2, 3, 4 | 4 |
| Right | 2, 4, 5 | 3 |
| Full outer | 1, 2, 3, 4, 5 | 5 |

In the left join, the return columns of orders 1 and 3 are null. These are the orders that were not returned.
:::

**Procedure**

1. Drag the first table to the canvas and **double-click** it to open the join canvas.
2. Drag the second table next to it. Two circles appear between the tables.
3. Click the circles. Select **Inner, Left, Right** or **Full Outer**.
4. Choose the common field on both sides, for example Order ID = Order ID.
5. Check the number of rows in the data grid.

**Join, relationship, union and blend**

- **Relationship** (the line between two tables): Tableau decides the join later, for each view. It avoids double counting.
- **Union:** puts rows below rows, for tables with the same columns, such as Sales_Jan and Sales_Feb.
- **Blend:** combines data from two data sources inside a sheet; one is primary, the other is secondary.

**Result:** Tableau was connected to a file and to a database, and the four joins were tried.

## 2.5 Viva Questions with Answers

1. **Live connection or extract?** Live reads the source each time; an extract is a saved copy that is faster and works offline.
2. **What is the default join in Tableau?** Inner join.
3. **What is the difference between a join and a union?** A join adds columns; a union adds rows.
4. **When do null values appear in a left join?** When a row of the left table has no match in the right table.
5. **What is a relationship in Tableau?** A flexible link between two tables. Tableau chooses the join for each view.
6. **What is data blending?** Combining two data sources in one sheet, with one primary and one secondary source.
7. **What does Data Interpreter do?** It removes titles, notes and empty rows from an untidy Excel sheet.

# Experiment 3: Creating a View

**Aim:** To create a view and to format charts, add filters, calculated fields and parameters.

**Software:** Tableau (Public or Desktop)

## 3.1 Formatting a chart

1. Make a chart: **Category** on Columns and **Revenue** on Rows.
2. **Colour:** drag Category to Colour → Edit Colours → choose a palette.
3. **Labels:** click Label → Show mark labels.
4. **Number format:** right-click the axis or the pill → Format → Currency (Custom), prefix ₹.
5. **Axis:** double-click the axis → title and range.
6. **Title:** double-click the title and write what the chart shows, for example "Bikes bring the highest revenue".
7. **Lines and shading:** Format menu → Shading, Borders, Lines. Remove lines that are not needed.
8. **Tooltip:** click Tooltip and edit the text.

## 3.2 Adding filters

1. Drag **State** to the **Filters** shelf and tick the states. This is a **dimension filter**.
2. Drag **Revenue** to Filters → **Sum** → give a range. This is a **measure filter**.
3. Drag **Order Date** to Filters → Range of dates or Relative date.
4. Right-click the filter pill → **Show Filter**. The user can now change it (list, drop-down, slider).
5. For a top N filter: State → Filters → **Top** tab → By field → Top 5 by SUM(Revenue).

:::fig Order in which Tableau applies filters
type: draw
size: 460 45
poly 5 7 75 7 75 39 5 39 thin fill=blue
text 40 24.4 "1. Extract" center size=6.8
text 40 16 "filter" center size=6.8
poly 81 7 151 7 151 39 81 39 thin fill=cream
text 116 24.4 "2. Data source" center size=6.8
text 116 16 "filter" center size=6.8
poly 157 7 227 7 227 39 157 39 thin fill=green
text 192 24.4 "3. Context" center size=6.8
text 192 16 "filter" center size=6.8
poly 233 7 303 7 303 39 233 39 thin fill=pink
text 268 24.4 "4. Dimension" center size=6.8
text 268 16 "filter" center size=6.8
poly 309 7 379 7 379 39 309 39 thin fill=lav
text 344 24.4 "5. Measure" center size=6.8
text 344 16 "filter" center size=6.8
poly 385 7 455 7 455 39 385 39 thin fill=grey
text 420 24.4 "6. Table calc." center size=6.8
text 420 16 "filter" center size=6.8
arrow 75 23 81 23 navy
arrow 151 23 157 23 navy
arrow 227 23 233 23 navy
arrow 303 23 309 23 navy
arrow 379 23 385 23 navy
:::

A **context filter** is applied before the other dimension filters. Use it when a top 5 must be found inside one region: right-click the Region filter → **Add to Context**.

## 3.3 Calculated fields

A **calculated field** is a new field made with a formula.

1. **Analysis** → **Create Calculated Field** (or right-click in the Data pane).
2. Give a name, write the formula, check the message "The calculation is valid", click OK.

```
Profit            : [Revenue] - [Cost]
Profit Margin     : SUM([Profit]) / SUM([Revenue])
Result of order   : IF [Profit] > 0 THEN "Profit" ELSE "Loss" END
Revenue per state : { FIXED [State] : SUM([Revenue]) }
```

:::note Example 1 (Why the sums are divided)
**Question.** Two orders have revenues ₹100 and ₹900 and profits ₹50 and ₹90. Find the profit margin with SUM(Profit)/SUM(Revenue), and compare it with the average of the two row margins.

**Solution.**

**Ratio of the sums** = (50 + 90)/(100 + 900) = 140/1000 = **14%**

**Average of the row margins** = (50/100 + 90/900)/2 = (50% + 10%)/2 = **30%**

The right margin of the business is 14%. So write SUM([Profit])/SUM([Revenue]) and not AVG([Profit]/[Revenue]).
:::

**Types of calculation:** row level ([Revenue] − [Cost]), aggregate (SUM, AVG), **table calculation** (running total, percent of total, rank) and **level of detail** (FIXED, INCLUDE, EXCLUDE).

## 3.4 Parameters

A **parameter** is a single value that the user can change. It can be used in a calculated field, a filter or a reference line.

*Example 1: top N states*

1. Data pane → arrow → **Create Parameter**. Name: Top N, type: integer, range: 1 to 10, value: 5.
2. State → Filters → **Top** → By field → choose the parameter **Top N** instead of a number.
3. Right-click the parameter → **Show Parameter**.

*Example 2: choose the measure*

1. Create a parameter **Select Measure**, type string, list: Revenue, Profit.
2. Create the calculated field:

```
CASE [Select Measure]
WHEN "Revenue" THEN SUM([Revenue])
WHEN "Profit"  THEN SUM([Profit])
END
```

3. Put this field on Rows. The chart changes with the choice.

| Point | Filter | Parameter |
|---|---|---|
| Values | One or many | Only one |
| Works on | A field of one data source | The whole workbook |
| By itself | Removes data | Does nothing until it is used in a formula or a filter |

**Result:** A formatted view with filters, calculated fields and a parameter was made.

## 3.5 Viva Questions with Answers

1. **What is a calculated field?** A new field made with a formula from the fields of the data.
2. **What is a context filter?** A filter that is applied before the other dimension filters.
3. **What is a parameter?** One value chosen by the user that can be used in formulas, filters and reference lines.
4. **What is an LOD expression?** A formula such as { FIXED [State] : SUM([Revenue]) } that is calculated at a chosen level.
5. **What is a table calculation?** A calculation on the values that are in the view, such as running total, rank or percent of total.
6. **Why is the profit margin SUM(Profit)/SUM(Revenue)?** A ratio of sums gives every rupee the same weight; an average of row ratios does not.

# Experiment 4: Dashboard Design and Storytelling

**Aim:** To design a dashboard with its components, containers and actions, and to tell a story with data.

**Software:** Tableau (Public or Desktop)

## 4.1 Components of a dashboard

- **Sheets:** the charts
- **Objects:** text, image, web page, blank, navigation button, download button, extension
- **Containers:** horizontal and vertical boxes that hold other items
- **Filters, legends and parameters**
- **Title** and **KPIs** (key numbers)

**Tiled and floating.** *Tiled* items fill the grid and do not overlap. *Floating* items can be placed anywhere, also on top of others.

:::fig Layout of a dashboard made with containers
type: draw
size: 460 146
poly 10 124 450 124 450 140 10 140 thin fill=grey
text 230 129.2 "Title: Sales dashboard (text object)" center bold size=7.2
poly 10 92 450 92 450 120 10 120 thin fill=white
poly 20 96 110 96 110 116 20 116 thin fill=blue
text 65 103.2 "KPI: revenue" center size=6.8
poly 130 96 220 96 220 116 130 116 thin fill=blue
text 175 103.2 "KPI: profit" center size=6.8
poly 240 96 330 96 330 116 240 116 thin fill=blue
text 285 103.2 "KPI: orders" center size=6.8
poly 350 96 440 96 440 116 350 116 thin fill=blue
text 395 103.2 "KPI: average" center size=6.8
poly 13 7 247 7 247 85 13 85 thin fill=green
text 130 47.4 "Map of revenue by state" center size=6.8
text 130 39 "(used as a filter: click a state)" center size=6.8
poly 253 47 347 47 347 85 253 85 thin fill=cream
text 300 67.4 "Line chart" center size=6.8
text 300 59 "by month" center size=6.8
poly 253 7 347 7 347 45 253 45 thin fill=cream
text 300 27.4 "Donut chart" center size=6.8
text 300 19 "by region" center size=6.8
poly 353 7 449 7 449 85 353 85 thin fill=lav
text 401 51.6 "Filters, legend" center size=6.8
text 401 43.2 "and parameter" center size=6.8
text 401 34.8 "(vertical container)" center size=6.8
:::

## 4.2 Procedure: making a dashboard

1. **Dashboard** → **New Dashboard**.
2. **Size:** choose Automatic, or a fixed size such as 1200 × 800.
3. Drag a **Horizontal container** for the KPIs and a second one for the charts.
4. Drag the sheets into the containers.
5. Click the container → arrow → **Distribute Contents Evenly**.
6. Tick **Show dashboard title** and write the title.
7. Add the filter: click a sheet → arrow → Filters → State. Then right-click the filter → **Apply to Worksheets** → All Using This Data Source.
8. Check the tooltips, fonts and colours. Save.

## 4.3 Dashboard actions

**Dashboard** → **Actions** → **Add Action**.

| Action | What happens |
|---|---|
| **Filter** | A click on a mark in one sheet filters the other sheets |
| **Highlight** | The same item is shown brightly in all sheets |
| **Go to URL** | Opens a web page |
| **Go to Sheet** | Opens another sheet or dashboard |
| **Change Parameter** | A click gives a new value to a parameter |
| **Change Set Values** | A click changes the members of a set |

An action runs on **Hover**, **Select** or **Menu**.

*Filter action:* Source sheet = Map, target sheets = line chart and donut chart, run on = Select, clearing the selection = Show all values. **Short way:** click the sheet → **Use as Filter** (funnel symbol).

## 4.4 Storytelling

A **story** is a series of story points that leads the reader from the question to the decision.

1. **Story** → **New Story**.
2. Drag a sheet or a dashboard to the first point. Write a **caption** that is a full message.
3. Click **Blank** or **Duplicate** for the next point.
4. Arrange: beginning (the question), middle (the evidence), end (the action).

*Example with the sales data*

| Story point | Caption | View |
|---|---|---|
| 1 | We sold for ₹2,36,000 in six months | KPIs and line chart |
| 2 | More than half of it comes from the South (54.2%) | Donut by region |
| 3 | Bikes lead, but few women buy them | Butterfly chart |
| 4 | Two states make a loss: review the costs there | Average revenue per state |

**Rules of good design:** one main message, five to seven charts at most, the most important number at the top left, few colours with a fixed meaning, clear titles, axis from zero for bars, no 3D effects.

**Result:** A dashboard with containers and a filter action, and a story with four points were made.

## 4.5 Viva Questions with Answers

1. **What is a dashboard?** Many sheets and objects on one screen that answer one question together.
2. **What is a container?** A horizontal or vertical box that holds and arranges other items.
3. **What is the difference between tiled and floating?** Tiled items do not overlap; floating items can.
4. **Name the dashboard actions.** Filter, highlight, go to URL, go to sheet, change parameter, change set values.
5. **What does Use as Filter do?** A click on a mark of that sheet filters the other sheets of the dashboard.
6. **What is a story?** A series of story points that leads from the question to the action.
7. **How is one filter applied to all sheets?** Right-click the filter, Apply to Worksheets, All Using This Data Source.
8. **What is the difference between a filter and a highlight action?** A filter removes the other marks; a highlight only makes them pale.

# Experiment 5: Introduction to Power BI

**Aim:** To study the components of Power BI, the flow of work and the interface of Power BI Desktop with its five main areas.

**Software:** Power BI Desktop

**Power BI** is a set of tools from Microsoft to connect to data, clean it, model it and show it in interactive reports.

## 5.1 Components of Power BI

| Component | Work |
|---|---|
| **Power Query** | Connects to data, cleans and transforms it (language M) |
| **Power Pivot** | Data model: relationships and calculations (language DAX) |
| **Power View** | Interactive charts and tables |
| **Power Map** | Three-dimensional map of data |
| **Power Q&A** | Answers a question typed in plain language |
| **Power BI Desktop** | Free Windows program in which reports are made (.pbix) |
| **Power BI Service** | Web site (app.powerbi.com) to publish, share and refresh |
| **Power BI Mobile** | App to view reports on a phone |
| **Gateway** | Safe bridge between the service and data kept inside an office |

## 5.2 Flow of work

:::fig Flow of work in Power BI
type: draw
size: 460 53
poly 4 7 84 7 84 47 4 47 thin fill=blue
text 44 32.6 "Get data" center size=6.8
text 44 24.2 "CSV, Excel, SQL," center size=6.8
text 44 15.8 "web" center size=6.8
poly 97 7 177 7 177 47 97 47 thin fill=cream
text 137 32.6 "Power Query" center size=6.8
text 137 24.2 "clean and" center size=6.8
text 137 15.8 "transform" center size=6.8
poly 190 7 270 7 270 47 190 47 thin fill=green
text 230 32.6 "Model" center size=6.8
text 230 24.2 "relations, DAX" center size=6.8
text 230 15.8 "measures" center size=6.8
poly 283 7 363 7 363 47 283 47 thin fill=pink
text 323 32.6 "Report" center size=6.8
text 323 24.2 "visuals in" center size=6.8
text 323 15.8 "Desktop" center size=6.8
poly 376 7 456 7 456 47 376 47 thin fill=lav
text 416 32.6 "Service and app" center size=6.8
text 416 24.2 "publish, share," center size=6.8
text 416 15.8 "dashboard" center size=6.8
arrow 84 27 97 27 navy
arrow 177 27 190 27 navy
arrow 270 27 283 27 navy
arrow 363 27 376 27 navy
:::

1. **Get data** from files, databases or the web.
2. **Transform** it in the Power Query Editor.
3. **Model:** join the tables with relationships and write measures.
4. **Visualize:** place the charts on the report pages.
5. **Publish** to the service, make a dashboard, share it and set the refresh.

**Report and dashboard are different in Power BI**

| Point | Report | Dashboard |
|---|---|---|
| Made in | Desktop or service | Service only |
| Pages | One or many | One page |
| Data | One dataset (semantic model) | Tiles from many reports |
| Filters | Slicers and filter pane | Tiles are not filtered; a click opens the report |

## 5.3 Interface: the five main areas

:::fig The Power BI Desktop window: the five main areas of the report view
type: draw
size: 460 203
poly 5 173 455 173 455 197 5 197 thin fill=cream
text 230 186.4 "1. RIBBON" center bold size=6.8
text 230 178 "Home  Insert  Modeling  View  Optimize  Help" center bold size=6.8
poly 5 7 35 7 35 171 5 171 thin fill=grey
text 20 115.6 "Report" center size=6.4
text 20 107.2 "view" center size=6.4
text 20 90.4 "Table" center size=6.4
text 20 82 "view" center size=6.4
text 20 65.2 "Model" center size=6.4
text 20 56.8 "view" center size=6.4
poly 40 25 290 25 290 171 40 171 thin fill=white
text 165 99.4 "2. REPORT CANVAS" center bold size=7.2
text 165 91 "visuals are placed and arranged here" center bold size=7.2
poly 295 7 357 7 357 171 295 171 thin fill=grey
text 326 90.4 "Filters" center size=6.8
text 326 82 "pane" center size=6.8
poly 360 7 406 7 406 171 360 171 thin fill=green
text 383 103 "4. VISUAL-" center bold size=6.2
text 383 94.6 "IZATIONS" center bold size=6.2
text 383 86.2 "chart types" center bold size=6.2
text 383 77.8 "fields" center bold size=6.2
text 383 69.4 "format" center bold size=6.2
poly 409 7 455 7 455 171 409 171 thin fill=blue
text 432 98.8 "5. FIELDS" center bold size=6.2
text 432 90.4 "(Data) pane" center bold size=6.2
text 432 82 "tables and" center bold size=6.2
text 432 73.6 "columns" center bold size=6.2
poly 40 7 290 7 290 21 40 21 thin fill=lav
text 165 11.2 "3. PAGES TAB: Page 1 | Page 2 | +" center bold size=6.8
:::

1. **Ribbon:** the commands, such as Get data, Transform data, New visual, New measure, Publish.
2. **Report canvas (report view):** the area where visuals are placed and arranged.
3. **Pages tab:** at the bottom; add, rename or select a page.
4. **Visualizations pane:** choose the type of chart, put fields into it (Axis, Values, Legend) and format it.
5. **Fields pane (Data pane):** the tables, columns and measures; drag them to the canvas or to the filters.

The **Filters pane** is shown between the canvas and the Visualizations pane.

**Three views** at the left edge: **Report view** (charts), **Table view** (rows of the data) and **Model view** (tables and relationships).

## 5.4 Relationships and DAX

A **relationship** joins two tables by a common column. The usual type is **one to many (1:\*)**: one row of the State table matches many rows of the Sales table. The arrow shows the direction in which a filter travels.

**DAX** (Data Analysis Expressions) is the formula language of the model.

```
Total Revenue = SUM(Sales[Revenue])
Total Cost    = SUM(Sales[Cost])
Total Profit  = [Total Revenue] - [Total Cost]
Profit Margin = DIVIDE([Total Profit], [Total Revenue])
Orders        = DISTINCTCOUNT(Sales[OrderID])
South Revenue = CALCULATE([Total Revenue], Sales[Region] = "South")
```

| Point | Calculated column | Measure |
|---|---|---|
| Calculated | Row by row at refresh | When a visual is drawn |
| Stored | Yes, uses memory | No |
| Use | To group or filter | Totals, averages, ratios |
| Example | Profit = Sales[Revenue] − Sales[Cost] | Total Profit = SUM(Sales[Profit]) |

:::note Example 1 (Checking the measures by hand)
**Question.** The sales table of this manual has 12 orders with a total revenue of ₹2,36,000 and a total cost of ₹1,79,000. The South region has a revenue of ₹1,28,000. What do the measures Total Profit, Profit Margin and South Revenue show?

**Solution.**

**Total Profit** = 2,36,000 − 1,79,000 = **₹57,000**

**Profit Margin** = 57,000/2,36,000 = 0.2415 = **24.2%**

**South Revenue** = **₹1,28,000**, whatever region is selected elsewhere, because CALCULATE replaces the filter on Region.
:::

**Result:** The components, the flow of work and the five main areas of Power BI Desktop were studied.

## 5.5 Viva Questions with Answers

1. **What is Power BI?** A business intelligence tool of Microsoft to clean, model, show and share data.
2. **Name the five main areas of the report view.** Ribbon, report canvas, pages tab, Visualizations pane and Fields pane.
3. **What are the three views of Power BI Desktop?** Report, Table (Data) and Model.
4. **What is DAX?** The formula language for measures, calculated columns and tables.
5. **What is the difference between a measure and a calculated column?** A measure is worked out when the visual is drawn; a column is stored for each row.
6. **What does CALCULATE do?** It works out an expression with changed filters.
7. **Why use DIVIDE instead of the sign /?** It gives a blank and not an error when the divisor is zero.
8. **What is the difference between a report and a dashboard?** A report can have many pages from one dataset; a dashboard is one page of tiles made in the service.

# Experiment 6: Querying Data

**Aim:** To query data from a CSV file and from Excel, and to clean and transform it in the Query Editor.

**Software:** Power BI Desktop

## 6.1 The Power Query Editor

Open it with **Home** → **Transform data**. Its parts are:

- **Ribbon:** Home, Transform, Add Column, View
- **Queries pane** (left): the list of tables
- **Data preview** (centre): the first rows
- **Query Settings** (right): the name and the **Applied Steps**. Every action is recorded as a step. A step can be changed, moved or deleted.

The original file is **not changed**. After the work click **Close & Apply**.

## 6.2 Procedure: loading a CSV file and an Excel file

**CSV**

1. **Home** → **Get data** → **Text/CSV** → select the file → **Open**.
2. Check the delimiter (comma) and the preview.
3. Click **Transform Data** to clean it, or **Load** to use it at once.

**Excel**

1. **Home** → **Excel workbook** → select the file.
2. In the **Navigator** tick the sheets or tables.
3. Click **Transform Data**.

To join many files with the same columns, use **Get data** → **Folder** → **Combine & Transform**.

## 6.3 Procedure: cleaning the data

The following raw file has several faults.

| OrderID | Order Date | Place | Revenue |
|---|---|---|---|
| 101 | 05-01-2025 | Mysuru-Karnataka | 12000 |
| 102 | 18-01-2025 | Pune-Maharashtra | 45000 |
| 102 | 18-01-2025 | Pune-Maharashtra | 45000 |
| 103 | 09-02-2025 | Delhi-Delhi | null |
| 104 | 21-02-2025 | " Chennai-Tamil Nadu" | 38000 |
| null | null | null | null |
| 105 | 11-03-2025 | Kolkata-West Bengal | 9000 |

| Fault | Step in the Query Editor |
|---|---|
| Column names are in the first row | Home → **Use First Row as Headers** |
| Empty row | Home → Remove Rows → **Remove Blank Rows** |
| Order 102 comes twice | Select OrderID → Remove Rows → **Remove Duplicates** |
| Space before Chennai | Select Place → Transform → Format → **Trim** |
| Two facts in one column | Select Place → **Split Column** → By Delimiter → "-" |
| Wrong names after the split | Double-click the header → **Rename** to City and State |
| Date read as text | Click the type symbol → **Date** (use Using Locale if day and month change places) |
| Missing revenue of order 103 | **Replace Values**, or remove the row, or ask the owner of the data |

:::note Example 1 (Effect of the cleaning steps)
**Question.** For the raw file above find the number of rows and the total revenue (a) before cleaning, (b) after removing the blank row and the duplicate, (c) after replacing the missing value by the average of the other orders.

**Solution.**

(a) There are 7 rows. Total = 12000 + 45000 + 45000 + 38000 + 9000 = **₹1,49,000**

(b) 7 − 1 − 1 = **5 rows**. Total = 1,49,000 − 45,000 = **₹1,04,000**

(c) Average of the four known values = 1,04,000/4 = ₹26,000. New total = 1,04,000 + 26,000 = **₹1,30,000**

The duplicate alone raised the total by 43%. The value in (c) is only an estimate, so it must be mentioned in the report.
:::

## 6.4 Other transformations

- **Filter rows** with the arrow of the column
- **Group By:** for example the total revenue for each state
- **Conditional Column:** Add Column → If Revenue is greater than 20000 then "High" else "Low"
- **Custom Column:** Add Column → [Revenue] − [Cost]
- **Pivot and Unpivot:** unpivot changes month columns into two columns, Month and Value; charts need this form
- **Merge Queries:** joins two tables by a key (like a join)
- **Append Queries:** puts one table below another (like a union)

**The same steps in the language M** (View → Advanced Editor):

```
let
  Source   = Csv.Document(File.Contents("C:\Data\sales_raw.csv"),
               [Delimiter = ",", Encoding = 65001]),
  Headers  = Table.PromoteHeaders(Source),
  NoBlank  = Table.SelectRows(Headers, each [OrderID] <> ""),
  NoRepeat = Table.Distinct(NoBlank, {"OrderID"}),
  Trimmed  = Table.TransformColumns(NoRepeat, {{"Place", Text.Trim, type text}}),
  Split    = Table.SplitColumn(Trimmed, "Place",
               Splitter.SplitTextByDelimiter("-"), {"City", "State"}),
  Typed    = Table.TransformColumnTypes(Split,
               {{"Revenue", type number}})
in
  Typed
```

**Result:** Data from CSV and Excel were loaded, cleaned and transformed. The table has 5 correct rows.

## 6.5 Viva Questions with Answers

1. **What is Power Query?** The tool that connects, cleans and transforms data. It records every step in the language M.
2. **What is the difference between M and DAX?** M prepares the data before loading; DAX calculates after the data is loaded.
3. **What is the difference between Merge and Append?** Merge adds columns by a key; Append adds rows.
4. **Import or DirectQuery?** Import stores a copy in the file and is fast; DirectQuery asks the source each time.
5. **What are Applied Steps?** The list of all actions done on a query. Each step can be edited or deleted.
6. **What does Unpivot do?** It turns many columns, such as months, into two columns: attribute and value.
7. **Does the Query Editor change the original file?** No. It changes only the data that is loaded.
8. **What does Close & Apply do?** It closes the editor and loads the cleaned data into the model.

# Experiment 7: Reports and Visualizations

**Aim:** To make a report with different types of charts and to format the titles and the colours.

**Software:** Power BI Desktop

## 7.1 Types of visuals

| Visual | Fields to fill | Use |
|---|---|---|
| Clustered column or bar | X-axis, Y-axis, Legend | Compare groups |
| Line, area | X-axis (date), Y-axis | Change with time |
| Pie, donut | Legend, Values | Share of a total |
| Card, KPI | Fields; for KPI also trend and target | One important number |
| Table, matrix | Columns; Rows, Columns, Values | Exact values |
| Slicer | Field | Filter on the page |
| Map, filled map | Location, Bubble size or Legend | Values by place |
| Scatter | X, Y, Size, Details | Relation of two measures |
| Treemap | Category, Values | Share of many groups |
| Gauge | Value, Minimum, Maximum, Target | Progress to a target |

## 7.2 Procedure: making the report

1. Load the cleaned sales table.
2. **Column chart:** click *Clustered column chart* → drag **Order Date (Month)** to X-axis and **Total Revenue** to Y-axis.
3. **Donut chart:** click an empty place on the canvas → *Donut chart* → **Region** to Legend and **Total Revenue** to Values.
4. **Card:** *Card* → **Total Profit**.
5. **Slicer:** *Slicer* → **Category**.
6. **Sort:** three dots of the visual → Sort axis. If the months are in alphabetical order, select the Month column → **Sort by column** → Month Number.
7. Arrange the visuals with **Format** → **Align**.
8. Save the file as **.pbix**.

:::fig Column chart and donut chart made from the sales data
type: draw
size: 460 116.4
text 25 16 "0" right size=6
line 30 41.8 262 41.8 cons
text 25 39 "20" right size=6
line 30 64.7 262 64.7 cons
text 25 61.9 "40" right size=6
line 30 87.7 262 87.7 cons
text 25 84.9 "60" right size=6
poly 38.5 18.8 60.2 18.8 60.2 84.2 38.5 84.2 thin fill=blue
text 49.3 87.8 "57" center bold size=6
text 49.3 7 "January" center size=6
poly 77.2 18.8 98.8 18.8 98.8 71.6 77.2 71.6 thin fill=blue
text 88 75.2 "46" center bold size=6
text 88 7 "February" center size=6
poly 115.8 18.8 137.5 18.8 137.5 88.8 115.8 88.8 thin fill=blue
text 126.7 92.4 "61" center bold size=6
text 126.7 7 "March" center size=6
poly 154.5 18.8 176.2 18.8 176.2 48.6 154.5 48.6 thin fill=blue
text 165.3 52.2 "26" center bold size=6
text 165.3 7 "April" center size=6
poly 193.2 18.8 214.8 18.8 214.8 41.8 193.2 41.8 thin fill=blue
text 204 45.4 "20" center bold size=6
text 204 7 "May" center size=6
poly 231.8 18.8 253.5 18.8 253.5 48.6 231.8 48.6 thin fill=blue
text 242.7 52.2 "26" center bold size=6
text 242.7 7 "June" center size=6
line 30 18.8 262 18.8 navy
text 30 104.4 "Revenue by month (₹ thousand)" left italic size=6
poly 370 56.8 370 92.8 373.7 92.6 377.4 92 381 91.1 384.5 89.8 387.8 88.1 390.9 86.1 393.8 83.8 396.5 81.2 398.8 78.3 400.9 75.3 402.6 72 404 68.5 405.1 64.9 405.7 61.3 406 57.6 405.9 53.9 405.4 50.2 404.5 46.6 403.3 43.1 401.7 39.7 399.8 36.5 397.5 33.6 395 30.9 392.2 28.4 389.1 26.3 385.9 24.5 382.5 23 378.9 21.9 375.3 21.2 371.6 20.8 367.9 20.9 364.2 21.3 360.5 22.1 thin fill=blue
text 413.6 48.2 "South 54.2%" left size=6.6
poly 370 56.8 360.5 22.1 357 23.2 353.6 24.8 350.4 26.6 347.4 28.8 344.6 31.3 342.1 34.1 339.9 37.1 338 40.3 336.5 43.7 335.3 47.2 334.5 50.9 334.1 54.6 334 58.3 334.4 62 335.1 65.7 336.2 69.2 337.7 72.6 339.5 75.9 thin fill=cream
text 329 38 "West 29.7%" right size=6.6
poly 370 56.8 339.5 75.9 341.6 78.9 344 81.7 346.7 84.2 349.6 86.4 352.7 88.4 356 90 thin fill=green
text 341.5 87.5 "North 9.7%" right size=6.6
poly 370 56.8 356 90 359.4 91.2 362.9 92.1 366.4 92.6 370 92.8 thin fill=pink
text 361.3 97.1 "East 6.4%" right size=6.6
circle 370 56.8 19 thin fill=white
text 370 54 "Region" center bold size=7.0
:::

## 7.3 Procedure: formatting

Select the visual → **Format your visual** (brush symbol).

| Item | Where | Setting |
|---|---|---|
| Title | General → Title | Text, font, size 14, bold, alignment |
| Colours | Visual → Columns → Colour | One colour, or a colour for each category |
| Conditional colour | Columns → Colour → **fx** | Rule: if the value is less than 30,000 then red |
| Data labels | Visual → Data labels | On; display unit: thousands |
| Axis | Visual → X-axis, Y-axis | Title, range, font |
| Legend | Visual → Legend | Position |
| Background, border | General → Effects | Colour, transparency, border |
| Whole report | View → **Themes** | One set of colours for all pages |

**Rules:** the title should give the message ("March had the highest revenue"), one colour should have one meaning on all pages, and the text must be clear against the background.

**Result:** A report with a column chart, donut chart, card and slicer was made and formatted. March has the highest revenue, ₹61,000.

## 7.4 Viva Questions with Answers

1. **What is a visual?** A chart, table, map, card or slicer on the report page.
2. **Which visual shows one number?** A card.
3. **What is the difference between a table and a matrix?** A table has only columns; a matrix has row and column headings, like a pivot table.
4. **How do you put the months in the right order?** Select the Month column and use Sort by column with the month number.
5. **What is conditional formatting?** A colour that depends on the value, set with the fx button.
6. **What is a theme?** One set of colours and fonts for the whole report.
7. **What is the extension of a Power BI file?** .pbix

# Experiment 8: Dashboards and Filters in Power BI

**Aim:** To make a dashboard page, to use the different filters and to format it.

**Software:** Power BI Desktop

## 8.1 Types of filters

| Filter | Works on | How it is set |
|---|---|---|
| **Visual level** | One visual | Select the visual; drag the field to "Filters on this visual" |
| **Page level** | All visuals of the page | "Filters on this page" |
| **Report level** | All pages | "Filters on all pages" |
| **Drillthrough** | Opens a detail page for the chosen item | Put the field in the Drillthrough box of the detail page |
| **Slicer** | The page; more pages with Sync slicers | A visual on the canvas |
| **Cross-filter** | Other visuals of the page | Click on a bar or a slice |

**Kinds of filtering:** basic (tick the values), advanced (contains, is greater than, and, or), **Top N** (for example top 3 states by revenue) and relative date (last 3 months).

## 8.2 Procedure: filters

1. Select the bar chart of states. Drag **State** to *Filters on this visual* → **Top N** → Top 3 → By value: Total Revenue → **Apply filter**.
2. Drag **Region** to *Filters on this page* and tick South and West.
3. Drag **Order Date** to *Filters on all pages* → between 01-01-2025 and 30-06-2025.
4. Insert a **slicer** with Category → Format → Slicer settings → Style: Tile (buttons).
5. **Edit interactions:** select the slicer → Format → Edit interactions → choose *Filter*, *Highlight* or *None* on each visual.
6. **View** → **Sync slicers** to use the slicer on other pages.
7. Add a **Clear all slicers** button: Insert → Buttons.

:::note Example 1 (Result of the filters)
**Question.** Use the sales data of this manual. Which states and which total does the bar chart show (a) with the Top 3 filter, (b) with the Top 3 filter and the slicer Category = Clothing?

**Solution.**

(a) The three highest states are Karnataka (80,000), Maharashtra (59,000) and Tamil Nadu (48,000). Total = **₹1,87,000**, that is 79.2% of the revenue.

(b) The slicer changes the values first, and the ranking is made again for Clothing. Clothing revenue: Delhi 15,000, Karnataka 12,000, Tamil Nadu 10,000, West Bengal 9,000. The chart shows **Delhi, Karnataka and Tamil Nadu**, with a total of **₹37,000**.
:::

## 8.3 Procedure: the dashboard

**In Power BI Desktop (one report page as a dashboard)**

1. Page size: Format page → Canvas settings → 16:9. Background: light grey.
2. Put the title in a **text box** at the top and a row of **cards** below it (revenue, profit, orders, margin).
3. Place the main chart at the left and two smaller charts at the right.
4. Place the slicers together at the top or at the left.
5. Use the same font and the theme colours. Align the visuals.

**In the Power BI Service (a true dashboard)**

1. **Home** → **Publish** → My workspace.
2. Open the report in the service. Point at a visual → **Pin visual** → New dashboard.
3. Pin more visuals. Move and resize the tiles.
4. **Share** the dashboard or set an **alert** on a card tile.
5. Set a **scheduled refresh** for the dataset.

**Result:** Visual, page and report level filters, slicers and a formatted dashboard were made.

## 8.4 Viva Questions with Answers

1. **What are visual, page and report level filters?** Filters that act on one visual, on one page or on all pages.
2. **What is a slicer?** A filter that is placed on the page for the user.
3. **What is drillthrough?** A right-click on an item opens a detail page for that item.
4. **What are Sync slicers?** Slicers that work on more than one page.
5. **What does Edit interactions do?** It decides whether a click on one visual filters, highlights or does not change another visual.
6. **Where is a true Power BI dashboard made?** In the Power BI Service, by pinning visuals from reports.
7. **What is a scheduled refresh?** An automatic update of the dataset at fixed times.
8. **What is a hierarchy?** An order of fields such as Region → Country → City that can be opened with the plus sign.

# Experiment 9: Analysis of a Sales Dataset

**Aim:** To analyse the revenue of a sales dataset and to show it with a map, a line chart, a histogram, a donut chart, a butterfly chart, calculated fields and a dashboard.

**Software:** Tableau

## 9.1 The dataset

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

## 9.2 (i) Choropleth Map of the Highest Revenue State

**Task (i):** Create a choropleth map (fill the map) to spot the state that has the highest revenue.

A **choropleth map** fills each region with a colour. The depth of the colour shows the value.

### Procedure for the map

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

## 9.3 (ii) Line Chart of Revenue by Month

**Task (ii):** Create a line chart to show the revenue based on the month of the year.

### Procedure for the line chart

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

## 9.4 (iii) Bins of Size 10 for Age

**Task (iii):** Create a bin of size 10 for the age measure to create a new dimension to show the revenue.

A **bin** groups the values of a measure into equal steps. It changes a measure into a dimension. A chart of bins is a **histogram**.

### Procedure for the bins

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

## 9.5 (iv) Donut Chart of Revenue per Region

**Task (iv):** Create a donut chart view to show the percentage of revenue per region by creating a zero axis.

Tableau has no ready donut chart. It is made of **two marks on a dual axis**: a pie, and a white circle in front of it.

### Procedure for the donut chart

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

## 9.6 (v) Butterfly Chart by Product Category

**Task (v):** Create a butterfly chart by reversing the bar chart to compare female and male revenue based on the product category.

A **butterfly chart** (tornado chart) has two bar charts with a common centre. The left bars are reversed.

### Procedure for the butterfly chart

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

## 9.7 (vi) Average Revenue per State

**Task (vi):** Create a calculated field to show the average revenue per state and display profitable and non-profitable states.

### Procedure for the average revenue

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

## 9.8 (vii) Dashboard of the Sales Data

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

## 9.9 Viva Questions with Answers

1. **What is a choropleth map?** A map in which the regions are filled with colours according to a value.
2. **Why is State shown with a globe symbol?** It has a geographic role, so Tableau can find its position.
3. **What is a bin?** A group of equal width made from a measure. It is a dimension.
4. **Why is a zero axis used in the donut chart?** To get two marks at the same place, so that a white circle can be put in front of the pie with a dual axis.
5. **What is a dual axis?** Two measures drawn in the same area with two axes.
6. **What is a butterfly chart?** Two bar charts back to back, used to compare two groups.
7. **What does FIXED mean?** It is a level of detail expression that calculates at the given dimension.
8. **What is a quick table calculation?** A ready calculation on the values of the view, such as percent of total, running total or rank.
9. **What is the difference between SUM and WINDOW_SUM?** SUM adds the rows of one mark; WINDOW_SUM adds the values of all marks in the window.
10. **Why should a bar chart start from zero?** The length shows the value; a cut axis makes a small difference look large.

# Experiment 10: Analysis of a GDP Dataset

**Aim:** To analyse the gross domestic product (GDP) of countries and to show it with a symbol map, bar graphs, a pie chart, scatter and circle views and an interactive dashboard.

**Software:** Tableau

**GDP** is the total value of the goods and services produced in a country in one year. It is given here in billion US dollars.

## 10.1 Sample of the data

| Country Name | Year | GDP | Latitude | Longitude |
|---|---|---|---|---|
| India | 2010 | 1680 | 20 | 77 |
| Belgium | 2010 | 480 | 50.5 | 4.5 |
| Mexico | 2006 | 975 | 23 | -102 |
| Bhutan | 2010 | 1.6 | 27.5 | 90.5 |
| Costa Rica | 2010 | 38 | 10 | -84 |
| Fiji | 2006 | 3.1 | -18 | 178 |

The numbers in this experiment are **rounded practice values** close to the real ones. In the examination use the values of the dataset that is given. Values for the latest years are often estimates.

## 10.2 Getting the data into the right shape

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

## 10.3 (i) Symbol Map with Latitude and Longitude

**Task (i):** Visualize the countries data with latitude and longitude along with the country name using a symbol map.

A **symbol map** places a mark at each position. The size of the mark can show a value.

### Procedure for the symbol map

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

## 10.4 (ii) Bar Graph of the GDP of Belgium

**Task (ii):** Create a bar graph to compare the GDP of Belgium between 2006 and 2026.

### Procedure for the bar graph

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

## 10.5 (iii) Pie Chart of the GDP in 2010

**Task (iii):** Using a pie chart, visualize the GDP of India, Nepal, Romania, South Asia and Singapore in the year 2010.

### Procedure for the pie chart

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

## 10.6 (iv) Bhutan and Costa Rica

**Task (iv):** Visualize the countries Bhutan and Costa Rica competing in terms of GDP.

### Procedure for the comparison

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

## 10.7 (v) Scatter and Circle Views

**Task (v):** Create a scatter plot or circle view of the GDP of Mexico, Algeria, Fiji and Estonia from 2004 to 2006.

### Procedure for the circle view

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

### Procedure for the scatter plot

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

## 10.8 (vi) Interactive Dashboard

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

### Procedure for the dashboard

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

## 10.9 Viva Questions with Answers

1. **What is a symbol map?** A map with a mark at each place. The size or the colour of the mark shows a value.
2. **Which field goes to Columns, latitude or longitude?** Longitude goes to Columns (x) and latitude to Rows (y).
3. **What is a pivot in Tableau?** It changes several columns into two columns: names and values.
4. **Why is Year made a dimension?** Years should divide the data; they should not be added.
5. **When is a pie chart suitable?** For the shares of one total with a few parts that do not overlap.
6. **What is wrong with India and South Asia in the same pie?** India is a part of South Asia, so it is counted twice.
7. **What is a logarithmic axis?** An axis on which equal distances mean equal multiples.
8. **What is the difference between a scatter plot and a circle view?** A scatter plot has two measures; a circle view has one measure and one or more dimensions.
9. **What does a trend line show?** The general relation between two measures. R² tells how well the line fits.

# Experiment 11: Analysis of an HR Dataset

**Aim:** To analyse a human resources (HR) dataset: KPIs, attrition rate by gender, attrition by department, age groups, job satisfaction, education field, and attrition by gender and age group.

**Software:** Tableau

## 11.1 The dataset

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

## 11.2 (i) KPIs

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

## 11.3 (ii) Lollipop chart of the attrition rate by gender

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

## 11.4 (iii) Pie chart of attrition by department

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

## 11.5 (iv) Employees by age group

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

## 11.6 (v) Highlight table of job satisfaction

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

## 11.7 (vi) Attrition by education field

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

## 11.8 (vii) Donut charts of attrition by gender for each age group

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

## 11.9 Viva Questions with Answers

1. **What is a KPI?** A key performance indicator: one number that shows how well a goal is reached.
2. **What is the attrition rate?** Employees who left divided by the total number of employees.
3. **Why is it an aggregate calculation?** Both the numerator and the denominator must be added before the division.
4. **What are Measure Names and Measure Values?** Fields made by Tableau to show many measures in one view.
5. **What is a lollipop chart?** A thin bar with a circle at its end, made with a dual axis.
6. **Why synchronize the axes?** So that the circle sits exactly at the end of the bar.
7. **What is a highlight table?** A table whose cells are coloured by their value. It is also called a heat table.
8. **What is the difference between a heat map and a highlight table?** A heat map uses colour and size of a mark without numbers; a highlight table shows the numbers with colour.

# Experiment 12: Analysis of an Amazon Prime Dataset

**Aim:** To analyse the titles of Amazon Prime Video and to show them with a donut chart, an area chart, a bar chart of genres, a map, a text sheet and a dashboard.

**Software:** Tableau

## 12.1 The dataset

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

## 12.2 (i) Donut chart of movies and TV shows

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

## 12.3 (ii) Area chart by release year and type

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

## 12.4 (iii) Top 10 genres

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

:::note Example 1 (Why COUNTD is needed)
**Question.** After the pivot, the practice table has one row for each title and genre. How many rows are there, and what do COUNT(show_id) and COUNTD(show_id) give?

**Solution.**

Number of genre entries = 7 + 4 + 3 + 2 + 2 + 1 + 1 + 1 + 1 = **22 rows**

**COUNT(show_id)** = 22, because every row is counted.

**COUNTD(show_id)** = **12**, the true number of titles.

So the bars of the genres add up to more than the number of titles. This is correct, because one title can belong to two genres.
:::

## 12.5 (iv) Map of titles by country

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

## 12.6 (v) Text sheet with the description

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

## 12.7 (vi) Interactive dashboard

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

## 12.8 Viva Questions with Answers

1. **What is the difference between COUNT and COUNTD?** COUNT counts all the rows; COUNTD counts the different values.
2. **How are the top 10 found?** Filter → Top tab → By field → 10, and sort in descending order.
3. **What is an area chart?** A line chart filled with colour below the line, used for totals over time.
4. **Why is the genre column split?** One cell holds several genres separated by commas.
5. **How is a dashboard made interactive?** With filters, parameters, filter actions, highlight actions and tooltips.
6. **How do you share a Tableau workbook?** As a .twbx file, on Tableau Public or on Tableau Server, or as a PDF or an image.
7. **What is show_id?** The unique number of a title. It is used to count the titles.
8. **What do you do with null countries?** Give them the alias "Not given" or filter them out, and write this in the record.

# Common Mistakes

:::note Experiments 1 to 4 (Tableau)
- Saving the workbook as .twb and submitting it without the data. Save it as .twbx.
- Choosing AVG when the question asks for the total. Check the aggregation on every pill.
- Writing AVG([Profit]/[Revenue]) for the profit margin. Use SUM([Profit])/SUM([Revenue]).
- Forgetting to apply a dashboard filter to all the sheets.
- Creating a parameter and expecting that it changes the chart by itself. It must be used in a filter or a formula.
:::

:::note Experiments 5 to 8 (Power BI)
- Saying that the Query Editor changes the original file. It changes only the copy that is loaded.
- Mixing up Merge and Append. Merge adds columns, Append adds rows.
- Leaving the months in alphabetical order. Sort the month name by the month number.
- Using a calculated column for a ratio such as the profit margin. Use a measure with DIVIDE.
- Calling a report page a dashboard in the viva without knowing that a true dashboard is made in the service.
:::

:::note Experiment 9 (sales)
- Leaving the type of mark as a dot in the map. Choose the filled map for a choropleth map.
- Forgetting to change the Zero Axis to minimum. SUM of zero also works, but a new dimension can then disturb the view.
- Using different ranges on the two axes of the butterfly chart. The bars cannot be compared.
- Showing more than five slices in a donut chart. Use a bar chart then.
- Taking the average of averages as the average of the company.
:::

:::note Experiment 10 (GDP)
- Placing latitude on Columns and longitude on Rows. The map is then wrong.
- Leaving Year as a measure, so that Tableau shows the sum of the years.
- Adding a region such as South Asia and its countries in one total without a remark.
- Comparing the heights of two graphs that have different axes.
- Leaving out the unit. Write "billion US$" on the axis.
:::

:::note Experiments 11 and 12 (HR and Amazon Prime)
- Showing the attrition count when the question asks for the rate. Divide by the number of employees of the group.
- Writing AVG([Attrition Rate]) over groups of different size. Use SUM of the count divided by SUM of the employees.
- Letting Tableau sort the age groups by letters. Sort them manually.
- Counting the titles with COUNT after a pivot. Use COUNTD(show_id).
- Forgetting the null values of country and genre.
:::

# Practice with Answers

### Experiments 1 to 4 (Tableau)

:::panel
1. Table A has the keys 1, 2, 3 and table B has the keys 3, 4. How many rows does a full outer join give? **Answer:** 4 rows (1, 2, 3, 4).
2. Which aggregation gives the number of different customers? **Answer:** COUNTD([Customer ID]).
3. Write a calculated field that shows "High" when the revenue of an order is above ₹20,000 and "Low" otherwise. **Answer:** IF [Revenue] > 20000 THEN "High" ELSE "Low" END.
4. Which chart suits the change of temperature during a day? **Answer:** A line chart.
5. Sales of 12 months are in 12 sheets with the same columns. Join or union? **Answer:** Union.
6. Which action opens the web page of a product on a click? **Answer:** Go to URL.
7. A top 5 filter must work inside the selected region. What should be done? **Answer:** Add the region filter to the context.
:::

### Experiments 5 to 8 (Power BI)

:::panel
1. A CSV file has 250 rows, of which 6 are blank and 14 are repeated copies. How many rows remain after cleaning? **Answer:** 250 − 6 − 14 = 230 rows.
2. Write a measure for the average revenue per order. **Answer:** Avg Order = DIVIDE(SUM(Sales[Revenue]), DISTINCTCOUNT(Sales[OrderID])).
3. A filter must act on all pages of the report. Where is it placed? **Answer:** In "Filters on all pages" (report level).
4. Sales of 2024 and 2025 are in two tables with the same columns. Which command joins them? **Answer:** Append Queries.
5. Which visual is best for one number such as the total profit? **Answer:** A card.
6. Which file is saved by Power BI Desktop? **Answer:** A .pbix file.
7. Columns Jan, Feb and Mar hold the revenue. Which step makes them ready for a line chart? **Answer:** Unpivot Columns.
:::

### Experiment 9 (sales)

:::panel
1. In which bin of size 10 is the age 46? **Answer:** 40, that is the group 40–49.
2. A region has a revenue of ₹70,000 out of ₹2,36,000. Find the angle of its slice. **Answer:** 360 × 70,000/2,36,000 = 106.8°.
3. The revenue falls from ₹61,000 in March to ₹26,000 in April. Find the change in percent. **Answer:** (26,000 − 61,000)/61,000 = −57.4%.
4. Write a calculated field for the total revenue of each region that does not change with the view. **Answer:** { FIXED [Region] : SUM([Revenue]) }.
5. A state has a revenue of ₹9,000 and a cost of ₹9,500. What is its status? **Answer:** Profit = −₹500, so it is non-profitable.
6. Which option shows the shares in percent on the labels of a pie? **Answer:** Quick Table Calculation → Percent of Total.
7. Which option reverses the bars of a butterfly chart? **Answer:** Edit Axis → Reversed.
:::

### Experiment 10 (GDP)

:::panel
1. A wide file has 50 countries and 10 year columns. How many rows are there after the pivot? **Answer:** 50 × 10 = 500 rows.
2. The GDP rises from 85 to 117. Find the growth. **Answer:** (117 − 85)/85 = 37.6%.
3. On a logarithmic axis, 1 is at 0 cm and 10 is at 3 cm. Where is 1000? **Answer:** At 9 cm, because 1000 = 10³.
4. A slice has a share of 5.8%. Find its angle. **Answer:** 0.058 × 360 = 20.9°.
5. Which geographic role is given to Country Name? **Answer:** Country/Region.
6. The longitude of a place is −84. Is it in the east or the west? **Answer:** In the west.
7. Which key clears the selection of a filter action? **Answer:** Esc (or a click on an empty place).
:::

### Experiments 11 and 12 (HR and Amazon Prime)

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

### Experiments 1 to 4 (Tableau)

:::panel
- **Workspace:** data pane, shelves, Marks card, view, Show Me, sheet tabs.
- **Dimension** divides, **measure** is aggregated; **blue** is discrete, **green** is continuous.
- **Joins:** inner, left, right, full outer; union adds rows.
- **Live** or **extract**; .twbx contains the data.
- **Calculated field:** row level, aggregate, table calculation, LOD.
- **Parameter:** one value for the whole workbook.
- **Filter order:** extract → data source → context → dimension → measure → table calculation.
- **Dashboard:** sheets + objects + containers + actions.
- **Story:** question → evidence → action.
:::

### Experiments 5 to 8 (Power BI)

:::panel
- **Components:** Power Query, Power Pivot, Power View, Power Map, Q&A, Desktop, Service, Mobile.
- **Flow:** get data → transform → model → report → publish.
- **Five areas:** ribbon, canvas, pages, visualizations, fields.
- **Query Editor:** steps are recorded; Close & Apply; language M.
- **Clean:** headers, blanks, duplicates, trim, split, types, missing values.
- **Merge** = join; **Append** = union.
- **DAX:** SUM, DIVIDE, CALCULATE, DISTINCTCOUNT.
- **Filters:** visual, page, report, drillthrough, slicer.
- **Report** has many pages; a **dashboard** has one page of tiles.
:::

### Experiment 9 (sales)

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

### Experiment 10 (GDP)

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

### Experiments 11 and 12 (HR and Amazon Prime)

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

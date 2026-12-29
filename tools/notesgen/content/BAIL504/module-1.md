---
code: BAIL504
subject: Data Visualization Lab
scheme: VTU 2022 Scheme
module: 1
title: Tableau Basics (Experiments 1 to 4)
syllabus: Expt 1: Tableau workspace, terminology and basic functions. Expt 2: connecting to data sources, databases and types of Tableau joins. Expt 3: creating a view, formatting charts, filters, calculated fields and parameters. Expt 4: dashboard design and storytelling, components, layout containers and action filters. (VTU gives a list of 12 experiments for this lab. They are grouped here in five parts.)
---

# 1.1 About This Lab

**Data visualization** is the display of data as charts, maps and dashboards so that people can see patterns quickly and take decisions. In this laboratory two tools are used: **Tableau** and **Microsoft Power BI**.

| Tool | Use in this lab | Files |
|---|---|---|
| Tableau (Public or Desktop) | Experiments 1 to 4 and 9 to 12 | .twb, .twbx |
| Power BI Desktop | Experiments 5 to 8 | .pbix |

**What to write in the record for each experiment:** aim, dataset, procedure (steps), formula of the calculated fields, output (screenshot of the chart) and result (one or two sentences on what the chart shows).

**In the practical examination** you get one experiment. The steps are: write the procedure, do it on the computer, show the output, and answer the viva questions.

:::note Before you start
The steps in these notes use the usual names of the menus. The names and the places of some buttons change a little between versions of Tableau and Power BI. The practice data in these notes are small so that every total can be checked by hand. Use the dataset given by your college in the examination.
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

# 1.2 Experiment 1: Getting Started with Tableau

**Aim:** To study the Tableau workspace, the terminology and the basic functions.

## 1.2.1 The Tableau workspace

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

## 1.2.2 Terminology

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

## 1.2.3 File types

| File | Contents |
|---|---|
| .twb | Workbook only (needs the data file) |
| .twbx | Packaged workbook with the data; use this for submission |
| .tds, .tdsx | Data source, alone or with the data |
| .hyper | Extract: a compressed copy of the data |

## 1.2.4 Basic functions

| Type | Functions | Example |
|---|---|---|
| Aggregate | SUM, AVG, MIN, MAX, COUNT, COUNTD | COUNTD([Order ID]) |
| String | LEFT, RIGHT, LEN, UPPER, CONTAINS, SPLIT | LEFT([State], 3) |
| Date | TODAY, YEAR, MONTH, DATEDIFF, DATEADD | YEAR([Order Date]) |
| Logical | IF, IIF, CASE, AND, OR, ISNULL | IF [Profit] > 0 THEN "Yes" ELSE "No" END |
| Number | ROUND, ABS, CEILING, FLOOR | ROUND([Revenue], 0) |
| Type change | INT, STR, DATE, FLOAT | STR([Year]) |

**COUNT and COUNTD.** COUNT counts all the rows that are not null. COUNTD counts only the different values. For the values A, A, B, COUNT is 3 and COUNTD is 2.

## 1.2.5 Procedure: the first chart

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

# 1.3 Experiment 2: Connecting to Data Sources

**Aim:** To connect to data sources, to understand the connection to a database and to learn the types of Tableau joins.

## 1.3.1 Kinds of connections

- **To a file:** Excel, text or CSV, JSON, PDF, spatial file, statistical file, Access.
- **To a server:** Microsoft SQL Server, MySQL, PostgreSQL, Oracle, Google BigQuery, Snowflake, Tableau Server. (Tableau Public connects mainly to files and a few web sources.)

| Point | Live connection | Extract |
|---|---|---|
| Where is the data? | In the source; read each time | A copy in a .hyper file |
| Freshness | Always the latest | Latest at the last refresh |
| Speed | Depends on the database | Usually fast |
| Work offline | No | Yes |

## 1.3.2 Procedure: connecting to a file

1. Open Tableau → **Connect** → **To a File** → **Microsoft Excel** or **Text file**.
2. Select the file and click **Open**. The sheets are listed at the left.
3. Drag a sheet to the canvas. The rows are shown below in the data grid.
4. Choose **Live** or **Extract** at the top right.
5. Correct the names and the data types. Click **Sheet 1**.

If the file has titles or empty rows at the top, use **Data Interpreter** (Cleaned with Data Interpreter).

## 1.3.3 Procedure: connecting to a database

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

## 1.3.4 Tableau joins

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

# 1.4 Experiment 3: Creating a View

**Aim:** To create a view and to format charts, add filters, calculated fields and parameters.

## 1.4.1 Formatting a chart

1. Make a chart: **Category** on Columns and **Revenue** on Rows.
2. **Colour:** drag Category to Colour → Edit Colours → choose a palette.
3. **Labels:** click Label → Show mark labels.
4. **Number format:** right-click the axis or the pill → Format → Currency (Custom), prefix ₹.
5. **Axis:** double-click the axis → title and range.
6. **Title:** double-click the title and write what the chart shows, for example "Bikes bring the highest revenue".
7. **Lines and shading:** Format menu → Shading, Borders, Lines. Remove lines that are not needed.
8. **Tooltip:** click Tooltip and edit the text.

## 1.4.2 Adding filters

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

## 1.4.3 Calculated fields

A **calculated field** is a new field made with a formula.

1. **Analysis** → **Create Calculated Field** (or right-click in the Data pane).
2. Give a name, write the formula, check the message "The calculation is valid", click OK.

```
Profit            : [Revenue] - [Cost]
Profit Margin     : SUM([Profit]) / SUM([Revenue])
Result of order   : IF [Profit] > 0 THEN "Profit" ELSE "Loss" END
Revenue per state : { FIXED [State] : SUM([Revenue]) }
```

:::note Example 2 (Why the sums are divided)
**Question.** Two orders have revenues ₹100 and ₹900 and profits ₹50 and ₹90. Find the profit margin with SUM(Profit)/SUM(Revenue), and compare it with the average of the two row margins.

**Solution.**

**Ratio of the sums** = (50 + 90)/(100 + 900) = 140/1000 = **14%**

**Average of the row margins** = (50/100 + 90/900)/2 = (50% + 10%)/2 = **30%**

The right margin of the business is 14%. So write SUM([Profit])/SUM([Revenue]) and not AVG([Profit]/[Revenue]).
:::

**Types of calculation:** row level ([Revenue] − [Cost]), aggregate (SUM, AVG), **table calculation** (running total, percent of total, rank) and **level of detail** (FIXED, INCLUDE, EXCLUDE).

## 1.4.4 Parameters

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

# 1.5 Experiment 4: Dashboard Design and Storytelling

**Aim:** To design a dashboard with its components, containers and actions, and to tell a story with data.

## 1.5.1 Components of a dashboard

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

## 1.5.2 Procedure: making a dashboard

1. **Dashboard** → **New Dashboard**.
2. **Size:** choose Automatic, or a fixed size such as 1200 × 800.
3. Drag a **Horizontal container** for the KPIs and a second one for the charts.
4. Drag the sheets into the containers.
5. Click the container → arrow → **Distribute Contents Evenly**.
6. Tick **Show dashboard title** and write the title.
7. Add the filter: click a sheet → arrow → Filters → State. Then right-click the filter → **Apply to Worksheets** → All Using This Data Source.
8. Check the tooltips, fonts and colours. Save.

## 1.5.3 Dashboard actions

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

## 1.5.4 Storytelling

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

# 1.6 Viva Questions with Answers

1. **What is Tableau?** A tool that connects to data and makes interactive charts, dashboards and stories by drag and drop.
2. **What is the difference between a dimension and a measure?** A dimension describes and divides the data; a measure is a number that is aggregated.
3. **What do blue and green pills mean?** Blue is discrete and gives headers; green is continuous and gives an axis.
4. **What is the difference between .twb and .twbx?** The .twb file has no data; the .twbx file contains the data.
5. **Live connection or extract?** Live reads the source each time; an extract is a saved copy that is faster and works offline.
6. **What is the default join in Tableau?** Inner join.
7. **What is the difference between a join and a union?** A join adds columns; a union adds rows.
8. **What is a null value?** A missing value. It is not the same as zero.
9. **What is a context filter?** A filter that is applied before the other dimension filters.
10. **What is a parameter?** One value chosen by the user that can be used in formulas, filters and reference lines.
11. **What is an LOD expression?** A formula such as { FIXED [State] : SUM([Revenue]) } that is calculated at a chosen level.
12. **Name the dashboard actions.** Filter, highlight, go to URL, go to sheet, change parameter, change set values.
13. **What is a dual axis chart?** Two measures drawn on two axes in the same space.
14. **What is the difference between tiled and floating?** Tiled items do not overlap; floating items can.

:::note Common mistakes in this module
- Saving the workbook as .twb and submitting it without the data. Save it as .twbx.
- Choosing AVG when the question asks for the total. Check the aggregation on every pill.
- Writing AVG([Profit]/[Revenue]) for the profit margin. Use SUM([Profit])/SUM([Revenue]).
- Forgetting to apply a dashboard filter to all the sheets.
- Creating a parameter and expecting that it changes the chart by itself. It must be used in a filter or a formula.
:::

# 1.7 Practice (with answers)

:::panel
1. Table A has the keys 1, 2, 3 and table B has the keys 3, 4. How many rows does a full outer join give? **Answer:** 4 rows (1, 2, 3, 4).
2. Which aggregation gives the number of different customers? **Answer:** COUNTD([Customer ID]).
3. Write a calculated field that shows "High" when the revenue of an order is above ₹20,000 and "Low" otherwise. **Answer:** IF [Revenue] > 20000 THEN "High" ELSE "Low" END.
4. Which chart suits the change of temperature during a day? **Answer:** A line chart.
5. Sales of 12 months are in 12 sheets with the same columns. Join or union? **Answer:** Union.
6. Which action opens the web page of a product on a click? **Answer:** Go to URL.
7. A top 5 filter must work inside the selected region. What should be done? **Answer:** Add the region filter to the context.
:::

# Quick Revision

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

# 1.8 Important Exam Questions

:::panel
1. Explain the Tableau workspace with a diagram. Write the terms used in Tableau.
2. Write the procedure to connect Tableau to a CSV file and to a MySQL database.
3. Explain the types of Tableau joins with a diagram and an example.
4. Write the steps to create a view with a filter, a calculated field and a parameter.
5. What are the components of a dashboard? Explain layout containers.
6. Explain the types of dashboard actions and write the steps to add a filter action.
7. What is a story in Tableau? Make a story with three points for a sales dataset.
:::

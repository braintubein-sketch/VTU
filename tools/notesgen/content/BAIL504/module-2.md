---
code: BAIL504
subject: Data Visualization Lab
scheme: VTU 2022 Scheme
module: 2
title: Power BI Basics (Experiments 5 to 8)
syllabus: Expt 5: components of Power BI, flow of work, Desktop interface and the five main areas of the report view. Expt 6: querying data from CSV and Excel, Query Editor, clean and transform. Expt 7: reports and visualizations, chart types, formatting of titles and colours. Expt 8: dashboards, filters in Power BI and formatting. (VTU gives a list of 12 experiments for this lab. They are grouped here in five parts.)
---

# 2.1 Experiment 5: Introduction to Power BI

**Aim:** To study the components of Power BI, the flow of work and the interface of Power BI Desktop with its five main areas.

**Power BI** is a set of tools from Microsoft to connect to data, clean it, model it and show it in interactive reports.

## 2.1.1 Components of Power BI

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

## 2.1.2 Flow of work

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

## 2.1.3 Interface: the five main areas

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

## 2.1.4 Relationships and DAX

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
**Question.** The sales table of these notes has 12 orders with a total revenue of ₹2,36,000 and a total cost of ₹1,79,000. The South region has a revenue of ₹1,28,000. What do the measures Total Profit, Profit Margin and South Revenue show?

**Solution.**

**Total Profit** = 2,36,000 − 1,79,000 = **₹57,000**

**Profit Margin** = 57,000/2,36,000 = 0.2415 = **24.2%**

**South Revenue** = **₹1,28,000**, whatever region is selected elsewhere, because CALCULATE replaces the filter on Region.
:::

**Result:** The components, the flow of work and the five main areas of Power BI Desktop were studied.

# 2.2 Experiment 6: Querying Data

**Aim:** To query data from a CSV file and from Excel, and to clean and transform it in the Query Editor.

## 2.2.1 The Power Query Editor

Open it with **Home** → **Transform data**. Its parts are:

- **Ribbon:** Home, Transform, Add Column, View
- **Queries pane** (left): the list of tables
- **Data preview** (centre): the first rows
- **Query Settings** (right): the name and the **Applied Steps**. Every action is recorded as a step. A step can be changed, moved or deleted.

The original file is **not changed**. After the work click **Close & Apply**.

## 2.2.2 Procedure: loading a CSV file and an Excel file

**CSV**

1. **Home** → **Get data** → **Text/CSV** → select the file → **Open**.
2. Check the delimiter (comma) and the preview.
3. Click **Transform Data** to clean it, or **Load** to use it at once.

**Excel**

1. **Home** → **Excel workbook** → select the file.
2. In the **Navigator** tick the sheets or tables.
3. Click **Transform Data**.

To join many files with the same columns, use **Get data** → **Folder** → **Combine & Transform**.

## 2.2.3 Procedure: cleaning the data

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

:::note Example 2 (Effect of the cleaning steps)
**Question.** For the raw file above find the number of rows and the total revenue (a) before cleaning, (b) after removing the blank row and the duplicate, (c) after replacing the missing value by the average of the other orders.

**Solution.**

(a) There are 7 rows. Total = 12000 + 45000 + 45000 + 38000 + 9000 = **₹1,49,000**

(b) 7 − 1 − 1 = **5 rows**. Total = 1,49,000 − 45,000 = **₹1,04,000**

(c) Average of the four known values = 1,04,000/4 = ₹26,000. New total = 1,04,000 + 26,000 = **₹1,30,000**

The duplicate alone raised the total by 43%. The value in (c) is only an estimate, so it must be mentioned in the report.
:::

## 2.2.4 Other transformations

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

# 2.3 Experiment 7: Creating Reports and Visualizations

**Aim:** To make a report with different types of charts and to format the titles and the colours.

## 2.3.1 Types of visuals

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

## 2.3.2 Procedure: making the report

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

## 2.3.3 Procedure: formatting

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

# 2.4 Experiment 8: Dashboards and Filters in Power BI

**Aim:** To make a dashboard page, to use the different filters and to format it.

## 2.4.1 Types of filters

| Filter | Works on | How it is set |
|---|---|---|
| **Visual level** | One visual | Select the visual; drag the field to "Filters on this visual" |
| **Page level** | All visuals of the page | "Filters on this page" |
| **Report level** | All pages | "Filters on all pages" |
| **Drillthrough** | Opens a detail page for the chosen item | Put the field in the Drillthrough box of the detail page |
| **Slicer** | The page; more pages with Sync slicers | A visual on the canvas |
| **Cross-filter** | Other visuals of the page | Click on a bar or a slice |

**Kinds of filtering:** basic (tick the values), advanced (contains, is greater than, and, or), **Top N** (for example top 3 states by revenue) and relative date (last 3 months).

## 2.4.2 Procedure: filters

1. Select the bar chart of states. Drag **State** to *Filters on this visual* → **Top N** → Top 3 → By value: Total Revenue → **Apply filter**.
2. Drag **Region** to *Filters on this page* and tick South and West.
3. Drag **Order Date** to *Filters on all pages* → between 01-01-2025 and 30-06-2025.
4. Insert a **slicer** with Category → Format → Slicer settings → Style: Tile (buttons).
5. **Edit interactions:** select the slicer → Format → Edit interactions → choose *Filter*, *Highlight* or *None* on each visual.
6. **View** → **Sync slicers** to use the slicer on other pages.
7. Add a **Clear all slicers** button: Insert → Buttons.

:::note Example 3 (Result of the filters)
**Question.** Use the sales data of these notes. Which states and which total does the bar chart show (a) with the Top 3 filter, (b) with the Top 3 filter and the slicer Category = Clothing?

**Solution.**

(a) The three highest states are Karnataka (80,000), Maharashtra (59,000) and Tamil Nadu (48,000). Total = **₹1,87,000**, that is 79.2% of the revenue.

(b) The slicer changes the values first, and the ranking is made again for Clothing. Clothing revenue: Delhi 15,000, Karnataka 12,000, Tamil Nadu 10,000, West Bengal 9,000. The chart shows **Delhi, Karnataka and Tamil Nadu**, with a total of **₹37,000**.
:::

## 2.4.3 Procedure: the dashboard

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

# 2.5 Viva Questions with Answers

1. **What is Power BI?** A business intelligence tool of Microsoft to clean, model, show and share data.
2. **Name the five main areas of the report view.** Ribbon, report canvas, pages tab, Visualizations pane and Fields pane.
3. **What are the three views of Power BI Desktop?** Report, Table (Data) and Model.
4. **What is Power Query?** The tool that connects, cleans and transforms data. It records every step in the language M.
5. **What is DAX?** The formula language for measures, calculated columns and tables.
6. **What is the difference between M and DAX?** M prepares the data before loading; DAX calculates after the data is loaded.
7. **What is the difference between a measure and a calculated column?** A measure is worked out when the visual is drawn; a column is stored for each row.
8. **What does CALCULATE do?** It works out an expression with changed filters.
9. **Why use DIVIDE instead of the sign /?** It gives a blank and not an error when the divisor is zero.
10. **What is the difference between Merge and Append?** Merge adds columns by a key; Append adds rows.
11. **What are visual, page and report level filters?** Filters that act on one visual, on one page or on all pages.
12. **What is a slicer?** A filter that is placed on the page for the user.
13. **What is the difference between a report and a dashboard?** A report can have many pages from one dataset; a dashboard is one page of tiles made in the service.
14. **Import or DirectQuery?** Import stores a copy in the file and is fast; DirectQuery asks the source each time.

:::note Common mistakes in this module
- Saying that the Query Editor changes the original file. It changes only the copy that is loaded.
- Mixing up Merge and Append. Merge adds columns, Append adds rows.
- Leaving the months in alphabetical order. Sort the month name by the month number.
- Using a calculated column for a ratio such as the profit margin. Use a measure with DIVIDE.
- Calling a report page a dashboard in the viva without knowing that a true dashboard is made in the service.
:::

# 2.6 Practice (with answers)

:::panel
1. A CSV file has 250 rows, of which 6 are blank and 14 are repeated copies. How many rows remain after cleaning? **Answer:** 250 − 6 − 14 = 230 rows.
2. Write a measure for the average revenue per order. **Answer:** Avg Order = DIVIDE(SUM(Sales[Revenue]), DISTINCTCOUNT(Sales[OrderID])).
3. A filter must act on all pages of the report. Where is it placed? **Answer:** In "Filters on all pages" (report level).
4. Sales of 2024 and 2025 are in two tables with the same columns. Which command joins them? **Answer:** Append Queries.
5. Which visual is best for one number such as the total profit? **Answer:** A card.
6. Which file is saved by Power BI Desktop? **Answer:** A .pbix file.
7. Columns Jan, Feb and Mar hold the revenue. Which step makes them ready for a line chart? **Answer:** Unpivot Columns.
:::

# Quick Revision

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

# 2.7 Important Exam Questions

:::panel
1. Explain the components of Power BI and the flow of work.
2. Explain the interface of Power BI Desktop and the five main areas of the report view.
3. Write the procedure to load a CSV file and to clean it in the Query Editor.
4. Write the steps to split a column, remove duplicates, change the type and replace missing values.
5. Make a report with a column chart, a donut chart and a card. Format the titles and the colours.
6. Explain the types of filters in Power BI and write the steps for a Top N filter.
7. Write the steps to make and publish a dashboard in Power BI.
:::

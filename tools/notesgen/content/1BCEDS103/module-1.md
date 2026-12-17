---
code: 1BCEDS103
subject: Computer Aided Engineering Drawing
scheme: VTU 2025 Scheme
module: 1
title: Introduction; Orthographic Projections of Points, Lines and Planes
syllabus: Significance of engineering drawing, BIS conventions, free-hand sketching, scales. Introduction to computer-aided drafting software, coordinate system and reference planes HP, VP, RPP and LPP in 2D/3D, selection of sheet size and scale; commands: line, coordinate points, axes, polylines, square, rectangle, polygons, splines, circles, ellipse, text, move, copy, offset, mirror, rotate, trim, extend, break, chamfer, fillet and curves. Orthographic projections: introduction; projections of points in the 1st and 3rd quadrants; projections of lines (first quadrant only, as per BIS); projections of planes - triangular, square, rectangular, pentagonal, hexagonal and circular lamina (first quadrant, change of position method). (Text: K. R. Gopalakrishna, Computer Aided Engineering Drawing; N. D. Bhatt, Engineering Drawing)
---

# 1.1 Significance of Engineering Drawing

**Engineering drawing** is the **universal graphical language of engineers**. It describes the **shape, size, material, finish and construction** of an object precisely enough for it to be manufactured, assembled, inspected or maintained by someone who has never seen the designer.

- A written description of even a simple part (a bracket, a gear, a PCB enclosure) would be long and ambiguous; a drawing conveys it **exactly and quickly**.
- Drawings follow **national and international standards** (BIS in India, ISO internationally), so they are understood everywhere.
- They are **legal documents** in contracts and patents and the basis for cost estimation and quality control.
- For computer-science and electronics engineers, drawing skills are used for **enclosures, PCB layouts, network and data-centre layouts, 3D models for 3D printing, and product design**.

Today drawings are prepared using **CAD (computer-aided drafting/design)** software such as AutoCAD, Solid Edge, SolidWorks, Fusion 360 or FreeCAD, which makes drawing faster, more accurate and easy to modify and share.

# 1.2 BIS Conventions of Engineering Drawing

The **Bureau of Indian Standards (BIS)**, in **SP 46 (Engineering Drawing Practice for Schools and Colleges)** and related IS codes, specifies the conventions for lines, lettering, dimensioning, sheet sizes and projections.

## 1.2.1 Types of lines

:::fig BIS line types and their uses
type: draw
size: 170 78
line 4 70 52 70 thick
text 58 68.5 "Continuous thick: visible outlines and edges" size=6.6
line 4 58 52 58 thin
text 58 56.5 "Continuous thin: dimension, extension, projection, leader and hatching lines" size=6.6
line 4 46 52 46 hidden
text 58 44.5 "Dashed (thin): hidden outlines and edges" size=6.6
line 4 34 52 34 center
text 58 32.5 "Chain thin (long dash-dot): centre lines, axes, lines of symmetry" size=6.6
line 4 22 52 22 center
line 4 22 11 22 thick
line 45 22 52 22 thick
text 58 20.5 "Chain thin, thick at ends: cutting-plane lines" size=6.6
pline 4 10 24 10 26.5 14 29.5 6 32 10 52 10 thin
text 58 8.5 "Continuous thin with zigzag: long break lines" size=6.6
:::

## 1.2.2 Lettering and dimensioning

- **Lettering:** single-stroke capital letters, vertical or inclined at 75°, in standard heights (2.5, 3.5, 5, 7, 10 mm). Titles 7-10 mm, dimensions 3.5 mm.
- **Dimensioning:** all dimensions in **millimetres** (unit not written); each dimension given only once; dimensions placed **outside** the view where possible; **aligned system** (text readable from the bottom or right side) or **unidirectional system** (all text horizontal). Dimension lines are thin with arrowheads (length about 3 times width) touching thin **extension lines** that start about 1 mm from the object.
- **Symbols:** Ø for diameter, R for radius, □ for square, SØ for spherical diameter.

## 1.2.3 Drawing sheet sizes

| Designation | Size (mm) | Use |
|---|---|---|
| A0 | 841 × 1189 | Large assembly and layout drawings |
| A1 | 594 × 841 | General engineering drawings |
| A2 | 420 × 594 | Drawing-practice sheets |
| A3 | 297 × 420 | Smaller drawings, CAD printouts (used in most CAED labs) |
| A4 | 210 × 297 | Sketches, part drawings, reports |

Each size is half of the previous one (the long side is halved), and every sheet has a **border** and a **title block** at the bottom-right corner giving the title, scale, projection symbol, drawn-by, date and sheet number.

# 1.3 Free-Hand Sketching and Scales

## 1.3.1 Free-hand sketching

A **free-hand sketch** is a quick drawing made **without instruments**, keeping approximate proportions. It is used to record ideas, communicate on site, and plan views before making an accurate CAD drawing. Steps: observe the object, draw light construction lines (boxes) for the overall size, sketch the main outlines, add details, then darken the final lines. Straight lines are drawn with short strokes; circles are sketched inside a square with marked radial points.

## 1.3.2 Scales

When an object is too large or too small to be drawn full size, it is drawn to a **scale**. The **representative fraction (RF)** is

**RF = (length on the drawing) / (actual length of the object)**, both in the same units.

| Type | RF | Example | Use |
|---|---|---|---|
| Full size | 1 : 1 | Part drawn actual size | Small components |
| Reducing scale | Less than 1 (1:2, 1:5, 1:10, 1:100) | Buildings, machines, network room layouts | Large objects |
| Enlarging scale | Greater than 1 (2:1, 5:1, 10:1) | Watch parts, PCB details, chip packages | Very small objects |

:::note Example 1
A length of 5 m is shown by 1 cm on a drawing. Find the RF, and the length of a scale needed to measure up to 60 m.
RF = 1 cm/5 m = 1 cm/500 cm = **1/500** (1 : 500)
Length of scale = maximum length × RF = 60 m × 1/500 = 0.12 m = **12 cm**
:::

:::note Example 2
A microchip of size 4 mm is drawn 40 mm long. Find the RF and name the scale.
RF = 40/4 = **10/1** (10 : 1): an **enlarging** scale.
:::

# 1.4 Computer-Aided Drafting (CAD)

## 1.4.1 Introduction

**CAD software** replaces drawing boards, T-squares and set squares. Advantages: high **accuracy**, easy **editing** (move, copy, mirror instead of redrawing), **reuse** of standard parts and symbols, **layers** to organise information, automatic **dimensioning and hatching**, easy **storage, printing and sharing**, and direct link to **3D modelling, analysis and manufacturing (CAM, 3D printing)**.

## 1.4.2 Coordinate system and reference planes

CAD uses a **Cartesian coordinate system**: X (horizontal), Y (vertical) in 2D, and Z (out of the screen) in 3D; the origin is (0, 0, 0). Points are entered in three ways:

| Method | Format (AutoCAD style) | Meaning | Example |
|---|---|---|---|
| Absolute | x,y | Measured from the origin | 50,30 |
| Relative (rectangular) | @dx,dy | Measured from the last point | @40,0 (40 mm to the right) |
| Relative polar | @distance<angle | Distance and angle (anticlockwise from +X) from the last point | @60<30 |

For orthographic projections, the object is related to **reference (principal) planes**:

- **HP (horizontal plane)**: the top view (plan) is projected on it.
- **VP (vertical plane)**, also called the frontal plane: the front view (elevation) is projected on it.
- **PP (profile planes)**: vertical planes perpendicular to both HP and VP; the **left profile plane (LPP)** and **right profile plane (RPP)** receive the side views.
- In 3D CAD these correspond to the **XY (top), XZ (front) and YZ (side)** planes.

## 1.4.3 Selection of sheet size and scale

Choose the **smallest standard sheet** that holds all views at a **standard scale** with space for dimensions, notes and the title block. In CAD, the object is always drawn **full size** in model space; the scale is applied when it is placed on the sheet (layout) for printing (for example a 1500 mm rack drawn on an A3 sheet at 1:5).

## 1.4.4 CAD commands

| Command | Function |
|---|---|
| LINE | Draws straight line segments between points |
| POINT / coordinate entry | Places points; entered by absolute, relative or polar coordinates |
| XLINE / axes | Construction lines (infinite) or axis lines for reference |
| PLINE (polyline) | A connected sequence of lines and arcs treated as one object; can have width |
| RECTANG / square | Draws a rectangle from two opposite corners (a square with equal sides) |
| POLYGON | Regular polygon (3 to 1024 sides), inscribed in or circumscribed about a circle |
| SPLINE | Smooth curve through or near given points (cams, freeform shapes) |
| CIRCLE | By centre and radius/diameter, 2 points, 3 points or tangent-tangent-radius |
| ARC | Part of a circle by 3 points, centre-start-end, etc. |
| ELLIPSE | By axis endpoints or centre and axes |
| TEXT / MTEXT | Single-line or multi-line text for notes and titles |
| MOVE | Moves objects by a base point and displacement |
| COPY | Makes copies at new positions |
| OFFSET | Creates a parallel copy at a set distance (parallel lines, concentric circles) |
| MIRROR | Creates a mirror image about a line (symmetric parts) |
| ROTATE | Rotates objects about a base point by an angle |
| TRIM | Cuts objects at cutting edges |
| EXTEND | Lengthens objects to meet a boundary |
| BREAK | Breaks an object into two parts, or removes a portion between two points |
| CHAMFER | Bevels a corner with a straight cut |
| FILLET | Rounds a corner with an arc of given radius |
| HATCH, DIMENSION, LAYER, ZOOM, PAN | Section lines, dimensions, organising and viewing |

# 1.5 Orthographic Projections: Introduction

**Projection** is the image of an object formed on a plane (the plane of projection) by lines (**projectors**) drawn from points on the object. In **orthographic projection**, the projectors are **parallel to each other and perpendicular to the plane of projection**, so the views show **true lengths and shapes** of surfaces parallel to the plane.

The two principal planes, **HP and VP**, intersect along a line called the **reference line, XY**, and divide space into **four quadrants**. After projecting, the HP is **rotated** (clockwise, about XY) to lie in the plane of the VP, so both views appear on the same sheet, separated by the XY line.

:::fig The four quadrants formed by HP and VP (seen from the side)
type: draw
size: 170 92
line 20 46 150 46 thick
line 85 6 85 86 thick
text 152 44.5 "HP" bold
text 86.5 87 "VP" bold
text 118 68 "I quadrant" center bold size=7
text 118 60 "above HP, in front of VP" center size=6.4
text 50 68 "II quadrant" center bold size=7
text 50 60 "above HP, behind VP" center size=6.4
text 50 26 "III quadrant" center bold size=7
text 50 18 "below HP, behind VP" center size=6.4
text 118 26 "IV quadrant" center bold size=7
text 118 18 "below HP, in front of VP" center size=6.4
arrow 166 52 155 52 navy
text 165 55 "Observer" right size=6.2
:::

| Quadrant | Position of object | Top view (after rotating HP) | Front view | Used in practice? |
|---|---|---|---|---|
| I | Above HP, in front of VP | **Below XY** | **Above XY** | Yes: **first-angle projection** (BIS) |
| II | Above HP, behind VP | Above XY | Above XY | No (views overlap) |
| III | Below HP, behind VP | **Above XY** | **Below XY** | Yes: **third-angle projection** (USA) |
| IV | Below HP, in front of VP | Below XY | Below XY | No (views overlap) |

**First-angle projection** (object between observer and plane) is recommended by **BIS** and used in India and Europe; **third-angle projection** (plane between observer and object) is used in the USA. The views are: **front view (FV, elevation)** on VP, **top view (TV, plan)** on HP and **side view (SV)** on a profile plane.

# 1.6 Projections of Points

A point is located by its distances **from HP** (shown in the front view, measured from XY) and **from VP** (shown in the top view, measured from XY). The front view of point A is labelled **a'** and its top view **a**; both lie on the same vertical **projector** perpendicular to XY.

| Position of the point | Front view a' | Top view a |
|---|---|---|
| 1st quadrant: h above HP, d in front of VP | h **above** XY | d **below** XY |
| 3rd quadrant: h below HP, d behind VP | h **below** XY | d **above** XY |
| On HP, d in front of VP | On XY | d below XY |
| On VP, h above HP | h above XY | On XY |

:::fig Projections of point A (1st quadrant: 20 above HP, 30 in front of VP) and point B (3rd quadrant: 20 below HP, 25 behind VP)
type: draw
size: 170 80
line 5 40 165 40 thin
text 2 41.5 "X" bold
text 166 41.5 "Y" bold
line 50 10 50 60 cons
dot 50 60
dot 50 10
text 53 61 "a'" italic size=7.5
text 53 8 "a" italic size=7.5
dim 38 40 38 60 "20"
dim 38 40 38 10 "30"
line 120 20 120 65 cons
dot 120 65
dot 120 20
text 123 66 "b" italic size=7.5
text 123 17 "b'" italic size=7.5
dim 132 40 132 65 "25"
dim 132 40 132 20 "20"
text 50 72 "Point A (1st quadrant)" center bold size=6.6
text 120 74 "Point B (3rd quadrant)" center bold size=6.6
:::

**Procedure (point A, 1st quadrant):** draw XY; draw a vertical projector; mark a' 20 mm **above** XY (distance from HP) and a 30 mm **below** XY (distance from VP).

# 1.7 Projections of Straight Lines (First Quadrant)

A straight line is fixed by its two end points. Notation: **true length (TL)**; **θ = true inclination with HP**; **φ = true inclination with VP**; **α and β = apparent inclinations** of the front view and top view with XY; front view length = **elevation length**, top view length = **plan length**.

| Position of line | Front view | Top view |
|---|---|---|
| Parallel to both HP and VP | True length, parallel to XY | True length, parallel to XY |
| Perpendicular to HP (parallel to VP) | True length, perpendicular to XY | A **point** |
| Perpendicular to VP (parallel to HP) | A **point** | True length, perpendicular to XY |
| Inclined at θ to HP, parallel to VP | **True length at θ** to XY | Shorter, parallel to XY (TL cos θ) |
| Inclined at φ to VP, parallel to HP | Shorter, parallel to XY (TL cos φ) | **True length at φ** to XY |
| Inclined to both HP and VP | Shorter than TL, inclined at α (> θ) | Shorter than TL, inclined at β (> φ) |

:::fig Line AB, 60 mm long, parallel to HP and inclined at 30° to VP (A is 20 above HP and 15 in front of VP)
type: draw
size: 150 82
line 5 52 145 52 thin
text 2 53.5 "X" bold
text 146 53.5 "Y" bold
line 25 37 25 72 cons
line 76.96 7 76.96 72 cons
line 25 72 76.96 72 thick
line 25 37 76.96 7 thick
line 25 37 70 37 cons
arc 25 37 14 330 360 thin
text 41 31 "30°" size=6.4
dot 25 72
dot 76.96 72
dot 25 37
dot 76.96 7
text 18 74 "a'" italic size=7.5
text 79 74 "b'" italic size=7.5
text 18 34 "a" italic size=7.5
text 79 4 "b" italic size=7.5
dim 12 52 12 72 "20"
dim 12 52 12 37 "15"
text 52 77 "FV: 51.96 (TL cos 30°), parallel to XY" center size=6.2
text 105 22 "TV: true length 60 at 30°" size=6.2
:::

## 1.7.1 Line inclined to both planes (rotating-line method)

When a line is inclined at θ to HP and φ to VP, neither view shows the true length. The standard **procedure** is:

1. Draw XY and locate **a'** and **a** from the given position of end A.
2. **Assume the line parallel to VP, inclined at θ to HP:** draw a'b_{1}' = **TL at θ** to XY. Its top view ab_{1} is parallel to XY. The **plan length** is ab_{1}, and the **locus of b'** is a horizontal line through b_{1}'.
3. **Assume the line parallel to HP, inclined at φ to VP:** draw ab_{2} = **TL at φ** to XY. Its front view a'b_{2}' is parallel to XY. The **elevation length** is a'b_{2}', and the **locus of b** is a horizontal line through b_{2}.
4. With centre **a**, radius = plan length ab_{1}, cut the locus of b to get **b**. With centre **a'**, radius = elevation length a'b_{2}', cut the locus of b' to get **b'**. (b and b' must lie on the same projector.)
5. Join **a'b'** (front view) and **ab** (top view) as thick lines; measure **α** and **β**.

:::fig Steps for a line inclined to both HP and VP
type: steps
cols: 5
Locate a, a' | from the position of end A | blue
TL at θ in FV | gives plan length and locus of b' | cream
TL at φ in TV | gives elevation length and locus of b | green
Swing arcs | plan length from a, elevation length from a' | pink
Join and measure | a'b' and ab; find α, β | lav
:::

**Traces:** the point where a line (extended) meets HP is its **horizontal trace (HT)**, and where it meets VP its **vertical trace (VT)**.

# 1.8 Projections of Planes (Laminae)

A **plane figure (lamina)** has length and breadth but negligible thickness: triangle, square, rectangle, pentagon, hexagon or circle. Its projections depend on its position:

| Position of the plane | View showing true shape | Other view |
|---|---|---|
| Parallel to HP (perpendicular to VP) | **Top view: true shape** | Front view: a line parallel to XY |
| Parallel to VP (perpendicular to HP) | **Front view: true shape** | Top view: a line parallel to XY |
| Perpendicular to both HP and VP | Side view: true shape | FV and TV are lines perpendicular to XY |
| Inclined to HP, perpendicular to VP | None (true shape only in an auxiliary view) | FV: a line inclined at θ; TV: shorter (foreshortened) shape |
| Inclined to both HP and VP | None | Both views are foreshortened shapes |

## 1.8.1 Change of position method

Planes inclined to both reference planes are drawn in **stages**, starting from a simple position:

1. **Stage I (simple position):** assume the plane **parallel to HP** (if it is inclined to HP) with the resting edge or corner arranged as required. The **top view is the true shape** and the front view is a line on or parallel to XY.
2. **Stage II (tilt to HP):** redraw the **front view (line) inclined at θ** to XY about the resting edge/corner. Project the new **top view** by drawing vertical projectors from the new front view and horizontal lines from the stage-I top view.
3. **Stage III (turn to VP):** redraw the **stage-II top view** so that the resting edge (or a given diagonal or edge) makes the required angle with XY (or VP). Project the final **front view** from it, taking heights from the stage-II front view.

:::fig Square lamina (side 30) resting on an edge on HP, surface inclined at 45° to HP: stages I and II
type: draw
size: 170 86
line 5 56 165 56 thin
text 2 57.5 "X" bold
text 166 57.5 "Y" bold
line 15 56 45 56 thick
poly 15 18 45 18 45 48 15 48 thick fill=blue
line 15 56 15 48 cons
line 45 56 45 48 cons
text 30 10 "Stage I: TV true shape" center size=6.4
text 30 62 "FV: line on XY" center size=6.2
line 85 56 106.21 77.21 thick
line 85 56 112 56 cons
arc 85 56 10 0 45 thin
text 97 59 "45°" size=6.2
poly 85 18 106.21 18 106.21 48 85 48 thick fill=cream
line 85 56 85 48 cons
line 106.21 77.21 106.21 48 cons
line 45 48 85 48 cons
line 45 18 85 18 cons
text 96 10 "Stage II: TV width 30 cos 45° = 21.2" center size=6.4
dim 85 13 106.21 13 "21.2"
text 140 70 "Stage III: rotate this TV" center size=6.2
text 140 63 "to the required angle with VP" center size=6.2
text 140 56.8 "and project the final FV" center size=6.2
:::

**Example (worded problem):** *A regular pentagonal lamina of side 30 mm rests on HP on one of its sides, with its surface inclined at 45° to HP and the side on which it rests inclined at 30° to VP. Draw its projections.* Stage I: pentagon in the top view with the resting side perpendicular to XY; front view a line on XY. Stage II: tilt the front-view line to 45°; project the foreshortened top view. Stage III: redraw the stage-II top view with the resting side at 30° to XY; project the final front view. (A circular lamina is treated the same way, dividing the circle into 12 equal parts and plotting each point.)

# Quick Revision

:::panel
- Engineering drawing = graphical language; BIS SP 46 conventions; CAD tools (AutoCAD, Solid Edge, FreeCAD).
- Lines: continuous thick (visible), continuous thin (dimension, projection, hatching), dashed (hidden), chain thin (centre), chain thin thick-ended (cutting plane), zigzag (break).
- Sheets: A0 841 × 1189 ... A4 210 × 297 mm; title block at bottom right.
- RF = drawing length/actual length; full size 1:1, reducing (1:n), enlarging (n:1).
- CAD coordinates: absolute x,y; relative @dx,dy; polar @d<angle. Planes: HP (top), VP (front), LPP/RPP (side) = XY, XZ, YZ planes.
- Commands: LINE, PLINE, RECTANG, POLYGON, SPLINE, CIRCLE, ARC, ELLIPSE, TEXT, MOVE, COPY, OFFSET, MIRROR, ROTATE, TRIM, EXTEND, BREAK, CHAMFER, FILLET.
- Orthographic: projectors parallel and perpendicular to the plane. First-angle (BIS): FV above XY, TV below XY.
- Point: distance from HP in FV, from VP in TV, on one projector. 1st quadrant: a' above, a below XY; 3rd quadrant: a' below, a above XY.
- Line inclined at θ to HP and parallel to VP: FV is TL at θ. Inclined to both: use plan length (from TL at θ) and elevation length (from TL at φ) and the loci of b and b'.
- Planes: change of position method: stage I true shape in TV, stage II tilt FV, stage III turn TV.
:::

# 1.9 Important Exam Questions

:::panel
1. Explain the significance of engineering drawing and BIS conventions. Sketch the types of lines and state their uses.
2. Define representative fraction. A length of 5 m is shown as 1 cm: find the RF and the length of scale for 60 m.
3. Explain absolute, relative and polar coordinate entry in CAD with examples.
4. Explain the functions of the commands OFFSET, MIRROR, TRIM, EXTEND, CHAMFER and FILLET.
5. Explain the four quadrants and the difference between first-angle and third-angle projection.
6. Draw the projections of a point 20 mm above HP and 30 mm in front of VP, and of a point 20 mm below HP and 25 mm behind VP.
7. A line AB 60 mm long is parallel to HP and inclined at 30° to VP; A is 20 mm above HP and 15 mm in front of VP. Draw its projections.
8. Explain the steps to draw the projections of a line inclined to both HP and VP.
9. Explain the change of position method for projections of planes.
10. A square lamina of side 30 mm rests on HP on one edge with its surface inclined at 45° to HP and the resting edge inclined at 30° to VP. Draw its projections.
:::

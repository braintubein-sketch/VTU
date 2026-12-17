---
code: 1BCEDS103
subject: Computer Aided Engineering Drawing
scheme: VTU 2025 Scheme
module: 4
title: Isometric Views
syllabus: Introduction to isometric views, isometric projections, isometric scale. Isometric view of hexahedron (cube), right regular prisms, pyramids, cylinders, cones and spheres; isometric view of combination of two simple solids, step block. Conversion of simple isometric drawings into orthographic views: problems on conversion of isometric views of simple objects/engineering components into orthographic views. (Text: K. R. Gopalakrishna, Computer Aided Engineering Drawing; N. D. Bhatt, Engineering Drawing)
---

# 4.1 Introduction to Isometric Projection

Orthographic views show an object in two or more separate views, which only trained people can read easily. A **pictorial projection** shows the object in a **single view**, as it appears to the eye, with three dimensions visible together. The most widely used pictorial projection in engineering is **isometric projection** ("iso" = equal, "metric" = measure).

In isometric projection, the object is placed so that its **three principal edges (axes) are equally inclined to the plane of projection**. This is obtained by resting a cube on a corner with its body diagonal perpendicular to the plane of projection. Then:

- The three edges meeting at the nearest corner are seen as three lines, the **isometric axes**, making **120° with each other**: one **vertical**, the other two at **30° to the horizontal**.
- Lines parallel to these axes are **isometric lines**; lines not parallel to them are **non-isometric lines** (they cannot be measured directly).
- Planes parallel to the faces of the cube are **isometric planes**.

:::fig Isometric axes: one vertical, two at 30° to the horizontal, 120° apart
type: draw
size: 120 82
iso: 60 18
line 5 18 115 18 cons
iline 0 0 0 50 0 0 thick
iline 0 0 0 0 50 0 thick
iline 0 0 0 0 0 58 thick
itext 52 0 0 "X" bold size=7
itext 0 54 0 "Y" bold size=7
itext 2 0 58 "Z" bold size=7
arc 60 18 12 0 30 thin
text 74 20 "30°" size=6.4
arc 60 18 12 150 180 thin
text 38 20 "30°" size=6.4
text 72 50 "120°" size=6.4
text 42 50 "120°" size=6.4
text 60 6 "120°" center size=6.4
:::

# 4.2 Isometric Scale

In isometric projection, all isometric lines are **foreshortened equally**: their length in the projection is

**isometric length = √(2/3) × true length = 0.816 × true length**   (about 9/11 of the true length)

A scale constructed to give these reduced lengths directly is the **isometric scale**. **Construction:** draw a line at **45°** to the horizontal and mark **true lengths** on it (0, 10, 20 ... mm); draw a line at **30°** from the same point; drop **vertical** lines from the true-length divisions onto the 30° line. The divisions on the 30° line are the **isometric lengths** (ratio cos 45°/cos 30° = 0.816).

:::fig Construction of the isometric scale
type: draw
size: 84 56
line 8 6 50.43 48.43 thick
line 8 6 58 34.87 thick
line 15.07 13.07 15.07 10.08 thin
line 22.14 20.14 22.14 14.16 thin
line 29.21 27.21 29.21 18.25 thin
line 36.28 34.28 36.28 22.33 thin
line 43.36 41.36 43.36 26.41 thin
line 50.43 48.43 50.43 30.49 thin
text 26 44 "True lengths (45°)" size=6.2
text 59 31 "Isometric lengths (30°)" size=6.2
text 52 48 "60" size=6.0
text 52 26 "49" size=6.0
:::

## 4.2.1 Isometric projection and isometric view (drawing)

| Feature | Isometric projection | Isometric view (isometric drawing) |
|---|---|---|
| Lengths along isometric axes | Reduced by the **isometric scale** (0.816 × true length) | **True lengths** (full scale), no reduction |
| Size of the picture | True projection; smaller | About 22.5% larger than the isometric projection, same shape |
| Use | When the exact projection is required | Most common in practice (quicker; easy to measure) |

Unless stated otherwise, an **isometric view** with true lengths is drawn. Hidden lines are generally **not shown** in isometric drawings.

:::note Example 1
Find the isometric lengths of edges 50 mm and 80 mm.
50 × 0.816 = **40.8 mm**;  80 × 0.816 = **65.3 mm**
:::

# 4.3 Methods of Drawing Isometric Views

- **Box method:** enclose the object in an imaginary rectangular **box** (bounding box) drawn with isometric lines, then locate the corners and edges of the object on the faces of the box. Used for prisms, pyramids and objects with sloping lines.
- **Offset (coordinate) method:** locate each point by its **x, y and z distances** (offsets) from a reference corner, measured along the isometric axes. Non-isometric lines (sloping edges) are drawn by joining the located end points.
- **Four-centre method (isometric circles):** a circle in an isometric plane appears as an **ellipse**. Draw the isometric square (rhombus) enclosing the circle; from the two obtuse corners draw lines to the mid-points of the opposite sides; their intersections give two more centres; draw four arcs from the four centres to get an approximate ellipse. (CAD software draws the exact isometric ellipse with ELLIPSE → Isocircle in isometric snap mode.)

:::fig Steps for an isometric view by the box method
type: flow
Study the views | find overall length, width, height | blue
Draw isometric box | lines along the three isometric axes | cream
Locate features | measure along isometric lines only | green
Join points | sloping (non-isometric) edges by joining points | pink
Darken | visible outlines thick; remove construction | lav
:::

# 4.4 Isometric Views of Solids

## 4.4.1 Cube and prisms

- **Cube (hexahedron):** three visible faces, each a **rhombus**; all edges are isometric lines of equal length.
- **Prisms:** draw the base in the isometric plane using the box or offset method (for a hexagonal base, enclose the hexagon in a rectangle and locate its corners by offsets), then draw the vertical edges equal to the height and join the top corners.

## 4.4.2 Cylinders, cones, pyramids and spheres

- **Cylinder:** draw the isometric ellipses of the top and bottom circles (four-centre method) and draw two **vertical tangent lines** (the outline generators). Only the **front half** of the bottom ellipse is visible.
- **Cone:** draw the base ellipse and locate the **apex** vertically above the centre (height = axis); draw tangent lines from the apex to the ellipse.
- **Pyramid:** draw the base, locate the apex by offsets from the centre of the base (or by the box method), and join it to the corners of the base.
- **Sphere:** in any orthographic projection the outline of a sphere is a circle of its true radius. In isometric **projection**, a sphere is drawn as a **circle of radius equal to its true radius R**, with its centre located using **isometric lengths**.

:::fig Isometric views of a cube (side 40) and a cylinder (diameter 40, height 45)
type: draw
size: 152 94
iso: 40 8
ipoly 0 0 0 0 40 0 0 40 40 0 0 40 thick fill=blue
ipoly 0 0 0 40 0 0 40 0 40 0 0 40 thick fill=cream
ipoly 0 0 40 40 0 40 40 40 40 0 40 40 thick fill=green
icircle 66.19 -26.19 45 20 xy thick
icircle 66.19 -26.19 0 20 xy 135 315 thick
iline 52.05 -12.05 0 52.05 -12.05 45 thick
iline 80.33 -40.33 0 80.33 -40.33 45 thick
iline 66.19 -26.19 45 66.19 -26.19 60 center
text 40 1 "Cube" center bold size=6.4
text 120 1 "Cylinder" center bold size=6.4
:::

:::fig Isometric views of a hexagonal prism (side 20, height 50) and a square pyramid (base 40, height 50)
type: draw
size: 152 96
iso: 30 10
ipoly 10 34.64 0 0 17.32 0 0 17.32 50 10 34.64 50 thick fill=blue
ipoly 0 17.32 0 10 0 0 10 0 50 0 17.32 50 thick fill=cream
ipoly 10 0 0 30 0 0 30 0 50 10 0 50 thick fill=blue
ipoly 0 17.32 50 10 0 50 30 0 50 40 17.32 50 30 34.64 50 10 34.64 50 thick fill=green
ipoly 46 -46 0 46 -6 0 66 -26 50 thick fill=blue
ipoly 46 -46 0 86 -46 0 66 -26 50 thick fill=cream
iline 86 -46 0 86 -6 0 hidden
iline 46 -6 0 86 -6 0 hidden
text 30 1 "Hexagonal prism" center bold size=6.4
text 120 1 "Square pyramid" center bold size=6.4
:::

The hexagonal base is drawn by the **offset method**: the hexagon is enclosed in a 40 × 34.64 rectangle and its corners are located by their distances from the rectangle's corner. For the pyramid, the **apex** is located vertically above the **centre of the base** at the height of the axis (here shown with the two hidden base edges dashed for clarity).

## 4.4.3 Combination of two solids

When one solid rests on another (a cylinder on a square block, a cone on a cylinder, a sphere on a square prism, a square pyramid on a cube), draw the **lower solid first**, locate the **centre of its top face**, and build the upper solid from that point, keeping their axes aligned as given. Remove lines hidden by the upper solid.

:::note Example 2 (sphere on a cube, isometric projection)
A sphere of diameter 40 mm rests centrally on top of a cube of side 50 mm. Find the height of the centre of the sphere above the bottom of the cube in the isometric projection, and the radius of the circle drawn for the sphere.
Height of cube in isometric projection = 50 × 0.816 = 40.8 mm; centre of sphere 20 mm (true) above the top face = 20 × 0.816 = 16.3 mm.
Centre height = 40.8 + 16.3 = **57.1 mm** above the bottom corner (measured vertically); circle radius = true radius = **20 mm**.
:::

:::fig Isometric view of a cone (base 40, height 35) resting centrally on a cylinder (diameter 40, height 30)
type: draw
size: 100 96
iso: 50 6
icircle 20 20 0 20 xy 135 315 thick
iline 5.86 34.14 0 5.86 34.14 30 thick
iline 34.14 5.86 0 34.14 5.86 30 thick
icircle 20 20 30 20 xy 111.17 338.83 thick
iline 20 20 65 12.78 38.65 30 thick
iline 20 20 65 38.65 12.78 30 thick
iline 20 20 0 20 20 72 center
:::

The cylinder is drawn first; the **centre of its top face** is the centre of the cone's base. The cone's apex is located 35 mm vertically above it, and the two **outline generators** are drawn **tangent** to the base ellipse (here touching it at 111° and 339° around the circle). The back part of the top ellipse is hidden by the cone.

## 4.4.4 Step block

A **step block** has two or more steps. It is drawn by the box method: draw the overall box, then cut out the steps along isometric lines. The isometric view below is of a block 60 long, 40 wide and 40 high, with a 30 × 20 step cut from the top-left.

:::fig Isometric view of a step block (60 × 40 × 40, step 30 long and 20 deep from the top)
type: draw
size: 112 100
iso: 45 8
ipoly 0 0 0 60 0 0 60 0 40 30 0 40 30 0 20 0 0 20 thick fill=cream
ipoly 0 0 0 0 40 0 0 40 20 0 0 20 thick fill=blue
ipoly 0 0 20 30 0 20 30 40 20 0 40 20 thick fill=green
ipoly 30 0 20 30 40 20 30 40 40 30 0 40 thick fill=blue
ipoly 30 0 40 60 0 40 60 40 40 30 40 40 thick fill=green
itext 30 -9 0 "60" size=6.4
itext -6 22 -6 "40" size=6.4
itext 64 -3 18 "40" size=6.4
itext 12 -5 9 "20" size=6.4
:::

# 4.5 Conversion of Isometric Views into Orthographic Views

Engineers often receive a pictorial sketch and must prepare the **orthographic views** for manufacture. **Procedure (first-angle projection, as per BIS):**

1. **Choose the direction of the front view:** the view that shows the most features and the characteristic shape (usually marked by an arrow in the problem).
2. **Front view (FV):** looking along the arrow; shows **length and height**. Draw it above XY.
3. **Top view (TV):** looking from above; shows **length and width**. Draw it **below** the FV, aligned vertically with it.
4. **Side view (SV):** the **left side view** is drawn to the **right** of the FV (first angle); it shows **width and height**, aligned horizontally with the FV.
5. Show **hidden edges** by dashed lines and axes of holes and curved surfaces by **centre lines**; add dimensions and the first-angle projection symbol.

:::fig Orthographic views of the step block (first-angle projection): front view, top view and left side view
type: draw
size: 140 100
line 4 48 136 48 thin
text 1 49.5 "X" bold
text 137 49.5 "Y" bold
poly 10 54 70 54 70 94 40 94 40 74 10 74 thick
poly 10 4 70 4 70 44 10 44 thick
line 40 4 40 44 thick
poly 88 54 128 54 128 94 88 94 thick
line 88 74 128 74 thick
line 10 44 10 54 cons
line 40 44 40 74 cons
line 70 44 70 54 cons
line 70 94 88 94 cons
line 40 74 88 74 cons
text 25 84 "FV" bold size=6.6
text 25 22 "TV" bold size=6.6
text 108 84 "LSV" bold size=6.6
dim 10 99 70 99 "60"
dim 6 54 6 74 "20"
dim 76 54 76 94 "40"
dim 132 54 132 94 "40"
dim 10 1 70 1 "60"
:::

In the front view, the step appears as the L-shape (60 long, total height 40, step 30 × 20). The top view is a 60 × 40 rectangle with a line where the step edge is (at 30 from the left). The left side view is a 40 × 40 square with a line at height 20 (the edge of the lower step seen from the side).

:::note Example 3 (reading isometric dimensions)
An L-shaped bracket is 80 mm long, 50 mm wide and 60 mm high, with a vertical web 15 mm thick and a horizontal base 15 mm thick. What do its front view and side view show?
Front view (looking along the width): an **L-shape** 80 long and 60 high, with the web 15 thick and base 15 thick.
Side view: a **rectangle** 50 wide and 60 high (the web seen face-on). The top of the base appears as a horizontal line at 15 mm: a **visible** line when viewed from the base side, and a **hidden (dashed)** line when viewed from the web side.
:::

**Tips for conversion:** (i) every vertical isometric line becomes a vertical line in the FV and SV; (ii) lines parallel to the X-axis appear true length in the FV and TV; lines parallel to the Y-axis appear true length in the TV and SV; (iii) circles in isometric (ellipses) become circles in the view perpendicular to their axis and rectangles/lines in the others; (iv) check that each feature is aligned between views (FV and TV share lengths; FV and SV share heights).

## 4.5.1 Practice problems

:::panel
1. Draw the isometric view of a square prism (base 40, height 60) resting on its base on HP.
2. Draw the isometric view of a pentagonal pyramid (base 30, height 60) using the box method.
3. Draw the isometric projection of a cylinder (diameter 50, height 60) resting on its base, using the isometric scale. Answer: diameter and height become 40.8 and 49 mm.
4. Draw the isometric view of a hemisphere (diameter 50) resting centrally on a cylinder (diameter 50, height 40).
5. Draw the isometric view of a step block with three steps, each 20 high and 20 deep, 50 wide.
6. Convert a given isometric view of a V-block or bracket into front, top and left side views (first angle) and dimension them.
:::

# 4.6 Isometric Drawing in CAD

In AutoCAD, set **SNAP → Isometric** (ISODRAFT) so the cursor moves along the isometric axes; switch between **top, left and right isometric planes** (F5); draw isometric lines with ortho mode; draw isometric circles with **ELLIPSE → Isocircle**. In 3D modellers (Solid Edge, SolidWorks, Fusion 360), the solid is modelled once and the **isometric view** is placed automatically on the drawing sheet together with the orthographic views.

# Quick Revision

:::panel
- Isometric projection: three principal axes equally inclined to the plane; axes 120° apart (one vertical, two at 30° to horizontal).
- Isometric lines (parallel to axes) can be measured; non-isometric lines cannot.
- Isometric scale: isometric length = 0.816 × true length; construction with 45° (true) and 30° (isometric) lines.
- Isometric projection uses reduced lengths; isometric view (drawing) uses true lengths (22.5% larger). Hidden lines usually omitted.
- Methods: box method, offset (coordinate) method, four-centre method for ellipses.
- Cube: three rhombuses. Cylinder: two ellipses + two vertical tangents. Cone: base ellipse + tangents from apex. Sphere: circle of true radius, centre at isometric height.
- Combination of solids: lower solid first; locate the centre of its top face.
- Conversion to orthographic (first angle): FV (length × height) above XY, TV (length × width) below, LSV (width × height) to the right; hidden lines dashed, centre lines chain.
:::

# 4.7 Important Exam Questions

:::panel
1. What is isometric projection? Explain isometric axes, isometric lines and isometric planes.
2. Explain the construction of the isometric scale. Find the isometric length of a 50 mm edge.
3. Distinguish between isometric projection and isometric view.
4. Explain the box method, offset method and four-centre method.
5. Draw the isometric view of a cube of side 40 mm and of a cylinder of diameter 40 mm and height 45 mm.
6. Draw the isometric view of a hexagonal prism (side 25, height 60) resting on its base on HP.
7. Draw the isometric projection of a sphere of diameter 40 mm resting centrally on a cube of side 50 mm.
8. Draw the isometric view of a step block 60 × 40 × 40 mm with a step of 30 × 20 mm.
9. Draw the front view, top view and left side view of a given isometric object (first-angle projection).
:::

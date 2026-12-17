---
code: 1BCEDS103
subject: Computer Aided Engineering Drawing
scheme: VTU 2025 Scheme
module: 3
title: Sections of Solids; Development of Lateral Surfaces
syllabus: Section of solids: introduction, section planes, sectional views - apparent shapes and true shapes; sections of right regular prisms, pyramids, cylinders and cones resting with their base on HP (concepts only, no problems for practice). Development of lateral surfaces: right regular prisms, pyramids, cylinders and cones and their frustums and truncations; applications such as funnels and trays. (Text: K. R. Gopalakrishna, Computer Aided Engineering Drawing; N. D. Bhatt, Engineering Drawing)
---

# 3.1 Sections of Solids: Introduction

The **internal details** of an object (holes, cavities, wall thickness) are shown in ordinary views only by many hidden lines, which are confusing. Instead, the object is imagined to be **cut by a plane** (the **section plane** or cutting plane), the part between the observer and the plane is **removed**, and the remaining part is projected. The resulting view is a **sectional view**. The cut surface is shown by **section lines (hatching)**: thin continuous lines, usually at **45°**, uniformly spaced (about 1-3 mm).

## 3.1.1 Section planes

A section plane is usually perpendicular to one reference plane and parallel or inclined to the other. It is represented by its **trace** (its edge view) in the view where it appears as a line: **VT (vertical trace)** in the front view, **HT (horizontal trace)** in the top view. Cutting-plane lines are **chain thin lines, thick at the ends**, with arrows showing the direction of viewing.

| Section plane | Appears as a line (trace) in | Section seen in true shape in |
|---|---|---|
| Parallel to HP (horizontal section plane) | FV: line parallel to XY | **TV** |
| Parallel to VP (vertical section plane) | TV: line parallel to XY | **FV** |
| Perpendicular to VP, inclined to HP (auxiliary inclined plane) | FV: line inclined to XY | Auxiliary view on a plane parallel to the section plane |
| Perpendicular to HP, inclined to VP (auxiliary vertical plane) | TV: line inclined to XY | Auxiliary view on a plane parallel to the section plane |
| Perpendicular to both HP and VP (profile plane) | FV and TV: lines perpendicular to XY | Side view |

## 3.1.2 Apparent shape and true shape of a section

- **Apparent section (sectional view):** the projection of the cut surface on HP or VP. If the section plane is **inclined** to that plane, the apparent section is **foreshortened**, not its true shape.
- **True shape of a section:** the actual shape of the cut surface. It is seen when the cut surface is projected on a plane **parallel to the section plane**: for an inclined section plane, an **auxiliary view** drawn with projectors perpendicular to the trace of the section plane.

**Procedure for an inclined section plane (perpendicular to VP):** (1) draw the projections of the whole solid; (2) draw the VT of the section plane in the FV; (3) mark the points where it cuts each edge (or each of 12 generators for cylinders and cones); (4) project these points to the TV to obtain the **apparent section** and hatch it; (5) draw a reference line parallel to the VT, project the cut points perpendicular to the VT, and transfer the distances of the points from XY in the TV to obtain the **true shape**; hatch it.

:::fig Square prism (base 40, axis 60) resting on HP, cut by a plane perpendicular to VP, inclined at 45° to HP, through the axis 35 above the base
type: draw
size: 132 160
maxh: 330
line 4 60 128 60 thin
text 1 61.5 "X" bold
text 129 61.5 "Y" bold
pline 70 75 70 120 110 120 110 115 cons
poly 70 60 110 60 110 115 70 75 thick
line 63 68 120 125 center
line 63 68 67 72 thick
line 116 121 120 125 thick
text 121 126 "VT" bold size=6.4
arc 70 75 8 0 45 thin
text 79.5 77 "45°" size=6.0
hatch 70 10 110 10 110 50 70 50
poly 70 10 110 10 110 50 70 50 thick
line 70 50 70 60 cons
line 110 50 110 60 cons
text 90 4 "TV: apparent section (hatched)" center size=6.2
line 70 75 61.51 83.49 cons
line 110 115 101.51 123.49 cons
hatch 61.51 83.49 101.51 123.49 73.23 151.77 33.23 111.77
poly 61.51 83.49 101.51 123.49 73.23 151.77 33.23 111.77 thick
text 40 140 "True shape" center bold size=6.4
text 40 134 "56.6 × 40" center size=6.2
text 100 80 "FV" bold size=6.4
:::

Here the plane cuts all four vertical faces, so the **apparent section in the top view is the full square** (40 × 40), while the **true shape** is a rectangle **40 × 56.6** (the length of the cut along the VT is 40/cos 45° = 56.6).

## 3.1.3 Sections of right regular solids resting on their bases on HP (concepts)

| Solid | Section plane parallel to the base (HP) | Section plane perpendicular to VP and inclined to HP | Section plane parallel to the axis (vertical) |
|---|---|---|---|
| Prism | Polygon identical to the base | Polygon with as many sides as faces cut (rectangle/pentagon/hexagon...); true shape longer than the apparent shape | Rectangle |
| Pyramid | Polygon similar to the base but smaller (size reduces towards the apex) | Polygon; corners lie on the slant edges | Triangle (if through the apex) or trapezium |
| Cylinder | Circle equal to the base | **Ellipse** (if it cuts only the curved surface) | Rectangle |
| Cone | Circle (smaller than the base) | Ellipse, parabola or hyperbola depending on the angle (see below) | Triangle (through apex) or hyperbola |

:::fig Cylinder (diameter 40, axis 60) cut by a plane perpendicular to VP, inclined at 45° to HP, through the axis 30 above the base: the true shape of the section is an ellipse 56.6 × 40
type: draw
size: 160 112
line 4 46 156 46 thin
text 1 47.5 "X" bold
text 157 47.5 "Y" bold
poly 10 46 50 46 50 96 10 56 thick
pline 10 56 10 106 50 106 50 96 cons
line 30 43 30 109 center
line 4 50 56 102 center
text 57 102 "VT" bold size=6.2
hatch 50 22 47.32 32 40 39.32 30 42 20 39.32 12.68 32 10 22 12.68 12 20 4.68 30 2 40 4.68 47.32 12
circle 30 22 20 thick
line 10 22 10 46 cons
line 50 22 50 46 cons
text 53 6 "TV: apparent section = circle" size=5.8
ellipse 115 68 28.28 20 thick
line 83 68 147 68 center
line 115 45 115 91 center
dim 86.72 94 143.28 94 "56.6 (major)"
dim 151 48 151 88 "40"
text 115 101 "True shape: ellipse" center bold size=6.2
:::

For the cylinder, every generator is cut, so the **apparent section in the top view is the full circle** (hatched), while the **true shape is an ellipse** with **major axis 40/cos 45° = 56.6 mm** (along the VT) and **minor axis 40 mm** (the diameter). In practice the true shape is plotted point by point from 12 generators.

## 3.1.4 Sections of a cone: conic sections

A right circular cone cut by planes in different positions gives the **conic sections**:

| Position of the section plane | Section obtained |
|---|---|
| Perpendicular to the axis (parallel to the base) | **Circle** |
| Inclined to the axis, cutting **all generators** (angle with base less than that of the generators) | **Ellipse** |
| **Parallel to one generator** (makes the same angle with the base as the generators) | **Parabola** |
| Parallel to the axis (or inclined at an angle with the base greater than the generators) but not through the apex | **Hyperbola** |
| Through the **apex** | **Isosceles triangle** |

:::fig Section planes on a cone (base diameter 60, axis 80) and the curves they produce
type: draw
size: 150 92
poly 20 4 80 4 50 84 thick
line 50 1 50 88 center
line 26 44 74 44 center
text 76 43 "Circle" size=6.4
line 21.5 9 66 55.2 center
text 67 56 "Ellipse" size=6.4
line 65 4 76.1 33.6 center
text 77.5 33 "Parabola (parallel to a generator)" size=6.0
line 60 4 60 62 center
text 61.5 63 "Hyperbola" size=6.0
text 104 18 "Plane through the apex:" size=6.0
text 104 12 "isosceles triangle" size=6.0
:::

# 3.2 Development of Lateral Surfaces

## 3.2.1 Introduction and methods

The **development** of a surface is the **unfolded (flat) layout** of that surface, showing every line in its **true length**. When the flat sheet is cut out and folded (or rolled), it forms the object. Developments are used to make **sheet-metal** products: funnels, trays, ducts, hoppers, chimneys, boxes, electrical enclosures and cabinets.

| Method | Used for | Idea |
|---|---|---|
| **Parallel-line method** | Prisms and cylinders | Lateral edges/generators are parallel; the development is a **rectangle** of length = perimeter of base and height = height of solid |
| **Radial-line method** | Pyramids and cones | Slant edges/generators meet at the apex; the development is a **sector** (cone) or a set of triangles (pyramid) with radius = slant height (true length) |
| Triangulation | Transition pieces | The surface is divided into triangles whose true lengths are found |

In developments, the **seam** (joint) is usually placed along the shortest edge or generator, and only the **lateral surface** is developed unless the bases are asked for.

## 3.2.2 Prisms and cylinders

- **Prism:** a **rectangle** of length = **perimeter of the base** (n × side) and height = height of the prism, divided into n equal rectangles (the faces). Example: a hexagonal prism of side 25 and height 60 gives a 150 × 60 rectangle divided into six 25 × 60 rectangles.
- **Cylinder:** a **rectangle** of length = **πD** (circumference) and height = height of the cylinder. For truncated cylinders, the base circle is divided into **12 equal parts**; the 12 generators are drawn on the rectangle and their **true lengths** (from the front view) are marked, and the points joined by a smooth curve.

:::fig Development of the lateral surface of a cylinder (diameter 40, height 50): rectangle πD × H with 12 generators
type: draw
size: 142 66
poly 5 6 130.66 6 130.66 56 5 56 thick
line 15.47 6 15.47 56 thin
line 25.94 6 25.94 56 thin
line 36.42 6 36.42 56 thin
line 46.89 6 46.89 56 thin
line 57.36 6 57.36 56 thin
line 67.83 6 67.83 56 thin
line 78.3 6 78.3 56 thin
line 88.77 6 88.77 56 thin
line 99.25 6 99.25 56 thin
line 109.72 6 109.72 56 thin
line 120.19 6 120.19 56 thin
dim 5 61 130.66 61 "πD = 125.7"
dim 135 6 135 56 "50"
text 5 1.5 "0" center size=6.0
text 67.83 1.5 "6" center size=6.0
text 130.66 1.5 "12 (= 0, seam)" center size=6.0
:::

## 3.2.3 Pyramids and cones

- **Pyramid:** with centre O and radius = **true length of a slant edge**, draw an arc; step off the base side n times as chords on the arc; join the points to O. The development is n isosceles triangles.
- **Cone:** a **sector** of radius = **slant height L** and included angle

**θ = 360° × (r/L)**   (r = radius of base, L = slant height = √(r^{2} + h^{2}))

The arc length of the sector equals the circumference of the base, 2πr. The sector is divided into 12 equal parts for marking generators.

:::fig Development of a cone (base radius 30, height 40, slant height 50): sector of radius 50 with θ = 216°
type: draw
size: 122 88
arc 60 33 50 0 216 thick
line 60 33 110 33 thick
line 60 33 19.55 3.61 thick
line 60 33 107.55 48.45 thin
line 60 33 100.45 62.39 thin
line 60 33 89.39 73.45 thin
line 60 33 75.45 80.55 thin
line 60 33 60 83 thin
line 60 33 44.55 80.55 thin
line 60 33 30.61 73.45 thin
line 60 33 19.55 62.39 thin
line 60 33 12.45 48.45 thin
line 60 33 10 33 thin
line 60 33 12.45 17.55 thin
arc 60 33 9 0 216 thin
text 70 37 "θ = 216°" size=6.4
text 85 25 "L = 50" size=6.4
dot 60 33
text 57 29 "O" bold size=6.4
:::

:::fig Development of a square pyramid (base 30, height 40): four triangles with slant edges of true length 45.3
type: draw
size: 122 58
arc 60 6 45.28 12.61 167.39 cons
poly 60 6 104.19 15.88 88.31 41.33 60 51.28 31.69 41.33 15.81 15.88 thick
line 60 6 88.31 41.33 thin
line 60 6 60 51.28 thin
line 60 6 31.69 41.33 thin
dot 60 6
text 60 1.5 "O" center bold size=6.4
text 99 30 "30" size=6.2
text 50 26 "45.3" size=6.2
:::

:::note Example 1 (cone development)
Find the sector angle for developing the lateral surface of a cone of base diameter 60 mm and height 40 mm.
r = 30, h = 40 ⇒ L = √(30^{2} + 40^{2}) = **50 mm**;  θ = 360 × 30/50 = **216°**
:::

:::note Example 2 (pyramid development)
Find the true length of the slant edge of a square pyramid of base 30 mm and height 40 mm, and the angle of its development.
Half-diagonal of base = 15√2 = 21.21 mm; slant edge = √(40^{2} + 21.21^{2}) = √2050 = **45.3 mm**
Each triangle subtends 2 sin^{−1}(15/45.3) = 38.7°; four triangles = **154.8°** at O.
:::

## 3.2.4 Frustums and truncated solids

- **Frustum of a cone (or pyramid):** develop the **complete** cone (sector of radius L), then draw an arc of radius **l** (slant height of the small cone removed) from the same centre; the region between the two arcs is the development of the frustum.
- **Truncated solid** (top cut by an inclined plane): draw the development of the complete solid, mark on each edge or generator the **true length** from the base to the cut (for a cone, obtained by projecting the cut points horizontally onto the **outermost (true-length) generator**), and join the points with straight lines (prism, pyramid) or a smooth curve (cylinder, cone).

:::fig Development of a truncated cylinder (diameter 40) cut by a plane at 45° to its axis through the axis 25 above the base: generator lengths h = 25 + 20 cos θ
type: draw
size: 142 60
poly 5 5 130.66 5 130.66 50 5 50 cons
pline 5 5 5 50 15.47 47.32 25.94 40 36.42 30 46.89 20 57.36 12.68 67.83 10 78.3 12.68 88.77 20 99.25 30 109.72 40 120.19 47.32 130.66 50 130.66 5 5 5 thick
line 15.47 5 15.47 47.32 thin
line 25.94 5 25.94 40 thin
line 36.42 5 36.42 30 thin
line 46.89 5 46.89 20 thin
line 57.36 5 57.36 12.68 thin
line 67.83 5 67.83 10 thin
line 78.3 5 78.3 12.68 thin
line 88.77 5 88.77 20 thin
line 99.25 5 99.25 30 thin
line 109.72 5 109.72 40 thin
line 120.19 5 120.19 47.32 thin
text 5 52 "45" center size=6.0
text 67.83 12 "5" center size=6.0
text 130.66 52 "45" center size=6.0
text 67.83 0.5 "πD = 125.7" center size=6.0
:::

Each of the 12 generators is plotted at its **true length** from the front view (here h = 25 + 20 cos θ: 45, 42.3, 35, 25, 15, 7.7, 5, ...), and the tops are joined by a **smooth curve** (a sine-like curve). The seam is along the longest generator.

# 3.3 Applications: Funnels and Trays

**Funnel:** usually a **frustum of a cone** (the conical part) joined to a **cylindrical** spout. Its development is an annular sector plus a rectangle.

:::note Example 3 (funnel)
A funnel is a frustum of a cone with top diameter 60 mm, bottom diameter 20 mm and height 40 mm. Find the radii and angle of its development.
Slant height of frustum = √(40^{2} + (30 − 10)^{2}) = √2000 = 44.72 mm
Slant height of the complete cone: L = 44.72 × 30/(30 − 10) = **67.08 mm**; of the small cone removed: l = 67.08 − 44.72 = **22.36 mm**
θ = 360 × 30/67.08 = **161°**. Development: sector of radius 67.08 and angle 161°, minus a sector of radius 22.36 (same angle).
:::

:::fig Development of the conical part of the funnel (frustum): annular sector of radii 67.08 and 22.36 with θ = 161°
type: draw
size: 152 78
arc 75 5 67.08 9.5 170.5 thick
arc 75 5 22.36 9.5 170.5 thick
line 97.05 8.69 141.16 16.07 thick
line 52.95 8.69 8.84 16.07 thick
line 75 5 97.05 8.69 cons
line 75 5 52.95 8.69 cons
dot 75 5
text 75 0.5 "O" center bold size=6.0
text 75 75 "R = 67.08" center size=6.2
text 75 31 "r = 22.36" center size=6.2
text 112 52 "θ = 161°" size=6.2
:::

**Tray:** a rectangular open tray (or box, PC cabinet, electrical panel) is developed as a **rectangle for the base with four rectangular flaps** for the sides (and small tabs for joining). For a tray of base l × b and height h, the blank size is **(l + 2h) × (b + 2h)** with h × h squares cut at the corners.

:::note Example 4 (tray)
Find the size of sheet needed for an open tray 200 × 120 mm with sides 40 mm high, and its area after cutting the corners.
Sheet = (200 + 80) × (120 + 80) = **280 × 200 mm**;  area = 56,000 − 4 × 40 × 40 = **49,600 mm^{2}**
:::

:::fig Development of the open tray 200 × 120 × 40 (drawn to 1:4): fold lines dashed, corner squares 40 × 40 removed
type: draw
size: 92 66
poly 16 6 66 6 66 16 76 16 76 46 66 46 66 56 16 56 16 46 6 46 6 16 16 16 thick fill=blue
poly 16 16 66 16 66 46 16 46 hidden
text 41 30 "Base 200 × 120" center size=6.0
text 41 10 "Side 200 × 40" center size=5.6
text 71 31 "Side" center size=5.6
dim 6 61 76 61 "280"
dim 84 6 84 56 "200"
dim 66 3 76 3 "40"
:::

**Other applications:** air-conditioning ducts and transition pieces, chimneys and hoppers, sheet-metal enclosures for electronics and server racks, buckets, storage tanks, and packaging cartons. In CAD, **sheet-metal modules** (Solid Edge, SolidWorks) produce flat patterns (developments) automatically from 3D models, including bend allowances.

# Quick Revision

:::panel
- Section: imagine the solid cut by a plane; remove the part towards the observer; hatch the cut surface (thin lines at 45°).
- Traces: VT (in FV) and HT (in TV); cutting-plane line = chain thin, thick at ends.
- Apparent section: projection of the cut surface on HP/VP (foreshortened if the plane is inclined). True shape: auxiliary view parallel to the section plane.
- Prism: section parallel to base = base shape; inclined = polygon. Cylinder: inclined = ellipse.
- Cone: circle (⊥ axis), ellipse (cuts all generators), parabola (parallel to a generator), hyperbola (parallel to axis), triangle (through apex).
- Development: parallel-line method (prisms, cylinders: rectangle, length = perimeter or πD) and radial-line method (pyramids, cones: radius = true slant length).
- Cone sector angle θ = 360 r/L, L = √(r^{2} + h^{2}). Frustum: two arcs of radii L and l.
- Truncated solids: mark true lengths of edges/generators on the complete development.
- Funnels: frustum sector + cylinder rectangle. Trays: (l + 2h) × (b + 2h) blank with corner squares removed.
:::

# 3.4 Important Exam Questions

:::panel
1. What is a sectional view? Explain section planes, their traces and hatching conventions.
2. Distinguish between apparent section and true shape of a section.
3. Explain, with a sketch, the section of a square prism resting on HP cut by a plane perpendicular to VP and inclined to HP.
4. Explain the sections of a cone obtained by section planes in different positions (conic sections).
5. What is development of surfaces? Explain the parallel-line and radial-line methods with applications.
6. Draw the development of the lateral surface of a cylinder of diameter 40 mm and height 50 mm.
7. Draw the development of the lateral surface of a cone of base diameter 60 mm and height 40 mm.
8. Explain how the development of a frustum and of a truncated cone is obtained.
9. Develop the surface of a funnel with top diameter 60 mm, bottom diameter 20 mm and height 40 mm.
10. Develop an open rectangular tray 200 × 120 × 40 mm.
:::

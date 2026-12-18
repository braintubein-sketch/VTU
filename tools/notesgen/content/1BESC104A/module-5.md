---
code: 1BESC104A
subject: Building Science and Mechanics
scheme: VTU 2025 Scheme
module: 5
title: Centroid of Plane Areas
syllabus: Centroid of plane areas: introduction, locating the centroid of rectangle, triangle, circle, semicircle and quadrant of a circle using the method of integration, centroid of composite areas and simple built-up sections: numerical examples. (Text: Bansal, Beohar and Khan, Basic Civil Engineering and Engineering Mechanics; Kolhapure, Elements of Civil Engineering and Engineering Mechanics; Ref: Bhavikatti, Engineering Mechanics; Timoshenko and Young, Engineering Mechanics)
---

# 5.1 Introduction

Every body is made of a very large number of particles, each attracted towards the earth by its weight. These small weights form a system of **parallel forces**, and their resultant is the **weight of the body**. The point through which this resultant always passes is the **centre of gravity**.

- **Centre of gravity (CG):** the point through which the **whole weight** of a body acts, whatever the orientation of the body. Every three-dimensional body with weight has a CG.
- **Centre of mass:** the point at which the **whole mass** of the body may be considered to be concentrated. In a uniform gravitational field it coincides with the CG.
- **Centroid:** the **geometric centre of a plane area** (or a line or a volume). A plane area has no mass or weight, so the word centroid is used; for a thin uniform plate (lamina) the centroid of its area coincides with its centre of gravity.

**Why centroids matter in engineering:**

- The **neutral axis** of a beam in bending passes through the **centroid** of its cross-section; bending stresses and the **moment of inertia** (studied next) are calculated about it.
- An axial load must act at the **centroid** of a column section to cause uniform compression; an off-centre load causes bending as well.
- The resultant of a distributed load acts at the centroid of the load diagram (Module 4: UDL at the middle, triangular load at one-third).
- Stability of dams, retaining walls and floating bodies depends on the position of their centre of gravity.

| Centre of gravity | Centroid |
|---|---|
| Point through which the weight of a body acts | Geometric centre of a line, area or volume |
| Applies to bodies having mass (weight) | Applies to geometric figures (no mass) |
| Depends on the distribution of mass (density) | Depends only on the shape |
| For a body of uniform density it coincides with the centroid of its volume | For a uniform thin plate it coincides with the CG of the plate |
| Used in stability, balancing and dynamics | Used in section properties of beams and columns |

## 5.1.1 Axis of reference and axis of symmetry

The position of the centroid is described by its coordinates **(x̄, ȳ)** measured from chosen **reference axes** (usually the left edge as the y-axis and the bottom edge as the x-axis).

An **axis of symmetry** divides an area into two mirror-image halves. **The centroid always lies on every axis of symmetry**, because for every element on one side there is an equal element on the other side at the same distance with an opposite sign. So:

- If an area has **two axes of symmetry**, the centroid is at their **intersection** (rectangle, circle, I-section with equal flanges).
- If it has **one axis of symmetry**, only the position along that axis needs to be calculated (T-section, channel, semicircle).

# 5.2 First Moment of Area and the Centroid

The **first moment of an area** about an axis is the product of the area and the perpendicular distance of its centroid from that axis. Dividing the area A into small elements dA located at (x, y), and applying **Varignon's principle** (the moment of the whole equals the sum of the moments of the parts):

**x̄ = ∫x dA / A**   and   **ȳ = ∫y dA / A**

where A = ∫dA. For an area made of a finite number of simple parts A_{1}, A_{2}, ... with centroids (x_{1}, y_{1}), (x_{2}, y_{2}), ...:

**x̄ = Σ A_{i} x_{i} / Σ A_{i}**   and   **ȳ = Σ A_{i} y_{i} / Σ A_{i}**

The first moment of an area about any axis **through its centroid is zero**. This is why the moment of a symmetrical area about its axis of symmetry is zero.

# 5.3 Centroids of Standard Areas by Integration

The method of integration: (1) choose axes; (2) choose a convenient **elemental area** dA (a thin strip parallel to an axis, or a thin sector for circular shapes) whose centroid is known; (3) express dA and the distance of its centroid in terms of one variable; (4) integrate over the whole area.

## 5.3.1 Rectangle

Consider a rectangle of width b and depth d with its lower-left corner at the origin. Take a horizontal strip of thickness dy at a height y: its area is **dA = b dy** and its centroid is at height y.

ȳ = ∫_{0}^{d} y (b dy) / (bd) = (b d^{2}/2)/(bd) = **d/2**

Similarly, with a vertical strip, x̄ = **b/2**. The centroid of a rectangle is at the **intersection of its diagonals** (as expected from its two axes of symmetry).

## 5.3.2 Triangle

Consider a triangle of base b (on the x-axis) and height h. Take a strip parallel to the base, of thickness dy, at height y above the base. By similar triangles its length is **b(h − y)/h**, so

dA = (b/h)(h − y) dy,   A = ∫_{0}^{h} (b/h)(h − y) dy = bh/2

∫y dA = (b/h) ∫_{0}^{h} (hy − y^{2}) dy = (b/h)(h^{3}/2 − h^{3}/3) = (b/h)(h^{3}/6) = bh^{2}/6

ȳ = (bh^{2}/6)/(bh/2) = **h/3** from the base (2h/3 from the apex).

The same holds when any side is taken as the base, so the centroid is the point where the **medians** meet. For a right-angled triangle with the right angle at the origin, x̄ = b/3 and ȳ = h/3.

:::fig Strip used to locate the centroid of a triangle
type: draw
size: 120 72
poly 10 5 90 5 40 65 thick fill=cream
poly 22.5 30 69.17 30 65.83 34 24.5 34 thin fill=blue
dim 98 5 98 65 "h"
dim 10 0.5 90 0.5 "b"
line 0 5 10 5 thin
dim 4 5 4 30 "y"
text 72 31 "dy" size=6.2
text 45.5 37 "length = b(h − y)/h" center size=6
dot 46.67 25
text 49 22 "G (h/3 above base)" size=6
:::

## 5.3.3 Circle

A circle has **infinitely many axes of symmetry** (every diameter), all passing through its centre. Hence the centroid of a circle is at its **centre**.

## 5.3.4 Semicircle

Take the semicircle of radius r with its diameter on the x-axis and centre at the origin. By symmetry, **x̄ = 0** (on the vertical radius). To find ȳ, take an elemental **sector** of angle dθ at an angle θ from the x-axis. It is a thin triangle of area **dA = ½ r^{2} dθ**, and its centroid lies at 2r/3 from the centre (two-thirds of its height), so its distance from the diameter is **y = (2r/3) sin θ**.

∫y dA = ∫_{0}^{π} (2r/3) sin θ × ½ r^{2} dθ = (r^{3}/3) ∫_{0}^{π} sin θ dθ = (r^{3}/3)[−cos θ]_{0}^{π} = (r^{3}/3)(2) = 2r^{3}/3

A = πr^{2}/2,  so  **ȳ = (2r^{3}/3)/(πr^{2}/2) = 4r/3π** (= 0.4244 r) from the diameter.

**Check with horizontal strips:** a strip at height y has length 2√(r^{2} − y^{2}), so ∫y dA = ∫_{0}^{r} 2y√(r^{2} − y^{2}) dy = (2/3) r^{3}, the same result.

## 5.3.5 Quadrant of a circle

For a quadrant of radius r with its two straight edges along the x and y axes, integrate the same sector from θ = 0 to π/2:

∫y dA = (r^{3}/3) ∫_{0}^{π/2} sin θ dθ = r^{3}/3,   A = πr^{2}/4

**ȳ = (r^{3}/3)/(πr^{2}/4) = 4r/3π**, and by symmetry about the 45° line, **x̄ = 4r/3π**.

:::fig Centroids of standard areas (G marks the centroid)
type: draw
size: 195 58
poly 5 12 45 12 45 42 5 42 thick fill=blue
dot 25 27
text 27 28.5 "G" bold size=6.4
text 25 4 "Rectangle (b/2, d/2)" center size=6
poly 55 12 95 12 70 47 thick fill=cream
dot 73.33 23.67
text 75.5 25 "G" bold size=6.4
dim 99 12 99 23.67 "h/3"
text 75 4 "Triangle: h/3 from base" center size=6
arc 132 12 22 0 180 thick
line 110 12 154 12 thick
dot 132 21.34
text 134 22.5 "G" bold size=6.4
dim 158 12 158 21.34 "4r/3π"
text 132 4 "Semicircle: 4r/3π" center size=6
arc 168 12 22 0 90 thick
line 168 12 190 12 thick
line 168 12 168 34 thick
dot 177.34 21.34
text 179.5 22.5 "G" bold size=6.4
text 180 4 "Quadrant: 4r/3π, 4r/3π" center size=6
:::

## 5.3.6 Table of standard results

| Shape | Area | x̄ | ȳ |
|---|---|---|---|
| Rectangle (b × d), origin at a corner | bd | b/2 | d/2 |
| Triangle (base b, height h), from the base | bh/2 | (from the vertices) | h/3 |
| Right triangle, right angle at origin | bh/2 | b/3 | h/3 |
| Circle (radius r), origin at centre | πr^{2} | 0 | 0 |
| Semicircle, origin at centre of diameter | πr^{2}/2 | 0 | 4r/3π |
| Quadrant, origin at centre | πr^{2}/4 | 4r/3π | 4r/3π |

Useful value: 4/(3π) = 0.4244, so 4r/3π = 0.4244 r.

:::note Example 1 (quadrant)
Find the centroid of a quadrant of radius 30 mm from its straight edges.
x̄ = ȳ = 4r/3π = 4 × 30/(3π) = **12.73 mm** from each straight edge.
:::

# 5.4 Centroid of Composite Areas

A **composite area** is made of simple shapes (rectangles, triangles, circles, semicircles, quadrants). Its centroid is found from

**x̄ = Σ A x / Σ A,   ȳ = Σ A y / Σ A**

**Procedure:**

1. Choose **reference axes**: usually the extreme left edge (y-axis) and the bottom edge (x-axis), so that all distances are positive. Use symmetry wherever possible.
2. Divide the figure into simple parts. A **hole or cut-out is treated as a negative area** (subtract its area and its moment).
3. For each part, find the **area A** and the coordinates **(x, y)** of its own centroid from the reference axes.
4. Tabulate A, x, y, A x and A y; add the columns.
5. x̄ = ΣAx/ΣA and ȳ = ΣAy/ΣA. **Check** that the centroid lies within a sensible position (towards the larger or heavier part).

:::note Example 2 (T-section)
Find the centroid of a T-section with a flange 100 mm × 20 mm and a web 20 mm × 100 mm (overall depth 120 mm).
The section is symmetrical about the vertical axis, so x̄ = **50 mm** from the left edge of the flange. Take the bottom of the web as the reference.

| Part | A (mm²) | y (mm) | A y (mm³) |
|---|---|---|---|
| Web 20 × 100 | 2000 | 50 | 100 000 |
| Flange 100 × 20 | 2000 | 100 + 10 = 110 | 220 000 |
| **Total** | **4000** | | **320 000** |

ȳ = 320 000/4000 = **80 mm** from the bottom of the web (40 mm below the top of the flange).
:::

:::note Example 3 (unequal angle, L-section)
Find the centroid of an L-section (angle) 100 mm × 80 mm × 10 mm, with the 100 mm leg vertical and the 80 mm leg horizontal.
Take the outer faces as the axes (left edge as y-axis, bottom edge as x-axis). Split it into a vertical rectangle 10 × 100 and the remaining horizontal rectangle (80 − 10) × 10 = 70 × 10.

| Part | A (mm²) | x (mm) | y (mm) | A x (mm³) | A y (mm³) |
|---|---|---|---|---|---|
| Vertical leg 10 × 100 | 1000 | 5 | 50 | 5000 | 50 000 |
| Horizontal leg 70 × 10 | 700 | 10 + 35 = 45 | 5 | 31 500 | 3500 |
| **Total** | **1700** | | | **36 500** | **53 500** |

x̄ = 36 500/1700 = **21.47 mm**;  ȳ = 53 500/1700 = **31.47 mm**.
:::

:::note Example 4 (unsymmetrical I-section)
An I-section has a top flange 100 × 20 mm, a web 20 × 150 mm and a bottom flange 150 × 20 mm (overall depth 190 mm), the flanges and web being symmetrical about the vertical axis. Find its centroid.
By symmetry, x̄ = 75 mm from the left edge of the bottom flange. Take the bottom edge as the reference.

| Part | A (mm²) | y (mm) | A y (mm³) |
|---|---|---|---|
| Bottom flange 150 × 20 | 3000 | 10 | 30 000 |
| Web 20 × 150 | 3000 | 20 + 75 = 95 | 285 000 |
| Top flange 100 × 20 | 2000 | 20 + 150 + 10 = 180 | 360 000 |
| **Total** | **8000** | | **675 000** |

ȳ = 675 000/8000 = **84.38 mm** from the bottom (below the mid-depth of 95 mm, because the bottom flange is bigger).
:::

:::note Example 5 (channel section)
Find the centroid of a channel section with flanges 100 mm wide, overall depth 200 mm and thickness 10 mm throughout.
The channel is symmetrical about its horizontal axis, so ȳ = **100 mm**. Take the back of the web as the y-axis.

| Part | A (mm²) | x (mm) | A x (mm³) |
|---|---|---|---|
| Web 10 × 200 | 2000 | 5 | 10 000 |
| Top flange 90 × 10 | 900 | 10 + 45 = 55 | 49 500 |
| Bottom flange 90 × 10 | 900 | 55 | 49 500 |
| **Total** | **3800** | | **109 000** |

x̄ = 109 000/3800 = **28.68 mm** from the back of the web.
:::

:::fig Built-up sections of Examples 2 to 5 with their centroids (scaled)
type: draw
size: 185 66
poly 21 9 29 9 29 49 21 49 thick fill=blue
poly 5 49 45 49 45 57 5 57 thick fill=blue
dot 25 41
text 27 42 "G" bold size=6.2
text 25 2 "T-section" center bold size=6
poly 55 9 59 9 59 49 55 49 thick fill=cream
poly 59 9 87 9 87 13 59 13 thick fill=cream
dot 63.59 21.59
text 65.5 22.5 "G" bold size=6.2
text 70 2 "L-section" center bold size=6
poly 101.25 9 138.75 9 138.75 14 101.25 14 thick fill=green
poly 117.5 14 122.5 14 122.5 51.5 117.5 51.5 thick fill=green
poly 107.5 51.5 132.5 51.5 132.5 56.5 107.5 56.5 thick fill=green
dot 120 30.09
text 124 31 "G" bold size=6.2
text 120 2 "I-section" center bold size=6
poly 150 9 152.5 9 152.5 59 150 59 thick fill=lav
poly 152.5 9 175 9 175 11.5 152.5 11.5 thick fill=lav
poly 152.5 56.5 175 56.5 175 59 152.5 59 thick fill=lav
dot 157.17 34
text 159 35 "G" bold size=6.2
text 162.5 2 "Channel" center bold size=6
:::

:::note Example 6 (plate with a circular hole)
A rectangular plate 200 mm × 150 mm has a circular hole of 50 mm diameter whose centre is 150 mm from the left edge and 75 mm from the bottom. Find the centroid of the remaining plate.
The plate and the hole are both symmetrical about the horizontal line y = 75 mm, so ȳ = **75 mm**.
Area of hole = π × 25^{2} = 1963.50 mm² (negative).

| Part | A (mm²) | x (mm) | A x (mm³) |
|---|---|---|---|
| Plate 200 × 150 | 30 000 | 100 | 3 000 000 |
| Hole (minus) | −1963.50 | 150 | −294 525 |
| **Total** | **28 036.50** | | **2 705 475** |

x̄ = 2 705 475/28 036.5 = **96.50 mm** from the left edge (the centroid moves away from the hole).
:::

:::note Example 7 (semicircular cut-out)
From a rectangle 120 mm wide and 80 mm high, a semicircle of radius 40 mm is cut out, its diameter lying along the top edge with its centre at the middle of that edge. Find the centroid of the remaining area.
By symmetry, x̄ = **60 mm**.
Semicircle: A = π × 40^{2}/2 = 2513.27 mm²; its centroid is 4r/3π = 16.98 mm **below** the top edge, so y = 80 − 16.98 = 63.02 mm from the bottom.

| Part | A (mm²) | y (mm) | A y (mm³) |
|---|---|---|---|
| Rectangle 120 × 80 | 9600 | 40 | 384 000 |
| Semicircle (minus) | −2513.27 | 63.02 | −158 396 |
| **Total** | **7086.73** | | **225 604** |

ȳ = 225 604/7086.73 = **31.83 mm** from the bottom.
:::

:::note Example 8 (quadrant removed from a square)
A square plate of side 100 mm has a quadrant of radius 50 mm cut out at its top-right corner (the centre of the quadrant is at that corner). Find the centroid of the remaining plate.
Take the bottom-left corner as the origin. The figure is symmetrical about the diagonal through this corner, so x̄ = ȳ.
Quadrant: A = π × 50^{2}/4 = 1963.50 mm²; its centroid is 4r/3π = 21.22 mm from each straight edge, measured into the plate: x = y = 100 − 21.22 = 78.78 mm.

| Part | A (mm²) | x (mm) | A x (mm³) |
|---|---|---|---|
| Square 100 × 100 | 10 000 | 50 | 500 000 |
| Quadrant (minus) | −1963.50 | 78.78 | −154 683 |
| **Total** | **8036.50** | | **345 317** |

x̄ = ȳ = 345 317/8036.5 = **42.97 mm** from the left and bottom edges.
:::

:::note Example 9 (rectangle, triangle and semicircle)
A lamina consists of a rectangle 60 mm wide and 40 mm high (lower-left corner at the origin), an isosceles triangle of base 60 mm and height 30 mm standing on its top edge, and a semicircle of radius 20 mm attached to its left edge (the diameter along the left edge, the curve bulging to the left). Find its centroid.
Semicircle: A = π × 20^{2}/2 = 628.32 mm²; its centroid is 4r/3π = 8.49 mm to the **left** of the y-axis, so x = −8.49 mm, y = 20 mm.

| Part | A (mm²) | x (mm) | y (mm) | A x (mm³) | A y (mm³) |
|---|---|---|---|---|---|
| Rectangle 60 × 40 | 2400 | 30 | 20 | 72 000 | 48 000 |
| Triangle (60 × 30) | 900 | 30 | 40 + 10 = 50 | 27 000 | 45 000 |
| Semicircle | 628.32 | −8.49 | 20 | −5333 | 12 566 |
| **Total** | **3928.32** | | | **93 667** | **105 566** |

x̄ = 93 667/3928.32 = **23.84 mm**;  ȳ = 105 566/3928.32 = **26.87 mm**.
:::

## 5.4.1 More built-up sections and cut-outs

**Built-up sections** are made by joining standard rolled sections and plates (by welding or bolting) to get a stronger member: a girder with **cover plates** on its flanges, two **angles back to back** in a roof truss, two channels laced together as a column. Their centroid is found exactly like any composite area, using the area and centroid of each standard section (taken from steel tables, or computed from its rectangles).

:::note Example 10 (I-section girder with a cover plate)
An I-section has flanges 100 mm × 10 mm and a web 10 mm × 180 mm (overall depth 200 mm). A cover plate 150 mm × 12 mm is welded on top of the upper flange. Find the centroid of the built-up section.
By symmetry about the vertical axis, x̄ lies on the centre line of the web. Take the bottom of the I-section as the reference.
I-section alone: A = 2 × 100 × 10 + 10 × 180 = 3800 mm², centroid at mid-depth, y = 100 mm (it is symmetrical).
Cover plate: A = 150 × 12 = 1800 mm², y = 200 + 6 = 206 mm.

| Part | A (mm²) | y (mm) | A y (mm³) |
|---|---|---|---|
| I-section | 3800 | 100 | 380 000 |
| Cover plate 150 × 12 | 1800 | 206 | 370 800 |
| **Total** | **5600** | | **750 800** |

ȳ = 750 800/5600 = **134.07 mm** from the bottom: the cover plate pulls the centroid upwards by 34 mm.
:::

:::note Example 11 (two angles back to back)
Two angles 100 × 80 × 10 mm (each as in Example 3) are placed back to back with their 100 mm legs vertical and touching, and their 80 mm legs horizontal at the bottom, forming an inverted-T shape. Find the centroid.
The pair is symmetrical about the vertical plane of contact, so x̄ lies on the line where the angles touch.
Each angle has its centroid 31.47 mm above the bottom (Example 3). Both have the same height of centroid, so ȳ = (1700 × 31.47 + 1700 × 31.47)/(1700 + 1700) = **31.47 mm** from the bottom.
(Whenever all parts have their centroids at the same height, the combined centroid is at that height.)
:::

:::note Example 12 (triangle cut from a rectangle)
From a rectangular plate 80 mm wide and 60 mm high (lower-left corner at the origin), a right-angled triangle is cut off at the top-right corner. The triangle has its vertices at (50, 60), (80, 60) and (80, 30). Find the centroid of the remaining plate.
Triangle: A = ½ × 30 × 30 = 450 mm²; its centroid is at the average of its vertices: x = (50 + 80 + 80)/3 = 70 mm, y = (60 + 60 + 30)/3 = 50 mm.

| Part | A (mm²) | x (mm) | y (mm) | A x (mm³) | A y (mm³) |
|---|---|---|---|---|---|
| Rectangle 80 × 60 | 4800 | 40 | 30 | 192 000 | 144 000 |
| Triangle (minus) | −450 | 70 | 50 | −31 500 | −22 500 |
| **Total** | **4350** | | | **160 500** | **121 500** |

x̄ = 160 500/4350 = **36.90 mm**;  ȳ = 121 500/4350 = **27.93 mm**.
:::

:::note Example 13 (disc with an off-centre hole)
A circular disc of radius 100 mm has a circular hole of radius 40 mm whose centre is 50 mm to the right of the centre of the disc. Find the centroid of the remaining disc.
Take the centre of the disc as the origin; the line through both centres is an axis of symmetry, so ȳ = 0.
x̄ = (π × 100^{2} × 0 − π × 40^{2} × 50)/(π × 100^{2} − π × 40^{2}) = −(1600 × 50)/(10 000 − 1600) = −80 000/8400 = **−9.52 mm**
The centroid is 9.52 mm to the **left** of the centre, on the side away from the hole. (π cancels because every area here contains it.)
:::

:::note Example 14 (trapezium: a general result)
Show that the centroid of a trapezium with parallel sides a (bottom) and b (top) and height h is at ȳ = h(a + 2b)/(3(a + b)) above the bottom, and find it for a = 60 mm, b = 30 mm, h = 40 mm.
Split the trapezium by a diagonal into two triangles: one with base a on the bottom (centroid h/3 above the bottom) and one with base b on the top (centroid 2h/3 above the bottom). Their areas are ah/2 and bh/2.
ȳ = [(ah/2)(h/3) + (bh/2)(2h/3)]/[(a + b)h/2] = h(a + 2b)/(3(a + b)).
For a = 60, b = 30, h = 40: ȳ = 40 × (60 + 60)/(3 × 90) = **17.78 mm**. (For a rectangle, a = b and ȳ = h/2; for a triangle, b = 0 and ȳ = h/3, as expected.)
:::

:::fig Plates with cut-outs: Examples 7, 8 and 12 (scaled)
type: draw
size: 190 60
poly 5 8 65 8 65 48 55.00 48.00 54.32 42.82 52.32 38.00 49.14 33.86 45.00 30.68 40.18 28.68 35.00 28.00 29.82 28.68 25.00 30.68 20.86 33.86 17.68 38.00 15.68 42.82 15.00 48.00 5 48 thick fill=blue
dot 35 23.92
text 37 25 "G" bold size=6.2
text 35 2 "Semicircle cut (Ex. 7)" center size=6
poly 80 8 125 8 125.00 30.50 121.09 30.84 117.30 31.86 113.75 33.51 110.54 35.76 107.76 38.54 105.51 41.75 103.86 45.30 102.84 49.09 102.50 53.00 80 53 thick fill=cream
dot 99.34 27.34
text 101.5 28.5 "G" bold size=6.2
text 102.5 2 "Quadrant cut (Ex. 8)" center size=6
poly 140 8 188 8 188 26 170 44 140 44 thick fill=green
dot 162.14 24.76
text 164 26 "G" bold size=6.2
text 164 2 "Triangle cut (Ex. 12)" center size=6
:::

## 5.4.2 Practice problems (with answers)

:::panel
1. Find the centroid of an inverted T-section: flange 120 × 20 mm at the bottom, web 20 × 80 mm above it. Answer: ȳ = 30 mm from the bottom.
2. A trapezium has parallel sides 60 mm (bottom) and 30 mm (top) and height 40 mm. Find ȳ from the bottom. Answer: 17.78 mm (use ȳ = h(a + 2b)/3(a + b) or split into a rectangle and a triangle).
3. A semicircle of radius 60 mm sits with its diameter on the top edge of a rectangle 120 mm wide and 50 mm high. Find ȳ from the bottom. Answer: 49.49 mm.
4. Find the centroid of a right-angled triangle with base 90 mm and height 60 mm from its two perpendicular sides. Answer: x̄ = 30 mm, ȳ = 20 mm.
5. Find the centroid of a quadrant of radius 60 mm. Answer: 25.46 mm from each straight edge.
:::

# Quick Revision

:::panel
- Centre of gravity: point through which the whole weight acts; centroid: geometric centre of an area (coincides with the CG of a uniform lamina).
- The centroid lies on every axis of symmetry; two axes of symmetry fix it at their intersection.
- x̄ = ∫x dA/A, ȳ = ∫y dA/A (from Varignon's principle); for composites x̄ = ΣAx/ΣA, ȳ = ΣAy/ΣA; holes are negative areas.
- Rectangle: (b/2, d/2). Triangle: h/3 from the base (strip length b(h − y)/h; ∫y dA = bh^{2}/6). Circle: centre.
- Semicircle: 4r/3π = 0.4244r from the diameter (sector element dA = ½r^{2}dθ, centroid at (2r/3) sin θ). Quadrant: 4r/3π from both straight edges.
- Areas: rectangle bd; triangle bh/2; circle πr^{2}; semicircle πr^{2}/2; quadrant πr^{2}/4.
- Procedure: choose axes, divide into parts, tabulate A, x, y, Ax, Ay; check that the centroid lies towards the larger part.
- Results: T (100 × 20 + 20 × 100): 80 mm from the bottom; L 100 × 80 × 10: (21.47, 31.47) mm; channel 100 × 200 × 10: 28.68 mm from the web back.
:::

# 5.5 Important Exam Questions

:::panel
1. Define centre of gravity, centre of mass and centroid. Distinguish between centre of gravity and centroid.
2. What is an axis of symmetry? Explain its use in locating the centroid.
3. Locate the centroid of a rectangle by the method of integration.
4. Locate the centroid of a triangle by the method of integration.
5. Derive the position of the centroid of a semicircle by the method of integration.
6. Derive the position of the centroid of a quadrant of a circle by the method of integration.
7. Explain the procedure to find the centroid of a composite area.
8. Numerical: centroid of T, L, I and channel sections; plates with holes or cut-outs; laminae made of rectangles, triangles, semicircles and quadrants.
:::

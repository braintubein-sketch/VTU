---
code: BCV401
subject: Analysis of Structures
scheme: VTU 2022 Scheme
module: 3
title: Arches and Cable Structures
syllabus: Three-hinged parabolic arches with supports at the same and different levels. Determination of normal thrust, radial shear and bending moment. Analysis of cables under point loads and UDL. Length of cables for supports at the same and at different levels. Stiffening trusses for suspension cables. (Texts: C. S. Reddy, Basic Structural Analysis; R. C. Hibbeler, Structural Analysis)
---

# 3.1 Arches

An **arch** is a curved structure whose ends cannot spread. The supports give a **horizontal thrust** H, which reduces the bending moment, so the arch mainly carries compression. Arches are suitable for long spans.

:::fig Three-hinged arch: reactions and the forces at a section X
type: draw
size: 460 151.7
pline 110 47.7 116 54.1 122 60.2 128 66 134 71.5 140 76.6 146 81.4 152 85.8 158 89.9 164 93.7 170 97.2 176 100.3 182 103.1 188 105.6 194 107.8 200 109.6 206 111.1 212 112.2 218 113 224 113.5 230 113.7 236 113.5 242 113 248 112.2 254 111.1 260 109.6 266 107.8 272 105.6 278 103.1 284 100.3 290 97.2 296 93.7 302 89.9 308 85.8 314 81.4 320 76.6 326 71.5 332 66 338 60.2 344 54.1 350 47.7 navy
poly 110 46.2 104 37.2 116 37.2 thin fill=cream
poly 350 46.2 344 37.2 356 37.2 thin fill=cream
circle 230 113.7 2.4 fill=white
circle 110 47.7 2.4 fill=white
circle 350 47.7 2.4 fill=white
poly 110 124.7 350 124.7 350 135.7 110 135.7 thin fill=blue
arrow 110 135.7 110 124.7 thin
arrow 124.1 135.7 124.1 124.7 thin
arrow 138.2 135.7 138.2 124.7 thin
arrow 152.4 135.7 152.4 124.7 thin
arrow 166.5 135.7 166.5 124.7 thin
arrow 180.6 135.7 180.6 124.7 thin
arrow 194.7 135.7 194.7 124.7 thin
arrow 208.8 135.7 208.8 124.7 thin
arrow 222.9 135.7 222.9 124.7 thin
arrow 237.1 135.7 237.1 124.7 thin
arrow 251.2 135.7 251.2 124.7 thin
arrow 265.3 135.7 265.3 124.7 thin
arrow 279.4 135.7 279.4 124.7 thin
arrow 293.5 135.7 293.5 124.7 thin
arrow 307.6 135.7 307.6 124.7 thin
arrow 321.8 135.7 321.8 124.7 thin
arrow 335.9 135.7 335.9 124.7 thin
arrow 350 135.7 350 124.7 thin
text 230 139.7 "w per unit length" center size=7.2
arrow 79 47.7 101 47.7 red
text 73 45.1 "H" center bold size=7.4
arrow 381 47.7 359 47.7 red
text 387 45.1 "H" center bold size=7.4
arrow 110 15.7 110 34.7 red
arrow 350 15.7 350 34.7 red
text 122 19.1 "VA" center bold size=7.4
text 338 19.1 "VB" center bold size=7.4
text 230 101.1 "C" center bold size=7.4
text 122 47.1 "A" center bold size=7.4
text 338 47.1 "B" center bold size=7.4
dot 158 89.9
line 158 47.7 158 89.9 hidden
line 110 47.7 350 47.7 cons
text 164 63.1 "y" center bold size=7.4
text 136 51.1 "x" center bold size=7.4
text 150 91.3 "X" center bold size=7.4
line 230 47.7 230 99.7 hidden
text 236 67.1 "h" center bold size=7.4
dim 110 7 350 7 "L"
:::

:::fig Types of arches by the number of hinges
type: draw
size: 460 84.8
pline 24 35.6 27.6 40.9 31.2 45.8 34.8 50.3 38.4 54.5 42 58.3 45.6 61.7 49.2 64.8 52.8 67.5 56.4 69.9 60 71.9 63.6 73.5 67.2 74.8 70.8 75.7 74.4 76.2 78 76.4 81.6 76.2 85.2 75.7 88.8 74.8 92.4 73.5 96 71.9 99.6 69.9 103.2 67.5 106.8 64.8 110.4 61.7 114 58.3 117.6 54.5 121.2 50.3 124.8 45.8 128.4 40.9 132 35.6 navy
poly 24 34.1 18 25.1 30 25.1 thin fill=cream
poly 132 34.1 126 25.1 138 25.1 thin fill=cream
circle 24 35.6 2.4 fill=white
circle 132 35.6 2.4 fill=white
circle 78 76.4 2.4 fill=white
text 78 7 "Three-hinged: SI = 0" center bold size=7.2
pline 176 35.6 179.6 40.9 183.2 45.8 186.8 50.3 190.4 54.5 194 58.3 197.6 61.7 201.2 64.8 204.8 67.5 208.4 69.9 212 71.9 215.6 73.5 219.2 74.8 222.8 75.7 226.4 76.2 230 76.4 233.6 76.2 237.2 75.7 240.8 74.8 244.4 73.5 248 71.9 251.6 69.9 255.2 67.5 258.8 64.8 262.4 61.7 266 58.3 269.6 54.5 273.2 50.3 276.8 45.8 280.4 40.9 284 35.6 navy
poly 176 34.1 170 25.1 182 25.1 thin fill=cream
poly 284 34.1 278 25.1 290 25.1 thin fill=cream
circle 176 35.6 2.4 fill=white
circle 284 35.6 2.4 fill=white
text 230 7 "Two-hinged: SI = 1" center bold size=7.2
pline 328 35.6 331.6 40.9 335.2 45.8 338.8 50.3 342.4 54.5 346 58.3 349.6 61.7 353.2 64.8 356.8 67.5 360.4 69.9 364 71.9 367.6 73.5 371.2 74.8 374.8 75.7 378.4 76.2 382 76.4 385.6 76.2 389.2 75.7 392.8 74.8 396.4 73.5 400 71.9 403.6 69.9 407.2 67.5 410.8 64.8 414.4 61.7 418 58.3 421.6 54.5 425.2 50.3 428.8 45.8 432.4 40.9 436 35.6 navy
line 316 35.6 340 35.6
hatch 316 35.6 316 28.6 340 28.6 340 35.6
line 424 35.6 448 35.6
hatch 424 35.6 424 28.6 448 28.6 448 35.6
text 382 7 "Fixed: SI = 3" center bold size=7.2
:::

| Type of arch | Static indeterminacy | Effect of settlement and temperature |
|---|---|---|
| Three-hinged | 0 | No stress is caused |
| Two-hinged | 1 | Stress is caused |
| Fixed (hingeless) | 3 | Largest stress |

**Why an arch is better than a beam for a long span:** the thrust H gives a moment Hy opposite to the beam moment. The bending moment left in the arch is small, so a lighter section can be used. The supports must be strong enough to take the thrust.

# 3.2 Three-Hinged Parabolic Arch

## 3.2.1 Reactions, normal thrust, radial shear and bending moment

**Reactions**

A three-hinged arch has hinges at both supports and at the crown. There are four unknown reactions. The three equations of equilibrium and the condition **M_{C} = 0** at the crown hinge give all of them, so it is statically determinate.

- V_{A} and V_{B} are found by moments about the supports, as in a simply supported beam.
- H is found from the moment at C of the loads on one side: **H = M⁰_{C}/h**, where M⁰_{C} is the moment at C in a simply supported beam of the same span.

**Forces at a section X (x, y)**

- **Bending moment** M_{x} = M⁰_{x} − Hy (beam moment minus the thrust moment)
- V = net vertical force on the left of the section
- Slope of the axis tan θ = dy/dx
- **Normal thrust N = V sin θ + H cos θ**
- **Radial shear S = V cos θ − H sin θ**

For a parabolic arch **y = 4hx(L − x)/L²** and **tan θ = 4h(L − 2x)/L²**.

**Parabolic arch with a UDL over the whole span**

V_{A} = V_{B} = wL/2

H = (wL/2 × L/2 − wL²/8)/h = **wL²/(8h)**

M_{x} = (wL/2)x − wx²/2 − Hy

= wx(L − x)/2 − [wL²/(8h)][4hx(L − x)/L²]

= wx(L − x)/2 − wx(L − x)/2 = **0**

The bending moment is zero at every section. So the parabola is the **funicular shape** for a UDL. The radial shear is also zero:

V = w(L − 2x)/2 and H tan θ = [wL²/(8h)] × 4h(L − 2x)/L² = w(L − 2x)/2 = V

So S = cos θ (V − H tan θ) = 0. The arch carries only normal thrust, N = √(V² + H²).

**Steps for a problem**

1. Find V_{A} and V_{B} by taking moments about the supports.
2. Put the moment at the crown equal to zero for one half to get H.
3. Write y and tan θ for the section.
4. Find V at the section, then N, S and M.

:::note Example 1 (UDL on the whole span)
**Question.** A three-hinged parabolic arch has a span of 30 m and a rise of 6 m. It carries a UDL of 24 kN/m over the whole span. Find the reactions, and the moment, normal thrust and radial shear at 7.5 m from the left support.

**Solution.** V_{A} = V_{B} = 24 × 30/2 = **360 kN**; H = wL²/(8h) = 24 × 900/48 = **450 kN**

At x = 7.5 m: y = 4 × 6 × 7.5 × 22.5/900 = 4.5 m; tan θ = 4 × 6 × 15/900 = 0.4; sin θ = 0.3714; cos θ = 0.9285

M = 360 × 7.5 − 24 × 7.5²/2 − 450 × 4.5 = 2700 − 675 − 2025 = **0**

V = 360 − 24 × 7.5 = 180 kN

N = 180 × 0.3714 + 450 × 0.9285 = **484.7 kN**

S = 180 × 0.9285 − 450 × 0.3714 = **0**

The arch carries only normal thrust, as shown in the theory.
:::

## 3.2.2 Supports at the same level

### Example 2: Arch with a point load

**Question.** A three-hinged parabolic arch has a span of 20 m and a central rise of 4 m. It carries a point load of 60 kN at 5 m from the left support. Find the reactions, and the normal thrust and radial shear just to the left and right of the load. Draw the bending moment diagram.

**Solution.**

:::fig Arch with a point load, reactions in kN and the BMD
type: draw
size: 460 201.3
line 80 113.3 80 27.3 cons
line 155 158.3 155 27.3 cons
line 230 173.3 230 27.3 cons
line 380 113.3 380 27.3 cons
poly 80.0 27.3 83.8 28.5 87.5 29.7 91.2 31 95.0 32.3 98.8 33.7 102.5 35.2 106.2 36.7 110.0 38.2 113.8 39.8 117.5 41.5 121.2 43.2 125.0 45 128.8 46.9 132.5 48.8 136.2 50.7 140.0 52.7 143.8 54.8 147.5 56.9 151.2 59.1 155.0 61.3 158.8 59.1 162.5 56.9 166.2 54.8 170.0 52.7 173.8 50.7 177.5 48.8 181.2 46.9 185.0 45 188.8 43.2 192.5 41.5 196.2 39.8 200.0 38.2 203.8 36.7 207.5 35.2 211.2 33.7 215.0 32.3 218.8 31 222.5 29.7 226.2 28.5 230.0 27.3 233.8 26.2 237.5 25.2 241.2 24.2 245.0 23.3 248.8 22.4 252.5 21.6 256.2 20.8 260.0 20.1 263.8 19.4 267.5 18.8 271.2 18.3 275.0 17.8 278.8 17.4 282.5 17 286.2 16.7 290.0 16.5 293.8 16.3 297.5 16.1 301.2 16 305.0 16 308.8 16 312.5 16.1 316.2 16.3 320.0 16.5 323.8 16.7 327.5 17 331.2 17.4 335.0 17.8 338.8 18.3 342.5 18.8 346.2 19.4 350.0 20.1 353.8 20.8 357.5 21.6 361.2 22.4 365.0 23.3 368.8 24.2 372.5 25.2 376.2 26.2 380.0 27.3 navy fill=pink
line 74 27.3 386 27.3 thin
text 8 29.3 "BMD" left bold navy size=7.6
text 8 20.3 "(kN·m)" left size=6.4
text 155 64.3 "112.5" center size=7
text 305 7 "37.5" center size=7
pline 80 113.3 83.8 116.3 87.5 119.2 91.2 122 95 124.7 98.8 127.4 102.5 130 106.2 132.5 110 134.9 113.8 137.3 117.5 139.6 121.2 141.8 125 143.9 128.8 146 132.5 148 136.2 149.9 140 151.7 143.8 153.5 147.5 155.2 151.2 156.8 155 158.3 158.8 159.8 162.5 161.2 166.2 162.5 170 163.7 173.8 164.9 177.5 166 181.2 167 185 167.9 188.8 168.8 192.5 169.6 196.2 170.3 200 170.9 203.8 171.5 207.5 172 211.2 172.4 215 172.7 218.8 173 222.5 173.2 226.2 173.3 230 173.3 233.8 173.3 237.5 173.2 241.2 173 245 172.7 248.8 172.4 252.5 172 256.2 171.5 260 170.9 263.8 170.3 267.5 169.6 271.2 168.8 275 167.9 278.8 167 282.5 166 286.2 164.9 290 163.7 293.8 162.5 297.5 161.2 301.2 159.8 305 158.3 308.8 156.8 312.5 155.2 316.2 153.5 320 151.7 323.8 149.9 327.5 148 331.2 146 335 143.9 338.8 141.8 342.5 139.6 346.2 137.3 350 134.9 353.8 132.5 357.5 130 361.2 127.4 365 124.7 368.8 122 372.5 119.2 376.2 116.3 380 113.3 navy
poly 80 111.8 74 102.8 86 102.8 thin fill=cream
poly 380 111.8 374 102.8 386 102.8 thin fill=cream
circle 230 173.3 2.4 fill=white
arrow 53 113.3 71 113.3 red
text 50 110.7 "37.5" right size=7.2
arrow 407 113.3 389 113.3 red
text 410 110.7 "37.5" left size=7.2
text 94 96.7 "45" center bold red size=7.4
text 366 96.7 "15" center bold red size=7.4
text 92 113.7 "A" center bold size=7.4
text 368 113.7 "B" center bold size=7.4
text 230 160.7 "C" center bold size=7.4
arrow 155 186.3 155 160.3 red
text 155 189.3 "60 kN" center size=7.2
dim 80 84.8 155 84.8 "5 m"
dim 155 84.8 380 84.8 "15 m"
dim 230 113.3 230 159.8 "4 m"
:::

**Reactions**

ΣM about B: V_{A} × 20 = 60 × 15, V_{A} = **45 kN**; V_{B} = **15 kN**

M_{C} = 0 (right part): V_{B} × 10 = H × 4, H = 150/4 = **37.5 kN**

R_{A} = √(45² + 37.5²) = 58.6 kN at tan⁻¹(45/37.5) = 50.2° to the horizontal

R_{B} = √(15² + 37.5²) = 40.4 kN at 21.8° to the horizontal

**Geometry at the load (x = 5 m)**

y = 4hx(L − x)/L² = 4 × 4 × 5 × 15/400 = 3 m

tan θ = 4h(L − 2x)/L² = 16 × 10/400 = 0.4; θ = 21.80°; sin θ = 0.3714; cos θ = 0.9285

**Bending moments**

Under the load: M = 45 × 5 − 37.5 × 3 = **+112.5 kN·m** (maximum sagging)

In the right half, at a distance x from B: y = 0.04x(20 − x)

M = 15x − 37.5 × 0.04x(20 − x) = −15x + 1.5x²

dM/dx = −15 + 3x = 0 at x = 5 m; M = −75 + 37.5 = **−37.5 kN·m** (maximum hogging)

**Just to the left of the load:** V = +45 kN

N = V sin θ + H cos θ = 45 × 0.3714 + 37.5 × 0.9285 = **51.5 kN**

S = V cos θ − H sin θ = 45 × 0.9285 − 37.5 × 0.3714 = **27.9 kN**

**Just to the right of the load:** V = 45 − 60 = −15 kN

N = −15 × 0.3714 + 37.5 × 0.9285 = **29.2 kN**

S = −15 × 0.9285 − 37.5 × 0.3714 = **−27.9 kN**

### Example 3: Arch with a UDL on half the span

**Question.** A three-hinged parabolic arch of span 40 m and rise 8 m carries a UDL of 30 kN/m over the left half of the span. Find the reactions, the maximum positive and negative bending moments, and the normal thrust and radial shear at 10 m from the left support.

**Solution.**

:::fig Arch with a UDL on the left half, reactions in kN and the BMD
type: draw
size: 460 230.5
line 80 136 80 50 cons
line 155 181 155 50 cons
line 230 196 230 50 cons
line 305 181 305 50 cons
line 380 136 380 50 cons
poly 80.0 50 83.8 53.3 87.5 56.5 91.2 59.4 95.0 62.2 98.8 64.9 102.5 67.3 106.2 69.6 110.0 71.8 113.8 73.7 117.5 75.5 121.2 77.1 125.0 78.6 128.8 79.8 132.5 80.9 136.2 81.9 140.0 82.6 143.8 83.2 147.5 83.7 151.2 83.9 155.0 84 158.8 83.9 162.5 83.7 166.2 83.2 170.0 82.6 173.8 81.9 177.5 80.9 181.2 79.8 185.0 78.6 188.8 77.1 192.5 75.5 196.2 73.7 200.0 71.8 203.8 69.6 207.5 67.3 211.2 64.9 215.0 62.2 218.8 59.4 222.5 56.5 226.2 53.3 230.0 50 233.8 46.7 237.5 43.5 241.2 40.6 245.0 37.8 248.8 35.1 252.5 32.7 256.2 30.4 260.0 28.2 263.8 26.3 267.5 24.5 271.2 22.9 275.0 21.4 278.8 20.2 282.5 19.1 286.2 18.1 290.0 17.4 293.8 16.8 297.5 16.3 301.2 16.1 305.0 16 308.8 16.1 312.5 16.3 316.2 16.8 320.0 17.4 323.8 18.1 327.5 19.1 331.2 20.2 335.0 21.4 338.8 22.9 342.5 24.5 346.2 26.3 350.0 28.2 353.8 30.4 357.5 32.7 361.2 35.1 365.0 37.8 368.8 40.6 372.5 43.5 376.2 46.7 380.0 50 navy fill=pink
line 74 50 386 50 thin
text 8 52 "BMD" left bold navy size=7.6
text 8 43 "(kN·m)" left size=6.4
text 155 87 "750" center size=7
text 305 7 "750" center size=7
pline 80 136 83.8 139 87.5 141.8 91.2 144.7 95 147.4 98.8 150.1 102.5 152.7 106.2 155.2 110 157.6 113.8 160 117.5 162.2 121.2 164.5 125 166.6 128.8 168.7 132.5 170.7 136.2 172.6 140 174.4 143.8 176.2 147.5 177.8 151.2 179.5 155 181 158.8 182.5 162.5 183.8 166.2 185.2 170 186.4 173.8 187.6 177.5 188.7 181.2 189.7 185 190.6 188.8 191.5 192.5 192.2 196.2 193 200 193.6 203.8 194.2 207.5 194.7 211.2 195.1 215 195.4 218.8 195.7 222.5 195.8 226.2 196 230 196 233.8 196 237.5 195.8 241.2 195.7 245 195.4 248.8 195.1 252.5 194.7 256.2 194.2 260 193.6 263.8 193 267.5 192.2 271.2 191.5 275 190.6 278.8 189.7 282.5 188.7 286.2 187.6 290 186.4 293.8 185.2 297.5 183.8 301.2 182.5 305 181 308.8 179.5 312.5 177.8 316.2 176.2 320 174.4 323.8 172.6 327.5 170.7 331.2 168.7 335 166.6 338.8 164.5 342.5 162.2 346.2 160 350 157.6 353.8 155.2 357.5 152.7 361.2 150.1 365 147.4 368.8 144.7 372.5 141.8 376.2 139 380 136 navy
poly 80 134.5 74 125.5 86 125.5 thin fill=cream
poly 380 134.5 374 125.5 386 125.5 thin fill=cream
circle 230 196 2.4 fill=white
arrow 53 136 71 136 red
text 50 133.4 "375" right size=7.2
arrow 407 136 389 136 red
text 410 133.4 "375" left size=7.2
text 94 119.4 "450" center bold red size=7.4
text 366 119.4 "150" center bold red size=7.4
text 92 136.4 "A" center bold size=7.4
text 368 136.4 "B" center bold size=7.4
text 230 183.4 "C" center bold size=7.4
poly 80 203.5 230 203.5 230 214.5 80 214.5 thin fill=blue
arrow 80 214.5 80 203.5 thin
arrow 93.6 214.5 93.6 203.5 thin
arrow 107.3 214.5 107.3 203.5 thin
arrow 120.9 214.5 120.9 203.5 thin
arrow 134.5 214.5 134.5 203.5 thin
arrow 148.2 214.5 148.2 203.5 thin
arrow 161.8 214.5 161.8 203.5 thin
arrow 175.5 214.5 175.5 203.5 thin
arrow 189.1 214.5 189.1 203.5 thin
arrow 202.7 214.5 202.7 203.5 thin
arrow 216.4 214.5 216.4 203.5 thin
arrow 230 214.5 230 203.5 thin
text 155 218.5 "30 kN/m" center size=7.2
dim 80 109 230 109 "20 m"
dim 230 109 380 109 "20 m"
dim 230 136 230 182.5 "8 m"
:::

**Reactions**

Total load = 30 × 20 = 600 kN, acting at 10 m from A

ΣM about B: V_{A} × 40 = 600 × 30, V_{A} = **450 kN**; V_{B} = **150 kN**

M_{C} = 0 (right part): 150 × 20 = H × 8, H = **375 kN**

**Shape of the arch**

y = 4 × 8 × x(40 − x)/1600 = 0.02x(40 − x) = 0.8x − 0.02x²

**Bending moment in the left half**

M = 450x − 15x² − 375(0.8x − 0.02x²) = 150x − 7.5x²

dM/dx = 150 − 15x = 0, x = 10 m

M_{max} = 1500 − 750 = **+750 kN·m** at 10 m from A

**Bending moment in the right half** (x from B)

M = 150x − 375(0.8x − 0.02x²) = −150x + 7.5x²

It is greatest at x = 10 m from B: M = −1500 + 750 = **−750 kN·m**

**Normal thrust and radial shear at 10 m from A**

y = 8 − 2 = 6 m; tan θ = 0.8 − 0.04x = 0.4; sin θ = 0.3714; cos θ = 0.9285

V = 450 − 30 × 10 = 150 kN

N = 150 × 0.3714 + 375 × 0.9285 = 55.7 + 348.2 = **403.9 kN**

S = 150 × 0.9285 − 375 × 0.3714 = 139.3 − 139.3 = **0**

The radial shear is zero at the section of maximum bending moment, as in a beam.

**Remark:** with the UDL on the whole span the two halves together give M = 750 − 750 = 0, which agrees with the funicular property of a parabolic arch.

## 3.2.3 Supports at different levels

The axis is still one parabola with its highest point at the crown C. Take the crown as the origin. The drop below it is proportional to the square of the horizontal distance, so

**l_{1}/l_{2} = √(h_{1}/h_{2})** and l_{1} + l_{2} = L

where h_{1} and h_{2} are the heights of the crown above the two supports. Each part is then treated as half of a parabola of its own. The horizontal thrust is the same at both supports if there is no horizontal load.

### Example 4: Arch with supports at different levels

**Question.** A three-hinged parabolic arch has a horizontal span of 25 m. Its crown is 9 m above the left support A and 4 m above the right support B. A UDL of 20 kN/m acts from A to the crown and a load of 50 kN acts at 5 m from B. Find the reactions, the maximum bending moment in AC and the moment under the 50 kN load.

**Solution.**

:::fig Arch with supports at different levels, reactions in kN and the BMD
type: draw
size: 460 227.3
line 80 112.1 80 26.1 cons
line 170 172.8 170 26.1 cons
line 260 193.1 260 26.1 cons
line 320 184.1 320 26.1 cons
line 380 157.1 380 26.1 cons
poly 80.0 26.1 83.8 28.8 87.5 31.5 91.2 34 95.0 36.4 98.8 38.8 102.5 40.9 106.2 43 110.0 44.9 113.8 46.8 117.5 48.5 121.2 50.1 125.0 51.6 128.8 52.9 132.5 54.2 136.2 55.3 140.0 56.3 143.8 57.2 147.5 57.9 151.2 58.6 155.0 59.1 158.8 59.5 162.5 59.8 166.2 60 170.0 60.1 173.8 60 177.5 59.8 181.2 59.5 185.0 59.1 188.8 58.6 192.5 57.9 196.2 57.2 200.0 56.3 203.8 55.3 207.5 54.2 211.2 52.9 215.0 51.6 218.8 50.1 222.5 48.5 226.2 46.8 230.0 44.9 233.8 43 237.5 40.9 241.2 38.8 245.0 36.4 248.8 34 252.5 31.5 256.2 28.8 260.0 26.1 263.8 23.4 267.5 20.9 271.2 18.8 275.0 16.9 278.8 15.3 282.5 14 286.2 13 290.0 12.2 293.8 11.7 297.5 11.5 301.2 11.6 305.0 11.9 308.8 12.5 312.5 13.4 316.2 14.5 320.0 16 323.8 14.5 327.5 13.4 331.2 12.5 335.0 11.9 338.8 11.6 342.5 11.5 346.2 11.7 350.0 12.2 353.8 13 357.5 14 361.2 15.3 365.0 16.9 368.8 18.8 372.5 20.9 376.2 23.4 380.0 26.1 navy fill=pink
line 74 26.1 386 26.1 thin
text 8 28.1 "BMD" left bold navy size=7.6
text 8 19.1 "(kN·m)" left size=6.4
text 170 63.1 "168.8" center size=7
text 320 7 "50" center size=7
pline 80 112.1 83.8 115.4 87.5 118.7 91.2 121.9 95 125 98.8 128.1 102.5 131 106.2 134 110 136.8 113.8 139.6 117.5 142.3 121.2 144.9 125 147.5 128.8 150 132.5 152.4 136.2 154.8 140 157.1 143.8 159.3 147.5 161.4 151.2 163.5 155 165.5 158.8 167.4 162.5 169.3 166.2 171.1 170 172.8 173.8 174.5 177.5 176 181.2 177.6 185 179 188.8 180.4 192.5 181.7 196.2 182.9 200 184.1 203.8 185.2 207.5 186.2 211.2 187.1 215 188 218.8 188.8 222.5 189.5 226.2 190.2 230 190.8 233.8 191.3 237.5 191.8 241.2 192.2 245 192.5 248.8 192.7 252.5 192.9 256.2 193 260 193.1 263.8 193 267.5 192.9 271.2 192.7 275 192.5 278.8 192.2 282.5 191.8 286.2 191.3 290 190.8 293.8 190.2 297.5 189.5 301.2 188.8 305 188 308.8 187.1 312.5 186.2 316.2 185.2 320 184.1 323.8 182.9 327.5 181.7 331.2 180.4 335 179 338.8 177.6 342.5 176 346.2 174.5 350 172.8 353.8 171.1 357.5 169.3 361.2 167.4 365 165.5 368.8 163.5 372.5 161.4 376.2 159.3 380 157.1 navy
poly 80 110.6 74 101.6 86 101.6 thin fill=cream
poly 380 155.6 374 146.6 386 146.6 thin fill=cream
circle 260 193.1 2.4 fill=white
arrow 53 112.1 71 112.1 red
text 50 109.5 "175" right size=7.2
arrow 407 157.1 389 157.1 red
text 410 154.5 "175" left size=7.2
text 94 95.5 "255" center bold red size=7.4
text 366 140.5 "95" center bold red size=7.4
text 92 112.5 "A" center bold size=7.4
text 368 157.5 "B" center bold size=7.4
text 260 180.5 "C" center bold size=7.4
poly 80 200.3 260 200.3 260 211.3 80 211.3 thin fill=blue
arrow 80 211.3 80 200.3 thin
arrow 93.8 211.3 93.8 200.3 thin
arrow 107.7 211.3 107.7 200.3 thin
arrow 121.5 211.3 121.5 200.3 thin
arrow 135.4 211.3 135.4 200.3 thin
arrow 149.2 211.3 149.2 200.3 thin
arrow 163.1 211.3 163.1 200.3 thin
arrow 176.9 211.3 176.9 200.3 thin
arrow 190.8 211.3 190.8 200.3 thin
arrow 204.6 211.3 204.6 200.3 thin
arrow 218.5 211.3 218.5 200.3 thin
arrow 232.3 211.3 232.3 200.3 thin
arrow 246.2 211.3 246.2 200.3 thin
arrow 260 211.3 260 200.3 thin
text 170 215.3 "20 kN/m" center size=7.2
arrow 320 208.1 320 186.1 red
text 320 211.1 "50 kN" center size=7.2
dim 80 90.5 260 90.5 "15 m"
dim 260 90.5 320 90.5 "5 m"
dim 320 90.5 380 90.5 "5 m"
dim 260 112.1 260 182.3 "9 m"
dim 411.2 157.1 411.2 193.1 "4 m"
pline 264.8 193.1 414.8 193.1 cons
:::

**Position of the crown**

For a parabola with its origin at the crown the horizontal distance is proportional to the square root of the drop:

l_{1}/l_{2} = √(h_{1}/h_{2}) = √(9/4) = 1.5 and l_{1} + l_{2} = 25 m

l_{1} = **15 m** and l_{2} = **10 m**

**Reactions**

M_{C} = 0 (left part): 15V_{A} − 9H − 20 × 15 × 7.5 = 0, so V_{A} = 0.6H + 150

M_{C} = 0 (right part): 10V_{B} − 4H − 50 × 5 = 0, so V_{B} = 0.4H + 25

ΣF_{y}: V_{A} + V_{B} = 300 + 50 = 350

0.6H + 150 + 0.4H + 25 = 350, so H = **175 kN**

V_{A} = 105 + 150 = **255 kN**; V_{B} = 70 + 25 = **95 kN**

**Maximum bending moment in AC**

Height of the arch above A at a distance x from A: y = 9 − 9[(15 − x)/15]² = 1.2x − 0.04x²

M = 255x − 10x² − 175(1.2x − 0.04x²) = 45x − 3x²

dM/dx = 45 − 6x = 0, x = 7.5 m

M_{max} = 337.5 − 168.75 = **+168.75 kN·m** at 7.5 m from A

**Moment under the 50 kN load**

At 5 m from the crown the drop is 4 × (5/10)² = 1 m, so the arch is 3 m above B.

M = 95 × 5 − 175 × 3 = 475 − 525 = **−50 kN·m** (hogging)

**Normal thrust and radial shear at 5 m from A**

tan θ = dy/dx = 1.2 − 0.08 × 5 = 0.8; sin θ = 0.6247; cos θ = 0.7809; V = 255 − 100 = 155 kN

N = 155 × 0.6247 + 175 × 0.7809 = **233.5 kN**; S = 155 × 0.7809 − 175 × 0.6247 = **11.7 kN**

# 3.3 Cables

A cable can take only tension. Under point loads it hangs in straight lines. Under a uniform load on the horizontal span it hangs in a parabola. Under its own weight it hangs in a catenary, but for a small dip a parabola is close enough.

| Point | Arch | Cable |
|---|---|---|
| Main force | Compression | Tension |
| Horizontal force at the supports | Pushes outwards | Pulls inwards |
| Shape | Fixed; it does not follow the load | Changes with the load |
| Bending moment | Small | Zero |

## 3.3.1 Cable under a UDL

A **cable** is flexible, so the bending moment is zero at every point. It carries only tension, which acts along its tangent.

:::fig Cable under a UDL on the horizontal span, and the free body of the part CX
type: draw
size: 460 132.8
pline 90 104.4 97 98.9 104 93.8 111 88.9 118 84.2 125 79.9 132 75.8 139 72.1 146 68.6 153 65.3 160 62.4 167 59.7 174 57.4 181 55.3 188 53.4 195 51.9 202 50.6 209 49.7 216 49 223 48.5 230 48.4 237 48.5 244 49 251 49.7 258 50.6 265 51.9 272 53.4 279 55.3 286 57.4 293 59.7 300 62.4 307 65.3 314 68.6 321 72.1 328 75.8 335 79.9 342 84.2 349 88.9 356 93.8 363 98.9 370 104.4 navy
line 81 96.4 81 112.4
line 90 104.4 81 104.4
line 379 96.4 379 112.4
line 370 104.4 379 104.4
text 88 110.8 "A" center bold size=7.4
text 372 110.8 "B" center bold size=7.4
text 230 53.8 "C" center bold size=7.4
poly 90 17.6 370 17.6 370 26.6 90 26.6 thin fill=blue
arrow 90 26.6 90 17.6 thin
arrow 104 26.6 104 17.6 thin
arrow 118 26.6 118 17.6 thin
arrow 132 26.6 132 17.6 thin
arrow 146 26.6 146 17.6 thin
arrow 160 26.6 160 17.6 thin
arrow 174 26.6 174 17.6 thin
arrow 188 26.6 188 17.6 thin
arrow 202 26.6 202 17.6 thin
arrow 216 26.6 216 17.6 thin
arrow 230 26.6 230 17.6 thin
arrow 244 26.6 244 17.6 thin
arrow 258 26.6 258 17.6 thin
arrow 272 26.6 272 17.6 thin
arrow 286 26.6 286 17.6 thin
arrow 300 26.6 300 17.6 thin
arrow 314 26.6 314 17.6 thin
arrow 328 26.6 328 17.6 thin
arrow 342 26.6 342 17.6 thin
arrow 356 26.6 356 17.6 thin
arrow 370 26.6 370 17.6 thin
text 230 7 "w per unit length" center size=7.2
dim 230 104.4 230 68 "h"
pline 90 104.4 370 104.4 cons
dim 90 126.8 370 126.8 "L"
dot 300 62.4
arrow 300 62.4 328 73.6 red
text 334 68.8 "T" center bold size=7.4
text 298 67.8 "X" center bold size=7.4
:::

**Horizontal tension**

By symmetry V_{A} = V_{B} = wL/2. The moment at the lowest point C is zero:

(wL/2)(L/2) − (wL/2)(L/4) − Hh = 0

**H = wL²/(8h)**

**Shape of the cable**

Take the origin at A with y measured downwards. The moment at any point is zero:

(wL/2)x − wx²/2 − Hy = 0

y = wx(L − x)/(2H). Putting H = wL²/(8h),

**y = 4hx(L − x)/L²**, which is a **parabola**.

**Tension**

At any point the horizontal component is H and the vertical component is V, so T = √(H² + V²).

- Minimum at the lowest point, where V = 0: **T_{min} = H = wL²/(8h)**
- Maximum at the supports, where V = wL/2:

**T_{max} = √[(wL/2)² + (wL²/8h)²] = H√(1 + 16h²/L²)**

**Length of the cable**

With the origin at the lowest point y = 4hx²/L² and dy/dx = 8hx/L².

ds = √[1 + (dy/dx)²] dx ≈ [1 + ½(8hx/L²)²] dx

S = 2∫_{0}^{L/2}[1 + 32h²x²/L⁴] dx = 2[L/2 + (32h²/L⁴)(L³/24)]

**S = L + 8h²/(3L)**

**Supports at different levels:** if the lowest point is h_{1} and h_{2} below the supports, l_{1}/l_{2} = √(h_{1}/h_{2}), H = wl_{1}²/(2h_{1}) and **S = l_{1} + l_{2} + (2/3)(h_{1}²/l_{1} + h_{2}²/l_{2})**.

### Example 5: Suspension cable with supports at the same level

**Question.** A cable of span 100 m and central dip 10 m carries a UDL of 12 kN/m of horizontal length. The supports are at the same level. Find the maximum and minimum tension, the slope at the supports, the length of the cable and its diameter if the permissible stress is 200 N/mm².

**Solution.**

**Reactions**

V_{A} = V_{B} = wL/2 = 12 × 100/2 = **600 kN**

H = wL²/(8h) = 12 × 100²/(8 × 10) = **1500 kN**

**Minimum tension** (at the lowest point)

T_{min} = H = **1500 kN**

**Maximum tension** (at the supports)

T_{max} = √(V² + H²) = √(600² + 1500²) = **1615.5 kN**

**Slope at the supports**

tan θ = V/H = 600/1500 = 0.4, so θ = **21.8°** to the horizontal

Check: tan θ = 4h/L = 40/100 = 0.4

**Length of the cable**

S = L + 8h²/(3L) = 100 + 8 × 100/300 = **102.67 m**

**Diameter of the cable**

Area needed = T_{max}/stress = 1615.5 × 10³/200 = 8077.6 mm²

d = √(4 × 8077.6/π) = **101.4 mm**, say 102 mm (or several cables of the same total area)

**Tension at the quarter point** (25 m from a support)

V = 600 − 12 × 25 = 300 kN; T = √(300² + 1500²) = **1529.7 kN**

**Effect of the dip:** if the dip is halved to 5 m, H becomes 3000 kN. A flat cable therefore has a much larger tension. The usual dip is 1/10 to 1/15 of the span.

## 3.3.2 Cable with supports at different levels

:::note Example 6 (Cable with supports at different levels)
**Question.** A cable hangs between two supports A and B with a horizontal span of 100 m. Its lowest point C is 9 m below A and 4 m below B. It carries a UDL of 15 kN/m of horizontal length. Find the position of C, the reactions, the greatest tension and the length of the cable.

**Solution.** **Lowest point:** l_{1}/l_{2} = √(9/4) = 1.5 and l_{1} + l_{2} = 100, so l_{1} = **60 m** and l_{2} = **40 m**

**Horizontal tension:** H = wl_{1}²/(2h_{1}) = 15 × 60²/(2 × 9) = **3000 kN**

Check with the other part: 15 × 40²/(2 × 4) = 3000 kN

**Vertical reactions:** V_{A} = 15 × 60 = **900 kN**; V_{B} = 15 × 40 = **600 kN**

**Tensions:** T_{A} = √(3000² + 900²) = **3132 kN** (greatest); T_{B} = √(3000² + 600²) = **3059 kN**; at C the tension is 3000 kN (least)

**Length:** S = l_{1} + l_{2} + (2/3)(h_{1}²/l_{1} + h_{2}²/l_{2}) = 100 + (2/3)(81/60 + 16/40) = **101.17 m**
:::

:::fig Cable with its supports at different levels
type: draw
size: 460 105.9
pline 80 71.5 86 68.4 92 65.5 98 62.6 104 59.9 110 57.2 116 54.7 122 52.2 128 49.9 134 47.6 140 45.5 146 43.5 152 41.5 158 39.7 164 38 170 36.4 176 34.9 182 33.5 188 32.2 194 31 200 29.9 206 28.9 212 28 218 27.2 224 26.6 230 26 236 25.5 242 25.2 248 24.9 254 24.8 260 24.7 266 24.8 272 24.9 278 25.2 284 25.5 290 26 296 26.6 302 27.2 308 28 314 28.9 320 29.9 326 31 332 32.2 338 33.5 344 34.9 350 36.4 356 38 362 39.7 368 41.5 374 43.5 380 45.5 navy
line 71 63.5 71 79.5
line 80 71.5 71 71.5
line 389 37.5 389 53.5
line 380 45.5 389 45.5
text 63 68.9 "A" center bold size=7.4
text 397 50.9 "B" center bold size=7.4
text 267 14.1 "C" center bold size=7.4
pline 80 24.7 422 24.7 cons
pline 380 45.5 422 45.5 cons
poly 80 80.9 380 80.9 380 89.9 80 89.9 thin fill=blue
arrow 80 89.9 80 80.9 thin
arrow 94.3 89.9 94.3 80.9 thin
arrow 108.6 89.9 108.6 80.9 thin
arrow 122.9 89.9 122.9 80.9 thin
arrow 137.1 89.9 137.1 80.9 thin
arrow 151.4 89.9 151.4 80.9 thin
arrow 165.7 89.9 165.7 80.9 thin
arrow 180 89.9 180 80.9 thin
arrow 194.3 89.9 194.3 80.9 thin
arrow 208.6 89.9 208.6 80.9 thin
arrow 222.9 89.9 222.9 80.9 thin
arrow 237.1 89.9 237.1 80.9 thin
arrow 251.4 89.9 251.4 80.9 thin
arrow 265.7 89.9 265.7 80.9 thin
arrow 280 89.9 280 80.9 thin
arrow 294.3 89.9 294.3 80.9 thin
arrow 308.6 89.9 308.6 80.9 thin
arrow 322.9 89.9 322.9 80.9 thin
arrow 337.1 89.9 337.1 80.9 thin
arrow 351.4 89.9 351.4 80.9 thin
arrow 365.7 89.9 365.7 80.9 thin
arrow 380 89.9 380 80.9 thin
text 230 93.9 "15 kN/m of horizontal length" center size=7.2
dim 104 24.7 104 69.4 ""
text 92 37.7 "9 m" center size=7.4
dim 416 24.7 416 45.5 ""
text 421 32.5 "4 m" left size=7.4
dim 80 7 260 7 "60 m"
dim 260 7 380 7 "40 m"
pline 260 24.7 260 7 cons
:::

## 3.3.3 Cable under point loads

### Example 7: Cable with two point loads

**Question.** A cable is hung between supports A and D at the same level, 16 m apart. It carries 40 kN at B, 4 m from A, and 60 kN at C, 10 m from A. The dip at C is 3 m. Find the reactions, the dip at B, the tension in each part and the length of the cable.

**Solution.**

:::fig Cable with two point loads; tensions in kN
type: draw
size: 460 120
pline 90 90.6 162 50.8 270 36.6 378 90.6 navy
pline 90 90.6 378 90.6 cons
line 81 82.6 81 98.6
line 90 90.6 81 90.6
line 387 82.6 387 98.6
line 378 90.6 387 90.6
arrow 162 48.8 162 28.8 red
arrow 270 34.6 270 14.6 red
text 162 21.2 "40 kN" center bold size=7.4
text 270 7 "60 kN" center bold size=7.4
text 88 97 "A" center bold size=7.4
text 380 97 "D" center bold size=7.4
text 164 57.2 "B" center bold size=7.4
text 258 42 "C" center bold size=7.4
text 128.8 56.2 "108.5" center red size=7
text 211.6 49.7 "95.8" center red size=7
text 333.9 54.8 "106.2" center red size=7
dim 270 90.6 270 38.4 "3 m"
dim 90 114 162 114 "4 m"
dim 162 114 270 114 "6 m"
dim 270 114 378 114 "6 m"
:::

A cable with point loads takes the shape of straight lines between the loads. The moment at every point is zero, and the horizontal component H of the tension is the same everywhere.

**Vertical reactions**

ΣM about D: V_{A} × 16 = 40 × 12 + 60 × 6 = 840, V_{A} = **52.5 kN**

V_{D} = 100 − 52.5 = **47.5 kN**

**Horizontal reaction** (M_{C} = 0, right part)

H × 3 = 47.5 × 6, H = **95 kN**

**Dip at B** (M_{B} = 0, left part)

95 × y_{B} = 52.5 × 4, y_{B} = **2.21 m**

**Tension in each part** (T = √(H² + V²))

- AB: V = 52.5 kN, T_{AB} = √(95² + 52.5²) = **108.5 kN** (maximum)
- BC: V = 52.5 − 40 = 12.5 kN, T_{BC} = √(95² + 12.5²) = **95.8 kN**
- CD: V = 47.5 kN, T_{CD} = √(95² + 47.5²) = **106.2 kN**

**Length of the cable**

AB = √(4² + 2.21²) = 4.57 m; BC = √(6² + 0.79²) = 6.05 m; CD = √(6² + 3²) = 6.71 m

Total length = 4.57 + 6.05 + 6.71 = **17.33 m**

# 3.4 Stiffening Trusses for Suspension Cables

A cable changes its shape whenever a load moves over it. In a suspension bridge this would make the deck move up and down. A **stiffening truss or girder** is hung from the cable by closely spaced hangers. It spreads a concentrated load over a long length, so the cable gets a nearly uniform load and keeps its parabolic shape. The truss itself carries the bending moment and shear caused by the uneven load. It may have three hinges (determinate) or two hinges.

:::fig Suspension cable with a three-hinged stiffening girder
type: draw
size: 460 95.8
pline 70 89.8 78 86.3 86 83 94 79.8 102 76.8 110 74 118 71.4 126 69 134 66.8 142 64.7 150 62.8 158 61.1 166 59.6 174 58.2 182 57 190 56 198 55.2 206 54.6 214 54.2 222 53.9 230 53.8 238 53.9 246 54.2 254 54.6 262 55.2 270 56 278 57 286 58.2 294 59.6 302 61.1 310 62.8 318 64.7 326 66.8 334 69 342 71.4 350 74 358 76.8 366 79.8 374 83 382 86.3 390 89.8 navy thick
line 22 29 70 89.8 navy
line 390 89.8 438 29 navy
line 70 17 70 89.8 thick
line 390 17 390 89.8 thick
line 102 41 102 76.8 thin
line 134 41 134 66.8 thin
line 166 41 166 59.6 thin
line 198 41 198 55.2 thin
line 230 41 230 53.8 thin
line 262 41 262 55.2 thin
line 294 41 294 59.6 thin
line 326 41 326 66.8 thin
line 358 41 358 76.8 thin
poly 70 41 390 41 390 35 70 35 thin fill=cream
circle 72.8 38 2.2 fill=white
circle 230 38 2.2 fill=white
circle 387.2 38 2.2 fill=white
arrow 150 68 150 42 red
text 150 24.4 "160 kN" center bold red size=7.2
text 236 24.4 "hinge C" center size=7.2
text 64 35.4 "A" right bold navy size=7.6
text 396 35.4 "B" left bold navy size=7.6
text 302 24.4 "girder" center size=7.2
text 284 75.2 "cable" center size=7.2
text 426 63.4 "anchor" left size=7.2
text 426 54.4 "cable" left size=7.2
text 329 52.8 "hanger" left size=6.8
dim 70 7 150 7 "20 m"
dim 150 7 390 7 "60 m"
pline 70 89.8 390 89.8 cons
dim 230 53.8 230 89.8 "8 m"
:::

**Analysis with a three-hinged stiffening girder**

- The hangers spread the load, so the cable gets a uniform load w_{e} over the whole span and keeps its parabolic shape.
- The girder has a hinge at the middle, where its bending moment is zero. This gives the horizontal tension of the cable, just as in a three-hinged arch:

**H = M⁰_{C}/h**, where M⁰_{C} is the moment at the middle of a simply supported beam with the same loads and h is the dip.

- Uniform load carried by the cable: **w_{e} = 8Hh/L²**
- Bending moment in the girder: **M = M⁰ − Hy**, where y is the dip of the cable at the section, measured from the line joining its ends.

:::note Example 8 (Suspension cable with a three-hinged stiffening girder)
**Question.** A suspension cable of span 80 m and dip 8 m has a three-hinged stiffening girder. A load of 160 kN acts at 20 m from the left end. Find the tension in the cable, the uniform load taken by it and the bending moments in the girder at 20 m from each end. Neglect the dead load.

**Solution.** Treat the girder as a simply supported beam first: V_{A} = 160 × 60/80 = 120 kN and V_{B} = 40 kN

M⁰_{C} = 40 × 40 = 1600 kN·m, so H = 1600/8 = **200 kN**

w_{e} = 8Hh/L² = 8 × 200 × 8/80² = **2 kN/m**

**Greatest tension:** vertical reaction of the cable = 2 × 80/2 = 80 kN; T_{max} = √(200² + 80²) = **215.4 kN**

**Dip at 20 m from an end:** y = 4 × 8 × 20 × 60/80² = 6 m

**Under the load:** M⁰ = 120 × 20 = 2400; M = 2400 − 200 × 6 = **+1200 kN·m** (sagging)

**At 20 m from the right end:** M⁰ = 40 × 20 = 800; M = 800 − 1200 = **−400 kN·m** (hogging)

Without the cable the girder would have to carry 2400 kN·m, so the cable has halved its moment.
:::

:::note Common mistakes in this module
- Taking the crown at the middle of the span when the supports are at different levels.
- Using the beam shear V as the radial shear. The radial shear is V cos θ − H sin θ.
- Using one value of V for a section under a point load. There are two values, just left and just right.
- Measuring y of a cable from the wrong line. In y = 4hx(L − x)/L² it is measured down from the line joining the supports.
- Taking the greatest tension at the lowest point. The tension is least there and greatest at the higher support.
:::

# 3.5 Practice (with answers)

:::panel
1. A three-hinged parabolic arch has L = 24 m, h = 4 m and a UDL of 10 kN/m on the whole span. Find H. **Answer:** 180 kN
2. An arch has L = 16 m and h = 4 m, with 40 kN at the crown. Find H. **Answer:** 40 kN
3. Find tan θ at the support of a parabolic arch with L = 40 m and h = 8 m. **Answer:** 0.8
4. A cable has L = 80 m, a dip of 8 m and a load of 10 kN/m. Find the greatest tension. **Answer:** 1077 kN
5. Find the length of the same cable. **Answer:** 82.13 m
6. A cable of span 8 m carries 30 kN at the middle with a dip of 1.5 m. Find the tension. **Answer:** 42.7 kN
:::

# Quick Revision

:::panel
- Three-hinged arch: H = M⁰_{C}/h and M = M⁰ − Hy
- y = 4hx(L − x)/L² and tan θ = 4h(L − 2x)/L²
- N = V sin θ + H cos θ; S = V cos θ − H sin θ
- Full UDL on a parabolic arch: H = wL²/(8h), M = 0 and S = 0 at every section.
- Supports at different levels: l_{1}/l_{2} = √(h_{1}/h_{2})
- Cable: H = wL²/(8h); T_{max} = √(V² + H²); S = L + 8h²/(3L)
- Three-hinged stiffening girder: H = M⁰_{C}/h and w_{e} = 8Hh/L²
:::

# 3.6 Important Exam Questions

:::panel
1. What is an arch? Compare three-hinged, two-hinged and fixed arches.
2. Show that a parabolic three-hinged arch with a UDL over the whole span has no bending moment.
3. Find the reactions, normal thrust, radial shear and bending moment in a three-hinged parabolic arch.
4. Analyse a three-hinged parabolic arch with its supports at different levels.
5. Show that a cable with a UDL takes the shape of a parabola. Derive the horizontal and the maximum tension.
6. Derive an expression for the length of a cable with supports at the same level.
7. Find the tension in each part of a cable with point loads.
8. Why are stiffening trusses used in suspension bridges? Explain with a sketch.
:::

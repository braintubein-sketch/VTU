---
code: BME402
subject: Machining Science and Metrology
scheme: VTU 2022 Scheme
module: 4
title: Metrology, Standards, Limits and Fits
syllabus: Introduction: Introduction to metrology & measurements, definition, objectives and classification of metrology, standards of length- wave length standard, sub division of standards, numerical problems on length calibration. Line & End Standards: Line and end standard, slip gauges, wringing phenomena, numerical problems on slip gauges. Systems of Limits, Fits & Tolerance: Definition of tolerance, tolerance specification in assembly, principle of interchangeability and selective assembly, limits of size, Indian standards, concepts of limits of size and tolerances, cost v/s tolerances, compound tolerances, accumulation of tolerances, definition of fits, types of fits and their designation.
---

# 4.1 Introduction to Metrology

**Metrology** is the **science of measurement**. The word comes from the Greek *metron* (measure) and *logos* (study). In engineering it is mainly the measurement of **length, angle, form and surface finish**, and the checking of parts against the drawing.

**Measurement** is the comparison of an unknown quantity (the **measurand**) with a known **standard**. The result is a number with a unit. A measurement needs three things: the measurand, a **reference** (standard) and a **comparator** (the means of comparing).

## 4.1.1 Objectives of metrology

1. To check that parts are made **within the specified limits**.
2. To find out the **process capability** of machines, so that they can really hold the tolerance.
3. To find the capability of measuring instruments and to **select** suitable ones.
4. To reduce the **cost of inspection** by the best use of the available facilities.
5. To reduce **rejection and rework** by statistical quality control.
6. To **standardise** measuring methods.
7. To **maintain the accuracy** of instruments by regular calibration.
8. To solve measuring problems on the shop floor, and to design gauges and special inspection fixtures.

## 4.1.2 Classification of metrology

| Type | Deals with |
|---|---|
| **Scientific (fundamental) metrology** | Units, their realisation and the national and international standards |
| **Industrial (applied) metrology** | Measurement in manufacturing, calibration of instruments and quality control |
| **Legal metrology** | Weights, measures and instruments used in trade, health, safety and taxes, as fixed by law |
| **Deterministic metrology** | Measurement by sensors during the process, so that the machine is corrected before a bad part is made |

By method it may also be **static** (length, angle, form at rest) or **dynamic** (quantities that change with time, such as vibration, pressure and force).

## 4.1.3 Important terms

| Term | Meaning |
|---|---|
| **Accuracy** | Closeness of the measured value to the **true value** |
| **Precision** | Closeness of repeated readings to **each other** (repeatability) |
| **Error** | Measured value − true value |
| **Calibration** | Comparing an instrument with a standard of higher accuracy and noting the errors |
| **Sensitivity** | Change of the reading for a unit change of the measured quantity |
| **Resolution (least count)** | Smallest change that the instrument can show |
| **Inspection** | Checking whether a part is within the limits: accept or reject |

# 4.2 Standards of Length

A **standard** is a physical representation of a unit of measurement. A good length standard must be permanent, exact, easy to compare, and the same everywhere.

## 4.2.1 Material standards

**Imperial standard yard (1855).** A **bronze bar** (82% Cu, 13% Sn, 5% Zn) of 1 inch square section and 38 inches long. Two round recesses are cut 1 inch from each end down to the middle of the bar, and gold plugs with fine lines are fixed there. The yard is the distance between the lines at **62 °F**. The lines lie on the **neutral axis**, so that bending of the bar has the least effect.

**International prototype metre (1889).** A bar of **90% platinum and 10% iridium**, 102 cm long, with a special X-shaped cross-section (Tresca section). The upper surface of the web carries two fine lines and lies on the **neutral axis**. The metre is the distance between the lines at **0 °C**. The bar is supported at two points 571 mm apart (**Airy points**), so that the slope at the ends is zero. It is kept at the BIPM, Sèvres, near Paris.

:::fig Material standards of length
type: draw
size: 460 102.4
poly 20 25 232 25 232 51 20 51 thin fill=cream
poly 36 38.8 46 38.8 46 51.2 36 51.2 thin fill=white
poly 206 38.8 216 38.8 216 51.2 206 51.2 thin fill=white
poly 38 38.5 44 38.5 44 41.5 38 41.5 thin fill=grey
poly 208 38.5 214 38.5 214 41.5 208 41.5 thin fill=grey
line 22 38 230 38 center
dim 41.0 67 211.0 67 "1 yard (36 inches)"
line 41 42 41 71 thin
line 211 42 211 71 thin
line 42 40 56 11 thin
dot 42.0 40
text 59 8.4 "gold plug with a fine line, on the neutral axis" left size=6.8
text 126 28.4 "bronze bar, 38 inches long" center size=6.8
text 126 86.4 "Imperial standard yard (side view)" center bold size=7.4
poly 317.7 67.7 328.2 67.7 339.8 48.7 350.2 48.7 361.8 67.7 372.3 67.7 372.3 62 354.4 43 372.3 24 372.3 18.3 361.8 18.3 350.2 37.3 339.8 37.3 328.2 18.3 317.7 18.3 317.7 24 335.6 43 317.7 62 thin fill=blue
pline 340.0 49 350.0 49 red
dim 319.0 7 371.0 7 "16 mm"
dim 385.0 17 385.0 69 "16 mm"
line 345 49 389 81 thin
dot 345.0 49
text 392 78.4 "lines are cut here" left size=6.8
text 351 90.4 "Prototype metre (cross-section)" center bold size=7.4
:::

**Disadvantages of material standards**

- Their length **changes slowly with time** and with temperature, pressure and humidity.
- They may be damaged or destroyed, and an exact copy cannot be made again.
- They must be kept in a safe place under constant conditions.
- Copies must be sent there for comparison, which is slow and gives errors.
- Conversion between units (yard and metre) depends on another measurement.

## 4.2.2 Wavelength standard

In 1829 Jacques Babinet suggested the **wavelength of light** as a natural standard of length. It does not change and is the same everywhere.

**Definition of 1960:** the metre is **1650763.73 wavelengths** in vacuum of the **orange-red** radiation of the **krypton-86** atom.

**Definition of 1983 (in use today):** the metre is the length of the path travelled by light in vacuum in **1/299792458 second**. It is realised in the laboratory with an iodine-stabilised **helium-neon laser**.

**Advantages of the wavelength standard**

- It is **not a material** object, so it does not change with time, temperature or pressure.
- It cannot be damaged or lost, and needs no special storage.
- It can be **reproduced** in any well-equipped laboratory, so copies need not be sent.
- It can be used both for line and for end standards by **interference** of light.
- The accuracy is very high (about 1 part in 10^{8} for krypton and better for lasers).

:::note Example 1 (wavelength standard)
The metre was defined as 1650763.73 wavelengths of krypton-86 light. Find the wavelength, and express 1 yard (0.9144 m) in wavelengths.
λ = 1/1650763.73 m = 6.0578 × 10^{−7} m = **0.6058 μm**.
1 yard = 0.9144 × 1650763.73 = **1509458.35 wavelengths**.
:::

## 4.2.3 Subdivision of standards

The highest standard is not used for daily work, since it would wear. The accuracy is passed down in steps:

:::fig Subdivision of standards
type: draw
size: 460 124
poly 152 97 348 97 348 118 152 118 thin fill=cream
text 250 108.9 "Primary standard" center bold size=7.4
text 250 99.9 "kept with greatest care; checked every 10 to 20 years" center size=6.0
arrow 250 97 250 88 navy
poly 130 67 370 67 370 88 130 88 thin fill=blue
text 250 78.9 "Secondary standard" center bold size=7.4
text 250 69.9 "close copy, kept at several places" center size=6.0
arrow 250 67 250 58 navy
poly 108 37 392 37 392 58 108 58 thin fill=green
text 250 48.9 "Tertiary standard" center bold size=7.4
text 250 39.9 "reference in laboratories and workshops" center size=6.0
arrow 250 37 250 28 navy
poly 86 7 414 7 414 28 86 28 thin fill=pink
text 250 18.9 "Working standard" center bold size=7.4
text 250 9.9 "slip gauges and gauges in daily use" center size=6.0
arrow 82 25.5 82 111.5 gold
text 76 68.9 "more" right size=6.8
text 76 59.9 "accurate" right size=6.8
:::

1. **Primary standard:** the exact definition of the unit, kept under the most careful conditions. It is used only at long intervals (10 to 20 years) to check the secondary standards.
2. **Secondary standard:** an accurate copy of the primary standard, compared with it from time to time. Kept at several places.
3. **Tertiary standard:** the first standard used for reference in laboratories and workshops. It is compared with the secondary standard.
4. **Working standard:** made of cheaper material and used daily in laboratories and on the shop floor, for example slip gauges and gauges.

By use, standards are also divided into **reference** standards, **calibration** standards, **inspection** standards and **working** standards. The unbroken chain of comparisons from the working instrument up to the national standard is called **traceability**. In India the national standards are kept by the **National Physical Laboratory (NPL), New Delhi**.

## 4.2.4 Length calibration problems

End bars are calibrated by comparing a **group of bars wrung together** with one bar of known length, and then comparing the bars **with each other**. This gives as many equations as there are unknown lengths.

:::note Example 2 (four length bars)
Four length bars A, B, C and D, each about 250 mm long, are calibrated with a calibrated metre bar that is 0.0005 mm shorter than 1 m. The four bars together have the same length as the metre bar. B is 0.0002 mm longer than A, C is 0.0004 mm longer than A, and D is 0.0001 mm shorter than A. Find the length of each bar.
A + B + C + D = 1000 − 0.0005 = 999.9995 mm.
A + (A + 0.0002) + (A + 0.0004) + (A − 0.0001) = 999.9995
4A + 0.0005 = 999.9995, so 4A = 999.9990.
**A = 249.99975 mm**, **B = 249.99995 mm**, **C = 250.00015 mm**, **D = 249.99965 mm**.
**Check:** the sum is 999.9995 mm.
:::

:::note Example 3 (three end bars)
Three 100 mm end bars A, B and C are wrung together. The stack measures 300.0032 mm on a comparator. B is longer than A by 1.4 μm and C is shorter than A by 2.0 μm. Find the actual lengths.
A + (A + 0.0014) + (A − 0.0020) = 300.0032
3A − 0.0006 = 300.0032, so A = 300.0038/3 = **100.00127 mm**.
B = 100.00127 + 0.0014 = **100.00267 mm**. C = 100.00127 − 0.0020 = **99.99927 mm**.
:::

# 4.3 Line and End Standards

- **Line standard:** the length is the distance between **two engraved lines**, for example a steel rule, the yard and the prototype metre.
- **End standard:** the length is the distance between **two flat parallel end faces**, for example slip gauges, end bars, and the ends of micrometer anvils.

| Point | Line standard | End standard |
|---|---|---|
| Principle | Distance between two lines | Distance between two end faces |
| Accuracy | About ±0.2 mm for a rule; needs a microscope for more | Up to ±0.001 mm |
| Ease of use | Quick and easy over a wide range | Takes time and skill |
| Wear | The lines do not wear, but the end of a rule does, so the zero is uncertain | The measuring faces wear |
| Parallax error | Yes | No |
| Effect of temperature | Yes, small for rough work | Important; they are used at 20 °C |
| Building a length | One scale for all lengths | Several blocks are wrung together |
| Cost | Cheap | Costly |
| Examples | Steel rule, yard, metre bar | Slip gauges, end bars, gap gauges |

**Transfer from a line standard to an end standard.** An end bar cannot be compared directly with a line standard. A **composite line standard** is used:

:::fig Composite line standard
type: draw
size: 460 80.4
poly 115 16 365 16 365 42 115 42 thin fill=blue
text 240 26.3 "950 mm end bar" center size=7.4
poly 75 16 115 16 115 42 75 42 thin fill=cream
poly 365 16 405 16 405 42 365 42 thin fill=cream
line 95 16 95 55 red
line 385 16 385 55 red
dim 95.0 61 385.0 61 "about 1 metre between the lines"
dim 75.0 7 115.0 7 "50 mm"
dim 365.0 7 405.0 7 "50 mm"
line 95 49 62 71 thin
dot 95.0 49
text 59 68.4 "line at the centre" right size=6.8
line 396 23 416 71 thin
dot 396.0 23
text 419 68.4 "end block" left size=6.8
:::

A main end bar (for example 950 mm) has two small end blocks of 50 mm wrung on its ends. Each block has a line engraved at its **centre**. The distance between the lines is then nearly 1 metre, and it is compared with the line standard. The blocks are used in **four ways** (each block turned round), so that the errors of the line positions cancel in the average. Finally the end bars are compared with one another on a comparator (Brookes level comparator).

# 4.4 Slip Gauges

**Slip gauges (gauge blocks, Johansson gauges)** are rectangular blocks of **hardened and stress-relieved high-grade steel** with two opposite faces ground and lapped **flat and parallel** to a very high accuracy. The distance between these faces is the size of the block. They were developed by **C. E. Johansson** of Sweden. The usual section is 30 mm × 10 mm for sizes up to 10 mm and 35 mm × 9 mm for larger sizes. Tungsten carbide and ceramic blocks wear less.

**Uses**

- To calibrate and set micrometers, verniers, comparators and sine bars.
- To set tools and machines accurately.
- To check gaps between parallel surfaces and to check gauges.

**Grades (Indian Standard IS 2984)**

| Grade | Use |
|---|---|
| **Grade 0** | Laboratory and inspection work of high accuracy |
| **Grade I** | Tool rooms; setting sine bars, checking gap gauges |
| **Grade II** | Workshop; setting machines and checking mechanical widths |
| **Calibration grade (00)** | Only for calibrating the other grades; the actual size is given on a chart |

## 4.4.1 Wringing

If two clean slip gauges are pressed together with a sliding and turning motion, they **stick firmly** to each other without any glue. This is **wringing**. The adhesion is due to **molecular attraction** between the very flat surfaces and to a very thin **film of oil or moisture** (about 0.006 μm). The force needed to separate them can be many times the force of the atmosphere on the face.

:::fig Wringing of two slip gauges
type: draw
size: 460 93.1
poly 34 46.1 86 46.1 86 61.1 34 61.1 thin fill=blue
poly 67.5 27.6 67.5 79.6 52.5 79.6 52.5 27.6 thin fill=cream
text 60 7 "1. place crosswise" center bold size=7
poly 144 46.1 196 46.1 196 61.1 144 61.1 thin fill=blue
poly 185.5 27.6 185.5 79.6 170.5 79.6 170.5 27.6 thin fill=cream
text 170 7 "2. slide" center bold size=7
arrow 192 73.6 208 73.6 red
poly 254 46.1 306 46.1 306 61.1 254 61.1 thin fill=blue
poly 266.9 29.9 303.7 66.7 293.1 77.3 256.3 40.5 thin fill=cream
text 280 7 "3. turn" center bold size=7
pline 285.9 87.1 289.4 86.3 292.7 85.1 296.0 83.6 299.0 81.8 301.9 79.6 304.5 77.2 306.8 74.5 308.8 71.6 310.6 68.5 311.9 65.2 red
arrow 311.9 65.2 313.6 58.9 red
poly 364 42.1 416 42.1 416 55.1 364 55.1 thin fill=blue
poly 364 56.1 416 56.1 416 69.1 364 69.1 thin fill=cream
text 390 7 "4. in line" center bold size=7
text 390 29 "side view" center italic size=6.4
text 60 81 "top view" center italic size=6.4
text 425 53 "wrung" left size=6.6
:::

**Procedure**

1. Clean both faces with a soft cloth or chamois leather.
2. Place one gauge **at right angles** across the other, so that they touch at the middle.
3. Slide with a light pressure, and then **turn through 90°** until the gauges are in line.
4. To separate them, **slide** them apart; do not pull or break them.

Because the film is so thin, the length of a stack is equal to the **sum of the sizes** of the blocks. **Protector gauges** (2 mm or 2.5 mm, of carbide) are put at the ends of the stack to take the wear.

## 4.4.2 Sets of slip gauges

| Set | Steps (mm) | Range (mm) | Pieces |
|---|---|---|---|
| **M 112** | 1.0005 | single piece | 1 |
| | 0.001 | 1.001 to 1.009 | 9 |
| | 0.01 | 1.01 to 1.49 | 49 |
| | 0.5 | 0.5 to 24.5 | 49 |
| | 25 | 25 to 100 | 4 |
| **M 87** | 0.001 | 1.001 to 1.009 | 9 |
| | 0.01 | 1.01 to 1.49 | 49 |
| | 0.5 | 0.5 to 9.5 | 19 |
| | 10 | 10 to 90 | 9 |
| | 1.005 | single piece | 1 |
| **M 45** | 0.001 | 1.001 to 1.009 | 9 |
| | 0.01 | 1.01 to 1.09 | 9 |
| | 0.1 | 1.1 to 1.9 | 9 |
| | 1 | 1 to 9 | 9 |
| | 10 | 10 to 90 | 9 |

**Rule for building a size:** use the **smallest number of gauges**. Start from the **last decimal place**, remove it with one gauge, and continue with the remaining size.

:::note Example 4 (M 87 set)
Build 58.975 mm with the M 87 set.

| Step | Gauge (mm) | Remainder (mm) |
|---|---|---|
| Third decimal | 1.005 | 57.970 |
| Second decimal | 1.47 | 56.500 |
| First decimal | 6.5 | 50.000 |
| Tens | 50 | 0 |

**1.005 + 1.47 + 6.5 + 50 = 58.975 mm** (4 gauges).
:::

:::note Example 5 (M 112 set)
Build 78.3665 mm with the M 112 set.

| Step | Gauge (mm) | Remainder (mm) |
|---|---|---|
| Fourth decimal | 1.0005 | 77.3660 |
| Third decimal | 1.006 | 76.360 |
| Second decimal | 1.36 | 75.000 |
| Last | 75 | 0 |

**1.0005 + 1.006 + 1.36 + 75 = 78.3665 mm** (4 gauges).
:::

:::note Example 6 (M 45 set)
Build 41.125 mm with the M 45 set.
41.125 − 1.005 = 40.12; − 1.02 = 39.1; − 1.1 = 38; − 8 = 30; − 30 = 0.
**1.005 + 1.02 + 1.1 + 8 + 30 = 41.125 mm** (5 gauges).
:::

:::note Example 7 (with protector gauges)
Build 65.998 mm with the M 87 set and two protector gauges of 2 mm.
Size to be built = 65.998 − 4 = 61.998 mm.
61.998 − 1.008 = 60.99; − 1.49 = 59.5; − 9.5 = 50; − 50 = 0.
**2 + 1.008 + 1.49 + 9.5 + 50 + 2 = 65.998 mm**.
:::

# 4.5 Limits of Size and Tolerance

No machine can make a part to an exact size every time. Tools wear, machines vibrate, temperatures change and operators differ. Therefore a small variation is allowed.

## 4.5.1 Definitions

:::fig Basic size, deviations and tolerance
type: draw
size: 460 101
line 60 61 410 61 navy
text 414 58.4 "zero line" left size=6.8
poly 133 75 187 75 187 95 133 95 thin fill=blue
text 160 82.5 "hole" center size=7
poly 253 28 307 28 307 46 253 46 thin fill=cream
text 280 34.5 "shaft" center size=7
line 187 95 250 95 dash
line 187 75 250 75 dash
line 307 46 356 46 dash
line 307 28 356 28 dash
dim 200.0 61 200.0 75 ""
text 204 65.4 "EI" left size=6.8
dim 240.0 61 240.0 95 ""
text 244 82.4 "ES" left size=6.8
dim 320.0 46 320.0 61 ""
text 324 50.9 "es" left size=6.8
dim 350.0 28 350.0 61 ""
text 354 36.4 "ei" left size=6.8
dim 120.0 75 120.0 95 ""
text 115 82.4 "tolerance of the hole" right size=6.8
line 116 75 133 75 thin
line 116 95 133 95 thin
dim 240.0 28 240.0 46 ""
text 235 34.4 "tolerance of the shaft" right size=6.8
line 236 46 253 46 thin
line 236 28 253 28 thin
dim 90.0 7 90.0 61 ""
text 85 30.4 "basic size" right size=6.8
line 74 7 110 7 thin
:::

- **Basic (nominal) size:** the size on the drawing to which the limits are referred. It is the same for the hole and the shaft of a pair.
- **Actual size:** the size found by measurement.
- **Limits of size:** the two extreme sizes allowed: the **high (maximum) limit** and the **low (minimum) limit**.
- **Tolerance:** the difference between the high limit and the low limit. It is always **positive**.
- **Zero line:** the line that represents the basic size in a diagram.
- **Deviation:** the algebraic difference between a size and the basic size.
  - **Upper deviation** = high limit − basic size (ES for a hole, es for a shaft).
  - **Lower deviation** = low limit − basic size (EI for a hole, ei for a shaft).
- **Fundamental deviation:** the deviation (upper or lower) that is **nearest to the zero line**. It fixes the position of the tolerance zone.
- **Hole** and **shaft:** these words mean any internal and any external feature, not only round ones.
- **Maximum material condition:** the largest shaft or the smallest hole.
- **Allowance:** the intended difference between the maximum material limits of the two parts: low limit of the hole − high limit of the shaft.

## 4.5.2 Tolerance specification

- **Unilateral tolerance:** the tolerance lies on **one side** of the basic size, for example 50^{+0.03} with the lower deviation 0. It is preferred for interchangeable work, because the maximum material limit stays the same if the tolerance is changed. The operator aims at one limit.
- **Bilateral tolerance:** the tolerance lies on **both sides** of the basic size, for example 50 ± 0.02. Used when the machine is set for the basic size in mass production.

:::fig Unilateral and bilateral tolerance zones
type: draw
size: 460 91
line 50 37.6 190 37.6 navy
poly 98 37.6 142 37.6 142 59.6 98 59.6 thin fill=blue
text 46 35 "50.00" right size=6.6
text 120 79 "Unilateral" center bold size=7.4
text 120 7 "50 (+0.03, 0)" center size=7
text 146 55 "+0.03" left size=6.6
line 250 37.6 390 37.6 navy
poly 298 26.6 342 26.6 342 48.6 298 48.6 thin fill=blue
text 246 35 "50.00" right size=6.6
text 320 79 "Bilateral" center bold size=7.4
text 320 7 "50 ± 0.02" center size=7
text 346 44 "+0.02" left size=6.6
text 346 25 "−0.02" left size=6.6
:::

**Tolerance specification in assembly.** A part does not work alone. Its tolerance must be chosen from the **function of the assembly**: the clearance needed for the oil film of a bearing, the grip needed for a press fit, or the total length of several parts in a row. Two methods are used:

1. **Complete interchangeability:** tolerances are small enough for any part to fit with any other.
2. **Statistical (partial) interchangeability:** the tolerances are a little wider, because the extreme sizes seldom meet. A very small number of assemblies does not fit.

## 4.5.3 Principle of interchangeability

If **any one part taken at random from a lot fits with any mating part taken at random**, and works correctly without filing or adjustment, the parts are **interchangeable**.

**Advantages**

- Assembly is quick and needs no skilled fitting.
- Parts can be made in different places and by specialised suppliers.
- Worn parts can be replaced easily (spare parts), so repair is cheap.
- Mass production and assembly lines become possible.
- The cost of production falls.

**Conditions:** the same standards and units everywhere, tolerances fixed for each part, processes that can hold them, and checking with limit gauges.

## 4.5.4 Selective assembly

Sometimes the fit must be closer than the machines can guarantee. In **selective assembly** the parts are made with **wide tolerances**, measured, and **sorted into groups by size**. Parts of matching groups are assembled: large shafts with large holes and small shafts with small holes.

:::fig Selective assembly: matching groups (sizes in mm)
type: draw
size: 460 83.9
poly 105 7 195 7 195 26 105 26 thin fill=white
text 150 13.9 "group A" center size=7.2
text 100 13.9 "50.00 to 50.01" right size=6.8
poly 105 27 195 27 195 46 105 46 thin fill=blue
text 150 33.9 "group B" center size=7.2
text 100 33.9 "50.01 to 50.02" right size=6.8
poly 105 47 195 47 195 66 105 66 thin fill=white
text 150 53.9 "group C" center size=7.2
text 100 53.9 "50.02 to 50.03" right size=6.8
text 150 71.9 "holes" center bold size=7.4
poly 275 7 365 7 365 26 275 26 thin fill=white
text 320 13.9 "group A" center size=7.2
text 370 13.9 "49.96 to 49.97" left size=6.8
poly 275 27 365 27 365 46 275 46 thin fill=cream
text 320 33.9 "group B" center size=7.2
text 370 33.9 "49.97 to 49.98" left size=6.8
poly 275 47 365 47 365 66 275 66 thin fill=white
text 320 53.9 "group C" center size=7.2
text 370 53.9 "49.98 to 49.99" left size=6.8
text 320 71.9 "shafts" center bold size=7.4
arrow 197.0 16.5 273.0 16.5 gold
arrow 197.0 36.5 273.0 36.5 gold
arrow 197.0 56.5 273.0 56.5 gold
:::

- **Example:** a hole of 50.00 to 50.03 mm and a shaft of 49.96 to 49.99 mm have a clearance between 0.01 and 0.07 mm. If both are sorted into three groups of 0.01 mm, the clearance in every matching pair lies only between **0.03 and 0.05 mm**.
- **Advantages:** high quality of fit with cheap machining; few rejections.
- **Limitations:** all parts must be measured and sorted; some groups may have parts left over; spare parts must come from the same group. It is used for ball bearings, pistons and cylinders, and fuel injection pumps.

| Interchangeability | Selective assembly |
|---|---|
| Any part fits any mating part | Only parts of matching groups fit |
| Close tolerance on each part | Wide tolerance on each part |
| No sorting | Measuring and sorting needed |
| Spare parts are easy to replace | The group must be known |

## 4.5.5 Cost and tolerance

:::fig Cost against tolerance
type: draw
size: 460 117.6
arrow 105 19.6 320 19.6 navy
arrow 110 15.6 110 111.6 navy
text 318 8 "tolerance" right size=7.2
text 104 105 "cost" right size=7
pline 111.2 95.6 112.8 83.1 114.3 74 115.9 67.1 117.5 61.8 119.1 57.4 120.6 53.9 122.2 50.9 123.8 48.4 125.4 46.2 126.9 44.3 128.5 42.7 130.1 41.2 131.7 39.9 133.2 38.8 134.8 37.7 136.4 36.8 137.9 35.9 139.5 35.1 141.1 34.4 142.7 33.7 144.2 33.1 145.8 32.5 147.4 32 149.0 31.5 150.5 31.1 152.1 30.6 153.7 30.2 155.3 29.8 156.8 29.5 158.4 29.2 160.0 28.8 161.5 28.5 163.1 28.2 164.7 28 166.3 27.7 167.8 27.5 169.4 27.2 171.0 27 172.6 26.8 174.1 26.6 175.7 26.4 177.3 26.2 178.9 26 180.4 25.9 182.0 25.7 183.6 25.5 185.1 25.4 186.7 25.2 188.3 25.1 189.9 25 191.4 24.8 193.0 24.7 194.6 24.6 196.2 24.5 197.7 24.4 199.3 24.2 200.9 24.1 202.5 24 204.0 23.9 205.6 23.8 207.2 23.7 208.7 23.7 210.3 23.6 211.9 23.5 213.5 23.4 215.0 23.3 216.6 23.2 218.2 23.2 219.8 23.1 221.3 23 222.9 22.9 224.5 22.9 226.1 22.8 227.6 22.7 229.2 22.7 230.8 22.6 232.3 22.5 233.9 22.5 235.5 22.4 237.1 22.4 238.6 22.3 240.2 22.3 241.8 22.2 243.4 22.2 244.9 22.1 246.5 22.1 248.1 22 249.7 22 251.2 21.9 252.8 21.9 254.4 21.8 255.9 21.8 257.5 21.7 259.1 21.7 260.7 21.7 262.2 21.6 263.8 21.6 265.4 21.5 267.0 21.5 268.5 21.5 270.1 21.4 271.7 21.4 273.3 21.4 274.8 21.3 276.4 21.3 278.0 21.3 279.5 21.2 281.1 21.2 282.7 21.2 284.3 21.1 285.8 21.1 287.4 21.1 289.0 21 290.6 21 292.1 21 293.7 21 295.3 20.9 296.9 20.9 298.4 20.9 300.0 20.8 red
pline 110.0 22.6 111.6 22.6 113.2 22.6 114.8 22.6 116.3 22.6 117.9 22.7 119.5 22.7 121.1 22.7 122.7 22.8 124.2 22.8 125.8 22.9 127.4 22.9 129.0 23 130.6 23.1 132.2 23.1 133.8 23.2 135.3 23.3 136.9 23.4 138.5 23.5 140.1 23.6 141.7 23.7 143.2 23.8 144.8 23.9 146.4 24.1 148.0 24.2 149.6 24.3 151.2 24.5 152.8 24.6 154.3 24.8 155.9 24.9 157.5 25.1 159.1 25.3 160.7 25.4 162.2 25.6 163.8 25.8 165.4 26 167.0 26.2 168.6 26.4 170.2 26.6 171.8 26.8 173.3 27 174.9 27.2 176.5 27.5 178.1 27.7 179.7 27.9 181.2 28.2 182.8 28.4 184.4 28.7 186.0 29 187.6 29.2 189.2 29.5 190.8 29.8 192.3 30.1 193.9 30.3 195.5 30.6 197.1 30.9 198.7 31.2 200.2 31.6 201.8 31.9 203.4 32.2 205.0 32.5 206.6 32.9 208.2 33.2 209.8 33.5 211.3 33.9 212.9 34.3 214.5 34.6 216.1 35 217.7 35.4 219.2 35.7 220.8 36.1 222.4 36.5 224.0 36.9 225.6 37.3 227.2 37.7 228.8 38.1 230.3 38.5 231.9 39 233.5 39.4 235.1 39.8 236.7 40.2 238.2 40.7 239.8 41.1 241.4 41.6 243.0 42.1 244.6 42.5 246.2 43 247.8 43.5 249.3 44 250.9 44.4 252.5 44.9 254.1 45.4 255.7 45.9 257.2 46.5 258.8 47 260.4 47.5 262.0 48 263.6 48.5 265.2 49.1 266.8 49.6 268.3 50.2 269.9 50.7 271.5 51.3 273.1 51.9 274.7 52.4 276.2 53 277.8 53.6 279.4 54.2 281.0 54.8 282.6 55.4 284.2 56 285.8 56.6 287.3 57.2 288.9 57.8 290.5 58.4 292.1 59.1 293.7 59.7 295.2 60.3 296.8 61 298.4 61.7 300.0 62.3 blue
pline 113.2 83.4 114.8 75.1 116.3 68.7 117.9 63.7 119.4 59.7 121.0 56.3 122.5 53.5 124.1 51.2 125.7 49.1 127.2 47.4 128.8 45.8 130.3 44.5 131.9 43.3 133.4 42.2 135.0 41.3 136.6 40.5 138.1 39.7 139.7 39 141.2 38.4 142.8 37.9 144.3 37.4 145.9 36.9 147.4 36.5 149.0 36.2 150.6 35.9 152.1 35.6 153.7 35.3 155.2 35.1 156.8 34.9 158.3 34.7 159.9 34.6 161.5 34.5 163.0 34.4 164.6 34.3 166.1 34.2 167.7 34.2 169.2 34.1 170.8 34.1 172.4 34.1 173.9 34.1 175.5 34.1 177.0 34.2 178.6 34.2 180.1 34.3 181.7 34.4 183.2 34.5 184.8 34.6 186.4 34.7 187.9 34.8 189.5 34.9 191.0 35.1 192.6 35.2 194.1 35.4 195.7 35.6 197.3 35.8 198.8 36 200.4 36.2 201.9 36.4 203.5 36.6 205.0 36.8 206.6 37 208.2 37.3 209.7 37.5 211.3 37.8 212.8 38.1 214.4 38.3 215.9 38.6 217.5 38.9 219.1 39.2 220.6 39.5 222.2 39.8 223.7 40.1 225.3 40.5 226.8 40.8 228.4 41.1 229.9 41.5 231.5 41.8 233.1 42.2 234.6 42.5 236.2 42.9 237.7 43.3 239.3 43.7 240.8 44.1 242.4 44.5 244.0 44.9 245.5 45.3 247.1 45.7 248.6 46.1 250.2 46.6 251.7 47 253.3 47.4 254.9 47.9 256.4 48.4 258.0 48.8 259.5 49.3 261.1 49.8 262.6 50.2 264.2 50.7 265.8 51.2 267.3 51.7 268.9 52.2 270.4 52.7 272.0 53.2 273.5 53.8 275.1 54.3 276.6 54.8 278.2 55.4 279.8 55.9 281.3 56.5 282.9 57 284.4 57.6 286.0 58.2 287.5 58.7 289.1 59.3 290.7 59.9 292.2 60.5 293.8 61.1 295.3 61.7 296.9 62.3 298.4 62.9 300.0 63.6 dash
line 172 19.6 172 34.1 thin
dot 172.0 34.1
text 172 7 "best tolerance" center size=6.6
line 126 45.4 160 91.6 thin
dot 126.0 45.4
text 163 89 "cost of making" left size=6.8
line 288 57.5 330 67.6 thin
dot 288.0 57.5
text 333 65 "cost of failure and repair" left size=6.8
line 296 62 330 49.6 thin
dot 296.0 62
text 333 47 "total cost" left size=6.8
:::

- A **smaller tolerance costs more**: better machines, more operations (grinding, lapping), slower feeds, skilled operators, more inspection and more rejection. The cost rises very steeply when the tolerance becomes close to the capability of the process.
- A **large tolerance costs less** to make, but the assembly may work badly, and the cost of failures and repair rises.
- The best tolerance is therefore the **largest one that still satisfies the function**.

## 4.5.6 Compound tolerances

A **compound tolerance** is a tolerance on a dimension that depends on the tolerances of **more than one other dimension**.

:::fig Compound tolerance: L depends on a, h and the angle
type: draw
size: 460 128
poly 120 30.6 300 30.6 300 100.6 210 100.6 thin fill=blue
dim 120.0 18.6 300.0 18.6 ""
text 210 7 "b ± Tb" center size=7
dim 210.0 110.6 300.0 110.6 ""
text 255 116 "a ± Ta" center size=7
dim 314.0 30.6 314.0 100.6 ""
text 320 63 "h ± Th" left size=7
text 152 70 "L ?" right bold size=8
pline 150.0 30.6 149.9 32.7 149.7 34.8 149.3 36.8 148.8 38.9 148.2 40.9 147.4 42.8 146.5 44.7 145.4 46.5 144.3 48.2 navy
text 158 36 "θ ± Tθ" left size=7
:::

In the figure, the length L of the slope side depends on the tolerance of the length a, of the height h and of the angle θ. The largest L is found when all of them are at the limits that increase it, and the smallest L when they are at the opposite limits. Such dimensions should be avoided, or only the necessary ones should have a tolerance, because the errors add up.

## 4.5.7 Accumulation of tolerances

When several dimensions are placed **end to end in a chain**, their tolerances **add up**. This is the **accumulation (build-up) of tolerances**.

:::fig Accumulation of tolerances and how to avoid it
type: draw
size: 460 114
poly 40 34.6 96 34.6 96 90.6 40 90.6 thin fill=blue
dim 40.0 20.6 96.0 20.6 ""
text 68 10 "30 ± 0.1" center size=6.6
line 40 34.6 40 17.6 thin
poly 96 41.6 152 41.6 152 83.6 96 83.6 thin fill=blue
dim 96.0 20.6 152.0 20.6 ""
text 124 10 "30 ± 0.1" center size=6.6
line 96 41.6 96 17.6 thin
poly 152 48.6 208 48.6 208 76.6 152 76.6 thin fill=blue
dim 152.0 20.6 208.0 20.6 ""
text 180 10 "30 ± 0.1" center size=6.6
line 152 48.6 152 17.6 thin
line 208 48.6 208 17.6 thin
text 124 102 "chain: errors add up" center bold size=7.2
poly 262 40.6 318 40.6 318 96.6 262 96.6 thin fill=green
dim 262.0 32.6 318.0 32.6 ""
text 322 30 "30 ± 0.1" left size=6.6
line 318 40.6 318 30.6 thin
poly 318 47.6 374 47.6 374 89.6 318 89.6 thin fill=green
dim 262.0 21.6 374.0 21.6 ""
text 378 19 "60 ± 0.1" left size=6.6
line 374 47.6 374 19.6 thin
poly 374 54.6 430 54.6 430 82.6 374 82.6 thin fill=green
dim 262.0 10.6 430.0 10.6 ""
text 434 8 "90 ± 0.1" left size=6.6
line 430 54.6 430 8.6 thin
line 262 40.6 262 7.6 red
text 258 7 "datum" right size=6.6
text 346 102 "from one datum: no build-up" center bold size=7.2
:::

If L = L_{1} + L_{2} + L_{3} with tolerances ±T_{1}, ±T_{2} and ±T_{3}, then the tolerance on L is **±(T_{1} + T_{2} + T_{3})** in the worst case.

**How to avoid it:** give all dimensions from **one common datum surface** (baseline dimensioning), and do not give both the chain and the overall dimension with tolerances.

:::note Example 8 (accumulation of tolerances)
Three steps of a shaft are each 30 ± 0.1 mm long. Find the limits of the total length (a) with chain dimensions, (b) if the end face is dimensioned from the datum as 90 ± 0.1 mm.
(a) L = 90 ± (0.1 + 0.1 + 0.1) = 90 ± 0.3 mm: from **89.7 to 90.3 mm**.
(b) The total length is controlled directly: from **89.9 to 90.1 mm**.
:::

# 4.6 Fits

A **fit** is the relation between two mating parts (hole and shaft) that results from the **difference of their sizes before assembly**.

## 4.6.1 Types of fits

:::fig Tolerance zones of the three types of fits (line = basic size)
type: draw
size: 460 97
line 29 49.6 141 49.6 navy
poly 45 49.6 81 49.6 81 63.6 45 63.6 thin fill=blue
text 63 54.2 "hole" center size=6.8
poly 89 25.6 125 25.6 125 39.6 89 39.6 thin fill=cream
text 107 30.2 "shaft" center size=6.8
text 85 85 "Clearance fit" center bold size=7.4
text 85 7 "always a gap" center italic size=6.8
line 179 31.6 291 31.6 navy
poly 195 31.6 231 31.6 231 45.6 195 45.6 thin fill=blue
text 213 36.2 "hole" center size=6.8
poly 239 53.6 275 53.6 275 67.6 239 67.6 thin fill=cream
text 257 58.2 "shaft" center size=6.8
text 235 85 "Interference fit" center bold size=7.4
text 235 7 "always a grip" center italic size=6.8
line 329 39.6 441 39.6 navy
poly 345 39.6 381 39.6 381 55.6 345 55.6 thin fill=blue
text 363 45.2 "hole" center size=6.8
poly 389 31.6 425 31.6 425 47.6 389 47.6 thin fill=cream
text 407 37.2 "shaft" center size=6.8
text 385 85 "Transition fit" center bold size=7.4
text 385 7 "small gap or small grip" center italic size=6.8
:::

**1. Clearance fit.** The **smallest hole is larger than the largest shaft**, so there is always a gap. The shaft can turn or slide.

- Minimum clearance = low limit of hole − high limit of shaft.
- Maximum clearance = high limit of hole − low limit of shaft.
- Kinds: slide fit, easy slide fit, running fit, loose running fit. Uses: shaft in a bearing, spindle in a bush, sliding gears.

**2. Interference fit.** The **smallest shaft is larger than the largest hole**, so there is always an interference. The parts are joined by force or by heating.

- Minimum interference = low limit of shaft − high limit of hole.
- Maximum interference = high limit of shaft − low limit of hole.
- Kinds: press (force) fit, driving fit, shrink fit. Uses: bearing bushes in housings, railway wheels and tyres on axles, cylinder liners.

**3. Transition fit.** The tolerance zones of the hole and the shaft **overlap**, so there may be a small clearance or a small interference.

- Kinds: push fit, wringing (tap) fit. Uses: pulleys, gears and couplings with keys, dowel pins, ball bearings on shafts.

:::note Example 9 (find the type of fit)
Find the type of fit and the limits of clearance or interference for a hole of 25.000 to 25.021 mm with these shafts: (a) 24.980 to 24.993 mm, (b) 25.022 to 25.035 mm, (c) 25.002 to 25.015 mm.
(a) Minimum clearance = 25.000 − 24.993 = **0.007 mm**; maximum = 25.021 − 24.980 = **0.041 mm**. **Clearance fit** (H7/g6).
(b) Minimum interference = 25.022 − 25.021 = **0.001 mm**; maximum = 25.035 − 25.000 = **0.035 mm**. **Interference fit** (H7/p6).
(c) Maximum clearance = 25.021 − 25.002 = **0.019 mm**; maximum interference = 25.015 − 25.000 = **0.015 mm**. **Transition fit** (H7/k6).
:::

## 4.6.2 Hole basis and shaft basis systems

:::fig Hole basis and shaft basis systems
type: draw
size: 460 113
line 28 57.6 216 57.6 navy
text 120 101 "Hole basis" center bold size=7.6
poly 35 57.6 69 57.6 69 75.6 35 75.6 thin fill=blue
text 52 64.2 "hole" center size=6.6
poly 79 35.6 113 35.6 113 49.6 79 49.6 thin fill=cream
text 96 40.2 "shaft" center size=6.6
text 96 7 "clearance" center size=6.2
poly 125 55.6 159 55.6 159 69.6 125 69.6 thin fill=cream
text 142 60.2 "shaft" center size=6.6
text 142 7 "transition" center size=6.2
poly 171 77.6 205 77.6 205 91.6 171 91.6 thin fill=cream
text 188 82.2 "shaft" center size=6.6
text 188 7 "interference" center size=6.2
line 263 57.6 451 57.6 navy
text 355 101 "Shaft basis" center bold size=7.6
poly 270 42.6 304 42.6 304 57.6 270 57.6 thin fill=cream
text 287 47.7 "shaft" center size=6.6
poly 314 65.6 348 65.6 348 79.6 314 79.6 thin fill=blue
text 331 70.2 "hole" center size=6.6
text 331 7 "clearance" center size=6.2
poly 360 43.6 394 43.6 394 59.6 360 59.6 thin fill=blue
text 377 49.2 "hole" center size=6.6
text 377 7 "transition" center size=6.2
poly 406 21.6 440 21.6 440 35.6 406 35.6 thin fill=blue
text 423 26.2 "hole" center size=6.6
text 423 7 "interference" center size=6.2
:::

| Hole basis system | Shaft basis system |
|---|---|
| Size of the **hole is kept constant** (H hole, lower deviation 0) | Size of the **shaft is kept constant** (h shaft, upper deviation 0) |
| Different fits are obtained by changing the shaft | Different fits are obtained by changing the hole |
| **Preferred**, because holes are made with fixed-size tools (drills, reamers), while shafts are easy to turn and grind to any size | Used when several parts with different fits are mounted on one bright, long shaft |
| Fewer tools and gauges are needed | More reamers and gauges are needed |

# 4.7 Indian Standard System of Limits and Fits (IS 919)

The Indian Standard follows the ISO system. It covers sizes up to 3150 mm and gives:

- **25 fundamental deviations**, shown by letters: **capital letters A to ZC for holes** and **small letters a to zc for shafts**. (28 letters are used in the ISO system.)
- **18 grades of tolerance**, IT01, IT0, IT1 to IT16 (ISO now goes up to IT18). They fix the **size of the tolerance zone**. A larger number means a larger tolerance.

:::fig Positions of the tolerance zones (line = basic size)
type: draw
size: 460 128
line 14 62.6 232 62.6 navy
poly 19.5 102.6 28.5 102.6 28.5 110.6 19.5 110.6 thin fill=blue
text 24 113 "A" center bold size=6.2
poly 31.9 95.6 40.9 95.6 40.9 103.6 31.9 103.6 thin fill=blue
text 36.4 106 "B" center bold size=6.2
poly 44.3 89.6 53.3 89.6 53.3 97.6 44.3 97.6 thin fill=blue
text 48.8 100 "C" center bold size=6.2
poly 56.7 82.6 65.7 82.6 65.7 90.6 56.7 90.6 thin fill=blue
text 61.2 93 "D" center bold size=6.2
poly 69.1 76.6 78.1 76.6 78.1 84.6 69.1 84.6 thin fill=blue
text 73.6 87 "E" center bold size=6.2
poly 81.5 71.6 90.5 71.6 90.5 79.6 81.5 79.6 thin fill=blue
text 86 82 "F" center bold size=6.2
poly 93.9 66.6 102.9 66.6 102.9 74.6 93.9 74.6 thin fill=blue
text 98.4 77 "G" center bold size=6.2
poly 106.3 62.6 115.3 62.6 115.3 70.6 106.3 70.6 thin fill=blue
text 110.8 73 "H" center bold size=6.2
poly 118.7 58.6 127.7 58.6 127.7 66.6 118.7 66.6 thin fill=green
text 123.2 73 "JS" center bold size=6.2
poly 131.1 51.6 140.1 51.6 140.1 59.6 131.1 59.6 thin fill=blue
text 135.6 44 "K" center bold size=6.2
poly 143.5 48.6 152.5 48.6 152.5 56.6 143.5 56.6 thin fill=blue
text 148 41 "M" center bold size=6.2
poly 155.9 44.6 164.9 44.6 164.9 52.6 155.9 52.6 thin fill=blue
text 160.4 37 "N" center bold size=6.2
poly 168.3 40.6 177.3 40.6 177.3 48.6 168.3 48.6 thin fill=blue
text 172.8 33 "P" center bold size=6.2
poly 180.7 35.6 189.7 35.6 189.7 43.6 180.7 43.6 thin fill=blue
text 185.2 28 "R" center bold size=6.2
poly 193.1 29.6 202.1 29.6 202.1 37.6 193.1 37.6 thin fill=blue
text 197.6 22 "S" center bold size=6.2
poly 205.5 23.6 214.5 23.6 214.5 31.6 205.5 31.6 thin fill=blue
text 210 16 "T" center bold size=6.2
poly 217.9 16.6 226.9 16.6 226.9 24.6 217.9 24.6 thin fill=blue
text 222.4 9 "U" center bold size=6.2
text 124 116 "Holes" center bold size=7.4
line 249 62.6 467 62.6 navy
poly 254.5 14.6 263.5 14.6 263.5 22.6 254.5 22.6 thin fill=cream
text 259 7 "a" center bold size=6.2
poly 266.9 21.6 275.9 21.6 275.9 29.6 266.9 29.6 thin fill=cream
text 271.4 14 "b" center bold size=6.2
poly 279.3 27.6 288.3 27.6 288.3 35.6 279.3 35.6 thin fill=cream
text 283.8 20 "c" center bold size=6.2
poly 291.7 34.6 300.7 34.6 300.7 42.6 291.7 42.6 thin fill=cream
text 296.2 27 "d" center bold size=6.2
poly 304.1 40.6 313.1 40.6 313.1 48.6 304.1 48.6 thin fill=cream
text 308.6 33 "e" center bold size=6.2
poly 316.5 45.6 325.5 45.6 325.5 53.6 316.5 53.6 thin fill=cream
text 321 38 "f" center bold size=6.2
poly 328.9 50.6 337.9 50.6 337.9 58.6 328.9 58.6 thin fill=cream
text 333.4 43 "g" center bold size=6.2
poly 341.3 54.6 350.3 54.6 350.3 62.6 341.3 62.6 thin fill=cream
text 345.8 47 "h" center bold size=6.2
poly 353.7 58.6 362.7 58.6 362.7 66.6 353.7 66.6 thin fill=green
text 358.2 47 "js" center bold size=6.2
poly 366.1 65.6 375.1 65.6 375.1 73.6 366.1 73.6 thin fill=cream
text 370.6 76 "k" center bold size=6.2
poly 378.5 68.6 387.5 68.6 387.5 76.6 378.5 76.6 thin fill=cream
text 383 79 "m" center bold size=6.2
poly 390.9 72.6 399.9 72.6 399.9 80.6 390.9 80.6 thin fill=cream
text 395.4 83 "n" center bold size=6.2
poly 403.3 76.6 412.3 76.6 412.3 84.6 403.3 84.6 thin fill=cream
text 407.8 87 "p" center bold size=6.2
poly 415.7 81.6 424.7 81.6 424.7 89.6 415.7 89.6 thin fill=cream
text 420.2 92 "r" center bold size=6.2
poly 428.1 87.6 437.1 87.6 437.1 95.6 428.1 95.6 thin fill=cream
text 432.6 98 "s" center bold size=6.2
poly 440.5 93.6 449.5 93.6 449.5 101.6 440.5 101.6 thin fill=cream
text 445 104 "t" center bold size=6.2
poly 452.9 100.6 461.9 100.6 461.9 108.6 452.9 108.6 thin fill=cream
text 457.4 111 "u" center bold size=6.2
text 359 116 "Shafts" center bold size=7.4
:::

- **H hole:** lower deviation = 0. **h shaft:** upper deviation = 0.
- Shafts **a to g** give clearance with an H hole, **js to n** give transition fits, and **p to zc** give interference fits.

**Standard tolerance unit**

**i = 0.45 D^{1/3} + 0.001 D** (i in μm, D in mm)

where D is the **geometric mean of the diameter step**, D = √(D_{1}D_{2}). Steps used: 10 to 18, 18 to 30, 30 to 50, 50 to 80, 80 to 120 mm and so on.

| Grade | IT5 | IT6 | IT7 | IT8 | IT9 | IT10 | IT11 | IT12 |
|---|---|---|---|---|---|---|---|---|
| Tolerance | 7i | 10i | 16i | 25i | 40i | 64i | 100i | 160i |

**Fundamental deviations of some shafts (μm):** d: −16 D^{0.44}; e: −11 D^{0.41}; f: −5.5 D^{0.41}; g: −2.5 D^{0.34}; h: 0.

**Use of the grades:** IT01 to IT4 for gauges; IT5 to IT7 for precision parts by grinding and fine boring; IT8 to IT11 for turning, milling and drilling; IT12 to IT16 for casting, forging and rolling.

**Designation of a fit:** the basic size, the hole symbol and grade, and the shaft symbol and grade, for example **50 H8/f7**: basic size 50 mm, hole with deviation H and grade 8, shaft with deviation f and grade 7.

:::note Example 10 (limits for 25 H7/g6)
Find the limits, the tolerances and the type of fit for 25 H7/g6. The diameter step is 18 to 30 mm. Upper deviation of the g shaft = −2.5 D^{0.34}.
D = √(18 × 30) = 23.24 mm.
i = 0.45 × 23.24^{1/3} + 0.001 × 23.24 = 1.284 + 0.023 = **1.307 μm**.
IT7 = 16 × 1.307 = 20.9, taken as **21 μm**. IT6 = 10 × 1.307 = 13.1, taken as **13 μm**.
**Hole H7:** lower deviation 0, so the limits are **25.000 and 25.021 mm**.
**Shaft g6:** upper deviation = −2.5 × 23.24^{0.34} = −7.3, taken as −7 μm; lower deviation = −7 − 13 = −20 μm. The limits are **24.993 and 24.980 mm**.
Minimum clearance = **0.007 mm**, maximum clearance = **0.041 mm**: a **clearance fit**.
:::

:::note Example 11 (limits for 60 H8/f7)
Find the limits and the fit for 60 H8/f7. The diameter step is 50 to 80 mm. Upper deviation of the f shaft = −5.5 D^{0.41}.
D = √(50 × 80) = 63.25 mm. i = 0.45 × 63.25^{1/3} + 0.001 × 63.25 = 1.793 + 0.063 = **1.856 μm**.
IT8 = 25i = **46 μm**. IT7 = 16i = 29.7, taken as **30 μm**.
**Hole H8:** **60.000 to 60.046 mm**.
**Shaft f7:** upper deviation = −5.5 × 63.25^{0.41} = −30 μm; lower deviation = −60 μm. Limits **59.970 and 59.940 mm**.
Minimum clearance = **0.030 mm**, maximum clearance = 60.046 − 59.940 = **0.106 mm**: a **clearance (running) fit**.
:::

# 4.8 Practice (with answers)

:::panel
1. **Is a steel rule a line or an end standard?** A line standard.
2. **At what temperature are slip gauges used?** 20 °C.
3. **Build 29.758 mm with the M 87 set.** 1.008 + 1.25 + 7.5 + 20.
4. **Hole 40.00 to 40.05, shaft 39.92 to 39.95. Find the clearances.** 0.05 and 0.13 mm.
5. **Hole 30.00 to 30.02, shaft 30.03 to 30.05. Which fit?** Interference: 0.01 to 0.05 mm.
6. **Size 20 ± 0.05. Find the tolerance.** 0.10 mm.
7. **i = 1.5 μm. Find IT8.** 25 × 1.5 = 37.5 μm.
8. **What is the lower deviation of an H hole?** Zero.
9. **Which system keeps the hole constant?** The hole basis system.
10. **Two parts of 20 ± 0.1 in a chain. Find the total tolerance.** ±0.2 mm.
:::

# Quick Revision

:::panel
- Metrology: science of measurement. Measurement: comparison with a standard.
- Metre 1960: 1650763.73 wavelengths of Kr-86. Metre 1983: light in 1/299792458 s.
- Primary, secondary, tertiary, working standards. NPL keeps the Indian standards.
- Line standard: between lines. End standard: between end faces.
- Slip gauges stick by wringing: molecular attraction and a thin film. Start from the last decimal.
- Tolerance = high limit − low limit. Unilateral: one side. Bilateral: both sides.
- Interchangeability: any part fits. Selective assembly: sorted groups.
- Fits: clearance, interference, transition. Hole basis (H) is preferred.
- i = 0.45 D^{1/3} + 0.001 D. IT6 = 10i, IT7 = 16i, IT8 = 25i.
:::

# 4.9 Important Exam Questions

:::panel
1. Define metrology. State its objectives and explain its classification.
2. Explain the imperial standard yard and the international prototype metre with sketches.
3. Explain the wavelength standard and its advantages over material standards.
4. Explain the subdivision of standards (primary to working).
5. Problems on the calibration of length bars.
6. Differentiate between line and end standards. How is a line standard transferred to an end standard?
7. What are slip gauges? Explain wringing with sketches.
8. Build given sizes with the M 112, M 87 and M 45 sets.
9. Define limits, tolerance, deviation, fundamental deviation and allowance.
10. Explain unilateral and bilateral tolerance, compound tolerance and accumulation of tolerances.
11. Explain interchangeability and selective assembly.
12. Explain the relation between cost and tolerance.
13. Explain the types of fits with sketches and examples.
14. Differentiate between the hole basis and the shaft basis systems.
15. Find the limits, the tolerances and the type of fit for given H7/g6 and H8/f7 fits.
:::

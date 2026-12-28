---
code: 1BPHEE102
subject: Physics of Electrical Engineering Materials
scheme: VTU 2025 Scheme
module: 1
title: Dielectric and Magnetic Materials
syllabus: Dielectrics: electrical polarization mechanisms, internal fields in solids (qualitative), Clausius-Mossotti relation (derivation) and its implications, properties and frequency dependence of dielectric constant, dielectric loss, solid, liquid and gaseous dielectrics, applications in capacitors, transformers (oils), SF6 in high voltage. Magnetic materials: classification, Weiss molecular field theory of ferromagnetism (qualitative), Curie temperature, hysteresis and domain theory, energy loss, hard and soft ferromagnetic materials, transformer cores, armature, inductors and chokes, permanent magnets, numerical problems.
---

# 1.1 Dielectrics: Introduction

A **dielectric** is an electrical insulator that can be **polarised by an electric field**. It has almost no free electrons. Its charges are bound to atoms and can only move a very small distance. So a dielectric stores electrical energy but does not conduct current.

:::fig Capacitor without and with a dielectric
type: draw
size: 460 121.6
poly 40.0 35.6 46.0 35.6 46.0 115.6 40.0 115.6 thin fill=pink
poly 174.0 35.6 180.0 35.6 180.0 115.6 174.0 115.6 thin fill=blue
text 33.0 43 "+" center bold size=7.6
text 187.0 43 "−" center bold size=7.6
text 33.0 58 "+" center bold size=7.6
text 187.0 58 "−" center bold size=7.6
text 33.0 73 "+" center bold size=7.6
text 187.0 73 "−" center bold size=7.6
text 33.0 88 "+" center bold size=7.6
text 187.0 88 "−" center bold size=7.6
text 33.0 103 "+" center bold size=7.6
text 187.0 103 "−" center bold size=7.6
arrow 50.0 48.6 170.0 48.6 red
arrow 50.0 66.6 170.0 66.6 red
arrow 50.0 84.6 170.0 84.6 red
arrow 50.0 102.6 170.0 102.6 red
text 110.0 21 "field E_{0} between the plates" center size=6.8
text 110.0 7 "vacuum: C_{0}" center bold size=7
poly 260.0 35.6 266.0 35.6 266.0 115.6 260.0 115.6 thin fill=pink
poly 394.0 35.6 400.0 35.6 400.0 115.6 394.0 115.6 thin fill=blue
text 253.0 43 "+" center bold size=7.6
text 407.0 43 "−" center bold size=7.6
text 253.0 58 "+" center bold size=7.6
text 407.0 58 "−" center bold size=7.6
text 253.0 73 "+" center bold size=7.6
text 407.0 73 "−" center bold size=7.6
text 253.0 88 "+" center bold size=7.6
text 407.0 88 "−" center bold size=7.6
text 253.0 103 "+" center bold size=7.6
text 407.0 103 "−" center bold size=7.6
poly 274.0 37.6 386.0 37.6 386.0 113.6 274.0 113.6 thin fill=white
poly 300.0 48.6 299.7 49.6 298.8 50.6 297.4 51.4 295.5 52.1 293.3 52.5 291.0 52.6 288.7 52.5 286.5 52.1 284.6 51.4 283.2 50.6 282.3 49.6 282.0 48.6 282.3 47.6 283.2 46.6 284.6 45.8 286.5 45.1 288.7 44.7 291.0 44.6 293.3 44.7 295.5 45.1 297.4 45.8 298.8 46.6 299.7 47.6 thin fill=cream
text 286.4 46 "−" center bold size=6.4
text 295.6 46 "+" center bold size=6.4
poly 326.0 48.6 325.7 49.6 324.8 50.6 323.4 51.4 321.5 52.1 319.3 52.5 317.0 52.6 314.7 52.5 312.5 52.1 310.6 51.4 309.2 50.6 308.3 49.6 308.0 48.6 308.3 47.6 309.2 46.6 310.6 45.8 312.5 45.1 314.7 44.7 317.0 44.6 319.3 44.7 321.5 45.1 323.4 45.8 324.8 46.6 325.7 47.6 thin fill=cream
text 312.4 46 "−" center bold size=6.4
text 321.6 46 "+" center bold size=6.4
poly 352.0 48.6 351.7 49.6 350.8 50.6 349.4 51.4 347.5 52.1 345.3 52.5 343.0 52.6 340.7 52.5 338.5 52.1 336.6 51.4 335.2 50.6 334.3 49.6 334.0 48.6 334.3 47.6 335.2 46.6 336.6 45.8 338.5 45.1 340.7 44.7 343.0 44.6 345.3 44.7 347.5 45.1 349.4 45.8 350.8 46.6 351.7 47.6 thin fill=cream
text 338.4 46 "−" center bold size=6.4
text 347.6 46 "+" center bold size=6.4
poly 378.0 48.6 377.7 49.6 376.8 50.6 375.4 51.4 373.5 52.1 371.3 52.5 369.0 52.6 366.7 52.5 364.5 52.1 362.6 51.4 361.2 50.6 360.3 49.6 360.0 48.6 360.3 47.6 361.2 46.6 362.6 45.8 364.5 45.1 366.7 44.7 369.0 44.6 371.3 44.7 373.5 45.1 375.4 45.8 376.8 46.6 377.7 47.6 thin fill=cream
text 364.4 46 "−" center bold size=6.4
text 373.6 46 "+" center bold size=6.4
poly 300.0 66.6 299.7 67.6 298.8 68.6 297.4 69.4 295.5 70.1 293.3 70.5 291.0 70.6 288.7 70.5 286.5 70.1 284.6 69.4 283.2 68.6 282.3 67.6 282.0 66.6 282.3 65.6 283.2 64.6 284.6 63.8 286.5 63.1 288.7 62.7 291.0 62.6 293.3 62.7 295.5 63.1 297.4 63.8 298.8 64.6 299.7 65.6 thin fill=cream
text 286.4 64 "−" center bold size=6.4
text 295.6 64 "+" center bold size=6.4
poly 326.0 66.6 325.7 67.6 324.8 68.6 323.4 69.4 321.5 70.1 319.3 70.5 317.0 70.6 314.7 70.5 312.5 70.1 310.6 69.4 309.2 68.6 308.3 67.6 308.0 66.6 308.3 65.6 309.2 64.6 310.6 63.8 312.5 63.1 314.7 62.7 317.0 62.6 319.3 62.7 321.5 63.1 323.4 63.8 324.8 64.6 325.7 65.6 thin fill=cream
text 312.4 64 "−" center bold size=6.4
text 321.6 64 "+" center bold size=6.4
poly 352.0 66.6 351.7 67.6 350.8 68.6 349.4 69.4 347.5 70.1 345.3 70.5 343.0 70.6 340.7 70.5 338.5 70.1 336.6 69.4 335.2 68.6 334.3 67.6 334.0 66.6 334.3 65.6 335.2 64.6 336.6 63.8 338.5 63.1 340.7 62.7 343.0 62.6 345.3 62.7 347.5 63.1 349.4 63.8 350.8 64.6 351.7 65.6 thin fill=cream
text 338.4 64 "−" center bold size=6.4
text 347.6 64 "+" center bold size=6.4
poly 378.0 66.6 377.7 67.6 376.8 68.6 375.4 69.4 373.5 70.1 371.3 70.5 369.0 70.6 366.7 70.5 364.5 70.1 362.6 69.4 361.2 68.6 360.3 67.6 360.0 66.6 360.3 65.6 361.2 64.6 362.6 63.8 364.5 63.1 366.7 62.7 369.0 62.6 371.3 62.7 373.5 63.1 375.4 63.8 376.8 64.6 377.7 65.6 thin fill=cream
text 364.4 64 "−" center bold size=6.4
text 373.6 64 "+" center bold size=6.4
poly 300.0 84.6 299.7 85.6 298.8 86.6 297.4 87.4 295.5 88.1 293.3 88.5 291.0 88.6 288.7 88.5 286.5 88.1 284.6 87.4 283.2 86.6 282.3 85.6 282.0 84.6 282.3 83.6 283.2 82.6 284.6 81.8 286.5 81.1 288.7 80.7 291.0 80.6 293.3 80.7 295.5 81.1 297.4 81.8 298.8 82.6 299.7 83.6 thin fill=cream
text 286.4 82 "−" center bold size=6.4
text 295.6 82 "+" center bold size=6.4
poly 326.0 84.6 325.7 85.6 324.8 86.6 323.4 87.4 321.5 88.1 319.3 88.5 317.0 88.6 314.7 88.5 312.5 88.1 310.6 87.4 309.2 86.6 308.3 85.6 308.0 84.6 308.3 83.6 309.2 82.6 310.6 81.8 312.5 81.1 314.7 80.7 317.0 80.6 319.3 80.7 321.5 81.1 323.4 81.8 324.8 82.6 325.7 83.6 thin fill=cream
text 312.4 82 "−" center bold size=6.4
text 321.6 82 "+" center bold size=6.4
poly 352.0 84.6 351.7 85.6 350.8 86.6 349.4 87.4 347.5 88.1 345.3 88.5 343.0 88.6 340.7 88.5 338.5 88.1 336.6 87.4 335.2 86.6 334.3 85.6 334.0 84.6 334.3 83.6 335.2 82.6 336.6 81.8 338.5 81.1 340.7 80.7 343.0 80.6 345.3 80.7 347.5 81.1 349.4 81.8 350.8 82.6 351.7 83.6 thin fill=cream
text 338.4 82 "−" center bold size=6.4
text 347.6 82 "+" center bold size=6.4
poly 378.0 84.6 377.7 85.6 376.8 86.6 375.4 87.4 373.5 88.1 371.3 88.5 369.0 88.6 366.7 88.5 364.5 88.1 362.6 87.4 361.2 86.6 360.3 85.6 360.0 84.6 360.3 83.6 361.2 82.6 362.6 81.8 364.5 81.1 366.7 80.7 369.0 80.6 371.3 80.7 373.5 81.1 375.4 81.8 376.8 82.6 377.7 83.6 thin fill=cream
text 364.4 82 "−" center bold size=6.4
text 373.6 82 "+" center bold size=6.4
poly 300.0 102.6 299.7 103.6 298.8 104.6 297.4 105.4 295.5 106.1 293.3 106.5 291.0 106.6 288.7 106.5 286.5 106.1 284.6 105.4 283.2 104.6 282.3 103.6 282.0 102.6 282.3 101.6 283.2 100.6 284.6 99.8 286.5 99.1 288.7 98.7 291.0 98.6 293.3 98.7 295.5 99.1 297.4 99.8 298.8 100.6 299.7 101.6 thin fill=cream
text 286.4 100 "−" center bold size=6.4
text 295.6 100 "+" center bold size=6.4
poly 326.0 102.6 325.7 103.6 324.8 104.6 323.4 105.4 321.5 106.1 319.3 106.5 317.0 106.6 314.7 106.5 312.5 106.1 310.6 105.4 309.2 104.6 308.3 103.6 308.0 102.6 308.3 101.6 309.2 100.6 310.6 99.8 312.5 99.1 314.7 98.7 317.0 98.6 319.3 98.7 321.5 99.1 323.4 99.8 324.8 100.6 325.7 101.6 thin fill=cream
text 312.4 100 "−" center bold size=6.4
text 321.6 100 "+" center bold size=6.4
poly 352.0 102.6 351.7 103.6 350.8 104.6 349.4 105.4 347.5 106.1 345.3 106.5 343.0 106.6 340.7 106.5 338.5 106.1 336.6 105.4 335.2 104.6 334.3 103.6 334.0 102.6 334.3 101.6 335.2 100.6 336.6 99.8 338.5 99.1 340.7 98.7 343.0 98.6 345.3 98.7 347.5 99.1 349.4 99.8 350.8 100.6 351.7 101.6 thin fill=cream
text 338.4 100 "−" center bold size=6.4
text 347.6 100 "+" center bold size=6.4
poly 378.0 102.6 377.7 103.6 376.8 104.6 375.4 105.4 373.5 106.1 371.3 106.5 369.0 106.6 366.7 106.5 364.5 106.1 362.6 105.4 361.2 104.6 360.3 103.6 360.0 102.6 360.3 101.6 361.2 100.6 362.6 99.8 364.5 99.1 366.7 98.7 369.0 98.6 371.3 98.7 373.5 99.1 375.4 99.8 376.8 100.6 377.7 101.6 thin fill=cream
text 364.4 100 "−" center bold size=6.4
text 373.6 100 "+" center bold size=6.4
text 330.0 21 "dipoles inside weaken the field" center size=6.8
text 330.0 7 "with dielectric: C = ε_{r}C_{0}" center bold size=7
:::

| Quantity | Meaning | Relation |
|---|---|---|
| Dipole moment μ | Charge × distance between +q and −q | μ = qd (C m) |
| Polarization P | Dipole moment per unit volume | P = Nμ (C/m^{2}) |
| Dielectric constant ε_{r} | Permittivity relative to vacuum | ε_{r} = ε/ε_{0} = C/C_{0} |
| Susceptibility χ_{e} | How easily it is polarised | χ_{e} = ε_{r} − 1 |
| Electric displacement D | Total flux density | D = ε_{0}E + P = ε_{0}ε_{r}E |
| Polarizability α | Dipole moment of one atom per unit field | μ = αE_{i} (F m^{2}) |

:::panel
P = ε_{0}(ε_{r} − 1)E and P = NαE_{i} (N = atoms per m^{3}, E_{i} = internal field)
:::

**Polar dielectrics** have permanent dipoles (H_{2}O, HCl, nitrobenzene). In **non-polar dielectrics** the centres of the positive and negative charge are at the same point (H_{2}, N_{2}, CO_{2}, paraffin); dipoles appear only in a field.

:::note Example 1 (field, polarization and capacitance)
A capacitor has plates of 100 cm^{2} at a distance of 1 mm and a dielectric of ε_{r} = 5. The voltage is 100 V. Find C, E, P and D.
C = ε_{0}ε_{r}A/d = 8.854 × 10^{−12} × 5 × 10^{−2}/10^{−3} = **443 pF**. E = V/d = **10^{5} V/m**.
P = ε_{0}(ε_{r} − 1)E = 8.854 × 10^{−12} × 4 × 10^{5} = **3.54 μC/m^{2}**. D = ε_{0}ε_{r}E = **4.43 μC/m^{2}**.
:::

# 1.2 Electrical Polarization Mechanisms

:::fig Four mechanisms of polarization
type: draw
size: 460 129
circle 60.0 97.6 17.0 thin fill=blue
circle 60.0 97.6 4.0 thin fill=pink
text 60.0 95 "+" center bold size=6.4
circle 56.0 41.6 17.0 thin fill=blue
circle 64.0 41.6 4.0 thin fill=pink
text 64.0 39 "+" center bold size=6.4
text 60.0 7 "electronic" center bold size=7
circle 145.0 97.6 6.5 thin fill=pink
text 145.0 95 "+" center bold size=7
circle 165.0 97.6 8.5 thin fill=blue
text 165.0 95 "−" center bold size=7
circle 185.0 97.6 6.5 thin fill=pink
text 185.0 95 "+" center bold size=7
circle 205.0 97.6 8.5 thin fill=blue
text 205.0 95 "−" center bold size=7
circle 147.2 41.6 6.5 thin fill=pink
text 147.2 39 "+" center bold size=7
circle 162.8 41.6 8.5 thin fill=blue
text 162.8 39 "−" center bold size=7
circle 187.2 41.6 6.5 thin fill=pink
text 187.2 39 "+" center bold size=7
circle 202.8 41.6 8.5 thin fill=blue
text 202.8 39 "−" center bold size=7
text 175.0 7 "ionic" center bold size=7
poly 267.4 117 266.3 117 265.1 116.4 263.8 115.2 262.5 113.5 261.3 111.4 260.2 109 259.5 106.5 259.0 104.1 258.9 101.9 259.2 100.1 259.7 98.9 260.6 98.2 261.7 98.2 262.9 98.8 264.2 100 265.5 101.7 266.7 103.8 267.8 106.2 268.5 108.7 269.0 111.1 269.1 113.3 268.8 115.1 268.3 116.3 thin fill=cream
text 262.4 100.7 "−" center bold size=6.4
text 265.6 109.3 "+" center bold size=6.4
poly 280.6 104.2 281.3 103.3 282.5 102.8 284.3 102.5 286.5 102.6 288.9 103.1 291.4 103.8 293.8 104.9 295.9 106.1 297.6 107.4 298.8 108.7 299.4 109.9 299.4 111 298.7 111.9 297.5 112.4 295.7 112.7 293.5 112.6 291.1 112.1 288.6 111.4 286.2 110.3 284.1 109.1 282.4 107.8 281.2 106.5 280.6 105.3 thin fill=cream
text 294.3 106.6 "−" center bold size=6.4
text 285.7 103.4 "+" center bold size=6.4
poly 322.4 99.9 323.0 100.9 323.1 102.3 322.7 104 321.9 106 320.6 108.1 319.1 110.2 317.3 112.1 315.4 113.7 313.6 114.8 312.0 115.5 310.6 115.7 309.6 115.3 309.0 114.3 308.9 112.9 309.3 111.2 310.1 109.2 311.4 107.1 312.9 105 314.7 103.1 316.6 101.5 318.4 100.4 320.0 99.7 321.4 99.5 thin fill=cream
text 313.0 108.5 "−" center bold size=6.4
text 319.0 101.5 "+" center bold size=6.4
poly 257.6 95.3 257.0 94.3 256.9 92.9 257.3 91.2 258.1 89.2 259.4 87.1 260.9 85 262.7 83.1 264.6 81.5 266.4 80.4 268.0 79.7 269.4 79.5 270.4 79.9 271.0 80.9 271.1 82.3 270.7 84 269.9 86 268.6 88.1 267.1 90.2 265.3 92.1 263.4 93.7 261.6 94.8 260.0 95.5 258.6 95.7 thin fill=cream
text 267.0 81.5 "−" center bold size=6.4
text 261.0 88.5 "+" center bold size=6.4
poly 299.4 91 298.7 91.9 297.5 92.4 295.7 92.7 293.5 92.6 291.1 92.1 288.6 91.4 286.2 90.3 284.1 89.1 282.4 87.8 281.2 86.5 280.6 85.3 280.6 84.2 281.3 83.3 282.5 82.8 284.3 82.5 286.5 82.6 288.9 83.1 291.4 83.8 293.8 84.9 295.9 86.1 297.6 87.4 298.8 88.7 299.4 89.9 thin fill=cream
text 285.7 83.4 "−" center bold size=6.4
text 294.3 86.6 "+" center bold size=6.4
poly 312.6 78.2 313.7 78.2 314.9 78.8 316.2 80 317.5 81.7 318.7 83.8 319.8 86.2 320.5 88.7 321.0 91.1 321.1 93.3 320.8 95.1 320.3 96.3 319.4 97 318.3 97 317.1 96.4 315.8 95.2 314.5 93.5 313.3 91.4 312.2 89 311.5 86.5 311.0 84.1 310.9 81.9 311.2 80.1 311.7 78.9 thin fill=cream
text 317.6 89.3 "−" center bold size=6.4
text 314.4 80.7 "+" center bold size=6.4
poly 273.8 53.7 273.2 54.6 272.1 55.4 270.3 55.8 268.2 56 265.7 55.9 263.2 55.5 260.7 54.8 258.4 53.9 256.5 52.9 255.1 51.8 254.3 50.6 254.2 49.5 254.8 48.6 255.9 47.8 257.7 47.4 259.8 47.2 262.3 47.3 264.8 47.7 267.3 48.4 269.6 49.3 271.5 50.3 272.9 51.4 273.7 52.6 thin fill=cream
text 259.5 48 "−" center bold size=6.4
text 268.5 50 "+" center bold size=6.4
poly 299.8 49.9 299.7 50.9 298.9 52.1 297.5 53.2 295.5 54.1 293.2 55 290.7 55.5 288.1 55.9 285.7 55.9 283.5 55.6 281.8 55.1 280.7 54.3 280.2 53.3 280.3 52.3 281.1 51.1 282.5 50 284.5 49.1 286.8 48.2 289.3 47.7 291.9 47.3 294.3 47.3 296.5 47.6 298.2 48.1 299.3 48.9 thin fill=cream
text 285.5 49.8 "−" center bold size=6.4
text 294.5 48.2 "+" center bold size=6.4
poly 325.7 54.2 325.1 55.1 323.8 55.8 322.1 56.2 319.9 56.2 317.5 56 315.0 55.5 312.5 54.7 310.3 53.7 308.4 52.5 307.1 51.3 306.4 50.1 306.3 49 306.9 48.1 308.2 47.4 309.9 47 312.1 47 314.5 47.2 317.0 47.7 319.5 48.5 321.7 49.5 323.6 50.7 324.9 51.9 325.6 53.1 thin fill=cream
text 311.6 47.8 "−" center bold size=6.4
text 320.4 50.2 "+" center bold size=6.4
poly 273.7 29.2 273.6 30.3 272.9 31.4 271.5 32.6 269.7 33.8 267.4 34.7 265.0 35.5 262.4 36 260.0 36.2 257.8 36.1 256.1 35.6 254.9 34.9 254.3 34 254.4 32.9 255.1 31.8 256.5 30.6 258.3 29.4 260.6 28.5 263.0 27.7 265.6 27.2 268.0 27 270.2 27.1 271.9 27.6 273.1 28.3 thin fill=cream
text 259.5 30.1 "−" center bold size=6.4
text 268.5 27.9 "+" center bold size=6.4
poly 299.9 33 299.4 34 298.3 34.8 296.6 35.4 294.5 35.7 292.0 35.8 289.4 35.6 286.9 35.1 284.6 34.3 282.6 33.4 281.1 32.4 280.3 31.3 280.1 30.2 280.6 29.2 281.7 28.4 283.4 27.8 285.5 27.5 288.0 27.4 290.6 27.6 293.1 28.1 295.4 28.9 297.4 29.8 298.9 30.8 299.7 31.9 thin fill=cream
text 285.4 28.4 "−" center bold size=6.4
text 294.6 29.6 "+" center bold size=6.4
poly 325.9 30.2 325.7 31.3 324.9 32.4 323.4 33.4 321.4 34.3 319.1 35.1 316.6 35.6 314.0 35.8 311.5 35.7 309.4 35.4 307.7 34.8 306.6 34 306.1 33 306.3 31.9 307.1 30.8 308.6 29.8 310.6 28.9 312.9 28.1 315.4 27.6 318.0 27.4 320.5 27.5 322.6 27.8 324.3 28.4 325.4 29.2 thin fill=cream
text 311.4 29.6 "−" center bold size=6.4
text 320.6 28.4 "+" center bold size=6.4
text 290.0 7 "orientational" center bold size=7
poly 369.0 81.6 441.0 81.6 441.0 113.6 369.0 113.6 thin fill=white
line 393.0 81.6 393.0 113.6 thin
line 417.0 81.6 417.0 113.6 thin
text 385.0 88 "+" center bold size=6.8
text 377.0 88 "−" center bold size=6.8
text 385.0 102 "+" center bold size=6.8
text 377.0 102 "−" center bold size=6.8
text 409.0 88 "+" center bold size=6.8
text 401.0 88 "−" center bold size=6.8
text 409.0 102 "+" center bold size=6.8
text 401.0 102 "−" center bold size=6.8
text 433.0 88 "+" center bold size=6.8
text 425.0 88 "−" center bold size=6.8
text 433.0 102 "+" center bold size=6.8
text 425.0 102 "−" center bold size=6.8
poly 369.0 25.6 441.0 25.6 441.0 57.6 369.0 57.6 thin fill=white
line 393.0 25.6 393.0 57.6 thin
line 417.0 25.6 417.0 57.6 thin
text 389.5 32 "+" center bold size=6.8
text 372.5 32 "−" center bold size=6.8
text 389.5 46 "+" center bold size=6.8
text 372.5 46 "−" center bold size=6.8
text 413.5 32 "+" center bold size=6.8
text 396.5 32 "−" center bold size=6.8
text 413.5 46 "+" center bold size=6.8
text 396.5 46 "−" center bold size=6.8
text 437.5 32 "+" center bold size=6.8
text 420.5 32 "−" center bold size=6.8
text 437.5 46 "+" center bold size=6.8
text 420.5 46 "−" center bold size=6.8
text 405.0 7 "space charge" center bold size=7
text 8.0 117 "E = 0" left size=7
text 8.0 65 "with E" left size=7
arrow 36.0 67.6 58.0 67.6 red
:::

| Mechanism | Cause | Formula, temperature | Example |
|---|---|---|---|
| **Electronic** | The electron cloud moves relative to the nucleus | α_{e} = 4πε_{0}R^{3}; does not depend on T | All materials; inert gases |
| **Ionic** | Positive and negative ions move apart | α_{i} = (e^{2}/ω_{0}^{2})(1/M + 1/m); almost independent of T | NaCl, KBr |
| **Orientational** | Permanent dipoles turn into the field | α_{o} = μ^{2}/(3kT); **falls when T rises** | H_{2}O, HCl |
| **Space charge** | Charges collect at grain boundaries and electrodes | Grows with T | Ceramics, ferrites |

The **total polarizability** is α = α_{e} + α_{i} + α_{o} + α_{s}. The total polarization is P = P_{e} + P_{i} + P_{o} + P_{s}.

**Electronic polarizability (short derivation).** An atom has a nucleus +Ze and an electron cloud −Ze of radius R. In the field E the cloud moves by x. The force ZeE pulls the nucleus away from the centre of the cloud. The part of the cloud inside radius x pulls it back with (Ze)(Zex^{3}/R^{3})/(4πε_{0}x^{2}). In equilibrium:

ZeE = Z^{2}e^{2}x/(4πε_{0}R^{3}), so x = 4πε_{0}R^{3}E/(Ze)

The dipole moment is μ_{e} = Zex = **4πε_{0}R^{3}E = α_{e}E**. So a large atom is easily polarised.

:::note Example 2 (electronic polarizability of helium)
Helium has ε_{r} = 1.0000684 at 0 °C and 1 atm, where N = 2.687 × 10^{25} m^{−3}. Find the polarizability and the radius of the atom.
α_{e} = ε_{0}(ε_{r} − 1)/N = 8.854 × 10^{−12} × 6.84 × 10^{−5}/2.687 × 10^{25} = **2.25 × 10^{−41} F m^{2}**.
R = (α_{e}/4πε_{0})^{1/3} = (2.25 × 10^{−41}/1.113 × 10^{−10})^{1/3} = **5.9 × 10^{−11} m = 0.059 nm**.
:::

# 1.3 Internal Field in Solids

In a gas the atoms are far apart, and each atom feels only the applied field E. In a solid or liquid each atom also feels the **field of the dipoles around it**. The total field at the place of an atom is the **internal field** or **local field E_{i}**.

:::fig Lorentz sphere round an atom in a polarised dielectric
type: draw
size: 460 140
poly 70.0 21.6 76.0 21.6 76.0 113.6 70.0 113.6 thin fill=pink
poly 344.0 21.6 350.0 21.6 350.0 113.6 344.0 113.6 thin fill=blue
poly 92.0 23.6 328.0 23.6 328.0 111.6 92.0 111.6 thin fill=cream
circle 210.0 67.6 30.0 thin fill=white
circle 210.0 67.6 3.0 thin fill=pink
text 62.0 29 "+" center bold size=7.6
text 358.0 29 "−" center bold size=7.6
text 98.0 29 "−" center bold size=7
text 322.0 29 "+" center bold size=7
text 62.0 47 "+" center bold size=7.6
text 358.0 47 "−" center bold size=7.6
text 98.0 47 "−" center bold size=7
text 322.0 47 "+" center bold size=7
text 62.0 65 "+" center bold size=7.6
text 358.0 65 "−" center bold size=7.6
text 98.0 65 "−" center bold size=7
text 322.0 65 "+" center bold size=7
text 62.0 83 "+" center bold size=7.6
text 358.0 83 "−" center bold size=7.6
text 98.0 83 "−" center bold size=7
text 322.0 83 "+" center bold size=7
text 62.0 101 "+" center bold size=7.6
text 358.0 101 "−" center bold size=7.6
text 98.0 101 "−" center bold size=7
text 322.0 101 "+" center bold size=7
text 226.1 45.8 "−" center bold size=7
text 193.9 45.8 "+" center bold size=7
text 233.5 56.4 "−" center bold size=7
text 186.5 56.4 "+" center bold size=7
text 233.5 73.6 "−" center bold size=7
text 186.5 73.6 "+" center bold size=7
text 226.1 84.2 "−" center bold size=7
text 193.9 84.2 "+" center bold size=7
poly 139.0 93.6 138.7 94.6 137.8 95.6 136.4 96.4 134.5 97.1 132.3 97.5 130.0 97.6 127.7 97.5 125.5 97.1 123.6 96.4 122.2 95.6 121.3 94.6 121.0 93.6 121.3 92.6 122.2 91.6 123.6 90.8 125.5 90.1 127.7 89.7 130.0 89.6 132.3 89.7 134.5 90.1 136.4 90.8 137.8 91.6 138.7 92.6 thin fill=cream
text 125.4 91 "−" center bold size=6.4
text 134.6 91 "+" center bold size=6.4
poly 139.0 67.6 138.7 68.6 137.8 69.6 136.4 70.4 134.5 71.1 132.3 71.5 130.0 71.6 127.7 71.5 125.5 71.1 123.6 70.4 122.2 69.6 121.3 68.6 121.0 67.6 121.3 66.6 122.2 65.6 123.6 64.8 125.5 64.1 127.7 63.7 130.0 63.6 132.3 63.7 134.5 64.1 136.4 64.8 137.8 65.6 138.7 66.6 thin fill=cream
text 125.4 65 "−" center bold size=6.4
text 134.6 65 "+" center bold size=6.4
poly 139.0 41.6 138.7 42.6 137.8 43.6 136.4 44.4 134.5 45.1 132.3 45.5 130.0 45.6 127.7 45.5 125.5 45.1 123.6 44.4 122.2 43.6 121.3 42.6 121.0 41.6 121.3 40.6 122.2 39.6 123.6 38.8 125.5 38.1 127.7 37.7 130.0 37.6 132.3 37.7 134.5 38.1 136.4 38.8 137.8 39.6 138.7 40.6 thin fill=cream
text 125.4 39 "−" center bold size=6.4
text 134.6 39 "+" center bold size=6.4
poly 177.0 97.6 176.7 98.6 175.8 99.6 174.4 100.4 172.5 101.1 170.3 101.5 168.0 101.6 165.7 101.5 163.5 101.1 161.6 100.4 160.2 99.6 159.3 98.6 159.0 97.6 159.3 96.6 160.2 95.6 161.6 94.8 163.5 94.1 165.7 93.7 168.0 93.6 170.3 93.7 172.5 94.1 174.4 94.8 175.8 95.6 176.7 96.6 thin fill=cream
text 163.4 95 "−" center bold size=6.4
text 172.6 95 "+" center bold size=6.4
poly 177.0 35.6 176.7 36.6 175.8 37.6 174.4 38.4 172.5 39.1 170.3 39.5 168.0 39.6 165.7 39.5 163.5 39.1 161.6 38.4 160.2 37.6 159.3 36.6 159.0 35.6 159.3 34.6 160.2 33.6 161.6 32.8 163.5 32.1 165.7 31.7 168.0 31.6 170.3 31.7 172.5 32.1 174.4 32.8 175.8 33.6 176.7 34.6 thin fill=cream
text 163.4 33 "−" center bold size=6.4
text 172.6 33 "+" center bold size=6.4
poly 261.0 97.6 260.7 98.6 259.8 99.6 258.4 100.4 256.5 101.1 254.3 101.5 252.0 101.6 249.7 101.5 247.5 101.1 245.6 100.4 244.2 99.6 243.3 98.6 243.0 97.6 243.3 96.6 244.2 95.6 245.6 94.8 247.5 94.1 249.7 93.7 252.0 93.6 254.3 93.7 256.5 94.1 258.4 94.8 259.8 95.6 260.7 96.6 thin fill=cream
text 247.4 95 "−" center bold size=6.4
text 256.6 95 "+" center bold size=6.4
poly 261.0 35.6 260.7 36.6 259.8 37.6 258.4 38.4 256.5 39.1 254.3 39.5 252.0 39.6 249.7 39.5 247.5 39.1 245.6 38.4 244.2 37.6 243.3 36.6 243.0 35.6 243.3 34.6 244.2 33.6 245.6 32.8 247.5 32.1 249.7 31.7 252.0 31.6 254.3 31.7 256.5 32.1 258.4 32.8 259.8 33.6 260.7 34.6 thin fill=cream
text 247.4 33 "−" center bold size=6.4
text 256.6 33 "+" center bold size=6.4
poly 299.0 93.6 298.7 94.6 297.8 95.6 296.4 96.4 294.5 97.1 292.3 97.5 290.0 97.6 287.7 97.5 285.5 97.1 283.6 96.4 282.2 95.6 281.3 94.6 281.0 93.6 281.3 92.6 282.2 91.6 283.6 90.8 285.5 90.1 287.7 89.7 290.0 89.6 292.3 89.7 294.5 90.1 296.4 90.8 297.8 91.6 298.7 92.6 thin fill=cream
text 285.4 91 "−" center bold size=6.4
text 294.6 91 "+" center bold size=6.4
poly 299.0 67.6 298.7 68.6 297.8 69.6 296.4 70.4 294.5 71.1 292.3 71.5 290.0 71.6 287.7 71.5 285.5 71.1 283.6 70.4 282.2 69.6 281.3 68.6 281.0 67.6 281.3 66.6 282.2 65.6 283.6 64.8 285.5 64.1 287.7 63.7 290.0 63.6 292.3 63.7 294.5 64.1 296.4 64.8 297.8 65.6 298.7 66.6 thin fill=cream
text 285.4 65 "−" center bold size=6.4
text 294.6 65 "+" center bold size=6.4
poly 299.0 41.6 298.7 42.6 297.8 43.6 296.4 44.4 294.5 45.1 292.3 45.5 290.0 45.6 287.7 45.5 285.5 45.1 283.6 44.4 282.2 43.6 281.3 42.6 281.0 41.6 281.3 40.6 282.2 39.6 283.6 38.8 285.5 38.1 287.7 37.7 290.0 37.6 292.3 37.7 294.5 38.1 296.4 38.8 297.8 39.6 298.7 40.6 thin fill=cream
text 285.4 39 "−" center bold size=6.4
text 294.6 39 "+" center bold size=6.4
arrow 214.0 67.6 232.0 67.6 red
line 210.0 67.6 210.0 125.6 thin
dot 210.0 67.6
text 210.0 128 "atom, field E_{i}" center size=6.8
arrow 180.0 9.6 240.0 9.6 red
text 246.0 7 "E" left bold size=7.4
:::

Lorentz imagined a small **sphere** cut out round the atom. The field at the centre has four parts:

1. E_{0}: field of the charges on the plates.
2. E_{1}: field of the polarization charges on the outer faces of the dielectric. E_{0} + E_{1} is the average field **E** in the material.
3. E_{2}: field of the polarization charges on the surface of the sphere. It is **P/(3ε_{0})**.
4. E_{3}: field of the dipoles inside the sphere. It is zero for a cubic crystal because of the symmetry.

:::panel
**Lorentz field: E_{i} = E + P/(3ε_{0})**
In general: E_{i} = E + γP/ε_{0}, where the constant γ depends on the crystal structure (γ = 1/3 for cubic)
:::

The internal field is **larger** than the applied field, because the neighbours help to polarise the atom.

# 1.4 Clausius-Mossotti Relation

This relation connects a quantity that can be measured (**dielectric constant**) with a property of the atom (**polarizability**).

**Derivation.** Consider a cubic, non-polar solid with N atoms per unit volume.

Dipole moment of one atom: μ = αE_{i}. Polarization: P = NαE_{i} ... (1)

Internal field: E_{i} = E + P/(3ε_{0}) ... (2)

From the definition of the dielectric constant: P = ε_{0}(ε_{r} − 1)E, so E = P/[ε_{0}(ε_{r} − 1)] ... (3)

Put (3) into (2): E_{i} = P/[ε_{0}(ε_{r} − 1)] + P/(3ε_{0}) = (P/3ε_{0}) × [3/(ε_{r} − 1) + 1]

E_{i} = (P/3ε_{0}) × (ε_{r} + 2)/(ε_{r} − 1) ... (4)

From (1): P = Nα × (P/3ε_{0}) × (ε_{r} + 2)/(ε_{r} − 1). Cancel P:

:::panel
**(ε_{r} − 1)/(ε_{r} + 2) = Nα/(3ε_{0})**
:::

**Implications**

- The polarizability of an atom can be found by measuring ε_{r} and the density.
- With N = N_{A}ρ/M: [(ε_{r} − 1)/(ε_{r} + 2)] × M/ρ = N_{A}α/(3ε_{0}). This **molar polarizability** does not depend on pressure or phase for a non-polar material.
- For a gas ε_{r} + 2 ≈ 3, so ε_{r} − 1 = Nα/ε_{0}, the simple result without internal field.
- When Nα/(3ε_{0}) comes close to 1, ε_{r} becomes very large: **polarization without a field** (ferroelectric materials such as BaTiO_{3}).
- At optical frequency ε_{r} = n^{2}: (n^{2} − 1)/(n^{2} + 2) = Nα_{e}/(3ε_{0}) (Lorentz-Lorenz relation).
- **Limits:** it is not valid for polar liquids such as water, and not for non-cubic crystals.

:::note Example 3 (Clausius-Mossotti relation)
Sulphur has ε_{r} = 3.75, density 2070 kg/m^{3} and atomic weight 32.07. Find its electronic polarizability.
N = N_{A}ρ/M = 6.022 × 10^{26} × 2070/32.07 = 3.89 × 10^{28} m^{−3}.
α = (3ε_{0}/N)(ε_{r} − 1)/(ε_{r} + 2) = (3 × 8.854 × 10^{−12}/3.89 × 10^{28}) × 2.75/5.75 = **3.27 × 10^{−40} F m^{2}**.
:::

# 1.5 Properties and Frequency Dependence of the Dielectric Constant

**Properties of a good dielectric:** high resistivity, high dielectric strength, suitable ε_{r}, low dielectric loss, good heat conduction, no moisture absorption, mechanical strength, long life.

In an alternating field the dipoles must follow the changing direction. Each mechanism has its own largest frequency (**relaxation frequency**). Above it, this mechanism does not contribute any more, so **ε_{r} falls in steps when the frequency rises**.

:::fig Dielectric constant and loss against frequency
type: draw
size: 460 136
arrow 56 18.6 446 18.6 navy
arrow 56 18.6 56 122.6 navy
pline 60.0 112.6 62.2 112.6 64.5 112.6 66.8 112.6 69.0 112.6 71.2 112.6 73.5 112.6 75.8 112.6 78.0 112.6 80.2 112.6 82.5 112.6 84.8 112.6 87.0 112.6 89.2 112.6 91.5 112.6 93.8 112.6 96.0 112.5 98.2 112.5 100.5 112.4 102.8 112.4 105.0 112.2 107.2 112.1 109.5 111.8 111.8 111.5 114.0 110.9 116.2 110.2 118.5 109.2 120.8 108 123.0 106.4 125.3 104.6 127.5 102.6 129.8 100.6 132.0 98.8 134.2 97.2 136.5 96 138.8 95 141.0 94.3 143.2 93.7 145.5 93.4 147.8 93.1 150.0 93 152.2 92.8 154.5 92.8 156.8 92.7 159.0 92.7 161.2 92.6 163.5 92.6 165.8 92.6 168.0 92.6 170.2 92.6 172.5 92.6 174.8 92.6 177.0 92.6 179.2 92.6 181.5 92.6 183.8 92.6 186.0 92.6 188.2 92.6 190.5 92.6 192.8 92.6 195.0 92.6 197.2 92.6 199.5 92.6 201.8 92.6 204.0 92.6 206.2 92.6 208.5 92.6 210.8 92.6 213.0 92.6 215.2 92.6 217.5 92.6 219.8 92.6 222.0 92.6 224.3 92.6 226.5 92.6 228.8 92.6 231.0 92.6 233.2 92.6 235.5 92.6 237.8 92.6 240.0 92.5 242.2 92.5 244.5 92.5 246.8 92.4 249.0 92.3 251.2 92.2 253.5 92 255.8 91.7 258.0 91.2 260.2 90.6 262.5 89.7 264.8 88.6 267.0 87 269.2 85.2 271.5 83 273.8 80.6 276.0 78.2 278.2 76 280.5 74.2 282.8 72.6 285.0 71.5 287.2 70.6 289.5 70 291.8 69.5 294.0 69.2 296.2 69 298.5 68.9 300.8 68.8 303.0 68.7 305.2 68.7 307.5 68.6 309.8 68.6 312.0 68.6 314.2 68.6 316.5 68.6 318.8 68.5 321.0 68.5 323.2 68.4 325.5 68.4 327.8 68.2 330.0 68.1 332.3 67.8 334.5 67.4 336.8 66.9 339.0 66.2 341.2 65.4 343.5 64.3 345.8 63 348.0 61.6 350.2 60.2 352.5 58.9 354.8 57.8 357.0 57 359.2 56.3 361.5 55.8 363.8 55.4 366.0 55.1 368.2 55 370.5 54.8 372.8 54.8 375.0 54.7 377.3 54.6 379.5 54.6 381.8 54.6 384.0 54.5 386.2 54.5 388.5 54.4 390.8 54.3 393.0 54.1 395.2 53.9 397.5 53.6 399.8 53.2 402.0 52.6 404.2 51.8 406.5 50.9 408.8 49.8 411.0 48.6 413.2 47.4 415.5 46.3 417.8 45.4 420.0 44.6 422.3 44 424.5 43.6 426.8 43.3 429.0 43.1 431.2 42.9 blue
pline 60.0 18.6 62.2 18.6 64.5 18.6 66.8 18.6 69.0 18.6 71.2 18.6 73.5 18.6 75.8 18.6 78.0 18.6 80.2 18.6 82.5 18.6 84.8 18.6 87.0 18.6 89.2 18.6 91.5 18.6 93.8 18.6 96.0 18.6 98.2 18.6 100.5 18.6 102.8 18.7 105.0 18.8 107.2 18.9 109.5 19.3 111.8 20 114.0 21.1 116.2 22.7 118.5 24.7 120.8 26.9 123.0 29 125.3 30.5 127.5 31 129.8 30.5 132.0 29 134.2 26.9 136.5 24.7 138.8 22.7 141.0 21.1 143.2 20 145.5 19.3 147.8 18.9 150.0 18.8 152.2 18.7 154.5 18.6 156.8 18.6 159.0 18.6 161.2 18.6 163.5 18.6 165.8 18.6 168.0 18.6 170.2 18.6 172.5 18.6 174.8 18.6 177.0 18.6 179.2 18.6 181.5 18.6 183.8 18.6 186.0 18.6 188.2 18.6 190.5 18.6 192.8 18.6 195.0 18.6 197.2 18.6 199.5 18.6 201.8 18.6 204.0 18.6 206.2 18.6 208.5 18.6 210.8 18.6 213.0 18.6 215.2 18.6 217.5 18.6 219.8 18.6 222.0 18.6 224.3 18.6 226.5 18.6 228.8 18.6 231.0 18.6 233.2 18.6 235.5 18.6 237.8 18.6 240.0 18.6 242.2 18.6 244.5 18.6 246.8 18.6 249.0 18.7 251.2 18.8 253.5 19 255.8 19.5 258.0 20.3 260.2 21.6 262.5 23.5 264.8 25.9 267.0 28.6 269.2 31.1 271.5 32.8 273.8 33.5 276.0 32.8 278.2 31.1 280.5 28.6 282.8 25.9 285.0 23.5 287.2 21.6 289.5 20.3 291.8 19.5 294.0 19 296.2 18.8 298.5 18.7 300.8 18.6 303.0 18.6 305.2 18.6 307.5 18.6 309.8 18.6 312.0 18.6 314.2 18.6 316.5 18.6 318.8 18.6 321.0 18.6 323.2 18.6 325.5 18.7 327.8 18.8 330.0 19.1 332.3 19.6 334.5 20.4 336.8 21.5 339.0 22.9 341.2 24.4 343.5 25.9 345.8 26.9 348.0 27.3 350.2 26.9 352.5 25.9 354.8 24.4 357.0 22.9 359.2 21.5 361.5 20.4 363.8 19.6 366.0 19.1 368.2 18.8 370.5 18.7 372.8 18.6 375.0 18.6 377.3 18.6 379.5 18.6 381.8 18.6 384.0 18.6 386.2 18.6 388.5 18.7 390.8 18.8 393.0 19 395.2 19.5 397.5 20.1 399.8 21.1 402.0 22.3 404.2 23.6 406.5 24.8 408.8 25.7 411.0 26 413.2 25.7 415.5 24.8 417.8 23.6 420.0 22.3 422.3 21.1 424.5 20.1 426.8 19.5 429.0 19 431.2 18.8 red
line 105 18.6 105 15.6 thin
text 105 7 "10^{2}" center size=6.6
line 195 18.6 195 15.6 thin
text 195 7 "10^{6}" center size=6.6
line 285 18.6 285 15.6 thin
text 285 7 "10^{10}" center size=6.6
line 375 18.6 375 15.6 thin
text 375 7 "10^{14}" center size=6.6
text 450 16 "f (Hz)" left size=6.8
text 60 124 "ε_{r}′" left size=7.4
text 93.5 117.8 "space charge" center size=6.6
text 235.8 97.8 "orientational" center size=6.6
text 334 73.9 "ionic" center size=6.6
text 413 59.9 "electronic" center size=6.6
text 163.5 26 "loss ε_{r}″" left size=6.8
:::

| Frequency | Mechanisms that still work |
|---|---|
| Below about 10^{3} Hz (power, audio) | All four |
| 10^{3} to 10^{10} Hz (radio, microwave) | Electronic, ionic, orientational |
| 10^{10} to 10^{13} Hz (infrared) | Electronic, ionic |
| About 10^{15} Hz (visible, ultraviolet) | Only electronic |

Example: water has ε_{r} = 80 at low frequency, but only n^{2} = 1.77 for visible light.

**Complex dielectric constant:** ε_{r}* = ε_{r}′ − jε_{r}″. The real part ε_{r}′ shows the stored energy. The imaginary part ε_{r}″ shows the energy that is lost as heat. The loss has a **peak at each relaxation frequency**.

# 1.6 Dielectric Loss

**Dielectric loss** is the electrical energy that is changed into **heat** in a dielectric in an alternating field.

:::fig Loss angle of a dielectric
type: draw
size: 460 137
arrow 90.0 37.6 200.0 37.6 navy
text 204.0 35 "V" left bold size=7.6
arrow 90.0 37.6 90.0 125.6 blue
text 85.0 123 "I_{C}" right size=7.4
arrow 90.0 37.6 116.0 125.6 red
text 120.0 125 "I" left size=7.4
arrow 90.0 37.6 116.0 37.6 gold
text 112.0 25 "I_{R}" center size=7.2
pline 116.0 37.6 116.0 125.6 90.0 125.6 cons
pline 102.5 79.8 101.6 80 100.8 80.3 99.9 80.5 99.0 80.7 98.1 80.8 97.2 81 96.3 81.1 95.4 81.3 94.5 81.4 93.6 81.5 92.7 81.5 91.8 81.6 90.9 81.6 90.0 81.6 thin
text 97.6 87.5 "δ" center size=6.8
pline 112.0 37.6 111.9 39.6 111.6 41.6 111.2 43.6 110.5 45.5 109.7 47.3 108.8 49.1 107.6 50.8 106.3 52.3 104.9 53.8 103.4 55.1 101.7 56.2 100.0 57.2 98.2 58 96.2 58.7 thin
text 114.0 52.9 "φ" center size=6.8
text 130.0 7 "phasor diagram" center bold size=7
pline 270.0 113.6 270.0 86.6 navy
pline 270.0 68.6 270.0 41.6 navy
circle 270.0 77.6 9 fill=white
pline 265.0 77.6 265.6 78.7 266.2 79.7 266.9 80.4 267.5 80.6 268.1 80.4 268.8 79.7 269.4 78.7 270.0 77.6 270.6 76.5 271.2 75.5 271.9 74.8 272.5 74.6 273.1 74.8 273.8 75.5 274.4 76.5 275.0 77.6 navy
text 263.6 87.6 "+" center bold size=7.6
text 284.0 75 "V" left size=7.2
pline 270.0 113.6 340.0 113.6 400.0 113.6 navy
pline 270.0 41.6 340.0 41.6 400.0 41.6 navy
pline 340.0 113.6 340.0 79.6 navy
pline 340.0 75.6 340.0 41.6 navy
pline 332.0 79.6 348.0 79.6 thick
pline 332.0 75.6 348.0 75.6 thick
text 354.0 75 "C" left size=7.2
pline 400.0 113.6 400.0 90.6 403.6 88.4 396.4 84.1 403.6 79.8 396.4 75.4 403.6 71.1 396.4 66.8 400.0 64.6 400.0 41.6 navy
text 414.0 75 "R" left size=7.2
dot 340.0 113.6
dot 340.0 41.6
text 336.0 7 "equivalent circuit" center bold size=7
:::

In an ideal capacitor the current leads the voltage by exactly 90°, and no power is lost. In a real dielectric the angle is (90° − δ). δ is the **loss angle**.

I_{C} = VωC, I_{R} = I_{C} tan δ. The power is V × I_{R}:

:::panel
**P = V^{2}ωC tan δ** and **tan δ = ε_{r}″/ε_{r}′**
Per unit volume: p = ωε_{0}ε_{r}′E^{2} tan δ = ωε_{0}ε_{r}″E^{2}
:::

**Causes:** the dipoles rub against their neighbours when they turn, small leakage current, partial discharges in gas bubbles, impurities and moisture. **Effect:** heating, lower efficiency, thermal breakdown. **Useful side:** microwave oven, dielectric heating of plastic and wood.

:::note Example 4 (loss in a cable)
A cable has a capacitance of 0.25 μF per km and tan δ = 0.004. The voltage to earth is 6.35 kV at 50 Hz. Find the dielectric loss per km.
P = V^{2}ωC tan δ = (6350)^{2} × 2π × 50 × 0.25 × 10^{−6} × 0.004 = **12.7 W per km**.
:::

# 1.7 Solid, Liquid and Gaseous Dielectrics

**Dielectric strength** is the largest field that a dielectric can bear without breakdown. The values in the table are approximate.

| Type | Examples | ε_{r} | Dielectric strength (kV/mm) | Use |
|---|---|---|---|---|
| **Solid** | Mica | 5 to 7 | 100 to 200 | Capacitors, heaters |
| | Porcelain | 6 | 10 to 15 | Line insulators |
| | Polythene, XLPE | 2.3 | 20 to 40 | Cables |
| | Paper with oil | 3.5 | 20 to 40 | Transformers, capacitors |
| | BaTiO_{3} ceramic | 1000 to 10 000 | 3 to 8 | Small capacitors |
| **Liquid** | Transformer oil | 2.2 | 10 to 15 | Transformers, switches |
| | Silicone oil, natural ester | 2.7 to 3.2 | 10 to 15 | Fire-safe transformers |
| **Gas** | Air | 1.0006 | 3 | Overhead lines |
| | SF_{6} | 1.002 | 8.9 | Circuit breakers, GIS |
| | Hydrogen | 1.0003 | 1.8 | Cooling of large generators |

| | Solid | Liquid | Gas |
|---|---|---|---|
| Advantage | Mechanical support, high strength | Also cools, heals itself after a spark | Heals itself, very low loss |
| Disadvantage | Damage is permanent | Fire, moisture, ageing | Low strength at normal pressure |

# 1.8 Applications of Dielectrics

**1. Capacitors.** A dielectric increases C by the factor ε_{r} and keeps the plates apart. Types: ceramic (BaTiO_{3}, class 1 and 2), plastic film (polypropylene, polyester), mica (very stable), electrolytic (Al_{2}O_{3} layer, very thin, large C), paper with oil (power factor correction). Energy: W = ½CV^{2}.

**2. Transformer oil.** It has two duties: **insulation** between windings and tank, and **cooling** by convection. Wanted properties: high dielectric strength (above 30 kV over 2.5 mm), low viscosity, high flash point (above 140 °C), no moisture, no acid and sulphur, chemically stable. The oil is tested, filtered and dried regularly. The **Buchholz relay** gives an alarm when gas appears in the oil.

**3. SF_{6} in high voltage.** Sulphur hexafluoride is a heavy, non-toxic gas without colour and smell that does not burn. It is **electronegative**: its molecules catch free electrons and make heavy, slow negative ions, so an avalanche cannot grow.

- Strength about **three times that of air**; at 4 to 5 bar similar to oil.
- Very good **arc quenching**: the arc dies quickly at current zero and the gas recovers fast.
- Used in **circuit breakers**, **gas insulated substations** (GIS, one tenth of the space), cables, X-ray and accelerator equipment.
- **Problem:** it is a very strong greenhouse gas (about 23 500 times CO_{2}), so leaks must be avoided and it must be recycled.

:::note Example 5 (distance in air and in SF6)
Two electrodes in a uniform field must withstand 400 kV with a safety factor of 3. Find the distance in air (3 kV/mm) and in SF_{6} (8.9 kV/mm) at 1 bar.
Air: d = 3 × 400/3 = **400 mm**. SF_{6}: d = 3 × 400/8.9 = **135 mm**. The equipment becomes much smaller.
:::

# 1.9 Classification of Magnetic Materials

| Quantity | Relation |
|---|---|
| Magnetic field strength H | H = NI/l (A/m) |
| Flux density B | B = μ_{0}μ_{r}H = μ_{0}(H + M) (T) |
| Magnetization M | Magnetic moment per unit volume (A/m) |
| Susceptibility χ | χ = M/H = μ_{r} − 1 |

The magnetism comes from the **orbital motion and the spin of the electrons**. The unit of the moment is the **Bohr magneton** μ_{B} = eh/(4πm) = 9.27 × 10^{−24} A m^{2}.

:::fig Order of the atomic magnetic moments
type: draw
size: 460 95.6
poly 18 21.6 98 21.6 98 89.6 18 89.6 thin fill=white
arrow 27.4 29 40.6 38.2 red
arrow 65.5 30.9 50.5 36.3 red
arrow 84.7 41.1 79.3 26.1 red
arrow 30 62.5 38 48.7 red
arrow 56.6 47.7 59.4 63.5 red
arrow 89.5 58.3 74.5 52.9 red
arrow 39.1 71.5 28.9 83.7 red
arrow 51.1 81.6 64.9 73.6 red
arrow 74.5 74.9 89.5 80.3 red
text 58 7 "paramagnetic" center bold size=7
poly 132 21.6 212 21.6 212 89.6 132 89.6 thin fill=white
arrow 148 25.6 148 41.6 red
arrow 172 25.6 172 41.6 red
arrow 196 25.6 196 41.6 red
arrow 148 47.6 148 63.6 red
arrow 172 47.6 172 63.6 red
arrow 196 47.6 196 63.6 red
arrow 148 69.6 148 85.6 red
arrow 172 69.6 172 85.6 red
arrow 196 69.6 196 85.6 red
text 172 7 "ferromagnetic" center bold size=7
poly 246 21.6 326 21.6 326 89.6 246 89.6 thin fill=white
arrow 262 25.6 262 41.6 red
arrow 286 41.6 286 25.6 blue
arrow 310 25.6 310 41.6 red
arrow 262 47.6 262 63.6 red
arrow 286 63.6 286 47.6 blue
arrow 310 47.6 310 63.6 red
arrow 262 69.6 262 85.6 red
arrow 286 85.6 286 69.6 blue
arrow 310 69.6 310 85.6 red
text 286 7 "antiferromagnetic" center bold size=7
poly 360 21.6 440 21.6 440 89.6 360 89.6 thin fill=white
arrow 376 25.6 376 41.6 red
arrow 400 38.1 400 29.1 blue
arrow 424 25.6 424 41.6 red
arrow 376 47.6 376 63.6 red
arrow 400 60.1 400 51.1 blue
arrow 424 47.6 424 63.6 red
arrow 376 69.6 376 85.6 red
arrow 400 82.1 400 73.1 blue
arrow 424 69.6 424 85.6 red
text 400 7 "ferrimagnetic" center bold size=7
:::

| Type | Order of the moments | χ | Behaviour with T | Examples |
|---|---|---|---|---|
| **Diamagnetic** | No permanent moments | Small, negative (−10^{−5}) | Independent of T | Cu, Bi, Si, water |
| **Paramagnetic** | Random | Small, positive (10^{−5} to 10^{−3}) | Curie law χ = C/T | Al, Pt, O_{2} |
| **Ferromagnetic** | Parallel | Very large (up to 10^{5}) | Curie-Weiss law above T_{C} | Fe, Co, Ni, Gd |
| **Antiferromagnetic** | Antiparallel, equal | Small, positive | Largest at the Néel temperature | MnO, NiO, Cr |
| **Ferrimagnetic** | Antiparallel, unequal | Large, positive | Loses its order above T_{C} | Fe_{3}O_{4}, ferrites |

:::note Example 6 (flux density in a core)
A silicon steel core has μ_{r} = 4000. The field strength is 200 A/m. Find B and M.
B = μ_{0}μ_{r}H = 4π × 10^{−7} × 4000 × 200 = **1.01 T**. M = (μ_{r} − 1)H = 3999 × 200 = **8.0 × 10^{5} A/m**.
:::

# 1.10 Weiss Molecular Field Theory and Curie Temperature

**Question:** why do the atomic magnets in iron stand parallel without an outer field?

**Weiss theory (1907):**

1. A ferromagnet has small regions, the **domains**, each one magnetised to saturation (**spontaneous magnetization**).
2. Inside a domain a very strong **molecular field** H_{m} acts on each atom. It is proportional to the magnetization: **H_{m} = γM** (γ = molecular field constant).
3. This field forces the moments to stand parallel. Heat disturbs the order.

The total field is H + γM. With the Curie law M = C(H + γM)/T, we get:

:::panel
**Curie-Weiss law: χ = M/H = C/(T − θ)**, θ = Cγ (paramagnetic Curie temperature), valid for T > θ
:::

Quantum theory explains the molecular field by the **exchange interaction** between the spins of neighbouring atoms.

:::fig Curie temperature and Curie-Weiss law
type: draw
size: 460 140
arrow 50.0 35.6 200.0 35.6 navy
arrow 50.0 35.6 50.0 123.6 navy
text 204.0 33 "T" left size=7.4
text 50.0 128 "M_{s}" center size=7.4
pline 50.0 111.6 51.0 111.6 52.0 111.6 53.0 111.6 54.0 111.6 55.0 111.6 56.0 111.6 57.0 111.6 58.0 111.6 59.0 111.6 60.0 111.6 61.0 111.6 62.0 111.6 63.0 111.6 64.0 111.6 65.0 111.5 66.0 111.5 67.0 111.5 68.0 111.5 69.0 111.5 70.0 111.4 71.0 111.4 72.0 111.4 73.0 111.4 74.0 111.3 75.0 111.3 76.0 111.2 77.0 111.2 78.0 111.1 79.0 111.1 80.0 111 81.0 111 82.0 110.9 83.0 110.8 84.0 110.7 85.0 110.7 86.0 110.6 87.0 110.5 88.0 110.4 89.0 110.3 90.0 110.2 91.0 110 92.0 109.9 93.0 109.8 94.0 109.6 95.0 109.5 96.0 109.3 97.0 109.1 98.0 109 99.0 108.8 100.0 108.6 101.0 108.4 102.0 108.2 103.0 108 104.0 107.7 105.0 107.5 106.0 107.2 107.0 107 108.0 106.7 109.0 106.4 110.0 106.1 111.0 105.8 112.0 105.4 113.0 105.1 114.0 104.7 115.0 104.3 116.0 103.9 117.0 103.5 118.0 103.1 119.0 102.6 120.0 102.2 121.0 101.7 122.0 101.2 123.0 100.7 124.0 100.1 125.0 99.5 126.0 98.9 127.0 98.3 128.0 97.6 129.0 96.9 130.0 96.2 131.0 95.5 132.0 94.7 133.0 93.8 134.0 93 135.0 92.1 136.0 91.1 137.0 90.1 138.0 89 139.0 87.9 140.0 86.7 141.0 85.4 142.0 84.1 143.0 82.6 144.0 81 145.0 79.4 146.0 77.5 147.0 75.5 148.0 73.3 149.0 70.8 150.0 67.9 151.0 64.5 152.0 60.3 153.0 54.4 154.0 35.6 red
line 154.0 32.6 154.0 38.6 thin
text 154.0 23 "T_{C}" center size=7.4
text 90.0 77 "ferro-" center size=6.8
text 90.0 67 "magnetic" center size=6.8
text 176.0 67 "para-" center size=6.8
text 176.0 57 "magnetic" center size=6.8
arrow 290.0 35.6 430.0 35.6 navy
arrow 290.0 35.6 290.0 123.6 navy
text 434.0 33 "T" left size=7.4
text 290.0 128 "1/χ" center size=7.4
line 340.0 35.6 414.0 111.6 red
text 340.0 23 "θ" center size=7.4
text 360.0 95 "slope 1/C" center size=6.8
text 126.0 7 "spontaneous magnetization" center bold size=7
text 360.0 7 "Curie-Weiss law" center bold size=7
:::

**Curie temperature T_{C}:** the temperature above which a ferromagnet loses its spontaneous magnetization and becomes **paramagnetic**.

| Material | Fe | Co | Ni | Gd | Nd_{2}Fe_{14}B | Mn-Zn ferrite |
|---|---|---|---|---|---|---|
| T_{C} (°C) | 770 | 1121 | 358 | 20 | 312 | 130 to 250 |

**Importance of T_{C}:** it is the upper limit for motors, transformers and magnets (work far below it); a magnet that is heated above T_{C} is demagnetised; temperature switch in rice cookers and soldering irons; magnetic heating stops by itself at T_{C}; heat-assisted recording in hard disks.

:::note Example 7 (molecular field and Curie-Weiss law)
a) Estimate the molecular field in iron (T_{C} = 1043 K) from kT_{C} ≈ μ_{B}B_{m}. b) A ferromagnet with θ = 300 K has χ = 0.050 at 400 K. Find χ at 500 K.
a) B_{m} = 1.381 × 10^{−23} × 1043/9.274 × 10^{−24} = **1550 T**. No coil can make such a field: it comes from the exchange interaction.
b) χ is proportional to 1/(T − θ): χ = 0.050 × (400 − 300)/(500 − 300) = **0.025**.
:::

# 1.11 Hysteresis and Domain Theory

**Hysteresis** means that the flux density B **lags behind** the field strength H when a ferromagnet is magnetised in a cycle.

:::fig B-H loop of a ferromagnetic material
type: draw
size: 460 151
arrow 44.0 83.6 218.0 83.6 navy
arrow 130.0 27.6 130.0 141.6 navy
text 222.0 81 "H" left size=7.4
text 135.0 139 "B" left size=7.4
pline 70.0 37.6 71.5 37.6 73.0 37.6 74.5 37.6 76.0 37.6 77.5 37.6 79.0 37.6 80.5 37.6 82.0 37.6 83.5 37.6 85.0 37.7 86.5 37.7 88.0 37.7 89.5 37.7 91.0 37.7 92.5 37.7 94.0 37.8 95.5 37.8 97.0 37.8 98.5 37.9 100.0 37.9 101.5 38 103.0 38.1 104.5 38.1 106.0 38.3 107.5 38.4 109.0 38.5 110.5 38.7 112.0 38.9 113.5 39.2 115.0 39.5 116.5 39.8 118.0 40.2 119.5 40.7 121.0 41.3 122.5 42 124.0 42.8 125.5 43.7 127.0 44.8 128.5 46 130.0 47.5 131.5 49.1 133.0 51.1 134.5 53.2 136.0 55.6 137.5 58.3 139.0 61.3 140.5 64.5 142.0 68 143.5 71.7 145.0 75.6 146.5 79.6 148.0 83.6 149.5 87.6 151.0 91.6 152.5 95.5 154.0 99.2 155.5 102.7 157.0 105.9 158.5 108.9 160.0 111.6 161.5 114 163.0 116.1 164.5 118.1 166.0 119.7 167.5 121.2 169.0 122.4 170.5 123.5 172.0 124.4 173.5 125.2 175.0 125.9 176.5 126.5 178.0 127 179.5 127.4 181.0 127.7 182.5 128 184.0 128.3 185.5 128.5 187.0 128.7 188.5 128.8 190.0 128.9 red
pline 70.0 38.3 71.5 38.4 73.0 38.5 74.5 38.7 76.0 38.9 77.5 39.2 79.0 39.5 80.5 39.8 82.0 40.2 83.5 40.7 85.0 41.3 86.5 42 88.0 42.8 89.5 43.7 91.0 44.8 92.5 46 94.0 47.5 95.5 49.1 97.0 51.1 98.5 53.2 100.0 55.6 101.5 58.3 103.0 61.3 104.5 64.5 106.0 68 107.5 71.7 109.0 75.6 110.5 79.6 112.0 83.6 113.5 87.6 115.0 91.6 116.5 95.5 118.0 99.2 119.5 102.7 121.0 105.9 122.5 108.9 124.0 111.6 125.5 114 127.0 116.1 128.5 118.1 130.0 119.7 131.5 121.2 133.0 122.4 134.5 123.5 136.0 124.4 137.5 125.2 139.0 125.9 140.5 126.5 142.0 127 143.5 127.4 145.0 127.7 146.5 128 148.0 128.3 149.5 128.5 151.0 128.7 152.5 128.8 154.0 128.9 155.5 129.1 157.0 129.1 158.5 129.2 160.0 129.3 161.5 129.3 163.0 129.4 164.5 129.4 166.0 129.4 167.5 129.5 169.0 129.5 170.5 129.5 172.0 129.5 173.5 129.5 175.0 129.5 176.5 129.6 178.0 129.6 179.5 129.6 181.0 129.6 182.5 129.6 184.0 129.6 185.5 129.6 187.0 129.6 188.5 129.6 190.0 129.6 red
pline 130.0 83.6 132.0 84.5 134.0 86.2 136.0 88.4 138.0 91.1 140.0 94 142.0 97 144.0 100 146.0 103 148.0 105.9 150.0 108.6 152.0 111.1 154.0 113.4 156.0 115.4 158.0 117.3 160.0 119 162.0 120.4 164.0 121.7 166.0 122.8 168.0 123.8 170.0 124.6 172.0 125.4 174.0 126 176.0 126.5 178.0 127 180.0 127.4 182.0 127.7 184.0 128 186.0 128.2 cons
line 130.0 119.7 90.0 135.6 thin
dot 130.0 119.7
text 87.0 133 "B_{r}" right size=6.8
line 112.0 83.6 90.0 63.6 thin
dot 112.0 83.6
text 87.0 61 "−H_{c}" right size=6.8
line 188.0 128.6 222.0 119.6 thin
dot 188.0 128.6
text 225.0 117 "saturation B_{s}" left size=6.8
arrow 160.0 127.3 144.0 126.5 red
arrow 100.0 39.9 116.0 40.7 red
text 178.0 97 "first" left size=6.6
text 178.0 89 "magnetization" left size=6.6
line 176.0 97.6 146.0 99.6 thin
arrow 280.0 83.6 422.0 83.6 navy
arrow 350.0 27.6 350.0 141.6 navy
text 426.0 81 "H" left size=7.4
text 355.0 139 "B" left size=7.4
poly 293.0 37.6 294.4 37.6 295.9 37.6 297.3 37.6 298.7 37.6 300.1 37.6 301.6 37.6 303.0 37.6 304.4 37.6 305.8 37.6 307.2 37.7 308.7 37.7 310.1 37.7 311.5 37.7 312.9 37.7 314.4 37.7 315.8 37.8 317.2 37.8 318.6 37.8 320.1 37.9 321.5 37.9 322.9 38 324.4 38.1 325.8 38.1 327.2 38.3 328.6 38.4 330.1 38.5 331.5 38.7 332.9 38.9 334.3 39.2 335.8 39.5 337.2 39.8 338.6 40.2 340.0 40.7 341.4 41.3 342.9 42 344.3 42.8 345.7 43.7 347.1 44.8 348.6 46 350.0 47.5 351.4 49.1 352.9 51.1 354.3 53.2 355.7 55.6 357.1 58.3 358.6 61.3 360.0 64.5 361.4 68 362.8 71.7 364.2 75.6 365.7 79.6 367.1 83.6 368.5 87.6 369.9 91.6 371.4 95.5 372.8 99.2 374.2 102.7 375.6 105.9 377.1 108.9 378.5 111.6 379.9 114 381.4 116.1 382.8 118.1 384.2 119.7 385.6 121.2 387.1 122.4 388.5 123.5 389.9 124.4 391.3 125.2 392.8 125.9 394.2 126.5 395.6 127 397.0 127.4 398.4 127.7 399.9 128 401.3 128.3 402.7 128.5 404.1 128.7 405.6 128.8 407.0 128.9 407.0 129.6 405.6 129.6 404.1 129.6 402.7 129.6 401.3 129.6 399.9 129.6 398.4 129.6 397.0 129.6 395.6 129.6 394.2 129.6 392.8 129.5 391.3 129.5 389.9 129.5 388.5 129.5 387.1 129.5 385.6 129.5 384.2 129.4 382.8 129.4 381.4 129.4 379.9 129.3 378.5 129.3 377.1 129.2 375.6 129.1 374.2 129.1 372.8 128.9 371.4 128.8 369.9 128.7 368.5 128.5 367.1 128.3 365.7 128 364.2 127.7 362.8 127.4 361.4 127 360.0 126.5 358.6 125.9 357.1 125.2 355.7 124.4 354.3 123.5 352.9 122.4 351.4 121.2 350.0 119.7 348.6 118.1 347.1 116.1 345.7 114 344.3 111.6 342.9 108.9 341.4 105.9 340.0 102.7 338.6 99.2 337.2 95.5 335.8 91.6 334.3 87.6 332.9 83.6 331.5 79.6 330.1 75.6 328.6 71.7 327.2 68 325.8 64.5 324.4 61.3 322.9 58.3 321.5 55.6 320.1 53.2 318.6 51.1 317.2 49.1 315.8 47.5 314.4 46 312.9 44.8 311.5 43.7 310.1 42.8 308.7 42 307.2 41.3 305.8 40.7 304.4 40.2 303.0 39.8 301.6 39.5 300.1 39.2 298.7 38.9 297.3 38.7 295.9 38.5 294.4 38.4 293.0 38.3 thin fill=pink
line 350.0 37.6 350.0 129.6 thin
line 292.0 83.6 408.0 83.6 thin
text 130.0 7 "hysteresis loop" center bold size=7
text 350.0 7 "area = energy loss per cycle" center bold size=7
:::

- **Saturation B_{s}:** all domains point along the field.
- **Retentivity (remanence) B_{r}:** flux density that stays when H = 0.
- **Coercivity H_{c}:** reverse field that makes B zero.

**Explanation with domains**

:::fig Domains during magnetization
type: draw
size: 460 92
poly 30 18.6 96 18.6 96 66.6 30 66.6 thin fill=white
poly 30 66.6 96 66.6 63 42.6 thin fill=blue
arrow 55 58.6 71 58.6 navy
poly 96 66.6 96 18.6 63 42.6 thin fill=cream
arrow 85 50.6 85 34.6 navy
poly 96 18.6 30 18.6 63 42.6 thin fill=pink
arrow 71 26.6 55 26.6 navy
poly 30 18.6 30 66.6 63 42.6 thin fill=green
arrow 41 34.6 41 50.6 navy
text 63 7 "H = 0" center size=6.6
poly 134 18.6 200 18.6 200 66.6 134 66.6 thin fill=white
poly 134 66.6 200 66.6 167 34 thin fill=blue
arrow 159 55.7 175 55.7 navy
poly 200 66.6 200 18.6 167 34 thin fill=cream
arrow 189 47.7 189 31.7 navy
poly 200 18.6 134 18.6 167 34 thin fill=pink
arrow 175 23.7 159 23.7 navy
poly 134 18.6 134 66.6 167 34 thin fill=green
arrow 145 31.7 145 47.7 navy
text 167 7 "weak field: growth" center size=6.6
poly 238 18.6 304 18.6 304 66.6 238 66.6 thin fill=white
poly 238 66.6 304 66.6 271 27.2 thin fill=blue
arrow 263 53.5 279 53.5 navy
poly 304 66.6 304 18.6 271 27.2 thin fill=cream
arrow 293 45.5 293 29.5 navy
poly 304 18.6 238 18.6 271 27.2 thin fill=pink
arrow 279 21.5 263 21.5 navy
poly 238 18.6 238 66.6 271 27.2 thin fill=green
arrow 249 29.5 249 45.5 navy
text 271 7 "medium: wall jumps" center size=6.6
poly 342 18.6 408 18.6 408 66.6 342 66.6 thin fill=white
poly 342 66.6 408 66.6 408 18.6 342 18.6 thin fill=blue
arrow 367 42.6 383 42.6 navy
text 375 7 "strong: saturation" center size=6.6
arrow 200 82.6 250 82.6 red
text 256 80 "direction of H" left size=6.8
:::

1. **No field:** the domains point in different directions, so the total magnetization is zero. This state has the lowest energy.
2. **Weak field:** domains in the direction of the field **grow** by movement of the domain walls (Bloch walls). The movement is **reversible**.
3. **Medium field:** the walls jump over defects and impurities: **irreversible** movement, steep part of the curve.
4. **Strong field:** the domains **turn** into the direction of the field until saturation.
5. **Field back to zero:** the walls stay hanging at the defects and do not return. So magnetism remains (B_{r}). A reverse field H_{c} is needed to remove it.

# 1.12 Energy Loss in Magnetic Materials

:::panel
**Hysteresis loss** = area of the B-H loop per cycle and per m^{3}: P_{h} = (loop area) × f × volume; Steinmetz: P_{h} = ηB_{m}^{1.6}f × volume
**Eddy current loss** P_{e} = k t^{2}f^{2}B_{m}^{2} × volume (t = thickness of the sheet)
:::

Hysteresis loss is the work against the friction of the domain walls. Eddy currents are induced in the core by the changing flux. Eddy loss is reduced by **thin insulated sheets** (laminations) and by a **high resistivity** (3 to 4 % silicon in steel, or ferrites).

:::note Example 8 (core losses)
A transformer core of 40 kg (density 7650 kg/m^{3}) has a loop area of 250 J/m^{3}. The frequency is 50 Hz. a) Find the hysteresis loss. b) The eddy loss is 20 W with sheets of 0.50 mm. Find it for 0.35 mm.
a) Volume = 40/7650 = 5.23 × 10^{−3} m^{3}; P_{h} = 250 × 50 × 5.23 × 10^{−3} = **65.4 W**.
b) P_{e} = 20 × (0.35/0.50)^{2} = **9.8 W**.
:::

# 1.13 Hard and Soft Magnetic Materials

:::fig Hysteresis loops of soft and hard magnetic materials
type: draw
size: 460 141
poly 60.0 35.6 61.5 35.6 63.0 35.6 64.5 35.6 66.0 35.6 67.5 35.6 69.0 35.6 70.5 35.6 72.0 35.6 73.5 35.6 75.0 35.6 76.5 35.6 78.0 35.6 79.5 35.6 81.0 35.7 82.5 35.7 84.0 35.7 85.5 35.7 87.0 35.7 88.5 35.8 90.0 35.8 91.5 35.9 93.0 36 94.5 36.1 96.0 36.3 97.5 36.4 99.0 36.7 100.5 37 102.0 37.4 103.5 37.9 105.0 38.5 106.5 39.3 108.0 40.3 109.5 41.5 111.0 43 112.5 44.9 114.0 47.2 115.5 49.9 117.0 53.1 118.5 56.8 120.0 61 121.5 65.7 123.0 70.7 124.5 75.9 126.0 81.1 127.5 86.2 129.0 91.1 130.5 95.6 132.0 99.7 133.5 103.2 135.0 106.3 136.5 108.8 138.0 111 139.5 112.7 141.0 114.1 142.5 115.3 144.0 116.2 145.5 116.9 147.0 117.5 148.5 118 150.0 118.3 151.5 118.6 153.0 118.8 154.5 119 156.0 119.1 157.5 119.2 159.0 119.3 160.5 119.4 162.0 119.4 163.5 119.5 165.0 119.5 166.5 119.5 168.0 119.5 169.5 119.5 171.0 119.6 172.5 119.6 174.0 119.6 175.5 119.6 177.0 119.6 178.5 119.6 180.0 119.6 180.0 119.6 178.5 119.6 177.0 119.6 175.5 119.6 174.0 119.6 172.5 119.6 171.0 119.6 169.5 119.6 168.0 119.6 166.5 119.6 165.0 119.6 163.5 119.6 162.0 119.6 160.5 119.6 159.0 119.5 157.5 119.5 156.0 119.5 154.5 119.5 153.0 119.5 151.5 119.4 150.0 119.4 148.5 119.3 147.0 119.2 145.5 119.1 144.0 118.9 142.5 118.8 141.0 118.5 139.5 118.2 138.0 117.8 136.5 117.3 135.0 116.7 133.5 115.9 132.0 114.9 130.5 113.7 129.0 112.2 127.5 110.3 126.0 108 124.5 105.3 123.0 102.1 121.5 98.4 120.0 94.2 118.5 89.5 117.0 84.5 115.5 79.3 114.0 74.1 112.5 69 111.0 64.1 109.5 59.6 108.0 55.5 106.5 52 105.0 48.9 103.5 46.4 102.0 44.2 100.5 42.5 99.0 41.1 97.5 39.9 96.0 39 94.5 38.3 93.0 37.7 91.5 37.2 90.0 36.9 88.5 36.6 87.0 36.4 85.5 36.2 84.0 36.1 82.5 36 81.0 35.9 79.5 35.8 78.0 35.8 76.5 35.7 75.0 35.7 73.5 35.7 72.0 35.7 70.5 35.7 69.0 35.6 67.5 35.6 66.0 35.6 64.5 35.6 63.0 35.6 61.5 35.6 60.0 35.6 thin fill=blue
arrow 40.0 77.6 202.0 77.6 navy
arrow 120.0 25.6 120.0 131.6 navy
text 206.0 75 "H" left size=7.4
text 125.0 129 "B" left size=7.4
text 120.0 7 "soft: narrow loop" center bold size=7
poly 280.0 35.6 281.5 35.6 283.0 35.6 284.5 35.6 286.0 35.6 287.5 35.6 289.0 35.6 290.5 35.6 292.0 35.6 293.5 35.6 295.0 35.6 296.5 35.6 298.0 35.6 299.5 35.6 301.0 35.6 302.5 35.6 304.0 35.6 305.5 35.6 307.0 35.6 308.5 35.6 310.0 35.6 311.5 35.6 313.0 35.6 314.5 35.6 316.0 35.6 317.5 35.6 319.0 35.6 320.5 35.6 322.0 35.6 323.5 35.6 325.0 35.6 326.5 35.6 328.0 35.6 329.5 35.7 331.0 35.7 332.5 35.7 334.0 35.7 335.5 35.7 337.0 35.8 338.5 35.8 340.0 35.9 341.5 36 343.0 36.1 344.5 36.2 346.0 36.4 347.5 36.6 349.0 36.9 350.5 37.2 352.0 37.7 353.5 38.3 355.0 39 356.5 39.9 358.0 41.1 359.5 42.5 361.0 44.2 362.5 46.4 364.0 48.9 365.5 52 367.0 55.5 368.5 59.6 370.0 64.1 371.5 69 373.0 74.1 374.5 79.3 376.0 84.5 377.5 89.5 379.0 94.2 380.5 98.4 382.0 102.1 383.5 105.3 385.0 108 386.5 110.3 388.0 112.2 389.5 113.7 391.0 114.9 392.5 115.9 394.0 116.7 395.5 117.3 397.0 117.8 398.5 118.2 400.0 118.5 400.0 119.6 398.5 119.6 397.0 119.6 395.5 119.6 394.0 119.6 392.5 119.6 391.0 119.6 389.5 119.6 388.0 119.6 386.5 119.6 385.0 119.6 383.5 119.6 382.0 119.6 380.5 119.6 379.0 119.6 377.5 119.6 376.0 119.6 374.5 119.6 373.0 119.6 371.5 119.6 370.0 119.6 368.5 119.6 367.0 119.6 365.5 119.6 364.0 119.6 362.5 119.6 361.0 119.6 359.5 119.6 358.0 119.6 356.5 119.6 355.0 119.6 353.5 119.6 352.0 119.6 350.5 119.5 349.0 119.5 347.5 119.5 346.0 119.5 344.5 119.5 343.0 119.4 341.5 119.4 340.0 119.3 338.5 119.2 337.0 119.1 335.5 119 334.0 118.8 332.5 118.6 331.0 118.3 329.5 118 328.0 117.5 326.5 116.9 325.0 116.2 323.5 115.3 322.0 114.1 320.5 112.7 319.0 111 317.5 108.8 316.0 106.3 314.5 103.2 313.0 99.7 311.5 95.6 310.0 91.1 308.5 86.2 307.0 81.1 305.5 75.9 304.0 70.7 302.5 65.7 301.0 61 299.5 56.8 298.0 53.1 296.5 49.9 295.0 47.2 293.5 44.9 292.0 43 290.5 41.5 289.0 40.3 287.5 39.3 286.0 38.5 284.5 37.9 283.0 37.4 281.5 37 280.0 36.7 thin fill=pink
arrow 260.0 77.6 422.0 77.6 navy
arrow 340.0 25.6 340.0 131.6 navy
text 426.0 75 "H" left size=7.4
text 345.0 129 "B" left size=7.4
text 340.0 7 "hard: wide loop" center bold size=7
:::

| Property | Soft magnetic material | Hard magnetic material |
|---|---|---|
| Loop | Narrow, small area | Wide, large area |
| Coercivity | Low (below 1000 A/m) | High (above 10 000 A/m) |
| Hysteresis loss | Small | Large |
| Permeability | High | Low |
| Domain walls | Move easily, few defects | Fixed by defects |
| Magnetised, demagnetised | Easily | With difficulty |
| Examples | Pure iron, silicon steel, permalloy, Mn-Zn ferrite | Alnico, ferrite magnets, SmCo, NdFeB |
| Use | Transformers, motors, relays, chokes | Permanent magnets, loudspeakers, motors |

# 1.14 Applications of Magnetic Materials

:::fig Magnetic materials in electrical machines and devices
type: draw
size: 460 120
poly 20 25.6 110 25.6 110 95.6 20 95.6 thin fill=grey
poly 38 43.6 92 43.6 92 77.6 38 77.6 thin fill=white
line 112 27.6 112 97.6 cons
line 22 97.6 112 97.6 cons
line 114 29.6 114 99.6 cons
line 24 99.6 114 99.6 cons
line 116 31.6 116 101.6 cons
line 26 101.6 116 101.6 cons
line 118 33.6 118 103.6 cons
line 28 103.6 118 103.6 cons
line 16 47.6 42 47.6 gold
line 88 47.6 114 47.6 red
line 16 53.6 42 53.6 gold
line 88 53.6 114 53.6 red
line 16 59.6 42 59.6 gold
line 88 59.6 114 59.6 red
line 16 65.6 42 65.6 gold
line 88 65.6 114 65.6 red
line 16 71.6 42 71.6 gold
line 88 71.6 114 71.6 red
text 65 7 "transformer core" center bold size=7
circle 182.0 60.6 32.0 thin fill=grey
circle 207.0 60.6 4.0 thin fill=cream
circle 203.7 73.1 4.0 thin fill=cream
circle 194.5 82.3 4.0 thin fill=cream
circle 182.0 85.6 4.0 thin fill=cream
circle 169.5 82.3 4.0 thin fill=cream
circle 160.3 73.1 4.0 thin fill=cream
circle 157.0 60.6 4.0 thin fill=cream
circle 160.3 48.1 4.0 thin fill=cream
circle 169.5 38.9 4.0 thin fill=cream
circle 182.0 35.6 4.0 thin fill=cream
circle 194.5 38.9 4.0 thin fill=cream
circle 203.7 48.1 4.0 thin fill=cream
circle 182.0 60.6 7.0 thin fill=white
text 182 7 "armature" center bold size=7
poly 256 25.6 336 25.6 336 95.6 256 95.6 thin fill=grey
poly 274 43.6 318 43.6 318 77.6 274 77.6 thin fill=white
poly 316 58.6 338 58.6 338 64.6 316 64.6 thin fill=white
line 252 47.6 278 47.6 gold
line 252 53.6 278 53.6 gold
line 252 59.6 278 59.6 gold
line 252 65.6 278 65.6 gold
line 252 71.6 278 71.6 gold
line 332 61.6 348 105.6 thin
dot 332.0 61.6
text 348 108 "air gap" center size=6.8
text 296 7 "choke" center bold size=7
poly 366 25.6 434 25.6 434 37.6 366 37.6 thin fill=grey
poly 366 37.6 380 37.6 380 85.6 366 85.6 thin fill=grey
poly 420 37.6 434 37.6 434 85.6 420 85.6 thin fill=grey
poly 391 37.6 409 37.6 409 69.6 391 69.6 thin fill=pink
poly 391 69.6 409 69.6 409 85.6 391 85.6 thin fill=grey
text 400 51 "N" center bold size=7.4
poly 383 71.6 388 71.6 388 97.6 383 97.6 thin fill=cream
poly 412 71.6 417 71.6 417 97.6 412 97.6 thin fill=cream
line 414.5 93.6 434 105.6 thin
dot 414.5 93.6
text 437 103 "coil" left size=6.8
text 400 7 "loudspeaker magnet" center bold size=7
:::

- **Transformer cores:** cold-rolled grain-oriented **silicon steel** (CRGO, 0.23 to 0.35 mm sheets) for 50 Hz: high μ_{r}, low loss. Amorphous metal: no-load loss about 70 % lower. **Ferrite** cores for switch-mode supplies (kHz to MHz).
- **Armature:** it turns in the field, so the flux changes all the time. Laminated silicon steel (non-oriented) keeps hysteresis and eddy loss small. Slots hold the windings.
- **Inductors and chokes:** a core increases L by μ_{r}. A small **air gap** prevents saturation by the DC current and stores most of the energy. Materials: ferrite, iron powder, silicon steel.
- **Permanent magnets:** make a field without current: motors of electric cars, wind generators, loudspeakers, meters, magnetic locks, MRI. Quality number: **energy product (BH)_{max}**.

:::note Example 9 (choke with air gap)
A ferrite core (μ_{r} = 2000, length 0.20 m, area 4.0 cm^{2}) has 200 turns. Find the inductance without a gap and with an air gap of 0.50 mm.
Without gap: L = μ_{0}μ_{r}N^{2}A/l = 4π × 10^{−7} × 2000 × 200^{2} × 4 × 10^{−4}/0.20 = **0.201 H**.
With gap: L = μ_{0}N^{2}A/(l/μ_{r} + g) = 4π × 10^{−7} × 200^{2} × 4 × 10^{−4}/(10^{−4} + 5 × 10^{−4}) = **33.5 mH**.
L is six times smaller, but the current can be six times larger before the core is saturated.
:::

# 1.15 Practice (with answers)

:::panel
1. A capacitor has 20 pF in vacuum and 120 pF with a dielectric. Find ε_{r}. (**6**)
2. Which polarization depends strongly on temperature? (**orientational**)
3. Find P for ε_{r} = 3 and E = 10^{6} V/m. (**17.7 μC/m^{2}**)
4. Why does ε_{r} fall with frequency? (**slow mechanisms cannot follow the field**)
5. C = 1 nF, V = 1000 V, f = 1 kHz, tan δ = 0.01. Find the loss. (**62.8 mW**)
6. Why is SF_{6} a good insulator? (**it catches free electrons**)
7. A material has χ = −1.7 × 10^{−6}. Which type is it? (**diamagnetic**)
8. The susceptibility of a paramagnet is 2.8 × 10^{−4} at 350 K. Find it at 300 K. (**3.27 × 10^{−4}**)
9. What does the area of the B-H loop show? (**energy loss per m^{3} and cycle**)
10. Which material is better for a transformer core: a wide or a narrow loop? (**narrow**)
:::

# 1.16 Quick Revision

:::panel
**Dielectric:** P = ε_{0}(ε_{r} − 1)E; mechanisms: electronic (4πε_{0}R^{3}), ionic, orientational (μ^{2}/3kT), space charge.
**Internal field:** E_{i} = E + P/(3ε_{0}). **Clausius-Mossotti:** (ε_{r} − 1)/(ε_{r} + 2) = Nα/(3ε_{0}).
**Frequency:** ε_{r} falls in steps, loss peak at each step. **Loss:** P = V^{2}ωC tan δ.
**Uses:** capacitors, transformer oil (insulates and cools), SF_{6} (three times air, arc quenching).
**Magnetic types:** dia, para, ferro, antiferro, ferri. **Weiss:** H_{m} = γM, χ = C/(T − θ); above T_{C} paramagnetic.
**Hysteresis:** B_{r}, H_{c}; walls stay hanging at defects. **Loss:** loop area × f × volume; eddy loss ∝ t^{2}f^{2}B^{2}.
**Soft:** narrow loop, cores. **Hard:** wide loop, permanent magnets.
:::

# 1.17 Important Exam Questions

:::panel
1. Explain the electrical polarization mechanisms with diagrams.
2. What is the internal field? Derive the Clausius-Mossotti relation and state its implications.
3. Explain the frequency dependence of the dielectric constant.
4. What is dielectric loss? Derive an expression for the power loss.
5. Compare solid, liquid and gaseous dielectrics.
6. Explain the use of dielectrics in capacitors and transformers. Why is SF_{6} used in high voltage equipment?
7. Classify the magnetic materials with examples.
8. Explain the Weiss molecular field theory of ferromagnetism. What is the importance of the Curie temperature?
9. Explain the ferromagnetic hysteresis with the domain theory.
10. Explain the energy losses in magnetic materials and how to reduce them.
11. Distinguish between hard and soft magnetic materials.
12. Explain the magnetic materials for transformer cores, armatures, inductors and permanent magnets.
:::

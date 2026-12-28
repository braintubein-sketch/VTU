---
code: 1BPHEC102
subject: Quantum Physics and Electronic Sensors
scheme: VTU 2025 Scheme
module: 5
title: Semiconductor Devices and Sensors
syllabus: Direct and indirect band gap, band gap engineering, Zener diode, LED, photodiode, phototransistor, light dependent resistor, resistance temperature detectors (high, medium, low), sensing mechanisms, piezoelectric sensors, metal oxide semiconductor (MOS) gas sensors, Hall sensor, superconducting nanowire single photon detector, numerical problems.
---

# 5.1 Direct and Indirect Band Gap Semiconductors

The **band gap E_{g}** is the energy between the top of the valence band and the bottom of the conduction band. In a crystal the energy of an electron also depends on its **wave vector k** (momentum p = ħk). The graph of E against k shows two types of semiconductors.

:::fig Energy against wave vector for a direct and an indirect gap
type: draw
size: 460 141
arrow 34 23.6 192 23.6 navy
arrow 110 23.6 110 131.6 navy
text 197 21 "k" left size=7.2
text 115 129 "E" left size=7.2
pline 72.0 125.4 74.0 122.1 76.0 119 78.0 116.1 80.0 113.4 82.0 110.8 84.0 108.5 86.0 106.3 88.0 104.2 90.0 102.4 92.0 100.7 94.0 99.2 96.0 97.9 98.0 96.8 100.0 95.8 102.0 95 104.0 94.4 106.0 94 108.0 93.7 110.0 93.6 112.0 93.7 114.0 94 116.0 94.4 118.0 95 120.0 95.8 122.0 96.8 124.0 97.9 126.0 99.2 128.0 100.7 130.0 102.4 132.0 104.2 134.0 106.3 136.0 108.5 138.0 110.8 140.0 113.4 142.0 116.1 144.0 119 146.0 122.1 148.0 125.4 blue
pline 72.0 29.1 74.0 31.6 76.0 33.9 78.0 36.2 80.0 38.3 82.0 40.3 84.0 42.1 86.0 43.8 88.0 45.4 90.0 46.8 92.0 48.1 94.0 49.2 96.0 50.3 98.0 51.2 100.0 51.9 102.0 52.5 104.0 53 106.0 53.3 108.0 53.5 110.0 53.6 112.0 53.5 114.0 53.3 116.0 53 118.0 52.5 120.0 51.9 122.0 51.2 124.0 50.3 126.0 49.2 128.0 48.1 130.0 46.8 132.0 45.4 134.0 43.8 136.0 42.1 138.0 40.3 140.0 38.3 142.0 36.2 144.0 33.9 146.0 31.6 148.0 29.1 red
circle 110.0 96.6 2.6 thin fill=blue
circle 110.0 50.6 2.6 thin fill=white
arrow 103 91.6 103 56.6 gold
text 99 71 "E_{g}" right size=7.2
pline 118.0 73.6 119.2 75.9 120.4 76.5 121.6 74.9 122.8 72.3 124.0 70.7 125.2 71.3 126.4 73.7 127.6 76 128.8 76.5 130.0 74.8 131.2 72.2 132.4 70.7 133.6 71.3 134.8 73.7 136.0 76 137.2 76.5 138.4 74.8 139.6 72.2 140.8 70.6 142.0 71.3 143.2 73.8 144.4 76 145.6 76.5 146.8 74.7 148.0 72.1 red
arrow 148 73.6 156 73.6 red
text 160 71 "photon" left size=6.8
text 110 7 "direct band gap" center bold size=7
arrow 254 23.6 412 23.6 navy
arrow 330 23.6 330 131.6 navy
text 417 21 "k" left size=7.2
text 335 129 "E" left size=7.2
pline 328.0 125.4 330.0 122.1 332.0 119 334.0 116.1 336.0 113.4 338.0 110.8 340.0 108.5 342.0 106.3 344.0 104.2 346.0 102.4 348.0 100.7 350.0 99.2 352.0 97.9 354.0 96.8 356.0 95.8 358.0 95 360.0 94.4 362.0 94 364.0 93.7 366.0 93.6 368.0 93.7 370.0 94 372.0 94.4 374.0 95 376.0 95.8 378.0 96.8 380.0 97.9 382.0 99.2 384.0 100.7 386.0 102.4 388.0 104.2 390.0 106.3 392.0 108.5 394.0 110.8 396.0 113.4 398.0 116.1 400.0 119 402.0 122.1 404.0 125.4 blue
pline 292.0 29.1 294.0 31.6 296.0 33.9 298.0 36.2 300.0 38.3 302.0 40.3 304.0 42.1 306.0 43.8 308.0 45.4 310.0 46.8 312.0 48.1 314.0 49.2 316.0 50.3 318.0 51.2 320.0 51.9 322.0 52.5 324.0 53 326.0 53.3 328.0 53.5 330.0 53.6 332.0 53.5 334.0 53.3 336.0 53 338.0 52.5 340.0 51.9 342.0 51.2 344.0 50.3 346.0 49.2 348.0 48.1 350.0 46.8 352.0 45.4 354.0 43.8 356.0 42.1 358.0 40.3 360.0 38.3 362.0 36.2 364.0 33.9 366.0 31.6 368.0 29.1 red
pline 300.0 118.6 302.0 116.3 304.0 114.3 306.0 112.5 308.0 110.9 310.0 109.6 312.0 108.5 314.0 107.7 316.0 107.1 318.0 106.7 320.0 106.6 322.0 106.7 324.0 107.1 326.0 107.7 328.0 108.5 330.0 109.6 332.0 110.9 334.0 112.5 336.0 114.3 blue
circle 366.0 96.6 2.6 thin fill=blue
circle 330.0 50.6 2.6 thin fill=white
arrow 366 91.6 366 55.6 gold
arrow 364 53.6 336 51.6 navy
text 372 71 "E_{g}" left size=7.2
text 375 52 "phonon (heat)" left size=6.8
text 330 7 "indirect band gap" center bold size=7
text 196 111 "conduction band" center size=6.8
text 196 33 "valence band" center size=6.8
:::

**Direct band gap:** the minimum of the conduction band and the maximum of the valence band have the **same k**. An electron falls directly into a hole and gives a **photon**. **Indirect band gap:** the two points have **different k**. The electron also needs a **phonon** (lattice vibration) to keep the momentum, so light emission is very unlikely. The energy mostly becomes **heat**.

| Property | Direct band gap | Indirect band gap |
|---|---|---|
| Position of the band edges | Same k | Different k |
| Recombination | Photon, no phonon needed | Phonon needed |
| Light emission | Efficient | Very weak |
| Carrier lifetime | Short (about 10^{−9} s) | Long (about 10^{−6} to 10^{−3} s) |
| Absorption of light | Strong, thin layer is enough | Weak, thick layer |
| Examples | GaAs, InP, GaN, CdS | Si, Ge, GaP, AlAs |
| Use | LED, laser diode | Transistors, ICs, photodiodes, solar cells |

:::panel
Wavelength of the emitted light, or limit of absorption: λ = hc/E_{g}, so λ (nm) = 1240/E_{g} (eV)
:::

:::note Example 1 (band gap and wavelength)
Find the wavelength for GaAs (1.42 eV), GaN (3.4 eV) and Si (1.12 eV). Which of them can be used for an LED?
GaAs: 1240/1.42 = **873 nm** (infrared). GaN: 1240/3.4 = **365 nm** (ultraviolet). Si: 1240/1.12 = **1107 nm**.
GaAs and GaN have direct gaps and are used for LEDs. Si has an indirect gap, so it is not used as a light source, but it detects light with λ < 1107 nm.
:::

# 5.2 Band Gap Engineering

**Band gap engineering** means to **change the band gap of a semiconductor on purpose**, so that a device has the wanted colour, speed or sensitivity.

:::fig Band gap engineering by alloying and by quantum confinement
type: draw
size: 460 125.6
poly 38.0 86.3 82.0 86.3 82.0 100.3 38.0 100.3 thin fill=blue
poly 38.0 31.6 82.0 31.6 82.0 43.6 38.0 43.6 thin fill=pink
dim 60.0 43.6 60.0 86.3 ""
text 64.0 62.4 "1.42" left size=6.6
text 60.0 20 "GaAs" center size=6.6
poly 98.0 92 142.0 92 142.0 106 98.0 106 thin fill=blue
poly 98.0 31.6 142.0 31.6 142.0 43.6 98.0 43.6 thin fill=pink
dim 120.0 43.6 120.0 92 ""
text 124.0 65.2 "1.61" left size=6.6
text 120.0 20 "x = 0.15" center size=6.6
poly 158.0 97.5 202.0 97.5 202.0 111.5 158.0 111.5 thin fill=blue
poly 158.0 31.6 202.0 31.6 202.0 43.6 158.0 43.6 thin fill=pink
dim 180.0 43.6 180.0 97.5 ""
text 184.0 68 "1.80" left size=6.6
text 180.0 20 "x = 0.3" center size=6.6
text 120.0 7 "alloy Al_{x}Ga_{1−x}As, E_{g} in eV" center bold size=7
pline 266.0 119.6 283.0 119.6 283.0 85.6 337.0 85.6 337.0 119.6 354.0 119.6 blue
pline 266.0 31.6 283.0 31.6 283.0 47.6 337.0 47.6 337.0 31.6 354.0 31.6 red
line 283.0 91.6 337.0 91.6 gold
line 283.0 45.1 337.0 45.1 gold
dim 310.0 45.1 310.0 91.6 ""
text 310.0 20 "wide well" center size=6.6
pline 360.0 119.6 393.0 119.6 393.0 85.6 415.0 85.6 415.0 119.6 448.0 119.6 blue
pline 360.0 31.6 393.0 31.6 393.0 47.6 415.0 47.6 415.0 31.6 448.0 31.6 red
line 393.0 105.6 415.0 105.6 gold
line 393.0 40.6 415.0 40.6 gold
dim 404.0 40.6 404.0 105.6 ""
text 404.0 20 "narrow well" center size=6.6
text 357.0 7 "quantum well: smaller size, larger gap" center bold size=7
:::

**Methods**

1. **Alloying:** two semiconductors are mixed. The gap changes with the composition x. Example: Al_{x}Ga_{1−x}As, with E_{g} = 1.424 + 1.247x (eV) for x < 0.45, or In_{x}Ga_{1−x}N for blue and green light.
2. **Heterostructures:** thin layers of materials with different gaps are grown on each other. They keep the carriers in one layer (laser diodes, fast transistors).
3. **Quantum confinement:** in a layer thinner than about 10 nm (quantum well), wire or dot the energy levels rise as 1/L^{2}. **The smaller the size, the larger the gap** (blue shift).
4. **Strain:** a layer that is stretched or pressed has another gap (strained silicon in modern transistors).

**Growth methods:** molecular beam epitaxy (MBE), metal organic chemical vapour deposition (MOCVD).

**Uses:** LEDs of all colours, laser diodes for optical fibres (1310 and 1550 nm), multi-junction solar cells, infrared detectors, fast transistors (HEMT), quantum dot displays.

:::note Example 2 (alloy and quantum well)
a) Find the band gap and the wavelength of Al_{0.3}Ga_{0.7}As. b) An electron (m* = 0.067 m_{0}) is in a GaAs quantum well of 8 nm width. Find its lowest energy (infinite well).
a) E_{g} = 1.424 + 1.247 × 0.3 = **1.798 eV**, λ = 1240/1.798 = **690 nm** (red).
b) E_{1} = h^{2}/(8m*L^{2}) = (6.626 × 10^{−34})^{2}/(8 × 0.067 × 9.11 × 10^{−31} × (8 × 10^{−9})^{2}) = 1.405 × 10^{−20} J = **0.088 eV**.
The transition energy becomes larger by this amount (and a smaller part for the hole).
:::

# 5.3 Zener Diode

A **Zener diode** is a **heavily doped** p-n junction that is made to work in the **reverse breakdown** region. There the voltage stays nearly constant while the current changes.

:::fig Zener diode: characteristic and voltage regulator
type: draw
size: 460 143
arrow 30.0 83.6 202.0 83.6 navy
arrow 130.0 25.6 130.0 133.6 navy
text 206.0 81 "V" left size=7.4
text 135.0 131 "I" left size=7.4
pline 130.0 83.6 152.0 84.6 162.0 87.6 168.0 95.6 172.0 109.6 175.0 129.6 red
pline 130.0 83.6 120.0 81.6 72.0 80.6 67.0 76.6 65.0 67.6 64.0 29.6 red
text 68.0 89 "V_{Z}" center size=7.4
line 64.5 80.6 64.5 86.6 thin
line 64.4 49.6 86.0 39.6 thin
dot 64.4 49.6
text 89.0 37 "breakdown" left size=6.8
text 180.0 111 "forward" left size=6.8
text 116.0 7 "characteristic" center bold size=7
pline 256.0 113.6 256.0 85.6 navy
pline 256.0 67.6 256.0 39.6 navy
circle 256.0 76.6 9 fill=white
text 256.0 78.4 "+" center bold size=8
text 256.0 69.4 "−" center bold size=8
text 270.0 74 "V_{i}" left size=7.2
pline 256.0 113.6 280.0 113.6 282.2 117.2 286.5 110 290.8 117.2 295.2 110 299.5 117.2 303.8 110 306.0 113.6 330.0 113.6 navy
text 293.0 121 "R_{S}" center size=7.2
pline 330.0 113.6 400.0 113.6 navy
pline 256.0 39.6 330.0 39.6 400.0 39.6 navy
pline 400.0 113.6 400.0 89.6 403.6 87.4 396.4 83.1 403.6 78.8 396.4 74.4 403.6 70.1 396.4 65.8 400.0 63.6 400.0 39.6 navy
text 414.0 74 "R_{L}" left size=7.2
dot 330.0 113.6
dot 330.0 39.6
arrow 259.9 113.6 268.9 113.6 red
text 264.9 117 "I_{S}" center bold size=7.2
line 330.0 39.6 330.0 70.1 navy
line 330.0 83.1 330.0 113.6 navy
poly 323.5 70.1 336.5 70.1 330.0 83.1 thin fill=cream
line 336.5 83.1 323.5 83.1 navy
line 323.5 83.1 321.0 79.1 navy
line 336.5 83.1 339.0 87.1 navy
text 316.0 74 "V_{Z}" right size=7.4
text 328.0 7 "voltage regulator" center bold size=7
:::

| Zener breakdown | Avalanche breakdown |
|---|---|
| Heavy doping, very thin depletion layer | Light doping, wide depletion layer |
| Strong field (about 10^{8} V/m) pulls electrons out of the bonds: they **tunnel** through the barrier | Fast carriers hit atoms and set free more pairs (**impact ionisation**) |
| Below about 5 V | Above about 6 V |
| Breakdown voltage falls with temperature | Breakdown voltage rises with temperature |

**Voltage regulator.** The Zener diode is connected in reverse bias, parallel to the load, with a series resistor R_{S}. If the input voltage or the load changes, the Zener current changes, but the output voltage stays at V_{Z}.

:::panel
I_{S} = (V_{i} − V_{Z})/R_{S}, I_{L} = V_{Z}/R_{L}, I_{Z} = I_{S} − I_{L}, P_{Z} = V_{Z}I_{Z}
:::

:::note Example 3 (Zener regulator)
V_{i} = 12 V, V_{Z} = 5.6 V, R_{S} = 220 Ω, R_{L} = 1 kΩ. Find the currents and the power of the Zener diode.
I_{S} = (12 − 5.6)/220 = **29.1 mA**. I_{L} = 5.6/1000 = **5.6 mA**.
I_{Z} = 29.1 − 5.6 = **23.5 mA**. P_{Z} = 5.6 × 23.5 × 10^{−3} = **0.13 W**.
:::

**Uses:** voltage regulator, reference voltage, protection against over-voltage, clipping circuits.

# 5.4 Light Emitting Diode (LED)

An **LED** is a p-n junction of a **direct band gap** semiconductor that emits light in **forward bias** (**injection electroluminescence**).

:::fig Light emitting diode
type: draw
size: 460 122
poly 60.0 27.6 210.0 27.6 210.0 53.6 60.0 53.6 thin fill=blue
poly 60.0 53.6 210.0 53.6 210.0 67.6 60.0 67.6 thin fill=pink
text 135.0 38 "n-type" center size=7
text 80.0 58 "p-type" center size=7
poly 48.0 21.6 222.0 21.6 222.0 27.6 48.0 27.6 thin fill=grey
poly 120.0 67.6 150.0 67.6 150.0 72.6 120.0 72.6 thin fill=grey
line 60.0 53.6 210.0 53.6 red
arrow 100.0 69.6 94.0 99.6 gold
arrow 174.0 69.6 180.0 99.6 gold
arrow 190.0 69.6 196.0 99.6 gold
line 146.0 70.6 146.0 107.6 thin
dot 146.0 70.6
text 146.0 110 "metal contact" center size=6.8
line 205.0 53.6 232.0 71.6 thin
dot 205.0 53.6
text 235.0 69 "junction" left size=6.8
text 82.0 101 "light" right size=6.8
text 135.0 7 "structure" center bold size=7
pline 280.0 85.6 336.0 85.6 364.0 73.6 420.0 73.6 navy
pline 280.0 47.6 336.0 47.6 364.0 35.6 420.0 35.6 navy
circle 372.0 77.6 2.4 thin fill=blue
circle 328.0 44.1 2.4 thin fill=white
circle 384.0 77.6 2.4 thin fill=blue
circle 316.0 44.1 2.4 thin fill=white
circle 396.0 77.6 2.4 thin fill=blue
circle 304.0 44.1 2.4 thin fill=white
circle 408.0 77.6 2.4 thin fill=blue
circle 292.0 44.1 2.4 thin fill=white
arrow 368.0 77.6 352.0 81.1 blue
arrow 332.0 44.1 348.0 40.6 red
arrow 350.0 78.6 350.0 44.6 gold
pline 356.0 60.6 357.3 62.9 358.6 63.5 359.9 61.9 361.2 59.3 362.5 57.7 363.8 58.3 365.1 60.7 366.4 63 367.7 63.5 369.0 61.8 370.3 59.2 371.6 57.7 372.9 58.3 374.2 60.7 375.5 63 376.8 63.5 378.1 61.8 379.4 59.2 380.7 57.6 382.0 58.3 383.3 60.8 384.6 63 385.9 63.5 387.2 61.7 388.5 59.1 red
arrow 390.0 60.6 400.0 60.6 red
text 404.0 58 "hν ≈ E_{g}" left size=6.8
text 304.0 91 "p" center bold size=7.4
text 396.0 91 "n" center bold size=7.4
text 350.0 7 "recombination in forward bias" center bold size=7
:::

**Working:** the forward voltage pushes electrons from the n-side and holes from the p-side into the junction. They recombine there. Each recombination can give a photon of energy hν ≈ E_{g}. The light goes out through the thin top layer and a plastic lens.

| Material | Colour | Wavelength |
|---|---|---|
| GaAs | Infrared | 870 to 940 nm |
| AlGaInP | Red, orange, yellow | 590 to 650 nm |
| InGaN | Green, blue | 450 to 530 nm |
| InGaN + yellow phosphor | **White** | Blue and yellow together |

**Advantages:** low voltage, long life (up to 50 000 h), small, quick (ns), little heat. **Limits:** damaged by too high current and temperature, so a **series resistor** is always necessary.

**Uses:** lamps, displays, indicators, remote controls, optical fibre links, traffic lights.

:::note Example 4 (series resistor and colour)
A red LED with E_{g} = 1.95 eV works at 2.0 V and 15 mA from a 5 V supply. Find the series resistor, the wavelength and the number of photons per second for an external efficiency of 20 %.
R = (5 − 2.0)/0.015 = **200 Ω**. λ = 1240/1.95 = **636 nm**.
Electrons per second = I/e = 0.015/1.602 × 10^{−19} = 9.36 × 10^{16}. Photons = 0.20 × 9.36 × 10^{16} = **1.87 × 10^{16} per second**.
:::

# 5.5 Photodiode

A **photodiode** is a p-n junction that works in **reverse bias** and changes **light into current**.

:::fig Photodiode in reverse bias
type: draw
size: 460 133
poly 40.0 45.6 96.0 45.6 96.0 87.6 40.0 87.6 thin fill=pink
poly 96.0 45.6 150.0 45.6 150.0 87.6 96.0 87.6 thin fill=cream
poly 150.0 45.6 206.0 45.6 206.0 87.6 150.0 87.6 thin fill=blue
text 58.0 77 "p" center bold size=7.6
text 188.0 77 "n" center bold size=7.6
text 123.0 93 "depletion region" center size=6.8
arrow 66.0 119.6 112.0 69.6 gold
text 62.0 121 "photon" center size=6.8
circle 120.0 63.6 2.6 thin fill=blue
arrow 123.0 63.6 150.0 63.6 blue
circle 116.0 54.6 2.6 thin fill=white
arrow 113.0 54.6 90.0 54.6 red
pline 40.0 66.6 26.0 66.6 26.0 27.6 108.0 27.6 navy
pline 206.0 66.6 220.0 66.6 220.0 27.6 138.0 27.6 navy
pline 138.0 27.6 131.0 27.6 navy
pline 115.0 27.6 108.0 27.6 navy
circle 123.0 27.6 8 fill=white
text 126.4 25 "+" center bold size=8
text 119.4 25 "−" center bold size=8
text 123.0 7 "working" center bold size=7
arrow 270.0 101.6 430.0 101.6 navy
arrow 390.0 17.6 390.0 123.6 navy
text 434.0 99 "V" left size=7.4
text 395.0 121 "I" left size=7.4
pline 278.0 99.6 396.0 101.6 402.0 105.6 406.0 113.6 408.0 121.6 red
text 274.0 95 "dark" right size=6.8
pline 278.0 73.6 370.0 75.6 386.0 76.6 396.0 81.6 402.0 91.6 406.0 105.6 red
text 274.0 71 "light 1" right size=6.8
pline 278.0 49.6 370.0 51.6 386.0 52.6 396.0 57.6 402.0 67.6 406.0 81.6 red
text 274.0 47 "light 2" right size=6.8
text 350.0 7 "characteristics" center bold size=7
:::

**Working:** a photon with hν ≥ E_{g} makes an **electron-hole pair** in or near the depletion region. The strong field there separates the two carriers. They give a **photocurrent** that is proportional to the light power. Without light only a very small **dark current** (nA) flows.

**PIN photodiode:** an intrinsic layer between p and n makes the depletion region wide. More light is absorbed, and the capacitance is small, so it is quick.

:::panel
Quantum efficiency: η = (electron-hole pairs collected per second)/(photons per second)
Responsivity: R = I_{ph}/P = ηeλ/(hc) = ηλ(nm)/1240 in A/W
:::

:::note Example 5 (responsivity)
A silicon photodiode has a quantum efficiency of 80 % at 850 nm. Find the responsivity and the photocurrent for 5 μW of light. Which voltage appears across a 100 kΩ load?
R = 0.80 × 850/1240 = **0.548 A/W**.
I_{ph} = 0.548 × 5 × 10^{−6} = **2.74 μA**. V = 2.74 × 10^{−6} × 10^{5} = **0.27 V**.
:::

**Uses:** optical fibre receivers, light meters, bar code readers, smoke detectors, remote controls, medical oximeters.

# 5.6 Phototransistor

A **phototransistor** is a transistor whose **base-collector junction receives light**. The base usually has no connection. The photocurrent of this junction works as the base current and is **amplified** by the transistor.

:::panel
I_{C} = (β + 1)I_{ph} (β = current gain)
:::

:::fig Phototransistor
type: draw
size: 460 144
circle 95.5 79.6 16.5 thin fill=cream
line 90.0 69.7 90.0 89.5 thick
line 90.0 84 103.2 91.7 navy
arrow 90.0 75.2 103.2 67.5 navy
pline 103.2 91.7 103.2 113.6 150.0 113.6 navy
pline 103.2 67.5 103.2 45.6 150.0 45.6 navy
text 150.0 119 "collector" center size=6.8
text 150.0 35 "emitter" center size=6.8
text 86.0 53 "" center size=6
arrow 50.0 91.6 78.0 83.6 red
arrow 52.5 100.3 80.5 92.3 red
text 46.0 91 "light" right size=6.8
text 100.0 17 "symbol" center bold size=7
circle 295.0 61.6 15.0 thin fill=cream
line 290.0 52.6 290.0 70.6 thick
line 290.0 65.6 302.0 72.6 navy
arrow 290.0 57.6 302.0 50.6 navy
dot 302.0 127.6
text 302.0 132 "+5 V" center bold size=7.4
line 302.0 127.6 302.0 119.6 navy
pline 302.0 119.6 302.0 114.6 305.6 112.6 298.4 108.6 305.6 104.6 298.4 100.6 305.6 96.6 298.4 92.6 302.0 90.6 302.0 85.6 navy
line 302.0 85.6 302.0 72.6 navy
text 314.0 101 "R_{C}" left size=7.2
pline 302.0 50.6 302.0 35.6 navy
line 295.0 29.6 309.0 29.6 navy
line 297.5 26.6 306.5 26.6 navy
line 300.0 23.6 304.0 23.6 navy
line 302.0 35.6 302.0 29.6 navy
line 302.0 79.6 350.0 79.6 navy
circle 352.0 79.6 2.0 thin fill=white
text 358.0 77 "output V_{CE}" left size=7
dot 302.0 79.6
arrow 252.0 69.6 274.0 62.6 red
arrow 254.4 77.2 276.4 70.2 red
text 248.0 69 "light" right size=6.8
text 310.0 7 "light switch" center bold size=7
:::

| Property | Photodiode | Phototransistor |
|---|---|---|
| Gain | 1 | 100 to 1000 |
| Output current | μA | mA |
| Speed | Very quick (ns) | Slower (μs) |
| Linearity | Very good | Medium |
| Use | Fast links, measurement | Switches, counters, opto-couplers |

:::note Example 6 (phototransistor)
Light makes a photocurrent of 4 μA in a phototransistor with β = 150. The supply is 5 V, the load resistor 4.7 kΩ. Find the collector current and the output voltage V_{CE}.
I_{C} = 151 × 4 × 10^{−6} = **0.604 mA**. V_{CE} = 5 − 0.604 × 4.7 = **2.16 V**.
:::

# 5.7 Light Dependent Resistor (LDR)

An **LDR** (photoresistor) is a layer of a semiconductor, usually **cadmium sulphide (CdS)**, whose **resistance falls when light falls on it**.

:::fig Light dependent resistor and its characteristic (log scales)
type: draw
size: 460 127.4
circle 100.0 61 38.0 thin fill=cream
circle 100.0 61 33.0 thin fill=white
pline 78.0 41 122.0 41 122.0 49 78.0 49 78.0 57 122.0 57 122.0 65 78.0 65 78.0 73 122.0 73 122.0 81 78.0 81 gold
line 86.0 26 86.0 7 thick
line 114.0 26 114.0 7 thick
line 120.0 65 154.0 87 thin
dot 120.0 65
text 157.0 84.4 "CdS track" left size=6.8
line 114.0 15 154.0 27 thin
dot 114.0 15
text 157.0 24.4 "leads" left size=6.8
arrow 34.0 101 58.0 87 red
arrow 38.0 107.9 62.0 93.9 red
arrow 280.0 19 410.0 19 navy
arrow 280.0 19 280.0 111 navy
text 414.0 16.4 "light (lux)" left size=6.8
text 280.0 115.4 "resistance" center size=6.8
line 288.0 89 396.0 21.8 red
line 288.0 19 288.0 16 thin
text 288.0 7.4 "1" center size=6.4
line 324.0 19 324.0 16 thin
text 324.0 7.4 "10" center size=6.4
line 360.0 19 360.0 16 thin
text 360.0 7.4 "100" center size=6.4
line 396.0 19 396.0 16 thin
text 396.0 7.4 "1000" center size=6.4
line 280.0 25 277.0 25 thin
text 274.0 22.4 "1 kΩ" right size=6.4
line 280.0 57 277.0 57 thin
text 274.0 54.4 "10 kΩ" right size=6.4
line 280.0 89 277.0 89 thin
text 274.0 86.4 "100 kΩ" right size=6.4
:::

**Working (photoconductivity):** photons with hν ≥ E_{g} lift electrons into the conduction band. More free carriers mean a higher conductivity. Dark: about 1 MΩ or more; bright light: some 100 Ω.

:::panel
R = R_{10}(10/E)^{γ} (R_{10} = resistance at 10 lux, E = light level in lux, γ = 0.6 to 0.9)
Voltage divider with a fixed resistor R_{1} above the LDR: V_{o} = V R_{LDR}/(R_{1} + R_{LDR})
:::

**Advantages:** cheap, sensitive, simple. **Limits:** slow (some 10 ms), not linear, depends on temperature, cadmium is poisonous.

**Uses:** automatic street lights, light meters of cameras, alarms, brightness control.

:::note Example 7 (street light circuit)
An LDR has R_{10} = 20 kΩ and γ = 0.7. It is in series with R_{1} = 10 kΩ on 5 V. Find its resistance and the voltage across it at 500 lux and at 1 lux.
500 lux: R = 20(10/500)^{0.7} = **1.29 kΩ**, V_{o} = 5 × 1.29/11.29 = **0.57 V** (day).
1 lux: R = 20(10/1)^{0.7} = **100 kΩ**, V_{o} = 5 × 100/110 = **4.55 V** (night: the lamp is switched on).
:::

# 5.8 Resistance Temperature Detectors (RTD)

An **RTD** uses the fact that the **resistance of a metal grows with temperature**. The best metal is **platinum**: stable, does not rust, almost linear.

:::fig Resistance temperature detector and the characteristic of Pt100
type: draw
size: 460 132
poly 200.0 71.6 198.7 76.6 195.0 80.3 190.0 81.6 40.0 81.6 35.0 80.3 31.3 76.6 30.0 71.6 30.0 65.6 31.3 60.6 35.0 56.9 40.0 55.6 190.0 55.6 195.0 56.9 198.7 60.6 200.0 65.6 thin fill=grey
poly 166.0 73.6 165.6 75.1 164.5 76.2 163.0 76.6 49.0 76.6 47.5 76.2 46.4 75.1 46.0 73.6 46.0 63.6 46.4 62.1 47.5 61 49.0 60.6 163.0 60.6 164.5 61 165.6 62.1 166.0 63.6 thin fill=cream
pline 52.0 74.6 56.4 62.6 60.8 74.6 65.2 62.6 69.6 74.6 74.0 62.6 78.4 74.6 82.8 62.6 87.2 74.6 91.6 62.6 96.0 74.6 100.4 62.6 104.8 74.6 109.2 62.6 113.6 74.6 118.0 62.6 122.4 74.6 126.8 62.6 131.2 74.6 135.6 62.6 140.0 74.6 144.4 62.6 148.8 74.6 153.2 62.6 157.6 74.6 red
line 166.0 71.6 226.0 71.6 navy
line 166.0 64.6 226.0 64.6 navy
line 90.0 68.6 70.0 103.6 thin
dot 90.0 68.6
text 70.0 106 "platinum wire" center size=6.8
line 150.0 61.6 170.0 35.6 thin
dot 150.0 61.6
text 170.0 28 "ceramic body" center size=6.8
line 44.0 56.6 56.0 35.6 thin
dot 44.0 56.6
text 56.0 28 "metal tube" center size=6.8
text 115.0 7 "construction" center bold size=7
arrow 278.0 25.6 420.0 25.6 navy
arrow 300.0 25.6 300.0 115.6 navy
text 424.0 23 "T (°C)" left size=6.8
text 300.0 120 "R (Ω)" center size=6.8
pline 284.4 47 289.6 49.2 294.8 51.4 300.0 53.6 305.2 55.8 310.4 58 315.6 60.1 320.8 62.3 326.0 64.4 331.2 66.5 336.4 68.6 341.6 70.7 346.8 72.8 352.0 74.8 357.2 76.9 362.4 78.9 367.6 81 372.8 83 378.0 85 383.2 87 388.4 88.9 393.6 90.9 398.8 92.8 404.0 94.8 409.2 96.7 red
line 300.0 25.6 300.0 22.6 thin
text 300.0 14 "0" center size=6.4
line 352.0 25.6 352.0 22.6 thin
text 352.0 14 "200" center size=6.4
line 404.0 25.6 404.0 22.6 thin
text 404.0 14 "400" center size=6.4
line 297.0 53.6 300.0 53.6 thin
text 294.0 55 "100" right size=6.4
line 297.0 81.6 300.0 81.6 thin
text 294.0 79 "200" right size=6.4
text 360.0 89 "Pt100" center bold size=7
:::

:::panel
R_{T} = R_{0}[1 + α(T − T_{0})] (α = temperature coefficient, Pt: 0.00385 per °C)
Pt100: R = 100 Ω at 0 °C; about 0.385 Ω per °C
:::

| Range | Material | Property |
|---|---|---|
| **Low temperature** (below about 70 K) | Germanium, carbon, ruthenium oxide, rhodium-iron alloy | Metals become insensitive here; the resistance of **semiconductors rises** strongly when it is cooled |
| **Medium temperature** (−200 to 300 °C) | Platinum, nickel (−60 to 180 °C), copper (−50 to 150 °C) | Good linearity, cheap (Cu, Ni) |
| **High temperature** (up to 850 °C) | Platinum (Pt100, Pt1000) in ceramic; tungsten in vacuum for higher values | Must be protected from dirt and rust |

**Construction:** a thin platinum wire is wound on a ceramic or glass body, or a platinum film is put on a ceramic plate. A metal tube protects it. **Measurement:** in a **Wheatstone bridge** or with a constant current. With **3 or 4 wires** the resistance of the leads is cancelled.

**Advantages:** very exact, stable, linear. **Limits:** expensive, slow, needs a current (**self-heating**), small change of resistance.

:::note Example 8 (Pt100)
a) Find the resistance of a Pt100 at 100 °C and at −50 °C. b) It shows 127.7 Ω. Find the temperature. c) A measuring current of 1 mA flows. Find the heat produced at 100 °C.
a) 100(1 + 0.00385 × 100) = **138.5 Ω**; 100(1 − 0.00385 × 50) = **80.75 Ω**.
b) T = (127.7 − 100)/0.385 = **71.9 °C**.
c) P = I^{2}R = 10^{−6} × 138.5 = **0.139 mW** (small, so the error is small).
:::

# 5.9 Sensing Mechanisms

A **sensor** changes a physical or chemical quantity into an electrical signal.

:::fig Measuring chain with a sensor
type: draw
size: 460 45
poly 12 7 88 7 88 39 12 39 thin fill=blue
text 50 26.4 "Quantity" center bold size=6.8
text 50 15.4 "light, heat, force" center size=6.3
arrow 88 23 102 23 navy
poly 102 7 178 7 178 39 102 39 thin fill=cream
text 140 26.4 "Sensor" center bold size=6.8
text 140 15.4 "change to R, Q, V" center size=6.3
arrow 178 23 192 23 navy
poly 192 7 268 7 268 39 192 39 thin fill=green
text 230 26.4 "Conditioning" center bold size=6.8
text 230 15.4 "amplify, filter" center size=6.3
arrow 268 23 282 23 navy
poly 282 7 358 7 358 39 282 39 thin fill=cream
text 320 26.4 "ADC" center bold size=6.8
text 320 15.4 "digital value" center size=6.3
arrow 358 23 372 23 navy
poly 372 7 448 7 448 39 372 39 thin fill=pink
text 410 26.4 "Output" center bold size=6.8
text 410 15.4 "display, control" center size=6.3
:::

| Mechanism | What changes | Sensor |
|---|---|---|
| **Resistive** | Resistance | RTD, thermistor, LDR, strain gauge, gas sensor |
| **Capacitive** | Distance, area or dielectric of a capacitor | Touch screen, humidity, pressure |
| **Inductive** | Inductance, induced voltage | LVDT, proximity sensor |
| **Piezoelectric** | Charge by force | Vibration, pressure, ultrasound |
| **Photoelectric** | Current by light | Photodiode, phototransistor, PMT |
| **Thermoelectric** | Voltage by temperature difference | Thermocouple |
| **Magnetic (Hall)** | Voltage by magnetic field | Position, speed, current |
| **Chemical** | Surface charge, resistance | MOS gas sensor, pH sensor |

**Characteristics of a sensor**

| Term | Meaning |
|---|---|
| **Sensitivity** | Change of output ÷ change of input |
| **Range** | Lowest to highest value that can be measured |
| **Resolution** | Smallest change that can be detected |
| **Accuracy** | Difference from the true value |
| **Linearity** | Output is proportional to the input |
| **Response time** | Time to reach the final value (usually 90 %) |
| **Selectivity** | Answers only to the wanted quantity |
| **Repeatability** | Same input gives the same output again |

# 5.10 Piezoelectric Sensors

**Piezoelectric effect:** some crystals get **electric charges on their surfaces when they are pressed or stretched** (direct effect). When a voltage is applied, they change their size (**inverse effect**).

:::fig Direct piezoelectric effect: the sign of the voltage follows the force
type: draw
size: 460 126.6
poly 44.0 49.6 116.0 49.6 116.0 89.6 44.0 89.6 thin fill=cream
poly 44.0 89.6 116.0 89.6 116.0 94.6 44.0 94.6 thin fill=grey
poly 44.0 44.6 116.0 44.6 116.0 49.6 44.0 49.6 thin fill=grey
pline 116.0 91.6 138.0 91.6 138.0 78.6 navy
pline 116.0 47.6 138.0 47.6 138.0 60.6 navy
circle 138.0 69.6 9.0 thin fill=white
text 138.0 67 "V" center size=7.4
text 88.0 7 "no force" center bold size=7
poly 184.0 55.6 256.0 55.6 256.0 83.6 184.0 83.6 thin fill=cream
poly 184.0 83.6 256.0 83.6 256.0 88.6 184.0 88.6 thin fill=grey
poly 184.0 50.6 256.0 50.6 256.0 55.6 184.0 55.6 thin fill=grey
text 193.0 75 "+" center bold size=7.6
text 193.0 59 "−" center bold size=7.6
text 211.0 75 "+" center bold size=7.6
text 211.0 59 "−" center bold size=7.6
text 229.0 75 "+" center bold size=7.6
text 229.0 59 "−" center bold size=7.6
text 247.0 75 "+" center bold size=7.6
text 247.0 59 "−" center bold size=7.6
arrow 220.0 110.6 220.0 88.6 red
arrow 220.0 28.6 220.0 50.6 red
text 227.0 100 "F" left bold size=7.4
pline 256.0 85.6 278.0 85.6 278.0 78.6 navy
pline 256.0 53.6 278.0 53.6 278.0 60.6 navy
circle 278.0 69.6 9.0 thin fill=white
text 278.0 67 "+" center size=7.4
text 228.0 7 "pressed" center bold size=7
poly 324.0 43.6 396.0 43.6 396.0 95.6 324.0 95.6 thin fill=cream
poly 324.0 95.6 396.0 95.6 396.0 100.6 324.0 100.6 thin fill=grey
poly 324.0 38.6 396.0 38.6 396.0 43.6 324.0 43.6 thin fill=grey
text 333.0 87 "−" center bold size=7.6
text 333.0 47 "+" center bold size=7.6
text 351.0 87 "−" center bold size=7.6
text 351.0 47 "+" center bold size=7.6
text 369.0 87 "−" center bold size=7.6
text 369.0 47 "+" center bold size=7.6
text 387.0 87 "−" center bold size=7.6
text 387.0 47 "+" center bold size=7.6
arrow 360.0 100.6 360.0 120.6 red
arrow 360.0 38.6 360.0 18.6 red
text 367.0 112 "F" left bold size=7.4
pline 396.0 97.6 418.0 97.6 418.0 78.6 navy
pline 396.0 41.6 418.0 41.6 418.0 60.6 navy
circle 418.0 69.6 9.0 thin fill=white
text 418.0 67 "−" center size=7.4
text 368.0 7 "stretched" center bold size=7
:::

**Cause:** the crystal has no centre of symmetry. The force moves the positive and negative ions differently, so that dipoles appear.

**Materials:** quartz, Rochelle salt, tourmaline (natural); **PZT** (lead zirconate titanate), barium titanate (ceramics); PVDF (plastic film).

:::panel
Q = dF (d = piezoelectric constant in C/N), C = ε_{0}ε_{r}A/t, V = Q/C = dFt/(ε_{0}ε_{r}A)
:::

**Uses:** accelerometers, microphones, knock sensors in engines, pressure sensors, ultrasonic transducers, gas lighters, energy harvesting. **Limits:** only for **changing** forces, because the charge leaks away; high output resistance, so a charge amplifier is needed.

:::note Example 9 (charge and voltage)
A PZT disc (d = 300 pC/N, ε_{r} = 1700) has an area of 2 cm^{2} and a thickness of 1 mm. A force of 20 N acts on it. Find the charge, the capacitance and the open-circuit voltage.
Q = 300 × 10^{−12} × 20 = **6.0 nC**.
C = 8.854 × 10^{−12} × 1700 × 2 × 10^{−4}/10^{−3} = **3.01 nF**. V = 6.0/3.01 = **1.99 V**.
:::

# 5.11 Metal Oxide Semiconductor (MOS) Gas Sensors

A MOS gas sensor is a porous layer of a metal oxide, for example **SnO_{2}**, ZnO or WO_{3}, whose **resistance changes when gas molecules react on its surface**.

:::fig Grains of tin oxide in clean air and in a reducing gas
type: draw
size: 460 149
circle 76.0 97.6 33.0 thin fill=cream
circle 76.0 97.6 22.0 thin fill=blue
circle 144.0 97.6 33.0 thin fill=cream
circle 144.0 97.6 22.0 thin fill=blue
text 96.5 130.5 "O^{−}" center size=6
text 55.5 130.5 "O^{−}" center size=6
text 35.0 95 "O^{−}" center size=6
text 55.5 59.5 "O^{−}" center size=6
text 96.5 59.5 "O^{−}" center size=6
text 185.0 95 "O^{−}" center size=6
text 164.5 130.5 "O^{−}" center size=6
text 123.5 130.5 "O^{−}" center size=6
text 123.5 59.5 "O^{−}" center size=6
text 164.5 59.5 "O^{−}" center size=6
pline 44.0 25.6 45.6 25.6 47.3 25.6 49.0 25.6 50.6 25.6 52.2 25.6 53.9 25.6 55.5 25.6 57.2 25.6 58.9 25.6 60.5 25.6 62.1 25.6 63.8 25.6 65.5 25.6 67.1 25.6 68.8 25.6 70.4 25.6 72.0 25.6 73.7 25.7 75.3 25.7 77.0 25.8 78.7 25.9 80.3 26.1 81.9 26.4 83.6 26.9 85.2 27.5 86.9 28.3 88.5 29.3 90.2 30.7 91.8 32.3 93.5 34.3 95.2 36.6 96.8 39.2 98.4 42 100.1 44.8 101.8 47.6 103.4 50.2 105.0 52.4 106.7 54.2 108.3 55.2 110.0 55.6 111.6 55.2 113.3 54.2 115.0 52.4 116.6 50.2 118.2 47.6 119.9 44.8 121.5 42 123.2 39.2 124.8 36.6 126.5 34.3 128.1 32.3 129.8 30.7 131.4 29.3 133.1 28.3 134.8 27.5 136.4 26.9 138.1 26.4 139.7 26.1 141.3 25.9 143.0 25.8 144.6 25.7 146.3 25.7 147.9 25.6 149.6 25.6 151.2 25.6 152.9 25.6 154.6 25.6 156.2 25.6 157.8 25.6 159.5 25.6 161.1 25.6 162.8 25.6 164.4 25.6 166.1 25.6 167.8 25.6 169.4 25.6 171.1 25.6 172.7 25.6 174.3 25.6 176.0 25.6 red
text 180.0 25 "barrier" left size=6.6
text 110.0 7 "clean air: high resistance" center bold size=7
circle 296.0 97.6 33.0 thin fill=cream
circle 296.0 97.6 30.0 thin fill=blue
circle 364.0 97.6 33.0 thin fill=cream
circle 364.0 97.6 30.0 thin fill=blue
text 296.0 137 "CO" center size=6.6
arrow 306.0 137.6 322.0 127.6 thin
text 364.0 137 "CO_{2}" center size=6.6
arrow 340.0 127.6 352.0 136.6 thin
pline 264.0 25.6 265.6 25.6 267.3 25.6 268.9 25.6 270.6 25.6 272.2 25.6 273.9 25.6 275.6 25.6 277.2 25.6 278.9 25.6 280.5 25.6 282.1 25.6 283.8 25.6 285.4 25.6 287.1 25.6 288.8 25.6 290.4 25.6 292.1 25.6 293.7 25.6 295.4 25.6 297.0 25.7 298.6 25.7 300.3 25.8 301.9 25.9 303.6 26 305.2 26.2 306.9 26.4 308.6 26.7 310.2 27.1 311.9 27.6 313.5 28.2 315.1 28.9 316.8 29.7 318.4 30.5 320.1 31.4 321.8 32.2 323.4 33 325.1 33.7 326.7 34.2 328.4 34.5 330.0 34.6 331.6 34.5 333.3 34.2 334.9 33.7 336.6 33 338.2 32.2 339.9 31.4 341.6 30.5 343.2 29.7 344.9 28.9 346.5 28.2 348.1 27.6 349.8 27.1 351.4 26.7 353.1 26.4 354.8 26.2 356.4 26 358.1 25.9 359.7 25.8 361.4 25.7 363.0 25.7 364.6 25.6 366.3 25.6 367.9 25.6 369.6 25.6 371.2 25.6 372.9 25.6 374.6 25.6 376.2 25.6 377.9 25.6 379.5 25.6 381.1 25.6 382.8 25.6 384.4 25.6 386.1 25.6 387.8 25.6 389.4 25.6 391.1 25.6 392.7 25.6 394.4 25.6 396.0 25.6 red
text 400.0 25 "barrier" left size=6.6
text 330.0 7 "with gas: low resistance" center bold size=7
text 76.0 95 "electrons" center size=6
text 296.0 95 "electrons" center size=6
line 170.0 85.6 222.0 69.6 thin
dot 170.0 85.6
text 222.0 62 "depletion layer" center size=6.8
:::

**Working (n-type SnO_{2})**

1. A small heater keeps the layer at 200 to 400 °C.
2. **In clean air** oxygen molecules are adsorbed. They take electrons from the grains and become O^{−} ions. A **depletion layer** appears at the surface of each grain. The potential barrier between the grains is high, so the **resistance is high**.
3. **A reducing gas** (CO, H_{2}, LPG, alcohol) reacts with the oxygen ions, for example CO + O^{−} → CO_{2} + e^{−}. The electrons go back into the grain, the barrier becomes low, and the **resistance falls**.
4. An **oxidising gas** (NO_{2}, O_{3}) takes more electrons, so the resistance rises. In a p-type oxide (CuO, NiO) all changes are opposite.

:::panel
Sensitivity for a reducing gas and an n-type oxide: S = R_{air}/R_{gas}
:::

**Advantages:** cheap, small, long life, quick. **Limits:** heater needs power, poor selectivity (answers to many gases), influence of moisture. **Improvement:** small additions of Pt or Pd as catalysts, nano-size grains, sensor arrays (electronic nose).

**Uses:** gas leak alarms, breath alcohol testers, air quality monitors, fire detection.

:::note Example 10 (gas alarm)
A SnO_{2} sensor has 60 kΩ in clean air and 7.5 kΩ in air with LPG. It is in series with a load resistor of 10 kΩ on 5 V. Find the sensitivity and the voltage across the load resistor in both cases.
S = 60/7.5 = **8**. Air: V = 5 × 10/70 = **0.71 V**. Gas: V = 5 × 10/17.5 = **2.86 V**. A comparator set at 2 V starts the alarm.
:::

# 5.12 Hall Sensor

When a current flows through a thin semiconductor plate in a **magnetic field**, the Lorentz force pushes the carriers to one side. A voltage appears across the plate, at right angles to current and field: the **Hall voltage**.

:::fig Hall sensor
type: draw
size: 460 114.4
poly 60 25 210 25 210 39 60 39 thin fill=cream
poly 60 39 210 39 256 73 106 73 thin fill=green
poly 210 25 256 59 256 73 210 39 thin fill=grey
arrow 26 47 74 47 navy
text 22 44.4 "I" right bold size=7.6
arrow 240 49 276 49 navy
arrow 110 107 110 61 red
arrow 148 107 148 61 red
arrow 186 107 186 61 red
text 98 102.4 "B" right bold size=7.6
dot 135 39
dot 181 73
line 135 39 135 7 thin
line 135 7 300 7 thin
line 181 73 181 97 thin
line 181 97 300 97 thin
line 300 7 300 43 thin
line 300 61 300 97 thin
circle 300.0 52 9.0 thin fill=white
text 300 49.4 "V_{H}" center size=6.6
dim 52 25 52 39 ""
text 47 28.4 "t" right size=7.4
poly 392 63 391.5 65 390 66.5 388 67 340 67 338 66.5 336.5 65 336 63 336 41 336.5 39 338 37.5 340 37 388 37 390 37.5 391.5 39 392 41 thin fill=blue
text 364 49.4 "amplifier" center size=6.6
arrow 309 52 336 52 navy
arrow 392 52 416 52 navy
text 420 49.4 "output" left size=6.8
:::

:::panel
V_{H} = BI/(net) = R_{H}BI/t (n = carrier concentration, t = thickness, R_{H} = 1/(ne))
:::

A semiconductor (InSb, InAs, GaAs, Si) is used because its **n is small**, so V_{H} is much larger than in a metal. An amplifier is on the same chip.

- **Linear Hall sensor:** output voltage is proportional to B: measurement of magnetic field and of current without contact.
- **Hall switch:** a comparator (Schmitt trigger) gives on or off: position, speed of a wheel, closed cover of a laptop or phone.

**Advantages:** no contact, no wear, works in dirt and oil, also for fields that do not change. **Uses:** brushless motors, speed of car wheels (ABS), current clamp, ignition, joysticks, flow meters.

:::note Example 11 (Hall sensor)
A sensor with n = 1.0 × 10^{22} m^{−3} and a thickness of 0.10 mm carries 5 mA. Find the Hall voltage at 0.20 T. What would it be for copper (n = 8.5 × 10^{28} m^{−3}) of the same size?
V_{H} = 0.20 × 5 × 10^{−3}/(10^{22} × 1.602 × 10^{−19} × 10^{−4}) = **6.24 mV**.
Copper: 6.24 mV × 10^{22}/(8.5 × 10^{28}) = **0.73 nV**, much too small. So semiconductors are used.
:::

# 5.13 Superconducting Nanowire Single Photon Detector (SNSPD)

An **SNSPD** detects **single photons** with a very thin and narrow superconducting wire.

:::fig Superconducting nanowire single photon detector
type: draw
size: 460 135
pline 20.0 29.6 40.0 29.6 40.0 95.6 56.0 95.6 56.0 29.6 72.0 29.6 72.0 95.6 88.0 95.6 88.0 29.6 104.0 29.6 104.0 95.6 120.0 95.6 120.0 29.6 136.0 29.6 136.0 95.6 156.0 95.6 thick
circle 88.0 69.6 5.0 thin fill=pink
arrow 106.0 121.6 90.0 76.6 gold
text 110.0 123 "photon" left size=6.8
text 88.0 7 "meander of a nanowire" center bold size=7
poly 232.0 92.6 324.0 92.6 324.0 110.6 232.0 110.6 thin fill=blue
pline 236.0 106.6 266.0 106.6 278.0 106.6 290.0 106.6 316.0 106.6 red
pline 236.0 96.6 266.0 96.6 278.0 96.6 290.0 96.6 316.0 96.6 red
arrow 312.0 106.6 321.0 106.6 red
arrow 312.0 96.6 321.0 96.6 red
text 225.0 99 "1" right bold size=7.2
text 278.0 84 "bias just below I_{c}" center size=6.6
poly 232.0 60.6 324.0 60.6 324.0 78.6 232.0 78.6 thin fill=blue
circle 278.0 69.6 5.0 thin fill=pink
pline 236.0 74.6 266.0 74.6 278.0 77 290.0 74.6 316.0 74.6 red
pline 236.0 64.6 266.0 64.6 278.0 62.2 290.0 64.6 316.0 64.6 red
arrow 312.0 74.6 321.0 74.6 red
arrow 312.0 64.6 321.0 64.6 red
text 225.0 67 "2" right bold size=7.2
text 278.0 52 "hotspot" center size=6.6
poly 232.0 28.6 324.0 28.6 324.0 46.6 232.0 46.6 thin fill=blue
poly 270.0 28.6 286.0 28.6 286.0 46.6 270.0 46.6 thin fill=pink
text 225.0 35 "3" right bold size=7.2
text 278.0 20 "resistive bar" center size=6.6
arrow 364.0 35.6 436.0 35.6 navy
arrow 364.0 35.6 364.0 101.6 navy
pline 364.0 37.6 374.0 37.6 378.0 85.6 380.5 76.9 383.0 69.8 385.5 63.9 388.0 59.2 390.5 55.3 393.0 52.1 395.5 49.4 398.0 47.3 400.5 45.5 403.0 44.1 405.5 42.9 408.0 42 410.5 41.2 413.0 40.5 415.5 40 418.0 39.6 420.5 39.2 423.0 38.9 425.5 38.7 428.0 38.5 red
text 400.0 23 "time (ns)" center size=6.8
text 366.0 106 "voltage pulse" left size=6.8
:::

**Construction:** a wire of NbN, NbTiN or WSi, about 5 nm thick and 100 nm wide, laid as a **meander** over an area of about 10 μm × 10 μm. It is cooled to 1 to 4 K and carries a **bias current just below the critical current**.

**Working**

1. The wire is superconducting: no voltage.
2. A photon is absorbed. Its energy breaks many Cooper pairs and makes a small normal **hotspot**.
3. The current must flow round the hotspot. There the current density becomes larger than the critical value, and a **resistive bar** appears across the whole wire (about 1 kΩ).
4. The current goes into the 50 Ω amplifier: a **voltage pulse** shows the photon.
5. The wire cools down and is superconducting again after some nanoseconds.

| Feature | SPAD | SNSPD |
|---|---|---|
| Principle | Avalanche in a p-n junction | Hotspot in a superconductor |
| Temperature | Room temperature | 1 to 4 K |
| Efficiency | 50 to 70 % (Si, visible) | Above 90 %, also in the infrared |
| Dark counts | 100 to 1000 per second | Less than 1 per second possible |
| Timing jitter | Some 100 ps | Some 10 ps |
| Cost | Low | High (cryostat) |

**Uses:** quantum communication (QKD), optical quantum computers, laser communication with space probes, LiDAR, fluorescence microscopes.

:::note Example 12 (energy of a photon and the gap)
A photon of 1550 nm hits an NbN wire with T_{c} = 12 K. How many times larger is its energy than the energy 2Δ = 3.52kT_{c} that breaks one Cooper pair?
E = 1240/1550 = **0.80 eV**. 2Δ = 3.52 × 8.617 × 10^{−5} × 12 = **3.64 meV**.
Ratio = 0.80/0.00364 = **220**. So one photon can break some hundred Cooper pairs; a hotspot appears.
:::

# 5.14 Practice (with answers)

:::panel
1. Which type of band gap is necessary for an LED? (**direct**)
2. E_{g} = 2.48 eV. Find the wavelength. (**500 nm**)
3. How does the band gap change when a quantum dot becomes smaller? (**it grows, blue shift**)
4. A 9 V supply feeds a 6.2 V Zener diode through 140 Ω. Find the current without load. (**20 mA**)
5. In which bias does a photodiode work? (**reverse bias**)
6. η = 0.62, λ = 1000 nm. Find the responsivity. (**0.50 A/W**)
7. Find the resistance of a Pt100 at 200 °C. (**177 Ω**)
8. A quartz crystal has d = 2.3 pC/N. Find the charge for 100 N. (**230 pC**)
9. What happens to the resistance of SnO_{2} in CO? (**it falls**)
10. Why is an SNSPD cooled to a few kelvin? (**the wire must be superconducting**)
:::

# 5.15 Quick Revision

:::panel
**Direct gap:** same k, photon (GaAs, GaN). **Indirect:** phonon needed (Si, Ge). λ(nm) = 1240/E_{g}(eV).
**Band gap engineering:** alloys, heterostructures, quantum confinement, strain.
**Zener:** reverse breakdown, constant voltage, tunnelling below 5 V, avalanche above 6 V.
**LED:** forward bias, recombination. **Photodiode:** reverse bias, R = ηλ/1240. **Phototransistor:** (β + 1)I_{ph}.
**LDR:** CdS, resistance falls with light. **RTD:** R = R_{0}(1 + αΔT), Pt100; low temperature: Ge, carbon.
**Piezo:** Q = dF, V = Q/C. **MOS gas sensor:** O^{−} on the grains, S = R_{air}/R_{gas}.
**Hall:** V_{H} = BI/(net), small n is good. **SNSPD:** hotspot in a cold nanowire, bias just below I_{c}.
:::

# 5.16 Important Exam Questions

:::panel
1. Distinguish between direct and indirect band gap semiconductors with E-k diagrams.
2. What is band gap engineering? Explain its methods and applications.
3. Explain the working and the I-V characteristics of a Zener diode. Explain its use as a voltage regulator.
4. Explain the construction and working of an LED.
5. Explain the working of a photodiode. Define quantum efficiency and responsivity.
6. Explain the phototransistor. Compare it with a photodiode.
7. Explain the light dependent resistor with an application.
8. What is an RTD? Explain the materials for high, medium and low temperatures.
9. Explain the sensing mechanisms and the characteristics of sensors.
10. Explain the piezoelectric effect and piezoelectric sensors.
11. Explain the working of a metal oxide semiconductor gas sensor.
12. Explain the Hall sensor. Derive the Hall voltage.
13. Explain the construction and working of an SNSPD.
:::

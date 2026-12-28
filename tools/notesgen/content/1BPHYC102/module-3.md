---
code: 1BPHYC102
subject: Physics for Sustainable Structural Systems
scheme: VTU 2025 Scheme
module: 3
title: Acoustics, Radiometry and Photometry
syllabus: Acoustics: introduction to acoustics, types of acoustics, reverberation and reverberation time, absorption power and absorption coefficient, requisites for acoustics in auditorium, Sabine's formula (derivation), measurement of absorption coefficient, factors affecting the acoustics and remedial measures, sound insulation and its measurements, noise and its measurements, impact of noise in multi-storeyed buildings. Radiometry and photometry: radiation quantities, spectral quantities, relation between luminance and radiant quantities, reflectance and transmittance, photometry (cosine law and inverse square law).
---

# 3.1 Introduction to Acoustics

**Acoustics** is the science of **sound**: how it is made, how it travels, how it is received and what it does. Sound is a longitudinal wave in air, liquids and solids. We hear **20 Hz to 20 kHz**. Its velocity in air is about **343 m/s** at 20 °C.

:::panel
**Intensity I = power/area** (W/m^{2}). **Sound level L = 10 log_{10}(I/I_{0}) dB**, I_{0} = 10^{−12} W/m^{2} (threshold of hearing)
:::

| Sound | Level (dB) |
|---|---|
| Quiet library | 30 to 40 |
| Conversation | 60 |
| Busy street | 80 |
| Horn, concert | 100 to 110 |
| Threshold of pain | 120 to 130 |

**Types of acoustics**

| Type | Subject |
|---|---|
| **Architectural acoustics** | Good hearing in halls and rooms |
| **Environmental acoustics** | Noise of traffic and industry and its control |
| **Structural acoustics** | Sound in walls, floors, machines |
| **Musical acoustics** | Musical instruments and voice |
| **Electroacoustics** | Microphones, loudspeakers, recording |
| **Ultrasonics** | Above 20 kHz: testing, medicine |
| **Underwater acoustics** | SONAR, sea research |
| **Psychoacoustics** | How people hear sound |

# 3.2 Reverberation and Reverberation Time

When a source in a hall stops, the sound does not stop at once. The waves are reflected again and again from the walls, floor and ceiling.

:::panel
**Reverberation** = the sound stays in the hall after the source has stopped.
**Reverberation time T** = the time in which the intensity falls to **one millionth (10^{−6})** of its value, that is by **60 dB**.
:::

:::fig Reverberation in a hall
type: draw
size: 460 136
poly 34.0 23.6 216.0 23.6 216.0 121.6 34.0 121.6 thin fill=grey
poly 40.0 29.6 210.0 29.6 210.0 115.6 40.0 115.6 thin fill=white
poly 52.0 55.6 58.0 55.6 65.0 49.6 65.0 69.6 58.0 63.6 52.0 63.6 thin fill=pink
circle 182.0 61.6 5.0 thin fill=cream
poly 178.0 43.6 186.0 43.6 186.0 56.6 178.0 56.6 thin fill=cream
text 182.0 35 "listener" center size=6.6
text 60.0 39 "source" center size=6.6
arrow 67.0 59.6 175.0 61.6 red
line 67.0 59.6 128.0 115.6 blue
arrow 128.0 115.6 175.0 61.6 blue
line 67.0 59.6 130.0 29.6 blue
arrow 130.0 29.6 175.0 61.6 blue
line 67.0 59.6 100.0 115.6 gold
line 100.0 115.6 210.0 81.6 gold
arrow 210.0 81.6 188.0 65.6 gold
text 125.0 7 "direct and reflected sound" center bold size=7
arrow 276.0 29.6 436.0 29.6 navy
arrow 276.0 29.6 276.0 119.6 navy
text 440.0 27 "t" left size=7.4
text 276.0 124 "level (dB)" center size=6.8
pline 276.0 29.6 278.0 48.5 280.0 62.7 282.0 73.3 284.0 81.4 286.0 87.4 288.0 91.9 290.0 95.3 292.0 97.9 294.0 99.8 296.0 101.2 298.0 102.3 300.0 103.1 302.0 103.7 304.0 104.2 306.0 104.6 308.0 104.8 310.0 105 312.0 105.2 314.0 105.3 316.0 105.3 316.0 105.6 400.0 43.6 red
line 316.0 29.6 316.0 109.6 cons
text 316.0 113 "source off" center size=6.6
line 276.0 105.6 316.0 105.6 cons
line 400.0 29.6 400.0 43.6 cons
dim 316.0 37.6 400.0 37.6 ""
text 358.0 42 "T" center bold size=7.4
dim 410.0 43.6 410.0 105.6 ""
text 414.0 72 "60 dB" left size=6.8
line 316.0 105.6 414.0 105.6 cons
line 400.0 43.6 414.0 43.6 cons
text 356.0 7 "growth and decay" center bold size=7
:::

- **T too large:** the syllables overlap, and speech is not clear.
- **T too small:** the hall sounds "dead", and the sound is weak.

| Room | Best T (s) |
|---|---|
| Classroom, lecture hall | 0.5 to 1.0 |
| Cinema | 0.8 to 1.2 |
| Auditorium for speech and music | 1.0 to 1.5 |
| Concert hall | 1.8 to 2.2 |
| Recording studio | 0.2 to 0.4 |

# 3.3 Absorption Coefficient and Absorption Power

:::panel
**Absorption coefficient a = sound energy absorbed by the surface/sound energy that falls on it**
**Open window: a = 1** (all the energy goes out, nothing comes back). Unit: open window unit (O.W.U.)
:::

A second definition: the area of an **open window** that absorbs as much sound as 1 m^{2} of the surface.

**Absorption power (total absorption):** the sum over all surfaces, in m^{2} sabine (metric sabine):

:::panel
**A = Σ aS = a_{1}S_{1} + a_{2}S_{2} + a_{3}S_{3} + …**. Mean coefficient = A/S
:::

| Material (at 500 Hz, typical) | a |
|---|---|
| Marble, plastered wall | 0.01 to 0.03 |
| Concrete floor | 0.02 |
| Wood panel | 0.10 to 0.17 |
| Heavy curtain | 0.50 |
| Carpet on felt | 0.30 to 0.50 |
| Mineral wool, acoustic tiles | 0.60 to 0.90 |
| One person on a seat | 0.45 m^{2} |

a depends on the material **and on the frequency**: porous materials absorb high tones, thin panels absorb low tones.

# 3.4 Sabine's Formula

## 3.4.1 Derivation

**Assumptions:** 1. The sound energy has the same density everywhere in the hall. 2. It travels equally in all directions. 3. The absorption does not depend on the intensity. 4. Losses in the air are neglected.

:::fig Energy that falls on a wall element; energy balance of the hall
type: draw
size: 460 117.6
line 60 21.6 240 21.6 thick
line 64 21.6 60 16.6 thin
line 72 21.6 68 16.6 thin
line 80 21.6 76 16.6 thin
line 88 21.6 84 16.6 thin
line 96 21.6 92 16.6 thin
line 104 21.6 100 16.6 thin
line 112 21.6 108 16.6 thin
line 120 21.6 116 16.6 thin
line 128 21.6 124 16.6 thin
line 136 21.6 132 16.6 thin
line 144 21.6 140 16.6 thin
line 152 21.6 148 16.6 thin
line 160 21.6 156 16.6 thin
line 168 21.6 164 16.6 thin
line 176 21.6 172 16.6 thin
line 184 21.6 180 16.6 thin
line 192 21.6 188 16.6 thin
line 200 21.6 196 16.6 thin
line 208 21.6 204 16.6 thin
line 216 21.6 212 16.6 thin
line 224 21.6 220 16.6 thin
line 232 21.6 228 16.6 thin
line 240 21.6 236 16.6 thin
line 141 22.6 159 22.6 red
text 150 7 "ds" center size=7.4
line 150 21.6 150 109.6 cons
poly 190.6 73.6 199.3 84.6 187.6 92.2 181 79.9 thin fill=pink
line 150 21.6 190.6 73.6 navy
line 150 21.6 181 79.9 navy
pline 163.1 46.3 162.3 46.8 161.4 47.2 160.5 47.6 159.6 47.9 158.7 48.2 157.7 48.5 156.8 48.8 155.8 49 154.9 49.2 153.9 49.3 152.9 49.4 152.0 49.5 151.0 49.6 150.0 49.6 thin
text 158 53 "θ" center size=7.2
text 177 45 "r" center size=7.4
line 189.8 82.8 216 95.6 thin
dot 189.8 82.8
text 219 93 "volume dV" left size=6.8
pline 236.0 21.6 233.8 40.7 227.5 58.9 217.2 75.2 203.6 88.8 187.3 99.1 169.1 105.4 150.0 107.6 130.9 105.4 112.7 99.1 96.4 88.8 82.8 75.2 72.5 58.9 66.2 40.7 64.0 21.6 dash
text 108 49 "all sound within r = v" center size=6.6
text 108 40 "arrives in 1 s" center size=6.6
poly 330 27.6 410 27.6 410 95.6 330 95.6 thin fill=blue
text 370 71 "hall: volume V" center size=6.8
text 370 60 "energy EV" center bold size=6.8
arrow 412 61.6 430 61.6 red
arrow 328 61.6 310 61.6 red
arrow 370 97.6 370 111.6 red
arrow 370 25.6 370 11.6 red
text 370 43 "lost per second: EvA/4" center size=6.2
:::

**Step 1: energy that falls on a wall.** E = energy density, v = velocity of sound. Take a small area ds of the wall and a volume element dV at the distance r and the angle θ:

dV = r dθ × dr × r sin θ dφ. Its energy is E dV and goes in all directions. The part that travels towards ds is given by the solid angle ds cos θ/(4πr^{2}):

Energy to ds = E r^{2} sin θ dθ dφ dr × ds cos θ/(4πr^{2}) = (E ds/4π) sin θ cos θ dθ dφ dr

In one second all sound within r = v arrives. Integrate over r (0 to v), φ (0 to 2π) and θ (0 to π/2):

(E ds/4π) × v × 2π × ½ = **Ev ds/4**

**Step 2: absorption.** The wall absorbs the part a. So all walls absorb per second: Σ (Ev/4) a dS = **EvA/4**, with A = Σ aS.

**Step 3: decay after the source stops.** The energy in the hall of volume V is EV. It falls only by absorption:

V dE/dt = −EvA/4, so dE/E = −(vA/4V) dt

Integrate, with E = E_{m} at t = 0: **E = E_{m} e^{−vAt/(4V)}**

**Step 4: reverberation time.** At t = T, E/E_{m} = 10^{−6}:

e^{vAT/(4V)} = 10^{6}, so vAT/(4V) = 6 × 2.3026 = 13.816

T = 4 × 13.816 V/(vA). With v = 343 m/s, T = 0.161 V/A:

:::panel
**T = 0.161 V/A = 0.161 V/Σ aS** (SI units; many books use 0.165 or 0.167 with other values of v)
:::

**Result:** T grows with the volume and falls with the absorption. It does not depend on the shape of the hall and the places of source and listener.

**Growth of sound:** when a source of power P starts, E = E_{m}(1 − e^{−vAt/(4V)}) with E_{m} = 4P/(vA).

**Limit (Eyring):** for a = 1 the sound should die at once, but Sabine's formula gives a time. For rooms with large absorption **Eyring's formula** T = 0.161 V/[−S ln(1 − ā)] is better.

:::note Example 1 (reverberation time of a hall)
A hall of 20 m × 15 m × 8 m has walls with a = 0.03, a ceiling with a = 0.10 and a floor with a = 0.06. Find T when the hall is empty, and with 200 persons (0.45 m^{2} each).
V = 2400 m^{3}. Walls: 2(20 + 15) × 8 = 560 m^{2}. Floor = ceiling = 300 m^{2}.
A = 560 × 0.03 + 300 × 0.10 + 300 × 0.06 = 16.8 + 30 + 18 = 64.8 m^{2}. T = 0.161 × 2400/64.8 = **5.96 s**: far too long.
With 200 persons: A = 64.8 + 90 = 154.8 m^{2}. T = **2.50 s**.
:::

:::note Example 2 (how much absorber is needed)
The same hall with 200 persons shall have T = 1.2 s. How many m^{2} of acoustic tiles (a = 0.70) must be fixed on the walls (a = 0.03)?
Needed A = 0.161 × 2400/1.2 = 322 m^{2}. Missing: 322 − 154.8 = 167.2 m^{2}.
Each m^{2} of tiles adds 0.70 − 0.03 = 0.67 m^{2}. Area = 167.2/0.67 = **250 m^{2}**.
:::

## 3.4.2 Measurement of the absorption coefficient

**Reverberation chamber method**

1. An empty room with hard walls (volume V) is used. A loudspeaker makes a tone and is switched off. The time T_{1} is measured: A_{1} = 0.161 V/T_{1}.
2. The sample (area S) is put into the room. The time T_{2} is shorter: A_{2} = 0.161 V/T_{2}.
3. The difference comes from the sample. If it covers a surface with the coefficient a_{0}:

:::panel
**a = a_{0} + (0.161 V/S)(1/T_{2} − 1/T_{1})**. For a hanging sample with two free sides, S = both sides and a_{0} = 0.
:::

The test is repeated for different frequencies (125 Hz to 4 kHz). For small samples a **standing wave (impedance) tube** is used: a comes from the ratio of the largest and the smallest sound pressure.

:::note Example 3 (absorption coefficient)
In a chamber of 200 m^{3} T_{1} is 8.0 s. With 12 m^{2} of a material on the floor (a_{0} = 0.02) T_{2} is 3.5 s. Find a.
a = 0.02 + (0.161 × 200/12) × (1/3.5 − 1/8.0) = 0.02 + 2.683 × 0.1607 = **0.45**.
:::

# 3.5 Requisites for Good Acoustics in an Auditorium

1. The sound must be **loud enough** in every part of the hall.
2. The sound must be **equal everywhere**: no echo, no focus, no silent places.
3. The **reverberation time** must have the best value for the use.
4. Successive syllables must be **clear and separate**.
5. The tones must keep their relative strength (**no distortion**).
6. **Noise** from outside and inside must be kept away.
7. No part of the hall may **resonate**.

# 3.6 Factors Affecting the Acoustics and Remedies

:::fig Good acoustics in an auditorium
type: draw
size: 460 137
poly 22.0 23.6 22.0 83.6 44.0 111.6 182.0 119.6 322.0 107.6 322.0 53.6 292.0 53.6 102.0 23.6 thin fill=white
poly 22.0 23.6 102.0 23.6 292.0 53.6 322.0 53.6 322.0 17.6 22.0 17.6 thin fill=grey
poly 28.0 23.6 78.0 23.6 78.0 31.6 28.0 31.6 thin fill=cream
circle 58.0 48.6 4.0 thin fill=pink
poly 55.0 31.6 61.0 31.6 61.0 44.6 55.0 44.6 thin fill=pink
circle 118.0 39.6 3.0 thin fill=blue
poly 115.4 28.6 120.6 28.6 120.6 36.6 115.4 36.6 thin fill=blue
circle 138.0 42.8 3.0 thin fill=blue
poly 135.4 31.8 140.6 31.8 140.6 39.8 135.4 39.8 thin fill=blue
circle 158.0 45.9 3.0 thin fill=blue
poly 155.4 34.9 160.6 34.9 160.6 42.9 155.4 42.9 thin fill=blue
circle 178.0 49.1 3.0 thin fill=blue
poly 175.4 38.1 180.6 38.1 180.6 46.1 175.4 46.1 thin fill=blue
circle 198.0 52.3 3.0 thin fill=blue
poly 195.4 41.3 200.6 41.3 200.6 49.3 195.4 49.3 thin fill=blue
circle 218.0 55.4 3.0 thin fill=blue
poly 215.4 44.4 220.6 44.4 220.6 52.4 215.4 52.4 thin fill=blue
circle 238.0 58.6 3.0 thin fill=blue
poly 235.4 47.6 240.6 47.6 240.6 55.6 235.4 55.6 thin fill=blue
circle 258.0 61.7 3.0 thin fill=blue
poly 255.4 50.7 260.6 50.7 260.6 58.7 255.4 58.7 thin fill=blue
circle 278.0 64.9 3.0 thin fill=blue
poly 275.4 53.9 280.6 53.9 280.6 61.9 275.4 61.9 thin fill=blue
arrow 64.0 48.6 192.0 54.6 red
line 64.0 48.6 130.0 116.6 gold
arrow 130.0 116.6 218.0 58.6 gold
line 64.0 48.6 182.0 119.6 gold
arrow 182.0 119.6 278.0 67.6 gold
poly 316.0 53.6 322.0 53.6 322.0 107.6 316.0 107.6 thin fill=green
line 319.0 85.6 344.0 87.6 thin
dot 319.0 85.6
text 347.0 85 "absorber on the back wall" left size=6.8
line 242.0 114.6 344.0 115.6 thin
dot 242.0 114.6
text 347.0 113 "reflecting ceiling, no curves" left size=6.8
line 30.0 93.6 38.0 127.6 thin
dot 30.0 93.6
text 41.0 125 "sounding board" left size=6.8
line 278.0 61.6 344.0 59.6 thin
dot 278.0 61.6
text 347.0 57 "upholstered seats" left size=6.8
line 52.0 27.6 78.0 9.6 thin
dot 52.0 27.6
text 81.0 7 "stage" left size=6.8
line 310.0 33.6 344.0 33.6 thin
dot 310.0 33.6
text 347.0 31 "carpet on the steps" left size=6.8
:::

| Factor | Fault | Remedy |
|---|---|---|
| **Reverberation** | Too long: words overlap | Curtains, carpets, acoustic tiles, upholstered seats, audience |
| **Loudness** | Too weak at the back | Loudspeakers, sounding board behind the speaker, low ceiling |
| **Focusing** | Curved walls and domes collect the sound at one place | No curved surfaces, or cover them with absorbers |
| **Echo** | A reflected sound comes more than about 1/15 s later (way longer by 23 m) | Absorbers on the back wall, irregular surfaces |
| **Echelon effect** | Steps or railings give a regular series of echoes: a musical note | Carpet on the steps, irregular distances |
| **Resonance** | Panels, windows and air spaces vibrate at certain tones | Fix the panels, use damping |
| **Noise** | Traffic, fans, talking | Sound insulation, heavy doors, quiet fans |

# 3.7 Sound Insulation and its Measurement

**Sound absorption** makes the room itself quieter. **Sound insulation** stops the sound on the way from one room to another.

:::panel
**Transmission coefficient τ = sound energy transmitted/sound energy that falls on the wall**
**Transmission loss: TL = 10 log_{10}(1/τ) dB**
**Mass law: TL ≈ 20 log_{10}(mf) − 47 dB** (m = mass per m^{2} of the wall, f = frequency)
:::

- Double mass or double frequency gives about **6 dB** more.
- Two leaves with an **air gap** and mineral wool are better than one wall of the same mass.
- **Small openings are very bad:** a slit under the door spoils the insulation.

**Measurement:** two rooms (source room and receiving room) with the test wall (area S) between them. A loudspeaker makes noise in the source room, and the mean levels L_{1} and L_{2} are measured:

:::panel
**TL = L_{1} − L_{2} + 10 log_{10}(S/A)** (A = absorption of the receiving room). One number for all frequencies: **STC** or R_{w}
:::

| Partition (typical) | TL (dB) |
|---|---|
| Single glass 4 mm | 28 |
| Hollow door | 20 |
| Half-brick wall, plastered | 42 to 45 |
| One-brick wall, plastered | 50 |
| Double wall with air gap | 55 to 60 |

:::note Example 4 (wall with a door)
A wall of 20 m^{2} consists of 18 m^{2} brick (TL = 45 dB) and a 2 m^{2} door (TL = 20 dB). Find the transmission loss of the whole wall.
τ_{brick} = 10^{−4.5} = 3.16 × 10^{−5}, τ_{door} = 10^{−2}.
Mean τ = (18 × 3.16 × 10^{−5} + 2 × 0.01)/20 = 1.03 × 10^{−3}. TL = 10 log(1/1.03 × 10^{−3}) = **29.9 dB**: the weak door decides.
:::

# 3.8 Noise and its Measurement

**Noise** is unwanted sound.

- **Air-borne noise:** comes through air, windows and doors (traffic, voices).
- **Structure-borne noise:** travels through the building (footsteps, pumps, pipes).
- **Inside noise:** fans, air conditioners, typewriters, lifts.

**Measurement:** a **sound level meter** has a condenser microphone, an amplifier, a weighting filter (**A-weighting** copies the ear: **dB(A)**), a detector (fast, slow) and a display. For noise that changes, the **equivalent level L_{eq}** is given: the constant level with the same energy.

:::panel
**Adding levels: L = 10 log_{10}(10^{L1/10} + 10^{L2/10})**. Two equal sources: **+3 dB**
Point source outdoors: **−6 dB** when the distance is doubled
:::

| Area (India, Noise Rules 2000) | Day dB(A) | Night dB(A) |
|---|---|---|
| Industrial | 75 | 70 |
| Commercial | 65 | 55 |
| Residential | 55 | 45 |
| Silence zone (hospital, school) | 50 | 40 |

:::note Example 5 (adding noise levels)
Two machines make 80 dB and 85 dB at a place. Find the total level.
L = 10 log(10^{8} + 10^{8.5}) = 10 log(4.162 × 10^{8}) = **86.2 dB** (not 165 dB).
:::

## 3.8.1 Impact of noise in multi-storeyed buildings

- **Ways of the noise:** footsteps and falling objects through floors, water pipes, lifts, pumps and generators, voices through thin walls and shafts, traffic at the lower floors.
- **Effects on people:** bad sleep, stress, high blood pressure, loss of hearing (long time above 85 dB(A)), less concentration.
- **Measures:** **floating floor** on an elastic layer, carpets, false ceiling; machines on rubber or springs; flexible pipe joints; lift shaft and toilets not beside bedrooms; heavy or double walls; double windows; trees and barriers along the road.

# 3.9 Radiometry: Radiation Quantities

**Radiometry** measures the energy of all electromagnetic radiation. **Photometry** measures only light as the **human eye** sees it.

:::fig Eye sensitivity and spectral flux; quantities of radiation
type: draw
size: 460 124
arrow 50 19.6 240 19.6 navy
arrow 50 19.6 50 107.6 navy
text 244 17 "λ (nm)" left size=7
text 50 112 "relative value" center size=6.8
poly 70 19.6 110 19.6 110 26.6 70 26.6 thin fill=blue
poly 110 19.6 138 19.6 138 26.6 110 26.6 thin fill=green
poly 138 19.6 150 19.6 150 26.6 138 26.6 thin fill=cream
poly 150 19.6 210 19.6 210 26.6 150 26.6 thin fill=pink
pline 70.0 19.6 73.2 19.6 76.4 19.6 79.6 19.6 82.8 19.6 86.0 19.6 89.2 19.7 92.4 19.9 95.6 20.3 98.8 21.1 102.0 22.7 105.2 25.6 108.4 30.2 111.6 37 114.8 46.2 118.0 57.6 121.2 69.9 124.4 81.5 127.6 90.6 130.8 95.2 134.0 94.7 137.2 89.5 140.4 80.7 143.6 69.8 146.8 58.3 150.0 47.6 153.2 38.6 156.4 31.7 159.6 26.8 162.8 23.7 166.0 21.7 169.2 20.7 172.4 20.1 175.6 19.8 178.8 19.7 182.0 19.6 185.2 19.6 188.4 19.6 191.6 19.6 194.8 19.6 198.0 19.6 navy
pline 54.0 26.5 62.0 29.4 70.0 33.1 78.0 37.6 86.0 43.1 94.0 49.3 102.0 56.1 110.0 63.3 118.0 70.5 126.0 77.3 134.0 83.2 142.0 87.7 150.0 90.6 158.0 91.6 166.0 90.6 174.0 87.7 182.0 83.2 190.0 77.3 198.0 70.5 206.0 63.3 214.0 56.1 222.0 49.3 230.0 43.1 red
line 70 16.6 70 19.6 thin
text 70 7 "400" center size=6.6
line 110 16.6 110 19.6 thin
text 110 7 "500" center size=6.6
line 150 16.6 150 19.6 thin
text 150 7 "600" center size=6.6
line 190 16.6 190 19.6 thin
text 190 7 "700" center size=6.6
line 230 16.6 230 19.6 thin
text 230 7 "800" center size=6.6
text 132 100 "V(λ): eye" center size=6.8
line 186 80.4 202 95.6 thin
dot 186.0 80.4
text 205 93 "spectral flux Φ_{λ}" left size=6.8
circle 350.0 95.6 6.0 thin fill=cream
arrow 346 88.7 321 45.4 gold
arrow 347.9 87.9 335 39.6 gold
arrow 350 87.6 350 37.6 gold
arrow 352.1 87.9 365 39.6 gold
arrow 354 88.7 379 45.4 gold
poly 390 33.6 389.7 34.8 388.6 35.9 387 37 384.6 38.1 381.7 39.1 378.3 40 374.4 40.7 370 41.4 365.3 41.9 360.4 42.3 355.2 42.5 350 42.6 344.8 42.5 339.6 42.3 334.7 41.9 330 41.4 325.6 40.7 321.7 40 318.3 39.1 315.4 38.1 313 37 311.4 35.9 310.3 34.8 310 33.6 310.3 32.4 311.4 31.3 313 30.2 315.4 29.1 318.3 28.1 321.7 27.2 325.6 26.5 330 25.8 334.7 25.3 339.6 24.9 344.8 24.7 350 24.6 355.2 24.7 360.4 24.9 365.3 25.3 370 25.8 374.4 26.5 378.3 27.2 381.7 28.1 384.6 29.1 387 30.2 388.6 31.3 389.7 32.4 thin fill=blue
text 350 31 "E = flux/area" center size=6.6
line 353 96.6 384 103.6 thin
dot 353.0 96.6
text 387 101 "source: flux Φ" left size=6.8
line 370 61.6 392 69.6 thin
dot 370.0 61.6
text 395 67 "I = flux/solid angle" left size=6.8
:::

| Radiation quantity | Meaning | Unit |
|---|---|---|
| Radiant energy Q_{e} | Energy of the radiation | J |
| **Radiant flux Φ_{e}** | Energy per second | W |
| **Radiant intensity I_{e}** | Flux per solid angle | W/sr |
| **Irradiance E_{e}** | Flux that falls on 1 m^{2} | W/m^{2} |
| Radiant exitance M_{e} | Flux that leaves 1 m^{2} | W/m^{2} |
| **Radiance L_{e}** | Flux per solid angle and per projected area | W/(m^{2} sr) |

**Spectral quantities** give the same quantity **per unit wavelength**, for example spectral radiant flux **Φ_{λ} = dΦ_{e}/dλ** (W/nm) and spectral irradiance E_{λ} (W/m^{2} nm). The whole value is the area under the curve: Φ_{e} = ∫Φ_{λ} dλ.

# 3.10 Photometry and its Relation to Radiant Quantities

| Photometric quantity | Unit | Belongs to |
|---|---|---|
| **Luminous flux Φ_{v}** | lumen (lm) | Radiant flux |
| **Luminous intensity I_{v}** | candela (cd = lm/sr) | Radiant intensity |
| **Illuminance E_{v}** | lux (lx = lm/m^{2}) | Irradiance |
| **Luminance L_{v}** | cd/m^{2} (nit) | Radiance |

The eye is most sensitive to **green light of 555 nm**. The function **V(λ)** gives its relative sensitivity (V = 1 at 555 nm, 0 outside about 380 to 780 nm).

:::panel
**Φ_{v} = 683 ∫Φ_{λ} V(λ) dλ** lumen. In the same way **luminance L_{v} = 683 ∫L_{λ} V(λ) dλ**
One wavelength: Φ_{v} = 683 V(λ) Φ_{e}. **Luminous efficacy** = Φ_{v}/electric power (lm/W)
:::

:::note Example 6 (lumen from watt)
A laser emits 5.0 mW at 532 nm (V = 0.885), another 5.0 mW at 650 nm (V = 0.107). Find both luminous fluxes.
532 nm: 683 × 0.885 × 0.0050 = **3.02 lm**. 650 nm: 683 × 0.107 × 0.0050 = **0.37 lm**.
The green beam looks about **8 times brighter** for the same power.
:::

# 3.11 Reflectance and Transmittance

When radiation falls on a body, one part is reflected, one part is absorbed and one part passes:

:::panel
**Reflectance ρ = Φ_{reflected}/Φ_{in}**, **transmittance τ = Φ_{transmitted}/Φ_{in}**, absorptance α = Φ_{absorbed}/Φ_{in}
**ρ + α + τ = 1**. Absorbance (optical density) = −log_{10} τ
:::

**Reflection:** specular (mirror) or diffuse (white wall). **Use in buildings:** white roofs (ρ about 0.8) stay cool; clear glass has τ about 0.88; low-E glass lets light in and reflects heat; bright walls save lamps.

:::note Example 7 (glass)
Light of 400 W/m^{2} falls on a window. 32 W/m^{2} is reflected and 340 W/m^{2} passes. Find ρ, τ and α. How much passes through two such panes (without multiple reflection)?
ρ = **0.08**, τ = **0.85**, α = 1 − 0.93 = **0.07**. Two panes: 0.85^{2} = **0.72**.
:::

# 3.12 Laws of Photometry

:::fig Laws of photometry
type: draw
size: 460 121.6
circle 40.0 69.6 5.0 thin fill=cream
poly 100 56.6 110 64.6 110 90.6 100 82.6 thin fill=pink
poly 160 43.6 170 51.6 170 103.6 160 95.6 thin fill=blue
line 44 68.6 160 43.6 gold
line 44 70.6 160 95.6 gold
line 160 69.6 170 77.6 thin
line 165 47.6 165 99.6 thin
text 104 41 "r: area S" center size=6.8
text 164 31 "2r: area 4S" center size=6.8
text 106 7 "inverse square law" center bold size=7
arrow 244 115.6 244 41.6 gold
arrow 256 115.6 256 50 gold
arrow 268 115.6 268 58.4 gold
arrow 280 115.6 280 66.8 gold
arrow 292 115.6 292 75.2 gold
line 240 37.6 300 79.6 thick
arrow 270 58.6 252 84.6 navy
text 246 87 "normal" right size=6.6
pline 270.0 78.6 269.1 78.6 268.3 78.5 267.4 78.4 266.5 78.3 265.7 78.1 264.8 77.9 264.0 77.7 263.2 77.4 262.3 77.1 261.5 76.7 260.8 76.3 260.0 75.9 259.3 75.5 258.5 75 red
text 262 81 "θ" center size=7.2
text 270 7 "cosine law" center bold size=7
line 338 31.6 452 31.6 thick
poly 356 31.6 360 31.6 360 111.6 356 111.6 thin fill=grey
poly 356 109.6 382 109.6 382 113.6 356 113.6 thin fill=grey
circle 384.0 107.6 5.0 thin fill=cream
arrow 384 101.6 384 33.6 gold
arrow 387 102.6 434 33.6 gold
text 376 65 "h" center size=7.2
text 418 69 "r" center size=7.2
pline 384.0 81.6 385.1 81.6 386.2 81.7 387.3 81.8 388.4 82 389.5 82.2 390.5 82.4 391.6 82.7 392.6 83.1 393.7 83.5 394.7 83.9 395.7 84.4 396.7 84.9 397.6 85.4 398.5 86 red
text 394 73 "θ" center size=7
text 394 7 "street lamp" center bold size=7
:::

## 3.12.1 Inverse square law

A point source of the intensity I sends the flux dΦ = I dω into the solid angle dω. At the distance r this flux falls on the area dA = r^{2} dω (at right angles). So E = dΦ/dA:

:::panel
**E = I/r^{2}**: the illuminance falls with the **square of the distance**
:::

## 3.12.2 Cosine law (Lambert)

If the surface is tilted by the angle θ, the same flux falls on a larger area dA/cos θ:

:::panel
**E = (I/r^{2}) cos θ** (θ = angle between the ray and the normal of the surface)
Lamp at the height h above the floor: **E = (I/h^{2}) cos^{3} θ**
:::

**Lambert's law for a diffuse surface:** its intensity falls as I_{θ} = I_{0} cos θ, so its **luminance is the same** from every direction.

**Uses:** planning of street lamps and room lighting, comparing lamps (photometer), measuring distances of stars.

:::note Example 8 (street lamp)
A lamp of 2000 cd hangs 6.0 m above the road. Find the illuminance directly below it and at a point 8.0 m away on the road.
Below: E = 2000/36 = **55.6 lx**. At 8.0 m: r = 10 m, cos θ = 0.60. E = 2000 × 0.60/100 = **12 lx**.
:::

# 3.13 Practice (with answers)

:::panel
1. By how many dB does the sound fall in the reverberation time? (**60 dB**)
2. What is the absorption coefficient of an open window? (**1**)
3. V = 1000 m^{3}, A = 100 m^{2}. Find T. (**1.61 s**)
4. The absorption is doubled. How does T change? (**it becomes half**)
5. What causes the echelon effect? (**steps with equal distances**)
6. Four equal machines run. How much louder than one? (**6 dB**)
7. A wall has τ = 10^{−4}. Find TL. (**40 dB**)
8. At which wavelength is the eye most sensitive? (**555 nm**)
9. What is the unit of illuminance? (**lux**)
10. The distance to a lamp becomes three times larger. How does E change? (**1/9**)
:::

# 3.14 Quick Revision

:::panel
**Level:** L = 10 log(I/I_{0}). **Reverberation time:** fall by 60 dB (10^{−6}).
**Sabine:** T = 0.161 V/A, A = Σ aS. Steps: Ev/4 on the wall, decay e^{−vAt/(4V)}.
**Measurement:** a from T_{1} and T_{2} in a chamber.
**Faults:** reverberation, loudness, focusing, echo, echelon, resonance, noise.
**Insulation:** TL = 10 log(1/τ); mass law +6 dB. **Noise:** dB(A), two equal sources +3 dB.
**Radiometry:** W, W/sr, W/m^{2}. **Photometry:** lm, cd, lx, cd/m^{2}; Φ_{v} = 683 V Φ_{e}.
**Laws:** E = (I/r^{2}) cos θ. ρ + α + τ = 1.
:::

# 3.15 Important Exam Questions

:::panel
1. What is acoustics? Explain its types.
2. Define reverberation, reverberation time, absorption coefficient and absorption power.
3. Derive Sabine's formula for the reverberation time.
4. Describe the measurement of the absorption coefficient.
5. State the requisites for good acoustics in an auditorium.
6. Explain the factors that affect the acoustics of a building and the remedies.
7. Explain sound insulation and its measurement.
8. Explain noise, its measurement and its impact in multi-storeyed buildings.
9. Explain the radiation quantities and the spectral quantities.
10. Give the relation between luminance and radiant quantities. Define reflectance and transmittance.
11. State and explain the cosine law and the inverse square law.
12. Numericals: reverberation time, absorption coefficient, transmission loss, illuminance.
:::

---
code: BME402
subject: Machining Science and Metrology
scheme: VTU 2022 Scheme
module: 3
title: Thermal Aspects, Tool Wear and Machinability
syllabus: Temperature in Metal Cutting: Heat generation in metal cutting; temperature distribution in metal cutting, effect of cutting speed on temperatures, measurement of cutting temperatures. Tool life and tool Wear: progressive tool wear; forms of wear in metal cutting: crater wear, flank wear, tool-life criteria, cutting tool materials: basic requirements of tool materials, major classes of tool materials: high-speed steel, cemented carbide, ceramics, CBN and diamond, tool coatings; the work material and its machinability. Cutting fluids: Action of coolants and application of cutting fluids.
---

# 3.1 Heat Generation in Metal Cutting

In metal cutting, almost all the mechanical energy is changed into **heat**. The rate of heat generation is equal to the cutting power:

**Q = F_{c} V** (watt, with F_{c} in N and V in m/s)

The heat comes from three regions.

:::fig The three regions where heat is generated
type: draw
size: 460 126
poly 90 59 176.7 59 230 33 340 33 340 7 90 7 thin fill=grey
poly 230 33 243.8 111 303.8 111 290 40.4 thin fill=blue
poly 176.7 59 230 33 242.5 103.9 187.4 120 thin fill=cream
poly 230 33 176.7 59 174.7 67 227 42 thin fill=pink
line 230 33 235.9 66.5 red
line 230 33 250 35.4 gold
line 176.7 59 230 33 red
line 203.3 49 140 99 thin
dot 203.3 49
text 137 96.4 "primary zone" right size=6.8
text 137 87.4 "65 to 80%" right bold size=6.8
line 233.5 52.7 342 99 thin
dot 233.5 52.7
text 345 96.4 "secondary zone" left size=6.8
text 345 87.4 "15 to 30%" left bold size=6.8
line 242 34 342 53 thin
dot 242.0 34
text 345 50.4 "tertiary zone" left size=6.8
text 345 41.4 "5 to 10%" left bold size=6.8
text 268 80.4 "tool" center bold size=7.4
text 150 17.4 "work" center bold size=7.4
text 208 92.4 "chip" center bold size=7.4
:::

| Zone | Cause of the heat | Share (approximate) |
|---|---|---|
| **Primary zone (shear zone)** | Plastic deformation of the metal along the shear plane | 65 to 80% |
| **Secondary zone (chip and tool interface)** | Friction and further deformation where the chip slides on the rake face | 15 to 30% |
| **Tertiary zone (tool and work interface)** | Rubbing of the flank on the machined surface; grows as the tool becomes blunt | 5 to 10% |

**Where the heat goes.** The heat leaves with the **chip**, the **work** and the **tool**. At usual high speeds about **80%** goes with the chip, about **10%** into the work and about **10%** into the tool.

**Why heat is important**

- **On the tool:** it softens the cutting edge, speeds up wear and shortens tool life. The edge may even deform.
- **On the work:** it expands, so the size changes after cooling. The surface may oxidise, and residual stresses may form.
- **On the operator and the machine:** hot chips are dangerous, and the machine parts expand.
- A useful effect: the shear strength of the work in front of the tool falls, so the cutting force becomes a little smaller.

:::note Example 1 (temperature rise of the chip)
In orthogonal cutting F_{c} = 900 N, V = 120 m/min, the uncut thickness is 0.25 mm and the width of cut 2.5 mm. The work has a density of 7850 kg/m^{3} and a specific heat of 480 J/kg K. If 80% of the heat goes with the chip, find the average temperature rise of the chip.
Heat generated: Q = 900 × 120/60 = **1800 W**. Heat in the chip = 0.8 × 1800 = 1440 W.
Mass of chip per second = ρ b t_{1} V = 7850 × 0.0025 × 0.00025 × 2 = 0.00981 kg/s.
Temperature rise = 1440/(0.00981 × 480) = **306 °C**.
:::

# 3.2 Temperature Distribution

The temperature is not the same everywhere in the chip, tool and work.

:::fig Lines of equal temperature in the tool
type: draw
size: 460 134.5
poly 105 57 180 57 235 29 365 29 365 7 105 7 thin fill=grey
poly 235 29 248.2 123 358.2 123 345 40.6 thin fill=blue
poly 180 57 235 29 246.7 112.2 190.1 128.5 thin fill=cream
pline 236.7 40.9 238.1 40.8 239.5 41 240.9 41.5 242.2 42.2 243.4 43.2 244.5 44.4 245.4 45.7 246.2 47.2 246.8 48.8 247.1 50.5 247.2 52.2 247.2 54 246.8 55.6 246.3 57.2 245.6 58.6 244.7 59.9 243.6 60.9 242.4 61.7 241.1 62.3 239.7 62.7 red
pline 235.8 34.9 239.0 34.8 242.1 35.1 245.1 35.8 248.0 37.1 250.7 38.8 253.0 40.9 255.0 43.3 256.6 46 257.7 48.9 258.4 52 258.6 55.1 258.3 58.2 257.5 61.3 256.3 64.1 254.6 66.8 252.5 69.1 250.1 71.1 247.4 72.7 244.5 73.9 241.4 74.6 gold
text 252.6 51.2 "600" center bold size=5.8
pline 235.2 30.5 240.5 30.1 245.8 30.4 250.9 31.5 255.8 33.2 260.2 35.6 264.1 38.6 267.4 42.1 270.0 46 271.9 50.2 272.9 54.7 273.2 59.3 272.6 63.9 271.1 68.4 268.9 72.6 266.0 76.6 262.4 80.1 258.2 83.1 253.6 85.5 248.6 87.3 243.4 88.4 blue
text 267.1 53.9 "500" center bold size=5.8
pline 235.1 29.5 266.4 32.6 273.1 35.6 279.0 39.5 283.9 44 287.8 49.1 290.5 54.7 292.0 60.6 292.2 66.7 291.1 72.8 288.8 78.8 285.3 84.6 280.7 89.9 275.1 94.7 268.6 98.8 261.5 102.1 253.8 104.6 245.9 106.2 navy
text 286.2 59.9 "400" center bold size=5.8
line 238.7 51.7 139 113 thin
dot 238.7 51.7
text 136 110.4 "hottest place: rake face," right size=6.8
text 136 101.4 "behind the edge (about 700 °C)" right size=6.8
text 313 104.4 "tool" center bold size=7.4
text 155 15.4 "work" center bold size=7.4
text 209 84.4 "chip" center bold size=7.4
text 375 66.4 "temperatures in °C" left italic size=6.8
text 375 57.4 "(typical values for" left italic size=6.8
text 375 48.4 "steel at high speed)" left italic size=6.8
:::

- The work material is cold until it reaches the shear plane. There the temperature rises suddenly.
- The chip is heated again by friction while it slides on the rake face.
- The **highest temperature is on the rake face, a little behind the cutting edge**, not at the edge itself. The crater forms at this place.
- The temperature falls quickly inside the tool, because the heat is conducted to the shank.
- The flank is cooler than the face while the tool is sharp. It becomes hotter as the flank wears.

## 3.2.1 Effect of cutting speed on temperature

:::fig Effect of cutting speed: temperature (left) and share of heat (right)
type: draw
size: 460 126
arrow 56 18.6 210 18.6 navy
arrow 60 14.6 60 106.6 navy
text 208 7 "cutting speed" right size=7.2
text 60 110 "temperature" center size=6.8
pline 60.0 18.6 61.1 29.1 62.3 32.7 63.5 35.3 64.6 37.4 65.8 39.3 66.9 40.9 68.0 42.4 69.2 43.8 70.3 45.1 71.5 46.3 72.7 47.4 73.8 48.5 75.0 49.5 76.1 50.5 77.2 51.4 78.4 52.3 79.5 53.2 80.7 54.1 81.8 54.9 83.0 55.7 84.2 56.4 85.3 57.2 86.5 57.9 87.6 58.6 88.8 59.3 89.9 60 91.0 60.6 92.2 61.3 93.3 61.9 94.5 62.5 95.7 63.1 96.8 63.7 98.0 64.3 99.1 64.9 100.2 65.5 101.4 66 102.5 66.6 103.7 67.1 104.8 67.7 106.0 68.2 107.2 68.7 108.3 69.2 109.5 69.7 110.6 70.2 111.8 70.7 112.9 71.2 114.0 71.7 115.2 72.1 116.3 72.6 117.5 73 118.7 73.5 119.8 74 121.0 74.4 122.1 74.8 123.2 75.3 124.4 75.7 125.5 76.1 126.7 76.5 127.8 77 129.0 77.4 130.2 77.8 131.3 78.2 132.4 78.6 133.6 79 134.8 79.4 135.9 79.8 137.1 80.2 138.2 80.6 139.3 80.9 140.5 81.3 141.7 81.7 142.8 82.1 143.9 82.4 145.1 82.8 146.2 83.2 147.4 83.5 148.6 83.9 149.7 84.2 150.8 84.6 152.0 84.9 153.2 85.3 154.3 85.6 155.4 86 156.6 86.3 157.8 86.6 158.9 87 160.1 87.3 161.2 87.6 162.3 88 163.5 88.3 164.7 88.6 165.8 88.9 166.9 89.3 168.1 89.6 169.2 89.9 170.4 90.2 171.6 90.5 172.7 90.8 173.8 91.1 175.0 91.4 176.2 91.8 177.3 92.1 178.4 92.4 179.6 92.7 180.8 93 181.9 93.3 183.1 93.5 184.2 93.8 185.3 94.1 186.5 94.4 187.7 94.7 188.8 95 189.9 95.3 191.1 95.6 192.2 95.9 193.4 96.1 194.6 96.4 195.7 96.7 196.8 97 198.0 97.2 red
pline 60.0 18.6 61.1 29.5 62.3 32 63.5 33.7 64.6 35.1 65.8 36.3 66.9 37.2 68.0 38.1 69.2 38.9 70.3 39.7 71.5 40.3 72.7 41 73.8 41.6 75.0 42.1 76.1 42.6 77.2 43.1 78.4 43.6 79.5 44.1 80.7 44.5 81.8 44.9 83.0 45.4 84.2 45.8 85.3 46.1 86.5 46.5 87.6 46.9 88.8 47.2 89.9 47.5 91.0 47.9 92.2 48.2 93.3 48.5 94.5 48.8 95.7 49.1 96.8 49.4 98.0 49.7 99.1 50 100.2 50.2 101.4 50.5 102.5 50.8 103.7 51 104.8 51.3 106.0 51.5 107.2 51.8 108.3 52 109.5 52.3 110.6 52.5 111.8 52.7 112.9 53 114.0 53.2 115.2 53.4 116.3 53.6 117.5 53.8 118.7 54 119.8 54.2 121.0 54.4 122.1 54.6 123.2 54.8 124.4 55 125.5 55.2 126.7 55.4 127.8 55.6 129.0 55.8 130.2 56 131.3 56.2 132.4 56.4 133.6 56.5 134.8 56.7 135.9 56.9 137.1 57.1 138.2 57.2 139.3 57.4 140.5 57.6 141.7 57.7 142.8 57.9 143.9 58.1 145.1 58.2 146.2 58.4 147.4 58.5 148.6 58.7 149.7 58.8 150.8 59 152.0 59.2 153.2 59.3 154.3 59.5 155.4 59.6 156.6 59.8 157.8 59.9 158.9 60 160.1 60.2 161.2 60.3 162.3 60.5 163.5 60.6 164.7 60.8 165.8 60.9 166.9 61 168.1 61.2 169.2 61.3 170.4 61.4 171.6 61.6 172.7 61.7 173.8 61.8 175.0 62 176.2 62.1 177.3 62.2 178.4 62.4 179.6 62.5 180.8 62.6 181.9 62.7 183.1 62.9 184.2 63 185.3 63.1 186.5 63.2 187.7 63.3 188.8 63.5 189.9 63.6 191.1 63.7 192.2 63.8 193.4 63.9 194.6 64.1 195.7 64.2 196.8 64.3 198.0 64.4 blue
text 156 94 "rake face" center size=6.8
text 164 50 "flank" center size=6.8
poly 285 18.6 285 54.6 289.7 51.9 294.3 49.4 299 47.1 303.7 45.1 308.3 43.3 313 41.6 317.7 40.1 322.3 38.7 327 37.5 331.7 36.4 336.3 35.4 341 34.5 345.7 33.6 350.3 32.9 355 32.2 359.7 31.6 364.3 31.1 369 30.6 373.7 30.1 378.3 29.7 383 29.3 387.7 29 392.3 28.7 397 28.4 401.7 28.2 406.3 27.9 411 27.7 415.7 27.6 420.3 27.4 425 27.2 425 18.6 thin fill=grey
poly 285 54.6 289.7 51.9 294.3 49.4 299 47.1 303.7 45.1 308.3 43.3 313 41.6 317.7 40.1 322.3 38.7 327 37.5 331.7 36.4 336.3 35.4 341 34.5 345.7 33.6 350.3 32.9 355 32.2 359.7 31.6 364.3 31.1 369 30.6 373.7 30.1 378.3 29.7 383 29.3 387.7 29 392.3 28.7 397 28.4 401.7 28.2 406.3 27.9 411 27.7 415.7 27.6 420.3 27.4 425 27.2 425 34.9 420.3 35.1 415.7 35.3 411 35.5 406.3 35.8 401.7 36.1 397 36.4 392.3 36.8 387.7 37.2 383 37.6 378.3 38.1 373.7 38.6 369 39.2 364.3 39.9 359.7 40.6 355 41.4 350.3 42.3 345.7 43.2 341 44.3 336.3 45.5 331.7 46.8 327 48.3 322.3 49.9 317.7 51.7 313 53.6 308.3 55.8 303.7 58.2 299 60.9 294.3 63.8 289.7 67 285 70.6 thin fill=blue
poly 285 70.6 289.7 67 294.3 63.8 299 60.9 303.7 58.2 308.3 55.8 313 53.6 317.7 51.7 322.3 49.9 327 48.3 331.7 46.8 336.3 45.5 341 44.3 345.7 43.2 350.3 42.3 355 41.4 359.7 40.6 364.3 39.9 369 39.2 373.7 38.6 378.3 38.1 383 37.6 387.7 37.2 392.3 36.8 397 36.4 401.7 36.1 406.3 35.8 411 35.5 415.7 35.3 420.3 35.1 425 34.9 425 98.6 420.3 98.6 415.7 98.6 411 98.6 406.3 98.6 401.7 98.6 397 98.6 392.3 98.6 387.7 98.6 383 98.6 378.3 98.6 373.7 98.6 369 98.6 364.3 98.6 359.7 98.6 355 98.6 350.3 98.6 345.7 98.6 341 98.6 336.3 98.6 331.7 98.6 327 98.6 322.3 98.6 317.7 98.6 313 98.6 308.3 98.6 303.7 98.6 299 98.6 294.3 98.6 289.7 98.6 285 98.6 thin fill=cream
arrow 285 18.6 439 18.6 navy
arrow 285 18.6 285 110.6 navy
text 437 7 "cutting speed" right size=7.2
text 285 114 "share of heat" center size=6.8
text 375 68 "chip" center bold size=7.2
text 403 28.5 "tool" center bold size=6.8
text 355 22.5 "work" center bold size=7.2
text 281 96 "100%" right size=6.4
:::

1. **Temperature rises with speed.** More work is done every second in the same small region, and there is less time for the heat to flow away. The rise is fast at first and slower at high speed. It is often written as **θ = K V^{m}**, where m is about 0.4 to 0.5 for HSS tools and 0.2 to 0.3 for carbide tools.
2. **The share of heat changes.** At low speed the heat has time to flow back into the work, so the work takes a large part. At high speed the chip leaves before the heat can spread, so **most of the heat goes with the chip**, and the work and the tool take a smaller share. The **temperature** of the tool face still rises, because the total heat is larger.

**Effect of the other factors**

| Factor | Effect on the cutting temperature |
|---|---|
| **Feed** | Temperature rises with feed, but less than with speed |
| **Depth of cut** | Very small effect: heat and contact length increase together |
| **Rake angle** | A larger rake lowers the force and the heat; if it is too large, the thin edge carries less heat away |
| **Nose radius** | A larger radius spreads the heat over a longer edge |
| **Work material** | Strong, hard materials of low conductivity (titanium, stainless steel) give high temperature |
| **Tool material** | A tool of high thermal conductivity stays cooler at the edge |
| **Cutting fluid** | Lowers the temperature, mainly at low and medium speeds |

# 3.3 Measurement of Cutting Temperature

## 3.3.1 Tool and work thermocouple

This is the most widely used method.

**Principle:** when two different metals touch at a hot junction and their other ends are at a lower temperature, a small **e.m.f.** is produced (Seebeck effect). In cutting, the **tool** and the **work** are the two metals, and the chip and tool contact is the **hot junction**.

:::fig Tool and work thermocouple on a lathe
type: draw
size: 460 161.6
poly 92.0 91.6 108.0 91.6 108.0 155.6 92.0 155.6 thin fill=grey
poly 108.0 99.6 132.0 99.6 132.0 147.6 108.0 147.6 thin fill=cream
poly 132.0 110.6 292.0 110.6 292.0 136.6 132.0 136.6 thin fill=pink
text 212.0 121.1 "work (metal A)" center size=7
poly 40.0 119.1 92.0 119.1 92.0 128.1 40.0 128.1 thin fill=grey
poly 240.0 110.6 254.0 77.6 276.0 71.6 276.0 59.6 236.0 59.6 236.0 93.6 thin fill=blue
text 256.0 64 "tool" center size=6.8
poly 230.0 52.1 282.0 52.1 282.0 59.1 230.0 59.1 thin fill=lav
poly 41.0 100.6 63.0 100.6 63.0 118.6 41.0 118.6 thin fill=cream
text 52.0 93 "mercury" center size=6.4
text 52.0 85 "contact" center size=6.4
text 52.0 107 "" center size=6
line 52.0 100.6 52.0 100.6 navy
pline 41.0 109.6 26.0 109.6 26.0 29.6 160.0 29.6 navy
circle 174.0 29.6 14.0 thin fill=green
text 174.0 27 "mV" center bold size=7.4
pline 188.0 29.6 322.0 29.6 322.0 66.6 276.0 66.6 navy
line 242.0 107.6 302.0 149.6 thin
dot 242.0 107.6
text 305.0 147 "hot junction (chip and tool contact)" left size=6.8
line 272.0 54.6 336.0 87.6 thin
dot 272.0 54.6
text 339.0 85 "insulation between tool and holder" left size=6.8
line 121.0 105.6 144.0 85.6 thin
dot 121.0 105.6
text 147.0 83 "insulated chuck" left size=6.8
text 174.0 7 "millivoltmeter" center size=6.8
:::

**Working:** the tool and the work are both insulated from the machine. A mercury (or brush) contact connects the rotating work to a millivoltmeter, and a wire connects the tool to it. The reading gives the **average temperature** of the chip and tool contact. The pair is first **calibrated**: the same tool and work materials are heated together in a lead bath of known temperature, and a graph of e.m.f. against temperature is drawn.

**Advantages:** simple, quick, shows changes at once. **Limitations:** gives only an average value; every new pair of tool and work needs a new calibration; a built-up edge or an oxide layer disturbs the reading; not possible with non-conducting (ceramic) tools.

## 3.3.2 Other methods

- **Embedded thermocouple:** a small hole is made in the tool, close to the edge, and a fine thermocouple is placed in it. With holes at several places the temperature distribution is found. The drilled hole disturbs the heat flow a little.
- **Radiation pyrometer (infrared method):** a sensor receives the infrared radiation from the hot surface. There is no contact and the response is quick, but only visible surfaces can be measured.
- **Infrared photography:** a photograph on a film sensitive to infrared rays shows the temperature of the side face of the tool and the chip.
- **Temperature-sensitive paints and powders:** they change colour or melt at a known temperature. Simple and cheap, but only approximate.
- **Calorimetric method:** the hot chips fall in a calorimeter with water. The rise of the water temperature gives the **heat in the chips**, and from it their average temperature.
- **Change of hardness or structure:** after cutting, the tool is sectioned. The change in the hardness or microstructure of the steel shows the temperature reached.

# 3.4 Tool Wear

During cutting, the tool loses material slowly, and its shape changes. This is **tool wear**. A tool may fail in three ways:

1. **Gradual (progressive) wear:** crater wear and flank wear. It cannot be avoided, but it can be controlled.
2. **Temperature failure:** the edge becomes soft and deforms.
3. **Fracture (mechanical breakage or chipping):** due to a large force, shock or vibration on a brittle tool.

:::fig Crater wear and flank wear of a cutting tool
type: draw
size: 460 120.4
poly 48 24 208 24 208 7 48 7 thin fill=grey
poly 119 24 118 31 119 40.9 121.2 43.2 123.3 45.5 125.1 47.8 126.6 50.2 127.6 52.6 128.1 55.1 128.1 57.6 127.6 60.2 126.7 62.8 125.4 65.4 123.9 68.1 122.2 70.8 125.7 104.6 205.7 105 198 39.2 133 24 thin fill=blue
pline 119.0 40.9 121.2 43.2 123.3 45.5 125.1 47.8 126.6 50.2 127.6 52.6 128.1 55.1 128.1 57.6 127.6 60.2 126.7 62.8 125.4 65.4 123.9 68.1 122.2 70.8 red
pline 119.0 24 133.0 24 gold
line 127.6 55.1 232 97 thin
dot 127.6 55.1
text 235 94.4 "crater on the rake face" left size=6.8
line 127 24.5 232 39 thin
dot 127.0 24.5
text 235 36.4 "worn flat on the flank" left size=6.8
text 168 76.4 "tool" center bold size=7.4
text 74 12.4 "work" center bold size=7.4
text 138 108.4 "side view" center bold size=7
text 104 55.4 "KT (depth)" right size=6.8
line 106 58 122.6 54.9 thin
poly 330 21 422 21 422 83 346 83 330 71 thin fill=blue
poly 330 71 346 83 422 83 422 61 414.4 66 406.8 69 399.2 70 391.6 69 384 70 376.4 69 368.8 70 361.2 70 353.6 69 346 68 334 59 thin fill=pink
dim 388.0 69.4 388.0 83 ""
text 394 73.4 "VB" left bold size=6.8
text 376 36.4 "flank" center size=7
text 376 108.4 "view on the flank" center bold size=7
text 384 88.4 "cutting edge" center size=6.6
text 438 54.4 "" left size=6.6
:::

## 3.4.1 Flank wear

**Flank wear** is the flat worn strip on the **flank** below the cutting edge. It comes from the rubbing of the flank against the freshly machined surface.

- Main cause: **abrasion** by hard particles in the work, and adhesion.
- It is measured by the average width of the wear land, **VB** (h_{f}), with a tool maker's microscope.
- It is important at **low and medium speeds** and with brittle materials such as cast iron.
- **Effects:** larger force and heat, poor surface finish, and error in size, because the edge moves back.

## 3.4.2 Crater wear

**Crater wear** is a hollow on the **rake face**, a little behind the cutting edge. It comes from the chip that slides on the face at high pressure and temperature.

- Main cause: **diffusion** at high temperature, with abrasion.
- It is measured by the maximum depth of the crater, **KT**.
- It is important at **high speeds** and with ductile materials that give long continuous chips, such as steel cut by plain tungsten carbide.
- **Effects:** changes the rake angle; the edge becomes weak and finally breaks when the crater reaches it.

| Flank wear | Crater wear |
|---|---|
| On the flank (relief face) | On the rake face |
| Due to rubbing against the work | Due to the sliding chip |
| Abrasion is the main cause | Diffusion is the main cause |
| Low and medium speeds; brittle and ductile materials | High speeds; ductile materials |
| Measured by the width of the land VB | Measured by the depth KT |
| Changes the size and spoils the finish | Weakens the cutting edge |

## 3.4.3 Causes (mechanisms) of wear

- **Abrasion:** hard particles in the work (carbides, sand, scale) scratch the tool.
- **Adhesion (attrition):** high points of the chip weld to the tool and tear out small pieces of it when they break away.
- **Diffusion:** at high temperature, atoms move from the tool into the chip (for example carbon and tungsten from a carbide tool into steel), and the surface becomes weak.
- **Oxidation (chemical wear):** the hot tool reacts with air or with the cutting fluid. A notch forms at the depth-of-cut line.
- **Plastic deformation:** the edge is pressed out of shape by pressure and heat.
- **Fatigue and thermal cracks:** repeated heating and cooling in interrupted cutting, as in milling.

## 3.4.4 Progressive tool wear

If flank wear is plotted against cutting time, the curve has three regions.

:::fig Flank wear against cutting time
type: draw
size: 460 136
arrow 105 18.6 360 18.6 navy
arrow 110 14.6 110 122.6 navy
text 358 7 "cutting time" right size=7.2
text 104 114 "flank wear VB" right size=7
pline 110.0 18.6 113.8 24.4 117.5 29.1 121.2 32.9 125.0 36 128.8 38.6 132.5 40.7 136.2 42.5 140.0 44.1 143.8 45.4 147.5 46.5 151.2 47.5 155.0 48.4 158.8 49.2 162.5 50 166.2 50.7 170.0 51.3 173.8 51.9 177.5 52.5 181.2 53.1 185.0 53.6 188.8 54.2 192.5 54.7 196.2 55.2 200.0 55.7 203.8 56.3 207.5 56.8 211.2 57.3 215.0 57.8 218.8 58.3 222.5 58.8 226.2 59.3 230.0 59.7 233.8 60.2 237.5 60.7 241.2 61.2 245.0 61.7 248.8 62.2 252.5 62.7 256.2 63.2 260.0 63.7 263.8 64.2 267.5 64.7 271.2 65.1 275.0 65.7 278.8 66.5 282.5 67.7 286.2 69.1 290.0 70.8 293.8 72.9 297.5 75.3 301.2 78.1 305.0 81.2 308.8 84.6 312.5 88.4 316.2 92.5 320.0 97 323.8 101.8 327.5 107 331.2 112.6 335.0 118.6 red
dot 110.0 18.6
text 117 23 "A" center bold size=7.6
dot 155.0 48.4
text 149 53.8 "B" center bold size=7.6
line 155 18.6 155 110.6 dash
dot 271.2 65.1
text 265.2 70.5 "C" center bold size=7.6
line 271.2 18.6 271.2 110.6 dash
dot 335.0 118.6
text 342 124 "D" center bold size=7.6
text 132 104.5 "break-in" center size=6.8
text 132 95.9 "region" center size=6.8
text 214 100 "steady-state region" center size=6.8
text 296 100.5 "rapid" center size=6.8
text 296 91.9 "wear" center size=6.8
line 110 65.1 272 65.1 dash
text 104 62.5 "limit (0.3 mm)" right size=6.8
text 272 7 "tool life T" center size=6.8
:::

1. **Break-in (initial) region AB:** the sharp edge breaks down quickly, because the contact area is very small. Wear is fast but soon slows down.
2. **Steady-state region BC:** the wear grows at a **uniform, slow** rate. The tool is used in this region.
3. **Rapid wear region CD:** the worn land rubs strongly, the temperature rises, and wear becomes very fast until the edge fails. The tool should be reground **before** this region.

# 3.5 Tool Life

**Tool life** is the **actual cutting time between two grindings**, during which the tool cuts satisfactorily. It can be expressed as the cutting time in minutes, the number of parts made, the volume of metal removed or the length cut.

## 3.5.1 Tool-life criteria

The tool is taken as finished when one of these limits is reached:

| Criterion | Usual limit |
|---|---|
| Average flank wear VB (uniform wear) | 0.3 mm |
| Maximum flank wear (uneven wear) | 0.6 mm |
| Crater depth KT for carbide | KT = 0.06 + 0.3 f mm (f = feed in mm/rev) |
| Complete failure of the edge | HSS and ceramic tools |

**Practical signs in the workshop:** poor surface finish, wrong size of the work, sudden rise of force or power, more noise and vibration, change of the colour or shape of the chips, a burnished band on the work, or a fixed number of parts completed.

## 3.5.2 Taylor's tool life equation

**F. W. Taylor (1907)** found from many tests that tool life falls quickly when the cutting speed increases:

**V T^{n} = C**

- V = cutting speed in m/min and T = tool life in minutes.
- **C** = a constant, equal to the cutting speed that gives a tool life of **1 minute**.
- **n** = tool life exponent, which depends mainly on the tool material.

Taking logarithms: log V + n log T = log C. On a **log-log graph** this is a **straight line** with slope −n.

:::fig Higher speed gives a shorter life (left); Taylor line on a log-log graph (right)
type: draw
size: 460 122
arrow 45 18.6 200 18.6 navy
arrow 50 14.6 50 110.6 navy
text 198 7 "time" right size=7.2
text 44 106 "VB" right size=7
line 50 78.6 192 78.6 dash
text 196 76 "limit" left size=6.6
pline 50.0 18.6 50.4 20.5 50.8 22.2 51.1 23.7 51.5 25.1 51.9 26.4 52.3 27.6 52.6 28.7 53.0 29.7 53.4 30.7 53.8 31.5 54.2 32.3 54.5 33 54.9 33.7 55.3 34.3 55.7 34.9 56.0 35.5 56.4 36 56.8 36.5 57.2 37 57.6 37.4 57.9 37.9 58.3 38.3 58.7 38.6 59.1 39 59.5 39.4 59.8 39.7 60.2 40.1 60.6 40.4 61.0 40.7 61.3 41 61.7 41.3 62.1 41.6 62.5 41.9 62.9 42.1 63.2 42.4 63.6 42.7 64.0 43 64.4 43.2 64.7 43.5 65.1 43.7 65.5 44 65.9 44.3 66.3 44.5 66.6 44.8 67.0 45 67.4 45.3 67.8 45.5 68.1 45.7 68.5 46 68.9 46.2 69.3 46.5 69.7 46.7 70.0 46.9 70.4 47.2 70.8 47.4 71.2 47.7 71.5 47.9 71.9 48.1 72.3 48.4 72.7 48.6 73.1 48.9 73.4 49.1 73.8 49.3 74.2 49.6 74.6 49.8 74.9 50 75.3 50.3 75.7 50.5 76.1 50.8 76.5 51.1 76.8 51.4 77.2 51.7 77.6 52 78.0 52.4 78.3 52.8 78.7 53.2 79.1 53.6 79.5 54 79.9 54.5 80.2 54.9 80.6 55.4 81.0 55.9 81.4 56.5 81.8 57 82.1 57.6 82.5 58.1 82.9 58.7 83.3 59.3 83.6 60 84.0 60.6 84.4 61.3 84.8 62 85.2 62.7 85.5 63.4 85.9 64.1 86.3 64.9 86.7 65.7 87.0 66.5 87.4 67.3 87.8 68.1 88.2 69 88.6 69.8 88.9 70.7 89.3 71.6 89.7 72.6 90.1 73.5 90.4 74.5 90.8 75.4 91.2 76.4 91.6 77.5 92.0 78.5 92.3 79.5 92.7 80.6 93.1 81.7 93.5 82.8 93.8 83.9 94.2 85.1 94.6 86.2 95.0 87.4 95.4 88.6 red
line 92 18.6 92 78.6 dash
text 92 7 "T1" center size=6.8
text 94 92 "V1" center bold size=7
pline 50.0 18.6 50.7 20.5 51.4 22.2 52.2 23.7 52.9 25.1 53.6 26.4 54.3 27.6 55.0 28.7 55.8 29.7 56.5 30.7 57.2 31.5 57.9 32.3 58.6 33 59.4 33.7 60.1 34.3 60.8 34.9 61.5 35.5 62.2 36 63.0 36.5 63.7 37 64.4 37.4 65.1 37.9 65.8 38.3 66.6 38.6 67.3 39 68.0 39.4 68.7 39.7 69.4 40.1 70.2 40.4 70.9 40.7 71.6 41 72.3 41.3 73.0 41.6 73.8 41.9 74.5 42.1 75.2 42.4 75.9 42.7 76.6 43 77.4 43.2 78.1 43.5 78.8 43.7 79.5 44 80.2 44.3 81.0 44.5 81.7 44.8 82.4 45 83.1 45.3 83.8 45.5 84.6 45.7 85.3 46 86.0 46.2 86.7 46.5 87.4 46.7 88.2 46.9 88.9 47.2 89.6 47.4 90.3 47.7 91.0 47.9 91.8 48.1 92.5 48.4 93.2 48.6 93.9 48.9 94.6 49.1 95.4 49.3 96.1 49.6 96.8 49.8 97.5 50 98.2 50.3 99.0 50.5 99.7 50.8 100.4 51.1 101.1 51.4 101.8 51.7 102.6 52 103.3 52.4 104.0 52.8 104.7 53.2 105.4 53.6 106.2 54 106.9 54.5 107.6 54.9 108.3 55.4 109.0 55.9 109.8 56.5 110.5 57 111.2 57.6 111.9 58.1 112.6 58.7 113.4 59.3 114.1 60 114.8 60.6 115.5 61.3 116.2 62 117.0 62.7 117.7 63.4 118.4 64.1 119.1 64.9 119.8 65.7 120.6 66.5 121.3 67.3 122.0 68.1 122.7 69 123.4 69.8 124.2 70.7 124.9 71.6 125.6 72.6 126.3 73.5 127.0 74.5 127.8 75.4 128.5 76.4 129.2 77.5 129.9 78.5 130.6 79.5 131.4 80.6 132.1 81.7 132.8 82.8 133.5 83.9 134.2 85.1 135.0 86.2 135.7 87.4 136.4 88.6 gold
line 130 18.6 130 78.6 dash
text 130 7 "T2" center size=6.8
text 132 92 "V2" center bold size=7
pline 50.0 18.6 51.1 20.5 52.2 22.2 53.3 23.7 54.5 25.1 55.6 26.4 56.7 27.6 57.8 28.7 58.9 29.7 60.0 30.7 61.2 31.5 62.3 32.3 63.4 33 64.5 33.7 65.6 34.3 66.7 34.9 67.9 35.5 69.0 36 70.1 36.5 71.2 37 72.3 37.4 73.4 37.9 74.6 38.3 75.7 38.6 76.8 39 77.9 39.4 79.0 39.7 80.1 40.1 81.2 40.4 82.4 40.7 83.5 41 84.6 41.3 85.7 41.6 86.8 41.9 87.9 42.1 89.1 42.4 90.2 42.7 91.3 43 92.4 43.2 93.5 43.5 94.6 43.7 95.8 44 96.9 44.3 98.0 44.5 99.1 44.8 100.2 45 101.3 45.3 102.5 45.5 103.6 45.7 104.7 46 105.8 46.2 106.9 46.5 108.0 46.7 109.1 46.9 110.3 47.2 111.4 47.4 112.5 47.7 113.6 47.9 114.7 48.1 115.8 48.4 117.0 48.6 118.1 48.9 119.2 49.1 120.3 49.3 121.4 49.6 122.5 49.8 123.7 50 124.8 50.3 125.9 50.5 127.0 50.8 128.1 51.1 129.2 51.4 130.4 51.7 131.5 52 132.6 52.4 133.7 52.8 134.8 53.2 135.9 53.6 137.0 54 138.2 54.5 139.3 54.9 140.4 55.4 141.5 55.9 142.6 56.5 143.7 57 144.9 57.6 146.0 58.1 147.1 58.7 148.2 59.3 149.3 60 150.4 60.6 151.6 61.3 152.7 62 153.8 62.7 154.9 63.4 156.0 64.1 157.1 64.9 158.3 65.7 159.4 66.5 160.5 67.3 161.6 68.1 162.7 69 163.8 69.8 164.9 70.7 166.1 71.6 167.2 72.6 168.3 73.5 169.4 74.5 170.5 75.4 171.6 76.4 172.8 77.5 173.9 78.5 175.0 79.5 176.1 80.6 177.2 81.7 178.3 82.8 179.5 83.9 180.6 85.1 181.7 86.2 182.8 87.4 183.9 88.6 blue
line 174 18.6 174 78.6 dash
text 174 7 "T3" center size=6.8
text 176 92 "V3" center bold size=7
text 112 110 "V1 > V2 > V3" center italic size=6.8
arrow 280 18.6 435 18.6 navy
arrow 285 14.6 285 110.6 navy
text 433 7 "log T" right size=7.2
text 280 106 "log V" right size=7
line 293 98.6 421 48.6 red
line 333 83 397 83 dash
line 397 83 397 58 dash
text 403 69 "slope = −n" left size=6.8
text 365 110 "a straight line" center italic size=6.8
:::

| Tool material | n (typical) |
|---|---|
| High speed steel | 0.08 to 0.2 |
| Cemented carbide | 0.2 to 0.4 |
| Ceramics | 0.5 to 0.7 |

A small n means that the tool life is very sensitive to speed.

From two tests: **n = log(V_{1}/V_{2})/log(T_{2}/T_{1})**

**Extended (general) Taylor equation:** V T^{n} f^{x} d^{y} = C, where f is the feed and d the depth of cut. Tests show that **speed has the largest effect on tool life, then feed, and depth of cut the least**.

:::note Example 2 (finding n and C)
A tool lasts 16 min at 100 m/min and 256 min at 50 m/min. Find n and C.
n = log(100/50)/log(256/16) = log 2/log 16 = **0.25**.
C = 100 × 16^{0.25} = 100 × 2 = **200**. The equation is V T^{0.25} = 200.
:::

:::note Example 3 (tool life at another speed)
A carbide tool has a life of 20 min at 120 m/min and 60 min at 90 m/min. Find its life at 100 m/min.
n = log(120/90)/log(60/20) = 0.1249/0.4771 = **0.262**.
C = 120 × 20^{0.262} = **263**.
T = (263/100)^{1/0.262} = **40 min**.
:::

:::note Example 4 (change of speed)
For a tool n = 0.25. What happens to the tool life if the cutting speed is (a) increased by 20%, (b) halved?
T_{2}/T_{1} = (V_{1}/V_{2})^{1/n} = (V_{1}/V_{2})^{4}.
(a) (1/1.2)^{4} = 0.482: the life falls to 48%, that is, **by about 52%**.
(b) 2^{4} = **16 times** the first life.
:::

:::note Example 5 (speed, feed and depth of cut)
For a tool V T^{0.2} f^{0.4} d^{0.15} = C. Compare the tool life when each of speed, feed and depth of cut is doubled alone.
**Speed doubled:** T becomes 1/2^{1/0.2} = 1/2^{5} = **1/32**.
**Feed doubled:** T becomes 1/2^{0.4/0.2} = 1/2^{2} = **1/4**.
**Depth doubled:** T becomes 1/2^{0.15/0.2} = 1/2^{0.75} = 1/1.68 = **0.59**.
To remove more metal, therefore, first increase the depth of cut, then the feed, and the speed last.
:::

## 3.5.3 Factors that affect tool life

- **Cutting speed:** the most important factor.
- **Feed and depth of cut:** larger values shorten the life, but less than speed.
- **Tool material:** higher hot hardness gives longer life.
- **Tool geometry:** an optimum rake angle and relief angle, a small end cutting edge angle and a suitable nose radius lengthen the life.
- **Work material:** hardness, strength, hard inclusions and work hardening shorten it.
- **Type of cut:** interrupted cutting gives shocks and shortens it.
- **Cutting fluid:** lowers temperature and friction, and lengthens the life.
- **Rigidity** of the machine, tool and work: vibration breaks the edge.

# 3.6 Cutting Tool Materials

## 3.6.1 Basic requirements

1. **Hot hardness (red hardness):** the tool must stay harder than the work at the cutting temperature.
2. **Toughness:** it must stand shocks and interrupted cuts without breaking.
3. **Wear resistance:** long life of the edge.
4. **Low friction** at the chip and tool contact.
5. **Chemical stability:** no reaction with the work, no diffusion and no oxidation.
6. **High thermal conductivity** and low expansion, so that heat leaves the edge and thermal cracks do not form.
7. **Easy to make and sharpen,** and a **reasonable cost**.

No single material has all of them. In general, **when hardness increases, toughness decreases**.

:::fig Hot hardness of tool materials (typical values)
type: draw
size: 460 128.6
arrow 85 18.6 420 18.6 navy
arrow 90 14.6 90 122.6 navy
text 418 7 "temperature (°C)" right size=7.2
text 84 116 "hardness (HRA)" right size=7
line 90 16.6 90 20.6 thin
text 90 7 "0" center size=6.6
line 130 16.6 130 20.6 thin
text 130 7 "200" center size=6.6
line 170 16.6 170 20.6 thin
text 170 7 "400" center size=6.6
line 210 16.6 210 20.6 thin
text 210 7 "600" center size=6.6
line 250 16.6 250 20.6 thin
text 250 7 "800" center size=6.6
line 290 16.6 290 20.6 thin
text 290 7 "1000" center size=6.6
line 330 16.6 330 20.6 thin
text 330 7 "1200" center size=6.6
line 88 37 92 37 thin
text 85 34.4 "60" right size=6.6
line 88 60 92 60 thin
text 85 57.4 "70" right size=6.6
line 88 83 92 83 thin
text 85 80.4 "80" right size=6.6
line 88 106 92 106 thin
text 85 103.4 "90" right size=6.6
pline 90.0 87.6 110.0 85.3 130.0 78.4 150.0 60 166.0 32.4 170.0 23.2 navy
text 152 28.6 "carbon tool steel" right size=6.8
pline 90.0 94.5 130.0 92.2 170.0 86.4 200.0 78.4 220.0 57.7 236.0 25.5 gold
text 234 41.3 "HSS" left size=6.8
pline 90.0 108.3 130.0 106 170.0 100.2 210.0 92.2 250.0 80.7 290.0 62.3 320.0 41.6 blue
text 296 60.8 "cemented carbide" left size=6.8
pline 90.0 115.2 130.0 112.9 170.0 109.4 210.0 104.8 250.0 97.9 290.0 87.6 330.0 73.8 red
text 296 87.3 "ceramics" left size=6.8
:::

## 3.6.2 High speed steel (HSS)

HSS is a high-alloy tool steel that keeps its hardness up to about **600 °C**. It was developed by Taylor and White around 1900.

| Type | Composition | Remarks |
|---|---|---|
| **18-4-1 HSS (T series)** | 18% W, 4% Cr, 1% V, about 0.7% C | General purpose; good red hardness |
| **Molybdenum HSS (M series, M2)** | 6% W, 5% Mo, 4% Cr, 2% V, 0.85% C | Tougher and cheaper; the most used today |
| **Cobalt (super) HSS** | 5 to 12% Co added | Higher hot hardness; for heavy cuts in hard material |

**What each element does:** tungsten and molybdenum form hard carbides and give hot hardness; chromium gives hardenability; vanadium gives very hard carbides and wear resistance; cobalt raises the hot hardness.

**Uses:** drills, taps, reamers, milling cutters, broaches, gear cutters and form tools, because HSS is tough and easy to grind to complex shapes.

## 3.6.3 Cemented carbide

Fine powder of **tungsten carbide (WC)** is mixed with **cobalt** (3 to 12%) as the binder, pressed and **sintered** at about 1400 °C (powder metallurgy). **Titanium carbide (TiC)** and **tantalum carbide (TaC)** are added for cutting steel, because they reduce crater wear.

- Very hard (about 90 HRA) and useful up to about **1000 °C**.
- Cuts 3 to 5 times faster than HSS.
- Brittle in tension, so it is used with small or negative rake angles, as **brazed tips or indexable inserts**.
- **More cobalt** gives more toughness but less hardness.

| ISO group | Composition | Used for |
|---|---|---|
| **P (blue)** | WC with much TiC and TaC | Steel: long chips |
| **M (yellow)** | WC with some TiC and TaC | Stainless steel; general purpose |
| **K (red)** | WC and Co only | Cast iron, non-ferrous metals: short chips |

A small number (P01, K01) means a hard grade for finishing. A large number (P50, K40) means a tough grade for roughing.

## 3.6.4 Ceramics

Ceramic tools are made of fine **aluminium oxide (Al_{2}O_{3})** powder, pressed and sintered. TiC may be added (black ceramic). **Silicon nitride (Si_{3}N_{4})** and sialon are tougher types.

- Keep their hardness up to about **1200 °C or more**, so very high speeds are possible.
- Low friction, no built-up edge and very good finish.
- **Very brittle:** they need negative rake, a rigid machine, and no interrupted cut or sudden cooling.
- Uses: high-speed finishing of cast iron, hard steel and heat-resistant alloys (Si_{3}N_{4}).

## 3.6.5 Cubic boron nitride (CBN)

CBN is the **hardest material after diamond**. A layer of about 0.5 mm of CBN crystals is bonded on a carbide base at very high pressure and temperature.

- Stable up to about **1300 to 1400 °C** and does **not react with iron**.
- Uses: finishing of **hardened steel (45 to 65 HRC)**, chilled cast iron and nickel and cobalt alloys. Hard turning with CBN can replace grinding.
- Expensive.

## 3.6.6 Diamond

Diamond is the **hardest known material**. It has the highest thermal conductivity, very low friction and a very sharp edge.

- **Single-crystal diamond:** mirror finish on copper and aluminium.
- **Polycrystalline diamond (PCD):** a layer of small crystals on carbide; tougher.
- Uses: aluminium-silicon alloys, copper, brass, glass, ceramics, plastics, fibre composites, and dressing of grinding wheels.
- **Not suitable for steel and cast iron:** above about 700 °C the carbon of the diamond dissolves in iron. It also burns in air at a high temperature. It is brittle and expensive.

## 3.6.7 Tool coatings

A **thin hard layer (2 to 15 μm)** on a tough carbide or HSS tool combines a **hard, wear-resistant surface with a tough core**. The tool life becomes 2 to 10 times longer, or a higher speed can be used.

:::fig Layers of a coated carbide insert (not to scale)
type: draw
size: 460 98.4
poly 50 7 250 7 250 43 50 43 thin fill=grey
text 150 22.4 "carbide base: tough" center size=7
poly 50 43 250 43 250 55 50 55 thin fill=lav
poly 50 55 250 55 250 71 50 71 thin fill=blue
poly 50 71 250 71 250 81 50 81 thin fill=cream
line 236 76 282 89 thin
dot 236.0 76
text 285 86.4 "TiN: low friction, shows wear (gold colour)" left size=6.8
line 236 63 282 67 thin
dot 236.0 63
text 285 64.4 "Al2O3: stops heat and diffusion" left size=6.8
line 236 49 282 45 thin
dot 236.0 49
text 285 42.4 "TiCN: resists abrasion, bonds well" left size=6.8
dim 40.0 43 40.0 81 ""
text 34 59.4 "2 to 15 μm" right size=6.8
:::

| Coating | Colour | Main benefit |
|---|---|---|
| **TiN** (titanium nitride) | Gold | Low friction, less built-up edge |
| **TiC** (titanium carbide) | Grey | Very hard, resists flank wear; bonds well to the base |
| **TiCN** | Blue-grey | Harder than TiN; good for abrasion |
| **Al_{2}O_{3}** | Black or clear | Stable at high temperature; stops diffusion and crater wear |
| **TiAlN** | Violet-black | High speed and dry cutting |
| **Diamond** | Grey | Non-ferrous and abrasive materials |

**Methods of coating**

- **CVD (chemical vapour deposition):** gases react on the hot tool at about 1000 °C. Thick, strongly bonded, several layers. Used for carbide inserts.
- **PVD (physical vapour deposition):** the metal is evaporated in a vacuum and condenses on the tool at about 500 °C. Thin, keeps the edge sharp. Used for HSS, end mills and drills.

# 3.7 Machinability

**Machinability** is the **ease with which a material can be machined** satisfactorily. A material has good machinability if it gives:

- a **long tool life** (or a high cutting speed for a given life),
- a **small cutting force** and power,
- a **good surface finish**, and
- chips that are **easy to dispose of**.

## 3.7.1 Machinability index

It compares the material with a **standard free-cutting steel** (SAE 1112), whose index is taken as 100%.

**Machinability index = (cutting speed of the material for a 20 min (or 60 min) tool life)/(cutting speed of the standard steel for the same life) × 100**

:::note Example 6 (machinability index)
For a tool life of 60 min, a brass can be cut at 60 m/min and the standard steel at 40 m/min. Find the machinability index of the brass.
Index = 60/40 × 100 = **150%**. The brass is easier to machine than the standard steel.
:::

**Typical order:** magnesium and aluminium alloys > brass > free-cutting steel > cast iron and mild steel > alloy steel > stainless steel > titanium and nickel alloys.

## 3.7.2 Factors that affect machinability

| Work material | Tool and conditions |
|---|---|
| Hardness and tensile strength: high values lower it | Tool material and geometry |
| Very soft, ductile metals are also poor: built-up edge and bad finish | Cutting speed, feed, depth of cut |
| Microstructure: spheroidised pearlite is better than coarse, hard carbides | Cutting fluid |
| Additives: **sulphur, lead, phosphorus and manganese** improve it, because chips break easily | Rigidity of machine, tool and work |
| Work hardening and low conductivity (stainless steel, titanium) lower it | Continuous or interrupted cut |

**How to improve it:** add small amounts of sulphur or lead (free-cutting steels), choose a suitable heat treatment (annealing for high-carbon steel, normalising for low-carbon steel, cold drawing), and use the right tool, speed and cutting fluid.

# 3.8 Cutting Fluids

A **cutting fluid (coolant)** is a liquid or gas applied to the cutting zone to remove heat and to reduce friction.

## 3.8.1 Action of coolants

A cutting fluid acts in two ways.

1. **Cooling action:** the fluid carries heat away from the chip, tool and work. It needs a **high specific heat** and **high thermal conductivity**; water is the best. Cooling is most important at **high speeds**.
2. **Lubricating action:** the fluid enters the small gaps between the chip and the tool by **capillary action** and forms a thin film of low shear strength. **Extreme-pressure additives** (sulphur, chlorine, phosphorus) react with the hot metal and form a solid film. Friction, force and heat fall, the shear angle becomes larger, and the built-up edge is reduced. Lubrication is most important at **low speeds** and heavy cuts such as tapping and broaching.

**Functions of a cutting fluid**

- Cools the tool and the work, and increases tool life.
- Reduces friction and power.
- **Washes away the chips.**
- Improves the surface finish and prevents a built-up edge.
- Keeps the size correct, because the work does not expand.
- Protects the machined surface from rust.

## 3.8.2 Properties required

High heat absorption, good lubrication, high flash point, low viscosity so that it flows easily, chemical stability, no corrosion of the work or the machine, no bad smell, no harm to the skin of the operator, non-toxic, no foam, and low cost.

## 3.8.3 Types of cutting fluids

| Type | Contents | Main action | Use |
|---|---|---|---|
| **Water with additives** | Water with soda or a rust inhibitor | Cooling | Grinding |
| **Soluble oil (emulsion)** | 3 to 10% mineral oil in water with an emulsifier; milky | Cooling, some lubrication | General turning, milling and drilling; the most used |
| **Straight (neat) oils** | Mineral oil, fatty oil or a mixture | Lubrication | Low speed, heavy cuts: gear cutting, broaching, threads |
| **Sulphurised and chlorinated oils** | Oil with extreme-pressure additives | Strong lubrication | Tough steels, tapping |
| **Synthetic fluids** | Chemicals in water without oil; clear | Cooling | High-speed cutting and grinding |
| **Solid lubricants** | Graphite, molybdenum disulphide, wax | Lubrication | Tapping, sawing |
| **Gases** | Compressed air, carbon dioxide, liquid nitrogen | Cooling | Cast iron (air), difficult alloys |

## 3.8.4 Application of cutting fluids

:::fig Three ways of applying a cutting fluid
type: draw
size: 460 127.6
poly 30 59.6 59.2 59.6 92 43.6 144 43.6 144 23.6 30 23.6 thin fill=grey
poly 92 43.6 101.5 97.6 137.5 97.6 128 48 thin fill=blue
poly 59.2 59.6 92 43.6 100.3 90.9 66.4 100.3 thin fill=cream
poly 66 121.6 78 121.6 78 109.6 66 109.6 thin fill=lav
line 68.8 108.6 75.6 94.6 blue
line 72 108.6 80 94.6 blue
line 75.2 108.6 84.4 94.6 blue
text 60 115 "nozzle" right size=6.6
text 52 31 "work" center size=6.6
text 116 77 "tool" center size=6.6
text 92 7 "Flood" center bold size=7.4
poly 184 59.6 213.2 59.6 246 43.6 298 43.6 298 23.6 184 23.6 thin fill=grey
poly 246 43.6 255.5 97.6 291.5 97.6 282 54.6 thin fill=blue
poly 213.2 59.6 246 43.6 254.3 90.9 220.4 100.3 thin fill=cream
poly 294 46.6 308 48.6 307 56.6 293 54.6 thin fill=lav
line 293 49.6 250 44.6 blue
line 293 51.6 252 45.6 blue
text 296 63 "high-pressure" left size=6.6
text 206 31 "work" center size=6.6
text 270 77 "tool" center size=6.6
text 246 7 "Jet from the flank side" center bold size=7.4
poly 350 23.6 450 23.6 450 69.6 409 69.6 409 45.6 400 39.6 391 45.6 391 69.6 350 69.6 thin fill=grey
poly 391 45.6 400 39.6 409 45.6 409 117.6 391 117.6 thin fill=blue
arrow 396.6 113.6 396.6 46.6 navy
arrow 403.4 113.6 403.4 46.6 navy
text 430 31 "work" center size=6.6
text 414 93 "drill with holes" left size=6.6
text 400 7 "Through the tool" center bold size=7.4
:::

- **Flood (hand or pump) application:** a steady stream at low pressure, 10 to 20 litres per minute, falls on the cutting zone. Most common. It should flow over the whole zone without a break, or the hot tool may crack.
- **Jet (high-pressure) application:** a thin jet at high pressure is directed from the flank side, or on the rake face under the chip. Good cooling and chip breaking.
- **Through-tool application:** the fluid passes through holes in the tool. For deep drilling and gun drilling.
- **Mist application:** small drops of fluid are carried by compressed air. Good view of the cut, little fluid; needs ventilation.
- **Minimum quantity lubrication (MQL):** only 10 to 100 ml of oil per hour with air. Clean and cheap to dispose of.

**Choice for the work material**

| Work material | Usual cutting fluid |
|---|---|
| Cast iron | Dry, or compressed air: graphite in the iron lubricates, and the powder with oil would form a paste |
| Mild steel | Soluble oil |
| Alloy steel | Sulphurised oil, soluble oil |
| Aluminium | Kerosene, soluble oil |
| Brass and bronze | Dry, or soluble oil |
| Copper | Soluble oil |

# 3.9 Practice (with answers)

:::panel
1. **Where is the highest temperature on the tool?** On the rake face, a little behind the edge.
2. **Which zone produces the most heat?** The primary shear zone.
3. **F_{c} = 600 N and V = 100 m/min. Find the heat generated.** 1000 W.
4. **V = 60 m/min, T = 81 min and n = 0.25. Find C.** 60 × 3 = 180.
5. **V T^{0.5} = 150. Find T at 30 m/min.** (150/30)^{2} = 25 min.
6. **V T^{0.25} = 200. Find V for T = 16 min.** 100 m/min.
7. **n = 0.2 and the speed is doubled. How does T change?** T becomes 1/32.
8. **Which wear is measured by VB?** Flank wear.
9. **Which carbide group is used for cast iron?** Group K.
10. **Why is diamond not used for steel?** Its carbon dissolves in hot iron.
:::

# Quick Revision

:::panel
- Heat: shear zone 65 to 80%, chip and tool 15 to 30%, flank 5 to 10%. About 80% leaves with the chip.
- Higher speed: higher temperature, and a larger share of heat in the chip.
- Tool and work thermocouple gives the average contact temperature.
- Flank wear: rubbing, abrasion, VB. Crater wear: chip, diffusion, KT.
- Wear curve: break-in, steady state, rapid wear.
- Taylor: V T^{n} = C. C = speed for 1 min life. n: HSS small, ceramics large.
- HSS 18-4-1: 600 °C. Carbide 1000 °C. Ceramics 1200 °C. CBN 1400 °C, for hard steel. Diamond: not for steel.
- Machinability index = V of the material/V of the standard steel × 100.
- Coolant: cooling at high speed, lubrication at low speed.
:::

# 3.10 Important Exam Questions

:::panel
1. Explain the sources of heat in metal cutting and how the heat is shared.
2. Explain the temperature distribution and the effect of cutting speed on temperature.
3. Explain the tool and work thermocouple method with a sketch. List other methods.
4. Explain crater wear and flank wear with sketches. Differentiate between them.
5. Explain the mechanisms of tool wear.
6. Draw the flank wear and time curve and explain the three regions.
7. Define tool life. Explain the tool-life criteria and the factors that affect it.
8. Write Taylor's tool life equation, and solve problems on n, C and T.
9. What are the basic requirements of a cutting tool material?
10. Explain HSS, cemented carbide, ceramics, CBN and diamond with their uses.
11. Write a note on tool coatings (CVD and PVD).
12. Define machinability and machinability index. List the factors that affect it.
13. Explain the action, functions and properties of cutting fluids.
14. Explain the types of cutting fluids and the methods of applying them.
:::

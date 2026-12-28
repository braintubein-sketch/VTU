---
code: BME302
subject: Manufacturing Process
scheme: VTU 2022 Scheme
module: 4
title: Joining Processes: Gas and Arc Welding
syllabus: Operating principle, basic equipment, merits and applications of fusion welding processes. Gas welding: types, flame characteristics. Manual metal arc welding (MMAW), gas tungsten arc welding (GTAW), gas metal arc welding (GMAW) and submerged arc welding (SAW).
---

# 4.1 Introduction to Welding

**Welding** is the permanent joining of two parts by **heat, pressure or both**, with or without a filler metal.

:::fig Classification of welding processes
type: draw
size: 460 109
poly 165 83 295 83 295 103 165 103 thin fill=blue
text 230 90.3 "Welding processes" center size=7.4
poly 44 49 184 49 184 69 44 69 thin fill=cream
text 114 56.5 "Fusion welding (no pressure)" center size=7
arrow 114 79 114 70 navy
poly 2 7 55 7 55 31 2 31 thin fill=lav
text 28.5 16.4 "Gas" center size=6.4
arrow 28.5 41 28.5 32 navy
poly 59 7 112 7 112 31 59 31 thin fill=lav
text 85.5 20.9 "Arc" center size=6.4
text 85.5 10.9 "MMAW, GTAW" center size=6.2
arrow 85.5 41 85.5 32 navy
poly 116 7 169 7 169 31 116 31 thin fill=lav
text 142.5 20.9 "Arc" center size=6.4
text 142.5 10.9 "GMAW, SAW" center size=6.2
arrow 142.5 41 142.5 32 navy
poly 173 7 226 7 226 31 173 31 thin fill=lav
text 199.5 20.9 "Other" center size=6.4
text 199.5 10.9 "beam, thermit" center size=6.2
arrow 199.5 41 199.5 32 navy
line 28.5 41 199.5 41 navy
line 114 49 114 41 navy
poly 282 49 422 49 422 69 282 69 thin fill=cream
text 352 56.5 "Pressure welding" center size=7
arrow 352 79 352 70 navy
poly 252 7 314 7 314 31 252 31 thin fill=lav
text 283 16.4 "Resistance" center size=6.4
arrow 283 41 283 32 navy
poly 321 7 383 7 383 31 321 31 thin fill=lav
text 352 16.4 "Friction, FSW" center size=6.4
arrow 352 41 352 32 navy
poly 390 7 452 7 452 31 390 31 thin fill=lav
text 421 16.4 "Forge, cold" center size=6.4
arrow 421 41 421 32 navy
line 283 41 421 41 navy
line 352 49 352 41 navy
line 114 79 352 79 navy
line 230 83 230 79 navy
:::

| Term | Meaning |
|---|---|
| **Base (parent) metal** | Metal of the parts |
| **Filler metal** | Extra metal for the joint |
| **Weld bead** | Metal that was melted and became solid |
| **Heat affected zone (HAZ)** | Part beside the weld that did not melt, but its structure was changed by heat |
| **Flux** | Material that removes oxides and makes slag |
| **Penetration** | Depth of the melted zone |

**Autogenous** weld: no filler. **Homogeneous** weld: filler of the same metal. **Heterogeneous** weld: filler of a different metal.

## 4.1.1 Types of joints

:::fig Five basic types of joints (pink: weld)
type: draw
size: 460 81.6
text 48 7 "butt" center bold size=7
poly 10 31.6 45 31.6 39 47.6 10 47.6 thin fill=blue
poly 86 31.6 51 31.6 57 47.6 86 47.6 thin fill=blue
poly 45 31.6 51 31.6 57 47.6 48 50.6 39 47.6 thin fill=pink
text 139 7 "lap" center bold size=7
poly 101 31.6 151 31.6 151 43.6 101 43.6 thin fill=blue
poly 127 43.6 177 43.6 177 55.6 127 55.6 thin fill=blue
poly 127 43.6 117 43.6 127 53.6 thin fill=pink
poly 151 43.6 161 43.6 151 33.6 thin fill=pink
text 230 7 "corner" center bold size=7
poly 202 31.6 214 31.6 214 73.6 202 73.6 thin fill=blue
poly 214 31.6 258 31.6 258 43.6 214 43.6 thin fill=blue
poly 214 43.6 224 43.6 214 53.6 thin fill=pink
text 321 7 "T-joint" center bold size=7
poly 285 27.6 357 27.6 357 39.6 285 39.6 thin fill=blue
poly 315 39.6 327 39.6 327 75.6 315 75.6 thin fill=blue
poly 315 39.6 305 39.6 315 49.6 thin fill=pink
poly 327 39.6 337 39.6 327 49.6 thin fill=pink
text 412 7 "edge" center bold size=7
poly 400 27.6 411 27.6 411 69.6 400 69.6 thin fill=blue
poly 413 27.6 424 27.6 424 69.6 413 69.6 thin fill=blue
poly 400 69.6 424 69.6 418 75.6 406 75.6 thin fill=pink
:::

**Edge preparation:** thin plates (up to about 4 mm) are welded with straight edges. Thicker plates need a **V, U, X or J groove**, so that the weld reaches the root.

| Advantages of welding | Limits |
|---|---|
| Joint can be as strong as the parent metal | Residual stresses and distortion |
| Light structures, no holes as in riveting | Skilled workers are necessary |
| Many metals and shapes | Harmful light, fumes and heat |
| Cheap equipment (manual processes) | Inspection is necessary, joint is permanent |

# 4.2 Gas Welding

In **gas welding** the heat comes from the combustion of a fuel gas with oxygen. The edges melt and flow together. A filler rod is added by hand.

| Type | Gases | Flame temperature | Use |
|---|---|---|---|
| **Oxy-acetylene** | O_{2} + C_{2}H_{2} | about 3200 °C | Steel, cast iron, copper alloys |
| **Oxy-hydrogen** | O_{2} + H_{2} | about 2500 °C | Thin sheets, aluminium, lead |
| **Air-acetylene** | Air + C_{2}H_{2} | about 2400 °C | Lead welding, brazing |
| **Oxy-propane (LPG)** | O_{2} + C_{3}H_{8} | about 2800 °C | Cutting, brazing |

## 4.2.1 Oxy-acetylene equipment

:::fig Oxy-acetylene welding equipment
type: draw
size: 460 147.4
pline 68.0 101 90.0 101 90.0 73 170.0 73 200.0 61 232.0 61 blue
pline 128.0 101 150.0 101 166.0 87 200.0 79 212.0 73 232.0 71 red
poly 78 80 76.8 84.5 73.5 87.8 69 89 51 89 46.5 87.8 43.2 84.5 42 80 42 16 43.2 11.5 46.5 8.2 51 7 69 7 73.5 8.2 76.8 11.5 78 16 thin fill=blue
poly 56 89 64 89 64 99 56 99 thin fill=grey
text 60 44.4 "oxygen" center size=6.4
circle 51.0 109 6.5 thin fill=white
circle 69.0 109 6.5 thin fill=white
poly 52 99 68 99 68 104 52 104 thin fill=grey
line 51 109 54 113 thin
line 69 109 65 112 thin
poly 138 80 136.8 84.5 133.5 87.8 129 89 111 89 106.5 87.8 103.2 84.5 102 80 102 16 103.2 11.5 106.5 8.2 111 7 129 7 133.5 8.2 136.8 11.5 138 16 thin fill=pink
poly 116 89 124 89 124 99 116 99 thin fill=grey
text 120 44.4 "acetylene" center size=6.4
circle 111.0 109 6.5 thin fill=white
circle 129.0 109 6.5 thin fill=white
poly 112 99 128 99 128 104 112 104 thin fill=grey
line 111 109 114 113 thin
line 129 109 125 112 thin
poly 232 57 290 57 290 75 232 75 thin fill=grey
poly 290 63 322 63 322 69 290 69 thin fill=grey
poly 322 69 322 63 340 49 344 53 thin fill=grey
circle 246.0 81 4.0 thin fill=white
circle 262.0 81 4.0 thin fill=white
line 246 75 246 77 thin
line 262 75 262 77 thin
poly 341 50 344 53 357 37 thin fill=pink
poly 318 17 440 17 440 29 318 29 thin fill=blue
poly 352 29 366 29 362 33 356 33 thin fill=pink
line 362 35 400 69 thick
line 69 113 104 133 thin
dot 69.0 113
text 104 135.4 "pressure regulator, gauges" center size=6.8
line 180 69 196 39 thin
dot 180.0 69
text 196 31.4 "hoses" center size=6.8
line 276 69 284 101 thin
dot 276.0 69
text 284 103.4 "torch with valves" center size=6.8
line 334 57 352 79 thin
dot 334.0 57
text 352 81.4 "tip" center size=6.8
line 392 62 412 79 thin
dot 392.0 62
text 412 81.4 "filler rod" center size=6.8
text 410 20.4 "work" center size=6.8
:::

| Part | Function |
|---|---|
| **Oxygen cylinder** (black) | Holds oxygen at about 150 bar, right-hand threads |
| **Acetylene cylinder** (maroon) | Acetylene is dissolved in acetone in a porous mass, about 15 bar, left-hand threads |
| **Pressure regulators** | Lower the pressure to the working pressure; two gauges |
| **Hoses** | Black or blue for oxygen, red for acetylene |
| **Welding torch** | Mixes the gases; two valves |
| **Tip (nozzle)** | Its size is chosen for the plate thickness |
| **Flashback arrester** | Stops a flame that runs back |
| **Goggles, gloves, lighter** | Safety and lighting |

Acetylene can also be made from calcium carbide and water: CaC_{2} + 2H_{2}O → C_{2}H_{2} + Ca(OH)_{2}.

**High pressure system:** both gases from cylinders. **Low pressure system:** acetylene from a generator; the oxygen jet draws it into an **injector** torch.

## 4.2.2 Chemistry of the flame

1. In the **inner cone:** C_{2}H_{2} + O_{2} → 2CO + H_{2} + heat
2. In the **outer flame** with oxygen from the air: 4CO + 2H_{2} + 3O_{2} → 4CO_{2} + 2H_{2}O + heat

The highest temperature is 2 to 3 mm in front of the inner cone. The gases CO and H_{2} protect the melt against oxidation.

## 4.2.3 Types of flames

:::fig The three types of oxy-acetylene flames
type: draw
size: 460 119
poly 108.0 94.6 144.0 94.6 144.0 104.6 108.0 104.6 thin fill=grey
poly 144.0 106.2 151.1 106.8 158.3 107.3 165.4 107.8 172.6 108.1 179.7 108.3 186.9 108.4 194.0 108.3 201.1 108.1 208.3 107.7 215.4 107.2 222.6 106.3 229.7 105.2 236.9 103.5 244.0 99.6 244.0 99.6 236.9 95.7 229.7 94 222.6 92.9 215.4 92 208.3 91.5 201.1 91.1 194.0 90.9 186.9 90.8 179.7 90.9 172.6 91.1 165.4 91.4 158.3 91.9 151.1 92.4 144.0 93 thin fill=blue
poly 144.0 102.4 145.9 102.6 147.7 102.8 149.6 103 151.4 103.1 153.3 103.2 155.1 103.3 157.0 103.2 158.9 103.2 160.7 103 162.6 102.8 164.4 102.4 166.3 101.9 168.1 101.2 170.0 99.6 170.0 99.6 168.1 98 166.3 97.3 164.4 96.8 162.6 96.4 160.7 96.2 158.9 96 157.0 96 155.1 95.9 153.3 96 151.4 96.1 149.6 96.2 147.7 96.4 145.9 96.6 144.0 96.8 thin fill=pink
text 100.0 97 "neutral" right bold size=7
line 157.0 99.6 280.0 109.6 thin
dot 157.0 99.6
text 283.0 107 "inner cone" left size=6.8
line 230.0 97.6 280.0 89.6 thin
dot 230.0 97.6
text 283.0 87 "outer flame" left size=6.8
poly 108.0 54.6 144.0 54.6 144.0 64.6 108.0 64.6 thin fill=grey
poly 144.0 66.2 152.0 66.8 160.0 67.3 168.0 67.8 176.0 68.1 184.0 68.3 192.0 68.4 200.0 68.3 208.0 68.1 216.0 67.7 224.0 67.2 232.0 66.3 240.0 65.2 248.0 63.5 256.0 59.6 256.0 59.6 248.0 55.7 240.0 54 232.0 52.9 224.0 52 216.0 51.5 208.0 51.1 200.0 50.9 192.0 50.8 184.0 50.9 176.0 51.1 168.0 51.4 160.0 51.9 152.0 52.4 144.0 53 thin fill=blue
poly 144.0 63.8 148.0 64.2 152.0 64.5 156.0 64.8 160.0 65 164.0 65.1 168.0 65.2 172.0 65.1 176.0 65 180.0 64.8 184.0 64.4 188.0 63.9 192.0 63.1 196.0 62.1 200.0 59.6 200.0 59.6 196.0 57.1 192.0 56.1 188.0 55.3 184.0 54.8 180.0 54.4 176.0 54.2 172.0 54.1 168.0 54 164.0 54.1 160.0 54.2 156.0 54.4 152.0 54.7 148.0 55 144.0 55.4 thin fill=cream
poly 144.0 62.4 145.6 62.6 147.1 62.8 148.7 63 150.3 63.1 151.9 63.2 153.4 63.3 155.0 63.2 156.6 63.2 158.1 63 159.7 62.8 161.3 62.4 162.9 61.9 164.4 61.2 166.0 59.6 166.0 59.6 164.4 58 162.9 57.3 161.3 56.8 159.7 56.4 158.1 56.2 156.6 56 155.0 56 153.4 55.9 151.9 56 150.3 56.1 148.7 56.2 147.1 56.4 145.6 56.6 144.0 56.8 thin fill=pink
text 100.0 57 "carburizing" right bold size=7
line 155.0 59.6 280.0 69.6 thin
dot 155.0 59.6
text 283.0 67 "inner cone" left size=6.8
line 240.3 57.6 280.0 49.6 thin
dot 240.3 57.6
text 283.0 47 "outer flame" left size=6.8
line 184.3 59.6 348.0 59.6 thin
dot 184.3 59.6
text 351.0 57 "acetylene feather" left size=6.8
poly 108.0 14.6 144.0 14.6 144.0 24.6 108.0 24.6 thin fill=grey
poly 144.0 26.2 149.3 26.8 154.6 27.3 159.9 27.8 165.1 28.1 170.4 28.3 175.7 28.4 181.0 28.3 186.3 28.1 191.6 27.7 196.9 27.2 202.1 26.3 207.4 25.2 212.7 23.5 218.0 19.6 218.0 19.6 212.7 15.7 207.4 14 202.1 12.9 196.9 12 191.6 11.5 186.3 11.1 181.0 10.9 175.7 10.8 170.4 10.9 165.1 11.1 159.9 11.4 154.6 11.9 149.3 12.4 144.0 13 thin fill=blue
poly 144.0 22.4 145.0 22.6 146.0 22.8 147.0 23 148.0 23.1 149.0 23.2 150.0 23.3 151.0 23.2 152.0 23.2 153.0 23 154.0 22.8 155.0 22.4 156.0 21.9 157.0 21.2 158.0 19.6 158.0 19.6 157.0 18 156.0 17.3 155.0 16.8 154.0 16.4 153.0 16.2 152.0 16 151.0 16 150.0 15.9 149.0 16 148.0 16.1 147.0 16.2 146.0 16.4 145.0 16.6 144.0 16.8 thin fill=pink
text 100.0 17 "oxidizing" right bold size=7
line 151.0 19.6 280.0 29.6 thin
dot 151.0 19.6
text 283.0 27 "inner cone" left size=6.8
line 207.6 17.6 280.0 9.6 thin
dot 207.6 17.6
text 283.0 7 "outer flame" left size=6.8
:::

| Point | Neutral | Carburizing (reducing) | Oxidizing |
|---|---|---|---|
| O_{2} : C_{2}H_{2} | 1 : 1 | 0.85 to 0.95 : 1 | 1.15 to 1.5 : 1 |
| Zones | Inner cone, outer flame | Inner cone, **acetylene feather**, outer flame | Short pointed cone, short flame |
| Temperature | about 3200 °C | about 3000 °C | about 3400 °C |
| Sound | Soft | Quiet | Loud hissing |
| Effect on steel | None | Adds carbon, hard and brittle | Oxides, porous weld |
| Use | Steel, stainless steel, cast iron, copper, aluminium | High-carbon steel, hard facing, nickel, lead | Brass, bronze (zinc oxide film stops the loss of zinc) |

## 4.2.4 Welding techniques

:::fig Leftward and rightward technique
type: draw
size: 460 121
poly 26 23.6 198 23.6 198 37.6 26 37.6 thin fill=blue
poly 112 23.6 198 23.6 198 40.6 112 40.6 thin fill=pink
poly 120 43.6 116 47.6 152 87.6 159 82.6 thin fill=grey
poly 110 40.6 120 43.6 116 47.6 thin fill=pink
line 104 41.6 60 73.6 thick
text 164 85 "torch" left size=6.8
text 57 74 "rod" right size=6.8
arrow 134 101.6 90 101.6 red
text 155 29 "weld" center size=6.8
text 112 7 "leftward (forehand)" center bold size=7
poly 254 23.6 426 23.6 426 37.6 254 37.6 thin fill=blue
poly 254 23.6 340 23.6 340 40.6 254 40.6 thin fill=pink
poly 348 43.6 344 47.6 380 87.6 387 82.6 thin fill=grey
poly 340 39.6 348 43.6 344 47.6 thin fill=pink
line 334 42.6 290 73.6 thick
text 389 85 "torch" left size=6.8
text 287 74 "rod" right size=6.8
arrow 318 101.6 362 101.6 red
text 297 29 "weld" center size=6.8
text 340 7 "rightward (backhand)" center bold size=7
text 112 109 "welding direction" center size=6.8
text 340 109 "welding direction" center size=6.8
:::

| Point | Leftward (forehand) | Rightward (backhand) |
|---|---|---|
| Movement | Right to left, rod in front of the flame | Left to right, flame in front of the rod |
| Flame points to | The unwelded edges (preheating) | The finished weld (slow cooling) |
| Plate | Up to 5 mm | Above 5 mm |
| Rod diameter | t/2 + 1 mm | t/2 |

**Merits of gas welding:** cheap, portable, no electricity, good control of the heat, also for cutting and brazing. **Limits:** slow, large HAZ and distortion, not for thick plates, gas cylinders are dangerous. **Uses:** sheet metal, pipes, repair work, car bodies.

**Gas cutting** of steel: the metal is preheated to about 870 °C and burned by a jet of pure oxygen: 3Fe + 2O_{2} → Fe_{3}O_{4} + heat. The jet blows the oxide away.

:::note Example 1 (gas in a cylinder)
An oxygen cylinder of 40 litres is filled to 150 bar (gauge pressure about the same). A torch needs 500 litres of oxygen per hour at 1 bar. How long does the cylinder last?
Volume at 1 bar: 40 × 150 = 6000 litres. Time = 6000/500 = **12 h**.
:::

:::note Example 2 (acetylene from carbide)
How much acetylene (at 0 °C and 1 atm) is made from 1 kg of pure calcium carbide? Molar masses: CaC_{2} 64 g, one mole of gas is 22.4 litres.
1000/64 = 15.6 mol, volume = 15.6 × 22.4 = **350 litres**.
:::

# 4.3 Principles of Arc Welding

An **electric arc** is a continuous discharge of current through ionized gas (plasma) between an electrode and the work. The temperature is about 6000 °C. Voltage 15 to 45 V, current 30 to 1500 A.

:::fig Circuit of arc welding
type: draw
size: 460 103.6
poly 60 57.6 130 57.6 130 97.6 60 97.6 thin fill=grey
text 95 81 "power" center size=6.8
text 95 70 "source" center size=6.8
pline 130.0 89.6 210.0 89.6 210.0 81.6 navy
pline 130.0 65.6 150.0 65.6 150.0 17.6 170.0 17.6 navy
poly 205 47.6 215 47.6 215 81.6 205 81.6 thin fill=cream
poly 170 11.6 330 11.6 330 25.6 170 25.6 thin fill=blue
poly 194 25.6 226 25.6 218 17.6 202 17.6 thin fill=pink
poly 206 47.6 214 47.6 224 25.6 196 25.6 thin fill=cream
pline 210.0 47.6 207.0 40.6 213.0 35.6 209.0 26.6 red
line 213 69.6 360 81.6 thin
dot 213.0 69.6
text 363 79 "electrode" left size=6.8
line 217 37.6 360 53.6 thin
dot 217.0 37.6
text 363 51 "arc, about 6000 °C" left size=6.8
line 218 21.6 360 31.6 thin
dot 218.0 21.6
text 363 29 "molten pool" left size=6.8
line 310 17.6 360 9.6 thin
dot 310.0 17.6
text 363 7 "work" left size=6.8
:::

**Arc length:** a long arc is not stable, makes spatter and lets air in. A short arc gives a narrow, deep weld. The arc length is about equal to the diameter of the electrode core.

## 4.3.1 Polarity

About two thirds of the heat is produced at the **positive** side (anode), because electrons hit it.

| Point | DCEN (straight polarity) | DCEP (reverse polarity) | AC |
|---|---|---|---|
| Electrode | Negative | Positive | Changes |
| Heat | 2/3 at the work | 2/3 at the electrode | Half and half |
| Penetration | Deep (GTAW) | Shallow in GTAW; deep in GMAW | Medium |
| Oxide cleaning | No | Yes | Yes, in each half cycle |
| Use | Thick plates, GTAW of steel | GMAW, thin plates | GTAW of aluminium, MMAW |

**Arc blow:** in DC welding the magnetic field can push the arc aside. Remedies: AC, short arc, other position of the earth clamp.

## 4.3.2 Power source and heat input

:::fig Two types of power sources with arc lines for two arc lengths
type: draw
size: 460 132
arrow 66 18.6 240 18.6 navy
arrow 70 14.6 70 114.6 navy
text 238 7 "I" right size=7.2
text 75 109 "V" left size=7.2
pline 70.0 98.6 206.0 18.6 navy
line 100 54.6 220 54.6 red
dot 144.8 54.6
line 144.8 18.6 144.8 54.6 dash
line 100 58.6 220 58.6 gold
dot 138.0 58.6
line 138 18.6 138 58.6 dash
text 224 49 "L = 4 mm" left size=6.8
text 224 59 "L = 5 mm" left size=6.8
text 66 96 "V_{oc}" right size=7
text 206 7 "I_{sc}" center size=7
text 144 7 "220" center size=6.4
text 150 120 "constant current" center bold size=7
arrow 306 18.6 430 18.6 navy
arrow 310 14.6 310 114.6 navy
text 428 7 "I" right size=7.2
text 315 109 "V" left size=7.2
line 310 66.6 414 58.6 navy
pline 328.0 42.6 336.0 44.3 344.0 46 352.0 47.7 360.0 49.4 368.0 51.1 376.0 52.8 384.0 54.5 392.0 56.2 400.0 57.9 408.0 59.6 red
pline 328.0 52.6 336.0 54.3 344.0 56 352.0 57.7 360.0 59.4 368.0 61.1 376.0 62.8 384.0 64.5 392.0 66.2 400.0 67.9 408.0 69.6 gold
text 410 46 "source" center size=6.8
text 368 120 "constant voltage" center bold size=7
text 414 72 "arc lines" left size=6.8
:::

- **Constant current (drooping) source:** a change of the arc length changes the current only a little. For manual processes: MMAW, GTAW.
- **Constant voltage (flat) source:** a change of the arc length changes the current strongly. The wire melts faster or slower and the arc length **corrects itself**. For GMAW and SAW.

:::panel
Straight line source: V = V_{oc} − (V_{oc}/I_{sc}) I
Heat input per length: H = ηVI/v
Welding speed: v = η_{m}ηVI/(u A_{w}), u = energy to melt 1 mm^{3} (about 10 J/mm^{3} for steel)
Duty cycle: D_{1}I_{1}^{2} = D_{2}I_{2}^{2}
:::

**Duty cycle** is the part of a 10-minute period in which the source can work with a given current without becoming too hot.

:::note Example 3 (operating point)
A source has V_{oc} = 80 V and I_{sc} = 400 A. The arc voltage is V = 20 + 4L (L in mm). Find current and power for L = 4 mm, and the current for L = 5 mm.
Source: V = 80 − 0.2I. For L = 4: V = 36 V, I = (80 − 36)/0.2 = **220 A**, P = 36 × 220 = **7.92 kW**.
For L = 5: V = 40 V, I = **200 A**. The current changes by only 9 %.
:::

:::note Example 4 (heat input and speed)
V = 25 V, I = 180 A, arc efficiency 0.8. a) Find the heat input for v = 3 mm/s. b) Find the speed for a weld of 25 mm^{2} with u = 10 J/mm^{3} and melting efficiency 0.4.
a) H = 0.8 × 25 × 180/3 = **1200 J/mm** = 1.2 kJ/mm.
b) v = 0.4 × 0.8 × 4500/(10 × 25) = **5.76 mm/s**.
:::

:::note Example 5 (duty cycle)
A source is made for 300 A at 60 % duty cycle. Find the current for 100 % and the duty cycle for 350 A.
I = 300√(60/100) = **232 A**. D = 60 × (300/350)^{2} = **44 %**.
:::

# 4.4 Manual Metal Arc Welding (MMAW)

It is also called **shielded metal arc welding** or stick welding.

:::fig Manual metal arc welding
type: draw
size: 460 132.4
poly 40 7 400 7 400 27 40 27 thin fill=blue
poly 40 27 228 27 222 37 40 35 thin fill=pink
poly 40 35 222 37 214 43 40 42 thin fill=green
poly 206 27 262 27 254 18 236 15 214 18 thin fill=pink
poly 240.2 40.1 235.6 42 263 109.6 267.6 107.8 thin fill=cream
poly 249.5 36.3 254.1 34.5 281.5 102.2 276.9 104 thin fill=cream
poly 251.8 41.9 242.5 45.7 273.6 122.6 282.9 118.9 thin fill=grey
poly 230 27 258 27 250.8 42.3 243.4 45.3 thin fill=cream
pline 246.7 42.9 243.0 36 247.0 32 243.0 27 red
pline 237.8 42.1 265.0 33 270.0 28 cons
pline 252.7 36.1 225.0 33 218.0 28 cons
arrow 330 99 370 99 red
text 350 105.4 "direction" center size=6.8
line 276 115.2 308 123 thin
dot 276.0 115.2
text 311 120.4 "core wire" left size=6.8
line 272.1 84.4 340 81 thin
dot 272.1 84.4
text 343 78.4 "coating" left size=6.8
line 268 32 340 59 thin
dot 268.0 32
text 343 56.4 "shielding gas" left size=6.8
line 252 21 340 43 thin
dot 252.0 21
text 343 40.4 "molten pool" left size=6.8
line 100 38 90 61 thin
dot 100.0 38
text 90 63.4 "slag" center size=6.8
line 150 31 160 61 thin
dot 150.0 31
text 160 63.4 "weld metal" center size=6.8
text 380 14.4 "work" center size=7.2
:::

**Operating principle.** An arc burns between a **coated consumable electrode** and the work. The core wire melts and is the filler. The coating burns and makes a gas shield and a layer of **slag**.

**Equipment:** AC transformer or DC rectifier (constant current), electrode holder, cables, earth clamp, coated electrodes, chipping hammer, wire brush, helmet with dark glass, gloves, apron.

**Steps:** clean the edges → clamp → connect the earth → strike the arc (scratch or tap) → keep a short arc and move with constant speed → chip off the slag and brush.

## 4.4.1 Electrode coating

**Functions:** shielding gas (cellulose), slag that protects and cools slowly, stable arc (potassium salts), deoxidizing (ferro-manganese, ferro-silicon), alloying elements, iron powder for a higher rate.

| Coating | Properties |
|---|---|
| **Cellulosic** | Much gas, deep penetration, pipes |
| **Rutile** (TiO_{2}) | Easy arc, smooth weld, general work |
| **Basic (low hydrogen)** | Tough weld, for thick and high-strength steel; must be dried in an oven |
| **Acidic** (iron oxide) | Smooth bead, flat position |

**Code (AWS), example E 6013:** E = electrode; 60 = tensile strength 60 000 psi (about 414 MPa); 1 = all positions; 13 = coating and current.

| Merits | Limits |
|---|---|
| Simple, cheap, portable | Slow, electrode must be changed often |
| All positions, also outdoors | Slag must be removed |
| Many metals, 3 mm and thicker | Quality depends on the welder |

**Applications:** buildings, bridges, ships, pipelines, tanks, repair work.

# 4.5 Gas Tungsten Arc Welding (GTAW, TIG)

:::fig Gas tungsten arc welding
type: draw
size: 460 165
poly 40.0 19.6 410.0 19.6 410.0 37.6 40.0 37.6 thin fill=blue
poly 40.0 37.6 196.0 37.6 190.0 43.6 40.0 42.6 thin fill=pink
poly 186.0 37.6 240.0 37.6 230.0 29.6 198.0 29.6 thin fill=pink
poly 192.0 67.6 202.0 67.6 202.0 117.6 192.0 117.6 thin fill=cream
poly 236.0 67.6 226.0 67.6 226.0 117.6 236.0 117.6 thin fill=cream
poly 190.0 117.6 238.0 117.6 238.0 145.6 190.0 145.6 thin fill=grey
poly 211.0 145.6 217.0 145.6 217.0 61.6 214.0 53.6 211.0 61.6 thin fill=lav
poly 214.0 53.6 199.0 37.6 229.0 37.6 thin fill=cream
pline 214.0 52.6 212.0 47.6 216.0 43.6 213.0 38.6 red
arrow 221.5 111.6 221.5 71.6 blue
arrow 226.0 63.6 238.0 45.6 blue
arrow 206.5 111.6 206.5 71.6 blue
arrow 202.0 63.6 190.0 45.6 blue
line 230.0 39.6 300.0 79.6 thick
pline 190.0 133.6 130.0 133.6 navy
arrow 130.0 133.6 150.0 133.6 navy
text 126.0 131 "gas and current" right size=6.8
line 214.0 135.6 320.0 143.6 thin
dot 214.0 135.6
text 323.0 141 "tungsten electrode" left size=6.8
line 232.0 95.6 320.0 117.6 thin
dot 232.0 95.6
text 323.0 115 "ceramic nozzle" left size=6.8
line 221.5 85.6 320.0 97.6 thin
dot 221.5 85.6
text 323.0 95 "argon" left size=6.8
line 284.0 70.6 320.0 75.6 thin
dot 284.0 70.6
text 323.0 73 "filler rod" left size=6.8
line 222.0 42.6 320.0 53.6 thin
dot 222.0 42.6
text 323.0 51 "arc" left size=6.8
line 222.0 33.6 320.0 9.6 thin
dot 222.0 33.6
text 323.0 7 "molten pool" left size=6.8
line 90.0 40.1 90.0 63.6 thin
dot 90.0 40.1
text 90.0 66 "weld" center size=6.8
text 60.0 25 "work" center size=7.2
arrow 244.0 155.6 284.0 155.6 red
text 288.0 153 "direction" left size=6.8
:::

**Operating principle.** The arc burns between a **non-consumable tungsten electrode** and the work. An inert gas (**argon, helium**) protects the electrode, the arc and the melt. A filler rod is added by hand if it is necessary.

**Equipment:** constant current source with high-frequency unit (starts the arc without touching), torch with ceramic nozzle and collet, tungsten electrode (pure, thoriated or zirconiated), gas cylinder with regulator and flow meter, water cooling for high currents, foot control.

**Current:** DCEN for steel, stainless steel, copper and titanium. **AC** for aluminium and magnesium: the half cycle with positive electrode breaks the oxide film, the other half cycle melts the metal.

| Merits | Limits |
|---|---|
| Very clean weld, no slag, no spatter | Slow, low deposition rate |
| Nearly all metals, very thin sheets (0.5 mm) | Expensive gas and equipment |
| Exact control of the heat | Skilled welder; wind disturbs the gas |
| All positions, with or without filler | Tungsten inclusions if the electrode touches the melt |

**Applications:** aircraft and space parts, stainless steel pipes for food and nuclear plants, root pass of pipes, aluminium and titanium parts.

# 4.6 Gas Metal Arc Welding (GMAW, MIG/MAG)

:::fig Gas metal arc welding
type: draw
size: 460 181
poly 40.0 19.6 410.0 19.6 410.0 37.6 40.0 37.6 thin fill=blue
poly 40.0 37.6 204.0 37.6 196.0 45.6 40.0 44.6 thin fill=pink
poly 190.0 37.6 244.0 37.6 234.0 29.6 202.0 29.6 thin fill=pink
poly 194.0 63.6 202.0 63.6 202.0 117.6 194.0 117.6 thin fill=cream
poly 238.0 63.6 230.0 63.6 230.0 117.6 238.0 117.6 thin fill=cream
poly 209.0 79.6 214.0 79.6 214.0 117.6 209.0 117.6 thin fill=grey
poly 218.0 79.6 223.0 79.6 223.0 117.6 218.0 117.6 thin fill=grey
poly 192.0 117.6 240.0 117.6 240.0 135.6 192.0 135.6 thin fill=grey
poly 214.0 51.6 218.0 51.6 218.0 155.6 214.0 155.6 thin fill=lav
poly 214.0 51.6 218.0 51.6 230.0 37.6 202.0 37.6 thin fill=cream
pline 216.0 51.6 214.0 46.6 218.0 43.6 215.0 38.6 red
arrow 226.5 111.6 226.5 67.6 blue
circle 224.4 145.6 6.0 thin fill=grey
arrow 205.5 111.6 205.5 67.6 blue
circle 207.6 145.6 6.0 thin fill=grey
circle 140.0 155.6 16.0 thin fill=cream
circle 140.0 155.6 4.0 thin fill=white
pline 140.0 171.6 196.0 169.6 213.0 163.6 216.0 155.6 navy
line 140.0 163.6 84.0 171.6 thin
dot 140.0 163.6
text 81.0 169 "wire spool" right size=6.8
line 228.0 147.6 320.0 155.6 thin
dot 228.0 147.6
text 323.0 153 "drive rolls" left size=6.8
line 221.0 101.6 320.0 131.6 thin
dot 221.0 101.6
text 323.0 129 "contact tube" left size=6.8
line 234.0 85.6 320.0 109.6 thin
dot 234.0 85.6
text 323.0 107 "nozzle" left size=6.8
line 226.5 77.6 320.0 89.6 thin
dot 226.5 77.6
text 323.0 87 "shielding gas" left size=6.8
line 217.0 57.6 320.0 69.6 thin
dot 217.0 57.6
text 323.0 67 "wire = electrode and filler" left size=6.8
line 223.0 42.6 320.0 49.6 thin
dot 223.0 42.6
text 323.0 47 "arc" left size=6.8
line 224.0 33.6 320.0 9.6 thin
dot 224.0 33.6
text 323.0 7 "molten pool" left size=6.8
line 90.0 41.1 90.0 63.6 thin
dot 90.0 41.1
text 90.0 66 "weld" center size=6.8
text 60.0 25 "work" center size=7.2
:::

**Operating principle.** The arc burns between a **continuous bare wire** and the work. The wire is fed by a motor and is electrode and filler at the same time. A gas protects the weld. **MIG:** inert gas (argon, helium). **MAG:** active gas (CO_{2} or argon + CO_{2}).

**Equipment:** constant voltage DC source (DCEP), wire feeder with drive rolls and spool, welding gun with contact tube and nozzle, gas cylinder with regulator, control unit.

## 4.6.1 Metal transfer

:::fig Metal transfer in GMAW
type: draw
size: 460 99.6
poly 30 21.6 130 21.6 130 33.6 30 33.6 thin fill=blue
poly 58 33.6 102 33.6 92 26.6 68 26.6 thin fill=pink
text 80 7 "short circuit" center bold size=7
poly 75 47.6 85 47.6 85 93.6 75 93.6 thin fill=lav
poly 75 47.6 85 47.6 84 40.6 91 33.6 69 33.6 76 40.6 thin fill=pink
poly 180 21.6 280 21.6 280 33.6 180 33.6 thin fill=blue
poly 208 33.6 252 33.6 242 26.6 218 26.6 thin fill=pink
text 230 7 "globular" center bold size=7
poly 225 65.6 235 65.6 235 93.6 225 93.6 thin fill=lav
circle 230.0 58.6 8.5 thin fill=pink
pline 224.0 52.6 214.0 34.6 red
pline 236.0 52.6 246.0 34.6 red
poly 330 21.6 430 21.6 430 33.6 330 33.6 thin fill=blue
poly 358 33.6 402 33.6 392 26.6 368 26.6 thin fill=pink
text 380 7 "spray" center bold size=7
poly 375 93.6 385 93.6 385 71.6 380 59.6 375 71.6 thin fill=lav
pline 376.0 67.6 360.0 34.6 red
pline 384.0 67.6 400.0 34.6 red
circle 380.0 54.6 1.6 thin fill=pink
circle 378.0 48.6 1.6 thin fill=pink
circle 383.0 44.6 1.6 thin fill=pink
circle 375.0 40.6 1.6 thin fill=pink
circle 381.0 38.6 1.6 thin fill=pink
circle 386.0 37.6 1.6 thin fill=pink
:::

| Transfer | Condition | Properties | Use |
|---|---|---|---|
| **Short circuit** | Low current and voltage | The wire touches the melt 20 to 200 times per second; little heat | Thin sheets, all positions |
| **Globular** | Medium current, CO_{2} | Drops larger than the wire, spatter | Flat position, steel |
| **Spray** | High current, argon | Fine drops, stable arc, deep penetration | Thick plates, flat position |
| **Pulsed** | Current pulses | One drop per pulse, less heat | Aluminium, all positions |

| Merits | Limits |
|---|---|
| Continuous, fast, high deposition rate | Expensive equipment, less portable |
| No slag, easy to automate (robots) | Wind disturbs the gas |
| All common metals, thin and thick | Gun must reach near the joint |

**Applications:** car bodies, steel structures, ship building, aluminium tanks, robot welding.

:::note Example 6 (deposition rate)
A steel wire of 1.2 mm diameter is fed with 6 m/min. Density 7.85 g/cm^{3}. Find the deposition rate and the welding speed for a weld area of 20 mm^{2}.
Volume = (π/4) × 1.2^{2} × 6000 = 6786 mm^{3}/min. Mass = 6.786 × 7.85 = 53.3 g/min = **3.2 kg/h**.
Speed = 6786/20 = **339 mm/min**.
:::

# 4.7 Submerged Arc Welding (SAW)

:::fig Submerged arc welding
type: draw
size: 460 155.4
poly 40.0 7 420.0 7 420.0 29 40.0 29 thin fill=blue
poly 40.0 29 196.0 29 190.0 38 40.0 37 thin fill=pink
poly 40.0 37 190.0 38 182.0 44 40.0 43 thin fill=lav
poly 184.0 29 246.0 29 236.0 17 196.0 17 thin fill=pink
poly 150.0 43 182.0 44 190.0 38 200.0 29 330.0 29 312.0 55 166.0 55 thin fill=cream
poly 190.0 38 204.0 47 226.0 47 240.0 29 196.0 29 thin fill=white
poly 213.5 39 218.5 39 218.5 133 213.5 133 thin fill=lav
poly 207.0 71 213.0 71 213.0 105 207.0 105 thin fill=grey
poly 219.0 71 225.0 71 225.0 105 219.0 105 thin fill=grey
pline 216.0 39 213.0 35 218.0 32 215.0 28 red
circle 224.8 119 6.0 thin fill=grey
circle 207.2 119 6.0 thin fill=grey
poly 284.0 125 334.0 125 318.0 101 300.0 101 thin fill=green
poly 304.0 101 314.0 101 300.0 57 290.0 57 thin fill=green
arrow 246.0 139 282.0 139 red
line 215.0 127 150.0 133 thin
dot 215.0 127
text 147.0 130.4 "bare wire" right size=6.8
line 210.0 93 150.0 103 thin
dot 210.0 93
text 147.0 100.4 "contact tube" right size=6.8
text 264.0 143.4 "direction" center size=6.8
line 318.0 117 350.0 125 thin
dot 318.0 117
text 353.0 122.4 "flux hopper" left size=6.8
line 296.0 45 350.0 85 thin
dot 296.0 45
text 353.0 82.4 "granular flux" left size=6.8
line 227.0 39 350.0 65 thin
dot 227.0 39
text 353.0 62.4 "arc in a gas space" left size=6.8
line 224.0 23 350.0 47 thin
dot 224.0 23
text 353.0 44.4 "molten pool" left size=6.8
line 90.0 40 96.0 65 thin
dot 90.0 40
text 96.0 67.4 "slag" center size=6.8
line 140.0 33 146.0 65 thin
dot 140.0 33
text 146.0 67.4 "weld metal" center size=6.8
text 390.0 15.4 "work" center size=7.2
:::

**Operating principle.** The arc burns between a **bare wire** and the work **under a layer of granular flux**. The arc is not visible. A part of the flux melts and becomes slag. It protects the melt, keeps the heat and cleans the metal. The rest is sucked up and used again.

**Equipment:** source up to 2000 A (constant voltage, AC or DC), wire feeder, welding head, flux hopper with tube, travelling carriage on rails, flux recovery unit.

**Flux:** lime, silica, manganese oxide, calcium fluoride; fused or bonded grains.

| Merits | Limits |
|---|---|
| Very high deposition rate, deep penetration | Only flat and horizontal position |
| No light, no spatter, little smoke | The joint cannot be seen |
| Smooth weld of high quality | Slag removal, flux must be dry |
| Easy to automate, efficiency 90 to 99 % | Only thick plates (above 5 mm), long straight or round seams |

**Applications:** pressure vessels, boilers, ship plates, large pipes, girders, hard facing.

:::note Example 7 (time for a long seam)
A seam of 3 m is welded by SAW with 500 mm/min. By hand (MMAW) the speed is 100 mm/min and the arc burns only 40 % of the time. Compare the times.
SAW: 3000/500 = **6 min**. MMAW: 3000/100 = 30 min of arc time, total 30/0.4 = **75 min**.
:::

# 4.8 Comparison of the Processes

| Point | Gas | MMAW | GTAW | GMAW | SAW |
|---|---|---|---|---|---|
| Heat | Flame | Arc | Arc | Arc | Arc under flux |
| Electrode | None | Coated, melts | Tungsten, does not melt | Bare wire, melts | Bare wire, melts |
| Protection | Flame gases | Gas + slag | Inert gas | Inert or active gas | Flux |
| Source | None | Constant current | Constant current | Constant voltage | Mostly constant voltage |
| Efficiency of heat | about 0.3 | 0.7 to 0.85 | 0.6 to 0.8 | 0.75 to 0.9 | 0.9 to 0.99 |
| Rate | Low | Low | Low | High | Very high |
| Thickness | 0.5 to 6 mm | above 3 mm | 0.5 to 6 mm | above 0.8 mm | above 5 mm |
| Positions | All | All | All | All | Flat, horizontal |
| Slag | No | Yes | No | No | Yes |

:::note Example 8 (choose a process)
Choose a process: a) stainless steel pipe of 1.5 mm wall for milk, b) longitudinal seam of a boiler shell of 25 mm, c) car body by robots, d) repair of a gate at a farm.
a) **GTAW**: clean, thin. b) **SAW**: thick, long and straight. c) **GMAW**: continuous wire, automatic. d) **MMAW**: portable, works outdoors.
:::

# 4.9 Practice (with answers)

:::panel
1. Which flame is used for brass? (**oxidizing**)
2. Which flame has a feather? (**carburizing**)
3. Find the rod diameter for leftward welding of a 4 mm sheet. (**3 mm**)
4. V_{oc} = 60 V, I_{sc} = 300 A, arc 24 V. Find the current. (**180 A**)
5. V = 30 V, I = 200 A, v = 5 mm/s, η = 0.75. Find the heat input. (**900 J/mm**)
6. 250 A at 60 % duty cycle. Find the current for 100 %. (**194 A**)
7. Which current is used for GTAW of aluminium? (**AC**)
8. Which source is used for GMAW? (**constant voltage**)
9. Which process has an invisible arc? (**SAW**)
10. What does 60 in E6013 mean? (**strength 60 000 psi**)
:::

# 4.10 Quick Revision

:::panel
**Flames:** neutral 1 : 1, carburizing (feather), oxidizing (hissing).
**Leftward:** thin plates; **rightward:** thick plates.
**Arc:** two thirds of the heat at the anode. DCEN deep, DCEP cleans.
**Constant current:** MMAW, GTAW. **Constant voltage:** GMAW, SAW.
**H = ηVI/v**, D_{1}I_{1}^{2} = D_{2}I_{2}^{2}.
**MMAW:** coated stick, slag. **GTAW:** tungsten + argon. **GMAW:** continuous wire + gas. **SAW:** wire under flux.
**Transfer:** short circuit, globular, spray, pulsed.
:::

# 4.11 Important Exam Questions

:::panel
1. Define welding. Classify welding processes. Sketch the types of joints.
2. Explain the oxy-acetylene equipment with a sketch.
3. Explain the three types of flames with sketches and uses.
4. Compare leftward and rightward welding with sketches.
5. Explain polarity, arc blow and duty cycle.
6. Explain constant current and constant voltage sources. Find the operating point.
7. Explain MMAW with a sketch. What are the functions of the electrode coating?
8. Explain GTAW with a sketch, merits, limits and applications.
9. Explain GMAW with a sketch. Explain the types of metal transfer.
10. Explain SAW with a sketch, merits, limits and applications.
11. Compare MMAW, GTAW, GMAW and SAW.
12. Find the heat input and the welding speed for given data.
:::

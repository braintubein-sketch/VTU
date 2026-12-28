---
code: BME302
subject: Manufacturing Process
scheme: VTU 2022 Scheme
module: 2
title: Melting Furnaces, Metal Mould Casting and Defects
syllabus: Melting furnaces: classification, gas fired pit furnace, resistance furnace, coreless induction furnace, electric arc furnace, construction and working principle of the cupola furnace. Casting using metal moulds: gravity die casting, pressure die casting, centrifugal casting, squeeze casting, slush casting, thixocasting and continuous casting. Casting defects, their causes and remedies.
---

# 2.1 Melting Furnaces

A **melting furnace** changes solid metal into liquid metal with the right **temperature** and **composition**.

**Classification**

| Basis | Types |
|---|---|
| **Source of heat** | Fuel: coke, oil, gas. Electric: resistance, induction, arc |
| **Contact of metal and fuel** | Direct contact (cupola), no contact (crucible, induction) |
| **Metal** | Cast iron: cupola, induction. Steel: arc, induction. Non-ferrous: crucible, resistance |
| **Operation** | Batch (pit, arc, induction), continuous (cupola) |

**Selection of a furnace:** kind of metal, melting temperature, quantity and melting rate, purity and control of the composition, cost of the furnace and of the energy, pollution.

:::note Example 1 (energy for melting)
500 kg of aluminium are melted from 30 °C and heated to 720 °C. Specific heat: solid 1.0, liquid 1.1 kJ/kg K; latent heat 390 kJ/kg; melting point 660 °C. The furnace has an efficiency of 60 %. Find the energy.
Per kg: 1.0 × 630 + 390 + 1.1 × 60 = 1086 kJ. For 500 kg: 543 MJ = 543/3.6 = 150.8 kWh.
Energy supplied = 150.8/0.6 = **251 kWh**.
:::

## 2.1.1 Gas fired pit furnace

:::fig Gas fired pit furnace
type: draw
size: 460 130.4
line 80 105 150 105 thick
line 290 105 360 105 thick
poly 150 7 290 7 290 105 150 105 thin fill=cream
poly 172 21 268 21 268 105 172 105 thin fill=white
poly 206 21 234 21 234 33 206 33 thin fill=cream
poly 201.3 33 238.7 33 246 85 241 85 233.7 38 206.3 38 199 85 194 85 thin fill=grey
poly 206.3 38 233.7 38 239.2 73.2 200.8 73.2 thin fill=pink
poly 160 105 210 105 210 113 160 113 thin fill=cream
poly 230 105 280 105 280 113 230 113 thin fill=cream
arrow 220 97 220 121 red
poly 84 25 172 25 172 35 84 35 thin fill=grey
arrow 60 30 84 30 navy
poly 174 24 177.6 33 178.8 30.3 180 42 182.1 31.2 183.3 34.8 186 24 thin fill=pink
poly 252 23 255.6 33 256.8 30 258 43 260.1 31 261.3 35 264 23 thin fill=pink
poly 176 51 179 59 180 56.6 181 67 182.8 57.4 183.8 60.6 186 51 thin fill=pink
poly 254 53 257 61 258 58.6 259 69 260.8 59.4 261.8 62.6 264 53 thin fill=pink
text 56 27.4 "gas + air" right size=6.8
line 128 30 110 49 thin
dot 128.0 30
text 110 51.4 "burner" center size=6.8
line 240 79 330 85 thin
dot 240.0 79
text 333 82.4 "crucible" left size=6.8
line 220 53 330 63 thin
dot 220.0 53
text 333 60.4 "metal" left size=6.8
line 280 43 330 41 thin
dot 280.0 43
text 333 38.4 "refractory lining" left size=6.8
line 260 109 330 113 thin
dot 260.0 109
text 333 110.4 "cover" left size=6.8
line 230 26 330 17 thin
dot 230.0 26
text 333 14.4 "support block" left size=6.8
text 100 109.4 "floor" center size=6.8
text 228 118.4 "gases" left size=6.6
:::

**Construction.** A cylindrical steel shell with a lining of refractory bricks stands in a **pit** below the floor. A **crucible** of graphite or silicon carbide stands on a support block. A burner for gas (or oil) enters near the bottom, tangential to the wall. A cover with an opening closes the top.

**Working.** The mixture of gas and air burns in the space between the crucible and the lining. The flame goes round the crucible and heats it from all sides. The waste gases leave through the opening in the cover. The metal does not touch the flame. When the metal is ready, the crucible is lifted out with tongs and used as a ladle.

**Advantages:** cheap, simple, different alloys one after another, small quantities. **Limits:** low efficiency, small capacity (30 to 150 kg), crucible has a short life, hot work. **Use:** brass, bronze, aluminium, small amounts of cast iron.

## 2.1.2 Resistance furnace

:::fig Electric resistance furnace
type: draw
size: 460 130
poly 144 7 296 7 296 99 144 99 thin fill=grey
poly 154 15 286 15 286 99 154 99 thin fill=cream
poly 176 25 264 25 264 99 176 99 thin fill=white
poly 199.8 29 240.2 29 248 91 243 91 235.2 34 204.8 34 197 91 192 91 thin fill=grey
poly 204.8 34 235.2 34 241 76.8 199 76.8 thin fill=pink
circle 171.0 33 3.4 thin fill=pink
circle 269.0 33 3.4 thin fill=pink
circle 171.0 43 3.4 thin fill=pink
circle 269.0 43 3.4 thin fill=pink
circle 171.0 53 3.4 thin fill=pink
circle 269.0 53 3.4 thin fill=pink
circle 171.0 63 3.4 thin fill=pink
circle 269.0 63 3.4 thin fill=pink
circle 171.0 73 3.4 thin fill=pink
circle 269.0 73 3.4 thin fill=pink
circle 171.0 83 3.4 thin fill=pink
circle 269.0 83 3.4 thin fill=pink
poly 160 99 280 99 280 106 160 106 thin fill=grey
line 232 55 232 119 thick
circle 232.0 121 3.0 thin fill=white
line 269 63 330 67 thin
dot 269.0 63
text 333 64.4 "heating element" left size=6.8
line 240 79 330 85 thin
dot 240.0 79
text 333 82.4 "crucible" left size=6.8
line 212 51 110 55 thin
dot 212.0 51
text 107 52.4 "metal" right size=6.8
line 160 35 110 31 thin
dot 160.0 35
text 107 28.4 "insulating bricks" right size=6.8
line 180 103 110 107 thin
dot 180.0 103
text 107 104.4 "cover" right size=6.8
line 232 113 330 115 thin
dot 232.0 113
text 333 112.4 "thermocouple" left size=6.8
line 292 25 330 29 thin
dot 292.0 25
text 333 26.4 "steel case" left size=6.8
:::

**Principle.** Current flows through **heating elements** (nickel-chromium wire up to about 1100 °C, silicon carbide rods up to about 1500 °C). The heat H = I^{2}Rt goes to the metal by radiation and convection.

**Construction.** A crucible (pot) stands in a chamber with insulating bricks. The elements are in grooves of the wall. A thermocouple and a controller keep the temperature constant.

**Advantages:** clean, silent, exact temperature, no combustion gases, little metal loss. **Limits:** slow melting, limited temperature, high cost of energy. **Use:** aluminium, zinc, magnesium; holding furnaces for die casting; heat treatment.

## 2.1.3 Coreless induction furnace

:::fig Coreless induction furnace
type: draw
size: 460 107
poly 150 7 270 7 270 19 150 19 thin fill=cream
poly 164 19 256 19 256 101 244 101 240 31 180 31 176 101 164 101 thin fill=cream
poly 180 31 240 31 243 85 228 92 210 94 192 92 177 85 thin fill=pink
circle 157.0 27 4.0 thin fill=blue
circle 157.0 27 2.0 thin fill=white
circle 263.0 27 4.0 thin fill=blue
circle 263.0 27 2.0 thin fill=white
circle 157.0 36 4.0 thin fill=blue
circle 157.0 36 2.0 thin fill=white
circle 263.0 36 4.0 thin fill=blue
circle 263.0 36 2.0 thin fill=white
circle 157.0 45 4.0 thin fill=blue
circle 157.0 45 2.0 thin fill=white
circle 263.0 45 4.0 thin fill=blue
circle 263.0 45 2.0 thin fill=white
circle 157.0 54 4.0 thin fill=blue
circle 157.0 54 2.0 thin fill=white
circle 263.0 54 4.0 thin fill=blue
circle 263.0 54 2.0 thin fill=white
circle 157.0 63 4.0 thin fill=blue
circle 157.0 63 2.0 thin fill=white
circle 263.0 63 4.0 thin fill=blue
circle 263.0 63 2.0 thin fill=white
circle 157.0 72 4.0 thin fill=blue
circle 157.0 72 2.0 thin fill=white
circle 263.0 72 4.0 thin fill=blue
circle 263.0 72 2.0 thin fill=white
circle 157.0 81 4.0 thin fill=blue
circle 157.0 81 2.0 thin fill=white
circle 263.0 81 4.0 thin fill=blue
circle 263.0 81 2.0 thin fill=white
circle 157.0 90 4.0 thin fill=blue
circle 157.0 90 2.0 thin fill=white
circle 263.0 90 4.0 thin fill=blue
circle 263.0 90 2.0 thin fill=white
pline 234.0 73 233.5 76.1 231.9 78.8 229.5 80.8 226.6 81.9 223.4 81.9 220.5 80.8 218.1 78.8 216.5 76.1 216.0 73 216.5 69.9 218.1 67.2 220.5 65.2 223.4 64.1 226.6 64.1 red
pline 234.0 47 233.5 50.1 231.9 52.8 229.5 54.8 226.6 55.9 223.4 55.9 220.5 54.8 218.1 52.8 216.5 50.1 216.0 47 216.5 43.9 218.1 41.2 220.5 39.2 223.4 38.1 226.6 38.1 red
pline 186.0 73 186.5 76.1 188.1 78.8 190.5 80.8 193.4 81.9 196.6 81.9 199.5 80.8 201.9 78.8 203.5 76.1 204.0 73 203.5 69.9 201.9 67.2 199.5 65.2 196.6 64.1 193.4 64.1 red
pline 186.0 47 186.5 50.1 188.1 52.8 190.5 54.8 193.4 55.9 196.6 55.9 199.5 54.8 201.9 52.8 203.5 50.1 204.0 47 203.5 43.9 201.9 41.2 199.5 39.2 196.6 38.1 193.4 38.1 red
line 263 63 320 67 thin
dot 263.0 63
text 323 64.4 "copper coil, water-cooled" left size=6.8
line 250 93 320 95 thin
dot 250.0 93
text 323 92.4 "crucible (refractory)" left size=6.8
line 188 37 110 33 thin
dot 188.0 37
text 107 30.4 "liquid metal" right size=6.8
line 201 73 110 77 thin
dot 201.0 73
text 107 74.4 "stirring" right size=6.8
line 240 13 320 19 thin
dot 240.0 13
text 323 16.4 "base" left size=6.8
:::

**Principle.** A high-frequency alternating current (500 to 10 000 Hz; also 50 Hz for large furnaces) flows in a coil round the crucible. It produces a changing magnetic field. This field induces strong **eddy currents** in the metal. The metal is heated by its own resistance. The furnace is like a transformer: the coil is the primary, the metal the secondary winding with one turn.

**Construction.** Crucible of rammed refractory material, **water-cooled copper tube** as a coil, steel frame, tilting device, power supply with capacitors. There is no iron core inside the coil, so the name is *coreless*.

**Working.** The charge is put into the crucible. The current is switched on, and the outer layer of the charge is heated first (skin effect). The liquid metal is **stirred** by the magnetic forces, so the composition is even. Additions are made at the end. The furnace is tilted for pouring.

**Advantages:** quick melting, no contamination, automatic stirring, good control, vacuum melting is possible. **Limits:** high first cost, clean and known charge is needed, little refining. **Use:** alloy steels, high-quality iron, non-ferrous alloys.

## 2.1.4 Electric arc furnace

:::fig Electric arc furnaces
type: draw
size: 460 149.6
poly 76.0 71.6 77.4 62.5 81.5 53.7 88.2 45.7 97.2 38.9 108.0 33.5 120.2 29.8 133.3 27.8 146.7 27.8 159.8 29.8 172.0 33.5 182.8 38.9 191.8 45.7 198.5 53.7 202.6 62.5 204.0 71.6 204.0 97.6 192.0 97.6 192.0 71.6 190.9 64.9 187.5 58.6 182.1 52.8 174.8 47.8 166.0 43.9 156.1 41.2 145.4 39.8 134.6 39.8 123.9 41.2 114.0 43.9 105.2 47.8 97.9 52.8 92.5 58.6 89.1 64.9 88.0 71.6 88.0 97.6 76.0 97.6 thin fill=cream
poly 89.1 64.9 92.5 58.6 97.9 52.8 105.2 47.8 114.0 43.9 123.9 41.2 134.6 39.8 145.4 39.8 156.1 41.2 166.0 43.9 174.8 47.8 182.1 52.8 187.5 58.6 190.9 64.9 thin fill=pink
poly 206.0 97.6 204.6 101.3 200.3 104.9 193.4 108.2 184.2 111 173.0 113.2 160.4 114.7 146.9 115.5 133.1 115.5 119.6 114.7 107.0 113.2 95.8 111 86.6 108.2 79.7 104.9 75.4 101.3 74.0 97.6 thin fill=grey
poly 112.0 73.6 120.0 73.6 120.0 143.6 112.0 143.6 thin fill=lav
pline 114.0 72.6 118.0 70.6 115.0 68.6 117.0 65.6 red
poly 136.0 73.6 144.0 73.6 144.0 143.6 136.0 143.6 thin fill=lav
pline 138.0 72.6 142.0 70.6 139.0 68.6 141.0 65.6 red
poly 160.0 73.6 168.0 73.6 168.0 143.6 160.0 143.6 thin fill=lav
pline 162.0 72.6 166.0 70.6 163.0 68.6 165.0 65.6 red
poly 76.0 81.6 56.0 89.6 56.0 83.6 76.0 73.6 thin fill=cream
poly 198.0 79.6 208.0 79.6 208.0 95.6 198.0 95.6 thin fill=grey
line 164.0 135.6 218.0 139.6 thin
dot 164.0 135.6
text 221.0 137 "electrodes (3)" left size=6.8
line 202.0 87.6 218.0 105.6 thin
dot 202.0 87.6
text 221.0 103 "charging door" left size=6.8
line 160.0 55.6 218.0 73.6 thin
dot 160.0 55.6
text 221.0 71 "liquid steel" left size=6.8
line 186.0 35.6 218.0 43.6 thin
dot 186.0 35.6
text 221.0 41 "lining" left size=6.8
line 62.0 85.6 46.0 109.6 thin
dot 62.0 85.6
text 46.0 112 "spout" center size=6.8
text 140.0 7 "direct arc" center bold size=7
circle 364.0 75.6 36.0 thin fill=cream
circle 364.0 75.6 28.0 thin fill=white
poly 337.7 66 339.8 61.6 342.6 57.6 346.0 54.2 350.0 51.4 354.4 49.3 359.1 48 364.0 47.6 368.9 48 373.6 49.3 378.0 51.4 382.0 54.2 385.4 57.6 388.2 61.6 390.3 66 thin fill=pink
poly 308.0 79.6 359.0 79.6 359.0 85.6 308.0 85.6 thin fill=lav
poly 369.0 79.6 420.0 79.6 420.0 85.6 369.0 85.6 thin fill=lav
pline 359.0 82.6 362.0 85.6 365.0 79.6 369.0 82.6 red
poly 342.0 29.6 352.0 29.6 352.0 39.6 342.0 39.6 thin fill=grey
poly 376.0 29.6 386.0 29.6 386.0 39.6 376.0 39.6 thin fill=grey
line 318.0 82.6 318.0 117.6 thin
dot 318.0 82.6
text 318.0 120 "electrode" center size=6.8
text 364.0 57 "metal" center size=6.6
pline 386.0 113.7 383.1 115.2 380.1 116.6 377.0 117.6 373.8 118.5 370.6 119.1 367.3 119.5 364.0 119.6 360.7 119.5 357.4 119.1 354.2 118.5 351.0 117.6 347.9 116.6 344.9 115.2 342.0 113.7 red
text 364.0 7 "indirect arc" center bold size=7
:::

**Principle.** An electric **arc** between graphite electrodes and the metal gives a temperature of about 3500 °C.

- **Direct arc furnace:** three electrodes (three-phase supply). The arc burns between the electrodes and the charge; the current flows through the metal. Capacity 5 to 100 tonnes and more. Use: **steel**.
- **Indirect arc furnace:** the arc burns between two electrodes above the metal. The metal gets heat by radiation. The drum rocks to and fro. Use: copper alloys, cast iron, small quantities.

**Construction (direct arc).** Steel shell with a bowl-shaped hearth and refractory lining (acid: silica, basic: magnesite), removable roof with three holes for the electrodes, charging door, tapping spout, tilting device.

**Working.** The roof is swung aside and the scrap is charged. The electrodes are lowered and the arc is started. The scrap melts. Lime is added: a **slag** forms and removes phosphorus and sulphur in a basic furnace. Alloys are added. The furnace is tilted and the steel flows out.

**Advantages:** very high temperature, any kind of scrap, good control of the composition, refining is possible. **Limits:** great electric power, noise, wear of the electrodes.

# 2.2 Cupola Furnace

The **cupola** is a vertical shaft furnace for melting **cast iron**. Metal and fuel are in direct contact. It works continuously for several hours.

:::fig Cupola furnace with its zones
type: draw
size: 460 265
poly 158.0 41 262.0 41 262.0 233 158.0 233 thin fill=grey
poly 162.0 41 258.0 41 258.0 233 162.0 233 thin fill=cream
poly 178.0 41 242.0 41 242.0 233 178.0 233 thin fill=white
poly 178.0 45 242.0 45 242.0 51 178.0 57 thin fill=cream
poly 158.0 35 208.0 35 208.0 41 158.0 41 thin fill=grey
poly 212.0 35 262.0 35 262.0 41 212.0 41 thin fill=grey
poly 163.0 7 173.0 7 173.0 35 163.0 35 thin fill=grey
poly 247.0 7 257.0 7 257.0 35 247.0 35 thin fill=grey
poly 207.0 7 213.0 7 213.0 35 207.0 35 thin fill=blue
poly 178.0 57 242.0 51 242.0 65 178.0 65 thin fill=pink
poly 178.0 65 242.0 65 242.0 71 178.0 71 thin fill=green
poly 178.0 71 242.0 71 242.0 133 178.0 133 thin fill=lav
poly 178.0 133 242.0 133 242.0 146 178.0 146 thin fill=grey
poly 178.0 146 242.0 146 242.0 155 178.0 155 thin fill=lav
poly 178.0 155 242.0 155 242.0 159 178.0 159 thin fill=cream
poly 178.0 159 242.0 159 242.0 172 178.0 172 thin fill=grey
poly 178.0 172 242.0 172 242.0 181 178.0 181 thin fill=lav
poly 178.0 181 242.0 181 242.0 185 178.0 185 thin fill=cream
poly 178.0 185 242.0 185 242.0 197 178.0 197 thin fill=grey
poly 158.0 73 138.0 73 138.0 93 158.0 93 thin fill=blue
poly 178.0 79 156.0 80 156.0 86 178.0 87 thin fill=white
arrow 160.0 83 182.0 83 red
poly 262.0 73 282.0 73 282.0 93 262.0 93 thin fill=blue
poly 242.0 79 264.0 80 264.0 86 242.0 87 thin fill=white
arrow 260.0 83 238.0 83 red
poly 282.0 79 306.0 79 306.0 87 282.0 87 thin fill=blue
arrow 322.0 83 307.0 83 navy
poly 242.0 197 262.0 197 262.0 215 242.0 215 thin fill=white
poly 262.0 191 294.0 191 294.0 196 262.0 196 thin fill=grey
poly 158.0 233 262.0 233 244.0 247 176.0 247 thin fill=grey
arrow 200.0 237 200.0 259 red
arrow 220.0 237 220.0 259 red
poly 178.0 58 144.0 53 144.0 49 178.0 54 thin fill=white
poly 242.0 65 272.0 63 272.0 67 242.0 69 thin fill=green
line 278.0 193 320.0 217 thin
dot 278.0 193
text 323.0 214.4 "charging door, platform" left size=6.8
line 260.0 161 320.0 171 thin
dot 260.0 161
text 323.0 168.4 "shell and fire bricks" left size=6.8
line 240.0 227 320.0 239 thin
dot 240.0 227
text 323.0 236.4 "stack" left size=6.8
text 326.0 80.4 "air from blower" left size=6.8
line 270.0 91 320.0 105 thin
dot 270.0 91
text 323.0 102.4 "wind box" left size=6.8
line 268.0 65 320.0 59 thin
dot 268.0 65
text 323.0 56.4 "slag hole" left size=6.8
line 150.0 51 120.0 37 thin
dot 150.0 51
text 117.0 34.4 "tap hole" right size=6.8
line 230.0 48 320.0 37 thin
dot 230.0 48
text 323.0 34.4 "sand bed" left size=6.8
line 238.0 38 320.0 17 thin
dot 238.0 38
text 323.0 14.4 "bottom doors" left size=6.8
line 210.0 21 120.0 15 thin
dot 210.0 21
text 117.0 12.4 "prop" right size=6.8
line 138.0 51 150.0 51 thin
line 138.0 71 150.0 71 thin
line 144.0 51 144.0 71 thin
text 134.0 58.4 "well" right size=6.8
line 138.0 71 150.0 71 thin
line 138.0 103 150.0 103 thin
line 144.0 71 144.0 103 thin
text 134.0 84.4 "combustion zone" right size=6.8
line 138.0 103 150.0 103 thin
line 138.0 132 150.0 132 thin
line 144.0 103 144.0 132 thin
text 134.0 114.9 "reducing zone" right size=6.8
line 138.0 134 150.0 134 thin
line 138.0 146 150.0 146 thin
line 144.0 134 144.0 146 thin
text 134.0 137.4 "melting zone" right size=6.8
line 138.0 148 150.0 148 thin
line 138.0 197 150.0 197 thin
line 144.0 148 144.0 197 thin
text 134.0 169.9 "preheating zone" right size=6.8
line 138.0 199 150.0 199 thin
line 138.0 233 150.0 233 thin
line 144.0 199 144.0 233 thin
text 134.0 213.4 "stack zone" right size=6.8
text 210.0 98.4 "coke bed" center size=6.6
text 210.0 136.9 "iron" center size=6.2
text 210.0 147.9 "coke" center size=6.2
:::

## 2.2.1 Construction

- **Shell:** vertical cylinder of steel plate (6 to 10 mm), diameter 1 to 2 m, height about 4 to 5 times the diameter, lined with fire bricks.
- **Bottom doors:** two hinged doors with a prop; a rammed **sand bed** slopes towards the tap hole. After work the doors are opened and the rest falls out.
- **Tap hole** for the iron, **slag hole** a little higher at the back.
- **Wind box** round the shell and **tuyeres** (openings) for the air; a **blower** supplies the air.
- **Charging door** in the upper part with a platform.
- **Stack** with a **spark arrester** at the top.

## 2.2.2 Zones

| Zone | Position | What happens |
|---|---|---|
| **Well (crucible)** | From the sand bed to the tuyeres | Liquid iron collects under the slag |
| **Combustion (oxidizing)** | 15 to 30 cm above the tuyeres | C + O_{2} → CO_{2} + heat; Si and Mn are oxidized; 1550 to 1850 °C |
| **Reducing (protective)** | Above the combustion zone | CO_{2} + C → 2CO − heat; protects the iron against oxidation; about 1200 °C |
| **Melting** | First metal charge above the coke bed | Iron melts at about 1250 °C (up to 1600 °C) and falls through the coke; it takes up carbon: 3Fe + C → Fe_{3}C |
| **Preheating** | From the melting zone to the charging door | Charges are heated to about 1100 °C by the gases |
| **Stack** | Above the charging door | Gases (CO_{2}, CO, N_{2}) go to the chimney |

## 2.2.3 Operation

1. **Preparation:** slag and rests are removed, the lining is repaired, the bottom doors are closed, the sand bed is rammed.
2. **Lighting the coke bed:** firewood and coke are lit. The coke bed is filled up to about 1 m above the tuyeres.
3. **Charging:** layers of **flux** (limestone), **iron** (pig iron, scrap) and **coke** follow one after another up to the charging door. Usual ratio iron : coke = 8 : 1 to 12 : 1. Limestone is about 25 to 30 % of the coke.
4. **Soaking:** 30 to 45 minutes with natural draught, so that the charge is heated slowly.
5. **Air blast:** the blower is started; after 5 to 10 minutes the first liquid iron is seen.
6. **Slagging and tapping:** first the slag, then the iron is let out. The tap hole is closed with a clay plug (bott).
7. **Closing down:** no more charges, the air is stopped, the prop is removed and the bottom falls down.

**Advantages:** cheap to build and to run, simple, continuous, high melting rate. **Limits:** the iron takes up carbon and sulphur from the coke, the composition is difficult to control, air pollution.

:::note Example 2 (charge of a cupola)
A cupola melts 5 tonnes of iron per hour. The iron-coke ratio is 10 : 1 and the limestone is 25 % of the coke. The coke has 88 % carbon. 1 kg of carbon needs 11.5 kg of air for complete combustion. Find coke, limestone and air per hour.
Coke = 5000/10 = **500 kg**. Limestone = 0.25 × 500 = **125 kg**.
Carbon = 0.88 × 500 = 440 kg. Air = 440 × 11.5 = **5060 kg** per hour, about 4200 m^{3} at 1.2 kg/m^{3}.
:::

| Point | Cupola | Induction | Arc | Resistance | Pit |
|---|---|---|---|---|---|
| Heat | Coke | Eddy currents | Arc | Heating elements | Gas flame |
| Metal | Cast iron | Steel, iron, alloys | Steel | Al, Zn, Mg | Cu and Al alloys |
| Operation | Continuous | Batch | Batch | Batch, holding | Batch |
| Purity | Low | Very high | High | High | Medium |
| First cost | Low | High | High | Medium | Low |

# 2.3 Casting in Metal Moulds

A **metal mould (die)** is used many times. The metal cools quickly, so the grains are fine and the strength is good.

| Point | Sand mould | Metal mould |
|---|---|---|
| Life | One casting | Thousands of castings |
| Cooling | Slow, coarse grains | Fast, fine grains |
| Accuracy and surface | Low | High |
| Size | Very small to very large | Small to medium |
| Metals | All | Mostly non-ferrous |
| Cost | Low for few parts | Low only for many parts |

## 2.3.1 Gravity die casting (permanent mould)

:::fig Gravity die casting (permanent mould)
type: draw
size: 460 123
poly 120 7 300 7 300 15 120 15 thin fill=grey
poly 210 15 148 15 148 99 210 99 thin fill=blue
poly 210 15 272 15 272 99 210 99 thin fill=blue
poly 176 27 244 27 244 71 176 71 thin fill=pink
poly 198 27 222 27 222 55 198 55 thin fill=green
poly 205 71 215 71 224 99 196 99 thin fill=pink
line 210 15 210 27 navy
line 210 55 210 99 center
line 258 45 330 49 thin
dot 258.0 45
text 333 46.4 "die half (steel)" left size=6.8
line 236 63 330 71 thin
dot 236.0 63
text 333 68.4 "casting" left size=6.8
line 210 41 330 29 thin
dot 210.0 41
text 333 26.4 "metal core" left size=6.8
line 216 93 330 93 thin
dot 216.0 93
text 333 90.4 "pouring gate" left size=6.8
arrow 210 117 210 101 red
arrow 144 55 122 55 navy
text 118 52.4 "opens" right size=6.8
line 140 11 110 19 thin
dot 140.0 11
text 107 16.4 "base" right size=6.8
:::

The metal flows into the die by its **own weight**. The die is made of cast iron or steel in two halves with cores of steel (or sand: *semi-permanent mould*).

**Steps:** the die is heated (150 to 300 °C) and coated with a refractory wash; cores are placed; the die is closed; the metal is poured; after solidification the die is opened and the casting is pushed out.

**Advantages:** good surface and accuracy, fine grains, few gas defects. **Limits:** expensive die, simple shapes, low melting alloys. **Use:** pistons, cylinder heads, gear blanks, kitchen articles.

## 2.3.2 Pressure die casting

The metal is pressed into a water-cooled steel die with **high pressure** (10 to 200 MPa) and high speed. The pressure stays until the metal is solid.

:::fig Hot chamber die casting machine
type: draw
size: 460 168.4
poly 60.0 17 210.0 17 210.0 25 60.0 25 thin fill=cream
poly 68.0 25 202.0 25 202.0 93 192.0 93 192.0 35 78.0 35 78.0 93 68.0 93 thin fill=grey
poly 78.0 35 192.0 35 192.0 83 78.0 83 thin fill=pink
poly 104.0 45 136.0 45 136.0 67 152.0 103 216.0 103 216.0 113 144.0 113 126.0 79 126.0 87 104.0 87 thin fill=grey
poly 108.0 49 122.0 49 122.0 87 108.0 87 thin fill=white
poly 108.0 49 122.0 49 122.0 67 108.0 67 thin fill=pink
poly 108.0 67 122.0 67 122.0 75 108.0 75 thin fill=blue
poly 112.0 75 118.0 75 118.0 129 112.0 129 thin fill=blue
arrow 115.0 143 115.0 131 red
pline 122.0 53 130.0 53 131.0 69 148.0 108 216.0 108 red
poly 216.0 65 252.0 65 252.0 151 216.0 151 thin fill=blue
poly 252.0 65 288.0 65 288.0 151 252.0 151 thin fill=cream
poly 244.0 83 264.0 83 264.0 133 244.0 133 thin fill=pink
poly 216.0 105 234.0 106 244.0 106 244.0 110 234.0 110 216.0 111 thin fill=pink
poly 264.0 91 306.0 91 306.0 95 264.0 95 thin fill=grey
poly 264.0 121 306.0 121 306.0 125 264.0 125 thin fill=grey
poly 306.0 85 312.0 85 312.0 131 306.0 131 thin fill=grey
arrow 338.0 108 314.0 108 red
text 234.0 156.4 "fixed die" center size=6.6
text 273.0 156.4 "moving die" center size=6.6
text 340.0 105.4 "ejector pins" left size=6.8
line 254.0 89 254.0 51 thin
dot 254.0 89
text 254.0 43.4 "casting" center size=6.8
text 108.0 132.4 "plunger" right size=6.8
line 168.0 108 174.0 129 thin
dot 168.0 108
text 174.0 131.4 "goose neck" center size=6.8
text 168.0 54.4 "metal" center size=7.2
poly 91.0 7 94.0 11.5 95.0 10.1 96.0 16 97.8 10.6 98.8 12.4 101.0 7 thin fill=pink
poly 131.0 7 134.0 11.5 135.0 10.1 136.0 16 137.8 10.6 138.8 12.4 141.0 7 thin fill=pink
poly 169.0 7 172.0 11.5 173.0 10.1 174.0 16 175.8 10.6 176.8 12.4 179.0 7 thin fill=pink
:::

**Hot chamber machine.** The pressure chamber (**goose neck**) and the plunger are **inside** the liquid metal. When the plunger is up, metal flows into the chamber. The plunger goes down and presses the metal through the goose neck and nozzle into the die. After solidification the die opens and **ejector pins** push out the casting. Pressure 7 to 35 MPa, up to several hundred shots per hour. Metals with a **low melting point**: zinc, tin, lead.

:::fig Cold chamber die casting machine
type: draw
size: 460 134
poly 216.0 24.6 256.0 24.6 256.0 116.6 216.0 116.6 thin fill=blue
poly 256.0 24.6 296.0 24.6 296.0 116.6 256.0 116.6 thin fill=cream
poly 248.0 56.6 270.0 56.6 270.0 104.6 248.0 104.6 thin fill=pink
poly 216.0 34.6 264.0 34.6 264.0 48.6 256.0 48.6 256.0 56.6 250.0 56.6 250.0 48.6 216.0 48.6 thin fill=pink
poly 112.0 28.6 216.0 28.6 216.0 34.6 112.0 34.6 thin fill=grey
poly 112.0 48.6 216.0 48.6 216.0 54.6 112.0 54.6 thin fill=grey
poly 140.0 34.6 216.0 34.6 216.0 48.6 140.0 48.6 thin fill=pink
poly 130.0 34.6 142.0 34.6 142.0 48.6 130.0 48.6 thin fill=blue
poly 70.0 38.6 130.0 38.6 130.0 44.6 70.0 44.6 thin fill=blue
arrow 50.0 41.6 69.0 41.6 red
poly 154.0 48.2 172.0 48.2 172.0 55 154.0 55 thin fill=white
poly 152.0 82.6 178.0 82.6 174.0 66.6 156.0 66.6 thin fill=grey
pline 178.0 80.6 196.0 92.6 thick
arrow 163.0 65.6 163.0 51.6 red
poly 270.0 64.6 312.0 64.6 312.0 68.6 270.0 68.6 thin fill=grey
poly 270.0 92.6 312.0 92.6 312.0 96.6 270.0 96.6 thin fill=grey
poly 312.0 58.6 318.0 58.6 318.0 102.6 312.0 102.6 thin fill=grey
arrow 342.0 80.6 320.0 80.6 red
text 236.0 122 "fixed die" center size=6.6
text 277.0 122 "moving die" center size=6.6
text 344.0 78 "ejector pins" left size=6.8
text 80.0 54 "plunger" center size=7.2
line 126.0 31.6 116.0 14.6 thin
dot 126.0 31.6
text 116.0 7 "shot sleeve" center size=6.8
text 146.0 90 "ladle" right size=6.8
line 260.0 90.6 350.0 108.6 thin
dot 260.0 90.6
text 353.0 106 "casting" left size=6.8
:::

**Cold chamber machine.** The furnace is **separate**. For each shot the metal is poured with a ladle into the shot sleeve. A hydraulic plunger presses it into the die. Pressure 20 to 150 MPa. Metals: aluminium, magnesium, brass. These metals would attack the steel of a hot chamber.

| Point | Hot chamber | Cold chamber |
|---|---|---|
| Furnace | Part of the machine | Separate |
| Pressure | Lower | Higher |
| Production rate | Higher | Lower |
| Metals | Zn, Sn, Pb | Al, Mg, Cu alloys |
| Wear of the parts | Plunger is always in the liquid metal | Short contact only |

**Advantages of die casting:** thin walls (about 1 mm), exact size, smooth surface, high rate, little machining. **Limits:** expensive machine and die, small parts, gas pores inside, not for steel.

:::note Example 3 (locking force)
The projected area of a casting with runners is 200 cm^{2}. The metal pressure is 60 MPa. Find the force that opens the die and the locking force with 20 % safety.
F = pA = 60 × 10^{6} × 200 × 10^{−4} = 1.2 × 10^{6} N = **1200 kN**. Locking force = 1.2 × 1200 = **1440 kN**.
:::

## 2.3.3 Centrifugal casting

The mould **rotates** while the metal is poured and becomes solid. The centrifugal force presses the metal against the wall. Light impurities (slag, gas) collect at the inner side and are machined off.

:::fig Types of centrifugal casting
type: draw
size: 460 115.6
poly 34.0 77.6 150.0 77.6 150.0 85.6 34.0 85.6 thin fill=blue
poly 34.0 35.6 150.0 35.6 150.0 43.6 34.0 43.6 thin fill=blue
poly 34.0 69.6 150.0 69.6 150.0 77.6 34.0 77.6 thin fill=pink
poly 34.0 43.6 150.0 43.6 150.0 51.6 34.0 51.6 thin fill=pink
line 24.0 60.6 160.0 60.6 center
circle 56.0 92.6 7.0 thin fill=grey
circle 56.0 28.6 7.0 thin fill=grey
circle 128.0 92.6 7.0 thin fill=grey
circle 128.0 28.6 7.0 thin fill=grey
poly 8.0 63.6 44.0 63.6 44.0 59.6 20.0 59.6 20.0 57.6 8.0 57.6 thin fill=grey
arrow 46.0 59.6 50.0 53.6 red
pline 102.7 69.6 99.0 72.7 94.4 74.4 89.6 74.4 85.0 72.7 81.3 69.6 78.8 65.4 78.0 60.6 78.8 55.8 81.3 51.6 85.0 48.5 89.6 46.8 94.4 46.8 99.0 48.5 102.7 51.6 red
arrow 101.0 51.1 103.0 53.6 red
text 92.0 7 "true centrifugal" center bold size=7
poly 186.0 33.6 278.0 33.6 278.0 93.6 186.0 93.6 thin fill=cream
poly 196.0 55.6 206.0 55.6 222.0 59.6 222.0 49.6 242.0 49.6 242.0 59.6 258.0 55.6 268.0 55.6 268.0 73.6 258.0 73.6 242.0 67.6 238.0 67.6 240.0 93.6 224.0 93.6 226.0 67.6 222.0 67.6 206.0 73.6 196.0 73.6 thin fill=pink
poly 180.0 25.6 284.0 25.6 284.0 33.6 180.0 33.6 thin fill=grey
line 232.0 17.6 232.0 107.6 center
pline 220.7 107.5 221.6 105.6 222.8 103.9 224.3 102.4 226.0 101.2 227.9 100.3 229.9 99.8 232.0 99.6 234.1 99.8 236.1 100.3 238.0 101.2 239.7 102.4 241.2 103.9 242.4 105.6 243.3 107.5 red
arrow 242.4 107.6 243.6 109.6 red
text 232.0 7 "semi-centrifugal" center bold size=7
poly 314.0 45.6 366.0 45.6 366.0 81.6 314.0 81.6 thin fill=cream
poly 398.0 45.6 450.0 45.6 450.0 81.6 398.0 81.6 thin fill=cream
poly 366.0 39.6 398.0 39.6 398.0 93.6 366.0 93.6 thin fill=cream
poly 377.0 59.6 387.0 59.6 387.0 93.6 377.0 93.6 thin fill=pink
poly 354.0 61.6 410.0 61.6 410.0 65.6 354.0 65.6 thin fill=pink
poly 324.0 53.6 354.0 53.6 354.0 73.6 324.0 73.6 thin fill=pink
poly 410.0 53.6 440.0 53.6 440.0 73.6 410.0 73.6 thin fill=pink
poly 314.0 31.6 450.0 31.6 450.0 39.6 314.0 39.6 thin fill=grey
line 382.0 21.6 382.0 107.6 center
pline 370.7 107.5 371.6 105.6 372.8 103.9 374.3 102.4 376.0 101.2 377.9 100.3 379.9 99.8 382.0 99.6 384.1 99.8 386.1 100.3 388.0 101.2 389.7 102.4 391.2 103.9 392.4 105.6 393.3 107.5 red
arrow 392.4 107.6 393.6 109.6 red
text 382.0 7 "centrifuging" center bold size=7
:::

| Type | Description | Use |
|---|---|---|
| **True centrifugal** | The mould turns round its own axis; the inner surface is formed **without a core** | Pipes, cylinder liners, bushes |
| **Semi-centrifugal** | A solid or cored symmetrical casting; the metal is poured at the centre | Wheels, pulleys, gear blanks |
| **Centrifuging** | Several moulds round a central sprue; shapes need not be round | Small parts, jewellery |

**Speed.** The centrifugal acceleration is G times the gravity: ω^{2}R = G g.

:::panel
n = (30/π)√(G g/R) rpm, with G = 50 to 100 for horizontal machines
:::

**Advantages:** dense, clean metal, fine grains, no core and no riser, little waste. **Limits:** only round shapes (true type), expensive machine, heavy elements can separate.

:::note Example 4 (speed of the mould)
A pipe with 200 mm outer diameter is cast by true centrifugal casting with G = 60. Find the speed.
ω = √(60 × 9.81/0.1) = 76.7 rad/s. n = 76.7 × 30/π = **733 rpm**.
:::

## 2.3.4 Squeeze casting

:::fig Squeeze casting
type: draw
size: 460 117.6
poly 30.0 21.6 122.0 21.6 122.0 61.6 106.0 61.6 100.0 33.6 52.0 33.6 46.0 61.6 30.0 61.6 thin fill=blue
text 76.0 7 "1 pouring" center bold size=7
poly 52.0 33.6 100.0 33.6 103.0 47.6 49.0 47.6 thin fill=pink
poly 82.0 89.6 110.0 89.6 106.0 73.6 86.0 73.6 thin fill=grey
arrow 90.0 72.6 84.0 51.6 red
poly 184.0 21.6 276.0 21.6 276.0 61.6 260.0 61.6 254.0 33.6 206.0 33.6 200.0 61.6 184.0 61.6 thin fill=blue
text 230.0 7 "2 pressing" center bold size=7
poly 206.0 33.6 254.0 33.6 260.0 61.6 252.0 61.6 248.0 43.6 212.0 43.6 208.0 61.6 200.0 61.6 thin fill=pink
poly 200.0 91.6 260.0 91.6 260.0 63.6 252.0 61.6 248.0 43.6 212.0 43.6 208.0 61.6 200.0 63.6 thin fill=blue
arrow 230.0 111.6 230.0 93.6 red
text 230.0 73 "upper die" center size=6.6
poly 338.0 21.6 430.0 21.6 430.0 61.6 414.0 61.6 408.0 33.6 360.0 33.6 354.0 61.6 338.0 61.6 thin fill=blue
text 384.0 7 "3 ejection" center bold size=7
poly 360.0 57.6 408.0 57.6 414.0 85.6 406.0 85.6 402.0 67.6 366.0 67.6 362.0 85.6 354.0 85.6 thin fill=pink
poly 381.0 15.6 387.0 15.6 387.0 57.6 381.0 57.6 thin fill=grey
arrow 422.0 67.6 422.0 91.6 red
text 384.0 97 "casting" center size=6.6
:::

It is a combination of **casting and forging**. A measured quantity of liquid metal is poured into the open lower die. The upper die closes and presses the metal with 70 to 140 MPa until it is solid. **Advantages:** no pores, fine grains, strength near to forged parts, no riser, nearly final shape. **Limits:** exact quantity of metal, wear of the die, simple shapes. **Use:** pistons, wheels, brake discs, parts of composites.

## 2.3.5 Slush casting

:::fig Slush casting
type: draw
size: 460 103.6
poly 32.0 75.6 40.0 49.6 46.0 33.6 86.0 33.6 92.0 49.6 100.0 75.6 thin fill=blue
poly 52.0 75.6 50.0 59.6 55.0 43.6 77.0 43.6 82.0 59.6 80.0 75.6 thin fill=pink
arrow 66.0 97.6 66.0 79.6 red
text 66.0 7 "1 fill" center bold size=7
poly 142.0 75.6 150.0 49.6 156.0 33.6 196.0 33.6 202.0 49.6 210.0 75.6 thin fill=blue
poly 162.0 75.6 160.0 59.6 165.0 43.6 187.0 43.6 192.0 59.6 190.0 75.6 thin fill=pink
pline 167.0 75.6 165.0 59.6 169.0 48.6 183.0 48.6 187.0 59.6 185.0 75.6 thin
text 176.0 7 "2 skin forms" center bold size=7
poly 252.0 41.6 260.0 67.6 266.0 83.6 306.0 83.6 312.0 67.6 320.0 41.6 thin fill=blue
poly 272.0 41.6 270.0 57.6 275.0 73.6 297.0 73.6 302.0 57.6 300.0 41.6 thin fill=pink
poly 277.0 41.6 275.0 57.6 279.0 68.6 293.0 68.6 297.0 57.6 295.0 41.6 thin fill=white
arrow 282.0 39.6 282.0 21.6 red
arrow 289.0 39.6 289.0 21.6 red
text 286.0 7 "3 pour out" center bold size=7
poly 382.0 75.6 380.0 59.6 385.0 43.6 407.0 43.6 412.0 59.6 410.0 75.6 405.0 75.6 407.0 59.6 403.0 48.6 389.0 48.6 385.0 59.6 387.0 75.6 thin fill=pink
text 396.0 7 "4 hollow casting" center bold size=7
:::

It makes **hollow** castings **without a core**. The metal is poured into a cold metal mould. A thin skin becomes solid at the wall. Then the mould is turned over and the rest of the liquid flows out. The wall thickness depends on the time. **Use:** statues, toys, lamp bases, ornaments of zinc, tin and lead alloys. The parts are not strong.

## 2.3.6 Thixocasting

The metal is used in a **semi-solid** (mushy) state. A special billet with round grains is heated until 30 to 50 % is liquid. It keeps its shape like butter, but it flows easily when it is pressed (**thixotropic** behaviour). The slug is put into a die casting machine and pressed into the die.

:::fig Steps in thixocasting
type: draw
size: 460 47
poly 17 7 107 7 107 41 17 41 thin fill=blue
text 62 27.4 "Billet" center bold size=7
text 62 16.4 "round grains" center size=6.6
arrow 107 24 130 24 navy
poly 130 7 220 7 220 41 130 41 thin fill=cream
text 175 27.4 "Heating" center bold size=7
text 175 16.4 "30 to 50 % liquid" center size=6.6
arrow 220 24 243 24 navy
poly 243 7 333 7 333 41 243 41 thin fill=blue
text 288 27.4 "Shot sleeve" center bold size=7
text 288 16.4 "plunger presses" center size=6.6
arrow 333 24 356 24 navy
poly 356 7 446 7 446 41 356 41 thin fill=cream
text 401 27.4 "Die" center bold size=7
text 401 16.4 "part is formed" center size=6.6
:::

**Advantages:** low temperature, long die life, little shrinkage and gas, thin walls, high strength. **Limits:** special billets, exact temperature control (about ±2 °C), expensive. **Use:** car suspension parts, housings of magnesium and aluminium.

*Rheocasting* is the similar process in which the semi-solid slurry is made directly from the liquid metal by stirring.

## 2.3.7 Continuous casting

:::fig Continuous casting
type: draw
size: 460 223.6
poly 140.0 217.6 200.0 217.6 194.0 185.6 146.0 185.6 thin fill=grey
poly 144.0 211.6 196.0 211.6 191.0 189.6 149.0 189.6 thin fill=pink
poly 168.0 167.6 172.0 167.6 172.0 189.6 168.0 189.6 thin fill=pink
poly 124.0 177.6 130.0 177.6 134.0 157.6 206.0 157.6 210.0 177.6 216.0 177.6 210.0 151.6 130.0 151.6 thin fill=grey
poly 131.4 170.6 208.6 170.6 206.0 157.6 134.0 157.6 thin fill=pink
poly 167.0 131.6 173.0 131.6 173.0 157.6 167.0 157.6 thin fill=pink
poly 146.0 99.6 158.0 99.6 158.0 139.6 146.0 139.6 thin fill=blue
poly 182.0 99.6 194.0 99.6 194.0 139.6 182.0 139.6 thin fill=blue
poly 158.0 99.6 182.0 99.6 182.0 133.6 158.0 133.6 thin fill=pink
poly 158.0 99.6 159.0 87.4 161.8 75.5 166.5 64.2 172.9 53.8 180.8 44.4 190.2 36.5 200.6 30.1 211.9 25.4 223.8 22.6 236.0 21.6 390.0 21.6 390.0 45.6 236.0 45.6 227.6 46.3 219.3 48.2 211.5 51.5 204.3 55.9 197.8 61.4 192.3 67.9 187.9 75.1 184.6 82.9 182.7 91.2 182.0 99.6 thin fill=pink
arrow 152.0 77.1 159.7 79.2 blue
arrow 191.6 87.7 183.8 85.6 blue
arrow 163.0 52.2 169.7 56.6 blue
arrow 197.4 74.5 190.7 70.2 blue
arrow 181.2 32 186.3 38.2 blue
arrow 207.1 63.9 202.0 57.6 blue
circle 268.0 14.6 7.0 thin fill=grey
circle 268.0 52.6 7.0 thin fill=grey
circle 296.0 14.6 7.0 thin fill=grey
circle 296.0 52.6 7.0 thin fill=grey
poly 344.0 67.6 352.0 67.6 349.0 49.6 347.0 49.6 thin fill=cream
line 348.0 49.6 348.0 21.6 red
line 186.0 207.6 240.0 211.6 thin
dot 186.0 207.6
text 243.0 209 "ladle" left size=6.8
line 212.0 173.6 240.0 181.6 thin
dot 212.0 173.6
text 243.0 179 "tundish" left size=6.8
line 188.0 123.6 240.0 137.6 thin
dot 188.0 123.6
text 243.0 135 "copper mould, water-cooled" left size=6.8
text 144.0 77 "water spray" right size=6.8
text 282.0 65 "pinch rolls" center size=6.8
text 348.0 72 "cutting torch" center size=6.8
text 330.0 7 "strand" center size=6.8
:::

Liquid metal flows without interruption into a **water-cooled copper mould** without a bottom. A solid strand (slab, bloom or billet) is pulled out.

**Working:** ladle → **tundish** (keeps a constant level) → copper mould (vibrates, a solid skin forms) → water spray zone → **pinch rolls** pull the strand → straightening → cutting torch. At the start a **dummy bar** closes the bottom of the mould.

**Advantages:** high output, little waste, good quality, low cost, no ingots and no primary rolling. **Limits:** high first cost, only constant cross sections. **Use:** more than 90 % of all steel; copper and aluminium bars.

# 2.4 Casting Defects

A **defect** is a fault that makes the casting weak, ugly or useless.

:::fig Some casting defects
type: draw
size: 460 141.6
text 60.0 85 "blow holes" center bold size=7
poly 20.0 97.6 100.0 97.6 100.0 133.6 20.0 133.6 thin fill=pink
circle 36.0 123.6 3.5 thin fill=white
circle 50.0 126.6 2.6 thin fill=white
circle 64.0 122.6 4.0 thin fill=white
circle 78.0 126.6 3.0 thin fill=white
circle 88.0 121.6 2.4 thin fill=white
circle 30.0 113.6 2.0 thin fill=white
text 174.0 85 "shrinkage cavity" center bold size=7
poly 132.0 107.6 156.0 107.6 156.0 97.6 192.0 97.6 192.0 107.6 216.0 107.6 216.0 123.6 192.0 123.6 192.0 135.6 156.0 135.6 156.0 123.6 132.0 123.6 thin fill=pink
poly 167.0 117.6 170.0 122.6 174.0 119.6 177.0 124.6 182.0 118.6 179.0 111.6 175.0 114.6 171.0 109.6 thin fill=white
text 288.0 85 "misrun" center bold size=7
poly 248.0 97.6 306.0 97.6 314.0 105.6 308.0 113.6 316.0 121.6 305.0 133.6 248.0 133.6 thin fill=pink
pline 306.0 97.6 328.0 97.6 328.0 133.6 dash
line 328.0 133.6 305.0 133.6 dash
text 402.0 85 "cold shut" center bold size=7
poly 362.0 105.6 442.0 105.6 442.0 125.6 362.0 125.6 thin fill=pink
pline 402.0 125.6 404.0 119.6 400.0 113.6 403.0 105.6 thick
arrow 368.0 115.6 392.0 115.6 red
arrow 436.0 115.6 412.0 115.6 red
text 60.0 7 "hot tear" center bold size=7
poly 26.0 19.6 94.0 19.6 94.0 33.6 42.0 33.6 42.0 57.6 26.0 57.6 thin fill=pink
pline 42.0 33.6 38.0 30.6 36.0 25.6 30.0 22.6 thick
text 174.0 7 "mould shift" center bold size=7
poly 136.0 19.6 202.0 19.6 202.0 37.6 136.0 37.6 thin fill=pink
poly 146.0 37.6 212.0 37.6 212.0 55.6 146.0 55.6 thin fill=pink
line 128.0 37.6 220.0 37.6 center
text 288.0 7 "inclusions" center bold size=7
poly 248.0 19.6 328.0 19.6 328.0 55.6 248.0 55.6 thin fill=pink
poly 260.0 43.6 264.0 47.6 269.0 44.6 266.0 39.6 thin fill=cream
poly 278.0 33.6 282.0 37.6 287.0 34.6 284.0 29.6 thin fill=cream
poly 296.0 46.6 300.0 50.6 305.0 47.6 302.0 42.6 thin fill=cream
poly 310.0 31.6 314.0 35.6 319.0 32.6 316.0 27.6 thin fill=cream
text 402.0 7 "fin (flash)" center bold size=7
poly 372.0 19.6 432.0 19.6 432.0 55.6 372.0 55.6 thin fill=pink
poly 356.0 36.2 372.0 36.2 372.0 39 356.0 39 thin fill=pink
poly 432.0 36.2 448.0 36.2 448.0 39 432.0 39 thin fill=pink
:::

| Defect | Appearance | Causes | Remedies |
|---|---|---|---|
| **Blow holes** | Smooth round holes inside or at the surface | Much moisture, low permeability, hard ramming, wet cores | Less water, vents, dry cores, correct ramming |
| **Pin holes** | Many small holes | Hydrogen in the metal, moist sand | Degassing, dry charge, lower pouring temperature |
| **Shrinkage cavity** | Rough hole in the thick part | Not enough liquid metal, wrong riser | Larger or better placed riser, chills |
| **Misrun** | The cavity is not completely filled | Low temperature, thin section, slow pouring | Higher temperature, thicker section, better gating |
| **Cold shut** | Line where two streams have not joined | Low temperature, two gates | As for misrun |
| **Hot tear** | Crack with a rough, dark surface | Low collapsibility, sharp corners, uneven cooling | Collapsible sand, fillets, even sections |
| **Mould shift** | Upper and lower part do not match | Worn guide pins, wrong closing | Repair the pins, careful closing |
| **Core shift** | Uneven wall thickness | Weak core prints, no chaplets | Good prints, chaplets |
| **Slag, sand inclusion** | Foreign particles in the metal | Bad skimming, erosion of the mould | Skim bob, strainer, stronger sand |
| **Metal penetration** | Rough surface, metal between the grains | Coarse sand, high temperature | Fine sand, mould wash |
| **Scab, rat tail** | Rough lump or line at the surface | Expansion of the sand by heat | Additives (wood flour), less clay |
| **Drop** | Lump of metal, sand has fallen in | Weak sand, rough closing | Stronger sand, gaggers |
| **Swell** | Casting is thicker | Soft ramming | Harder ramming |
| **Fin (flash)** | Thin metal at the parting line | Mould not clamped, worn boxes | Weights, clamps |
| **Warpage** | Casting is bent | Uneven cooling | Even sections, camber allowance |

**Inspection of castings:** visual test, measurement, pressure test (leaks), dye penetrant and magnetic particle test (surface cracks), ultrasonic and X-ray test (inner defects).

:::note Example 5 (find the cause)
A thick boss of a steel casting has a rough hole in its centre, and another casting from the same shift has smooth round holes near the upper face. Name the defects and the remedies.
Rough hole in the thick part: **shrinkage cavity**. The boss became solid last without a supply of metal. Put a riser on the boss or a chill beside it.
Smooth round holes at the top: **blow holes** by steam or gas. Reduce the water, make vents, dry the cores.
:::

# 2.5 Practice (with answers)

:::panel
1. Which furnace is used for cast iron in continuous operation? (**cupola**)
2. Which furnace stirs the metal by itself? (**induction furnace**)
3. In which zone of the cupola is CO_{2} changed into CO? (**reducing zone**)
4. A cupola melts 3 t/h with iron : coke = 12 : 1. Find the coke per hour. (**250 kg**)
5. Which die casting machine is used for zinc? (**hot chamber**)
6. Which process makes hollow statues without a core? (**slush casting**)
7. Projected area 150 cm^{2}, pressure 40 MPa. Find the opening force. (**600 kN**)
8. A liner has R = 80 mm and G = 75. Find the speed. (**916 rpm**)
9. Which defect is caused by moisture in the sand? (**blow holes**)
10. What is the use of the tundish? (**constant level and flow of the metal**)
:::

# 2.6 Quick Revision

:::panel
**Pit furnace:** gas flame round a crucible. **Resistance:** I^{2}Rt. **Induction:** eddy currents, stirring. **Arc:** 3500 °C, steel.
**Cupola zones:** well, combustion, reducing, melting, preheating, stack.
**Gravity die:** own weight. **Pressure die:** hot chamber (Zn, Sn, Pb), cold chamber (Al, Mg, Cu).
**Centrifugal:** true, semi, centrifuging; ω^{2}R = Gg.
**Squeeze:** casting + forging. **Slush:** hollow, no core. **Thixo:** semi-solid. **Continuous:** ladle, tundish, copper mould, pinch rolls.
**Defects:** blow hole (gas), shrinkage (feeding), misrun and cold shut (temperature), hot tear (collapsibility), shift (pins).
:::

# 2.7 Important Exam Questions

:::panel
1. Classify melting furnaces. Which factors determine the selection?
2. Explain the gas fired pit furnace and the resistance furnace with sketches.
3. Explain the coreless induction furnace with a sketch.
4. Explain the direct electric arc furnace with a sketch.
5. Explain the construction, the zones and the operation of a cupola with a sketch.
6. Explain gravity die casting. Compare sand moulds and metal moulds.
7. Explain hot chamber and cold chamber die casting with sketches. Compare them.
8. Explain the types of centrifugal casting with sketches.
9. Explain squeeze casting, slush casting and thixocasting.
10. Explain continuous casting with a sketch.
11. Explain the casting defects with their causes and remedies.
:::

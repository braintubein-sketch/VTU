---
code: BCV402
subject: Fluid Mechanics and Hydraulics
scheme: VTU 2022 Scheme
module: 1
title: Fluid Properties and Hydrostatics
syllabus: Fluids and their properties – compressibility, surface tension, capillarity, Pascal's law, hydrostatic law, fluid pressure measurement using simple and differential manometers, total pressure and center of pressure on vertical and inclined plane surfaces.
---

# 1.1 Fluids

A **fluid** is a substance that **deforms continuously** under a shear stress, however small the stress is. Liquids and gases are fluids. A fluid at rest cannot carry any shear stress, so only normal stress (**pressure**) acts in it.

| Point | Solid | Liquid | Gas |
|---|---|---|---|
| Shape and volume | Both fixed | Volume fixed, takes the shape of the vessel | Neither fixed, fills the vessel |
| Free surface | – | Yes | No |
| Molecules | Closely packed | Less closely packed | Far apart, move freely |
| Under a shear stress | A fixed deformation | Flows as long as the stress acts | Flows as long as the stress acts |
| Compressibility | Very small | Very small | Large |

**Fluid mechanics** is the study of fluids at rest and in motion. It has three parts:

- **Fluid statics:** fluids at rest (this module).
- **Fluid kinematics:** motion without the forces that cause it (Module 2).
- **Fluid dynamics:** motion together with the forces (Modules 2 to 5).

**Continuum.** A fluid consists of molecules with gaps between them. In engineering it is treated as a **continuous** material without gaps, so that density, pressure and velocity have a value at every point.

An **ideal fluid** has no viscosity, no surface tension and cannot be compressed. It does not exist, but it makes the calculations simple. A **real fluid** has all these properties.

# 1.2 Properties of Fluids

## 1.2.1 Density, specific weight, specific volume and specific gravity

| Property | Definition | Formula | Unit | Water at 4 °C |
|---|---|---|---|---|
| **Mass density** ρ | Mass per unit volume | ρ = m/V | kg/m^{3} | 1000 |
| **Specific weight** γ (weight density) | Weight per unit volume | γ = W/V = ρg | N/m^{3} | 9810 |
| **Specific volume** v | Volume per unit mass | v = V/m = 1/ρ | m^{3}/kg | 0.001 |
| **Specific gravity** S (relative density) | Density of the liquid divided by the density of water | S = ρ/ρ_{w} = γ/γ_{w} | no unit | 1 |

For gases, the specific gravity is taken with respect to air or hydrogen. Mercury has S = 13.6, sea water about 1.03, and most oils 0.7 to 0.95.

:::note Example 1 (properties of a liquid)
5 litres of a liquid weigh 38 N. Find the specific weight, the density, the specific gravity and the specific volume.
V = 5 × 10^{−3} m^{3}. γ = W/V = 38/0.005 = **7600 N/m^{3}**.
ρ = γ/g = 7600/9.81 = **774.7 kg/m^{3}**. S = 774.7/1000 = **0.775**.
v = 1/ρ = 1/774.7 = **1.291 × 10^{−3} m^{3}/kg**.
:::

## 1.2.2 Viscosity

**Viscosity** is the property by which a fluid **resists the sliding** of one layer over the next layer. In liquids it comes mainly from the cohesion of the molecules, in gases from the exchange of molecules between the layers.

:::fig Velocity distribution in a fluid between two plates
type: draw
size: 460 103.4
line 30 12 250 12 thick
line 35 12 30 7 cons
line 42 12 37 7 cons
line 49 12 44 7 cons
line 56 12 51 7 cons
line 63 12 58 7 cons
line 70 12 65 7 cons
line 77 12 72 7 cons
line 84 12 79 7 cons
line 91 12 86 7 cons
line 98 12 93 7 cons
line 105 12 100 7 cons
line 112 12 107 7 cons
line 119 12 114 7 cons
line 126 12 121 7 cons
line 133 12 128 7 cons
line 140 12 135 7 cons
line 147 12 142 7 cons
line 154 12 149 7 cons
line 161 12 156 7 cons
line 168 12 163 7 cons
line 175 12 170 7 cons
line 182 12 177 7 cons
line 189 12 184 7 cons
line 196 12 191 7 cons
line 203 12 198 7 cons
line 210 12 205 7 cons
line 217 12 212 7 cons
line 224 12 219 7 cons
line 231 12 226 7 cons
line 238 12 233 7 cons
line 245 12 240 7 cons
poly 30 91 250 91 250 97 30 97 thin fill=cream
poly 31 13 249 13 249 91 31 91 thin fill=blue
arrow 70 26.5 85.5 26.5 navy
arrow 70 39 99.9 39 navy
arrow 70 51.5 114.3 51.5 navy
arrow 70 64 128.7 64 navy
arrow 70 76.5 143 76.5 navy
arrow 70 89 157.4 89 navy
line 70 13 159.7 91 red
arrow 252 94 290 94 red
text 294 91.4 "moving plate, velocity U, force F" left size=6.8
text 255 11.4 "fixed plate" left size=6.8
line 70 51.5 178 51.5 cons
line 70 64 178 64 cons
dim 184.0 51.5 184.0 64 ""
text 190 55.1 "dy" left size=6.8
text 122 40.9 "u" left size=6.8
text 140 67.9 "u + du" left size=6.8
dim 24.0 13 24.0 91 ""
text 19 49.4 "y" right size=7
:::

Two layers at the distance dy move with the velocities u and u + du. The upper layer drags the lower one, and the lower one holds back the upper one. **Newton's law of viscosity:** the shear stress is proportional to the rate of shear strain (velocity gradient):

:::panel
τ = μ (du/dy)
μ is the dynamic viscosity (coefficient of viscosity).
:::

**Dynamic viscosity** is the shear stress for a velocity gradient of one: μ = τ/(du/dy). Unit: **N s/m^{2} = Pa s = kg/(m s)**. In the CGS system: **1 poise = 0.1 N s/m^{2}**. Water at 20 °C has μ of about 1 × 10^{−3} N s/m^{2} (1 centipoise).

**Kinematic viscosity** is ν = μ/ρ. Unit: **m^{2}/s**. In the CGS system: **1 stoke = 10^{−4} m^{2}/s**.

**Effect of temperature.** When the temperature rises, the viscosity of a **liquid decreases** (less cohesion) and the viscosity of a **gas increases** (more exchange of molecules).

**Types of fluids**

:::fig Shear stress against velocity gradient for different fluids
type: draw
size: 460 146
arrow 86 18.6 280 18.6 navy
arrow 90 14.6 90 130.6 navy
text 278 7 "velocity gradient du/dy" right size=7.2
text 90 134 "shear stress" center size=7
line 90 18.6 240 94.6 navy
pline 90.0 18.6 91.2 28.3 92.5 31.9 93.8 34.6 95.0 36.8 96.2 38.7 97.5 40.4 98.8 42 100.0 43.4 101.2 44.8 102.5 46.1 103.8 47.3 105.0 48.4 106.2 49.5 107.5 50.5 108.8 51.6 110.0 52.5 111.2 53.5 112.5 54.4 113.8 55.3 115.0 56.1 116.2 56.9 117.5 57.8 118.8 58.5 120.0 59.3 121.2 60.1 122.5 60.8 123.8 61.5 125.0 62.2 126.2 62.9 127.5 63.6 128.8 64.3 130.0 64.9 131.2 65.6 132.5 66.2 133.8 66.8 135.0 67.5 136.2 68.1 137.5 68.7 138.8 69.3 140.0 69.8 141.2 70.4 142.5 71 143.8 71.5 145.0 72.1 146.2 72.6 147.5 73.2 148.8 73.7 150.0 74.2 151.2 74.7 152.5 75.2 153.8 75.8 155.0 76.3 156.2 76.8 157.5 77.2 158.8 77.7 160.0 78.2 161.2 78.7 162.5 79.2 163.8 79.6 165.0 80.1 166.2 80.6 167.5 81 168.8 81.5 170.0 81.9 171.2 82.3 172.5 82.8 173.8 83.2 175.0 83.7 176.2 84.1 177.5 84.5 178.8 84.9 180.0 85.3 181.2 85.8 182.5 86.2 183.8 86.6 185.0 87 186.2 87.4 187.5 87.8 188.8 88.2 190.0 88.6 191.2 89 192.5 89.4 193.8 89.8 195.0 90.1 196.2 90.5 197.5 90.9 198.8 91.3 200.0 91.7 201.2 92 202.5 92.4 203.8 92.8 205.0 93.1 206.2 93.5 207.5 93.9 208.8 94.2 210.0 94.6 211.2 94.9 212.5 95.3 213.8 95.6 215.0 96 216.2 96.3 217.5 96.7 218.8 97 220.0 97.4 221.2 97.7 222.5 98 223.8 98.4 225.0 98.7 226.2 99 227.5 99.4 228.8 99.7 230.0 100 231.2 100.4 232.5 100.7 233.8 101 235.0 101.3 236.2 101.6 237.5 102 238.8 102.3 240.0 102.6 blue
pline 90.0 18.6 91.2 18.6 92.5 18.6 93.8 18.6 95.0 18.7 96.2 18.7 97.5 18.7 98.8 18.8 100.0 18.8 101.2 18.9 102.5 18.9 103.8 19 105.0 19.1 106.2 19.2 107.5 19.3 108.8 19.4 110.0 19.5 111.2 19.7 112.5 19.8 113.8 19.9 115.0 20.1 116.2 20.2 117.5 20.4 118.8 20.6 120.0 20.8 121.2 21 122.5 21.2 123.8 21.4 125.0 21.6 126.2 21.8 127.5 22.1 128.8 22.3 130.0 22.6 131.2 22.9 132.5 23.1 133.8 23.4 135.0 23.7 136.2 24 137.5 24.3 138.8 24.6 140.0 25 141.2 25.3 142.5 25.7 143.8 26 145.0 26.4 146.2 26.8 147.5 27.1 148.8 27.5 150.0 27.9 151.2 28.4 152.5 28.8 153.8 29.2 155.0 29.7 156.2 30.1 157.5 30.6 158.8 31 160.0 31.5 161.2 32 162.5 32.5 163.8 33 165.0 33.5 166.2 34.1 167.5 34.6 168.8 35.1 170.0 35.7 171.2 36.3 172.5 36.8 173.8 37.4 175.0 38 176.2 38.6 177.5 39.2 178.8 39.9 180.0 40.5 181.2 41.1 182.5 41.8 183.8 42.5 185.0 43.1 186.2 43.8 187.5 44.5 188.8 45.2 190.0 45.9 191.2 46.6 192.5 47.4 193.8 48.1 195.0 48.9 196.2 49.6 197.5 50.4 198.8 51.2 200.0 52 201.2 52.8 202.5 53.6 203.8 54.4 205.0 55.2 206.2 56.1 207.5 56.9 208.8 57.8 210.0 58.7 211.2 59.5 212.5 60.4 213.8 61.3 215.0 62.2 216.2 63.2 217.5 64.1 218.8 65 220.0 66 221.2 67 222.5 67.9 223.8 68.9 225.0 69.9 226.2 70.9 227.5 71.9 228.8 72.9 230.0 74 231.2 75 232.5 76.1 233.8 77.1 235.0 78.2 236.2 79.3 237.5 80.4 238.8 81.5 240.0 82.6 gold
line 90 52.6 230 126.6 red
line 90 19.4 240 19.4 thick
text 246 124 "Bingham plastic (yield stress)" left size=6.8
text 246 104 "shear thinning (pseudoplastic)" left size=6.8
text 246 91 "Newtonian fluid" left size=6.8
text 246 77 "shear thickening (dilatant)" left size=6.8
text 246 24 "ideal fluid (no shear stress)" left size=6.8
:::

| Fluid | Behaviour | Examples |
|---|---|---|
| **Ideal fluid** | No viscosity, τ = 0 | Does not exist |
| **Newtonian** | Follows Newton's law, straight line through the origin | Water, air, petrol, thin oils |
| **Non-Newtonian: shear thinning (pseudoplastic)** | Becomes thinner when it is sheared faster | Paint, blood, milk |
| **Non-Newtonian: shear thickening (dilatant)** | Becomes thicker when it is sheared faster | Starch in water, wet sand |
| **Bingham plastic** | Flows only after a yield stress | Toothpaste, sewage sludge, drilling mud |

:::note Example 2 (plate on an oil film)
A plate 0.6 m × 0.5 m with a weight of 250 N slides down a plane inclined at 30° with a uniform velocity of 0.4 m/s. The oil film is 1.5 mm thick. Find the viscosity of the oil.
Force along the plane = 250 sin 30° = 125 N. Area = 0.3 m^{2}. τ = 125/0.3 = 416.7 N/m^{2}.
du/dy = 0.4/0.0015 = 266.7 per second.
μ = 416.7/266.7 = **1.5625 N s/m^{2}** = 15.6 poise.
:::

:::note Example 3 (power lost in a bearing)
A shaft of 100 mm diameter rotates at 300 rpm in a bearing 150 mm long. The oil film is 0.2 mm thick and has μ = 0.08 N s/m^{2}. Find the power lost.
u = πDN/60 = π × 0.1 × 300/60 = 1.571 m/s. τ = μu/dy = 0.08 × 1.571/(0.2 × 10^{−3}) = 628.3 N/m^{2}.
Force = τ × πDL = 628.3 × π × 0.1 × 0.15 = 29.61 N. Torque = 29.61 × 0.05 = 1.480 N m.
Power = 2πNT/60 = 2π × 300 × 1.480/60 = **46.5 W**.
:::

## 1.2.3 Vapour pressure and cavitation

Molecules leave the free surface of a liquid as vapour. In a closed vessel the vapour presses on the surface; when as many molecules return as leave, this is the **vapour pressure**. It rises with the temperature. A liquid **boils** when the pressure on it falls to the vapour pressure: water at 100 °C at the pressure of the atmosphere, but at 20 °C when the pressure is only 2.34 kPa (absolute).

**Cavitation:** where the pressure in a flowing liquid falls to the vapour pressure, bubbles form. They are carried to places of higher pressure and collapse suddenly there. This gives noise, vibration and small pits in the metal of pump impellers, turbine runners and valves.

# 1.3 Compressibility

**Bulk modulus** K is the ratio of the increase of pressure to the volumetric strain:

:::panel
K = −dp/(dV/V) = dp/(dρ/ρ)
Compressibility β = 1/K
:::

The minus sign shows that the volume becomes smaller when the pressure rises. K has the unit of pressure (N/m^{2}). K is **not constant**: it rises with the pressure, because the fluid becomes harder to compress.

- Water: K is about 2.1 × 10^{9} N/m^{2}. Air at the pressure of the atmosphere: about 1.0 × 10^{5} N/m^{2} (isothermal). So air is about 20 000 times more compressible than water.
- For a gas: **K = p** for isothermal compression (pV = constant) and **K = γp** for adiabatic compression (pV^{γ} = constant, γ = ratio of the specific heats, 1.4 for air).
- Liquids are taken as **incompressible** in most problems. Compressibility must be considered when the pressure changes suddenly, as in **water hammer** (Module 3).

:::note Example 4 (bulk modulus)
The pressure on a liquid is raised by 15 MPa. The volume decreases by 0.7%. Find the bulk modulus and the compressibility.
K = dp/(dV/V) = 15 × 10^{6}/0.007 = **2.143 × 10^{9} N/m^{2}**. β = 1/K = **4.67 × 10^{−10} m^{2}/N**.
:::

# 1.4 Surface Tension

A molecule inside a liquid is pulled equally in all directions by its neighbours. A molecule **at the surface** has no liquid above it, so there is a net pull **inwards**. The surface therefore behaves like a **stretched skin** and tries to become as small as possible.

:::fig Cause of surface tension
type: draw
size: 460 112.4
poly 25 11 215 11 215 87 25 87 thin fill=blue
poly 196.6 92.8 203.4 92.8 200 87 thin fill=white
line 196.9 84.8 203.1 84.8 thin
line 198.5 83.2 201.5 83.2 thin
arrow 84 47 97 47 navy
arrow 82.2 51.2 91.4 60.4 navy
arrow 78 53 78 66 navy
arrow 73.8 51.2 64.6 60.4 navy
arrow 72 47 59 47 navy
arrow 73.8 42.8 64.6 33.6 navy
arrow 78 41 78 28 navy
arrow 82.2 42.8 91.4 33.6 navy
circle 78.0 47 5.0 thin fill=cream
arrow 156 87 169 87 navy
arrow 144 87 131 87 navy
arrow 145.8 82.8 136.6 73.6 navy
arrow 150 81 150 68 navy
arrow 154.2 82.8 163.4 73.6 navy
circle 150.0 87 5.0 thin fill=cream
text 78 15.4 "pulled equally on all sides" center size=6.6
text 150 53.4 "net pull inwards" center bold size=6.6
text 12 100.4 "free surface" left size=6.8
circle 330.0 55 34.0 thin fill=blue
text 330 52.4 "drop" center bold size=7.4
arrow 378 55 366 55 red
arrow 363.9 88.9 355.5 80.5 red
arrow 330 103 330 91 red
arrow 296.1 88.9 304.5 80.5 red
arrow 282 55 294 55 red
arrow 296.1 21.1 304.5 29.5 red
arrow 330 7 330 19 red
arrow 363.9 21.1 355.5 29.5 red
text 388 52.4 "the skin pulls inwards" left size=6.8
text 388 43.4 "the drop becomes round" left size=6.8
:::

**Surface tension** σ is the tensile force per unit length of a line on the surface. Unit: **N/m**. It is also the energy per unit area of surface (J/m^{2}). For water in contact with air at 20 °C, σ = 0.0725 N/m; for mercury about 0.48 N/m. It falls when the temperature rises, and soap makes it smaller.

**Effects:** small drops are round, a dry needle floats on water, insects walk on water, and water rises in soil and in narrow tubes.

**Pressure inside a drop, a bubble and a jet.** Cut the body into two halves. The pressure force on the cut area is balanced by the surface tension along the edge of the cut.

:::fig Forces on one half of a drop, a bubble and a jet
type: draw
size: 460 107
poly 70 91.6 63.4 90.9 57 89 51.1 85.9 46 81.6 41.7 76.5 38.6 70.6 36.7 64.2 36 57.6 36.7 51 38.6 44.6 41.7 38.7 46 33.6 51.1 29.3 57 26.2 63.4 24.3 70 23.6 thin fill=blue
arrow 54 35.6 69 35.6 navy
arrow 54 46.6 69 46.6 navy
arrow 54 57.6 69 57.6 navy
arrow 54 68.6 69 68.6 navy
arrow 54 79.6 69 79.6 navy
arrow 70 91.6 94 91.6 red
arrow 70 23.6 94 23.6 red
text 100 89 "surface tension" left size=6.8
text 74 55 "pressure p" left size=6.8
text 66 7 "liquid drop" center bold size=7.4
dim 26.0 23.6 26.0 91.6 ""
text 21 55 "d" right size=7
poly 225 91.6 218.4 90.9 212 89 206.1 85.9 201 81.6 196.7 76.5 193.6 70.6 191.7 64.2 191 57.6 191.7 51 193.6 44.6 196.7 38.7 201 33.6 206.1 29.3 212 26.2 218.4 24.3 225 23.6 thin fill=blue
poly 225 85.6 219.5 85.1 214.3 83.5 209.4 80.9 205.2 77.4 201.7 73.2 199.1 68.3 197.5 63.1 197 57.6 197.5 52.1 199.1 46.9 201.7 42 205.2 37.8 209.4 34.3 214.3 31.7 219.5 30.1 225 29.6 thin fill=white
arrow 211 35.6 224 35.6 navy
arrow 211 46.6 224 46.6 navy
arrow 211 57.6 224 57.6 navy
arrow 211 68.6 224 68.6 navy
arrow 211 79.6 224 79.6 navy
arrow 225 91.6 249 91.6 red
arrow 225 85.6 249 85.6 red
arrow 225 29.6 249 29.6 red
arrow 225 23.6 249 23.6 red
text 255 86 "surface tension" left size=6.8
text 229 55 "pressure p" left size=6.8
text 221 7 "soap bubble" center bold size=7.4
dim 181.0 23.6 181.0 91.6 ""
text 176 55 "d" right size=7
poly 370 35.6 430 35.6 430 79.6 370 79.6 thin fill=blue
line 370 35.6 430 35.6 red
line 370 79.6 430 79.6 red
dim 370.0 91.6 430.0 91.6 ""
text 400 95 "L" center size=7
dim 362.0 35.6 362.0 79.6 ""
text 357 55 "d" right size=7
text 400 55 "pressure p" center size=6.8
text 400 7 "half of a jet" center bold size=7.4
text 400 24 "surface tension on 2L" center size=6.6
:::

| Body | Pressure force | Force of surface tension | Pressure inside above the outside |
|---|---|---|---|
| **Liquid drop** of diameter d | p × πd^{2}/4 | σ × πd | **p = 4σ/d** |
| **Soap bubble** (two surfaces, inside and outside) | p × πd^{2}/4 | σ × 2πd | **p = 8σ/d** |
| **Liquid jet** of diameter d and length L | p × dL | σ × 2L | **p = 2σ/d** |

The smaller the drop, the larger is the pressure inside.

:::note Example 5 (drop and bubble)
(a) Find the pressure in a water drop of 0.05 mm diameter, σ = 0.0725 N/m. (b) The pressure in a soap bubble of 50 mm diameter is 2.5 N/m^{2} above the atmosphere. Find σ.
(a) p = 4σ/d = 4 × 0.0725/(0.05 × 10^{−3}) = **5800 N/m^{2}**.
(b) σ = pd/8 = 2.5 × 0.05/8 = **0.0156 N/m**.
:::

# 1.5 Capillarity

**Capillarity** is the rise or fall of a liquid in a narrow tube when the tube stands in the liquid. It depends on two forces between molecules:

- **Cohesion:** attraction between molecules of the same liquid.
- **Adhesion:** attraction between the molecules of the liquid and of the wall.

If adhesion is stronger (water and glass), the liquid **wets** the wall and **rises**. If cohesion is stronger (mercury and glass), the liquid **falls** in the tube.

:::fig Capillary rise of water and capillary fall of mercury
type: draw
size: 460 150
poly 32 17.6 148 17.6 148 57.6 32 57.6 thin fill=blue
pline 32.0 71.6 32.0 17.6 148.0 17.6 148.0 71.6 thick
poly 81 23.6 99 23.6 99 100.6 97.5 98.5 96 96.7 94.5 95.4 93 94.4 91.5 93.8 90 93.6 88.5 93.8 87 94.4 85.5 95.4 84 96.7 82.5 98.5 81 100.6 thin fill=blue
line 81 23.6 81 129.6 thick
line 99 23.6 99 129.6 thick
poly 46.6 63.4 53.4 63.4 50 57.6 thin fill=white
line 46.9 55.4 53.1 55.4 thin
line 48.5 53.8 51.5 53.8 thin
dim 120.0 57.6 120.0 93.6 ""
text 125 73 "h" left size=7.4
line 99 93.6 124 93.6 cons
text 90 7 "water: rise" center bold size=7.4
dim 81.0 135.6 99.0 135.6 ""
text 90 138 "d" center size=7
arrow 81 100.6 86 120.6 red
arrow 99 100.6 94 120.6 red
text 103 115 "surface tension, angle θ with the wall" left size=6.6
poly 242 17.6 358 17.6 358 57.6 242 57.6 thin fill=grey
pline 242.0 71.6 242.0 17.6 358.0 17.6 358.0 71.6 thick
poly 291 23.6 309 23.6 309 57.6 291 57.6 thin fill=white
poly 291 23.6 309 23.6 309 22.6 307.5 24.7 306 26.5 304.5 27.8 303 28.8 301.5 29.4 300 29.6 298.5 29.4 297 28.8 295.5 27.8 294 26.5 292.5 24.7 291 22.6 thin fill=grey
line 291 23.6 291 129.6 thick
line 309 23.6 309 129.6 thick
poly 256.6 63.4 263.4 63.4 260 57.6 thin fill=white
line 256.9 55.4 263.1 55.4 thin
line 258.5 53.8 261.5 53.8 thin
dim 330.0 29.6 330.0 57.6 ""
text 335 41 "h" left size=7.4
line 309 29.6 334 29.6 cons
text 300 7 "mercury: fall" center bold size=7.4
dim 291.0 135.6 309.0 135.6 ""
text 300 138 "d" center size=7
text 366 45 "cohesion is stronger" left size=6.6
text 366 36 "than adhesion" left size=6.6
:::

**Expression for the capillary rise.** Let h be the rise, d the diameter of the tube and θ the angle of contact.

Weight of the liquid raised = (πd^{2}/4) × h × ρg

Vertical part of the force of surface tension = σ × πd × cos θ

Both are equal, so:

:::panel
h = 4σ cos θ/(ρ g d)
Water and clean glass: θ = 0°, h = 4σ/(ρgd). Mercury and glass: θ = about 130° to 140°, h is negative (fall).
:::

The rise is inversely proportional to the diameter. So the glass tubes of manometers should be at least about 10 mm wide.

:::note Example 6 (capillary rise and fall)
A glass tube has a diameter of 3 mm. Find the capillary effect in (a) water, σ = 0.0725 N/m, θ = 0°; (b) mercury, σ = 0.48 N/m, θ = 130°. (c) What is the smallest diameter if the rise of water must not exceed 2 mm?
(a) h = 4 × 0.0725/(9810 × 0.003) = 9.85 × 10^{−3} m = **9.85 mm** rise.
(b) h = 4 × 0.48 × cos 130°/(13 600 × 9.81 × 0.003) = **−3.08 mm**, a fall.
(c) d = 4σ/(ρgh) = 4 × 0.0725/(9810 × 0.002) = 0.01478 m = **14.8 mm**.
:::

# 1.6 Pascal's Law

**Pressure** is the normal force per unit area: p = F/A. Unit: **N/m^{2} = pascal (Pa)**; 1 bar = 10^{5} Pa.

**Pascal's law:** the pressure at a point in a fluid at rest is **the same in all directions**.

:::fig Forces on a small wedge of fluid at rest (width 1)
type: draw
size: 460 128.9
poly 180.0 45 292.0 45 180.0 119 thin fill=blue
arrow 134.0 82 178.0 82 navy
text 130.0 79.4 "px × dy × 1" right size=7.2
arrow 236.0 7 236.0 43 navy
text 241.0 10.4 "py × dx × 1" left size=7.2
arrow 259.2 117 237.1 83.7 red
text 260.8 116.9 "pz × ds × 1" left size=7.2
arrow 212.0 71 212.0 51 gold
text 216.0 60.4 "weight" left size=6.6
text 184.0 64.4 "dy" left size=7
text 258.0 48.4 "dx" center size=7
text 252.0 78.4 "ds" left size=7
pline 180.0 101 180.7 101 181.5 101.1 182.2 101.1 182.9 101.2 183.7 101.4 184.4 101.5 185.1 101.7 185.8 102 186.5 102.2 187.2 102.5 187.9 102.8 188.5 103.1 189.2 103.5 189.8 103.9 thin
text 187.1 92.4 "θ" center size=6.8
:::

**Proof.** Take a very small wedge of fluid around the point, with sides dx, dy and ds, and width 1 (perpendicular to the paper). The angle of the wedge is θ. The forces on it are:

- on the vertical face: p_{x} × dy × 1
- on the horizontal face: p_{y} × dx × 1
- on the inclined face: p_{z} × ds × 1
- the weight of the wedge: (dx dy/2) × 1 × ρg

**Horizontal forces:** p_{x} dy − p_{z} ds cos θ = 0. From the figure, ds cos θ = dy, so **p_{x} = p_{z}**.

**Vertical forces:** p_{y} dx − p_{z} ds sin θ − (dx dy/2) ρg = 0. Here ds sin θ = dx. The product dx dy is very small and can be neglected, so **p_{y} = p_{z}**.

Therefore p_{x} = p_{y} = p_{z}. Since the angle θ was arbitrary, the pressure is the same in all directions.

**Transmission of pressure.** A pressure applied to an enclosed fluid at rest is transmitted **undiminished to every part** of the fluid and to the walls. The hydraulic press, the hydraulic jack, the lift and the brakes of cars use this law.

:::fig Hydraulic press
type: draw
size: 460 139
poly 60 7 330 7 330 57 230 57 230 23 96 23 96 63 60 63 thin fill=blue
pline 60.0 95 60.0 7 330.0 7 330.0 95 thick
pline 96.0 95 96.0 23 230.0 23 230.0 95 thick
poly 60.5 63 95.5 63 95.5 75 60.5 75 thin fill=grey
poly 74 74 82 74 82 104 74 104 thin fill=grey
poly 230.5 57 329.5 57 329.5 71 230.5 71 thin fill=grey
poly 250 71 310 71 310 105 250 105 thin fill=cream
text 280 84.8 "W" center size=9
arrow 78 133 78 106 red
text 84 124.4 "force F" left size=7
text 54 66.4 "plunger, area a" right size=6.8
text 337 61.4 "ram, area A" left size=6.8
text 165 12.4 "the same pressure p everywhere" center size=6.8
text 337 88.4 "load" left size=6.8
arrow 68 47 68 61 navy
arrow 78 47 78 61 navy
arrow 88 47 88 61 navy
arrow 245 39 245 55 navy
arrow 262 39 262 55 navy
arrow 280 39 280 55 navy
arrow 298 39 298 55 navy
arrow 315 39 315 55 navy
text 395 24.4 "p = F/a = W/A" center bold size=7.6
text 395 12.4 "W = F × A/a" center bold size=7.6
:::

:::note Example 7 (hydraulic press)
A hydraulic press has a ram of 250 mm and a plunger of 40 mm diameter. Find the load that is lifted when a force of 400 N acts on the plunger.
Pressure under the plunger = 400/(π/4 × 0.04^{2}) = 318.3 × 10^{3} N/m^{2}. The same pressure acts under the ram.
W = 318.3 × 10^{3} × π/4 × 0.25^{2} = 15 625 N = **15.6 kN**. (Check: 400 × (250/40)^{2} = 15 625 N.)
:::

# 1.7 Hydrostatic Law

**Hydrostatic law:** the rate of increase of pressure in the vertically downward direction is equal to the **specific weight** of the fluid at that point.

:::fig Forces on a small cylinder of fluid at rest
type: draw
size: 460 130.4
poly 40 7 320 7 320 115 40 115 thin fill=blue
poly 66.6 120.8 73.4 120.8 70 115 thin fill=white
line 66.9 112.8 73.1 112.8 thin
line 68.5 111.2 71.5 111.2 thin
text 82 118.4 "free surface" left size=6.8
ellipse 180 45 22 5 thin fill=cream
poly 158 45 202 45 202 77 158 77 thin fill=cream
ellipse 180 77 22 5 thin fill=cream
arrow 180 105 180 83 navy
text 185 93.4 "p dA" left size=7
arrow 180 13 180 39 navy
text 185 18.4 "(p + (∂p/∂Z) dZ) dA" left size=7
arrow 180 67 180 51 red
text 206 56.4 "weight ρg dA dZ" left size=6.8
dim 130.0 77 130.0 115 ""
text 125 93.4 "Z" right size=7.4
dim 130.0 45 130.0 77 ""
text 125 58.4 "dZ" right size=7.4
line 126 77 158 77 cons
line 126 45 158 45 cons
:::

**Proof.** Take a small vertical cylinder of fluid with the area dA and the height dZ, in a fluid at rest. Z is measured downwards from the free surface. The vertical forces are:

- on the top: p dA, downwards
- on the bottom: (p + (∂p/∂Z) dZ) dA, upwards
- the weight: ρg dA dZ, downwards

The pressures on the curved side are horizontal and balance each other. For equilibrium:

p dA − (p + (∂p/∂Z) dZ) dA + ρg dA dZ = 0

(∂p/∂Z) dZ dA = ρg dA dZ

:::panel
∂p/∂Z = ρg = γ
After integration, with p = 0 (gauge) at the free surface: p = ρ g Z. The pressure head is Z = p/(ρg).
:::

So the pressure at a depth depends only on the **depth** and on the **liquid**, not on the shape of the vessel. **Pressure head** is the height of a column of the liquid that gives this pressure. 1 atmosphere = 101.3 kN/m^{2} = 760 mm of mercury = 10.33 m of water.

For two liquids with the same pressure: S_{1} h_{1} = S_{2} h_{2}.

:::note Example 8 (two liquids in a tank)
An open tank holds water 1.5 m deep and above it 2 m of oil with S = 0.85. Find the pressure at the interface and at the bottom.
Interface: p = 0.85 × 9.81 × 2 = **16.68 kN/m^{2}**. Bottom: p = 16.68 + 9.81 × 1.5 = **31.39 kN/m^{2}**.
:::

## 1.7.1 Absolute, gauge and vacuum pressure

:::fig Absolute, gauge and vacuum pressure
type: draw
size: 460 114
line 60 9.6 400 9.6 thick
text 404 7 "complete vacuum" left size=6.8
line 60 61.6 400 61.6 dash
text 404 63 "pressure of the" left size=6.8
text 404 54 "atmosphere" left size=6.8
line 110 97.6 190 97.6 thick
text 150 102 "pressure A" center bold size=7
line 250 33.6 330 33.6 thick
text 290 38 "pressure B" center bold size=7
dim 125.0 61.6 125.0 97.6 ""
text 121 77 "gauge" right size=7
dim 180.0 9.6 180.0 97.6 ""
text 184 51 "absolute" left size=7
dim 265.0 33.6 265.0 61.6 ""
text 261 45 "vacuum" right size=7
dim 318.0 9.6 318.0 33.6 ""
text 322 19 "absolute" left size=7
dim 80.0 9.6 80.0 61.6 ""
text 76 33 "atmosphere" right size=7
:::

- **Absolute pressure** is measured above a complete vacuum.
- **Gauge pressure** is measured above the pressure of the atmosphere. Most gauges show this.
- **Vacuum pressure** is the amount by which a pressure is below the atmosphere.

:::panel
Absolute pressure = atmospheric pressure + gauge pressure
Vacuum pressure = atmospheric pressure − absolute pressure
:::

:::note Example 9 (absolute pressure)
A barometer reads 720 mm of mercury. Find the absolute pressure (a) where a vacuum gauge reads 40 kN/m^{2}, (b) at 5 m below the surface of a lake.
Atmosphere: 13.6 × 9.81 × 0.72 = 96.06 kN/m^{2}.
(a) 96.06 − 40 = **56.06 kN/m^{2}**. (b) 96.06 + 9.81 × 5 = **145.1 kN/m^{2}**.
:::

# 1.8 Measurement of Pressure: Simple Manometers

**Manometers** measure pressure by balancing it with a column of liquid. **Mechanical gauges** (Bourdon tube, diaphragm, bellows, dead-weight gauge) use an elastic part or a weight.

| Manometers | Mechanical gauges |
|---|---|
| Accurate, simple, cheap, no calibration | Portable, direct reading on a dial |
| For low and medium pressures | For high pressures |
| Slow, glass can break, bulky | Need calibration from time to time |

**Method for all manometer problems.** Start at one end. Go through the tube to the other end. **Add** ρgh (or S × h in metres of water) when you go **down**, and **subtract** it when you go **up**. The pressure is the same at the same level in the **same continuous liquid at rest**.

A **simple manometer** measures the pressure at one point. One end is connected to the point, the other end is open.

:::fig Simple manometers
type: draw
size: 460 133.6
poly 8 31.6 92 31.6 92 55.6 8 55.6 thin fill=blue
poly 46 55.6 54 55.6 54 105.6 46 105.6 thin fill=blue
line 8 55.6 46 55.6 navy
line 54 55.6 92 55.6 navy
line 8 31.6 92 31.6 navy
line 46 55.6 46 127.6 navy
line 54 55.6 54 127.6 navy
poly 47.6 109.7 52.4 109.7 50 105.6 thin fill=white
line 47.8 103.4 52.2 103.4 thin
line 48.9 101.8 51.1 101.8 thin
dim 72.0 43.6 72.0 105.6 ""
text 76 72 "h" left size=7
line 54 105.6 76 105.6 cons
text 28 41 "p" center bold size=7.4
text 50 7 "(a) piezometer" center bold size=7
poly 150 97.6 196 97.6 196 51.6 188 51.6 188 89.6 150 89.6 thin fill=blue
pline 150.0 97.6 196.0 97.6 196.0 51.6 thick
pline 188.0 51.6 188.0 89.6 150.0 89.6 thick
circle 150.0 93.6 11.0 thick fill=blue
poly 188 51.6 188 41.6 188.5 36.9 189.8 32.4 192 28.3 195 24.6 198.7 21.6 202.8 19.4 207.3 18.1 212 17.6 216.7 18.1 221.2 19.4 225.3 21.6 229 24.6 232 28.3 234.2 32.4 235.5 36.9 236 41.6 236 105.6 228 105.6 228 41.6 227.7 38.5 226.8 35.5 225.3 32.7 223.3 30.3 220.9 28.3 218.1 26.8 215.1 25.9 212 25.6 208.9 25.9 205.9 26.8 203.1 28.3 200.7 30.3 198.7 32.7 197.2 35.5 196.3 38.5 196 41.6 196 51.6 thin fill=grey
pline 188.0 97.6 188.0 41.6 188.5 36.9 189.8 32.4 192.0 28.3 195.0 24.6 198.7 21.6 202.8 19.4 207.3 18.1 212.0 17.6 216.7 18.1 221.2 19.4 225.3 21.6 229.0 24.6 232.0 28.3 234.2 32.4 235.5 36.9 236.0 41.6 236.0 127.6 thick
pline 196.0 97.6 196.0 41.6 196.3 38.5 197.2 35.5 198.7 32.7 200.7 30.3 203.1 28.3 205.9 26.8 208.9 25.9 212.0 25.6 215.1 25.9 218.1 26.8 220.9 28.3 223.3 30.3 225.3 32.7 226.8 35.5 227.7 38.5 228.0 41.6 228.0 127.6 thick
poly 229.6 109.7 234.4 109.7 232 105.6 thin fill=white
line 229.8 103.4 234.2 103.4 thin
line 230.9 101.8 233.1 101.8 thin
line 180 51.6 272 51.6 center
text 276 49 "X" left size=7
text 176 49 "X" right size=7
dim 170.0 51.6 170.0 93.6 ""
text 166 70 "h1" right size=7
line 162 93.6 188 93.6 cons
line 236 105.6 258 105.6 cons
dim 252.0 51.6 252.0 105.6 ""
text 256 76 "h2" left size=7
text 208 7 "(b) gauge pressure" center bold size=7
poly 322 117.6 368 117.6 368 89.6 360 89.6 360 109.6 322 109.6 thin fill=blue
pline 322.0 117.6 368.0 117.6 368.0 89.6 thick
pline 360.0 89.6 360.0 109.6 322.0 109.6 thick
circle 322.0 113.6 11.0 thick fill=blue
poly 360 89.6 360 41.6 360.5 36.9 361.8 32.4 364 28.3 367 24.6 370.7 21.6 374.8 19.4 379.3 18.1 384 17.6 388.7 18.1 393.2 19.4 397.3 21.6 401 24.6 404 28.3 406.2 32.4 407.5 36.9 408 41.6 408 45.6 400 45.6 400 41.6 399.7 38.5 398.8 35.5 397.3 32.7 395.3 30.3 392.9 28.3 390.1 26.8 387.1 25.9 384 25.6 380.9 25.9 377.9 26.8 375.1 28.3 372.7 30.3 370.7 32.7 369.2 35.5 368.3 38.5 368 41.6 368 89.6 thin fill=grey
pline 360.0 97.6 360.0 41.6 360.5 36.9 361.8 32.4 364.0 28.3 367.0 24.6 370.7 21.6 374.8 19.4 379.3 18.1 384.0 17.6 388.7 18.1 393.2 19.4 397.3 21.6 401.0 24.6 404.0 28.3 406.2 32.4 407.5 36.9 408.0 41.6 408.0 123.6 thick
pline 368.0 97.6 368.0 41.6 368.3 38.5 369.2 35.5 370.7 32.7 372.7 30.3 375.1 28.3 377.9 26.8 380.9 25.9 384.0 25.6 387.1 25.9 390.1 26.8 392.9 28.3 395.3 30.3 397.3 32.7 398.8 35.5 399.7 38.5 400.0 41.6 400.0 123.6 thick
poly 401.6 49.7 406.4 49.7 404 45.6 thin fill=white
line 401.8 43.4 406.2 43.4 thin
line 402.9 41.8 405.1 41.8 thin
line 346 45.6 444 45.6 center
text 448 43 "X" left size=7
text 342 43 "X" right size=7
dim 350.0 89.6 350.0 113.6 ""
text 346 99 "h1" right size=7
line 346 89.6 360 89.6 cons
dim 350.0 45.6 350.0 89.6 ""
text 346 65 "h2" right size=7
text 380 7 "(c) vacuum" center bold size=7
:::

**(1) Piezometer.** A vertical glass tube is connected to the pipe. The liquid rises to the height h, so **p = ρgh**. It is only for small positive pressures of liquids. It cannot measure a vacuum or the pressure of a gas.

**(2) U-tube manometer.** A bent tube contains a heavy liquid, usually mercury. S_{1} is the specific gravity of the light liquid, S_{2} of the heavy liquid.

- **Gauge pressure** (figure b). The level XX is the lower surface of the mercury. h_{1} is the height of the light liquid above XX, h_{2} is the height of the mercury above XX in the open limb. The pressures at XX in both limbs are equal: p + ρ_{1}gh_{1} = ρ_{2}gh_{2}.
- **Vacuum** (figure c). The mercury stands higher in the limb at the pipe. At the level XX: p + ρ_{1}gh_{1} + ρ_{2}gh_{2} = 0.

:::panel
Gauge pressure: p = ρ_{2} g h_{2} − ρ_{1} g h_{1}, in metres of water: h = S_{2} h_{2} − S_{1} h_{1}
Vacuum: p = −(ρ_{2} g h_{2} + ρ_{1} g h_{1})
:::

:::note Example 10 (U-tube, gauge pressure)
The right limb of a mercury U-tube is open. The left limb is connected to a pipe with a liquid of S = 0.9. The centre of the pipe is 120 mm below the mercury level in the right limb. The difference of the mercury levels is 200 mm. Find the pressure in the pipe.
h_{2} = 0.2 m. The pipe is 200 − 120 = 80 mm above the lower mercury level, so h_{1} = 0.08 m.
h = 13.6 × 0.2 − 0.9 × 0.08 = 2.648 m of water. p = 9.81 × 2.648 = **25.98 kN/m^{2}**.
:::

:::note Example 11 (U-tube, vacuum)
A pipe carries water. The mercury in the limb at the pipe stands 250 mm above the level in the open limb and 150 mm below the centre of the pipe. Find the pressure.
p = −(9.81 × 0.15 + 13.6 × 9.81 × 0.25) = −(1.47 + 33.35) = **−34.83 kN/m^{2}** (vacuum).
:::

**(3) Single column manometer.** One limb is replaced by a **reservoir** with an area A that is about 100 times the area a of the tube. The level in the reservoir changes very little, so only **one reading** is needed. The tube can be vertical or inclined. An **inclined** tube is more sensitive, because the liquid moves a longer distance L for the same height: h_{2} = L sin θ.

:::fig Single column manometers: XX original level, YY new level in the reservoir
type: draw
size: 460 129.6
poly 56 109.6 102 109.6 102 53.6 94 53.6 94 101.6 56 101.6 thin fill=blue
pline 56.0 109.6 102.0 109.6 102.0 53.6 thick
pline 94.0 53.6 94.0 101.6 56.0 101.6 thick
circle 56.0 105.6 11.0 thick fill=blue
poly 72 25.6 132 25.6 132 51.6 72 51.6 thin fill=grey
poly 72 51.6 132 51.6 132 61.6 72 61.6 thin fill=blue
pline 94.0 61.6 72.0 61.6 72.0 25.6 132.0 25.6 navy
pline 102.0 61.6 132.0 61.6 132.0 37.6 navy
line 42 57.6 168 57.6 dash
line 42 51.6 168 51.6 center
text 39 57 "X" right size=6.6
text 39 47 "Y" right size=6.6
poly 132 29.6 156 29.6 156 109.6 149 109.6 149 36.6 132 36.6 thin fill=grey
pline 132.0 29.6 156.0 29.6 156.0 123.6 navy
pline 132.0 36.6 149.0 36.6 149.0 123.6 navy
dim 176.0 57.6 176.0 109.6 ""
text 180 81 "h2" left size=7
line 156 109.6 180 109.6 cons
text 104 7 "(a) vertical tube" center bold size=7
dim 80.0 57.6 80.0 105.6 ""
text 76 81 "h1" right size=7
poly 262 109.6 308 109.6 308 53.6 300 53.6 300 101.6 262 101.6 thin fill=blue
pline 262.0 109.6 308.0 109.6 308.0 53.6 thick
pline 300.0 53.6 300.0 101.6 262.0 101.6 thick
circle 262.0 105.6 11.0 thick fill=blue
poly 278 25.6 338 25.6 338 51.6 278 51.6 thin fill=grey
poly 278 51.6 338 51.6 338 61.6 278 61.6 thin fill=blue
pline 300.0 61.6 278.0 61.6 278.0 25.6 338.0 25.6 navy
pline 308.0 61.6 338.0 61.6 338.0 37.6 navy
line 248 57.6 438 57.6 dash
line 248 51.6 438 51.6 center
text 245 57 "X" right size=6.6
text 245 47 "Y" right size=6.6
poly 338 29.6 350 29.6 446.2 78.6 443.1 84.9 346.8 35.8 338 36.6 thin fill=grey
pline 338.0 29.6 350.0 29.6 465.8 88.6 navy
pline 338.0 36.6 346.8 35.8 462.7 94.9 navy
text 366 7 "(b) inclined tube" center bold size=7
dim 393.3 67.4 439.9 91.1 ""
text 412.9 83.8 "L" center size=7.2
pline 384.0 29.6 384.0 30.7 383.9 31.9 383.8 33 383.7 34.2 383.5 35.3 383.3 36.4 383.1 37.5 382.8 38.6 382.5 39.7 382.1 40.8 381.7 41.9 381.3 43 380.8 44 380.3 45 thin
text 389.9 36.6 "θ" center size=6.8
line 350 29.6 392 29.6 cons
dim 286.0 57.6 286.0 105.6 ""
text 282 81 "h1" right size=7
text 80 39 "A" center size=7
text 286 39 "A" center size=7
:::

When the pressure acts, the level in the reservoir falls by Δh. The volume that leaves the reservoir enters the tube: A Δh = a h_{2}, so Δh = a h_{2}/A. The pressures at the new level YY are equal:

p + ρ_{1}g(Δh + h_{1}) = ρ_{2}g(Δh + h_{2})

:::panel
p = (a h_{2}/A)(ρ_{2} g − ρ_{1} g) + h_{2} ρ_{2} g − h_{1} ρ_{1} g
If a/A is very small: p = h_{2} ρ_{2} g − h_{1} ρ_{1} g. For an inclined tube put h_{2} = L sin θ.
:::

:::note Example 12 (single column manometer)
The area of the reservoir is 100 times the area of the tube. The pipe has a liquid with S = 0.8 and its centre is 200 mm above the original mercury level. The mercury rises by 400 mm in the tube. Find the pressure.
h = (1/100) × 0.4 × (13.6 − 0.8) + 0.4 × 13.6 − 0.2 × 0.8 = 0.0512 + 5.44 − 0.16 = 5.331 m of water.
p = 9.81 × 5.331 = **52.3 kN/m^{2}**.
:::

# 1.9 Differential Manometers

A **differential manometer** measures the **difference of pressure** between two points of a pipe or of two pipes.

:::fig Differential manometers
type: draw
size: 460 144.6
poly 60 111.6 108 111.6 108 55.6 100 55.6 100 103.6 60 103.6 thin fill=blue
pline 60.0 111.6 108.0 111.6 108.0 55.6 thick
pline 100.0 55.6 100.0 103.6 60.0 103.6 thick
circle 60.0 107.6 11.0 thick fill=blue
poly 200 131.6 148 131.6 148 83.6 156 83.6 156 123.6 200 123.6 thin fill=cream
pline 200.0 131.6 148.0 131.6 148.0 83.6 thick
pline 156.0 83.6 156.0 123.6 200.0 123.6 thick
circle 200.0 127.6 11.0 thick fill=cream
poly 100 55.6 100 45.6 100.5 40.1 102.1 34.9 104.7 30 108.2 25.8 112.4 22.3 117.3 19.7 122.5 18.1 128 17.6 133.5 18.1 138.7 19.7 143.6 22.3 147.8 25.8 151.3 30 153.9 34.9 155.5 40.1 156 45.6 156 83.6 148 83.6 148 45.6 147.6 41.7 146.5 37.9 144.6 34.5 142.1 31.5 139.1 29 135.7 27.1 131.9 26 128 25.6 124.1 26 120.3 27.1 116.9 29 113.9 31.5 111.4 34.5 109.5 37.9 108.4 41.7 108 45.6 108 55.6 thin fill=grey
pline 100.0 99.6 100.0 45.6 100.5 40.1 102.1 34.9 104.7 30 108.2 25.8 112.4 22.3 117.3 19.7 122.5 18.1 128.0 17.6 133.5 18.1 138.7 19.7 143.6 22.3 147.8 25.8 151.3 30 153.9 34.9 155.5 40.1 156.0 45.6 156.0 123.6 thick
pline 108.0 99.6 108.0 45.6 108.4 41.7 109.5 37.9 111.4 34.5 113.9 31.5 116.9 29 120.3 27.1 124.1 26 128.0 25.6 131.9 26 135.7 27.1 139.1 29 142.1 31.5 144.6 34.5 146.5 37.9 147.6 41.7 148.0 45.6 148.0 123.6 thick
text 60 105 "A" center bold size=7.4
text 200 125 "B" center bold size=7.4
line 74 55.6 236 55.6 center
text 71 53 "X" right size=7
text 240 53 "X" left size=7
dim 170.0 55.6 170.0 83.6 ""
text 174 67 "h" left size=7
line 156 83.6 196 83.6 cons
dim 220.0 83.6 220.0 127.6 ""
text 224 103 "x" left size=7
line 196 83.6 224 83.6 cons
line 211 127.6 224 127.6 cons
dim 40.0 107.6 40.0 127.6 ""
text 36 115 "y" right size=7
line 36 127.6 189 127.6 cons
line 36 107.6 49 107.6 cons
text 130 7 "(a) U-tube with mercury" center bold size=7
poly 300 29.6 344 29.6 344 103.6 336 103.6 336 37.6 300 37.6 thin fill=blue
pline 300.0 29.6 344.0 29.6 344.0 103.6 thick
pline 336.0 103.6 336.0 37.6 300.0 37.6 thick
circle 300.0 33.6 11.0 thick fill=blue
poly 430 29.6 386 29.6 386 75.6 394 75.6 394 37.6 430 37.6 thin fill=blue
pline 430.0 29.6 386.0 29.6 386.0 75.6 thick
pline 394.0 75.6 394.0 37.6 430.0 37.6 thick
circle 430.0 33.6 11.0 thick fill=blue
poly 336 103.6 336 109.6 336.6 115.3 338.2 120.7 340.9 125.7 344.5 130.1 348.9 133.7 353.9 136.4 359.3 138 365 138.6 370.7 138 376.1 136.4 381.1 133.7 385.5 130.1 389.1 125.7 391.8 120.7 393.4 115.3 394 109.6 394 75.6 386 75.6 386 109.6 385.6 113.7 384.4 117.6 382.5 121.3 379.8 124.4 376.7 127.1 373 129 369.1 130.2 365 130.6 360.9 130.2 357 129 353.3 127.1 350.2 124.4 347.5 121.3 345.6 117.6 344.4 113.7 344 109.6 344 103.6 thin fill=cream
pline 336.0 37.6 336.0 109.6 336.6 115.3 338.2 120.7 340.9 125.7 344.5 130.1 348.9 133.7 353.9 136.4 359.3 138 365.0 138.6 370.7 138 376.1 136.4 381.1 133.7 385.5 130.1 389.1 125.7 391.8 120.7 393.4 115.3 394.0 109.6 394.0 37.6 thick
pline 344.0 37.6 344.0 109.6 344.4 113.7 345.6 117.6 347.5 121.3 350.2 124.4 353.3 127.1 357.0 129 360.9 130.2 365.0 130.6 369.1 130.2 373.0 129 376.7 127.1 379.8 124.4 382.5 121.3 384.4 117.6 385.6 113.7 386.0 109.6 386.0 37.6 thick
text 300 31 "A" center bold size=7.4
text 430 31 "B" center bold size=7.4
dim 406.0 75.6 406.0 103.6 ""
text 410 87 "h" left size=7
line 344 103.6 410 103.6 cons
line 394 75.6 410 75.6 cons
text 365 7 "(b) inverted U-tube with light oil" center bold size=7
text 365 121 "oil" center size=6.8
:::

**(1) U-tube differential manometer** (heavy liquid at the bottom). It is used for larger differences.

*Two pipes at different levels* (figure a). Take the level XX at the lower mercury surface, in the limb of pipe A. x is the height of B above the mercury level in the right limb, y is the difference of level between A and B (A is lower), h is the difference of the mercury levels. With the liquid S_{1} in A and S_{2} in B, and S_{g} of the heavy liquid:

p_{A} + ρ_{1}g(h + x − y) = p_{B} + ρ_{2}gx + ρ_{g}gh

**p_{A} − p_{B} = ρ_{g}gh + ρ_{2}gx − ρ_{1}g(h + x − y)**

*Both points at the same level with the same liquid* (y = 0, ρ_{1} = ρ_{2}):

:::panel
p_{A} − p_{B} = g h (ρ_{g} − ρ_{1}), or in metres of the flowing liquid: h (S_{g}/S_{1} − 1)
:::

**(2) Inverted U-tube differential manometer** (light liquid at the top, figure b). It is used for **small** differences where accuracy is important. For two points at the same level with the same liquid:

:::panel
p_{A} − p_{B} = g h (ρ_{1} − ρ_{l}), or in metres of the flowing liquid: h (1 − S_{l}/S_{1})
:::

Both formulas give the number that is needed for the venturimeter and the orifice meter in Module 2.

:::note Example 13 (pipes at different levels)
Pipe A has water, pipe B has oil of S = 0.85. The mercury level in the limb of A is 2.0 m below A. The mercury level in the limb of B is 180 mm higher and 320 mm below B. Find p_{A} − p_{B}.
From A down to the lower mercury level: p_{A} + 2.0 (metres of water). From B down to the same level: p_{B} + 0.85 × 0.32 + 13.6 × 0.18 = p_{B} + 0.272 + 2.448.
(p_{A} − p_{B})/(9.81) = 2.72 − 2.0 = 0.72 m of water. p_{A} − p_{B} = **7.06 kN/m^{2}**.
:::

:::note Example 14 (inverted U-tube)
An inverted U-tube with oil of S = 0.8 is connected to two points A and B of a level water pipe. The water stands 400 mm above A and 250 mm above B. Find p_{A} − p_{B}.
h = 400 − 250 = 150 mm. p_{A} − p_{B} = h (1 − 0.8) = 0.15 × 0.2 = 0.03 m of water = 1000 × 9.81 × 0.03 = **294 N/m^{2}**.
Check: p_{A} − 0.4 = p_{B} − 0.25 − 0.8 × 0.15, so p_{A} − p_{B} = 0.4 − 0.37 = 0.03 m.
:::

# 1.10 Total Pressure and Centre of Pressure

- **Total pressure** F is the force of a fluid at rest on a surface. It always acts **normal** to the surface.
- **Centre of pressure** is the point where the total pressure acts. Its depth below the free surface is h*.

They are needed for the design of dams, lock gates, sluice gates, tanks and retaining walls.

**Horizontal surface.** All points have the same depth h, so the pressure is uniform: **F = ρgAh**, and it acts at the centroid.

## 1.10.1 Vertical plane surface

A plane surface of any shape has the area A. Its centroid G is at the depth **h_{c}**. P is the centre of pressure.

:::fig Plane surface standing vertically in a liquid
type: draw
size: 460 110.8
poly 30 7 330 7 330 99 30 99 thin fill=blue
line 20 99 340 99 navy
poly 56.6 104.8 63.4 104.8 60 99 thin fill=white
line 56.9 96.8 63.1 96.8 thin
line 58.5 95.2 61.5 95.2 thin
text 18 96.4 "O" right size=7.4
text 344 96.4 "O" left size=7.4
poly 196 77 222 65 226 41 206 19 174 21 160 43 168 67 thin fill=cream
poly 163.6 55 224 55 224.8 49 161.6 49 thin fill=pink
dot 194 44
dot 194 34
text 189 40.4 "G" right bold size=7
text 189 30.4 "P" right bold size=7
dim 140.0 52 140.0 99 ""
text 136 72.9 "h" right size=7
line 136 52 162 52 cons
dim 262.0 44 262.0 99 ""
text 266 68.9 "hc" left size=7
line 196 44 266 44 cons
dim 290.0 34 290.0 99 ""
text 294 63.9 "h*" left size=7
line 196 34 294 34 cons
text 230 49.4 "dh" left size=6.8
text 186 56.9 "b" center size=6.8
:::

**Total pressure.** Take a strip of the thickness dh and the width b at the depth h.

Pressure on the strip = ρgh. Force on the strip = dF = ρgh × b dh

F = ρg ∫ h b dh = ρg × (first moment of the area about the free surface) = ρg × A h_{c}

**Centre of pressure.** The moment of the total pressure about the free surface is equal to the sum of the moments of the forces on the strips:

F × h* = ∫ ρgh × b dh × h = ρg ∫ b h^{2} dh = ρg I_{o}

Here I_{o} is the second moment of area about the free surface OO. By the theorem of parallel axes I_{o} = I_{G} + A h_{c}^{2}. So:

ρg A h_{c} h* = ρg (I_{G} + A h_{c}^{2})

:::panel
F = ρ g A h_{c}
h* = I_{G}/(A h_{c}) + h_{c}
:::

**Conclusions:** the centre of pressure is always **below** the centroid; the distance between them becomes smaller when the depth increases; it does not depend on the density of the liquid.

| Shape | Area A | Centroid | I_{G} about the horizontal axis through G |
|---|---|---|---|
| **Rectangle** b × d | bd | d/2 | bd^{3}/12 |
| **Triangle**, base b, height h | bh/2 | h/3 from the base | bh^{3}/36 |
| **Circle**, diameter d | πd^{2}/4 | d/2 | πd^{4}/64 |
| **Trapezium**, parallel sides a (top) and b (bottom), height h | (a + b)h/2 | from the top: (a + 2b)/(a + b) × h/3 | (a^{2} + 4ab + b^{2}) h^{3}/(36(a + b)) |

**Pressure diagram.** For a vertical rectangular wall the pressure grows from zero at the surface to ρgH at the bottom. The area of this triangle gives the force per metre length, **F = ρgH^{2}/2**, and it acts at the centroid of the triangle, **2H/3 below the surface** (H/3 above the bottom).

:::fig Pressure on a vertical wall and its pressure diagram
type: draw
size: 460 118.6
poly 60 16.6 170 16.6 170 100.6 60 100.6 thin fill=blue
line 40 16.6 300 16.6 thick
line 45 16.6 40 11.6 cons
line 52 16.6 47 11.6 cons
line 59 16.6 54 11.6 cons
line 66 16.6 61 11.6 cons
line 73 16.6 68 11.6 cons
line 80 16.6 75 11.6 cons
line 87 16.6 82 11.6 cons
line 94 16.6 89 11.6 cons
line 101 16.6 96 11.6 cons
line 108 16.6 103 11.6 cons
line 115 16.6 110 11.6 cons
line 122 16.6 117 11.6 cons
line 129 16.6 124 11.6 cons
line 136 16.6 131 11.6 cons
line 143 16.6 138 11.6 cons
line 150 16.6 145 11.6 cons
line 157 16.6 152 11.6 cons
line 164 16.6 159 11.6 cons
line 171 16.6 166 11.6 cons
line 178 16.6 173 11.6 cons
line 185 16.6 180 11.6 cons
line 192 16.6 187 11.6 cons
line 199 16.6 194 11.6 cons
line 206 16.6 201 11.6 cons
line 213 16.6 208 11.6 cons
line 220 16.6 215 11.6 cons
line 227 16.6 222 11.6 cons
line 234 16.6 229 11.6 cons
line 241 16.6 236 11.6 cons
line 248 16.6 243 11.6 cons
line 255 16.6 250 11.6 cons
line 262 16.6 257 11.6 cons
line 269 16.6 264 11.6 cons
line 276 16.6 271 11.6 cons
line 283 16.6 278 11.6 cons
line 290 16.6 285 11.6 cons
line 297 16.6 292 11.6 cons
poly 170 16.6 182 16.6 182 112.6 170 112.6 thin fill=grey
poly 86.6 106.4 93.4 106.4 90 100.6 thin fill=white
line 86.9 98.4 93.1 98.4 thin
line 88.5 96.8 91.5 96.8 thin
text 190 62 "wall" left size=7
arrow 161.3 86.6 169 86.6 navy
arrow 152.6 72.6 169 72.6 navy
arrow 144 58.6 169 58.6 navy
arrow 135.3 44.6 169 44.6 navy
arrow 126.6 30.6 169 30.6 navy
arrow 117.9 18.1 169 18.1 navy
line 170 100.6 117.9 16.6 red
dim 48.0 16.6 48.0 100.6 ""
text 44 56 "H" right size=7
poly 290 100.6 290 16.6 380 16.6 thin fill=pink
text 335 7 "ρgH" center size=7.2
dim 278.0 16.6 278.0 100.6 ""
text 274 56 "H" right size=7
arrow 396 44.6 322 44.6 red
text 400 42 "F = ρgH²/2" left bold size=7.4
dim 368.0 16.6 368.0 44.6 ""
text 372 28 "H/3" left size=7
text 350 94 "pressure diagram" left bold size=7
:::

:::note Example 15 (rectangular plate, vertical)
A rectangular plate is 2 m wide and 3 m deep and stands vertically in water. Find the total pressure and the centre of pressure when the upper edge is (a) at the water surface, (b) 2.5 m below it.
A = 6 m^{2}. I_{G} = 2 × 3^{3}/12 = 4.5 m^{4}.
(a) h_{c} = 1.5 m. F = 9.81 × 6 × 1.5 = **88.29 kN**. h* = 4.5/(6 × 1.5) + 1.5 = **2.0 m**.
(b) h_{c} = 2.5 + 1.5 = 4 m. F = 9.81 × 6 × 4 = **235.4 kN**. h* = 4.5/(6 × 4) + 4 = **4.1875 m**.
:::

:::note Example 16 (triangular plate)
A triangular plate with a base of 4 m and a height of 3 m stands vertically in oil of S = 0.9, with its base at the free surface. Find the total pressure and the centre of pressure.
A = 4 × 3/2 = 6 m^{2}. h_{c} = 3/3 = 1 m. F = 0.9 × 9.81 × 6 × 1 = **52.97 kN**.
I_{G} = 4 × 3^{3}/36 = 3 m^{4}. h* = 3/(6 × 1) + 1 = **1.5 m**.
:::

:::note Example 17 (trapezoidal gate)
The vertical end of a channel is a trapezium, 4 m wide at the water surface and 2 m wide at the bottom, with a depth of 3 m. Find the total pressure and the centre of pressure.
A = (4 + 2) × 3/2 = 9 m^{2}. h_{c} = (4 + 2 × 2)/(4 + 2) × 3/3 = 1.333 m. F = 9.81 × 9 × 1.333 = **117.7 kN**.
I_{G} = (16 + 32 + 4) × 27/(36 × 6) = 6.5 m^{4}. h* = 6.5/(9 × 1.333) + 1.333 = **1.875 m**.
:::

:::note Example 18 (circular gate)
A circular opening of 1.2 m diameter in the vertical side of a tank is closed by a disc that can turn about its horizontal diameter. The centre is 3 m below the water surface. Find the force on the disc and the torque needed to keep it closed.
A = π × 1.2^{2}/4 = 1.131 m^{2}. F = 9.81 × 1.131 × 3 = **33.28 kN**.
I_{G} = π × 1.2^{4}/64 = 0.1018 m^{4}. h* = 0.1018/(1.131 × 3) + 3 = 3.03 m.
Torque = F (h* − h_{c}) = ρg I_{G} = 9810 × 0.1018 = **998.5 N m**. The torque does not depend on the depth.
:::

:::note Example 19 (gate with a hinge)
A vertical gate, 1.5 m wide and 2 m high, is hinged at its top edge, which is 1 m below the water surface. Find the horizontal force at the bottom edge that keeps the gate closed.
A = 3 m^{2}, h_{c} = 2 m. F = 9.81 × 3 × 2 = 58.86 kN. h* = (1.5 × 2^{3}/12)/(3 × 2) + 2 = 2.167 m.
Distance of F from the hinge = 2.167 − 1 = 1.167 m. Moments about the hinge: P × 2 = 58.86 × 1.167. **P = 34.3 kN**.
:::

## 1.10.2 Inclined plane surface

A plane surface makes the angle θ with the free surface. If the plane is extended, it meets the free surface in the axis OO. y is measured along the plane from this axis, so the depth is **h = y sin θ**.

:::fig Plane surface inclined to the free surface
type: draw
size: 460 133.4
poly 40 7 330 7 330 117 40 117 thin fill=blue
line 40 117 330 117 navy
poly 286.6 122.8 293.4 122.8 290 117 thin fill=white
line 286.9 114.8 293.1 114.8 thin
line 288.5 113.2 291.5 113.2 thin
line 70 117 217.4 13.8 cons
line 120.8 81.4 201.1 25.2 thick
text 68 121.4 "O" center size=7.4
pline 100.0 117 100.0 115.7 99.9 114.4 99.7 113.1 99.5 111.8 99.3 110.5 99.0 109.2 98.6 108 98.2 106.7 97.7 105.5 97.2 104.3 96.6 103.1 96.0 102 95.3 100.9 94.6 99.8 thin
text 106.2 103 "θ" center size=6.8
dot 145.4 64.2
dot 160.9 53.3
dot 171.6 45.9
dim 145.4 64.2 145.4 117 ""
text 142.4 88 "h" right size=7
dim 160.9 53.3 160.9 117 ""
text 163.9 100.4 "hc" left size=7
text 158.9 42.7 "G" right bold size=7
dim 181.6 45.9 181.6 117 ""
line 171.6 45.9 184.6 45.9 cons
text 185.6 80.4 "h*" left size=7
text 167.6 34.3 "P" right bold size=7
arrow 191.1 73.7 172.1 46.7 red
text 194.1 65.1 "F" left bold size=7.4
dim 55.1 95.7 146.0 32 ""
text 95 54.2 "yc" center size=7
line 70 117 53.4 93.2 cons
line 160.9 53.3 144.3 29.6 cons
text 236 20.4 "plane surface, area A" left size=6.8
:::

**Total pressure.** Force on a small strip dA at the depth h: dF = ρgh dA = ρg y sin θ dA.

F = ρg sin θ ∫ y dA = ρg sin θ × A y_{c}. Because y_{c} sin θ = h_{c}: **F = ρ g A h_{c}**, the same as for a vertical surface.

**Centre of pressure.** Moments about the axis OO:

F y* = ∫ ρg y sin θ dA × y = ρg sin θ ∫ y^{2} dA = ρg sin θ I_{o}

y* = ρg sin θ I_{o}/(ρg A h_{c}), with y* = h*/sin θ, I_{o} = I_{G} + A y_{c}^{2} and y_{c} = h_{c}/sin θ:

h*/sin θ = (sin θ/(A h_{c})) × (I_{G} + A h_{c}^{2}/sin^{2} θ)

:::panel
F = ρ g A h_{c}
h* = I_{G} sin^{2} θ/(A h_{c}) + h_{c}
For θ = 90° this becomes the formula for a vertical surface.
:::

:::note Example 20 (inclined rectangular plate)
A rectangular plate, 2 m wide and 4 m long, lies in water at 30° to the free surface. Its upper edge is 1.5 m below the surface. Find the total pressure and the centre of pressure.
A = 8 m^{2}. h_{c} = 1.5 + 2 sin 30° = 2.5 m. F = 9.81 × 8 × 2.5 = **196.2 kN**.
I_{G} = 2 × 4^{3}/12 = 10.67 m^{4}. h* = 10.67 × 0.25/(8 × 2.5) + 2.5 = **2.633 m**.
:::

:::note Example 21 (inclined circular plate)
A circular plate of 3 m diameter is in water. Its greatest and least depths below the surface are 3 m and 1.5 m. Find the total pressure and the centre of pressure.
sin θ = (3 − 1.5)/3 = 0.5. h_{c} = (3 + 1.5)/2 = 2.25 m. A = π × 9/4 = 7.069 m^{2}.
F = 9.81 × 7.069 × 2.25 = **156.0 kN**. I_{G} = π × 3^{4}/64 = 3.976 m^{4}.
h* = 3.976 × 0.25/(7.069 × 2.25) + 2.25 = **2.3125 m**.
:::

# 1.11 Practice (with answers)

:::panel
1. The specific gravity of an oil is 0.8. Find its specific weight and specific volume. (**7848 N/m^{3}; 0.00125 m^{3}/kg**)
2. A plate 0.02 mm from a fixed plate moves at 0.5 m/s and needs 2 N/m^{2}. Find the viscosity. (**8 × 10^{−5} N s/m^{2}**)
3. Water has K = 2.1 × 10^{9} N/m^{2}. What pressure reduces its volume by 1%? (**21 MN/m^{2}**)
4. Find the pressure inside a soap bubble of 40 mm diameter, σ = 0.04 N/m. (**8 N/m^{2}**)
5. Water, σ = 0.0725 N/m, stands in a glass tube of 5 mm. Find the capillary rise. (**5.91 mm**)
6. Express 150 kN/m^{2} as a head of water and of mercury. (**15.29 m; 1.124 m**)
7. A piezometer on a pipe with oil of S = 0.85 shows 1.2 m. Find the pressure. (**10.0 kN/m^{2}**)
8. A mercury U-tube between two points of a level water pipe reads 100 mm. Find the difference of pressure. (**1.26 m of water = 12.36 kN/m^{2}**)
9. A lock gate is 5 m wide with water 4 m deep on one side. Find the force and its position. (**392.4 kN, 2.667 m below the surface**)
10. A circular plate of 1.5 m diameter is vertical with its centre 2 m below the water surface. Find F and h*. (**34.67 kN; 2.070 m**)
:::

# 1.12 Quick Revision

:::panel
**Properties:** γ = ρg, v = 1/ρ, S = ρ/ρ_{w}; τ = μ du/dy; ν = μ/ρ; K = −dp/(dV/V).
**Surface tension:** drop p = 4σ/d, bubble p = 8σ/d, jet p = 2σ/d. Capillary rise h = 4σ cos θ/(ρgd).
**Pascal's law:** the same pressure in all directions. **Hydrostatic law:** ∂p/∂Z = ρg, p = ρgZ.
**Pressure:** absolute = atmosphere + gauge; vacuum = atmosphere − absolute.
**Simple manometer:** h = S_{2}h_{2} − S_{1}h_{1}. **Differential:** h (S_{g}/S_{1} − 1); inverted: h (1 − S_{l}/S_{1}).
**Total pressure:** F = ρgA h_{c}. **Centre of pressure:** h* = I_{G} sin^{2} θ/(A h_{c}) + h_{c}.
**I_{G}:** rectangle bd^{3}/12, triangle bh^{3}/36, circle πd^{4}/64.
:::

# 1.13 Important Exam Questions

:::panel
1. Define density, specific weight, specific volume, specific gravity, dynamic and kinematic viscosity with their units.
2. State Newton's law of viscosity. Explain the types of fluids with a graph.
3. Explain compressibility and bulk modulus. Derive K for a gas.
4. What is surface tension? Derive the pressure inside a drop, a soap bubble and a jet.
5. What is capillarity? Derive the expression for the capillary rise.
6. State and prove Pascal's law.
7. State and prove the hydrostatic law.
8. Explain absolute, gauge and vacuum pressure with a diagram.
9. Explain the simple U-tube manometer and the single column manometer.
10. Explain the differential U-tube manometer and the inverted U-tube manometer.
11. Derive the total pressure and the centre of pressure for a vertical plane surface.
12. Derive the total pressure and the centre of pressure for an inclined plane surface.
13. Solve problems on viscosity, manometers, total pressure and centre of pressure.
:::

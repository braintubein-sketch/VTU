---
code: BME303
subject: Material Science and Engineering
scheme: VTU 2022 Scheme
module: 1
title: Structure of Materials
syllabus: classification of materials, crystalline and non-crystalline solids, bonding, lattice and unit cell, planes and directions, planar density, coordination number, atomic packing factor, voids, Bragg's law, imperfections, free volume, slip and twinning
---

# 1.1 Introduction and Classification of Materials

**Material science** studies the relation between the **structure** of a material and its **properties**. **Materials engineering** uses this relation to design a material with the properties that a part needs. The way a material is processed changes its structure, the structure decides the properties, and the properties decide the performance.

:::fig Classification of engineering materials
type: draw
size: 460 136
poly 182.0 108.0 278.0 108.0 278.0 128.0 182.0 128.0 thin fill=cream
text 230.0 115.4 "engineering materials" center bold size=7.2
poly 8.0 54.0 92.0 54.0 92.0 78.0 8.0 78.0 thin fill=blue
text 50.0 63.4 "metals" center bold size=7.2
pline 230.0 108.0 230.0 94.0 50.0 94.0 50.0 78.0 navy
text 50.0 41.4 "ferrous, non-ferrous" center size=6.6
text 50.0 30.4 "iron, copper" center size=6.6
poly 98.0 54.0 182.0 54.0 182.0 78.0 98.0 78.0 thin fill=blue
text 140.0 63.4 "ceramics" center bold size=7.2
pline 230.0 108.0 230.0 94.0 140.0 94.0 140.0 78.0 navy
text 140.0 41.4 "oxides, carbides" center size=6.6
text 140.0 30.4 "Al_{2}O_{3}, SiC" center size=6.6
poly 188.0 54.0 272.0 54.0 272.0 78.0 188.0 78.0 thin fill=blue
text 230.0 63.4 "polymers" center bold size=7.2
pline 230.0 108.0 230.0 94.0 230.0 94.0 230.0 78.0 navy
text 230.0 41.4 "long molecules" center size=6.6
text 230.0 30.4 "nylon, PVC" center size=6.6
poly 278.0 54.0 362.0 54.0 362.0 78.0 278.0 78.0 thin fill=blue
text 320.0 63.4 "composites" center bold size=7.2
pline 230.0 108.0 230.0 94.0 320.0 94.0 320.0 78.0 navy
text 320.0 41.4 "two materials" center size=6.6
text 320.0 30.4 "GFRP, concrete" center size=6.6
poly 368.0 54.0 452.0 54.0 452.0 78.0 368.0 78.0 thin fill=blue
text 410.0 63.4 "advanced" center bold size=7.2
pline 230.0 108.0 230.0 94.0 410.0 94.0 410.0 78.0 navy
text 410.0 41.4 "semiconductors, bio, smart" center size=6.6
text 410.0 30.4 "Si, Ti implants" center size=6.6
:::

| Class | Bonding | Typical properties | Examples |
|---|---|---|---|
| **Metals and alloys** | Metallic | Strong, ductile, good conductors of heat and electricity | Steel, copper, aluminium |
| **Ceramics** | Ionic and covalent | Hard, brittle, resist heat and corrosion, insulators | Alumina, silicon carbide, glass |
| **Polymers** | Covalent chains with weak bonds between them | Light, easy to shape, low strength, do not resist high temperature | Nylon, PVC, rubber |
| **Composites** | Two or more materials together | High strength with low weight | Glass fibre plastic, reinforced concrete |
| **Advanced materials** | Mixed | Special electrical, medical or sensing functions | Silicon, titanium implants, shape memory alloys |

**Metals** are divided into **ferrous** metals, which contain iron as the main element (steel, cast iron), and **non-ferrous** metals (copper, aluminium, zinc, titanium).

**Levels of structure:** the structure of a material is studied at four levels.

- **Atomic structure:** the electrons and the bonds between the atoms.
- **Crystal structure:** the arrangement of the atoms in space.
- **Microstructure:** grains and phases seen with a microscope.
- **Macrostructure:** features seen with the naked eye, such as cracks and flow lines.

# 1.2 Crystalline and Non-Crystalline Solids

In a **crystalline solid** the atoms are arranged in a regular pattern that repeats in all three directions over a long distance (**long range order**). In a **non-crystalline (amorphous) solid** the atoms have only **short range order**: the neighbours of an atom are fixed, but there is no repeating pattern.

:::fig Crystalline and non-crystalline solids
type: draw
size: 460 116
circle 30.0 30.0 6.0 thin fill=blue
circle 44.0 30.0 6.0 thin fill=blue
circle 58.0 30.0 6.0 thin fill=blue
circle 72.0 30.0 6.0 thin fill=blue
circle 86.0 30.0 6.0 thin fill=blue
circle 100.0 30.0 6.0 thin fill=blue
circle 114.0 30.0 6.0 thin fill=blue
circle 128.0 30.0 6.0 thin fill=blue
circle 30.0 44.0 6.0 thin fill=blue
circle 44.0 44.0 6.0 thin fill=blue
circle 58.0 44.0 6.0 thin fill=blue
circle 72.0 44.0 6.0 thin fill=blue
circle 86.0 44.0 6.0 thin fill=blue
circle 100.0 44.0 6.0 thin fill=blue
circle 114.0 44.0 6.0 thin fill=blue
circle 128.0 44.0 6.0 thin fill=blue
circle 30.0 58.0 6.0 thin fill=blue
circle 44.0 58.0 6.0 thin fill=blue
circle 58.0 58.0 6.0 thin fill=blue
circle 72.0 58.0 6.0 thin fill=blue
circle 86.0 58.0 6.0 thin fill=blue
circle 100.0 58.0 6.0 thin fill=blue
circle 114.0 58.0 6.0 thin fill=blue
circle 128.0 58.0 6.0 thin fill=blue
circle 30.0 72.0 6.0 thin fill=blue
circle 44.0 72.0 6.0 thin fill=blue
circle 58.0 72.0 6.0 thin fill=blue
circle 72.0 72.0 6.0 thin fill=blue
circle 86.0 72.0 6.0 thin fill=blue
circle 100.0 72.0 6.0 thin fill=blue
circle 114.0 72.0 6.0 thin fill=blue
circle 128.0 72.0 6.0 thin fill=blue
circle 30.0 86.0 6.0 thin fill=blue
circle 44.0 86.0 6.0 thin fill=blue
circle 58.0 86.0 6.0 thin fill=blue
circle 72.0 86.0 6.0 thin fill=blue
circle 86.0 86.0 6.0 thin fill=blue
circle 100.0 86.0 6.0 thin fill=blue
circle 114.0 86.0 6.0 thin fill=blue
circle 128.0 86.0 6.0 thin fill=blue
text 79.0 7.4 "crystalline" center bold size=7
circle 177.9 26.8 5.4 thin fill=pink
circle 194.2 27.2 5.4 thin fill=pink
circle 206.5 29.2 5.4 thin fill=pink
circle 228.3 32.4 5.4 thin fill=pink
circle 242.1 27.8 5.4 thin fill=pink
circle 255.3 28.2 5.4 thin fill=pink
circle 267.4 26.8 5.4 thin fill=pink
circle 282.7 33.4 5.4 thin fill=pink
circle 182.6 47.5 5.4 thin fill=pink
circle 197.4 42.5 5.4 thin fill=pink
circle 208.5 46.0 5.4 thin fill=pink
circle 226.9 47.8 5.4 thin fill=pink
circle 243.0 41.7 5.4 thin fill=pink
circle 255.8 46.4 5.4 thin fill=pink
circle 270.0 42.4 5.4 thin fill=pink
circle 284.8 41.7 5.4 thin fill=pink
circle 183.5 62.9 5.4 thin fill=pink
circle 195.4 58.4 5.4 thin fill=pink
circle 213.3 60.6 5.4 thin fill=pink
circle 228.1 62.8 5.4 thin fill=pink
circle 240.1 59.3 5.4 thin fill=pink
circle 255.8 59.4 5.4 thin fill=pink
circle 267.3 58.4 5.4 thin fill=pink
circle 287.5 56.3 5.4 thin fill=pink
circle 176.4 76.0 5.4 thin fill=pink
circle 193.2 75.3 5.4 thin fill=pink
circle 209.8 73.7 5.4 thin fill=pink
circle 229.0 72.6 5.4 thin fill=pink
circle 239.3 72.6 5.4 thin fill=pink
circle 256.1 73.2 5.4 thin fill=pink
circle 268.8 77.0 5.4 thin fill=pink
circle 283.6 75.5 5.4 thin fill=pink
circle 183.2 86.8 5.4 thin fill=pink
circle 191.5 87.8 5.4 thin fill=pink
circle 212.1 90.9 5.4 thin fill=pink
circle 222.9 88.6 5.4 thin fill=pink
circle 237.4 89.7 5.4 thin fill=pink
circle 251.3 91.6 5.4 thin fill=pink
circle 273.2 93.6 5.4 thin fill=pink
circle 286.9 93.7 5.4 thin fill=pink
text 232.0 7.4 "non-crystalline" center bold size=7
arrow 330.0 26.0 450.0 26.0 navy
arrow 330.0 26.0 330.0 102.0 navy
text 450.0 14.4 "T" right size=7
text 334.0 97.4 "V" left size=7
pline 338.0 40.0 396.0 50.0 396.0 76.0 440.0 92.0 blue
pline 338.0 54.0 366.0 59.0 374.0 64.0 396.0 76.0 red
text 396.0 14.4 "T_{m}" center size=7
text 370.0 14.4 "T_{g}" center size=7
line 370.0 26.0 370.0 61.0 hidden
line 396.0 26.0 396.0 50.0 hidden
text 342.0 63.4 "glass" left size=6.6
text 422.0 93.4 "liquid" right size=6.6
text 388.0 1.4 "cooling curve" center bold size=7
:::

- A pure crystalline metal melts at one fixed temperature **T_{m}**, and its volume changes suddenly there.
- A liquid that is cooled too fast to form crystals becomes a glass. Its volume curve only bends at the **glass transition temperature T_{g}**.

| Point | Crystalline solid | Non-crystalline solid |
|---|---|---|
| Order | Long range | Short range |
| Melting | Sharp melting point | Softens over a range of temperature |
| Density | Higher, atoms packed closely | Lower, contains free volume |
| Properties | Different in different directions (**anisotropic**) in a single crystal | Same in all directions (**isotropic**) |
| Bond breaking | Along definite crystal planes | Irregular, shell-like surface |
| Examples | Iron, copper, common salt, quartz | Window glass, rubber, many plastics |

**Single crystal and polycrystal:** in a single crystal the pattern has the same direction everywhere (silicon wafer, turbine blade). Most metals are **polycrystalline**: they consist of many small crystals called **grains**, each with a different direction. Because the directions are mixed, a polycrystal behaves almost the same in all directions.

# 1.3 Ionic and Metallic Bonding

Two atoms attract each other when they are far and repel each other when they are very close. They stay at the **equilibrium distance r_{0}**, where the energy is lowest. This lowest energy is the **bond energy**. A deep energy curve means a strong bond: high melting point, high stiffness and low thermal expansion.

:::fig Ionic bond, metallic bond and bond energy
type: draw
size: 460 130
circle 30.0 34.0 8.0 thin fill=green
text 30.0 31.4 "−" center bold size=7
circle 47.0 34.0 5.4 thin fill=cream
text 47.0 31.4 "+" center bold size=7
circle 64.0 34.0 8.0 thin fill=green
text 64.0 31.4 "−" center bold size=7
circle 81.0 34.0 5.4 thin fill=cream
text 81.0 31.4 "+" center bold size=7
circle 98.0 34.0 8.0 thin fill=green
text 98.0 31.4 "−" center bold size=7
circle 115.0 34.0 5.4 thin fill=cream
text 115.0 31.4 "+" center bold size=7
circle 132.0 34.0 8.0 thin fill=green
text 132.0 31.4 "−" center bold size=7
circle 30.0 51.0 5.4 thin fill=cream
text 30.0 48.4 "+" center bold size=7
circle 47.0 51.0 8.0 thin fill=green
text 47.0 48.4 "−" center bold size=7
circle 64.0 51.0 5.4 thin fill=cream
text 64.0 48.4 "+" center bold size=7
circle 81.0 51.0 8.0 thin fill=green
text 81.0 48.4 "−" center bold size=7
circle 98.0 51.0 5.4 thin fill=cream
text 98.0 48.4 "+" center bold size=7
circle 115.0 51.0 8.0 thin fill=green
text 115.0 48.4 "−" center bold size=7
circle 132.0 51.0 5.4 thin fill=cream
text 132.0 48.4 "+" center bold size=7
circle 30.0 68.0 8.0 thin fill=green
text 30.0 65.4 "−" center bold size=7
circle 47.0 68.0 5.4 thin fill=cream
text 47.0 65.4 "+" center bold size=7
circle 64.0 68.0 8.0 thin fill=green
text 64.0 65.4 "−" center bold size=7
circle 81.0 68.0 5.4 thin fill=cream
text 81.0 65.4 "+" center bold size=7
circle 98.0 68.0 8.0 thin fill=green
text 98.0 65.4 "−" center bold size=7
circle 115.0 68.0 5.4 thin fill=cream
text 115.0 65.4 "+" center bold size=7
circle 132.0 68.0 8.0 thin fill=green
text 132.0 65.4 "−" center bold size=7
circle 30.0 85.0 5.4 thin fill=cream
text 30.0 82.4 "+" center bold size=7
circle 47.0 85.0 8.0 thin fill=green
text 47.0 82.4 "−" center bold size=7
circle 64.0 85.0 5.4 thin fill=cream
text 64.0 82.4 "+" center bold size=7
circle 81.0 85.0 8.0 thin fill=green
text 81.0 82.4 "−" center bold size=7
circle 98.0 85.0 5.4 thin fill=cream
text 98.0 82.4 "+" center bold size=7
circle 115.0 85.0 8.0 thin fill=green
text 115.0 82.4 "−" center bold size=7
circle 132.0 85.0 5.4 thin fill=cream
text 132.0 82.4 "+" center bold size=7
circle 30.0 102.0 8.0 thin fill=green
text 30.0 99.4 "−" center bold size=7
circle 47.0 102.0 5.4 thin fill=cream
text 47.0 99.4 "+" center bold size=7
circle 64.0 102.0 8.0 thin fill=green
text 64.0 99.4 "−" center bold size=7
circle 81.0 102.0 5.4 thin fill=cream
text 81.0 99.4 "+" center bold size=7
circle 98.0 102.0 8.0 thin fill=green
text 98.0 99.4 "−" center bold size=7
circle 115.0 102.0 5.4 thin fill=cream
text 115.0 99.4 "+" center bold size=7
circle 132.0 102.0 8.0 thin fill=green
text 132.0 99.4 "−" center bold size=7
text 81.0 9.4 "ionic: Na^{+} and Cl^{−}" center bold size=7
circle 196.0 40.0 6.4 thin fill=blue
text 196.0 37.4 "+" center bold size=7
circle 217.0 40.0 6.4 thin fill=blue
text 217.0 37.4 "+" center bold size=7
circle 238.0 40.0 6.4 thin fill=blue
text 238.0 37.4 "+" center bold size=7
circle 259.0 40.0 6.4 thin fill=blue
text 259.0 37.4 "+" center bold size=7
circle 280.0 40.0 6.4 thin fill=blue
text 280.0 37.4 "+" center bold size=7
circle 301.0 40.0 6.4 thin fill=blue
text 301.0 37.4 "+" center bold size=7
circle 196.0 61.0 6.4 thin fill=blue
text 196.0 58.4 "+" center bold size=7
circle 217.0 61.0 6.4 thin fill=blue
text 217.0 58.4 "+" center bold size=7
circle 238.0 61.0 6.4 thin fill=blue
text 238.0 58.4 "+" center bold size=7
circle 259.0 61.0 6.4 thin fill=blue
text 259.0 58.4 "+" center bold size=7
circle 280.0 61.0 6.4 thin fill=blue
text 280.0 58.4 "+" center bold size=7
circle 301.0 61.0 6.4 thin fill=blue
text 301.0 58.4 "+" center bold size=7
circle 196.0 82.0 6.4 thin fill=blue
text 196.0 79.4 "+" center bold size=7
circle 217.0 82.0 6.4 thin fill=blue
text 217.0 79.4 "+" center bold size=7
circle 238.0 82.0 6.4 thin fill=blue
text 238.0 79.4 "+" center bold size=7
circle 259.0 82.0 6.4 thin fill=blue
text 259.0 79.4 "+" center bold size=7
circle 280.0 82.0 6.4 thin fill=blue
text 280.0 79.4 "+" center bold size=7
circle 301.0 82.0 6.4 thin fill=blue
text 301.0 79.4 "+" center bold size=7
circle 196.0 103.0 6.4 thin fill=blue
text 196.0 100.4 "+" center bold size=7
circle 217.0 103.0 6.4 thin fill=blue
text 217.0 100.4 "+" center bold size=7
circle 238.0 103.0 6.4 thin fill=blue
text 238.0 100.4 "+" center bold size=7
circle 259.0 103.0 6.4 thin fill=blue
text 259.0 100.4 "+" center bold size=7
circle 280.0 103.0 6.4 thin fill=blue
text 280.0 100.4 "+" center bold size=7
circle 301.0 103.0 6.4 thin fill=blue
text 301.0 100.4 "+" center bold size=7
circle 209.6 52.7 1.7 thin fill=pink
circle 223.5 47.5 1.7 thin fill=pink
circle 250.7 51.4 1.7 thin fill=pink
circle 270.4 48.8 1.7 thin fill=pink
circle 290.8 50.6 1.7 thin fill=pink
circle 311.6 48.0 1.7 thin fill=pink
circle 205.4 70.4 1.7 thin fill=pink
circle 228.8 74.0 1.7 thin fill=pink
circle 251.6 71.3 1.7 thin fill=pink
circle 268.6 69.6 1.7 thin fill=pink
circle 286.3 68.2 1.7 thin fill=pink
circle 310.7 69.9 1.7 thin fill=pink
circle 205.0 94.4 1.7 thin fill=pink
circle 227.2 92.4 1.7 thin fill=pink
circle 245.9 89.1 1.7 thin fill=pink
circle 267.6 89.8 1.7 thin fill=pink
circle 290.1 95.0 1.7 thin fill=pink
circle 312.4 90.1 1.7 thin fill=pink
text 249.0 9.4 "metallic: electron cloud" center bold size=7
arrow 346.0 64.0 452.0 64.0 navy
arrow 346.0 24.0 346.0 112.0 navy
pline 358.4 54.5 359.6 47.1 360.9 41.2 362.1 36.5 363.4 32.7 364.6 29.8 365.8 27.5 367.1 25.7 368.3 24.4 369.6 23.5 370.8 22.8 372.0 22.4 373.3 22.2 374.5 22.2 375.8 22.3 377.0 22.5 378.2 22.7 379.5 23.1 380.7 23.5 382.0 24.0 383.2 24.5 384.4 25.0 385.7 25.6 386.9 26.2 388.2 26.7 389.4 27.3 390.6 27.9 391.9 28.5 393.1 29.1 394.4 29.7 395.6 30.2 396.8 30.8 398.1 31.4 399.3 31.9 400.6 32.5 401.8 33.0 403.0 33.6 404.3 34.1 405.5 34.6 406.8 35.1 408.0 35.6 409.2 36.0 410.5 36.5 411.7 37.0 413.0 37.4 414.2 37.9 415.4 38.3 416.7 38.7 417.9 39.1 419.2 39.5 420.4 39.9 421.6 40.3 422.9 40.6 424.1 41.0 425.4 41.4 426.6 41.7 427.8 42.0 429.1 42.4 430.3 42.7 431.6 43.0 432.8 43.3 434.0 43.6 435.3 43.9 436.5 44.2 437.8 44.5 439.0 44.8 440.2 45.0 441.5 45.3 442.7 45.6 444.0 45.8 445.2 46.1 446.4 46.3 red
dot 381.3 23.8
text 381.3 67.4 "r_{0}" center size=7
line 381.3 64.0 381.3 23.8 hidden
text 450.0 52.4 "r" right size=7
text 351.0 105.4 "energy" left size=7
text 402.0 9.4 "bond energy" center bold size=7
:::

## 1.3.1 Ionic bonding

An ionic bond forms between a **metal and a non-metal**. The metal atom gives its outer electrons to the non-metal atom. Both become ions with a full outer shell, and the opposite charges attract each other.

Example: sodium (2, 8, **1**) gives one electron to chlorine (2, 8, **7**). Na^{+} and Cl^{−} form common salt.

- The bond is **non-directional**: an ion attracts all the opposite ions around it.
- The solids are **hard and brittle**. When a layer moves by one atom, equal charges come face to face and the crystal breaks.
- They have high melting points and are **insulators** in the solid state, because there are no free electrons. Melted or dissolved in water they conduct by ions.
- Examples: NaCl, MgO, CaF_{2}, Al_{2}O_{3} (partly covalent).

## 1.3.2 Metallic bonding

The atoms of a metal give their outer electrons to the whole solid. The positive **ion cores** stay in fixed places and the free electrons move between them as an **electron cloud** (electron sea). The attraction between the cores and the cloud is the metallic bond.

- The bond is **non-directional**, so atoms pack closely (FCC, HCP, BCC).
- The free electrons carry charge and heat: metals are **good conductors**.
- Layers of cores can slide over each other without breaking the bond: metals are **ductile and malleable**.
- The free electrons reflect light: metals are **lustrous and opaque**.

| Point | Ionic bond | Metallic bond |
|---|---|---|
| Formed by | Transfer of electrons | Sharing of electrons by all atoms |
| Between | Metal and non-metal | Metal atoms |
| Conductivity of the solid | Very low | Very high |
| Deformation | Brittle | Ductile |
| Examples | NaCl, MgO | Cu, Fe, Al |

# 1.4 Lattice and Unit Cell

- **Space lattice:** an endless arrangement of points in space, in which every point has the same surroundings.
- **Basis:** the atom or group of atoms placed at each lattice point. **Lattice + basis = crystal structure.**
- **Unit cell:** the smallest block that gives the whole crystal when it is repeated in three directions.
- **Lattice parameters:** the edges **a, b, c** and the angles **α, β, γ** between them. α lies between b and c, β between a and c, γ between a and b.

:::fig Space lattice, unit cell and the seven crystal systems
type: draw
size: 460 124
circle 20.0 28.0 2.6 thin fill=blue
circle 20.0 62.0 2.6 thin fill=blue
circle 20.0 96.0 2.6 thin fill=blue
circle 37.1 40.2 2.6 thin fill=blue
circle 37.1 74.2 2.6 thin fill=blue
circle 37.1 108.2 2.6 thin fill=blue
circle 54.0 28.0 2.6 thin fill=blue
circle 54.0 62.0 2.6 thin fill=blue
circle 54.0 96.0 2.6 thin fill=blue
circle 71.1 40.2 2.6 thin fill=blue
circle 71.1 74.2 2.6 thin fill=blue
circle 71.1 108.2 2.6 thin fill=blue
circle 88.0 28.0 2.6 thin fill=blue
circle 88.0 62.0 2.6 thin fill=blue
circle 88.0 96.0 2.6 thin fill=blue
circle 105.1 40.2 2.6 thin fill=blue
circle 105.1 74.2 2.6 thin fill=blue
circle 105.1 108.2 2.6 thin fill=blue
line 20.0 28.0 88.0 28.0 thin
line 37.1 40.2 105.1 40.2 thin
line 20.0 62.0 88.0 62.0 thin
line 37.1 74.2 105.1 74.2 thin
line 20.0 96.0 88.0 96.0 thin
line 37.1 108.2 105.1 108.2 thin
line 20.0 28.0 20.0 96.0 thin
line 37.1 40.2 37.1 108.2 thin
line 20.0 28.0 37.1 40.2 thin
line 20.0 62.0 37.1 74.2 thin
line 20.0 96.0 37.1 108.2 thin
line 54.0 28.0 54.0 96.0 thin
line 71.1 40.2 71.1 108.2 thin
line 54.0 28.0 71.1 40.2 thin
line 54.0 62.0 71.1 74.2 thin
line 54.0 96.0 71.1 108.2 thin
line 88.0 28.0 88.0 96.0 thin
line 105.1 40.2 105.1 108.2 thin
line 88.0 28.0 105.1 40.2 thin
line 88.0 62.0 105.1 74.2 thin
line 88.0 96.0 105.1 108.2 thin
text 66.0 5.4 "space lattice" center bold size=7
line 190.0 30.0 221.0 51.1 hidden
line 221.0 51.1 283.0 51.1 hidden
line 221.0 51.1 221.0 113.1 hidden
line 190.0 30.0 252.0 30.0 navy
line 190.0 30.0 190.0 92.0 navy
line 252.0 30.0 252.0 92.0 navy
line 190.0 92.0 252.0 92.0 navy
line 252.0 30.0 283.0 51.1 navy
line 252.0 92.0 283.0 113.1 navy
line 190.0 92.0 221.0 113.1 navy
line 221.0 113.1 283.0 113.1 navy
line 283.0 51.1 283.0 113.1 navy
text 221.0 19.4 "a" center bold size=7.6
text 273.5 33.9 "b" left bold size=7.6
text 184.0 58.4 "c" right bold size=7.6
pline 201.6 37.8 201.0 38.6 200.4 39.4 199.7 40.1 199.0 40.7 198.2 41.3 197.4 41.9 196.6 42.4 195.7 42.8 194.8 43.2 193.9 43.5 192.9 43.7 191.9 43.9 191.0 44.0 190.0 44.0 thin
pline 208.0 30.0 207.9 32.0 207.5 34.0 207.0 35.9 206.2 37.8 205.2 39.6 204.1 41.2 202.7 42.7 201.2 44.1 199.6 45.2 197.8 46.2 195.9 47.0 194.0 47.5 192.0 47.9 190.0 48.0 thin
pline 212.0 30.0 212.0 30.9 211.9 31.9 211.8 32.8 211.7 33.7 211.5 34.6 211.3 35.5 211.0 36.4 210.7 37.3 210.4 38.2 210.1 39.0 209.7 39.9 209.2 40.7 208.7 41.5 208.2 42.3 thin
text 198.0 48.4 "α" center size=6.6
text 209.0 44.4 "β" center size=6.6
text 217.0 34.4 "γ" center size=6.6
text 236.0 5.4 "unit cell" center bold size=7
text 330.0 101.4 "cubic: a = b = c, 90°" left size=7
text 330.0 88.9 "tetragonal: a = b ≠ c, 90°" left size=7
text 330.0 76.4 "orthorhombic: a ≠ b ≠ c, 90°" left size=7
text 330.0 63.9 "hexagonal: a = b ≠ c, 90°, 120°" left size=7
text 330.0 51.4 "rhombohedral: a = b = c, α ≠ 90°" left size=7
text 330.0 38.9 "monoclinic: one angle ≠ 90°" left size=7
text 330.0 26.4 "triclinic: all different" left size=7
:::

There are **7 crystal systems** and **14 Bravais lattices**. Most metals have one of three simple structures.

:::fig Unit cells of the metals
type: draw
size: 460 134
line 14.0 32.0 37.9 48.6 hidden
line 37.9 48.6 89.9 48.6 hidden
line 37.9 48.6 37.9 100.6 hidden
line 14.0 32.0 66.0 32.0 navy
line 14.0 32.0 14.0 84.0 navy
line 66.0 32.0 66.0 84.0 navy
line 14.0 84.0 66.0 84.0 navy
line 66.0 32.0 89.9 48.6 navy
line 66.0 84.0 89.9 100.6 navy
line 14.0 84.0 37.9 100.6 navy
line 37.9 100.6 89.9 100.6 navy
line 89.9 48.6 89.9 100.6 navy
circle 37.9 48.6 4.4 thin fill=blue
circle 37.9 100.6 4.4 thin fill=blue
circle 14.0 32.0 4.4 thin fill=blue
circle 14.0 84.0 4.4 thin fill=blue
circle 89.9 48.6 4.4 thin fill=blue
circle 89.9 100.6 4.4 thin fill=blue
circle 66.0 32.0 4.4 thin fill=blue
circle 66.0 84.0 4.4 thin fill=blue
text 54.0 7.4 "simple cubic" center bold size=7
line 120.0 32.0 143.9 48.6 hidden
line 143.9 48.6 195.9 48.6 hidden
line 143.9 48.6 143.9 100.6 hidden
line 120.0 32.0 172.0 32.0 navy
line 120.0 32.0 120.0 84.0 navy
line 172.0 32.0 172.0 84.0 navy
line 120.0 84.0 172.0 84.0 navy
line 172.0 32.0 195.9 48.6 navy
line 172.0 84.0 195.9 100.6 navy
line 120.0 84.0 143.9 100.6 navy
line 143.9 100.6 195.9 100.6 navy
line 195.9 48.6 195.9 100.6 navy
circle 158.0 66.3 4.8 thin fill=pink
circle 143.9 48.6 4.4 thin fill=blue
circle 143.9 100.6 4.4 thin fill=blue
circle 120.0 32.0 4.4 thin fill=blue
circle 120.0 84.0 4.4 thin fill=blue
circle 195.9 48.6 4.4 thin fill=blue
circle 195.9 100.6 4.4 thin fill=blue
circle 172.0 32.0 4.4 thin fill=blue
circle 172.0 84.0 4.4 thin fill=blue
text 160.0 7.4 "BCC" center bold size=7
line 226.0 32.0 249.9 48.6 hidden
line 249.9 48.6 301.9 48.6 hidden
line 249.9 48.6 249.9 100.6 hidden
line 226.0 32.0 278.0 32.0 navy
line 226.0 32.0 226.0 84.0 navy
line 278.0 32.0 278.0 84.0 navy
line 226.0 84.0 278.0 84.0 navy
line 278.0 32.0 301.9 48.6 navy
line 278.0 84.0 301.9 100.6 navy
line 226.0 84.0 249.9 100.6 navy
line 249.9 100.6 301.9 100.6 navy
line 301.9 48.6 301.9 100.6 navy
circle 275.9 74.6 4.4 thin fill=pink
circle 264.0 40.3 4.4 thin fill=pink
circle 238.0 66.3 4.4 thin fill=pink
circle 290.0 66.3 4.4 thin fill=pink
circle 264.0 92.3 4.4 thin fill=pink
circle 252.0 58.0 4.4 thin fill=pink
circle 249.9 48.6 4.4 thin fill=blue
circle 249.9 100.6 4.4 thin fill=blue
circle 226.0 32.0 4.4 thin fill=blue
circle 226.0 84.0 4.4 thin fill=blue
circle 301.9 48.6 4.4 thin fill=blue
circle 301.9 100.6 4.4 thin fill=blue
circle 278.0 32.0 4.4 thin fill=blue
circle 278.0 84.0 4.4 thin fill=blue
text 266.0 7.4 "FCC" center bold size=7
line 426.0 38.0 409.0 48.0 hidden
line 409.0 48.0 375.0 48.0 hidden
line 375.0 48.0 358.0 38.0 hidden
line 358.0 38.0 375.0 28.0 navy
line 375.0 28.0 409.0 28.0 navy
line 409.0 28.0 426.0 38.0 navy
line 426.0 110.0 409.0 120.0 navy
line 409.0 120.0 375.0 120.0 navy
line 375.0 120.0 358.0 110.0 navy
line 358.0 110.0 375.0 100.0 navy
line 375.0 100.0 409.0 100.0 navy
line 409.0 100.0 426.0 110.0 navy
line 426.0 38.0 426.0 110.0 navy
line 409.0 48.0 409.0 120.0 hidden
line 375.0 48.0 375.0 120.0 hidden
line 358.0 38.0 358.0 110.0 navy
line 375.0 28.0 375.0 100.0 navy
line 409.0 28.0 409.0 100.0 navy
circle 408.5 77.2 4.6 thin fill=pink
circle 375.5 77.2 4.6 thin fill=pink
circle 392.0 67.5 4.6 thin fill=pink
circle 426.0 38.0 4.4 thin fill=blue
circle 409.0 48.0 4.4 thin fill=blue
circle 375.0 48.0 4.4 thin fill=blue
circle 358.0 38.0 4.4 thin fill=blue
circle 375.0 28.0 4.4 thin fill=blue
circle 409.0 28.0 4.4 thin fill=blue
circle 392.0 38.0 4.4 thin fill=blue
circle 426.0 110.0 4.4 thin fill=blue
circle 409.0 120.0 4.4 thin fill=blue
circle 375.0 120.0 4.4 thin fill=blue
circle 358.0 110.0 4.4 thin fill=blue
circle 375.0 100.0 4.4 thin fill=blue
circle 409.0 100.0 4.4 thin fill=blue
circle 392.0 110.0 4.4 thin fill=blue
line 438.0 38.0 438.0 110.0 thin
text 442.0 71.4 "c" left bold size=7.4
text 408.0 14.4 "a" center bold size=7.4
text 392.0 7.4 "HCP" center bold size=7
:::

**Number of atoms in a unit cell.** An atom at a corner belongs to 8 cells, an atom on a face to 2 cells, and an atom inside to one cell only.

**n = N_{corner}/8 + N_{face}/2 + N_{inside}**

- **Simple cubic (SC):** 8/8 = **1 atom**. Example: polonium.
- **Body centred cubic (BCC):** 8/8 + 1 = **2 atoms**. Examples: iron at room temperature, chromium, tungsten, molybdenum.
- **Face centred cubic (FCC):** 8/8 + 6/2 = **4 atoms**. Examples: copper, aluminium, gold, nickel, iron above 912 °C.
- **Hexagonal close packed (HCP):** 12/6 + 2/2 + 3 = **6 atoms** (a corner atom belongs to 6 cells). Examples: zinc, magnesium, titanium.

**Theoretical density:** ρ = nA/(V_{c}N_{A}), with A the atomic weight, V_{c} the volume of the unit cell and N_{A} = 6.022 × 10^{23} per mol.

:::note Example 1 (theoretical density of copper)
Copper is FCC with atomic radius 0.128 nm and atomic weight 63.5 g/mol.
a = 4r/√2 = 4 × 0.128/1.414 = 0.362 nm = 3.62 × 10^{−8} cm. V_{c} = a^{3} = 4.74 × 10^{−23} cm^{3}.
ρ = 4 × 63.5/(4.74 × 10^{−23} × 6.022 × 10^{23}) = **8.9 g/cm^{3}**, very close to the measured value.
:::

# 1.5 Planes and Directions in a Cubic Crystal

**Miller indices** are small whole numbers that name the planes and directions of a crystal. They are needed because slip, cleavage and X-ray reflection happen on particular planes.

**Steps to find the Miller indices of a plane (hkl):**

1. Find the intercepts of the plane on the three axes, as multiples of a, b and c. A plane parallel to an axis has the intercept ∞.
2. Take the reciprocals of the intercepts.
3. Clear the fractions and reduce to the smallest whole numbers.
4. Write the numbers in round brackets without commas: (hkl). A negative index has a bar above it.

**Steps to find the indices of a direction [uvw]:**

1. Draw a line from the origin parallel to the direction.
2. Read the coordinates of a point on it.
3. Reduce them to the smallest whole numbers and write them in square brackets: [uvw].

:::fig Important planes and directions of a cubic crystal
type: draw
size: 460 120
poly 70.0 28.0 93.0 44.0 93.0 94.0 70.0 78.0 thin fill=pink
line 20.0 28.0 43.0 44.0 hidden
line 43.0 44.0 93.0 44.0 hidden
line 43.0 44.0 43.0 94.0 hidden
line 20.0 28.0 70.0 28.0 navy
line 20.0 28.0 20.0 78.0 navy
line 70.0 28.0 70.0 78.0 navy
line 20.0 78.0 70.0 78.0 navy
line 70.0 28.0 93.0 44.0 navy
line 70.0 78.0 93.0 94.0 navy
line 20.0 78.0 43.0 94.0 navy
line 43.0 94.0 93.0 94.0 navy
line 93.0 44.0 93.0 94.0 navy
text 54.0 7.4 "(100)" center bold size=7
poly 162.0 28.0 135.0 44.0 135.0 94.0 162.0 78.0 thin fill=pink
line 112.0 28.0 135.0 44.0 hidden
line 135.0 44.0 185.0 44.0 hidden
line 135.0 44.0 135.0 94.0 hidden
line 112.0 28.0 162.0 28.0 navy
line 112.0 28.0 112.0 78.0 navy
line 162.0 28.0 162.0 78.0 navy
line 112.0 78.0 162.0 78.0 navy
line 162.0 28.0 185.0 44.0 navy
line 162.0 78.0 185.0 94.0 navy
line 112.0 78.0 135.0 94.0 navy
line 135.0 94.0 185.0 94.0 navy
line 185.0 44.0 185.0 94.0 navy
text 146.0 7.4 "(110)" center bold size=7
poly 254.0 28.0 227.0 44.0 204.0 78.0 thin fill=pink
line 204.0 28.0 227.0 44.0 hidden
line 227.0 44.0 277.0 44.0 hidden
line 227.0 44.0 227.0 94.0 hidden
line 204.0 28.0 254.0 28.0 navy
line 204.0 28.0 204.0 78.0 navy
line 254.0 28.0 254.0 78.0 navy
line 204.0 78.0 254.0 78.0 navy
line 254.0 28.0 277.0 44.0 navy
line 254.0 78.0 277.0 94.0 navy
line 204.0 78.0 227.0 94.0 navy
line 227.0 94.0 277.0 94.0 navy
line 277.0 44.0 277.0 94.0 navy
text 238.0 7.4 "(111)" center bold size=7
line 318.0 28.0 346.5 47.8 hidden
line 346.5 47.8 408.5 47.8 hidden
line 346.5 47.8 346.5 109.8 hidden
line 318.0 28.0 380.0 28.0 navy
line 318.0 28.0 318.0 90.0 navy
line 380.0 28.0 380.0 90.0 navy
line 318.0 90.0 380.0 90.0 navy
line 380.0 28.0 408.5 47.8 navy
line 380.0 90.0 408.5 109.8 navy
line 318.0 90.0 346.5 109.8 navy
line 346.5 109.8 408.5 109.8 navy
line 408.5 47.8 408.5 109.8 navy
arrow 318.0 28.0 380.0 28.0 red
text 386.0 18.4 "[100]" left size=7.2
arrow 318.0 28.0 408.5 47.8 red
text 413.5 48.2 "[110]" left size=7.2
arrow 318.0 28.0 408.5 109.8 red
text 412.5 111.2 "[111]" left size=7.2
text 362.0 7.4 "directions" center bold size=7
:::

**Notation:** (hkl) one plane; {hkl} a family of equal planes; [uvw] one direction; ⟨uvw⟩ a family of equal directions. In a cubic crystal {100} has 6 planes counted with both signs, and the direction [hkl] is **perpendicular** to the plane (hkl).

**Interplanar spacing** of a cubic crystal: **d = a/√(h^{2} + k^{2} + l^{2})**

**Angle between two directions** of a cubic crystal: cos θ = (u_{1}u_{2} + v_{1}v_{2} + w_{1}w_{2})/[√(u_{1}^{2} + v_{1}^{2} + w_{1}^{2}) √(u_{2}^{2} + v_{2}^{2} + w_{2}^{2})]

:::note Example 2 (Miller indices from intercepts)
A plane cuts the axes at 2a, 3b and c. Intercepts: 2, 3, 1. Reciprocals: 1/2, 1/3, 1. Multiply by 6: 3, 2, 6.
The plane is **(326)**.
:::

:::note Example 3 (spacing of planes)
Find d for the (111) planes of aluminium, a = 0.405 nm.
d = 0.405/√(1 + 1 + 1) = 0.405/1.732 = **0.234 nm**.
:::

:::note Example 4 (angle between directions)
Find the angle between [111] and [110]. cos θ = (1 + 1 + 0)/(√3 × √2) = 2/2.449 = 0.816, so θ = **35.3°**.
:::

# 1.6 Planar Density

**Planar density** is the number of atoms per unit area whose centres lie on a plane.

**Planar density = number of atoms centred on the plane/area of the plane**

It is important because **slip takes place on the planes with the highest planar density**: these planes are also the farthest apart, so they slide easily.

**Linear density** is the same idea for a direction: number of atom diameters per unit length.

**FCC crystal (edge a = 2√2 r):**

| Plane | Atoms on the plane | Area | Planar density |
|---|---|---|---|
| (100) | 4 × 1/4 + 1 = 2 | a^{2} | 2/a^{2} |
| (110) | 4 × 1/4 + 2 × 1/2 = 2 | √2 a^{2} | 1.41/a^{2} |
| (111) | 3 × 1/6 + 3 × 1/2 = 2 | (√3/2) a^{2} | **2.31/a^{2}** |

The (111) plane is the densest: it is the slip plane of FCC metals.

**BCC crystal:** (100) has 1/a^{2} and (110) has 2/(√2 a^{2}) = **1.41/a^{2}**. The (110) plane is the densest.

:::note Example 5 (planar density of copper)
Copper is FCC, a = 0.362 nm, so a^{2} = 0.131 nm^{2}.
(100): 2/0.131 = 15.3 atoms/nm^{2}. (110): 1.41/0.131 = 10.8 atoms/nm^{2}. (111): 2.31/0.131 = **17.6 atoms/nm^{2}**.
The atoms are packed most closely on (111).
:::

:::note Example 6 (planar density of iron)
Iron is BCC with r = 0.124 nm. a = 4r/√3 = 0.286 nm and a^{2} = 0.082 nm^{2}.
(100): 1/0.082 = 12.2 atoms/nm^{2}. (110): 1.41/0.082 = **17.2 atoms/nm^{2}**.
:::

# 1.7 Coordination Number and Atomic Packing Factor

**Coordination number (CN)** is the number of nearest atoms that touch a given atom.

**Atomic packing factor (APF)** is the part of the unit cell that is filled by atoms, taken as hard balls.

**APF = n × (4/3)πr^{3}/V_{c}**

:::fig Where the atoms touch each other
type: draw
size: 460 116
poly 40.0 30.0 112.0 30.0 112.0 102.0 40.0 102.0 thin fill=white
pline 76.0 30.0 75.8 34.0 75.1 38.0 74.0 41.9 72.4 45.6 70.5 49.2 68.1 52.4 65.5 55.5 62.4 58.1 59.2 60.5 55.6 62.4 51.9 64.0 48.0 65.1 44.0 65.8 40.0 66.0 blue
pline 40.0 66.0 44.0 66.2 48.0 66.9 51.9 68.0 55.6 69.6 59.2 71.5 62.4 73.9 65.5 76.5 68.1 79.6 70.5 82.8 72.4 86.4 74.0 90.1 75.1 94.0 75.8 98.0 76.0 102.0 blue
pline 112.0 66.0 108.0 65.8 104.0 65.1 100.1 64.0 96.4 62.4 92.8 60.5 89.6 58.1 86.5 55.5 83.9 52.4 81.5 49.2 79.6 45.6 78.0 41.9 76.9 38.0 76.2 34.0 76.0 30.0 blue
pline 76.0 102.0 76.2 98.0 76.9 94.0 78.0 90.1 79.6 86.4 81.5 82.8 83.9 79.6 86.5 76.5 89.6 73.9 92.8 71.5 96.4 69.6 100.1 68.0 104.0 66.9 108.0 66.2 112.0 66.0 blue
text 76.0 63.4 "a = 2r" center bold size=7.6
text 76.0 7.4 "SC: face" center bold size=7
poly 160.0 35.0 245.0 35.0 245.0 95.1 160.0 95.1 thin fill=white
circle 202.5 65.1 26.0 thin fill=pink
pline 186.0 35.0 185.9 37.9 185.4 40.8 184.6 43.6 183.5 46.3 182.0 48.9 180.4 51.2 178.4 53.4 176.2 55.4 173.9 57.0 171.3 58.5 168.6 59.6 165.8 60.4 162.9 60.9 160.0 61.0 blue
pline 160.0 69.1 162.9 69.3 165.8 69.7 168.6 70.5 171.3 71.7 173.9 73.1 176.2 74.8 178.4 76.7 180.4 78.9 182.0 81.3 183.5 83.8 184.6 86.5 185.4 89.3 185.9 92.2 186.0 95.1 blue
pline 245.0 61.0 242.0 60.9 239.2 60.4 236.4 59.6 233.7 58.5 231.1 57.0 228.7 55.4 226.6 53.4 224.6 51.2 222.9 48.9 221.5 46.3 220.4 43.6 219.6 40.8 219.1 37.9 218.9 35.0 blue
pline 218.9 95.1 219.1 92.2 219.6 89.3 220.4 86.5 221.5 83.8 222.9 81.3 224.6 78.9 226.6 76.7 228.7 74.8 231.1 73.1 233.7 71.7 236.4 70.5 239.2 69.7 242.0 69.3 245.0 69.1 blue
line 160.0 35.0 245.0 95.1 red
text 202.5 101.5 "√3 a = 4r" center bold size=7.4
text 202.5 7.4 "BCC: diagonal plane" center bold size=7
poly 306.0 30.0 378.0 30.0 378.0 102.0 306.0 102.0 thin fill=white
circle 342.0 66.0 25.5 thin fill=pink
pline 331.5 30.0 331.3 32.9 330.8 35.7 330.0 38.4 328.9 41.0 327.6 43.5 325.9 45.9 324.0 48.0 321.9 49.9 319.5 51.6 317.0 52.9 314.4 54.0 311.7 54.8 308.9 55.3 306.0 55.5 blue
pline 306.0 76.5 308.9 76.7 311.7 77.2 314.4 78.0 317.0 79.1 319.5 80.4 321.9 82.1 324.0 84.0 325.9 86.1 327.6 88.5 328.9 91.0 330.0 93.6 330.8 96.3 331.3 99.1 331.5 102.0 blue
pline 378.0 55.5 375.1 55.3 372.3 54.8 369.6 54.0 367.0 52.9 364.5 51.6 362.1 49.9 360.0 48.0 358.1 45.9 356.4 43.5 355.1 41.0 354.0 38.4 353.2 35.7 352.7 32.9 352.5 30.0 blue
pline 352.5 102.0 352.7 99.1 353.2 96.3 354.0 93.6 355.1 91.0 356.4 88.5 358.1 86.1 360.0 84.0 362.1 82.1 364.5 80.4 367.0 79.1 369.6 78.0 372.3 77.2 375.1 76.7 378.0 76.5 blue
line 306.0 30.0 378.0 102.0 red
text 386.0 67.4 "√2 a = 4r" left bold size=7.4
text 342.0 7.4 "FCC: face" center bold size=7
:::

## 1.7.1 APF of the cubic cells

**Simple cubic:** atoms touch along the edge, a = 2r, n = 1.
APF = (4/3)πr^{3}/(2r)^{3} = π/6 = **0.52**

**BCC:** atoms touch along the body diagonal, √3 a = 4r, n = 2.
APF = 2 × (4/3)πr^{3}/(4r/√3)^{3} = √3π/8 = **0.68**

**FCC:** atoms touch along the face diagonal, √2 a = 4r, n = 4.
APF = 4 × (4/3)πr^{3}/(4r/√2)^{3} = π/(3√2) = **0.74**

## 1.7.2 APF of the HCP cell

- Atoms touch along the edge of the hexagon: **a = 2r**. For ideal packing the height is **c = 1.633 a**.
- Area of the hexagon = 6 × (√3/4)a^{2} = (3√3/2)a^{2} = 2.598 a^{2}.
- Volume of the cell = 2.598 a^{2} × 1.633 a = 4.243 a^{3} = 4.243 × 8r^{3} = 33.94 r^{3}.
- Volume of 6 atoms = 6 × (4/3)πr^{3} = 25.13 r^{3}.
- APF = 25.13/33.94 = **0.74**

| Structure | Atoms per cell | Relation of a and r | CN | APF |
|---|---|---|---|---|
| SC | 1 | a = 2r | 6 | 0.52 |
| BCC | 2 | a = 4r/√3 | 8 | 0.68 |
| FCC | 4 | a = 4r/√2 | 12 | 0.74 |
| HCP | 6 | a = 2r, c = 1.633a | 12 | 0.74 |

**FCC and HCP** have the same highest packing of equal balls. They differ only in the order of the layers: **ABCABC** in FCC and **ABAB** in HCP.

:::note Example 7 (change of volume of iron)
Iron changes from BCC to FCC when it is heated above 912 °C. Take the same radius r in both forms. Find the change of volume.
Volume per atom in BCC = (4r/√3)^{3}/2 = 6.16 r^{3}. Volume per atom in FCC = (4r/√2)^{3}/4 = 5.66 r^{3}.
Change = (5.66 − 6.16)/6.16 = **−8.1 %**: iron shrinks. (In real iron the radius grows a little, so the shrinkage is only about 1 %.)
:::

# 1.8 Classification and Coordination of Voids

Even the closest packing leaves empty places between the atoms, called **voids** or **interstitial sites**. Small atoms such as carbon, nitrogen and hydrogen sit in them. A void is named by the shape formed by the atoms around it, and the number of these atoms is the **coordination number of the void**.

:::fig Voids (pink) between the atoms
type: draw
size: 460 124
circle 35.0 58.0 15.0 thin fill=blue
circle 65.0 58.0 15.0 thin fill=blue
circle 50.0 84.0 15.0 thin fill=blue
circle 50.0 66.7 2.3 thin fill=pink
text 50.0 19.4 "triangular" center bold size=7
text 50.0 7.4 "CN 3, ratio 0.155" center size=6.6
circle 143.0 58.0 15.0 thin fill=blue
circle 173.0 58.0 15.0 thin fill=blue
circle 158.0 67.0 15.0 thin fill=blue
circle 158.0 80.3 15.0 thin fill=cream
circle 158.0 63.9 3.2 thin fill=pink
text 158.0 19.4 "tetrahedral" center bold size=7
text 158.0 7.4 "CN 4, ratio 0.225" center size=6.6
circle 251.0 62.0 15.0 thin fill=blue
circle 281.0 62.0 15.0 thin fill=blue
circle 251.0 92.0 15.0 thin fill=blue
circle 281.0 92.0 15.0 thin fill=blue
circle 266.0 77.0 6.2 thin fill=pink
text 266.0 19.4 "octahedral" center bold size=7
text 266.0 7.4 "CN 6, ratio 0.414" center size=6.6
line 350.0 44.0 370.2 58.1 hidden
line 370.2 58.1 414.2 58.1 hidden
line 370.2 58.1 370.2 102.1 hidden
line 350.0 44.0 394.0 44.0 navy
line 350.0 44.0 350.0 88.0 navy
line 394.0 44.0 394.0 88.0 navy
line 350.0 88.0 394.0 88.0 navy
line 394.0 44.0 414.2 58.1 navy
line 394.0 88.0 414.2 102.1 navy
line 350.0 88.0 370.2 102.1 navy
line 370.2 102.1 414.2 102.1 navy
line 414.2 58.1 414.2 102.1 navy
circle 370.2 58.1 6.0 thin fill=blue
circle 370.2 102.1 6.0 thin fill=blue
circle 350.0 44.0 6.0 thin fill=blue
circle 350.0 88.0 6.0 thin fill=blue
circle 414.2 58.1 6.0 thin fill=blue
circle 414.2 102.1 6.0 thin fill=blue
circle 394.0 44.0 6.0 thin fill=blue
circle 394.0 88.0 6.0 thin fill=blue
circle 382.1 73.0 5.4 thin fill=pink
text 384.0 19.4 "cubic" center bold size=7
text 384.0 7.4 "CN 8, ratio 0.732" center size=6.6
:::

| Void | Atoms around it | Radius ratio (void/atom) |
|---|---|---|
| Triangular | 3 | 0.155 |
| **Tetrahedral** | 4 | 0.225 |
| **Octahedral** | 6 | 0.414 |
| Cubic | 8 | 0.732 |

**Radius of the octahedral void.** Four atoms of radius r form a square around the void of radius R. The diagonal of the square is 2r + 2R and its side is 2r:

- 2r + 2R = 2r√2
- R = (√2 − 1)r = **0.414 r**

**Number of voids in close packed crystals (FCC and HCP):** one octahedral void and two tetrahedral voids for each atom. An FCC cell with 4 atoms has **4 octahedral** and **8 tetrahedral** voids.

**Use:** carbon enters the octahedral voids of iron. The voids of FCC iron are larger (0.414 r) than those of BCC iron (at most 0.29 r). This is why FCC iron dissolves up to 2.1 % carbon and BCC iron only 0.02 %.

# 1.9 X-Ray Diffraction and Bragg's Law

The distance between crystal planes is about 0.1 to 0.4 nm. The wavelength of X-rays is of the same size, so a crystal acts as a grating for X-rays. The reflected rays strengthen each other only at certain angles.

:::fig Reflection of X-rays by crystal planes: Bragg's law
type: draw
size: 460 150
line 40.0 20.0 250.0 20.0 thin
circle 55.0 20.0 3.4 thin fill=blue
circle 85.0 20.0 3.4 thin fill=blue
circle 115.0 20.0 3.4 thin fill=blue
circle 145.0 20.0 3.4 thin fill=blue
circle 175.0 20.0 3.4 thin fill=blue
circle 205.0 20.0 3.4 thin fill=blue
circle 235.0 20.0 3.4 thin fill=blue
line 40.0 50.0 250.0 50.0 thin
circle 55.0 50.0 3.4 thin fill=blue
circle 85.0 50.0 3.4 thin fill=blue
circle 115.0 50.0 3.4 thin fill=blue
circle 145.0 50.0 3.4 thin fill=blue
circle 175.0 50.0 3.4 thin fill=blue
circle 205.0 50.0 3.4 thin fill=blue
circle 235.0 50.0 3.4 thin fill=blue
line 40.0 80.0 250.0 80.0 thin
circle 55.0 80.0 3.4 thin fill=blue
circle 85.0 80.0 3.4 thin fill=blue
circle 115.0 80.0 3.4 thin fill=blue
circle 145.0 80.0 3.4 thin fill=blue
circle 175.0 80.0 3.4 thin fill=blue
circle 205.0 80.0 3.4 thin fill=blue
circle 235.0 80.0 3.4 thin fill=blue
arrow 78.9 121.3 145.0 80.0 red
arrow 145.0 80.0 211.1 121.3 red
arrow 50.0 109.4 145.0 50.0 red
arrow 145.0 50.0 240.0 109.4 red
line 145.0 80.0 131.5 58.4 gold
line 145.0 80.0 158.5 58.4 gold
text 126.5 48.8 "C" right size=7.2
text 163.5 48.8 "D" left size=7.2
text 145.0 38.4 "B" center size=7.2
text 145.0 85.4 "A" center size=7.2
pline 123.0 93.8 122.4 92.9 121.9 92.0 121.5 91.0 121.0 90.1 120.7 89.1 120.3 88.2 120.0 87.2 119.7 86.2 119.5 85.2 119.3 84.1 119.2 83.1 119.1 82.1 119.0 81.0 119.0 80.0 thin
text 112.0 84.4 "θ" center size=7.2
pline 171.0 80.0 171.0 81.0 170.9 82.1 170.8 83.1 170.7 84.1 170.5 85.2 170.3 86.2 170.0 87.2 169.7 88.2 169.3 89.1 169.0 90.1 168.5 91.0 168.1 92.0 167.6 92.9 167.0 93.8 thin
text 178.0 84.4 "θ" center size=7.2
dim 258.0 50.0 258.0 80.0 "d"
text 292.0 87.4 "path difference = CB + BD" left size=7.4
text 292.0 71.4 "= d sin θ + d sin θ" left size=7.4
text 292.0 49.4 "nλ = 2d sin θ" left bold size=9
text 292.0 31.4 "Bragg's law" left size=7.4
:::

**Derivation.** Two parallel rays of wavelength λ fall at the angle θ on planes with the spacing d. Ray 1 is reflected at A and ray 2 at B in the next plane. Draw AC and AD perpendicular to ray 2.

- Extra path of ray 2 = CB + BD.
- In the triangle ABC, CB = AB sin θ = d sin θ. In the same way BD = d sin θ.
- Extra path = 2d sin θ.
- The rays strengthen each other when the extra path is a whole number of wavelengths:

**nλ = 2d sin θ** (**Bragg's law**), with n = 1, 2, 3 … the order of reflection.

**Uses:** measuring the lattice parameter, finding the crystal structure, identifying phases, and measuring residual stress and grain size.

**Which planes reflect:** BCC only when h + k + l is **even** (110, 200, 211); FCC only when h, k, l are **all odd or all even** (111, 200, 220); SC all planes.

:::note Example 8 (angle of reflection)
X-rays of wavelength 0.154 nm fall on iron (BCC, a = 0.286 nm). Find the first order angle for the (110) planes.
d = 0.286/√2 = 0.202 nm. sin θ = λ/2d = 0.154/0.404 = 0.381. θ = **22.4°** and 2θ = 44.8°.
:::

:::note Example 9 (lattice parameter from the angle)
The (111) planes of an FCC metal reflect X-rays of 0.154 nm at θ = 19.2° in the first order. Find a.
d = λ/(2 sin θ) = 0.154/(2 × 0.329) = 0.234 nm. a = d√3 = **0.405 nm**: the metal is aluminium.
:::

# 1.10 Point Imperfections

No real crystal is perfect. **Imperfections (defects)** are places where the regular arrangement is disturbed. They are classified by their size: **point (0-D)**, **line (1-D)**, **surface (2-D)** and **volume (3-D)** defects. Many useful properties depend on them: strength, ductility, diffusion and colour.

A **point defect** disturbs only one or two atomic positions.

:::fig Point defects
type: draw
size: 460 106
circle 20.0 32.0 5.4 thin fill=blue
circle 34.0 32.0 5.4 thin fill=blue
circle 48.0 32.0 5.4 thin fill=blue
circle 62.0 32.0 5.4 thin fill=blue
circle 76.0 32.0 5.4 thin fill=blue
circle 20.0 46.0 5.4 thin fill=blue
circle 34.0 46.0 5.4 thin fill=blue
circle 48.0 46.0 5.4 thin fill=blue
circle 62.0 46.0 5.4 thin fill=blue
circle 76.0 46.0 5.4 thin fill=blue
circle 20.0 60.0 5.4 thin fill=blue
circle 34.0 60.0 5.4 thin fill=blue
circle 62.0 60.0 5.4 thin fill=blue
circle 76.0 60.0 5.4 thin fill=blue
circle 20.0 74.0 5.4 thin fill=blue
circle 34.0 74.0 5.4 thin fill=blue
circle 48.0 74.0 5.4 thin fill=blue
circle 62.0 74.0 5.4 thin fill=blue
circle 76.0 74.0 5.4 thin fill=blue
circle 20.0 88.0 5.4 thin fill=blue
circle 34.0 88.0 5.4 thin fill=blue
circle 48.0 88.0 5.4 thin fill=blue
circle 62.0 88.0 5.4 thin fill=blue
circle 76.0 88.0 5.4 thin fill=blue
circle 48.0 60.0 5 dash
text 48.0 11.4 "vacancy" center bold size=7
circle 112.0 32.0 5.4 thin fill=blue
circle 126.0 32.0 5.4 thin fill=blue
circle 140.0 32.0 5.4 thin fill=blue
circle 154.0 32.0 5.4 thin fill=blue
circle 168.0 32.0 5.4 thin fill=blue
circle 112.0 46.0 5.4 thin fill=blue
circle 126.0 46.0 5.4 thin fill=blue
circle 140.0 46.0 5.4 thin fill=blue
circle 154.0 46.0 5.4 thin fill=blue
circle 168.0 46.0 5.4 thin fill=blue
circle 112.0 60.0 5.4 thin fill=blue
circle 126.0 60.0 5.4 thin fill=blue
circle 140.0 60.0 5.4 thin fill=blue
circle 154.0 60.0 5.4 thin fill=blue
circle 168.0 60.0 5.4 thin fill=blue
circle 112.0 74.0 5.4 thin fill=blue
circle 126.0 74.0 5.4 thin fill=blue
circle 140.0 74.0 5.4 thin fill=blue
circle 154.0 74.0 5.4 thin fill=blue
circle 168.0 74.0 5.4 thin fill=blue
circle 112.0 88.0 5.4 thin fill=blue
circle 126.0 88.0 5.4 thin fill=blue
circle 140.0 88.0 5.4 thin fill=blue
circle 154.0 88.0 5.4 thin fill=blue
circle 168.0 88.0 5.4 thin fill=blue
circle 147.0 67.0 2.6 thin fill=pink
text 140.0 11.4 "interstitial" center bold size=7
circle 204.0 32.0 5.4 thin fill=blue
circle 218.0 32.0 5.4 thin fill=blue
circle 232.0 32.0 5.4 thin fill=blue
circle 246.0 32.0 5.4 thin fill=blue
circle 260.0 32.0 5.4 thin fill=blue
circle 204.0 46.0 5.4 thin fill=blue
circle 218.0 46.0 5.4 thin fill=blue
circle 232.0 46.0 5.4 thin fill=blue
circle 246.0 46.0 5.4 thin fill=blue
circle 260.0 46.0 5.4 thin fill=blue
circle 204.0 60.0 5.4 thin fill=blue
circle 218.0 60.0 5.4 thin fill=blue
circle 246.0 60.0 5.4 thin fill=blue
circle 260.0 60.0 5.4 thin fill=blue
circle 204.0 74.0 5.4 thin fill=blue
circle 218.0 74.0 5.4 thin fill=blue
circle 232.0 74.0 5.4 thin fill=blue
circle 246.0 74.0 5.4 thin fill=blue
circle 260.0 74.0 5.4 thin fill=blue
circle 204.0 88.0 5.4 thin fill=blue
circle 218.0 88.0 5.4 thin fill=blue
circle 232.0 88.0 5.4 thin fill=blue
circle 246.0 88.0 5.4 thin fill=blue
circle 260.0 88.0 5.4 thin fill=blue
circle 232.0 60.0 6.6 thin fill=pink
text 232.0 11.4 "substitutional" center bold size=7
circle 296.0 32.0 6.0 thin fill=green
text 296.0 29.4 "−" center bold size=6
circle 310.0 32.0 4.0 thin fill=cream
text 310.0 29.4 "+" center bold size=6
circle 324.0 32.0 6.0 thin fill=green
text 324.0 29.4 "−" center bold size=6
circle 338.0 32.0 4.0 thin fill=cream
text 338.0 29.4 "+" center bold size=6
circle 352.0 32.0 6.0 thin fill=green
text 352.0 29.4 "−" center bold size=6
circle 296.0 46.0 4.0 thin fill=cream
text 296.0 43.4 "+" center bold size=6
circle 310.0 46.0 6.0 thin fill=green
text 310.0 43.4 "−" center bold size=6
circle 324.0 46.0 4.0 thin fill=cream
text 324.0 43.4 "+" center bold size=6
circle 338.0 46.0 6.0 thin fill=green
text 338.0 43.4 "−" center bold size=6
circle 352.0 46.0 4.0 thin fill=cream
text 352.0 43.4 "+" center bold size=6
circle 296.0 60.0 6.0 thin fill=green
text 296.0 57.4 "−" center bold size=6
circle 324.0 60.0 6.0 thin fill=green
text 324.0 57.4 "−" center bold size=6
circle 338.0 60.0 4.0 thin fill=cream
text 338.0 57.4 "+" center bold size=6
circle 352.0 60.0 6.0 thin fill=green
text 352.0 57.4 "−" center bold size=6
circle 296.0 74.0 4.0 thin fill=cream
text 296.0 71.4 "+" center bold size=6
circle 310.0 74.0 6.0 thin fill=green
text 310.0 71.4 "−" center bold size=6
circle 324.0 74.0 4.0 thin fill=cream
text 324.0 71.4 "+" center bold size=6
circle 352.0 74.0 4.0 thin fill=cream
text 352.0 71.4 "+" center bold size=6
circle 296.0 88.0 6.0 thin fill=green
text 296.0 85.4 "−" center bold size=6
circle 310.0 88.0 4.0 thin fill=cream
text 310.0 85.4 "+" center bold size=6
circle 324.0 88.0 6.0 thin fill=green
text 324.0 85.4 "−" center bold size=6
circle 338.0 88.0 4.0 thin fill=cream
text 338.0 85.4 "+" center bold size=6
circle 352.0 88.0 6.0 thin fill=green
text 352.0 85.4 "−" center bold size=6
circle 310.0 60.0 4 dash
circle 338.0 74.0 6 dash
text 324.0 11.4 "Schottky" center bold size=7
circle 388.0 32.0 6.0 thin fill=green
text 388.0 29.4 "−" center bold size=6
circle 402.0 32.0 4.0 thin fill=cream
text 402.0 29.4 "+" center bold size=6
circle 416.0 32.0 6.0 thin fill=green
text 416.0 29.4 "−" center bold size=6
circle 430.0 32.0 4.0 thin fill=cream
text 430.0 29.4 "+" center bold size=6
circle 444.0 32.0 6.0 thin fill=green
text 444.0 29.4 "−" center bold size=6
circle 388.0 46.0 4.0 thin fill=cream
text 388.0 43.4 "+" center bold size=6
circle 402.0 46.0 6.0 thin fill=green
text 402.0 43.4 "−" center bold size=6
circle 416.0 46.0 4.0 thin fill=cream
text 416.0 43.4 "+" center bold size=6
circle 430.0 46.0 6.0 thin fill=green
text 430.0 43.4 "−" center bold size=6
circle 444.0 46.0 4.0 thin fill=cream
text 444.0 43.4 "+" center bold size=6
circle 388.0 60.0 6.0 thin fill=green
text 388.0 57.4 "−" center bold size=6
circle 416.0 60.0 6.0 thin fill=green
text 416.0 57.4 "−" center bold size=6
circle 430.0 60.0 4.0 thin fill=cream
text 430.0 57.4 "+" center bold size=6
circle 444.0 60.0 6.0 thin fill=green
text 444.0 57.4 "−" center bold size=6
circle 388.0 74.0 4.0 thin fill=cream
text 388.0 71.4 "+" center bold size=6
circle 402.0 74.0 6.0 thin fill=green
text 402.0 71.4 "−" center bold size=6
circle 416.0 74.0 4.0 thin fill=cream
text 416.0 71.4 "+" center bold size=6
circle 430.0 74.0 6.0 thin fill=green
text 430.0 71.4 "−" center bold size=6
circle 444.0 74.0 4.0 thin fill=cream
text 444.0 71.4 "+" center bold size=6
circle 388.0 88.0 6.0 thin fill=green
text 388.0 85.4 "−" center bold size=6
circle 402.0 88.0 4.0 thin fill=cream
text 402.0 85.4 "+" center bold size=6
circle 416.0 88.0 6.0 thin fill=green
text 416.0 85.4 "−" center bold size=6
circle 430.0 88.0 4.0 thin fill=cream
text 430.0 85.4 "+" center bold size=6
circle 444.0 88.0 6.0 thin fill=green
text 444.0 85.4 "−" center bold size=6
circle 402.0 60.0 4 dash
circle 423.0 67.0 2.8 thin fill=cream
text 416.0 11.4 "Frenkel" center bold size=7
:::

- **Vacancy:** an atom is missing from its place. Vacancies form during solidification, by heating and by radiation. They make diffusion possible.
- **Self-interstitial:** an atom of the metal itself is pushed into a void. It distorts the crystal strongly and is rare.
- **Interstitial impurity:** a small foreign atom sits in a void. Example: carbon in iron.
- **Substitutional impurity:** a foreign atom takes the place of a host atom. Example: zinc in copper.
- **Schottky defect:** in an ionic crystal one positive and one negative ion are missing together, so the crystal stays neutral.
- **Frenkel defect:** an ion leaves its place and goes to a void nearby, giving a vacancy and an interstitial together.

**Number of vacancies at the temperature T:** **N_{v} = N exp(−Q_{v}/kT)**

N is the number of atomic sites per m^{3}, Q_{v} the energy to form a vacancy, k = 8.62 × 10^{−5} eV/K and T the temperature in kelvin. The number grows very fast with temperature.

:::note Example 10 (vacancies in copper)
Find the number of vacancies per m^{3} in copper at 800 °C. N = 8.45 × 10^{28} per m^{3} and Q_{v} = 0.9 eV.
T = 1073 K. kT = 8.62 × 10^{−5} × 1073 = 0.0925 eV. Q_{v}/kT = 9.73.
N_{v} = 8.45 × 10^{28} × e^{−9.73} = 8.45 × 10^{28} × 5.94 × 10^{−5} = **5.0 × 10^{24} per m^{3}**.
:::

# 1.11 Line Imperfections (Dislocations)

A **dislocation** is a line in the crystal around which the atoms are out of place. It is the border between the part of the crystal that has slipped and the part that has not.

The **Burgers vector b** gives the size and direction of the distortion. To find it, a closed path is drawn around the dislocation (**Burgers circuit**). The step needed to close the same path in a perfect crystal is b.

:::fig Edge and screw dislocations
type: draw
size: 460 126
circle 21.9 28.0 4.0 thin fill=blue
circle 35.0 28.0 4.0 thin fill=blue
circle 48.0 28.0 4.0 thin fill=blue
circle 61.0 28.0 4.0 thin fill=blue
circle 83.0 28.0 4.0 thin fill=blue
circle 96.0 28.0 4.0 thin fill=blue
circle 109.0 28.0 4.0 thin fill=blue
circle 122.0 28.0 4.0 thin fill=blue
circle 23.6 41.0 4.0 thin fill=blue
circle 36.6 41.0 4.0 thin fill=blue
circle 49.6 41.0 4.0 thin fill=blue
circle 62.6 41.0 4.0 thin fill=blue
circle 81.4 41.0 4.0 thin fill=blue
circle 94.4 41.0 4.0 thin fill=blue
circle 107.4 41.0 4.0 thin fill=blue
circle 120.4 41.0 4.0 thin fill=blue
circle 26.5 54.0 4.0 thin fill=blue
circle 39.5 54.0 4.0 thin fill=blue
circle 52.5 54.0 4.0 thin fill=blue
circle 65.5 54.0 4.0 thin fill=blue
circle 78.5 54.0 4.0 thin fill=blue
circle 91.5 54.0 4.0 thin fill=blue
circle 104.5 54.0 4.0 thin fill=blue
circle 117.5 54.0 4.0 thin fill=blue
circle 17.6 67.0 4.0 thin fill=blue
circle 30.6 67.0 4.0 thin fill=blue
circle 43.6 67.0 4.0 thin fill=blue
circle 56.6 67.0 4.0 thin fill=blue
circle 72.0 67.0 4.0 thin fill=pink
circle 87.4 67.0 4.0 thin fill=blue
circle 100.4 67.0 4.0 thin fill=blue
circle 113.4 67.0 4.0 thin fill=blue
circle 126.4 67.0 4.0 thin fill=blue
circle 20.0 80.0 4.0 thin fill=blue
circle 33.0 80.0 4.0 thin fill=blue
circle 46.0 80.0 4.0 thin fill=blue
circle 59.0 80.0 4.0 thin fill=blue
circle 72.0 80.0 4.0 thin fill=pink
circle 85.0 80.0 4.0 thin fill=blue
circle 98.0 80.0 4.0 thin fill=blue
circle 111.0 80.0 4.0 thin fill=blue
circle 124.0 80.0 4.0 thin fill=blue
circle 20.0 93.0 4.0 thin fill=blue
circle 33.0 93.0 4.0 thin fill=blue
circle 46.0 93.0 4.0 thin fill=blue
circle 59.0 93.0 4.0 thin fill=blue
circle 72.0 93.0 4.0 thin fill=pink
circle 85.0 93.0 4.0 thin fill=blue
circle 98.0 93.0 4.0 thin fill=blue
circle 111.0 93.0 4.0 thin fill=blue
circle 124.0 93.0 4.0 thin fill=blue
line 65.0 58.5 79.0 58.5 red
line 72.0 58.5 72.0 58.5 red
text 72.0 7.4 "edge dislocation" center bold size=7
arrow 141.0 59.2 158.0 59.2 red
text 148.8 64.6 "b" center bold size=7.4
line 72.0 98.2 102.0 113.8 thin
dot 72.0 98.2
text 105.0 111.2 "extra half plane" left size=6.8
poly 196.0 28.0 292.0 28.0 292.0 60.0 244.0 72.0 196.0 72.0 thin fill=blue
poly 196.0 72.0 244.0 72.0 262.5 83.1 310.5 83.1 325.6 92.2 229.6 92.2 thin fill=cream
poly 244.0 72.0 292.0 60.0 310.5 83.1 262.5 83.1 thin fill=pink
poly 292.0 28.0 325.6 48.2 325.6 92.2 310.5 83.1 292.0 60.0 thin fill=grey
line 244.0 72.0 262.5 83.1 red
text 262.0 7.4 "screw dislocation" center bold size=7
text 340.0 101.4 "edge: b ⟂ dislocation line" left size=7
text 340.0 87.4 "moves in the direction of b" left size=7
text 340.0 67.4 "screw: b ∥ dislocation line" left size=7
text 340.0 53.4 "moves at 90° to b" left size=7
text 340.0 33.4 "mixed: both together" left size=7
:::

- **Edge dislocation:** an extra half plane of atoms ends inside the crystal. The dislocation line is the edge of this half plane, and **b is perpendicular to the line**. The crystal is compressed near the half plane and stretched on the other side.
- **Screw dislocation:** one part of the crystal is sheared by one atomic distance, so the planes around the line form a spiral like a staircase. **b is parallel to the line**.
- **Mixed dislocation:** has both edge and screw parts. Most real dislocations are mixed.

| Point | Edge dislocation | Screw dislocation |
|---|---|---|
| Burgers vector | Perpendicular to the line | Parallel to the line |
| Cause | Extra half plane | Shear of one part |
| Moves | In the direction of b | At right angles to b |
| Special movement | Climb, with the help of vacancies | Cross slip to another plane |

**Dislocation density** is the total length of dislocations per unit volume. It is about 10^{10} per m^{2} in an annealed metal and up to 10^{16} per m^{2} in a cold worked metal.

**Importance:** metals deform because dislocations move. If the dislocations are stopped, the metal becomes stronger.

# 1.12 Surface and Volume Imperfections

:::fig Surface (2-D) and volume (3-D) defects
type: draw
size: 460 122
circle 17.0 29.0 4.0 thin fill=blue
circle 17.0 40.0 4.0 thin fill=blue
circle 17.0 51.0 4.0 thin fill=blue
circle 17.0 62.0 4.0 thin fill=blue
circle 17.0 73.0 4.0 thin fill=blue
circle 17.0 84.0 4.0 thin fill=blue
circle 17.0 95.0 4.0 thin fill=blue
circle 28.0 29.0 4.0 thin fill=blue
circle 28.0 40.0 4.0 thin fill=blue
circle 28.0 51.0 4.0 thin fill=blue
circle 28.0 62.0 4.0 thin fill=blue
circle 28.0 73.0 4.0 thin fill=blue
circle 28.0 84.0 4.0 thin fill=blue
circle 28.0 95.0 4.0 thin fill=blue
circle 39.0 29.0 4.0 thin fill=blue
circle 39.0 40.0 4.0 thin fill=blue
circle 39.0 51.0 4.0 thin fill=blue
circle 39.0 62.0 4.0 thin fill=blue
circle 39.0 73.0 4.0 thin fill=blue
circle 39.0 84.0 4.0 thin fill=blue
circle 39.0 95.0 4.0 thin fill=blue
circle 50.0 29.0 4.0 thin fill=blue
circle 50.0 40.0 4.0 thin fill=blue
circle 50.0 51.0 4.0 thin fill=blue
circle 50.0 62.0 4.0 thin fill=blue
circle 50.0 73.0 4.0 thin fill=blue
circle 50.0 84.0 4.0 thin fill=blue
circle 50.0 95.0 4.0 thin fill=blue
circle 61.0 29.0 4.0 thin fill=blue
circle 61.0 40.0 4.0 thin fill=blue
circle 61.0 51.0 4.0 thin fill=blue
circle 78.8 28.5 4.0 thin fill=pink
circle 88.9 32.9 4.0 thin fill=pink
circle 84.4 43.0 4.0 thin fill=pink
circle 79.9 53.0 4.0 thin fill=pink
circle 75.4 63.1 4.0 thin fill=pink
circle 70.9 73.1 4.0 thin fill=pink
circle 98.9 37.4 4.0 thin fill=pink
circle 94.4 47.5 4.0 thin fill=pink
circle 90.0 57.5 4.0 thin fill=pink
circle 85.5 67.6 4.0 thin fill=pink
circle 81.0 77.6 4.0 thin fill=pink
circle 76.5 87.6 4.0 thin fill=pink
circle 72.0 97.7 4.0 thin fill=pink
circle 113.5 31.9 4.0 thin fill=pink
circle 109.0 41.9 4.0 thin fill=pink
circle 104.5 52.0 4.0 thin fill=pink
circle 100.0 62.0 4.0 thin fill=pink
circle 95.5 72.0 4.0 thin fill=pink
circle 91.0 82.1 4.0 thin fill=pink
circle 86.5 92.1 4.0 thin fill=pink
circle 123.5 36.4 4.0 thin fill=pink
circle 119.0 46.4 4.0 thin fill=pink
circle 114.5 56.4 4.0 thin fill=pink
circle 110.0 66.5 4.0 thin fill=pink
circle 105.6 76.5 4.0 thin fill=pink
circle 101.1 86.6 4.0 thin fill=pink
circle 96.6 96.6 4.0 thin fill=pink
circle 124.6 60.9 4.0 thin fill=pink
circle 120.1 71.0 4.0 thin fill=pink
circle 115.6 81.0 4.0 thin fill=pink
circle 111.1 91.1 4.0 thin fill=pink
circle 125.6 85.5 4.0 thin fill=pink
circle 121.2 95.5 4.0 thin fill=pink
line 74.0 26.0 58.0 102.0 red
text 70.0 7.4 "grain boundary" center bold size=7
circle 183.0 32.0 4.0 thin fill=blue
circle 194.0 32.0 4.0 thin fill=blue
circle 205.0 32.0 4.0 thin fill=blue
circle 216.0 32.0 4.0 thin fill=blue
circle 227.0 32.0 4.0 thin fill=blue
circle 238.0 32.0 4.0 thin fill=blue
circle 249.0 32.0 4.0 thin fill=blue
circle 260.0 32.0 4.0 thin fill=blue
circle 178.0 43.0 4.0 thin fill=blue
circle 189.0 43.0 4.0 thin fill=blue
circle 200.0 43.0 4.0 thin fill=blue
circle 211.0 43.0 4.0 thin fill=blue
circle 222.0 43.0 4.0 thin fill=blue
circle 233.0 43.0 4.0 thin fill=blue
circle 244.0 43.0 4.0 thin fill=blue
circle 255.0 43.0 4.0 thin fill=blue
circle 173.0 54.0 4.0 thin fill=blue
circle 184.0 54.0 4.0 thin fill=blue
circle 195.0 54.0 4.0 thin fill=blue
circle 206.0 54.0 4.0 thin fill=blue
circle 217.0 54.0 4.0 thin fill=blue
circle 228.0 54.0 4.0 thin fill=blue
circle 239.0 54.0 4.0 thin fill=blue
circle 250.0 54.0 4.0 thin fill=blue
circle 168.0 65.0 4.0 thin fill=cream
circle 179.0 65.0 4.0 thin fill=cream
circle 190.0 65.0 4.0 thin fill=cream
circle 201.0 65.0 4.0 thin fill=cream
circle 212.0 65.0 4.0 thin fill=cream
circle 223.0 65.0 4.0 thin fill=cream
circle 234.0 65.0 4.0 thin fill=cream
circle 245.0 65.0 4.0 thin fill=cream
circle 173.0 76.0 4.0 thin fill=pink
circle 184.0 76.0 4.0 thin fill=pink
circle 195.0 76.0 4.0 thin fill=pink
circle 206.0 76.0 4.0 thin fill=pink
circle 217.0 76.0 4.0 thin fill=pink
circle 228.0 76.0 4.0 thin fill=pink
circle 239.0 76.0 4.0 thin fill=pink
circle 250.0 76.0 4.0 thin fill=pink
circle 178.0 87.0 4.0 thin fill=pink
circle 189.0 87.0 4.0 thin fill=pink
circle 200.0 87.0 4.0 thin fill=pink
circle 211.0 87.0 4.0 thin fill=pink
circle 222.0 87.0 4.0 thin fill=pink
circle 233.0 87.0 4.0 thin fill=pink
circle 244.0 87.0 4.0 thin fill=pink
circle 255.0 87.0 4.0 thin fill=pink
circle 183.0 98.0 4.0 thin fill=pink
circle 194.0 98.0 4.0 thin fill=pink
circle 205.0 98.0 4.0 thin fill=pink
circle 216.0 98.0 4.0 thin fill=pink
circle 227.0 98.0 4.0 thin fill=pink
circle 238.0 98.0 4.0 thin fill=pink
circle 249.0 98.0 4.0 thin fill=pink
circle 260.0 98.0 4.0 thin fill=pink
line 160.0 65.0 270.0 65.0 red
text 212.0 7.4 "twin boundary" center bold size=7
circle 300.0 32.0 4.0 thin fill=blue
circle 311.0 32.0 4.0 thin fill=blue
circle 322.0 32.0 4.0 thin fill=blue
circle 333.0 32.0 4.0 thin fill=blue
circle 347.2 35.4 4.0 thin fill=pink
circle 358.2 35.4 4.0 thin fill=pink
circle 369.2 35.4 4.0 thin fill=pink
circle 380.2 35.4 4.0 thin fill=pink
circle 300.0 43.0 4.0 thin fill=blue
circle 311.0 43.0 4.0 thin fill=blue
circle 322.0 43.0 4.0 thin fill=blue
circle 333.0 43.0 4.0 thin fill=blue
circle 347.2 46.4 4.0 thin fill=pink
circle 358.2 46.4 4.0 thin fill=pink
circle 369.2 46.4 4.0 thin fill=pink
circle 380.2 46.4 4.0 thin fill=pink
circle 300.0 54.0 4.0 thin fill=blue
circle 311.0 54.0 4.0 thin fill=blue
circle 322.0 54.0 4.0 thin fill=blue
circle 333.0 54.0 4.0 thin fill=blue
circle 347.2 57.4 4.0 thin fill=pink
circle 358.2 57.4 4.0 thin fill=pink
circle 369.2 57.4 4.0 thin fill=pink
circle 380.2 57.4 4.0 thin fill=pink
circle 300.0 65.0 4.0 thin fill=blue
circle 311.0 65.0 4.0 thin fill=blue
circle 322.0 65.0 4.0 thin fill=blue
circle 333.0 65.0 4.0 thin fill=blue
circle 347.2 68.4 4.0 thin fill=pink
circle 358.2 68.4 4.0 thin fill=pink
circle 369.2 68.4 4.0 thin fill=pink
circle 380.2 68.4 4.0 thin fill=pink
circle 300.0 76.0 4.0 thin fill=blue
circle 311.0 76.0 4.0 thin fill=blue
circle 322.0 76.0 4.0 thin fill=blue
circle 333.0 76.0 4.0 thin fill=blue
circle 347.2 79.4 4.0 thin fill=pink
circle 358.2 79.4 4.0 thin fill=pink
circle 369.2 79.4 4.0 thin fill=pink
circle 380.2 79.4 4.0 thin fill=pink
circle 300.0 87.0 4.0 thin fill=blue
circle 311.0 87.0 4.0 thin fill=blue
circle 322.0 87.0 4.0 thin fill=blue
circle 333.0 87.0 4.0 thin fill=blue
circle 347.2 90.4 4.0 thin fill=pink
circle 358.2 90.4 4.0 thin fill=pink
circle 369.2 90.4 4.0 thin fill=pink
circle 380.2 90.4 4.0 thin fill=pink
circle 300.0 98.0 4.0 thin fill=blue
circle 311.0 98.0 4.0 thin fill=blue
circle 322.0 98.0 4.0 thin fill=blue
circle 333.0 98.0 4.0 thin fill=blue
circle 347.2 101.4 4.0 thin fill=pink
circle 358.2 101.4 4.0 thin fill=pink
circle 369.2 101.4 4.0 thin fill=pink
circle 380.2 101.4 4.0 thin fill=pink
line 340.2 26.0 340.2 106.0 red
text 342.0 7.4 "low-angle (tilt)" center bold size=7
poly 398.0 28.0 454.0 28.0 454.0 104.0 398.0 104.0 thin fill=white
circle 416.0 42.0 7.0 thin fill=grey
circle 434.0 86.0 9.0 thin fill=grey
circle 404.0 80.0 5.0 thin fill=grey
circle 440.0 54.0 4.0 thin fill=grey
text 426.0 7.4 "voids, inclusions" center bold size=7
:::

## 1.12.1 Surface (two-dimensional) defects

- **External surface:** atoms on the surface have fewer neighbours and a higher energy.
- **Grain boundary:** the narrow zone, a few atoms thick, between two crystals of different direction. If the difference of angle is below about 10° it is a **low-angle boundary** (a row of dislocations), otherwise a **high-angle boundary**. Grain boundaries stop dislocations, so a **fine-grained metal is stronger**. They are attacked first by etching acids.
- **Twin boundary:** the atoms on one side are the mirror image of those on the other side.
- **Stacking fault:** a mistake in the order of layers, for example ABC**AB**ABC in an FCC crystal.

**ASTM grain size number G:** N = 2^{G−1}, where N is the number of grains per square inch at a magnification of 100. A larger G means finer grains.

:::note Example 11 (ASTM grain size)
A photo taken at 100× shows 64 grains per square inch. Then 2^{G−1} = 64 = 2^{6}, so G = **7**.
:::

## 1.12.2 Volume (three-dimensional) defects

- **Voids and pores:** groups of vacancies, or gas trapped during casting.
- **Cracks:** formed by cooling stresses or by loading.
- **Inclusions:** foreign particles such as slag, sand or oxide.
- **Precipitates:** small particles of a second phase. When they are fine and well spread they make the metal stronger.

Volume defects are large enough to be found by X-ray or ultrasonic testing. Cracks and pores reduce the strength, because stress is concentrated around them.

# 1.13 Free Volume in Amorphous Solids

In an amorphous solid the atoms or chains are not packed as closely as they could be. The total volume of the solid is larger than the volume needed by the atoms. The difference is the **free volume**.

**Free volume V_{f} = V − V_{0}**, with V the total volume and V_{0} the occupied volume.

:::fig Free volume in amorphous solids
type: draw
size: 460 124
arrow 60.0 22.0 230.0 22.0 navy
arrow 60.0 22.0 60.0 114.0 navy
text 230.0 10.4 "temperature" right size=7
text 64.0 109.4 "volume" left size=7
pline 70.0 60.0 130.0 68.0 210.0 102.0 red
pline 70.0 44.0 210.0 60.0 blue
poly 70.0 44.0 130.0 50.9 130.0 68.0 70.0 60.0 thin fill=pink
pline 70.0 60.0 130.0 68.0 210.0 102.0 red
pline 70.0 44.0 210.0 60.0 blue
line 130.0 22.0 130.0 68.0 hidden
text 130.0 10.4 "T_{g}" center size=7
text 98.0 52.4 "free volume" center size=6.6
text 214.0 101.4 "amorphous solid" left size=6.8
text 214.0 59.4 "occupied volume" left size=6.8
circle 316.0 34.0 8.0 thin fill=blue
circle 333.0 31.0 8.0 thin fill=blue
circle 351.0 38.0 8.0 thin fill=blue
circle 370.0 34.0 8.0 thin fill=blue
circle 322.0 51.0 8.0 thin fill=blue
circle 343.0 56.0 8.0 thin fill=blue
circle 363.0 53.0 8.0 thin fill=blue
circle 382.0 50.0 8.0 thin fill=blue
circle 313.0 70.0 8.0 thin fill=blue
circle 332.0 75.0 8.0 thin fill=blue
circle 355.0 72.0 8.0 thin fill=blue
circle 376.0 69.0 8.0 thin fill=blue
circle 324.0 92.0 8.0 thin fill=blue
circle 345.0 91.0 8.0 thin fill=blue
circle 367.0 88.0 8.0 thin fill=blue
circle 385.0 87.0 8.0 thin fill=blue
poly 338.0 62.0 338.0 62.4 337.9 62.9 337.7 63.3 337.5 63.7 337.2 64.1 336.8 64.4 336.4 64.7 336.0 64.9 335.5 65.1 335.0 65.3 334.5 65.4 334.0 65.4 333.5 65.4 333.0 65.3 332.5 65.1 332.0 64.9 331.6 64.7 331.2 64.4 330.8 64.1 330.5 63.7 330.3 63.3 330.1 62.9 330.0 62.4 330.0 62.0 330.0 61.6 330.1 61.1 330.3 60.7 330.5 60.3 330.8 59.9 331.2 59.6 331.6 59.3 332.0 59.1 332.5 58.9 333.0 58.7 333.5 58.6 334.0 58.6 334.5 58.6 335.0 58.7 335.5 58.9 336.0 59.1 336.4 59.3 336.8 59.6 337.2 59.9 337.5 60.3 337.7 60.7 337.9 61.1 338.0 61.6 thin fill=pink
line 334.0 62.0 296.0 100.0 thin
text 292.0 99.4 "empty" right size=6.8
text 292.0 90.4 "places" right size=6.8
text 348.0 5.4 "structure of a glass" center bold size=7
:::

- **Above T_{g}** the free volume grows quickly with temperature. The atoms have room to move, so the material is soft, like rubber or a thick liquid.
- **Below T_{g}** the free volume is frozen at about 2.5 % of the volume. The atoms can hardly move, and the material is hard and brittle.
- Fast cooling locks in more free volume than slow cooling. On long heating just below T_{g} the free volume slowly becomes smaller (**physical ageing**), and the material becomes stiffer and more brittle.

**Effects of more free volume:** lower density, lower T_{g} and viscosity, faster diffusion of gases, easier deformation. **Plasticizers** are small molecules added to PVC to raise its free volume and make it flexible.

In **metallic glasses** plastic flow takes place where the free volume is high: small groups of atoms rearrange themselves there, because there are no dislocations.

# 1.14 Slip

Plastic deformation of a metal takes place mainly by **slip**: one part of the crystal slides over another part along a definite plane and in a definite direction. The parts move by whole atomic distances, so the crystal structure is not changed. Slip happens by the **movement of dislocations**, not by the sliding of the whole plane at once. That is why the real strength of a metal is hundreds of times smaller than the strength calculated for a perfect crystal.

:::fig Slip, twinning and the resolved shear stress
type: draw
size: 460 136
circle 24.0 42.0 4.0 thin fill=blue
circle 35.0 42.0 4.0 thin fill=blue
circle 46.0 42.0 4.0 thin fill=blue
circle 57.0 42.0 4.0 thin fill=blue
circle 68.0 42.0 4.0 thin fill=blue
circle 79.0 42.0 4.0 thin fill=blue
circle 90.0 42.0 4.0 thin fill=blue
circle 24.0 53.0 4.0 thin fill=blue
circle 35.0 53.0 4.0 thin fill=blue
circle 46.0 53.0 4.0 thin fill=blue
circle 57.0 53.0 4.0 thin fill=blue
circle 68.0 53.0 4.0 thin fill=blue
circle 79.0 53.0 4.0 thin fill=blue
circle 90.0 53.0 4.0 thin fill=blue
circle 24.0 64.0 4.0 thin fill=blue
circle 35.0 64.0 4.0 thin fill=blue
circle 46.0 64.0 4.0 thin fill=blue
circle 57.0 64.0 4.0 thin fill=blue
circle 68.0 64.0 4.0 thin fill=blue
circle 79.0 64.0 4.0 thin fill=blue
circle 90.0 64.0 4.0 thin fill=blue
circle 24.0 75.0 4.0 thin fill=blue
circle 35.0 75.0 4.0 thin fill=blue
circle 46.0 75.0 4.0 thin fill=blue
circle 57.0 75.0 4.0 thin fill=blue
circle 68.0 75.0 4.0 thin fill=blue
circle 79.0 75.0 4.0 thin fill=blue
circle 90.0 75.0 4.0 thin fill=blue
circle 24.0 86.0 4.0 thin fill=pink
circle 35.0 86.0 4.0 thin fill=pink
circle 46.0 86.0 4.0 thin fill=pink
circle 57.0 86.0 4.0 thin fill=pink
circle 68.0 86.0 4.0 thin fill=pink
circle 79.0 86.0 4.0 thin fill=pink
circle 90.0 86.0 4.0 thin fill=pink
circle 24.0 97.0 4.0 thin fill=pink
circle 35.0 97.0 4.0 thin fill=pink
circle 46.0 97.0 4.0 thin fill=pink
circle 57.0 97.0 4.0 thin fill=pink
circle 68.0 97.0 4.0 thin fill=pink
circle 79.0 97.0 4.0 thin fill=pink
circle 90.0 97.0 4.0 thin fill=pink
circle 24.0 108.0 4.0 thin fill=pink
circle 35.0 108.0 4.0 thin fill=pink
circle 46.0 108.0 4.0 thin fill=pink
circle 57.0 108.0 4.0 thin fill=pink
circle 68.0 108.0 4.0 thin fill=pink
circle 79.0 108.0 4.0 thin fill=pink
circle 90.0 108.0 4.0 thin fill=pink
line 16.0 80.5 100.0 80.5 red
text 57.0 17.4 "before slip" center bold size=7
arrow 70.0 124.0 94.0 124.0 red
text 60.0 121.4 "τ" center size=7.4
circle 134.0 42.0 4.0 thin fill=blue
circle 145.0 42.0 4.0 thin fill=blue
circle 156.0 42.0 4.0 thin fill=blue
circle 167.0 42.0 4.0 thin fill=blue
circle 178.0 42.0 4.0 thin fill=blue
circle 189.0 42.0 4.0 thin fill=blue
circle 200.0 42.0 4.0 thin fill=blue
circle 134.0 53.0 4.0 thin fill=blue
circle 145.0 53.0 4.0 thin fill=blue
circle 156.0 53.0 4.0 thin fill=blue
circle 167.0 53.0 4.0 thin fill=blue
circle 178.0 53.0 4.0 thin fill=blue
circle 189.0 53.0 4.0 thin fill=blue
circle 200.0 53.0 4.0 thin fill=blue
circle 134.0 64.0 4.0 thin fill=blue
circle 145.0 64.0 4.0 thin fill=blue
circle 156.0 64.0 4.0 thin fill=blue
circle 167.0 64.0 4.0 thin fill=blue
circle 178.0 64.0 4.0 thin fill=blue
circle 189.0 64.0 4.0 thin fill=blue
circle 200.0 64.0 4.0 thin fill=blue
circle 134.0 75.0 4.0 thin fill=blue
circle 145.0 75.0 4.0 thin fill=blue
circle 156.0 75.0 4.0 thin fill=blue
circle 167.0 75.0 4.0 thin fill=blue
circle 178.0 75.0 4.0 thin fill=blue
circle 189.0 75.0 4.0 thin fill=blue
circle 200.0 75.0 4.0 thin fill=blue
circle 156.0 86.0 4.0 thin fill=pink
circle 167.0 86.0 4.0 thin fill=pink
circle 178.0 86.0 4.0 thin fill=pink
circle 189.0 86.0 4.0 thin fill=pink
circle 200.0 86.0 4.0 thin fill=pink
circle 211.0 86.0 4.0 thin fill=pink
circle 222.0 86.0 4.0 thin fill=pink
circle 156.0 97.0 4.0 thin fill=pink
circle 167.0 97.0 4.0 thin fill=pink
circle 178.0 97.0 4.0 thin fill=pink
circle 189.0 97.0 4.0 thin fill=pink
circle 200.0 97.0 4.0 thin fill=pink
circle 211.0 97.0 4.0 thin fill=pink
circle 222.0 97.0 4.0 thin fill=pink
circle 156.0 108.0 4.0 thin fill=pink
circle 167.0 108.0 4.0 thin fill=pink
circle 178.0 108.0 4.0 thin fill=pink
circle 189.0 108.0 4.0 thin fill=pink
circle 200.0 108.0 4.0 thin fill=pink
circle 211.0 108.0 4.0 thin fill=pink
circle 222.0 108.0 4.0 thin fill=pink
line 126.0 80.5 232.0 80.5 red
text 178.0 17.4 "after slip" center bold size=7
circle 268.0 42.0 4.0 thin fill=blue
circle 279.0 42.0 4.0 thin fill=blue
circle 290.0 42.0 4.0 thin fill=blue
circle 301.0 42.0 4.0 thin fill=blue
circle 312.0 42.0 4.0 thin fill=blue
circle 323.0 42.0 4.0 thin fill=blue
circle 334.0 42.0 4.0 thin fill=blue
circle 268.0 53.0 4.0 thin fill=blue
circle 279.0 53.0 4.0 thin fill=blue
circle 290.0 53.0 4.0 thin fill=blue
circle 301.0 53.0 4.0 thin fill=blue
circle 312.0 53.0 4.0 thin fill=blue
circle 323.0 53.0 4.0 thin fill=blue
circle 334.0 53.0 4.0 thin fill=blue
circle 271.7 64.0 4.0 thin fill=pink
circle 282.7 64.0 4.0 thin fill=pink
circle 293.7 64.0 4.0 thin fill=pink
circle 304.7 64.0 4.0 thin fill=pink
circle 315.7 64.0 4.0 thin fill=pink
circle 326.7 64.0 4.0 thin fill=pink
circle 337.7 64.0 4.0 thin fill=pink
circle 275.4 75.0 4.0 thin fill=pink
circle 286.4 75.0 4.0 thin fill=pink
circle 297.4 75.0 4.0 thin fill=pink
circle 308.4 75.0 4.0 thin fill=pink
circle 319.4 75.0 4.0 thin fill=pink
circle 330.4 75.0 4.0 thin fill=pink
circle 341.4 75.0 4.0 thin fill=pink
circle 279.1 86.0 4.0 thin fill=pink
circle 290.1 86.0 4.0 thin fill=pink
circle 301.1 86.0 4.0 thin fill=pink
circle 312.1 86.0 4.0 thin fill=pink
circle 323.1 86.0 4.0 thin fill=pink
circle 334.1 86.0 4.0 thin fill=pink
circle 345.1 86.0 4.0 thin fill=pink
circle 279.1 97.0 4.0 thin fill=blue
circle 290.1 97.0 4.0 thin fill=blue
circle 301.1 97.0 4.0 thin fill=blue
circle 312.1 97.0 4.0 thin fill=blue
circle 323.1 97.0 4.0 thin fill=blue
circle 334.1 97.0 4.0 thin fill=blue
circle 345.1 97.0 4.0 thin fill=blue
circle 279.1 108.0 4.0 thin fill=blue
circle 290.1 108.0 4.0 thin fill=blue
circle 301.1 108.0 4.0 thin fill=blue
circle 312.1 108.0 4.0 thin fill=blue
circle 323.1 108.0 4.0 thin fill=blue
circle 334.1 108.0 4.0 thin fill=blue
circle 345.1 108.0 4.0 thin fill=blue
line 260.0 58.5 352.0 58.5 red
line 262.0 91.5 368.0 91.5 red
text 310.0 17.4 "twinning" center bold size=7
poly 408.0 36.0 440.0 36.0 440.0 112.0 408.0 112.0 thin fill=cream
poly 408.0 54.0 440.0 78.0 440.0 86.0 408.0 62.0 thin fill=pink
arrow 424.0 112.0 424.0 130.0 navy
arrow 424.0 36.0 424.0 20.0 navy
text 431.0 123.4 "F" left size=7.4
arrow 424.0 70.0 404.0 97.0 red
text 400.0 97.4 "n" right size=7
pline 424.0 88.0 423.2 88.0 422.4 87.9 421.6 87.8 420.8 87.7 420.0 87.5 419.2 87.4 418.4 87.1 417.7 86.9 416.9 86.6 416.2 86.2 415.5 85.9 414.8 85.5 414.1 85.0 413.4 84.6 thin
text 416.0 90.4 "φ" center size=6.6
arrow 424.0 70.0 454.0 92.5 blue
pline 435.2 78.4 434.6 79.1 434.0 79.8 433.3 80.5 432.6 81.1 431.8 81.6 431.1 82.1 430.2 82.5 429.4 82.9 428.5 83.2 427.7 83.5 426.8 83.7 425.8 83.9 424.9 84.0 424.0 84.0 thin
text 434.0 84.4 "λ" center size=6.6
text 424.0 5.4 "Schmid's law" center bold size=7
:::

**Slip system = slip plane + slip direction.** The slip plane is the plane with the highest planar density, and the slip direction is the closest packed direction in it.

| Structure | Slip plane | Slip direction | Slip systems | Behaviour |
|---|---|---|---|---|
| FCC | {111} | ⟨110⟩ | 4 × 3 = 12 | Very ductile (Cu, Al) |
| BCC | {110}, {112}, {123} | ⟨111⟩ | 12 to 48 | Ductile, needs higher stress (Fe) |
| HCP | (0001) | ⟨11-20⟩, with a bar on the 2 | 1 × 3 = 3 | Less ductile (Zn, Mg) |

**Critical resolved shear stress (Schmid's law).** A rod of area A is pulled by the force F. The normal of the slip plane makes the angle φ with the force, and the slip direction makes the angle λ.

- Force in the slip direction = F cos λ
- Area of the slip plane = A/cos φ
- Resolved shear stress: **τ = (F/A) cos φ cos λ = σ cos φ cos λ**

Slip starts when τ reaches the **critical resolved shear stress**. The product cos φ cos λ is the **Schmid factor**, with the highest value 0.5 at φ = λ = 45°.

:::note Example 12 (Schmid's law)
A single crystal is pulled with a stress of 50 MPa. φ = 35° and λ = 60°. The critical resolved shear stress is 18 MPa. Does it slip?
τ = 50 × cos 35° × cos 60° = 50 × 0.819 × 0.5 = **20.5 MPa**. This is more than 18 MPa, so **slip starts**.
:::

# 1.15 Twinning

In **twinning** a part of the crystal turns into the **mirror image** of the rest. All the planes in the twinned part move, each by a distance that is proportional to its distance from the **twinning plane**.

- Twinning needs a higher stress than slip and happens suddenly, often with a sound (the "cry" of tin).
- It is common in **HCP metals** (few slip systems), and in **BCC metals** at low temperature or under shock loads.
- **Mechanical twins** form during deformation. **Annealing twins** form during heating of cold worked FCC metals such as brass.
- The strain given by twinning is small, but it turns the crystal so that new slip systems can work.

| Point | Slip | Twinning |
|---|---|---|
| Movement | Whole atomic distances | Fractions of an atomic distance |
| Planes that move | Only the slip planes | Every plane of the twinned part |
| Direction of the crystal | Not changed | Mirror image |
| Stress needed | Lower | Higher |
| Time | Milliseconds | Microseconds |
| Seen in the microscope | Thin lines | Broad bands |
| Common in | FCC, BCC | HCP, BCC at low temperature |

# 1.16 Practice (with answers)

:::panel
1. Which class of materials has metallic bonding? (**Metals and alloys**)
2. Which level of structure shows the grains of a metal? (**Microstructure**)
3. What is long range order? (**The regular pattern of atoms repeats over a long distance**)
4. Which solid has a sharp melting point? (**Crystalline solid**)
5. Why are metals ductile? (**Layers of ion cores slide without breaking the bond with the electron cloud**)
6. At which distance is the bond energy lowest? (**At the equilibrium distance r_{0}**)
7. How many atoms has an FCC unit cell? (**4**)
8. How many Bravais lattices are there? (**14**)
9. What are the Miller indices of a plane parallel to y and z that cuts x at a? (**(100)**)
10. Which brackets show a family of planes? (**{hkl}**)
11. Which plane of an FCC crystal has the highest planar density? (**(111)**)
12. Why does slip prefer dense planes? (**They are farthest apart and need the least stress to slide**)
13. What is the APF of an FCC crystal? (**0.74**)
14. What is the coordination number of BCC? (**8**)
:::

# 1.17 Quick Revision

:::panel
**Classes of materials:** metals, ceramics, polymers, composites and advanced materials (semiconductors, bio-materials, smart materials).
**Crystalline:** long range order, sharp T_{m}, anisotropic. **Amorphous:** short range order, T_{g}, isotropic, free volume.
**Ionic bond:** electron transfer, brittle, insulator. **Metallic bond:** ion cores in an electron cloud, ductile, conductor.
**Atoms per cell:** SC 1, BCC 2, FCC 4, HCP 6. **Density:** ρ = nA/(V_{c}N_{A}).
**Miller indices:** reciprocals of the intercepts in smallest whole numbers; **d = a/√(h^{2} + k^{2} + l^{2})**.
**Planar density** = atoms on the plane/area. FCC: (111) densest, 2.31/a^{2}. BCC: (110) densest, 1.41/a^{2}.
**CN and APF:** SC 6 and 0.52; BCC 8 and 0.68; FCC 12 and 0.74; HCP 12 and 0.74 (c/a = 1.633).
**Voids:** triangular 0.155 (CN 3), tetrahedral 0.225 (CN 4), octahedral 0.414 (CN 6), cubic 0.732 (CN 8).
**Bragg's law:** nλ = 2d sin θ. BCC reflects when h + k + l is even; FCC when h, k, l are all odd or all even.
**Point defects:** vacancy, interstitial, substitutional, Schottky, Frenkel; N_{v} = N exp(−Q_{v}/kT).
**Edge:** b ⊥ line, extra half plane, climb. **Screw:** b ∥ line, spiral, cross slip.
**2-D defects:** surface, grain boundary, twin boundary, stacking fault. **3-D defects:** pores, cracks, inclusions, precipitates. N = 2^{G−1}.
**Free volume** V_{f} = V − V_{0}; grows above T_{g}, frozen below it; more free volume means softer and less dense.
**Schmid's law:** τ = σ cos φ cos λ. Slip systems: FCC 12, BCC 12 to 48, HCP 3.
**Twinning:** mirror image, all planes move, higher stress, common in HCP metals and at low temperature.
:::

# 1.18 Important Exam Questions

:::panel
1. Classify engineering materials. Give the properties and two examples of each class.
2. Distinguish between crystalline and non-crystalline solids with neat sketches and examples.
3. Explain ionic and metallic bonding with neat sketches. How do they decide the properties of solids?
4. Define space lattice and unit cell. Sketch the SC, BCC, FCC and HCP unit cells and find the number of atoms in each.
5. What are Miller indices? Write the steps to find them. Draw the planes (100), (110) and (111) in a cubic cell.
6. Define planar density. Find the planar density of the (100), (110) and (111) planes of an FCC crystal.
7. Define coordination number and atomic packing factor. Derive the APF of the FCC and HCP structures.
8. What are voids? Classify them by coordination number. Show that the radius ratio of an octahedral void is 0.414.
9. State and derive Bragg's law of X-ray diffraction. How is it used to find the lattice parameter?
10. Classify crystal imperfections. Explain the point defects with neat sketches.
11. What is a dislocation? Explain edge and screw dislocations with neat sketches and the Burgers vector.
12. Explain the two-dimensional and three-dimensional imperfections in crystals with neat sketches.
13. Explain the concept of free volume in amorphous solids. How does it depend on temperature?
14. Explain plastic deformation by slip. Derive the expression for the critical resolved shear stress.
15. Compare slip and twinning with neat sketches.
:::

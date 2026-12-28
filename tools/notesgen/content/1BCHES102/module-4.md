---
code: 1BCHES102
subject: Applied Chemistry for Smart Systems
scheme: VTU 2025 Scheme
module: 4
title: Sensors and Corrosion Science
syllabus: Sensors: introduction, terminologies - transducer, actuators and sensors. Conductometric sensor - principle, construction and application in the estimation of acid mixture. Colorimetric sensor - principle, instrumentation and application in the estimation of copper in PCB. Electrochemical gas sensors - principle, construction and application in the detection of NOx and SOx in air. Biosensor - principle, construction and working for the detection of glucose in biofluids. Corrosion: introduction, electrochemical theory of corrosion, types - differential metal and differential aeration corrosion (waterline and pitting). Corrosion control - galvanization and anodization. Vapour corrosion inhibitors for protecting computer circuit boards; corrosion penetration rate (CPR) - definition and numerical problems. (Text: Suba Ramesh et al.; Gadag and Shetty; Jain and Jain)
---

# 4.1 Sensors

## 4.1.1 Introduction and terminology

Smart systems sense their environment, decide, and act. Chemical sensors are the "noses and tongues" of these systems: they measure the concentration of ions, gases or biomolecules and turn it into an electrical signal.

| Term | Definition | Examples |
|---|---|---|
| **Sensor** | A device that **detects** a physical, chemical or biological quantity (the measurand) and produces a **measurable signal** (usually electrical) related to it | pH electrode, gas sensor, glucose sensor, thermistor |
| **Transducer** | A device that **converts energy from one form to another**. Every sensor contains a transducer that turns the sensed change into an electrical signal | Microphone (sound → electrical), thermocouple (heat → voltage), photodiode (light → current) |
| **Actuator** | A device that converts an **electrical signal into a physical action** (motion, force, flow, heat) | Motors, solenoid valves, relays, loudspeakers, piezoelectric actuators |

A **chemical sensor** has two parts: a **receptor (recognition element)** that interacts selectively with the analyte, and a **transducer** that converts that interaction into a signal (conductance, current, potential, absorbance, mass). Desirable characteristics: **sensitivity, selectivity, fast response, wide linear range, low detection limit, stability, reproducibility, small size and low cost**.

:::fig A sensing and control loop
type: flow
Analyte | ions, gas, glucose | blue
Receptor | selective interaction | cream
Transducer | converts to electrical signal | green
Processing | amplify, compare, decide | pink
Actuator | valve, alarm, pump | lav
:::

# 4.2 Conductometric Sensor

## 4.2.1 Principle

The **conductance** of an electrolyte solution depends on the **number of ions** present and their **mobility** (ionic conductance). When a titration replaces ions of one mobility with ions of a different mobility, the conductance changes, and the **equivalence point** appears as a sharp change in the **slope** of the conductance-volume graph. H^{+} (349.8 S cm^{2}/mol) and OH^{−} (198.6 S cm^{2}/mol) have much higher ionic conductances than other ions (Na^{+} 50.1, CH_{3}COO^{−} 40.9), which makes acid-base titrations easy to follow.

## 4.2.2 Construction

A **conductivity cell** consists of **two platinum electrodes** (platinised, of fixed area and separation) sealed in a glass tube, dipped in the solution and connected to a **conductivity meter** (an AC Wheatstone-bridge circuit that avoids electrolysis). The solution is stirred after each addition of titrant.

## 4.2.3 Estimation of an acid mixture (HCl + CH_{3}COOH)

A known volume of the mixture of a **strong acid (HCl)** and a **weak acid (CH_{3}COOH)** is titrated against standard **NaOH**, recording the conductance after each addition:

- **Region 1 (conductance falls):** NaOH first neutralises the strong acid. Highly mobile H^{+} ions are replaced by slow Na^{+} ions: HCl + NaOH → NaCl + H_{2}O. Conductance **decreases** until all HCl is neutralised (first break, volume V_{1}).
- **Region 2 (conductance rises slowly):** NaOH now neutralises the weak acid, converting poorly ionised CH_{3}COOH into fully ionised sodium acetate: CH_{3}COOH + NaOH → CH_{3}COONa + H_{2}O. Conductance **increases slowly** until all acetic acid is neutralised (second break, volume V_{2}).
- **Region 3 (conductance rises steeply):** excess NaOH adds highly mobile OH^{−} ions; conductance **increases sharply**.

:::fig Conductometric titration of an acid mixture
type: draw
size: 460 137.6
poly 41 22.6 131 22.6 131 59.6 41 59.6 thin fill=blue
pline 37.0 81.6 40.0 79.6 40.0 21.6 132.0 21.6 132.0 79.6 135.0 81.6 navy
poly 64.5 79.6 71.5 79.6 71.5 121.6 64.5 121.6 thin fill=pink
pline 64.5 131.6 64.5 79.6 66.6 75.6 66.6 67.6 navy
pline 71.5 131.6 71.5 79.6 69.4 75.6 69.4 67.6 navy
line 62 74.6 74 74.6 thick
poly 92 27.6 118 27.6 118 93.6 92 93.6 thin fill=white
poly 97 33.6 100 33.6 100 47.6 97 47.6 thin fill=grey
poly 110 33.6 113 33.6 113 47.6 110 47.6 thin fill=grey
line 98.5 47.6 98.5 105.6 navy
line 111.5 47.6 111.5 99.6 navy
pline 98.5 105.6 162.0 105.6 162.0 93.6 navy
pline 111.5 99.6 152.0 99.6 152.0 93.6 navy
poly 142 67.6 182 67.6 182 93.6 142 93.6 thin fill=green
text 162 78 "meter" center bold size=6.8
line 98 37.6 34 45.6 thin
dot 98.0 37.6
text 31 43 "Pt plates" right size=6.8
line 68 113.6 48 121.6 thin
dot 68.0 113.6
text 45 119 "NaOH" right size=6.8
text 86 7 "HCl + CH_{3}COOH" center size=6.6
arrow 250 27.6 446 27.6 navy
arrow 250 27.6 250 115.6 navy
text 348 16 "volume of NaOH (mL)" center size=6.8
text 250 120 "conductance" center size=6.8
line 258 103.6 320 53.6 red
line 320 53.6 378 63.6 navy
line 378 63.6 428 107.6 gold
line 320 27.6 320 53.6 dash
line 378 27.6 378 63.6 dash
text 324 32 "V_{1}" left bold size=7
text 382 32 "V_{2}" left bold size=7
text 298 87 "HCl" left size=6.8
text 348 67 "CH_{3}COOH" center size=6.8
text 396 91 "extra OH^{−}" right size=6.8
:::

**Calculations:** volume of NaOH for HCl = V_{1}; for CH_{3}COOH = (V_{2} − V_{1}).

**N_{HCl} = (N_{NaOH} × V_{1})/V_{acid}**,   **N_{CH3COOH} = (N_{NaOH} × (V_{2} − V_{1}))/V_{acid}**

Amount (g/L) = normality × equivalent weight (HCl 36.5, CH_{3}COOH 60).

**Advantages:** works for coloured, turbid or very dilute solutions and for weak acids where indicators fail; no indicator is needed; both acids are found in one titration.

:::note Example 1
25 mL of an acid mixture was titrated conductometrically with 0.1 N NaOH. The breaks occurred at 4.5 mL and 9.0 mL. Find the amounts of HCl and CH_{3}COOH in g/L.
N_{HCl} = 0.1 × 4.5/25 = 0.018 N;  HCl = 0.018 × 36.5 = **0.657 g/L**
N_{CH3COOH} = 0.1 × (9.0 − 4.5)/25 = 0.018 N;  CH_{3}COOH = 0.018 × 60 = **1.08 g/L**
:::

# 4.3 Colorimetric (Optical) Sensor

## 4.3.1 Principle: Beer-Lambert law

When monochromatic light passes through a coloured solution, part of it is absorbed. The **absorbance A** is proportional to the **concentration c** and the **path length l**:

**A = log(I_{0}/I) = εcl**

where I_{0} and I are the incident and transmitted intensities and ε is the **molar absorptivity** (a constant for the substance at a given wavelength). For a fixed cell (l constant), **A ∝ c**: a graph of absorbance against concentration (**calibration curve**) is a straight line through the origin.

## 4.3.2 Instrumentation


:::fig Colorimeter and calibration line
type: draw
size: 460 109
poly 10 50.6 54 50.6 54 82.6 10 82.6 thin fill=cream
text 32 64 "lamp" center bold size=6.8
poly 76 50.6 116 50.6 116 82.6 76 82.6 thin fill=lav
text 96 64 "filter" center bold size=6.8
poly 138 50.6 172 50.6 172 82.6 138 82.6 thin fill=blue
text 155 64 "cell" center bold size=6.8
poly 194 50.6 242 50.6 242 82.6 194 82.6 thin fill=pink
text 218 64 "photocell" center bold size=6.8
poly 264 50.6 308 50.6 308 82.6 264 82.6 thin fill=green
text 286 64 "meter" center bold size=6.8
arrow 55 66.6 75 66.6 gold
arrow 117 66.6 137 66.6 gold
arrow 173 66.6 193 66.6 gold
arrow 243 66.6 263 66.6 navy
text 127 73 "I_{0}" center size=6.8
text 183 73 "I" center size=6.8
dim 138.0 42.6 172.0 42.6 ""
text 155 32 "l" center size=7
text 155 14 "A = log(I_{0}/I) = εcl" center bold size=7.4
arrow 346 18.6 450 18.6 navy
arrow 346 18.6 346 92.6 navy
text 398 7 "copper (mg)" center size=6.8
text 346 97 "absorbance A" center size=6.8
line 346 18.6 438 82.6 red
circle 363.0 30.4 2.2 thin fill=pink
circle 380.0 42.3 2.2 thin fill=pink
circle 397.0 54.1 2.2 thin fill=pink
circle 414.0 65.9 2.2 thin fill=pink
circle 431.0 77.7 2.2 thin fill=pink
pline 346.0 58.6 403.5 58.6 403.5 18.6 dash
text 408 50 "sample" left size=6.4
:::

| Component | Function |
|---|---|
| Light source | Tungsten-halogen lamp (visible region) |
| Filter or monochromator | Selects light of the wavelength most strongly absorbed by the sample (complementary colour) |
| Sample cell (cuvette) | Glass/plastic cell of fixed path length (usually 1 cm) containing the solution |
| Photodetector | Photocell, photodiode or phototube converts transmitted light into current |
| Meter / display | Shows absorbance or transmittance |

## 4.3.3 Estimation of copper in a PCB

1. **Sample preparation:** a weighed piece of printed circuit board (or copper scrap) is treated with dilute **nitric acid** to dissolve the copper as Cu^{2+}; the solution is made up to a known volume.
2. **Colour development:** an aliquot is treated with excess **ammonia**, forming the deep-blue **tetraamminecopper(II) complex**: **Cu^{2+} + 4NH_{3} → [Cu(NH_{3})_{4}]^{2+}**
3. **Standards:** the same treatment is applied to a series of **standard CuSO_{4} solutions** of known concentration, all diluted to the same volume.
4. **Measurement:** the absorbance of each standard and the unknown is measured at about **620 nm** (filter complementary to blue), using a blank (ammonia and water) to set zero absorbance.
5. **Calibration:** a graph of absorbance against amount of copper is plotted; the copper in the unknown is read from the graph.

:::note Example 2
In the colorimetric estimation of copper, a standard containing 2.0 mg of copper gave an absorbance of 0.30, and the test solution (same volume and cell) gave 0.45. Find the copper in the test solution.
A ∝ amount: copper = 2.0 × 0.45/0.30 = **3.0 mg**
:::

:::note Example 3
A solution has absorbance 0.50 in a 1 cm cell at a wavelength where ε = 5000 L mol^{−1} cm^{−1}. Find its concentration and its percentage transmittance.
c = A/(εl) = 0.50/(5000 × 1) = **1.0 × 10^{−4} mol/L**;  T = 10^{−A} = 10^{−0.5} = 0.316 = **31.6%**
:::

# 4.4 Electrochemical Gas Sensors for NOx and SOx

## 4.4.1 Principle

An **amperometric electrochemical gas sensor** works like a tiny fuel cell. The target gas diffuses into the sensor and is **oxidised or reduced at a sensing (working) electrode** held at a fixed potential. The resulting **current is proportional to the gas concentration** (in ppm).

## 4.4.2 Construction

:::fig Layers of an electrochemical gas sensor
type: layers
labelw: 140
Gas-permeable membrane | PTFE; lets gas in, keeps electrolyte in; controls diffusion | blue
Working (sensing) electrode | catalytic Pt, Au or carbon; target gas reacts here | cream
Electrolyte | aqueous H2SO4 gel or ionic liquid | green
Reference electrode | keeps the working-electrode potential fixed | lav
Counter electrode | completes the circuit; O2 is reduced here | pink
:::

A **potentiostat circuit** holds the working electrode at the correct potential and converts the cell current into a voltage signal for display and alarms. **Filters** (activated charcoal) can be added to remove interfering gases.

## 4.4.3 Detection of SOx and NOx

**Sulphur dioxide (SO_{2})** is **oxidised** at the working electrode:

**SO_{2} + 2H_{2}O → SO_{4}^{2−} + 4H^{+} + 2e^{−}**

**Nitrogen dioxide (NO_{2})** is **reduced** at the working electrode:

**NO_{2} + 2H^{+} + 2e^{−} → NO + H_{2}O**

**Nitric oxide (NO)** is **oxidised** (at a suitably biased electrode):

**NO + 2H_{2}O → NO_{3}^{−} + 4H^{+} + 3e^{−}**

The **counter electrode** balances the charge, for example by reducing oxygen: O_{2} + 4H^{+} + 4e^{−} → 2H_{2}O. The magnitude (and direction) of the current identifies and measures the gas; sensors are calibrated with standard gas mixtures.

**Applications:** ambient **air-quality monitoring** stations, industrial safety (power plants, refineries, sulphuric acid plants), vehicle **exhaust** and stack-emission monitoring, indoor air monitors and IoT pollution networks. **Advantages:** high sensitivity (ppm to ppb), low power, small size, linear response. **Limitations:** limited life (electrolyte drying, electrode poisoning), cross-sensitivity to other gases, temperature and humidity effects.

# 4.5 Biosensor for Glucose

## 4.5.1 Principle

A **biosensor** combines a **biological recognition element** (enzyme, antibody, DNA, cell) with a **physicochemical transducer**. In the **glucose biosensor**, the enzyme **glucose oxidase (GOx)** selectively oxidises glucose:

**Glucose + O_{2} → (GOx) → Gluconic acid (via gluconolactone) + H_{2}O_{2}**

The **hydrogen peroxide** formed is oxidised at a platinum working electrode held at about +0.6 V:

**H_{2}O_{2} → O_{2} + 2H^{+} + 2e^{−}**

The **current** produced is **proportional to the glucose concentration**. (Modern test strips use a **mediator** such as ferricyanide or ferrocene to carry electrons from the enzyme to the electrode at a lower potential, reducing interference.)

## 4.5.2 Construction and working

- **Test strip:** a plastic strip with printed **working, reference and counter electrodes** (carbon/silver inks); the working electrode is coated with **glucose oxidase** and a **mediator**, covered by a protective membrane, with a capillary channel to draw in blood.
- **Meter:** applies a fixed voltage, measures the current, converts it into glucose concentration using a calibration, and displays the result in **mg/dL** (or mmol/L).
- **Working:** a drop of blood (or other biofluid) fills the channel; glucose reacts with GOx; electrons transferred to the electrode create a current within a few seconds; the meter displays the reading.

:::fig Working of an electrochemical glucose biosensor
type: flow
Blood glucose | enters the test strip | blue
Glucose oxidase | glucose oxidised; H2O2 or reduced mediator formed | cream
Electrode | H2O2 oxidised; current flows | green
Meter | current converted to mg/dL | pink
:::

**Applications:** home blood-glucose monitoring for diabetes, **continuous glucose monitors (CGM)** worn on the skin (a tiny needle sensor in interstitial fluid that sends readings to a phone), hospital point-of-care testing, glucose monitoring in food and fermentation industries. Research devices measure glucose in sweat, tears and saliva (wearable biosensors).

# 4.6 Corrosion

## 4.6.1 Introduction

**Corrosion** is the **gradual destruction of a metal** by chemical or electrochemical reaction with its environment, converting it into a more stable compound (oxide, hydroxide, carbonate, sulphide). Rusting of iron, the green patina on copper and the tarnishing of silver are familiar examples. Corrosion causes huge economic losses (estimated at about 3-4% of a country's GDP), safety hazards (collapse of bridges, pipeline leaks) and failure of electronic circuits.

## 4.6.2 Electrochemical theory of corrosion

When a metal is in contact with moisture or an electrolyte, small **galvanic cells** form on its surface because of differences in composition, stress or environment. Some regions act as **anodes** and others as **cathodes**:

- **At the anode (oxidation, metal dissolves):** **Fe → Fe^{2+} + 2e^{−}**
- **At the cathode (reduction),** depending on the environment:
  - In **acidic** medium (no oxygen): **2H^{+} + 2e^{−} → H_{2}** (hydrogen evolution)
  - In **neutral or alkaline, aerated** medium: **O_{2} + 2H_{2}O + 4e^{−} → 4OH^{−}** (oxygen absorption)
- **Formation of rust:** the ions meet in the solution: Fe^{2+} + 2OH^{−} → Fe(OH)_{2}; in the presence of oxygen, 4Fe(OH)_{2} + O_{2} + 2H_{2}O → 4Fe(OH)_{3}, which loses water to form **rust, Fe_{2}O_{3}·xH_{2}O**.

The **anode corrodes**; the cathode is protected. Corrosion is faster when the anode area is **small** compared with the cathode area.

:::fig Iron below a water drop: anode in the middle, cathode at the edge
type: draw
size: 460 113
poly 30 17.6 260 17.6 260 49.6 30 49.6 thin fill=grey
poly 60 49.6 68.5 57.8 77 62.8 85.5 66.9 94 70.3 102.5 73.1 111 75.5 119.5 77.3 128 78.6 136.5 79.3 145 79.6 153.5 79.3 162 78.6 170.5 77.3 179 75.5 187.5 73.1 196 70.3 204.5 66.9 213 62.8 221.5 57.8 230 49.6 thin fill=blue
poly 122 49.6 122 49.6 125.8 47.3 129.7 45.1 133.5 43.2 137.3 41.8 141.2 40.9 145 40.6 148.8 40.9 152.7 41.8 156.5 43.2 160.3 45.1 164.2 47.3 168 49.6 thin fill=white
text 145 29 "anode: Fe gives Fe^{2+} + 2e^{−}" center bold size=6.8
arrow 120 43.6 88 43.6 red
arrow 170 43.6 202 43.6 red
text 145 59 "Fe^{2+}" center bold size=7.2
text 88 58 "OH^{−}" center bold size=7
text 202 58 "OH^{−}" center bold size=7
arrow 70 97.6 78 73.6 blue
text 70 101 "O_{2}" center size=7
arrow 220 97.6 212 73.6 blue
text 220 101 "O_{2}" center size=7
poly 117 67.6 116.9 68 116.7 68.5 116.3 68.9 115.8 69.3 115.1 69.7 114.4 70 113.5 70.3 112.5 70.5 111.4 70.7 110.3 70.9 109.2 71 108 71 106.8 71 105.7 70.9 104.6 70.7 103.5 70.5 102.5 70.3 101.6 70 100.9 69.7 100.2 69.3 99.7 68.9 99.3 68.5 99.1 68 99 67.6 99.1 67.2 99.3 66.7 99.7 66.3 100.2 65.9 100.9 65.5 101.6 65.2 102.5 64.9 103.5 64.7 104.6 64.5 105.7 64.3 106.8 64.2 108 64.2 109.2 64.2 110.3 64.3 111.4 64.5 112.5 64.7 113.5 64.9 114.4 65.2 115.1 65.5 115.8 65.9 116.3 66.3 116.7 66.7 116.9 67.2 thin fill=pink
poly 191 67.6 190.9 68 190.7 68.5 190.3 68.9 189.8 69.3 189.1 69.7 188.4 70 187.5 70.3 186.5 70.5 185.4 70.7 184.3 70.9 183.2 71 182 71 180.8 71 179.7 70.9 178.6 70.7 177.5 70.5 176.5 70.3 175.6 70 174.9 69.7 174.2 69.3 173.7 68.9 173.3 68.5 173.1 68 173 67.6 173.1 67.2 173.3 66.7 173.7 66.3 174.2 65.9 174.9 65.5 175.6 65.2 176.5 64.9 177.5 64.7 178.6 64.5 179.7 64.3 180.8 64.2 182 64.2 183.2 64.2 184.3 64.3 185.4 64.5 186.5 64.7 187.5 64.9 188.4 65.2 189.1 65.5 189.8 65.9 190.3 66.3 190.7 66.7 190.9 67.2 thin fill=pink
line 108 68.6 122 99.6 thin
dot 108.0 68.6
text 125 97 "rust" left size=6.8
text 145 7 "iron" center size=6.8
line 214 51.6 270 69.6 thin
dot 214.0 51.6
text 273 67 "cathode: O_{2} + water + e^{−} gives OH^{−}" left size=6.8
line 158 45.6 270 47.6 thin
dot 158.0 45.6
text 273 45 "small anode: iron dissolves" left size=6.8
line 188 43.6 270 29.6 thin
dot 188.0 43.6
text 273 27 "electrons flow through the metal" left size=6.8
:::

## 4.6.3 Types of corrosion

**(a) Differential metal (galvanic) corrosion:** when **two dissimilar metals** are in electrical contact in the presence of an electrolyte, the metal with the **lower (more negative) electrode potential** acts as the **anode and corrodes**, while the other (cathode) is protected.

- Examples: **steel screws in a copper or brass fitting** (iron corrodes); zinc in contact with iron (zinc corrodes, protecting iron: the basis of galvanising); copper pipes connected to galvanised iron pipes; aluminium and copper contacts in electrical joints.
- The greater the difference in potentials and the smaller the anode, the faster the corrosion.

**(b) Differential aeration corrosion:** when different parts of the **same metal** are exposed to **different concentrations of oxygen**, the **less-aerated part becomes the anode and corrodes**, while the well-aerated part acts as the cathode (O_{2} + 2H_{2}O + 4e^{−} → 4OH^{−}). This is a kind of oxygen concentration cell.

:::fig Differential aeration: waterline and pitting corrosion
type: draw
size: 460 118
poly 36 25.6 146 25.6 146 77.6 36 77.6 thin fill=blue
pline 36.0 107.6 36.0 25.6 146.0 25.6 146.0 107.6 thick
poly 31 25.6 36 25.6 36 107.6 31 107.6 thin fill=grey
poly 146 25.6 151 25.6 151 107.6 146 107.6 thin fill=grey
poly 35 55.6 40 55.6 40 71.6 35 71.6 thin fill=pink
poly 142 55.6 147 55.6 147 71.6 142 71.6 thin fill=pink
line 148 77.6 166 91.6 thin
dot 148.0 77.6
text 169 89 "waterline: much O_{2}, cathode" left size=6.8
line 145 63.6 166 67.6 thin
dot 145.0 63.6
text 169 65 "just below: little O_{2}, anode" left size=6.8
text 91 43 "water" center size=6.8
arrow 76 99.6 76 79.6 blue
arrow 106 99.6 106 79.6 blue
text 91 103 "O_{2} from the air" center size=6.6
text 91 7 "steel tank" center bold size=7
poly 290 25.6 440 25.6 440 67.6 290 67.6 thin fill=grey
poly 352 67.6 348 53.6 356 39.6 370 37.6 380 49.6 378 67.6 thin fill=white
poly 344 67.6 386 67.6 382 75.6 365 79.6 348 75.6 thin fill=cream
arrow 316 91.6 316 69.6 blue
text 316 95 "O_{2}" center size=6.8
arrow 414 91.6 414 69.6 blue
text 414 95 "O_{2}" center size=6.8
text 364 47 "Fe^{2+}" center bold size=6.6
arrow 346 45.6 324 57.6 red
arrow 382 45.6 404 57.6 red
line 366 77.6 366 103.6 thin
dot 366.0 77.6
text 366 106 "dirt" center size=6.8
text 318 31 "electrons" center size=6.4
text 365 7 "pit under dirt: small anode" center bold size=7
:::

- **Waterline corrosion:** in a steel tank or ship hull partly filled with water, the metal **just below the waterline** (less oxygen) becomes the anode and the metal at the waterline (more oxygen, in contact with air) becomes the cathode. Corrosion is concentrated in a band **just below the waterline**.
- **Pitting corrosion:** a small spot of the surface covered by dirt, a water drop, or a break in a protective film receives less oxygen and becomes a **small anode** surrounded by a **large cathode**. Corrosion proceeds rapidly **into** the metal, forming deep **pits** that can perforate pipes and tanks while the rest of the surface looks unharmed. It is especially dangerous because it is hard to detect.

| Type | Cause | Anode | Example |
|---|---|---|---|
| Differential metal | Two different metals in contact | More active metal (lower E°) | Steel bolt in copper plate |
| Waterline | Different O_{2} access above and below water | Metal just below the waterline | Water tanks, ship hulls |
| Pitting | Small poorly aerated spot on a large surface | Small spot under dirt or drop | Stainless-steel pipes, PCB tracks |

## 4.6.4 Factors affecting the rate of corrosion

| Factor | Effect |
|---|---|
| Nature of the metal (position in the galvanic series) | More active metals (lower E°: Mg, Zn, Al, Fe) corrode more readily than noble metals (Cu, Ag, Au) |
| Purity of the metal | Impurities set up local galvanic cells and speed up corrosion; pure metals corrode more slowly |
| Relative areas of anode and cathode | A **small anode with a large cathode** corrodes very fast (high current density at the anode) |
| Nature of the surface film | A protective, non-porous oxide film (Al_{2}O_{3}, Cr_{2}O_{3} on stainless steel) stops corrosion; a porous or soluble film (rust) does not |
| Physical state of the metal | Stressed, strained or fine-grained regions are more anodic and corrode faster |
| Humidity and moisture | Corrosion of iron becomes rapid above a critical humidity (about 60-70%) when a water film forms |
| Temperature | Rate generally increases with temperature (faster reactions, higher conductivity) |
| pH of the medium | Acidic media (low pH) speed up corrosion of most metals; amphoteric metals (Zn, Al) also corrode in strongly alkaline media |
| Conductivity and impurities of the medium | Salts (seawater), SO_{2}, CO_{2} and H_{2}S in industrial air increase corrosion |
| Oxygen concentration | More oxygen speeds up cathodic reactions; unequal oxygen causes differential aeration corrosion |

# 4.7 Corrosion Control

## 4.7.1 Galvanisation

**Galvanisation** is the coating of **iron or steel with a layer of zinc**. In **hot-dip galvanising**:

:::fig Hot-dip galvanising and protection by zinc
type: draw
size: 460 107
poly 15 33.6 69 33.6 69 60.6 15 60.6 thin fill=blue
pline 11.0 72.6 14.0 70.6 14.0 32.6 70.0 32.6 70.0 70.6 73.0 72.6 navy
poly 36 40.6 48 40.6 48 88.6 36 88.6 thin fill=grey
text 42 18 "degrease" center bold size=6.8
text 42 7 "NaOH" center size=6.4
arrow 74 52.6 90 52.6 red
poly 95 33.6 149 33.6 149 60.6 95 60.6 thin fill=cream
pline 91.0 72.6 94.0 70.6 94.0 32.6 150.0 32.6 150.0 70.6 153.0 72.6 navy
poly 116 40.6 128 40.6 128 88.6 116 88.6 thin fill=grey
text 122 18 "pickle" center bold size=6.8
text 122 7 "dilute acid" center size=6.4
arrow 154 52.6 170 52.6 red
poly 175 33.6 229 33.6 229 60.6 175 60.6 thin fill=lav
pline 171.0 72.6 174.0 70.6 174.0 32.6 230.0 32.6 230.0 70.6 233.0 72.6 navy
poly 196 40.6 208 40.6 208 88.6 196 88.6 thin fill=grey
text 202 18 "flux" center bold size=6.8
text 202 7 "ZnCl_{2} + NH_{4}Cl" center size=6.4
arrow 234 52.6 250 52.6 red
poly 255 33.6 309 33.6 309 60.6 255 60.6 thin fill=pink
pline 251.0 72.6 254.0 70.6 254.0 32.6 310.0 32.6 310.0 70.6 313.0 72.6 navy
poly 276 40.6 288 40.6 288 88.6 276 88.6 thin fill=grey
text 282 18 "molten zinc" center bold size=6.8
text 282 7 "450 °C" center size=6.4
arrow 314 52.6 330 52.6 red
poly 346 36.6 442 36.6 442 60.6 346 60.6 thin fill=grey
poly 346 60.6 386 60.6 386 68.6 346 68.6 thin fill=blue
poly 404 60.6 442 60.6 442 68.6 404 68.6 thin fill=blue
text 394 46 "steel (cathode)" center size=6.6
line 366 64.6 356 92.6 thin
dot 366.0 64.6
text 356 95 "zinc: anode" center size=6.8
line 395 62.6 414 86.6 thin
dot 395.0 62.6
text 414 89 "scratch" center size=6.8
text 394 18 "scratch is protected" center bold size=6.8
:::

1. The article is **degreased** and **pickled** in dilute H_{2}SO_{4} or HCl to remove rust and scale, then washed.
2. It is dipped in a **flux** (ZnCl_{2} + NH_{4}Cl) to clean the surface and help zinc wet it.
3. It is **dipped in molten zinc** at about **430-450 °C**; zinc reacts with iron forming iron-zinc alloy layers covered with pure zinc.
4. Excess zinc is removed and the article is cooled.

**Protection:** zinc protects iron as a **barrier** and also **sacrificially**: zinc (E° = −0.76 V) is more active than iron (E° = −0.44 V), so even if the coating is scratched, **zinc corrodes in preference** and the exposed iron remains the cathode. **Uses:** roofing sheets, buckets, wires, pipes, nails, electricity transmission towers, car bodies. (Galvanised containers are not used for acidic foods, since zinc dissolves to form poisonous salts.)

## 4.7.2 Anodisation

**Anodisation** is the **electrolytic oxidation** of aluminium (and also Ti, Mg) to form a thick, hard, protective **oxide layer**:

:::fig Anodising cell and the oxide layer
type: draw
size: 460 130
poly 31 22.6 139 22.6 139 67.6 31 67.6 thin fill=blue
pline 27.0 85.6 30.0 83.6 30.0 21.6 140.0 21.6 140.0 83.6 143.0 85.6 navy
poly 52 31.6 64 31.6 64 93.6 52 93.6 thin fill=grey
poly 107 31.6 117 31.6 117 93.6 107 93.6 thin fill=white
pline 58.0 93.6 58.0 113.6 80.0 113.6 navy
pline 112.0 93.6 112.0 113.6 90.0 113.6 navy
line 82.5 105.6 82.5 121.6 navy
line 87.5 109.1 87.5 118.1 thick
text 74 118 "+" center bold size=7.4
text 96 118 "−" center bold size=7.4
text 44 98 "Al article" right size=6.6
text 126 98 "Pb or steel" left size=6.6
text 85 7 "dilute H_{2}SO_{4}" center size=6.8
circle 102.0 55.6 1.8 thin fill=white
circle 122.0 55.6 1.8 thin fill=white
circle 106.0 51.6 1.8 thin fill=white
line 122 51.6 150 57.6 thin
dot 122.0 51.6
text 153 55 "H_{2}" left size=6.8
poly 250 25.6 400 25.6 400 47.6 250 47.6 thin fill=grey
poly 250 47.6 400 47.6 400 53.6 250 53.6 thin fill=lav
poly 252 53.6 267 53.6 267 91.6 252 91.6 thin fill=lav
poly 273.5 53.6 288.5 53.6 288.5 91.6 273.5 91.6 thin fill=lav
poly 295 53.6 310 53.6 310 91.6 295 91.6 thin fill=lav
poly 316.5 53.6 331.5 53.6 331.5 91.6 316.5 91.6 thin fill=lav
poly 338 53.6 353 53.6 353 91.6 338 91.6 thin fill=lav
poly 359.5 53.6 374.5 53.6 374.5 91.6 359.5 91.6 thin fill=lav
poly 381 53.6 396 53.6 396 91.6 381 91.6 thin fill=lav
text 325 34 "aluminium" center size=6.8
line 396 50.6 414 45.6 thin
dot 396.0 50.6
text 417 43 "dense layer" left size=6.8
line 390 75.6 414 77.6 thin
dot 390.0 75.6
text 417 75 "porous Al_{2}O_{3}" left size=6.8
line 290.5 87.6 302 105.6 thin
dot 290.5 87.6
text 305 103 "pores: colour, then sealed in hot water" left size=6.8
text 325 7 "oxide layer" center bold size=7
:::

1. The cleaned aluminium article is made the **anode** in an electrolytic bath of **dilute sulphuric acid** (or chromic or oxalic acid); lead or stainless steel is the cathode.
2. A DC voltage (about 10-20 V) is applied. At the anode, the aluminium is oxidised: **2Al + 3H_{2}O → Al_{2}O_{3} + 6H^{+} + 6e^{−}**; hydrogen is evolved at the cathode.
3. A **porous Al_{2}O_{3} layer** (several micrometres thick) grows on the surface. It can be **dyed** in attractive colours.
4. The pores are **sealed** by boiling in water (forming hydrated oxide), giving excellent corrosion and wear resistance.

**Uses:** aircraft and automobile parts, **laptop and smartphone bodies**, heat sinks for electronics, window frames, cookware, sports equipment.

## 4.7.3 Vapour corrosion inhibitors (VCIs) for computer circuit boards

**Vapour (volatile) corrosion inhibitors** are compounds with a **moderate vapour pressure** that **evaporate slowly**, diffuse through the air in a closed space, and **adsorb on all metal surfaces** as a thin (monomolecular) protective film that blocks moisture, oxygen and corrosive gases.

- **Examples:** amine nitrites and carboxylates (dicyclohexylammonium nitrite), **benzotriazole (BTA)** and tolyltriazole (especially for copper and its alloys), cyclohexylamine compounds.
- **Use for electronics:** PCBs, connectors, relays, switch contacts and assembled computer boards are stored or shipped in **VCI bags, films, foams or small emitter capsules** placed inside electrical cabinets and enclosures.
- **Advantages:** reach **inaccessible areas** (under components, inside connectors) that coatings cannot; leave **no residue** that needs cleaning; are **non-conductive** and do not change electrical properties or solderability; protect multiple metals (copper, solder, silver, steel) at once; easy to apply and remove (the film evaporates when the package is opened).

## 4.7.4 Corrosion penetration rate (CPR)

The **corrosion penetration rate** is the **thickness of metal lost per unit time** due to corrosion. It is calculated from the weight loss of a sample:

**CPR = K W/(ρ A t)**

where W = weight loss, ρ = density, A = exposed area, t = exposure time, and K a constant that depends on the units:

| Units of CPR | W | ρ | A | t | K |
|---|---|---|---|---|---|
| mm/year (mm/y) | mg | g/cm^{3} | cm^{2} | hours | **87.6** |
| mils per year (mpy, 1 mil = 0.001 inch) | mg | g/cm^{3} | in^{2} | hours | **534** |

A CPR below about **0.02 mm/y** (about 1 mpy) is generally acceptable for most applications.

:::note Example 4
A steel sheet of area 400 cm^{2} is exposed to air near the ocean. After one year it has lost 375 g due to corrosion. Calculate the CPR in mm/y and mpy (density of steel 7.9 g/cm^{3}).
W = 375 g = 3.75 × 10^{5} mg;  t = 1 year = 8760 h
CPR = 87.6 × 3.75 × 10^{5}/(7.9 × 400 × 8760) = 3.285 × 10^{7}/2.768 × 10^{7} = **1.19 mm/y**
In mpy: A = 400/6.452 = 62.0 in^{2};  CPR = 534 × 3.75 × 10^{5}/(7.9 × 62.0 × 8760) = **46.7 mpy**
:::

:::note Example 5
A copper plate (density 8.96 g/cm^{3}) of area 50 cm^{2} loses 120 mg in 30 days in an industrial atmosphere. Find the CPR in mm/y.
t = 30 × 24 = 720 h
CPR = 87.6 × 120/(8.96 × 50 × 720) = 10,512/322,560 = **0.0326 mm/y**
:::

:::note Example 6 (estimating weight loss)
A zinc-coated steel sample of area 100 cm^{2} corrodes at a CPR of 0.05 mm/y (density of zinc 7.14 g/cm^{3}). Estimate its weight loss in 2 years.
W = CPR × ρ × A × t/K = 0.05 × 7.14 × 100 × (2 × 8760)/87.6 = **7140 mg ≈ 7.1 g**
:::

# Quick Revision

:::panel
- Sensor detects a quantity and gives a signal; transducer converts energy forms; actuator turns a signal into action. Chemical sensor = receptor + transducer.
- Conductometric acid mixture: conductance falls (H^{+} replaced by Na^{+}, HCl), rises slowly (CH_{3}COOH → CH_{3}COONa), rises steeply (excess OH^{−}); V_{1} for HCl, V_{2} − V_{1} for CH_{3}COOH.
- Colorimetry: A = εcl (Beer-Lambert); lamp, filter, cuvette, photodetector, meter; copper as [Cu(NH_{3})_{4}]^{2+} at about 620 nm with a calibration curve.
- Gas sensor: membrane, working, reference, counter electrodes, electrolyte, potentiostat; SO_{2} oxidised to SO_{4}^{2−}, NO_{2} reduced to NO; current ∝ ppm.
- Glucose biosensor: glucose oxidase; glucose + O_{2} → gluconic acid + H_{2}O_{2}; H_{2}O_{2} oxidised at electrode; current ∝ glucose; test strips, CGMs.
- Corrosion: anode Fe → Fe^{2+} + 2e^{−}; cathode 2H^{+} + 2e^{−} → H_{2} (acid) or O_{2} + 2H_{2}O + 4e^{−} → 4OH^{−}; rust Fe_{2}O_{3}·xH_{2}O.
- Differential metal: more active metal corrodes. Differential aeration: less-aerated region is anode; waterline (just below water), pitting (small anode, deep pits).
- Galvanising: hot-dip Zn at about 450 °C; sacrificial protection. Anodising: Al anode in H_{2}SO_{4}, porous Al_{2}O_{3}, dyed and sealed.
- VCIs: volatile inhibitors (amine nitrites, benzotriazole) adsorb as thin films; protect PCBs in packages and enclosures.
- CPR = KW/(ρAt); K = 87.6 (mm/y; mg, g/cm^{3}, cm^{2}, h), K = 534 (mpy; in^{2}).
:::

# 4.8 Important Exam Questions

:::panel
1. Define sensor, transducer and actuator with examples.
2. Explain the principle and construction of a conductometric sensor and its use in the estimation of an acid mixture with a titration curve.
3. State the Beer-Lambert law. Explain the instrumentation of a colorimetric sensor and the estimation of copper in a PCB.
4. Explain the principle, construction and working of an electrochemical gas sensor for NOx and SOx.
5. Explain the principle, construction and working of a glucose biosensor.
6. Explain the electrochemical theory of corrosion with reactions.
7. Explain differential metal corrosion and differential aeration corrosion (waterline and pitting) with examples.
8. Explain galvanisation and anodisation as methods of corrosion control.
9. What are vapour corrosion inhibitors? Explain their use in protecting computer circuit boards.
10. Define corrosion penetration rate. A steel sheet of area 400 cm^{2} loses 375 g in one year: calculate the CPR in mm/y and mpy (ρ = 7.9 g/cm^{3}).
:::

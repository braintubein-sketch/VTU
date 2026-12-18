---
code: 1BESC104D
subject: Introduction to Mechanical Engineering
scheme: VTU 2025 Scheme
module: 4
title: Manufacturing Processes, Machine Tools, CNC and 3D Printing
syllabus: Manufacturing overview, classification of manufacturing processes, process selection criteria. Principles of welding, soldering and brazing. Introduction to machine tools: lathe, drilling and milling machine. Lathe operations: turning, facing, knurling. Drilling machine operations: drilling, reaming, tapping. Milling machine operations: end milling, face milling. Introduction to CNC: components, advantages and applications. Basic principles of 3D printing. (Text: K. R. Gopala Krishna, Elements of Mechanical Engineering; Ref: P. N. Rao, Manufacturing Technology)
---

# 4.1 Manufacturing: An Overview

**Manufacturing** is the process of **converting raw materials into useful finished products** by using **processes, machines, tools, energy and labour**, so that the material gains value. The word comes from the Latin *manu factus*, "made by hand", though today most manufacturing is mechanised and automated.

- Manufacturing **adds value**: a steel bar worth a few hundred rupees becomes a precision crankshaft worth many thousands.
- It is a major part of the national economy and employment (the **Make in India** initiative aims to raise its share of GDP).
- A **manufacturing system** takes inputs (materials, energy, information, labour, capital), applies processes (shaping, joining, finishing, assembly, inspection) and delivers outputs (products, plus scrap and waste).

# 4.2 Classification of Manufacturing Processes

:::fig Classification of manufacturing processes
type: cards
cols: 4
Casting (primary shaping) | molten metal poured into a mould and solidified: sand casting, die casting, investment casting | pink
Forming (deformation) | shape changed by plastic deformation without removing material: forging, rolling, extrusion, drawing, sheet metal work | blue
Machining (material removal) | excess material removed as chips: turning, drilling, milling, grinding; non-traditional: EDM, ECM, laser | cream
Joining | parts permanently or temporarily joined: welding, brazing, soldering, adhesives, rivets, bolts | green
Additive manufacturing | part built layer by layer from a CAD model: 3D printing | lav
Powder metallurgy | metal powders pressed and sintered: bushes, small gears, cutting tips | grey
Surface finishing and treatment | polishing, painting, electroplating, galvanising, coating | blue
Property enhancing | heat treatment (hardening, annealing, tempering) | pink
:::

- **Casting:** produces complex shapes, including large hollow parts, in one step (engine blocks, pump housings, machine beds).
- **Forming:** gives strong parts with good grain flow and little waste (crankshafts by forging, sheets by rolling, car body panels by pressing).
- **Machining:** gives **high accuracy and good surface finish**; usually follows casting or forming.
- **Joining:** assembles parts into structures and products.
- **Additive manufacturing:** makes complex parts directly from a digital model without tools or moulds.

## 4.2.1 Casting and forming in brief

**Sand casting** (the most common casting process): (1) a **pattern** (a replica of the part, slightly larger to allow for shrinkage) is made of wood or metal; (2) moulding sand is rammed around it in a **moulding box (flask)**, and the pattern is withdrawn to leave a cavity; (3) **cores** are placed to form internal holes; (4) molten metal is poured through the **gating system** (sprue, runner, gates) and **risers** feed the casting as it shrinks; (5) after solidification the mould is broken, and the casting is **fettled** (cleaned, gates and risers cut off). Used for engine blocks, pump bodies, machine beds and valves.

**Forming processes:** **forging** (hammering or pressing hot metal between dies: crankshafts, connecting rods, spanners); **rolling** (passing metal between rotating rolls to reduce thickness: plates, sheets, rails, I-sections); **extrusion** (pushing metal through a die to get a long constant cross-section: aluminium window sections, tubes); **wire drawing** (pulling through a die: wires); **sheet-metal working** (shearing, bending, deep drawing: car body panels, utensils).

# 4.3 Process Selection Criteria

For any part there are several possible processes. The best process is chosen by considering:

| Criterion | Questions to ask | Example |
|---|---|---|
| **Material** | Can the material be cast, forged, machined or welded? | Cast iron cannot be forged (brittle), so it is cast |
| **Shape and complexity** | Is the part simple or complex, solid or hollow? | Complex hollow housing: casting; internal channels: 3D printing |
| **Size and weight** | How big and heavy is the part? | Large bridge girder: welding of plates |
| **Production quantity** | One-off, batch or mass production? | Mass production of bolts: cold heading; one prototype: 3D printing or machining |
| **Dimensional accuracy and tolerance** | How close must the dimensions be? | Bearing seat: precision machining and grinding |
| **Surface finish** | How smooth must the surface be? | Sealing face: grinding or lapping |
| **Mechanical properties** | Strength, toughness, fatigue resistance needed? | Connecting rod: forging (better grain flow than casting) |
| **Cost** | Tooling cost, cost per piece, machine and labour cost | Die casting has high tooling cost, low unit cost: economic only for large quantities |
| **Production rate and lead time** | How fast and how soon? | Injection moulding for millions of plastic parts |
| **Equipment, skills and environment** | Available machines, skilled workers, safety, waste and energy use | Small workshop: conventional lathe and welding |

# 4.4 Joining Processes: Welding, Soldering and Brazing

## 4.4.1 Welding

**Welding** is a process of **permanently joining two pieces of metal (usually similar metals) by heating them to a suitable temperature (often to melting), with or without the application of pressure and with or without a filler metal**. When the molten metal solidifies, the two parts become one continuous piece; a good weld can be as strong as the base metal.

**Principle:** the edges of the parts are brought to the **fusion (melting) temperature** by an electric arc, a gas flame, electrical resistance or friction. The molten metal of both parts (and of the filler rod or electrode) mixes to form a **weld pool**, which solidifies into the **weld bead** and fuses the parts together. A **flux** or **shielding gas** protects the hot metal from oxygen and nitrogen in the air.

**Types of welding:**

- **Fusion welding** (no pressure): **arc welding** and **gas welding**.
- **Pressure (solid-state) welding:** **resistance welding** (spot and seam welding of car body sheets), forge welding, friction welding.

**(a) Electric arc welding (shielded metal arc welding, SMAW):** an **electric arc** is struck between a **consumable flux-coated electrode** and the workpiece; the arc temperature (about **5000 to 6000 °C**) melts the work edges and the electrode tip, which supplies the filler metal. The **flux coating** melts to form a gas shield and a protective **slag** over the weld. AC (transformer) or DC (rectifier) power sources are used, at low voltage (about 20 to 40 V) and high current (50 to 500 A). Related processes: **TIG** (tungsten inert gas, non-consumable tungsten electrode with argon shield, for high-quality welds in aluminium and stainless steel) and **MIG** (metal inert gas, continuously fed wire electrode with gas shield, fast, used in fabrication and automobile industries).

**(b) Gas welding (oxy-acetylene welding):** a flame of **oxygen and acetylene** (about **3200 °C**) from a torch melts the edges; a separate **filler rod** is added. The flame can be **neutral** (equal O_{2} and C_{2}H_{2}: most metals), **carburising** (excess acetylene: high-carbon steel) or **oxidising** (excess oxygen: brass, bronze). Portable and versatile; used for thin sheets, repair work and also for gas cutting.

**Types of welded joints:** **butt joint** (edges of two plates in the same plane), **lap joint** (overlapping plates), **corner joint** (plates at right angles forming a corner), **tee (T) joint** (one plate perpendicular to the middle of another) and **edge joint** (parallel plates joined at their edges). **Resistance spot welding** passes a heavy current through two overlapping sheets held between copper electrodes; the heat generated at the contact (I^{2}Rt) melts a small nugget that joins them; it is fast and automated (a car body has several thousand spot welds made by robots). **Safety:** welders must use a helmet with a dark filter glass (the arc emits intense ultraviolet light), gloves and apron, good ventilation, and keep gas cylinders upright and away from heat.

**Applications of welding:** structures (bridges, buildings, towers), ships, pressure vessels and boilers, pipelines, automobiles (spot welding of bodies), railway coaches, machine frames, repair of broken parts. **Advantages:** strong, leak-proof permanent joints; saves material (no overlap or fasteners); can join complex structures. **Disadvantages:** distortion and residual stresses due to heat; changes in metal properties near the weld (heat-affected zone); needs skilled welders; harmful arc light and fumes; joint cannot be dismantled.

## 4.4.2 Soldering

**Soldering** is a process of **joining two metal parts using a filler metal (solder) whose melting point is below 450 °C**, without melting the base metals. The molten solder wets the clean surfaces and flows into the joint by **capillary action**; on cooling it bonds to both parts.

- **Solder:** traditionally a **tin-lead alloy** (for example 60% Sn, 40% Pb, melting about 183 to 190 °C); **lead-free** solders (tin-silver-copper) are now used in electronics.
- **Flux** (rosin for electronics, zinc chloride for sheet metal) removes oxide films and helps wetting.
- **Heat source:** a **soldering iron** (electrically heated copper bit), hot-air gun, or wave and reflow soldering machines in PCB production.
- **Applications:** **electronic circuit boards** and component leads, electrical wire joints, small copper plumbing pipes, tin cans, jewellery repair.
- **Features:** low temperature (no damage to components), easy and cheap, good electrical conductivity and sealing; but **low strength** and poor high-temperature performance.

## 4.4.3 Brazing

**Brazing** is a process of **joining metals using a filler metal whose melting point is above 450 °C but below the melting point of the base metals**. The base metals are heated but **not melted**; the molten filler flows into the closely fitted joint by **capillary action**.

- **Filler metals:** **brass (copper-zinc, called spelter)**, **silver brazing alloys** (silver-copper-zinc), copper, aluminium-silicon alloys.
- **Flux:** borax or fluoride-based fluxes. **Heat source:** gas torch, furnace or induction heating.
- **Applications:** joining **carbide tips to tool shanks**, pipe joints in refrigeration and air conditioning (copper tubes), radiators and heat exchangers, bicycle frames, joining **dissimilar metals** (copper to steel).
- **Features:** stronger than soldering, does not melt or distort the base metal much, can join dissimilar metals and thin sections; weaker than welding; joint may corrode or weaken at high temperature.

| Point | Welding | Brazing | Soldering |
|---|---|---|---|
| Base metal | Melted (fusion) | Not melted | Not melted |
| Filler melting point | Similar to base metal | Above 450 °C, below base metal | Below 450 °C |
| Joint strength | Highest (equal to base metal) | Medium | Lowest |
| Temperature | Very high | Medium | Low |
| Dissimilar metals | Difficult | Easy | Easy |
| Distortion | Large | Small | Negligible |
| Typical uses | Structures, vessels, car bodies | Tool tips, AC tubes, radiators | PCBs, wires, small pipes |

# 4.5 Machine Tools

A **machine tool** is a **power-driven machine that holds the workpiece and the cutting tool and provides the relative motion between them, so that excess material is removed in the form of chips** to produce the required shape, size and finish. The three most common machine tools are the lathe, the drilling machine and the milling machine.

## 4.5.1 Lathe

The **lathe** (centre lathe) is the oldest and most important machine tool. **Principle:** the **workpiece is held in a chuck or between centres and rotated** about its axis, while a **single-point cutting tool** is fed **parallel or perpendicular** to the axis to remove material. It produces mainly **cylindrical (round) surfaces**.

**Main parts:**

- **Bed:** the heavy cast-iron base with accurately machined **guideways** on which the other parts slide.
- **Headstock:** at the left end; contains the **spindle**, driven by a motor through gears or belts at various speeds; carries the **chuck** (three-jaw self-centring or four-jaw independent) that holds the work.
- **Tailstock:** at the right end; slides on the bed; supports the other end of long work with a **dead centre**, and holds drills and reamers.
- **Carriage:** moves the tool along the bed; consists of the **saddle**, **cross slide** (moves the tool across the bed), **compound rest** (can be swivelled for taper turning), **tool post** (holds the tool) and **apron** (contains the feed mechanisms).
- **Lead screw** (for thread cutting) and **feed rod** (for automatic feed), driven through the **feed gearbox**.

**Specification of a lathe:** the **swing** (largest diameter that can be rotated over the bed), the **distance between centres** (longest job that can be held), the spindle bore, the range of spindle speeds and feeds, and the motor power.

:::fig Main parts of a centre lathe
type: cards
cols: 3
Bed | rigid cast-iron base with guideways | grey
Headstock | spindle, speed gears and chuck: rotates the work | blue
Tailstock | supports long work; holds drills and reamers | cream
Carriage | saddle, cross slide, compound rest, tool post, apron: moves the tool | green
Lead screw and feed rod | automatic feed and thread cutting | pink
Chuck and centres | hold the workpiece | lav
:::

**Lathe operations:**

- **Turning:** reducing the **diameter** of a cylindrical workpiece by feeding the tool **parallel to the axis**. Types: **plain (straight) turning**, **step turning** (different diameters), **taper turning** (gradually changing diameter, by swivelling the compound rest or offsetting the tailstock).
- **Facing:** producing a **flat surface at the end** of the workpiece, **perpendicular to its axis**, by feeding the tool **across** (radially) with the cross slide. Usually the first operation, to get a square end and the correct length.
- **Knurling:** producing a **regular pattern of straight or diamond-shaped ridges** on the cylindrical surface by **pressing** a knurling tool (with hardened, serrated rollers) against the slowly rotating work. It is a **forming (not cutting)** operation. Knurling gives a good **grip** to handles, knobs, screw heads and tool handles and improves appearance.
- **Other operations:** thread cutting, drilling and boring (enlarging a hole), chamfering (bevelling an edge), grooving, parting-off (cutting off), eccentric turning.

**Machining parameters:** **cutting speed V = πDN/1000 m/min** (D in mm, N in rpm); **feed f** (mm per revolution); **depth of cut d = (D − d_{final})/2** (mm); **machining time T = L/(fN)** minutes for a length L (mm).

:::note Example 1 (taper turning)
A taper is to be turned from 50 mm to 40 mm diameter over a length of 100 mm by swivelling the compound rest. Find the angle to which it must be set.
tan α = (D − d)/(2L) = (50 − 40)/(2 × 100) = 0.05 ⇒ α = **2.86°** (half the included angle of the taper).
:::

:::note Example 2 (turning)
A steel bar of 50 mm diameter is turned to 46 mm over a length of 200 mm at 600 rpm with a feed of 0.2 mm/rev in one pass. Find the cutting speed, depth of cut and machining time.
V = π × 50 × 600/1000 = **94.25 m/min**; depth of cut = (50 − 46)/2 = **2 mm**; T = 200/(0.2 × 600) = **1.67 min**.
:::

## 4.5.2 Drilling machine

A **drilling machine** is used to **produce holes** in a workpiece. **Principle:** a **rotating multi-point cutting tool (the twist drill)** is **fed axially** into the **stationary** workpiece held on the table.

**Types:** portable (hand) drill, **bench (sensitive) drill** (small holes, hand feed), **pillar (upright) drill**, **radial drilling machine** (the drill head moves along a radial arm that swings about a column: for large, heavy work), gang and multi-spindle drills (mass production).

**Main parts (pillar/bench drill):** **base**, **column (pillar)**, **work table** (adjustable up and down), **drill head** with motor, **spindle**, **drill chuck or sleeve** (Morse taper), **feed handle**.

**Drilling machine operations:**

- **Drilling:** producing a **cylindrical hole** in solid material with a twist drill. The hole is slightly oversize and rough.
- **Reaming:** **finishing an already drilled hole** to an **accurate size and a smooth surface** with a multi-edged tool called a **reamer**. Only a small amount of material is removed (about 0.1 to 0.4 mm), at a lower speed than drilling.
- **Tapping:** **cutting internal threads** in a drilled hole with a **tap** (a hardened tool with threads and flutes). The hole is first drilled to the **tap-drill size** (slightly less than the thread diameter).
- **Other operations:** **boring** (enlarging a hole with a single-point tool), **counterboring** (enlarging the top of a hole to seat a bolt head), **countersinking** (cone-shaped enlargement for flat-head screws), **spot facing** (flat seat around a hole).

:::note Example 3 (drilling)
A 10 mm hole is to be drilled with a recommended cutting speed of 20 m/min and a feed of 0.15 mm/rev through a plate 30 mm thick. Find the spindle speed and drilling time.
N = 1000V/(πD) = 1000 × 20/(π × 10) = **636.6 rpm**; T = 30/(0.15 × 636.6) = **0.31 min** (plus the drill's point length in practice).
:::

## 4.5.3 Milling machine

A **milling machine** removes material with a **rotating multi-tooth cutter** while the **workpiece is fed** against it. It can produce **flat surfaces, slots, steps, grooves, contours and gears**, and is one of the most versatile machine tools.

**Types:** **column-and-knee type** (**horizontal** milling machine with the cutter on a horizontal arbor; **vertical** milling machine with the spindle vertical; **universal** milling machine with a swivelling table), bed type, planer type and **CNC milling machines/machining centres**.

**Main parts (column-and-knee):** **base**, **column** (houses the motor and spindle drive), **knee** (moves vertically on the column), **saddle** (moves crosswise on the knee), **table** (moves longitudinally on the saddle, carrying the vice or fixture), **spindle** (and **arbor** with **overarm** in a horizontal machine).

**Milling machine operations:**

- **Face milling:** machining a **large flat surface perpendicular to the cutter axis** with a **face milling cutter** (a large-diameter cutter with teeth on its periphery and face, often with carbide inserts). Gives a good finish and high material removal; used for the top faces of engine blocks and machine parts.
- **End milling:** using an **end mill** (a cutter with teeth on its end and periphery, held in the vertical spindle) to machine **slots, pockets, keyways, steps, shoulders and profiles**. The end mill can plunge into the work and cut sideways.
- **Other operations:** plain (slab) milling, slot milling, gang milling, form milling, gear cutting.
- **Up milling (conventional)**: cutter rotates against the feed direction; **down milling (climb)**: cutter rotates in the feed direction (better finish, needs a backlash-free table, used on CNC machines).

:::note Example 4 (milling)
A 6-tooth face mill runs at 400 rpm with a feed of 0.1 mm per tooth. Find the table feed and the time to mill a surface 300 mm long (ignore approach).
Table feed = feed per tooth × teeth × rpm = 0.1 × 6 × 400 = **240 mm/min**; T = 300/240 = **1.25 min**.
:::

# 4.6 Computer Numerical Control (CNC)

**Numerical control (NC)** is a form of automation in which a machine tool is controlled by a **program of coded alphanumeric instructions** instead of by a human operator. In **CNC (computer numerical control)**, a **dedicated computer** stores and executes the program, so programs can be stored, edited and reused easily.

## 4.6.1 Components of a CNC system

:::fig Components of a CNC machine tool
type: steps
cols: 3
Part program | instructions in G-codes and M-codes, written manually or generated by CAM software from the CAD model | blue
Program input device | keyboard, USB, network (DNC) to load the program | grey
Machine control unit (MCU) | computer (CPU, memory, interpolator) that reads the program and computes the tool path | pink
Drive system | servo or stepper motors with ball screws move the table and spindle along the X, Y and Z axes | cream
Machine tool | lathe (turning centre), milling machine (machining centre), router, laser or plasma cutter | green
Feedback devices | encoders and linear scales measure position and speed (closed loop); operator panel and display | lav
:::

**Typical codes:** G00 (rapid move), G01 (linear cutting move), G02/G03 (circular arc clockwise/anticlockwise), G90 (absolute coordinates); M03 (spindle on clockwise), M05 (spindle stop), M08 (coolant on), M30 (end of program).

A short **CNC turning program** to face and then turn a bar to 40 mm diameter (illustrative):

```
O1001            (program number)
G21 G90          (metric units, absolute coordinates)
M03 S800         (spindle on clockwise at 800 rpm)
G00 X52 Z2       (rapid move near the work)
G01 X0 Z0 F0.15  (face the end at 0.15 mm/rev feed)
G00 X40 Z2       (rapid to the turning diameter)
G01 Z-60 F0.2    (turn 60 mm length at 40 mm diameter)
G00 X100 Z100    (retract the tool)
M05              (spindle stop)
M30              (end of program)
```

## 4.6.2 Advantages of CNC

- **High accuracy and repeatability:** every part is identical; tolerances of a few microns are possible.
- **Complex shapes** (curved contours, 3D surfaces) that are very difficult on manual machines.
- **Higher productivity:** less set-up time, faster machining, unattended and multi-shift operation; automatic tool changers.
- **Flexibility:** a new part only needs a new program, ideal for batch production and design changes.
- **Less scrap and inspection**, less dependence on highly skilled operators, improved safety, easy integration with **CAD/CAM** and factory networks.

**Limitations:** high initial cost of machines, need for skilled programmers and maintenance staff, costly repairs, less economical for very simple one-off jobs.

## 4.6.3 Applications of CNC

Aerospace components (turbine blades, structural parts), **automobile** parts (engine blocks, cylinder heads, crankshafts), **moulds and dies**, medical implants and dental parts, electronics enclosures, jewellery, wood and furniture (CNC routers), sheet-metal cutting (**laser, plasma and water-jet cutters**), EDM, welding robots and 3D printers.

# 4.7 Basic Principles of 3D Printing (Additive Manufacturing)

**3D printing (additive manufacturing, AM)** is a process of **making a three-dimensional object directly from a digital 3D model by adding material layer upon layer**. It is the opposite of machining (subtractive manufacturing), where material is removed from a solid block.

:::fig Steps in 3D printing
type: steps
cols: 3
CAD model | the part is designed in 3D CAD software (or scanned) | blue
STL file | the surface is converted into a mesh of triangles (STL format) | grey
Slicing | slicing software cuts the model into thin layers and creates the tool path (G-code), with supports | cream
Printing | the printer builds the part layer by layer | pink
Post-processing | removing supports, curing, sanding, painting or heat treatment | green
:::

**Common 3D printing technologies:**

- **Fused deposition modelling (FDM / FFF):** a **thermoplastic filament** (PLA, ABS, PETG, nylon) is melted in a heated nozzle and **extruded** along the path of each layer; the build plate moves down (or the nozzle up) by one layer thickness. Cheapest and most common (desktop printers).
- **Stereolithography (SLA) and DLP:** a **UV laser (or projector) cures liquid photopolymer resin** layer by layer; very fine detail and smooth surfaces (dental models, jewellery patterns).
- **Selective laser sintering (SLS):** a laser **fuses (sinters) polymer powder** (nylon); unsintered powder supports the part, so no supports are needed.
- **Metal printing (DMLS / SLM, binder jetting):** lasers or binders fuse **metal powders** (titanium, stainless steel, aluminium) to make functional metal parts (aerospace fuel nozzles, implants).

**Advantages:** **complex geometries** (internal channels, lattices) that cannot be machined or cast; **no tooling or moulds**; **rapid prototyping** (design to part in hours); easy **customisation** (one-off parts such as patient-specific implants); **less material waste**; lightweight designs; parts consolidation.

**Limitations:** **slow and costly for mass production**; limited build size and materials; layer lines give poorer surface finish and **anisotropic strength**; post-processing often needed; dimensional accuracy lower than precision machining.

**Applications:** **prototypes** and concept models, jigs and fixtures, **medical** (custom implants, prosthetics, hearing aids, dental aligners, surgical planning models), **aerospace** (light brackets, fuel nozzles), automotive spare parts and tooling, jewellery and art, education, and **construction** (3D-printed houses and buildings, such as India's first 3D-printed post office in Bengaluru, opened in 2023).

:::note Example 5 (number of layers)
A part 50 mm tall is printed on an FDM printer with a layer height of 0.2 mm. How many layers are needed? If the layer height is reduced to 0.1 mm for a better finish, what happens to the printing time?
Layers = 50/0.2 = **250 layers**. At 0.1 mm, 500 layers are needed, so the printing time roughly **doubles** (finer finish costs time).
:::

| Point | Subtractive manufacturing (machining) | Additive manufacturing (3D printing) |
|---|---|---|
| Principle | Material removed from a solid block as chips | Material added layer by layer |
| Material waste | High (chips) | Low |
| Tooling | Cutting tools, fixtures | None (only the printer and the digital file) |
| Shape complexity | Limited (tool access) | Very complex shapes, internal channels |
| Accuracy and finish | Very high | Lower; layer lines |
| Best for | Medium to high volumes, precise parts | Prototypes, one-offs, customised and complex parts |

## 4.7.1 Practice problems (with answers)

:::panel
1. Find the cutting speed when turning a 100 mm bar at 300 rpm. Answer: 94.25 m/min.
2. Find the machining time to turn a 150 mm length at 500 rpm and 0.25 mm/rev feed. Answer: 1.2 min.
3. Find the spindle speed for a 20 mm drill at 25 m/min. Answer: 397.9 rpm.
4. Which process joins a carbide tip to a steel tool shank? Answer: brazing.
5. Name the lathe operation that gives a rough gripping surface on a handle. Answer: knurling.
:::

# Quick Revision

:::panel
- Manufacturing: converting raw materials into products of higher value using processes, machines, tools, energy and labour.
- Classification: casting, forming, machining, joining, additive manufacturing, powder metallurgy, surface finishing, heat treatment.
- Process selection: material, shape, size, quantity, accuracy, surface finish, properties, cost, rate, equipment and environment.
- Welding: fusion of base metals (with or without filler or pressure); arc (5000 to 6000 °C, flux-coated electrode, TIG, MIG), gas (oxy-acetylene, 3200 °C; neutral, carburising, oxidising flames), resistance welding.
- Soldering: filler below 450 °C, base not melted; Sn-Pb or lead-free; PCBs. Brazing: filler above 450 °C, below base melting; brass/silver; carbide tips, AC tubes.
- Lathe: rotating work, single-point tool; bed, headstock, tailstock, carriage, lead screw. Turning (diameter), facing (end), knurling (grip pattern by pressing). V = πDN/1000; T = L/fN.
- Drilling machine: rotating drill fed axially; drilling, reaming (finish and size), tapping (internal threads); bench, pillar, radial drills.
- Milling machine: rotating multi-tooth cutter, work fed; face milling (large flat faces), end milling (slots, pockets, steps); horizontal, vertical, universal; table feed = f_{z} × z × N.
- CNC: program (G/M codes) → MCU → servo drives → machine tool, with feedback; accurate, repeatable, flexible, complex shapes; costly.
- 3D printing: CAD → STL → slicing → layer-by-layer printing → post-processing; FDM, SLA, SLS, metal; complex custom parts, no tooling; slow for mass production.
:::

# 4.8 Important Exam Questions

:::panel
1. What is manufacturing? Classify manufacturing processes with examples.
2. Explain the criteria for selecting a manufacturing process.
3. Define welding. Explain the principle of arc welding and gas welding with sketches.
4. Explain soldering and brazing. Compare welding, brazing and soldering.
5. What is a machine tool? Explain the main parts of a lathe with a neat sketch.
6. Explain the lathe operations: turning, facing and knurling, with sketches.
7. Explain the drilling machine and the operations of drilling, reaming and tapping.
8. Explain the milling machine and the operations of end milling and face milling.
9. What is CNC? Explain its components with a block diagram. State its advantages and applications.
10. Explain the basic principle and steps of 3D printing. Explain FDM and SLA. State the advantages and applications of additive manufacturing.
:::

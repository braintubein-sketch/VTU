---
code: 1BCEDS103
subject: Computer Aided Engineering Drawing
scheme: VTU 2025 Scheme
module: 5
title: Computer Network Drawing; 3D Modelling; Industrial Drawing
syllabus: Computer network drawing (for CIE only): 2D network drawing with wired and wireless, network topology - wired and wireless. 3D modelling: Raspberry Pi / Arduino boards, router and switches, IoT devices - concept of converting to 3D printing format (STL). Concept of industrial drawing. (Text: K. R. Gopalakrishna, Computer Aided Engineering Drawing; N. D. Bhatt, Engineering Drawing)
---

# 5.1 Computer Network Drawing

## 5.1.1 Why network drawings?

A **network drawing (network diagram)** shows how computers, servers, switches, routers, access points and other devices are **connected** and **where** they are located. It is essential for planning, installing, documenting and troubleshooting networks in offices, campuses, data centres and IoT systems. Two kinds are drawn:

| Type | Shows | Used for |
|---|---|---|
| **Physical diagram** | Actual devices, their locations (rooms, racks), cable routes, cable types and lengths, port numbers | Installation, cabling, maintenance |
| **Logical diagram** | How data flows: subnets, VLANs, IP addresses, routing, firewalls, wireless SSIDs | Configuration, security, troubleshooting |

Network drawings are made in CAD (AutoCAD with network symbol blocks) or diagramming tools (Microsoft Visio, draw.io, Cisco Packet Tracer). Good practice: use **standard symbols** for each device, put devices and cables on separate **layers**, **label** every device (name, IP address, model) and cable (type, ID, length), include a **legend** and a **title block**, and draw to scale on the building floor plan for physical layouts.

## 5.1.2 Network devices and media

| Device / medium | Function | Drawing symbol (typical) |
|---|---|---|
| Router | Connects different networks (LAN to Internet); routes packets by IP address | Circle/box with arrows |
| Switch | Connects devices within a LAN; forwards frames by MAC address | Rectangular box with arrows |
| Hub (obsolete) | Repeats signals to all ports | Rectangle |
| Wireless access point (AP) | Connects wireless devices to the wired LAN (Wi-Fi) | Box with antenna and radio arcs |
| Firewall | Filters traffic for security | Brick wall |
| Server, PC, laptop, printer, IoT node | End devices | Device icons |
| Twisted-pair cable (Cat5e/Cat6), optical fibre, coaxial | **Wired** media | Solid lines (often colour-coded by type) |
| Wi-Fi, Bluetooth, Zigbee, LoRa radio links | **Wireless** media | Dashed lines or radio arcs |

## 5.1.3 Network topologies

**Topology** is the arrangement of devices and links in a network.

:::fig Wired network topologies: bus, star, ring and mesh
type: draw
size: 182 64
line 3 32 40 32 thick
line 3 29 3 35 thick
line 40 29 40 35 thick
line 9 32 9 42 thin
line 21 32 21 42 thin
line 33 32 33 42 thin
line 15 32 15 22 thin
line 27 32 27 22 thin
poly 5 42 13 42 13 47 5 47 thin fill=blue
poly 17 42 25 42 25 47 17 47 thin fill=blue
poly 29 42 37 42 37 47 29 47 thin fill=blue
poly 11 17 19 17 19 22 11 22 thin fill=blue
poly 23 17 31 17 31 22 23 22 thin fill=blue
text 21.5 6 "Bus" center bold size=6.6
line 68 32 68 50 thin
line 68 32 83 41 thin
line 68 32 83 23 thin
line 68 32 68 14 thin
line 68 32 53 23 thin
line 68 32 53 41 thin
poly 63 29 73 29 73 35 63 35 thin fill=cream
poly 64 50 72 50 72 55 64 55 thin fill=blue
poly 79 41 87 41 87 46 79 46 thin fill=blue
poly 79 18 87 18 87 23 79 23 thin fill=blue
poly 64 9 72 9 72 14 64 14 thin fill=blue
poly 49 18 57 18 57 23 49 23 thin fill=blue
poly 49 41 57 41 57 46 49 46 thin fill=blue
text 68 3 "Star (switch at centre)" center bold size=6.6
poly 113 47 100 39.5 100 24.5 113 17 126 24.5 126 39.5 thin
poly 109 44.5 117 44.5 117 49.5 109 49.5 thin fill=blue
poly 96 37 104 37 104 42 96 42 thin fill=blue
poly 96 22 104 22 104 27 96 27 thin fill=blue
poly 109 14.5 117 14.5 117 19.5 109 19.5 thin fill=blue
poly 122 22 130 22 130 27 122 27 thin fill=blue
poly 122 37 130 37 130 42 122 42 thin fill=blue
text 113 6 "Ring" center bold size=6.6
line 147 44 173 44 thin
line 147 18 173 18 thin
line 147 44 147 18 thin
line 173 44 173 18 thin
line 147 44 173 18 thin
line 147 18 173 44 thin
poly 143 44 151 44 151 49 143 49 thin fill=blue
poly 169 44 177 44 177 49 169 49 thin fill=blue
poly 143 13 151 13 151 18 143 18 thin fill=blue
poly 169 13 177 13 177 18 169 18 thin fill=blue
text 160 6 "Mesh (full)" center bold size=6.6
:::

| Topology | Arrangement | Advantages | Disadvantages |
|---|---|---|---|
| **Bus** | All devices on one backbone cable with terminators | Cheap, little cable | Backbone failure stops the network; collisions; hard to troubleshoot |
| **Star** | Every device connected to a central **switch** | Easy to install, manage and expand; one cable fault affects only one device | Central switch is a single point of failure; more cable |
| **Ring** | Each device connected to two neighbours in a closed loop | Orderly access; predictable performance | One break can stop the ring (unless dual ring) |
| **Mesh** | Devices interconnected (full: n(n − 1)/2 links) | Very reliable, redundant paths | Expensive, complex cabling |
| **Tree (hierarchical)** | Stars connected to a backbone (core, distribution, access switches) | Scalable; used in campuses | Depends on backbone |
| **Hybrid** | Combination of the above | Flexible, suits large networks | Complex design |

:::note Example 1 (mesh links)
How many links are needed to connect 6 devices in a full mesh, and how many ports does each device need?
Links = n(n − 1)/2 = 6 × 5/2 = **15 links**; each device needs **n − 1 = 5 ports**.
:::

**Wireless topologies:** **infrastructure mode** (wireless devices connect through an access point, forming a star around the AP), **ad hoc / peer-to-peer** (devices connect directly) and **wireless mesh** (APs or IoT nodes relay data for each other, e.g. Zigbee, Thread, mesh Wi-Fi).

## 5.1.4 2D drawing of a wired and wireless network

:::fig Small office network: wired star LAN with a wireless access point (solid = cable, dashed = wireless link)
type: draw
size: 172 86
circle 18 66 11 thin fill=grey
text 18 64.5 "Internet" center size=6.0
line 29 66 46 66 thick
poly 46 61 66 61 66 71 46 71 thin fill=pink
text 56 64.5 "Router + firewall" center size=5.4
line 66 66 84 66 thick
poly 84 61 104 61 104 71 84 71 thin fill=cream
text 94 64.5 "Switch" center size=6.0
line 89 61 70 40 thick
line 94 61 94 40 thick
line 99 61 118 40 thick
line 104 66 134 66 thick
poly 60 32 80 32 80 40 60 40 thin fill=blue
text 70 34.8 "PC 1" center size=6.0
poly 84 32 104 32 104 40 84 40 thin fill=blue
text 94 34.8 "PC 2" center size=6.0
poly 108 32 128 32 128 40 108 40 thin fill=blue
text 118 34.8 "Server" center size=6.0
poly 134 61 154 61 154 71 134 71 thin fill=green
text 144 64.5 "Wi-Fi AP" center size=6.0
arc 144 71 5 40 140 thin
arc 144 71 9 40 140 thin
line 140 61 134 22 hidden
line 148 61 160 22 hidden
poly 124 14 144 14 144 22 124 22 thin fill=lav
text 134 16.8 "Laptop" center size=6.0
poly 152 14 168 14 168 22 152 22 thin fill=lav
text 160 16.8 "Phone" center size=6.0
text 80 6 "Cat6 cables from the switch; Wi-Fi links from the access point" center size=6.0
:::

| Feature | Wired network | Wireless network |
|---|---|---|
| Medium | Twisted-pair copper (Cat5e/Cat6), optical fibre | Radio waves (Wi-Fi, Bluetooth, Zigbee, LoRa, cellular) |
| Speed and reliability | High, stable, low latency | Lower and variable; affected by distance, walls, interference |
| Mobility | Fixed devices | Devices can move freely |
| Installation | Cable routes, trunking, patch panels needed | Quick; access points only |
| Security | Physical access needed to tap | Needs encryption (WPA3) and authentication |
| Drawing convention | Solid lines labelled with cable type and ID | Dashed lines, radio arcs, coverage circles around APs |

:::fig IoT network drawing: wireless sensor nodes, a gateway and the cloud
type: hub
lefttitle: Sensor nodes (Zigbee / BLE)
righttitle: Users
left: Temperature node, Humidity node, Motion sensor, Smart plug
center: Gateway (Raspberry Pi) | Zigbee to Wi-Fi/Ethernet | cream
center: Router / firewall | Internet connection | pink
center: Cloud server | storage, analytics, MQTT broker | green
right: Web dashboard, Mobile app, Alerts
:::

:::fig Rack elevation drawing of a small server rack (front view, 1U = 44.45 mm)
type: draw
size: 120 86
poly 30 4 90 4 90 82 30 82 thick
poly 34 74 86 74 86 79 34 79 thin fill=grey
text 60 75.8 "Patch panel (1U)" center size=5.4
poly 34 67 86 67 86 72 34 72 thin fill=cream
text 60 68.8 "Core switch, 24-port (1U)" center size=5.4
poly 34 60 86 60 86 65 34 65 thin fill=pink
text 60 61.8 "Router / firewall (1U)" center size=5.4
poly 34 43 86 43 86 53 34 53 thin fill=blue
text 60 47 "Server 1 (2U)" center size=5.6
poly 34 31 86 31 86 41 34 41 thin fill=blue
text 60 35 "Server 2 (2U)" center size=5.6
poly 34 8 86 8 86 20 34 20 thin fill=green
text 60 13 "UPS (3U)" center size=5.6
text 26 80 "U top" right size=5.2
text 26 6 "U1" right size=5.2
text 94 44 "19-inch rack" size=5.6
:::

**Steps to draw a network diagram in CAD:** (1) list devices and connections; (2) create **layers** (devices, wired links, wireless links, text, title block) with colours/linetypes; (3) insert standard **device blocks**; (4) draw links with LINE/PLINE (solid for cables, dashed or arcs for wireless); (5) label devices and links (names, IP addresses, port numbers, cable types); (6) add a legend and title block; (7) for a physical layout, place the devices on the building floor plan to scale and show cable routes and AP coverage circles.

# 5.2 3D Modelling

## 5.2.1 Introduction

A **3D model** is a complete digital representation of an object's geometry. From it, the software can produce orthographic and isometric views automatically, check fits and clearances, calculate mass properties, run simulations and drive **3D printing** or CNC machining. Common tools: Solid Edge, SolidWorks, Fusion 360, CATIA, FreeCAD, Tinkercad.

**Basic 3D modelling operations:**

| Operation | What it does | Example |
|---|---|---|
| Sketch | 2D profile drawn on a plane (lines, circles, constraints, dimensions) | Outline of a PCB |
| **Extrude** (protrude) | Sweeps a sketch straight through a distance | Board thickness, box, USB connector block |
| **Cut (extrude cut)** | Removes material with a sketch | Mounting holes, slots, port openings |
| **Revolve** | Rotates a sketch about an axis | Knobs, cylindrical connectors, antenna |
| **Sweep / Loft** | Moves a profile along a path / blends between profiles | Cables, curved housings |
| **Fillet / Chamfer** | Rounds or bevels edges | Enclosure corners |
| **Shell** | Hollows a solid leaving walls of given thickness | Router or IoT device enclosure |
| **Pattern / Mirror** | Repeats features | GPIO pins, vent slots, header pins |
| **Assembly** | Combines parts with mates/constraints | Board + case + lid |

:::fig Typical 3D modelling workflow for an electronic device
type: flow
Sketch | 2D profile with dimensions | blue
Extrude / revolve | create the basic solid | cream
Features | holes, ports, fillets, patterns | green
Assembly | board + enclosure + lid | pink
Drawings / STL | 2D views or 3D-print file | lav
:::

## 5.2.2 3D modelling of a Raspberry Pi or Arduino board

Single-board computers and microcontroller boards are modelled from their published **mechanical drawings**:

- **Board:** sketch the outline with rounded corners and **extrude** it to the PCB thickness (about 1.6 mm). The Raspberry Pi 4 board is about **85 × 56 mm** with four **M2.5 mounting holes** (2.7 mm diameter) on a **58 × 49 mm** rectangle, 3.5 mm from the edges; the Arduino Uno board is about **68.6 × 53.4 mm**.
- **Mounting holes:** **extrude cut** circles at the given positions (use pattern for symmetric holes).
- **Components:** model the SoC and chips as thin boxes; USB, Ethernet and HDMI connectors as extruded boxes at their positions along the edges; the **40-pin GPIO header** as a small block with a **pattern** of pins (2 rows × 20 at 2.54 mm pitch).
- **Assembly with an enclosure:** model a case using **shell**, add **cut-outs** aligned with each port, **standoffs** (cylinders) under the mounting holes, vent slots (patterned cuts) and a lid with snap-fits.

:::fig Simplified top view of a Raspberry Pi 4 board model (dimensions in mm; component blocks approximate)
type: draw
size: 120 76
poly 10 10 95 10 95 66 10 66 thick fill=green
circle 13.5 13.5 1.35 thin fill=white
circle 71.5 13.5 1.35 thin fill=white
circle 13.5 62.5 1.35 thin fill=white
circle 71.5 62.5 1.35 thin fill=white
poly 18 59 70 59 70 64 18 64 thin fill=grey
text 44 60.8 "40-pin GPIO header (2.54 pitch)" center size=5.0
poly 34 28 49 28 49 43 34 43 thin fill=grey
text 41.5 34.5 "SoC" center size=5.6
poly 80 44 98 44 98 60 80 60 thin fill=cream
text 89 50.5 "Ethernet" center size=5.2
poly 80 26 98 26 98 41 80 41 thin fill=cream
text 89 32 "USB 3.0" center size=5.2
poly 80 11 98 11 98 23 80 23 thin fill=cream
text 89 15.5 "USB 2.0" center size=5.2
poly 20 6 28 6 28 12 20 12 thin fill=blue
poly 34 6 42 6 42 12 34 12 thin fill=blue
text 31 2 "USB-C power, micro-HDMI" center size=5.2
dim 10 70 95 70 "85"
dim 104 10 104 66 "56"
dim 13.5 20 71.5 20 "58 (hole spacing)"
:::

**Routers, switches and IoT devices** are modelled similarly: a shelled enclosure with port cut-outs (RJ45, power, antenna connectors), LED windows, ventilation slots and mounting features; the circuit board inside as a simplified block. Such models check that the board fits, that ports line up and that there is space for cables and airflow before any part is made.

## 5.2.3 Converting a 3D model to 3D-printing format (STL)

**STL (Standard Tessellation Language / stereolithography)** is the most common file format for 3D printing. It describes only the **surface geometry** of a solid as a mesh of **triangles (facets)**. Each facet has a **unit normal vector** (pointing outwards) and **three vertices**. STL files carry **no colour, material or units** (the units are assumed, usually millimetres) and exist in **ASCII** (readable text) and **binary** (compact) forms.

```
solid cube_corner
  facet normal 0 0 -1
    outer loop
      vertex 0 0 0
      vertex 10 10 0
      vertex 10 0 0
    endloop
  endfacet
  ...
endsolid cube_corner
```

**Workflow from CAD to a 3D-printed part:**

1. **Model** the part as a closed (watertight) solid in CAD.
2. **Export as STL** (File → Save As → .stl), choosing the **resolution** (chordal deviation/angle tolerance): finer settings give smoother curves but larger files.
3. **Check and repair** the mesh (no holes, no inverted normals, no self-intersections) in the slicer or a mesh tool.
4. **Slice** the STL in slicer software (Cura, PrusaSlicer): set layer height, infill, supports, wall thickness; the slicer generates **G-code** (tool paths).
5. **Print** on an FDM printer (PLA, PETG, nylon filaments) or a resin printer, then remove supports and finish.

Formats such as **3MF** and **OBJ** can also store colours, materials and units, but STL remains the universal format accepted by all printers. Enclosures for Raspberry Pi, Arduino, sensors and routers are among the most common student 3D-printing projects.

:::note Example 2 (estimating print size)
A Raspberry Pi 4 case is designed with 2 mm walls and 1 mm clearance around the 85 × 56 mm board. Find the outer length and width of the case.
Inner size = (85 + 2 × 1) × (56 + 2 × 1) = 87 × 58 mm; outer size = (87 + 2 × 2) × (58 + 2 × 2) = **91 × 62 mm**.
:::

# 5.3 Concept of Industrial Drawing

## 5.3.1 Types of industrial drawings

**Industrial (production) drawings** are the drawings used in industry to manufacture, assemble and inspect products. They follow BIS/ISO standards and contain all the information needed by the workshop.

| Drawing | Purpose |
|---|---|
| **Detail (part) drawing** | One part with all views, dimensions, tolerances, material, surface finish and notes needed to make it |
| **Assembly drawing** | How parts fit together; shows part numbers (balloons) and the bill of materials |
| **Exploded view** | Parts shown separated along assembly lines (manuals, assembly instructions) |
| **Layout / installation drawing** | Arrangement of equipment in a plant, server room or building; network and cabling layouts |
| **Schematic / circuit drawing** | Electrical connections using standard symbols (PCB schematics) |

## 5.3.2 Elements of an industrial drawing

- **Title block** (bottom-right corner): name of the organisation, title of the drawing, drawing number, scale, **projection symbol** (first-angle as per BIS), units, material, drawn/checked/approved by, date and sheet number.
- **Bill of materials (BOM)**: a table listing each part's number, name, quantity, material and remarks.
- **Dimensions and tolerances:** every dimension needed to make the part, with allowed variation, e.g. 25 ± 0.1. **Limits** are the maximum and minimum sizes; **fits** describe how mating parts go together: **clearance fit** (always a gap, e.g. a shaft that turns in a hole), **interference fit** (always overlap, e.g. a press-fitted bearing) and **transition fit** (may be either).
- **Surface finish** symbols (roughness values) and **geometric tolerances** (flatness, perpendicularity, position, concentricity).
- **Notes:** heat treatment, coating, general tolerances, "all dimensions in mm", "remove sharp edges".
- **Revision table:** changes made after the first issue, with dates.

:::fig A simple title block (first-angle projection, as per BIS)
type: draw
size: 172 48
poly 2 2 170 2 170 46 2 46 thick
line 2 31 170 31 thin
line 2 17 170 17 thin
line 70 2 70 46 thin
line 120 2 120 31 thin
text 36 36 "BRAINTUBE ENGINEERING LAB" center bold size=6.6
text 120 36 "Title: RASPBERRY PI 4 CASE - BASE" center bold size=6.6
text 36 22 "Drawn: ____   Checked: ____" center size=6.0
text 95 22 "Material: PLA" center size=6.0
text 145 22 "Scale: 1:1" center size=6.0
text 36 7 "Units: mm   Projection: First angle" center size=6.0
text 95 7 "Drawing No: BT-RPI-001" center size=6.0
text 145 7 "Sheet 1 of 1" center size=6.0
:::

| BOM item | Part name | Qty | Material | Remarks |
|---|---|---|---|---|
| 1 | Case base | 1 | PLA (3D printed) | Drawing BT-RPI-001 |
| 2 | Case lid | 1 | PLA (3D printed) | Drawing BT-RPI-002 |
| 3 | Raspberry Pi 4 board | 1 | Bought-out | 85 × 56 mm |
| 4 | Screw M2.5 × 6 | 4 | Steel | Standard part |
| 5 | Heat-sink set | 1 | Aluminium | Bought-out |

:::note Example 3 (limits and fits)
A hole is specified as 25.00 to 25.05 mm and a shaft as 24.90 to 24.97 mm. Find the minimum and maximum clearance and name the fit.
Minimum clearance = smallest hole − largest shaft = 25.00 − 24.97 = **0.03 mm**; maximum clearance = 25.05 − 24.90 = **0.15 mm**.
Since there is always a gap, it is a **clearance fit**.
:::

## 5.3.3 CIE practice tasks

:::panel
1. Draw the physical network layout of your computer lab on its floor plan (to scale), showing the switch, all PCs, cable routes and the Wi-Fi access point with its coverage circle.
2. Draw the logical diagram of a college network with two VLANs (staff, students), a router, a firewall and a server, labelling IP subnets.
3. Draw a star and a hybrid (tree) topology for a three-floor building.
4. Model a Raspberry Pi 4 or Arduino Uno board in 3D with mounting holes and main connectors, then design an enclosure with port cut-outs and export it as STL.
5. Model a simple 8-port network switch housing with front RJ45 cut-outs, LED windows and side vents.
6. Prepare a detail drawing of the enclosure base with a title block, BOM and dimensions with tolerances.
:::

# Quick Revision

:::panel
- Network drawings: physical (locations, cables, ports) and logical (IP, VLANs, data flow); standard symbols, layers, labels, legend, title block.
- Devices: router, switch, access point, firewall, servers and end devices; wired (Cat6, fibre) shown solid, wireless shown dashed or with arcs.
- Topologies: bus (one backbone), star (central switch), ring (closed loop), mesh (n(n − 1)/2 links), tree (hierarchy), hybrid. Wireless: infrastructure, ad hoc, mesh.
- 3D modelling: sketch → extrude/revolve → cut, fillet, shell, pattern → assembly → drawings or STL.
- Boards: Raspberry Pi 4 about 85 × 56 mm, M2.5 holes on 58 × 49 mm; Arduino Uno about 68.6 × 53.4 mm; GPIO pitch 2.54 mm.
- STL: triangle mesh (normal + 3 vertices per facet), no units or colour, ASCII or binary; model → export STL → check mesh → slice → G-code → print.
- Industrial drawings: detail, assembly, exploded, layout, schematic; title block, BOM, dimensions with tolerances, fits (clearance, interference, transition), surface finish, notes, revisions.
:::

# 5.4 Important Exam / CIE Questions

:::panel
1. Distinguish between physical and logical network diagrams. List the standard network devices and their symbols.
2. Explain bus, star, ring, mesh, tree and hybrid topologies with neat sketches. Give advantages and disadvantages.
3. How many links are required for a full mesh of 6 devices?
4. Draw the 2D network diagram of a small office with a router, switch, PCs, server and a wireless access point.
5. Explain the 3D modelling operations extrude, revolve, cut, shell, fillet and pattern.
6. Explain the steps to model a Raspberry Pi or Arduino board and its enclosure in 3D.
7. What is an STL file? Explain the steps to convert a 3D model into a 3D-printed part.
8. What are industrial drawings? Explain the contents of a title block and bill of materials.
9. Explain limits and fits with examples.
:::

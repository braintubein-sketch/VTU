---
code: BCV302
subject: Engineering Survey
scheme: VTU 2022 Scheme
module: 5
title: GPS, Drone Surveying, Remote Sensing and GIS
syllabus: GPS surveying: space, control and user segments, reference coordinate systems, absolute and differential positioning, GAGAN, types of receivers, engineering survey using DGPS. Drone surveying: introduction, applications, advantages, photogrammetric mapping, requirements (platform, flight planning software, sensor, DGPS, image processing software), types of drones and sensors, process (flight planning, DGPS markers, capturing, post processing, output maps). Remote sensing and GIS: uses in civil engineering.
---

# 5.1 GPS Surveying

**GPS (Global Positioning System)** is a satellite system of the USA that gives **position, speed and time** anywhere on the earth, day and night, in any weather. All systems of this kind together are called **GNSS**: GPS (USA), GLONASS (Russia), Galileo (Europe), BeiDou (China), and the regional system **NavIC** (India).

:::fig The three segments of GPS
type: draw
size: 460 140
poly 225 112.6 235 112.6 235 120.6 225 120.6 thin fill=grey
poly 211 113.6 223 113.6 223 119.6 211 119.6 thin fill=blue
poly 237 113.6 249 113.6 249 119.6 237 119.6 thin fill=blue
line 223 116.6 225 116.6 thin
line 235 116.6 237 116.6 thin
poly 116 101.4 124 101.4 124 107.8 116 107.8 thin fill=grey
poly 104.8 102.2 114.4 102.2 114.4 107 104.8 107 thin fill=blue
poly 125.6 102.2 135.2 102.2 135.2 107 125.6 107 thin fill=blue
line 114.4 104.6 116 104.6 thin
line 124 104.6 125.6 104.6 thin
poly 336 101.4 344 101.4 344 107.8 336 107.8 thin fill=grey
poly 324.8 102.2 334.4 102.2 334.4 107 324.8 107 thin fill=blue
poly 345.6 102.2 355.2 102.2 355.2 107 345.6 107 thin fill=blue
line 334.4 104.6 336 104.6 thin
line 344 104.6 345.6 104.6 thin
text 230 128 "space segment" center bold size=7
line 30 20.6 430 20.6 thick
poly 91 20.6 109 20.6 105 29.6 95 29.6 thin fill=grey
pline 90.7 51.1 89.7 48.9 89.1 46.5 89.0 44.1 89.3 41.7 90.1 39.4 91.3 37.3 92.8 35.4 94.7 33.9 96.8 32.7 99.1 31.9 101.5 31.6 103.9 31.7 106.3 32.3 108.5 33.3 navy
line 100 29.6 97 33.6 thick
line 96 33.6 106 44.6 thin
text 100 7 "control segment" center bold size=7
line 350 20.6 350 46.6 thick
line 350 32.3 343 20.6 thin
line 350 32.3 357 20.6 thin
poly 342 46.6 358 46.6 355 51.6 345 51.6 thin fill=green
text 350 7 "user segment" center bold size=7
line 108 50.6 214 106.6 blue
arrow 170 83.4 214 106.6 blue
line 236 110.6 346 56.6 red
arrow 236 110.6 344 57.6 red
line 150 72.8 70 86.6 thin
dot 150.0 72.8
text 67 84 "upload" right size=6.8
line 300 79.2 372 82.6 thin
dot 300.0 79.2
text 375 80 "signal L1, L2, L5" left size=6.8
:::

## 5.1.1 Segments of GPS

| Segment | Parts | Function |
|---|---|---|
| **Space segment** | At least 24 satellites in **6 orbital planes**, inclined 55°, height about 20 200 km, period about 12 hours | Send signals with time and orbit data |
| **Control segment** | Master control station (Colorado, USA), monitoring stations, ground antennas all over the world | Track the satellites, correct clocks and orbits, upload new data |
| **User segment** | Receivers with antenna, clock, processor, software | Receive the signals and calculate the position |

Each satellite has **atomic clocks**, solar panels and radio transmitters. From most places on the earth at least 4 satellites are visible at any time; usually 8 to 12.

| Carrier | Frequency | Wavelength | Codes |
|---|---|---|---|
| **L1** | 1575.42 MHz | 19.0 cm | C/A code (civil), P code |
| **L2** | 1227.60 MHz | 24.4 cm | P code, L2C |
| **L5** | 1176.45 MHz | 25.5 cm | Safety of life |

## 5.1.2 Principle of positioning

The receiver measures the **travel time** of the signal. Range = speed of light × time. With the ranges to known satellite positions the receiver is found at the crossing of spheres (**trilateration**).

:::panel
Pseudo-range: ρ = c Δt
ρ_{i} = √[(X_{i} − x)^{2} + (Y_{i} − y)^{2} + (Z_{i} − z)^{2}] + c dT
Four unknowns: x, y, z and the clock error dT of the receiver, so **four satellites** are necessary
:::

:::fig Position from the ranges to four satellites
type: draw
size: 460 131.8
line 80.0 105 200.0 29 red
poly 76.5 102.2 83.5 102.2 83.5 107.8 76.5 107.8 thin fill=grey
poly 66.7 102.9 75.1 102.9 75.1 107.1 66.7 107.1 thin fill=blue
poly 84.9 102.9 93.3 102.9 93.3 107.1 84.9 107.1 thin fill=blue
line 75.1 105 76.5 105 thin
line 83.5 105 84.9 105 thin
text 126.0 66.2 "ρ_{1}" right size=7.4
line 150.0 123 200.0 29 red
poly 146.5 120.2 153.5 120.2 153.5 125.8 146.5 125.8 thin fill=grey
poly 136.7 120.9 145.1 120.9 145.1 125.1 136.7 125.1 thin fill=blue
poly 154.9 120.9 163.3 120.9 163.3 125.1 154.9 125.1 thin fill=blue
line 145.1 123 146.5 123 thin
line 153.5 123 154.9 123 thin
text 164.5 76.1 "ρ_{2}" right size=7.4
line 250.0 123 200.0 29 red
poly 246.5 120.2 253.5 120.2 253.5 125.8 246.5 125.8 thin fill=grey
poly 236.7 120.9 245.1 120.9 245.1 125.1 236.7 125.1 thin fill=blue
poly 254.9 120.9 263.3 120.9 263.3 125.1 254.9 125.1 thin fill=blue
line 245.1 123 246.5 123 thin
line 253.5 123 254.9 123 thin
text 235.5 76.1 "ρ_{3}" left size=7.4
line 322.0 101 200.0 29 red
poly 318.5 98.2 325.5 98.2 325.5 103.8 318.5 103.8 thin fill=grey
poly 308.7 98.9 317.1 98.9 317.1 103.1 308.7 103.1 thin fill=blue
poly 326.9 98.9 335.3 98.9 335.3 103.1 326.9 103.1 thin fill=blue
line 317.1 101 318.5 101 thin
line 325.5 101 326.9 101 thin
text 275.1 64 "ρ_{4}" left size=7.4
line 200.0 7 200.0 25 thick
line 200.0 15.1 193.0 7 thin
line 200.0 15.1 207.0 7 thin
poly 192.0 25 208.0 25 205.0 30 195.0 30 thin fill=green
line 60.0 7 340.0 7 thick
text 356.0 58.4 "x, y, z, dT" left bold size=7.2
text 356.0 46.4 "four unknowns," left size=6.8
text 356.0 36.4 "four satellites" left size=6.8
text 214.0 14.4 "receiver" left size=6.8
:::

:::note Example 1 (range and clock error)
a) A signal needs 0.0700 s from the satellite to the receiver. Find the range. b) What error of distance comes from a clock error of 1 microsecond?
a) ρ = 3 × 10^{8} × 0.0700 = 2.1 × 10^{7} m = **21 000 km**.
b) 3 × 10^{8} × 10^{−6} = **300 m**. So the clock error must be calculated with the fourth satellite.
:::

**Sources of error**

| Error | Size (about) | Treatment |
|---|---|---|
| Ionosphere | 5 to 10 m | Two frequencies, differential method |
| Troposphere | 0.5 to 2 m | Model, differential method |
| Satellite clock and orbit | 1 to 3 m | Corrections, precise orbits |
| **Multipath** (reflected signals) | up to 1 m and more | Open place, good antenna |
| Receiver noise | 0.3 m | Good receiver, long observation |

**DOP (dilution of precision)** describes the geometry of the satellites. Satellites spread over the sky: small DOP, good. Satellites close together: large DOP, bad. PDOP below 4 is good.

## 5.1.3 Reference coordinate systems

- **Geocentric (ECEF):** X, Y, Z from the centre of the earth, turning with the earth
- **Geographic:** **latitude φ, longitude λ, ellipsoidal height h**
- **WGS 84:** the ellipsoid used by GPS; a = 6 378 137 m, flattening 1/298.257
- **Projected (UTM):** Easting and Northing in metres; the earth is divided into **60 zones** of 6° width

:::panel
UTM zone = integer part of [(λ + 180°)/6°] + 1
Height above MSL (orthometric): H = h − N (N = geoid undulation)
:::

:::fig Ellipsoidal height h, orthometric height H and undulation N (here positive)
type: draw
size: 460 127.4
poly 20.0 57 80.0 71 140.0 97 180.0 109 230.0 91 290.0 67 400.0 59 400.0 7 20.0 7 thin fill=cream
pline 20.0 38.9 29.5 39.6 39.0 40.2 48.5 40.7 58.0 41.1 67.5 41.5 77.0 41.7 86.5 41.9 96.0 42 105.5 42 115.0 41.9 124.5 41.6 134.0 41.3 143.5 40.9 153.0 40.5 162.5 39.9 172.0 39.3 181.5 38.7 191.0 38 200.5 37.3 210.0 36.6 219.5 35.9 229.0 35.2 238.5 34.6 248.0 34 257.5 33.4 267.0 33 276.5 32.6 286.0 32.3 295.5 32.1 305.0 32 314.5 32 324.0 32.1 333.5 32.3 343.0 32.6 352.5 33 362.0 33.4 371.5 34 381.0 34.6 390.5 35.2 400.0 35.9 blue
line 20.0 19 400.0 19 red
dot 180.0 109
text 180.0 115.4 "point" center size=6.8
dim 180.0 19 180.0 109 ""
dim 206.0 38.8 206.0 98.6 ""
dim 154.0 19 154.0 38.8 ""
text 175.0 64.4 "h" right bold size=7.6
text 211.0 66.4 "H" left bold size=7.6
text 149.0 24.4 "N" right bold size=7.6
text 406.0 53.4 "ground" left size=6.8
text 406.0 33.3 "geoid (MSL)" left size=6.8
text 406.0 15.4 "ellipsoid" left size=6.8
:::

:::note Example 2 (UTM zone and height)
a) Bengaluru has the longitude 77.6° E. Find its UTM zone and the central meridian. b) A GPS receiver shows h = 835.40 m. The geoid undulation there is N = −86.20 m. Find the height above MSL.
a) (77.6 + 180)/6 = 42.93, integer part 42, zone = **43**. Central meridian = 43 × 6 − 183 = **75° E**.
b) H = 835.40 − (−86.20) = **921.60 m**.
:::

## 5.1.4 Absolute and differential positioning

| Point | Absolute (point) positioning | Differential (relative) positioning |
|---|---|---|
| Receivers | One | At least two: **base** and **rover** |
| Principle | Position directly from the satellites | Errors found at a known point are used to correct the rover |
| Accuracy | 3 to 10 m | 1 m to 1 cm |
| Cost | Low | High |
| Use | Navigation, rough maps | Engineering survey, control points |

**Differential GPS (DGPS).** The base stands on a point with known coordinates. The errors of satellites, ionosphere and troposphere are nearly the same for both receivers when they are near each other. The base calculates the correction and the rover uses it.

:::fig Differential positioning with base and rover
type: draw
size: 460 140.8
poly 146.0 120.4 154.0 120.4 154.0 126.8 146.0 126.8 thin fill=grey
poly 134.8 121.2 144.4 121.2 144.4 126 134.8 126 thin fill=blue
poly 155.6 121.2 165.2 121.2 165.2 126 155.6 126 thin fill=blue
line 144.4 123.6 146.0 123.6 thin
line 154.0 123.6 155.6 123.6 thin
poly 226.0 128.4 234.0 128.4 234.0 134.8 226.0 134.8 thin fill=grey
poly 214.8 129.2 224.4 129.2 224.4 134 214.8 134 thin fill=blue
poly 235.6 129.2 245.2 129.2 245.2 134 235.6 134 thin fill=blue
line 224.4 131.6 226.0 131.6 thin
line 234.0 131.6 235.6 131.6 thin
poly 306.0 120.4 314.0 120.4 314.0 126.8 306.0 126.8 thin fill=grey
poly 294.8 121.2 304.4 121.2 304.4 126 294.8 126 thin fill=blue
poly 315.6 121.2 325.2 121.2 325.2 126 315.6 126 thin fill=blue
line 304.4 123.6 306.0 123.6 thin
line 314.0 123.6 315.6 123.6 thin
line 150.0 118.6 100.0 55.6 thin
line 150.0 118.6 350.0 55.6 thin
line 230.0 126.6 100.0 55.6 thin
line 230.0 126.6 350.0 55.6 thin
line 310.0 118.6 100.0 55.6 thin
line 310.0 118.6 350.0 55.6 thin
line 40.0 21.6 420.0 21.6 thick
line 100.0 21.6 100.0 51.6 thick
line 100.0 35.1 93.0 21.6 thin
line 100.0 35.1 107.0 21.6 thin
poly 92.0 51.6 108.0 51.6 105.0 56.6 95.0 56.6 thin fill=green
line 350.0 21.6 350.0 51.6 thick
line 350.0 35.1 343.0 21.6 thin
line 350.0 35.1 357.0 21.6 thin
poly 342.0 51.6 358.0 51.6 355.0 56.6 345.0 56.6 thin fill=green
text 100.0 7 "base (known point)" center bold size=7
text 350.0 7 "rover (new points)" center bold size=7
arrow 116.0 35.6 334.0 35.6 red
text 225.0 24.5 "correction by radio or internet" center size=6.8
:::

:::note Example 3 (differential correction)
The known coordinates of the base are E 500.000, N 800.000. At one moment it measures E 501.850, N 798.600, and the rover measures E 942.310, N 1215.440. Find the corrected position of the rover and its distance from the base.
Correction: dE = 500.000 − 501.850 = −1.850, dN = 800.000 − 798.600 = +1.400.
Rover: E = 942.310 − 1.850 = **940.460**, N = 1215.440 + 1.400 = **1216.840**.
Distance = √(440.460^{2} + 416.840^{2}) = **606.43 m**.
:::

| Method | Procedure | Accuracy |
|---|---|---|
| **Static** | Both receivers stay 30 minutes to hours | mm to 1 cm, control points |
| **Rapid static** | 5 to 20 minutes per point | about 1 cm |
| **Stop and go** | Short stop on each point | 1 to 3 cm |
| **Kinematic (PPK)** | Rover moves, calculation later | 2 to 5 cm |
| **RTK** (real time kinematic) | Correction by radio or internet at once | 1 to 3 cm, setting out |

## 5.1.5 GAGAN

**GAGAN = GPS Aided GEO Augmented Navigation.** It is the Indian **satellite based augmentation system (SBAS)**, built by **ISRO** and the **Airports Authority of India (AAI)**.

**Working:** 1. **reference stations** (15 in India) with exactly known positions receive the GPS signals; 2. the **master control centre** calculates the corrections; 3. an **uplink station** sends them to **geostationary satellites** (GSAT series); 4. the satellites send the corrections to the users on the L1 frequency.

**Advantages:** accuracy of about 3 m or better without an own base, warning when a satellite is wrong (integrity), covers India and neighbouring seas. **Uses:** landing of aircraft, railways, ships, survey, farming.

## 5.1.6 Types of GPS receivers

| Receiver | Accuracy | Use |
|---|---|---|
| **Navigation (hand-held, mobile phone)** | 3 to 10 m | Tourism, vehicles, rough mapping |
| **Mapping (GIS) grade** | 0.5 to 2 m | GIS data, forests, utilities |
| **Survey (geodetic) grade** | 1 cm or better | Control points, engineering survey |

By signal: **single frequency** (L1, short lines up to 10 to 15 km), **dual and multi frequency** (long lines, quick), **multi-constellation** (GPS + GLONASS + Galileo + others).

## 5.1.7 Engineering survey using DGPS

1. **Planning:** map, control points, free view to the sky (15° above the horizon), time with good satellites.
2. **Base:** set it up on a known point, centre and level it, measure the antenna height, start recording.
3. **Rover:** put the pole on the points, wait for a **fixed** solution (RTK) or observe for the planned time (static); enter point number, code and antenna height.
4. **Check** a known point at the start and at the end.
5. **Processing:** download the data, calculate the baselines, adjust the network.
6. **Transformation** to the project system (UTM, local grid, MSL heights).
7. **Output:** coordinates, CAD drawing, contours.

**Uses:** control points, roads and railways, canals, dams, mines, boundaries, setting out, machine control, movement of dams and bridges.

**Limitations:** no signal in tunnels, under thick trees and between tall buildings; multipath; height is about 1.5 to 2 times less accurate than the plan position.

# 5.2 Drone Surveying

A **drone** (UAV, unmanned aerial vehicle) flies without a pilot on board. In drone surveying it carries a camera or another sensor and takes many overlapping pictures from the air. From them maps and 3D models are made.

**Applications in civil engineering**

- Topographic maps and contours of sites, roads, canals
- Volume of stock piles, mines and earthwork
- Progress of construction
- Inspection of bridges, dams, towers, roofs, power lines
- Town planning, land records, traffic study
- Floods, landslides and other disasters

| Advantages | Limitations |
|---|---|
| Quick for large areas | Short flight time (20 to 40 minutes per battery) |
| Dangerous and closed places can be measured | Wind, rain, fog |
| Low cost compared with an aeroplane | Permission and rules |
| Very detailed pictures and 3D model | Ground under dense trees is not visible |
| Few people in the field | Trained pilot, strong computer |

## 5.2.1 Photogrammetric mapping

**Photogrammetry** is the science of making measurements from **photographs**. A point that is seen in two or more pictures from different positions can be calculated in three dimensions (**stereo principle**, as with two eyes).

:::fig Two overlapping photos and the geometry of one photo
type: draw
size: 460 146
line 50.0 29.6 340.0 29.6 thick
poly 150.0 123.6 88.0 29.6 212.0 29.6 thin fill=blue
poly 230.0 123.6 168.0 29.6 292.0 29.6 thin fill=green
poly 190.0 63 168.0 29.6 212.0 29.6 thin fill=cream
line 150.0 123.6 88.0 29.6 navy
line 150.0 123.6 212.0 29.6 navy
poly 141.0 123.6 159.0 123.6 159.0 129.6 141.0 129.6 thin fill=grey
text 150.0 134 "photo 1" center size=6.8
line 230.0 123.6 168.0 29.6 navy
line 230.0 123.6 292.0 29.6 navy
poly 221.0 123.6 239.0 123.6 239.0 129.6 221.0 129.6 thin fill=grey
text 230.0 134 "photo 2" center size=6.8
line 150.0 123.6 190.0 29.6 red
line 230.0 123.6 190.0 29.6 red
circle 190.0 29.6 2.6 thin fill=pink
dim 150.0 107.6 230.0 107.6 ""
text 214.0 110 "B" center bold size=7.2
dim 168.0 17.6 212.0 17.6 ""
text 190.0 7 "overlap" center size=7
dim 70.0 29.6 70.0 123.6 ""
line 66.0 123.6 141.0 123.6 cons
text 65.0 75 "H" right bold size=7.4
line 358.0 115.6 406.0 115.6 thick
line 358.0 115.6 426.0 31.6 red
line 406.0 115.6 338.0 31.6 red
line 330.0 31.6 434.0 31.6 thick
dim 416.0 85.6 416.0 115.6 ""
dim 432.0 31.6 432.0 85.6 ""
circle 382.0 86 3.0 thin fill=white
text 421.0 97 "f" left size=7.4
text 437.0 56 "H" left size=7.4
text 382.0 120 "sensor, pixel p" center size=6.8
text 382.0 18 "ground, GSD" center size=6.8
:::

:::panel
Scale of a vertical photo = f/H (f = focal length, H = flying height above the ground)
Ground sampling distance: GSD = p H/f (p = size of one pixel of the sensor)
Ground covered by one photo = number of pixels × GSD
Distance between photos B = (1 − forward overlap) × covered length
Distance between flight lines W = (1 − side overlap) × covered width
:::

**Overlap:** forward 70 to 80 %, side 60 to 70 %. It is necessary so that every point appears in many photos and there are no gaps.

:::note Example 4 (flight plan)
Camera: focal length 8.8 mm, pixel size 2.4 μm, 5472 × 3648 pixels; the long side is across the flight line. Flying height 100 m, forward overlap 80 %, side overlap 70 %. Area 600 m × 400 m, lines along 600 m. Find GSD, scale, the ground covered, the distances, and the number of photos.
GSD = 2.4 × 10^{−6} × 100/(8.8 × 10^{−3}) = 0.02727 m = **2.73 cm per pixel**. Scale = 8.8/100 000 = **1 : 11 364**.
Covered: 5472 × 0.02727 = **149.2 m** across, 3648 × 0.02727 = **99.5 m** along.
B = 0.20 × 99.5 = **19.9 m**. W = 0.30 × 149.2 = **44.8 m**.
Lines = 400/44.8 = 8.9, so 9 + 1 = **10 lines**. Photos per line = 600/19.9 = 30.2, so 31 + 1 = 32. Total = **320 photos**.
At 8 m/s one line needs 75 s, so 10 lines need about 12.5 minutes plus the turns.
:::

## 5.2.2 Requirements

:::fig Parts of a drone survey
type: draw
size: 460 124.4
poly 168 77 212 77 212 90 168 90 thin fill=grey
line 168 85 120 91 thick
line 168 82 146 79 thick
poly 117 89 123 89 123 98 117 98 thin fill=cream
line 96 99 144 99 thick
poly 143 77 149 77 149 85 143 85 thin fill=cream
line 176 77 170 55 navy
line 178 55 162 55 navy
line 212 85 260 91 thick
line 212 82 234 79 thick
poly 257 89 263 89 263 98 257 98 thin fill=cream
line 236 99 284 99 thick
poly 231 77 237 77 237 85 231 85 thin fill=cream
line 204 77 210 55 navy
line 202 55 218 55 navy
poly 183 67 197 67 197 76 183 76 thin fill=blue
circle 190.0 68 4.5 thin fill=white
circle 190.0 68 2.0 thin fill=pink
poly 184 90 196 90 194 96 186 96 thin fill=green
line 60 7 330 7 thick
poly 190 63 136 7 244 7 thin fill=cream
poly 147 7 154 7 154 10 147 10 thin fill=white
poly 154 7 161 7 161 10 154 10 thin fill=grey
poly 213 7 220 7 220 10 213 10 thin fill=white
poly 220 7 227 7 227 10 220 10 thin fill=grey
line 268 99 346 115 thin
dot 268.0 99
text 349 112.4 "propeller, motor" left size=6.8
line 193 94 346 97 thin
dot 193.0 94
text 349 94.4 "GPS antenna" left size=6.8
line 204 83 346 79 thin
dot 204.0 83
text 349 76.4 "flight controller, battery" left size=6.8
line 195 71 346 61 thin
dot 195.0 71
text 349 58.4 "camera or LiDAR" left size=6.8
line 224 9 346 27 thin
dot 224.0 9
text 349 24.4 "ground control point (GCP)" left size=6.8
line 84 7 84 31 thick
line 84 17.8 77 7 thin
line 84 17.8 91 7 thin
poly 76 31 92 31 89 36 79 36 thin fill=green
text 84 40.4 "DGPS" center size=6.8
:::

| Requirement | Purpose |
|---|---|
| **Platform (drone)** with battery, GPS, motors, flight controller | Carries the sensor on the planned way |
| **Flight planning software** | Area, height, overlap, speed, automatic flight |
| **Sensor** | Camera, LiDAR, thermal or multispectral camera |
| **DGPS** | Exact coordinates of ground control points, or on board (RTK, PPK) |
| **Image processing software** | Joins the photos, makes point cloud, model and maps |

## 5.2.3 Types of drones

| Type | Property | Use |
|---|---|---|
| **Multi-rotor** (4, 6, 8 rotors) | Vertical start, stays in one place, easy; short flight (20 to 40 min) | Small areas, inspection |
| **Fixed wing** | Like an aeroplane, long flight (1 to 2 h), quick; needs space for start and landing, cannot stop in the air | Large areas, roads, canals |
| **Hybrid (VTOL)** | Vertical start + wings; expensive | Large areas without a runway |
| **Single rotor (helicopter)** | Heavy load, long flight; difficult, expensive | LiDAR |

**By weight in India:** nano (up to 250 g), micro (250 g to 2 kg), small (2 to 25 kg), medium (25 to 150 kg), large (above 150 kg). Registration, permission and the airspace map (green, yellow and red zones) are on the government's **Digital Sky** platform.

## 5.2.4 Types of sensors

| Sensor | What it records | Use |
|---|---|---|
| **RGB camera** | Normal colour photo | Maps, 3D models |
| **Multispectral** | Several bands with near infrared | Plants, water |
| **Thermal** | Heat (temperature) | Leaks, solar panels, buildings |
| **LiDAR** | Laser distances, millions of points; reaches the ground between trees | Terrain in forests, power lines |
| **Hyperspectral** | Hundreds of narrow bands | Minerals, soil |

## 5.2.5 Process of drone surveying

:::fig Steps of a drone survey
type: draw
size: 460 45
poly 13.0 7 87.0 7 87.0 39 13.0 39 thin fill=blue
text 50.0 26.4 "1 Plan" center bold size=6.8
text 50.0 15.4 "area, GSD" center size=6.4
arrow 87.0 23 103.0 23 navy
poly 103.0 7 177.0 7 177.0 39 103.0 39 thin fill=cream
text 140.0 26.4 "2 GCP" center bold size=6.8
text 140.0 15.4 "DGPS marks" center size=6.4
arrow 177.0 23 193.0 23 navy
poly 193.0 7 267.0 7 267.0 39 193.0 39 thin fill=green
text 230.0 26.4 "3 Fly" center bold size=6.8
text 230.0 15.4 "photos" center size=6.4
arrow 267.0 23 283.0 23 navy
poly 283.0 7 357.0 7 357.0 39 283.0 39 thin fill=cream
text 320.0 26.4 "4 Process" center bold size=6.8
text 320.0 15.4 "point cloud" center size=6.4
arrow 357.0 23 373.0 23 navy
poly 373.0 7 447.0 7 447.0 39 373.0 39 thin fill=pink
text 410.0 26.4 "5 Output" center bold size=6.8
text 410.0 15.4 "maps, volumes" center size=6.4
:::

**1. Flight planning.** Purpose, area, GSD, height, overlap, speed, time (sun high, little wind), airspace and permission, safe places for start and landing, batteries.

**2. Fixing of DGPS markers (GCP).** **Ground control points** are flat marks (black and white, 0.5 to 1 m) that are visible in the photos. At least 5, one near each corner and one in the middle; more for large areas and hills. Their coordinates are measured with DGPS to 1 to 2 cm. Some points are kept as **check points** and are used only to test the accuracy.

**3. Capturing.** Check of the drone (battery, propellers, compass, memory card), automatic flight along the lines, the camera takes photos at equal distances; every photo has its GPS position. A look at the photos before leaving: sharp, complete.

**4. Post processing.** Import the photos → **align** (common points are found, sparse point cloud) → mark the GCPs → **dense point cloud** → mesh and texture → **DSM and DTM** → **orthomosaic** → contours → accuracy report.

**5. Output maps.**

| Output | Meaning |
|---|---|
| **Orthomosaic** | One correct photo map from all pictures, same scale everywhere |
| **DSM** (digital surface model) | Heights with buildings and trees |
| **DTM** (digital terrain model) | Heights of the bare ground |
| **Contour map, sections, volumes** | From the DTM |
| **3D point cloud and model** | For CAD and BIM |

:::fig Difference between DSM and DTM
type: draw
size: 460 92.4
poly 30 25 90 31 150 41 210 45 270 37 330 29 330 7 30 7 thin fill=cream
poly 100 32 136 32 136 69 100 69 thin fill=grey
line 230 43 230 59 thick
circle 230.0 69 15.0 thin fill=green
pline 30.0 27 98.0 34 98.0 71 138.0 71 138.0 41 213.0 47 216.0 77 230.0 86 244.0 77 247.0 44 330.0 31 red
pline 30.0 25 90.0 31 150.0 41 210.0 45 270.0 37 330.0 29 blue
text 118 48.4 "house" center size=6.6
line 243 78 346 83 thin
dot 243.0 78
text 349 80.4 "DSM: surface with objects" left size=6.8
line 300 33 346 51 thin
dot 300.0 33
text 349 48.4 "DTM: bare ground" left size=6.8
:::

# 5.3 Remote Sensing

**Remote sensing** is getting information about objects **without touching them**, from satellites, aeroplanes or drones, by recording the **electromagnetic radiation** that they reflect or send out.

:::fig Elements of remote sensing
type: draw
size: 460 144
circle 76.0 114.6 13.0 thin fill=cream
text 76 112 "sun" center size=6.6
line 92 114.6 98 114.6 gold
line 87.3 125.9 91.6 130.2 gold
line 76 130.6 76 136.6 gold
line 64.7 125.9 60.4 130.2 gold
line 60 114.6 54 114.6 gold
line 64.7 103.3 60.4 99 gold
line 76 98.6 76 92.6 gold
line 87.3 103.3 91.6 99 gold
poly 225 116.6 235 116.6 235 124.6 225 124.6 thin fill=grey
poly 211 117.6 223 117.6 223 123.6 211 123.6 thin fill=blue
poly 237 117.6 249 117.6 249 123.6 237 123.6 thin fill=blue
line 223 120.6 225 120.6 thin
line 235 120.6 237 120.6 thin
line 30 18.6 430 18.6 thick
arrow 90 100.6 180 22.6 gold
arrow 184 22.6 224 110.6 red
arrow 238 112.6 330 60.6 blue
poly 329 18.6 347 18.6 343 27.6 333 27.6 thin fill=grey
pline 328.7 49.1 327.7 46.9 327.1 44.5 327.0 42.1 327.3 39.7 328.1 37.4 329.3 35.3 330.8 33.4 332.7 31.9 334.8 30.7 337.1 29.9 339.5 29.6 341.9 29.7 344.3 30.3 346.5 31.3 navy
line 338 27.6 335 31.6 thick
line 334 31.6 344 42.6 thin
poly 390 18.6 420 18.6 420 38.6 390 38.6 thin fill=green
arrow 356 28.6 388 28.6 navy
poly 160 18.6 172 18.6 166 36.6 thin fill=green
poly 172 18.6 184 18.6 178 32.6 thin fill=green
poly 186 18.6 212 18.6 212 26.6 186 26.6 thin fill=blue
text 118 58 "1, 2" center size=6.8
text 196 8 "3" center size=6.8
text 214 64 "reflected radiation" left size=6.6
text 230 132 "4 sensor" center size=6.8
text 300 86 "5 data" left size=6.8
text 338 7 "ground station" center size=6.6
text 405 44 "6, 7" center size=6.8
text 405 7 "user" center size=6.6
:::

**Elements:** 1. source of energy (sun or own source); 2. path through the atmosphere; 3. action on the earth's surface (reflection, absorption, emission); 4. sensor; 5. transmission and ground station; 6. interpretation; 7. application.

| Point | Passive | Active |
|---|---|---|
| Energy | Sunlight or heat of the object | Own source |
| Example | Camera, multispectral scanner | Radar, LiDAR |
| Night and clouds | Not possible (except thermal at night) | Radar works |

**Spectral signature:** each material reflects the wavelengths in its own way. **Plants** reflect much near infrared, **water** very little, **soil** grows slowly with the wavelength.

:::fig Spectral signatures (typical shape)
type: draw
size: 460 134
arrow 70.0 18.6 320.0 18.6 navy
arrow 70.0 18.6 70.0 118.6 navy
pline 70.0 24.6 71.5 24.7 73.0 24.8 74.6 24.8 76.1 24.8 77.6 24.8 79.1 24.9 80.6 25 82.2 25.3 83.7 25.6 85.2 26.1 86.5 26.7 87.9 27.6 89.2 28.7 90.5 29.9 91.8 31.1 93.2 32.3 94.5 33.4 95.8 34.2 97.2 34.8 98.5 35.1 99.8 35 101.2 34.6 102.5 33.9 103.8 33 105.1 32 106.5 31 107.8 30 109.1 29 110.5 28.2 111.8 27.6 112.9 27.1 114.1 26.4 115.2 25.6 116.4 24.9 117.5 24.3 118.6 23.9 119.8 23.8 120.9 24 122.1 24.8 123.2 26.1 124.0 27.6 124.7 29.7 125.5 32.3 126.2 35.3 127.0 38.6 127.8 42.1 128.5 45.5 129.3 48.8 130.0 51.9 130.8 54.6 131.9 58.4 133.1 62.3 134.2 66.3 135.4 70.3 136.5 74.1 137.6 77.7 138.8 80.9 139.9 83.7 141.1 86 142.2 87.6 144.5 89.9 146.8 91.5 149.0 92.6 151.3 93.3 153.6 93.6 155.9 93.7 158.2 93.6 160.4 93.6 162.7 93.5 165.0 93.6 167.9 93.8 170.7 93.9 173.6 93.9 176.4 93.9 179.2 93.7 182.1 93.5 185.0 93.2 187.8 92.9 190.7 92.5 193.5 92.1 195.4 91.7 197.3 91.2 199.2 90.5 201.1 89.8 203.0 89 204.9 88.2 206.8 87.5 208.7 86.9 210.6 86.4 212.5 86.1 214.4 85.9 216.3 85.9 218.2 86 220.1 86.2 222.0 86.4 223.9 86.6 225.8 86.9 227.7 87.2 229.6 87.4 231.5 87.6 red
pline 70.0 30.6 73.8 32.1 77.6 33.6 81.4 35.2 85.2 36.7 89.0 38.3 92.8 39.8 96.6 41.3 100.4 42.8 104.2 44.2 108.0 45.6 111.8 46.9 115.6 48.2 119.4 49.5 123.2 50.8 127.0 52 130.8 53.2 134.6 54.3 138.4 55.4 142.2 56.5 146.0 57.6 149.8 58.6 153.6 59.6 157.4 60.6 161.2 61.5 165.0 62.4 168.8 63.3 172.6 64.1 176.4 65 180.2 65.8 184.0 66.6 188.8 67.6 193.5 68.5 198.2 69.4 203.0 70.3 207.8 71.2 212.5 72.1 217.2 73 222.0 73.8 226.8 74.7 231.5 75.6 gold
pline 70.0 32.1 71.9 31.8 73.8 31.5 75.7 31.2 77.6 31 79.5 30.7 81.4 30.4 83.3 30.1 85.2 29.8 87.1 29.5 89.0 29.1 90.9 28.7 92.8 28.3 94.7 27.8 96.6 27.3 98.5 26.8 100.4 26.4 102.3 25.9 104.2 25.4 106.1 25 108.0 24.6 109.9 24.2 111.8 23.9 113.7 23.5 115.6 23.2 117.5 22.9 119.4 22.6 121.3 22.3 123.2 22.1 125.1 21.8 127.0 21.6 128.9 21.4 130.8 21.2 132.7 21 134.6 20.8 136.5 20.6 138.4 20.5 140.3 20.3 142.2 20.2 144.1 20.2 146.0 20.1 154.6 19.9 163.1 19.8 171.7 19.7 180.2 19.6 188.8 19.6 197.3 19.5 205.8 19.5 214.4 19.5 223.0 19.4 231.5 19.4 blue
line 70.0 18.6 70.0 15.6 thin
text 70.0 7 "0.4" center size=6.4
line 108.0 18.6 108.0 15.6 thin
text 108.0 7 "0.6" center size=6.4
line 146.0 18.6 146.0 15.6 thin
text 146.0 7 "0.8" center size=6.4
line 184.0 18.6 184.0 15.6 thin
text 184.0 7 "1.0" center size=6.4
line 222.0 18.6 222.0 15.6 thin
text 222.0 7 "1.2" center size=6.4
line 67.0 48.6 70.0 48.6 thin
text 64.0 46 "20" right size=6.4
line 67.0 78.6 70.0 78.6 thin
text 64.0 76 "40" right size=6.4
line 67.0 108.6 70.0 108.6 thin
text 64.0 106 "60" right size=6.4
line 127.0 18.6 127.0 114.6 dash
text 98.5 110 "visible" center size=6.6
text 174.5 110 "near infrared" center size=6.6
text 326.0 16 "wavelength (μm)" left size=6.8
text 70.0 122 "reflectance (%)" center size=6.8
text 237.5 85 "plants" left size=7
text 237.5 73 "soil" left size=7
text 237.5 21.2 "water" left size=7
:::

**Resolution of an image:** **spatial** (size of one pixel on the ground), **spectral** (number and width of bands), **radiometric** (number of grey levels, for example 8 bit = 256), **temporal** (days until the next picture of the same place).

:::note Example 5 (plants from an image)
In one pixel the reflectance is 0.45 in the near infrared and 0.08 in the red. In another it is 0.12 and 0.10. Calculate NDVI = (NIR − R)/(NIR + R). What do they show?
First: 0.37/0.53 = **0.70**, dense green plants. Second: 0.02/0.22 = **0.09**, bare soil or built-up land.
:::

# 5.4 Geographic Information System (GIS)

A **GIS** is a computer system to **collect, store, analyse and show data with a position on the earth**. Every object has a place (map) and **attributes** (table).

**Components:** hardware, software, **data**, people, methods.

:::fig Layers of a GIS
type: draw
size: 460 111
poly 90 7 240 7 286 29 136 29 thin fill=cream
line 108.8 7 154.8 29 cons
line 127.5 7 173.5 29 cons
line 146.2 7 192.2 29 cons
line 165 7 211 29 cons
line 183.8 7 229.8 29 cons
line 202.5 7 248.5 29 cons
line 221.2 7 267.2 29 cons
line 101.5 12.5 251.5 12.5 cons
line 113 18 263 18 cons
line 124.5 23.5 274.5 23.5 cons
text 293 15.4 "satellite image" left size=7
line 265 18 289 18 thin
poly 90 26 240 26 286 48 136 48 thin fill=green
pline 129.2 30.4 174.7 41.4 229.5 42.5 223.8 32.6 gold
pline 158.5 31.5 180.5 37 203.9 37.4 199.0 31.5 gold
text 293 34.4 "height (DTM)" left size=7
line 265 37 289 37 thin
poly 90 45 240 45 286 67 136 67 thin fill=white
line 114.2 49.4 261.8 62.6 red
line 180 45 196 67 red
text 293 53.4 "roads" left size=7
line 265 56 289 56 thin
poly 90 64 240 64 286 86 136 86 thin fill=blue
pline 122.2 79.4 158.0 75 209.9 78.3 253.8 70.6 navy
text 293 72.4 "rivers" left size=7
line 265 75 289 75 thin
poly 90 83 240 83 286 105 136 105 thin fill=pink
line 139.5 83 185.5 105 thin
line 189 83 235 105 thin
line 113 94 263 94 thin
text 293 91.4 "land plots" left size=7
line 265 94 289 94 thin
text 60 52.4 "layers of" center size=7
text 60 42.4 "the same area" center size=7
:::

| Point | Vector data | Raster data |
|---|---|---|
| Form | Points, lines, polygons | Grid of cells (pixels) |
| Example | Wells, roads, land plots | Satellite image, DTM |
| Accuracy of borders | High | Depends on the cell size |
| Analysis | Networks, tables | Overlay, slope, surface |

**Functions:** input, storage, query ("which plots are within 50 m of the river?"), **overlay** of layers, **buffer**, network (shortest way), 3D view, map output.

:::note Example 6 (size of raster data)
A raster of an area of 10 km × 8 km has cells of 10 m. How many cells does it have? How many for 5 m cells?
10 000/10 × 8000/10 = 1000 × 800 = **800 000 cells**. With 5 m cells: 2000 × 1600 = **3 200 000**, four times as many.
:::

# 5.5 Uses of Remote Sensing and GIS in Civil Engineering

| Field | Use |
|---|---|
| **Water resources** | Catchment, ground water, reservoir silting, flood maps, irrigation |
| **Highways and railways** | Best route by slope, soil, land use and cost; traffic and accident maps |
| **Town planning** | Land use, growth of the city, property tax, smart city |
| **Geotechnical** | Landslide zones, soil and rock maps, faults |
| **Environment** | Waste site selection, air and water pollution, forests |
| **Water supply and sewers** | Map of pipes with size, age and repairs |
| **Construction** | Site selection, progress, link with BIM |
| **Disaster management** | Flood, earthquake and cyclone damage, rescue ways |

**Example: selection of a dam site.** Layers: DTM, streams, rock, soil, land use, villages, roads. The GIS removes unsuitable areas (faults, villages, forest), calculates the reservoir volume from the DTM for each site and gives points for each condition. The site with the best sum is then checked in the field.

# 5.6 Practice (with answers)

:::panel
1. How many orbital planes does GPS have? (**6**)
2. Which segment corrects the satellite clocks? (**control segment**)
3. Why are four satellites necessary? (**x, y, z and the clock error**)
4. Find the UTM zone for 80.2° E. (**44**)
5. h = 60.0 m, N = −85.0 m. Find H. (**145.0 m**)
6. Which organisations built GAGAN? (**ISRO and AAI**)
7. p = 3 μm, f = 15 mm, H = 120 m. Find the GSD. (**2.4 cm**)
8. A photo covers 90 m along the line. The overlap is 75 %. Find the distance between photos. (**22.5 m**)
9. Which sensor sees the ground between trees? (**LiDAR**)
10. Which model shows the bare ground? (**DTM**)
:::

# 5.7 Quick Revision

:::panel
**GPS:** space (24 satellites, 6 planes, 20 200 km), control, user. ρ = c Δt, four satellites.
**WGS 84**, UTM 60 zones of 6°. H = h − N.
**Absolute:** one receiver, metres. **DGPS:** base + rover, centimetres. **RTK** in real time.
**GAGAN:** Indian SBAS, reference stations → master → uplink → GEO satellite → user.
**Drone:** GSD = pH/f, overlap 80/70, GCP by DGPS, orthomosaic, DSM, DTM.
**Drones:** multi-rotor, fixed wing, hybrid, single rotor. **Sensors:** RGB, multispectral, thermal, LiDAR.
**Remote sensing:** passive, active; four resolutions. **GIS:** layers, vector, raster, overlay, buffer.
:::

# 5.8 Important Exam Questions

:::panel
1. Explain the three segments of GPS with a sketch.
2. Explain the principle of GPS positioning. Why are four satellites necessary?
3. Explain the reference coordinate systems and the UTM zones.
4. Compare absolute and differential positioning. Explain DGPS with a sketch.
5. What is GAGAN? Explain its working and advantages.
6. Explain the types of GPS receivers and an engineering survey with DGPS.
7. What is drone surveying? Give its applications, advantages and limitations.
8. Explain the principle of photogrammetric mapping. What are GSD and overlap?
9. Explain the requirements, the types of drones and the types of sensors.
10. Explain the process of drone surveying step by step with its output maps.
11. Explain remote sensing with its elements. Compare active and passive sensing.
12. What is GIS? Explain the uses of remote sensing and GIS in civil engineering.
:::

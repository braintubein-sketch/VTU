---
code: BEC402
subject: Principles of Communication Systems
scheme: VTU 2022 Scheme
module: 3
title: Frequency Modulation and Receivers
syllabus: Fundamentals of frequency modulation: basic principles of FM, principles of phase modulation, modulation index and sidebands, noise suppression effects of FM, FM versus AM. FM circuits: voltage-controlled oscillators, slope detectors, phase-locked loops. Communication receiver: superheterodyne receiver, frequency conversion: mixing principles, JFET mixer. (Texts: 1. L. E. Frenzel, Principles of Electronic Communication Systems; 2. S. Haykin and M. Moher, Communication Systems)
---

# 3.1 Basic Principles of Frequency Modulation

In **angle modulation** the amplitude of the carrier stays constant and its frequency or phase angle changes with the message.

**Frequency modulation (FM)**

The carrier **frequency** changes in proportion to the **amplitude** of the modulating signal.

- When the message is zero, the carrier is at its **centre (resting) frequency** f_{c}.
- When the message goes positive, the frequency rises; when it goes negative, the frequency falls (or the other way round).
- The largest change from f_{c} is the **frequency deviation** f_{d}. It depends only on the **amplitude** of the message: f_{d} = kV_{m}.
- The number of times per second that the frequency swings up and down (the **deviation rate**) is the message frequency f_{m}.

**v_{FM} = V_{c} sin(2πf_{c}t + m_{f} sin 2πf_{m}t)**, with m_{f} = f_{d}/f_{m}

:::fig The carrier frequency follows the message
type: draw
size: 460 138.4
arrow 90 21 390 21 thin
text 394 18.4 "t" left italic size=7
arrow 90 21 90 129 thin
text 84 126.4 "frequency" right size=7.2
line 90 73 380 73 cons
pline 90.0 73 91.7 75.8 93.4 78.6 95.1 81.4 96.8 84.1 98.4 86.8 100.1 89.3 101.8 91.8 103.5 94.2 105.2 96.4 106.9 98.5 108.6 100.4 110.2 102.1 111.9 103.7 113.6 105.1 115.3 106.3 117.0 107.2 118.7 108 120.4 108.6 122.1 108.9 123.8 109 125.4 108.9 127.1 108.6 128.8 108 130.5 107.2 132.2 106.3 133.9 105.1 135.6 103.7 137.2 102.1 138.9 100.4 140.6 98.5 142.3 96.4 144.0 94.2 145.7 91.8 147.4 89.3 149.1 86.8 150.8 84.1 152.4 81.4 154.1 78.6 155.8 75.8 157.5 73 159.2 70.2 160.9 67.4 162.6 64.6 164.2 61.9 165.9 59.2 167.6 56.7 169.3 54.2 171.0 51.8 172.7 49.6 174.4 47.5 176.1 45.6 177.8 43.9 179.4 42.3 181.1 40.9 182.8 39.7 184.5 38.8 186.2 38 187.9 37.4 189.6 37.1 191.2 37 192.9 37.1 194.6 37.4 196.3 38 198.0 38.8 199.7 39.7 201.4 40.9 203.1 42.3 204.8 43.9 206.4 45.6 208.1 47.5 209.8 49.6 211.5 51.8 213.2 54.2 214.9 56.7 216.6 59.2 218.2 61.9 219.9 64.6 221.6 67.4 223.3 70.2 225.0 73 226.7 75.8 228.4 78.6 230.1 81.4 231.8 84.1 233.4 86.8 235.1 89.3 236.8 91.8 238.5 94.2 240.2 96.4 241.9 98.5 243.6 100.4 245.2 102.1 246.9 103.7 248.6 105.1 250.3 106.3 252.0 107.2 253.7 108 255.4 108.6 257.1 108.9 258.8 109 260.4 108.9 262.1 108.6 263.8 108 265.5 107.2 267.2 106.3 268.9 105.1 270.6 103.7 272.2 102.1 273.9 100.4 275.6 98.5 277.3 96.4 279.0 94.2 280.7 91.8 282.4 89.3 284.1 86.8 285.8 84.1 287.4 81.4 289.1 78.6 290.8 75.8 292.5 73 294.2 70.2 295.9 67.4 297.6 64.6 299.2 61.9 300.9 59.2 302.6 56.7 304.3 54.2 306.0 51.8 307.7 49.6 309.4 47.5 311.1 45.6 312.8 43.9 314.4 42.3 316.1 40.9 317.8 39.7 319.5 38.8 321.2 38 322.9 37.4 324.6 37.1 326.2 37 327.9 37.1 329.6 37.4 331.3 38 333.0 38.8 334.7 39.7 336.4 40.9 338.1 42.3 339.8 43.9 341.4 45.6 343.1 47.5 344.8 49.6 346.5 51.8 348.2 54.2 349.9 56.7 351.6 59.2 353.2 61.9 354.9 64.6 356.6 67.4 358.3 70.2 360.0 73 navy thick
text 84 70.4 "fc" right bold size=7.4
text 84 106.4 "fc + fd" right size=7.2
text 84 34.4 "fc − fd" right size=7.2
line 90 109 380 109 cons
line 90 37 380 37 cons
dim 374 73 374 109 "fd"
dim 412 37 412 109 "swing"
text 124 114.4 "message positive" center size=6.6
text 191 26.4 "message negative" center size=6.6
dim 90 7 225 7 "1/fm"
:::

## 3.1.1 Expression for the FM wave

Let the message be v_{m} = V_{m} cos 2πf_{m}t. The frequency at any instant is

f_{i} = f_{c} + kV_{m} cos 2πf_{m}t = f_{c} + f_{d} cos 2πf_{m}t

Here k is the sensitivity of the modulator in Hz per volt. Frequency is the rate of change of the angle θ divided by 2π. So the angle is found by integration:

θ = 2π ∫ f_{i} dt = 2πf_{c}t + (f_{d}/f_{m}) sin 2πf_{m}t

**v_{FM} = V_{c} sin(2πf_{c}t + m_{f} sin 2πf_{m}t)**, with **m_{f} = f_{d}/f_{m}**

The amplitude V_{c} does not change, so the power of an FM wave is the same with and without modulation.

# 3.2 Principles of Phase Modulation

The **phase shift** of the carrier changes in proportion to the amplitude of the message:

**v_{PM} = V_{c} sin(2πf_{c}t + kV_{m} sin 2πf_{m}t)**

A changing phase shift also changes the frequency. The frequency deviation is greatest where the message is changing fastest, that is, at its zero crossings. When the message is steady, there is no frequency deviation in PM.

:::fig Modulating signal, FM wave and PM wave
type: draw
size: 460 148
arrow 110 126 400 126 thin
text 405 123.4 "t" left italic size=7
pline 110.0 126 112.2 127.7 114.5 129.3 116.8 130.9 119.0 132.5 121.2 134 123.5 135.4 125.8 136.7 128.0 137.9 130.2 138.9 132.5 139.9 134.8 140.6 137.0 141.2 139.2 141.7 141.5 141.9 143.8 142 146.0 141.9 148.2 141.7 150.5 141.2 152.8 140.6 155.0 139.9 157.2 138.9 159.5 137.9 161.8 136.7 164.0 135.4 166.2 134 168.5 132.5 170.8 130.9 173.0 129.3 175.2 127.7 177.5 126 179.8 124.3 182.0 122.7 184.2 121.1 186.5 119.5 188.8 118 191.0 116.6 193.2 115.3 195.5 114.1 197.8 113.1 200.0 112.1 202.2 111.4 204.5 110.8 206.8 110.3 209.0 110.1 211.2 110 213.5 110.1 215.8 110.3 218.0 110.8 220.2 111.4 222.5 112.1 224.8 113.1 227.0 114.1 229.2 115.3 231.5 116.6 233.8 118 236.0 119.5 238.2 121.1 240.5 122.7 242.8 124.3 245.0 126 247.2 127.7 249.5 129.3 251.8 130.9 254.0 132.5 256.2 134 258.5 135.4 260.8 136.7 263.0 137.9 265.2 138.9 267.5 139.9 269.8 140.6 272.0 141.2 274.2 141.7 276.5 141.9 278.8 142 281.0 141.9 283.2 141.7 285.5 141.2 287.8 140.6 290.0 139.9 292.2 138.9 294.5 137.9 296.8 136.7 299.0 135.4 301.2 134 303.5 132.5 305.8 130.9 308.0 129.3 310.2 127.7 312.5 126 314.8 124.3 317.0 122.7 319.2 121.1 321.5 119.5 323.8 118 326.0 116.6 328.2 115.3 330.5 114.1 332.8 113.1 335.0 112.1 337.2 111.4 339.5 110.8 341.8 110.3 344.0 110.1 346.2 110 348.5 110.1 350.8 110.3 353.0 110.8 355.2 111.4 357.5 112.1 359.8 113.1 362.0 114.1 364.2 115.3 366.5 116.6 368.8 118 371.0 119.5 373.2 121.1 375.5 122.7 377.8 124.3 380.0 126 red thick
text 100 123.4 "modulating signal" right size=7.2
arrow 110 76 400 76 thin
text 405 73.4 "t" left italic size=7
pline 110.0 90.1 110.5 91.3 111.0 91.9 111.6 92 112.1 91.5 112.6 90.4 113.1 88.7 113.6 86.5 114.2 83.8 114.7 80.8 115.2 77.5 115.7 74.1 116.2 70.8 116.8 67.6 117.3 64.8 117.8 62.6 118.3 60.9 118.8 60.1 119.3 60.1 119.9 61 120.4 62.7 120.9 65.2 121.4 68.4 121.9 72.1 122.5 76 123.0 80 123.5 83.7 124.0 87 124.5 89.6 125.1 91.3 125.6 92 126.1 91.5 126.6 90 127.1 87.4 127.7 84 128.2 79.9 128.7 75.5 129.2 71.1 129.7 67.1 130.2 63.8 130.8 61.4 131.3 60.1 131.8 60.2 132.3 61.6 132.8 64.1 133.4 67.7 133.9 72 134.4 76.7 134.9 81.3 135.4 85.5 136.0 88.9 136.5 91.1 137.0 92 137.5 91.4 138.0 89.5 138.6 86.3 139.1 82.2 139.6 77.5 140.1 72.6 140.6 68.1 141.2 64.3 141.7 61.5 142.2 60.1 142.7 60.2 143.2 61.8 143.8 64.7 144.3 68.6 144.8 73.3 145.3 78.2 145.8 82.8 146.3 86.9 146.9 89.9 147.4 91.6 147.9 91.9 148.4 90.8 148.9 88.2 149.5 84.6 150.0 80.2 150.5 75.4 151.0 70.7 151.5 66.5 152.1 63.1 152.6 60.9 153.1 60 153.6 60.5 154.1 62.3 154.7 65.3 155.2 69.1 155.7 73.5 156.2 78.1 156.7 82.5 157.2 86.3 157.8 89.3 158.3 91.2 158.8 92 159.3 91.5 159.8 89.9 160.4 87.2 160.9 83.8 161.4 79.8 161.9 75.6 162.4 71.4 163.0 67.6 163.5 64.4 164.0 62 164.5 60.5 165.0 60 165.6 60.5 166.1 61.9 166.6 64.2 167.1 67.1 167.6 70.5 168.2 74.1 168.7 77.8 169.2 81.4 169.7 84.7 170.2 87.4 170.8 89.6 171.3 91.1 171.8 91.9 172.3 91.9 172.8 91.3 173.3 90 173.9 88.1 174.4 85.7 174.9 83.1 175.4 80.1 175.9 77.1 176.5 74.1 177.0 71.2 177.5 68.5 178.0 66.1 178.5 64 179.1 62.4 179.6 61.2 180.1 60.4 180.6 60 181.1 60.1 181.7 60.6 182.2 61.4 182.7 62.6 183.2 64.1 183.7 65.7 184.2 67.6 184.8 69.6 185.3 71.7 185.8 73.8 186.3 75.9 186.8 78 187.4 80 187.9 81.9 188.4 83.6 188.9 85.2 189.4 86.7 190.0 88 190.5 89.1 191.0 90 191.5 90.7 192.0 91.3 192.6 91.7 193.1 91.9 193.6 92 194.1 91.9 194.6 91.7 195.2 91.4 195.7 90.9 196.2 90.4 196.7 89.7 197.2 89 197.8 88.2 198.3 87.4 198.8 86.5 199.3 85.5 199.8 84.6 200.3 83.6 200.9 82.6 201.4 81.5 201.9 80.5 202.4 79.5 202.9 78.4 203.5 77.4 204.0 76.4 204.5 75.4 205.0 74.4 205.5 73.5 206.1 72.5 206.6 71.6 207.1 70.7 207.6 69.9 208.1 69.1 208.7 68.2 209.2 67.5 209.7 66.7 210.2 66 210.7 65.3 211.2 64.7 211.8 64.1 212.3 63.5 212.8 63 213.3 62.5 213.8 62 214.4 61.6 214.9 61.2 215.4 60.9 215.9 60.6 216.4 60.4 217.0 60.2 217.5 60.1 218.0 60 218.5 60 219.0 60.1 219.6 60.2 220.1 60.4 220.6 60.6 221.1 61 221.6 61.4 222.2 61.9 222.7 62.5 223.2 63.2 223.7 63.9 224.2 64.8 224.8 65.7 225.3 66.7 225.8 67.8 226.3 69 226.8 70.3 227.3 71.6 227.9 73 228.4 74.5 228.9 76 229.4 77.5 229.9 79.1 230.5 80.7 231.0 82.2 231.5 83.7 232.0 85.2 232.5 86.6 233.1 87.9 233.6 89.1 234.1 90.1 234.6 90.9 235.1 91.5 235.7 91.9 236.2 92 236.7 91.8 237.2 91.4 237.7 90.7 238.2 89.6 238.8 88.3 239.3 86.6 239.8 84.7 240.3 82.6 240.8 80.3 241.4 77.8 241.9 75.2 242.4 72.6 242.9 70 243.4 67.6 244.0 65.4 244.5 63.4 245.0 61.9 245.5 60.7 246.0 60.1 246.6 60 247.1 60.5 247.6 61.6 248.1 63.3 248.6 65.5 249.2 68.2 249.7 71.2 250.2 74.5 250.7 77.9 251.2 81.2 251.8 84.4 252.3 87.2 252.8 89.4 253.3 91.1 253.8 91.9 254.3 91.9 254.9 91 255.4 89.3 255.9 86.8 256.4 83.6 256.9 79.9 257.5 76 258.0 72 258.5 68.3 259.0 65 259.5 62.4 260.1 60.7 260.6 60 261.1 60.5 261.6 62 262.1 64.6 262.7 68 263.2 72.1 263.7 76.5 264.2 80.9 264.7 84.9 265.2 88.2 265.8 90.6 266.3 91.9 266.8 91.8 267.3 90.4 267.8 87.9 268.4 84.3 268.9 80 269.4 75.3 269.9 70.7 270.4 66.5 271.0 63.1 271.5 60.9 272.0 60 272.5 60.6 273.0 62.5 273.6 65.7 274.1 69.8 274.6 74.5 275.1 79.4 275.6 83.9 276.2 87.7 276.7 90.5 277.2 91.9 277.7 91.8 278.2 90.2 278.8 87.3 279.3 83.4 279.8 78.7 280.3 73.8 280.8 69.2 281.3 65.1 281.9 62.1 282.4 60.4 282.9 60.1 283.4 61.2 283.9 63.8 284.5 67.4 285.0 71.8 285.5 76.6 286.0 81.3 286.5 85.5 287.1 88.9 287.6 91.1 288.1 92 288.6 91.5 289.1 89.7 289.7 86.7 290.2 82.9 290.7 78.5 291.2 73.9 291.7 69.5 292.2 65.7 292.8 62.7 293.3 60.8 293.8 60 294.3 60.5 294.8 62.1 295.4 64.8 295.9 68.2 296.4 72.2 296.9 76.4 297.4 80.6 298.0 84.4 298.5 87.6 299.0 90 299.5 91.5 300.0 92 300.6 91.5 301.1 90.1 301.6 87.8 302.1 84.9 302.6 81.5 303.2 77.9 303.7 74.2 304.2 70.6 304.7 67.3 305.2 64.6 305.8 62.4 306.3 60.9 306.8 60.1 307.3 60.1 307.8 60.7 308.3 62 308.9 63.9 309.4 66.3 309.9 68.9 310.4 71.9 310.9 74.9 311.5 77.9 312.0 80.8 312.5 83.5 313.0 85.9 313.5 88 314.1 89.6 314.6 90.8 315.1 91.6 315.6 92 316.1 91.9 316.7 91.4 317.2 90.6 317.7 89.4 318.2 87.9 318.7 86.3 319.2 84.4 319.8 82.4 320.3 80.3 320.8 78.2 321.3 76.1 321.8 74 322.4 72 322.9 70.1 323.4 68.4 323.9 66.8 324.4 65.3 325.0 64 325.5 62.9 326.0 62 326.5 61.3 327.0 60.7 327.6 60.3 328.1 60.1 328.6 60 329.1 60.1 329.6 60.3 330.2 60.6 330.7 61.1 331.2 61.6 331.7 62.3 332.2 63 332.8 63.8 333.3 64.6 333.8 65.5 334.3 66.5 334.8 67.4 335.3 68.4 335.9 69.4 336.4 70.5 336.9 71.5 337.4 72.5 337.9 73.6 338.5 74.6 339.0 75.6 339.5 76.6 340.0 77.6 340.5 78.5 341.1 79.5 341.6 80.4 342.1 81.3 342.6 82.1 343.1 82.9 343.7 83.8 344.2 84.5 344.7 85.3 345.2 86 345.7 86.7 346.2 87.3 346.8 87.9 347.3 88.5 347.8 89 348.3 89.5 348.8 90 349.4 90.4 349.9 90.8 350.4 91.1 350.9 91.4 351.4 91.6 352.0 91.8 352.5 91.9 353.0 92 353.5 92 354.0 91.9 354.6 91.8 355.1 91.6 355.6 91.4 356.1 91 356.6 90.6 357.2 90.1 357.7 89.5 358.2 88.8 358.7 88.1 359.2 87.2 359.8 86.3 360.3 85.3 360.8 84.2 361.3 83 361.8 81.7 362.3 80.4 362.9 79 363.4 77.5 363.9 76 364.4 74.5 364.9 72.9 365.5 71.3 366.0 69.8 366.5 68.3 367.0 66.8 367.5 65.4 368.1 64.1 368.6 62.9 369.1 61.9 369.6 61.1 370.1 60.5 370.7 60.1 371.2 60 371.7 60.2 372.2 60.6 372.7 61.3 373.2 62.4 373.8 63.7 374.3 65.4 374.8 67.3 375.3 69.4 375.8 71.7 376.4 74.2 376.9 76.8 377.4 79.4 377.9 82 378.4 84.4 379.0 86.6 379.5 88.6 380.0 90.1 navy
text 100 73.4 "FM" right bold size=7.6
arrow 110 23 400 23 thin
text 405 20.4 "t" left italic size=7
pline 110.0 23 110.5 27.8 111.0 32.2 111.6 35.7 112.1 38.1 112.6 39 113.1 38.4 113.6 36.4 114.2 33.2 114.7 29.1 115.2 24.4 115.7 19.5 116.2 15 116.8 11.3 117.3 8.6 117.8 7.2 118.3 7.2 118.8 8.6 119.3 11.2 119.9 14.8 120.4 19.2 120.9 23.8 121.4 28.3 121.9 32.4 122.5 35.7 123.0 37.9 123.5 38.9 124.0 38.7 124.5 37.2 125.1 34.6 125.6 31.2 126.1 27.2 126.6 22.9 127.1 18.6 127.7 14.7 128.2 11.4 128.7 8.9 129.2 7.4 129.7 7 130.2 7.6 130.8 9.2 131.3 11.7 131.8 14.8 132.3 18.4 132.8 22.2 133.4 26.1 133.9 29.7 134.4 32.9 134.9 35.5 135.4 37.5 136.0 38.6 136.5 39 137.0 38.6 137.5 37.4 138.0 35.6 138.6 33.2 139.1 30.4 139.6 27.3 140.1 24.1 140.6 20.9 141.2 17.8 141.7 15 142.2 12.5 142.7 10.4 143.2 8.8 143.8 7.7 144.3 7.1 144.8 7 145.3 7.4 145.8 8.3 146.3 9.5 146.9 11.1 147.4 13 147.9 15.1 148.4 17.4 148.9 19.7 149.5 22.1 150.0 24.4 150.5 26.7 151.0 28.8 151.5 30.8 152.1 32.7 152.6 34.3 153.1 35.6 153.6 36.8 154.1 37.7 154.7 38.3 155.2 38.8 155.7 39 156.2 39 156.7 38.8 157.2 38.4 157.8 37.8 158.3 37.1 158.8 36.3 159.3 35.3 159.8 34.3 160.4 33.2 160.9 32 161.4 30.8 161.9 29.5 162.4 28.2 163.0 26.9 163.5 25.6 164.0 24.4 164.5 23.1 165.0 21.9 165.6 20.7 166.1 19.5 166.6 18.4 167.1 17.3 167.6 16.3 168.2 15.3 168.7 14.4 169.2 13.6 169.7 12.7 170.2 12 170.8 11.3 171.3 10.6 171.8 10 172.3 9.5 172.8 9 173.3 8.6 173.9 8.2 174.4 7.9 174.9 7.6 175.4 7.4 175.9 7.2 176.5 7.1 177.0 7 177.5 7 178.0 7 178.5 7.1 179.1 7.2 179.6 7.4 180.1 7.6 180.6 7.9 181.1 8.2 181.7 8.6 182.2 9 182.7 9.5 183.2 10 183.7 10.6 184.2 11.3 184.8 12 185.3 12.7 185.8 13.6 186.3 14.4 186.8 15.3 187.4 16.3 187.9 17.3 188.4 18.4 188.9 19.5 189.4 20.7 190.0 21.9 190.5 23.1 191.0 24.4 191.5 25.6 192.0 26.9 192.6 28.2 193.1 29.5 193.6 30.8 194.1 32 194.6 33.2 195.2 34.3 195.7 35.3 196.2 36.3 196.7 37.1 197.2 37.8 197.8 38.4 198.3 38.8 198.8 39 199.3 39 199.8 38.8 200.3 38.3 200.9 37.7 201.4 36.8 201.9 35.6 202.4 34.3 202.9 32.7 203.5 30.8 204.0 28.8 204.5 26.7 205.0 24.4 205.5 22.1 206.1 19.7 206.6 17.4 207.1 15.1 207.6 13 208.1 11.1 208.7 9.5 209.2 8.3 209.7 7.4 210.2 7 210.7 7.1 211.2 7.7 211.8 8.8 212.3 10.4 212.8 12.5 213.3 15 213.8 17.8 214.4 20.9 214.9 24.1 215.4 27.3 215.9 30.4 216.4 33.2 217.0 35.6 217.5 37.4 218.0 38.6 218.5 39 219.0 38.6 219.6 37.5 220.1 35.5 220.6 32.9 221.1 29.7 221.6 26.1 222.2 22.2 222.7 18.4 223.2 14.8 223.7 11.7 224.2 9.2 224.8 7.6 225.3 7 225.8 7.4 226.3 8.9 226.8 11.4 227.3 14.7 227.9 18.6 228.4 22.9 228.9 27.2 229.4 31.2 229.9 34.6 230.5 37.2 231.0 38.7 231.5 38.9 232.0 37.9 232.5 35.7 233.1 32.4 233.6 28.3 234.1 23.8 234.6 19.2 235.1 14.8 235.7 11.2 236.2 8.6 236.7 7.2 237.2 7.2 237.7 8.6 238.2 11.3 238.8 15 239.3 19.5 239.8 24.4 240.3 29.1 240.8 33.2 241.4 36.4 241.9 38.4 242.4 39 242.9 38.1 243.4 35.7 244.0 32.2 244.5 27.8 245.0 23 245.5 18.2 246.0 13.8 246.6 10.3 247.1 7.9 247.6 7 248.1 7.6 248.6 9.6 249.2 12.8 249.7 16.9 250.2 21.6 250.7 26.5 251.2 31 251.8 34.7 252.3 37.4 252.8 38.8 253.3 38.8 253.8 37.4 254.3 34.8 254.9 31.2 255.4 26.8 255.9 22.2 256.4 17.7 256.9 13.6 257.5 10.3 258.0 8.1 258.5 7.1 259.0 7.3 259.5 8.8 260.1 11.4 260.6 14.8 261.1 18.8 261.6 23.1 262.1 27.4 262.7 31.3 263.2 34.6 263.7 37.1 264.2 38.6 264.7 39 265.2 38.4 265.8 36.8 266.3 34.3 266.8 31.2 267.3 27.6 267.8 23.8 268.4 19.9 268.9 16.3 269.4 13.1 269.9 10.5 270.4 8.5 271.0 7.4 271.5 7 272.0 7.4 272.5 8.6 273.0 10.4 273.6 12.8 274.1 15.6 274.6 18.7 275.1 21.9 275.6 25.1 276.2 28.2 276.7 31 277.2 33.5 277.7 35.6 278.2 37.2 278.8 38.3 279.3 38.9 279.8 39 280.3 38.6 280.8 37.7 281.3 36.5 281.9 34.9 282.4 33 282.9 30.9 283.4 28.6 283.9 26.3 284.5 23.9 285.0 21.6 285.5 19.3 286.0 17.2 286.5 15.2 287.1 13.3 287.6 11.7 288.1 10.4 288.6 9.2 289.1 8.3 289.7 7.7 290.2 7.2 290.7 7 291.2 7 291.7 7.2 292.2 7.6 292.8 8.2 293.3 8.9 293.8 9.7 294.3 10.7 294.8 11.7 295.4 12.8 295.9 14 296.4 15.2 296.9 16.5 297.4 17.8 298.0 19.1 298.5 20.4 299.0 21.6 299.5 22.9 300.0 24.1 300.6 25.3 301.1 26.5 301.6 27.6 302.1 28.7 302.6 29.7 303.2 30.7 303.7 31.6 304.2 32.4 304.7 33.3 305.2 34 305.8 34.7 306.3 35.4 306.8 36 307.3 36.5 307.8 37 308.3 37.4 308.9 37.8 309.4 38.1 309.9 38.4 310.4 38.6 310.9 38.8 311.5 38.9 312.0 39 312.5 39 313.0 39 313.5 38.9 314.1 38.8 314.6 38.6 315.1 38.4 315.6 38.1 316.1 37.8 316.7 37.4 317.2 37 317.7 36.5 318.2 36 318.7 35.4 319.2 34.7 319.8 34 320.3 33.3 320.8 32.4 321.3 31.6 321.8 30.7 322.4 29.7 322.9 28.7 323.4 27.6 323.9 26.5 324.4 25.3 325.0 24.1 325.5 22.9 326.0 21.6 326.5 20.4 327.0 19.1 327.6 17.8 328.1 16.5 328.6 15.2 329.1 14 329.6 12.8 330.2 11.7 330.7 10.7 331.2 9.7 331.7 8.9 332.2 8.2 332.8 7.6 333.3 7.2 333.8 7 334.3 7 334.8 7.2 335.3 7.7 335.9 8.3 336.4 9.2 336.9 10.4 337.4 11.7 337.9 13.3 338.5 15.2 339.0 17.2 339.5 19.3 340.0 21.6 340.5 23.9 341.1 26.3 341.6 28.6 342.1 30.9 342.6 33 343.1 34.9 343.7 36.5 344.2 37.7 344.7 38.6 345.2 39 345.7 38.9 346.2 38.3 346.8 37.2 347.3 35.6 347.8 33.5 348.3 31 348.8 28.2 349.4 25.1 349.9 21.9 350.4 18.7 350.9 15.6 351.4 12.8 352.0 10.4 352.5 8.6 353.0 7.4 353.5 7 354.0 7.4 354.6 8.5 355.1 10.5 355.6 13.1 356.1 16.3 356.6 19.9 357.2 23.8 357.7 27.6 358.2 31.2 358.7 34.3 359.2 36.8 359.8 38.4 360.3 39 360.8 38.6 361.3 37.1 361.8 34.6 362.3 31.3 362.9 27.4 363.4 23.1 363.9 18.8 364.4 14.8 364.9 11.4 365.5 8.8 366.0 7.3 366.5 7.1 367.0 8.1 367.5 10.3 368.1 13.6 368.6 17.7 369.1 22.2 369.6 26.8 370.1 31.2 370.7 34.8 371.2 37.4 371.7 38.8 372.2 38.8 372.7 37.4 373.2 34.7 373.8 31 374.3 26.5 374.8 21.6 375.3 16.9 375.8 12.8 376.4 9.6 376.9 7.6 377.4 7 377.9 7.9 378.4 10.3 379.0 13.8 379.5 18.2 380.0 23 navy
text 100 20.4 "PM" right bold size=7.6
text 144 95.4 "highest frequency" center size=6.6
text 211 95.4 "lowest" center size=6.6
text 178 42.4 "lowest" center size=6.6
text 245 42.4 "highest frequency" center size=6.6
:::

**FM from a phase modulator (indirect FM)**

In PM the frequency deviation is proportional to both the amplitude **and** the frequency of the message: f_{d} = kV_{m}f_{m}. To get true FM, the message is first passed through a **low-pass network whose output falls as 1/f_{m}** (an integrator). The two effects cancel and the deviation depends only on the amplitude. The carrier can then come from a stable crystal oscillator.

| Point | FM | PM |
|---|---|---|
| Quantity changed by the message | Frequency | Phase |
| Deviation depends on | Amplitude of the message | Amplitude and frequency of the message |
| Greatest deviation occurs at | Peaks of the message | Zero crossings of the message |
| Modulation index | f_{d}/f_{m}, falls as f_{m} rises | kV_{m}, does not depend on f_{m} |
| Circuit | Changes the oscillator frequency | Phase shifter after a crystal oscillator |

### Example 1: Deviation of an FM transmitter

**Question.** An FM transmitter at 96.3 MHz has a sensitivity of 25 kHz/V. The message is a 4 kHz tone of 2 V peak. Find the deviation, the limits of the frequency, the carrier swing and the modulation index.

**Solution.**

f_{d} = 25 × 2 = **50 kHz**

The frequency moves between 96.3 + 0.05 = 96.35 MHz and 96.3 − 0.05 = 96.25 MHz.

Carrier swing = 2f_{d} = **100 kHz**

m_{f} = f_{d}/f_{m} = 50/4 = **12.5**

:::note Example 2 (FM and PM when the message frequency changes)
**Question.** A 1 kHz tone gives a deviation of 5 kHz and an index of 5 in an FM modulator and also in a PM modulator. The tone frequency is changed to 2 kHz with the same amplitude. Find the new deviation and index in both.

**Solution.** FM: the deviation depends only on the amplitude, so it stays **5 kHz**. The index is 5/2 = **2.5**.

PM: the index depends only on the amplitude, so it stays **5**. The deviation is 5 × 2 = **10 kHz**.

This is the test that tells FM and PM apart. With a single fixed tone the two waves look the same.
:::

# 3.3 Modulation Index and Sidebands

**m_{f} = f_{d}/f_{m}**

When f_{d} and f_{m} are the greatest values allowed in a system, the ratio is called the **deviation ratio**. In FM broadcasting f_{d} = 75 kHz and f_{m} = 15 kHz, so the deviation ratio is 5.

**Percentage of modulation** in FM = (actual deviation/maximum allowed deviation) × 100.

**Sidebands**

In AM one tone gives one pair of sidebands. In FM one tone gives, in theory, an **infinite number of pairs** at f_{c} ± f_{m}, f_{c} ± 2f_{m}, f_{c} ± 3f_{m} and so on. Expanding the FM equation with Bessel functions:

v_{FM} = V_{c}{J_{0} sin ω_{c}t + J_{1}[sin(ω_{c} + ω_{m})t − sin(ω_{c} − ω_{m})t] + J_{2}[sin(ω_{c} + 2ω_{m})t + sin(ω_{c} − 2ω_{m})t] + J_{3}[sin(ω_{c} + 3ω_{m})t − sin(ω_{c} − 3ω_{m})t] + …}

J_{0} is the amplitude of the carrier and J_{1}, J_{2}, … those of the sideband pairs, for an unmodulated carrier of 1. They depend only on m_{f}.

| m_{f} | J_{0} | J_{1} | J_{2} | J_{3} | J_{4} | J_{5} | J_{6} | J_{7} | J_{8} |
|---|---|---|---|---|---|---|---|---|---|
| 0 | 1.00 | – | – | – | – | – | – | – | – |
| 0.25 | 0.98 | 0.12 | – | – | – | – | – | – | – |
| 0.5 | 0.94 | 0.24 | 0.03 | – | – | – | – | – | – |
| 1.0 | 0.77 | 0.44 | 0.11 | 0.02 | – | – | – | – | – |
| 2.0 | 0.22 | 0.58 | 0.35 | 0.13 | 0.03 | – | – | – | – |
| 3.0 | −0.26 | 0.34 | 0.49 | 0.31 | 0.13 | 0.04 | 0.01 | – | – |
| 4.0 | −0.40 | −0.07 | 0.36 | 0.43 | 0.28 | 0.13 | 0.05 | 0.02 | – |
| 5.0 | −0.18 | −0.33 | 0.05 | 0.36 | 0.39 | 0.26 | 0.13 | 0.05 | 0.02 |

Sidebands smaller than about 1% are left out. The others are the **significant sidebands**.

- As m_{f} rises, the number of significant sidebands and the bandwidth increase.
- The total power stays constant, because the amplitude of the wave is constant. The power only moves between the carrier and the sidebands.
- At m_{f} = 2.4, 5.5, … the carrier is zero (J_{0} = 0).
- In **narrowband FM** the index is small (less than about π/2) and the bandwidth is close to that of AM.

**Bandwidth**

- **From the Bessel table: BW = 2f_{m}N**, where N is the number of significant sideband pairs.
- **Carson's rule: BW = 2(f_{d(max)} + f_{m(max)})**. It counts only the sidebands that hold about 98% of the power, so it gives a smaller value.

### Example 3: Bandwidth by two methods

**Question.** Find the bandwidth from the Bessel table and by Carson's rule if the deviation is 15 kHz and f_{m} is 5 kHz. Draw the spectrum.

**Solution.**

m_{f} = 15/5 = 3. From the table N = 6 (J_{1} to J_{6}).

Bessel table: BW = 2 × 5 × 6 = **60 kHz**

Carson's rule: BW = 2(15 + 5) = **40 kHz**

:::fig Spectrum of the FM wave for mf = 3 (amplitudes without sign)
type: draw
size: 460 116.9
arrow 40 49 420 49 thin
text 424 46.4 "f" left italic size=7
arrow 100 49 100 53.7 navy thick
text 100 56.1 "0.04" center size=7.2
arrow 126 49 126 63.5 navy thick
text 126 65.9 "0.13" center size=7.2
arrow 152 49 152 83 navy thick
text 152 85.4 "0.31" center size=7.2
arrow 178 49 178 102.5 navy thick
text 178 104.9 "0.49" center size=7.2
arrow 204 49 204 86.3 navy thick
text 204 88.7 "0.34" center size=7.2
arrow 230 49 230 77.6 red thick
text 230 80 "0.26" center size=7.2
arrow 256 49 256 86.3 navy thick
text 256 88.7 "0.34" center size=7.2
arrow 282 49 282 102.5 navy thick
text 282 104.9 "0.49" center size=7.2
arrow 308 49 308 83 navy thick
text 308 85.4 "0.31" center size=7.2
arrow 334 49 334 63.5 navy thick
text 334 65.9 "0.13" center size=7.2
arrow 360 49 360 53.7 navy thick
text 360 56.1 "0.04" center size=7.2
line 74 49 74 51 navy thick
text 74 56.4 "0.01" center size=7.2
line 386 49 386 51 navy thick
text 386 56.4 "0.01" center size=7.2
text 230 37.4 "fc" center size=7.2
text 74 37.4 "−30" center size=6.6
text 100 37.4 "−25" center size=6.6
text 126 37.4 "−20" center size=6.6
text 152 37.4 "−15" center size=6.6
text 178 37.4 "−10" center size=6.6
text 204 37.4 "−5" center size=6.6
text 256 37.4 "+5" center size=6.6
text 282 37.4 "+10" center size=6.6
text 308 37.4 "+15" center size=6.6
text 334 37.4 "+20" center size=6.6
text 360 37.4 "+25" center size=6.6
text 386 37.4 "+30" center size=6.6
text 400 37.4 "kHz" left size=6.6
dim 126 25 334 25 "Carson 40 kHz"
dim 74 7 386 7 "Bessel table 60 kHz"
:::

:::note Example 4 (FM broadcasting)
**Question.** In FM broadcasting the greatest deviation is 75 kHz and the highest audio frequency is 15 kHz. Find the deviation ratio and the bandwidth by both methods. A programme gives a deviation of 45 kHz. Find the percentage of modulation.

**Solution.** Deviation ratio = 75/15 = **5**. From the table there are 8 pairs of significant sidebands.

Bessel table: BW = 2 × 15 × 8 = **240 kHz**

Carson's rule: BW = 2(75 + 15) = **180 kHz**

Percentage of modulation = 45/75 = **60%**

The channels are 200 kHz apart. Carson's rule is the one used in practice, because the outer sidebands are very weak.
:::

:::note Example 5 (Power in the carrier and the sidebands)
**Question.** A 500 W FM transmitter works with m_{f} = 2. Find the power in the carrier and in the first and second pairs of sidebands. Use J_{0} = 0.224, J_{1} = 0.577 and J_{2} = 0.353.

**Solution.** The power in a component is the total power × J².

Carrier: 500 × 0.224² = **25.1 W**

First pair: 2 × 500 × 0.577² = **333 W**

Second pair: 2 × 500 × 0.353² = **125 W**

Together these are 483 W out of 500 W. The remaining 17 W are in the higher pairs. Only 5% of the power is left in the carrier; in AM it is at least 66.7%.
:::

| Point | Narrowband FM | Wideband FM |
|---|---|---|
| Modulation index | Small, less than about 1 | Greater than 1 |
| Significant sidebands | One pair | Many pairs |
| Bandwidth | About 2f_{m} | 2(f_{d} + f_{m}) or more |
| Maximum deviation | About 5 kHz | 75 kHz |
| Use | Two-way mobile radio | Broadcasting of music |

# 3.4 Noise Suppression Effects of FM

**Limiting**

Noise is mainly made of short voltage spikes that add to the signal and change its **amplitude**. In FM the information is in the frequency, not in the amplitude. So the receiver passes the signal through **limiter** stages that clip it to a constant amplitude. The spikes are removed and the message is not disturbed.

**Noise that remains**

Noise also shifts the **phase** of the carrier a little, and this gives a small unwanted frequency deviation. The greatest phase shift is

φ = sin⁻¹(N/S) radians, and the deviation it causes is **δ = φf_{m}**

The output ratio is S/N = (maximum deviation of the signal)/δ. The greater the allowed deviation, the better the noise performance.

### Example 6: Improvement of S/N by FM

**Question.** The input S/N of an FM receiver is 4, f_{m} is 3 kHz and the maximum deviation is 15 kHz. Find the output S/N.

**Solution.**

φ = sin⁻¹(1/4) = 14.48° = 0.2527 rad

δ = 0.2527 × 3000 = 758 Hz

S/N at the output = 15 000/758 = **19.8**. The ratio has improved from 4 to 19.8, about 5 times.

:::note Example 7 (Effect of the message frequency on noise)
**Question.** An FM broadcast receiver has an input S/N of 3 and the maximum deviation is 75 kHz. Find the output S/N for message frequencies of 5 kHz and 15 kHz.

**Solution.** φ = sin⁻¹(1/3) = 19.47° = 0.3398 rad

At 5 kHz: δ = 0.3398 × 5000 = 1699 Hz, and S/N = 75 000/1699 = **44.1**

At 15 kHz: δ = 0.3398 × 15 000 = 5098 Hz, and S/N = 75 000/5098 = **14.7**

The high notes are three times more noisy. This is the reason for pre-emphasis.
:::

**Capture effect**

If two FM signals of the same frequency reach the receiver, the stronger one **captures** the limiter and the weaker one is suppressed. It happens when one signal is only slightly stronger (a ratio of about 1 dB or more). In AM both stations would be heard together.

**Pre-emphasis and de-emphasis**

The noise deviation δ rises with f_{m}, and high audio frequencies are weak in speech and music. So the high notes suffer most from noise.

:::fig Pre-emphasis and de-emphasis circuits and their response
type: draw
size: 460 129
circle 20 85.6 2 fill=white
line 22 85.6 36 85.6 navy
pline 36 85.6 50 85.6
pline 72 85.6 86 85.6
poly 50 81.6 72 81.6 72 89.6 50 89.6 thin fill=cream
line 36 85.6 36 107.6 navy
pline 36 107.6 59 107.6
pline 63 107.6 86 107.6
pline 59 99.6 59 115.6 thick
pline 63 99.6 63 115.6 thick
text 61 117 "C" center size=7.2
line 86 107.6 86 85.6 navy
text 61 71 "R" center size=7.2
dot 36 85.6
dot 86 85.6
line 86 85.6 116 85.6 navy
pline 100 85.6 100 66.6
pline 100 44.6 100 25.6
poly 96 66.6 96 44.6 104 44.6 104 66.6 thin fill=cream
text 92 53 "R2" right size=7.2
circle 118 85.6 2 fill=white
line 22 25.6 116 25.6 navy
circle 20 25.6 2 fill=white
circle 118 25.6 2 fill=white
dot 100 85.6
dot 100 25.6
text 68 7 "pre-emphasis" center bold size=7.4
circle 160 85.6 2 fill=white
pline 162 85.6 183 85.6
pline 205 85.6 226 85.6
poly 183 81.6 205 81.6 205 89.6 183 89.6 thin fill=cream
text 194 93 "R" center size=7.2
pline 226 85.6 226 57.6
pline 226 53.6 226 25.6
pline 218 57.6 234 57.6 thick
pline 218 53.6 234 53.6 thick
text 239 53 "C" left size=7.2
line 226 85.6 250 85.6 navy
circle 252 85.6 2 fill=white
line 162 25.6 250 25.6 navy
circle 160 25.6 2 fill=white
circle 252 25.6 2 fill=white
dot 226 85.6
dot 226 25.6
text 206 7 "de-emphasis" center bold size=7.4
arrow 300 25.6 438 25.6 navy
arrow 300 25.6 300 113.6 navy
pline 300.0 65.6 352.0 65.6 421.3 99.4 navy thick
pline 300.0 65.6 352.0 65.6 421.3 31.8 red thick
pline 300.0 65.6 430.0 65.6 hidden
text 383 91.1 "pre" right size=7
text 383 35.9 "de" right size=7
text 430 69 "overall" right size=7
text 352 14 "2122 Hz" center size=7
text 436 15.6 "f" right size=7.4
text 305 108.6 "gain" left size=7.4
line 352 23.6 352 65.6 hidden
:::

- **Pre-emphasis:** a high-pass network in the transmitter boosts the frequencies above f_{co} = 1/(2πRC) before modulation. With the standard time constant of 75 μs, f_{co} = **2122 Hz**. The boost is 6 dB per octave.
- **De-emphasis:** a low-pass network of the same time constant in the receiver brings the high frequencies back to normal. It also cuts down the high-frequency noise added on the way.
- The overall response is flat, and the S/N ratio at high frequencies is improved.

:::note Example 8 (Pre-emphasis network)
**Question.** A pre-emphasis network has a time constant of 75 μs and R = 10 kΩ. Find C. By how many decibels is a 10 kHz tone raised compared with a very low frequency?

**Solution.** C = 75 × 10^{−6}/10⁴ = **7.5 nF**

Gain = √[1 + (f/f_{co})²] = √[1 + (10 000/2122)²] = 4.82

In decibels: 20 log_{10} 4.82 = **13.7 dB**
:::

# 3.5 Frequency Modulation versus Amplitude Modulation

| Point | FM | AM |
|---|---|---|
| Amplitude of the wave | Constant | Changes with the message |
| Noise immunity | Very good, because of limiters | Poor |
| Interference | Capture effect rejects the weaker station | Both stations are heard |
| Transmitter efficiency | High: class C amplifiers at all stages | Low-level AM needs linear amplifiers |
| Power in the carrier | Can be turned into sideband power | At least two-thirds wasted in the carrier |
| Bandwidth | Large, 2f_{m}N | Small, 2f_{m} |
| Circuits | More complex | Simple and cheap |
| Range | Line of sight at VHF and above | Long distances in the medium and short wave bands |

# 3.6 Frequency Modulators: Voltage-Controlled Oscillators

A **voltage-controlled oscillator (VCO)** is an oscillator whose output frequency is controlled by an external voltage. If the message is used as this control voltage, the output is an FM wave. This is the **direct** method of generating FM.

**1. Varactor VCO (used at high frequencies)**

A **varactor** is a reverse-biased p–n junction diode used as a voltage-variable capacitor. The depletion layer is the dielectric. When the reverse bias increases, the layer becomes wider and the **capacitance decreases**: C_{V} ∝ 1/√V for an ordinary junction at large bias.

:::fig Varactor voltage-controlled oscillator
type: draw
size: 460 149.4
poly 16 41 76 41 76 75 16 75 thin fill=cream
text 46 59.7 "oscillator" center size=7.2
text 46 51.1 "transistor" center size=7.2
line 46 75 46 93 navy
line 46 93 170 93 navy
line 46 41 46 13 navy
line 46 13 310 13 navy
pline 100 13 100 39 100 39 97.8 39.5 96.2 40.8 95.6 42.5 96.2 44.2 97.8 45.5 100 46 100 46 97.8 46.5 96.2 47.8 95.6 49.5 96.2 51.2 97.8 52.5 100 53 100 53 97.8 53.5 96.2 54.8 95.6 56.5 96.2 58.2 97.8 59.5 100 60 100 60 97.8 60.5 96.2 61.8 95.6 63.5 96.2 65.2 97.8 66.5 100 67 100 93
text 115 50.4 "L1" left size=7.2
pline 140 93 140 55
pline 140 51 140 13
pline 132 55 148 55 thick
pline 132 51 148 51 thick
text 153 50.4 "C1" left size=7.2
pline 170 93 193 93
pline 197 93 220 93
pline 193 85 193 101 thick
pline 197 85 197 101 thick
text 195 102.4 "C2" center size=7.2
pline 220 13 220 48
poly 225 48 215 48 220 58 navy fill=pink
pline 225 58 215 58 thick
pline 220 58 220 93
text 230 44.4 "D1" left bold size=7.2
text 230 35.4 "(varactor)" left size=6.6
pline 220 93 251 93 251 93 251.5 95.2 252.8 96.8 254.5 97.4 256.2 96.8 257.5 95.2 258 93 258 93 258.5 95.2 259.8 96.8 261.5 97.4 263.2 96.8 264.5 95.2 265 93 265 93 265.5 95.2 266.8 96.8 268.5 97.4 270.2 96.8 271.5 95.2 272 93 272 93 272.5 95.2 273.8 96.8 275.5 97.4 277.2 96.8 278.5 95.2 279 93 310 93
text 265 100.4 "RFC" center size=7.2
dot 100 93
dot 140 93
dot 220 93
dot 310 93
dot 100 13
dot 140 13
dot 220 13
pline 310 133 310 124
pline 310 102 310 93
poly 306 124 306 102 314 102 314 124 thin fill=cream
text 301 110.4 "R1" right size=7.2
text 310 137.4 "+VCC" center bold size=7.4
pline 310 93 310 64
pline 310 42 310 13
poly 306 64 306 42 314 42 314 64 thin fill=cream
text 301 50.4 "R2" right size=7.2
pline 310 93 341 93
pline 345 93 376 93
pline 341 85 341 101 thick
pline 345 85 345 101 thick
text 343 102.4 "C3" center size=7.2
circle 378 93 2 fill=white
text 383 90.4 "message" left size=7.2
line 173 13 187 13 navy
line 175.5 10 184.5 10 navy
line 178 7 182 7 navy
:::

- L_{1} and C_{1} form the tuned circuit of the oscillator. The varactor D_{1} is connected across it through the coupling capacitor C_{2}, which blocks dc.
- R_{1} and R_{2} set a fixed **reverse bias**, which fixes the centre frequency.
- The message comes through C_{3} and the RF choke, and adds to the bias. The choke keeps the RF out of the audio source.
- When the message goes positive, the reverse bias rises, C_{V} falls and the frequency **rises**. When it goes negative, C_{V} rises and the frequency falls.

**f_{o} = 1/[2π√(L_{1}(C_{1} + C_{V}))]**

**Example:** L_{1} = 12.67 μH, C_{1} = 40 pF and C_{V} = 40 pF give f_{o} = 5 MHz. When C_{V} changes to 38 pF, f_{o} = 5.064 MHz, and when it changes to 42 pF, f_{o} = 4.939 MHz.

The frequency of an LC oscillator drifts with temperature and supply voltage. So an automatic frequency control circuit or a phase-locked loop is added when a stable centre frequency is needed.

**2. IC VCO (used below about 1 MHz)**

:::fig IC voltage-controlled oscillator
type: draw
size: 460 145
text 64 133 "+VCC" center bold size=7.4
pline 64 129.6 64 118.6
pline 64 96.6 64 85.6
poly 60 118.6 60 96.6 68 96.6 68 118.6 thin fill=cream
text 73 105 "R1" left size=7.2
poly 36 53.6 132 53.6 132 85.6 36 85.6 thin fill=blue
text 84 71.3 "current" center size=7.2
text 84 62.7 "sources" center size=7.2
circle 20 19.6 2 fill=white
text 20 7 "message" center size=7.2
pline 22 19.6 40 19.6
pline 44 19.6 62 19.6
pline 40 11.6 40 27.6 thick
pline 44 11.6 44 27.6 thick
line 62 19.6 84 19.6 navy
dot 84 19.6
arrow 84 19.6 84 53.6 navy
text 90 33 "VC" left bold size=7.4
line 132 69.6 176 69.6 navy
dot 176 69.6
pline 176 69.6 176 46.6
pline 176 42.6 176 19.6
pline 168 46.6 184 46.6 thick
pline 168 42.6 184 42.6 thick
text 163 42 "C1" right size=7.2
line 169 19.6 183 19.6 navy
line 171.5 16.6 180.5 16.6 navy
line 174 13.6 178 13.6 navy
arrow 176 69.6 216 69.6 navy
poly 216 53.6 288 53.6 288 85.6 216 85.6 thin fill=cream
text 252 71.3 "Schmitt" center size=7.2
text 252 62.7 "trigger" center size=7.2
line 288 69.6 316 69.6 navy
dot 302 69.6
arrow 316 69.6 330 69.6 navy
poly 330 56.6 382 56.6 382 82.6 330 82.6 thin fill=green
text 356 67 "buffer" center size=7.2
arrow 382 69.6 398 69.6 navy
text 402 67 "square wave" left size=6.8
line 302 69.6 302 109.6 navy
line 302 109.6 110 109.6 navy
arrow 110 109.6 110 86 navy
text 206 114 "switches between charging and discharging" center size=6.6
line 200 69.6 200 33.6 navy
dot 200 69.6
arrow 200 33.6 330 33.6 navy
poly 330 20.6 382 20.6 382 46.6 330 46.6 thin fill=green
text 356 31 "buffer" center size=7.2
arrow 382 33.6 398 33.6 navy
text 402 31 "triangular" left size=6.8
text 402 22 "wave" left size=6.8
:::

- R_{1} and the control voltage V_{C} set the current of the **current sources**, which charge and discharge C_{1} at a constant rate. The voltage across C_{1} is a **triangular wave**.
- The **Schmitt trigger** changes its state at an upper and a lower level and switches between charging and discharging. Its output is a **square wave**.
- The message is added to V_{C} through a capacitor. It changes the current and so the frequency.

**f_{o} = 2(V_{CC} − V_{C})/(R_{1}C_{1}V_{CC})**

### Example 9: IC voltage-controlled oscillator

**Question.** For an IC VCO, R_{1} = 10 kΩ, C_{1} = 1 nF, V_{CC} = 12 V and V_{C} = 10.5 V. Find the frequency, and the deviation when V_{C} changes by ±0.2 V.

**Solution.**

R_{1}C_{1}V_{CC} = 10⁴ × 10^{−9} × 12 = 1.2 × 10^{−4}

f_{o} = 2 × (12 − 10.5)/(1.2 × 10^{−4}) = **25 kHz**

V_{C} = 10.3 V: f = 2 × 1.7/(1.2 × 10^{−4}) = 28.33 kHz

V_{C} = 10.7 V: f = 2 × 1.3/(1.2 × 10^{−4}) = 21.67 kHz

**Deviation = ±3.33 kHz**

:::note Example 10 (Varactor modulator)
**Question.** An oscillator has L = 10 μH and C_{1} = 50 pF. The varactor has 30 pF at the fixed bias. The message changes it between 28 pF and 32 pF. Find the centre frequency and the deviation on each side.

**Solution.** C = 80 pF: f_{o} = 1/[2π√(10 × 10^{−6} × 80 × 10^{−12})] = **5.627 MHz**

C = 78 pF: f = 5.699 MHz, a change of **+71.7 kHz**

C = 82 pF: f = 5.558 MHz, a change of **−69.1 kHz**

The two changes are not exactly equal. So a large deviation causes distortion, and the deviation of the oscillator is kept small. **Frequency multipliers** after the oscillator raise it to the value needed.
:::

# 3.7 Frequency Demodulators

An FM demodulator (discriminator) changes frequency variations back into voltage variations.

**1. Slope detector**

:::fig Slope detector circuit and its response curve
type: draw
size: 460 130.6
circle 24 109.6 2 fill=white
circle 24 39.6 2 fill=white
text 24 118 "FM input" center size=7.2
line 26 109.6 46 109.6 navy
line 26 39.6 46 39.6 navy
pline 46 39.6 46 52.6 46 52.6 49.4 53.3 52 55.4 52.9 58.1 52 60.8 49.4 62.9 46 63.6 46 63.6 49.4 64.3 52 66.4 52.9 69.1 52 71.8 49.4 73.9 46 74.6 46 74.6 49.4 75.3 52 77.4 52.9 80.1 52 82.8 49.4 84.9 46 85.6 46 85.6 49.4 86.3 52 88.4 52.9 91.1 52 93.8 49.4 95.9 46 96.6 46 109.6
text 34 72 "L1" right size=7.2
line 54.8 51.6 54.8 97.6 thin
line 57.2 51.6 57.2 97.6 thin
pline 66 39.6 66 52.6 66 52.6 62.6 53.3 60 55.4 59.1 58.1 60 60.8 62.6 62.9 66 63.6 66 63.6 62.6 64.3 60 66.4 59.1 69.1 60 71.8 62.6 73.9 66 74.6 66 74.6 62.6 75.3 60 77.4 59.1 80.1 60 82.8 62.6 84.9 66 85.6 66 85.6 62.6 86.3 60 88.4 59.1 91.1 60 93.8 62.6 95.9 66 96.6 66 109.6
text 74 72 "L2" left size=7.2
line 66 109.6 104 109.6 navy
pline 104 109.6 104 76.6
pline 104 72.6 104 39.6
pline 96 76.6 112 76.6 thick
pline 96 72.6 112 72.6 thick
text 117 72 "C1" left size=7.2
pline 104 109.6 122 109.6
poly 122 104.6 122 114.6 132 109.6 navy fill=pink
pline 132 104.6 132 114.6 thick
pline 132 109.6 150 109.6
text 127 118 "D1" center bold size=7.2
pline 150 109.6 150 76.6
pline 150 72.6 150 39.6
pline 142 76.6 158 76.6 thick
pline 142 72.6 158 72.6 thick
text 163 72 "C2" left size=7.2
pline 186 109.6 186 85.6
pline 186 63.6 186 39.6
poly 182 85.6 182 63.6 190 63.6 190 85.6 thin fill=cream
text 195 72 "R1" left size=7.2
line 150 109.6 216 109.6 navy
line 66 39.6 216 39.6 navy
circle 218 109.6 2 fill=white
circle 218 39.6 2 fill=white
text 218 118 "output" center size=7.2
dot 104 109.6
dot 150 109.6
dot 186 109.6
dot 104 39.6
dot 150 39.6
dot 186 39.6
line 121 39.6 135 39.6 navy
line 123.5 36.6 132.5 36.6 navy
line 126 33.6 130 33.6 navy
arrow 280 39.6 428 39.6 navy
arrow 280 39.6 280 123.6 navy
pline 280.0 53.3 282.3 53.6 284.7 54 287.0 54.4 289.3 54.8 291.7 55.2 294.0 55.6 296.3 56.1 298.7 56.6 301.0 57.1 303.3 57.7 305.7 58.3 308.0 58.9 310.3 59.6 312.7 60.3 315.0 61.1 317.3 61.9 319.7 62.8 322.0 63.8 324.3 64.8 326.7 65.9 329.0 67.1 331.3 68.5 333.7 69.9 336.0 71.4 338.3 73.2 340.7 75 343.0 77 345.3 79.3 347.7 81.7 350.0 84.3 352.3 87 354.7 90 357.0 93 359.3 96.1 361.7 99.1 364.0 101.7 366.3 103.8 368.7 105.2 371.0 105.7 373.3 105.2 375.7 103.8 378.0 101.7 380.3 99.1 382.7 96.1 385.0 93 387.3 90 389.7 87 392.0 84.3 394.3 81.7 396.7 79.3 399.0 77 401.3 75 403.7 73.2 406.0 71.4 408.3 69.9 410.7 68.5 413.0 67.1 415.3 65.9 417.7 64.8 420.0 63.8 navy thick
pline 348.2 39.6 348.2 82.3 hidden
pline 339.5 39.6 339.5 74.1 hidden
pline 357.0 39.6 357.0 93 hidden
pline 280.0 82.3 348.2 82.3 hidden
dot 348.2 82.3
text 348.2 79.7 "" left bold size=7.5
text 348.2 30 "fc" center size=7
text 371 111.1 "resonance fr" center size=7
text 426 29.6 "f" right size=7.4
text 285 118.6 "output" left size=7.4
arrow 348.2 19.6 336 19.6 red
arrow 348.2 19.6 360.5 19.6 red
text 348 7 "deviation" center size=6.8
:::

- L_{1} and L_{2}C_{1} form a transformer with a **tuned secondary**. The FM signal is applied to L_{1}.
- L_{2}C_{1} is tuned a little **away from** the centre frequency f_{c}, so that f_{c} falls in the middle of the sloping side of the response curve.
- When the frequency rises, the point moves up the slope and the output of the tuned circuit increases. When the frequency falls, the output decreases. So **FM is changed into AM**.
- D_{1}, C_{2} and R_{1} form a **diode detector** that recovers the envelope, which is the original message.

**Drawbacks:** the side of the curve is not a straight line, so the output is distorted unless the deviation is small. The circuit also responds to amplitude changes, so noise is not rejected unless a limiter comes before it.

**2. Phase-locked loop (PLL)**

:::fig Phase-locked loop as an FM demodulator
type: draw
size: 460 100
text 42 75.4 "FM input" center size=7.2
arrow 66 78 96 78 navy
poly 96 62 172 62 172 94 96 94 thin fill=blue
text 134 79.7 "phase" center size=7.2
text 134 71.1 "detector" center size=7.2
arrow 172 78 216 78 navy
poly 216 62 292 62 292 94 216 94 thin fill=cream
text 254 79.7 "low-pass" center size=7.2
text 254 71.1 "filter" center size=7.2
line 292 78 350 78 navy
arrow 350 78 386 78 navy
text 390 79.4 "demodulated" left size=7.2
text 390 70.4 "output" left size=7.2
dot 340 78
line 340 78 340 22 navy
arrow 340 22 292.4 22 navy
poly 216 7 292 7 292 37 216 37 thin fill=pink
text 254 19.4 "VCO" center size=7.2
line 216 22 134 22 navy
arrow 134 22 134 61.6 navy
text 316 85.4 "error voltage" center size=6.8
text 174 27.4 "VCO signal" center size=6.8
:::

A PLL has three parts:

- a **phase detector**, which is a mixer that compares the input with the VCO signal and gives an output that depends on the phase (or frequency) difference;
- a **low-pass filter**, which smooths this output into the **error (control) voltage**;
- a **voltage-controlled oscillator (VCO)**, whose frequency is set by the error voltage.

**Working**

1. With no input the VCO runs at its **free-running frequency** f_{o}.
2. When an input near f_{o} is applied, the phase detector gives an error voltage that moves the VCO towards the input frequency.
3. The two frequencies become equal and the loop is **locked**. Only a phase difference is left, just enough to give the error voltage that is needed.
4. If the input frequency changes, the error voltage changes so that the VCO follows it (**tracking**).

**As an FM demodulator:** the VCO frequency follows the deviation of the FM signal. To do this, its control voltage must be a copy of the message that produced the FM. So the **error voltage is the demodulated output**.

## 3.7.1 Lock range and capture range

:::fig Lock range and capture range of a PLL
type: draw
size: 460 90.6
arrow 40 22.6 420 22.6 thin
text 424 20 "f" left italic size=7
poly 90 22.6 90 52.6 370 52.6 370 22.6 thin fill=blue
poly 170 22.6 170 52.6 290 52.6 290 22.6 thin fill=pink
line 230 18.6 230 54.6 hidden
text 230 7 "fo (free-running)" center size=7.2
dim 170 64.6 290 64.6 "capture range"
dim 90 84.6 370 84.6 "lock range"
:::

- **Lock range:** the band of frequencies over which a PLL that is already locked can follow the input.
- **Capture range:** the band of frequencies over which an unlocked PLL can become locked. It is narrower than the lock range. Because of it, the PLL acts like a band-pass filter and rejects noise.

### Example 11: Output of a PLL demodulator

**Question.** The VCO of a PLL has a sensitivity of 20 kHz/V. Find the output voltage if the deviation of the FM signal is ±50 kHz.

**Solution.**

The VCO must move by ±50 kHz, so the output voltage is ±50/20 = **±2.5 V** (5 V peak to peak).

| Point | Slope detector | PLL |
|---|---|---|
| Linearity | Poor | Very good |
| Noise rejection | Poor | Very good |
| Tuned circuit | Needed | Not needed; available as an IC |

# 3.8 Superheterodyne Receiver

A **superheterodyne receiver** changes every incoming signal to one fixed lower frequency, the **intermediate frequency (IF)**. Most of the gain and selectivity are obtained at the IF.

:::fig Superheterodyne receiver
type: draw
size: 460 146
line 26 99.6 26 121.6 navy
line 26 113.6 18 123.6 navy
line 26 113.6 34 123.6 navy
line 18 123.6 34 123.6 navy
line 26 99.6 26 93.6 navy
arrow 26 93.6 48 93.6 navy
poly 48 78.6 108 78.6 108 108.6 48 108.6 thin fill=blue
text 78 95.4 "RF" center size=7
text 78 86.8 "amplifier" center size=7
poly 130 78.6 182 78.6 182 108.6 130 108.6 thin fill=cream
text 156 91.1 "mixer" center size=7
arrow 108 93.6 130 93.6 navy
poly 204 78.6 268 78.6 268 108.6 204 108.6 thin fill=blue
text 236 95.4 "IF" center size=7
text 236 86.8 "amplifiers" center size=7
arrow 182 93.6 204 93.6 navy
poly 288 78.6 348 78.6 348 108.6 288 108.6 thin fill=green
text 318 91.1 "demodulator" center size=7
arrow 268 93.6 288 93.6 navy
poly 364 78.6 424 78.6 424 108.6 364 108.6 thin fill=blue
text 394 95.4 "audio" center size=7
text 394 86.8 "amplifier" center size=7
arrow 348 93.6 364 93.6 navy
poly 124 23.6 188 23.6 188 51.6 124 51.6 thin fill=pink
text 156 39.3 "local" center size=7.2
text 156 30.7 "oscillator" center size=7.2
arrow 156 51.6 156 78.2 navy
text 162 62 "fo" left bold size=7.4
text 119 100 "fs" center bold size=7.4
text 193 100 "fIF" center bold size=7.4
line 424 93.6 438 93.6 navy
poly 438 87.6 438 99.6 446 107.6 446 79.6 thin fill=grey
line 318 108.6 318 129.6 navy
line 318 129.6 78 129.6 navy
arrow 236 129.6 236 109 navy
arrow 78 129.6 78 109 navy
dot 236 129.6
text 276 134 "AGC voltage" center size=7.2
line 78 78.6 78 17.6 hidden
line 78 17.6 156 17.6 hidden
line 156 17.6 156 23.6 hidden
text 116 7 "tuned together" center size=6.8
:::

**Function of each block**

- **RF amplifier:** amplifies the weak antenna signal and gives some selectivity. It rejects the image frequency, and it keeps the local oscillator signal from reaching the antenna. It must have low noise.
- **Mixer:** combines the signal f_{s} with the local oscillator signal f_{o} and gives f_{o}, f_{s}, f_{o} + f_{s} and f_{o} − f_{s}. A tuned circuit selects the difference: **f_{IF} = f_{o} − f_{s}**.
- **Local oscillator:** gives a sine wave that is tuned together with the RF amplifier, so that the difference is always the IF. It is usually a frequency synthesizer.
- **IF amplifiers:** two or more tuned stages at the fixed IF. They give **most of the gain and the selectivity**, with crystal, ceramic or SAW filters. For FM the last stages are limiters.
- **Demodulator (detector):** recovers the message: a diode detector for AM, a discriminator or PLL for FM, a product detector for SSB.
- **Audio amplifier and speaker:** raise the message to the power needed.
- **Automatic gain control (AGC):** a dc voltage from the detector, proportional to the signal strength, reduces the gain of the IF and RF stages when the signal is strong. So the volume stays nearly constant.

**Advantages:** the fixed IF stages are easy to design for high gain, good selectivity and a constant bandwidth at all stations, and they are stable.

## 3.8.1 Image frequency

With f_{o} above f_{s}, another signal at f_{o} + f_{IF} also gives the IF when it mixes with f_{o}. It is the **image frequency**:

**f_{i} = f_{s} + 2f_{IF}**

If it reaches the mixer it is heard together with the wanted station. It must be removed **before the mixer** by the tuned circuits of the RF stage. A high IF puts the image farther away and makes it easier to reject, but a low IF gives better selectivity. A **double-conversion** receiver uses both: a high first IF to reject the image and a low second IF for selectivity.

:::fig Signal, local oscillator and image frequencies
type: draw
size: 460 112.4
arrow 50 33 420 33 thin
text 424 30.4 "f" left italic size=7
arrow 130 33 130 81 navy thick
arrow 240 33 240 95 red thick
arrow 350 33 350 81 navy thick
text 130 20.4 "fs (wanted signal)" center size=7.2
text 240 20.4 "fo (local oscillator)" center size=7.2
text 350 20.4 "fi (image)" center size=7.2
dim 130 7 240 7 "fIF"
dim 240 7 350 7 "fIF"
pline 54.0 34.3 58.0 35 62.0 35.9 66.0 37.2 70.0 39 74.0 41.2 78.0 44.1 82.0 47.6 86.0 51.8 90.0 56.8 94.0 62.3 98.0 68.4 102.0 74.8 106.0 81.3 110.0 87.6 114.0 93.3 118.0 98.2 122.0 101.9 126.0 104.2 130.0 105 134.0 104.2 138.0 101.9 142.0 98.2 146.0 93.3 150.0 87.6 154.0 81.3 158.0 74.8 162.0 68.4 166.0 62.3 170.0 56.8 174.0 51.8 178.0 47.6 182.0 44.1 186.0 41.2 190.0 39 194.0 37.2 198.0 35.9 202.0 35 206.0 34.3 hidden
text 84 100.4 "RF tuned circuit" center size=6.8
:::

### Example 12: Image frequency

**Question.** A receiver with an IF of 455 kHz is tuned to 1100 kHz. Find the local oscillator frequency and the image frequency.

**Solution.**

f_{o} = f_{s} + f_{IF} = 1100 + 455 = **1555 kHz**

f_{i} = f_{s} + 2f_{IF} = 1100 + 910 = **2010 kHz**

Check: 2010 − 1555 = 455 kHz, so the image also produces the IF.

:::note Example 13 (Why FM receivers use 10.7 MHz)
**Question.** The FM band is 88 MHz to 108 MHz and the IF is 10.7 MHz. Find the local oscillator and image frequencies for a station at 98.3 MHz. Can the image of any station lie inside the FM band?

**Solution.** f_{o} = 98.3 + 10.7 = **109.0 MHz** and f_{i} = 98.3 + 21.4 = **119.7 MHz**

The lowest image is that of 88 MHz: 88 + 21.4 = 109.4 MHz. This is already above 108 MHz. So **no image lies inside the band**, and one FM station can never be the image of another.
:::

## 3.8.2 Double-conversion receiver

:::fig Double-conversion receiver
type: draw
size: 460 103.4
line 18 68 18 90 navy
line 18 82 10 92 navy
line 18 82 26 92 navy
line 10 92 26 92 navy
poly 44 53 88 53 88 83 44 83 thin fill=cream
text 66 69.9 "RF" center size=6.6
text 66 61.3 "amplifier" center size=6.6
poly 107 53 149 53 149 83 107 83 thin fill=pink
text 128 69.9 "first" center size=6.6
text 128 61.3 "mixer" center size=6.6
arrow 88 68 107 68 navy
poly 169 53 219 53 219 83 169 83 thin fill=blue
text 194 69.9 "first IF" center size=6.6
text 194 61.3 "amplifier" center size=6.6
arrow 149 68 169 68 navy
poly 241 53 283 53 283 83 241 83 thin fill=pink
text 262 69.9 "second" center size=6.6
text 262 61.3 "mixer" center size=6.6
arrow 219 68 241 68 navy
poly 305 53 359 53 359 83 305 83 thin fill=blue
text 332 69.9 "second IF" center size=6.6
text 332 61.3 "amplifier" center size=6.6
arrow 283 68 305 68 navy
poly 379 53 433 53 433 83 379 83 thin fill=cream
text 406 69.9 "demodulator" center size=6.6
text 406 61.3 "and audio" center size=6.6
arrow 359 68 379 68 navy
arrow 18 68 44 68 navy
poly 100 7 156 7 156 29 100 29 thin fill=grey
text 128 15.6 "oscillator 1" center size=6.6
arrow 128 29 128 53 navy
poly 234 7 290 7 290 29 234 29 thin fill=grey
text 262 15.6 "oscillator 2" center size=6.6
arrow 262 29 262 53 navy
text 194 91.4 "high IF: rejects the image" center size=6.8
text 332 91.4 "low IF: gives selectivity" center size=6.8
:::

:::note Example 14 (Double conversion)
**Question.** A receiver for 30 MHz has a first IF of 9 MHz and a second IF of 455 kHz. Both oscillators work above their input frequency. Find the oscillator frequencies and the first image. What would the image be with a single IF of 455 kHz?

**Solution.** First oscillator: 30 + 9 = **39 MHz**. Second oscillator: 9 + 0.455 = **9.455 MHz**

First image: 30 + 2 × 9 = **48 MHz**. It is 18 MHz away and is easy to reject.

With a single IF of 455 kHz the image would be 30 + 0.91 = **30.91 MHz**, too close for the RF tuned circuit to reject.
:::

# 3.9 Frequency Conversion

**Frequency conversion** is the process of moving a signal to a higher or lower frequency while keeping all the information on it. It is done by a **mixer** (converter).

**Mixing principle**

A mixer works like an amplitude modulator: it **multiplies** the signal by the local oscillator voltage.

sin 2πf_{s}t × sin 2πf_{o}t = ½[cos 2π(f_{o} − f_{s})t − cos 2π(f_{o} + f_{s})t]

:::fig Mixer: two inputs and the frequencies at the output
type: draw
size: 460 83.6
text 52 47 "signal fs" right size=7.2
arrow 56 49.6 92 49.6 navy
circle 104 49.6 11 thin fill=white
text 104 47.3 "×" center bold size=10
arrow 104 17.6 104 38.2 navy
text 104 7 "local oscillator fo" center size=7.2
line 115 49.6 140 49.6 navy
arrow 115 49.6 150 49.6 navy
poly 151 34.6 209 34.6 209 64.6 151 64.6 thin fill=cream
text 180 51.3 "filter tuned" center size=7.2
text 180 42.7 "to fIF" center size=7.2
arrow 209 49.6 232 49.6 navy
text 237 47 "fIF" left bold size=7.6
arrow 270 19.6 436 19.6 thin
text 440 17 "f" left italic size=7
arrow 300 19.6 300 55.6 red thick
text 300 8 "fo − fs" center size=6.8
arrow 340 19.6 340 63.6 navy thick
text 340 8 "fs" center size=6.8
arrow 372 19.6 372 77.6 navy thick
text 372 8 "fo" center size=6.8
arrow 414 19.6 414 55.6 navy thick
text 414 8 "fo + fs" center size=6.8
pline 280.0 21.6 288.0 23.6 292.0 61.6 308.0 61.6 312.0 23.6 320.0 21.6 red
text 300 67 "selected" center size=6.8
:::

- The output contains f_{s}, f_{o}, **f_{o} + f_{s}** and **f_{o} − f_{s}**.
- A tuned circuit selects one of them. Receivers generally use the difference (down conversion) and transmitters often the sum (up conversion).
- If the input is modulated, all its sidebands are moved together. So the AM or FM on the input also appears on the IF.
- Any device with a nonlinear characteristic can be a mixer: a diode, a bipolar transistor or a FET.

:::note Example 15 (Mixing an AM signal)
**Question.** An AM station at 1000 kHz has sidebands up to ±5 kHz. The local oscillator is at 1455 kHz. What does the IF signal contain?

**Solution.** Carrier: 1455 − 1000 = **455 kHz**

Upper sideband: 1455 − 1005 = **450 kHz**. Lower sideband: 1455 − 995 = **460 kHz**

The whole AM signal is moved to the IF with the same bandwidth of 10 kHz. The two sidebands change places, because the oscillator is above the signal. For AM this makes no difference.
:::

## 3.9.1 JFET mixer

:::fig JFET mixer
type: draw
size: 460 162.4
circle 40 73 2 fill=white
text 35 70.4 "signal fs" right size=7.2
pline 42 73 74 73
pline 78 73 110 73
pline 74 65 74 81 thick
pline 78 65 78 81 thick
text 76 82.4 "C1" center size=7.2
pline 110 73 110 54
pline 110 32 110 13
poly 106 54 106 32 114 32 114 54 thin fill=cream
text 120 40.4 "RG" left size=7.2
dot 110 73
dot 110 13
line 110 73 160 73 navy
circle 182 73 13 thin fill=blue
line 179 64 179 82 thick
arrow 160 73 178 73 navy
line 179 79 188 79 navy
line 188 79 188 93 navy
line 179 67 188 67 navy
line 188 67 188 53 navy
text 200 70.4 "Q1" left bold size=7.2
line 188 93 188 101 navy
pline 188 101 188 107 188 107 186 107.4 184.5 108.6 183.9 110.2 184.5 111.9 186 113.1 188 113.5 188 113.5 186 113.9 184.5 115.1 183.9 116.8 184.5 118.4 186 119.6 188 120 188 120 186 120.4 184.5 121.6 183.9 123.2 184.5 124.9 186 126.1 188 126.5 188 126.5 186 126.9 184.5 128.1 183.9 129.8 184.5 131.4 186 132.6 188 133 188 139
text 178 117.4 "L" right size=7.2
line 188 101 224 101 navy
line 188 139 224 139 navy
pline 224 101 224 118
pline 224 122 224 139
pline 232 118 216 118 thick
pline 232 122 216 122 thick
text 237 117.4 "C" left size=7.2
dot 188 101
dot 188 139
dot 224 101
line 188 139 188 147 navy
text 188 150.4 "+VDD" center bold size=7.4
pline 224 101 255 101
pline 259 101 290 101
pline 255 93 255 109 thick
pline 259 93 259 109 thick
text 257 110.4 "C3" center size=7.2
circle 292 101 2 fill=white
text 297 98.4 "IF output fo − fs" left size=7.2
line 188 53 188 43 navy
dot 188 43
pline 188 43 188 39
pline 188 17 188 13
poly 184 39 184 17 192 17 192 39 thin fill=cream
text 197 25.4 "RS" left size=7.2
line 110 13 188 13 navy
line 143 13 157 13 navy
line 145.5 10 154.5 10 navy
line 148 7 152 7 navy
pline 188 43 237 43
pline 241 43 290 43
pline 237 35 237 51 thick
pline 241 35 241 51 thick
text 239 52.4 "C2" center size=7.2
circle 292 43 2 fill=white
text 297 40.4 "local oscillator fo" left size=7.2
text 262 118.4 "tuned to the IF" left size=6.8
:::

- The received signal f_{s} goes to the **gate** and the local oscillator f_{o} to the **source** through a capacitor. The effective gate–source voltage contains both.
- R_{S} biases the FET in the curved part of its characteristic.
- The **square-law** transfer characteristic of the FET multiplies the two signals. The drain current contains f_{s}, f_{o}, their sum and their difference.
- The **drain circuit is tuned to the IF**. It passes f_{o} − f_{s} and rejects the others.

**Analysis**

I_{D} = I_{DSS}(1 − V_{GS}/V_{P})²

The two signals act in series between the gate and the source. The squared term contains 2V_{s}V_{o} sin ω_{s}t sin ω_{o}t, multiplied by I_{DSS}/V_{P}². The amplitude of the difference-frequency current is

**I_{IF} = I_{DSS}V_{s}V_{o}/V_{P}²**

I_{IF}/V_{s} is the **conversion transconductance** g_{c}.

**Why a FET is preferred:** its characteristic is very nearly a square law, so fewer unwanted products are formed than in a bipolar transistor. It also gives gain, has low noise and a high input resistance. A **dual-gate MOSFET** is also common, with the signal on one gate and the oscillator on the other.

### Example 16: JFET mixer

**Question.** A JFET mixer has I_{DSS} = 8 mA, V_{P} = −4 V, a local oscillator of 1 V peak and a signal of 10 mV peak. The drain tuned circuit has a resistance of 20 kΩ at resonance. Find the IF output voltage.

**Solution.**

g_{c} = I_{DSS}V_{o}/V_{P}² = 8 × 10^{−3} × 1/16 = 0.5 mS

I_{IF} = 0.5 × 10^{−3} × 10 × 10^{−3} = 5 μA

V_{IF} = 5 × 10^{−6} × 20 × 10³ = **0.1 V peak**, a conversion gain of 0.1/0.01 = **10 (20 dB)**

:::note Common mistakes in this module
- Saying that the deviation of FM depends on the message frequency. It depends only on the **amplitude**. The frequency decides how often the carrier swings.
- Mixing up deviation and carrier swing. The swing is 2f_{d}.
- Adding the carrier power and the sideband power of FM as in AM. The total FM power is constant and equal to the unmodulated carrier power.
- Counting single sidebands instead of pairs in BW = 2f_{m}N.
- Using degrees in δ = φf_{m}. The angle must be in radians.
- Saying that the varactor capacitance rises with reverse bias. It falls, and the frequency rises.
- Writing the image frequency as f_{s} + f_{IF}. That is the local oscillator; the image is f_{s} + 2f_{IF}.
- Trying to remove the image in the IF stages. Once it has passed the mixer it has the same frequency as the wanted signal.
:::

# 3.10 Practice (with answers)

:::panel
1. An FM modulator has a sensitivity of 15 kHz/V. Find the deviation and the index for a 3 V, 9 kHz tone. **Answer:** 45 kHz and 5
2. Find the bandwidth by Carson's rule for a deviation of 5 kHz and a highest audio frequency of 3 kHz. **Answer:** 16 kHz
3. For m_{f} = 4 and f_{m} = 2 kHz find the bandwidth from the Bessel table. **Answer:** 28 kHz
4. An FM transmitter of 100 W has J_{0} = 0.77. Find the power left in the carrier. **Answer:** 59.3 W
5. The input S/N is 2, f_{m} is 2 kHz and the maximum deviation is 10 kHz. Find the output S/N. **Answer:** 9.55
6. An IC VCO has R_{1} = 5 kΩ, C_{1} = 2 nF, V_{CC} = 10 V and V_{C} = 9 V. Find the frequency. **Answer:** 20 kHz
7. The VCO of a PLL has a sensitivity of 15 kHz/V. Find the peak output for a deviation of 75 kHz. **Answer:** 5 V
8. A receiver with a 455 kHz IF is tuned to 600 kHz. Find f_{o} and the image. **Answer:** 1055 kHz and 1510 kHz
9. Signals of 50 MHz and 59 MHz are mixed. Find the sum and the difference. **Answer:** 109 MHz and 9 MHz
10. A JFET has I_{DSS} = 10 mA, V_{P} = −5 V and V_{o} = 1.5 V peak. Find the conversion transconductance, and the gain with a 30 kΩ load. **Answer:** 0.6 mS and 18
:::

# Quick Revision

:::panel
- FM: the frequency follows the message amplitude. f_{d} = kV_{m}; m_{f} = f_{d}/f_{m}; carrier swing = 2f_{d}.
- PM: the phase follows the message. FM can be made from PM by passing the message through a 1/f network first.
- Spectrum: pairs at f_{c} ± nf_{m} with amplitudes J_{n}(m_{f}). The total power is constant.
- Bandwidth: Bessel 2f_{m}N; Carson 2(f_{d} + f_{m}).
- Noise: limiters remove amplitude noise; φ = sin⁻¹(N/S), δ = φf_{m}, output S/N = f_{d}/δ.
- Pre-emphasis and de-emphasis: 75 μs, 2122 Hz. Capture effect: the stronger station wins.
- Varactor VCO: f = 1/[2π√(L(C_{1} + C_{V}))]. IC VCO: f = 2(V_{CC} − V_{C})/(R_{1}C_{1}V_{CC}).
- Slope detector: FM → AM on the slope of a tuned circuit, then a diode detector.
- PLL: phase detector + low-pass filter + VCO. The error voltage is the message. Lock range > capture range.
- Superheterodyne: f_{IF} = f_{o} − f_{s}; image f_{i} = f_{s} + 2f_{IF}, rejected by the RF stage.
- Mixer: gives f_{o} + f_{s} and f_{o} − f_{s}. JFET mixer: g_{c} = I_{DSS}V_{o}/V_{P}².
:::

# 3.11 Important Exam Questions

:::panel
1. Explain frequency modulation with waveforms. Derive the expression for an FM wave.
2. Explain phase modulation and compare it with frequency modulation. How is FM obtained from PM?
3. Define the modulation index and the deviation ratio. Explain the FM spectrum with Bessel functions.
4. Explain how the bandwidth of FM is found from the Bessel table and by Carson's rule.
5. Explain the noise suppression of FM, the capture effect, and pre-emphasis and de-emphasis.
6. Compare frequency modulation with amplitude modulation.
7. With circuits, explain the varactor VCO and the IC VCO for generating FM.
8. Explain the slope detector and the phase-locked loop demodulator. Define lock range and capture range.
9. With a neat block diagram, explain the superheterodyne receiver. What is the image frequency and how is it rejected?
10. Explain the mixing principle and the JFET mixer with a circuit diagram.
:::

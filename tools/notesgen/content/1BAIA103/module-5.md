---
code: 1BAIA103
subject: Introduction to AI and Applications
scheme: VTU 2025 Scheme
module: 5
title: Robotics, Drones, No-Code/Low-Code AI and Industrial Applications
syllabus: Robotics, robotics - an application of AI, drones using AI, no code AI, low code AI. Industrial applications of AI: healthcare, finance, retail, agriculture, education, transportation, AI in experimentation and multi-disciplinary research. (Textbook 1: Reema Thareja: Ch. 8 (8.3), Ch. 1 (1.7, 1.8, 1.10, 1.11); Textbook 3: Goswami, Das and Chakrabarti, AI for Everyone: Ch. 3, Ch. 5 (5.1))
---

# 5.1 Robotics

## 5.1.1 Introduction

**Robotics** is the branch of engineering and computer science that deals with the **design, construction, operation and use of robots**. A **robot** is a programmable machine that can **sense** its environment, **process** information and **act** on the physical world, often carrying out tasks automatically. The word "robot" comes from the Czech *robota* (forced labour), first used in Karel Čapek's 1920 play *R.U.R.*

## 5.1.2 Components of a robot

:::fig Main components of a robot
type: cards
cols: 3
Sensors | cameras, LIDAR, ultrasonic, IMU, touch, force sensors | blue
Controller (brain) | microcontroller or computer running the control and AI software | cream
Actuators | electric motors, servos, hydraulic/pneumatic cylinders | green
Manipulator and end effector | robotic arm with gripper, welding torch, suction cup | pink
Power supply | batteries or mains power | lav
Locomotion | wheels, tracks, legs, propellers | grey
:::

## 5.1.3 Types of robots

| Type | Description | Examples |
|---|---|---|
| **Industrial robots** | Fixed robotic arms doing repetitive tasks precisely | Welding, painting, assembling cars and electronics |
| **Collaborative robots (cobots)** | Work safely **alongside humans**, with force sensors that stop on contact | Assembly assistance, packaging |
| **Mobile robots** | Move around on wheels or tracks | Warehouse robots (moving shelves), delivery robots, robot vacuum cleaners |
| **Humanoid robots** | Human-like body and interaction | Research and service humanoids |
| **Medical/surgical robots** | Assist surgeons with precise, minimally invasive operations | Robot-assisted surgery systems, rehabilitation robots |
| **Service robots** | Help people in homes, hotels, hospitals | Reception, cleaning and delivery robots |
| **Exploration robots** | Work in dangerous or remote places | Mars rovers, underwater robots, bomb disposal robots |
| **Aerial robots (drones)** | Flying robots | Survey, delivery, agriculture (Section 5.2) |

## 5.1.4 Robot arm configurations and degrees of freedom

The **degrees of freedom (DOF)** of a robot are the number of independent movements (joints) it can make. A rigid object in space has 6 DOF (3 translations + 3 rotations), so a general-purpose industrial arm usually has **6 axes**.

| Configuration | Joints | Work envelope | Typical use |
|---|---|---|---|
| Cartesian (gantry) | 3 linear (X, Y, Z) | Rectangular box | 3D printers, CNC, pick-and-place |
| Cylindrical | 1 rotary + 2 linear | Cylinder | Assembly, machine loading |
| Spherical (polar) | 2 rotary + 1 linear | Part of a sphere | Older welding and handling robots |
| SCARA | 2 rotary (horizontal) + 1 linear | Kidney-shaped area | Fast assembly of electronics |
| Articulated | 4-6 rotary (like a human arm) | Large, flexible | Welding, painting, car assembly |
| Delta (parallel) | 3 parallel arms | Dome | Very fast packaging and sorting |

| Sensor | Measures | Used for |
|---|---|---|
| Camera (RGB, depth, stereo) | Images, distance | Object recognition, navigation, inspection |
| LIDAR | Distance by laser scanning | 3D mapping, obstacle detection (autonomous vehicles, mobile robots) |
| Ultrasonic / infrared | Distance to nearby objects | Obstacle avoidance, line following |
| IMU (accelerometer + gyroscope) | Acceleration, rotation, tilt | Balance, orientation (drones, walking robots) |
| Encoders | Rotation of motors/wheels | Position and speed control |
| Force/torque and touch sensors | Contact forces | Safe human contact (cobots), gripping delicate objects |
| GPS | Global position | Outdoor robots and drones |

**Programming robots:** by a **teach pendant** (an operator guides the robot through points that are recorded), by **offline programming** in simulation software, or by code using frameworks such as **ROS (Robot Operating System)**, which provides tools for sensors, navigation, mapping and control. AI adds learning from demonstration and from experience.

# 5.2 Robotics: An Application of AI

Traditional robots follow **fixed, pre-programmed motions** and work only in carefully controlled settings. **AI makes robots intelligent**: able to perceive, decide, learn and work in changing, unstructured environments.

| AI capability | What it gives the robot | Example |
|---|---|---|
| **Computer vision** | Recognises objects, people, obstacles and defects | Picking mixed items from a bin; quality inspection |
| **Path planning and navigation** | Finds collision-free routes (search algorithms such as A*) | Warehouse and delivery robots |
| **SLAM** (simultaneous localisation and mapping) | Builds a map of an unknown place while tracking its own position | Robot vacuum cleaners mapping a home |
| **Machine learning / reinforcement learning** | Learns skills from data or trial and error | Learning to grasp new objects; walking robots |
| **Natural language processing** | Understands spoken commands and talks to people | Service and companion robots |
| **Decision making** | Chooses actions under uncertainty | Autonomous vehicles, rescue robots |

:::fig The sense-think-act loop of an AI robot
type: flow
Sense | sensors and cameras collect data | blue
Perceive | AI interprets: objects, position, obstacles | cream
Plan / decide | choose actions to reach the goal | green
Act | actuators move the robot | pink
Learn | improve from results | lav
:::

| Feature | Traditional (pre-programmed) robot | AI-powered robot |
|---|---|---|
| Behaviour | Repeats fixed motions exactly | Adapts to what it senses |
| Environment | Structured, unchanging (parts always in the same place) | Unstructured and changing (homes, roads, farms) |
| Perception | Few simple sensors | Cameras, LIDAR and AI models that understand the scene |
| New tasks | Must be reprogrammed by experts | Can learn from data, demonstration or experience |
| Example | Spot-welding arm on a car line | Warehouse robot picking mixed items; robot vacuum mapping a home |

**Robot safety and ethics:** industrial robots work inside guarded cells or with safety sensors (light curtains, emergency stops) following standards such as ISO 10218; cobots limit speed and force so contact with people is safe. Science-fiction writer Isaac Asimov's "Three Laws of Robotics" (a robot must not harm humans, must obey humans, and must protect itself, in that order) are often quoted as an early idea of robot ethics, but real safety comes from engineering design, testing, regulation and human oversight.

**Applications of AI robots:** manufacturing and logistics (Amazon-style warehouse robots), healthcare (surgical assistance, disinfection, nursing support), agriculture (fruit-picking and weeding robots), space and defence, disaster response (search and rescue), education (programmable robots for STEM learning), and homes (cleaning, security). **Challenges:** cost, safety around people, reliability in unpredictable environments, ethical questions about job loss and autonomy.

# 5.3 Drones Using AI

A **drone (unmanned aerial vehicle, UAV)** is an aircraft without a pilot on board, controlled remotely or flying **autonomously**. Common types: **multirotor** (quadcopter; can hover; most common), **fixed-wing** (long range, needs a runway or launch), and **hybrid VTOL** (vertical take-off with fixed-wing cruise).

**Main parts:** frame, motors and propellers, **electronic speed controllers (ESCs)**, **flight controller** (processor with IMU: gyroscope and accelerometer), **GPS**, battery, radio receiver/telemetry, and payload such as **cameras** (RGB, thermal, multispectral) or sprayers. AI drones add an **onboard AI computer** (e.g. an edge AI module) or stream data to the cloud.

| Drone type | Features | Typical uses |
|---|---|---|
| Multirotor (quadcopter, hexacopter) | Hovers, vertical take-off, easy to fly; short flight time (about 20-40 min) | Photography, inspection, spraying, short deliveries |
| Fixed-wing | Flies like an aeroplane; long range and endurance; cannot hover | Mapping large areas, pipelines, border patrol |
| Single-rotor (helicopter type) | Heavier payloads, longer flights than multirotors; complex to maintain | Heavy spraying, LIDAR surveys |
| Hybrid VTOL | Takes off vertically, cruises like a fixed-wing | Long-range delivery and mapping without a runway |

**How a quadcopter flies:** four motors (two clockwise, two anticlockwise, so their torques cancel) produce **thrust**. The flight controller changes the speeds of individual motors to move: all motors faster → **climb**; faster on one side → **roll** (tilt sideways) or **pitch** (tilt forward/back) and move in that direction; faster on the clockwise pair than the anticlockwise pair → **yaw** (rotate). The IMU measures tilt and rotation hundreds of times per second, and the controller (usually a PID control loop) keeps the drone stable.

| Category (India, Drone Rules 2021) | All-up weight |
|---|---|
| Nano | Up to 250 g |
| Micro | Above 250 g up to 2 kg |
| Small | Above 2 kg up to 25 kg |
| Medium | Above 25 kg up to 150 kg |
| Large | Above 150 kg |

**How AI makes drones smart:**

- **Autonomous navigation:** follow planned routes using GPS and vision; return home automatically.
- **Obstacle detection and avoidance:** cameras/depth sensors with AI models detect trees, buildings and wires and re-plan the path.
- **Object detection and tracking:** recognise and follow people, vehicles, animals or crop rows (e.g. with deep-learning detectors).
- **Image analysis:** detect crop disease, count trees, find cracks in bridges or solar panels, locate survivors with thermal images.
- **Precision landing and swarm intelligence:** many drones coordinating (light shows, large-area mapping).

:::fig AI drone workflow
type: flow
Mission planning | area, route, altitude | blue
Autonomous flight | GPS, IMU, obstacle avoidance | cream
Data capture | RGB, thermal, multispectral images | green
AI analysis | onboard or in cloud: detect, classify, map | pink
Insights and action | reports, spraying, alerts | lav
:::

| Application area | Use of AI drones |
|---|---|
| Agriculture | Crop-health mapping (multispectral imaging), targeted spraying of fertilisers and pesticides, yield estimation |
| Infrastructure inspection | Power lines, bridges, wind turbines, solar farms, pipelines: automatic defect detection |
| Disaster management | Damage assessment, search and rescue with thermal cameras, supply drops |
| Delivery and logistics | Medicines and parcels to remote areas |
| Surveying and mapping | 3D maps, land records, construction monitoring |
| Security and surveillance | Border and crowd monitoring, wildlife protection |
| Media and entertainment | Autonomous filming, drone light shows |

In India, drone operation is regulated by the **Drone Rules, 2021** (registration on the Digital Sky platform, airspace zones: green, yellow, red, and remote pilot certificates for certain categories). **Challenges:** limited battery life and payload, weather, privacy, airspace safety and regulations.

# 5.4 No-Code AI and Low-Code AI

Building AI traditionally needs programming, data science and machine-learning expertise. **No-code** and **low-code** platforms **democratise AI**, letting more people build AI solutions.

## 5.4.1 No-code AI

**No-code AI** platforms let users **build, train and deploy AI models without writing any code**, using **graphical interfaces**: uploading data, drag-and-drop blocks, wizards and templates. The platform automatically handles data preparation, model selection and training (often using **AutoML**).

**Examples:** Google **Teachable Machine** (train image, sound or pose classifiers in a browser), Microsoft **AI Builder** (Power Platform), **Google AutoML / Vertex AI** (point-and-click model training), no-code chatbot builders, and AI features inside spreadsheet and BI tools.

:::fig Building an AI model with a no-code tool
type: flow
Choose a template | image, sound, text, or prediction | blue
Upload data | labelled examples for each class | cream
Train | the platform trains automatically (AutoML) | green
Test | try new examples; check accuracy | pink
Deploy | export to web app, phone or API | lav
:::

**Steps (typical):** (1) choose a template (image classification, prediction, text analysis); (2) upload labelled data (e.g. photos of healthy and diseased leaves); (3) click train; (4) test with new examples; (5) export or deploy (web app, API, phone).

## 5.4.2 Low-code AI

**Low-code AI** platforms provide **visual tools plus the option to add small amounts of code** for customisation. They suit developers and analysts who want speed but also flexibility.

**Examples:** **Azure Machine Learning designer**, **KNIME**, **RapidMiner (Altair AI Studio)**, **Dataiku**, and Python libraries such as **PyCaret** that train and compare many models with a few lines of code.

| Feature | No-code AI | Low-code AI | Traditional (full-code) AI |
|---|---|---|---|
| Coding needed | None | A little (scripts, formulas) | Extensive (Python, frameworks) |
| Users | Business users, students, domain experts | Analysts, developers | Data scientists, ML engineers |
| Speed to build | Fastest | Fast | Slow |
| Flexibility and control | Limited to platform options | Moderate | Full |
| Typical use | Simple classifiers, prototypes, automation | Custom workflows, business analytics | Complex, large-scale or research systems |

A low-code example with the **PyCaret** library: a few lines train and compare many classification models on a spreadsheet of student data and pick the best one automatically.

```
import pandas as pd
from pycaret.classification import setup, compare_models, predict_model

data = pd.read_csv("students.csv")          # columns: attendance, internal_marks, ..., passed
s = setup(data, target="passed", session_id=1)   # automatic preprocessing and train-test split
best = compare_models()                      # trains and ranks many models (trees, SVM, ...)
predict_model(best)                          # evaluates the best model on held-out data
```

**Advantages:** faster development, lower cost, wider participation (domain experts can build their own tools), easy prototyping. **Limitations:** less control and customisation, may not suit complex or very large problems, risk of misuse without understanding of data quality and bias, dependence on the platform (lock-in).

:::note Example 1 (no-code project idea)
A first-year student wants to detect whether a tomato leaf is healthy or diseased. Using Teachable Machine, they upload 100 photos of healthy leaves and 100 of diseased leaves, train an image model in the browser, test it with new photos, and export it to a simple web page. No code is written, but the student must still collect good, balanced data and check accuracy on images the model has not seen.
:::

# 5.5 Industrial Applications of AI

## 5.5.1 AI in healthcare

- **Medical imaging and diagnosis:** deep learning detects signs of disease in X-rays, CT, MRI, retinal scans (diabetic retinopathy) and pathology slides, assisting doctors.
- **Drug discovery:** AI predicts protein structures (AlphaFold) and screens molecules, shortening research time.
- **Personalised treatment:** recommending therapies based on patient data and genetics.
- **Predictive care:** early warning of patient deterioration; predicting disease risk.
- **Virtual assistants and chatbots** for appointments, reminders and basic queries; **wearables** monitoring heart rate and sleep.
- **Hospital operations:** scheduling, bed management, medical transcription.

## 5.5.2 AI in finance

- **Fraud detection:** ML flags unusual transactions in real time (cards, UPI payments).
- **Credit scoring and loan approval** using wider data (with fairness checks).
- **Algorithmic trading** and market analysis; **robo-advisors** for investment suggestions.
- **Chatbots** for banking services; **KYC and document verification** with OCR and face matching.
- **Risk management** and anti-money-laundering monitoring.

## 5.5.3 AI in retail

- **Recommendation systems** ("customers who bought this also bought...").
- **Demand forecasting** and **inventory optimisation**; dynamic pricing.
- **Visual search** (search with a photo), virtual try-on.
- **Cashier-less stores** using cameras and sensors; customer analytics.
- **Chatbots** for customer service; **supply-chain** and delivery-route optimisation.

## 5.5.4 AI in agriculture

- **Crop and soil monitoring** with drones, satellites and IoT sensors.
- **Disease and pest detection** from leaf images on mobile apps.
- **Precision farming:** exact amounts of water, fertiliser and pesticide where needed.
- **Yield prediction** and **weather forecasting** for planning; price prediction for farmers.
- **Agricultural robots** for weeding, harvesting and sorting produce.

## 5.5.5 AI in education

- **Personalised (adaptive) learning:** content and pace adjusted to each student.
- **Intelligent tutoring systems** and AI study assistants; instant doubt solving.
- **Automated grading** of objective tests and feedback on writing; plagiarism detection.
- **Language translation and accessibility:** speech-to-text, text-to-speech, content in regional languages.
- **Learning analytics:** identifying students who need help early; administrative automation.

## 5.5.6 AI in transportation

- **Autonomous and driver-assist vehicles:** lane keeping, adaptive cruise control, automatic emergency braking, self-driving taxis.
- **Traffic management:** adaptive signals, congestion prediction, smart parking.
- **Route optimisation** for ride-hailing, delivery and logistics; **predictive maintenance** of vehicles, aircraft and railways.
- **Public transport:** demand forecasting, scheduling; driver drowsiness detection.

## 5.5.7 AI in experimentation and multi-disciplinary research

AI is changing **how research itself is done**:

- **Accelerating discovery:** AI analyses huge datasets in genomics, astronomy, particle physics and climate science to find patterns humans would miss.
- **Simulation and prediction:** AI models (surrogate models) approximate expensive simulations: weather forecasting, protein folding (AlphaFold), materials and battery design.
- **Design of experiments:** AI suggests which experiment to run next (active learning), reducing the number of trials; **self-driving laboratories** combine robots and AI to plan, run and analyse experiments automatically.
- **Literature and data mining:** LLMs summarise papers and extract information; AI assists in coding and data analysis.
- **Interdisciplinary impact:** AI connects computer science with biology (bioinformatics), chemistry, medicine, agriculture, social sciences (analysing surveys and text), economics and the arts.

| Sector | Key AI applications | Benefit |
|---|---|---|
| Healthcare | Imaging diagnosis, drug discovery, remote monitoring | Earlier diagnosis, faster cures |
| Finance | Fraud detection, credit scoring, trading, chatbots | Security, efficiency |
| Retail | Recommendations, forecasting, cashier-less stores | Sales, lower waste |
| Agriculture | Crop monitoring, disease detection, precision farming | Higher yield, less input cost |
| Education | Adaptive learning, tutoring, grading | Personalised learning |
| Transportation | Autonomous driving, traffic and route optimisation | Safety, less congestion |
| Research | Data analysis, simulation, self-driving labs | Faster discovery |

## 5.5.8 AI initiatives in India (examples)

| Initiative | Purpose |
|---|---|
| **IndiaAI Mission** (approved 2024) | National programme for AI computing infrastructure, datasets, startups, skilling and safe and trusted AI |
| **Bhashini** | National language translation platform: speech and text translation across Indian languages |
| **AI in agriculture advisories** | Chatbots, crop-disease detection apps and weather-based advisories for farmers |
| **AI in healthcare screening** | AI-assisted screening of X-rays, retinal images and other tests to support doctors, especially where specialists are few |
| **Drone policy (Drone Rules 2021, Digital Sky)** | Easier permission for drone use in agriculture, mapping and delivery |

:::note Case study (AI drone in agriculture)
A farmer's 10-acre field is surveyed by a drone carrying a multispectral camera. AI software converts the images into a crop-health map (for example using the NDVI vegetation index) and highlights two small patches with stressed plants. Instead of spraying the whole field, the spraying drone treats only those patches. Result: less pesticide and water, lower cost, less chemical run-off, and the problem is caught early. This combines **drones, IoT data, computer vision and decision making**: all topics of this course.
:::

## 5.5.9 Challenges in adopting AI in industry

| Challenge | Description | Possible solution |
|---|---|---|
| Data quality and availability | Poor, biased or insufficient data gives poor models | Data collection plans, cleaning, data sharing standards |
| Skills gap | Shortage of AI-skilled engineers | Training, no-code/low-code tools, partnerships |
| Cost and infrastructure | GPUs, cloud and integration costs | AIaaS, start with pilot projects, measure ROI |
| Trust and explainability | Users and regulators need to understand decisions | Explainable AI, human oversight, documentation |
| Privacy, security and regulation | Sensitive data (health, finance) must be protected | Anonymisation, consent, compliance with laws (DPDP Act) |
| Integration with existing systems | Legacy software and processes | APIs, gradual rollout, change management |

## 5.5.10 Discussion questions (with hints)

:::panel
1. Choose one sector (healthcare, agriculture, education ...) and design an AI solution for a problem in your area. Hint: state the problem, data needed, AI technique, users, and risks.
2. Would you trust a fully autonomous car today? Discuss safety, responsibility and current limitations.
3. Compare a no-code tool (Teachable Machine) and Python code for building an image classifier: what does each make easy or hard?
4. List the sensors and AI functions needed for a drone that sprays pesticide only on diseased plants.
5. How can AI help in multidisciplinary research at your college (for example, in civil, mechanical or biotechnology projects)?
:::

# Quick Revision

:::panel
- Robot: senses, processes and acts; components: sensors, controller, actuators, manipulator/end effector, power, locomotion. Types: industrial, cobots, mobile, humanoid, medical, service, exploration, aerial.
- AI in robotics: computer vision, path planning, SLAM, ML/RL, NLP, decision making; sense-perceive-plan-act-learn loop.
- Drones (UAVs): multirotor, fixed-wing, hybrid; flight controller, IMU, GPS, ESCs, camera payloads. AI: autonomous navigation, obstacle avoidance, object tracking, image analysis, swarms. India: Drone Rules 2021.
- No-code AI: build models with GUIs, no coding (Teachable Machine, AI Builder, AutoML). Low-code AI: visual tools + some code (Azure ML designer, KNIME, RapidMiner, PyCaret). Faster, cheaper, wider access; less control.
- Healthcare: imaging, drug discovery, personalised care. Finance: fraud, credit, trading. Retail: recommendations, forecasting. Agriculture: monitoring, disease detection, precision farming. Education: adaptive learning, tutoring. Transport: autonomous vehicles, traffic. Research: data analysis, simulation, self-driving labs.
:::

# 5.6 Important Exam Questions

:::panel
1. What is a robot? Explain its components and types.
2. Explain how AI is applied in robotics with examples.
3. What are drones? Explain the components of a drone and how AI is used in drones.
4. Explain the applications of AI-enabled drones.
5. What is no-code AI? Explain with examples, advantages and limitations.
6. Differentiate between no-code, low-code and traditional AI development.
7. Explain the applications of AI in healthcare and finance.
8. Explain the applications of AI in retail and agriculture.
9. Explain the applications of AI in education and transportation.
10. Explain the role of AI in experimentation and multi-disciplinary research.
:::

// Project kits: every mini and major project of the /projects/ page, by domain.
// Prices are set here only: one price for each kind of kit (in rupees). `price` on a single project overrides it.
export const PRICES = {
  mini: { software: 1499, hardware: 2999 },
  major: { software: 5999, hardware: 11999 }
};
export type Size = keyof typeof PRICES;
export type Kind = keyof (typeof PRICES)['mini'];
export interface Project { id: string; title: string; about: string; tools: string; size: Size; kind: Kind; price: number; }

// One line for each project: M or J (mini or major) + S or H (software or hardware kit) | title | what it does | tools
const list = (text: string): Project[] =>
  text.trim().split('\n').map((line) => {
    const [type, title, about, tools, price] = line.split('|').map((x) => x.trim());
    const size: Size = type[0] === 'M' ? 'mini' : 'major', kind: Kind = type[1] === 'H' ? 'hardware' : 'software';
    return { id: title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''), title, about, tools, size, kind, price: price ? +price : PRICES[size][kind] };
  });

export const domains: { id: string; name: string; branches: string; icon: string; projects: Project[] }[] = [
  {
    id: 'ai-ml', name: 'AI and Machine Learning', branches: 'CSE, ISE, AI & ML', icon: 'brain', projects: list(`
MS | Handwritten Digit Reader | Draw a digit on the screen and a neural network tells which one it is | Python, TensorFlow, Tkinter
MS | Spam Message Filter | Sorts messages into spam and normal, and shows the words that decided it | Python, scikit-learn, Flask
MS | Crop Suggestion System | Suggests a crop from soil values, rainfall and temperature | Python, scikit-learn, Flask
MS | Face Mask Check | Finds faces in a camera picture and marks who wears a mask | Python, OpenCV, MobileNet
JS | Plant Leaf Disease Detection | Names the disease from a photo of the leaf and suggests what to do | Python, CNN, Flask, Android view
JS | Sign Language to Text | Reads hand signs from a camera and writes them as words | Python, MediaPipe, LSTM
JS | Driver Drowsiness Alert | Watches the eyes and mouth of the driver and rings an alarm in time | Python, OpenCV, dlib
JS | Question Answering over College Documents | Answers students' questions from the college's own PDF files and shows the page | Python, embeddings, vector search`)
  },
  {
    id: 'data-science', name: 'Data Science and Analytics', branches: 'CSE, ISE, Data Science', icon: 'chart', projects: list(`
MS | Student Result Analysis | Finds weak subjects and pass trends from a marks sheet | Python, Pandas, Plotly
MS | House Price Estimate | Estimates the price of a house from area, place and rooms | Python, regression, Streamlit
MS | Air Quality Dashboard | Shows city air quality on charts and a map, day by day | Python, Pandas, Streamlit
MS | Movie Suggestion Engine | Suggests films from what similar viewers liked | Python, collaborative filtering
JS | Customer Loss Prediction | Finds customers who may leave soon and the reasons behind it | Python, XGBoost, SHAP, Flask
JS | Sales Forecasting System | Predicts next month's sales for each product and warns about low stock | Python, time series, Streamlit
JS | Traffic Flow Analysis | Predicts busy roads and hours from past traffic counts | Python, Spark, LSTM
JS | Health Risk Prediction | Estimates the risk of diabetes and heart disease, for study use only | Python, ensemble models, Flask`)
  },
  {
    id: 'web-app', name: 'Web and Mobile Apps', branches: 'CSE, ISE and all branches', icon: 'laptop', projects: list(`
MS | College Event Booking | Students see events and book a seat; the organiser gets the list | HTML, JavaScript, Node.js, MongoDB
MS | Library Management System | Issues and returns books, counts the fine, finds a book quickly | Java, MySQL
MS | Expense Splitter | Friends add bills and see who has to pay whom | React, Node.js
MS | Blood Donor Finder | Finds donors of a blood group near a place | PHP, MySQL
JS | Online Exam Portal | Timed tests, question bank, automatic marks and reports | React, Node.js, MongoDB
JS | Hostel Management App | Room booking, leave requests, complaints and mess bills | Flutter, Firebase
JS | Hospital Appointment System | Patients book a time, doctors see the day's list and history | Spring Boot, React, MySQL
JS | Campus Placement Portal | Companies, eligible students, applications and results in one place | MERN stack`)
  },
  {
    id: 'cyber', name: 'Cyber Security', branches: 'CSE, ISE, Cyber Security', icon: 'check', projects: list(`
MS | Password Strength Checker | Shows how strong a password is and why, without storing it | Python, Flask
MS | File Encryption Tool | Locks and unlocks files with a key | Python, AES
MS | Hidden Message in an Image | Hides text inside a picture and reads it back | Python, LSB steganography
JS | Phishing Website Detection | Tells from the address and the page if a site is fake | Python, machine learning, browser add-on
JS | Network Intrusion Detection | Finds attack traffic in network records and shows alerts | Python, deep learning, open data set
JS | Secure File Sharing | Files are encrypted before upload and opened only by chosen people | Node.js, AES, RSA
JS | Malware Family Classification | Sorts sample records into malware families from their features, no live malware | Python, machine learning`)
  },
  {
    id: 'cloud-blockchain', name: 'Cloud and Blockchain', branches: 'CSE, ISE', icon: 'layers', projects: list(`
MS | Serverless Notes App | A notes app that runs without a server of its own | Cloud functions, JavaScript
MS | Automatic Website Deployment | Tests and publishes a site on every change | Docker, GitHub Actions
MS | Simple Blockchain | Builds blocks, mines them and shows what happens when one is changed | Python, Flask
JS | Certificate Verification on Blockchain | Colleges issue certificates that anybody can check | Solidity, Ethereum test network, React
JS | Transparent Voting for Clubs | One member, one vote, and a result everybody can check | Solidity, React
JS | Auto-Scaling Web Service | Adds and removes servers with the load and shows the cost | Kubernetes, Docker, Grafana
JS | Food Supply Tracking | Follows a product from the farm to the shop | Hyperledger Fabric, Node.js`)
  },
  {
    id: 'iot', name: 'Internet of Things', branches: 'ECE, CSE, EEE', icon: 'radio', projects: list(`
MH | Smart Dustbin | The lid opens by itself and a message comes when the bin is full | Arduino, ultrasonic sensor, servo
MH | Plant Watering System | Waters the plant when the soil is dry | NodeMCU, soil sensor, pump
MH | Gas Leak Alarm | Finds a gas leak, rings and sends a message | NodeMCU, MQ-2 sensor
MH | Home Lights from the Phone | Switches lights and a fan from a phone | ESP32, relay, web page
JH | Smart Farming System | Measures soil, weather and water tank and controls the pump from anywhere | ESP32, sensors, cloud dashboard
JH | Patient Health Monitor | Shows pulse, oxygen and temperature live, for study use only | ESP32, MAX30102, cloud dashboard
JH | Smart Parking System | Shows free places at the gate and on the phone | ESP32, IR sensors, web app
JH | Water Quality Monitor | Measures pH, turbidity and temperature of a tank or lake | ESP32, pH sensor, LoRa`)
  },
  {
    id: 'embedded-robotics', name: 'Embedded Systems and Robotics', branches: 'ECE, EEE, Mechanical', icon: 'cog', projects: list(`
MH | Line Following Robot | Follows a black line without help | Arduino, IR sensors, motor driver
MH | Obstacle Avoiding Robot | Sees an obstacle and takes another way | Arduino, ultrasonic sensor
MH | Digital Door Lock | Opens with a keypad code or a card | Arduino, RFID, solenoid lock
MH | Bluetooth Controlled Car | Driven from a phone | Arduino, HC-05, motor driver
JH | Fire Fighting Robot | Finds a flame, moves there and sprays water | Arduino Mega, flame sensors, pump
JH | Pick and Place Robotic Arm | Picks parts and sorts them by colour | Arduino, servo motors, colour sensor
JH | Accident Alert System for Vehicles | Feels a crash and sends the place by message | Microcontroller, accelerometer, GPS, GSM
JH | Warehouse Robot | Carries small loads along a marked path and avoids people | Raspberry Pi, camera, motor driver`)
  },
  {
    id: 'vlsi-dsp', name: 'VLSI, Signal Processing and Communication', branches: 'ECE', icon: 'radio', projects: list(`
MS | 8-Bit ALU Design | Adds, subtracts and compares, with a full test bench | Verilog, simulation
MS | Traffic Light Controller | A state machine for a four-way junction | Verilog, simulation
MS | Noise Removal from Speech | Cleans a noisy voice recording with digital filters | MATLAB or Python
MS | Digital Modulation Compared | Error rate of ASK, FSK and PSK in noise | MATLAB or Python
JS | 32-Bit RISC-V Processor | A small five-stage processor that runs its own test programs | Verilog, simulation, synthesis report
JS | Low Power Multiplier | Compares area, delay and power of three multipliers | Verilog, synthesis tool
JS | OFDM Link Simulation | Sends data over a fading channel and measures the errors | MATLAB
JS | Microstrip Patch Antenna | Design and simulation of a 2.4 GHz antenna | Antenna simulation software`)
  },
  {
    id: 'electrical', name: 'Power, Solar and Electric Vehicles', branches: 'EEE', icon: 'zap', projects: list(`
MH | Solar Mobile Charger | Charges a phone from a small panel at a steady voltage | Solar panel, buck converter
MH | Automatic Street Light | Light comes on in the dark and grows bright when someone passes | LDR, PIR sensor, LED driver
MH | Over Voltage and Under Voltage Cut-off | Switches the load off when the voltage is not safe | Microcontroller, relay, low voltage demo
MS | Buck Converter Design | Design, simulation and ripple check of a DC converter | MATLAB Simulink
JH | Dual Axis Solar Tracker | Turns the panel to the sun and records the extra energy | LDR sensors, servo motors, microcontroller
JH | Battery Management System | Watches voltage, current and temperature and balances the cells | Microcontroller, current sensor, Li-ion cells
JS | Maximum Power Point Tracking | Compares two tracking methods under changing sunlight | MATLAB Simulink
JS | Speed Control of a BLDC Motor | Closed loop drive for an electric vehicle, with load changes | MATLAB Simulink`)
  },
  {
    id: 'mechanical', name: 'Mechanical', branches: 'Mechanical', icon: 'cog', projects: list(`
MS | Connecting Rod Analysis | 3D model and stress check for two materials | CAD, finite element software
MS | Heat Sink Comparison | Cooling of three fin shapes compared | CAD, CFD software
MS | Gear Box Design | Two-stage gear box with calculations and drawings | CAD, spreadsheet
MH | Hydraulic Lift Model | Small scissor lift moved by syringes | Mild steel or acrylic, syringes
JH | Pedal Powered Water Pump | Lifts water without electricity; flow and effort are measured | Cycle parts, centrifugal pump
JH | Automatic Pneumatic Bumper | Brakes and moves the bumper out before a crash | Pneumatic cylinder, sensor, frame
JH | Natural Fibre Composite Study | Makes plates of natural fibre and tests strength and impact | Epoxy, jute or sisal, lab tests
JS | Wind Turbine Blade Study | Air flow over a small blade at different angles | CAD, CFD software`)
  },
  {
    id: 'civil', name: 'Civil', branches: 'Civil', icon: 'building', projects: list(`
MS | Planning of a House | Plan, section, elevation and cost of a two-storey house | CAD, spreadsheet
MS | Rainwater Harvesting Plan | Tank size and cost for a college building | Rain data, spreadsheet, CAD
MS | Traffic Study of a Junction | Counts vehicles and suggests a better signal time | Field count, spreadsheet
MH | Paver Blocks with Plastic Waste | Makes blocks and compares strength with normal ones | Moulds, plastic waste, lab tests
JS | Design of a Multi-Storey Building | Loads, analysis and design of a G+4 building | Structural analysis software, CAD
JS | Water Supply Network of a Village | Pipe sizes and pressures for the next thirty years | EPANET, survey data
JS | Flood Risk Map | Marks places that may flood, from height and rain data | QGIS, open satellite data
JH | Concrete with Fly Ash and GGBS | Strength and cost of three mixes against normal concrete | Cubes, cylinders, lab tests`)
  }
];

export const allProjects = domains.flatMap((d) => d.projects);
export const rupees = (n: number) => '₹' + n.toLocaleString('en-IN');

---
code: 1BAIA103
subject: Introduction to AI and Applications
scheme: VTU 2025 Scheme
module: 4
title: Trends in AI
syllabus: Trends in AI: AI and ethical concerns, AI as a Service (AIaaS), recent trends in AI, expert system, Internet of Things, Artificial Intelligence of Things (AIoT). (Textbook 1: Reema Thareja, Artificial Intelligence: Beyond Classical AI: Ch. 8 (8.1, 8.2, 8.4), Ch. 9 (9.1-9.3))
---

# 4.1 AI and Ethical Concerns

As AI systems make or influence decisions about jobs, loans, medical care, policing and information, their **ethical impact** becomes as important as their accuracy. **AI ethics** is the set of principles that guide the responsible design, development and use of AI so that it benefits people and avoids harm.

## 4.1.1 Major ethical concerns

| Concern | Description | Example |
|---|---|---|
| **Bias and fairness** | AI learns patterns from data; if the data reflects historical discrimination, the AI repeats or amplifies it | A hiring model that favours one gender because past hires were mostly that gender; face recognition less accurate for darker skin tones |
| **Transparency and explainability** | Complex models (deep networks) are "black boxes"; people affected cannot understand why a decision was made | A loan rejected with no explanation |
| **Privacy and surveillance** | AI needs large amounts of personal data; facial recognition and tracking can enable mass surveillance | Data collected by apps used without informed consent |
| **Accountability** | When AI causes harm, it is unclear who is responsible: developer, deployer or user | An accident involving a self-driving car |
| **Safety and reliability** | AI can fail in unexpected situations or be attacked (adversarial examples, data poisoning) | A small sticker making a vision system misread a stop sign |
| **Misinformation and deepfakes** | Generative AI can create realistic fake images, voices and videos | Fake videos of public figures; voice-cloning scams |
| **Job displacement** | Automation can replace routine jobs faster than workers can retrain | Data entry, call centres, some manufacturing |
| **Intellectual property** | Questions about training on copyrighted works and ownership of AI-generated content | Disputes over AI-generated art and text |
| **Environmental impact** | Training and running large models uses large amounts of energy and water | Data-centre electricity demand |
| **Autonomous weapons** | AI-controlled weapons raise questions about human control over life-and-death decisions | Lethal autonomous drones |

:::note Case study (bias in hiring)
In 2018 it was widely reported that a large technology company stopped using an experimental AI recruiting tool after finding that it **downgraded résumés that mentioned women's activities**, because it had learned from ten years of past hiring data dominated by male applicants. Lesson: **biased data produces biased AI**; models must be tested for fairness across groups before use, and humans must stay accountable for decisions.
:::

**AI and jobs:** AI changes work rather than simply removing it. Routine, repetitive tasks are most exposed, while new roles appear and many jobs are **augmented** (AI handles part of the task and the person handles judgement and people).

| More exposed to automation | Augmented by AI | New or growing roles |
|---|---|---|
| Data entry, basic bookkeeping | Doctors (AI reads scans; doctor decides) | Machine-learning engineer, data scientist |
| Routine customer-support queries | Teachers (AI personalises practice) | Prompt engineer, AI trainer and data annotator |
| Simple quality checks on production lines | Engineers and programmers (coding assistants) | AI ethics and governance specialist |
| Basic translation and transcription | Lawyers and analysts (AI searches documents) | Robotics and AIoT technician |

## 4.1.2 Principles of responsible AI

Most guidelines (OECD, UNESCO, the EU, India's NITI Aayog "Responsible AI" principles) share these principles:

:::fig Principles of responsible AI
type: cards
cols: 4
Fairness | no unjust discrimination; test for bias | blue
Transparency | explain how and why decisions are made | cream
Privacy and security | protect personal data; consent | green
Accountability | clear human responsibility; audits | pink
Safety and robustness | reliable, tested, secure against misuse | lav
Human oversight | humans can review and override AI | grey
Inclusiveness | benefits for all; accessible design | blue
Sustainability | efficient models; environmental care | green
:::

**A responsible-AI checklist for developers:**

- **Data:** Is the training data representative of all user groups? Was it collected with consent? Is personal data minimised and protected?
- **Fairness:** Has accuracy been compared across groups (gender, region, language, age)?
- **Transparency:** Can the system explain its decisions? Do users know they are interacting with AI?
- **Safety:** Has it been tested on unusual inputs and attacks? Is there a fallback when it is unsure?
- **Oversight:** Can a human review, correct or override important decisions? Is there a way for users to complain?
- **Monitoring:** Is performance checked after deployment, since data and behaviour change over time?

**Regulation:** the **EU AI Act** (adopted 2024) classifies AI systems by risk (unacceptable, high, limited, minimal) and sets strict obligations for high-risk uses; India's **Digital Personal Data Protection Act, 2023** governs the use of personal data. Organisations also use **ethics review boards, bias audits, model documentation (model cards) and explainable AI (XAI) tools**.

## 4.1.3 Impact of AI in different fields

| Field | How AI helps | What needs care |
|---|---|---|
| **Medical** | Reads X-rays and scans, warns early about diseases, speeds up the search for new medicines | A wrong result can harm a patient, so the doctor takes the final decision; patient data must stay private |
| **Automotive** | Driver assistance (lane keeping, automatic braking), self-driving research, finding faults before a breakdown | Who is responsible after an accident; safety in rain, fog and heavy traffic |
| **Cyber security** | Finds unusual activity, spam and new malware quickly, and works day and night | Attackers also use AI, for example for fake mails and cloned voices; false alarms |
| **Legal** | Searches old cases, checks contracts and summarises long documents | It can invent cases that do not exist, so a lawyer must check every reference; bias in the data |

# 4.2 AI as a Service (AIaaS)

**AI as a Service (AIaaS)** means **AI capabilities delivered over the cloud on a pay-as-you-use basis**, so that companies and developers can add AI to their products **without building and training models or buying expensive hardware** themselves. It is offered by cloud providers such as **Amazon Web Services (SageMaker, Rekognition, Comprehend), Google Cloud (Vertex AI, Vision AI), Microsoft Azure (Azure AI services, Azure Machine Learning), IBM watsonx** and by model providers through APIs (OpenAI, Anthropic, Google Gemini).

## 4.2.1 Types of AIaaS

| Type | Description | Examples |
|---|---|---|
| **Bots and digital assistants** | Ready-made chatbots and virtual agents for customer service | Dialogflow, Azure Bot Service, Amazon Lex |
| **Application programming interfaces (APIs)** | Pre-trained models called over the internet for specific tasks | Vision (object/face detection, OCR), speech-to-text, translation, sentiment analysis, LLM text generation |
| **Machine learning platforms** | Managed environments to build, train and deploy custom models, including **AutoML** | Amazon SageMaker, Google Vertex AI, Azure Machine Learning |
| **Data labelling and preparation** | Services that clean and label data for training | Amazon SageMaker Ground Truth |
| **Fully managed AI solutions** | Industry-specific AI products | Fraud detection, document processing, recommendation engines |

:::fig How AIaaS is used
type: flow
Your application | website, app, IoT device | blue
API call | sends data (image, text, audio) | cream
Cloud AI service | pre-trained or custom model | green
Result | labels, text, predictions | pink
:::

| Task | Typical AIaaS service | Use case |
|---|---|---|
| Image and video analysis | Vision APIs (object/face detection, OCR) | Reading number plates, scanning invoices |
| Speech | Speech-to-text and text-to-speech APIs | Voice assistants, captions, IVR systems |
| Language | Translation, sentiment, entity extraction, LLM text generation | Multilingual chat support, review analysis, summarisation |
| Prediction | AutoML / ML platforms | Sales forecasting, churn prediction |
| Recommendation | Recommendation engines | E-commerce product suggestions |
| Document processing | Form and document AI | Extracting data from forms and receipts |

## 4.2.2 Advantages and disadvantages

| Advantages | Disadvantages |
|---|---|
| **Low upfront cost:** pay only for usage; no GPUs or specialists needed to start | **Recurring costs** can grow with heavy use |
| **Fast deployment:** add AI features in days | **Data privacy and security:** data is sent to a third party |
| **Scalability:** cloud handles more users automatically | **Vendor lock-in:** hard to switch providers |
| **Access to state-of-the-art models** maintained by experts | **Less control and transparency** over how the model works |
| **Easy to use** with documentation and SDKs | **Dependence on internet** and the provider's availability |

# 4.3 Recent Trends in AI

- **Generative AI:** models that create new content: **large language models** (ChatGPT, Gemini, Claude, Llama) for text and code; **diffusion models** for images (DALL-E, Midjourney, Stable Diffusion); and audio, music and video generation.
- **Multimodal AI:** single models that understand and generate several types of data (text, images, audio, video) together.
- **AI agents:** systems that plan and carry out multi-step tasks using tools (web search, code execution, calendars, other software), not just answer questions.
- **Small and efficient models; edge AI / TinyML:** compact models running on phones, laptops and microcontrollers for privacy, low latency and offline use.
- **Explainable AI (XAI):** techniques (feature importance, SHAP, LIME, attention maps) that explain model decisions.
- **Federated learning:** models trained across many devices without collecting the raw data centrally (used for phone keyboards), protecting privacy.
- **AI in cybersecurity:** detecting intrusions, malware and fraud; and, on the other side, AI-powered attacks (phishing, deepfakes).
- **AI for science:** protein structure prediction (AlphaFold), drug and materials discovery, weather and climate forecasting.
- **Responsible and regulated AI:** governance frameworks, AI safety research, watermarking of AI-generated content.
- **AI in everyday products:** AI copilots in office software, coding assistants, smartphone cameras, cars and home devices.

## 4.3.1 How generative AI works (in brief)

| Model family | How it works | Produces |
|---|---|---|
| **Large language models (Transformers)** | Trained on huge text collections to predict the next token; the **attention** mechanism relates every word to every other word in the context; then instruction-tuned and aligned with human feedback | Text, code, answers, summaries |
| **Diffusion models** | Learn to remove noise step by step; generation starts from random noise and gradually "denoises" it into an image guided by the text prompt | Images, video |
| **Generative adversarial networks (GANs)** | A generator creates fakes and a discriminator tries to tell real from fake; both improve by competing | Realistic faces, image enhancement |
| **Speech and audio models** | Learn mappings between text and sound | Text-to-speech, voice cloning, music |

**Limitations of generative AI:** hallucinations (plausible but false content), bias, lack of up-to-date knowledge, copyright questions, misuse for deepfakes and misinformation, high computing cost. **Detecting and countering deepfakes:** check the source, look for inconsistencies (lighting, lip-sync, unnatural blinking), use detection tools and content-provenance labels or watermarks, and verify with trusted news sources.

# 4.4 Expert Systems

## 4.4.1 Introduction

An **expert system** is an AI program that **imitates the decision-making ability of a human expert** in a narrow domain, using a **knowledge base of facts and rules** obtained from experts and an **inference engine** that reasons with them. Expert systems were the first commercially successful form of AI (1970s-1980s).

**Famous expert systems:** **MYCIN** (Stanford, 1970s) diagnosed blood infections and recommended antibiotics; **DENDRAL** identified chemical structures from mass-spectrometry data; **XCON (R1)** configured DEC computer systems; **PROSPECTOR** helped in mineral exploration.

## 4.4.2 Components of an expert system

:::fig Architecture of an expert system
type: hub
lefttitle: Experts and users
righttitle: Output
left: Domain expert, Knowledge engineer, User
center: User interface | questions and answers in user-friendly form | cream
center: Inference engine | applies rules: forward or backward chaining | green
center: Knowledge base | facts and IF-THEN rules | blue
right: Advice / diagnosis, Explanation of the result
:::

- **Knowledge base:** domain knowledge as **facts** and **IF-THEN rules** (production rules), collected from experts.
- **Inference engine:** the "brain": applies the rules to the facts to draw conclusions, using **forward chaining** or **backward chaining**.
- **User interface:** lets non-expert users enter information and receive advice.
- **Explanation facility:** explains **how** a conclusion was reached and **why** a question is asked, which builds trust.
- **Knowledge acquisition module:** helps the **knowledge engineer** add and update knowledge from experts.
- **Working memory:** holds the facts of the current case.

## 4.4.3 Forward and backward chaining

- **Forward chaining (data-driven):** starts from the **known facts**, applies every rule whose IF part is satisfied, adds the new conclusions as facts, and repeats until a goal is reached or no rule applies. Used for **prediction, monitoring and planning**.
- **Backward chaining (goal-driven):** starts from a **goal (hypothesis)** and works backwards, looking for rules that conclude the goal and then trying to prove their conditions (sub-goals) from facts. Used for **diagnosis**.

:::note Example 1 (forward and backward chaining)
Rules: R1: IF fever AND cough THEN flu-suspected.  R2: IF flu-suspected AND body-ache THEN advise-flu-test.  R3: IF rash THEN allergy-suspected.
Facts: fever, cough, body-ache.
**Forward chaining:** R1 fires (fever, cough) ⇒ add flu-suspected. R2 fires (flu-suspected, body-ache) ⇒ add **advise-flu-test**. R3 does not fire (no rash).
**Backward chaining** (goal: advise-flu-test?): R2 concludes it, needing flu-suspected and body-ache. body-ache is a fact; flu-suspected is a sub-goal: R1 concludes it, needing fever and cough, both facts. Goal **proved**.
:::

**Development of an expert system:** (1) identify the problem and check that an expert system is suitable; (2) **knowledge acquisition**: the knowledge engineer interviews experts and studies documents; (3) **knowledge representation** as rules or frames; (4) build a prototype using an **expert system shell** (an empty system with an inference engine and interface, e.g. CLIPS); (5) test with real cases and refine; (6) deploy and maintain the knowledge base.

## 4.4.4 Advantages and limitations

| Advantages | Limitations |
|---|---|
| Preserve and share **scarce expert knowledge** | Knowledge acquisition from experts is slow and difficult ("knowledge bottleneck") |
| Consistent, available 24 × 7, fast | No common sense; cannot handle situations outside its rules |
| Can **explain** their reasoning | Do not learn by themselves; manual updating |
| Reduce cost of expert consultation; useful for training | Hard to maintain when rules grow into thousands |

| Feature | Conventional program | Expert system | Human expert |
|---|---|---|---|
| Knowledge | Mixed with the code (algorithm) | Separate knowledge base of rules | In the expert's mind (experience) |
| Reasoning | Fixed procedure | Inference engine over rules; can handle incomplete data | Intuition, common sense, judgement |
| Explanation | Usually none | Explains how and why | Can explain, but may be inconsistent |
| Changes | Rewrite and recompile code | Add or edit rules | Learns continuously |
| Availability | Always | Always, consistent | Limited, can be tired or absent |

**Applications:** medical diagnosis support, fault diagnosis of machines and networks, loan and insurance approval, tax and legal advice, crop-disease advisory systems, configuration of products.

# 4.5 Internet of Things (IoT)

The **Internet of Things (IoT)** is a network of **physical objects ("things") embedded with sensors, actuators, software and connectivity**, which collect and exchange data over the internet and can be monitored and controlled remotely. Examples: smart lights and plugs, fitness bands, smart meters, connected cars, soil-moisture sensors, industrial machine monitors.

:::fig IoT architecture (layers)
type: layers
labelw: 120
Application layer | dashboards, mobile apps, alerts, analytics | pink
Processing layer | cloud or edge servers: storage, analysis | green
Network layer | Wi-Fi, Bluetooth, Zigbee, LoRaWAN, 4G/5G, gateways | cream
Perception (device) layer | sensors (temperature, motion, light) and actuators | blue
:::

| Protocol / technology | Range and power | Typical IoT use |
|---|---|---|
| Wi-Fi | Tens of metres; higher power | Home devices, cameras |
| Bluetooth Low Energy (BLE) | About 10-50 m; very low power | Wearables, beacons |
| Zigbee / Thread | Short range; low power; mesh networking | Smart lights, sensors in homes |
| LoRaWAN | Several km; very low power, low data rate | Agriculture, smart meters, city sensors |
| Cellular (4G/5G, NB-IoT) | Wide area | Vehicles, remote equipment |
| MQTT | Lightweight publish-subscribe messaging protocol | Sending sensor data to brokers/cloud |
| HTTP / CoAP | Web protocols (CoAP for constrained devices) | REST APIs for devices |

**Characteristics:** connectivity, sensing, unique identity of devices, large scale, real-time data, remote control. **Challenges:** security and privacy (many devices are poorly protected), interoperability between vendors, power (battery life), and handling the huge volume of data, which is where AI becomes essential.

# 4.6 Artificial Intelligence of Things (AIoT)

**AIoT** is the combination of **AI with IoT**: IoT devices provide the **data** (the "senses"), and AI provides the **intelligence** (the "brain") to analyse that data and **make decisions automatically**, often in real time. AI can run **in the cloud** or directly **on the device or a nearby gateway (edge AI)**.

:::fig From IoT to AIoT
type: flow
Sensors | collect data continuously | blue
Edge device / gateway | pre-processing; on-device AI for fast decisions | cream
Cloud AI | large-scale analysis, learning, prediction | green
Action | actuators respond; users alerted | pink
:::

| IoT alone | AIoT |
|---|---|
| Collects and transmits data; follows fixed rules (if temperature > 30 °C, switch on fan) | Learns patterns and predicts (learns the user's routine; pre-cools the room before they arrive) |
| Humans analyse dashboards | AI analyses data automatically and acts |
| Reactive | Predictive and adaptive |

| Feature | Cloud AI | Edge AI (on device or gateway) |
|---|---|---|
| Where the model runs | Remote data centres | On the sensor device, phone or nearby gateway |
| Latency | Higher (network round trip) | Very low: real-time decisions |
| Internet needed | Yes | Can work offline |
| Privacy | Raw data leaves the site | Data can stay local |
| Computing power | Very large models possible | Limited; needs small, efficient models (TinyML) |
| Typical use | Training models, long-term analytics, dashboards | Instant actions: braking, alarms, face unlock, anomaly detection |

**Applications of AIoT:**

- **Smart homes:** assistants that learn routines, smart thermostats, security cameras that recognise familiar faces.
- **Smart manufacturing (Industry 4.0):** **predictive maintenance** (AI detects abnormal vibration or temperature before a machine fails), automated quality inspection with cameras.
- **Smart cities:** adaptive traffic signals, smart parking, waste collection routing, pollution monitoring.
- **Healthcare:** wearables that detect irregular heartbeats or falls and alert doctors; remote patient monitoring.
- **Agriculture:** soil and weather sensors with AI deciding irrigation; drone images analysed for crop disease.
- **Retail and logistics:** smart shelves, cashier-less stores, fleet tracking with route optimisation.
- **Energy:** smart grids balancing supply and demand; smart meters detecting wastage.

**Benefits:** real-time decisions, reduced downtime and costs, energy savings, better user experiences. **Challenges:** device security, privacy of continuous data, limited computing power and battery on devices, interoperability, and the cost of deployment.

:::note Example 2 (AIoT predictive maintenance)
A factory motor has a vibration sensor sending readings every second. Instead of a fixed alarm threshold, an AI model learns the normal vibration pattern and detects a gradual rise that indicates bearing wear about two weeks before failure. Maintenance is scheduled during a planned stop, avoiding an unplanned breakdown. This is AIoT: **IoT sensing + AI prediction + automatic action (a maintenance work order)**.
:::

## 4.6.1 Practice exercises (with answers)

:::panel
1. Rules: R1: IF leaves-yellow AND soil-wet THEN overwatering. R2: IF overwatering THEN reduce-irrigation. Facts: leaves-yellow, soil-wet. What does forward chaining conclude? Answer: overwatering (R1), then reduce-irrigation (R2).
2. For the same rules, prove the goal reduce-irrigation by backward chaining. Answer: R2 needs overwatering; R1 needs leaves-yellow and soil-wet, both facts, so the goal is proved.
3. A hospital wants to use a cloud vision API to read X-rays. List two benefits and two risks of using AIaaS here. Answer: benefits: no need to train a model, quick and scalable; risks: patient-data privacy, dependence on the provider (and the need for doctors to verify results).
4. A smart-home system switches on the fan when the temperature exceeds 30 °C. Is this IoT or AIoT? How would you make it AIoT? Answer: IoT (fixed rule); it becomes AIoT if it learns the user's comfort pattern and schedule and pre-cools the room automatically.
5. Give one example each of bias, privacy and accountability problems in AI. Answer: biased hiring model; face data collected without consent; unclear responsibility when a self-driving car crashes.
:::

# Quick Revision

:::panel
- AI ethics concerns: bias, lack of transparency, privacy, accountability, safety, deepfakes, job loss, IP, energy use, autonomous weapons.
- Responsible AI: fairness, transparency, privacy, accountability, safety, human oversight, inclusiveness, sustainability; EU AI Act (risk-based), India's DPDP Act 2023.
- AIaaS: cloud AI on pay-per-use (AWS, Google Cloud, Azure, IBM, LLM APIs); types: bots, APIs, ML platforms/AutoML, data labelling, managed solutions. Pros: low cost, speed, scale; cons: recurring cost, privacy, lock-in, less control.
- Trends: generative AI, multimodal, agents, edge AI/TinyML, XAI, federated learning, AI in cybersecurity and science, regulation.
- Expert system: knowledge base + inference engine + user interface + explanation facility + knowledge acquisition; MYCIN, DENDRAL, XCON. Forward chaining (data → conclusion), backward chaining (goal → facts).
- IoT: connected sensors/actuators; layers: perception, network, processing, application.
- AIoT: IoT data + AI decisions (cloud or edge); predictive maintenance, smart homes, cities, healthcare, agriculture.
:::

# 4.7 Important Exam Questions

:::panel
1. Discuss the ethical concerns of AI with examples.
2. Explain the principles of responsible AI.
3. Explain the impact of AI in the medical, automotive, cyber security and legal fields.
4. What is AI as a Service? Explain its types, advantages and disadvantages.
5. Write a note on recent trends in AI.
6. What is an expert system? Explain its architecture with a neat diagram.
7. Explain forward and backward chaining with an example.
8. Give the advantages, limitations and applications of expert systems.
9. What is IoT? Explain its layered architecture.
10. What is AIoT? How does it differ from IoT? Explain its applications.
:::

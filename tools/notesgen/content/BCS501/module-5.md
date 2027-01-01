---
code: BCS501
subject: Software Engineering and Project Management
scheme: VTU 2022 Scheme
module: 5
title: Software Quality and Project Estimation
syllabus: Software quality: introduction, the place of software quality in project planning, importance of software quality, defining software quality, software quality models, product versus process quality management. Software project estimation: observations on estimation, decomposition techniques, empirical estimation models. (Texts: 1. Roger S. Pressman, Software Engineering: A Practitioner’s Approach, 7th edition; 2. Bob Hughes, Mike Cotterell and Rajib Mall, Software Project Management, 6th edition)
---

# 5.1 Introduction to Software Quality

Everyone agrees that quality is good, but few people can say exactly what quality means for a piece of software. "The program should be good" cannot be checked. A project manager needs qualities that can be **defined, measured and tested**. This module answers three questions:

1. Where does quality come in the project plan?
2. How can quality be defined and measured?
3. How can we estimate the size, effort and cost of the software?

# 5.2 The Place of Software Quality in Project Planning

Quality is a concern in every step of a project, but some steps of the **Step Wise** planning method give it special attention.

:::fig Quality in the steps of project planning
type: draw
size: 460 93.6
poly 8 43.6 84 43.6 84 87.6 8 87.6 thin fill=blue
text 46 71.8 "Step 1" center size=6.6
text 46 63.2 "scope and" center size=6.6
text 46 54.6 "objectives" center size=6.6
poly 98 43.6 174 43.6 174 87.6 98 87.6 thin fill=blue
text 136 71.8 "Step 2" center size=6.6
text 136 63.2 "infra-" center size=6.6
text 136 54.6 "structure" center size=6.6
arrow 84 65.6 98 65.6 navy
poly 188 43.6 264 43.6 264 87.6 188 87.6 thin fill=cream
text 226 71.8 "Step 3" center size=6.6
text 226 63.2 "project" center size=6.6
text 226 54.6 "characteristics" center size=6.6
arrow 174 65.6 188 65.6 navy
poly 278 43.6 354 43.6 354 87.6 278 87.6 thin fill=cream
text 316 71.8 "Step 4" center size=6.6
text 316 63.2 "products and" center size=6.6
text 316 54.6 "activities" center size=6.6
arrow 264 65.6 278 65.6 navy
poly 368 43.6 444 43.6 444 87.6 368 87.6 thin fill=green
text 406 71.8 "Step 8" center size=6.6
text 406 63.2 "review the" center size=6.6
text 406 54.6 "plan" center size=6.6
arrow 354 65.6 368 65.6 navy
text 46 31 "quality objectives" center italic size=6.4
text 136 31 "standards" center italic size=6.4
text 226 31 "special needs" center italic size=6.4
text 316 31 "entry and exit" center italic size=6.4
text 406 31 "agreement" center italic size=6.4
text 226 7 "quality is considered in every step, but most in these" center size=6.8
:::

| Step | What is done for quality |
|---|---|
| **Step 1:** identify the scope and the objectives | Some objectives are about the quality of the application, for example "the waiting time must be less than 2 seconds" |
| **Step 2:** identify the project infrastructure | Find the installation standards: coding rules, quality manual, test standards |
| **Step 3:** analyse the project characteristics | Look for special quality needs. A safety-critical system needs extra work, for example two teams that write the same program |
| **Step 4:** identify the products and the activities | For each activity fix the **entry, process and exit requirements** |
| **Step 8:** review and publicize the plan | Check that the quality aspects of the whole plan are correct and agreed by all |

# 5.3 The Importance of Software Quality

Quality is important for every product. It needs special attention in software because of these features:

1. **Increasing criticality of software:** people depend on software more and more, for example in aircraft, banks and hospitals. A failure can cost lives or much money.
2. **Intangibility of software:** it cannot be seen or touched, so it is difficult to know whether a task is really complete. The results can be made visible by asking for **deliverables** that can be examined.
3. **Accumulating errors during development:** the output of one step is the input of the next. Errors of the early steps **add up**, and the later an error is found, the more it costs to correct.

Because the number of errors is not known, the **debugging phase** is hard to control and its length is difficult to predict.

# 5.4 Defining Software Quality

A system has three types of requirements:

- **Functional requirements:** *what* the system is to do.
- **Resource requirements:** *how much* may be spent.
- **Quality requirements:** *how well* the system is to do it. They are often called the "-ilities": reliability, usability, maintainability.

**External and internal qualities:** the user sees the **external** qualities, such as reliability and ease of use. The developers see the **internal** factors that help to reach them, such as good structure, modular code and clear comments. For example, well-structured code (internal) gives fewer errors (external).

## 5.4.1 Measuring quality

A quality must be measured. A good measure relates the number of units to the **maximum possible**. So "errors per thousand lines of code" is better than "number of errors". A measure may be **direct** (the quality itself is measured) or **indirect** (something that shows that the quality is present, for example the number of questions asked to the help desk as a measure of usability).

**A quality specification** should contain at least:

| Part | Meaning | Example for usability |
|---|---|---|
| Scale | The unit of measurement | Hours of training needed |
| Test | The practical test | New staff book 10 appointments without help |
| Minimally acceptable | The worst value that may be accepted | 4 hours |
| Target range | The range that is planned | 1 to 2 hours |
| Now | The value of the present system | 8 hours |

**Measures of reliability**

- **Availability:** the percentage of a time interval in which the system can be used.
- **Mean time between failures (MTBF):** the total service time divided by the number of failures.
- **Failure on demand:** the probability that the system is not available when it is needed, or that a transaction fails.
- **Support activity:** the number of fault reports that are made and processed.

**Maintainability** shows how quickly a fault can be corrected after it has been found. It can be seen as **changeability** (ease of change) and **analysability** (ease of finding the cause). One measure is the maximum elapsed time to correct an error.

:::note Example 1 (Availability and MTBF)
**Question.** A booking system should run 18 hours per day on all 7 days. In a period of 4 weeks it failed three times, for 6 hours, 2 hours and 1 hour. Find the availability and the MTBF.

**Solution.** Planned service time = 18 × 7 × 4 = 504 hours. Time lost = 6 + 2 + 1 = 9 hours.

Availability = (504 − 9)/504 × 100 = 495/504 × 100 = **98.2%**.

MTBF = 495/3 = **165 hours**.
:::

# 5.5 Software Quality Models

A quality model breaks "quality" into smaller parts that can be measured.

## 5.5.1 Garvin's quality dimensions

David Garvin gave eight dimensions for the quality of any product.

| Dimension | Meaning |
|---|---|
| Performance | How well it does its work |
| Features | The extra functions that it has |
| Reliability | The probability that it works correctly over a given time |
| Conformance | How far it agrees with its specification and standards |
| Durability | The length of its useful life |
| Serviceability | The speed and ease of maintenance |
| Aesthetics | Its look and feel |
| Perceived quality | The opinion of the user, based also on the name of the maker |

## 5.5.2 McCall's model

McCall grouped **eleven quality factors** under three uses of the product.

:::fig McCall’s quality factors
type: draw
size: 460 163
poly 225 157 20 7 430 7 thin fill=white
poly 225 157 225 59 20 7 thin fill=blue
poly 225 157 430 7 225 59 thin fill=cream
poly 20 7 225 59 430 7 thin fill=green
text 168 80.4 "Product" center bold size=7.4
text 168 70.4 "revision" center bold size=7.4
text 282 80.4 "Product" center bold size=7.4
text 282 70.4 "transition" center bold size=7.4
text 225 26.4 "Product operation" center bold size=7.4
text 225 13.4 "correctness, reliability, efficiency, integrity, usability" center size=6.4
text 108 126.4 "maintainability" right size=6.8
text 108 114.4 "flexibility" right size=6.8
text 108 102.4 "testability" right size=6.8
text 342 126.4 "portability" left size=6.8
text 342 114.4 "reusability" left size=6.8
text 342 102.4 "interoperability" left size=6.8
line 112 117 178 111 thin
line 338 117 272 111 thin
:::

| Product operation (using it) | Product revision (changing it) | Product transition (moving it) |
|---|---|---|
| **Correctness:** does it do what I want? | **Maintainability:** can I correct it? | **Portability:** can I use it on another machine? |
| **Reliability:** does it do it correctly all the time? | **Flexibility:** can I change it? | **Reusability:** can I use parts of it again? |
| **Efficiency:** does it use the hardware well? | **Testability:** can I test it? | **Interoperability:** can it work with another system? |
| **Integrity:** is it secure? | | |
| **Usability:** can I run it easily? | | |

The factors are seen from outside. Each one is broken into **criteria** (internal), and each criterion into **metrics**. For example: usability – training, ease of operation – hours to learn.

## 5.5.3 Dromey's model

Dromey said that the quality of a product depends on four high-level properties: **correctness, internal characteristics, contextual characteristics** and **descriptive properties**. Each of them influences the quality attributes of ISO 9126. For example, good *descriptive* properties (clear names and comments) influence maintainability and reusability.

## 5.5.4 Boehm's model

Boehm arranged the characteristics in a hierarchy. **General utility** of the software has three parts:

1. **As-is utility:** how well, easily and reliably can I use it as it is? It contains reliability, efficiency and human engineering (usability).
2. **Maintainability:** how easy is it to understand, change and test again? It contains testability, understandability and modifiability.
3. **Portability:** can I still use it if the environment changes?

## 5.5.5 ISO 9126

**ISO 9126** (1991, now part of the ISO 25000 series) was made to end the confusion about the meaning of quality words. It gives **six external quality characteristics**:

:::fig The six quality characteristics of ISO 9126
type: draw
size: 460 85
poly 160 57 290 57 290 79 160 79 thin fill=white
text 225 65.3 "Software quality (ISO 9126)" center size=7.4
line 225 57 225 44 navy
line 41 44 409 44 navy
arrow 41 44 41 30 navy
poly 7 7 75 7 75 29 7 29 thin fill=blue
text 41 15.6 "functionality" center size=6.8
arrow 114.6 44 114.6 30 navy
poly 80.6 7 148.6 7 148.6 29 80.6 29 thin fill=cream
text 114.6 15.6 "reliability" center size=6.8
arrow 188.2 44 188.2 30 navy
poly 154.2 7 222.2 7 222.2 29 154.2 29 thin fill=green
text 188.2 15.6 "usability" center size=6.8
arrow 261.8 44 261.8 30 navy
poly 227.8 7 295.8 7 295.8 29 227.8 29 thin fill=pink
text 261.8 15.6 "efficiency" center size=6.8
arrow 335.4 44 335.4 30 navy
poly 301.4 7 369.4 7 369.4 29 301.4 29 thin fill=lav
text 335.4 15.6 "maintainability" center size=6.8
arrow 409 44 409 30 navy
poly 375 7 443 7 443 29 375 29 thin fill=grey
text 409 15.6 "portability" center size=6.8
:::

| Characteristic | Meaning | Sub-characteristics |
|---|---|---|
| **Functionality** | Functions that satisfy the needs of the user | Suitability, accuracy, interoperability, security |
| **Reliability** | Keeps its level of performance | Maturity, fault tolerance, recoverability |
| **Usability** | Effort needed to use it | Understandability, learnability, operability, attractiveness |
| **Efficiency** | Use of physical resources | Time behaviour, resource utilization |
| **Maintainability** | Effort needed to make changes | Analysability, changeability, stability, testability |
| **Portability** | Ability to be moved to another environment | Adaptability, installability, coexistence, replaceability |

Each one has a further sub-characteristic, **compliance**: it follows the standards that apply to it. The standard also describes **quality in use**: effectiveness, productivity, safety and satisfaction.

**Steps in using ISO 9126 to evaluate software**

1. Judge the **importance** of each quality characteristic for the application.
2. Define the **external quality measurements** for the important ones, for example mean time between failures or response time.
3. **Map the measurements to ratings** that show user satisfaction (exceeded, in the target range, minimally acceptable, unacceptable).
4. Identify the relevant **internal measurements** and the intermediate products in which they appear.
5. Calculate the **overall assessment**, for example by a weighted score.

:::note Example 2 (Comparing two packages by weighted scores)
**Question.** Two packages are rated from 0 to 5. The weights are: reliability 5, usability 4, efficiency 3, maintainability 3. Package P gets 4, 3, 4, 2 and package Q gets 3, 5, 3, 4. Which one is better?

**Solution.**

| Characteristic | Weight | P | P × weight | Q | Q × weight |
|---|---|---|---|---|---|
| Reliability | 5 | 4 | 20 | 3 | 15 |
| Usability | 4 | 3 | 12 | 5 | 20 |
| Efficiency | 3 | 4 | 12 | 3 | 9 |
| Maintainability | 3 | 2 | 6 | 4 | 12 |
| **Total** | 15 | | **50** | | **56** |

The maximum is 15 × 5 = 75. Package **Q** is better (56 against 50). If a reliability of at least 4 is compulsory, Q would be rejected, so compulsory needs must be checked first.
:::

# 5.6 Product versus Process Quality Management

## 5.6.1 Product and process metrics

- **Product metrics** measure the characteristics of the product: size (LOC, function points), effort, time, errors per thousand lines, mean time between failures, response time.
- **Process metrics** measure how well the process works: review effectiveness, average number of defects found per hour of inspection, average time to correct a defect, productivity, number of hidden defects per line of code.

## 5.6.2 The two approaches

| Point | Product quality management | Process quality management |
|---|---|---|
| What is checked? | The finished or intermediate product | The way in which the product is made |
| When? | Easier when the product is complete; then correction is costly | From the beginning |
| Aim | Find and remove defects | **Prevent** defects |
| Examples | Testing, measurement of the response time | ISO 9001, CMMI, inspections, standards |

Errors enter a product through the process. They come in two ways: a step produces an output with defects, or the information is not clear when it passes from one step to the next. So **every process step should have**:

- **Entry requirements:** what must be ready before the step begins. *Example: a complete set of test data and expected results must be approved before program testing begins.*
- **Implementation requirements:** how the step is done. *Example: after every correction, all tests are repeated.*
- **Exit requirements:** what must be fulfilled at the end. *Example: all tests run without an open error.*

**Standards for the process**

1. **ISO 9001** describes the basic features of a quality management system. Its principles are: understand the requirements of the customer; leadership; involvement of people; focus on processes; a system approach; continuous improvement; decisions based on facts; and a good relation with suppliers. A third party can check and certify an organization.
2. **CMM and CMMI** of the Software Engineering Institute place an organization on one of five levels:

:::fig The five levels of process maturity
type: steps
cols: 5
Initial | work is not organized; success depends on persons | grey
Managed | basic project management | cream
Defined | one standard process for all | blue
Measured | process and product are measured | green
Optimizing | continuous improvement | lav
:::

3. **ISO 15504 (SPICE)** is a standard for the assessment of processes. It gives each process a capability level from 0 (incomplete) to 5 (optimizing).

:::note Example 3 (Process metrics)
**Question.** In an inspection of 2 400 lines of code, 4 people worked 3 hours each and found 36 defects. Later, 12 more defects were found in testing. Find the defects per person-hour, the defect density and the effectiveness of the inspection.

**Solution.**

- Effort = 4 × 3 = 12 person-hours; defects per person-hour = 36/12 = **3**
- Known defects = 36 + 12 = 48; density = 48/2.4 = **20 defects per KLOC**
- Effectiveness of the inspection = 36/48 × 100 = **75%**
:::

# 5.7 Observations on Estimation

**Estimation** is the prediction of the resources, cost and time needed for a project. It needs **experience**, access to good **historical data**, and the courage to use numbers when only qualitative information exists.

Estimation always has **risk**, and four factors influence it:

1. **Project complexity:** it is relative; a team that has done similar work will find it less complex.
2. **Project size:** when the size grows, the parts depend more on each other, and the decomposition becomes harder. So the accuracy of the estimate falls.
3. **Degree of structural uncertainty:** how firm the requirements are, and how easily the functions can be separated.
4. **Availability of historical information:** past projects help to avoid old mistakes.

**Options for a reliable estimate**

1. **Delay the estimate** until late in the project. It is accurate but not practical, because the cost is needed at the beginning.
2. Use **similar projects** that are already complete.
3. Use **decomposition techniques:** divide the project and estimate the parts.
4. Use one or more **empirical models**.

Options 3 and 4 should be used together, so that one checks the other.

# 5.8 Decomposition Techniques

## 5.8.1 Software sizing

The accuracy of an estimate depends on how well the **size** is estimated, how well the size is changed into effort, how good the team is, and how stable the requirements are. Putnam and Myers gave four approaches to sizing:

1. **Fuzzy logic sizing:** the type of application and its magnitude are judged on a rough scale, and then refined.
2. **Function point sizing:** the information domain is estimated.
3. **Standard component sizing:** count the standard parts (screens, reports, files) and multiply each by its usual size.
4. **Change sizing:** for a project that changes existing software, estimate the number and the type of the changes.

## 5.8.2 Problem-based estimation

LOC or FP data is used in two ways: to size each element of the software, and as a base from past projects for the cost and the effort. For each function (or each information domain value) three values are estimated:

**Expected size S = (S_{opt} + 4 S_{m} + S_{pess}) ÷ 6**

Here S_{opt} is the optimistic, S_{m} the most likely and S_{pess} the pessimistic value.

:::note Example 4 (LOC-based estimation)
**Question.** Estimate the clinic system of module 2. From past projects the productivity is 560 LOC per person-month, and a person-month costs ₹56,000.

**Solution.** Use S = (opt + 4 × likely + pess)/6.

| Function | Optimistic | Most likely | Pessimistic | Expected LOC |
|---|---|---|---|---|
| User interface | 1800 | 2300 | 3100 | 2350 |
| Doctor and timing data | 2400 | 3000 | 4200 | 3100 |
| Booking and slots | 3000 | 4200 | 6000 | 4300 |
| Payment | 1500 | 2000 | 3100 | 2100 |
| Messages | 700 | 900 | 1400 | 950 |
| Reports | 1200 | 1600 | 2300 | 1650 |
| **Total** | | | | **14 450** |

*First row:* (1800 + 4 × 2300 + 3100)/6 = 14 100/6 = 2350.

Effort = 14 450/560 = **25.8 person-months**

Cost per line = 56 000/560 = ₹100, so cost = 14 450 × 100 = **₹14.45 lakh**.
:::

**Function points:** the five information domain values are estimated and multiplied by a weight.

| Information domain value | Simple | Average | Complex |
|---|---|---|---|
| External inputs (EI) | 3 | 4 | 6 |
| External outputs (EO) | 4 | 5 | 7 |
| External inquiries (EQ) | 3 | 4 | 6 |
| Internal logical files (ILF) | 7 | 10 | 15 |
| External interface files (EIF) | 5 | 7 | 10 |

**FP = count total × [0.65 + 0.01 × ΣF_{i}]**

F_{i} are 14 value adjustment factors (such as backup, performance, online data entry, reuse). Each is rated from 0 (not important) to 5 (essential).

:::note Example 5 (FP-based estimation)
**Question.** For the clinic system the estimates (optimistic, likely, pessimistic) are: inputs 18, 22, 30; outputs 10, 14, 18; inquiries 12, 16, 20; internal files 5, 6, 7; external files 1, 2, 3. All weights are average, and ΣF_{i} = 47. The productivity is 12 FP per person-month at ₹56,000. Find the FP, the effort and the cost.

**Solution.**

| Domain value | Expected count | Weight | Count × weight |
|---|---|---|---|
| External inputs | 136/6 = 22.7, take 23 | 4 | 92 |
| External outputs | 14 | 5 | 70 |
| External inquiries | 16 | 4 | 64 |
| Internal logical files | 6 | 10 | 60 |
| External interface files | 2 | 7 | 14 |
| **Count total** | | | **300** |

Adjustment = 0.65 + 0.01 × 47 = 1.12

FP = 300 × 1.12 = **336 function points**

Effort = 336/12 = **28 person-months**

Cost = 28 × 56 000 = ₹15,68,000 = **₹15.68 lakh**.
:::

| Point | LOC | Function points |
|---|---|---|
| Depends on the language | Yes | No |
| Known early | No; must be guessed | Yes, from the requirements |
| Easy to count | Yes, after coding | Needs some judgement |
| Short, good programs | Look less productive | No such penalty |

## 5.8.3 Process-based estimation

The process is divided into a small set of activities, and the effort of each one is estimated for each function of the software. Then the average labour rate is used. Experienced staff cost more, so different rates can be used for different activities.

:::note Example 6 (Process-based estimation)
**Question.** Estimate the clinic system from the efforts in person-months given in the table.

**Solution.**

| Function | Analysis | Design | Code | Test | Total |
|---|---|---|---|---|---|
| User interface | 0.50 | 1.50 | 0.50 | 1.50 | 4.00 |
| Doctor and timing data | 0.50 | 1.50 | 0.75 | 1.50 | 4.25 |
| Booking and slots | 1.00 | 2.50 | 1.00 | 3.00 | 7.50 |
| Payment | 0.50 | 1.25 | 0.50 | 1.50 | 3.75 |
| Messages | 0.25 | 0.75 | 0.25 | 0.50 | 1.75 |
| Reports | 0.25 | 1.00 | 0.50 | 1.00 | 2.75 |
| **Sum** | 3.00 | 8.50 | 3.50 | 9.00 | **24.00** |

Communication with the customer 0.50, planning 0.75 and risk analysis 0.75 are added: 24 + 2 = **26 person-months**.

Cost = 26 × 56 000 = **₹14.56 lakh**.

Coding is only 3.5/26 = 13% of the effort. Analysis and design together need 44%.
:::

## 5.8.4 Estimation with use cases

Use cases give an early view, but they have problems: there is no standard form, they do not show the complexity, and they can be written at different levels. They can still be used if the organization has data about them:

**LOC estimate = N × LOC_{avg} + [(S_{a}/S_{h} − 1) + (P_{a}/P_{h} − 1)] × LOC_{adjust}**

- N = number of use cases; LOC_{avg} = average LOC per use case from history for this type of subsystem
- LOC_{adjust} = an adjustment, a fixed part of LOC_{avg}
- S_{a}, S_{h} = actual and average number of scenarios per use case; P_{a}, P_{h} = actual and average pages per use case

:::note Example 7 (Use-case estimate)
**Question.** A subsystem has 20 use cases with 14 scenarios and 7 pages each. History gives 700 LOC per use case, for 12 scenarios and 6 pages. LOC_{adjust} is 30% of the average. Estimate the LOC.

**Solution.** LOC_{adjust} = 0.3 × 700 = 210.

Bracket = (14/12 − 1) + (7/6 − 1) = 0.1667 + 0.1667 = 0.333.

LOC = 20 × 700 + 0.333 × 210 = 14 000 + 70 = **14 070 LOC**.
:::

## 5.8.5 Reconciling estimates

Different methods give different values. They are compared to get one estimate.

| Method | Effort (person-months) | Cost |
|---|---|---|
| LOC-based | 25.8 | ₹14.45 lakh |
| FP-based | 28.0 | ₹15.68 lakh |
| Process-based | 26.0 | ₹14.56 lakh |

Average effort = (25.8 + 28.0 + 26.0)/3 = **26.6 person-months**. The largest difference from the average is 1.4/26.6 = 5%, so the estimates agree well.

If the values differ widely, there are usually two causes: the **scope** was not understood properly, or the **productivity data** is wrong, too old or for another type of application. Find the cause and estimate again.

# 5.9 Empirical Estimation Models

An **empirical model** uses a formula that was found from data of past projects, by regression. The data comes from a limited sample, so **no model fits every project**. The model must be **calibrated** with local data.

## 5.9.1 The structure of estimation models

**E = A + B × (e_{v})^{C}**

E is the effort in person-months, e_{v} is the estimation variable (KLOC or FP), and A, B and C are constants found from data.

| Model | Formula |
|---|---|
| Walston–Felix | E = 5.2 × (KLOC)^{0.91} |
| Bailey–Basili | E = 5.5 + 0.73 × (KLOC)^{1.16} |
| Boehm (simple) | E = 3.2 × (KLOC)^{1.05} |
| Doty, for KLOC > 9 | E = 5.288 × (KLOC)^{1.047} |
| Albrecht and Gaffney | E = −91.4 + 0.355 FP |
| Kemerer | E = −37 + 0.96 FP |

:::note Example 8 (Different models, different results)
**Question.** Find the effort for 20 KLOC with the first four models.

**Solution.**

- Walston–Felix: 5.2 × 20^{0.91} = 5.2 × 15.27 = **79.4 person-months**
- Bailey–Basili: 5.5 + 0.73 × 20^{1.16} = 5.5 + 0.73 × 32.30 = **29.1 person-months**
- Boehm: 3.2 × 20^{1.05} = 3.2 × 23.23 = **74.3 person-months**
- Doty: 5.288 × 20^{1.047} = 5.288 × 23.02 = **121.8 person-months**

The results lie between 29 and 122. This shows why a model must be calibrated for local needs.
:::

## 5.9.2 The COCOMO II model

**COCOMO** (COnstructive COst MOdel) was published by Barry Boehm in 1981. **COCOMO II** is its modern form. It is a hierarchy of three models:

1. **Application composition model:** used in the early stages, when prototypes of the user interface are made. The size is given in **object points**.
2. **Early design stage model:** used when the requirements are stable and the basic architecture is known. The size is given in function points (or LOC).
3. **Post-architecture stage model:** used during the construction. The size is given in LOC.

**Object points:** the numbers of **screens, reports** and **3GL components** are counted and multiplied by weights.

| Object type | Simple | Medium | Difficult |
|---|---|---|---|
| Screen | 1 | 2 | 3 |
| Report | 2 | 5 | 8 |
| 3GL component | – | – | 10 |

If parts are reused, the count is reduced:

**NOP = (object points) × [(100 − % reuse) ÷ 100]**

NOP is the number of new object points. The **productivity rate** PROD = NOP/person-month depends on the experience of the developers and the maturity of the environment:

| Experience and maturity | Very low | Low | Nominal | High | Very high |
|---|---|---|---|---|---|
| PROD | 4 | 7 | 13 | 25 | 50 |

**Estimated effort = NOP ÷ PROD**

:::note Example 9 (COCOMO II application composition)
**Question.** A library app has 12 screens (6 simple, 4 medium, 2 difficult), 6 reports (2 simple, 3 medium, 1 difficult) and 4 3GL components. 20% of the objects are reused. The experience and the environment are nominal. Estimate the effort.

**Solution.**

- Screens: 6 × 1 + 4 × 2 + 2 × 3 = 6 + 8 + 6 = 20
- Reports: 2 × 2 + 3 × 5 + 1 × 8 = 4 + 15 + 8 = 27
- 3GL components: 4 × 10 = 40

Object points = 20 + 27 + 40 = 87

NOP = 87 × (100 − 20)/100 = **69.6**

Effort = 69.6/13 = **5.35 person-months**
:::

## 5.9.3 The software equation

It is a dynamic model that uses several variables. It comes from productivity data of more than 4000 projects (Putnam and Myers).

**E = [LOC × B^{0.333} ÷ P]^{3} × (1 ÷ t^{4})**

- E = effort in person-months or person-years; t = project duration in months or years
- B = special skills factor: 0.16 for small programs (5 to 15 KLOC), up to 0.39 for programs above 70 KLOC
- P = productivity parameter: 2000 for embedded real-time software, 10 000 for telecommunication and systems software, 28 000 for business systems

It has two independent parameters: the **size** and the **duration**. For easier use, a set of simple equations is given:

- **t_{min} = 8.14 × (LOC/P)^{0.43}** in months, for t_{min} > 6 months
- **E = 180 B t^{3}** in person-months, for E ≥ 20; here t is in **years**

:::note Example 10 (Software equation)
**Question.** A system software product has 40 000 LOC, P = 10 000 and B = 0.30. Find the minimum time, the effort and the average number of people.

**Solution.**

t_{min} = 8.14 × (40 000/10 000)^{0.43} = 8.14 × 4^{0.43} = 8.14 × 1.815 = **14.8 months** = 1.23 years

E = 180 × 0.30 × 1.23^{3} = 54 × 1.861 = **100.5 person-months**

Average number of people = 100.5/14.8 = **about 7**.
:::

**Meaning of 1/t^{4}:** if the same product is given a little more time, the effort falls sharply. And if the time is cut, the effort rises very fast. This agrees with the saying that a late project cannot be saved by simply adding people.

:::note Common mistakes in this module
- Writing quality requirements that cannot be measured, such as "the system shall be reliable".
- Mixing up availability and MTBF. Availability is a percentage; MTBF is a time.
- Leaving a factor in the wrong group of McCall's model. Testability belongs to revision and not to operation.
- Writing four or eight characteristics for ISO 9126. It has six.
- Using the average (o + m + p)/3 instead of (o + 4m + p)/6.
- Forgetting the factor 0.01 in the FP formula, or using a sum of F larger than 14 × 5 = 70.
- Reducing the object points by the reuse twice, or multiplying by the reuse instead of (100 − reuse).
- Using t in months in E = 180 B t^{3}. Here t is in years.
:::

# 5.10 Practice (with answers)

:::panel
1. A server should run 24 hours a day for 30 days. It was down for 7.2 hours in 4 failures. Find the availability and the MTBF. **Answer:** 99% and 178.2 hours
2. Optimistic 400, likely 700, pessimistic 1300 LOC. Find the expected size. **Answer:** 750 LOC
3. The count total is 200 and ΣF_{i} is 35. Find the FP. **Answer:** 200 × 1.00 = 200
4. Find NOP for 50 object points with 10% reuse, and the effort at a high level of experience. **Answer:** 45 and 1.8 person-months
5. To which group of McCall's factors does reusability belong? **Answer:** Product transition
6. A program must move from Windows to Linux without much work. Which ISO 9126 characteristic is this? **Answer:** Portability
7. "No program may be tested until its review report is signed." Entry, implementation or exit requirement of testing? **Answer:** Entry requirement
8. Two methods give 20 and 45 person-months. What should the manager do? **Answer:** Check the scope and the productivity data, and estimate again
:::

# Quick Revision

:::panel
- Quality in planning: Step Wise steps 1, 2, 3, 4 and 8.
- Importance: criticality, intangibility, accumulating errors.
- Requirements: functional (what), resource (how much), quality (how well).
- Specification: scale, test, minimally acceptable, target range, now.
- Reliability: availability, MTBF, failure on demand, support activity.
- Garvin: 8 dimensions. McCall: 11 factors in operation, revision, transition. Boehm: as-is utility, maintainability, portability. Dromey: 4 properties.
- ISO 9126: functionality, reliability, usability, efficiency, maintainability, portability.
- Process steps: entry, implementation and exit requirements. ISO 9001, CMMI, ISO 15504.
- Estimation factors: complexity, size, structural uncertainty, history.
- S = (opt + 4 likely + pess)/6. FP = count × [0.65 + 0.01 ΣF_{i}].
- Process-based, use-case-based; reconcile the results.
- E = A + B(e_{v})^{C}. COCOMO II: three models, object points, NOP/PROD.
- Software equation: E = [LOC × B^{0.333}/P]^{3}/t^{4}.
:::

# 5.11 Important Exam Questions

:::panel
1. Explain the place of software quality in project planning. Why is software quality important?
2. How is software quality defined and measured? Explain the measures of reliability.
3. Explain Garvin's quality dimensions and McCall's quality model.
4. Explain the ISO 9126 quality characteristics and the steps to use the standard.
5. Explain Boehm's and Dromey's quality models.
6. Compare product quality management with process quality management.
7. State the observations on estimation. Which options exist for a reliable estimate?
8. Explain software sizing and problem-based estimation with an LOC example.
9. Explain FP-based estimation with an example.
10. Explain process-based and use-case-based estimation. How are estimates reconciled?
11. Explain the structure of empirical estimation models.
12. Explain the COCOMO II model with an example.
13. Explain the software equation.
:::

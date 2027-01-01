---
code: BCS501
subject: Software Engineering and Project Management
scheme: VTU 2022 Scheme
module: 2
title: Understanding and Modelling Requirements
syllabus: Understanding requirements: requirements engineering, establishing the groundwork, eliciting requirements, developing use cases, building the requirements model, negotiating requirements, validating requirements. Requirements modeling scenarios, information and analysis classes: requirement analysis, scenario-based modeling, UML models that supplement the use case, data modeling concepts, class-based modeling. Requirement modeling strategies: flow-oriented modeling, behavioral modeling. (Texts: 1. Roger S. Pressman, Software Engineering: A Practitioner’s Approach, 7th edition; 2. Bob Hughes, Mike Cotterell and Rajib Mall, Software Project Management, 6th edition)
---

# 2.1 Requirements Engineering

A **requirement** is something that the software must do or a quality that it must have. **Requirements engineering** is the set of tasks and techniques that lead to an understanding of the requirements. It begins during communication and continues into modeling. It is a **bridge to design and construction**: without it a beautiful program may solve the wrong problem.

In this module one example is used again and again: a **clinic appointment system**. Patients search for a doctor, book a time slot and pay the fee online. Doctors see their list for the day, and a receptionist keeps the timings of the doctors correct.

:::fig The tasks of requirements engineering
type: draw
size: 460 107
poly 11 77 77 77 77 101 11 101 thin fill=blue
text 44 86.5 "1. inception" center size=7
poly 96 77 164 77 164 101 96 101 thin fill=blue
text 130 86.5 "2. elicitation" center size=7
arrow 77 89 96 89 navy
poly 182 77 254 77 254 101 182 101 thin fill=cream
text 218 86.5 "3. elaboration" center size=7
arrow 164 89 182 89 navy
poly 271 77 345 77 345 101 271 101 thin fill=pink
text 308 86.5 "4. negotiation" center size=7
arrow 254 89 271 89 navy
poly 363 77 441 77 441 101 363 101 thin fill=green
text 402 86.5 "5. specification" center size=7
arrow 345 89 363 89 navy
poly 271 35 345 35 345 59 271 59 thin fill=green
text 308 44.5 "6. validation" center size=7
line 402 77 402 47 navy
arrow 402 47 345 47 navy
poly 75 35 225 35 225 59 75 59 thin fill=lav
text 150 44.5 "agreed requirements" center size=7
arrow 271 47 225 47 navy
poly 20 7 430 7 430 23 20 23 thin fill=grey
text 225 12.5 "7. requirements management: identify, control and track every change" center size=7
:::

| Task | What is done |
|---|---|
| **1. Inception** | The project starts. A few free questions are asked to learn the basic problem, the people who want a solution, and the kind of solution |
| **2. Elicitation** | The stakeholders are asked what the objectives are, what is to be done, and how the system will be used each day |
| **3. Elaboration** | The information is expanded into a model that shows functions, behaviour and data |
| **4. Negotiation** | Conflicts are solved. Requirements are ranked, and cost and risk are discussed, until all are satisfied |
| **5. Specification** | The requirements are written: a document, a set of models, usage scenarios, a prototype, or a mix of these |
| **6. Validation** | The specification is examined for errors, missing parts and contradictions. The main method is the technical review |
| **7. Requirements management** | Requirements change during the whole life of a system. This task identifies, controls and tracks them and their changes |

**Why is elicitation difficult?**

1. **Problems of scope:** the boundary of the system is not clear, or customers give technical details that only confuse.
2. **Problems of understanding:** customers are not sure what they need, leave out things that seem obvious to them, or ask for things that conflict.
3. **Problems of volatility:** the requirements change with time.

# 2.2 Establishing the Groundwork

In the best case the customer and the engineers work in one team. In practice customers may be far away, may have little time, or may not agree with each other. These steps give the project a good start.

**1. Identify the stakeholders.** A **stakeholder** is anyone who benefits from the system in a direct or an indirect way: business managers, product managers, marketing people, customers, end users, consultants, engineers, support staff. Make a list, and ask each person: "Whom else should I talk to?"

**2. Recognize multiple viewpoints.** Each group sees the system in its own way. The marketing group wants features that sell; the managers want low cost; the users want easy screens; the support engineers want software that is easy to maintain. Collect all the viewpoints and mark what is inconsistent.

**3. Work toward collaboration.** Find the areas where all agree and the areas of conflict. Collaboration does not mean that a committee decides everything: often a strong **project champion** makes the final decision. One method is **priority points**: each stakeholder gets a number of points and spends them on the requirements.

**4. Ask the first questions.** They are **context-free**, that is, they do not depend on a particular solution.

| Set | Aim | Examples |
|---|---|---|
| First set | The customer, the goals and the benefits | Who is behind the request? Who will use the solution? What will be the economic benefit? |
| Second set | A better understanding of the problem | What is a good output? What problem will the solution remove? In what environment will it be used? |
| Third set (meta-questions) | How well the communication works | Are you the right person to answer? Are my questions relevant? Should I ask you anything else? |

:::note Example 1 (Priority points)
**Question.** Four stakeholders of the clinic system each get 10 points. Online booking gets 5, 4, 6 and 3; online payment gets 2, 4, 1 and 3; reminder by message gets 3, 2, 3 and 4. Rank the requirements.

**Solution.** Online booking = 5 + 4 + 6 + 3 = **18**; online payment = 2 + 4 + 1 + 3 = **10**; reminder = 3 + 2 + 3 + 4 = **12**.

Check: 18 + 10 + 12 = 40 = 4 × 10. So the order is online booking, reminder, online payment.
:::

# 2.3 Eliciting Requirements

## 2.3.1 Collaborative requirements gathering

The stakeholders and the developers work together to find the problem, propose parts of the solution, and discuss different approaches. The basic guidelines are:

1. Both software engineers and other stakeholders attend the meeting.
2. Rules for preparation and participation are fixed.
3. An agenda covers all the important points but is loose enough for free ideas.
4. A **facilitator** (a customer, a developer or an outsider) controls the meeting.
5. A **definition mechanism** is used: worksheets, flip charts, wall stickers or an electronic board.

**How the meeting runs**

- Before the meeting, a one- or two-page **product request** is given to all. Each person makes lists of **objects, services, constraints** and **performance criteria**.
- In the meeting the lists are shown and combined. Nothing is deleted without discussion, and criticism is not allowed at this point.
- The group then writes a **mini-specification** for each object or service, and a list of open issues.

## 2.3.2 Quality function deployment

**Quality function deployment (QFD)** turns the needs of the customer into technical requirements. It aims at the greatest satisfaction of the customer. It finds three types of requirements:

| Type | Meaning | In the clinic system |
|---|---|---|
| **Normal** requirements | Stated by the customer. If they are present, the customer is satisfied | Book a slot, cancel a slot, see the list of doctors |
| **Expected** requirements | So basic that the customer does not say them. If they are missing, the customer is very unhappy | Two patients never get the same slot; the data is safe; the page is easy to use |
| **Exciting** requirements | More than the customer expects. If present, they delight | The app shows the live waiting time and suggests the nearest free slot |

QFD uses interviews, observation, surveys and old problem reports. The results are put in a **customer voice table**.

## 2.3.3 Usage scenarios

It is hard to design a system without knowing how different people will use it. So developers and users write **scenarios** that describe a thread of usage. They are called **use cases**.

## 2.3.4 Elicitation work products

- a statement of need and feasibility
- a bounded statement of the scope
- a list of the customers, users and other stakeholders who took part
- a description of the technical environment
- a list of requirements (by function) and the constraints that apply to each
- a set of usage scenarios
- any prototypes that were made to define the requirements better

Each of these is reviewed by all the people who took part.

# 2.4 Developing Use Cases

A **use case** tells a story about how an end user, playing one of several roles, works with the system under given circumstances. It may be a text, a list of steps, a template or a diagram. It always shows the software **from the point of view of the user**.

- An **actor** is anything that communicates with the system and is outside it: a person or a device. An actor is a **role**. One person can play several roles, for example a doctor who is also a patient.
- A **primary actor** works directly with the software to get its function, for example the patient.
- A **secondary actor** supports the system so that the primary actors can do their work, for example the payment gateway.

**Questions that a use case should answer**

1. Who is the primary actor, and who are the secondary actors?
2. What are the goals of the actor?
3. What must be true before the story begins (preconditions)?
4. What main tasks are performed by the actor?
5. What exceptions should be considered?
6. What variations are possible?
7. What information will the actor get, give or change?
8. Will the actor have to inform the system about changes outside?
9. Does the actor wish to be told about unexpected changes?

:::fig Use case diagram of the clinic appointment system
type: draw
size: 460 215.4
poly 118 7 332 7 332 197 118 197 thin fill=white
text 225 184.4 "Clinic appointment system" center bold size=7.6
poly 287.0 162 286.7 163.4 285.6 164.7 284.0 166 281.6 167.3 278.7 168.5 275.2 169.6 271.1 170.7 266.5 171.7 261.4 172.5 256.0 173.3 250.2 173.9 244.2 174.4 237.9 174.7 231.5 174.9 225.0 175 218.5 174.9 212.1 174.7 205.8 174.4 199.8 173.9 194.0 173.3 188.6 172.5 183.5 171.7 178.9 170.7 174.8 169.6 171.3 168.5 168.4 167.3 166.0 166 164.4 164.7 163.3 163.4 163.0 162 163.3 160.6 164.4 159.3 166.0 158 168.4 156.7 171.3 155.5 174.8 154.4 178.9 153.3 183.5 152.3 188.6 151.5 194.0 150.7 199.8 150.1 205.8 149.6 212.1 149.3 218.5 149.1 225.0 149 231.5 149.1 237.9 149.3 244.2 149.6 250.2 150.1 256.0 150.7 261.4 151.5 266.5 152.3 271.1 153.3 275.2 154.4 278.7 155.5 281.6 156.7 284.0 158 285.6 159.3 286.7 160.6 thin fill=blue
text 225 159.4 "search for a doctor" center size=7
poly 287.0 130 286.7 131.4 285.6 132.7 284.0 134 281.6 135.3 278.7 136.5 275.2 137.6 271.1 138.7 266.5 139.7 261.4 140.5 256.0 141.3 250.2 141.9 244.2 142.4 237.9 142.7 231.5 142.9 225.0 143 218.5 142.9 212.1 142.7 205.8 142.4 199.8 141.9 194.0 141.3 188.6 140.5 183.5 139.7 178.9 138.7 174.8 137.6 171.3 136.5 168.4 135.3 166.0 134 164.4 132.7 163.3 131.4 163.0 130 163.3 128.6 164.4 127.3 166.0 126 168.4 124.7 171.3 123.5 174.8 122.4 178.9 121.3 183.5 120.3 188.6 119.5 194.0 118.7 199.8 118.1 205.8 117.6 212.1 117.3 218.5 117.1 225.0 117 231.5 117.1 237.9 117.3 244.2 117.6 250.2 118.1 256.0 118.7 261.4 119.5 266.5 120.3 271.1 121.3 275.2 122.4 278.7 123.5 281.6 124.7 284.0 126 285.6 127.3 286.7 128.6 thin fill=blue
text 225 127.4 "book an appointment" center size=7
poly 287.0 98 286.7 99.4 285.6 100.7 284.0 102 281.6 103.3 278.7 104.5 275.2 105.6 271.1 106.7 266.5 107.7 261.4 108.5 256.0 109.3 250.2 109.9 244.2 110.4 237.9 110.7 231.5 110.9 225.0 111 218.5 110.9 212.1 110.7 205.8 110.4 199.8 109.9 194.0 109.3 188.6 108.5 183.5 107.7 178.9 106.7 174.8 105.6 171.3 104.5 168.4 103.3 166.0 102 164.4 100.7 163.3 99.4 163.0 98 163.3 96.6 164.4 95.3 166.0 94 168.4 92.7 171.3 91.5 174.8 90.4 178.9 89.3 183.5 88.3 188.6 87.5 194.0 86.7 199.8 86.1 205.8 85.6 212.1 85.3 218.5 85.1 225.0 85 231.5 85.1 237.9 85.3 244.2 85.6 250.2 86.1 256.0 86.7 261.4 87.5 266.5 88.3 271.1 89.3 275.2 90.4 278.7 91.5 281.6 92.7 284.0 94 285.6 95.3 286.7 96.6 thin fill=cream
text 225 95.4 "pay the fee" center size=7
poly 287.0 66 286.7 67.4 285.6 68.7 284.0 70 281.6 71.3 278.7 72.5 275.2 73.6 271.1 74.7 266.5 75.7 261.4 76.5 256.0 77.3 250.2 77.9 244.2 78.4 237.9 78.7 231.5 78.9 225.0 79 218.5 78.9 212.1 78.7 205.8 78.4 199.8 77.9 194.0 77.3 188.6 76.5 183.5 75.7 178.9 74.7 174.8 73.6 171.3 72.5 168.4 71.3 166.0 70 164.4 68.7 163.3 67.4 163.0 66 163.3 64.6 164.4 63.3 166.0 62 168.4 60.7 171.3 59.5 174.8 58.4 178.9 57.3 183.5 56.3 188.6 55.5 194.0 54.7 199.8 54.1 205.8 53.6 212.1 53.3 218.5 53.1 225.0 53 231.5 53.1 237.9 53.3 244.2 53.6 250.2 54.1 256.0 54.7 261.4 55.5 266.5 56.3 271.1 57.3 275.2 58.4 278.7 59.5 281.6 60.7 284.0 62 285.6 63.3 286.7 64.6 thin fill=blue
text 225 63.4 "cancel an appointment" center size=7
poly 287.0 34 286.7 35.4 285.6 36.7 284.0 38 281.6 39.3 278.7 40.5 275.2 41.6 271.1 42.7 266.5 43.7 261.4 44.5 256.0 45.3 250.2 45.9 244.2 46.4 237.9 46.7 231.5 46.9 225.0 47 218.5 46.9 212.1 46.7 205.8 46.4 199.8 45.9 194.0 45.3 188.6 44.5 183.5 43.7 178.9 42.7 174.8 41.6 171.3 40.5 168.4 39.3 166.0 38 164.4 36.7 163.3 35.4 163.0 34 163.3 32.6 164.4 31.3 166.0 30 168.4 28.7 171.3 27.5 174.8 26.4 178.9 25.3 183.5 24.3 188.6 23.5 194.0 22.7 199.8 22.1 205.8 21.6 212.1 21.3 218.5 21.1 225.0 21 231.5 21.1 237.9 21.3 244.2 21.6 250.2 22.1 256.0 22.7 261.4 23.5 266.5 24.3 271.1 25.3 275.2 26.4 278.7 27.5 281.6 28.7 284.0 30 285.6 31.3 286.7 32.6 thin fill=green
text 225 31.4 "see the list of the day" center size=7
circle 56 133 4.5 fill=cream
line 56 128.5 56 115 navy
line 48 124 64 124 navy
line 56 115 50 105 navy
line 56 115 62 105 navy
text 56 95.4 "Patient" center bold size=7
circle 394 75 4.5 fill=cream
line 394 70.5 394 57 navy
line 386 66 402 66 navy
line 394 57 388 47 navy
line 394 57 400 47 navy
text 394 37.4 "Doctor" center bold size=7
circle 394 155 4.5 fill=cream
line 394 150.5 394 137 navy
line 386 146 402 146 navy
line 394 137 388 127 navy
line 394 137 400 127 navy
text 394 117.4 "Payment gateway" center bold size=7
line 70 114 163 162 thin
line 70 114 163 130 thin
line 70 114 163 98 thin
line 70 114 163 66 thin
line 380 58 287 36 thin
line 380 132 287 100 thin
text 225 203.4 "box = the system;  ellipse = a use case;  figure = an actor" center italic size=6.6
:::

:::note Example 2 (Use case in the template form)
**Question.** Write a use case for booking an appointment in the clinic system.

**Solution.**

- **Use case:** Book an appointment
- **Primary actor:** Patient. **Secondary actor:** Payment gateway
- **Goal in context:** to get a confirmed time slot with a doctor
- **Precondition:** the patient has an account and has logged in
- **Trigger:** the patient chooses "Book an appointment"

**Scenario (main steps)**

1. The patient selects a department.
2. The system shows the doctors of the department.
3. The patient selects a doctor and a date.
4. The system shows the free slots.
5. The patient selects a slot and confirms.
6. The system asks for the fee, and the patient pays through the payment gateway.
7. The system stores the appointment and sends a message with its number.

**Exceptions**

- 4a. No slot is free: the system shows the next date with a free slot.
- 5a. The slot has just been taken: the system shows the remaining slots.
- 6a. The payment fails: the slot is kept for 10 minutes and the patient can try again.

**Priority:** high. **Frequency of use:** many times per day. **Channel:** web page or mobile app.
:::

# 2.5 Building the Requirements Model

The requirements model (analysis model) describes what the system must do in information, function and behaviour. It changes as the understanding grows, so it is a **snapshot** of the requirements at a given time. Parts that stay stable give a firm base for design; parts that change often show that the customer does not yet understand the need.

:::fig Elements of the requirements model
type: cards
cols: 2
Scenario-based elements | the system from the user's view; use cases, activity and swimlane diagrams | blue
Class-based elements | objects, attributes, operations, relations; class diagram, CRC cards | cream
Behavioral elements | reaction to events; state and sequence diagrams | green
Flow-oriented elements | how data is changed as it moves; data flow diagram | pink
:::

**Analysis patterns:** some problems occur again in all projects of one application domain. An **analysis pattern** gives a ready class, function or behaviour that can be reused. It speeds up the analysis, and it makes the change to design easier. For example, a pattern "reserve a limited resource for a time" fits clinic slots, bus seats and meeting rooms.

# 2.6 Negotiating Requirements

In an ideal project, inception, elicitation and elaboration give enough detail to continue. In practice the customer has to balance function and performance against **cost and time**. The aim of negotiation is a plan that meets the needs of the stakeholders and respects the real limits of the team. The best result is **win–win**: the customer gets most of the needs, and the team gets a realistic budget and deadline.

**Boehm's negotiation activities** at the start of every software process iteration:

1. Identify the key stakeholders of the system or subsystem.
2. Find out the **win conditions** of each stakeholder.
3. Negotiate these conditions into a set of win–win conditions for all, the team included.

**Hints for a good negotiation:** it is not a competition; have a strategy; listen actively; look at the interests of the other side; do not make it personal; be creative; be ready to commit.

# 2.7 Validating Requirements

Each element of the model is examined for **inconsistency, omission and ambiguity**. The requirements are ranked and grouped in packages that will become increments. The review answers questions such as:

1. Is each requirement consistent with the overall objectives?
2. Is it written at the right level, without too much technical detail?
3. Is it really necessary, or only an extra feature?
4. Is it bounded and unambiguous?
5. Does it have a source, that is, a person who asked for it?
6. Does it conflict with another requirement?
7. Can it be achieved in the technical environment of the system?
8. Can it be **tested** when it is implemented?
9. Does the model reflect the information, function and behaviour of the system?
10. Have patterns been used to simplify the model?

:::note Example 3 (Correcting weak requirements)
**Question.** Say what is wrong with each requirement and write it better. (a) The system should be fast. (b) The system shall show the list and store the data and print it. (c) The patient may cancel an appointment; an appointment once made cannot be changed.

**Solution.**

- (a) It cannot be tested. Better: *the list of free slots shall appear within 2 seconds for 95% of the requests with 500 users*.
- (b) Three needs are mixed, and "the data" is unclear. Write three requirements: show the day's appointments; store every new appointment; print the day's list.
- (c) The two parts conflict. Ask the stakeholder. For example: *the patient can cancel up to 2 hours before the time; a change is made by cancelling and booking again*.
:::

# 2.8 Requirements Analysis

**Requirements analysis** gives the specification of the operational characteristics of the software, shows its interface with other system elements, and states the constraints that it must meet. The model describes **what** is needed and not **how** it will be built.

:::fig The analysis model is a bridge
type: draw
size: 460 73
poly 206.0 37 205.5 40.1 204.1 43.2 201.8 46.3 198.6 49.2 194.5 52 189.6 54.6 183.9 57.1 177.5 59.3 170.5 61.3 163.0 63 155.0 64.4 146.6 65.5 137.9 66.3 129.0 66.8 120.0 67 111.0 66.8 102.1 66.3 93.4 65.5 85.0 64.4 77.0 63 69.5 61.3 62.5 59.3 56.1 57.1 50.4 54.6 45.5 52 41.4 49.2 38.2 46.3 35.9 43.2 34.5 40.1 34.0 37 34.5 33.9 35.9 30.8 38.2 27.7 41.4 24.8 45.5 22 50.4 19.4 56.1 16.9 62.5 14.7 69.5 12.7 77.0 11 85.0 9.6 93.4 8.5 102.1 7.7 111.0 7.2 120.0 7 129.0 7.2 137.9 7.7 146.6 8.5 155.0 9.6 163.0 11 170.5 12.7 177.5 14.7 183.9 16.9 189.6 19.4 194.5 22 198.6 24.8 201.8 27.7 204.1 30.8 205.5 33.9 thin fill=grey
poly 416.0 37 415.5 40.1 414.1 43.2 411.8 46.3 408.6 49.2 404.5 52 399.6 54.6 393.9 57.1 387.5 59.3 380.5 61.3 373.0 63 365.0 64.4 356.6 65.5 347.9 66.3 339.0 66.8 330.0 67 321.0 66.8 312.1 66.3 303.4 65.5 295.0 64.4 287.0 63 279.5 61.3 272.5 59.3 266.1 57.1 260.4 54.6 255.5 52 251.4 49.2 248.2 46.3 245.9 43.2 244.5 40.1 244.0 37 244.5 33.9 245.9 30.8 248.2 27.7 251.4 24.8 255.5 22 260.4 19.4 266.1 16.9 272.5 14.7 279.5 12.7 287.0 11 295.0 9.6 303.4 8.5 312.1 7.7 321.0 7.2 330.0 7 339.0 7.2 347.9 7.7 356.6 8.5 365.0 9.6 373.0 11 380.5 12.7 387.5 14.7 393.9 16.9 399.6 19.4 404.5 22 408.6 24.8 411.8 27.7 414.1 30.8 415.5 33.9 thin fill=green
poly 305.0 37 304.6 39.5 303.3 42 301.1 44.4 298.1 46.8 294.3 49 289.7 51.1 284.5 53.1 278.5 54.8 272.0 56.4 265.0 57.8 257.5 58.9 249.7 59.8 241.6 60.5 233.4 60.9 225.0 61 216.6 60.9 208.4 60.5 200.3 59.8 192.5 58.9 185.0 57.8 178.0 56.4 171.5 54.8 165.5 53.1 160.3 51.1 155.7 49 151.9 46.8 148.9 44.4 146.7 42 145.4 39.5 145.0 37 145.4 34.5 146.7 32 148.9 29.6 151.9 27.2 155.7 25 160.3 22.9 165.5 20.9 171.5 19.2 178.0 17.6 185.0 16.2 192.5 15.1 200.3 14.2 208.4 13.5 216.6 13.1 225.0 13 233.4 13.1 241.6 13.5 249.7 14.2 257.5 15.1 265.0 16.2 272.0 17.6 278.5 19.2 284.5 20.9 289.7 22.9 294.3 25 298.1 27.2 301.1 29.6 303.3 32 304.6 34.5 thin fill=blue
text 92 38.4 "system" center bold size=8
text 92 27.4 "description" center bold size=8
text 225 38.4 "analysis" center bold size=8
text 225 27.4 "model" center bold size=8
text 360 38.4 "design" center bold size=8
text 360 27.4 "model" center bold size=8
:::

**Three objectives of the requirements model**

1. Describe what the customer requires.
2. Establish a basis for the software design.
3. Define a set of requirements that can be validated when the software is built.

**Rules of thumb for analysis (Arlow and Neustadt)**

1. Work at a high level of abstraction. Look at requirements that are visible in the business domain.
2. Every element must add to the understanding of the requirements.
3. Delay the infrastructure (such as the database) and other non-functional models until design.
4. Keep the coupling in the system small.
5. Make sure that the model gives value to all the stakeholders.
6. Keep the model as simple as it can be.

**Domain analysis:** it identifies, analyses and specifies common requirements from one application domain, so that they can be reused in many projects of that domain. Its sources are technical literature, existing applications, customer surveys, expert advice and present or future needs. Its results are class taxonomies, reuse standards, functional models and domain languages.

**Two approaches to modeling**

- **Structured analysis** treats data and the processes that change the data as separate things. Data objects are modelled with attributes and relationships, and processes with data flows.
- **Object-oriented analysis** defines classes and the way in which they work together. UML and the Unified Process are mostly object oriented.

# 2.9 Scenario-Based Modeling

**What to write about?** Inception and elicitation give the information. List the functions that a given actor performs. For the patient: search for a doctor, see free slots, book an appointment, pay the fee, cancel an appointment, see old prescriptions.

**How much detail?** Three steps are usual.

1. **Preliminary (informal) use case:** a short story in the words of the user, or a numbered list of actions.
2. **Refined use case:** every step of the main scenario is questioned. Can the actor take another action here? Can an error occur at this point? Can some other behaviour happen, caused by an event outside the control of the actor? The answers give **secondary scenarios** (alternatives and exceptions).
3. **Formal use case:** the template with goal, precondition, trigger, scenario and exceptions is filled. It is used when the action is critical or has many steps and exceptions.

**Limit of use cases:** they describe functions and behaviour well, but not non-functional needs such as speed or safety. An unclear use case can mislead.

# 2.10 UML Models that Supplement the Use Case

A text may not show clearly the decisions and the parallel work. Two UML diagrams help.

## 2.10.1 Activity diagram

An **activity diagram** shows the flow of interaction inside one scenario. It is similar to a flowchart.

| Symbol | Meaning |
|---|---|
| Filled circle | Start |
| Rounded rectangle | A function of the system (activity) |
| Arrow | Flow through the system |
| Diamond | A decision; each branch has a condition |
| Solid horizontal bar | Parallel activities start (fork) or end (join) |
| Circle with a ring | End |

:::fig Activity diagram for booking an appointment
type: draw
size: 460 303.4
circle 200 293.4 0.5 thick
circle 200 293.4 1.2 thick
circle 200 293.4 1.9 thick
circle 200 293.4 2.6 thick
circle 200 293.4 3.3 thick
circle 200 293.4 4 thick
arrow 200 288.4 200 278.4 navy
poly 256.0 270.4 255.7 272.6 254.7 274.5 253.1 276.1 251.2 277.1 249.0 277.4 151.0 277.4 148.8 277.1 146.9 276.1 145.3 274.5 144.3 272.6 144.0 270.4 144.0 266.4 144.3 264.2 145.3 262.3 146.9 260.7 148.8 259.7 151.0 259.4 249.0 259.4 251.2 259.7 253.1 260.7 254.7 262.3 255.7 264.2 256.0 266.4 thin fill=blue
text 200 265.8 "select doctor and date" center size=6.8
arrow 200 259.4 200 248.4 navy
poly 256.0 240.4 255.7 242.6 254.7 244.5 253.1 246.1 251.2 247.1 249.0 247.4 151.0 247.4 148.8 247.1 146.9 246.1 145.3 244.5 144.3 242.6 144.0 240.4 144.0 236.4 144.3 234.2 145.3 232.3 146.9 230.7 148.8 229.7 151.0 229.4 249.0 229.4 251.2 229.7 253.1 230.7 254.7 232.3 255.7 234.2 256.0 236.4 thin fill=blue
text 200 235.8 "show the free slots" center size=6.8
arrow 200 229.4 200 217.4 navy
poly 187 206.4 200 217.4 213 206.4 200 195.4 thin fill=cream
text 216 210.8 "[no slot is free]" left size=6.6
line 213 206.4 340 206.4 navy
arrow 340 206.4 340 229.4 navy
poly 392.0 240.4 391.7 242.6 390.7 244.5 389.1 246.1 387.2 247.1 385.0 247.4 295.0 247.4 292.8 247.1 290.9 246.1 289.3 244.5 288.3 242.6 288.0 240.4 288.0 236.4 288.3 234.2 289.3 232.3 290.9 230.7 292.8 229.7 295.0 229.4 385.0 229.4 387.2 229.7 389.1 230.7 390.7 232.3 391.7 234.2 392.0 236.4 thin fill=blue
text 340 235.8 "show the next free date" center size=6.8
arrow 288 238.4 256 238.4 navy
text 194 184.8 "[a slot is free]" right size=6.6
arrow 200 195.4 200 180.4 navy
poly 256.0 172.4 255.7 174.6 254.7 176.5 253.1 178.1 251.2 179.1 249.0 179.4 151.0 179.4 148.8 179.1 146.9 178.1 145.3 176.5 144.3 174.6 144.0 172.4 144.0 168.4 144.3 166.2 145.3 164.3 146.9 162.7 148.8 161.7 151.0 161.4 249.0 161.4 251.2 161.7 253.1 162.7 254.7 164.3 255.7 166.2 256.0 168.4 thin fill=blue
text 200 167.8 "select a slot" center size=6.8
arrow 200 161.4 200 150.4 navy
poly 256.0 142.4 255.7 144.6 254.7 146.5 253.1 148.1 251.2 149.1 249.0 149.4 151.0 149.4 148.8 149.1 146.9 148.1 145.3 146.5 144.3 144.6 144.0 142.4 144.0 138.4 144.3 136.2 145.3 134.3 146.9 132.7 148.8 131.7 151.0 131.4 249.0 131.4 251.2 131.7 253.1 132.7 254.7 134.3 255.7 136.2 256.0 138.4 thin fill=blue
text 200 137.8 "pay the fee" center size=6.8
arrow 200 131.4 200 119.4 navy
poly 187 108.4 200 119.4 213 108.4 200 97.4 thin fill=cream
text 216 112.8 "[payment failed]" left size=6.6
line 213 108.4 320 108.4 navy
line 320 108.4 320 140.4 navy
arrow 320 140.4 256 140.4 navy
text 194 87.8 "[payment done]" right size=6.6
arrow 200 97.4 200 82.4 navy
poly 110 78.8 110 82 290 82 290 78.8 thick fill=grey
line 110 80.4 290 80.4 thick
arrow 140 78.4 140 66.4 navy
arrow 260 78.4 260 66.4 navy
poly 192.0 58.4 191.7 60.6 190.7 62.5 189.1 64.1 187.2 65.1 185.0 65.4 95.0 65.4 92.8 65.1 90.9 64.1 89.3 62.5 88.3 60.6 88.0 58.4 88.0 54.4 88.3 52.2 89.3 50.3 90.9 48.7 92.8 47.7 95.0 47.4 185.0 47.4 187.2 47.7 189.1 48.7 190.7 50.3 191.7 52.2 192.0 54.4 thin fill=green
text 140 53.8 "store the appointment" center size=6.8
poly 312.0 58.4 311.7 60.6 310.7 62.5 309.1 64.1 307.2 65.1 305.0 65.4 215.0 65.4 212.8 65.1 210.9 64.1 209.3 62.5 208.3 60.6 208.0 58.4 208.0 54.4 208.3 52.2 209.3 50.3 210.9 48.7 212.8 47.7 215.0 47.4 305.0 47.4 307.2 47.7 309.1 48.7 310.7 50.3 311.7 52.2 312.0 54.4 thin fill=green
text 260 53.8 "send a message" center size=6.8
arrow 140 47.4 140 35.4 navy
arrow 260 47.4 260 35.4 navy
poly 110 31.8 110 35 290 35 290 31.8 thick fill=grey
line 110 33.4 290 33.4 thick
arrow 200 31.4 200 20.4 navy
circle 200 13.4 6.4 thin
circle 200 13.4 0.5 thick
circle 200 13.4 1 thick
circle 200 13.4 1.5 thick
circle 200 13.4 2 thick
circle 200 13.4 2.5 thick
circle 200 13.4 3 thick
text 298 77.8 "fork" left italic size=6.6
text 298 30.8 "join" left italic size=6.6
:::

**How to read the diagram**

- The patient selects a doctor and a date, and the system shows the free slots.
- At the **first decision** there are two ways. If no slot is free, the next free date is shown and the patient looks again. If a slot is free, the patient selects it.
- At the **second decision** a failed payment leads back to the payment. When the payment is done, the flow goes on.
- At the **fork** the system does two things at the same time: it stores the appointment and sends a message. The **join** waits until both are complete.

**Steps for drawing an activity diagram:** write the main scenario as a list of actions; draw one rounded box for each action; add a diamond where the use case has an exception; write the condition on each branch; use a fork only for work that can really be done in parallel; end every path.

## 2.10.2 Swimlane diagram

A **swimlane diagram** is a form of the activity diagram. The diagram is divided into parallel lanes, like the lanes of a swimming pool. Each lane belongs to one **actor or analysis class**, so the diagram also shows **who is responsible** for every activity.

:::fig Swimlane diagram for booking an appointment
type: draw
size: 460 320
poly 5 296 155 296 155 314 5 314 thin fill=grey
text 80 302.3 "Patient" center size=7.6
poly 155 296 305 296 305 314 155 314 thin fill=grey
text 230 302.3 "Booking system" center size=7.6
poly 305 296 445 296 445 314 305 314 thin fill=grey
text 375 302.3 "Payment gateway" center size=7.6
line 5 296 5 7 thin
line 155 296 155 7 thin
line 305 296 305 7 thin
line 445 296 445 7 thin
line 5 7 445 7 thin
circle 80 287 0.5 thick
circle 80 287 1.2 thick
circle 80 287 1.9 thick
circle 80 287 2.6 thick
circle 80 287 3.3 thick
circle 80 287 4 thick
arrow 80 282 80 270 navy
poly 136.0 263 135.7 265.2 134.7 267.1 133.1 268.7 131.2 269.7 129.0 270 31.0 270 28.8 269.7 26.9 268.7 25.3 267.1 24.3 265.2 24.0 263 24.0 259 24.3 256.8 25.3 254.9 26.9 253.3 28.8 252.3 31.0 252 129.0 252 131.2 252.3 133.1 253.3 134.7 254.9 135.7 256.8 136.0 259 thin fill=blue
text 80 258.4 "select doctor and date" center size=6.8
arrow 136 261 174 261 navy
poly 286.0 263 285.7 265.2 284.7 267.1 283.1 268.7 281.2 269.7 279.0 270 181.0 270 178.8 269.7 176.9 268.7 175.3 267.1 174.3 265.2 174.0 263 174.0 259 174.3 256.8 175.3 254.9 176.9 253.3 178.8 252.3 181.0 252 279.0 252 281.2 252.3 283.1 253.3 284.7 254.9 285.7 256.8 286.0 259 thin fill=blue
text 230 258.4 "show the free slots" center size=6.8
line 230 252 230 241 navy
line 230 241 80 241 navy
arrow 80 241 80 230 navy
poly 136.0 223 135.7 225.2 134.7 227.1 133.1 228.7 131.2 229.7 129.0 230 31.0 230 28.8 229.7 26.9 228.7 25.3 227.1 24.3 225.2 24.0 223 24.0 219 24.3 216.8 25.3 214.9 26.9 213.3 28.8 212.3 31.0 212 129.0 212 131.2 212.3 133.1 213.3 134.7 214.9 135.7 216.8 136.0 219 thin fill=blue
text 80 218.4 "select a slot" center size=6.8
arrow 136 221 174 221 navy
poly 286.0 226 285.7 228.2 284.7 230.1 283.1 231.7 281.2 232.7 279.0 233 181.0 233 178.8 232.7 176.9 231.7 175.3 230.1 174.3 228.2 174.0 226 174.0 216 174.3 213.8 175.3 211.9 176.9 210.3 178.8 209.3 181.0 209 279.0 209 281.2 209.3 283.1 210.3 284.7 211.9 285.7 213.8 286.0 216 thin fill=blue
text 230 222.8 "hold the slot and" center size=6.8
text 230 214 "ask for the fee" center size=6.8
line 230 209 230 197 navy
line 230 197 80 197 navy
arrow 80 197 80 186 navy
poly 136.0 179 135.7 181.2 134.7 183.1 133.1 184.7 131.2 185.7 129.0 186 31.0 186 28.8 185.7 26.9 184.7 25.3 183.1 24.3 181.2 24.0 179 24.0 175 24.3 172.8 25.3 170.9 26.9 169.3 28.8 168.3 31.0 168 129.0 168 131.2 168.3 133.1 169.3 134.7 170.9 135.7 172.8 136.0 175 thin fill=blue
text 80 174.4 "enter the payment data" center size=6.8
arrow 136 177 319 177 navy
poly 431.0 179 430.7 181.2 429.7 183.1 428.1 184.7 426.2 185.7 424.0 186 326.0 186 323.8 185.7 321.9 184.7 320.3 183.1 319.3 181.2 319.0 179 319.0 175 319.3 172.8 320.3 170.9 321.9 169.3 323.8 168.3 326.0 168 424.0 168 426.2 168.3 428.1 169.3 429.7 170.9 430.7 172.8 431.0 175 thin fill=pink
text 375 174.4 "check the payment" center size=6.8
arrow 375 168 375 152 navy
poly 362 141 375 152 388 141 375 130 thin fill=cream
line 362 141 40 141 navy
arrow 40 141 40 168 navy
text 350 145.4 "[payment failed]" right size=6.6
text 381 118.4 "[done]" left size=6.6
line 375 130 375 103 navy
arrow 375 103 286 103 navy
poly 286.0 105 285.7 107.2 284.7 109.1 283.1 110.7 281.2 111.7 279.0 112 181.0 112 178.8 111.7 176.9 110.7 175.3 109.1 174.3 107.2 174.0 105 174.0 101 174.3 98.8 175.3 96.9 176.9 95.3 178.8 94.3 181.0 94 279.0 94 281.2 94.3 283.1 95.3 284.7 96.9 285.7 98.8 286.0 101 thin fill=green
text 230 100.4 "store the appointment" center size=6.8
arrow 230 94 230 78 navy
poly 286.0 71 285.7 73.2 284.7 75.1 283.1 76.7 281.2 77.7 279.0 78 181.0 78 178.8 77.7 176.9 76.7 175.3 75.1 174.3 73.2 174.0 71 174.0 67 174.3 64.8 175.3 62.9 176.9 61.3 178.8 60.3 181.0 60 279.0 60 281.2 60.3 283.1 61.3 284.7 62.9 285.7 64.8 286.0 67 thin fill=green
text 230 66.4 "send a message" center size=6.8
arrow 174 69 136 69 navy
poly 136.0 71 135.7 73.2 134.7 75.1 133.1 76.7 131.2 77.7 129.0 78 31.0 78 28.8 77.7 26.9 76.7 25.3 75.1 24.3 73.2 24.0 71 24.0 67 24.3 64.8 25.3 62.9 26.9 61.3 28.8 60.3 31.0 60 129.0 60 131.2 60.3 133.1 61.3 134.7 62.9 135.7 64.8 136.0 67 thin fill=blue
text 80 66.4 "get the number" center size=6.8
arrow 80 60 80 38 navy
circle 80 30 6.4 thin
circle 80 30 0.5 thick
circle 80 30 1 thick
circle 80 30 1.5 thick
circle 80 30 2 thick
circle 80 30 2.5 thick
circle 80 30 3 thick
:::

# 2.11 Data Modeling Concepts

If the software must create, extend or use a database, or if complex data structures are needed, a **data model** is made. Its tool is the **entity–relationship diagram (ERD)**.

- **Data object:** a representation of composite information that the software must understand. It can be an external entity, a thing, an event, a role, a unit of an organization, a place or a structure. It holds **data only**; it has no operations. "Width" alone is not a data object, but "dimensions" (height, width, depth) can be one.
- **Data attribute:** it names an object, describes it, or refers to another object. One or more attributes form the **identifier** (key).
- **Relationship:** the way in which data objects are connected, for example "a patient books an appointment".
- **Cardinality:** how many occurrences of one object are related to how many of the other: **1:1, 1:N or M:N**.
- **Modality:** 1 if the relation is compulsory, 0 if it is optional.

:::fig Entity–relationship diagram of the clinic system
type: draw
size: 460 127.6
poly 7 97.6 85 97.6 85 117.6 7 117.6 thin fill=blue
text 46 104.9 "Patient" center size=7.6
text 46 87 "patient number (key)" center size=6.4
text 46 78 "name, phone, age" center size=6.4
poly 97 107.6 124 121.6 151 107.6 124 93.6 thin fill=cream
text 124 105 "books" center size=6.8
poly 173 97.6 251 97.6 251 117.6 173 117.6 thin fill=blue
text 212 104.9 "Appointment" center size=7.6
text 212 87 "number (key)" center size=6.4
text 212 78 "date, status" center size=6.4
poly 279 107.6 306 121.6 333 107.6 306 93.6 thin fill=cream
text 306 105 "is with" center size=6.8
poly 357 97.6 435 97.6 435 117.6 357 117.6 thin fill=blue
text 396 104.9 "Doctor" center size=7.6
text 396 87 "doctor number (key)" center size=6.4
text 396 78 "name, department" center size=6.4
line 85 107.6 97 107.6 navy
line 151 107.6 173 107.6 navy
line 251 107.6 279 107.6 navy
line 333 107.6 357 107.6 navy
text 91 112 "1" center bold size=7.4
text 162 112 "N" center bold size=7.4
text 265 112 "N" center bold size=7.4
text 345 112 "1" center bold size=7.4
poly 279 43.6 306 57.6 333 43.6 306 29.6 thin fill=cream
text 306 41 "has" center size=6.8
line 240 97.6 240 43.6 navy
line 240 43.6 279 43.6 navy
text 247 65 "1" left bold size=7.4
poly 357 33.6 435 33.6 435 53.6 357 53.6 thin fill=cream
text 396 40.9 "Payment" center size=7.6
text 396 23 "payment number (key)" center size=6.4
text 396 14 "amount, time, result" center size=6.4
line 333 43.6 357 43.6 navy
text 345 48 "1" center bold size=7.4
text 120 19 "rectangle = data object" center italic size=6.8
text 120 7 "diamond = relationship" center italic size=6.8
:::

:::note Example 4 (Cardinality and modality)
**Question.** Give the cardinality and the modality. (a) Patient and appointment. (b) Appointment and payment. (c) Student and course.

**Solution.**

- (a) One patient can have many appointments, and each appointment belongs to exactly one patient: **1:N**. A new patient may have none, so the modality on the side of the appointment is 0. On the side of the patient it is 1.
- (b) One appointment has at most one payment: **1:1**. The payment may not have been made yet (0), but a payment always belongs to an appointment (1).
- (c) One student takes many courses, and one course has many students: **M:N**. In a database it is broken by a third object, "registration".
:::

# 2.12 Class-Based Modeling

Class-based modeling represents the objects that the system will handle, the operations on them, the relationships between them, and the way in which they work together.

## 2.12.1 Identifying analysis classes

Do a **grammatical parse** of the use case or the problem statement: underline each **noun** and noun phrase (a possible class) and each **verb** (a possible operation). Analysis classes appear in these forms:

| Form | In the clinic system |
|---|---|
| External entities | Patient, payment gateway |
| Things | Prescription, report |
| Occurrences or events | Appointment, payment |
| Roles | Doctor, receptionist |
| Organizational units | Department |
| Places | Consulting room |
| Structures | Timetable of slots |

**Six selection characteristics (Coad and Yourdon).** A possible class is accepted if it has nearly all of these:

1. **Retained information:** the system must remember data about it.
2. **Needed services:** it has operations that change its attributes.
3. **Multiple attributes:** a class with only one attribute is better as an attribute of another class.
4. **Common attributes:** the same attributes apply to all its objects.
5. **Common operations:** the same operations apply to all its objects.
6. **Essential requirements:** external entities that produce or use information needed by the system.

:::note Example 5 (Grammatical parse)
**Question.** "A patient searches for a doctor by department and books an appointment for a free slot. The patient pays the fee, and the system sends a message." Find the analysis classes.

**Solution.**

| Noun | Decision | Reason |
|---|---|---|
| Patient | Accepted | Name, phone, age; has operations |
| Doctor | Accepted | Name, department, timings |
| Department | Accepted if it has its own data; otherwise an attribute of Doctor | Only a name is needed at first |
| Appointment | Accepted | Number, date, status; can be booked and cancelled |
| Slot | Accepted | Time, state (free or taken) |
| Fee | Rejected | One value: an attribute of Appointment |
| Payment (from "pays") | Accepted | Amount, time, result |
| System, message | Rejected | The system is the whole software; the message is an output |

The verbs *search, book, pay* and *send* become operations.
:::

## 2.12.2 Specifying attributes and operations

- **Attributes** describe the class. Ask: what data items fully define this class in this problem?
- **Operations** define the behaviour of an object. They fall into four groups: those that **change data** (add, delete, select), those that **compute**, those that **ask about the state** of an object, and those that **watch for an event**.

:::fig Class diagram of the clinic system
type: draw
size: 460 187.6
poly 10 166.6 114 166.6 114 181.6 10 181.6 thin fill=blue
text 62 171.4 "Patient" center size=7.4
poly 10 132.4 114 132.4 114 166.6 10 166.6 thin fill=white
poly 10 107.6 114 107.6 114 132.4 10 132.4 thin fill=white
text 15 156.6 "name" left size=6.4
text 15 147.2 "phone" left size=6.4
text 15 137.8 "age" left size=6.4
text 15 122.4 "register()" left size=6.4
text 15 113 "searchDoctor()" left size=6.4
poly 170 166.6 280 166.6 280 181.6 170 181.6 thin fill=cream
text 225 171.4 "Appointment" center size=7.4
poly 170 123 280 123 280 166.6 170 166.6 thin fill=white
poly 170 88.8 280 88.8 280 123 170 123 thin fill=white
text 175 156.6 "number" left size=6.4
text 175 147.2 "date" left size=6.4
text 175 137.8 "status" left size=6.4
text 175 128.4 "fee" left size=6.4
text 175 113 "book()" left size=6.4
text 175 103.6 "cancel()" left size=6.4
text 175 94.2 "sendMessage()" left size=6.4
poly 338 166.6 442 166.6 442 181.6 338 181.6 thin fill=blue
text 390 171.4 "Doctor" center size=7.4
poly 338 132.4 442 132.4 442 166.6 338 166.6 thin fill=white
poly 338 107.6 442 107.6 442 132.4 338 132.4 thin fill=white
text 343 156.6 "name" left size=6.4
text 343 147.2 "department" left size=6.4
text 343 137.8 "timings" left size=6.4
text 343 122.4 "seeDayList()" left size=6.4
text 343 113 "writePrescription()" left size=6.4
line 114 145.6 170 145.6 navy
text 142 150 "books" center italic size=6.8
text 119 135 "1" left bold size=7
text 165 135 "0..*" right bold size=7
line 280 145.6 338 145.6 navy
text 309 150 "is with" center italic size=6.8
text 285 135 "0..*" left bold size=7
text 333 135 "1" right bold size=7
poly 338 56.6 442 56.6 442 71.6 338 71.6 thin fill=pink
text 390 61.4 "Payment" center size=7.4
poly 338 31.8 442 31.8 442 56.6 338 56.6 thin fill=white
poly 338 7 442 7 442 31.8 338 31.8 thin fill=white
text 343 46.6 "amount" left size=6.4
text 343 37.2 "result" left size=6.4
text 343 21.8 "pay()" left size=6.4
text 343 12.4 "refund()" left size=6.4
line 225 88.6 225 43.6 navy
line 225 43.6 338 43.6 navy
text 282 48 "has" center italic size=6.8
text 231 77 "1" left bold size=7
text 333 33 "0..1" right bold size=7
text 20 49 "class name" left italic size=6.8
text 20 38 "attributes" left italic size=6.8
text 20 27 "operations" left italic size=6.8
text 20 13 "1, 0..1, 0..* = multiplicity" left italic size=6.8
:::

## 2.12.3 Class–responsibility–collaborator (CRC) modeling

A **CRC model** is a set of index cards. Each card has the name of the class at the top, its **responsibilities** on the left and its **collaborators** on the right.

- **Responsibilities** are the attributes and operations that matter for the class: anything the class *knows* or *does*.
- **Collaborators** are the other classes that it needs to fulfil a responsibility.

:::fig A CRC index card
type: draw
size: 460 129
poly 60 7 390 7 390 123 60 123 thin fill=white
poly 60 101 390 101 390 123 60 123 thin fill=blue
text 225 109.1 "Class: Appointment" center size=8
poly 60 87 390 87 390 101 60 101 thin fill=grey
text 150 91.4 "Responsibility" center bold size=7.4
text 320 91.4 "Collaborator" center bold size=7.4
line 252 101 252 7 thin
text 68 74.4 "knows its number, date and status" left size=7
text 262 74.4 "" left size=7
line 60 69 390 69 cons
text 68 58.4 "holds a free slot" left size=7
text 262 58.4 "Slot" left size=7
line 60 53 390 53 cons
text 68 42.4 "takes the fee" left size=7
text 262 42.4 "Payment" left size=7
line 60 37 390 37 cons
text 68 26.4 "is connected with a doctor" left size=7
text 262 26.4 "Doctor" left size=7
line 60 21 390 21 cons
text 68 10.4 "sends the confirmation" left size=7
text 262 10.4 "Patient" left size=7
:::

**Types of classes**

- **Entity (model or business) classes** come directly from the problem, for example Patient and Appointment. They are usually stored in a database.
- **Boundary classes** make the interface that the user sees, for example BookingScreen and Receipt.
- **Controller classes** manage a unit of work from start to end, for example BookingController. They create and update entity objects, and check the data.

**Guidelines for responsibilities:** spread the system intelligence over the classes; state each responsibility as generally as possible; keep information and its behaviour in the same class; keep information about one thing in one class; share responsibilities among related classes when it is suitable.

**Collaboration** is found by asking whether a class can do the work alone. Three relationships help: **is-part-of**, **has-knowledge-of**, and **depends-upon**.

**Review of a CRC model:** the reviewers get different cards. The leader reads a use case aloud, and passes a token to the person who holds the card of the named class. That person reads the responsibilities, and the group checks whether they satisfy the use case. If not, the cards are corrected.

## 2.12.4 Associations, dependencies and packages

- **Association:** two analysis classes are related, for example *Patient books Appointment*. **Multiplicity** shows the number of objects: 1, 0..1, 1..*, *.
- **Dependency:** one class depends on another in some way (client and server), for example *BookingScreen* depends on *Slot*. It is drawn as a dashed arrow with a stereotype such as «access».
- **Analysis package:** analysis classes are put in groups with names, such as *People*, *Booking* and *Payment*. Visibility is marked with + (public), − (hidden) and # (visible only inside the package).

# 2.13 Flow-Oriented Modeling

Flow-oriented modeling looks at the software as a system that changes input data into output data. Its diagram is the **data flow diagram (DFD)**. It belongs to structured analysis, but it is still one of the most widely used notations.

| Symbol | Meaning |
|---|---|
| Labelled arrow | Data object that flows |
| Circle (bubble) | Process that changes data |
| Rectangle | External entity: source or receiver of data |
| Two parallel lines | Data store |

**Guidelines for making a DFD**

1. The **level 0** DFD (context diagram) shows the whole software as one bubble.
2. The main inputs and outputs must be marked.
3. In the next level, separate the processes, the data objects and the data stores.
4. All arrows and bubbles must have meaningful names.
5. **Information flow continuity** (balancing) must be kept: the inputs and outputs of a bubble must be the same in the next level.
6. Refine one bubble at a time. Continue until every bubble does one simple function.

:::fig Level 0 DFD (context diagram) of the clinic system
type: draw
size: 460 103
poly 15 41 85 41 85 67 15 67 thin fill=grey
text 50 51.3 "Patient" center size=7.6
circle 225 54 38 thin fill=blue
text 225 60.2 "clinic" center size=6.6
text 225 51.4 "appointment" center size=6.6
text 225 42.6 "system" center size=6.6
poly 362 71 438 71 438 97 362 97 thin fill=grey
text 400 81.5 "Payment gateway" center size=7
poly 362 7 438 7 438 33 362 33 thin fill=grey
text 400 17.3 "Doctor" center size=7.6
arrow 85 62 188 62 navy
text 136 66.4 "booking request" center size=7.2
arrow 188 46 85 46 navy
text 136 34.4 "confirmation" center size=7.2
arrow 256 76 362 88 navy
text 302 90.4 "fee request" center size=7
arrow 362 78 261 66 navy
text 318 59.9 "payment result" center size=7
arrow 256 32 362 20 navy
text 300 13.4 "list of the day" center size=7
:::

:::fig Level 1 DFD of the clinic system
type: draw
size: 460 207
poly 11 76 69 76 69 102 11 102 thin fill=grey
text 40 86.3 "Patient" center size=7.6
poly 381 126 443 126 443 152 381 152 thin fill=grey
text 412 140.8 "Payment" center size=7
text 412 132.2 "gateway" center size=7
poly 389 20 443 20 443 46 389 46 thin fill=grey
text 416 30.3 "Doctor" center size=7.6
circle 150 139 26 thin fill=blue
text 150 145.2 "1" center size=6.6
text 150 136.4 "check" center size=6.6
text 150 127.6 "slot" center size=6.6
circle 282 139 26 thin fill=cream
text 282 145.2 "2" center size=6.6
text 282 136.4 "collect" center size=6.6
text 282 127.6 "fee" center size=6.6
circle 150 33 26 thin fill=green
text 150 39.2 "3" center size=6.6
text 150 30.4 "store" center size=6.6
text 150 21.6 "booking" center size=6.6
circle 332 33 26 thin fill=pink
text 332 39.2 "4" center size=6.6
text 332 30.4 "make list" center size=6.6
text 332 21.6 "of the day" center size=6.6
line 115 201 185 201 navy
line 115 185 185 185 navy
text 150 190.4 "slots" center size=7
line 209 41 275 41 navy
line 209 25 275 25 navy
text 242 30.4 "appointments" center size=7
arrow 69 97 126 128 navy
text 80 125.4 "booking" center size=6.8
text 80 116.4 "request" center size=6.8
arrow 142 164 142 184 navy
arrow 158 184 158 164 navy
text 136 171.4 "new state" right size=6.6
text 164 171.4 "free slots" left size=6.6
arrow 176 139 256 139 navy
text 216 143.4 "held slot" center size=6.8
arrow 307 146 381 146 navy
text 345 150.4 "fee request" center size=6.8
arrow 381 132 307 132 navy
text 345 120.4 "payment result" center size=6.8
arrow 262 122 170 50 navy
text 228 80.4 "paid booking" left size=6.8
arrow 126 44 69 80 navy
text 88 48.4 "confirmation" right size=6.8
arrow 176 33 209 33 navy
arrow 275 33 306 33 navy
arrow 358 33 389 33 navy
text 374 50.4 "list of" center size=6.8
text 374 41.4 "the day" center size=6.8
:::

Level 1 shows the same five external flows as level 0: the booking request, the confirmation, the fee request, the payment result and the list of the day. So the two levels are **balanced**.

**Control flow model:** many applications are driven by events and not by data. Event items are added as dashed arrows. Examples: a sensor is switched on, a button is pressed, a time limit is over.

**Control specification (CSPEC):** it describes the behaviour of the system at its level, by a **state diagram** or by a **process activation table** that shows which processes run for each event.

**Process specification (PSPEC):** it describes the process inside a bubble at the last level of refinement, by text, an algorithm in a program design language, equations, tables or diagrams.

:::note Example 6 (A process specification)
**Question.** Write the PSPEC of the process "check slot".

**Solution.**

```
PROCESS check slot
  read doctor, date, time
  find the slot in the slot store
  IF the slot is not found THEN return "invalid slot"
  ELSE IF state of the slot = "taken" THEN
       return the list of free slots on that date
  ELSE set the state of the slot to "held" for 10 minutes
       return "slot held"
  END IF
END PROCESS
```
:::

# 2.14 Behavioral Modeling

The models seen so far are static. The **behavioral model** shows how the software reacts to **external events**. The steps are:

1. Evaluate all the use cases to understand the order of interactions.
2. Identify the events that drive the interactions, and their relation to classes.
3. Make a sequence for each use case.
4. Build a state diagram for the system.
5. Review the model for accuracy and consistency.

**Identifying events:** an event occurs when the system and an actor exchange information. It is not the information itself, but the fact that it has been exchanged. Take the sentence: the patient **confirms the slot**. The part in bold is an event.

## 2.14.1 State diagram

There are two types of states:

- the **passive state** of a class: the present values of all its attributes;
- the **active state** of a class: its present situation as it goes through a change or a process.

An event, called a **trigger**, makes an object go from one active state to another. A **guard** is a condition that must be true for the change. An **action** happens at the same time as the change.

:::fig State diagram of a time slot
type: draw
size: 460 160.4
circle 24 111 0.5 thick
circle 24 111 1.2 thick
circle 24 111 1.9 thick
circle 24 111 2.6 thick
circle 24 111 3.3 thick
circle 24 111 4 thick
arrow 28 111 48 111 navy
poly 112.0 116 111.7 118.2 110.7 120.1 109.1 121.7 107.2 122.7 105.0 123 55.0 123 52.8 122.7 50.9 121.7 49.3 120.1 48.3 118.2 48.0 116 48.0 106 48.3 103.8 49.3 101.9 50.9 100.3 52.8 99.3 55.0 99 105.0 99 107.2 99.3 109.1 100.3 110.7 101.9 111.7 103.8 112.0 106 thin fill=green
text 80 108.4 "free" center size=6.8
poly 261.0 116 260.7 118.2 259.7 120.1 258.1 121.7 256.2 122.7 254.0 123 196.0 123 193.8 122.7 191.9 121.7 190.3 120.1 189.3 118.2 189.0 116 189.0 106 189.3 103.8 190.3 101.9 191.9 100.3 193.8 99.3 196.0 99 254.0 99 256.2 99.3 258.1 100.3 259.7 101.9 260.7 103.8 261.0 106 thin fill=cream
text 225 108.4 "held" center size=6.8
poly 416.0 116 415.7 118.2 414.7 120.1 413.1 121.7 411.2 122.7 409.0 123 351.0 123 348.8 122.7 346.9 121.7 345.3 120.1 344.3 118.2 344.0 116 344.0 106 344.3 103.8 345.3 101.9 346.9 100.3 348.8 99.3 351.0 99 409.0 99 411.2 99.3 413.1 100.3 414.7 101.9 415.7 103.8 416.0 106 thin fill=blue
text 380 108.4 "booked" center size=6.8
poly 416.0 24 415.7 26.2 414.7 28.1 413.1 29.7 411.2 30.7 409.0 31 351.0 31 348.8 30.7 346.9 29.7 345.3 28.1 344.3 26.2 344.0 24 344.0 14 344.3 11.8 345.3 9.9 346.9 8.3 348.8 7.3 351.0 7 409.0 7 411.2 7.3 413.1 8.3 414.7 9.9 415.7 11.8 416.0 14 thin fill=lav
text 380 16.4 "completed" center size=6.8
arrow 112 117 189 117 navy
text 150 127.4 "patient confirms the slot" center size=6.4
arrow 189 104 112 104 navy
text 150 92.4 "10 minutes are over" center size=6.4
text 150 83.4 "or payment failed" center size=6.4
arrow 261 111 344 111 navy
text 302 116.4 "payment done /" center size=6.4
text 302 100.4 "send message" center size=6.4
arrow 380 99 380 31 navy
text 374 64.4 "doctor closes the visit" right size=6.4
arrow 344 19 320 19 navy
circle 312 19 6.4 thin
circle 312 19 0.5 thick
circle 312 19 1 thick
circle 312 19 1.5 thick
circle 312 19 2 thick
circle 312 19 2.5 thick
circle 312 19 3 thick
line 380 123 380 145 navy
line 380 145 80 145 navy
arrow 80 145 80 123 navy
text 230 148.4 "patient cancels [more than 2 hours before] / return the fee" center size=6.4
:::

## 2.14.2 Sequence diagram

A **sequence diagram** shows how events cause changes from object to object **as a function of time**. Time runs downwards. Each vertical line is an object, and each arrow is an event.

:::fig Sequence diagram for booking an appointment
type: seq
lanes: Patient | actor | grey, Screen | boundary class | blue, Controller | controller class | cream, Slot | entity class | green, Gateway | payment | pink
Patient -> Screen : selects doctor and date
Screen -> Controller : ask for free slots
Controller -> Slot : find free slots
Slot --> Controller : list of slots
Controller --> Screen : list of slots
Patient -> Screen : confirms a slot
Screen -> Controller : book the slot
Controller -> Slot : hold for 10 minutes
Controller -> Gateway : ask for the fee
Gateway --> Controller : payment done
Controller -> Slot : mark as taken
Controller --> Patient : message with the number
:::

| Point | State diagram | Sequence diagram |
|---|---|---|
| Shows | The states of **one** class or system | The messages between **many** objects |
| Axis of time | Not shown | Runs downwards |
| Best for | Objects with many states | One use case in detail |

:::note Common mistakes in this module
- Writing only elicitation as requirements engineering. There are seven tasks, and management continues during the whole life.
- Mixing up normal, expected and exciting requirements. Expected requirements are the ones that the customer does not state.
- Treating an actor as a person. An actor is a role, and it can be a device or another system.
- Giving operations to a data object. A data object has only attributes; a class has both.
- Drawing a level 1 DFD whose outside arrows differ from level 0. The levels must be balanced.
- Joining two data stores, or a data store and an external entity, directly. Data must pass through a process.
- Mixing up activity and swimlane diagrams. Only the swimlane diagram shows who does each activity.
- Writing requirements that cannot be tested, such as "user friendly" or "fast".
:::

# 2.15 Practice (with answers)

:::panel
1. "The app must not lose data when the phone is switched off" was never said by the customer. What type of requirement is it? **Answer:** Expected requirement
2. Name the secondary actor when a shop app asks a bank to check a card. **Answer:** The bank (payment system)
3. Which diagram would you choose to show which department does each step of an admission? **Answer:** Swimlane diagram
4. Find the cardinality of book and member in a library where a member can borrow many books and a copy of a book is with one member at a time. **Answer:** Member to book copy is 1:N
5. "Colour" is found in a grammatical parse. Should it be a class? **Answer:** No; it is a single attribute
6. How many bubbles does a level 0 DFD have? **Answer:** One
7. Is BookingScreen an entity, a boundary or a controller class? **Answer:** Boundary class
8. An event "time limit is over" changes a slot from held to free. What is the event called in a state diagram? **Answer:** A trigger
:::

# Quick Revision

:::panel
- Seven tasks: inception, elicitation, elaboration, negotiation, specification, validation, management.
- Groundwork: stakeholders, viewpoints, collaboration, first (context-free) questions.
- QFD: normal, expected, exciting requirements.
- Use case: a story of how an actor uses the system. Primary and secondary actors.
- Four elements of the model: scenario-based, class-based, behavioral, flow-oriented.
- Negotiation aims at win–win. Validation looks for inconsistency, omission and ambiguity.
- Analysis model: what and not how; a bridge between the system description and the design.
- Activity diagram: flow with decisions and parallel bars. Swimlane: the same with responsibility.
- Data model: data objects, attributes, relationships, cardinality, modality.
- Classes: grammatical parse, six selection characteristics, attributes, operations, CRC cards.
- Entity, boundary and controller classes. Association and dependency. Packages.
- DFD: level 0, level 1, balancing. CSPEC and PSPEC.
- Behavior: events, state diagram (one class), sequence diagram (many objects in time).
:::

# 2.16 Important Exam Questions

:::panel
1. What is requirements engineering? Explain its seven distinct tasks.
2. Explain the steps needed to establish the groundwork for requirements engineering.
3. Explain collaborative requirements gathering and quality function deployment.
4. What is a use case? Explain how use cases are developed, with an example and a use case diagram.
5. Explain the elements of the requirements model.
6. Explain negotiating requirements and validating requirements.
7. Explain requirements analysis, its objectives and the rules of thumb for analysis modeling.
8. Explain scenario-based modeling. Draw an activity diagram and a swimlane diagram for an example.
9. Explain data objects, attributes, relationships and cardinality with an ER diagram.
10. How are analysis classes identified? Explain the six selection characteristics.
11. Explain class–responsibility–collaborator (CRC) modeling with an example card.
12. Explain flow-oriented modeling. Draw the level 0 and level 1 DFD for a system of your choice.
13. Explain behavioral modeling with a state diagram and a sequence diagram.
:::

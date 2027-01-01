---
code: BCS501
subject: Software Engineering and Project Management
scheme: VTU 2022 Scheme
module: 3
title: Agile Development and Principles that Guide Practice
syllabus: Agile development: what is agility, agility and the cost of change, what is an agile process, Extreme Programming (XP), other agile process models, a tool set for the agile process. Principles that guide practice: software engineering knowledge, core principles, principles that guide each framework activity. (Texts: 1. Roger S. Pressman, Software Engineering: A Practitioner’s Approach, 7th edition; 2. Bob Hughes, Mike Cotterell and Rajib Mall, Software Project Management, 6th edition)
---

# 3.1 What is Agility?

**Agility** is the ability to respond to change quickly and well. Change is everywhere in software: new members in the team, new technology, and new wishes of the customer. An agile team accepts this and works in a way that makes change easy.

Agility is more than a quick answer to change. An agile team also:

- makes **communication** easy, among team members, with business people, and between engineers and managers;
- gives importance to **fast delivery of working software**, and less to other work products;
- takes the **customer into the team**, and removes the "us and them" feeling;
- accepts that planning in an uncertain world has limits, so a project plan must be **flexible**.

## 3.1.1 The manifesto for agile software development

In 2001 Kent Beck and sixteen other developers signed a statement. Its values can be written in simple words like this:

| We value more | We value less (but still value) |
|---|---|
| Individuals and the way they work together | Processes and tools |
| Software that works | Complete documentation |
| Collaboration with the customer | Negotiation of the contract |
| Responding to change | Following a plan |

## 3.1.2 The twelve agility principles

1. Satisfy the customer by **early and continuous delivery** of valuable software.
2. **Welcome changing requirements**, even late in development.
3. **Deliver working software often**, from a couple of weeks to a couple of months.
4. Business people and developers must **work together daily**.
5. Build projects around **motivated people**. Give them support, and trust them.
6. The best way to give information is a **face-to-face talk**.
7. **Working software** is the main measure of progress.
8. Keep a **constant pace** that can be held for a long time.
9. Pay continuous attention to **technical excellence and good design**.
10. **Simplicity** is essential: the less unnecessary work, the better.
11. The best architectures, requirements and designs come from **self-organizing teams**.
12. At regular times the team **thinks about how to become better**, and then changes its behaviour.

# 3.2 Agility and the Cost of Change

In a conventional process the cost of change is small while the requirements are being gathered: a scenario is changed, or a line is added to a list. But if an important change is asked for during validation testing, the architecture, several components and many tests must be changed. The cost **rises steeply** with time.

:::fig Cost of change as a function of time
type: draw
size: 460 144
arrow 50 18.6 350 18.6 thin
text 353 7 "development time" right italic size=7
arrow 50 18.6 50 134.6 thin
text 54 132 "cost of change" left italic size=7
pline 50.0 24.6 52.2 24.7 54.5 24.8 56.8 24.9 59.0 25 61.2 25.1 63.5 25.2 65.8 25.3 68.0 25.5 70.2 25.6 72.5 25.7 74.8 25.9 77.0 26 79.2 26.1 81.5 26.3 83.8 26.4 86.0 26.6 88.2 26.8 90.5 27 92.8 27.1 95.0 27.3 97.2 27.5 99.5 27.7 101.8 28 104.0 28.2 106.2 28.4 108.5 28.7 110.8 28.9 113.0 29.2 115.2 29.4 117.5 29.7 119.8 30 122.0 30.3 124.2 30.6 126.5 30.9 128.8 31.3 131.0 31.6 133.2 32 135.5 32.3 137.8 32.7 140.0 33.1 142.2 33.5 144.5 33.9 146.8 34.3 149.0 34.7 151.2 35.2 153.5 35.6 155.8 36.1 158.0 36.6 160.2 37.1 162.5 37.6 164.8 38.1 167.0 38.7 169.2 39.2 171.5 39.8 173.8 40.4 176.0 41 178.2 41.6 180.5 42.2 182.8 42.8 185.0 43.5 187.2 44.1 189.5 44.8 191.8 45.5 194.0 46.2 196.2 46.9 198.5 47.7 200.8 48.4 203.0 49.2 205.2 50 207.5 50.8 209.8 51.6 212.0 52.5 214.2 53.3 216.5 54.2 218.8 55.1 221.0 56 223.2 56.9 225.5 57.8 227.8 58.8 230.0 59.8 232.2 60.8 234.5 61.8 236.8 62.8 239.0 63.9 241.2 64.9 243.5 66 245.8 67.1 248.0 68.2 250.2 69.4 252.5 70.5 254.8 71.7 257.0 72.9 259.2 74.1 261.5 75.3 263.8 76.6 266.0 77.9 268.2 79.2 270.5 80.5 272.8 81.8 275.0 83.2 277.2 84.5 279.5 85.9 281.8 87.3 284.0 88.8 286.2 90.2 288.5 91.7 290.8 93.2 293.0 94.7 295.2 96.2 297.5 97.8 299.8 99.4 302.0 101 304.2 102.6 306.5 104.3 308.8 105.9 311.0 107.6 313.2 109.3 315.5 111.1 317.8 112.8 320.0 114.6 red thick
pline 50.0 24.6 52.2 24.7 54.5 24.8 56.8 24.9 59.0 25.1 61.2 25.2 63.5 25.3 65.8 25.5 68.0 25.6 70.2 25.8 72.5 25.9 74.8 26.1 77.0 26.2 79.2 26.4 81.5 26.6 83.8 26.7 86.0 26.9 88.2 27.1 90.5 27.2 92.8 27.4 95.0 27.6 97.2 27.7 99.5 27.9 101.8 28.1 104.0 28.3 106.2 28.5 108.5 28.6 110.8 28.8 113.0 29 115.2 29.2 117.5 29.4 119.8 29.6 122.0 29.8 124.2 30 126.5 30.2 128.8 30.4 131.0 30.6 133.2 30.8 135.5 31 137.8 31.2 140.0 31.4 142.2 31.6 144.5 31.8 146.8 32 149.0 32.2 151.2 32.4 153.5 32.6 155.8 32.8 158.0 33 160.2 33.2 162.5 33.5 164.8 33.7 167.0 33.9 169.2 34.1 171.5 34.3 173.8 34.6 176.0 34.8 178.2 35 180.5 35.2 182.8 35.4 185.0 35.7 187.2 35.9 189.5 36.1 191.8 36.3 194.0 36.6 196.2 36.8 198.5 37 200.8 37.3 203.0 37.5 205.2 37.7 207.5 38 209.8 38.2 212.0 38.4 214.2 38.7 216.5 38.9 218.8 39.1 221.0 39.4 223.2 39.6 225.5 39.9 227.8 40.1 230.0 40.3 232.2 40.6 234.5 40.8 236.8 41.1 239.0 41.3 241.2 41.6 243.5 41.8 245.8 42 248.0 42.3 250.2 42.5 252.5 42.8 254.8 43 257.0 43.3 259.2 43.5 261.5 43.8 263.8 44.1 266.0 44.3 268.2 44.6 270.5 44.8 272.8 45.1 275.0 45.3 277.2 45.6 279.5 45.8 281.8 46.1 284.0 46.4 286.2 46.6 288.5 46.9 290.8 47.1 293.0 47.4 295.2 47.7 297.5 47.9 299.8 48.2 302.0 48.5 304.2 48.7 306.5 49 308.8 49.3 311.0 49.5 313.2 49.8 315.5 50.1 317.8 50.3 320.0 50.6 navy thick
text 262 84 "conventional process" right size=7.2
text 326 48 "agile process" left size=7.2
:::

The supporters of agility say that a well-designed agile process makes the curve **flat**. A change late in the project can be accepted without a great effect on cost and time. The reasons are **incremental delivery**, **continuous unit testing** and **pair programming**. There is still a discussion about how flat the curve can be, but there is evidence that the cost becomes clearly lower.

:::note Example 1 (Reading the two curves)
**Question.** In a conventional project, a change costs 1 unit during requirements, 5 units during design and 50 units after delivery. In an agile project the same change costs 1, 3 and 6 units. A project gets 10 changes: 4 in the requirements stage, 4 during design and 2 after delivery. Compare the costs.

**Solution.**

Conventional: 4 × 1 + 4 × 5 + 2 × 50 = 4 + 20 + 100 = **124 units**.

Agile: 4 × 1 + 4 × 3 + 2 × 6 = 4 + 12 + 12 = **28 units**.

Most of the difference comes from only two late changes. So flattening the end of the curve matters most.
:::

# 3.3 What is an Agile Process?

An agile process is based on **three assumptions** about software projects:

1. It is **difficult to predict** which requirements will stay and which will change, and how the priorities of the customer will change.
2. For many types of software, **design and construction are interleaved**. They should be done together, so that the design is proved as it is created. It is hard to say how much design is needed before construction.
3. Analysis, design, construction and testing are **not as predictable** as we would like.

So a process must be **adaptable**. But adaptation without progress has no value, so it must be **incremental**: small increments are delivered in short time periods, the customer evaluates each one, and the feedback is used for the next.

## 3.3.1 Human factors

The process must fit the needs of the people and the team, and not the other way round. An agile team should have:

| Trait | Meaning |
|---|---|
| Competence | Talent, software skills and knowledge of the process |
| Common focus | One goal: to deliver a working increment in the promised time |
| Collaboration | Work with each other and with all the stakeholders |
| Decision-making ability | The freedom to decide technical and project matters |
| Fuzzy problem-solving ability | Ability to deal with unclear things; the problem of today may not be the problem of tomorrow |
| Mutual trust and respect | The team is so strongly joined that the whole is greater than its parts |
| Self-organization | The team organizes itself, its process and its schedule |

# 3.4 Extreme Programming (XP)

**Extreme Programming (XP)** is the most widely used approach to agile development. Kent Beck wrote the main work on it. It uses an object-oriented approach.

## 3.4.1 XP values

1. **Communication:** close and informal talk between customers and developers, good metaphors, and continuous feedback.
2. **Simplicity:** design only for the needs of **now**, not for the future. If the design must be improved, it can be refactored later.
3. **Feedback:** it comes from three sources: the software itself (through unit tests), the customer (through acceptance tests) and the team.
4. **Courage** (discipline): it needs courage to design for today only, and to throw away code that is no longer needed.
5. **Respect:** among the team members, for the stakeholders, and for the software itself.

## 3.4.2 The XP process

XP has four framework activities: **planning, design, coding and testing**.

:::fig The Extreme Programming process
type: draw
size: 460 167
arrow 253.4 121 286.6 105 navy
arrow 286.6 63 253.4 47 navy
arrow 166.6 47 133.4 63 navy
arrow 133.4 105 166.6 121 navy
poly 152 123 268 123 268 161 152 161 thin fill=blue
text 210 148.2 "Planning" center size=6.8
text 210 139.6 "user stories, values," center size=6.8
text 210 131 "acceptance criteria" center size=6.8
poly 272 65 388 65 388 103 272 103 thin fill=cream
text 330 90.2 "Design" center size=6.8
text 330 81.6 "simple design, CRC cards," center size=6.8
text 330 73 "spike solutions" center size=6.8
poly 152 7 268 7 268 45 152 45 thin fill=green
text 210 32.2 "Coding" center size=6.8
text 210 23.6 "pair programming," center size=6.8
text 210 15 "refactoring" center size=6.8
poly 32 65 148 65 148 103 32 103 thin fill=pink
text 90 90.2 "Test" center size=6.8
text 90 81.6 "unit tests," center size=6.8
text 90 73 "acceptance tests" center size=6.8
line 90 103 90 142 gold
arrow 90 142 60 142 gold
text 56 143.4 "release:" right bold size=6.8
text 56 134.4 "increment" right size=6.8
text 210 86.4 "project velocity" center size=7
text 210 76.4 "is calculated" center size=7
:::

**1. Planning (the planning game)**

- The customer writes **user stories**: short descriptions of needed features, each on an index card.
- The customer gives each story a **value** (priority). The team gives it a **cost** in development weeks. If a story needs more than three weeks, the customer is asked to split it.
- The team and the customer agree on the stories of the next release and on its date. The stories are ordered in one of three ways: all stories in a few weeks; those with the highest value first; or those with the highest risk first.
- After the first release, the team calculates the **project velocity**: the number of customer stories implemented in the first release. It helps to estimate the later dates, and it shows whether too much was promised.

**2. Design**

- XP follows the **KIS** principle: keep it simple. Extra functions "for the future" are not welcome.
- **CRC cards** are used to think about the classes. They are the only design work product.
- When a hard design problem is met, a small prototype is built at once. It is called a **spike solution**.
- **Refactoring** is encouraged: the internal structure of the code is improved without changing its outside behaviour.

**3. Coding**

- **Unit tests are written first**, before the code. The developer then writes only what is needed to pass the test.
- **Pair programming:** two people work together at one computer. One thinks about the details of the code, and the other checks the standards and the fit with the whole design.
- **Continuous integration:** the code of each pair is joined with the work of the others every day. Errors are found early (**smoke testing**).

**4. Testing**

- The unit tests are put in a framework, so they can be run **automatically** and often (regression testing).
- **Acceptance tests** (customer tests) are specified by the customer. They look at the features that can be seen and are derived from the user stories.

:::note Example 2 (User stories and project velocity)
**Question.** A bus ticket app has 30 user stories. In the first release of 4 weeks, the team completed 6 stories. Find the project velocity, and the number of further releases of the same length. The customer then adds 6 new stories. What changes?

**Solution.** Project velocity = **6 stories per release**.

Stories left = 30 − 6 = 24, so 24/6 = **4 more releases** = 16 weeks.

With 6 new stories: (24 + 6)/6 = **5 more releases** = 20 weeks. If the date cannot be moved, the customer has to take 6 other stories out.

*A sample user story:* "As a passenger, I want to see my ticket without internet, so that I can show it in the bus." *Acceptance test:* switch off the network, open the app, and the ticket is shown.
:::

## 3.4.3 Industrial XP

**Industrial XP (IXP)** is a form of XP for large projects in large organizations. It has more management, a larger role for customers, and better technical practices. It adds **six new practices**:

1. **Readiness assessment:** is the environment, the team and the culture ready for XP?
2. **Project community:** not only a team; lawyers, quality auditors, manufacturing and sales people may also belong to it.
3. **Project chartering:** is there a good business reason for the project? Does it fit the goals of the organization?
4. **Test-driven management:** measurable "destinations" show the progress.
5. **Retrospectives:** a special technical review after an increment is delivered; it looks at issues, events and lessons learned.
6. **Continuous learning:** the members are encouraged to learn new methods.

## 3.4.4 The XP debate

| Problem raised by critics | Explanation |
|---|---|
| Requirements volatility | The customer is in the team, so changes come informally; the scope may grow and earlier work may have to be changed |
| Conflicting customer needs | Many projects have several customers with different needs. The team has no authority to decide between them |
| Requirements are written informally | User stories and tests are the only form. Critics say that a formal model is needed to find omissions and errors |
| Lack of formal design | For complex systems an overall design is needed for quality and maintainability |

# 3.5 Other Agile Process Models

All of them follow the manifesto, but each has its own main idea.

## 3.5.1 Adaptive Software Development (ASD)

Jim Highsmith proposed **ASD** for complex software and systems. It is based on **human collaboration and team self-organization**. Its life cycle has three phases:

:::fig Adaptive Software Development
type: draw
size: 460 120
arrow 256.6 74 297.3 47 navy
arrow 263.9 26 186.1 26 navy
arrow 152.7 47 193.4 74 navy
poly 162 76 288 76 288 114 162 114 thin fill=blue
text 225 101.2 "Speculation" center size=6.8
text 225 92.6 "adaptive cycle planning," center size=6.8
text 225 84 "mission, release plan" center size=6.8
poly 265.9 7 391.9 7 391.9 45 265.9 45 thin fill=cream
text 328.9 32.2 "Collaboration" center size=6.8
text 328.9 23.6 "requirements gathering," center size=6.8
text 328.9 15 "mini-specifications" center size=6.8
poly 58.1 7 184.1 7 184.1 45 58.1 45 thin fill=green
text 121.1 32.2 "Learning" center size=6.8
text 121.1 23.6 "focus groups, reviews," center size=6.8
text 121.1 15 "postmortems" center size=6.8
text 225 38.4 "self-organizing team" center italic size=6.8
:::

1. **Speculation:** the project is started, and **adaptive cycle planning** is done. It uses the mission of the customer, the constraints (such as the date) and the basic requirements to define the set of release cycles.
2. **Collaboration:** motivated people work together so that their talent and creative output are multiplied. They must trust each other: criticize without anger, help without bad feeling, work as hard as the others, have the needed skills, and tell about problems.
3. **Learning:** the team learns in three ways: **focus groups** (the customer gives feedback), **technical reviews**, and **project postmortems**.

## 3.5.2 Scrum

**Scrum** was developed by Jeff Sutherland and his team in the early 1990s. The name comes from the game of rugby.

:::fig The Scrum process flow
type: draw
size: 460 133
poly 10 45 94 45 94 89 10 89 thin fill=blue
text 52 73.2 "Product backlog:" center size=6.8
text 52 64.6 "features in order" center size=6.8
text 52 56 "of priority" center size=6.8
arrow 94 67 116 67 navy
poly 117 45 203 45 203 89 117 89 thin fill=cream
text 160 73.2 "Sprint backlog:" center size=6.8
text 160 64.6 "items chosen" center size=6.8
text 160 56 "for the sprint" center size=6.8
arrow 203 67 232 67 navy
poly 336.0 67 335.7 70.6 334.9 74.1 333.5 77.5 331.5 80.8 329.0 84 326.1 87 322.6 89.8 318.8 92.3 314.6 94.5 310.0 96.4 305.2 98.1 300.1 99.3 294.8 100.3 289.4 100.8 284.0 101 278.6 100.8 273.2 100.3 267.9 99.3 262.8 98.1 258.0 96.4 253.4 94.5 249.2 92.3 245.4 89.8 241.9 87 239.0 84 236.5 80.8 234.5 77.5 233.1 74.1 232.3 70.6 232.0 67 232.3 63.4 233.1 59.9 234.5 56.5 236.5 53.2 239.0 50 241.9 47 245.4 44.2 249.2 41.7 253.4 39.5 258.0 37.6 262.8 35.9 267.9 34.7 273.2 33.7 278.6 33.2 284.0 33 289.4 33.2 294.8 33.7 300.1 34.7 305.2 35.9 310.0 37.6 314.6 39.5 318.8 41.7 322.6 44.2 326.1 47 329.0 50 331.5 53.2 333.5 56.5 334.9 59.9 335.7 63.4 thin fill=green
text 284 69.4 "Sprint" center bold size=8
text 284 58.4 "up to 30 days" center size=6.8
arrow 336 67 358 67 navy
poly 359 45 445 45 445 89 359 89 thin fill=pink
text 402 73.2 "Working" center size=6.8
text 402 64.6 "increment, shown" center size=6.8
text 402 56 "in a demo" center size=6.8
pline 293.5 104.6 295.2 105.3 296.7 106.1 298.1 107 299.4 107.9 300.5 109 301.4 110.1 302.1 111.3 302.6 112.5 302.9 113.7 303.0 115 302.9 116.3 302.6 117.5 302.1 118.7 301.4 119.9 300.5 121 299.4 122.1 298.1 123 296.7 123.9 295.2 124.7 293.5 125.4 291.7 126 289.9 126.4 288.0 126.7 286.0 126.9 284.0 127 282.0 126.9 280.0 126.7 278.1 126.4 276.3 126 274.5 125.4 272.8 124.7 271.3 123.9 269.9 123 268.6 122.1 267.5 121 266.6 119.9 265.9 118.7 265.4 117.5 265.1 116.3 265.0 115 265.1 113.7 265.4 112.5 265.9 111.3 266.6 110.1 267.5 109 268.6 107.9 269.9 107 271.3 106.1 272.8 105.3 274.5 104.6 navy
arrow 276.3 104 281.4 102 navy
text 284 115.4 "daily" center size=6.6
text 284 107.4 "Scrum" center size=6.6
text 310 115.4 "every 24 hours, about 15 minutes" left italic size=6.6
line 402 45 402 7 navy
line 402 7 52 7 navy
arrow 52 7 52 45 navy
text 227 11.4 "new and changed requirements go back to the backlog" center size=6.8
:::

- **Backlog:** a list of features or requirements in order of priority. Items can be added at any time. The product manager updates the priorities.
- **Sprint:** a work unit that fulfils one requirement of the backlog in a fixed time-box, typically **30 days**. Changes are **not allowed** during a sprint, so the members work in a stable environment for a short time.
- **Scrum meeting:** a short meeting, usually **15 minutes, every day**. Three questions are asked: (1) What did you do since the last meeting? (2) What obstacles do you have? (3) What do you plan to do before the next meeting?
- The **Scrum master** leads the meeting and removes the obstacles.
- **Demo:** the increment is shown to the customer, who evaluates it.

:::note Example 3 (Planning a sprint)
**Question.** A team has 5 members. Each has 6 useful hours per day, and a sprint has 20 working days. The backlog has, in order of priority, A = 220 h, B = 180 h, C = 150 h, D = 90 h and E = 40 h. Which items go into the sprint?

**Solution.** Capacity = 5 × 6 × 20 = **600 hours**.

A + B + C = 220 + 180 + 150 = 550 h. Adding D gives 640 h, which is too much. 50 h are left, so E (40 h) can be taken: 590 h.

So the sprint has **A, B, C and E** if the product manager agrees to take E before D. Otherwise D is split into smaller items.
:::

## 3.5.3 Dynamic Systems Development Method (DSDM)

**DSDM** builds systems with tight time limits by **incremental prototyping**. It uses the **80 percent rule**: 80% of an application can be delivered in 20% of the time needed for the whole. So only enough work is done in each increment to go on to the next. Its life cycle has:

1. **Feasibility study:** is the application suitable for DSDM?
2. **Business study:** the functional and information requirements that give business value; the basic architecture.
3. **Functional model iteration:** incremental prototypes show the functions to the customer.
4. **Design and build iteration:** the prototypes are engineered so that they give real value to the users.
5. **Implementation:** the latest increment is put to use. It may not be 100% complete, so the work goes back to step 3.

## 3.5.4 Crystal

Alistair Cockburn and Jim Highsmith created the **Crystal family**. It is a **set of example agile processes**, with common core elements but different roles, patterns, work products and practices. A team chooses the member of the family that fits the size and the risk of its project. Cockburn describes development as a "cooperative game" with limited resources: the first goal is to deliver useful software, and the second is to prepare for the next game.

## 3.5.5 Feature Driven Development (FDD)

**FDD** was conceived by Peter Coad and extended for larger projects. A **feature** is a function with value to the client that can be implemented in **two weeks or less**. It is written as:

*action – result – object*, for example "calculate the total of a sale", "show the seats of a bus".

Five framework activities: **develop an overall model, build a features list, plan by feature, design by feature, build by feature**. Six milestones are used for each feature: design walkthrough, design, design inspection, code, code inspection, promote to build.

## 3.5.6 Lean Software Development (LSD)

It brings the ideas of lean manufacturing to software. The principles are: **eliminate waste, build quality in, create knowledge, defer commitment, deliver fast, respect people, optimize the whole**. For example, "eliminate waste" means: add no extra features, estimate the effect of each new requirement, and remove steps of the process that do not help.

## 3.5.7 Agile Modeling (AM)

Scott Ambler proposed **Agile Modeling** for large, important systems where models are needed. The models are not perfect, but they are good enough. Its main principles are:

1. **Model with a purpose:** know the goal before making a model.
2. **Use multiple models:** each one should show a different aspect.
3. **Travel light:** keep only the models that give long-term value.
4. **Content is more important than presentation.**
5. **Know the models and the tools** that you use.
6. **Adapt locally:** change the approach to suit the team.

## 3.5.8 Agile Unified Process (AUP)

**AUP** is "serial in the large" and "iterative in the small". It keeps the phases of the Unified Process (inception, elaboration, construction, transition), and inside each phase the team iterates. Each iteration has **modeling, implementation, testing, deployment, configuration and project management, and environment management**.

## 3.5.9 Comparison

| Model | Main idea | Time unit |
|---|---|---|
| XP | Pair programming, tests first, refactoring | Release of a few weeks |
| Scrum | Backlog, sprint, daily meeting | Sprint of about 30 days |
| ASD | Speculate, collaborate, learn | Adaptive cycles |
| DSDM | Prototypes in fixed time; the 80% rule | Time-boxed iterations |
| Crystal | A family of processes; choose one that fits | Depends on the project |
| FDD | Small features with client value | Two weeks or less per feature |
| LSD | Remove waste | As fast as possible |
| AM | Just enough models | – |
| AUP | UP phases, with iterations | Iterations inside phases |

# 3.6 A Tool Set for the Agile Process

Some people think that tools are less important in an agile project. But tools that help the team to communicate are very useful. The tool set contains:

- **Social tools:** they start with hiring: a pair programming session with the applicant shows whether the person fits the team.
- **Collaborative and communication tools:** often "low-tech": whiteboards, poster sheets, index cards, sticky notes, and sitting close together.
- **Project management tools:** they replace the Gantt chart by **earned value charts** or graphs of tests created against tests passed.
- **Work environment:** common work areas, electronic whiteboards, and areas for informal meetings.
- **Process tools:** pair programming and time-boxing are also tools if they help the work.

A tool is useful if it makes quick work of a task, or if it gives a better end product.

# 3.7 Software Engineering Knowledge

Many people say that the knowledge of a software engineer becomes old in three years. This is true for knowledge of a particular **technology**, such as one language or one framework. But there is another kind of knowledge: **software engineering principles**. They do not become old so fast, and they guide an engineer during the whole career. Steve McConnell estimated that by about the year 2000 this stable core already formed about 75% of the knowledge needed to develop a complex system.

# 3.8 Core Principles

## 3.8.1 Principles that guide the process

1. **Be agile:** keep the approach simple and the work products short.
2. **Focus on quality at every step:** the exit condition of each activity is the quality of its work product.
3. **Be ready to adapt:** a process is not a religion; change it when needed.
4. **Build an effective team:** the people are the most important part. Build a self-organizing team with mutual trust.
5. **Establish mechanisms for communication and coordination:** many projects fail because information is lost.
6. **Manage change:** have a way to ask for, assess, approve and implement changes.
7. **Assess risk:** many things can go wrong; prepare a plan for them.
8. **Create work products that give value to others:** every product will be used by someone else.

## 3.8.2 Principles that guide practice

1. **Divide and conquer:** a large problem is easier to solve when it is divided into **separate concerns**.
2. **Understand the use of abstraction:** an abstraction is a simpler view of something complex.
3. **Strive for consistency:** in the model, the design, the code and the screens.
4. **Focus on the transfer of information:** from a database to a user, from one component to another. Interfaces need special care.
5. **Build software with effective modularity:** each module has one function, with low coupling to the others.
6. **Look for patterns:** a pattern helps to solve problems that come again.
7. **Show the problem and its solution from different viewpoints**, when it is possible.
8. **Remember that someone will maintain the software.**

# 3.9 Principles that Guide Each Framework Activity

## 3.9.1 Communication principles

1. **Listen** to the speaker and not to your own next answer.
2. **Prepare before you communicate.**
3. **Someone should facilitate** the meeting.
4. **Face-to-face communication is best**, with a drawing or a document.
5. **Take notes and record decisions.**
6. **Strive for collaboration.**
7. **Stay focused:** finish one topic before the next.
8. **If something is unclear, draw a picture.**
9. **Move on** once you agree, if you cannot agree, or if a point cannot be made clear now.
10. **Negotiation is not a contest or a game:** it works best when both parties win.

## 3.9.2 Planning principles

1. **Understand the scope** of the project.
2. **Involve the stakeholders** in the planning.
3. **Recognize that planning is iterative:** a plan is never carved in stone.
4. **Estimate on the basis of what you know.**
5. **Consider risk** as you define the plan.
6. **Be realistic:** people do not work 100% of every day.
7. **Adjust the granularity:** near tasks in fine detail, far tasks in coarse detail.
8. **Define how you will ensure quality.**
9. **Describe how you will deal with change.**
10. **Track the plan often** and adjust it.

## 3.9.3 Modeling principles

There are two classes of models: **requirements (analysis) models** and **design models**.

**General principles (from Agile Modeling)**

1. The main goal is to build software, not to create models.
2. Travel light: do not create more models than you need.
3. Make the simplest model that describes the problem or the software.
4. Build models in a way that makes change easy.
5. State a clear purpose for each model.
6. Adapt the models to the system.
7. Make useful models, but forget about perfect models.
8. Do not be strict about the notation if the meaning is clear.
9. If your feeling says that a model is not right, there is probably a reason.
10. Get feedback as soon as possible.

**Requirements modeling principles**

1. The **information domain** must be represented and understood.
2. The **functions** must be defined.
3. The **behaviour** (reaction to external events) must be represented.
4. The models must be **partitioned in layers**, from general to detail.
5. The analysis should go **from essential information towards implementation detail**.

**Design modeling principles**

1. The design must be **traceable** to the requirements model.
2. Always consider the **architecture** first.
3. The design of **data** is as important as the design of functions.
4. **Interfaces** (internal and external) must be designed with care.
5. The **user interface** must fit the needs of the end user.
6. Components should be **functionally independent** (high cohesion).
7. Components should be **loosely coupled**.
8. Design models should be **easy to understand**.
9. The design should be developed **iteratively**, and each step should make it simpler.

## 3.9.4 Construction principles

Construction contains **coding** and **testing**.

**Preparation (before you write code):** understand the problem; understand the basic design; choose a suitable language and environment; write a set of unit tests.

**Coding**

1. Follow the rules of structured programming.
2. Consider pair programming.
3. Select data structures that meet the needs of the design.
4. Create interfaces that agree with the architecture.
5. Keep conditions simple, and nested loops easy to test.
6. Use meaningful names and follow the local standards.
7. Write code that documents itself, with a clear layout.

**Validation (after the first coding pass):** do a code walkthrough; run the unit tests and correct the errors; refactor the code.

**Testing principles (Davis and others)**

1. All tests should be **traceable to customer requirements**.
2. Tests should be **planned long before** testing begins.
3. The **Pareto principle** applies: about 80% of the errors come from 20% of the components.
4. Testing should begin **"in the small"** and go towards **"in the large"**.
5. **Exhaustive testing is not possible.**

A **good test** has a high chance of finding an error that is not yet known. Testing can show that errors are present, but it **cannot prove that there are no errors**.

:::note Example 4 (Why exhaustive testing is not possible)
**Question.** A function has two inputs, and each is a 16-bit integer. One test takes 1 ms. How long would it take to test all pairs of inputs?

**Solution.** Number of pairs = 2^{16} × 2^{16} = 2^{32} = 4 294 967 296.

Time = 4 294 967 296 × 10^{−3} s = 4 294 967 s = 4 294 967/86 400 ≈ **49.7 days**.

This is for one small function with two inputs. So we select test cases, such as the limits of each range and one value from each class of inputs.
:::

:::note Example 5 (The Pareto principle)
**Question.** A system has 40 components. Tests found 200 errors, and 160 of them were in 8 components. Does this fit the Pareto principle? What should the team do?

**Solution.** 8/40 = 20% of the components have 160/200 = **80%** of the errors, so it fits exactly. The team should review and test these 8 components more carefully, and redesign them if necessary.
:::

## 3.9.5 Deployment principles

Deployment contains **delivery, support and feedback**. It happens many times, because increments are delivered.

1. **Manage the expectations of the customer:** do not promise more than you can deliver.
2. **Assemble and test a complete delivery package:** executable software, support data, support documents. Test it on all the systems where it will run (beta test).
3. **Establish a support plan before delivery.**
4. **Give suitable instructions** to the end users: training, help, and what is different in this increment.
5. **Fix buggy software first, and deliver it later.** A customer forgets a late delivery after some days, but never forgets the problems of bad software.

:::note Common mistakes in this module
- Saying that agile means "no documents and no plan". Agile teams plan and document, but only as much as is useful.
- Writing that changes are accepted during a sprint. In Scrum the work of a running sprint is not changed.
- Mixing up unit tests and acceptance tests. Developers write unit tests; the customer specifies acceptance tests.
- Describing refactoring as adding new features. Refactoring improves the internal structure and keeps the behaviour.
- Mixing up the XP values (five) and the XP framework activities (four).
- Drawing the agile cost curve as zero. The cost still rises, but slowly.
- Saying that testing proves the software has no errors. It can only show errors that exist.
:::

# 3.10 Practice (with answers)

:::panel
1. A team finishes 8 stories in every release. 44 stories are left. How many releases are needed? **Answer:** 5.5, so 6 releases
2. In which agile model is a small experiment program called a spike solution? **Answer:** Extreme Programming
3. "Print the bill of a customer" is a unit of work with client value that takes one week. What is it called in FDD? **Answer:** A feature
4. A daily meeting of a Scrum team takes 1 hour. What is wrong? **Answer:** It should be about 15 minutes, with only the three questions
5. Which planning principle is broken if a plan assumes 8 productive hours each day for every member? **Answer:** Be realistic
6. 12 of 60 modules have 75 of 100 errors. Is the Pareto rule about right? **Answer:** Yes; 20% of the modules have 75% of the errors
7. A customer adds a new feature on day 10 of a 30-day sprint. Where does it go? **Answer:** Into the product backlog, for a later sprint
8. Name the three phases of ASD. **Answer:** Speculation, collaboration, learning
:::

# Quick Revision

:::panel
- Agility: quick and effective response to change. Manifesto: people, working software, customer, change.
- Twelve principles: early delivery, welcome change, daily work together, simplicity, self-organizing teams …
- The agile cost-of-change curve is flatter than the conventional one.
- Three assumptions: requirements are hard to predict, design and construction are interleaved, steps are not predictable.
- XP values: communication, simplicity, feedback, courage, respect.
- XP activities: planning (stories, velocity), design (CRC, spike, refactoring), coding (pairs, tests first), testing.
- Industrial XP: six new practices.
- Scrum: backlog, sprint, daily meeting, demo. ASD: speculation, collaboration, learning.
- DSDM: 80 percent rule. Crystal: a family. FDD: features of two weeks or less. LSD: remove waste. AM: travel light. AUP: serial in the large, iterative in the small.
- Core principles: eight for the process and eight for practice.
- Communication 10, planning 10, modeling, construction (coding and testing) and deployment 5 principles.
- Testing: traceable, planned early, Pareto, small to large, exhaustive testing impossible.
:::

# 3.11 Important Exam Questions

:::panel
1. What is agility? Explain the agility principles.
2. Explain agility and the cost of change with a neat graph.
3. What is an agile process? State its assumptions and the human factors of an agile team.
4. Explain the XP values and the XP process with a neat diagram.
5. Write notes on Industrial XP and the XP debate.
6. Explain the Scrum process model with a neat diagram.
7. Explain Adaptive Software Development and the Dynamic Systems Development Method.
8. Explain Feature Driven Development, Crystal and Lean Software Development.
9. Explain Agile Modeling and the Agile Unified Process. Write a note on the tool set for the agile process.
10. Explain the core principles that guide the process and the practice.
11. Explain the communication principles and the planning principles.
12. Explain the modeling principles for requirements and design models.
13. Explain the construction principles for coding and testing, and the deployment principles.
:::

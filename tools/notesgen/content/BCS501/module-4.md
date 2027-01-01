---
code: BCS501
subject: Software Engineering and Project Management
scheme: VTU 2022 Scheme
module: 4
title: Introduction to Project Management
syllabus: Introduction, project and importance of project management, contract management, activities covered by software project management, plans, methods and methodologies, some ways of categorizing software projects, stakeholders, setting objectives, business case, project success and failure, management and management control, project management life cycle, traditional versus modern project management practices. Project evaluation: evaluation of individual projects, cost–benefit evaluation techniques, risk evaluation. (Texts: 1. Roger S. Pressman, Software Engineering: A Practitioner’s Approach, 7th edition; 2. Bob Hughes, Mike Cotterell and Rajib Mall, Software Project Management, 6th edition)
---

# 4.1 Introduction: Why Software Project Management is Important

**Software project management (SPM)** is the planning, monitoring and control of a software project so that the software is delivered in time, within the budget, and with the agreed functions and quality.

It is important for these reasons:

1. **Money:** governments and companies spend very large amounts on information technology. Often more is spent on computer systems than on roads or other building works, so bad management wastes public and private money.
2. **Many projects fail or are challenged.** Surveys such as the *CHAOS* reports of the Standish Group showed that only about one third of the projects were fully successful. Many were late, cost more, or gave fewer functions, and some were cancelled.
3. **The cause is often management.** In most of the failed projects the programmers were able to do the work. What was missing was good planning, control of changes, and communication.
4. **Management skills can be used in other fields too.** Planning, estimation, monitoring and dealing with people are useful in any job.

# 4.2 What is a Project?

A **project** is a planned activity: a set of tasks with a definite start and end, done to reach a definite objective. A project is different from a routine job and from a free experiment.

| Routine job | Project | Exploratory work |
|---|---|---|
| Repeated every day, for example paying salaries | Done once, with a plan, for example making the payroll program | The result is not known, for example searching for a new medicine |
| No uncertainty | Some uncertainty | Very high uncertainty |
| Little planning is needed | **Planning is useful and possible** | Exact planning is not possible |

**Characteristics of a project**

1. **Non-routine** tasks are involved.
2. **Planning** is required.
3. Specific objectives are to be met, or a specified product is to be made.
4. It has a **predetermined time span**.
5. The work is done **for someone other than yourself**.
6. It needs **several specialisms** (different skills).
7. A **temporary group** is formed to do the work.
8. The work is done in **several phases**.
9. The **resources** (people, money, machines) are limited.
10. The project is large or complex.

The more of these points are true, the more difficult the task is. Size matters very much: a project with 20 developers is much harder than one with 10, because more coordination is needed.

:::note Example 1 (Is it a project?)
**Question.** Put these activities in order from the one most like a project to the one least like it: (a) making a new examination portal for a university, (b) producing the daily newspaper, (c) getting married, (d) taking the attendance of a class.

**Solution.**

1. (a) The portal: done once, with a plan, a date, a budget, a customer and many skills. It is clearly a project.
2. (c) A marriage: done once, with a date, a budget and a temporary group. It is like a project, but small.
3. (b) A newspaper: every issue is new and has a deadline, but the process is the same each day.
4. (d) Attendance is a routine task.
:::

# 4.3 Software Projects versus Other Types of Project

Fred Brooks gave four features that make software projects harder than others.

| Feature | Meaning | Compare with a bridge |
|---|---|---|
| **Invisibility** | The progress of software cannot be seen directly. Management must make the invisible visible | Anyone can see how much of a bridge is ready |
| **Complexity** | For each rupee spent, software has more complexity than other products | A bridge has fewer different parts |
| **Conformity** | A physical engineer deals with laws of nature that do not change. Software must follow the changing rules of people and organizations | The strength of steel does not change |
| **Flexibility** | Software is easy to change, so people expect it to change. This means many changes are asked for | No one asks to move a finished bridge |

# 4.4 Contract Management and Technical Project Management

Many organizations do not write their own software. They give a **contract** to an outside company.

- The **client** (customer) appoints a project manager who **supervises the contract**. This person does not estimate the effort of each component. The client only needs the whole project within the budget and the time, and gives many technical decisions to the contractor.
- On the **supplier** side there are project managers who deal with the more technical matters: estimates of each task, allocation of staff, design decisions, testing.

So there are two views of the same project. **Contract management** looks at deliverables, dates, payments and acceptance. **Technical project management** looks at the work inside the project.

**Main points in a contract:** definition of the terms, the product to be delivered, the environment, the support and training, the standards to be used, the acceptance procedure, the price and the method of payment, the handling of changes, and what happens when one side does not do its part.

# 4.5 Activities Covered by Software Project Management

A software project is not only the writing of software. It usually has **three successive processes**.

:::fig The three processes of a software project
type: draw
size: 460 90.6
poly 12 44.6 116 44.6 116 74.6 12 74.6 thin fill=blue
text 64 56.8 "1. Feasibility study" center size=7.8
poly 156 44.6 260 44.6 260 74.6 156 74.6 thin fill=cream
text 208 56.8 "2. Planning" center size=7.8
arrow 116 59.6 156 59.6 navy
poly 302 44.6 422 44.6 422 74.6 302 74.6 thin fill=green
text 362 56.8 "3. Project execution" center size=7.8
arrow 260 59.6 302 59.6 navy
text 64 33 "Is it worth doing?" center italic size=7
text 208 33 "How do we do it?" center italic size=7
text 362 33 "Do it" center italic size=7
line 330 74.6 330 84.6 red
line 330 84.6 228 84.6 red
arrow 228 84.6 228 74.6 red
text 225 7 "each stage of the execution gives information for planning the next stage" center size=7
:::

**1. Feasibility study:** is the project worth starting? The requirements are studied in outline, and the cost, the technical risks and the value of the benefits are estimated. It may be a project of its own. If there are several ideas, it helps to choose among them.

**2. Planning:** if the result is positive, a plan is made. For a large project the whole detailed plan is not made at the beginning. An outline is made for the whole project and a detailed plan for the first stage. The next stages are planned when more is known.

**3. Project execution:** the project is done. It has **design** and **implementation** sub-phases. Design means deciding the form of the product (screens, components); planning means deciding which activities are to be done. The two are different but they influence each other.

**The software development life cycle (from ISO 12207)**

| Activity | Work done |
|---|---|
| Requirements analysis | Find what the users need: functions, quality and resources |
| Architecture design | Divide the system into components: hardware, software, manual work |
| Detailed design | Design each software unit in detail |
| Code and test | Write each unit in a language and test it alone |
| Integration | Join the components and test them together |
| Qualification testing | Test the whole system against the requirements |
| Installation | Make the system ready for use: data, hardware, training |
| Acceptance support | Solve the problems found after installation; maintenance |

# 4.6 Plans, Methods and Methodologies

- A **method** relates to a **type** of activity in general. Example: "to find the requirements, talk to the users, draw use cases, and check them".
- A **plan** takes the method and changes it into **real activities**. For each activity it gives the start and end dates, who will do it, and which tools and materials will be used.
- The output of one method can be the input of another. Groups of methods or techniques are called **methodologies**, for example object-oriented design.

**In short:** method = the *way* of doing a type of work. Plan = method + dates + people + resources.

# 4.7 Some Ways of Categorizing Software Projects

Projects differ, and the management must fit the type.

| Way of categorizing | Types | Effect on management |
|---|---|---|
| **Users** | *Compulsory users:* the staff must use it, such as an order system in an office. *Voluntary users:* such as a game | With voluntary users it is hard to get requirements; market surveys and prototypes are needed |
| **Information or embedded systems** | *Information system:* helps staff to do office work. *Embedded (real-time) system:* controls a machine, such as a lift | Embedded systems need more care in timing and safety |
| **Product or service** | *Generic product:* sold to many customers. *Software service:* customization, maintenance, testing, consultancy | Services grow faster in India; they begin with existing code |
| **Outsourced projects** | A part of the work is given to another company, because skills are missing or the cost is lower | The project manager must manage the subcontractor |
| **Objective-driven or product-driven** | *Objective-driven:* a problem is to be solved in the best way. *Product-driven:* a given product is to be made, as specified | Often the first stage finds the best solution (objective), and the second builds it (product) |

:::note Example 2 (Categorizing projects)
**Question.** Categorize: (a) a mobile game, (b) software for a washing machine, (c) changing an accounting package for one company, (d) "reduce the waiting time in our bank branches".

**Solution.**

- (a) Generic product with voluntary users.
- (b) Embedded, real-time system; product-driven.
- (c) Software service (customization) with compulsory users.
- (d) Objective-driven: the result may be a token system, a mobile app, or more staff. After the solution is chosen, a product-driven project follows.
:::

**Project charter:** a short document by which the top management gives the project a formal start. It names the project manager, gives the authority to use the resources, and states the objectives, the scope, the budget, the main dates and the main risks.

# 4.8 Stakeholders

**Stakeholders** are people who have an interest in the project. They must be identified early, because their cooperation is needed. There are three categories:

:::fig Three categories of stakeholders
type: draw
size: 460 153
poly 435.0 77 433.8 84.3 430.4 91.6 424.7 98.6 416.8 105.5 406.9 112 394.9 118.1 381.1 123.8 365.5 129 348.4 133.6 330.0 137.6 310.4 140.9 289.9 143.6 268.7 145.5 247.0 146.6 225.0 147 203.0 146.6 181.3 145.5 160.1 143.6 139.6 140.9 120.0 137.6 101.6 133.6 84.5 129 68.9 123.8 55.1 118.1 43.1 112 33.2 105.5 25.3 98.6 19.6 91.6 16.2 84.3 15.0 77 16.2 69.7 19.6 62.4 25.3 55.4 33.2 48.5 43.1 42 55.1 35.9 68.9 30.2 84.5 25 101.6 20.4 120.0 16.4 139.6 13.1 160.1 10.4 181.3 8.5 203.0 7.4 225.0 7 247.0 7.4 268.7 8.5 289.9 10.4 310.4 13.1 330.0 16.4 348.4 20.4 365.5 25 381.1 30.2 394.9 35.9 406.9 42 416.8 48.5 424.7 55.4 430.4 62.4 433.8 69.7 thin fill=grey
poly 371.0 65 370.2 70.2 367.8 75.4 363.9 80.5 358.4 85.3 351.4 90 343.1 94.4 333.5 98.5 322.7 102.2 310.8 105.5 298.0 108.3 284.4 110.7 270.1 112.6 255.4 113.9 240.3 114.7 225.0 115 209.7 114.7 194.6 113.9 179.9 112.6 165.6 110.7 152.0 108.3 139.2 105.5 127.3 102.2 116.5 98.5 106.9 94.4 98.6 90 91.6 85.3 86.1 80.5 82.2 75.4 79.8 70.2 79.0 65 79.8 59.8 82.2 54.6 86.1 49.5 91.6 44.7 98.6 40 106.9 35.6 116.5 31.5 127.3 27.8 139.2 24.5 152.0 21.7 165.6 19.3 179.9 17.4 194.6 16.1 209.7 15.3 225.0 15 240.3 15.3 255.4 16.1 270.1 17.4 284.4 19.3 298.0 21.7 310.8 24.5 322.7 27.8 333.5 31.5 343.1 35.6 351.4 40 358.4 44.7 363.9 49.5 367.8 54.6 370.2 59.8 thin fill=cream
poly 311.0 51 310.5 53.9 309.1 56.8 306.8 59.7 303.6 62.4 299.5 65 294.6 67.5 288.9 69.7 282.5 71.8 275.5 73.7 268.0 75.2 260.0 76.6 251.6 77.6 242.9 78.4 234.0 78.8 225.0 79 216.0 78.8 207.1 78.4 198.4 77.6 190.0 76.6 182.0 75.2 174.5 73.7 167.5 71.8 161.1 69.7 155.4 67.5 150.5 65 146.4 62.4 143.2 59.7 140.9 56.8 139.5 53.9 139.0 51 139.5 48.1 140.9 45.2 143.2 42.3 146.4 39.6 150.5 37 155.4 34.5 161.1 32.3 167.5 30.2 174.5 28.3 182.0 26.8 190.0 25.4 198.4 24.4 207.1 23.6 216.0 23.2 225.0 23 234.0 23.2 242.9 23.6 251.6 24.4 260.0 25.4 268.0 26.8 275.5 28.3 282.5 30.2 288.9 32.3 294.6 34.5 299.5 37 303.6 39.6 306.8 42.3 309.1 45.2 310.5 48.1 thin fill=blue
text 225 52.4 "project team" center bold size=7.6
text 225 41.4 "direct control" center size=6.8
text 225 97.4 "same organization" center bold size=7.6
text 225 86.4 "users, other departments: negotiation" center size=6.8
text 225 131.4 "outside the organization" center bold size=7.6
text 225 120.4 "customers, contractors: legal contract" center size=6.8
:::

1. **Internal to the project team:** they are under the direct control of the project leader.
2. **External to the project team but in the same organization:** for example the users of the system and the information management group. Their commitment has to be negotiated.
3. **External to both the team and the organization:** for example customers who will use the system, or contractors. The relation is based on a legal contract.

Each type may have different objectives. A successful project leader recognizes these interests and brings them together. Boehm and Ross called this **Theory W**: the manager tries to create situations in which all the parties win ("W" for win–win).

A **communication plan** is made at the start. It lists each stakeholder, the purpose, the time, the method and the person responsible for the communication.

# 4.9 Setting Objectives

**Objectives** say what the project must achieve, and not how. They should tell the stakeholders when the project is a success. A good form is: *"the project will be regarded as a success if …"*.

- There may be many stakeholders, so a **project authority** (also called a **steering committee, project board or project management board**) is needed. It has overall responsibility for setting, monitoring and changing the objectives.
- The project manager runs the project day by day and reports to it regularly.

**Sub-objectives and goals:** a person can be responsible only for what is under his or her control. So the overall objective is broken into **goals** or sub-objectives for each group. These are steps on the way: "to reach objective X, the following must be in place".

**SMART objectives**

| Letter | Meaning | Explanation |
|---|---|---|
| S | Specific | Clear and well defined, not vague |
| M | Measurable | There is a measure of effectiveness |
| A | Achievable | Within the power of the person or group |
| R | Relevant | It fits the true purpose of the project |
| T | Time constrained | There is a date by which it must be reached |

**Measures of effectiveness:** they give a practical way to check that an objective has been met. A *performance measurement* is taken on the finished system, such as the mean time between failures. A *predictive measurement* is taken during the project, such as the number of errors found in inspections.

:::note Example 3 (Writing a SMART objective)
**Question.** Improve the objective "make the clinic booking better".

**Solution.** "By 30 June, at least 60% of the appointments of the clinic will be booked online, and the average waiting time of a patient will fall from 45 minutes to 20 minutes."

- Specific: online booking and waiting time
- Measurable: 60% and 20 minutes
- Achievable: most patients already have a phone (checked by a survey)
- Relevant: less waiting is the real need
- Time constrained: 30 June
:::

# 4.10 The Business Case

Most projects need a **justification**, or **business case**: the effort and the cost of the project must be seen as worthwhile because of the benefits that will come at the end. Often a **cost–benefit analysis** is part of the feasibility study. It answers:

- What will the development and the operation cost?
- What is the value of the benefits (more income, lower costs, better service)?
- When will the benefits come?

The quality of the project plan depends on the business case. For example, if the project is finished late, the income comes later too. The manager must make sure that the business case stays valid: **the development costs must not rise to a level where they are higher than the benefits**, the features must not be reduced so that the benefits disappear, and the delivery must not be so late that the benefits are lost.

# 4.11 Project Success and Failure

The simple view: a project is a success if it delivers the **agreed functions**, with the **required quality**, **on time** and **within the budget**. These are the **project objectives**.

But a project can meet all of them and still fail as a business, for example if nobody buys the product. So there are also **business objectives**: the value of the benefits must be higher than the costs.

| | Business success | Business failure |
|---|---|---|
| **Project success** | The best case | A computer game is delivered on time, but the customers do not like it |
| **Project failure** | A project is late and over budget, but the product earns a lot for many years | The worst case |

A project also has value beyond its own product. The team gains **technical knowledge**, code can be reused, and the relation with the customer can lead to more projects. So success should be seen over several projects.

**Common reasons for failure:** unclear requirements, no user involvement, unrealistic dates, no support from the top management, poor control of changes, wrong choice of technology.

# 4.12 What is Management?

Management has these activities:

| Activity | Meaning |
|---|---|
| Planning | Deciding what is to be done |
| Organizing | Making arrangements |
| Staffing | Selecting the right people |
| Directing | Giving instructions |
| Monitoring | Checking the progress |
| Controlling | Taking action to remove hold-ups |
| Innovating | Finding new solutions |
| Representing | Working with clients, users, developers, suppliers and other stakeholders |

Three of them need much of the time of a project manager:

1. **Project planning** is done at the start, before the development begins. It has **estimation** (cost, duration, effort), **scheduling**, **staffing**, **risk management** and other plans such as the quality plan.
2. **Project monitoring and control** are done during the development. The aim is that the work goes as planned. If the conditions change, the plan is changed.

**Sliding window planning:** the planning is not done only once. At first there is little information, so only an outline is made; after each phase the next one is planned in detail.

# 4.13 Management Control

**Control** means: set objectives, measure what really happens, compare, and take action. It is like driving a car: we look at the road, compare with the direction that we want, and turn the wheel.

:::fig The project control cycle
type: draw
size: 460 177
poly 160 147 290 147 290 171 160 171 thin fill=grey
text 225 156.4 "The real world (the project)" center size=7.2
poly 324 103 420 103 420 127 324 127 thin fill=blue
text 372 112.4 "Data collection" center size=7.2
poly 324 51 420 51 420 75 324 75 thin fill=blue
text 372 60.4 "Data processing" center size=7.2
poly 160 7 290 7 290 31 160 31 thin fill=cream
text 225 16.4 "Making decisions and plans" center size=7.2
poly 30 51 126 51 126 75 30 75 thin fill=green
text 78 60.4 "Implementation" center size=7.2
line 290 159 372 159 navy
arrow 372 159 372 127 navy
arrow 372 103 372 75 navy
line 372 51 372 19 navy
arrow 372 19 290 19 navy
line 160 19 78 19 navy
arrow 78 19 78 51 navy
line 78 75 78 159 navy
arrow 78 159 160 159 navy
text 378 86.4 "data" left italic size=7
text 366 34.4 "information" right italic size=7
text 84 34.4 "decisions" left italic size=7
text 84 112.4 "actions" left italic size=7
poly 152 54 228 54 228 76 152 76 thin fill=pink
text 190 62.6 "define objectives" center size=6.8
poly 240 54 308 54 308 76 240 76 thin fill=pink
text 274 62.6 "modelling" center size=6.8
arrow 190 54 200 31 navy
arrow 262 31 270 54 navy
:::

1. The project works in the real world, and **data** is collected, for example "the file with 2000 records took 3 days to type".
2. Raw data is not useful by itself. It is **processed into information**, such as "typing is 40% complete; 50% was planned".
3. The manager compares this with the **objectives and plans**, and makes **models** of possible actions.
4. A **decision** is taken and **implemented**: for example, one more person is given to the task. Then the cycle starts again.

:::note Example 4 (Management control)
**Question.** 4 offices must each enter old records in a new database in 20 days. After 10 days the state is: office A 2000 of 4000 records, office B 1200 of 4000, office C 2500 of 4000, office D 900 of 1500. Which office needs action, and how many extra records per day are needed there?

**Solution.** The plan is 50% after 10 days.

| Office | Done | Left | Rate per day | Days still needed |
|---|---|---|---|---|
| A | 50% | 2000 | 200 | 10 |
| B | 30% | 2800 | 120 | 23.3 |
| C | 62.5% | 1500 | 250 | 6 |
| D | 60% | 600 | 90 | 6.7 |

Office **B** needs action. It must do 2800/10 = 280 records per day, that is **160 more per day**. Offices C and D will finish 3 to 4 days early, so some of their people can help B.
:::

# 4.14 Project Management Life Cycle

The **software development life cycle** covers the activities that make the product. The **project management life cycle** starts before it and ends after it.

:::fig The project management life cycle
type: draw
size: 460 122.6
poly 8 90.6 100 90.6 100 116.6 8 116.6 thin fill=blue
text 54 100.8 "1. Initiation" center size=7.8
poly 122 90.6 214 90.6 214 116.6 122 116.6 thin fill=cream
text 168 100.8 "2. Planning" center size=7.8
arrow 100 103.6 122 103.6 navy
poly 236 90.6 328 90.6 328 116.6 236 116.6 thin fill=green
text 282 100.8 "3. Execution" center size=7.8
arrow 214 103.6 236 103.6 navy
poly 350 90.6 442 90.6 442 116.6 350 116.6 thin fill=lav
text 396 100.8 "4. Closure" center size=7.8
arrow 328 103.6 350 103.6 navy
text 13 75 "concept, feasibility" left size=6.6
text 13 64 "business case" left size=6.6
text 13 53 "project charter" left size=6.6
text 13 42 "bidding" left size=6.6
text 127 75 "project plan" left size=6.6
text 127 64 "resource plan" left size=6.6
text 127 53 "financial plan" left size=6.6
text 127 42 "quality and risk plan" left size=6.6
text 241 75 "do the tasks" left size=6.6
text 241 64 "monitor and control" left size=6.6
text 241 53 "deliverables" left size=6.6
text 241 42 "customer review" left size=6.6
text 355 75 "final delivery" left size=6.6
text 355 64 "end of contracts" left size=6.6
text 355 53 "release of people" left size=6.6
text 355 42 "lessons learned" left size=6.6
arrow 8 19.6 442 19.6 thin
text 225 7 "time" center italic size=7
:::

**1. Project initiation:** it begins with the concept of the product. The feasibility is examined, the business case is written, and the project charter is made. Boehm's **W5HH questions** give a good summary of a project:

- **Why** is the software being built? **What** will be done? **When** will it be done?
- **Who** is responsible for each function? **Where** are they located in the organization?
- **How** will the job be done technically and managerially? **How much** of each resource is needed?

**Project bidding:** when a company decides to outsource the work, it asks for bids.

| Request | Used when |
|---|---|
| **RFQ** (request for quotation) | The customer knows exactly what is wanted and asks for the price |
| **RFP** (request for proposal) | The customer knows the problem but not the solution; companies propose solutions |
| **RFI** (request for information) | The customer wants to know which companies have the skill, before sending an RFP |

**2. Project planning:** the documents are the **project plan** (tasks, dates), **resource plan** (people, machines), **financial plan** (money at each stage), **quality plan** and **risk plan**.

**3. Project execution:** the tasks are done. The manager monitors and controls time, cost and quality. The deliverables are given to the customer for review and acceptance.

**4. Project closure:** the final product is delivered with its documents, the contracts are ended, the people are released for other work, and the stakeholders are told. A **post-implementation review** records the lessons learned.

# 4.15 Traditional versus Modern Project Management Practices

| Point | Traditional | Modern |
|---|---|---|
| Planning | A complete plan at the start; the plan is followed | An outline at the start; each increment is planned when it comes (**incremental delivery**) |
| Delivery | One delivery at the end | Many small deliveries |
| Quality | Tested at the end | **Quality management** in every step; customers ask for certified processes |
| Change | Changes are avoided; requirements are frozen | Changes are expected and handled (**change management**) |
| Development | Written from the beginning | Much reuse, customization of existing products |
| Documents | Heavy | As much as needed |
| Customer | At the start and at the end | Takes part during the whole project |

**Practices that became important:** requirements management, release management, risk management, scope management, change management and quality management.

# 4.16 Evaluation of Individual Projects

Before a project starts, it must be evaluated from a strategic, technical and economic side.

**1. Technical assessment:** the needed functions are compared with the available hardware, software and skills. The policy of the organization (for example, a standard database) can limit the choice. The cost of the needed technology goes into the cost–benefit analysis.

**2. Cost–benefit analysis:** the project should give a better benefit than other ways of using the same money. Two steps are needed:

- **Identify and estimate all costs and benefits:** development, operation, and benefits.
- **Express them in common units,** usually money.

| Costs | Examples |
|---|---|
| Development costs | Salaries of the team and related costs |
| Setup costs | New hardware, data conversion, recruitment, training |
| Operational costs | Cost of running the system after installation |

| Benefits | Examples |
|---|---|
| Direct | Lower salary costs because fewer people are needed |
| Assessable indirect | A clearer screen causes fewer errors; the saving can be estimated |
| Intangible | Better image, happier staff; difficult to express in money |

**3. Cash flow forecasting:** it shows **when** the money will be spent and received. Money is spent during development, before any income comes. The organization must have enough money for this period, from its own funds or from a loan.

:::fig Typical cash flow during the life of a product
type: draw
size: 460 117
poly 60 51 60 51 61.7 49.2 63.4 47.4 65.1 45.7 66.8 43.9 68.5 42.2 70.2 40.5 71.9 38.8 73.6 37.2 75.3 35.6 77 34 78.7 32.5 80.4 31 82.1 29.6 83.8 28.2 85.5 27 87.2 25.7 88.9 24.6 90.6 23.5 92.3 22.5 94 21.6 95.7 20.7 97.4 19.9 99.1 19.3 100.8 18.7 102.5 18.2 104.2 17.7 105.9 17.4 107.6 17.2 109.3 17 111 17 112.7 17 114.4 17.2 116.1 17.4 117.8 17.7 119.5 18.2 121.2 18.7 122.9 19.3 124.6 19.9 126.3 20.7 128 21.6 129.7 22.5 131.4 23.5 133.1 24.6 134.8 25.7 136.5 27 138.2 28.2 139.9 29.6 141.6 31 143.3 32.5 145 34 146.7 35.6 148.4 37.2 150.1 38.8 151.8 40.5 153.5 42.2 155.2 43.9 156.9 45.7 158.6 47.4 160.3 49.2 162 51 thin fill=pink
poly 162 51 163.7 52.2 165.4 53.5 167.1 54.7 168.8 55.9 170.5 57.2 172.2 58.4 173.9 59.6 175.6 60.8 177.3 62 179 63.2 180.7 64.4 182.4 65.5 184.1 66.7 185.8 67.8 187.5 69 189.2 70.1 190.9 71.2 192.6 72.3 194.3 73.4 196 74.4 197.7 75.4 199.4 76.5 201.1 77.5 202.8 78.4 204.5 79.4 206.2 80.3 207.9 81.2 209.6 82.1 211.3 83 213 83.8 214.7 84.6 216.4 85.4 218.1 86.2 219.8 86.9 221.5 87.6 223.2 88.3 224.9 88.9 226.6 89.5 228.3 90.1 230 90.6 231.7 91.2 233.4 91.7 235.1 92.1 236.8 92.5 238.5 92.9 240.2 93.3 241.9 93.6 243.6 93.9 245.3 94.2 247 94.4 248.7 94.6 250.4 94.7 252.1 94.8 253.8 94.9 255.5 95 257.2 95 258.9 95 260.6 94.9 262.3 94.8 264 94.7 265.7 94.6 267.4 94.4 269.1 94.2 270.8 93.9 272.5 93.6 274.2 93.3 275.9 92.9 277.6 92.5 279.3 92.1 281 91.7 282.7 91.2 284.4 90.6 286.1 90.1 287.8 89.5 289.5 88.9 291.2 88.3 292.9 87.6 294.6 86.9 296.3 86.2 298 85.4 299.7 84.6 301.4 83.8 303.1 83 304.8 82.1 306.5 81.2 308.2 80.3 309.9 79.4 311.6 78.4 313.3 77.5 315 76.5 316.7 75.4 318.4 74.4 320.1 73.4 321.8 72.3 323.5 71.2 325.2 70.1 326.9 69 328.6 67.8 330.3 66.7 332 65.5 333.7 64.4 335.4 63.2 337.1 62 338.8 60.8 340.5 59.6 342.2 58.4 343.9 57.2 345.6 55.9 347.3 54.7 349 53.5 350.7 52.2 352.4 51 thin fill=green
poly 352.4 51 354.1 49.7 355.8 48.3 357.5 47 359.2 45.8 360.9 44.6 362.6 43.5 364.3 42.5 366 41.6 367.7 40.8 369.4 40.2 371.1 39.7 372.8 39.3 374.5 39.1 376.2 39 377.9 39.1 379.6 39.3 381.3 39.7 383 40.2 384.7 40.8 386.4 41.6 388.1 42.5 389.8 43.5 391.5 44.6 393.2 45.8 394.9 47 396.6 48.3 398.3 49.7 400 51 thin fill=pink
arrow 60 51 426 51 thin
text 430 48.4 "time" left italic size=7
arrow 60 7 60 111 thin
text 54 92.4 "income" right size=7.2
text 54 14.4 "spending" right size=7.2
text 111 30.4 "development" center size=6.6
text 258 70.4 "use of the product" center size=7
text 376 22.4 "end of life" center size=6.8
:::

It is difficult to forecast money far in the future, so the estimates have to be revised from time to time. Inflation is usually ignored, because its effect is uncertain and it affects both costs and income.

# 4.17 Cost–Benefit Evaluation Techniques

Three projects are compared with each method. Year 0 is the initial investment. The amounts are in lakh of rupees.

| Year | Project A | Project B | Project C |
|---|---|---|---|
| 0 | −100 | −100 | −200 |
| 1 | 10 | 40 | 60 |
| 2 | 20 | 40 | 60 |
| 3 | 30 | 30 | 60 |
| 4 | 40 | 20 | 60 |
| 5 | 50 | 10 | 60 |
| **Net profit** | **50** | **40** | **100** |

## 4.17.1 Net profit

**Net profit = total income − total costs** over the whole life of the project.

Project C has the largest net profit (100), but it also needs the largest investment (200). The method does not use the **timing** of the cash flows, and money that comes late is less sure.

## 4.17.2 Payback period

It is the time taken to **break even**, that is, to pay back the initial investment. The project with the shortest payback period is chosen.

:::note Example 5 (Payback period)
**Solution.** Cumulative cash flow:

| Year | A | B | C |
|---|---|---|---|
| 0 | −100 | −100 | −200 |
| 1 | −90 | −60 | −140 |
| 2 | −70 | −20 | −80 |
| 3 | −40 | 10 | −20 |
| 4 | 0 | 30 | 40 |
| 5 | 50 | 40 | 100 |

- A: exactly **4 years**
- B: 2 + 20/30 = **2.67 years**
- C: 3 + 20/60 = **3.33 years**

Project B is the best by this method.
:::

**Advantages:** it is simple, and small errors in the forecast have little effect. **Disadvantage:** it ignores all income after the payback point. So it can reject a project that earns much more later.

## 4.17.3 Return on investment (ROI)

It is also called the **accounting rate of return**. It compares the net profit with the investment.

**ROI = (average annual profit ÷ total investment) × 100**

:::note Example 6 (ROI)
**Solution.** The life is 5 years.

- A: average annual profit = 50/5 = 10; ROI = 10/100 × 100 = **10%**
- B: 40/5 = 8; ROI = 8/100 × 100 = **8%**
- C: 100/5 = 20; ROI = 20/200 × 100 = **10%**
:::

**Disadvantages:** it takes no account of the **timing** of the cash flows. It also looks like an interest rate of a bank, but it cannot be compared with one, because compounding is not considered.

## 4.17.4 Net present value (NPV)

₹100 today is worth more than ₹100 after a year, because today's money can earn interest. **Present value** is the value today of money that comes in the future. The yearly rate used for the calculation is the **discount rate**.

**Present value = value in year *t* ÷ (1 + r)^{t}**

**NPV = sum of the present values of all the cash flows, including the negative initial investment.** The factor 1/(1 + r)^{t} is called the **discount factor**.

| Year | 0 | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|---|
| Factor for 10% | 1.0000 | 0.9091 | 0.8264 | 0.7513 | 0.6830 | 0.6209 |
| Factor for 12% | 1.0000 | 0.8929 | 0.7972 | 0.7118 | 0.6355 | 0.5674 |

:::note Example 7 (NPV at 10%)
**Solution.** Multiply each cash flow by its factor:

| Year | Factor | A | B | C |
|---|---|---|---|---|
| 0 | 1.0000 | −100.00 | −100.00 | −200.00 |
| 1 | 0.9091 | 9.09 | 36.36 | 54.55 |
| 2 | 0.8264 | 16.53 | 33.06 | 49.58 |
| 3 | 0.7513 | 22.54 | 22.54 | 45.08 |
| 4 | 0.6830 | 27.32 | 13.66 | 40.98 |
| 5 | 0.6209 | 31.05 | 6.21 | 37.25 |
| **NPV** | | **6.53** | **11.83** | **27.44** |

All three have a positive NPV, so each one earns more than 10%. Project C has the highest NPV. Note that B is better than A here, although A has the larger net profit, because B gets its money **earlier**.
:::

**Choice of the discount rate:** it should be the rate that the organization could get elsewhere, or the cost of a loan, with something added for risk. If the rate is changed, the ranking may change: at 15%, the NPV of A is −8.73, of B 1.16 and of C 1.13, so now B is slightly better than C.

## 4.17.5 Internal rate of return (IRR)

The **IRR** is the discount rate at which the **NPV is zero**. It is a percentage, so it can be compared directly with the interest rate of a bank. A project is worth doing if its IRR is higher than the cost of capital.

:::note Example 8 (IRR by interpolation)
**Question.** Find the IRR of project B. Its NPV is 1.16 at 15% and −0.76 at 16%.

**Solution.** The NPV changes sign between 15% and 16%.

IRR ≈ 15 + 1 × 1.16/(1.16 + 0.76) = 15 + 0.60 = **15.6%**.

In the same way, IRR of A ≈ 12.0% and of C ≈ 15.2%.
:::

**Disadvantage:** the IRR says nothing about the **absolute size** of the return. C gives a much larger NPV than B at 10%, although its IRR is slightly lower. With unusual cash flows there may be more than one IRR.

## 4.17.6 Comparison

| Method | A | B | C | Best |
|---|---|---|---|---|
| Net profit | 50 | 40 | 100 | C |
| Payback period | 4 years | 2.67 years | 3.33 years | B |
| ROI | 10% | 8% | 10% | A and C |
| NPV at 10% | 6.53 | 11.83 | 27.44 | C |
| IRR | 12.0% | 15.6% | 15.2% | B |

No single method is enough. The NPV and the IRR are better because they use the timing. The total budget, the other projects and the strategy of the organization must be considered too.

# 4.18 Risk Evaluation

Every project has risk: the risk that it does not meet its own objectives (project risk), and the risk that the product does not give the expected benefits (**business risk**).

## 4.18.1 Risk identification and ranking

A **project risk matrix** uses a checklist of possible risks. Each risk is given an importance and a likelihood: high (H), medium (M), low (L) or very unlikely (–).

| Risk | Importance | Likelihood |
|---|---|---|
| Software never completed or delivered | H | – |
| Project cancelled after the design stage | H | – |
| Software delivered late | M | M |
| Development budget exceeded by not more than 20% | L | M |
| Development budget exceeded by more than 20% | M | L |
| Maintenance costs higher than estimated | L | L |
| Response time targets not met | L | H |

The matrix can be used to compare projects: a project with many risks marked H–H should not be chosen without a good reason.

## 4.18.2 Risk and net present value

For a risky project a **higher discount rate** is used. A **risk premium** is added to the normal rate, for example 2% for a low risk project and 5% for a higher risk.

:::note Example 9 (Risk premium)
**Question.** The normal rate is 10%. Project C uses an untested technology, and a premium of 5% is added. Project B is safe. Compare them.

**Solution.** C at 15%: NPV = 1.13 lakh. B at 10%: NPV = **11.83 lakh**.

After the adjustment for risk, project **B** is better, although C looked better at 10%.
:::

## 4.18.3 Cost–benefit analysis with probabilities

Each possible outcome is given a **probability**, and the **expected value** is calculated.

**Expected value = sum of (probability × value of the outcome)**

:::note Example 10 (Expected income)
**Question.** An accounting package costs 20 lakh to develop and will be sold for 5 years. The yearly income is estimated as: high sales 9 lakh (probability 0.2), medium 6 lakh (0.5), low 2 lakh (0.3). Is it worth doing?

**Solution.** Expected yearly income = 0.2 × 9 + 0.5 × 6 + 0.3 × 2 = 1.8 + 3.0 + 0.6 = **5.4 lakh**.

In 5 years: 5 × 5.4 = 27 lakh. Expected net profit = 27 − 20 = **7 lakh**.

It is worth doing on average. But there is a 30% chance of low sales: then the income is only 10 lakh, and **10 lakh is lost**. The expected value hides this.
:::

## 4.18.4 Risk profile analysis

It uses **sensitivity analysis**: one input (such as the cost or the sales) is changed by, say, ±5% and the effect on the result is noted. Factors with a large effect are the ones to study and control carefully. With many inputs a **Monte Carlo simulation** is used.

## 4.18.5 Decision trees

A **decision tree** is used when there is a choice between actions, and each action has uncertain results. A square is a decision, a circle is a chance. The expected value of each branch is calculated, and the action with the highest value is chosen.

:::fig Decision tree: extend or replace the sales system
type: draw
size: 460 137
poly 56 58.6 76 58.6 76 78.6 56 78.6 thin fill=cream
text 66 65.7 "D" center size=8
text 66 47 "decision" center size=6.8
circle 190 105.6 9 thin fill=blue
circle 190 31.6 9 thin fill=blue
line 76 72.6 182 102.6 navy
line 76 64.6 182 34.6 navy
text 118 95 "extend" center bold size=7.4
text 118 37 "replace" center bold size=7.4
line 199 108.6 310 127.6 navy
line 199 102.6 310 85.6 navy
line 199 34.6 310 51.6 navy
line 199 28.6 310 9.6 navy
text 252 124 "growth 0.25" center size=6.8
text 252 83 "no growth 0.75" center size=6.8
text 252 49 "growth 0.25" center size=6.8
text 252 8 "no growth 0.75" center size=6.8
text 316 125 "−60 lakh" left size=7.4
text 316 83 "+90 lakh" left size=7.4
text 316 49 "+240 lakh" left size=7.4
text 316 7 "−40 lakh" left size=7.4
text 376 104 "expected: 52.5" left bold size=7.2
text 376 28 "expected: 30" left bold size=7.2
text 190 119 "52.5" center bold size=7
text 190 13 "30" center bold size=7
:::

:::note Example 11 (Decision tree)
**Question.** A company can **extend** its old sales system or **replace** it. If the market grows (probability 0.25), the extended system will be too small and the company loses 60 lakh, but a new system would bring 240 lakh. If the market does not grow (0.75), the extension brings 90 lakh, and the new system loses 40 lakh. What should it do?

**Solution.** The tree is drawn in the figure.

- Extend: 0.25 × (−60) + 0.75 × 90 = −15 + 67.5 = **52.5 lakh**
- Replace: 0.25 × 240 + 0.75 × (−40) = 60 − 30 = **30 lakh**

So the company should **extend** the old system.

*At what probability p of growth does the decision change?* 90 − 150p = 280p − 40, so 430p = 130 and p = 0.30. If the chance of growth is more than about 30%, it should replace the system.
:::

:::note Common mistakes in this module
- Writing only time and cost as project success. The business objectives (benefits higher than costs) also matter.
- Mixing up a method and a plan. A plan has dates, people and resources.
- Taking year 0 as year 1 in the NPV. The initial investment is at year 0 and its factor is 1.
- Forgetting to subtract the initial investment in the NPV.
- Using the total profit instead of the average annual profit in the ROI.
- Saying that the payback method considers the whole life. It ignores everything after the payback point.
- Choosing a project by IRR alone. The size of the return is not seen in a percentage.
- Giving probabilities in a decision tree that do not add up to 1.
:::

# 4.19 Practice (with answers)

:::panel
1. A project costs 60 lakh and gives 15 lakh each year for 6 years. Find the net profit, the payback period and the ROI. **Answer:** 30 lakh, 4 years, 8.33%
2. Find the present value of ₹50 000 that comes after 3 years at 10%. **Answer:** 50 000 × 0.7513 = ₹37 565
3. A project costs 50 lakh and returns 30 lakh in each of the next two years. Find the NPV at 10%. **Answer:** 27.27 + 24.79 − 50 = 2.07 lakh
4. NPV is 4 lakh at 12% and −2 lakh at 14%. Estimate the IRR. **Answer:** 12 + 2 × 4/6 = 13.3%
5. Income is 10 lakh with probability 0.6 and 3 lakh with probability 0.4. Find the expected income. **Answer:** 7.2 lakh
6. The control software of a lift: information system or embedded system? **Answer:** Embedded system
7. A bank knows its problem but not the solution, and wants companies to suggest one. RFQ, RFP or RFI? **Answer:** RFP
8. "Write good software soon" – which SMART letters are missing? **Answer:** All of S, M and T are missing; A and R cannot be judged
:::

# Quick Revision

:::panel
- SPM: planning, monitoring and control. A project is non-routine, planned, with objectives, time and limited resources.
- Software projects differ: invisibility, complexity, conformity, flexibility.
- Three processes: feasibility study, planning, execution.
- Method = way of working; plan = method with dates, people, resources.
- Categories: compulsory or voluntary users, information or embedded, product or service, outsourced, objective- or product-driven.
- Stakeholders: in the team, in the organization, outside. Theory W: all win.
- Objectives: SMART, project authority, sub-objectives, measures of effectiveness.
- Business case: benefits must be higher than costs. Project objectives and business objectives.
- Management: planning, organizing, staffing, directing, monitoring, controlling, innovating, representing.
- Control cycle: data, information, comparison, decision, action.
- Life cycle: initiation (W5HH, bidding), planning, execution, closure.
- ROI = average annual profit/investment × 100. PV = value/(1 + r)^{t}. NPV = sum of PVs. IRR: NPV = 0.
- Risk: matrix, risk premium, expected value, risk profile, decision tree.
:::

# 4.20 Important Exam Questions

:::panel
1. Define a project. Explain the characteristics of a project and the importance of software project management.
2. How do software projects differ from other types of project?
3. Explain contract management and technical project management.
4. Explain the activities covered by software project management with a neat diagram.
5. Explain plans, methods and methodologies. Explain the ways of categorizing software projects.
6. Who are stakeholders? Explain the setting of objectives and the SMART criteria.
7. Explain the business case, and project success and failure.
8. What is management? Explain management control with the project control cycle.
9. Explain the project management life cycle with a neat diagram.
10. Compare traditional and modern project management practices.
11. Explain cost–benefit evaluation techniques: net profit, payback period, ROI, NPV and IRR, with an example.
12. Explain risk evaluation: risk matrix, risk and NPV, and decision trees.
:::

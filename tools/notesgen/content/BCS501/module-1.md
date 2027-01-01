---
code: BCS501
subject: Software Engineering and Project Management
scheme: VTU 2022 Scheme
module: 1
title: Software Engineering and Process Models
syllabus: Software and software engineering: the nature of software, the unique nature of WebApps, software engineering, the software process, software engineering practice, software myths. Process models: a generic process model, process assessment and improvement, prescriptive process models: waterfall model, incremental process models, evolutionary process models, concurrent models, specialized process models. Unified Process, personal and team process models. (Texts: 1. Roger S. Pressman, Software Engineering: A Practitioner’s Approach, 7th edition; 2. Bob Hughes, Mike Cotterell and Rajib Mall, Software Project Management, 6th edition)
---

# 1.1 The Nature of Software

**Software** is more than a program. It has three parts:

1. **Instructions** (programs) that give the wanted features and performance when they are run.
2. **Data structures** that let the programs use information properly.
3. **Documents** that describe how the programs work and how to use them.

Software has a **double role**. It is a **product**: it changes, stores and shows information. It is also a **vehicle that delivers other products**: an operating system controls the computer, a network program carries data, and a compiler builds other programs.

## 1.1.1 Characteristics of software

Software is a logical thing and not a physical one. So it differs from hardware in three ways.

**1. Software is developed or engineered; it is not manufactured.** In hardware, the production stage costs a lot and can add defects. In software, copying the finished product costs almost nothing. Nearly all the cost is in engineering, so software projects cannot be managed like a factory.

**2. Software does not wear out.** Hardware fails often when it is new, then rarely, and then often again because of dust, heat and vibration. Software has no such wear. But it **deteriorates**: every change may bring new errors.

:::fig Failure curves of hardware (left) and software (right)
type: draw
size: 460 140
arrow 28 18.6 208 18.6 thin
text 211 7 "time" right italic size=7
arrow 28 18.6 28 130.6 thin
text 32 128 "failure rate" left italic size=7
pline 28.0 97.8 29.4 90.5 30.8 84.1 32.1 78.3 33.5 73.3 34.9 68.7 36.3 64.7 37.7 61.2 39.1 58 40.5 55.2 41.8 52.7 43.2 50.5 44.6 48.5 46.0 46.8 47.4 45.2 48.8 43.9 50.1 42.6 51.5 41.6 52.9 40.6 54.3 39.7 55.7 39 57.0 38.3 58.4 37.7 59.8 37.2 61.2 36.7 62.6 36.3 64.0 35.9 65.3 35.6 66.7 35.3 68.1 35.1 69.5 34.8 70.9 34.6 72.3 34.4 73.7 34.3 75.0 34.1 76.4 34 77.8 33.9 79.2 33.8 80.6 33.7 82.0 33.6 83.3 33.6 84.7 33.5 86.1 33.4 87.5 33.4 88.9 33.4 90.2 33.3 91.6 33.3 93.0 33.3 94.4 33.2 95.8 33.2 97.2 33.2 98.5 33.2 99.9 33.1 101.3 33.1 102.7 33.1 104.1 33.1 105.5 33.1 106.8 33.1 108.2 33.1 109.6 33.1 111.0 33.1 112.4 33.1 113.8 33.1 115.2 33.1 116.5 33.1 117.9 33.1 119.3 33.1 120.7 33.1 122.1 33.1 123.5 33.1 124.8 33.2 126.2 33.2 127.6 33.2 129.0 33.2 130.4 33.2 131.8 33.3 133.1 33.3 134.5 33.3 135.9 33.4 137.3 33.4 138.7 33.5 140.1 33.5 141.4 33.6 142.8 33.7 144.2 33.8 145.6 33.9 147.0 34 148.3 34.1 149.7 34.2 151.1 34.4 152.5 34.6 153.9 34.8 155.3 35 156.7 35.2 158.0 35.5 159.4 35.8 160.8 36.2 162.2 36.6 163.6 37.1 164.9 37.6 166.3 38.2 167.7 38.8 169.1 39.5 170.5 40.4 171.9 41.3 173.2 42.4 174.6 43.5 176.0 44.9 177.4 46.4 178.8 48.1 180.2 50 181.6 52.1 182.9 54.5 184.3 57.3 185.7 60.3 187.1 63.8 188.5 67.7 189.8 72 191.2 77 192.6 82.5 194.0 88.8 navy thick
text 62 76 "early faults" left size=7.2
text 168 76 "wear out" right size=7.2
text 112 42 "low, steady rate" center size=7.2
arrow 246 18.6 420 18.6 thin
text 423 7 "time" right italic size=7
arrow 246 18.6 246 130.6 thin
text 250 128 "failure rate" left italic size=7
pline 246.0 108.6 246.8 103.1 247.6 98 248.4 93.2 249.2 88.7 250.0 84.6 250.8 80.7 251.6 77.1 252.4 73.8 253.2 70.7 254.0 67.8 254.8 65.1 255.6 62.5 256.4 60.2 257.2 58 258.0 56 258.8 54.1 259.6 52.4 260.4 50.7 261.2 49.2 262.0 47.8 262.8 46.5 263.6 45.2 264.4 44.1 265.2 43 266.0 42 266.8 41.1 267.6 40.2 268.4 39.4 269.2 38.7 270.0 38 270.8 37.3 271.6 36.7 272.4 36.2 273.2 35.7 274.0 35.2 274.8 34.7 275.6 34.3 276.4 33.9 277.2 33.5 278.0 33.2 278.8 32.9 279.6 32.6 280.4 32.3 281.2 32.1 282.0 31.8 282.8 31.6 283.6 31.4 284.4 31.2 285.2 31 286.0 30.8 286.8 30.7 287.6 30.5 288.4 30.4 289.2 30.3 290.0 30.2 290.8 30.1 291.6 30 292.4 29.9 293.2 29.8 294.0 29.7 294.8 29.6 295.6 29.6 296.4 29.5 297.2 29.4 298.0 29.4 298.8 29.3 299.6 29.3 300.4 69.6 301.2 66 302.0 62.8 302.8 60 303.6 57.4 304.4 55.1 305.2 53.1 306.0 51.2 306.8 49.6 307.6 48.1 308.4 46.8 309.2 45.6 310.0 44.6 310.8 43.6 311.6 42.8 312.4 42 313.2 41.3 314.0 40.7 314.8 40.2 315.6 39.7 316.4 39.3 317.2 38.9 318.0 38.6 318.8 38.2 319.6 38 320.4 37.7 321.2 37.5 322.0 37.3 322.8 37.1 323.6 37 324.4 36.8 325.2 36.7 326.0 36.6 326.8 36.5 327.6 36.4 328.4 36.3 329.2 36.2 330.0 36.2 330.8 36.1 331.6 36 332.4 77.6 333.2 74 334.0 70.8 334.8 68 335.6 65.4 336.4 63.1 337.2 61.1 338.0 59.2 338.8 57.6 339.6 56.1 340.4 54.8 341.2 53.6 342.0 52.6 342.8 51.6 343.6 50.8 344.4 50 345.2 49.3 346.0 48.7 346.8 48.2 347.6 47.7 348.4 47.3 349.2 46.9 350.0 46.6 350.8 46.2 351.6 46 352.4 45.7 353.2 45.5 354.0 45.3 354.8 45.1 355.6 45 356.4 44.8 357.2 44.7 358.0 44.6 358.8 44.5 359.6 44.4 360.4 44.3 361.2 44.2 362.0 44.2 362.8 44.1 363.6 44 364.4 85.6 365.2 82 366.0 78.8 366.8 76 367.6 73.4 368.4 71.1 369.2 69.1 370.0 67.2 370.8 65.6 371.6 64.1 372.4 62.8 373.2 61.6 374.0 60.6 374.8 59.6 375.6 58.8 376.4 58 377.2 57.3 378.0 56.7 378.8 56.2 379.6 55.7 380.4 55.3 381.2 54.9 382.0 54.6 382.8 54.2 383.6 54 384.4 53.7 385.2 53.5 386.0 53.3 386.8 53.1 387.6 53 388.4 52.8 389.2 52.7 390.0 52.6 390.8 52.5 391.6 52.4 392.4 52.3 393.2 52.2 394.0 52.2 394.8 52.1 395.6 52 396.4 52 397.2 52 398.0 51.9 398.8 51.9 399.6 51.9 400.4 51.8 401.2 51.8 402.0 51.8 402.8 51.8 403.6 51.7 404.4 51.7 405.2 51.7 406.0 51.7 red thick
pline 246.0 108.6 247.3 99.6 248.7 91.7 250.0 84.6 251.3 78.3 252.7 72.7 254.0 67.8 255.3 63.4 256.7 59.5 258.0 56 259.3 52.9 260.7 50.2 262.0 47.8 263.3 45.6 264.7 43.7 266.0 42 267.3 40.5 268.7 39.2 270.0 38 271.3 36.9 272.7 36 274.0 35.2 275.3 34.4 276.7 33.8 278.0 33.2 279.3 32.7 280.7 32.2 282.0 31.8 283.3 31.5 284.7 31.1 286.0 30.8 287.3 30.6 288.7 30.4 290.0 30.2 291.3 30 292.7 29.8 294.0 29.7 295.3 29.6 296.7 29.5 298.0 29.4 299.3 29.3 300.7 29.2 302.0 29.1 303.3 29.1 304.7 29 306.0 29 307.3 28.9 308.7 28.9 310.0 28.9 311.3 28.8 312.7 28.8 314.0 28.8 315.3 28.8 316.7 28.7 318.0 28.7 319.3 28.7 320.7 28.7 322.0 28.7 323.3 28.7 324.7 28.7 326.0 28.7 327.3 28.7 328.7 28.6 330.0 28.6 331.3 28.6 332.7 28.6 334.0 28.6 335.3 28.6 336.7 28.6 338.0 28.6 339.3 28.6 340.7 28.6 342.0 28.6 343.3 28.6 344.7 28.6 346.0 28.6 347.3 28.6 348.7 28.6 350.0 28.6 351.3 28.6 352.7 28.6 354.0 28.6 355.3 28.6 356.7 28.6 358.0 28.6 359.3 28.6 360.7 28.6 362.0 28.6 363.3 28.6 364.7 28.6 366.0 28.6 367.3 28.6 368.7 28.6 370.0 28.6 371.3 28.6 372.7 28.6 374.0 28.6 375.3 28.6 376.7 28.6 378.0 28.6 379.3 28.6 380.7 28.6 382.0 28.6 383.3 28.6 384.7 28.6 386.0 28.6 387.3 28.6 388.7 28.6 390.0 28.6 391.3 28.6 392.7 28.6 394.0 28.6 395.3 28.6 396.7 28.6 398.0 28.6 399.3 28.6 400.7 28.6 402.0 28.6 403.3 28.6 404.7 28.6 406.0 28.6 hidden
text 352 114 "new errors after each change" center size=7.2
arrow 301.4 108.6 301.4 73.6 thin
arrow 333.4 108.6 333.4 81.6 thin
arrow 365.4 108.6 365.4 89.6 thin
text 410 52 "actual" left bold size=7
text 410 28 "ideal" left size=7
:::

- In the ideal case the failure rate of software falls as the errors are corrected, and then stays flat.
- In practice a change is requested, new errors enter, and the curve jumps up. Before it comes down again the next change is made. The lowest level slowly rises: the software is deteriorating **because of change**.
- A worn hardware part is replaced by a spare. Software has **no spare parts**. Every failure is an error in the design or the code, so software maintenance is harder.

**3. Most software is still custom built.** Hardware engineers choose standard parts from a catalogue. In software, reuse of components is increasing (user interface libraries, database packages, web frameworks), but a large part is still written for one purpose.

## 1.1.2 Software application domains

| Domain | What it does | Examples |
|---|---|---|
| System software | Serves other programs | Operating system, compiler, driver |
| Application software | Solves one business need | Ticket booking, payroll, billing |
| Engineering and scientific software | Heavy calculation | Weather model, stress analysis, CAD |
| Embedded software | Lives inside a product and controls it | Washing machine, car braking, pacemaker |
| Product-line software | One product for many customers | Word processor, accounting package |
| Web applications | Network-centred programs in a browser | Online shop, e-learning portal |
| Artificial intelligence software | Solves problems that are not simple calculations | Face recognition, expert system, game playing |

**New challenges:** open-world computing (many small devices joined by wireless networks), netsourcing (the web as a computing engine), and open source software.

## 1.1.3 Legacy software

**Legacy software** is old software, written many years ago, that still supports an important business function. It is often hard to extend, with poor documents and no test cases. As long as it works and meets the need, it can be left alone. It has to **evolve** when:

- it must work in a new computing environment;
- new business needs have to be added;
- it must work together with newer systems or databases;
- its structure must be changed to run in a network.

# 1.2 The Unique Nature of WebApps

The first web sites were sets of linked text pages with a few pictures. Today a **WebApp** gives full computing functions, and it is joined to company databases and business applications. WebApps have these special features:

| Attribute | Meaning |
|---|---|
| Network intensiveness | It lives on a network and must serve many different users |
| Concurrency | A large number of users may use it at the same time, in different ways |
| Unpredictable load | There may be 100 users on Monday and 10 000 on Thursday |
| Performance | If a user waits too long, the user goes to another site |
| Availability | Users expect it at all hours, all days of the year |
| Data driven | It shows text, pictures, sound and video, often from a database |
| Content sensitive | The quality of the content decides the quality of the WebApp |
| Continuous evolution | It changes all the time, sometimes every minute |
| Immediacy | It must reach the market in days or weeks |
| Security | The users cannot be limited, so content and data must be protected |
| Aesthetics | Its look and feel has a large effect on success |

:::note Example 1 (Results day)
**Question.** A university result site has about 200 visitors on a normal day and 1,50,000 on the day of the results. Which WebApp attributes matter most, and what should the designer do?

**Solution.**

- **Unpredictable load and concurrency:** use servers that can be added automatically, and keep ready-made copies of the result pages.
- **Performance:** send a light page with little graphics.
- **Availability:** keep a second server ready.
- **Security:** a student should see only the result that was asked for, and no one should be able to change marks.
:::

# 1.3 Software Engineering

Four facts show why software has to be **engineered**:

1. Many people have an interest in the software, and they often want different things. So **understand the problem before you develop a solution**.
2. The needs of users grow more complex every year. So **design becomes a key activity**.
3. People and companies depend on software for daily work and important decisions. So **it must have high quality**.
4. A useful program stays in use for a long time, and the demand to change it grows. So **it must be maintainable**.

**Definition (in simple words):** software engineering is the use of sound engineering principles to get software that is economical, reliable, and works efficiently on real machines.

**Definition of the IEEE (in short):** it is the use of a **systematic, disciplined and quantifiable** approach to the development, operation and maintenance of software; that is, the use of engineering for software.

## 1.3.1 Software engineering layers

Software engineering is a **layered technology**. The whole rests on a commitment to quality.

:::fig The layers of software engineering
type: draw
size: 460 118
poly 60 7 74 31 376 31 390 7 thin fill=cream
text 225 16.4 "a quality focus (base)" center bold size=8
poly 80 34 94 58 356 58 370 34 thin fill=blue
text 225 43.4 "process" center bold size=8
poly 100 61 114 85 336 85 350 61 thin fill=green
text 225 70.4 "methods" center bold size=8
poly 120 88 134 112 316 112 330 88 thin fill=pink
text 225 97.4 "tools" center bold size=8
:::

- **Quality focus** is the base. The organization must want to improve all the time.
- **Process** is the glue that holds the layers together. It is a framework that decides who does what and when. It is the basis of project control.
- **Methods** give the technical "how to": requirements analysis, design, program construction, testing and support.
- **Tools** give automatic or partly automatic support for the process and the methods. When the output of one tool can be used by another, we have a **computer-aided software engineering (CASE)** environment.

# 1.4 The Software Process

A **process** is a collection of activities, actions and tasks that are performed when some work product is to be made.

- An **activity** has a broad aim and applies to every project, for example communication with the customer.
- An **action** is a set of tasks that gives a main work product, for example an architectural design model.
- A **task** has a small, clear aim with a real result, for example a unit test.

## 1.4.1 The five framework activities

:::fig The generic process framework
type: flow
Communication | talk to the customer; gather the needs | blue
Planning | tasks, risks, resources, schedule | cream
Modeling | analysis and design models | green
Construction | code and test | pink
Deployment | deliver; support; feedback | lav
:::

1. **Communication:** before the technical work starts, the team works with the customer and other stakeholders. The aim is to understand their objectives and to gather requirements.
2. **Planning:** a software project plan is made. It lists the technical tasks, the likely risks, the resources, the work products and the schedule.
3. **Modeling:** models are drawn to understand the requirements better and to design a solution, as an architect draws a plan before building a house.
4. **Construction:** code is written (by hand or by a tool) and tested to find errors.
5. **Deployment:** the software, complete or in part, is given to the customer, who uses it and gives feedback.

These five are used for small programs and for very large systems. The details are different in each case.

## 1.4.2 Umbrella activities

They run through the whole project and help the team to control progress, quality, change and risk.

| Umbrella activity | Purpose |
|---|---|
| Software project tracking and control | Compare progress with the plan and act to keep the schedule |
| Risk management | Find the risks that may affect the result or the quality |
| Software quality assurance | Carry out the activities needed to ensure quality |
| Technical reviews | Find and remove errors before they pass to the next activity |
| Measurement | Collect process, project and product measures |
| Software configuration management | Control the effects of change |
| Reusability management | Set rules for reuse and obtain reusable components |
| Work product preparation and production | Make models, documents, logs, forms and lists |

A process must be **adapted** to the problem, the project, the team and the culture of the organization. So the process for a hospital monitor is stricter than the process for a college event page.

# 1.5 Software Engineering Practice

**Practice** is the set of concepts, principles, methods and tools used while software is planned and developed.

## 1.5.1 The essence of practice

George Polya wrote four steps for solving any problem. They also fit software engineering.

| Step | Questions to ask |
|---|---|
| 1. Understand the problem (communication and analysis) | Who are the stakeholders? What is unknown? Can the problem be divided? Can it be drawn as a model? |
| 2. Plan the solution (modeling and design) | Have you seen a similar problem? Is there a solution that can be reused? Can subproblems be defined? |
| 3. Carry out the plan (code generation) | Does the solution follow the plan? Is each part correct? |
| 4. Examine the result (testing and quality assurance) | Can each part be tested? Does the result meet all the requirements? |

## 1.5.2 Seven general principles

David Hooker gave seven principles for the whole of software practice.

1. **The reason it all exists:** a system exists to give **value to its users**. If a feature adds no real value, leave it out.
2. **KISS (keep it simple):** the design should be as simple as possible, but not simpler. Simple does not mean quick and careless.
3. **Maintain the vision:** a clear vision keeps the parts of a system together. Without it the design becomes a mixture of ideas that do not match.
4. **What you produce, others will consume:** someone else will read, use, test or maintain your work. Specify, design and code with them in mind.
5. **Be open to the future:** hardware and needs change. Do not design yourself into a corner; solve the general problem and not only the special one.
6. **Plan ahead for reuse:** reuse saves time and effort, but it must be planned.
7. **Think:** clear and complete thought before action nearly always gives better results.

:::note Example 2 (Applying the principles)
**Question.** A team builds a library app. A member wants to add a weather report on the home page. The book search code is written without comments. The fine of 1 rupee per day is typed in ten places in the code. Which principles are broken?

**Solution.**

- Weather report: **the reason it all exists**. It gives no value to library users.
- Code without comments: **what you produce, others will consume**. The next programmer cannot understand it.
- The fine typed in ten places: **be open to the future**. When the fine changes, ten places must be corrected. It should be kept in one setting.
:::

# 1.6 Software Myths

**Software myths** are false beliefs about software and the process used to build it. They look reasonable and are often repeated by experienced people, so they mislead managers, customers and practitioners.

**Management myths**

| Myth | Reality |
|---|---|
| We already have a book of standards and procedures, so our people have all they need | The book may exist, but do people know it and use it? Is it complete and modern? Often the answer is no |
| If we are late, we can add more programmers and catch up | **Adding people to a late project makes it later** (Brooks). The new people have to be taught, and this takes the time of those who are working |
| If I outsource the project, I can relax | If a company cannot manage software inside, it will also have trouble when it outsources |

**Customer myths**

| Myth | Reality |
|---|---|
| A general statement of objectives is enough to start coding; details can come later | An unclear statement is a recipe for disaster. Clear requirements come only from continuous communication |
| Requirements change, but change is easy because software is flexible | The effect of a change depends on **when** it is asked for. A change during design or after coding costs much more than an early one |

**Practitioner's myths**

| Myth | Reality |
|---|---|
| Once the program works, our job is done | Most of the effort (60 to 80% in many studies) is spent **after** the first delivery |
| Until the program runs, I cannot check its quality | **Technical reviews** find errors from the very start of the project |
| The only thing to deliver is the working program | Models, documents and plans are also needed for engineering and support |
| Software engineering makes us write large, useless documents and slows us down | It is about quality. Better quality means less rework, and less rework means **faster delivery** |

:::note Example 3 (Adding people to a late project)
**Question.** A project needs 12 person-months of work and has 4 people for 3 months. After 2 months only half of the work is complete. The manager adds 4 new people for the last month. Each new person needs half a month of training, and one old member gives half a month to train them. Will the work finish on time?

**Solution.** Work left = 6 person-months.

Without new people, one month gives 4 person-months.

With new people: old members give 4 − 0.5 = 3.5 and new members 4 × 0.5 = 2, so the total is 5.5 person-months.

5.5 is less than 6, so the project is **still late**, and there are now more people who must talk to each other. With 8 people there are 8 × 7/2 = 28 lines of communication, compared with 4 × 3/2 = 6 before.
:::

# 1.7 A Generic Process Model

The **generic process model** has the five framework activities (communication, planning, modeling, construction, deployment) and the umbrella activities. The way in which the activities are arranged in order and in time is called the **process flow**.

:::fig Four types of process flow
type: draw
size: 460 321
text 8 309 "(a) Linear" left bold size=7.6
poly 76 277.6 132 277.6 132 301.6 76 301.6 thin fill=blue
text 104 291.5 "communi-" center size=6.6
text 104 282.9 "cation" center size=6.6
poly 154 277.6 210 277.6 210 301.6 154 301.6 thin fill=cream
text 182 287.2 "planning" center size=6.6
arrow 132 289.6 154 289.6 navy
poly 232 277.6 288 277.6 288 301.6 232 301.6 thin fill=green
text 260 287.2 "modeling" center size=6.6
arrow 210 289.6 232 289.6 navy
poly 310 277.6 366 277.6 366 301.6 310 301.6 thin fill=pink
text 338 291.5 "construc-" center size=6.6
text 338 282.9 "tion" center size=6.6
arrow 288 289.6 310 289.6 navy
poly 388 277.6 444 277.6 444 301.6 388 301.6 thin fill=lav
text 416 291.5 "deploy-" center size=6.6
text 416 282.9 "ment" center size=6.6
arrow 366 289.6 388 289.6 navy
text 8 265 "(b) Iterative" left bold size=7.6
poly 76 219.6 132 219.6 132 243.6 76 243.6 thin fill=blue
text 104 233.5 "communi-" center size=6.6
text 104 224.9 "cation" center size=6.6
poly 154 219.6 210 219.6 210 243.6 154 243.6 thin fill=cream
text 182 229.2 "planning" center size=6.6
arrow 132 231.6 154 231.6 navy
poly 232 219.6 288 219.6 288 243.6 232 243.6 thin fill=green
text 260 229.2 "modeling" center size=6.6
arrow 210 231.6 232 231.6 navy
poly 310 219.6 366 219.6 366 243.6 310 243.6 thin fill=pink
text 338 233.5 "construc-" center size=6.6
text 338 224.9 "tion" center size=6.6
arrow 288 231.6 310 231.6 navy
poly 388 219.6 444 219.6 444 243.6 388 243.6 thin fill=lav
text 416 233.5 "deploy-" center size=6.6
text 416 224.9 "ment" center size=6.6
arrow 366 231.6 388 231.6 navy
line 190 243.6 190 255.6 red
line 190 255.6 112 255.6 red
arrow 112 255.6 112 243.6 red
line 346 243.6 346 255.6 red
line 346 255.6 268 255.6 red
arrow 268 255.6 268 243.6 red
text 8 205 "(c) Evolutionary" left bold size=7.6
poly 122 171.6 178 171.6 178 195.6 122 195.6 thin fill=blue
text 150 185.5 "communi-" center size=6.6
text 150 176.9 "cation" center size=6.6
poly 222 171.6 278 171.6 278 195.6 222 195.6 thin fill=cream
text 250 181.2 "planning" center size=6.6
arrow 178 183.6 222 183.6 navy
poly 322 171.6 378 171.6 378 195.6 322 195.6 thin fill=green
text 350 181.2 "modeling" center size=6.6
arrow 278 183.6 322 183.6 navy
poly 272 121.6 328 121.6 328 145.6 272 145.6 thin fill=pink
text 300 135.5 "construc-" center size=6.6
text 300 126.9 "tion" center size=6.6
poly 172 121.6 228 121.6 228 145.6 172 145.6 thin fill=lav
text 200 135.5 "deploy-" center size=6.6
text 200 126.9 "ment" center size=6.6
arrow 350 171.6 312 145.6 navy
arrow 272 133.6 228 133.6 navy
arrow 188 145.6 158 171.6 navy
arrow 172 133.6 118 133.6 gold
text 114 131 "increment released" right size=6.8
text 8 107 "(d) Parallel" left bold size=7.6
poly 76 73.6 132 73.6 132 97.6 76 97.6 thin fill=blue
text 104 87.5 "communi-" center size=6.6
text 104 78.9 "cation" center size=6.6
poly 154 73.6 210 73.6 210 97.6 154 97.6 thin fill=cream
text 182 83.2 "planning" center size=6.6
arrow 132 85.6 154 85.6 navy
poly 188 41.6 244 41.6 244 65.6 188 65.6 thin fill=green
text 216 51.2 "modeling" center size=6.6
poly 272 41.6 328 41.6 328 65.6 272 65.6 thin fill=pink
text 300 55.5 "construc-" center size=6.6
text 300 46.9 "tion" center size=6.6
arrow 244 53.6 272 53.6 navy
poly 356 11.6 412 11.6 412 35.6 356 35.6 thin fill=lav
text 384 25.5 "deploy-" center size=6.6
text 384 16.9 "ment" center size=6.6
line 300 41.6 300 23.6 navy
arrow 300 23.6 356 23.6 navy
line 118 73.6 118 53.6 navy
arrow 118 53.6 188 53.6 navy
arrow 60 9.6 430 9.6 thin
text 434 7 "time" left italic size=7
:::

| Process flow | Arrangement |
|---|---|
| Linear | The five activities are done once, one after the other |
| Iterative | One or more activities are repeated before the next one starts |
| Evolutionary | The activities are done in a circle. Every circle gives a more complete version |
| Parallel | One or more activities are done at the same time as others |

**Task set:** each action has a set of tasks, work products, quality checks and milestones. The set depends on the project. For a small project, requirements gathering may be a phone call and a one-page note. For a large one it needs meetings, lists of functions, priorities and use cases.

## 1.7.1 Process patterns

A **process pattern** describes a problem that is met again and again in software work, its environment, and a proved solution. It is written in a fixed form (template):

- **Name** and **forces** (the environment and why the problem is difficult)
- **Type:** *stage pattern* (a framework activity), *task pattern* (an action or a task), or *phase pattern* (the order of the activities, such as a spiral)
- **Initial context:** what must be true before the pattern is used
- **Problem** and **solution**
- **Resulting context:** what will be true afterwards
- **Related patterns**, known uses and examples

:::note Example 4 (A process pattern)
**Name:** Requirements are unclear. **Type:** phase pattern.

**Initial context:** the stakeholders are known and can meet the team, but they can only say roughly what they want.

**Problem:** the requirements are hazy, and nobody can write them down.

**Solution:** build a **prototype**, show it, and change it until the stakeholders agree.

**Resulting context:** a prototype that shows the basic requirements is accepted. It is then thrown away or developed further.
:::

# 1.8 Process Assessment and Improvement

A process on paper does not guarantee good software. So the process itself has to be assessed. Its present state is compared with a set of criteria that are known to be needed for success.

| Method | What it is |
|---|---|
| **SCAMPI** (Standard CMMI Assessment Method for Process Improvement) | Five steps: initiating, diagnosing, establishing, acting and learning. Based on CMMI of the Software Engineering Institute |
| **CBA IPI** (CMM-Based Appraisal for Internal Process Improvement) | Finds the maturity of an organization, using the older CMM |
| **SPICE** (ISO/IEC 15504) | A standard with requirements for assessing a software process |
| **ISO 9001:2000 for software** | A general quality standard for any organization that wants to improve its products and services |

**CMMI maturity levels:** 1 initial (work depends on single persons), 2 managed, 3 defined, 4 quantitatively managed, 5 optimizing (the process improves all the time).

# 1.9 Prescriptive Process Models

**Prescriptive models** bring order to software work. They prescribe the activities, tasks, work products, quality checks and the way in which they follow each other. They are also called **traditional models**.

## 1.9.1 The waterfall model

The **waterfall model** (classic life cycle) is a step-by-step, sequential approach. Each activity is completed before the next one begins.

:::fig The waterfall model
type: draw
size: 460 207
poly 17 167 103 167 103 201 17 201 thin fill=blue
text 60 190.2 "Communication" center size=6.6
text 60 181.6 "project initiation," center size=6.6
text 60 173 "requirements" center size=6.6
poly 99 127 185 127 185 161 99 161 thin fill=cream
text 142 150.2 "Planning" center size=6.6
text 142 141.6 "estimating," center size=6.6
text 142 133 "scheduling, tracking" center size=6.6
poly 181 87 267 87 267 121 181 121 thin fill=green
text 224 110.2 "Modeling" center size=6.6
text 224 101.6 "analysis," center size=6.6
text 224 93 "design" center size=6.6
poly 263 47 349 47 349 81 263 81 thin fill=pink
text 306 70.2 "Construction" center size=6.6
text 306 61.6 "code," center size=6.6
text 306 53 "test" center size=6.6
poly 345 7 431 7 431 41 345 41 thin fill=lav
text 388 30.2 "Deployment" center size=6.6
text 388 21.6 "delivery," center size=6.6
text 388 13 "support, feedback" center size=6.6
line 103 184 142 184 navy
arrow 142 184 142 161 navy
line 185 144 224 144 navy
arrow 224 144 224 121 navy
line 267 104 306 104 navy
arrow 306 104 306 81 navy
line 349 64 388 64 navy
arrow 388 64 388 41 navy
:::

**When to use it:** the requirements are well understood and stable, for example a change in an existing payroll program because of a new tax rule.

**Advantages**

1. It is simple and easy to understand.
2. Every stage has a clear end and a document.
3. It is easy to plan and to control.

**Problems**

1. Real projects rarely follow a straight sequence.
2. Customers can seldom state all the requirements at the beginning.
3. The customer must be patient: **a working version comes only at the end**. A large mistake found at this time is a disaster.
4. **Blocking states:** some members wait for others to finish their tasks.

## 1.9.2 The V-model

It is a form of the waterfall model that shows the **relation between quality checks and the early activities**.

:::fig The V-model
type: draw
size: 460 196.4
poly 20 162 120 162 120 184 20 184 thin fill=blue
text 70 170.5 "requirements modeling" center size=7
poly 330 162 430 162 430 184 330 184 thin fill=green
text 380 170.5 "acceptance testing" center size=7
arrow 329 173 121 173 hidden
poly 50 124 150 124 150 146 50 146 thin fill=blue
text 100 132.5 "architectural design" center size=7
poly 300 124 400 124 400 146 300 146 thin fill=green
text 350 132.5 "system testing" center size=7
arrow 299 135 151 135 hidden
poly 80 86 180 86 180 108 80 108 thin fill=blue
text 130 94.5 "component design" center size=7
poly 270 86 370 86 370 108 270 108 thin fill=green
text 320 94.5 "integration testing" center size=7
arrow 269 97 181 97 hidden
poly 110 48 210 48 210 70 110 70 thin fill=blue
text 160 56.5 "code generation" center size=7
poly 240 48 340 48 340 70 240 70 thin fill=green
text 290 56.5 "unit testing" center size=7
arrow 239 59 211 59 hidden
arrow 85 162 91 146 navy
arrow 359 146 365 162 navy
arrow 115 124 121 108 navy
arrow 329 108 335 124 navy
arrow 145 86 151 70 navy
arrow 299 70 305 86 navy
poly 170 7 280 7 280 27 170 27 thin fill=cream
text 225 14.5 "executable software" center size=7
arrow 178 48 198 28 navy
arrow 252 28 272 48 navy
text 225 184.4 "each test checks the work on its own level" center italic size=6.8
:::

The team goes down the left side and refines the requirements into detail. Code is written at the bottom. Then the team goes up the right side, and each test checks the model on the same level of the left side. There is no basic difference from the waterfall model, but the V shape shows when the tests must be planned.

## 1.9.3 The incremental model

The **incremental model** joins the linear flow and the parallel flow. The software is delivered in parts called **increments**. Every linear sequence produces a working increment.

:::fig The incremental model
type: draw
size: 460 149.6
poly 82 125.6 102 125.6 102 143.6 82 143.6 thin fill=blue
text 92 132.1 "C" center size=7
poly 108 125.6 128 125.6 128 143.6 108 143.6 thin fill=cream
text 118 132.1 "P" center size=7
poly 134 125.6 154 125.6 154 143.6 134 143.6 thin fill=green
text 144 132.1 "M" center size=7
poly 160 125.6 180 125.6 180 143.6 160 143.6 thin fill=pink
text 170 132.1 "B" center size=7
poly 186 125.6 206 125.6 206 143.6 186 143.6 thin fill=lav
text 196 132.1 "D" center size=7
arrow 102 134.6 108 134.6 navy
arrow 128 134.6 134 134.6 navy
arrow 154 134.6 160 134.6 navy
arrow 180 134.6 186 134.6 navy
arrow 206 134.6 226 134.6 gold
text 230 132 "delivery of increment 1: the core product" left size=7
text 78 132 "increment 1" right bold size=7.2
poly 144 91.6 164 91.6 164 109.6 144 109.6 thin fill=blue
text 154 98.1 "C" center size=7
poly 170 91.6 190 91.6 190 109.6 170 109.6 thin fill=cream
text 180 98.1 "P" center size=7
poly 196 91.6 216 91.6 216 109.6 196 109.6 thin fill=green
text 206 98.1 "M" center size=7
poly 222 91.6 242 91.6 242 109.6 222 109.6 thin fill=pink
text 232 98.1 "B" center size=7
poly 248 91.6 268 91.6 268 109.6 248 109.6 thin fill=lav
text 258 98.1 "D" center size=7
arrow 164 100.6 170 100.6 navy
arrow 190 100.6 196 100.6 navy
arrow 216 100.6 222 100.6 navy
arrow 242 100.6 248 100.6 navy
arrow 268 100.6 288 100.6 gold
text 292 98 "delivery of increment 2" left size=7
text 140 98 "increment 2" right bold size=7.2
poly 206 57.6 226 57.6 226 75.6 206 75.6 thin fill=blue
text 216 64.1 "C" center size=7
poly 232 57.6 252 57.6 252 75.6 232 75.6 thin fill=cream
text 242 64.1 "P" center size=7
poly 258 57.6 278 57.6 278 75.6 258 75.6 thin fill=green
text 268 64.1 "M" center size=7
poly 284 57.6 304 57.6 304 75.6 284 75.6 thin fill=pink
text 294 64.1 "B" center size=7
poly 310 57.6 330 57.6 330 75.6 310 75.6 thin fill=lav
text 320 64.1 "D" center size=7
arrow 226 66.6 232 66.6 navy
arrow 252 66.6 258 66.6 navy
arrow 278 66.6 284 66.6 navy
arrow 304 66.6 310 66.6 navy
arrow 330 66.6 350 66.6 gold
text 354 64 "delivery of increment 3" left size=7
text 202 64 "increment 3" right bold size=7.2
arrow 40 40.6 420 40.6 thin
text 424 38 "time" left italic size=7
text 225 21 "C = communication   P = planning   M = modeling (analysis, design)" center size=7.2
text 225 7 "B = construction (code, test)   D = deployment (delivery, feedback)" center size=7.2
:::

- The first increment is usually the **core product**: the basic needs are met, and the extra features are left for later.
- The customer uses the core product and gives feedback. Then the next increment is planned.
- This goes on until the complete product is ready.

**When to use it:** there are too few people to finish everything by the deadline, or the users need the basic functions quickly. Technical risks can also be managed: if new hardware is late, the first increments are made without it.

:::note Example 5 (Planning increments)
**Question.** Plan three increments for a word processing program.

**Solution.**

- **Increment 1 (core product):** create, open, edit and save a file; print.
- **Increment 2:** better editing, tables and pictures, spelling check.
- **Increment 3:** advanced page layout, shared editing, grammar check.

Each increment is a product that the customer can use.
:::

## 1.9.4 Evolutionary models: prototyping

Business needs change while the software is being developed. **Evolutionary models** are iterative. Each cycle gives a more complete version.

**Prototyping** is used when the customer gives only general objectives and not detailed requirements, or when the developer is not sure about an algorithm, an operating system or the form of the user interface.

:::fig The prototyping model
type: draw
size: 460 162.4
arrow 271.1 124.4 302.5 112.8 navy
arrow 337.8 78.8 312.3 39 navy
arrow 252.4 22 197.6 22 navy
arrow 137.7 39 112.2 78.8 navy
arrow 147.5 112.8 178.9 124.4 navy
poly 178 126.4 272 126.4 272 156.4 178 156.4 thin fill=blue
text 225 139 "Communication" center size=6.8
poly 301.6 80.8 395.6 80.8 395.6 110.8 301.6 110.8 thin fill=cream
text 348.6 93.3 "Quick plan" center size=6.8
poly 254.4 7 348.4 7 348.4 37 254.4 37 thin fill=green
text 301.4 23.9 "Modeling:" center size=6.8
text 301.4 15.3 "quick design" center size=6.8
poly 101.6 7 195.6 7 195.6 37 101.6 37 thin fill=pink
text 148.6 23.9 "Construction" center size=6.8
text 148.6 15.3 "of the prototype" center size=6.8
poly 54.4 80.8 148.4 80.8 148.4 110.8 54.4 110.8 thin fill=lav
text 101.4 97.6 "Deployment," center size=6.8
text 101.4 89 "delivery and feedback" center size=6.8
text 225 76.8 "repeat until the" center size=7.2
text 225 64.8 "requirements are clear" center size=7.2
:::

1. **Communication:** the developer and the customer meet and define the overall objectives.
2. **Quick plan and quick design:** only those parts are designed that the user will see, such as the screens.
3. **Construction** of the prototype.
4. **Deployment and feedback:** the stakeholders evaluate it, and the requirements are refined. The cycle is repeated.

**Advantages:** the customer sees a real system early; misunderstandings are found soon; it is a good way to find the requirements.

**Problems**

1. The customer sees what looks like a working version and wants it "with a few small corrections". But it is held together quickly, without thought for quality or maintenance.
2. The developer makes poor choices, such as an unsuitable language or a slow algorithm, just to get it working, and later forgets to change them.

**Rule:** both sides must agree at the start that the prototype is made only **to define the requirements**. It is thrown away, at least in part, and the real software is engineered for quality.

## 1.9.5 Evolutionary models: the spiral model

The **spiral model** of Barry Boehm joins the iterative nature of prototyping with the control of the waterfall model. It is **risk driven**.

:::fig The spiral model
type: draw
size: 460 217
line 225 101.6 120 101.6 hidden
line 225 101.6 192.6 181.5 hidden
line 225 101.6 309.9 151 hidden
line 225 101.6 309.9 52.2 hidden
line 225 101.6 192.6 21.7 hidden
pline 215.0 101.6 214.8 102.2 214.6 102.8 214.5 103.4 214.4 104 214.4 104.7 214.5 105.3 214.6 106 214.8 106.7 215.1 107.4 215.4 108 215.8 108.7 216.3 109.4 216.8 110 217.4 110.6 218.1 111.2 218.8 111.7 219.6 112.2 220.5 112.7 221.4 113.1 222.4 113.5 223.4 113.8 224.5 114 225.6 114.3 226.7 114.4 227.8 114.5 229.0 114.5 230.2 114.4 231.4 114.3 232.6 114.1 233.8 113.8 235.0 113.4 236.1 113 237.3 112.5 238.4 111.9 239.4 111.3 240.5 110.6 241.4 109.8 242.3 109 243.2 108.1 243.9 107.1 244.6 106.1 245.2 105 245.7 103.9 246.1 102.8 246.4 101.6 246.6 100.4 246.7 99.2 246.7 97.9 246.5 96.7 246.3 95.4 245.9 94.1 245.5 92.9 244.9 91.7 244.2 90.5 243.3 89.3 242.4 88.2 241.3 87.1 240.2 86 238.9 85.1 237.6 84.1 236.2 83.3 234.6 82.5 233.0 81.9 231.3 81.3 229.6 80.8 227.8 80.3 225.9 80 224.1 79.8 222.1 79.7 220.2 79.8 218.2 79.9 216.3 80.1 214.3 80.5 212.4 80.9 210.5 81.5 208.6 82.2 206.8 83 205.1 83.9 203.4 84.9 201.8 86 200.3 87.3 198.9 88.6 197.6 90 196.4 91.4 195.4 93 194.5 94.6 193.7 96.3 193.0 98 192.5 99.8 192.2 101.6 192.0 103.4 192.0 105.3 192.2 107.2 192.5 109.1 193.0 110.9 193.7 112.8 194.5 114.6 195.5 116.4 196.6 118.1 197.9 119.8 199.4 121.4 201.0 122.9 202.8 124.3 204.7 125.7 206.7 126.9 208.9 128.1 211.1 129.1 213.5 130 215.9 130.8 218.4 131.4 221.0 131.9 223.7 132.3 226.3 132.5 229.1 132.5 231.8 132.4 234.5 132.2 237.2 131.7 239.9 131.2 242.6 130.5 245.2 129.6 247.7 128.5 250.2 127.4 252.5 126.1 254.8 124.6 256.9 123 258.9 121.3 260.7 119.5 262.4 117.5 264.0 115.5 265.3 113.3 266.5 111.1 267.5 108.8 268.2 106.5 268.8 104.1 269.2 101.6 269.3 99.1 269.2 96.6 269.0 94.1 268.4 91.6 267.7 89.2 266.7 86.7 265.6 84.3 264.2 82 262.6 79.8 260.8 77.6 258.8 75.5 256.6 73.5 254.2 71.7 251.7 69.9 249.0 68.4 246.1 66.9 243.2 65.6 240.1 64.5 236.9 63.6 233.6 62.8 230.2 62.2 226.7 61.8 223.3 61.6 219.7 61.6 216.2 61.8 212.7 62.2 209.2 62.8 205.8 63.6 202.4 64.6 199.1 65.7 195.9 67.1 192.8 68.6 189.8 70.4 187.0 72.3 184.4 74.3 181.9 76.5 179.6 78.9 177.5 81.4 175.6 84 174.0 86.7 172.6 89.6 171.4 92.5 170.5 95.5 169.8 98.5 169.4 101.6 169.3 104.7 169.5 107.8 169.9 111 170.6 114.1 171.6 117.2 172.8 120.2 174.4 123.1 176.2 126 178.2 128.8 180.5 131.5 183.0 134 185.8 136.4 188.8 138.7 191.9 140.8 195.3 142.7 198.9 144.5 202.6 146 206.4 147.3 210.4 148.5 214.5 149.4 218.6 150 222.9 150.5 227.1 150.7 231.4 150.6 235.7 150.4 240.0 149.8 244.3 149.1 248.5 148.1 252.6 146.8 256.6 145.4 260.5 143.7 264.2 141.7 267.8 139.6 271.2 137.3 274.4 134.7 277.3 132 280.1 129.1 282.6 126.1 284.8 122.9 286.7 119.6 288.4 116.1 289.8 112.6 290.8 109 291.5 105.3 292.0 101.6 292.1 97.8 291.8 94.1 291.2 90.3 290.3 86.6 289.1 82.9 287.6 79.3 285.7 75.8 283.5 72.4 281.0 69 278.2 65.9 275.2 62.8 271.8 60 268.3 57.3 264.4 54.8 260.4 52.6 256.1 50.5 251.7 48.7 247.1 47.2 242.4 45.9 237.5 44.9 232.6 44.1 227.5 43.6 222.5 43.4 217.4 43.5 212.3 43.9 207.2 44.5 202.2 45.5 197.3 46.7 192.4 48.2 187.7 49.9 183.2 52 178.8 54.3 174.6 56.8 170.6 59.6 166.9 62.6 163.5 65.8 160.3 69.2 157.4 72.8 154.8 76.6 152.6 80.5 150.7 84.5 149.1 88.7 147.9 92.9 147.1 97.2 146.6 101.6 146.6 106 146.9 110.4 147.6 114.8 148.7 119.1 150.2 123.4 152.0 127.6 154.3 131.7 156.8 135.7 159.8 139.5 163.0 143.2 166.6 146.7 170.5 150 174.7 153.1 179.2 155.9 183.9 158.5 188.9 160.9 194.0 162.9 199.4 164.7 204.9 166.2 210.5 167.3 216.3 168.2 222.1 168.7 227.9 168.9 233.8 168.8 239.7 168.3 245.5 167.5 251.3 166.4 257.0 165 262.6 163.2 268.0 161.1 273.2 158.8 278.2 156.1 283.0 153.1 287.6 149.9 291.8 146.4 295.8 142.7 299.4 138.8 302.7 134.6 305.6 130.3 308.1 125.8 310.3 121.2 312.0 116.4 313.4 111.5 314.3 106.6 314.7 101.6 314.8 96.6 314.4 91.6 313.5 86.5 312.2 81.6 310.5 76.7 308.4 71.9 305.8 67.2 302.8 62.7 299.5 58.3 295.7 54.1 291.6 50.2 287.1 46.4 282.3 42.9 277.2 39.7 271.8 36.8 266.1 34.2 260.2 31.8 254.1 29.8 247.9 28.2 241.5 26.9 234.9 26 228.3 25.4 221.7 25.2 215.0 25.4 208.3 25.9 201.7 26.8 195.2 28.1 188.7 29.8 182.4 31.8 176.3 34.2 170.4 36.9 164.8 39.9 159.4 43.3 154.2 46.9 149.5 50.9 145.0 55.1 140.9 59.6 137.3 64.3 134.0 69.2 131.1 74.3 navy thick
dot 215 101.6
text 92 175 "Communication" center bold size=7.6
text 225 205 "Planning" center bold size=7.6
text 225 194 "estimation, scheduling, risk analysis" center size=6.8
text 340 105 "Modeling" left bold size=7.6
text 340 93 "analysis, design" left size=6.8
text 322 19 "Construction" left bold size=7.6
text 322 7 "code, test" left size=6.8
text 110 19 "Deployment" right bold size=7.6
text 110 7 "delivery, feedback" right size=6.8
text 108 105 "start in the centre," right italic size=6.8
text 108 94 "move clockwise" right italic size=6.8
:::

- The team moves round the spiral clockwise, starting from the centre.
- Each circle passes through the framework activities. **Risk** is considered in every circle.
- The first circle may give a product specification, the next a prototype, and the later ones more complete versions.
- **Anchor point milestones** (work products and conditions that must be reached) are noted in every circle.
- Cost and schedule are adjusted after every circle, using the feedback of the customer.
- The spiral can go on for the **whole life of the software**, until it is withdrawn.

**Advantages:** realistic for large systems; risks are reduced early; the prototype can be used at any stage.

**Problems:** it is hard to convince customers that it can be controlled; it needs experts in risk; if a major risk is not found, there will be trouble.

## 1.9.6 The concurrent model

In the **concurrent development model** all the activities exist **at the same time but in different states**.

:::fig States of one activity (modeling) in the concurrent model
type: draw
size: 460 177
poly 30 149 114 149 114 171 30 171 thin fill=grey
text 72 157.4 "Inactive" center size=7.2
poly 173 149 277 149 277 171 173 171 thin fill=blue
text 225 157.4 "Under development" center size=7.2
poly 332 149 424 149 424 171 332 171 thin fill=pink
text 378 157.4 "Awaiting changes" center size=7.2
poly 173 99 277 99 277 121 173 121 thin fill=cream
text 225 107.4 "Under review" center size=7.2
poly 30 99 114 99 114 121 30 121 thin fill=lav
text 72 107.4 "Under revision" center size=7.2
poly 173 49 277 49 277 71 173 71 thin fill=green
text 225 57.4 "Baselined" center size=7.2
poly 173 7 277 7 277 29 173 29 thin fill=green
text 225 15.4 "Done" center size=7.2
arrow 114 160 173 160 navy
arrow 225 149 225 121 navy
arrow 173 114 114 114 navy
arrow 114 106 173 106 navy
arrow 225 99 225 71 navy
arrow 225 49 225 29 navy
line 277 18 378 18 navy
arrow 378 18 378 149 navy
arrow 332 160 277 160 navy
text 372 85.4 "a change is asked for" right italic size=6.8
line 277 60 378 60 navy
text 145 162.4 "event" center italic size=6.6
:::

For example, modeling may be under development while the communication activity is waiting for changes. When an **event** occurs, such as an error found in the requirements model, the activity moves from one state to another: here from *done* to *awaiting changes*. This model gives a true picture of the present state of a project. It can be used for all kinds of software, and suits client–server systems well.

## 1.9.7 Comparison of the process models

| Point | Waterfall | Incremental | Prototyping | Spiral |
|---|---|---|---|---|
| Requirements | Known at the start | Core known at the start | Not clear | Not clear, large |
| First working version | At the end | After increment 1 | Early model only | Early cycles |
| Handling of risk | Poor | Medium | Medium | **Best** |
| Customer involvement | Only at the start | After each increment | High | High |
| Cost of change | High | Medium | Low | Medium |
| Best for | Small, stable projects | Early delivery with few people | New user interfaces | Large, risky systems |

:::note Example 6 (Choosing a model)
**Question.** Choose a process model for each case. (a) Converting an old billing program to a new tax format. (b) A new app for farmers who have never used such an app. (c) The control system of a new metro line. (d) An online shop that must open in two months with basic functions.

**Solution.**

- (a) **Waterfall:** the requirements are clear and stable.
- (b) **Prototyping:** the users cannot describe what they need until they see it.
- (c) **Spiral:** the system is large and the risks are high.
- (d) **Incremental:** the core product (catalogue, cart, payment) goes first, and the rest follows.
:::

# 1.10 Specialized Process Models

They have many features of the traditional models, but they are used when a special approach is chosen.

**1. Component-based development**

The application is built from ready components (commercial off-the-shelf, or **COTS**). It is evolutionary in nature. The steps are:

1. Search for components and evaluate them.
2. Consider the problems of joining them.
3. Design an architecture that fits the components.
4. Integrate the components.
5. Test the complete system.

It leads to **reuse**, so the time and the cost fall.

**2. The formal methods model**

The software is specified, developed and checked with **mathematical notation**. Ambiguity, missing parts and contradictions are found by mathematical proof and not by review. It promises software almost free of defects.

**Problems:** it takes much time and money, few developers have the training, and customers cannot read the models. It is used for **safety-critical software**, such as aircraft control and medical devices.

**3. Aspect-oriented software development**

Some needs affect many parts of a system: security, logging, memory management, fault tolerance. They are called **crosscutting concerns**. An **aspect** is a way to write such a concern in one place, and not again and again in every component.

# 1.11 The Unified Process

The **Unified Process (UP)** tries to take the best features of the traditional models and to use many of the principles of agile development. It was developed by Jacobson, Booch and Rumbaugh, who also created the **UML** (Unified Modeling Language).

It is **use-case driven, architecture-centric, iterative and incremental**.

:::fig Phases of the Unified Process
type: draw
size: 460 114
poly 14 61.6 86 61.6 86 87.6 14 87.6 thin fill=blue
text 50 71.9 "Inception" center size=7.6
poly 100 61.6 176 61.6 176 87.6 100 87.6 thin fill=cream
text 138 71.9 "Elaboration" center size=7.6
arrow 86 74.6 100 74.6 navy
poly 189 61.6 267 61.6 267 87.6 189 87.6 thin fill=pink
text 228 71.9 "Construction" center size=7.6
arrow 176 74.6 189 74.6 navy
poly 280 61.6 352 61.6 352 87.6 280 87.6 thin fill=green
text 316 71.9 "Transition" center size=7.6
arrow 267 74.6 280 74.6 navy
poly 366 61.6 438 61.6 438 87.6 366 87.6 thin fill=lav
text 402 71.9 "Production" center size=7.6
arrow 352 74.6 366 74.6 navy
text 50 50 "communication," center size=6.6
text 138 50 "planning," center size=6.6
text 228 50 "code and" center size=6.6
text 316 50 "beta test," center size=6.6
text 402 50 "use," center size=6.6
text 50 40 "planning" center size=6.6
text 138 40 "modeling" center size=6.6
text 228 40 "unit tests" center size=6.6
text 316 40 "feedback" center size=6.6
text 402 40 "support" center size=6.6
arrow 316 36.6 316 16.6 gold
text 316 7 "release: a software increment" center bold size=7
line 402 87.6 402 99.6 red
line 402 99.6 50 99.6 red
arrow 50 99.6 50 87.6 red
text 225 102 "next increment" center italic size=6.8
:::

| Phase | Work done | Main work products |
|---|---|---|
| Inception | Communication and planning. Business needs are described in first use cases, and a rough architecture is proposed | Vision document, first use-case model, business case, first risk list, project plan |
| Elaboration | Planning and modeling. Use cases are refined, and the architecture is shown in five views: use case, requirements, design, implementation and deployment | Use-case model, analysis model, architecture description, executable baseline |
| Construction | The components are built or bought, and every use case is made to work. Unit and integration tests are done | Design model, software components, test plan and cases, user manual |
| Transition | The software is given to end users for beta testing. Defects are reported and corrected | Delivered software increment, beta test reports, user feedback |
| Production | The software is used. Its operation is watched, support is given, and defect reports are studied | Support records, change requests |

The phases do not follow each other strictly. Work on the next increment may begin while construction, transition and production of the present one are going on.

# 1.12 Personal and Team Process Models

The best process is one that suits the people who do the work. Watts Humphrey gave two such models.

**Personal Software Process (PSP)**

Each engineer **measures** his or her own work and its quality, and plans with these figures. It has five framework activities:

1. **Planning:** requirements are separated, and size, resources and defects are estimated.
2. **High-level design:** specifications and a design for each component; prototypes when there is doubt.
3. **High-level design review:** formal checks find errors in the design.
4. **Development:** the design is refined, and code is written, reviewed, compiled and tested.
5. **Postmortem:** the measures are studied, and the process is improved.

PSP teaches an engineer to find errors early and to know the types of error that he or she usually makes. It is not widely used, because the training is long and costly, and many engineers do not like so much measurement.

**Team Software Process (TSP)**

Its aim is a **self-directed team** that plans and tracks its own work, sets its goals, and owns its process. Its objectives are to:

- build teams of 3 to about 20 engineers that plan and track their work;
- show managers how to coach and motivate the teams;
- speed up process improvement;
- give guidance to mature organizations;
- help universities to teach team skills.

Its framework activities are **project launch, high-level design, implementation, integration and test, and postmortem**. It uses many scripts, forms and standards to guide the team.

| Point | PSP | TSP |
|---|---|---|
| For | One engineer | A team of 3 to about 20 |
| Aim | Better personal planning and quality | A self-directed team |
| First activity | Planning | Project launch |
| Last activity | Postmortem | Postmortem |

:::note Common mistakes in this module
- Saying that software wears out. It does not wear out; it deteriorates because of changes.
- Writing only "program" as the definition of software. Data structures and documents are also parts.
- Mixing up framework activities (five) and umbrella activities (they run through the whole project).
- Drawing the software layers in the wrong order. Quality focus is at the bottom and tools are at the top.
- Saying that a prototype is the final product. Its purpose is to find the requirements.
- Describing the spiral model without the word risk. Risk analysis in every circle is its main feature.
- Saying that the incremental model delivers the software only at the end. Every increment is a working product.
:::

# 1.13 Practice (with answers)

:::panel
1. A shop wants its billing program changed because the tax rate has changed. Which process model fits? **Answer:** Waterfall, because the requirement is clear and stable
2. A team of 5 grows to 10 people. How many lines of communication are there before and after? **Answer:** 10 and 45
3. Name the layer of software engineering to which each belongs: a UML drawing program, a rule for who approves a design, a technique for writing test cases. **Answer:** Tools, process, methods
4. "We will test the quality when the program is ready." Whose myth is this and what is the truth? **Answer:** Practitioner's myth; technical reviews find errors from the start
5. Logging code is repeated in 40 components. Which specialized model helps? **Answer:** Aspect-oriented development (logging is a crosscutting concern)
6. In which phase of the Unified Process does beta testing take place? **Answer:** Transition
7. The modeling activity is done, and then a change is asked for. To which state does it move in the concurrent model? **Answer:** Awaiting changes
8. An exam portal is slow when 20 000 students open it at 10 a.m. Which WebApp attributes are not met? **Answer:** Performance, concurrency and unpredictable load
:::

# Quick Revision

:::panel
- Software = instructions + data structures + documents. It is engineered, does not wear out, and is mostly custom built.
- WebApps: network intensive, concurrent, unpredictable load, performance, availability, data driven, content sensitive, evolving, immediacy, security, aesthetics.
- Layers from the bottom: quality focus, process, methods, tools.
- Framework activities: communication, planning, modeling, construction, deployment.
- Umbrella activities: tracking, risk, quality assurance, reviews, measurement, configuration, reuse, work products.
- Polya: understand, plan, carry out, examine. Hooker: seven principles.
- Myths: management, customer, practitioner. Adding people to a late project makes it later.
- Process flows: linear, iterative, evolutionary, parallel.
- Waterfall: sequential. V-model: tests matched with early work. Incremental: core product first.
- Prototyping: unclear requirements. Spiral: risk driven. Concurrent: activities in states.
- Specialized: component-based, formal methods, aspect-oriented.
- Unified Process: inception, elaboration, construction, transition, production.
- PSP for one engineer, TSP for a self-directed team.
:::

# 1.14 Important Exam Questions

:::panel
1. Define software. Explain the characteristics of software with the failure curves of hardware and software.
2. Explain the unique nature of WebApps.
3. Define software engineering. Explain the software engineering layers with a diagram.
4. Explain the five framework activities and the umbrella activities of a software process.
5. Explain the essence of software engineering practice and the seven general principles.
6. What are software myths? Explain the management, customer and practitioner's myths with the reality.
7. Explain the generic process model and the types of process flow.
8. With a neat diagram, explain the waterfall model. State its advantages and problems.
9. Explain the incremental model and the prototyping model with diagrams. When is each one used?
10. Explain the spiral model with a neat diagram. Why is it called risk driven?
11. Explain the concurrent model and the specialized process models.
12. Explain the phases of the Unified Process. Write a note on personal and team process models.
:::

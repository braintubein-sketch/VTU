---
code: 1BESC104E
subject: Essentials of Information Technology
scheme: VTU 2025 Scheme
module: 4
title: Software Engineering and Database Systems
syllabus: Software engineering: the software engineering discipline, the software life cycle, software engineering methodologies, modularity, tools of the trade. Database systems: database fundamentals, the relational model. (Text: J. Glenn Brookshear and Dennis Brylow, Computer Science: An Overview, 12th edition: Chapter 7 (7.1 to 7.5), Chapter 9 (9.1 to 9.2))
---

# 4.1 The Software Engineering Discipline

**Software engineering** is the branch of computer science that seeks **principles to guide the development of large, complex software systems**: systems built by teams, used for years, and modified many times (banking systems, railway reservation, operating systems, flight-control software).

Writing a small program is like building a garden shed; building a large software system is like building a skyscraper: it needs planning, design, teamwork, quality control and maintenance. The term "software engineering" became popular in the late 1960s, when many large software projects failed (the **software crisis**: late, over budget, unreliable).

**Why software engineering is different from other engineering disciplines:**

- **Software is intangible:** it cannot be seen or touched, so progress and quality are hard to measure.
- **No physical wear:** software does not wear out, but it must constantly be **modified** (new requirements, corrections), and each change may introduce new errors.
- **Difficult quality metrics:** there are no simple measures like strength or weight; measuring the quality, complexity and reliability of software is still an active research area.
- **Prefabricated parts:** other engineers assemble standard parts; software engineers are only gradually moving towards reusable **components**.
- **Complexity:** a large system may have millions of lines of code and countless interactions.

**Supporting tools and bodies:** **CASE (computer-aided software engineering)** tools help with planning, design diagrams, coding, version control and testing; **IDEs (integrated development environments)** such as Visual Studio Code and Eclipse combine editors, compilers and debuggers. Professional bodies such as the **ACM** and **IEEE Computer Society** publish a **Software Engineering Code of Ethics**.

# 4.2 The Software Life Cycle

## 4.2.1 The cycle as a whole

Software goes through a cycle of **development**, **use** and **modification**:

:::fig The software life cycle
type: flow
Development | the system is built | blue
Use | the system is put into service | green
Modification (maintenance) | corrections and changes as needs evolve | cream
Back to use | the cycle repeats until the software is retired | grey
:::

Software does not wear out, yet it spends most of its life in **modification**: fixing errors found in use, adapting to new hardware, laws or business needs, and adding features. Modifying software requires understanding the existing program, which is hard if it is poorly designed or documented. Therefore much of software engineering aims to make software **easy to understand and modify**.

## 4.2.2 The traditional development phase

The development phase traditionally consists of four steps:

:::fig Steps of the traditional development phase
type: steps
cols: 4
Requirements analysis | what the system must do; stakeholders; software requirements specification | blue
Design | how the system will do it; modules and their interactions | cream
Implementation | writing the programs (coding), files, databases | green
Testing | finding and correcting errors; validation | pink
:::

1. **Requirements analysis:** identify the services the proposed system will provide, the conditions (time constraints, security) and the interfaces. It involves the **stakeholders**: future users, clients, managers and legal authorities. The **requirements** (application-oriented needs) are converted into technical **specifications**, recorded in a **software requirements specification (SRS)**, a document that serves as a contract between parties.
2. **Design:** decides **how** the system will meet the specifications: the **internal structure**, divided into **modules**, their interactions, and the user interface (with human factors, ergonomics).
3. **Implementation:** creating the actual software, writing programs, creating data files and building databases. **Software analysts** (involved in the whole process, especially requirements and design) are distinguished from **programmers** (who write the code).
4. **Testing:** finding and correcting errors (**debugging**), and confirming that the final product meets the specifications (**validation**). Errors are cheaper to fix the earlier they are found, so testing is done at every step, not only at the end.

**Testing techniques:**

- **Glass-box (white-box) testing:** the tester knows the internal structure of the software. **Pareto principle:** most errors tend to be concentrated in a few modules, so testing focuses on them. **Basis path testing** makes sure that every instruction is executed at least once.
- **Black-box testing:** tests the software from the **user's point of view**, using only inputs and outputs, without seeing the code. **Boundary value analysis** tests values at the edges of each range (for example marks of 0, 100, 101). **Beta testing:** a preliminary version is given to real users outside the developers (alpha testing is done at the developer's site).

**Levels of testing:**

| Level | What is tested | By whom |
|---|---|---|
| Unit testing | Individual modules (functions, classes) in isolation | Programmers |
| Integration testing | Interfaces and interactions between combined modules | Developers and testers |
| System testing | The complete system against the specification (functionality, performance, security) | Independent test team |
| Acceptance testing | Whether the system meets the user's needs before delivery (alpha and beta tests) | Customers and users |

**Software quality attributes:** **correctness** (meets the specification), **reliability** (works without failure), **efficiency** (uses time and memory well), **usability** (easy to learn and use), **maintainability** (easy to understand and modify), **portability** (runs on different platforms), **security** and **reusability**.

# 4.3 Software Engineering Methodologies

- **Waterfall model:** the phases (requirements, design, implementation, testing) are carried out **strictly one after another**; each must be completed before the next starts, like water flowing down a waterfall. Simple to manage and document, but **inflexible**: requirements must be known in advance, and errors in early phases are found late.
- **Incremental model:** the system is built in **increments**: first a simplified working version with limited functionality, then increasing versions adding more features until the full system is complete.
- **Iterative model:** each version is **refined repeatedly**; the incremental model is one form of the iterative approach. The **Rational Unified Process (RUP)** is a well-known iterative methodology with defined phases and roles.
- **Prototyping:** an incomplete version (a **prototype**) is built to understand and test ideas. In **evolutionary prototyping**, the prototype is gradually refined into the final system; in **throwaway prototyping**, it is discarded after it helps clarify requirements (often a **rapid prototype** of the user interface).
- **Agile methods:** emphasise **quick, flexible development** with **frequent releases**, **close collaboration with customers** and **readiness to change requirements**. The **Agile Manifesto (2001)** values individuals and interactions, working software, customer collaboration and responding to change. **Extreme programming (XP)** uses small teams, short cycles (one or two weeks), continuous testing and **pair programming**; **Scrum** organises work in **sprints** with daily stand-up meetings.
- **Open-source development:** the source code is published so that many volunteers around the world can propose improvements, which a core team accepts or rejects (for example **Linux**, **Firefox**).

| Waterfall | Agile |
|---|---|
| Sequential phases | Iterative, short cycles (sprints) |
| Requirements fixed at the start | Requirements can change during development |
| Working software only at the end | Working software released frequently |
| Heavy documentation | Light documentation, face-to-face communication |
| Customer involved mainly at the start and end | Customer involved throughout |
| Suits stable, well-understood projects | Suits projects with changing or unclear needs |

# 4.4 Modularity

**Modularity** is the division of software into **manageable units (modules)**, each performing part of the overall task. It is the key to building and maintaining large systems: a change can be made in one module without understanding the whole system.

## 4.4.1 Modular implementation

In the **imperative** paradigm, modules are **procedures (functions)**, and the structure is shown by a **structure chart** (each module a rectangle, with lines showing which module calls which). In the **object-oriented** paradigm, modules are **objects**: units that contain both data and the procedures (methods) that operate on it, created from **classes**, and communicating by messages.

## 4.4.2 Coupling

**Coupling** is the **interaction (dependence) between modules**. The goal is to **minimise coupling**, so that modules are as independent as possible and changes in one do not ripple into others.

- **Control coupling:** one module passes control to another (calling a function).
- **Data coupling:** modules share data (passing parameters, returning values). **Explicit** data passing through parameters is preferred to **implicit coupling** through **global data** that many modules can change, which makes errors hard to trace.

## 4.4.3 Cohesion

**Cohesion** is the **internal binding within a module**: how closely its parts are related. The goal is to **maximise cohesion**.

- **Logical cohesion** (weak): the parts perform activities that are logically similar (for example a module that handles all communication).
- **Functional cohesion** (strong): **all parts of the module focus on performing one single activity** (for example a function that only calculates the GPA). Functional cohesion is the ideal.

**Good design: low coupling and high cohesion.**

## 4.4.4 Information hiding

**Information hiding** is the **restriction of information to a specific portion of a software system**: a module reveals only what other modules need (its interface) and hides its internal details (data structures, algorithms). It limits the effects of changes and errors. In object-oriented programming this is achieved by **encapsulation** (private data accessed only through public methods).

## 4.4.5 Components

A **component** is a **reusable, prefabricated software unit** with a well-defined interface that can be plugged into many systems, like standard parts in other engineering fields. **Component architecture (component-based software engineering)** builds software by assembling components: for example GUI components (buttons, menus), payment modules, and libraries. Large systems such as smartphone apps are built mostly from existing components.

# 4.5 Tools of the Trade

- **Data flow diagram (DFD):** a picture of how **data move through a system**: **arrows** represent data paths, **circles (bubbles)** represent processes that transform data, **rectangles** represent data **sources and sinks** (external entities), and **open rectangles (parallel lines)** represent **data stores** (files, databases).
- **Entity-relationship diagram (ERD):** shows the **items of information (entities)**, drawn as **rectangles**, and the **relationships** among them, drawn as **diamonds**, with their **cardinality**: **one-to-one** (each person has one Aadhaar number), **one-to-many** (one branch has many students) and **many-to-many** (many students take many courses).
- **Data dictionary:** a central repository of information about the data items in the system: their names, types, sizes, meaning and where they are used, ensuring consistency.
- **Unified Modeling Language (UML):** a standard collection of diagrams for object-oriented design:
  - **Use case diagram:** shows the system from the user's perspective: **actors** (stick figures: users or other systems) and **use cases** (ovals: the services the system provides, such as "Withdraw cash").
  - **Class diagram:** shows **classes** (rectangles divided into name, attributes and methods) and their **associations** with multiplicities (1, *, 0..1), and **generalisation** (inheritance).
  - **Interaction (sequence) diagram:** shows how objects **interact over time** to perform a task, with messages exchanged.
- **Version control systems:** tools such as **Git** (with hosting services like GitHub and GitLab) record every change to the source code, allow many developers to work in parallel on **branches**, merge their work, and return to any earlier version. They are essential for teamwork and maintenance.
- **Design patterns:** well-tested general solutions to recurring design problems (for example the **Adapter** pattern, which lets incompatible interfaces work together, and the **Decorator** pattern), popularised by the "Gang of Four" book.

:::fig Entity-relationship diagram: students enrol in courses (many-to-many)
type: draw
size: 160 50
poly 10 18 52 18 52 34 10 34 thick fill=blue
poly 62 26 80 38 98 26 80 14 thick fill=cream
poly 108 18 150 18 150 34 108 34 thick fill=green
line 52 26 62 26 thick
line 98 26 108 26 thick
text 31 24.5 "STUDENT" center bold size=6.6
text 80 24.5 "ENROLS" center bold size=6.2
text 129 24.5 "COURSE" center bold size=6.6
text 56 29 "M" bold size=6.4
text 102 29 "N" bold size=6.4
text 80 4 "rectangles: entities; diamond: relationship; M:N = many-to-many" center size=5.8
:::

# 4.6 Database Fundamentals

A **database** is a collection of **related data organised so that it can be accessed, managed and updated easily**, serving many applications.

## 4.6.1 The significance of database systems

- **File-oriented information systems (the old approach):** each department kept its own files (the payroll office its payroll files, the admissions office its student files). This caused **redundancy** (the same data, such as a student's address, stored in many files), **inconsistency** (a change made in one file but not another) and difficulty in combining information.
- **Integrated database systems:** all data are stored in **one integrated database** shared by all departments, with central control. This **reduces redundancy and inconsistency**, makes information easier to share and combine, and allows better data security and integrity.
- **The risk of integration:** sensitive data (salaries, medical records) must not be visible to everyone. This is controlled by **schemas and subschemas**:
  - **Schema:** a description of the **entire database structure**, used by the database software to maintain it.
  - **Subschema:** a description of **only the portion of the database relevant to a particular user or application**, preventing access to the rest (for example the library staff see students' names and borrowed books, not their marks or fees).

## 4.6.2 Database management systems

A database system is organised in **layers**:

:::fig Layers of a database system
type: flow
User | interacts with the application | grey
Application software | presents the user interface and makes requests in terms of the conceptual database | blue
Database management system (DBMS) | translates requests into actions on the actual data, enforces security and integrity | cream
Actual database | data stored on mass storage | green
:::

The **DBMS** (for example MySQL, PostgreSQL, Oracle, Microsoft SQL Server, SQLite) is the software that manipulates the database on behalf of applications.

**Advantages of separating application software from the DBMS:**

- **Simpler application design:** application programmers use high-level operations on a **conceptual view** of the data, without worrying about how it is stored.
- **Control of access:** the DBMS enforces the subschemas and access rights.
- **Data independence:** the physical organisation of the data can be changed (for example moved to faster storage or reorganised) **without changing the application software**.
- Centralised backup, recovery and concurrency control (many users at once).

**Database models:** a **database model** is the conceptual view of the data that the DBMS presents: the **relational model** (data as tables: the most common), the **object-oriented model** (data as objects), hierarchical and network models (older), and **NoSQL** models (document, key-value, graph) for very large web-scale data.

# 4.7 The Relational Model

## 4.7.1 Relations, tuples and attributes

In the **relational model**, data are portrayed as **rectangular tables** called **relations**.

- Each **row** of a relation is a **tuple** (a record about one entity).
- Each **column** is an **attribute** (a characteristic), with a **domain** (the set of allowed values).
- A **primary key** is an attribute (or set of attributes) that **uniquely identifies each tuple** (for example a roll number). A **foreign key** is an attribute in one relation that refers to the primary key of another, linking the tables.

Sample relation **STUDENT**:

| RollNo | Name | Branch | Sem | CGPA |
|---|---|---|---|---|
| 101 | Ananya | CSE | 1 | 8.9 |
| 102 | Rahul | CSE | 1 | 7.4 |
| 103 | Priya | ECE | 1 | 9.1 |
| 104 | Kiran | ME | 1 | 6.8 |
| 105 | Sneha | CSE | 1 | 9.4 |

**Types of keys:** a **super key** is any set of attributes that uniquely identifies tuples; a **candidate key** is a minimal super key (there may be several, for example RollNo or an Aadhaar number); the **primary key** is the candidate key chosen by the designer; a **composite key** uses more than one attribute (for example (RollNo, Code) in ENROL); a **foreign key** refers to the primary key of another relation and maintains **referential integrity** (an ENROL row cannot refer to a student who does not exist).

## 4.7.2 Issues of relational design

Putting too much information in one relation causes **redundancy** and problems. Suppose a relation EMPLOYEE(EmpId, Name, Address, JobId, JobTitle, Dept, StartDate) records each job an employee has held: the employee's name and address are **repeated** for every job, and the job title for every person in that job. This leads to:

- **Update anomaly:** changing an address must be done in many tuples; missing one makes the data inconsistent.
- **Deletion anomaly:** deleting the only employee in a job also deletes the information about that job.
- **Insertion anomaly:** a new job cannot be recorded until someone is assigned to it.

The solution is to **decompose** the relation into smaller relations, for example **EMPLOYEE**(EmpId, Name, Address), **JOB**(JobId, JobTitle, Dept) and **ASSIGNMENT**(EmpId, JobId, StartDate, TermDate). The decomposition must be **lossless (nonloss)**: the original information must be recoverable by combining the relations. This process of organising relations to avoid redundancy is called **normalisation** (first, second and third normal forms, 1NF, 2NF, 3NF).

:::note Example 1 (decomposing a relation)
A college keeps one relation MARKS(RollNo, Name, Branch, Code, Title, Marks). Ananya (101, CSE) has marks in 1BMATS101 (Calculus) and 1BPHYS102 (Physics). What is the problem, and how should the relation be decomposed?
Ananya's name and branch are repeated in every row of her marks, and each course title is repeated for every student: **redundancy**, with update, insertion and deletion anomalies. Decompose into **STUDENT**(RollNo, Name, Branch), **COURSE**(Code, Title) and **RESULT**(RollNo, Code, Marks), where (RollNo, Code) is the composite primary key of RESULT. Joining the three relations reproduces the original information, so the decomposition is **lossless**.
:::

## 4.7.3 Relational operations

Three basic operations extract information from relations; each produces a **new relation**:

- **SELECT:** chooses **tuples (rows)** that satisfy a condition. NEW ← SELECT from STUDENT where Branch = "CSE" gives the rows of Ananya, Rahul and Sneha.
- **PROJECT:** chooses **attributes (columns)**. NEW ← PROJECT Name, CGPA from STUDENT gives a two-column relation.
- **JOIN:** combines two relations into one, matching tuples on a common attribute. For example, with ENROL(RollNo, Code) and COURSE(Code, Title), JOIN ENROL and COURSE where ENROL.Code = COURSE.Code gives each roll number with its course titles.

## 4.7.4 SQL: Structured Query Language

**SQL** is the standard language for querying and maintaining relational databases. It combines SELECT, PROJECT and JOIN in one statement and also inserts, updates and deletes data.

```
SELECT Name, CGPA            -- PROJECT these columns
FROM STUDENT                 -- from this relation
WHERE Branch = 'CSE';        -- SELECT these rows
```

Result: (Ananya, 8.9), (Rahul, 7.4), (Sneha, 9.4).

**Creating a table:**

```
CREATE TABLE STUDENT (
    RollNo  INT PRIMARY KEY,
    Name    VARCHAR(30) NOT NULL,
    Branch  CHAR(4),
    Sem     INT,
    CGPA    DECIMAL(3,1)
);
```

**Sorting and grouping:** ORDER BY sorts the result; GROUP BY groups rows for aggregate functions (COUNT, SUM, AVG, MAX, MIN).

```
SELECT Name, CGPA FROM STUDENT ORDER BY CGPA DESC;
SELECT Branch, COUNT(*) FROM STUDENT GROUP BY Branch;
```

On the original STUDENT table, the first query lists Sneha 9.4, Priya 9.1, Ananya 8.9, Rahul 7.4, Kiran 6.8; the second gives **CSE 3, ECE 1, ME 1**.

**Insert, update and delete:**

```
INSERT INTO STUDENT VALUES (106, 'Arjun', 'CV', 1, 8.2);
UPDATE STUDENT SET CGPA = 7.9 WHERE RollNo = 102;
DELETE FROM STUDENT WHERE RollNo = 104;
```

**Joining tables:**

```
SELECT STUDENT.Name, COURSE.Title
FROM STUDENT, ENROL, COURSE
WHERE STUDENT.RollNo = ENROL.RollNo
  AND ENROL.Code = COURSE.Code;
```

:::note Example 2 (SQL queries on the STUDENT relation)
Using the original STUDENT table above, write SQL for and find the results of: (a) names of students with CGPA above 9.0; (b) the number of students and their average CGPA.
(a) SELECT Name FROM STUDENT WHERE CGPA > 9.0; gives **Priya** and **Sneha**.
(b) SELECT COUNT(*), AVG(CGPA) FROM STUDENT; gives **5** students and an average of (8.9 + 7.4 + 9.1 + 6.8 + 9.4)/5 = 41.6/5 = **8.32**.
:::

:::note Example 3 (relational operations)
Express "the names and branches of all students in semester 1 with CGPA below 8" with relational operations and in SQL.
TEMP ← SELECT from STUDENT where Sem = 1 and CGPA < 8; RESULT ← PROJECT Name, Branch from TEMP. Result: (Rahul, CSE), (Kiran, ME).
SQL: SELECT Name, Branch FROM STUDENT WHERE Sem = 1 AND CGPA < 8;
:::

## 4.7.5 Practice problems (with answers)

:::panel
1. In the STUDENT relation, which attribute is the best primary key? Answer: RollNo.
2. Write SQL to list all ECE students. Answer: SELECT * FROM STUDENT WHERE Branch = 'ECE';
3. Write SQL to change Kiran's branch to AE. Answer: UPDATE STUDENT SET Branch = 'AE' WHERE RollNo = 104;
4. Which relational operation chooses columns? Answer: PROJECT.
5. Low coupling or high coupling: which is preferred? Answer: low coupling (with high cohesion).
:::

# Quick Revision

:::panel
- Software engineering: principles for developing large, complex software; software is intangible, does not wear out but is constantly modified; quality hard to measure; CASE tools, IDEs, codes of ethics.
- Life cycle: development → use → modification. Development: requirements analysis (SRS), design, implementation, testing.
- Testing: glass-box (Pareto principle, basis path) and black-box (boundary value analysis, beta testing).
- Methodologies: waterfall (sequential), incremental, iterative (RUP), prototyping (evolutionary, throwaway), agile (XP, Scrum, pair programming), open source.
- Modularity: procedures or objects; minimise coupling (control, data; avoid global data), maximise cohesion (functional best); information hiding (encapsulation); reusable components.
- Tools: DFD (processes, data flows, sources/sinks, stores), ERD (entities, relationships, 1:1, 1:N, M:N), data dictionary, UML (use case, class, sequence diagrams), design patterns.
- Databases: integrated vs file-oriented (redundancy, inconsistency); schema (whole) vs subschema (user's part); layers: application → DBMS → data; data independence.
- Relational model: relation = table, tuple = row, attribute = column; primary and foreign keys; avoid redundancy by lossless decomposition (normalisation).
- Operations: SELECT (rows), PROJECT (columns), JOIN (combine). SQL: SELECT ... FROM ... WHERE; INSERT, UPDATE, DELETE; COUNT, AVG.
:::

# 4.8 Important Exam Questions

:::panel
1. What is software engineering? How does it differ from other engineering disciplines?
2. Explain the software life cycle and the phases of the traditional development phase.
3. Explain glass-box and black-box testing.
4. Explain the waterfall, incremental, iterative and prototyping models. Compare waterfall and agile methodologies.
5. Explain modularity, coupling, cohesion, information hiding and components.
6. Explain the tools of the trade: DFD, ERD, data dictionary and UML diagrams.
7. Explain the significance of database systems. Compare file-oriented and integrated database systems.
8. What are schemas and subschemas? Explain the layered approach to database implementation.
9. Explain the relational model with an example. What are the issues of relational design?
10. Explain the SELECT, PROJECT and JOIN operations. Write SQL queries to insert, access and update data.
:::

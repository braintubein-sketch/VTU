---
code: BCS403
subject: Database Management Systems
scheme: VTU 2022 Scheme
module: 1
title: Introduction to Databases and ER Modelling
syllabus: Introduction to databases: introduction, characteristics of the database approach, advantages of using the DBMS approach, history of database applications. Overview of database languages and architectures: data models, schemas and instances, three-schema architecture and data independence, database languages and interfaces, the database system environment. Conceptual data modelling using entities and relationships: entity types, entity sets and structural constraints, weak entity types, ER diagrams, specialization and generalization. (Texts: 1. Ramez Elmasri and Shamkant B. Navathe, Fundamentals of Database Systems, 7th edition; 2. Ramakrishnan and Gehrke, Database Management Systems, 3rd edition)
---

# 1.1 Introduction to Databases

Every day we use databases without seeing them: we book a bus ticket, withdraw money, or check a result.

- **Data** are known facts that can be recorded and that have a meaning, for example a name or a phone number.
- A **database** is a collection of **related** data. It represents some part of the real world (the **miniworld**), it is logically coherent, and it is built for a purpose and for a group of users.
- A **database management system (DBMS)** is a set of programs with which users create and maintain a database. Examples: Oracle, MySQL, PostgreSQL, SQL Server.
- **Database system** = database + DBMS software + application programs.

A DBMS helps with four tasks:

1. **Defining** the database: data types, structures and constraints. The definition is stored in the catalog as **meta-data** (data about data).
2. **Constructing** the database: storing the data on a medium controlled by the DBMS.
3. **Manipulating** it: queries, updates and reports.
4. **Sharing** it: many users and programs use it at the same time.

It also **protects** the database against failures and against users without permission, and **maintains** it for many years.

:::fig A simplified database system environment
type: draw
size: 460 212
poly 150 188 300 188 300 206 150 206 thin fill=grey
text 225 194.3 "Users and programmers" center size=7.4
arrow 225 188 225 177 navy
poly 60 7 390 7 390 171 60 171 thin fill=white
text 70 160.4 "Database system" left bold size=7.2
poly 110 137 340 137 340 157 110 157 thin fill=cream
text 225 144.3 "Application programs and queries" center size=7.4
arrow 225 137 225 123 navy
poly 80 55 370 55 370 123 80 123 thin fill=blue
text 86 112.4 "DBMS software" left bold size=7.2
poly 105 89 345 89 345 107 105 107 thin fill=white
text 225 95.5 "software to process queries and programs" center size=7
poly 105 62 345 62 345 80 105 80 thin fill=white
text 225 68.5 "software to access stored data" center size=7
arrow 225 89 225 80 navy
arrow 160 55 140 41 navy
arrow 290 55 310 41 navy
poly 72 12 208 12 208 40 72 40 thin fill=green
text 140 27.9 "stored database definition" center size=6.8
text 140 19.3 "(meta-data, catalog)" center size=6.8
poly 255 12 365 12 365 40 255 40 thin fill=green
text 310 23.6 "stored database" center size=6.8
:::

A **query** reads data. A **transaction** reads some data and writes some data.

## 1.1.1 The example used in these notes

All modules use one small **college database**. It has these five tables.

| DEPARTMENT: **DeptNo** | DName | Building | HodId |
|---|---|---|---|
| 10 | CSE | Block A | T1 |
| 20 | ECE | Block B | T4 |
| 30 | Civil | Block C | T6 |

| TEACHER: **TId** | TName | Salary | DeptNo | SeniorId |
|---|---|---|---|---|
| T1 | Anil | 90000 | 10 | NULL |
| T2 | Bhavya | 70000 | 10 | T1 |
| T3 | Charan | 60000 | 10 | T1 |
| T4 | Deepa | 85000 | 20 | T1 |
| T5 | Eshan | 55000 | 20 | T4 |
| T6 | Farah | 80000 | 30 | T1 |

| STUDENT: **USN** | SName | Sem | City | DeptNo |
|---|---|---|---|---|
| S1 | Ravi | 4 | Mysuru | 10 |
| S2 | Sana | 4 | Hubli | 10 |
| S3 | Tarun | 4 | Mysuru | 20 |
| S4 | Uma | 6 | Bengaluru | 20 |
| S5 | Vinay | 6 | Hubli | 30 |
| S6 | Waqar | 4 | Mysuru | 10 |

| COURSE: **CCode** | Title | Credits | DeptNo |
|---|---|---|---|
| C1 | Databases | 4 | 10 |
| C2 | Networks | 3 | 10 |
| C3 | Python | 3 | 10 |
| C4 | Signals | 4 | 20 |
| C5 | Surveying | 3 | 30 |

| ENROL: **USN** | **CCode** | Marks |
|---|---|---|
| S1 | C1 | 78 |
| S1 | C2 | 65 |
| S1 | C3 | 88 |
| S2 | C1 | 92 |
| S2 | C3 | 71 |
| S3 | C1 | 55 |
| S3 | C4 | 81 |
| S4 | C2 | 47 |
| S4 | C4 | 60 |
| S5 | C5 | 73 |

# 1.2 Characteristics of the Database Approach

In the old **file processing** approach every user group writes its own files and programs. The same data is stored many times, and a change in a file means changes in many programs. In the database approach there is **one** store of data, defined once and used by all.

| Characteristic | Meaning |
|---|---|
| **Self-describing nature** | The system holds the data and also its complete definition (**meta-data**) in the **catalog**. The same DBMS software can therefore work with any database |
| **Insulation between programs and data** | The structure of the data is stored in the catalog and not in the programs (**program–data independence**). Users see a conceptual picture without storage details (**data abstraction**) |
| **Support of multiple views** | Each user group sees a part of the database, or data derived from it, called a **view** |
| **Sharing and multiuser transactions** | Many users work at the same time. **Concurrency control** makes sure that two clerks do not sell the same seat. Transactions have **isolation** and **atomicity** |

| Point | File processing | Database approach |
|---|---|---|
| Definition of data | Inside each program | Once, in the catalog |
| Redundancy | High | Controlled |
| Change of structure | Programs must be changed | Programs mostly stay the same |
| Sharing at the same time | Difficult | Built in |
| Security and recovery | Written by the programmer | Given by the DBMS |

# 1.3 Actors on the Scene and Workers behind the Scene

**Actors on the scene** use the database in their daily work:

- **Database administrator (DBA):** gives access rights, watches the use, and is responsible for security and response time.
- **Database designers:** identify the data to be stored and choose the structures.
- **End users** are of four types. *Casual* users ask a different query each time. *Naive (parametric)* users use ready-made transactions, for example bank tellers and booking clerks. *Sophisticated* users such as engineers and analysts use all the facilities. *Standalone* users keep a personal database.
- **System analysts and application programmers:** find the requirements and write the ready-made transactions.

**Workers behind the scene:** DBMS designers and implementers, tool developers, and operators and maintenance staff.

# 1.4 Advantages of Using the DBMS Approach

1. **Controlling redundancy:** each fact is stored once. This saves effort and space and avoids **inconsistency**. Sometimes a little *controlled redundancy* is kept to make queries faster.
2. **Restricting unauthorized access:** accounts, passwords and privileges.
3. **Persistent storage for program objects**, for example in object-oriented systems.
4. **Efficient query processing:** indexes, buffering, and query optimization.
5. **Backup and recovery:** after a crash the database is brought back to a correct state.
6. **Multiple user interfaces:** query languages, forms, menus, mobile apps.
7. **Representing complex relationships** among data.
8. **Enforcing integrity constraints:** data types, unique keys, references, business rules.
9. **Inferencing and actions** using rules and **triggers**.
10. **Other benefits:** standards, shorter development time, flexibility, up-to-date information for all users, and economies of scale.

**When not to use a DBMS:** if the application is simple and will not change, if there are strict real-time needs, in embedded systems with little memory, or when only one user needs the data. The DBMS has a high initial cost and some overhead.

:::note Example 1 (Redundancy and inconsistency)
**Question.** The exam section and the library each keep a file with the name and the phone number of every student. Sana changes her phone number. What can go wrong, and how does a DBMS help?

**Solution.** The change must be made in two files. If the library is not told, the two files show different numbers: the data is **inconsistent**. Work and space are also doubled. In a database the phone number is stored **once** in STUDENT. The library gets a *view* with the name and the phone number, so it always sees the new value.
:::

# 1.5 A Brief History of Database Applications

| Period | Development |
|---|---|
| 1960s and 1970s | **Hierarchical and network** systems (IMS, IDMS). Programs had to follow the physical links, so new queries were hard |
| 1970s and 1980s | **Relational** systems: E. F. Codd's model (1970). Data as tables, with a high-level query language (SQL) |
| 1980s and 1990s | **Object-oriented** databases for complex objects; object-relational features |
| 1990s | **Web and e-commerce**: pages made from databases; XML for data exchange |
| After 2000 | New applications: images, video, data mining, spatial data, time series; then **big data and NOSQL** systems |

# 1.6 Data Models, Schemas and Instances

A **data model** is a set of concepts that describe the structure of a database: data types, relationships and constraints. It also has a set of basic operations.

| Category | Describes | Examples |
|---|---|---|
| **High-level (conceptual)** | Data as users see it: entities, attributes, relationships | ER model |
| **Representational (implementation)** | Easy for users, but close to the way data is stored | Relational, network, hierarchical |
| **Low-level (physical)** | Storage details: record formats, order, access paths (indexes) | File structures, B⁺-trees |

- The **schema** is the description of the database. It is fixed during design and changes rarely (**schema evolution**). It is also called the **intension**.
- The **database state (instance)** is the data at a particular moment. It changes with every update. It is also called the **extension**.
- When the database is defined, its state is **empty**. After the first loading it is in the **initial state**. A **valid state** satisfies all the constraints of the schema.

*Example:* `STUDENT(USN, SName, Sem, City, DeptNo)` is the schema. The six rows of the table are its present state.

# 1.7 Three-Schema Architecture and Data Independence

The aim of the **three-schema architecture** is to separate the user applications from the physical database.

:::fig The three-schema architecture
type: draw
size: 460 212.4
text 200 200.4 "end users" center italic size=6.8
arrow 200 197 200 185 navy
text 300 200.4 "end users" center italic size=6.8
arrow 300 197 300 185 navy
poly 159 162 241 162 241 184 159 184 thin fill=blue
text 200 170.5 "External view 1" center size=7
poly 259 162 341 162 341 184 259 184 thin fill=blue
text 300 170.5 "External view n" center size=7
text 250 170.4 "…" center size=9
text 30 170.4 "External level" left bold size=7.6
line 200 162 200 145 navy
line 300 162 300 145 navy
line 200 145 300 145 navy
arrow 250 145 250 120 navy
text 260 130.4 "external/conceptual mapping" left italic size=6.6
text 30 106.4 "Conceptual level" left bold size=7.6
poly 185 98 315 98 315 120 185 120 thin fill=cream
text 250 106.3 "Conceptual schema" center size=7.4
arrow 250 98 250 68 navy
text 260 80.4 "conceptual/internal mapping" left italic size=6.6
text 30 54.4 "Internal level" left bold size=7.6
poly 185 46 315 46 315 68 185 68 thin fill=pink
text 250 54.3 "Internal schema" center size=7.4
arrow 250 46 250 28 navy
poly 195 7 305 7 305 27 195 27 thin fill=green
text 250 14.5 "stored database" center size=7
:::

1. **Internal level:** the **internal schema** describes the physical storage and the access paths. It uses a physical data model.
2. **Conceptual level:** the **conceptual schema** describes the structure of the whole database for all users: entities, data types, relationships, operations and constraints. It hides the storage details.
3. **External (view) level:** several **external schemas** or user views. Each one describes the part that one user group needs and hides the rest.

The real data exists only at the internal level. A request on a view is changed by the DBMS into a request on the conceptual schema and then on the internal schema. The results are changed back in the other direction. These changes are called **mappings**.

**Data independence** is the capacity to change the schema at one level without changing the schema at the next higher level.

| Type | Meaning | Example |
|---|---|---|
| **Logical data independence** | The conceptual schema can change without changing the external schemas or the programs | A column Email is added to STUDENT; the old views still work |
| **Physical data independence** | The internal schema can change without changing the conceptual schema | A new index is made on City; the same query still works, but faster |

Logical data independence is harder to get, because programs depend strongly on the logical structure. Only the mapping is changed when a schema changes.

# 1.8 Database Languages and Interfaces

| Language | Use |
|---|---|
| **DDL** (data definition language) | Defines the conceptual schema (and often the others) |
| **SDL** (storage definition language) | Defines the internal schema; today mostly done by DBA commands |
| **VDL** (view definition language) | Defines user views and their mapping |
| **DML** (data manipulation language) | Retrieval, insertion, deletion, modification |

**SQL** is one language that does the work of DDL, VDL and DML together.

**Two types of DML**

- **High-level (nonprocedural, declarative):** says *what* data is wanted; works on a set of records at a time. Example: SQL.
- **Low-level (procedural):** gets one record at a time, and must be put in a host language with loops.

If DML commands are written inside a general language such as Java or C, that language is the **host language** and the DML is the **data sublanguage**.

**Interfaces of a DBMS:** menu-based interfaces for the web; apps for mobile devices; forms; graphical interfaces; natural language; keyword search; speech input and output; interfaces for parametric users (a few keys); interfaces for the DBA.

# 1.9 The Database System Environment

:::fig Component modules of a DBMS and their interactions
type: draw
size: 460 264
poly 23 240 93 240 93 258 23 258 thin fill=grey
text 58 246.6 "DBA staff" center size=6.8
poly 125 240 195 240 195 258 125 258 thin fill=grey
text 160 246.6 "Casual users" center size=6.8
poly 226 240 326 240 326 258 226 258 thin fill=grey
text 276 246.6 "Application programmers" center size=6.8
poly 353 240 435 240 435 258 353 258 thin fill=grey
text 394 246.6 "Parametric users" center size=6.8
poly 20 205 96 205 96 225 20 225 thin fill=white
text 58 217.1 "DDL statements," center size=6
text 58 208.5 "privileged commands" center size=6
poly 125 205 195 205 195 225 125 225 thin fill=white
text 160 212.7 "Interactive query" center size=6.4
poly 234 205 318 205 318 225 234 225 thin fill=white
text 276 212.7 "Application programs" center size=6.4
poly 352 205 436 205 436 225 352 225 thin fill=white
text 394 212.7 "Compiled transactions" center size=6.4
arrow 58 240 58 225 navy
arrow 160 240 160 225 navy
arrow 276 240 276 225 navy
arrow 394 240 394 225 navy
poly 15 167 61 167 61 187 15 187 thin fill=blue
text 38 179 "DDL" center size=6.4
text 38 170.4 "compiler" center size=6.4
poly 125 168 195 168 195 186 125 186 thin fill=blue
text 160 174.6 "Query compiler" center size=6.6
poly 125 136 195 136 195 154 125 154 thin fill=blue
text 160 142.6 "Query optimizer" center size=6.6
poly 231 168 293 168 293 186 231 186 thin fill=blue
text 262 174.6 "Precompiler" center size=6.6
poly 231 136 293 136 293 154 231 154 thin fill=blue
text 262 142.6 "DML compiler" center size=6.6
poly 316 167 380 167 380 187 316 187 thin fill=blue
text 348 179.1 "Host language" center size=6.2
text 348 170.5 "compiler" center size=6.2
arrow 42 205 42 187 navy
arrow 160 205 160 186 navy
arrow 160 168 160 154 navy
arrow 268 205 268 186 navy
arrow 293 177 316 177 navy
arrow 262 168 262 154 navy
line 348 187 348 193 navy
line 348 193 372 193 navy
arrow 372 193 372 205 navy
line 293 145 410 145 navy
arrow 410 145 410 205 navy
line 84 205 84 99 navy
arrow 84 99 148 99 navy
arrow 160 136 160 108 navy
poly 148 90 302 90 302 108 148 108 thin fill=cream
text 225 96.5 "Runtime database processor" center size=7
line 428 205 428 99 navy
arrow 428 99 302 99 navy
poly 6 54 66 54 66 80 6 80 thin fill=green
text 36 69.1 "System catalog" center size=6.2
text 36 60.5 "(data dictionary)" center size=6.2
arrow 30 167 30 80 navy
line 66 61 170 61 hidden
poly 170 52 280 52 280 70 170 70 thin fill=cream
text 225 58.5 "Stored data manager" center size=7
arrow 225 90 225 70 navy
poly 322 48 426 48 426 74 322 74 thin fill=pink
text 374 63 "Concurrency control," center size=6.4
text 374 54.4 "backup, recovery" center size=6.4
arrow 374 74 290 90 navy
arrow 225 52 225 32 navy
poly 130 7 320 7 320 31 130 31 thin fill=green
text 225 16.4 "Stored database" center size=7.2
:::

- **DDL compiler:** processes the schema definitions and stores them in the **catalog**.
- **Query compiler:** checks the syntax and the names of interactive queries. The **query optimizer** rearranges the operations, removes redundant work and chooses the indexes.
- **Precompiler:** takes the DML commands out of an application program and sends them to the **DML compiler**. The rest goes to the host language compiler. The two object codes are linked and form a **compiled transaction**.
- **Runtime database processor:** executes the privileged commands, the query plans and the compiled transactions.
- **Stored data manager:** controls the access to the disk. **Concurrency control, backup and recovery** are connected with the runtime processor.

**Database system utilities:** *loading* of existing files, *backup*, *storage reorganization* for better performance, and *performance monitoring*.

**Tools:** CASE tools, a data dictionary, application development environments, and communication software.

# 1.10 Architectures and Classification of DBMSs

- **Centralized:** the DBMS, the programs and the user interface all run on one machine.
- **Two-tier client/server:** the client has the user interface and the application programs. The server has the query and transaction functions. They are connected by a standard such as **ODBC** or **JDBC**.
- **Three-tier:** an **application server** (web server) stands between the client and the database server. It holds the business rules and checks the client, so the security is better.

:::fig Three-tier architecture of a web application
type: flow
Client | user interface; browser or app | blue
Application server | business rules; web pages | cream
Database server | DBMS; data | green
:::

**Classification of DBMSs**

| By | Types |
|---|---|
| Data model | Relational, object, object-relational, NOSQL (document, key-value, column, graph), XML |
| Number of users | Single-user, multiuser |
| Number of sites | Centralized, distributed (homogeneous or heterogeneous) |
| Cost | Open source, commercial |
| Purpose | General purpose, special purpose (for example airline reservation) |

# 1.11 Conceptual Modelling with the ER Model

The **entity–relationship (ER) model** is used in the conceptual design. The main phases of database design are:

:::fig Main phases of database design
type: steps
cols: 5
Requirements | collect needs of the users | grey
Conceptual | ER schema; no DBMS details | blue
Logical | map to tables | cream
Physical | files, indexes | pink
Application | programs, transactions | green
:::

## 1.11.1 Entities and attributes

- An **entity** is a thing in the real world with an independent existence: a person, a book, a course.
- An **attribute** is a property that describes it: the name, the price.

:::fig Types of attributes of the entity type STUDENT
type: draw
size: 460 147.4
poly 187 58 263 58 263 78 187 78 thin fill=blue
text 225 65.3 "STUDENT" center size=7.4
poly 148.0 104 147.9 104.9 147.6 105.9 147.1 106.8 146.4 107.7 145.6 108.5 144.6 109.3 143.4 110 142.0 110.7 140.6 111.3 139.0 111.8 137.3 112.2 135.6 112.6 133.7 112.8 131.9 113 130.0 113 128.1 113 126.3 112.8 124.4 112.6 122.7 112.2 121.0 111.8 119.4 111.3 118.0 110.7 116.6 110 115.4 109.3 114.4 108.5 113.6 107.7 112.9 106.8 112.4 105.9 112.1 104.9 112.0 104 112.1 103.1 112.4 102.1 112.9 101.2 113.6 100.3 114.4 99.5 115.4 98.7 116.6 98 118.0 97.3 119.4 96.7 121.0 96.2 122.7 95.8 124.4 95.4 126.3 95.2 128.1 95 130.0 95 131.9 95 133.7 95.2 135.6 95.4 137.3 95.8 139.0 96.2 140.6 96.7 142.0 97.3 143.4 98 144.6 98.7 145.6 99.5 146.4 100.3 147.1 101.2 147.6 102.1 147.9 103.1 thin fill=white
text 130 101.4 "USN" center size=6.6
line 124.3 99 135.7 99 thin
line 144 98 190 78 thin
poly 208.0 122 207.9 122.9 207.6 123.9 207.1 124.8 206.4 125.7 205.6 126.5 204.6 127.3 203.4 128 202.0 128.7 200.6 129.3 199.0 129.8 197.3 130.2 195.6 130.6 193.7 130.8 191.9 131 190.0 131 188.1 131 186.3 130.8 184.4 130.6 182.7 130.2 181.0 129.8 179.4 129.3 178.0 128.7 176.6 128 175.4 127.3 174.4 126.5 173.6 125.7 172.9 124.8 172.4 123.9 172.1 122.9 172.0 122 172.1 121.1 172.4 120.1 172.9 119.2 173.6 118.3 174.4 117.5 175.4 116.7 176.6 116 178.0 115.3 179.4 114.7 181.0 114.2 182.7 113.8 184.4 113.4 186.3 113.2 188.1 113 190.0 113 191.9 113 193.7 113.2 195.6 113.4 197.3 113.8 199.0 114.2 200.6 114.7 202.0 115.3 203.4 116 204.6 116.7 205.6 117.5 206.4 118.3 207.1 119.2 207.6 120.1 207.9 121.1 thin fill=white
text 190 119.4 "Sem" center size=6.6
line 194 113 214 78 thin
pline 286.0 122 285.9 122.9 285.6 123.9 285.1 124.8 284.4 125.7 283.6 126.5 282.6 127.3 281.4 128 280.0 128.7 278.6 129.3 277.0 129.8 275.3 130.2 273.6 130.6 271.7 130.8 269.9 131 268.0 131 266.1 131 264.3 130.8 262.4 130.6 260.7 130.2 259.0 129.8 257.4 129.3 256.0 128.7 254.6 128 253.4 127.3 252.4 126.5 251.6 125.7 250.9 124.8 250.4 123.9 250.1 122.9 250.0 122 250.1 121.1 250.4 120.1 250.9 119.2 251.6 118.3 252.4 117.5 253.4 116.7 254.6 116 256.0 115.3 257.4 114.7 259.0 114.2 260.7 113.8 262.4 113.4 264.3 113.2 266.1 113 268.0 113 269.9 113 271.7 113.2 273.6 113.4 275.3 113.8 277.0 114.2 278.6 114.7 280.0 115.3 281.4 116 282.6 116.7 283.6 117.5 284.4 118.3 285.1 119.2 285.6 120.1 285.9 121.1 286.0 122 hidden
text 268 119.4 "Age" center size=6.6
line 262 113 238 78 thin
poly 362.9 104 362.8 105.2 362.4 106.4 361.9 107.5 361.1 108.6 360.1 109.7 358.9 110.7 357.5 111.6 356.0 112.5 354.3 113.2 352.4 113.9 350.5 114.4 348.5 114.8 346.3 115.2 344.2 115.3 342.0 115.4 339.8 115.3 337.7 115.2 335.5 114.8 333.5 114.4 331.6 113.9 329.7 113.2 328.0 112.5 326.5 111.6 325.1 110.7 323.9 109.7 322.9 108.6 322.1 107.5 321.6 106.4 321.2 105.2 321.1 104 321.2 102.8 321.6 101.6 322.1 100.5 322.9 99.4 323.9 98.3 325.1 97.3 326.5 96.4 328.0 95.5 329.7 94.8 331.6 94.1 333.5 93.6 335.5 93.2 337.7 92.8 339.8 92.7 342.0 92.6 344.2 92.7 346.3 92.8 348.5 93.2 350.5 93.6 352.4 94.1 354.3 94.8 356.0 95.5 357.5 96.4 358.9 97.3 360.1 98.3 361.1 99.4 361.9 100.5 362.4 101.6 362.8 102.8 thin fill=white
poly 360.5 104 360.4 104.9 360.1 105.9 359.6 106.8 358.9 107.7 358.0 108.5 357.0 109.3 355.7 110 354.4 110.7 352.9 111.3 351.2 111.8 349.5 112.2 347.7 112.6 345.8 112.8 343.9 113 342.0 113 340.1 113 338.2 112.8 336.3 112.6 334.5 112.2 332.8 111.8 331.1 111.3 329.6 110.7 328.3 110 327.0 109.3 326.0 108.5 325.1 107.7 324.4 106.8 323.9 105.9 323.6 104.9 323.5 104 323.6 103.1 323.9 102.1 324.4 101.2 325.1 100.3 326.0 99.5 327.0 98.7 328.3 98 329.6 97.3 331.1 96.7 332.8 96.2 334.5 95.8 336.3 95.4 338.2 95.2 340.1 95 342.0 95 343.9 95 345.8 95.2 347.7 95.4 349.5 95.8 351.2 96.2 352.9 96.7 354.4 97.3 355.7 98 357.0 98.7 358.0 99.5 358.9 100.3 359.6 101.2 360.1 102.1 360.4 103.1 thin fill=white
text 342 101.4 "Phones" center size=6.6
line 322 98 262 76 thin
poly 113.0 56 112.9 56.9 112.6 57.9 112.1 58.8 111.4 59.7 110.6 60.5 109.6 61.3 108.4 62 107.0 62.7 105.6 63.3 104.0 63.8 102.3 64.2 100.6 64.6 98.7 64.8 96.9 65 95.0 65 93.1 65 91.3 64.8 89.4 64.6 87.7 64.2 86.0 63.8 84.4 63.3 83.0 62.7 81.6 62 80.4 61.3 79.4 60.5 78.6 59.7 77.9 58.8 77.4 57.9 77.1 56.9 77.0 56 77.1 55.1 77.4 54.1 77.9 53.2 78.6 52.3 79.4 51.5 80.4 50.7 81.6 50 83.0 49.3 84.4 48.7 86.0 48.2 87.7 47.8 89.4 47.4 91.3 47.2 93.1 47 95.0 47 96.9 47 98.7 47.2 100.6 47.4 102.3 47.8 104.0 48.2 105.6 48.7 107.0 49.3 108.4 50 109.6 50.7 110.6 51.5 111.4 52.3 112.1 53.2 112.6 54.1 112.9 55.1 thin fill=white
text 95 53.4 "Name" center size=6.6
line 115 58 187 66 thin
poly 365.4 56 365.3 56.9 365.0 57.9 364.4 58.8 363.6 59.7 362.7 60.5 361.5 61.3 360.2 62 358.6 62.7 357.0 63.3 355.2 63.8 353.3 64.2 351.3 64.6 349.2 64.8 347.1 65 345.0 65 342.9 65 340.8 64.8 338.7 64.6 336.7 64.2 334.8 63.8 333.0 63.3 331.4 62.7 329.8 62 328.5 61.3 327.3 60.5 326.4 59.7 325.6 58.8 325.0 57.9 324.7 56.9 324.6 56 324.7 55.1 325.0 54.1 325.6 53.2 326.4 52.3 327.3 51.5 328.5 50.7 329.8 50 331.4 49.3 333.0 48.7 334.8 48.2 336.7 47.8 338.7 47.4 340.8 47.2 342.9 47 345.0 47 347.1 47 349.2 47.2 351.3 47.4 353.3 47.8 355.2 48.2 357.0 48.7 358.6 49.3 360.2 50 361.5 50.7 362.7 51.5 363.6 52.3 364.4 53.2 365.0 54.1 365.3 55.1 thin fill=white
text 345 53.4 "Address" center size=6.6
line 317 58 263 66 thin
line 345 47 290 25 thin
line 345 47 345 25 thin
line 345 47 400 25 thin
poly 308.5 16 308.4 16.9 308.1 17.9 307.6 18.8 306.9 19.7 306.0 20.5 305.0 21.3 303.7 22 302.4 22.7 300.9 23.3 299.2 23.8 297.5 24.2 295.7 24.6 293.8 24.8 291.9 25 290.0 25 288.1 25 286.2 24.8 284.3 24.6 282.5 24.2 280.8 23.8 279.1 23.3 277.6 22.7 276.3 22 275.0 21.3 274.0 20.5 273.1 19.7 272.4 18.8 271.9 17.9 271.6 16.9 271.5 16 271.6 15.1 271.9 14.1 272.4 13.2 273.1 12.3 274.0 11.5 275.0 10.7 276.3 10 277.6 9.3 279.1 8.7 280.8 8.2 282.5 7.8 284.3 7.4 286.2 7.2 288.1 7 290.0 7 291.9 7 293.8 7.2 295.7 7.4 297.5 7.8 299.2 8.2 300.9 8.7 302.4 9.3 303.7 10 305.0 10.7 306.0 11.5 306.9 12.3 307.6 13.2 308.1 14.1 308.4 15.1 thin fill=white
text 290 13.4 "Street" center size=6.6
poly 363.0 16 362.9 16.9 362.6 17.9 362.1 18.8 361.4 19.7 360.6 20.5 359.6 21.3 358.4 22 357.0 22.7 355.6 23.3 354.0 23.8 352.3 24.2 350.6 24.6 348.7 24.8 346.9 25 345.0 25 343.1 25 341.3 24.8 339.4 24.6 337.7 24.2 336.0 23.8 334.4 23.3 333.0 22.7 331.6 22 330.4 21.3 329.4 20.5 328.6 19.7 327.9 18.8 327.4 17.9 327.1 16.9 327.0 16 327.1 15.1 327.4 14.1 327.9 13.2 328.6 12.3 329.4 11.5 330.4 10.7 331.6 10 333.0 9.3 334.4 8.7 336.0 8.2 337.7 7.8 339.4 7.4 341.3 7.2 343.1 7 345.0 7 346.9 7 348.7 7.2 350.6 7.4 352.3 7.8 354.0 8.2 355.6 8.7 357.0 9.3 358.4 10 359.6 10.7 360.6 11.5 361.4 12.3 362.1 13.2 362.6 14.1 362.9 15.1 thin fill=white
text 345 13.4 "City" center size=6.6
poly 418.0 16 417.9 16.9 417.6 17.9 417.1 18.8 416.4 19.7 415.6 20.5 414.6 21.3 413.4 22 412.0 22.7 410.6 23.3 409.0 23.8 407.3 24.2 405.6 24.6 403.7 24.8 401.9 25 400.0 25 398.1 25 396.3 24.8 394.4 24.6 392.7 24.2 391.0 23.8 389.4 23.3 388.0 22.7 386.6 22 385.4 21.3 384.4 20.5 383.6 19.7 382.9 18.8 382.4 17.9 382.1 16.9 382.0 16 382.1 15.1 382.4 14.1 382.9 13.2 383.6 12.3 384.4 11.5 385.4 10.7 386.6 10 388.0 9.3 389.4 8.7 391.0 8.2 392.7 7.8 394.4 7.4 396.3 7.2 398.1 7 400.0 7 401.9 7 403.7 7.2 405.6 7.4 407.3 7.8 409.0 8.2 410.6 8.7 412.0 9.3 413.4 10 414.6 10.7 415.6 11.5 416.4 12.3 417.1 13.2 417.6 14.1 417.9 15.1 thin fill=white
text 400 13.4 "Pin" center size=6.6
text 84 119.4 "key attribute" center italic size=6.4
text 285 135.4 "derived" center italic size=6.4
text 394 117.4 "multivalued" center italic size=6.4
text 398 55.4 "composite" center italic size=6.4
text 95 35.4 "simple" center italic size=6.4
:::

| Type of attribute | Meaning | Example |
|---|---|---|
| **Simple (atomic)** | Cannot be divided | Sem |
| **Composite** | Made of smaller parts | Address = (Street, City, Pin) |
| **Single-valued** | One value for an entity | Date of birth |
| **Multivalued** | A set of values | Phone numbers |
| **Stored** | Kept in the database | Date of birth |
| **Derived** | Calculated from others | Age, from the date of birth |
| **Complex** | Composite and multivalued together | Several addresses, each with phones |

**NULL value:** used when the value is *not applicable* (the flat number of a house) or *unknown* (it exists but is missing, or it is not known whether it exists).

- **Entity type:** a set of entities that have the same attributes, for example STUDENT. It is the schema (intension).
- **Entity set:** the collection of all entities of that type at a given time (extension).
- **Key attribute:** its value is different for every entity, for example USN. It is **underlined** in the diagram. A key may be composite. An entity type may have more than one key, or none (weak entity type).
- **Value set (domain):** the set of values that an attribute may have, for example Sem from 1 to 8.

## 1.11.2 Relationships

A **relationship type** R among entity types is a set of associations among their entities. Each **relationship instance** joins one entity from each participating type. For example, STUDIES_IN joins a student and a department.

- **Degree:** the number of participating entity types. **Binary** has two, **ternary** has three. Example of a ternary one: a SUPPLIER supplies a PART to a PROJECT.
- **Role name:** the part that an entity plays. It is needed in a **recursive relationship**, in which one entity type participates twice. In MENTORS, a teacher is once the *senior* and once the *junior*.
- **Attributes of relationships:** Marks belongs to ENROLS, because it depends on the student *and* the course.

## 1.11.3 Structural constraints

**1. Cardinality ratio:** the maximum number of relationship instances in which an entity can participate.

:::fig Cardinality ratios of binary relationships
type: draw
size: 460 134
poly 45.0 75.6 44.9 80 44.6 84.3 44.1 88.6 43.4 92.7 42.5 96.6 41.4 100.3 40.1 103.7 38.7 106.8 37.2 109.6 35.5 112 33.7 114 31.9 115.5 30.0 116.7 28.0 117.4 26.0 117.6 24.0 117.4 22.0 116.7 20.1 115.5 18.3 114 16.5 112 14.8 109.6 13.3 106.8 11.9 103.7 10.6 100.3 9.5 96.6 8.6 92.7 7.9 88.6 7.4 84.3 7.1 80 7.0 75.6 7.1 71.2 7.4 66.9 7.9 62.6 8.6 58.5 9.5 54.6 10.6 50.9 11.9 47.5 13.3 44.4 14.8 41.6 16.5 39.2 18.3 37.2 20.1 35.7 22.0 34.5 24.0 33.8 26.0 33.6 28.0 33.8 30.0 34.5 31.9 35.7 33.7 37.2 35.5 39.2 37.2 41.6 38.7 44.4 40.1 47.5 41.4 50.9 42.5 54.6 43.4 58.5 44.1 62.6 44.6 66.9 44.9 71.2 thin fill=blue
poly 135.0 75.6 134.9 80 134.6 84.3 134.1 88.6 133.4 92.7 132.5 96.6 131.4 100.3 130.1 103.7 128.7 106.8 127.2 109.6 125.5 112 123.7 114 121.9 115.5 120.0 116.7 118.0 117.4 116.0 117.6 114.0 117.4 112.0 116.7 110.1 115.5 108.3 114 106.5 112 104.8 109.6 103.3 106.8 101.9 103.7 100.6 100.3 99.5 96.6 98.6 92.7 97.9 88.6 97.4 84.3 97.1 80 97.0 75.6 97.1 71.2 97.4 66.9 97.9 62.6 98.6 58.5 99.5 54.6 100.6 50.9 101.9 47.5 103.3 44.4 104.8 41.6 106.5 39.2 108.3 37.2 110.1 35.7 112.0 34.5 114.0 33.8 116.0 33.6 118.0 33.8 120.0 34.5 121.9 35.7 123.7 37.2 125.5 39.2 127.2 41.6 128.7 44.4 130.1 47.5 131.4 50.9 132.5 54.6 133.4 58.5 134.1 62.6 134.6 66.9 134.9 71.2 thin fill=green
text 26 100 "T1" center size=6.6
text 26 82 "T4" center size=6.6
text 26 64 "T5" center size=6.6
text 26 46 "T6" center size=6.6
text 116 91 "10" center size=6.6
text 116 73 "20" center size=6.6
text 116 55 "30" center size=6.6
line 34 102.6 107 93.6 thin
line 34 84.6 107 75.6 thin
line 34 48.6 107 57.6 thin
text 26 122 "TEACHER" center bold size=6.6
text 116 122 "DEPARTMENT" center bold size=6.6
text 71 19 "1:1" center bold size=7.6
text 71 7 "HEADS" center italic size=6.6
poly 199.0 75.6 198.9 80 198.6 84.3 198.1 88.6 197.4 92.7 196.5 96.6 195.4 100.3 194.1 103.7 192.7 106.8 191.2 109.6 189.5 112 187.7 114 185.9 115.5 184.0 116.7 182.0 117.4 180.0 117.6 178.0 117.4 176.0 116.7 174.1 115.5 172.3 114 170.5 112 168.8 109.6 167.3 106.8 165.9 103.7 164.6 100.3 163.5 96.6 162.6 92.7 161.9 88.6 161.4 84.3 161.1 80 161.0 75.6 161.1 71.2 161.4 66.9 161.9 62.6 162.6 58.5 163.5 54.6 164.6 50.9 165.9 47.5 167.3 44.4 168.8 41.6 170.5 39.2 172.3 37.2 174.1 35.7 176.0 34.5 178.0 33.8 180.0 33.6 182.0 33.8 184.0 34.5 185.9 35.7 187.7 37.2 189.5 39.2 191.2 41.6 192.7 44.4 194.1 47.5 195.4 50.9 196.5 54.6 197.4 58.5 198.1 62.6 198.6 66.9 198.9 71.2 thin fill=blue
poly 289.0 75.6 288.9 80 288.6 84.3 288.1 88.6 287.4 92.7 286.5 96.6 285.4 100.3 284.1 103.7 282.7 106.8 281.2 109.6 279.5 112 277.7 114 275.9 115.5 274.0 116.7 272.0 117.4 270.0 117.6 268.0 117.4 266.0 116.7 264.1 115.5 262.3 114 260.5 112 258.8 109.6 257.3 106.8 255.9 103.7 254.6 100.3 253.5 96.6 252.6 92.7 251.9 88.6 251.4 84.3 251.1 80 251.0 75.6 251.1 71.2 251.4 66.9 251.9 62.6 252.6 58.5 253.5 54.6 254.6 50.9 255.9 47.5 257.3 44.4 258.8 41.6 260.5 39.2 262.3 37.2 264.1 35.7 266.0 34.5 268.0 33.8 270.0 33.6 272.0 33.8 274.0 34.5 275.9 35.7 277.7 37.2 279.5 39.2 281.2 41.6 282.7 44.4 284.1 47.5 285.4 50.9 286.5 54.6 287.4 58.5 288.1 62.6 288.6 66.9 288.9 71.2 thin fill=green
text 180 82 "10" center size=6.6
text 180 64 "20" center size=6.6
text 270 91 "C1" center size=6.6
text 270 73 "C2" center size=6.6
text 270 55 "C4" center size=6.6
line 188 84.6 261 93.6 thin
line 188 84.6 261 75.6 thin
line 188 66.6 261 57.6 thin
text 180 122 "DEPARTMENT" center bold size=6.6
text 270 122 "COURSE" center bold size=6.6
text 225 19 "1:N" center bold size=7.6
text 225 7 "OFFERS" center italic size=6.6
poly 353.0 75.6 352.9 80 352.6 84.3 352.1 88.6 351.4 92.7 350.5 96.6 349.4 100.3 348.1 103.7 346.7 106.8 345.2 109.6 343.5 112 341.7 114 339.9 115.5 338.0 116.7 336.0 117.4 334.0 117.6 332.0 117.4 330.0 116.7 328.1 115.5 326.3 114 324.5 112 322.8 109.6 321.3 106.8 319.9 103.7 318.6 100.3 317.5 96.6 316.6 92.7 315.9 88.6 315.4 84.3 315.1 80 315.0 75.6 315.1 71.2 315.4 66.9 315.9 62.6 316.6 58.5 317.5 54.6 318.6 50.9 319.9 47.5 321.3 44.4 322.8 41.6 324.5 39.2 326.3 37.2 328.1 35.7 330.0 34.5 332.0 33.8 334.0 33.6 336.0 33.8 338.0 34.5 339.9 35.7 341.7 37.2 343.5 39.2 345.2 41.6 346.7 44.4 348.1 47.5 349.4 50.9 350.5 54.6 351.4 58.5 352.1 62.6 352.6 66.9 352.9 71.2 thin fill=blue
poly 443.0 75.6 442.9 80 442.6 84.3 442.1 88.6 441.4 92.7 440.5 96.6 439.4 100.3 438.1 103.7 436.7 106.8 435.2 109.6 433.5 112 431.7 114 429.9 115.5 428.0 116.7 426.0 117.4 424.0 117.6 422.0 117.4 420.0 116.7 418.1 115.5 416.3 114 414.5 112 412.8 109.6 411.3 106.8 409.9 103.7 408.6 100.3 407.5 96.6 406.6 92.7 405.9 88.6 405.4 84.3 405.1 80 405.0 75.6 405.1 71.2 405.4 66.9 405.9 62.6 406.6 58.5 407.5 54.6 408.6 50.9 409.9 47.5 411.3 44.4 412.8 41.6 414.5 39.2 416.3 37.2 418.1 35.7 420.0 34.5 422.0 33.8 424.0 33.6 426.0 33.8 428.0 34.5 429.9 35.7 431.7 37.2 433.5 39.2 435.2 41.6 436.7 44.4 438.1 47.5 439.4 50.9 440.5 54.6 441.4 58.5 442.1 62.6 442.6 66.9 442.9 71.2 thin fill=green
text 334 91 "S1" center size=6.6
text 334 73 "S2" center size=6.6
text 334 55 "S3" center size=6.6
text 424 100 "C1" center size=6.6
text 424 82 "C2" center size=6.6
text 424 64 "C3" center size=6.6
text 424 46 "C4" center size=6.6
line 342 93.6 415 102.6 thin
line 342 93.6 415 84.6 thin
line 342 93.6 415 66.6 thin
line 342 75.6 415 102.6 thin
line 342 75.6 415 66.6 thin
line 342 57.6 415 102.6 thin
line 342 57.6 415 48.6 thin
text 334 122 "STUDENT" center bold size=6.6
text 424 122 "COURSE" center bold size=6.6
text 379 19 "M:N" center bold size=7.6
text 379 7 "ENROLS" center italic size=6.6
:::

**2. Participation constraint:** the minimum number.

- **Total participation (existence dependency):** every entity must take part, for example every student studies in a department. It is drawn as a **double line**.
- **Partial participation:** only some entities take part, for example only some teachers head a department. It is drawn as a single line.

Both together are the **structural constraints**. They can also be written as a pair **(min, max)** on each side: an entity takes part in at least *min* and at most *max* instances. Here min = 0 means partial, and min ≥ 1 means total participation.

:::note Example 2 (Writing min–max pairs)
**Question.** Write the (min, max) pairs. (a) Each teacher works in exactly one department; a department has at least 3 teachers. (b) A student can enrol for 0 to 6 courses; a course runs only if it has at least 10 students, and at most 70.

**Solution.**

- (a) TEACHER side **(1, 1)**; DEPARTMENT side **(3, N)**. The ratio DEPARTMENT : TEACHER is 1:N, and both participations are total.
- (b) STUDENT side **(0, 6)**, partial; COURSE side **(10, 70)**, total. The ratio is M:N.
:::

## 1.11.4 Weak entity types

An entity type without a key of its own is a **weak entity type**. Its entities are identified by being related to an entity of another type, the **owner (identifying) entity type**. The relationship between them is the **identifying relationship**.

- A weak entity type always has **total participation** in the identifying relationship.
- It has a **partial key** (discriminator), which identifies the weak entities of the *same* owner.

*Example:* GUARDIAN (GName, Relation, Phone) of a student. Two students may both have a guardian called Ramesh, so GName is only a partial key. The full key is (USN, GName). If the student is removed, the guardians are removed too.

## 1.11.5 Notation of ER diagrams

:::fig Symbols of ER diagrams
type: draw
size: 460 185
poly 15 161 65 161 65 179 15 179 thin fill=blue
text 88 167.4 "entity type" left size=7
poly 14 130 66 130 66 150 14 150 thin fill=blue
poly 17 133 63 133 63 147 17 147 thin fill=blue
text 88 137.4 "weak entity type" left size=7
poly 15 108 40 120 65 108 40 96 thin fill=cream
text 40 105.4 "" center size=6.4
text 88 105.4 "relationship type" left size=7
poly 13 74 40 87.4 67 74 40 60.6 thin fill=cream
poly 17 74 40 85 63 74 40 63 thin fill=cream
text 40 71.4 "" center size=6.4
text 88 71.4 "identifying relationship" left size=7
poly 64.0 44 63.9 44.9 63.5 45.9 62.8 46.8 61.9 47.7 60.8 48.5 59.4 49.3 57.8 50 56.1 50.7 54.1 51.3 52.0 51.8 49.8 52.2 47.4 52.6 45.0 52.8 42.5 53 40.0 53 37.5 53 35.0 52.8 32.6 52.6 30.2 52.2 28.0 51.8 25.9 51.3 23.9 50.7 22.2 50 20.6 49.3 19.2 48.5 18.1 47.7 17.2 46.8 16.5 45.9 16.1 44.9 16.0 44 16.1 43.1 16.5 42.1 17.2 41.2 18.1 40.3 19.2 39.5 20.6 38.7 22.2 38 23.9 37.3 25.9 36.7 28.0 36.2 30.2 35.8 32.6 35.4 35.0 35.2 37.5 35 40.0 35 42.5 35 45.0 35.2 47.4 35.4 49.8 35.8 52.0 36.2 54.1 36.7 56.1 37.3 57.8 38 59.4 38.7 60.8 39.5 61.9 40.3 62.8 41.2 63.5 42.1 63.9 43.1 thin fill=white
text 40 41.4 "" center size=6.6
text 88 41.4 "attribute" left size=7
poly 64.0 16 63.9 16.9 63.5 17.9 62.8 18.8 61.9 19.7 60.8 20.5 59.4 21.3 57.8 22 56.1 22.7 54.1 23.3 52.0 23.8 49.8 24.2 47.4 24.6 45.0 24.8 42.5 25 40.0 25 37.5 25 35.0 24.8 32.6 24.6 30.2 24.2 28.0 23.8 25.9 23.3 23.9 22.7 22.2 22 20.6 21.3 19.2 20.5 18.1 19.7 17.2 18.8 16.5 17.9 16.1 16.9 16.0 16 16.1 15.1 16.5 14.1 17.2 13.2 18.1 12.3 19.2 11.5 20.6 10.7 22.2 10 23.9 9.3 25.9 8.7 28.0 8.2 30.2 7.8 32.6 7.4 35.0 7.2 37.5 7 40.0 7 42.5 7 45.0 7.2 47.4 7.4 49.8 7.8 52.0 8.2 54.1 8.7 56.1 9.3 57.8 10 59.4 10.7 60.8 11.5 61.9 12.3 62.8 13.2 63.5 14.1 63.9 15.1 thin fill=white
text 40 13.4 "Key" center size=6.6
line 34.3 11 45.7 11 thin
text 88 13.4 "key attribute" left size=7
poly 286.0 170 285.9 170.9 285.5 171.9 284.8 172.8 283.9 173.7 282.8 174.5 281.4 175.3 279.8 176 278.1 176.7 276.1 177.3 274.0 177.8 271.8 178.2 269.4 178.6 267.0 178.8 264.5 179 262.0 179 259.5 179 257.0 178.8 254.6 178.6 252.2 178.2 250.0 177.8 247.9 177.3 245.9 176.7 244.2 176 242.6 175.3 241.2 174.5 240.1 173.7 239.2 172.8 238.5 171.9 238.1 170.9 238.0 170 238.1 169.1 238.5 168.1 239.2 167.2 240.1 166.3 241.2 165.5 242.6 164.7 244.2 164 245.9 163.3 247.9 162.7 250.0 162.2 252.2 161.8 254.6 161.4 257.0 161.2 259.5 161 262.0 161 264.5 161 267.0 161.2 269.4 161.4 271.8 161.8 274.0 162.2 276.1 162.7 278.1 163.3 279.8 164 281.4 164.7 282.8 165.5 283.9 166.3 284.8 167.2 285.5 168.1 285.9 169.1 thin fill=white
text 262 167.4 "PKey" center size=6.6
line 254.3 165 269.7 165 hidden
text 310 167.4 "partial key" left size=7
poly 286.4 140 286.3 141.2 285.9 142.4 285.2 143.5 284.3 144.6 283.1 145.7 281.7 146.7 280.1 147.6 278.3 148.5 276.3 149.2 274.2 149.9 271.9 150.4 269.5 150.8 267.1 151.2 264.6 151.3 262.0 151.4 259.4 151.3 256.9 151.2 254.5 150.8 252.1 150.4 249.8 149.9 247.7 149.2 245.7 148.5 243.9 147.6 242.3 146.7 240.9 145.7 239.7 144.6 238.8 143.5 238.1 142.4 237.7 141.2 237.6 140 237.7 138.8 238.1 137.6 238.8 136.5 239.7 135.4 240.9 134.3 242.3 133.3 243.9 132.4 245.7 131.5 247.7 130.8 249.8 130.1 252.1 129.6 254.5 129.2 256.9 128.8 259.4 128.7 262.0 128.6 264.6 128.7 267.1 128.8 269.5 129.2 271.9 129.6 274.2 130.1 276.3 130.8 278.3 131.5 280.1 132.4 281.7 133.3 283.1 134.3 284.3 135.4 285.2 136.5 285.9 137.6 286.3 138.8 thin fill=white
poly 284.0 140 283.9 140.9 283.5 141.9 282.9 142.8 282.1 143.7 281.1 144.5 279.8 145.3 278.3 146 276.7 146.7 274.9 147.3 273.0 147.8 270.9 148.2 268.8 148.6 266.6 148.8 264.3 149 262.0 149 259.7 149 257.4 148.8 255.2 148.6 253.1 148.2 251.0 147.8 249.1 147.3 247.3 146.7 245.7 146 244.2 145.3 242.9 144.5 241.9 143.7 241.1 142.8 240.5 141.9 240.1 140.9 240.0 140 240.1 139.1 240.5 138.1 241.1 137.2 241.9 136.3 242.9 135.5 244.2 134.7 245.7 134 247.3 133.3 249.1 132.7 251.0 132.2 253.1 131.8 255.2 131.4 257.4 131.2 259.7 131 262.0 131 264.3 131 266.6 131.2 268.8 131.4 270.9 131.8 273.0 132.2 274.9 132.7 276.7 133.3 278.3 134 279.8 134.7 281.1 135.5 282.1 136.3 282.9 137.2 283.5 138.1 283.9 139.1 thin fill=white
text 262 137.4 "" center size=6.6
text 310 137.4 "multivalued attribute" left size=7
pline 286.0 108 285.9 108.9 285.5 109.9 284.8 110.8 283.9 111.7 282.8 112.5 281.4 113.3 279.8 114 278.1 114.7 276.1 115.3 274.0 115.8 271.8 116.2 269.4 116.6 267.0 116.8 264.5 117 262.0 117 259.5 117 257.0 116.8 254.6 116.6 252.2 116.2 250.0 115.8 247.9 115.3 245.9 114.7 244.2 114 242.6 113.3 241.2 112.5 240.1 111.7 239.2 110.8 238.5 109.9 238.1 108.9 238.0 108 238.1 107.1 238.5 106.1 239.2 105.2 240.1 104.3 241.2 103.5 242.6 102.7 244.2 102 245.9 101.3 247.9 100.7 250.0 100.2 252.2 99.8 254.6 99.4 257.0 99.2 259.5 99 262.0 99 264.5 99 267.0 99.2 269.4 99.4 271.8 99.8 274.0 100.2 276.1 100.7 278.1 101.3 279.8 102 281.4 102.7 282.8 103.5 283.9 104.3 284.8 105.2 285.5 106.1 285.9 107.1 286.0 108 hidden
text 262 105.4 "" center size=6.6
text 310 105.4 "derived attribute" left size=7
text 310 71.4 "total participation" left size=7
line 238 75.5 286 75.5 thin
line 238 72.5 286 72.5 thin
text 310 41.4 "partial participation" left size=7
line 238 44 286 44 thin
text 262 13.4 "(min, max)" center bold size=7.2
text 310 13.4 "structural constraint" left size=7
:::

## 1.11.6 ER diagram of the college database

**Requirements:** the college has departments. Each department has a number, a name and a building, and is headed by one teacher from a start date. Teachers work in one department and may have a senior teacher as mentor. Each student studies in one department. Departments offer courses. Students enrol for courses and get marks. The guardians of each student are stored.

:::fig ER diagram of the college database
type: draw
size: 460 349
poly 185 240 265 240 265 260 185 260 thin fill=blue
text 225 247.3 "DEPARTMENT" center size=7.4
poly 21 240 91 240 91 260 21 260 thin fill=blue
text 56 247.3 "TEACHER" center size=7.4
poly 359 240 429 240 429 260 359 260 thin fill=blue
text 394 247.3 "STUDENT" center size=7.4
poly 157 100 223 100 223 120 157 120 thin fill=blue
text 190 107.3 "COURSE" center size=7.4
poly 365 51 435 51 435 73 365 73 thin fill=blue
poly 368 54 432 54 432 70 368 70 thin fill=blue
text 400 59.3 "GUARDIAN" center size=7.4
poly 107 284 138 299 169 284 138 269 thin fill=cream
text 138 281.4 "HEADS" center size=6.4
line 80 260 107 284 thin
line 169.8 285.3 205.8 262.3 thin
line 168.2 282.7 204.2 259.7 thin
text 90 272.4 "1" center bold size=7.4
text 190 278.4 "1" center bold size=7.4
poly 153.0 328 152.9 328.9 152.5 329.9 151.8 330.8 150.8 331.7 149.7 332.5 148.2 333.3 146.6 334 144.7 334.7 142.7 335.3 140.5 335.8 138.2 336.2 135.7 336.6 133.2 336.8 130.6 337 128.0 337 125.4 337 122.8 336.8 120.3 336.6 117.8 336.2 115.5 335.8 113.3 335.3 111.3 334.7 109.4 334 107.8 333.3 106.3 332.5 105.2 331.7 104.2 330.8 103.5 329.9 103.1 328.9 103.0 328 103.1 327.1 103.5 326.1 104.2 325.2 105.2 324.3 106.3 323.5 107.8 322.7 109.4 322 111.3 321.3 113.3 320.7 115.5 320.2 117.8 319.8 120.3 319.4 122.8 319.2 125.4 319 128.0 319 130.6 319 133.2 319.2 135.7 319.4 138.2 319.8 140.5 320.2 142.7 320.7 144.7 321.3 146.6 322 148.2 322.7 149.7 323.5 150.8 324.3 151.8 325.2 152.5 326.1 152.9 327.1 thin fill=white
text 128 325.4 "StartDate" center size=6.6
line 130 319 137 299 thin
poly 107 218 138 233 169 218 138 203 thin fill=cream
text 138 215.4 "WORKS_IN" center size=6.4
line 80.9 241.2 107.9 219.2 thin
line 79.1 238.8 106.1 216.8 thin
line 169 218 205 240 thin
text 88 220.4 "N" center bold size=7.4
text 192 218.4 "1" center bold size=7.4
poly 25 178 56 193 87 178 56 163 thin fill=cream
text 56 175.4 "MENTORS" center size=6.4
line 38 240 38 187 thin
line 74 240 74 187 thin
text 33 209.4 "senior" right italic size=6.2
text 79 203.4 "junior" left italic size=6.2
text 33 193.4 "1" center bold size=7.4
text 80 190.4 "N" center bold size=7.4
poly 279 250 310 265 341 250 310 235 thin fill=cream
text 310 247.4 "STUDIES_IN" center size=6.4
line 265 250 279 250 thin
line 341 251.5 359 251.5 thin
line 341 248.5 359 248.5 thin
text 272 255.4 "1" center bold size=7.4
text 350 256.4 "N" center bold size=7.4
poly 177 180 208 195 239 180 208 165 thin fill=cream
text 208 177.4 "OFFERS" center size=6.4
line 212 240 209 195 thin
line 206.5 164.7 197.5 119.7 thin
line 203.5 165.3 194.5 120.3 thin
text 219 219.4 "1" center bold size=7.4
text 210 135.4 "N" center bold size=7.4
poly 269 110 300 125 331 110 300 95 thin fill=cream
text 300 107.4 "ENROLS" center size=6.4
line 223 110 269 110 thin
line 372 240 306 123 thin
text 240 115.4 "N" center bold size=7.4
text 366 213.4 "M" center bold size=7.4
poly 318.0 66 317.9 66.9 317.6 67.9 317.1 68.8 316.4 69.7 315.6 70.5 314.6 71.3 313.4 72 312.0 72.7 310.6 73.3 309.0 73.8 307.3 74.2 305.6 74.6 303.7 74.8 301.9 75 300.0 75 298.1 75 296.3 74.8 294.4 74.6 292.7 74.2 291.0 73.8 289.4 73.3 288.0 72.7 286.6 72 285.4 71.3 284.4 70.5 283.6 69.7 282.9 68.8 282.4 67.9 282.1 66.9 282.0 66 282.1 65.1 282.4 64.1 282.9 63.2 283.6 62.3 284.4 61.5 285.4 60.7 286.6 60 288.0 59.3 289.4 58.7 291.0 58.2 292.7 57.8 294.4 57.4 296.3 57.2 298.1 57 300.0 57 301.9 57 303.7 57.2 305.6 57.4 307.3 57.8 309.0 58.2 310.6 58.7 312.0 59.3 313.4 60 314.6 60.7 315.6 61.5 316.4 62.3 317.1 63.2 317.6 64.1 317.9 65.1 thin fill=white
text 300 63.4 "Marks" center size=6.6
line 300 95 300 75 thin
poly 382 160 412 175.4 442 160 412 144.6 thin fill=cream
poly 386 160 412 173 438 160 412 147 thin fill=cream
text 412 157.4 "HAS" center size=6.4
line 410 240 412 176 thin
line 413.5 143.9 407.5 72.9 thin
line 410.5 144.1 404.5 73.1 thin
text 404 215.4 "1" center bold size=7.4
text 419 109.4 "N" center bold size=7.4
poly 196.5 328 196.4 328.9 196.1 329.9 195.6 330.8 194.9 331.7 194.0 332.5 193.0 333.3 191.7 334 190.4 334.7 188.9 335.3 187.2 335.8 185.5 336.2 183.7 336.6 181.8 336.8 179.9 337 178.0 337 176.1 337 174.2 336.8 172.3 336.6 170.5 336.2 168.8 335.8 167.1 335.3 165.6 334.7 164.3 334 163.0 333.3 162.0 332.5 161.1 331.7 160.4 330.8 159.9 329.9 159.6 328.9 159.5 328 159.6 327.1 159.9 326.1 160.4 325.2 161.1 324.3 162.0 323.5 163.0 322.7 164.3 322 165.6 321.3 167.1 320.7 168.8 320.2 170.5 319.8 172.3 319.4 174.2 319.2 176.1 319 178.0 319 179.9 319 181.8 319.2 183.7 319.4 185.5 319.8 187.2 320.2 188.9 320.7 190.4 321.3 191.7 322 193.0 322.7 194.0 323.5 194.9 324.3 195.6 325.2 196.1 326.1 196.4 327.1 thin fill=white
text 178 325.4 "DeptNo" center size=6.6
line 166.5 323 189.5 323 thin
line 186 319 212 260 thin
poly 246.0 334 245.9 334.9 245.6 335.9 245.1 336.8 244.4 337.7 243.6 338.5 242.6 339.3 241.4 340 240.0 340.7 238.6 341.3 237.0 341.8 235.3 342.2 233.6 342.6 231.7 342.8 229.9 343 228.0 343 226.1 343 224.3 342.8 222.4 342.6 220.7 342.2 219.0 341.8 217.4 341.3 216.0 340.7 214.6 340 213.4 339.3 212.4 338.5 211.6 337.7 210.9 336.8 210.4 335.9 210.1 334.9 210.0 334 210.1 333.1 210.4 332.1 210.9 331.2 211.6 330.3 212.4 329.5 213.4 328.7 214.6 328 216.0 327.3 217.4 326.7 219.0 326.2 220.7 325.8 222.4 325.4 224.3 325.2 226.1 325 228.0 325 229.9 325 231.7 325.2 233.6 325.4 235.3 325.8 237.0 326.2 238.6 326.7 240.0 327.3 241.4 328 242.6 328.7 243.6 329.5 244.4 330.3 245.1 331.2 245.6 332.1 245.9 333.1 thin fill=white
text 228 331.4 "DName" center size=6.6
line 228 325 226 260 thin
poly 304.3 328 304.2 328.9 303.8 329.9 303.2 330.8 302.4 331.7 301.3 332.5 300.1 333.3 298.6 334 296.9 334.7 295.1 335.3 293.2 335.8 291.1 336.2 288.9 336.6 286.6 336.8 284.3 337 282.0 337 279.7 337 277.4 336.8 275.1 336.6 272.9 336.2 270.8 335.8 268.9 335.3 267.1 334.7 265.4 334 263.9 333.3 262.7 332.5 261.6 331.7 260.8 330.8 260.2 329.9 259.8 328.9 259.7 328 259.8 327.1 260.2 326.1 260.8 325.2 261.6 324.3 262.7 323.5 263.9 322.7 265.4 322 267.1 321.3 268.9 320.7 270.8 320.2 272.9 319.8 275.1 319.4 277.4 319.2 279.7 319 282.0 319 284.3 319 286.6 319.2 288.9 319.4 291.1 319.8 293.2 320.2 295.1 320.7 296.9 321.3 298.6 322 300.1 322.7 301.3 323.5 302.4 324.3 303.2 325.2 303.8 326.1 304.2 327.1 thin fill=white
text 282 325.4 "Building" center size=6.6
line 274 319 240 260 thin
poly 34.0 280 33.9 280.9 33.7 281.9 33.2 282.8 32.6 283.7 31.9 284.5 30.9 285.3 29.9 286 28.7 286.7 27.4 287.3 26.0 287.8 24.5 288.2 22.9 288.6 21.3 288.8 19.7 289 18.0 289 16.3 289 14.7 288.8 13.1 288.6 11.5 288.2 10.0 287.8 8.6 287.3 7.3 286.7 6.1 286 5.1 285.3 4.1 284.5 3.4 283.7 2.8 282.8 2.3 281.9 2.1 280.9 2.0 280 2.1 279.1 2.3 278.1 2.8 277.2 3.4 276.3 4.1 275.5 5.1 274.7 6.1 274 7.3 273.3 8.6 272.7 10.0 272.2 11.5 271.8 13.1 271.4 14.7 271.2 16.3 271 18.0 271 19.7 271 21.3 271.2 22.9 271.4 24.5 271.8 26.0 272.2 27.4 272.7 28.7 273.3 29.9 274 30.9 274.7 31.9 275.5 32.6 276.3 33.2 277.2 33.7 278.1 33.9 279.1 thin fill=white
text 18 277.4 "TId" center size=6.6
line 12.3 275 23.7 275 thin
line 25 272 34 260 thin
poly 53.0 306 52.9 306.9 52.5 307.9 52.0 308.8 51.2 309.7 50.2 310.5 49.0 311.3 47.6 312 46.1 312.7 44.3 313.3 42.5 313.8 40.5 314.2 38.5 314.6 36.4 314.8 34.2 315 32.0 315 29.8 315 27.6 314.8 25.5 314.6 23.5 314.2 21.5 313.8 19.7 313.3 17.9 312.7 16.4 312 15.0 311.3 13.8 310.5 12.8 309.7 12.0 308.8 11.5 307.9 11.1 306.9 11.0 306 11.1 305.1 11.5 304.1 12.0 303.2 12.8 302.3 13.8 301.5 15.0 300.7 16.4 300 17.9 299.3 19.7 298.7 21.5 298.2 23.5 297.8 25.5 297.4 27.6 297.2 29.8 297 32.0 297 34.2 297 36.4 297.2 38.5 297.4 40.5 297.8 42.5 298.2 44.3 298.7 46.1 299.3 47.6 300 49.0 300.7 50.2 301.5 51.2 302.3 52.0 303.2 52.5 304.1 52.9 305.1 thin fill=white
text 32 303.4 "Salary" center size=6.6
line 36 297 49 260 thin
poly 99.0 318 98.9 318.9 98.5 319.9 98.0 320.8 97.2 321.7 96.2 322.5 95.0 323.3 93.6 324 92.1 324.7 90.3 325.3 88.5 325.8 86.5 326.2 84.5 326.6 82.4 326.8 80.2 327 78.0 327 75.8 327 73.6 326.8 71.5 326.6 69.5 326.2 67.5 325.8 65.7 325.3 63.9 324.7 62.4 324 61.0 323.3 59.8 322.5 58.8 321.7 58.0 320.8 57.5 319.9 57.1 318.9 57.0 318 57.1 317.1 57.5 316.1 58.0 315.2 58.8 314.3 59.8 313.5 61.0 312.7 62.4 312 63.9 311.3 65.7 310.7 67.5 310.2 69.5 309.8 71.5 309.4 73.6 309.2 75.8 309 78.0 309 80.2 309 82.4 309.2 84.5 309.4 86.5 309.8 88.5 310.2 90.3 310.7 92.1 311.3 93.6 312 95.0 312.7 96.2 313.5 97.2 314.3 98.0 315.2 98.5 316.1 98.9 317.1 thin fill=white
text 78 315.4 "TName" center size=6.6
line 75 309 62 260 thin
poly 363.0 312 362.9 312.9 362.6 313.9 362.1 314.8 361.4 315.7 360.6 316.5 359.6 317.3 358.4 318 357.0 318.7 355.6 319.3 354.0 319.8 352.3 320.2 350.6 320.6 348.7 320.8 346.9 321 345.0 321 343.1 321 341.3 320.8 339.4 320.6 337.7 320.2 336.0 319.8 334.4 319.3 333.0 318.7 331.6 318 330.4 317.3 329.4 316.5 328.6 315.7 327.9 314.8 327.4 313.9 327.1 312.9 327.0 312 327.1 311.1 327.4 310.1 327.9 309.2 328.6 308.3 329.4 307.5 330.4 306.7 331.6 306 333.0 305.3 334.4 304.7 336.0 304.2 337.7 303.8 339.4 303.4 341.3 303.2 343.1 303 345.0 303 346.9 303 348.7 303.2 350.6 303.4 352.3 303.8 354.0 304.2 355.6 304.7 357.0 305.3 358.4 306 359.6 306.7 360.6 307.5 361.4 308.3 362.1 309.2 362.6 310.1 362.9 311.1 thin fill=white
text 345 309.4 "USN" center size=6.6
line 339.3 307 350.7 307 thin
line 350 303 378 260 thin
poly 412.0 328 411.9 328.9 411.6 329.9 411.1 330.8 410.4 331.7 409.6 332.5 408.6 333.3 407.4 334 406.0 334.7 404.6 335.3 403.0 335.8 401.3 336.2 399.6 336.6 397.7 336.8 395.9 337 394.0 337 392.1 337 390.3 336.8 388.4 336.6 386.7 336.2 385.0 335.8 383.4 335.3 382.0 334.7 380.6 334 379.4 333.3 378.4 332.5 377.6 331.7 376.9 330.8 376.4 329.9 376.1 328.9 376.0 328 376.1 327.1 376.4 326.1 376.9 325.2 377.6 324.3 378.4 323.5 379.4 322.7 380.6 322 382.0 321.3 383.4 320.7 385.0 320.2 386.7 319.8 388.4 319.4 390.3 319.2 392.1 319 394.0 319 395.9 319 397.7 319.2 399.6 319.4 401.3 319.8 403.0 320.2 404.6 320.7 406.0 321.3 407.4 322 408.6 322.7 409.6 323.5 410.4 324.3 411.1 325.2 411.6 326.1 411.9 327.1 thin fill=white
text 394 325.4 "SName" center size=6.6
line 394 319 394 260 thin
poly 449.0 302 448.9 302.9 448.6 303.9 448.2 304.8 447.5 305.7 446.7 306.5 445.8 307.3 444.6 308 443.4 308.7 442.0 309.3 440.5 309.8 438.9 310.2 437.3 310.6 435.5 310.8 433.8 311 432.0 311 430.2 311 428.5 310.8 426.7 310.6 425.1 310.2 423.5 309.8 422.0 309.3 420.6 308.7 419.4 308 418.2 307.3 417.3 306.5 416.5 305.7 415.8 304.8 415.4 303.9 415.1 302.9 415.0 302 415.1 301.1 415.4 300.1 415.8 299.2 416.5 298.3 417.3 297.5 418.2 296.7 419.4 296 420.6 295.3 422.0 294.7 423.5 294.2 425.1 293.8 426.7 293.4 428.5 293.2 430.2 293 432.0 293 433.8 293 435.5 293.2 437.3 293.4 438.9 293.8 440.5 294.2 442.0 294.7 443.4 295.3 444.6 296 445.8 296.7 446.7 297.5 447.5 298.3 448.2 299.2 448.6 300.1 448.9 301.1 thin fill=white
text 432 299.4 "Sem" center size=6.6
line 428 293 408 260 thin
poly 449.0 210 448.9 210.9 448.6 211.9 448.2 212.8 447.5 213.7 446.7 214.5 445.8 215.3 444.6 216 443.4 216.7 442.0 217.3 440.5 217.8 438.9 218.2 437.3 218.6 435.5 218.8 433.8 219 432.0 219 430.2 219 428.5 218.8 426.7 218.6 425.1 218.2 423.5 217.8 422.0 217.3 420.6 216.7 419.4 216 418.2 215.3 417.3 214.5 416.5 213.7 415.8 212.8 415.4 211.9 415.1 210.9 415.0 210 415.1 209.1 415.4 208.1 415.8 207.2 416.5 206.3 417.3 205.5 418.2 204.7 419.4 204 420.6 203.3 422.0 202.7 423.5 202.2 425.1 201.8 426.7 201.4 428.5 201.2 430.2 201 432.0 201 433.8 201 435.5 201.2 437.3 201.4 438.9 201.8 440.5 202.2 442.0 202.7 443.4 203.3 444.6 204 445.8 204.7 446.7 205.5 447.5 206.3 448.2 207.2 448.6 208.1 448.9 209.1 thin fill=white
text 432 207.4 "City" center size=6.6
line 428 219 420 240 thin
poly 138.0 76 137.9 76.9 137.6 77.9 137.1 78.8 136.4 79.7 135.6 80.5 134.6 81.3 133.4 82 132.0 82.7 130.6 83.3 129.0 83.8 127.3 84.2 125.6 84.6 123.7 84.8 121.9 85 120.0 85 118.1 85 116.3 84.8 114.4 84.6 112.7 84.2 111.0 83.8 109.4 83.3 108.0 82.7 106.6 82 105.4 81.3 104.4 80.5 103.6 79.7 102.9 78.8 102.4 77.9 102.1 76.9 102.0 76 102.1 75.1 102.4 74.1 102.9 73.2 103.6 72.3 104.4 71.5 105.4 70.7 106.6 70 108.0 69.3 109.4 68.7 111.0 68.2 112.7 67.8 114.4 67.4 116.3 67.2 118.1 67 120.0 67 121.9 67 123.7 67.2 125.6 67.4 127.3 67.8 129.0 68.2 130.6 68.7 132.0 69.3 133.4 70 134.6 70.7 135.6 71.5 136.4 72.3 137.1 73.2 137.6 74.1 137.9 75.1 thin fill=white
text 120 73.4 "CCode" center size=6.6
line 110.4 71 129.6 71 thin
line 134 82 166 100 thin
poly 194.0 60 193.9 60.9 193.6 61.9 193.1 62.8 192.4 63.7 191.6 64.5 190.6 65.3 189.4 66 188.0 66.7 186.6 67.3 185.0 67.8 183.3 68.2 181.6 68.6 179.7 68.8 177.9 69 176.0 69 174.1 69 172.3 68.8 170.4 68.6 168.7 68.2 167.0 67.8 165.4 67.3 164.0 66.7 162.6 66 161.4 65.3 160.4 64.5 159.6 63.7 158.9 62.8 158.4 61.9 158.1 60.9 158.0 60 158.1 59.1 158.4 58.1 158.9 57.2 159.6 56.3 160.4 55.5 161.4 54.7 162.6 54 164.0 53.3 165.4 52.7 167.0 52.2 168.7 51.8 170.4 51.4 172.3 51.2 174.1 51 176.0 51 177.9 51 179.7 51.2 181.6 51.4 183.3 51.8 185.0 52.2 186.6 52.7 188.0 53.3 189.4 54 190.6 54.7 191.6 55.5 192.4 56.3 193.1 57.2 193.6 58.1 193.9 59.1 thin fill=white
text 176 57.4 "Title" center size=6.6
line 178 69 186 100 thin
poly 254.4 66 254.3 66.9 254.0 67.9 253.4 68.8 252.6 69.7 251.7 70.5 250.5 71.3 249.2 72 247.6 72.7 246.0 73.3 244.2 73.8 242.3 74.2 240.3 74.6 238.2 74.8 236.1 75 234.0 75 231.9 75 229.8 74.8 227.7 74.6 225.7 74.2 223.8 73.8 222.0 73.3 220.4 72.7 218.8 72 217.5 71.3 216.3 70.5 215.4 69.7 214.6 68.8 214.0 67.9 213.7 66.9 213.6 66 213.7 65.1 214.0 64.1 214.6 63.2 215.4 62.3 216.3 61.5 217.5 60.7 218.8 60 220.4 59.3 222.0 58.7 223.8 58.2 225.7 57.8 227.7 57.4 229.8 57.2 231.9 57 234.0 57 236.1 57 238.2 57.2 240.3 57.4 242.3 57.8 244.2 58.2 246.0 58.7 247.6 59.3 249.2 60 250.5 60.7 251.7 61.5 252.6 62.3 253.4 63.2 254.0 64.1 254.3 65.1 thin fill=white
text 234 63.4 "Credits" center size=6.6
line 226 74 204 100 thin
poly 363.0 24 362.9 24.9 362.6 25.9 362.1 26.8 361.4 27.7 360.6 28.5 359.6 29.3 358.4 30 357.0 30.7 355.6 31.3 354.0 31.8 352.3 32.2 350.6 32.6 348.7 32.8 346.9 33 345.0 33 343.1 33 341.3 32.8 339.4 32.6 337.7 32.2 336.0 31.8 334.4 31.3 333.0 30.7 331.6 30 330.4 29.3 329.4 28.5 328.6 27.7 327.9 26.8 327.4 25.9 327.1 24.9 327.0 24 327.1 23.1 327.4 22.1 327.9 21.2 328.6 20.3 329.4 19.5 330.4 18.7 331.6 18 333.0 17.3 334.4 16.7 336.0 16.2 337.7 15.8 339.4 15.4 341.3 15.2 343.1 15 345.0 15 346.9 15 348.7 15.2 350.6 15.4 352.3 15.8 354.0 16.2 355.6 16.7 357.0 17.3 358.4 18 359.6 18.7 360.6 19.5 361.4 20.3 362.1 21.2 362.6 22.1 362.9 23.1 thin fill=white
text 345 21.4 "GName" center size=6.6
line 335.4 19 354.6 19 hidden
line 356 32 384 51 thin
poly 424.0 16 423.9 16.9 423.5 17.9 422.8 18.8 421.9 19.7 420.8 20.5 419.4 21.3 417.8 22 416.1 22.7 414.1 23.3 412.0 23.8 409.8 24.2 407.4 24.6 405.0 24.8 402.5 25 400.0 25 397.5 25 395.0 24.8 392.6 24.6 390.2 24.2 388.0 23.8 385.9 23.3 383.9 22.7 382.2 22 380.6 21.3 379.2 20.5 378.1 19.7 377.2 18.8 376.5 17.9 376.1 16.9 376.0 16 376.1 15.1 376.5 14.1 377.2 13.2 378.1 12.3 379.2 11.5 380.6 10.7 382.2 10 383.9 9.3 385.9 8.7 388.0 8.2 390.2 7.8 392.6 7.4 395.0 7.2 397.5 7 400.0 7 402.5 7 405.0 7.2 407.4 7.4 409.8 7.8 412.0 8.2 414.1 8.7 416.1 9.3 417.8 10 419.4 10.7 420.8 11.5 421.9 12.3 422.8 13.2 423.5 14.1 423.9 15.1 thin fill=white
text 400 13.4 "Relation" center size=6.6
line 400 25 400 51 thin
poly 449.0 34 448.9 34.9 448.6 35.9 448.2 36.8 447.5 37.7 446.7 38.5 445.8 39.3 444.6 40 443.4 40.7 442.0 41.3 440.5 41.8 438.9 42.2 437.3 42.6 435.5 42.8 433.8 43 432.0 43 430.2 43 428.5 42.8 426.7 42.6 425.1 42.2 423.5 41.8 422.0 41.3 420.6 40.7 419.4 40 418.2 39.3 417.3 38.5 416.5 37.7 415.8 36.8 415.4 35.9 415.1 34.9 415.0 34 415.1 33.1 415.4 32.1 415.8 31.2 416.5 30.3 417.3 29.5 418.2 28.7 419.4 28 420.6 27.3 422.0 26.7 423.5 26.2 425.1 25.8 426.7 25.4 428.5 25.2 430.2 25 432.0 25 433.8 25 435.5 25.2 437.3 25.4 438.9 25.8 440.5 26.2 442.0 26.7 443.4 27.3 444.6 28 445.8 28.7 446.7 29.5 447.5 30.3 448.2 31.2 448.6 32.1 448.9 33.1 thin fill=white
text 432 31.4 "Phone" center size=6.6
line 430 43 420 51 thin
:::

| Relationship | Ratio | Participation |
|---|---|---|
| WORKS_IN (TEACHER, DEPARTMENT) | N:1 | TEACHER total |
| HEADS (TEACHER, DEPARTMENT) | 1:1 | DEPARTMENT total, TEACHER partial |
| MENTORS (TEACHER, TEACHER) | 1:N | Partial on both sides |
| STUDIES_IN (STUDENT, DEPARTMENT) | N:1 | STUDENT total |
| OFFERS (DEPARTMENT, COURSE) | 1:N | COURSE total |
| ENROLS (STUDENT, COURSE) | M:N | Partial on both sides |
| HAS (STUDENT, GUARDIAN) | 1:N | GUARDIAN total (identifying) |

## 1.11.7 Naming and design choices

- Use **singular** names for entity types, in capitals; begin attribute names with a capital letter; use verbs for relationships. The diagram should be readable from left to right and from top to bottom.
- First model a concept as an attribute. If it is a reference to another entity type, change it into a **relationship**.
- An attribute that exists in several entity types may become an **entity type** of its own, for example Department.
- An entity type with one attribute that is related to only one other type may be changed back into an attribute.

:::note Example 3 (ER design for a library)
**Question.** A library has books (book number, title, price) from publishers (name, city). A book has one or more authors. The library owns several copies of each book, numbered 1, 2, 3 … Members (member number, name, phones) borrow copies on a date. Design the ER model.

**Solution.** The diagram is drawn after this box.

- Strong entity types: BOOK, PUBLISHER, AUTHOR, MEMBER
- Weak entity type: **COPY**, because copy number 1 exists for every book. The owner is BOOK and the partial key is CopyNo
- PUBLISHES 1:N, WRITES M:N, HAS_COPY 1:N (identifying)
- BORROWS between MEMBER and COPY is M:N over time, with the attributes IssueDate and ReturnDate
- Phones is a multivalued attribute of MEMBER
:::

:::fig ER diagram of the library (the attributes are listed below the boxes)
type: draw
size: 460 169.6
poly 17 138.6 95 138.6 95 158.6 17 158.6 thin fill=blue
text 56 145.9 "PUBLISHER" center size=7.6
text 56 128 "Name (key), City" center size=6.4
poly 113 148.6 144 163.6 175 148.6 144 133.6 thin fill=cream
text 144 146 "PUBLISHES" center size=6.4
poly 197 138.6 275 138.6 275 158.6 197 158.6 thin fill=blue
text 236 145.9 "BOOK" center size=7.6
text 236 128 "BookNo (key)" center size=6.4
text 236 119 "Title, Price" center size=6.4
poly 291 148.6 322 163.6 353 148.6 322 133.6 thin fill=cream
text 322 146 "WRITES" center size=6.4
poly 365 138.6 443 138.6 443 158.6 365 158.6 thin fill=blue
text 404 145.9 "AUTHOR" center size=7.6
text 404 128 "AuthorId (key)" center size=6.4
text 404 119 "AName" center size=6.4
line 95 148.6 113 148.6 thin
line 175 150.1 197 150.1 thin
line 175 147.1 197 147.1 thin
line 275 150.1 291 150.1 thin
line 275 147.1 291 147.1 thin
line 353 148.6 365 148.6 thin
text 104 154 "1" center bold size=7.4
text 186 155 "N" center bold size=7.4
text 283 155 "N" center bold size=7.4
text 359 154 "M" center bold size=7.4
poly 199 90.6 236 108 273 90.6 236 73.2 thin fill=cream
poly 203 90.6 236 105.6 269 90.6 236 75.6 thin fill=cream
text 236 88 "HAS_COPY" center size=6.4
line 270 138.6 270 92.6 thin
text 278 124 "1" center bold size=7.4
poly 198 25.6 274 25.6 274 47.6 198 47.6 thin fill=cream
poly 201 28.6 271 28.6 271 44.6 201 44.6 thin fill=cream
text 236 33.9 "COPY" center size=7.4
text 236 16 "CopyNo (partial key)" center size=6.4
line 237.5 72.6 237.5 47.6 thin
line 234.5 72.6 234.5 47.6 thin
text 246 58 "N" center bold size=7.4
poly 113 36.6 144 51.6 175 36.6 144 21.6 thin fill=cream
text 144 34 "BORROWS" center size=6.4
line 175 36.6 198 36.6 thin
line 113 36.6 95 36.6 thin
poly 17 26.6 95 26.6 95 46.6 17 46.6 thin fill=blue
text 56 33.9 "MEMBER" center size=7.6
text 56 16 "MemNo (key), Name" center size=6.4
text 56 7 "Phones (multivalued)" center size=6.4
text 104 42 "M" center bold size=7.4
text 188 42 "N" center bold size=7.4
text 144 64 "IssueDate, ReturnDate" center size=6.4
line 144 51.6 144 60.6 thin
:::

# 1.12 Specialization and Generalization

The **enhanced ER (EER) model** adds the concepts of subclass and superclass.

- A **subclass** is a meaningful sub-group of an entity type (the **superclass**). Every entity of the subclass **is also** an entity of the superclass (an "IS-A" relationship).
- **Inheritance:** the subclass has all the attributes and the relationships of the superclass, and also its own **specific (local)** attributes.

**Specialization** is the process of defining a set of subclasses of an entity type, based on some distinguishing characteristic. It is a **top-down** process.

:::fig Specialization of EMPLOYEE (disjoint, partial)
type: draw
size: 460 153
poly 183 118 267 118 267 138 183 138 thin fill=blue
text 225 125.3 "EMPLOYEE" center size=7.4
poly 128.0 138 127.9 138.9 127.6 139.9 127.1 140.8 126.4 141.7 125.6 142.5 124.6 143.3 123.4 144 122.0 144.7 120.6 145.3 119.0 145.8 117.3 146.2 115.6 146.6 113.7 146.8 111.9 147 110.0 147 108.1 147 106.3 146.8 104.4 146.6 102.7 146.2 101.0 145.8 99.4 145.3 98.0 144.7 96.6 144 95.4 143.3 94.4 142.5 93.6 141.7 92.9 140.8 92.4 139.9 92.1 138.9 92.0 138 92.1 137.1 92.4 136.1 92.9 135.2 93.6 134.3 94.4 133.5 95.4 132.7 96.6 132 98.0 131.3 99.4 130.7 101.0 130.2 102.7 129.8 104.4 129.4 106.3 129.2 108.1 129 110.0 129 111.9 129 113.7 129.2 115.6 129.4 117.3 129.8 119.0 130.2 120.6 130.7 122.0 131.3 123.4 132 124.6 132.7 125.6 133.5 126.4 134.3 127.1 135.2 127.6 136.1 127.9 137.1 thin fill=white
text 110 135.4 "EmpId" center size=6.6
line 100.4 133 119.6 133 thin
line 132 136 183 130 thin
poly 358.0 138 357.9 138.9 357.6 139.9 357.1 140.8 356.4 141.7 355.6 142.5 354.6 143.3 353.4 144 352.0 144.7 350.6 145.3 349.0 145.8 347.3 146.2 345.6 146.6 343.7 146.8 341.9 147 340.0 147 338.1 147 336.3 146.8 334.4 146.6 332.7 146.2 331.0 145.8 329.4 145.3 328.0 144.7 326.6 144 325.4 143.3 324.4 142.5 323.6 141.7 322.9 140.8 322.4 139.9 322.1 138.9 322.0 138 322.1 137.1 322.4 136.1 322.9 135.2 323.6 134.3 324.4 133.5 325.4 132.7 326.6 132 328.0 131.3 329.4 130.7 331.0 130.2 332.7 129.8 334.4 129.4 336.3 129.2 338.1 129 340.0 129 341.9 129 343.7 129.2 345.6 129.4 347.3 129.8 349.0 130.2 350.6 130.7 352.0 131.3 353.4 132 354.6 132.7 355.6 133.5 356.4 134.3 357.1 135.2 357.6 136.1 357.9 137.1 thin fill=white
text 340 135.4 "Name" center size=6.6
line 318 136 267 130 thin
line 225 118 225 99 thin
circle 225 90 9 thin fill=white
text 225 87.8 "d" center bold size=8
text 240 103.4 "JobType" left italic size=6.8
line 216.5 86.9 90 57 thin
pline 148.1 65.6 149.5 66.2 150.7 67.2 151.6 68.5 151.9 70.1 151.8 71.6 151.2 73.1 150.2 74.3 148.9 75.1 147.4 75.4 145.8 75.3 thin
line 225 81 225 57 thin
pline 230.0 67.8 229.8 69.3 229.0 70.7 227.9 71.8 226.5 72.6 225.0 72.8 223.5 72.6 222.1 71.8 221.0 70.7 220.2 69.3 220.0 67.8 thin
line 233.5 86.9 360 57 thin
pline 304.2 75.3 302.6 75.4 301.1 75.1 299.8 74.3 298.8 73.1 298.2 71.6 298.1 70.1 298.4 68.5 299.3 67.2 300.5 66.2 301.9 65.6 thin
poly 52 37 128 37 128 57 52 57 thin fill=cream
text 90 44.3 "TEACHER" center size=7.4
poly 187 37 263 37 263 57 187 57 thin fill=green
text 225 44.3 "LIBRARIAN" center size=7.4
poly 322 37 398 37 398 57 322 57 thin fill=pink
text 360 44.3 "LAB_STAFF" center size=7.4
poly 110.4 16 110.3 16.9 110.0 17.9 109.4 18.8 108.6 19.7 107.7 20.5 106.5 21.3 105.2 22 103.6 22.7 102.0 23.3 100.2 23.8 98.3 24.2 96.3 24.6 94.2 24.8 92.1 25 90.0 25 87.9 25 85.8 24.8 83.7 24.6 81.7 24.2 79.8 23.8 78.0 23.3 76.4 22.7 74.8 22 73.5 21.3 72.3 20.5 71.4 19.7 70.6 18.8 70.0 17.9 69.7 16.9 69.6 16 69.7 15.1 70.0 14.1 70.6 13.2 71.4 12.3 72.3 11.5 73.5 10.7 74.8 10 76.4 9.3 78.0 8.7 79.8 8.2 81.7 7.8 83.7 7.4 85.8 7.2 87.9 7 90.0 7 92.1 7 94.2 7.2 96.3 7.4 98.3 7.8 100.2 8.2 102.0 8.7 103.6 9.3 105.2 10 106.5 10.7 107.7 11.5 108.6 12.3 109.4 13.2 110.0 14.1 110.3 15.1 thin fill=white
text 90 13.4 "Subject" center size=6.6
line 90 37 90 25 thin
poly 245.4 16 245.3 16.9 245.0 17.9 244.4 18.8 243.6 19.7 242.7 20.5 241.5 21.3 240.2 22 238.6 22.7 237.0 23.3 235.2 23.8 233.3 24.2 231.3 24.6 229.2 24.8 227.1 25 225.0 25 222.9 25 220.8 24.8 218.7 24.6 216.7 24.2 214.8 23.8 213.0 23.3 211.4 22.7 209.8 22 208.5 21.3 207.3 20.5 206.4 19.7 205.6 18.8 205.0 17.9 204.7 16.9 204.6 16 204.7 15.1 205.0 14.1 205.6 13.2 206.4 12.3 207.3 11.5 208.5 10.7 209.8 10 211.4 9.3 213.0 8.7 214.8 8.2 216.7 7.8 218.7 7.4 220.8 7.2 222.9 7 225.0 7 227.1 7 229.2 7.2 231.3 7.4 233.3 7.8 235.2 8.2 237.0 8.7 238.6 9.3 240.2 10 241.5 10.7 242.7 11.5 243.6 12.3 244.4 13.2 245.0 14.1 245.3 15.1 thin fill=white
text 225 13.4 "Section" center size=6.6
line 225 37 225 25 thin
poly 380.4 16 380.3 16.9 380.0 17.9 379.4 18.8 378.6 19.7 377.7 20.5 376.5 21.3 375.2 22 373.6 22.7 372.0 23.3 370.2 23.8 368.3 24.2 366.3 24.6 364.2 24.8 362.1 25 360.0 25 357.9 25 355.8 24.8 353.7 24.6 351.7 24.2 349.8 23.8 348.0 23.3 346.4 22.7 344.8 22 343.5 21.3 342.3 20.5 341.4 19.7 340.6 18.8 340.0 17.9 339.7 16.9 339.6 16 339.7 15.1 340.0 14.1 340.6 13.2 341.4 12.3 342.3 11.5 343.5 10.7 344.8 10 346.4 9.3 348.0 8.7 349.8 8.2 351.7 7.8 353.7 7.4 355.8 7.2 357.9 7 360.0 7 362.1 7 364.2 7.2 366.3 7.4 368.3 7.8 370.2 8.2 372.0 8.7 373.6 9.3 375.2 10 376.5 10.7 377.7 11.5 378.6 12.3 379.4 13.2 380.0 14.1 380.3 15.1 thin fill=white
text 360 13.4 "LabName" center size=6.6
line 360 37 360 25 thin
:::

Two reasons for specialization: some attributes apply only to some entities, and some relationships are only for the entities of a subclass.

**Generalization** is the reverse, **bottom-up** process: the common features of several entity types are collected in one superclass.

:::fig Generalization of CAR and TRUCK into VEHICLE (disjoint, partial)
type: draw
size: 460 148
poly 39 111 109 111 109 131 39 131 thin fill=cream
text 74 118.3 "CAR" center size=7.4
poly 39 39 109 39 109 59 39 59 thin fill=green
text 74 46.3 "TRUCK" center size=7.4
text 74 98.4 "VehicleNo, Price," center size=6.6
text 74 89.4 "NoOfSeats" center size=6.6
text 74 26.4 "VehicleNo, Price," center size=6.6
text 74 17.4 "LoadCapacity" center size=6.6
arrow 128 81 176 81 thick
text 152 88.4 "generalize" center italic size=6.8
poly 275 117 355 117 355 137 275 137 thin fill=blue
text 315 124.3 "VEHICLE" center size=7.4
poly 246.2 133 246.1 133.9 245.7 134.9 245.0 135.8 244.1 136.7 243.0 137.5 241.6 138.3 240.0 139 238.2 139.7 236.2 140.3 234.1 140.8 231.9 141.2 229.5 141.6 227.0 141.8 224.5 142 222.0 142 219.5 142 217.0 141.8 214.5 141.6 212.1 141.2 209.9 140.8 207.8 140.3 205.8 139.7 204.0 139 202.4 138.3 201.0 137.5 199.9 136.7 199.0 135.8 198.3 134.9 197.9 133.9 197.8 133 197.9 132.1 198.3 131.1 199.0 130.2 199.9 129.3 201.0 128.5 202.4 127.7 204.0 127 205.8 126.3 207.8 125.7 209.9 125.2 212.1 124.8 214.5 124.4 217.0 124.2 219.5 124 222.0 124 224.5 124 227.0 124.2 229.5 124.4 231.9 124.8 234.1 125.2 236.2 125.7 238.2 126.3 240.0 127 241.6 127.7 243.0 128.5 244.1 129.3 245.0 130.2 245.7 131.1 246.1 132.1 thin fill=white
text 222 130.4 "VehicleNo" center size=6.6
line 204.8 128 239.2 128 thin
line 249 131 275 129 thin
poly 422.0 133 421.9 133.9 421.6 134.9 421.1 135.8 420.4 136.7 419.6 137.5 418.6 138.3 417.4 139 416.0 139.7 414.6 140.3 413.0 140.8 411.3 141.2 409.6 141.6 407.7 141.8 405.9 142 404.0 142 402.1 142 400.3 141.8 398.4 141.6 396.7 141.2 395.0 140.8 393.4 140.3 392.0 139.7 390.6 139 389.4 138.3 388.4 137.5 387.6 136.7 386.9 135.8 386.4 134.9 386.1 133.9 386.0 133 386.1 132.1 386.4 131.1 386.9 130.2 387.6 129.3 388.4 128.5 389.4 127.7 390.6 127 392.0 126.3 393.4 125.7 395.0 125.2 396.7 124.8 398.4 124.4 400.3 124.2 402.1 124 404.0 124 405.9 124 407.7 124.2 409.6 124.4 411.3 124.8 413.0 125.2 414.6 125.7 416.0 126.3 417.4 127 418.6 127.7 419.6 128.5 420.4 129.3 421.1 130.2 421.6 131.1 421.9 132.1 thin fill=white
text 404 130.4 "Price" center size=6.6
line 385 131 355 129 thin
line 315 117 315 100 thin
circle 315 91 9 thin fill=white
text 315 88.8 "d" center bold size=8
line 308 85 258 57 thin
pline 282.9 65.2 284.2 66.2 285.0 67.5 285.5 69 285.4 70.6 284.9 72 283.9 73.3 282.6 74.1 281.1 74.6 279.5 74.5 278.1 74 thin
line 322 85 372 57 thin
pline 351.9 74 350.5 74.5 348.9 74.6 347.4 74.1 346.1 73.3 345.1 72 344.6 70.6 344.5 69 345.0 67.5 345.8 66.2 347.1 65.2 thin
poly 227 37 289 37 289 57 227 57 thin fill=cream
text 258 44.3 "CAR" center size=7.4
poly 341 37 403 37 403 57 341 57 thin fill=green
text 372 44.3 "TRUCK" center size=7.4
poly 282.2 16 282.1 16.9 281.7 17.9 281.0 18.8 280.1 19.7 279.0 20.5 277.6 21.3 276.0 22 274.2 22.7 272.2 23.3 270.1 23.8 267.9 24.2 265.5 24.6 263.0 24.8 260.5 25 258.0 25 255.5 25 253.0 24.8 250.5 24.6 248.1 24.2 245.9 23.8 243.8 23.3 241.8 22.7 240.0 22 238.4 21.3 237.0 20.5 235.9 19.7 235.0 18.8 234.3 17.9 233.9 16.9 233.8 16 233.9 15.1 234.3 14.1 235.0 13.2 235.9 12.3 237.0 11.5 238.4 10.7 240.0 10 241.8 9.3 243.8 8.7 245.9 8.2 248.1 7.8 250.5 7.4 253.0 7.2 255.5 7 258.0 7 260.5 7 263.0 7.2 265.5 7.4 267.9 7.8 270.1 8.2 272.2 8.7 274.2 9.3 276.0 10 277.6 10.7 279.0 11.5 280.1 12.3 281.0 13.2 281.7 14.1 282.1 15.1 thin fill=white
text 258 13.4 "NoOfSeats" center size=6.6
line 258 37 258 25 thin
poly 402.0 16 401.8 16.9 401.3 17.9 400.5 18.8 399.4 19.7 398.0 20.5 396.2 21.3 394.3 22 392.1 22.7 389.6 23.3 387.0 23.8 384.2 24.2 381.3 24.6 378.2 24.8 375.1 25 372.0 25 368.9 25 365.8 24.8 362.7 24.6 359.8 24.2 357.0 23.8 354.4 23.3 351.9 22.7 349.7 22 347.8 21.3 346.0 20.5 344.6 19.7 343.5 18.8 342.7 17.9 342.2 16.9 342.0 16 342.2 15.1 342.7 14.1 343.5 13.2 344.6 12.3 346.0 11.5 347.8 10.7 349.7 10 351.9 9.3 354.4 8.7 357.0 8.2 359.8 7.8 362.7 7.4 365.8 7.2 368.9 7 372.0 7 375.1 7 378.2 7.2 381.3 7.4 384.2 7.8 387.0 8.2 389.6 8.7 392.1 9.3 394.3 10 396.2 10.7 398.0 11.5 399.4 12.3 400.5 13.2 401.3 14.1 401.8 15.1 thin fill=white
text 372 13.4 "LoadCapacity" center size=6.6
line 372 37 372 25 thin
:::

| Point | Specialization | Generalization |
|---|---|---|
| Direction | Top-down | Bottom-up |
| Start | One entity type | Several entity types |
| Stress | On the differences | On the similarities |
| Result | More entity types | A new superclass |

**Constraints on specialization and generalization**

1. **Disjointness:** *disjoint* (d): an entity can be in at most one subclass. *Overlapping* (o): it can be in more than one.
2. **Completeness:** *total*: every entity of the superclass must be in some subclass (double line). *Partial*: an entity may be in none (single line).

So there are **four kinds**: disjoint total, disjoint partial, overlapping total, overlapping partial.

- If the membership depends on the value of an attribute, the subclasses are **predicate-defined** (attribute-defined), for example JobType = 'Lab'. Otherwise they are **user-defined**.
- **Insertion and deletion rules:** deleting an entity from the superclass deletes it from all subclasses. Inserting an entity in the superclass of a total specialization means that it must be inserted in at least one subclass.
- **Hierarchy:** every subclass has only one superclass. **Lattice:** a subclass can have more than one (a **shared subclass**), for example STUDENT_ASSISTANT of both STUDENT and EMPLOYEE. It inherits from both (**multiple inheritance**).

:::note Example 4 (Choosing the constraint)
**Question.** Give the disjointness and the completeness. (a) ACCOUNT into SAVINGS and CURRENT; the bank has no other accounts. (b) PERSON of a college into STUDENT and EMPLOYEE; visitors are also stored, and some employees study. (c) VEHICLE into CAR and TRUCK; buses are stored too.

**Solution.**

- (a) **Disjoint, total**
- (b) **Overlapping, partial**
- (c) **Disjoint, partial**
:::

:::note Common mistakes in this module
- Saying that a database and a DBMS are the same. The database is the data; the DBMS is the software.
- Mixing up schema and state. The schema changes rarely; the state changes with every update.
- Exchanging logical and physical data independence. A new index is a physical change; a new column is a logical change.
- Writing the cardinality on the wrong side. In WORKS_IN the N is on the side of TEACHER.
- Drawing a weak entity without the double rectangle, the double diamond and the partial key.
- Putting Marks in STUDENT. It is an attribute of the relationship ENROLS.
- Forgetting the double line for total participation.
- Confusing disjointness (d or o) with completeness (total or partial).
:::

# 1.13 Practice (with answers)

:::panel
1. "Age" is calculated from the date of birth. What type of attribute is it? **Answer:** Derived
2. The DBA moves a table to a faster disk and no program changes. Which independence is this? **Answer:** Physical data independence
3. A person can own many cars and a car has exactly one owner. Give the ratio and the participation of CAR. **Answer:** 1:N, total
4. A hotel numbers the rooms 101, 102 … in every one of its branches. Is ROOM weak or strong? **Answer:** Weak; the owner is BRANCH and the partial key is RoomNo
5. Which language is used to define a view? **Answer:** VDL (in SQL: CREATE VIEW)
6. Write the (min, max) pair of a player who must belong to exactly one team. **Answer:** (1, 1)
7. Who uses ready-made transactions: a casual or a naive user? **Answer:** A naive (parametric) user
8. MUSICIAN is divided into SINGER and GUITARIST, and some do both. Which letter is in the circle? **Answer:** o (overlapping)
:::

# Quick Revision

:::panel
- Database: related data with a purpose. DBMS: software to define, construct, manipulate and share.
- Characteristics: self-describing, program–data insulation, multiple views, sharing with transactions.
- Actors: DBA, designers, end users (casual, naive, sophisticated, standalone), analysts and programmers.
- Advantages: less redundancy, security, query processing, backup, integrity constraints and more.
- Data models: conceptual, representational, physical. Schema = intension; state = extension.
- Three schemas: external, conceptual, internal; logical and physical data independence.
- Languages: DDL, SDL, VDL, DML. DML is high-level or low-level.
- Attributes: simple or composite, single or multivalued, stored or derived; NULL.
- Relationship: degree, role, recursive; cardinality ratio and participation; (min, max).
- Weak entity: owner, identifying relationship, partial key, total participation.
- Specialization is top-down, generalization is bottom-up; d or o, total or partial.
:::

# 1.14 Important Exam Questions

:::panel
1. Define database and DBMS. Explain the main characteristics of the database approach.
2. Explain the advantages of using the DBMS approach. When should a DBMS not be used?
3. Explain the actors on the scene and the workers behind the scene.
4. Explain the categories of data models. Differentiate between schema and instance.
5. Explain the three-schema architecture with a neat diagram. What is data independence?
6. Explain the database languages and the DBMS interfaces.
7. Explain the component modules of a DBMS with a neat diagram.
8. Explain the types of attributes with examples.
9. Explain the cardinality ratio and the participation constraints with examples.
10. What is a weak entity type? Explain with an example.
11. Draw an ER diagram for a college (or library, bank, company) database and state the assumptions.
12. Explain specialization and generalization with the constraints on them.
:::

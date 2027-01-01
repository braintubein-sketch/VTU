---
code: BCS403
subject: Database Management Systems
scheme: VTU 2022 Scheme
module: 0
kind: simp
title: Most important questions with full answers
syllabus: These are the questions worth preparing first, chosen from the VTU syllabus and from the kind of questions asked in the VTU model papers. Every answer is written in full, with diagrams, tables, SQL with its result and solved examples. SIMP means super important. No list can promise the paper, so read the module notes too.
---

# Module 1: Introduction to Databases and ER Modelling

## Characteristics of the Database Approach :: Define database and DBMS. Explain the main characteristics of the database approach and how it differs from file processing. [10 marks]

@1 sec 1.1

**Characteristics of the database approach**

@1 sec 1.2

## Advantages of Using the DBMS Approach :: Explain the advantages of using the DBMS approach. When should a DBMS not be used? [10 marks]

@1 all 1.4

## Actors on the Scene and Workers behind the Scene :: Explain the actors on the scene and the workers behind the scene. [6 marks]

@1 all 1.3

## Three-Schema Architecture and Data Independence :: Explain the three-schema architecture with a neat diagram. What is data independence? Explain its types. [10 marks]

@1 all 1.7

## Component Modules of a DBMS :: Explain the component modules of a DBMS and their interaction with a neat diagram. [10 marks]

@1 all 1.9

## Entities, Attributes and Weak Entity Types :: Explain the types of attributes with examples. What is a weak entity type? [10 marks]

@1 sec 1.11.1

**Weak entity types**

@1 sec 1.11.4

## Structural Constraints and the ER Diagram of a College :: Explain the cardinality ratio and the participation constraint. Draw the ER diagram of a college database and state the assumptions. [10 marks]

@1 sec 1.11.3

**ER diagram of the college database**

@1 sec 1.11.6

## Specialization and Generalization :: Explain specialization and generalization with neat diagrams, and the constraints on them. [10 marks]

@1 all 1.12
@drop :::note Common mistakes

# Module 2: Relational Model and Relational Algebra

## Relational Model Concepts :: Define relation, tuple, attribute, domain, degree and cardinality. Explain the characteristics of relations. [8 marks]

@2 all 2.1

## Relational Model Constraints :: Explain the domain, key, entity integrity and referential integrity constraints with examples. [10 marks]

@2 all 2.2

## Update Operations and Constraint Violations :: Explain the update operations on relations and how the DBMS deals with constraint violations. [8 marks]

@2 all 2.3

## SELECT, PROJECT and the Set Operations :: Explain the unary operations SELECT, PROJECT and RENAME, and the set operations of relational algebra, with examples. [10 marks]

@2 sec 2.4.1

**PROJECT**

@2 sec 2.4.2

**Sequence of operations and RENAME**

@2 sec 2.4.3

**Operations from set theory**

@2 sec 2.5

## JOIN and DIVISION :: Explain the types of join and the division operation of relational algebra with examples. [10 marks]

@2 sec 2.6.1

**The DIVISION operation**

@2 sec 2.6.3

## Additional Relational Operations :: Explain the aggregate functions, grouping, recursive closure and outer joins of relational algebra. [8 marks]

@2 all 2.7

## Queries in Relational Algebra :: The college database has STUDENT(USN, SName, Sem, City, DeptNo), TEACHER(TId, TName, Salary, DeptNo, SeniorId), DEPARTMENT(DeptNo, DName, Building, HodId), COURSE(CCode, Title, Credits, DeptNo) and ENROL(USN, CCode, Marks). Write six queries on it in relational algebra, as given in the answer. [10 marks]

@2 sec 2.8

## ER-to-Relational Mapping :: Explain the steps of the ER-to-relational mapping algorithm with an example. [10 marks]

@2 sec 2.9

# Module 3: Normalization and SQL

## Informal Design Guidelines and Update Anomalies :: Explain the four informal design guidelines for relation schemas. What are insertion, deletion and modification anomalies? [10 marks]

@3 all 3.2

## Functional Dependencies and Closure :: Define functional dependency. Explain the inference rules, and find the closure and the candidate keys with an example. [10 marks]

@3 all 3.3

## First, Second and Third Normal Forms :: What is normalization? Explain 1NF, 2NF and 3NF with examples. [10 marks]

@3 sec 3.4

**First normal form (1NF)**

@3 sec 3.4.1

**Second normal form (2NF)**

@3 sec 3.4.2

**Third normal form (3NF)**

@3 sec 3.4.3

## Normalizing a Relation up to 3NF :: Give the general definitions of 2NF and 3NF. R(A, B, C, D, E, F) has the FDs AB → C, B → D, D → E, A → F: find its normal form and decompose it. Normalize a student result form. [10 marks]

@3 sec 3.4.4

## Boyce–Codd Normal Form :: Explain BCNF with an example. How does it differ from 3NF? [10 marks]

@3 all 3.5

## Fourth and Fifth Normal Forms :: Explain multivalued dependency and 4NF, and join dependency and 5NF, with examples. [10 marks]

@3 sec 3.6

**Join dependency and fifth normal form**

@3 sec 3.7

## Data Definition and Constraints in SQL :: Explain the data types and the CREATE TABLE command of SQL. How are constraints specified? Explain the schema change statements. [10 marks]

@3 sec 3.8

**Specifying constraints**

@3 sec 3.10

**Schema change statements**

@3 sec 3.9

## Retrieval Queries, INSERT, DELETE and UPDATE :: Explain the basic retrieval queries of SQL with examples. Explain the INSERT, DELETE and UPDATE statements. [10 marks]

@3 sec 3.11

**INSERT, DELETE and UPDATE**

@3 sec 3.12

# Module 4: Advanced SQL and Transaction Processing

## Nested Queries, Correlated Queries and EXISTS :: Explain nested queries, correlated nested queries and the EXISTS and NOT EXISTS functions of SQL with examples. [10 marks]

@4 sec 4.1.2

**Correlated nested queries**

@4 sec 4.1.3

**EXISTS, NOT EXISTS and UNIQUE**

@4 sec 4.1.4

## Joins, Aggregate Functions, GROUP BY and HAVING :: Explain the joined tables, the aggregate functions, and the GROUP BY and HAVING clauses with examples. [10 marks]

@4 sec 4.1.5

**Aggregate functions, GROUP BY and HAVING**

@4 sec 4.1.6

## Assertions and Triggers :: What are assertions and triggers in SQL? Explain with examples. [10 marks]

@4 all 4.2
@no 3

## Views in SQL :: What is a view? Explain how it is created, implemented and updated. [8 marks]

@4 all 4.3

## Need for Concurrency Control and Recovery :: Why are concurrency control and recovery needed? Explain the problems with examples. [10 marks]

@4 all 4.4

## Transaction States and ACID Properties :: Explain the states of a transaction with a neat diagram, the system log, and the ACID properties. [10 marks]

@4 sec 4.5

**Desirable properties of transactions (ACID)**

@4 sec 4.6

## Recoverable, Cascadeless and Strict Schedules :: What is a schedule? Explain schedules based on recoverability with examples. [8 marks]

@4 sec 4.7

## Serializability and the Precedence Graph :: Explain conflict serializability and its test with a precedence graph. Explain view serializability. [10 marks]

@4 all 4.8

# Module 5: Concurrency Control and NOSQL Databases

## Locks and the Two-Phase Locking Protocol :: Explain binary and shared/exclusive locks. Explain the two-phase locking protocol and its types. [10 marks]

@5 sec 5.1.1

**The two-phase locking protocol**

@5 sec 5.1.2

**Types of 2PL**

@5 sec 5.1.3

## Deadlock and Starvation :: What is deadlock? Explain wait-die, wound-wait, deadlock detection and starvation. [8 marks]

@5 sec 5.1.4

## Timestamp Ordering :: Explain the basic timestamp ordering algorithm, strict timestamp ordering and Thomas's write rule with an example. [10 marks]

@5 all 5.2

## Multiversion and Validation Techniques :: Explain the multiversion concurrency control techniques and the validation (optimistic) technique. [10 marks]

@5 all 5.3

**Validation (optimistic) technique and snapshot isolation**

@5 sec 5.4

## Multiple Granularity Locking :: What is the granularity of data items? Explain multiple granularity locking with the intention locks and the compatibility table. [10 marks]

@5 all 5.5

## NOSQL Systems and the CAP Theorem :: What are NOSQL systems? Explain their characteristics and categories. Explain the CAP theorem. [10 marks]

@5 sec 5.6

**The CAP theorem**

@5 sec 5.7

## MongoDB :: Explain the data model, the CRUD operations and the distributed characteristics of MongoDB. [10 marks]

@5 all 5.8

## Graph Databases and Neo4j :: Explain graph databases, the data model of Neo4j and the Cypher query language with examples. [8 marks]

@5 all 5.11
@drop :::note Common mistakes

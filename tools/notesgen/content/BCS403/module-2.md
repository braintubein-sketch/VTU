---
code: BCS403
subject: Database Management Systems
scheme: VTU 2022 Scheme
module: 2
title: Relational Model and Relational Algebra
syllabus: Relational model: relational model concepts, relational model constraints and relational database schemas, update operations, transactions, and dealing with constraint violations. Relational algebra: unary and binary relational operations, additional relational operations (aggregate, grouping, etc.), examples of queries in relational algebra. Mapping conceptual design into a logical design: relational database design using ER-to-relational mapping. (Texts: 1. Ramez Elmasri and Shamkant B. Navathe, Fundamentals of Database Systems, 7th edition; 2. Ramakrishnan and Gehrke, Database Management Systems, 3rd edition)
---

# 2.1 Relational Model Concepts

The **relational model** was given by E. F. Codd in 1970. It represents a database as a collection of **relations**. A relation looks like a table of values, and it is based on the mathematical theory of sets.

:::fig The parts of a relation
type: draw
size: 460 139
text 104 115 "STUDENT" left bold size=8
text 68 115 "relation name" right italic size=6.8
arrow 70 117.6 100 117.6 thin
poly 104 92.6 144 92.6 144 107.6 104 107.6 thin fill=blue
text 124 97.7 "USN" center size=6.8
poly 144 92.6 198 92.6 198 107.6 144 107.6 thin fill=blue
text 171 97.7 "SName" center size=6.8
poly 198 92.6 238 92.6 238 107.6 198 107.6 thin fill=blue
text 218 97.7 "Sem" center size=6.8
poly 238 92.6 302 92.6 302 107.6 238 107.6 thin fill=blue
text 270 97.7 "City" center size=6.8
poly 302 92.6 350 92.6 350 107.6 302 107.6 thin fill=blue
text 326 97.7 "DeptNo" center size=6.8
poly 104 77.6 144 77.6 144 92.6 104 92.6 thin fill=white
text 124 82.7 "S1" center size=6.8
poly 144 77.6 198 77.6 198 92.6 144 92.6 thin fill=white
text 171 82.7 "Ravi" center size=6.8
poly 198 77.6 238 77.6 238 92.6 198 92.6 thin fill=white
text 218 82.7 "4" center size=6.8
poly 238 77.6 302 77.6 302 92.6 238 92.6 thin fill=white
text 270 82.7 "Mysuru" center size=6.8
poly 302 77.6 350 77.6 350 92.6 302 92.6 thin fill=white
text 326 82.7 "10" center size=6.8
poly 104 62.6 144 62.6 144 77.6 104 77.6 thin fill=white
text 124 67.7 "S2" center size=6.8
poly 144 62.6 198 62.6 198 77.6 144 77.6 thin fill=white
text 171 67.7 "Sana" center size=6.8
poly 198 62.6 238 62.6 238 77.6 198 77.6 thin fill=white
text 218 67.7 "4" center size=6.8
poly 238 62.6 302 62.6 302 77.6 238 77.6 thin fill=white
text 270 67.7 "Hubli" center size=6.8
poly 302 62.6 350 62.6 350 77.6 302 77.6 thin fill=white
text 326 67.7 "10" center size=6.8
poly 104 47.6 144 47.6 144 62.6 104 62.6 thin fill=white
text 124 52.7 "S3" center size=6.8
poly 144 47.6 198 47.6 198 62.6 144 62.6 thin fill=white
text 171 52.7 "Tarun" center size=6.8
poly 198 47.6 238 47.6 238 62.6 198 62.6 thin fill=white
text 218 52.7 "4" center size=6.8
poly 238 47.6 302 47.6 302 62.6 238 62.6 thin fill=white
text 270 52.7 "Mysuru" center size=6.8
poly 302 47.6 350 47.6 350 62.6 302 62.6 thin fill=white
text 326 52.7 "20" center size=6.8
text 300 127 "attributes (degree = 5)" center italic size=6.8
arrow 280 123.6 230 109.6 thin
arrow 300 123.6 300 109.6 thin
text 392 75 "tuples" left italic size=6.8
arrow 388 77.6 353 84.6 thin
arrow 388 77.6 353 69.6 thin
arrow 388 77.6 353 54.6 thin
text 124 29 "primary key" center italic size=6.8
arrow 124 36.6 124 46.6 thin
text 330 29 "foreign key" center italic size=6.8
arrow 328 36.6 326 46.6 thin
text 225 7 "every value comes from the domain of its attribute" center size=6.8
:::

| Term of the model | Informal word | In the college database |
|---|---|---|
| Relation | Table | STUDENT |
| Tuple | Row | (S1, Ravi, 4, Mysuru, 10) |
| Attribute | Column heading | City |
| Domain | Data type and allowed values | Sem: whole numbers from 1 to 8 |
| Degree (arity) | Number of columns | 5 |
| Cardinality | Number of rows | 6 |

- A **domain** D is a set of **atomic** values. It has a name, a data type and a format.
- A **relation schema** R(A_{1}, A_{2}, …, A_{n}) has a name R and a list of attributes. For example STUDENT(USN, SName, Sem, City, DeptNo) has the degree 5.
- A **relation (state)** r(R) is a set of n-tuples. It is a subset of the Cartesian product of the domains:

**r(R) ⊆ dom(A_{1}) × dom(A_{2}) × … × dom(A_{n})**

- t[A_{i}] or t.A_{i} is the value of the attribute A_{i} in the tuple t.

## 2.1.1 Characteristics of relations

1. **No order of the tuples:** a relation is a *set*. The rows may be shown in any order.
2. **Order of the values in a tuple:** the values follow the order of the attributes in the schema. (If each value is written with its attribute name, the order is not important.)
3. **Atomic values:** each value is a single value. Composite and multivalued attributes are not allowed. This is the **flat relational model** (first normal form).
4. **NULL values:** they mean *unknown*, *not available* or *does not apply*.
5. **No duplicate tuples:** two rows cannot be the same in all columns.
6. **Meaning:** each tuple is a **fact**. The schema is a declaration (an assertion) about entities or relationships.

# 2.2 Relational Model Constraints

Constraints are restrictions on the values of a database state. There are three categories:

- **Inherent (implicit)** constraints of the model, for example "no duplicate tuples".
- **Schema-based (explicit)** constraints, written in the DDL. These are discussed here.
- **Application-based (semantic)** constraints or business rules, checked by programs, triggers or assertions. Example: "the salary of a teacher must not be higher than that of the head".

## 2.2.1 Domain, key and NULL constraints

**1. Domain constraint:** the value of an attribute must be an atomic value of its domain. Sem = 'four' is not allowed.

**2. Key constraint**

- **Superkey:** a set of attributes SK such that no two tuples have the same value of SK. {USN, SName} is a superkey.
- **Key (candidate key):** a **minimal** superkey: if any attribute is removed, it is no longer a superkey. {USN} is a key.
- **Primary key:** the candidate key that is chosen to identify the tuples. It is **underlined**. The others are **unique** or alternate keys.

:::note Example 1 (Superkeys and candidate keys)
**Question.** CAR(RegNo, EngineNo, Model, Year). RegNo is unique and EngineNo is unique. Find the candidate keys and the number of superkeys.

**Solution.** Candidate keys: {RegNo} and {EngineNo}.

A superkey must contain RegNo or EngineNo. Model and Year may be present or not.

All subsets of 4 attributes: 2^{4} = 16. Subsets with neither RegNo nor EngineNo: 2^{2} = 4.

Superkeys = 16 − 4 = **12**.
:::

**3. Constraint on NULL:** an attribute can be declared NOT NULL, for example SName.

## 2.2.2 Entity integrity, referential integrity and foreign keys

- A **relational database schema** is a set of relation schemas together with a set of integrity constraints. A state is **valid** if it satisfies all the constraints.
- **Entity integrity:** no **primary key** value can be NULL, because it identifies the tuple.
- **Referential integrity:** a tuple that refers to another relation must refer to an **existing** tuple there.

**Foreign key:** a set of attributes FK in R_{1} is a foreign key that refers to R_{2} if

1. the attributes of FK have the same domains as the primary key PK of R_{2}, and
2. each value of FK in R_{1} either **occurs as a value of PK** in some tuple of R_{2}, or is **NULL**.

R_{1} is the **referencing** relation and R_{2} the **referenced** relation. A foreign key can refer to its own relation: SeniorId in TEACHER refers to TId.

:::fig Schema diagram of the college database with its foreign keys
type: draw
size: 460 245.4
text 104 233.4 "DEPARTMENT" left bold size=7.2
poly 104 214 156 214 156 229 104 229 thin fill=cream
text 130 219.1 "DeptNo" center size=6.8
line 118.3 216.5 141.7 216.5 thin
poly 156 214 208 214 208 229 156 229 thin fill=white
text 182 219.1 "DName" center size=6.8
poly 208 214 260 214 260 229 208 229 thin fill=white
text 234 219.1 "Building" center size=6.8
poly 260 214 312 214 312 229 260 229 thin fill=white
text 286 219.1 "HodId" center size=6.8
text 104 187.4 "TEACHER" left bold size=7.2
poly 104 168 156 168 156 183 104 183 thin fill=cream
text 130 173.1 "TId" center size=6.8
line 124.2 170.5 135.8 170.5 thin
poly 156 168 208 168 208 183 156 183 thin fill=white
text 182 173.1 "TName" center size=6.8
poly 208 168 260 168 260 183 208 183 thin fill=white
text 234 173.1 "Salary" center size=6.8
poly 260 168 312 168 312 183 260 183 thin fill=white
text 286 173.1 "DeptNo" center size=6.8
poly 312 168 364 168 364 183 312 183 thin fill=white
text 338 173.1 "SeniorId" center size=6.8
text 104 135.4 "STUDENT" left bold size=7.2
poly 104 116 156 116 156 131 104 131 thin fill=cream
text 130 121.1 "USN" center size=6.8
line 124.2 118.5 135.8 118.5 thin
poly 156 116 208 116 208 131 156 131 thin fill=white
text 182 121.1 "SName" center size=6.8
poly 208 116 260 116 260 131 208 131 thin fill=white
text 234 121.1 "Sem" center size=6.8
poly 260 116 312 116 312 131 260 131 thin fill=white
text 286 121.1 "City" center size=6.8
poly 312 116 364 116 364 131 312 131 thin fill=white
text 338 121.1 "DeptNo" center size=6.8
text 104 87.4 "COURSE" left bold size=7.2
poly 104 68 156 68 156 83 104 83 thin fill=cream
text 130 73.1 "CCode" center size=6.8
line 120.2 70.5 139.8 70.5 thin
poly 156 68 208 68 208 83 156 83 thin fill=white
text 182 73.1 "Title" center size=6.8
poly 208 68 260 68 260 83 208 83 thin fill=white
text 234 73.1 "Credits" center size=6.8
poly 260 68 312 68 312 83 260 83 thin fill=white
text 286 73.1 "DeptNo" center size=6.8
text 104 39.4 "ENROL" left bold size=7.2
poly 104 20 156 20 156 35 104 35 thin fill=cream
text 130 25.1 "USN" center size=6.8
line 124.2 22.5 135.8 22.5 thin
poly 156 20 208 20 208 35 156 35 thin fill=cream
text 182 25.1 "CCode" center size=6.8
line 172.2 22.5 191.8 22.5 thin
poly 208 20 260 20 260 35 208 35 thin fill=white
text 234 25.1 "Marks" center size=6.8
line 286 214 286 208 navy
line 286 208 84 208 navy
line 84 208 84 175.5 navy
arrow 84 175.5 104 175.5 navy
line 338 168 338 156 navy
line 338 156 84 156 navy
line 84 156 84 175.5 navy
line 286 168 286 162 red
line 286 162 28 162 red
line 28 162 28 221.5 red
arrow 28 221.5 104 221.5 red
line 338 116 338 110 red
line 338 110 28 110 red
line 28 110 28 221.5 red
line 286 68 286 62 red
line 286 62 28 62 red
line 28 62 28 221.5 red
line 130 20 130 14 navy
line 130 14 48 14 navy
line 48 14 48 123.5 navy
arrow 48 123.5 104 123.5 navy
line 182 20 182 7 navy
line 182 7 66 7 navy
line 66 7 66 75.5 navy
arrow 66 75.5 104 75.5 navy
:::

- **Other types:** *state constraints* limit a valid state. *Transition constraints* limit the change, for example "a salary can only increase".

# 2.3 Update Operations and Constraint Violations

There are three basic operations that change a state: **insert, delete** and **update**. They must not violate the constraints.

| Operation | Constraints that can be violated |
|---|---|
| **Insert** | Domain, key, entity integrity, referential integrity: all four |
| **Delete** | Referential integrity only |
| **Update (modify)** | Of a normal attribute: domain only. Of a primary key: like a delete and an insert. Of a foreign key: referential integrity |

**What can be done if a violation occurs?**

For **insert**, the operation is rejected and the reason is given. For **delete** there are three options:

1. **Restrict:** reject the deletion.
2. **Cascade:** delete also the tuples that refer to the deleted tuple.
3. **Set null or set default:** change the foreign key values to NULL or to a default value. It is not possible if the foreign key is part of the primary key.

:::note Example 2 (Which constraint is violated?)
**Question.** What happens with each operation on the college database? (a) Insert (S1, Yash, 2, Hubli, 10) into STUDENT. (b) Insert (NULL, Yash, 2, Hubli, 10). (c) Insert (S7, Yash, 2, Hubli, 50). (d) Insert (S7, Yash, two, Hubli, 10). (e) Delete course C1. (f) Change the DeptNo of T5 to 30. (g) Change the DeptNo of T5 to 40.

**Solution.**

- (a) **Key constraint** violated: S1 exists already.
- (b) **Entity integrity** violated: the primary key is NULL.
- (c) **Referential integrity** violated: there is no department 50.
- (d) **Domain constraint** violated: Sem must be a number.
- (e) **Referential integrity** violated: three tuples of ENROL refer to C1. Restrict rejects it; cascade deletes these three tuples too.
- (f) Accepted: department 30 exists.
- (g) **Referential integrity** violated: there is no department 40.
:::

**Transaction:** a running program that contains some operations such as reading, inserting, deleting and updating. At its end the database must be in a **valid state**. It is one atomic unit of work. Transactions are explained in module 4.

# 2.4 Unary Relational Operations: SELECT and PROJECT

**Relational algebra** is the basic set of operations of the relational model. Each operation takes one or two relations and gives a **new relation**, so operations can be put one after another (**closure**). It is the formal basis for queries, and it is used inside the DBMS for query optimization.

:::fig The operations of relational algebra
type: draw
size: 460 85.6
poly 13 61.6 143 61.6 143 79.6 13 79.6 thin fill=blue
text 78 67.9 "Unary operations" center size=7.4
poly 160 61.6 290 61.6 290 79.6 160 79.6 thin fill=cream
text 225 67.9 "Binary operations" center size=7.4
poly 307 61.6 437 61.6 437 79.6 307 79.6 thin fill=green
text 372 67.9 "Additional operations" center size=7.4
text 78 46 "SELECT: chooses rows" center size=6.8
text 78 33 "PROJECT: chooses columns" center size=6.8
text 78 20 "RENAME: new names" center size=6.8
text 225 46 "UNION, INTERSECTION, MINUS" center size=6.8
text 225 33 "CARTESIAN PRODUCT" center size=6.8
text 225 20 "JOIN" center size=6.8
text 225 7 "DIVISION" center size=6.8
text 372 46 "aggregate functions, grouping" center size=6.8
text 372 33 "generalized projection" center size=6.8
text 372 20 "recursive closure" center size=6.8
text 372 7 "OUTER JOIN, OUTER UNION" center size=6.8
:::

## 2.4.1 SELECT (σ)

**σ_{condition}(R)** chooses the tuples that satisfy a condition. It is a **horizontal** selection of rows.

- The condition uses =, <, ≤, >, ≥, ≠ and AND, OR, NOT.
- The result has the same degree as R and not more tuples than R.
- It is **commutative:** σ_{c1}(σ_{c2}(R)) = σ_{c2}(σ_{c1}(R)) = σ_{c1 AND c2}(R).

*Example:* students of semester 4 who live in Mysuru:

σ_{Sem = 4 AND City = 'Mysuru'}(STUDENT)

| USN | SName | Sem | City | DeptNo |
|---|---|---|---|---|
| S1 | Ravi | 4 | Mysuru | 10 |
| S3 | Tarun | 4 | Mysuru | 20 |
| S6 | Waqar | 4 | Mysuru | 10 |

## 2.4.2 PROJECT (π)

**π_{attribute list}(R)** chooses columns. It is a **vertical** selection.

- **Duplicates are removed**, because the result is a set.
- π_{L1}(π_{L2}(R)) = π_{L1}(R), if L2 contains all the attributes of L1. It is **not** commutative.

*Example:* π_{City, DeptNo}(STUDENT) has only **5** tuples. (Mysuru, 10) belongs to S1 and S6, but it appears once.

| City | DeptNo |
|---|---|
| Mysuru | 10 |
| Hubli | 10 |
| Mysuru | 20 |
| Bengaluru | 20 |
| Hubli | 30 |

## 2.4.3 Sequence of operations and RENAME (ρ)

The names of the semester 4 students of department 10 can be written in one line (**in-line expression**):

π_{SName}(σ_{Sem = 4 AND DeptNo = 10}(STUDENT))

or in steps with intermediate relations:

- TEMP ← σ_{Sem = 4 AND DeptNo = 10}(STUDENT)
- RESULT(Student) ← π_{SName}(TEMP)

The result is Ravi, Sana, Waqar.

**RENAME:** ρ_{S(B1, B2, …, Bn)}(R) renames the relation to S and the attributes to B1 … Bn. ρ_{S}(R) renames only the relation, and ρ_{(B1, …, Bn)}(R) only the attributes.

# 2.5 Operations from Set Theory

UNION, INTERSECTION and MINUS need two relations that are **union compatible (type compatible)**: they have the same degree, and the corresponding attributes have the same domain.

| Operation | Result |
|---|---|
| R ∪ S | Tuples in R or in S or in both; duplicates are removed |
| R ∩ S | Tuples in both R and S |
| R − S | Tuples in R but not in S |

- ∪ and ∩ are commutative and associative. **MINUS is not commutative.**
- R ∩ S = (R ∪ S) − (R − S) − (S − R)

:::note Example 3 (Set operations)
**Question.** Let A be the students of course C1 and B the students of course C4. Find A ∪ B, A ∩ B and A − B, and the students without any course.

**Solution.**

- A ← π_{USN}(σ_{CCode = 'C1'}(ENROL)) = {S1, S2, S3}
- B ← π_{USN}(σ_{CCode = 'C4'}(ENROL)) = {S3, S4}
- A ∪ B = **{S1, S2, S3, S4}**, A ∩ B = **{S3}**, A − B = **{S1, S2}**
- Without any course: π_{USN}(STUDENT) − π_{USN}(ENROL) = **{S6}**
:::

**CARTESIAN PRODUCT (×)**, also called cross product: every tuple of R is combined with every tuple of S. If R has n attributes and p tuples, and S has m attributes and q tuples, then R × S has **n + m attributes and p × q tuples**.

*Example:* STUDENT × DEPARTMENT has 5 + 4 = 9 attributes and 6 × 3 = 18 tuples. Most of them have no meaning. Only the tuples with equal department numbers are useful, so a SELECT follows. This pair of operations is so common that it has its own name: **JOIN**.

# 2.6 Binary Operations: JOIN and DIVISION

## 2.6.1 JOIN

**R ⋈_{condition} S** combines related tuples of two relations. It is the same as σ_{condition}(R × S).

| Type | Meaning |
|---|---|
| **THETA JOIN** | The condition uses any of =, <, ≤, >, ≥, ≠ |
| **EQUIJOIN** | Only = is used. The result has one or more pairs of columns with the same values |
| **NATURAL JOIN** (*) | An equijoin on all the attributes with the **same name**; the second copy is removed |

- Tuples without a partner, or with NULL in the join attribute, do **not** appear. So these joins are **inner joins**.
- The **join selectivity** is (size of the result) ÷ (p × q), a number between 0 and 1.

*Example:* the name of the head of every department:

π_{DName, TName}(DEPARTMENT ⋈_{HodId = TId} TEACHER)

| DName | TName |
|---|---|
| CSE | Anil |
| ECE | Deepa |
| Civil | Farah |

*Natural join:* STUDENT * DEPARTMENT joins on DeptNo and gives 6 tuples with 5 + 4 − 1 = 8 attributes.

## 2.6.2 A complete set of operations

The set **{σ, π, ∪, ρ, −, ×}** is **complete**: every other operation can be written with these six. For example:

- R ∩ S = (R ∪ S) − ((R − S) ∪ (S − R))
- R ⋈_{c} S = σ_{c}(R × S)

## 2.6.3 DIVISION (÷)

Division answers queries with the word **"all"**. Let R(Z) and S(X) be relations with X ⊆ Z, and Y = Z − X. Then **T(Y) = R ÷ S** contains every value y that appears in R together with **every** tuple of S.

T_{1} ← π_{Y}(R); T_{2} ← π_{Y}((S × T_{1}) − R); T ← T_{1} − T_{2}

:::note Example 4 (Division: who takes all the courses?)
**Question.** Find the names of the students who take **all** the courses offered by department 10.

**Solution.**

- CS ← π_{CCode}(σ_{DeptNo = 10}(COURSE)) = {C1, C2, C3}
- SC ← π_{USN, CCode}(ENROL)
- ALLC ← SC ÷ CS

S1 has C1, C2 and C3. S2 has only C1 and C3. S3 has only C1, and S4 has only C2. So ALLC = {S1}.

- RESULT ← π_{SName}(ALLC * STUDENT) = **Ravi**
:::

## 2.6.4 Query trees

A **query tree** shows a relational algebra expression. The leaf nodes are the relations, and the internal nodes are the operations. An operation is executed when its operands are ready.

:::fig Query tree: names of the students who take the course Databases
type: draw
size: 460 174
poly 170 150 280 150 280 168 170 168 thin fill=green
text 225 156.4 "PROJECT SName" center size=7.2
line 225 150 225 135 navy
poly 136 117 314 117 314 135 136 135 thin fill=cream
text 225 123.5 "JOIN on STUDENT.USN = ENROL.USN" center size=7
line 176 117 150 97 navy
line 290 117 340 97 navy
poly 51 79 229 79 229 97 51 97 thin fill=cream
text 140 85.5 "JOIN on COURSE.CCode = ENROL.CCode" center size=7
poly 315 79 385 79 385 97 315 97 thin fill=blue
text 350 85.4 "STUDENT" center size=7.2
line 100 79 86 59 navy
line 180 79 206 59 navy
poly 9 41 151 41 151 59 9 59 thin fill=pink
text 80 47.5 "SELECT Title = Databases" center size=7
poly 179 41 249 41 249 59 179 59 thin fill=blue
text 214 47.4 "ENROL" center size=7.2
line 80 41 80 25 navy
poly 45 7 115 7 115 25 45 25 thin fill=blue
text 80 13.4 "COURSE" center size=7.2
text 350 47.4 "leaves = relations" center italic size=6.8
text 350 34.4 "other nodes = operations" center italic size=6.8
text 350 21.4 "executed from the bottom to the top" center italic size=6.8
:::

# 2.7 Additional Relational Operations

**1. Generalized projection:** functions of attributes may be used in the projection list. For example, the yearly salary is given by π_{TName, 12 × Salary}(TEACHER).

**2. Aggregate functions and grouping**

_{grouping attributes} **ℑ** _{function list}(R)

The symbol ℑ is a script letter F. The functions are SUM, AVERAGE, MAXIMUM, MINIMUM and COUNT. The result has one tuple for each group. Without grouping attributes there is only one tuple. Duplicates are **not** removed before the function is applied.

*Example:* _{DeptNo} ℑ _{COUNT TId, AVERAGE Salary}(TEACHER)

| DeptNo | Count_TId | Average_Salary |
|---|---|---|
| 10 | 3 | 73333.33 |
| 20 | 2 | 70000 |
| 30 | 1 | 80000 |

ℑ _{COUNT TId, MAXIMUM Salary}(TEACHER) gives one tuple: (6, 90000).

**3. Recursive closure:** an operation applied to a recursive relationship, for example "all juniors of Anil at all levels". Level 1: T2, T3, T4, T6. Level 2: T5, whose senior is T4. Each level needs one more join, so the closure for any number of levels cannot be written in the basic algebra.

**4. OUTER JOIN:** it keeps tuples that have no partner, and fills the missing values with NULL.

- **Left outer join (⟕):** keeps every tuple of the left relation.
- **Right outer join (⟖):** keeps every tuple of the right relation.
- **Full outer join (⟗):** keeps the tuples of both.

*Example:* π_{SName, CCode}(σ_{Sem = 4}(STUDENT) ⟕ ENROL), joined on USN:

| SName | CCode |
|---|---|
| Ravi | C1 |
| Ravi | C2 |
| Ravi | C3 |
| Sana | C1 |
| Sana | C3 |
| Tarun | C1 |
| Tarun | C4 |
| Waqar | NULL |

With an inner join Waqar would be missing.

**5. OUTER UNION:** the union of two relations that are only *partially* compatible. The attributes that are not common get NULL.

# 2.8 Examples of Queries in Relational Algebra

:::note Example 5 (Queries on the college database)
**Q1. Names of the students who take the course 'Databases'.**

- D ← σ_{Title = 'Databases'}(COURSE)
- E ← D ⋈_{D.CCode = ENROL.CCode} ENROL
- RESULT ← π_{SName}(E ⋈_{E.USN = STUDENT.USN} STUDENT) = {Ravi, Sana, Tarun}

**Q2. Name of every teacher with the name of the senior.**

- S ← ρ_{S(SId, SeniorName)}(π_{TId, TName}(TEACHER))
- RESULT ← π_{TName, SeniorName}(TEACHER ⋈_{SeniorId = SId} S)
- (Bhavya, Anil), (Charan, Anil), (Deepa, Anil), (Eshan, Deepa), (Farah, Anil)

**Q3. Students who live in Mysuru or who got more than 80 marks in some course.**

- A ← π_{USN}(σ_{City = 'Mysuru'}(STUDENT)) = {S1, S3, S6}
- B ← π_{USN}(σ_{Marks > 80}(ENROL)) = {S1, S2, S3}
- RESULT ← A ∪ B = {S1, S2, S3, S6}

**Q4. Courses with two or more students.**

- C(CCode, N) ← _{CCode} ℑ _{COUNT USN}(ENROL)
- RESULT ← π_{CCode}(σ_{N ≥ 2}(C)) = {C1, C2, C3, C4}

**Q5. Teachers who are not heads of a department.**

- RESULT ← π_{TId}(TEACHER) − ρ_{(TId)}(π_{HodId}(DEPARTMENT)) = {T2, T3, T5}

**Q6. The highest salary without an aggregate function.**

- A ← ρ_{A(S1)}(π_{Salary}(TEACHER)); B ← ρ_{B(S2)}(π_{Salary}(TEACHER))
- LOW ← π_{S1}(A ⋈_{S1 < S2} B), the salaries that are lower than some other one
- RESULT ← A − ρ_{(S1)}(LOW) = {90000}
:::

# 2.9 ER-to-Relational Mapping

The conceptual schema is changed into a relational schema in seven steps.

| Step | What is mapped | Rule |
|---|---|---|
| **1** | Strong entity type | Make a relation with all the simple attributes; for a composite attribute take its simple parts. Choose the primary key |
| **2** | Weak entity type | Make a relation with its attributes **and** the primary key of the owner as foreign key. Primary key = owner key + partial key. Use CASCADE |
| **3** | Binary 1:1 relationship | Put the primary key of one relation as foreign key in the other. Choose the side with **total participation** |
| **4** | Binary 1:N relationship | Put the key of the 1-side as foreign key in the relation of the **N-side** |
| **5** | Binary M:N relationship | Make a **new relation** with both keys as foreign keys. Together they form the primary key. Add the attributes of the relationship |
| **6** | Multivalued attribute | Make a **new relation** with the attribute and the key of the entity. The primary key is the combination |
| **7** | N-ary relationship (n > 2) | Make a new relation with the keys of all the participating entity types |

**Other ways for step 3:** *merge* both entity types in one relation (if both participations are total), or make a *cross-reference* relation.

| ER model | Relational model |
|---|---|
| Entity type | Entity relation |
| 1:1 or 1:N relationship | Foreign key |
| M:N or n-ary relationship | Relationship relation with two or n foreign keys |
| Simple attribute | Attribute |
| Composite attribute | Set of simple attributes |
| Multivalued attribute | Relation and foreign key |
| Key attribute | Primary (or unique) key |

:::note Example 6 (Mapping the college ER diagram)
**Question.** Map the ER diagram of the college database (module 1) to relations. Add a multivalued attribute Phones to TEACHER.

**Solution.**

- **Step 1.** DEPARTMENT(DeptNo, DName, Building), TEACHER(TId, TName, Salary), STUDENT(USN, SName, Sem, City), COURSE(CCode, Title, Credits)
- **Step 2.** GUARDIAN(USN, GName, Relation, Phone); the primary key is {USN, GName}; USN refers to STUDENT
- **Step 3.** HEADS: DEPARTMENT has total participation, so add HodId and StartDate to DEPARTMENT; HodId refers to TEACHER
- **Step 4.** WORKS_IN: add DeptNo to TEACHER. MENTORS: add SeniorId to TEACHER. STUDIES_IN: add DeptNo to STUDENT. OFFERS: add DeptNo to COURSE
- **Step 5.** ENROL(USN, CCode, Marks); the primary key is {USN, CCode}
- **Step 6.** TEACHER_PHONE(TId, Phone); the primary key is {TId, Phone}
- **Step 7.** Not needed

The result has **seven** relations.
:::

**In SQL, a weak entity type looks like this:**

```sql
CREATE TABLE GUARDIAN (
  USN      CHAR(3),
  GName    VARCHAR(20),
  Relation VARCHAR(10),
  Phone    CHAR(10),
  PRIMARY KEY (USN, GName),
  FOREIGN KEY (USN) REFERENCES STUDENT(USN) ON DELETE CASCADE );
```

**Total participation of the N-side** is enforced with NOT NULL: if every student must belong to a department, write `DeptNo INT NOT NULL`. In an M:N relationship total participation needs a trigger or an assertion.

## 2.9.1 Mapping of specialization and generalization

Let the superclass C have the key k and m subclasses S_{1} … S_{m}.

| Option | Relations | Suitable for |
|---|---|---|
| **8A** | One for the superclass and one for each subclass (with key k) | All types |
| **8B** | Only one for each subclass, with all the inherited attributes | **Total** (and disjoint) |
| **8C** | One single relation with a **type attribute** | **Disjoint**; many NULL values |
| **8D** | One single relation with a **Boolean flag** for each subclass | **Overlapping** |

*Example (8A):* EMPLOYEE(EmpId, Name, JobType), TEACHER(EmpId, Subject), LIBRARIAN(EmpId, Section), LAB_STAFF(EmpId, LabName). EmpId is the primary key everywhere, and in the subclasses it is also a foreign key.

:::note Common mistakes in this module
- Calling every superkey a key. A key must be minimal.
- Saying that a foreign key cannot be NULL. It can, if it is not part of the primary key and not declared NOT NULL.
- Exchanging the referencing and the referenced relation.
- Exchanging SELECT and PROJECT. SELECT (σ) chooses rows; PROJECT (π) chooses columns. The SELECT of SQL is a projection.
- Keeping duplicate tuples after a projection.
- Using union with relations that are not type compatible.
- Putting the foreign key on the 1-side in a 1:N relationship. It belongs on the N-side.
- Using a join for a query with "all". It needs the division.
:::

# 2.10 Practice (with answers)

:::panel
1. R has 4 attributes and 20 tuples, S has 3 attributes and 10 tuples. Find the degree and the cardinality of R × S. **Answer:** 7 and 200
2. EMP(EId, Email, Name), where EId and Email are unique. How many superkeys? **Answer:** 8 − 2 = 6
3. Is entity integrity violated by inserting (S1, NULL, 60) into ENROL? **Answer:** Yes; CCode is part of the primary key
4. Write the query: titles of the courses with 4 credits. **Answer:** π_{Title}(σ_{Credits = 4}(COURSE)); Databases, Signals
5. Find the number of tuples of TEACHER ⋈_{TEACHER.DeptNo = COURSE.DeptNo} COURSE. **Answer:** 3 × 3 + 2 × 1 + 1 × 1 = 12
6. R ∪ S has 12 tuples, R has 8 and S has 7. Find R ∩ S. **Answer:** 3 tuples
7. An ER diagram has 4 strong entity types, 1 weak, two M:N relationships, three 1:N and one multivalued attribute. How many relations? **Answer:** 4 + 1 + 2 + 1 = 8
8. Which mapping option fits an overlapping specialization in a single table? **Answer:** 8D, with Boolean flags
:::

# Quick Revision

:::panel
- Relation = set of tuples; degree = columns; cardinality = rows.
- Superkey, candidate key, primary key. Entity integrity: no NULL in a primary key.
- Referential integrity: a foreign key is NULL or exists in the referenced relation.
- Insert can violate four constraints, delete only referential integrity. Options: restrict, cascade, set null.
- σ rows, π columns (no duplicates), ρ rename.
- ∪, ∩, − need type compatibility. × gives n + m attributes and p × q tuples.
- Theta, equi and natural join. Division for "all".
- Complete set: σ, π, ∪, ρ, −, ×.
- ℑ for aggregate functions; outer joins keep tuples without a partner.
- Mapping: strong, weak, 1:1, 1:N (key to the N-side), M:N (new relation), multivalued (new relation), n-ary.
:::

# 2.11 Important Exam Questions

:::panel
1. Define relation, tuple, attribute, domain, degree and cardinality with an example. Explain the characteristics of relations.
2. Explain the schema-based constraints of the relational model: domain, key, entity integrity and referential integrity.
3. Explain the update operations and how the DBMS deals with constraint violations.
4. Explain the unary operations SELECT, PROJECT and RENAME with examples.
5. Explain the set operations of relational algebra with examples.
6. Explain the types of join with examples. What is an outer join?
7. Explain the division operation with an example.
8. Explain aggregate functions and grouping in relational algebra.
9. Write relational algebra expressions for given queries on a database schema.
10. Explain the steps of the ER-to-relational mapping with an example.
11. Explain the mapping of specialization and generalization to relations.
:::

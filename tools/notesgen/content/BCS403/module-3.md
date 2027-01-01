---
code: BCS403
subject: Database Management Systems
scheme: VTU 2022 Scheme
module: 3
title: Normalization and SQL
syllabus: Normalization: database design theory – informal design guidelines for relation schemas, functional dependencies, normal forms based on primary keys, second and third normal forms, Boyce–Codd normal form, multivalued dependency and fourth normal form, join dependencies and fifth normal form. SQL: data definition and data types, schema change statements, specifying constraints, retrieval queries, INSERT, DELETE and UPDATE statements, additional features of SQL. (Texts: 1. Ramez Elmasri and Shamkant B. Navathe, Fundamentals of Database Systems, 7th edition; 2. Ramakrishnan and Gehrke, Database Management Systems, 3rd edition)
---

# 3.1 Introduction to Normalization

A good database design has relations that are easy to understand and that store each fact **once**. **Normalization** is a method to test a relation schema and to break it into better ones. There are two levels of goodness:

- the **logical (conceptual) level:** how clearly the users can understand the meaning of the relations;
- the **implementation (storage) level:** how the tuples are stored and updated.

The design can be **bottom-up** (design by synthesis, from the single attributes) or **top-down** (design by analysis: start with groups of attributes from the ER diagram and decompose them). The goals are **information preservation** and **minimum redundancy**.

# 3.2 Informal Design Guidelines for Relation Schemas

## 3.2.1 Guideline 1: clear meaning of the attributes

Design a relation schema so that its meaning can be explained easily. Do not put attributes of several entity types and relationship types into one relation.

*Bad example:* RESULT_ALL(USN, CCode, Marks, SName, City, Title). It mixes the student, the course and the enrolment.

## 3.2.2 Guideline 2: no redundancy and no update anomalies

Look at this relation, in which teachers and departments are joined:

| TId | TName | DeptNo | DName | Building |
|---|---|---|---|---|
| T1 | Anil | 10 | CSE | Block A |
| T2 | Bhavya | 10 | CSE | Block A |
| T3 | Charan | 10 | CSE | Block A |
| T4 | Deepa | 20 | ECE | Block B |

The name and the building of department 10 are stored three times. This wastes space and causes **update anomalies**:

| Anomaly | What goes wrong |
|---|---|
| **Insertion** | A new teacher needs the correct data of the department again; a mistake makes the data inconsistent. A new department without teachers cannot be stored, because TId (the key) would be NULL |
| **Deletion** | If Deepa, the last teacher of ECE, is deleted, the data of the department ECE is lost |
| **Modification** | If CSE moves to Block D, three tuples must be changed. If one is forgotten, the data is inconsistent |

Design the base relations so that no anomalies are present. If there are any, note them clearly and make sure that the programs handle them.

## 3.2.3 Guideline 3: few NULL values

NULLs waste space, make joins and aggregate functions difficult, and have several meanings. If only 10% of the teachers have an office, do not put OfficeNo in TEACHER. Make a relation TEACHER_OFFICE(TId, OfficeNo).

## 3.2.4 Guideline 4: no spurious tuples

Design relations so that they can be joined with equality conditions on attributes that are **(primary key, foreign key) pairs**. Otherwise a join can give **spurious tuples**: tuples that are not true.

:::note Example 1 (Spurious tuples)
**Question.** WORK(Name, Project, City) has the tuples (Anu, P1, Hubli) and (Bala, P2, Hubli). It is split into A(Name, City) and B(Project, City). What does the natural join of A and B give?

**Solution.** A = {(Anu, Hubli), (Bala, Hubli)}, B = {(P1, Hubli), (P2, Hubli)}. The join on City gives

| Name | Project | City | True? |
|---|---|---|---|
| Anu | P1 | Hubli | Yes |
| Anu | P2 | Hubli | **Spurious** |
| Bala | P1 | Hubli | **Spurious** |
| Bala | P2 | Hubli | Yes |

There are more tuples, but *less* information: we no longer know who works on which project. City is neither a key of A nor of B.
:::

# 3.3 Functional Dependencies

A **functional dependency (FD)** X → Y between two sets of attributes of R means: for any two tuples t_{1} and t_{2} of a valid state,

**if t_{1}[X] = t_{2}[X], then t_{1}[Y] = t_{2}[Y]**

We say "X functionally determines Y" or "Y is functionally dependent on X". X is the left side (determinant) and Y the right side.

- An FD is a property of the **meaning** of the attributes. It must hold in **all** states. One state can show that an FD does *not* hold, but it cannot prove that it holds.
- If X is a candidate key, then X → Y for every set Y of R.
- X → Y does not say anything about Y → X.

*Examples:* USN → SName; CCode → {Title, Credits}; {USN, CCode} → Marks.

:::note Example 2 (Which FDs may hold?)
**Question.** A state of R(A, B, C) has the tuples (1, x, 5), (2, x, 5), (3, y, 5), (1, x, 7). Which of these cannot hold: A → B, B → A, A → C, B → C?

**Solution.**

- A → B: for A = 1 the value of B is always x. It **may hold**.
- B → A: B = x has A = 1 and A = 2. It **cannot hold**.
- A → C: A = 1 has C = 5 and C = 7. It **cannot hold**.
- B → C: B = x has C = 5 and C = 7. It **cannot hold**.
:::

## 3.3.1 Inference rules and closure

From a given set F of FDs, others can be derived with **Armstrong's rules**:

| Rule | Statement |
|---|---|
| Reflexive | If Y ⊆ X, then X → Y (a trivial FD) |
| Augmentation | If X → Y, then XZ → YZ |
| Transitive | If X → Y and Y → Z, then X → Z |
| Decomposition | If X → YZ, then X → Y and X → Z |
| Union | If X → Y and X → Z, then X → YZ |
| Pseudotransitive | If X → Y and WY → Z, then WX → Z |

The **closure X⁺** is the set of all attributes that are determined by X. Start with X⁺ = X. For each FD V → W with V ⊆ X⁺, add W. Repeat until nothing changes. **X is a superkey if X⁺ contains all the attributes of R.**

:::note Example 3 (Closure and candidate keys)
**Question.** R(A, B, C, D, E) with F = {A → BC, CD → E, B → D, E → A}. Find A⁺ and all the candidate keys.

**Solution.**

- A⁺ = {A} → add B, C (A → BC) → add D (B → D) → add E (CD → E) = {A, B, C, D, E}. So **A** is a key.
- E⁺: E → A, and A gives everything. So **E** is a key.
- {C, D}⁺: CD → E, and E gives everything. Neither C nor D alone is enough, so **CD** is a key.
- {B, C}⁺: B → D, then CD → E. So **BC** is a key.

Candidate keys: **A, E, BC, CD**. All the attributes are prime.
:::

# 3.4 Normal Forms Based on Primary Keys

**Normalization** is the process of analysing relation schemas with their FDs and primary keys, to reach minimum redundancy and minimum anomalies. Schemas that do not pass a test are **decomposed** into smaller ones. The **normal form** of a relation is the highest test that it passes.

Two properties of a good decomposition:

1. **Nonadditive (lossless) join:** no spurious tuples are made when the parts are joined. This property is **compulsory**.
2. **Dependency preservation:** each FD can be checked in one of the parts. This property is wished for, but sometimes given up.

*Test for the lossless join of a decomposition into two parts R_{1} and R_{2}:* the common attributes must be a key of R_{1} or of R_{2}, that is, (R_{1} ∩ R_{2}) → (R_{1} − R_{2}) or (R_{1} ∩ R_{2}) → (R_{2} − R_{1}).

In practice, designs go up to 3NF, BCNF or at most 4NF. Storing the join of higher normal form relations as a base relation, for speed, is called **denormalization**.

- **Prime attribute:** an attribute that is a member of *some candidate key*. All others are **nonprime**.

:::fig The normal forms: each one includes the earlier ones
type: draw
size: 460 173
poly 10 7 440 7 440 167 10 167 thin fill=grey
text 225 155.4 "1NF: atomic values" center bold size=7.2
poly 35 12 415 12 415 151 35 151 thin fill=blue
text 225 139.4 "2NF: no partial dependency" center bold size=7.2
poly 60 17 390 17 390 135 60 135 thin fill=cream
text 225 123.4 "3NF: no transitive dependency" center bold size=7.2
poly 85 22 365 22 365 119 85 119 thin fill=green
text 225 107.4 "BCNF: each determinant is a superkey" center bold size=7.2
poly 110 27 340 27 340 103 110 103 thin fill=pink
text 225 91.4 "4NF: no nontrivial MVD" center bold size=7.2
poly 150 38 300 38 300 78 150 78 thin fill=lav
text 225 55.3 "5NF: join dependencies" center size=7.4
:::

## 3.4.1 First normal form (1NF)

**Every attribute must have only atomic (single) values.** Multivalued attributes, composite attributes and nested relations are not allowed.

*Example:* TEACHER(TId, TName, {Phones}) is not in 1NF. There are three ways to repair it:

1. Put the attribute in a **separate relation** with the primary key: TEACHER(TId, TName) and TEACHER_PHONE(TId, Phone). **This is the best way.**
2. Make one tuple for each phone: the key becomes {TId, Phone}. TName is repeated, so there is redundancy.
3. If the maximum number is known, for example 3, use Phone1, Phone2, Phone3. This gives NULLs and difficult queries.

For a **nested relation**, such as STUDENT(USN, SName, {RESULT(CCode, Marks)}), move the nested attributes into a new relation and add the primary key: STUDENT(USN, SName) and RESULT(USN, CCode, Marks).

## 3.4.2 Second normal form (2NF)

- **Full functional dependency:** X → Y is *full* if no attribute can be removed from X. {USN, CCode} → Marks is full.
- **Partial dependency:** some attribute can be removed from X. {USN, CCode} → SName is partial, because USN → SName.

**A relation is in 2NF if it is in 1NF and every nonprime attribute is fully functionally dependent on the primary key.**

If the primary key has only one attribute, the relation is automatically in 2NF.

:::fig Second normal form: removing partial dependencies
type: draw
size: 460 150
text 66 138 "RESULT_ALL" left bold size=7.2
poly 66 115.6 122 115.6 122 132.6 66 132.6 thin fill=cream
text 94 121.6 "USN" center size=6.9
line 88 118.7 100 118.7 thin
poly 122 115.6 178 115.6 178 132.6 122 132.6 thin fill=cream
text 150 121.6 "CCode" center size=6.9
line 140 118.7 160 118.7 thin
poly 178 115.6 234 115.6 234 132.6 178 132.6 thin fill=white
text 206 121.6 "Marks" center size=6.9
poly 234 115.6 296 115.6 296 132.6 234 132.6 thin fill=white
text 265 121.6 "SName" center size=6.9
poly 296 115.6 358 115.6 358 132.6 296 132.6 thin fill=white
text 327 121.6 "Title" center size=6.9
poly 358 115.6 420 115.6 420 132.6 358 132.6 thin fill=white
text 389 121.6 "Credits" center size=6.9
line 94 115.6 94 104.6 navy
line 150 115.6 150 104.6 navy
line 94 104.6 206 104.6 navy
arrow 206 104.6 206 115.6 navy
text 88 102 "FD1" right bold size=6.8
line 94 115.6 94 93.6 red
line 94 93.6 265 93.6 red
arrow 265 93.6 265 115.6 red
text 88 91 "FD2" right bold size=6.8
line 150 115.6 150 82.6 red
line 150 82.6 389 82.6 red
arrow 327 82.6 327 115.6 red
arrow 389 82.6 389 115.6 red
text 144 80 "FD3" right bold size=6.8
text 432 99.5 "1NF only" right italic size=7
arrow 225 74.1 225 54.1 thick
text 234 61.5 "2NF" left bold size=7.4
text 10 42 "ENROL" left bold size=7.2
poly 10 19.6 52 19.6 52 36.6 10 36.6 thin fill=cream
text 31 25.6 "USN" center size=6.9
line 25 22.7 37 22.7 thin
poly 52 19.6 94 19.6 94 36.6 52 36.6 thin fill=cream
text 73 25.6 "CCode" center size=6.9
line 63 22.7 83 22.7 thin
poly 94 19.6 138 19.6 138 36.6 94 36.6 thin fill=white
text 116 25.6 "Marks" center size=6.9
line 31 19.6 31 9.6 navy
line 73 19.6 73 9.6 navy
line 31 9.6 116 9.6 navy
arrow 116 9.6 116 19.6 navy
text 25 7 "" right bold size=6.8
text 164 42 "STUDENT" left bold size=7.2
poly 164 19.6 212 19.6 212 36.6 164 36.6 thin fill=cream
text 188 25.6 "USN" center size=6.9
line 182 22.7 194 22.7 thin
poly 212 19.6 264 19.6 264 36.6 212 36.6 thin fill=white
text 238 25.6 "SName" center size=6.9
line 188 19.6 188 9.6 navy
line 188 9.6 238 9.6 navy
arrow 238 9.6 238 19.6 navy
text 182 7 "" right bold size=6.8
text 292 42 "COURSE" left bold size=7.2
poly 292 19.6 340 19.6 340 36.6 292 36.6 thin fill=cream
text 316 25.6 "CCode" center size=6.9
line 306 22.7 326 22.7 thin
poly 340 19.6 390 19.6 390 36.6 340 36.6 thin fill=white
text 365 25.6 "Title" center size=6.9
poly 390 19.6 440 19.6 440 36.6 390 36.6 thin fill=white
text 415 25.6 "Credits" center size=6.9
line 316 19.6 316 9.6 navy
line 316 9.6 415 9.6 navy
arrow 365 9.6 365 19.6 navy
arrow 415 9.6 415 19.6 navy
text 310 7 "" right bold size=6.8
:::

*Repair:* make a new relation for each partial key with the attributes that depend on it. Keep a relation with the original key and the attributes that depend fully on it.

## 3.4.3 Third normal form (3NF)

- **Transitive dependency:** X → Y is transitive if there is a set Z that is neither a candidate key nor a subset of any key, and X → Z and Z → Y hold.

**A relation is in 3NF if it is in 2NF and no nonprime attribute is transitively dependent on the primary key.**

:::fig Third normal form: removing a transitive dependency
type: draw
size: 460 140
text 54 128 "TEACHER_DEPT" left bold size=7.2
poly 54 105.6 106 105.6 106 122.6 54 122.6 thin fill=cream
text 80 111.6 "TId" center size=6.9
line 74 108.7 86 108.7 thin
poly 106 105.6 166 105.6 166 122.6 106 122.6 thin fill=white
text 136 111.6 "TName" center size=6.9
poly 166 105.6 222 105.6 222 122.6 166 122.6 thin fill=white
text 194 111.6 "Salary" center size=6.9
poly 222 105.6 282 105.6 282 122.6 222 122.6 thin fill=white
text 252 111.6 "DeptNo" center size=6.9
poly 282 105.6 338 105.6 338 122.6 282 122.6 thin fill=white
text 310 111.6 "DName" center size=6.9
poly 338 105.6 400 105.6 400 122.6 338 122.6 thin fill=white
text 369 111.6 "Building" center size=6.9
line 80 105.6 80 94.6 navy
line 80 94.6 252 94.6 navy
arrow 136 94.6 136 105.6 navy
arrow 194 94.6 194 105.6 navy
arrow 252 94.6 252 105.6 navy
text 74 92 "FD1" right bold size=6.8
line 252 105.6 252 82.6 red
line 252 82.6 369 82.6 red
arrow 310 82.6 310 105.6 red
arrow 369 82.6 369 105.6 red
text 246 80 "FD2" right bold size=6.8
text 432 93.5 "2NF only" right italic size=7
arrow 225 74.1 225 54.1 thick
text 234 61.5 "3NF" left bold size=7.4
text 36 42 "TEACHER" left bold size=7.2
poly 36 19.6 80 19.6 80 36.6 36 36.6 thin fill=cream
text 58 25.6 "TId" center size=6.9
line 52 22.7 64 22.7 thin
poly 80 19.6 132 19.6 132 36.6 80 36.6 thin fill=white
text 106 25.6 "TName" center size=6.9
poly 132 19.6 184 19.6 184 36.6 132 36.6 thin fill=white
text 158 25.6 "Salary" center size=6.9
poly 184 19.6 236 19.6 236 36.6 184 36.6 thin fill=white
text 210 25.6 "DeptNo" center size=6.9
line 58 19.6 58 9.6 navy
line 58 9.6 210 9.6 navy
arrow 106 9.6 106 19.6 navy
arrow 158 9.6 158 19.6 navy
arrow 210 9.6 210 19.6 navy
text 52 7 "" right bold size=6.8
text 274 42 "DEPARTMENT" left bold size=7.2
poly 274 19.6 324 19.6 324 36.6 274 36.6 thin fill=cream
text 299 25.6 "DeptNo" center size=6.9
line 287 22.7 311 22.7 thin
poly 324 19.6 374 19.6 374 36.6 324 36.6 thin fill=white
text 349 25.6 "DName" center size=6.9
poly 374 19.6 428 19.6 428 36.6 374 36.6 thin fill=white
text 401 25.6 "Building" center size=6.9
line 299 19.6 299 9.6 navy
line 299 9.6 401 9.6 navy
arrow 349 9.6 349 19.6 navy
arrow 401 9.6 401 19.6 navy
text 293 7 "" right bold size=6.8
:::

TId → DeptNo and DeptNo → DName, Building. So DName and Building depend on TId *through* DeptNo.

*Repair:* make a new relation with the nonkey attribute (DeptNo) and the attributes that it determines.

## 3.4.4 General definitions with all the candidate keys

- **2NF:** every nonprime attribute is fully functionally dependent on **every key** of R.
- **3NF:** for every nontrivial FD X → A, either (a) **X is a superkey** of R, or (b) **A is a prime attribute**.

| Normal form | Test | Remedy |
|---|---|---|
| **1NF** | No multivalued attributes or nested relations | New relation for each of them |
| **2NF** | No nonkey attribute depends on a part of the primary key | Decompose: new relation for each partial key |
| **3NF** | No nonkey attribute depends on another nonkey attribute | Decompose: new relation for the nonkey attribute and the ones that it determines |

:::note Example 4 (Normalize up to 3NF)
**Question.** R(A, B, C, D, E, F) with the FDs AB → C, B → D, D → E, A → F. Find the key and the normal form. Decompose R into 3NF.

**Solution.**

- {A, B}⁺ = {A, B, C, D, E, F}. Neither A⁺ = {A, F} nor B⁺ = {B, D, E} is complete. The only key is **AB**. Nonprime: C, D, E, F.
- D depends only on B and F only on A: these are partial dependencies. So R is in **1NF** only.
- **2NF:** R1(A, B, C), R2(B, D, E), R3(A, F)
- R2 has B → D and D → E: a transitive dependency. Split it: R21(B, D), R22(D, E)
- **3NF:** R1(**A, B**, C), R21(**B**, D), R22(**D**, E), R3(**A**, F)

Every FD is kept, and each split is made on a key of the new relation, so the join is lossless.
:::

:::note Example 5 (Normalizing a college form)
**Question.** A result form is stored as FORM(USN, SName, City, CCode, Title, Credits, Marks). One student has many courses. Normalize it.

**Solution.**

- As one form per student, {CCode, Title, Credits, Marks} is a repeating group: **not in 1NF**.
- **1NF:** one tuple for each pair of student and course. The key is {USN, CCode}.
- FDs: USN → SName, City; CCode → Title, Credits; {USN, CCode} → Marks. The first two are partial dependencies.
- **2NF:** STUDENT(**USN**, SName, City), COURSE(**CCode**, Title, Credits), ENROL(**USN, CCode**, Marks)
- There is no transitive dependency, so they are also in **3NF** (and in BCNF).
:::

# 3.5 Boyce–Codd Normal Form (BCNF)

**A relation is in BCNF if, for every nontrivial FD X → A, X is a superkey of R.**

It is stricter than 3NF: the exception "A is prime" is not allowed. Every relation in BCNF is in 3NF, but a relation in 3NF may not be in BCNF.

:::fig A relation in 3NF that is not in BCNF
type: draw
size: 460 138
text 105 126 "TREAT" left bold size=7.2
poly 105 103.6 185 103.6 185 120.6 105 120.6 thin fill=cream
text 145 109.6 "Patient" center size=6.9
line 131 106.7 159 106.7 thin
poly 185 103.6 265 103.6 265 120.6 185 120.6 thin fill=cream
text 225 109.6 "Specialty" center size=6.9
line 207 106.7 243 106.7 thin
poly 265 103.6 345 103.6 345 120.6 265 120.6 thin fill=white
text 305 109.6 "Doctor" center size=6.9
line 145 103.6 145 92.6 navy
line 225 103.6 225 92.6 navy
line 145 92.6 305 92.6 navy
arrow 305 92.6 305 103.6 navy
text 139 90 "FD1" right bold size=6.8
line 315 103.6 315 80.1 red
line 315 80.1 225 80.1 red
arrow 225 80.1 225 103.6 red
text 322 81.5 "FD2" left bold size=6.8
arrow 225 72.1 225 54.1 thick
text 234 60.5 "BCNF" left bold size=7.4
text 70 42 "DOCTOR" left bold size=7.2
poly 70 19.6 136 19.6 136 36.6 70 36.6 thin fill=cream
text 103 25.6 "Doctor" center size=6.9
line 91 22.7 115 22.7 thin
poly 136 19.6 202 19.6 202 36.6 136 36.6 thin fill=white
text 169 25.6 "Specialty" center size=6.9
line 103 19.6 103 9.6 navy
line 103 9.6 169 9.6 navy
arrow 169 9.6 169 19.6 navy
text 97 7 "" right bold size=6.8
text 250 42 "VISITS" left bold size=7.2
poly 250 19.6 316 19.6 316 36.6 250 36.6 thin fill=cream
text 283 25.6 "Patient" center size=6.9
line 269 22.7 297 22.7 thin
poly 316 19.6 382 19.6 382 36.6 316 36.6 thin fill=cream
text 349 25.6 "Doctor" center size=6.9
line 337 22.7 361 22.7 thin
:::

*Example:* TREAT(Patient, Specialty, Doctor). A patient has one doctor for each specialty, and each doctor has only one specialty.

- FD1: {Patient, Specialty} → Doctor; FD2: Doctor → Specialty
- Candidate keys: {Patient, Specialty} and {Patient, Doctor}. All the attributes are prime, so it is in 3NF.
- In FD2, Doctor is not a superkey: **not in BCNF**. The specialty of a doctor is repeated for every patient.

There are three possible decompositions into two relations:

1. (Patient, Doctor) and (Patient, Specialty)
2. (Specialty, Doctor) and (Specialty, Patient)
3. (**Doctor**, Specialty) and (**Patient, Doctor**)

All of them lose FD1. Only number **3** has a lossless join, because the common attribute Doctor is the key of the first relation. So number 3 is chosen.

**General method:** if X → A violates BCNF, decompose R into **R − A** and **XA**. Repeat if necessary.

:::note Example 6 (3NF or BCNF?)
**Question.** R(A, B, C, D) with AB → C, C → D, D → A. Find the keys, and the highest normal form.

**Solution.**

- {A, B}⁺ = {A, B, C, D}; {B, C}⁺: C → D, D → A, so all; {B, D}⁺: D → A, then AB → C, so all.
- Keys: **AB, BC, BD**. All the attributes are prime, so R is in **3NF**.
- C → D: C is not a superkey. So R is **not in BCNF**.
- Decompose on C → D: R1(**C**, D) and R2(A, B, C). In R2, C → A holds (through D), and C is not a superkey there. Decompose again: R21(**C**, A) and R22(**B, C**).
- Result: (C, D), (C, A), (B, C), all in BCNF and lossless. But AB → C can no longer be checked in one relation.
:::

# 3.6 Multivalued Dependency and Fourth Normal Form

A **multivalued dependency (MVD)** X →→ Y in R(X, Y, Z) means: for each value of X there is a set of values of Y, and this set is **independent** of the values of Z. Then X →→ Z holds too.

Formally: if two tuples t_{1} and t_{2} have the same X, then there are also tuples t_{3} and t_{4} with the same X, in which t_{3} has the Y of t_{1} and the Z of t_{2}, and t_{4} has the Y of t_{2} and the Z of t_{1}.

*Example:* a teacher knows several languages and guides several projects. The two facts are independent.

| TName | Language | Project |
|---|---|---|
| Anil | Kannada | P1 |
| Anil | Hindi | P2 |
| Anil | Kannada | P2 |
| Anil | Hindi | P1 |

TName →→ Language and TName →→ Project. Every language must be repeated with every project: 2 × 2 = 4 tuples. An MVD arises when two independent 1:N relationships are mixed in one relation.

- An MVD X →→ Y is **trivial** if Y ⊆ X or X ∪ Y = R.

**A relation is in 4NF if, for every nontrivial MVD X →→ Y, X is a superkey of R.**

*Repair:* decompose into R_{1}(X, Y) and R_{2}(X, Z). Here: TEACHER_LANG(TName, Language) and TEACHER_PROJ(TName, Project), with 2 tuples each.

If Anil had 5 languages and 6 projects, one relation would need 5 × 6 = 30 tuples, and the two relations together only 5 + 6 = 11.

# 3.7 Join Dependencies and Fifth Normal Form

A **join dependency** JD(R_{1}, R_{2}, …, R_{n}) means that every valid state of R is equal to the natural join of its projections on R_{1}, …, R_{n}. An MVD is a JD with n = 2. A JD is *trivial* if one of the R_{i} is equal to R.

**A relation is in 5NF (project–join normal form, PJNF) if, for every nontrivial join dependency, every R_{i} is a superkey of R.**

*Example:* SALE(Agent, Company, Product) with the rule: *if an agent works for a company, the company makes a product, and the agent sells that product, then the agent sells the product of that company.*

| Agent | Company | Product |
|---|---|---|
| Ravi | Apex | Fan |
| Ravi | Apex | Lamp |
| Ravi | Bril | Fan |
| Sana | Apex | Fan |

No MVD holds, but because of the rule the relation has the JD(AC, CP, AP). It is decomposed into **three** relations: AGENT_COMPANY, COMPANY_PRODUCT and AGENT_PRODUCT. Any two of them give a spurious tuple when they are joined, but the join of all three gives back the original relation. Such constraints are rare and difficult to find in practice.

# 3.8 SQL Data Definition and Data Types

**SQL** (Structured Query Language) began at IBM as SEQUEL. Its standards are SQL-86, SQL-92, SQL:1999, SQL:2003 and later. It uses the words **table, row** and **column**. Each statement ends with a semicolon.

- A **schema** has a name, an owner (authorization identifier) and its elements: `CREATE SCHEMA COLLEGE AUTHORIZATION 'Anil';`
- A **catalog** is a named collection of schemas.

```sql
CREATE TABLE DEPARTMENT (
  DeptNo    INT           PRIMARY KEY,
  DName     VARCHAR(15)   NOT NULL UNIQUE,
  Building  VARCHAR(10),
  HodId     CHAR(3) );

CREATE TABLE STUDENT (
  USN       CHAR(3),
  SName     VARCHAR(20)   NOT NULL,
  Sem       INT           CHECK (Sem BETWEEN 1 AND 8),
  City      VARCHAR(15)   DEFAULT 'Mysuru',
  DeptNo    INT,
  PRIMARY KEY (USN),
  FOREIGN KEY (DeptNo) REFERENCES DEPARTMENT(DeptNo)
      ON DELETE SET NULL   ON UPDATE CASCADE );
```

These are **base tables**. They are stored by the DBMS. Virtual tables are made with CREATE VIEW.

| Data type | SQL |
|---|---|
| Numeric | INT, SMALLINT, FLOAT, REAL, DECIMAL(i, j): i digits in total, j after the decimal point |
| Character string | CHAR(n) fixed length, VARCHAR(n) variable length, CLOB for long text. Written in single quotes; upper and lower case are different |
| Bit string | BIT(n), BIT VARYING(n), BLOB for images and video |
| Boolean | TRUE, FALSE, and UNKNOWN because of NULL |
| Date and time | DATE 'YYYY-MM-DD', TIME 'HH:MM:SS', TIMESTAMP, INTERVAL |

A **domain** gives a name to a data type: `CREATE DOMAIN USN_TYPE AS CHAR(3);`

# 3.9 Schema Change Statements

- **DROP SCHEMA** COLLEGE **CASCADE**; removes the schema with all its elements. With **RESTRICT** it is dropped only if it is empty.
- **DROP TABLE** GUARDIAN **CASCADE**; removes the table, its data, and also the constraints and views that refer to it. With RESTRICT it is dropped only if nothing refers to it.
- **ALTER TABLE** changes a table:

```sql
ALTER TABLE STUDENT ADD COLUMN Email VARCHAR(30);
ALTER TABLE STUDENT DROP COLUMN City CASCADE;
ALTER TABLE STUDENT ALTER COLUMN Sem SET DEFAULT 1;
ALTER TABLE TEACHER ADD CONSTRAINT SalOK CHECK (Salary > 0);
ALTER TABLE TEACHER DROP CONSTRAINT SalOK;
```

| DROP TABLE | DELETE FROM | TRUNCATE |
|---|---|---|
| Removes the rows *and* the definition | Removes chosen rows, or all of them | Removes all the rows; keeps the definition |
| DDL | DML; can be rolled back | DDL in many systems |

# 3.10 Specifying Constraints in SQL

- **NOT NULL**, **DEFAULT value**, **CHECK (condition)** on a column
- **PRIMARY KEY** and **UNIQUE** for keys
- **FOREIGN KEY … REFERENCES** for referential integrity, with an action:

| Action | ON DELETE | ON UPDATE of the key |
|---|---|---|
| (default) RESTRICT | The deletion is rejected | The change is rejected |
| SET NULL | The foreign key becomes NULL | The same |
| SET DEFAULT | The foreign key gets its default value | The same |
| CASCADE | The referring rows are deleted too | The new value is copied |

- **CONSTRAINT name** gives a name to a constraint, so that it can be dropped later.
- A **row-based CHECK** compares columns of one row: `CHECK (StartDate <= EndDate)`

When two tables refer to each other (TEACHER and DEPARTMENT), one of the foreign keys is added later with ALTER TABLE, because the other table must exist first.

# 3.11 Retrieval Queries in SQL

```sql
SELECT   <attributes or functions>
FROM     <tables>
WHERE    <condition>
ORDER BY <attributes>;
```

SELECT lists the **projection attributes**. WHERE has the **selection conditions** and the **join conditions**. SQL uses **multisets (bags)**: duplicate rows are *not* removed unless DISTINCT is written.

| Need | SQL |
|---|---|
| Same name in two tables | Write the table name first: `STUDENT.DeptNo` |
| Short name (alias, tuple variable) | `FROM STUDENT AS S` or `STUDENT S` |
| All the columns | `SELECT *` |
| No duplicates | `SELECT DISTINCT City` |
| No WHERE | All the rows; with two tables, the cross product |
| Set operations | UNION, INTERSECT, EXCEPT (with ALL to keep duplicates) |
| Part of a string | `LIKE 'M%'`; `%` = any characters, `_` = exactly one |
| Range | `BETWEEN 50000 AND 80000` (both ends included) |
| Arithmetic | `SELECT 1.1 * Salary AS NewSal` |
| Order | `ORDER BY Marks DESC, SName ASC` |

:::note Example 7 (Basic queries with results)
**Q1. Names and cities of the students of semester 4 in department 10.**

```sql
SELECT SName, City FROM STUDENT WHERE Sem = 4 AND DeptNo = 10;
```

(Ravi, Mysuru), (Sana, Hubli), (Waqar, Mysuru)

**Q2. Students with their marks in 'Databases', the best first.**

```sql
SELECT S.SName, E.Marks
FROM   STUDENT S, ENROL E, COURSE C
WHERE  S.USN = E.USN AND E.CCode = C.CCode AND C.Title = 'Databases'
ORDER BY E.Marks DESC;
```

(Sana, 92), (Ravi, 78), (Tarun, 55)

**Q3. Each teacher with the name of the senior.** The same table is used twice.

```sql
SELECT T.TName, S.TName AS Senior
FROM   TEACHER T, TEACHER S
WHERE  T.SeniorId = S.TId;
```

(Bhavya, Anil), (Charan, Anil), (Deepa, Anil), (Eshan, Deepa), (Farah, Anil)

**Q4. Students from a city that begins with M.**

```sql
SELECT SName FROM STUDENT WHERE City LIKE 'M%';
```

Ravi, Tarun, Waqar

**Q5. Students who take C1 or C4.**

```sql
(SELECT USN FROM ENROL WHERE CCode = 'C1')
UNION
(SELECT USN FROM ENROL WHERE CCode = 'C4');
```

S1, S2, S3, S4
:::

# 3.12 INSERT, DELETE and UPDATE

**INSERT** adds rows.

```sql
INSERT INTO STUDENT VALUES ('S7', 'Yash', 2, 'Hubli', 10);
INSERT INTO STUDENT (USN, SName) VALUES ('S8', 'Zoya');      -- others: NULL or default
INSERT INTO TOPPER (USN, CCode)
       SELECT USN, CCode FROM ENROL WHERE Marks > 85;        -- many rows from a query
```

**DELETE** removes the rows of one table. Without WHERE all the rows are removed, but the table stays.

```sql
DELETE FROM STUDENT WHERE USN = 'S7';
DELETE FROM ENROL;
```

**UPDATE** changes values. SET gives the new values.

```sql
UPDATE TEACHER SET Salary = Salary * 1.10 WHERE DeptNo = 20;
```

The teachers of ECE get 10% more: Deepa 85000 → 93500, Eshan 55000 → 60500. One UPDATE may change several rows, but only of one table.

# 3.13 Additional Features of SQL

1. More complex queries: nested queries, joined tables, outer joins, aggregate functions, grouping (module 4)
2. **Embedded and dynamic SQL**, SQL/CLI (ODBC, JDBC) and SQL/PSM for programs
3. Commands for physical design, such as CREATE INDEX (they depend on the system)
4. **Transaction control** commands (module 4)
5. **GRANT and REVOKE** of privileges: `GRANT SELECT ON STUDENT TO clerk;`
6. **Triggers** and assertions (module 4)
7. Object-oriented features, XML and JSON, and analysis (OLAP) functions

# 3.14 Solved Lab Questions in SQL

The lab part of the syllabus can also be asked in the exam.

:::note Example 8 (Lab: table, NULL values, rollback and keys)
**Question.** Create Employee(EMPNO, ENAME, JOB, MANAGER_NO, SAL, COMMISSION). Create a user and grant permissions. Insert three rows and use rollback. Add a primary key and a NOT NULL constraint, and try to insert NULL.

**Solution.** (Oracle style)

```sql
CREATE USER clerk IDENTIFIED BY clerk123;
GRANT ALL PRIVILEGES TO clerk;

CREATE TABLE Employee (EMPNO INT, ENAME VARCHAR(20), JOB VARCHAR(15),
       MANAGER_NO INT, SAL DECIMAL(9,2), COMMISSION DECIMAL(7,2));
COMMIT;

INSERT INTO Employee VALUES (101, 'Asha', 'Manager', NULL, 60000, 5000);
INSERT INTO Employee VALUES (102, 'Balu', 'Clerk', 101, 25000, 1000);
INSERT INTO Employee VALUES (103, 'Chitra', 'Sales', 101, 30000, 2000);
SELECT * FROM Employee;          -- 3 rows
ROLLBACK;
SELECT * FROM Employee;          -- no rows: the insertions were undone

ALTER TABLE Employee ADD CONSTRAINT pk_emp PRIMARY KEY (EMPNO);
ALTER TABLE Employee MODIFY ENAME VARCHAR(20) NOT NULL;
INSERT INTO Employee VALUES (NULL, 'Divya', 'Clerk', 101, 20000, 500);
-- error: EMPNO is the primary key and cannot be NULL
```
:::

:::note Example 9 (Lab: change columns and data)
**Question.** In Employee(EMPNO, ENAME, JOB, MGR, SAL): add a column commission, change the job of an employee, rename a column, and delete the employee 105.

**Solution.**

```sql
ALTER TABLE Employee ADD COMMISSION DECIMAL(7,2);
UPDATE Employee SET JOB = 'Trainer' WHERE EMPNO = 103;
ALTER TABLE Employee RENAME COLUMN MGR TO MANAGER_NO;
DELETE FROM Employee WHERE EMPNO = 105;
```
:::

:::note Example 10 (Lab: aggregate functions, GROUP BY and ORDER BY)
**Question.** For Employee(E_id, E_name, Age, Salary) write the queries: number of names, greatest age, least age, salaries in ascending order, grouped salaries.

**Solution.**

```sql
SELECT COUNT(E_name) FROM Employee;
SELECT MAX(Age) FROM Employee;
SELECT MIN(Age) FROM Employee;
SELECT E_name, Salary FROM Employee ORDER BY Salary ASC;
SELECT Salary, COUNT(*) FROM Employee GROUP BY Salary;
```
:::

:::note Common mistakes in this module
- Reading an FD from one state. A state can only show that an FD does not hold.
- Testing 2NF when the key has one attribute. Such a relation in 1NF is always in 2NF.
- Calling a dependency partial when it is transitive. Partial: on a part of the key. Transitive: through a nonkey attribute.
- Forgetting candidate keys other than the primary key. Use the general definitions.
- Saying that a relation in 3NF is always in BCNF. The determinant must be a superkey.
- Decomposing without checking the lossless join.
- Writing = NULL in SQL. Use IS NULL.
- Forgetting the join condition: two tables without it give the cross product.
:::

# 3.15 Practice (with answers)

:::panel
1. R(A, B, C, D) with A → B, B → C, C → D. Find the key and the normal form. **Answer:** A; 2NF, because of transitive dependencies
2. R(A, B, C, D, E) with AB → C, C → D, D → E. Decompose into 3NF. **Answer:** (A, B, C), (C, D), (D, E)
3. R(A, B, C) with AB → C and C → B. Find the keys and the normal form. **Answer:** AB and AC; 3NF, not BCNF
4. R(A, B, C) is split into (A, B) and (B, C), and B → C holds. Is the join lossless? **Answer:** Yes, B is the key of the second relation
5. A person has 3 phones and 4 skills, independent of each other. How many tuples are in one relation, and how many in two? **Answer:** 12 and 7
6. Write SQL: the titles of the courses with 3 credits. **Answer:** SELECT Title FROM COURSE WHERE Credits = 3; gives Networks, Python, Surveying
7. Write SQL: raise the credits of C3 by 1. **Answer:** UPDATE COURSE SET Credits = Credits + 1 WHERE CCode = 'C3';
8. Which LIKE pattern finds names whose second letter is a? **Answer:** LIKE '_a%'
:::

# Quick Revision

:::panel
- Four guidelines: clear meaning, no anomalies, few NULLs, no spurious tuples.
- Anomalies: insertion, deletion, modification.
- FD X → Y: equal X gives equal Y. X⁺ = closure; a superkey determines everything.
- 1NF: atomic values. 2NF: no partial dependency. 3NF: no transitive dependency.
- General 3NF: X is a superkey or A is prime. BCNF: X is a superkey.
- 4NF: for every nontrivial MVD, X is a superkey. 5NF: join dependencies.
- Lossless join is compulsory; dependency preservation is wished for.
- DDL: CREATE, ALTER, DROP. DML: SELECT, INSERT, UPDATE, DELETE.
- Constraints: NOT NULL, DEFAULT, CHECK, PRIMARY KEY, UNIQUE, FOREIGN KEY with actions.
- SELECT … FROM … WHERE … ORDER BY; DISTINCT, LIKE, BETWEEN, alias, UNION.
:::

# 3.16 Important Exam Questions

:::panel
1. Explain the informal design guidelines for relation schemas with examples.
2. What are update anomalies? Explain insertion, deletion and modification anomalies.
3. Define functional dependency. Explain the inference rules and find the closure of a set of attributes.
4. What is the need for normalization? Explain 1NF, 2NF and 3NF with examples.
5. Explain BCNF with an example. How does it differ from 3NF?
6. Find the candidate keys and the normal form of a given relation and decompose it.
7. Explain multivalued dependency and 4NF with an example.
8. Explain join dependency and 5NF with an example.
9. Explain the data types and the CREATE TABLE command of SQL.
10. Explain the schema change statements of SQL.
11. Explain how constraints are specified in SQL, with the referential actions.
12. Explain the basic retrieval queries of SQL with examples.
13. Explain the INSERT, DELETE and UPDATE statements with examples.
:::

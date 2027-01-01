---
code: BCS403
subject: Database Management Systems
scheme: VTU 2022 Scheme
module: 4
title: Advanced SQL and Transaction Processing
syllabus: SQL: advanced queries: more complex SQL retrieval queries, specifying constraints as assertions and action triggers, views in SQL. Transaction processing: introduction to transaction processing, transaction and system concepts, desirable properties of transactions, characterizing schedules based on recoverability and on serializability, transaction support in SQL. (Texts: 1. Ramez Elmasri and Shamkant B. Navathe, Fundamentals of Database Systems, 7th edition; 2. Ramakrishnan and Gehrke, Database Management Systems, 3rd edition)
---

# 4.1 More Complex SQL Retrieval Queries

All the queries use the college database of module 1.

## 4.1.1 NULL and three-valued logic

NULL means *unknown*, *not available* or *not applicable*. Every NULL is different from every other NULL. A comparison with NULL gives **UNKNOWN**, so SQL uses **three-valued logic**.

| AND | TRUE | FALSE | UNKNOWN |
|---|---|---|---|
| **TRUE** | TRUE | FALSE | UNKNOWN |
| **FALSE** | FALSE | FALSE | FALSE |
| **UNKNOWN** | UNKNOWN | FALSE | UNKNOWN |

| OR | TRUE | FALSE | UNKNOWN |
|---|---|---|---|
| **TRUE** | TRUE | TRUE | TRUE |
| **FALSE** | TRUE | FALSE | UNKNOWN |
| **UNKNOWN** | TRUE | UNKNOWN | UNKNOWN |

NOT UNKNOWN is UNKNOWN. A row is selected only if the WHERE condition is **TRUE**.

To test for NULL write **IS NULL** or **IS NOT NULL**, never `= NULL`:

```sql
SELECT TName FROM TEACHER WHERE SeniorId IS NULL;      -- Anil
```

## 4.1.2 Nested queries with IN, ANY and ALL

A **nested query** has a complete SELECT block inside the WHERE clause of the outer query.

- **IN** tests whether a value is in a set or multiset.
- **= ANY** (or = SOME) is the same as IN. ANY can also be used with >, >=, <, <= and <>.
- **ALL** compares a value with every value of the inner result.

```sql
-- students who take a course offered by department 20
SELECT SName FROM STUDENT
WHERE  USN IN ( SELECT USN FROM ENROL
                WHERE  CCode IN ( SELECT CCode FROM COURSE WHERE DeptNo = 20 ));
```

Result: Tarun, Uma

```sql
-- teachers who earn more than every teacher of ECE
SELECT TName FROM TEACHER
WHERE  Salary > ALL ( SELECT Salary FROM TEACHER WHERE DeptNo = 20 );
```

Result: Anil

## 4.1.3 Correlated nested queries

If the inner query uses an attribute of the outer query, the two are **correlated**. The inner query is evaluated **once for each row** of the outer query.

```sql
-- teachers who earn less than the average of their own department
SELECT T.TName FROM TEACHER T
WHERE  T.Salary < ( SELECT AVG(X.Salary) FROM TEACHER X
                    WHERE  X.DeptNo = T.DeptNo );
```

Result: Bhavya, Charan, Eshan

## 4.1.4 EXISTS, NOT EXISTS and UNIQUE

- **EXISTS (Q)** is TRUE if the result of Q has at least one row. **NOT EXISTS (Q)** is TRUE if it is empty.
- **UNIQUE (Q)** is TRUE if there are no duplicate rows in the result.

```sql
-- students without any course
SELECT SName FROM STUDENT S
WHERE  NOT EXISTS ( SELECT * FROM ENROL E WHERE E.USN = S.USN );
```

Result: Waqar

**"For all" queries:** use NOT EXISTS with a set difference, or NOT EXISTS twice. *Students who take all the courses of department 10* means: there is no course of department 10 that the student does not take.

```sql
SELECT S.SName FROM STUDENT S
WHERE  NOT EXISTS ( SELECT * FROM COURSE C
                    WHERE  C.DeptNo = 10 AND NOT EXISTS
                         ( SELECT * FROM ENROL E
                           WHERE  E.USN = S.USN AND E.CCode = C.CCode ));
```

Result: Ravi (the same answer as the division in module 2)

An **explicit set** may be used: `WHERE DeptNo IN (10, 20)`. **AS** renames a column of the result.

## 4.1.5 Joined tables and outer joins

The join can be written in the FROM clause. So the join condition is separated from the selection conditions.

```sql
SELECT S.SName, D.DName
FROM   STUDENT S JOIN DEPARTMENT D ON S.DeptNo = D.DeptNo
WHERE  S.Sem = 6;
```

Result: (Uma, ECE), (Vinay, Civil)

| Type | Meaning |
|---|---|
| (INNER) JOIN … ON | Only the rows with a partner |
| NATURAL JOIN | Equal values in all the columns with the same name |
| LEFT OUTER JOIN | All the rows of the left table |
| RIGHT OUTER JOIN | All the rows of the right table |
| FULL OUTER JOIN | All the rows of both |
| CROSS JOIN | Cartesian product |

```sql
-- every teacher with the senior, also those who have none
SELECT T.TName, S.TName AS Senior
FROM   TEACHER T LEFT OUTER JOIN TEACHER S ON T.SeniorId = S.TId;
```

Result: six rows. The row of Anil has Senior = NULL.

## 4.1.6 Aggregate functions, GROUP BY and HAVING

The functions are **COUNT, SUM, MAX, MIN** and **AVG**. COUNT(*) counts rows. NULL values are **ignored** by the other functions and by COUNT(column).

```sql
SELECT SUM(Salary), MAX(Salary), MIN(Salary), AVG(Salary), COUNT(*)
FROM   TEACHER;                -- 440000, 90000, 55000, 73333.33, 6
```

- **GROUP BY** makes one group for each value of the grouping attributes. Only grouping attributes and aggregate functions may stand in the SELECT clause. Rows with NULL in the grouping attribute form their own group.
- **HAVING** is a condition on **groups**. WHERE is a condition on **rows** and is applied *before* the grouping.

:::note Example 1 (GROUP BY and HAVING)
**Question.** For each course with at least two students, list the course code, the number of students and the average marks.

**Solution.**

```sql
SELECT   CCode, COUNT(*) AS N, AVG(Marks) AS AvgMarks
FROM     ENROL
GROUP BY CCode
HAVING   COUNT(*) >= 2;
```

| CCode | N | AvgMarks |
|---|---|---|
| C1 | 3 | 75.0 |
| C2 | 2 | 56.0 |
| C3 | 2 | 79.5 |
| C4 | 2 | 70.5 |

*Check for C1:* (78 + 92 + 55) ÷ 3 = 75. C5 has only one student, so HAVING removes it.
:::

**The general form of a query and the order in which it is evaluated**

:::fig How a query is evaluated (the order is different from the way it is written)
type: flow
FROM | tables, joins | blue
WHERE | choose rows | cream
GROUP BY | make groups | green
HAVING | choose groups | pink
SELECT | columns | lav
ORDER BY | sort | grey
:::

## 4.1.7 WITH, CASE and recursive queries

- **WITH** defines a temporary table that is used only in this query.

```sql
WITH PAY(DeptNo, Total) AS
     ( SELECT DeptNo, SUM(Salary) FROM TEACHER GROUP BY DeptNo )
SELECT D.DName FROM DEPARTMENT D, PAY P
WHERE  D.DeptNo = P.DeptNo AND P.Total = ( SELECT MAX(Total) FROM PAY );
```

Result: CSE (the total is 220000)

- **CASE** gives different values for different conditions.

```sql
UPDATE TEACHER SET Salary =
  CASE WHEN DeptNo = 10 THEN Salary + 2000
       WHEN DeptNo = 20 THEN Salary + 1500
       ELSE Salary + 1000
  END;
```

- **WITH RECURSIVE** repeats a query until no new rows appear. It gives the closure of a recursive relationship.

```sql
WITH RECURSIVE JUNIOR(TId) AS
  ( SELECT TId FROM TEACHER WHERE SeniorId = 'T1'
    UNION
    SELECT T.TId FROM TEACHER T, JUNIOR J WHERE T.SeniorId = J.TId )
SELECT TId FROM JUNIOR;              -- T2, T3, T4, T6, T5
```

# 4.2 Constraints as Assertions and Actions as Triggers

## 4.2.1 CREATE ASSERTION

An **assertion** is a general constraint that can use several tables. It has a name and a condition that must always be true. Usually the condition says that the rows that break the rule do **not exist**.

```sql
CREATE ASSERTION SALARY_LIMIT
CHECK ( NOT EXISTS
        ( SELECT * FROM TEACHER T, TEACHER H, DEPARTMENT D
          WHERE  T.DeptNo = D.DeptNo AND D.HodId = H.TId
            AND  T.Salary > H.Salary ));
```

*Rule:* no teacher earns more than the head of the department. If an operation breaks the rule, it is rejected.

- CHECK on a column or a row is tested only when rows of *that* table are inserted or updated. An assertion is tested for every change in any of its tables, so it is costly. Many systems do not support assertions; triggers are used instead.

## 4.2.2 CREATE TRIGGER

A **trigger** is an action that the DBMS runs by itself when an event happens. Databases with triggers are called **active databases**. A trigger is an **ECA rule** with three parts:

1. **Event:** INSERT, DELETE or UPDATE, with the time BEFORE, AFTER or INSTEAD OF
2. **Condition:** the WHEN clause (may be missing)
3. **Action:** SQL statements or a stored procedure

**FOR EACH ROW** makes a *row-level* trigger, which runs once for each changed row. Without it, it is a *statement-level* trigger. **NEW** is the row after the change, and **OLD** the row before the change.

```sql
CREATE TRIGGER SALARY_CHECK
BEFORE INSERT OR UPDATE OF Salary, SeniorId ON TEACHER
FOR EACH ROW
WHEN ( NEW.Salary > ( SELECT Salary FROM TEACHER
                      WHERE  TId = NEW.SeniorId ))
     INFORM_SENIOR( NEW.SeniorId, NEW.TId );
```

*Action:* if a teacher would earn more than the senior, a procedure informs the senior.

**Uses:** checking complex rules, keeping derived data correct, writing a log of changes, sending messages.

| Assertion | Trigger |
|---|---|
| A condition that must always be true | An action when an event happens |
| The operation is rejected | Any action is possible |
| No event is named | Event, condition and action are written |
| Rarely supported | Supported by most systems |

:::note Example 2 (Lab: trigger that shows the change of a salary)
**Question.** Create a row-level trigger for CUSTOMERS(ID, NAME, AGE, ADDRESS, SALARY) that runs for INSERT, UPDATE or DELETE and shows the difference between the old and the new salary.

**Solution.** (Oracle PL/SQL)

```sql
CREATE OR REPLACE TRIGGER show_salary_change
BEFORE INSERT OR UPDATE OR DELETE ON CUSTOMERS
FOR EACH ROW
DECLARE
  diff NUMBER;
BEGIN
  diff := NVL(:NEW.SALARY, 0) - NVL(:OLD.SALARY, 0);
  DBMS_OUTPUT.PUT_LINE('Old salary: ' || :OLD.SALARY);
  DBMS_OUTPUT.PUT_LINE('New salary: ' || :NEW.SALARY);
  DBMS_OUTPUT.PUT_LINE('Difference: ' || diff);
END;
/
```

For `UPDATE CUSTOMERS SET SALARY = SALARY + 500 WHERE ID = 2;` with the old salary 1500 it prints 1500, 2000 and 500. NVL changes NULL to 0, because an INSERT has no old row and a DELETE has no new row.
:::

:::note Example 3 (Lab: cursor)
**Question.** Write a block that reads the rows of Employee(E_id, E_name, Age, Salary) one after another with an explicit cursor.

**Solution.** A **cursor** is a pointer to the rows of a query result. Steps: declare, open, fetch in a loop, close.

```sql
DECLARE
  v_id Employee.E_id%TYPE;      v_name Employee.E_name%TYPE;
  v_sal Employee.Salary%TYPE;
  CURSOR c_emp IS SELECT E_id, E_name, Salary FROM Employee;
BEGIN
  OPEN c_emp;
  LOOP
    FETCH c_emp INTO v_id, v_name, v_sal;
    EXIT WHEN c_emp%NOTFOUND;
    DBMS_OUTPUT.PUT_LINE(v_id || ' ' || v_name || ' ' || v_sal);
  END LOOP;
  CLOSE c_emp;
END;
/
```
:::

# 4.3 Views in SQL

A **view** is a single table that is derived from other tables. It is a **virtual table**: its rows are usually not stored. The tables from which it is made are the **defining (base) tables**.

```sql
CREATE VIEW RESULT AS
  SELECT S.SName, C.Title, E.Marks
  FROM   STUDENT S, ENROL E, COURSE C
  WHERE  S.USN = E.USN AND E.CCode = C.CCode;

CREATE VIEW DEPT_INFO(DName, NoOfTeachers, TotalSalary) AS
  SELECT   D.DName, COUNT(*), SUM(T.Salary)
  FROM     DEPARTMENT D, TEACHER T
  WHERE    D.DeptNo = T.DeptNo
  GROUP BY D.DName;
```

A view is used like a table:

```sql
SELECT SName, Title FROM RESULT WHERE Marks < 60;
```

Result: (Tarun, Databases), (Uma, Networks)

| DName | NoOfTeachers | TotalSalary |
|---|---|---|
| CSE | 3 | 220000 |
| Civil | 1 | 80000 |
| ECE | 2 | 140000 |

**Advantages:** queries become simple; **security**, because a user sees only some rows and columns; the view is always **up to date**; logical data independence. `DROP VIEW RESULT;` removes it.

**Implementation of views**

- **Query modification:** the query on the view is changed into a query on the base tables. It is slow for complex views that are used often.
- **View materialization:** the result is stored when the view is first used, and kept up to date with *incremental update*. It may be refreshed immediately, lazily (when needed) or periodically.

**Updating a view**

- A view on **one table** can be updated if it contains the primary key and all the NOT NULL attributes without default values.
- A view on **several tables (joins)** can in general *not* be updated, because the change is not clear. To change the title in RESULT, should the title in COURSE change, or the course in ENROL?
- A view with **grouping or aggregate functions** cannot be updated. A new value for TotalSalary has no meaning.
- **WITH CHECK OPTION** at the end of the definition rejects updates that would move a row out of the view.

# 4.4 Introduction to Transaction Processing

A **transaction** is an executing program that forms a **logical unit** of database processing. It contains one or more read or write operations.

- **Multiuser systems:** many users work at the same time. On one CPU their programs are **interleaved**; on several CPUs they run in **parallel**.
- **Basic operations:** read_item(X) copies the item X from the disk (through a buffer) into a program variable. write_item(X) copies the variable into the item X.

## 4.4.1 Why concurrency control is needed

Let T_{1} move 5 seats from flight X to flight Y, and let T_{2} book 4 seats on X. At the start X = 80.

**1. Lost update problem:** two transactions read the same old value, and one update is lost.

| Time | T_{1} | T_{2} | X in the database |
|---|---|---|---|
| 1 | read X (80); X = 80 − 5 | | 80 |
| 2 | | read X (80); X = 80 + 4 | 80 |
| 3 | write X | | 75 |
| 4 | | write X | **84** |

The correct value is 80 − 5 + 4 = **79**. The update of T_{1} is lost.

**2. Temporary update (dirty read):** T_{1} writes X and then fails. Before X is set back to its old value, T_{2} reads the temporary value. This value is called **dirty data**.

**3. Incorrect summary:** T_{3} adds up the seats of all the flights while T_{1} moves seats. It reads X after the subtraction and Y before the addition, so the sum is 5 too low.

**4. Unrepeatable read:** T reads the same item twice and gets two different values, because another transaction changed it in between.

## 4.4.2 Why recovery is needed

Either all the operations of a transaction are completed, or it has no effect at all. **Types of failures:**

1. Computer failure (system crash)
2. Transaction or system error, for example division by zero
3. Local errors or exceptions, for example not enough money in the account
4. Concurrency control: the transaction is aborted because of a deadlock
5. Disk failure
6. Physical problems: power, fire, theft

# 4.5 Transaction and System Concepts

:::fig State transition diagram of a transaction
type: draw
size: 460 131.4
arrow 14 90 46 90 navy
text 25 100.4 "begin" center size=6.6
text 24 74.4 "transaction" center size=6.6
poly 46 77 122 77 122 103 46 103 thin fill=blue
text 84 87.4 "Active" center size=7.2
arrow 122 90 182 90 navy
text 152 94.4 "end transaction" center size=6.6
text 84 119.4 "read, write" center size=6.6
pline 66.0 103 66.0 114 102.0 114 102.0 103 navy
arrow 102 106 102 103.5 navy
poly 182 77 266 77 266 103 182 103 thin fill=cream
text 224 91.7 "Partially" center size=7.2
text 224 83.1 "committed" center size=7.2
arrow 266 90 322 90 navy
text 294 94.4 "commit" center size=6.6
poly 322 77 398 77 398 103 322 103 thin fill=green
text 360 87.4 "Committed" center size=7.2
arrow 360 77 360 33 navy
poly 182 7 266 7 266 33 182 33 thin fill=pink
text 224 17.4 "Failed" center size=7.2
arrow 84 77 182 24 navy
text 118 41.4 "abort" center size=6.6
arrow 224 77 224 33 navy
text 232 52.4 "abort" left size=6.6
arrow 266 20 322 20 navy
poly 322 7 398 7 398 33 322 33 thin fill=grey
text 360 17.4 "Terminated" center size=7.2
:::

- **BEGIN_TRANSACTION:** the start. The state is *active* while the read and write operations run.
- **END_TRANSACTION:** the operations have ended. In the *partially committed* state the system checks whether the changes can be made permanent.
- **COMMIT_TRANSACTION:** a successful end. The changes are permanent: *committed*.
- **ROLLBACK (ABORT):** an unsuccessful end. The changes must be undone: *failed*.

**System log:** a sequential, append-only file on disk that records all the operations. It is used for recovery.

| Log record | Meaning |
|---|---|
| [start_transaction, T] | T has started |
| [write_item, T, X, old_value, new_value] | T changed X |
| [read_item, T, X] | T read X |
| [commit, T] | T has ended successfully |
| [abort, T] | T has been aborted |

**UNDO** uses the old values, and **REDO** the new values.

**Commit point:** a transaction reaches it when all its operations are executed and recorded in the log. Before that, the log must be written to the disk: **force-writing** the log.

# 4.6 Desirable Properties of Transactions (ACID)

| Property | Meaning | Who is responsible |
|---|---|---|
| **Atomicity** | All the operations are done, or none | Recovery subsystem |
| **Consistency preservation** | A complete transaction takes the database from one consistent state to another | Programmer, constraint checks |
| **Isolation** | It looks as if the transaction runs alone | Concurrency control |
| **Durability** | The changes of a committed transaction are never lost | Recovery subsystem |

*Example:* move ₹500 from account A to account B. *Atomicity:* never only the withdrawal. *Consistency:* A + B stays the same. *Isolation:* nobody sees the state in the middle. *Durability:* after the message "done", a crash does not undo it.

# 4.7 Schedules Based on Recoverability

A **schedule (history)** S of n transactions is an ordering of their operations, in which the operations of each transaction keep their own order. We write r_{1}(X), w_{1}(X), c_{1} and a_{1} for read, write, commit and abort of T_{1}.

Two operations **conflict** if all three are true: (1) they belong to **different transactions**; (2) they use the **same item**; (3) at least one of them is a **write**.

*Examples:* r_{1}(X) and w_{2}(X) conflict. r_{1}(X) and r_{2}(X) do not. w_{1}(X) and w_{2}(Y) do not.

| Type | Rule | Effect |
|---|---|---|
| **Recoverable** | T commits only after every transaction from which it has read has committed | A committed transaction is never rolled back |
| **Cascadeless** | T reads only items written by committed transactions | No cascading rollback |
| **Strict** | T neither reads nor writes an item until the last transaction that wrote it has committed or aborted | Recovery is simple: put back the old value |

Every strict schedule is cascadeless, and every cascadeless schedule is recoverable.

:::note Example 4 (Recoverable, cascadeless or strict?)
**Question.** Classify the schedules.

- S_{a}: r1(X); w1(X); r2(X); w2(X); c2; c1
- S_{b}: r1(X); w1(X); r2(X); w2(X); c1; c2
- S_{c}: r1(X); w1(X); w2(X); c1; c2
- S_{d}: r1(X); w1(X); c1; r2(X); w2(X); c2

**Solution.**

- S_{a}: T2 reads X from T1 and commits **before** T1: **not recoverable**.
- S_{b}: T2 commits after T1: **recoverable**. But T2 has read uncommitted data: not cascadeless. If T1 aborts, T2 must be aborted too.
- S_{c}: no dirty read: **cascadeless**. T2 writes X before T1 commits: not strict.
- S_{d}: **strict**.
:::

# 4.8 Schedules Based on Serializability

- **Serial schedule:** the transactions run one after another without interleaving. It is always correct, but it wastes time. For n transactions there are n! serial schedules.
- **Serializable schedule:** a schedule that is **equivalent** to some serial schedule of the same transactions.

## 4.8.1 Conflict serializability

Two schedules are **conflict equivalent** if the order of any two conflicting operations is the same in both. A schedule is **conflict serializable** if it is conflict equivalent to a serial schedule.

**Test with the precedence graph**

1. Make a node for each transaction.
2. Make an edge T_{i} → T_{j} for each pair of conflicting operations in which the operation of T_{i} comes first: w_{i}(X) before r_{j}(X), r_{i}(X) before w_{j}(X), or w_{i}(X) before w_{j}(X).
3. The schedule is conflict serializable **if and only if the graph has no cycle**. The equivalent serial order is found by topological sorting.

:::note Example 5 (Precedence graph with two transactions)
**Question.** Is S_{1}: r1(X); r2(X); w1(X); r1(Y); w2(X); w1(Y) conflict serializable?

**Solution.**

- r1(X) comes before w2(X): edge T1 → T2
- r2(X) comes before w1(X): edge T2 → T1
- w1(X) comes before w2(X): edge T1 → T2

There is a cycle T1 → T2 → T1. So S_{1} is **not conflict serializable**. (This is the lost update.)
:::

:::note Example 6 (Precedence graph with three transactions)
**Question.** Test the two schedules and give the equivalent serial schedule if there is one.

- S_{2}: r1(X); r2(Z); r1(Z); r3(X); r3(Y); w1(X); w3(Y); r2(Y); w2(Z); w2(Y)
- S_{3}: r1(X); r2(Z); r3(X); r1(Z); r2(Y); r3(Y); w1(X); w2(Z); w3(Y); w2(Y)

**Solution for S2.**

- On X: r3(X) before w1(X): T3 → T1
- On Y: r3(Y) before w2(Y), w3(Y) before r2(Y) and w2(Y): T3 → T2
- On Z: r1(Z) before w2(Z): T1 → T2

There is no cycle. S_{2} is **conflict serializable** and equivalent to the serial schedule **T3, T1, T2**.

**Solution for S3.**

- On X: r3(X) before w1(X): T3 → T1
- On Y: r2(Y) before w3(Y): T2 → T3; r3(Y) before w2(Y): T3 → T2
- On Z: r1(Z) before w2(Z): T1 → T2

There are two cycles: T2 → T3 → T2 and T1 → T2 → T3 → T1. S_{3} is **not conflict serializable**.
:::

:::fig Precedence graphs: S2 has no cycle, S3 has cycles
type: draw
size: 460 127.6
poly 65.0 100.6 64.9 102.2 64.7 103.7 64.3 105.2 63.7 106.7 63.0 108.1 62.1 109.4 61.1 110.6 60.0 111.7 58.8 112.7 57.5 113.6 56.1 114.3 54.6 114.9 53.1 115.3 51.6 115.5 50.0 115.6 48.4 115.5 46.9 115.3 45.4 114.9 43.9 114.3 42.5 113.6 41.2 112.7 40.0 111.7 38.9 110.6 37.9 109.4 37.0 108.1 36.3 106.7 35.7 105.2 35.3 103.7 35.1 102.2 35.0 100.6 35.1 99 35.3 97.5 35.7 96 36.3 94.5 37.0 93.1 37.9 91.8 38.9 90.6 40.0 89.5 41.2 88.5 42.5 87.6 43.9 86.9 45.4 86.3 46.9 85.9 48.4 85.7 50.0 85.6 51.6 85.7 53.1 85.9 54.6 86.3 56.1 86.9 57.5 87.6 58.8 88.5 60.0 89.5 61.1 90.6 62.1 91.8 63.0 93.1 63.7 94.5 64.3 96 64.7 97.5 64.9 99 thin fill=blue
text 50 98 "T1" center bold size=7.4
poly 185.0 100.6 184.9 102.2 184.7 103.7 184.3 105.2 183.7 106.7 183.0 108.1 182.1 109.4 181.1 110.6 180.0 111.7 178.8 112.7 177.5 113.6 176.1 114.3 174.6 114.9 173.1 115.3 171.6 115.5 170.0 115.6 168.4 115.5 166.9 115.3 165.4 114.9 163.9 114.3 162.5 113.6 161.2 112.7 160.0 111.7 158.9 110.6 157.9 109.4 157.0 108.1 156.3 106.7 155.7 105.2 155.3 103.7 155.1 102.2 155.0 100.6 155.1 99 155.3 97.5 155.7 96 156.3 94.5 157.0 93.1 157.9 91.8 158.9 90.6 160.0 89.5 161.2 88.5 162.5 87.6 163.9 86.9 165.4 86.3 166.9 85.9 168.4 85.7 170.0 85.6 171.6 85.7 173.1 85.9 174.6 86.3 176.1 86.9 177.5 87.6 178.8 88.5 180.0 89.5 181.1 90.6 182.1 91.8 183.0 93.1 183.7 94.5 184.3 96 184.7 97.5 184.9 99 thin fill=blue
text 170 98 "T2" center bold size=7.4
poly 125.0 36.6 124.9 38.2 124.7 39.7 124.3 41.2 123.7 42.7 123.0 44.1 122.1 45.4 121.1 46.6 120.0 47.7 118.8 48.7 117.5 49.6 116.1 50.3 114.6 50.9 113.1 51.3 111.6 51.5 110.0 51.6 108.4 51.5 106.9 51.3 105.4 50.9 103.9 50.3 102.5 49.6 101.2 48.7 100.0 47.7 98.9 46.6 97.9 45.4 97.0 44.1 96.3 42.7 95.7 41.2 95.3 39.7 95.1 38.2 95.0 36.6 95.1 35 95.3 33.5 95.7 32 96.3 30.5 97.0 29.1 97.9 27.8 98.9 26.6 100.0 25.5 101.2 24.5 102.5 23.6 103.9 22.9 105.4 22.3 106.9 21.9 108.4 21.7 110.0 21.6 111.6 21.7 113.1 21.9 114.6 22.3 116.1 22.9 117.5 23.6 118.8 24.5 120.0 25.5 121.1 26.6 122.1 27.8 123.0 29.1 123.7 30.5 124.3 32 124.7 33.5 124.9 35 thin fill=blue
text 110 34 "T3" center bold size=7.4
arrow 65 100.6 154 100.6 navy
text 110 105 "Z" center bold size=7
arrow 100 48.6 60 88.6 navy
text 72 61 "X" right bold size=7
arrow 120 48.6 160 88.6 navy
text 148 61 "Y" left bold size=7
text 110 7 "S2: serial order T3, T1, T2" center italic size=7
poly 295.0 100.6 294.9 102.2 294.7 103.7 294.3 105.2 293.7 106.7 293.0 108.1 292.1 109.4 291.1 110.6 290.0 111.7 288.8 112.7 287.5 113.6 286.1 114.3 284.6 114.9 283.1 115.3 281.6 115.5 280.0 115.6 278.4 115.5 276.9 115.3 275.4 114.9 273.9 114.3 272.5 113.6 271.2 112.7 270.0 111.7 268.9 110.6 267.9 109.4 267.0 108.1 266.3 106.7 265.7 105.2 265.3 103.7 265.1 102.2 265.0 100.6 265.1 99 265.3 97.5 265.7 96 266.3 94.5 267.0 93.1 267.9 91.8 268.9 90.6 270.0 89.5 271.2 88.5 272.5 87.6 273.9 86.9 275.4 86.3 276.9 85.9 278.4 85.7 280.0 85.6 281.6 85.7 283.1 85.9 284.6 86.3 286.1 86.9 287.5 87.6 288.8 88.5 290.0 89.5 291.1 90.6 292.1 91.8 293.0 93.1 293.7 94.5 294.3 96 294.7 97.5 294.9 99 thin fill=blue
text 280 98 "T1" center bold size=7.4
poly 415.0 100.6 414.9 102.2 414.7 103.7 414.3 105.2 413.7 106.7 413.0 108.1 412.1 109.4 411.1 110.6 410.0 111.7 408.8 112.7 407.5 113.6 406.1 114.3 404.6 114.9 403.1 115.3 401.6 115.5 400.0 115.6 398.4 115.5 396.9 115.3 395.4 114.9 393.9 114.3 392.5 113.6 391.2 112.7 390.0 111.7 388.9 110.6 387.9 109.4 387.0 108.1 386.3 106.7 385.7 105.2 385.3 103.7 385.1 102.2 385.0 100.6 385.1 99 385.3 97.5 385.7 96 386.3 94.5 387.0 93.1 387.9 91.8 388.9 90.6 390.0 89.5 391.2 88.5 392.5 87.6 393.9 86.9 395.4 86.3 396.9 85.9 398.4 85.7 400.0 85.6 401.6 85.7 403.1 85.9 404.6 86.3 406.1 86.9 407.5 87.6 408.8 88.5 410.0 89.5 411.1 90.6 412.1 91.8 413.0 93.1 413.7 94.5 414.3 96 414.7 97.5 414.9 99 thin fill=blue
text 400 98 "T2" center bold size=7.4
poly 355.0 36.6 354.9 38.2 354.7 39.7 354.3 41.2 353.7 42.7 353.0 44.1 352.1 45.4 351.1 46.6 350.0 47.7 348.8 48.7 347.5 49.6 346.1 50.3 344.6 50.9 343.1 51.3 341.6 51.5 340.0 51.6 338.4 51.5 336.9 51.3 335.4 50.9 333.9 50.3 332.5 49.6 331.2 48.7 330.0 47.7 328.9 46.6 327.9 45.4 327.0 44.1 326.3 42.7 325.7 41.2 325.3 39.7 325.1 38.2 325.0 36.6 325.1 35 325.3 33.5 325.7 32 326.3 30.5 327.0 29.1 327.9 27.8 328.9 26.6 330.0 25.5 331.2 24.5 332.5 23.6 333.9 22.9 335.4 22.3 336.9 21.9 338.4 21.7 340.0 21.6 341.6 21.7 343.1 21.9 344.6 22.3 346.1 22.9 347.5 23.6 348.8 24.5 350.0 25.5 351.1 26.6 352.1 27.8 353.0 29.1 353.7 30.5 354.3 32 354.7 33.5 354.9 35 thin fill=blue
text 340 34 "T3" center bold size=7.4
arrow 295 100.6 384 100.6 navy
text 340 105 "Z" center bold size=7
arrow 330 48.6 290 88.6 navy
text 302 61 "X" right bold size=7
arrow 347 50.6 387 91.6 red
text 357 74 "Y" right bold size=7
arrow 397 85.6 355 42.6 red
text 386 58 "Y" left bold size=7
text 340 7 "S3: not serializable" center italic size=7
line 225 16.6 225 121.6 hidden
:::

## 4.8.2 View serializability

Two schedules are **view equivalent** if (1) they have the same transactions and operations; (2) each read operation reads the value written by the same write in both; (3) the **final write** of each item is done by the same transaction. A schedule is **view serializable** if it is view equivalent to a serial schedule.

- Every conflict serializable schedule is view serializable. The reverse is not true if there are **blind writes** (a write without reading the item before).

*Example:* r1(X); w2(X); w1(X); w3(X). The graph has the cycle T1 → T2 → T1, so it is not conflict serializable. But it is view equivalent to T1, T2, T3: r1 reads the first value of X, and T3 does the final write.

- Testing view serializability is an NP-hard problem. In practice the systems use **protocols** such as two-phase locking (module 5), which guarantee serializability without a test.

# 4.9 Transaction Support in SQL

There is no BEGIN statement: a transaction starts by itself with the first SQL statement. It must end with **COMMIT** or **ROLLBACK**. Its characteristics are given with SET TRANSACTION:

- **Access mode:** READ ONLY or READ WRITE
- **Diagnostic area size:** the number of conditions that can be kept
- **Isolation level:**

| Isolation level | Dirty read | Nonrepeatable read | Phantom |
|---|---|---|---|
| READ UNCOMMITTED | Possible | Possible | Possible |
| READ COMMITTED | No | Possible | Possible |
| REPEATABLE READ | No | No | Possible |
| **SERIALIZABLE** (default of the standard) | No | No | No |

- **Dirty read:** reading the update of a transaction that has not committed.
- **Nonrepeatable read:** a second read gives a different value.
- **Phantom:** a query is repeated, and a *new row* of another transaction appears in the result.

```sql
EXEC SQL WHENEVER SQLERROR GOTO UNDO;
EXEC SQL SET TRANSACTION READ WRITE
         DIAGNOSTIC SIZE 5  ISOLATION LEVEL SERIALIZABLE;
EXEC SQL INSERT INTO STUDENT VALUES ('S7', 'Yash', 4, 'Hubli', 20);
EXEC SQL UPDATE TEACHER SET Salary = Salary * 1.1 WHERE DeptNo = 20;
EXEC SQL COMMIT;
GOTO THE_END;
UNDO: EXEC SQL ROLLBACK;
THE_END: ... ;
```

Either both changes are made, or none. Some systems also offer **snapshot isolation**: a transaction sees the committed values at the time when it started.

:::note Common mistakes in this module
- Writing WHERE SeniorId = NULL. The result is always UNKNOWN; use IS NULL.
- Using an aggregate function in WHERE. Conditions on groups belong in HAVING.
- Putting a column in SELECT that is not in GROUP BY.
- Using EXISTS for "all". Use NOT EXISTS twice, or a set difference.
- Saying that a view stores data. A normal view is virtual.
- Giving an edge for two reads. Two reads never conflict.
- Drawing the edge in the wrong direction. It goes from the transaction whose operation is first.
- Mixing up recoverability and serializability. They are two different properties of a schedule.
:::

# 4.10 Practice (with answers)

:::panel
1. Write SQL: the departments with an average salary above 72000. **Answer:** SELECT DeptNo FROM TEACHER GROUP BY DeptNo HAVING AVG(Salary) > 72000; gives 10 and 30
2. Write SQL: the highest marks in every course. **Answer:** SELECT CCode, MAX(Marks) FROM ENROL GROUP BY CCode; C1 92, C2 65, C3 88, C4 81, C5 73
3. What is TRUE OR UNKNOWN, and what is FALSE OR UNKNOWN? **Answer:** TRUE and UNKNOWN
4. Is r1(X); w1(X); r2(X); w2(X); r1(Y); w1(Y) conflict serializable? **Answer:** Yes, equivalent to T1, T2
5. Is r1(X); r3(X); w1(X); r2(X); w3(X) conflict serializable? **Answer:** No, there is a cycle between T1 and T3
6. Is r3(X); r2(X); w3(X); r1(X); w1(X) conflict serializable? **Answer:** Yes, equivalent to T2, T3, T1
7. Classify w1(X); r2(X); c1; c2. **Answer:** Recoverable, not cascadeless
8. Which isolation level allows phantoms but not nonrepeatable reads? **Answer:** REPEATABLE READ
9. How many serial schedules do 4 transactions have? **Answer:** 4! = 24
:::

# Quick Revision

:::panel
- NULL gives UNKNOWN; only TRUE rows are selected; IS NULL.
- Nested queries: IN, ANY, ALL; correlated = once for each outer row; EXISTS and NOT EXISTS.
- Joins in FROM: inner, left, right, full outer.
- WHERE chooses rows, HAVING chooses groups.
- Assertion = condition; trigger = event, condition, action.
- View = virtual table; query modification or materialization; join and aggregate views cannot be updated.
- Problems: lost update, dirty read, incorrect summary, unrepeatable read.
- States: active, partially committed, committed, failed, terminated.
- ACID: atomicity, consistency, isolation, durability.
- Strict, cascadeless, recoverable. Precedence graph without a cycle = conflict serializable.
- Isolation levels: read uncommitted, read committed, repeatable read, serializable.
:::

# 4.11 Important Exam Questions

:::panel
1. Explain nested and correlated nested queries with examples.
2. Explain the EXISTS and NOT EXISTS functions of SQL with examples.
3. Explain the aggregate functions, GROUP BY and HAVING with examples.
4. Explain the joined tables and the outer joins of SQL.
5. What are assertions and triggers? Explain with examples.
6. What is a view? Explain its creation, implementation and update.
7. Why is concurrency control needed? Explain the problems with examples.
8. Explain the states of a transaction with a neat state diagram. What is the system log?
9. Explain the ACID properties of a transaction.
10. Explain recoverable, cascadeless and strict schedules with examples.
11. Explain conflict serializability and the test with a precedence graph.
12. Explain view serializability and compare it with conflict serializability.
13. Explain the transaction support in SQL with the isolation levels.
14. Write SQL queries for a given schema.
:::

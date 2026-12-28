---
code: BIS402
subject: Advanced Java
scheme: VTU 2022 Scheme
module: 5
title: JDBC Objects
syllabus: The Concept of JDBC, JDBC Driver Types, JDBC Packages, A Brief Overview of the JDBC Process, Database Connection, Associating the JDBC/ODBC Bridge with the Database, Statement Objects, ResultSet, Transaction Processing, Metadata, Data Types, Exceptions. (Text Book 2: Ch. 6)
---

# 5.1 The Concept of JDBC

Many programs keep their data in a **database management system (DBMS)** such as MySQL, Oracle, DB2 or PostgreSQL. In the past each DBMS had its own way to communicate with programs. A program that worked with one DBMS had to be rewritten for another one.

**JDBC (Java Database Connectivity)** solves this problem. It is a set of interfaces and classes with which a Java program can work with **any** relational database:

- Sun Microsystems defined the **interfaces** and published them as a specification.
- The makers of the databases write the **JDBC driver**. The driver translates the calls of the Java program into the language of the DBMS, and the answers back into Java.

:::fig One program, many databases
type: draw
size: 460 154.5
poly 125 130.5 275 130.5 275 148.5 125 148.5 thin fill=blue
text 200 137 "Java program" center bold size=7
poly 125 98.5 275 98.5 275 116.5 125 116.5 thin fill=cream
text 200 105 "JDBC API (java.sql)" center bold size=7
poly 85 66.5 315 66.5 315 84.5 85 84.5 thin fill=cream
text 200 73 "DriverManager" center bold size=7
arrow 200 130.5 200 116.5 navy
arrow 200 98.5 200 84.5 navy
poly 39 36.5 131 36.5 131 54.5 39 54.5 thin fill=green
text 85 43.1 "MySQL driver" center bold size=6.8
arrow 85 66.5 85 54.5 navy
poly 50 7 120 7 120 24 50 24 thin fill=lav
text 85 13.1 "MySQL" center bold size=6.8
arrow 85 36.5 85 24 navy
poly 154 36.5 246 36.5 246 54.5 154 54.5 thin fill=green
text 200 43.1 "Oracle driver" center bold size=6.8
arrow 200 66.5 200 54.5 navy
poly 165 7 235 7 235 24 165 24 thin fill=lav
text 200 13.1 "Oracle" center bold size=6.8
arrow 200 36.5 200 24 navy
poly 269 36.5 361 36.5 361 54.5 269 54.5 thin fill=green
text 315 43.1 "PostgreSQL driver" center bold size=6.8
arrow 315 66.5 315 54.5 navy
poly 280 7 350 7 350 24 280 24 thin fill=lav
text 315 13.1 "PostgreSQL" center bold size=6.8
arrow 315 36.5 315 24 navy
text 330 102.5 "the same for all databases" left italic size=6.4
text 372 40.5 "one for each database" left italic size=6.4
text 372 10.5 "databases" left italic size=6.4
:::

**Tasks of a JDBC driver:**

1. Open a connection between the program and the DBMS.
2. Translate the SQL statements that the program sends.
3. Return the data and the error messages in the form of the JDBC specification.
4. Provide **transaction** routines: commit and rollback.
5. Close the connection.

**Advantages:** the program is independent of the DBMS and of the operating system. If the database is changed, only the driver and the address must be changed.

# 5.2 JDBC Driver Types

There are four types of drivers.

:::fig The four types of JDBC drivers
type: draw
size: 460 186.9
text 58 174.9 "Type 1" center bold size=7.6
text 58 163.9 "JDBC/ODBC bridge" center italic size=6.6
poly 12 138.5 104 138.5 104 156.5 12 156.5 thin fill=blue
text 58 145.1 "Java program" center bold size=6.8
arrow 58 138.5 58 123.5 navy
poly 12 97.5 104 97.5 104 123.5 12 123.5 thin fill=pink
text 58 112.4 "JDBC/ODBC" center bold size=6.6
text 58 103.8 "bridge" center bold size=6.6
arrow 58 97.5 58 82.5 navy
poly 12 56.5 104 56.5 104 82.5 12 82.5 thin fill=grey
text 58 67.1 "ODBC driver" center bold size=6.6
arrow 58 56.5 58 26.5 navy
poly 12 7 104 7 104 26 12 26 thin fill=lav
text 58 14.1 "database" center bold size=6.8
text 172 174.9 "Type 2" center bold size=7.6
text 172 163.9 "native API" center italic size=6.6
poly 126 138.5 218 138.5 218 156.5 126 156.5 thin fill=blue
text 172 145.1 "Java program" center bold size=6.8
arrow 172 138.5 172 123.5 navy
poly 126 97.5 218 97.5 218 123.5 126 123.5 thin fill=green
text 172 108.1 "JDBC driver" center bold size=6.6
arrow 172 97.5 172 82.5 navy
poly 126 56.5 218 56.5 218 82.5 126 82.5 thin fill=grey
text 172 71.4 "client library" center bold size=6.6
text 172 62.8 "of the database" center bold size=6.6
arrow 172 56.5 172 26.5 navy
poly 126 7 218 7 218 26 126 26 thin fill=lav
text 172 14.1 "database" center bold size=6.8
text 286 174.9 "Type 3" center bold size=7.6
text 286 163.9 "network protocol" center italic size=6.6
poly 240 138.5 332 138.5 332 156.5 240 156.5 thin fill=blue
text 286 145.1 "Java program" center bold size=6.8
arrow 286 138.5 286 123.5 navy
poly 240 97.5 332 97.5 332 123.5 240 123.5 thin fill=green
text 286 112.4 "JDBC driver" center bold size=6.6
text 286 103.8 "(pure Java)" center bold size=6.6
arrow 286 97.5 286 82.5 navy
poly 240 56.5 332 56.5 332 82.5 240 82.5 thin fill=cream
text 286 71.4 "middleware" center bold size=6.6
text 286 62.8 "server" center bold size=6.6
arrow 286 56.5 286 26.5 navy
poly 240 7 332 7 332 26 240 26 thin fill=lav
text 286 14.1 "database" center bold size=6.8
text 400 174.9 "Type 4" center bold size=7.6
text 400 163.9 "database protocol" center italic size=6.6
poly 354 138.5 446 138.5 446 156.5 354 156.5 thin fill=blue
text 400 145.1 "Java program" center bold size=6.8
arrow 400 138.5 400 123.5 navy
poly 354 97.5 446 97.5 446 123.5 354 123.5 thin fill=green
text 400 112.4 "JDBC driver" center bold size=6.6
text 400 103.8 "(pure Java)" center bold size=6.6
arrow 400 97.5 400 26.5 navy
poly 354 7 446 7 446 26 354 26 thin fill=lav
text 400 14.1 "database" center bold size=6.8
:::

**Type 1: JDBC-to-ODBC driver (bridge).** ODBC (Open Database Connectivity) is a similar interface from Microsoft, which is written in C. The bridge translates JDBC calls into ODBC calls. It is **slow**, because every call is translated twice, and an ODBC driver must be installed on each computer. It should be used only for tests. The bridge was **removed in Java 8**.

**Type 2: Java/native code driver.** Java classes call the library of the database maker, which is written in C or C++. It is faster than type 1, but the library must be on each computer, and the program is **not portable**.

**Type 3: JDBC driver with middleware.** The driver is written in Java. It sends the request over the network in a neutral form to a **middleware server**, which translates it for the DBMS. No library is needed on the client, and one driver works for several databases; but an additional server is necessary.

**Type 4: database protocol driver.** The driver is pure Java and speaks the network protocol of the DBMS **directly**. There is no translation in between, so it is the **fastest** type. It is the usual type today, for example MySQL Connector/J.

| Point | Type 1 | Type 2 | Type 3 | Type 4 |
|---|---|---|---|---|
| Written in | Java and C | Java and C | Java | Java |
| Installation on the client | ODBC driver | Library of the database | None | None |
| Portable | No | No | Yes | Yes |
| Speed | Lowest | Good | Good | Highest |
| Driver for each database | No (ODBC driver) | Yes | No | Yes |

# 5.3 JDBC Packages

| Package | Content |
|---|---|
| **java.sql** | Core of JDBC: DriverManager, Connection, Statement, PreparedStatement, CallableStatement, ResultSet, DatabaseMetaData, SQLException, ... |
| **javax.sql** | Extensions for servers: DataSource, connection pools, RowSet, distributed transactions |

Both packages are part of Java SE. The driver is an additional jar file, for example `mysql-connector-j-9.x.jar`. It must be in the class path, or in `WEB-INF/lib` of a web application.

# 5.4 A Brief Overview of the JDBC Process

Every JDBC program follows the same steps.

:::fig Steps of a JDBC program
type: draw
size: 460 62.6
poly 7 22.6 73 22.6 73 56.6 7 56.6 thin fill=grey
text 40 41.5 "1. load" center bold size=6.8
text 40 32.9 "the driver" center bold size=6.8
text 40 7 "Class.forName()" center italic size=6.2
arrow 73 39.6 83 39.6 navy
poly 83 22.6 149 22.6 149 56.6 83 56.6 thin fill=green
text 116 41.5 "2. open the" center bold size=6.8
text 116 32.9 "connection" center bold size=6.8
text 116 7 "getConnection()" center italic size=6.2
arrow 149 39.6 159 39.6 navy
poly 159 22.6 225 22.6 225 56.6 159 56.6 thin fill=cream
text 192 41.5 "3. create a" center bold size=6.8
text 192 32.9 "statement" center bold size=6.8
text 192 7 "createStatement()" center italic size=6.2
arrow 225 39.6 235 39.6 navy
poly 235 22.6 301 22.6 301 56.6 235 56.6 thin fill=blue
text 268 41.5 "4. run the" center bold size=6.8
text 268 32.9 "SQL query" center bold size=6.8
text 268 7 "executeQuery()" center italic size=6.2
arrow 301 39.6 311 39.6 navy
poly 311 22.6 377 22.6 377 56.6 311 56.6 thin fill=lav
text 344 41.5 "5. read the" center bold size=6.8
text 344 32.9 "result" center bold size=6.8
text 344 7 "next(), getX()" center italic size=6.2
arrow 377 39.6 387 39.6 navy
poly 387 22.6 453 22.6 453 56.6 387 56.6 thin fill=pink
text 420 37.2 "6. close" center bold size=6.8
text 420 7 "close()" center italic size=6.2
:::

**Step 1: load the driver.** `Class.forName()` loads the driver class, and the driver registers itself with the DriverManager.

```
Class.forName("com.mysql.cj.jdbc.Driver");
```

If the class is not found, a **ClassNotFoundException** is thrown. Since JDBC 4.0 (Java 6) drivers in the class path are found **automatically**, so this step can be left out.

**Step 2: connect to the DBMS.**

```
String url = "jdbc:mysql://localhost:3306/college";
Connection con = DriverManager.getConnection(url, "student", "secret");
```

**Step 3: create a statement and execute the query.**

```
Statement st = con.createStatement();
ResultSet rs = st.executeQuery("SELECT usn, name FROM student");
```

**Step 4: process the data.** `next()` moves to the next row and returns false after the last one.

```
while (rs.next())
    System.out.println(rs.getString(1) + " " + rs.getString("name"));
```

A column can be named by its **number (from 1, not 0)** or by its **name**.

**Step 5: terminate the connection.** `rs.close(); st.close(); con.close();` A connection uses memory of the DBMS, so it must always be closed, also after an error. The easiest way is **try-with-resources**, which closes the objects automatically:

```
try (Connection con = DriverManager.getConnection(url, user, password);
     Statement st = con.createStatement();
     ResultSet rs = st.executeQuery(query)) {
    while (rs.next()) { ... }
}
```

# 5.5 Database Connection

## 5.5.1 The URL

The DBMS is found with a **JDBC URL**. It has three parts, separated by colons:

**jdbc : subprotocol : subname**

- **jdbc** is the protocol; it is the same for all drivers.
- **subprotocol** is the name of the driver or DBMS.
- **subname** gives the server, the port and the name of the database.

:::note Example 1 (parts of a JDBC URL)
`jdbc:mysql://localhost:3306/college`

Protocol **jdbc**, subprotocol **mysql**, server **localhost**, port **3306**, database **college**.

| DBMS | Typical URL |
|---|---|
| MySQL | jdbc:mysql://localhost:3306/college |
| Oracle | jdbc:oracle:thin:@localhost:1521:XE |
| PostgreSQL | jdbc:postgresql://localhost:5432/college |
| ODBC bridge (old) | jdbc:odbc:CollegeDSN |
:::

## 5.5.2 The connection

The method **getConnection()** of the class DriverManager returns an object of the type **Connection**. There are three forms.

| Form | Use |
|---|---|
| getConnection(String url) | The DBMS needs no login |
| getConnection(String url, String user, String password) | Usual form |
| getConnection(String url, Properties p) | User, password and other settings are in a Properties object, often read from a file |

```
Properties p = new Properties();
try (FileInputStream in = new FileInputStream("db.properties")) { p.load(in); }
Connection con = DriverManager.getConnection(url, p);
```

If the connection is not possible, an **SQLException** is thrown.

## 5.5.3 Time-out

A program should not wait forever if the DBMS does not answer. **`DriverManager.setLoginTimeout(int seconds)`** sets the longest waiting time for a connection; `getLoginTimeout()` returns it.

## 5.5.4 Connection pool

Opening a connection takes much time. If each request of a web page opened its own connection, the server would be slow. A **connection pool** opens some connections once and keeps them open. A program borrows a free connection and gives it back.

:::fig A connection pool keeps connections open
type: draw
size: 460 109
poly 22 76 98 76 98 94 22 94 thin fill=blue
text 60 82.6 "request 1" center bold size=6.8
poly 22 46 98 46 98 64 22 64 thin fill=blue
text 60 52.6 "request 2" center bold size=6.8
poly 22 16 98 16 98 34 22 34 thin fill=blue
text 60 22.6 "new request" center bold size=6.8
poly 155 7 285 7 285 103 155 103 thin fill=grey
text 220 88.4 "connection pool" center bold size=7
poly 168 67 272 67 272 83 168 83 thin fill=cream
text 220 72.6 "connection 1: used" center size=6.6
poly 168 45 272 45 272 61 168 61 thin fill=cream
text 220 50.6 "connection 2: used" center size=6.6
poly 168 23 272 23 272 39 168 39 thin fill=green
text 220 28.6 "connection 3: free" center size=6.6
arrow 98 85 166 76 navy
arrow 98 55 166 53 navy
arrow 98 25 166 31 navy
poly 345 35 435 35 435 75 345 75 thin fill=lav
text 390 52.5 "database" center bold size=7
arrow 286 55 344 55 navy
text 315 58.4 "stay open" center italic size=6.4
:::

The pool belongs to the server. The program finds it with a name through **JNDI** (Java Naming and Directory Interface):

```
Context ctx = new InitialContext();
DataSource ds = (DataSource) ctx.lookup("java:comp/env/jdbc/college");
Connection con = ds.getConnection();
// ... work with the database ...
con.close();                       // only gives the connection back to the pool
```

# 5.6 Associating the JDBC/ODBC Bridge with the Database

With the bridge, a program does not name the database directly. It uses a **DSN (Data Source Name)**. The DSN is a name for an ODBC driver together with a database, and it is made with the **ODBC Data Source Administrator** of Windows.

:::fig Way of a query with the JDBC/ODBC bridge
type: draw
size: 460 60.6
poly 6 24.6 82 24.6 82 54.6 6 54.6 thin fill=blue
text 44 37.2 "Java program" center bold size=6.8
poly 104 24.6 180 24.6 180 54.6 104 54.6 thin fill=pink
text 142 41.5 "JDBC/ODBC" center bold size=6.8
text 142 32.9 "bridge" center bold size=6.8
poly 202 24.6 278 24.6 278 54.6 202 54.6 thin fill=grey
text 240 41.5 "ODBC driver" center bold size=6.8
text 240 32.9 "manager" center bold size=6.8
poly 300 24.6 376 24.6 376 54.6 300 54.6 thin fill=grey
text 338 37.2 "ODBC driver" center bold size=6.8
poly 397 24.6 463 24.6 463 54.6 397 54.6 thin fill=lav
text 430 37.2 "database" center bold size=6.8
arrow 82 39.6 104 39.6 navy
arrow 180 39.6 202 39.6 navy
arrow 278 39.6 300 39.6 navy
arrow 376 39.6 397 39.6 navy
text 240 7 "finds the driver and the database with the DSN" center italic size=6.6
line 240 24.6 240 17.6 thin
:::

**Steps:**

1. Open **Control Panel → Administrative Tools (Windows Tools) → ODBC Data Sources**.
2. Select the tab **User DSN** (only for this user) or **System DSN** (for all users) and click **Add**.
3. Select the **ODBC driver** of the database, for example Microsoft Access Driver, and click **Finish**.
4. Enter the **data source name**, for example `CollegeDSN`, and a short description.
5. Click **Select** and choose the database file. If needed, enter the user name and the password under **Advanced**.
6. Click **OK**. The DSN is now in the list.

The program then used these lines:

```
Class.forName("sun.jdbc.odbc.JdbcOdbcDriver");
Connection con = DriverManager.getConnection("jdbc:odbc:CollegeDSN", "user", "password");
```

**Note:** these lines work only up to **Java 7**. Since Java 8 the bridge is not included; use the type 4 driver of the database.

# 5.7 Statement Objects

A statement object carries an SQL statement to the DBMS. There are three types.

| Interface | Created with | Used for |
|---|---|---|
| **Statement** | con.createStatement() | A query that is executed once |
| **PreparedStatement** | con.prepareStatement(sql) | A query that is compiled first and executed many times, with values for ? |
| **CallableStatement** | con.prepareCall(sql) | Calling a stored procedure |

## 5.7.1 Statement

| Method | Use | Returns |
|---|---|---|
| executeQuery(String sql) | SELECT | A ResultSet |
| executeUpdate(String sql) | INSERT, UPDATE, DELETE, CREATE TABLE | int: number of changed rows (0 for CREATE) |
| execute(String sql) | Any statement | true if there is a ResultSet |

## 5.7.2 PreparedStatement

The DBMS must check and **compile** each query before it runs it. If a query is used many times with other values, a **PreparedStatement** is better: it is compiled once. The places for the values are marked with **?**. They are numbered from 1 and filled with `setX()` methods.

```
PreparedStatement ps = con.prepareStatement("SELECT name FROM student WHERE usn = ? AND marks > ?");
ps.setString(1, "IS07");
ps.setInt(2, 40);
ResultSet rs = ps.executeQuery();
```

**Advantages:** faster for repeated queries; no quotation marks are needed; safe against **SQL injection**.

:::note Example 2 (SQL injection)
A login page joins the texts of the user to a query. The user types the ID `asha01` and the password `x' OR '1'='1`. The query becomes

`SELECT name FROM users WHERE user_id = 'asha01' AND password = 'x' OR '1'='1'`

The last part is **always true**, so the login works without the password. With a PreparedStatement the whole input is only a **value**. The DBMS searches for a password with exactly this text and finds none.
:::

## 5.7.3 CallableStatement

A **stored procedure** is a block of code with a name that is stored in the DBMS. A CallableStatement calls it. The parameters have three modes.

| Mode | Direction | Method |
|---|---|---|
| IN | Program → procedure | setX() |
| OUT | Procedure → program | registerOutParameter(), then getX() |
| INOUT | Both | setX() and registerOutParameter(), then getX() |

The procedure in MySQL and its call:

```
CREATE PROCEDURE topMarks(OUT m INT) SELECT MAX(marks) INTO m FROM student;
```

```
CallableStatement cs = con.prepareCall("{CALL topMarks(?)}");
cs.registerOutParameter(1, Types.INTEGER);
cs.execute();
System.out.println("Highest marks: " + cs.getInt(1));
```

| Point | Statement | PreparedStatement | CallableStatement |
|---|---|---|---|
| Purpose | Simple query | Repeated query with values | Stored procedure |
| Compiled | At each execution | Once | In the DBMS |
| Parameters | None | IN | IN, OUT, INOUT |
| Safe against injection | No, if texts are joined | Yes | Yes, with parameters |

## 5.7.4 Lab program 11: student database

Insert data into a student database and use update, delete and search.

```
import java.sql.*;

public class StudentDB {
    static final String URL = "jdbc:mysql://localhost:3306/college";

    static void show(Statement st, String title) throws SQLException {
        System.out.println(title);
        try (ResultSet rs = st.executeQuery("SELECT * FROM student ORDER BY usn")) {
            while (rs.next())
                System.out.printf("  %-5s %-7s %d%n", rs.getString(1),
                    rs.getString("name"), rs.getInt("marks"));
        }
    }
    public static void main(String[] args) {
        try (Connection con = DriverManager.getConnection(URL, "student", "secret");
             Statement st = con.createStatement()) {

            st.executeUpdate("CREATE TABLE student (usn VARCHAR(10) PRIMARY KEY, "
                + "name VARCHAR(30) NOT NULL, marks INT)");

            String sql = "INSERT INTO student VALUES (?, ?, ?)";       // 1. insert
            try (PreparedStatement ps = con.prepareStatement(sql)) {
                Object[][] data = {{"IS02", "Arjun", 78}, {"IS07", "Meena", 91}, {"IS11", "Farha", 64}};
                for (Object[] d : data) {
                    ps.setString(1, (String) d[0]);
                    ps.setString(2, (String) d[1]);
                    ps.setInt(3, (Integer) d[2]);
                    ps.executeUpdate();
                }
            }
            show(st, "After insert");

            int n = st.executeUpdate("UPDATE student SET marks = marks + 5 WHERE marks < 80");
            show(st, "After update: " + n + " rows");                  // 2. update

            n = st.executeUpdate("DELETE FROM student WHERE usn = 'IS02'");
            show(st, "After delete: " + n + " row");                   // 3. delete

            try (PreparedStatement ps =
                     con.prepareStatement("SELECT name, marks FROM student WHERE usn = ?")) {
                for (String usn : new String[]{"IS07", "IS99"}) {      // 4. search
                    ps.setString(1, usn);
                    try (ResultSet rs = ps.executeQuery()) {
                        System.out.println("Search " + usn + ": "
                            + (rs.next() ? rs.getString(1) + ", " + rs.getInt(2) : "not found"));
                    }
                }
            }
        } catch (SQLException e) {
            System.out.println("Error " + e.getErrorCode() + ": " + e.getMessage());
        }
    }
}
```

**Output:**

```
After insert
  IS02  Arjun   78
  IS07  Meena   91
  IS11  Farha   64
After update: 2 rows
  IS02  Arjun   83
  IS07  Meena   91
  IS11  Farha   69
After delete: 1 row
  IS07  Meena   91
  IS11  Farha   69
Search IS07: Meena, 91
Search IS99: not found
```

**Check:** the update adds 5 to all marks below 80: 78 becomes 83 and 64 becomes 69. So two rows are changed, and 91 stays.

**Before a second run:** the program creates the table itself. If the table is already there, delete it first with `DROP TABLE student;`. This is also true for the next programs.

# 5.8 ResultSet

A **ResultSet** contains the answer of a query as a virtual table with rows and columns. A **virtual cursor** points to one row. At the beginning it is **before the first row**, so `next()` must be called before the first value is read.

`getX(column)` reads a value of the current row, where X is the type: `getString`, `getInt`, `getDouble`, `getDate`, `getBoolean`, ...

## 5.8.1 Scrollable ResultSet

Normally the cursor moves only forward. If it shall also move back or jump, the type is given when the statement is created:

`con.createStatement(type, concurrency)`

| Constant for the type | Meaning |
|---|---|
| TYPE_FORWARD_ONLY | Only forward (default) |
| TYPE_SCROLL_INSENSITIVE | In both directions; changes by other programs are not seen |
| TYPE_SCROLL_SENSITIVE | In both directions; changes by other programs are seen |

:::fig Positions of the cursor in a ResultSet
type: draw
size: 460 124
poly 76 102 126 102 126 118 76 118 thin fill=grey
text 101 107.6 "usn" center bold size=6.8
poly 126 102 196 102 196 118 126 118 thin fill=grey
text 161 107.6 "name" center bold size=6.8
poly 196 102 246 102 246 118 196 118 thin fill=grey
text 221 107.6 "marks" center bold size=6.8
poly 76 86 126 86 126 102 76 102 thin fill=white
text 101 91.6 "IS02" center size=6.8
poly 126 86 196 86 196 102 126 102 thin fill=white
text 161 91.6 "Arjun" center size=6.8
poly 196 86 246 86 246 102 196 102 thin fill=white
text 221 91.6 "78" center size=6.8
text 66 89 "1" right size=6.4
poly 76 70 126 70 126 86 76 86 thin fill=cream
text 101 75.6 "IS07" center size=6.8
poly 126 70 196 70 196 86 126 86 thin fill=cream
text 161 75.6 "Meena" center size=6.8
poly 196 70 246 70 246 86 196 86 thin fill=cream
text 221 75.6 "91" center size=6.8
text 66 73 "2" right size=6.4
poly 76 54 126 54 126 70 76 70 thin fill=white
text 101 59.6 "IS11" center size=6.8
poly 126 54 196 54 196 70 126 70 thin fill=white
text 161 59.6 "Farha" center size=6.8
poly 196 54 246 54 246 70 196 70 thin fill=white
text 221 59.6 "64" center size=6.8
text 66 57 "3" right size=6.4
poly 76 38 126 38 126 54 76 54 thin fill=white
text 101 43.6 "IS15" center size=6.8
poly 126 38 196 38 196 54 126 54 thin fill=white
text 161 43.6 "Ravi" center size=6.8
poly 196 38 246 38 246 54 196 54 thin fill=white
text 221 43.6 "NULL" center size=6.8
text 66 41 "4" right size=6.4
poly 76 22 126 22 126 38 76 38 thin fill=white
text 101 27.6 "IS21" center size=6.8
poly 126 22 196 22 196 38 126 38 thin fill=white
text 161 27.6 "Asha" center size=6.8
poly 196 22 246 22 246 38 196 38 thin fill=white
text 221 27.6 "85" center size=6.8
text 66 25 "5" right size=6.4
arrow 276 110 250 110 navy
text 281 105 "beforeFirst(): start position" left size=6.4
arrow 276 94 250 94 navy
text 281 89 "first(), absolute(1)" left size=6.4
arrow 276 78 250 78 navy
text 281 73 "absolute(2), or relative(1) from row 1" left size=6.4
arrow 276 30 250 30 navy
text 281 25 "last(), absolute(-1)" left size=6.4
arrow 276 12 250 12 navy
text 281 7 "afterLast()" left size=6.4
:::

| Method | Moves the cursor to |
|---|---|
| next(), previous() | The next row, the previous row |
| first(), last() | The first row, the last row |
| absolute(int n) | Row n; a negative n counts from the end |
| relative(int n) | n rows forward, or back if n is negative |
| beforeFirst(), afterLast() | Before the first row, after the last row |
| getRow() | Does not move; returns the number of the row |

:::note Example 3 (follow the cursor)
A scrollable ResultSet has 5 rows.

| Call | next() | next() | relative(2) | previous() | absolute(-2) | next() |
|---|---|---|---|---|---|---|
| Row | 1 | 2 | 4 | 3 | 4 | 5 |

Another `next()` moves behind the last row and returns **false**.
:::

## 5.8.2 Fetch size

The driver does not bring all rows at once. The method `setFetchSize(int rows)` suggests how many rows are brought in one step.

:::note Example 4 (fetch size)
A query returns 1000 rows. With a fetch size of 10 the driver needs 1000 / 10 = **100** steps over the network; with a fetch size of 50 only 1000 / 50 = **20** steps. A very large value needs more memory in the program.
:::

## 5.8.3 Updatable ResultSet

With **CONCUR_UPDATABLE** rows can be changed directly in the ResultSet (the default is **CONCUR_READ_ONLY**). The query must read from **one table** and contain its primary key.

| Task | Methods |
|---|---|
| Change a row | updateX(column, value), then **updateRow()** |
| Delete a row | **deleteRow()** |
| Insert a row | moveToInsertRow(), updateX(...), then **insertRow()** |

Without `updateRow()` or `insertRow()` the change is not written into the database.

**Setup.java** makes the table for this program and for two later ones:

```
import java.sql.*;

class Setup {
    static void fill(Connection con) throws SQLException {
        try (Statement st = con.createStatement()) {
            st.executeUpdate("CREATE TABLE student (usn VARCHAR(10) PRIMARY KEY, "
                + "name VARCHAR(30) NOT NULL, marks INT)");
            st.executeUpdate("INSERT INTO student VALUES ('IS02','Arjun',78), ('IS07','Meena',91), "
                + "('IS11','Farha',64), ('IS15','Ravi',NULL), ('IS21','Asha',85)");
        }
    }
}
```

**ScrollDemo.java**

```
import java.sql.*;

public class ScrollDemo {
    static final String URL = "jdbc:mysql://localhost:3306/college";

    public static void main(String[] args) throws SQLException {
        try (Connection con = DriverManager.getConnection(URL, "student", "secret")) {
            Setup.fill(con);                         // table student with 5 rows
            Statement st = con.createStatement(ResultSet.TYPE_SCROLL_INSENSITIVE,
                                               ResultSet.CONCUR_UPDATABLE);
            ResultSet rs = st.executeQuery("SELECT usn, name, marks FROM student ORDER BY usn");
            rs.first();       System.out.println("first       " + rs.getString("name"));
            rs.last();        System.out.println("last        " + rs.getString("name")
                                                 + ", row " + rs.getRow());
            rs.previous();    System.out.println("previous    " + rs.getString("name"));
            rs.absolute(2);   System.out.println("absolute(2) " + rs.getString("name"));
            rs.relative(2);   System.out.println("relative(2) " + rs.getString("name"));

            rs.absolute(3);                          // change row 3
            rs.updateInt("marks", 70);
            rs.updateRow();
            rs.absolute(1);                          // delete row 1
            rs.deleteRow();
            rs.moveToInsertRow();                    // insert a new row
            rs.updateString("usn", "IS30");
            rs.updateString("name", "Kiran");
            rs.updateInt("marks", 88);
            rs.insertRow();

            rs = st.executeQuery("SELECT usn, name, marks FROM student ORDER BY usn");
            while (rs.next())
                System.out.println(rs.getString(1) + " " + rs.getString(2) + " " + rs.getInt(3));
        }
    }
}
```

**Output:**

```
first       Arjun
last        Asha, row 5
previous    Ravi
absolute(2) Meena
relative(2) Ravi
IS07 Meena 91
IS11 Farha 70
IS15 Ravi 0
IS21 Asha 85
IS30 Kiran 88
```

Farha has now 70 marks, Arjun is deleted and Kiran is new. The marks of Ravi are NULL in the database; `getInt()` returns **0** for NULL.

# 5.9 Transaction Processing

A **transaction** is a group of SQL statements that belong together: **either all of them are done, or none**. Example: a transfer of money consists of a debit and a credit. If the second step fails, the first one must be undone.

**Properties (ACID):** **A**tomicity (all or nothing), **C**onsistency (the rules of the database stay valid), **I**solation (transactions do not disturb each other), **D**urability (after the commit the data are safe).

By default a connection is in the mode **auto-commit**: each statement is its own transaction and is saved at once.

| Method of Connection | Meaning |
|---|---|
| setAutoCommit(false) | Switches auto-commit off; the statements are collected in a transaction |
| commit() | Saves all changes since the last commit |
| rollback() | Undoes all changes since the last commit |
| setSavepoint(String name) | Marks a point inside the transaction |
| rollback(Savepoint sp) | Undoes only the changes after this point |
| releaseSavepoint(Savepoint sp) | Removes the point |

:::fig A transfer with commit and with rollback
type: draw
size: 460 114
poly 42 73.6 114 73.6 114 95.6 42 95.6 thin fill=white
text 78 86.5 "1 : 5000" center size=6.6
text 78 77.9 "2 : 1000" center size=6.6
poly 130 74.6 194 74.6 194 94.6 130 94.6 thin fill=cream
text 162 82.2 "debit 700" center bold size=6.6
arrow 114 84.6 130 84.6 navy
poly 204 74.6 268 74.6 268 94.6 204 94.6 thin fill=cream
text 236 82.2 "credit 700" center bold size=6.6
arrow 194 84.6 204 84.6 navy
poly 278 74.6 342 74.6 342 94.6 278 94.6 thin fill=green
text 310 82.2 "commit()" center bold size=6.6
arrow 268 84.6 278 84.6 navy
arrow 342 84.6 358 84.6 navy
poly 358 73.6 430 73.6 430 95.6 358 95.6 thin fill=white
text 394 86.5 "1 : 4300" center size=6.6
text 394 77.9 "2 : 1700" center size=6.6
text 236 61 "both changes are saved" center italic size=6.6
poly 42 19.6 114 19.6 114 41.6 42 41.6 thin fill=white
text 78 32.5 "1 : 4300" center size=6.6
text 78 23.9 "2 : 1700" center size=6.6
poly 130 20.6 194 20.6 194 40.6 130 40.6 thin fill=cream
text 162 28.2 "debit 700" center bold size=6.6
arrow 114 30.6 130 30.6 navy
poly 204 20.6 268 20.6 268 40.6 204 40.6 thin fill=pink
text 236 28.2 "credit fails" center bold size=6.6
arrow 194 30.6 204 30.6 navy
poly 278 20.6 342 20.6 342 40.6 278 40.6 thin fill=lav
text 310 28.2 "rollback()" center bold size=6.6
arrow 268 30.6 278 30.6 navy
arrow 342 30.6 358 30.6 navy
poly 358 19.6 430 19.6 430 41.6 358 41.6 thin fill=white
text 394 32.5 "1 : 4300" center size=6.6
text 394 23.9 "2 : 1700" center size=6.6
text 236 7 "no change is saved" center italic size=6.6
text 78 102 "before" center bold size=6.6
text 394 102 "after" center bold size=6.6
:::

```
import java.sql.*;

public class TransDemo {
    static final String URL = "jdbc:mysql://localhost:3306/college";
    static Connection con;

    static void change(int acc, int amount) throws SQLException {
        try (PreparedStatement ps = con.prepareStatement(
                "UPDATE account SET balance = balance + ? WHERE no = ?")) {
            ps.setInt(1, amount); ps.setInt(2, acc);
            if (ps.executeUpdate() == 0) throw new SQLException("Account " + acc + " not found");
        }
    }
    static void transfer(int from, int to, int amount) throws SQLException {
        try {
            change(from, -amount);
            change(to, amount);
            con.commit();                            // both changes together
            System.out.println("Committed   " + balances());
        } catch (SQLException e) {
            con.rollback();                          // none of them
            System.out.println("Rolled back " + balances() + "  (" + e.getMessage() + ")");
        }
    }
    static String balances() throws SQLException {
        String s = "";
        try (Statement st = con.createStatement();
             ResultSet rs = st.executeQuery("SELECT no, balance FROM account ORDER BY no")) {
            while (rs.next()) s += rs.getInt(1) + ":" + rs.getInt(2) + " ";
        }
        return s.trim();
    }
    public static void main(String[] args) throws SQLException {
        con = DriverManager.getConnection(URL, "student", "secret");
        try (Statement st = con.createStatement()) {
            st.executeUpdate("CREATE TABLE account (no INT PRIMARY KEY, balance INT)");
            st.executeUpdate("INSERT INTO account VALUES (1, 5000), (2, 1000)");
        }
        con.setAutoCommit(false);                    // start of transaction processing
        transfer(1, 2, 700);
        transfer(1, 9, 700);                         // account 9 does not exist

        change(1, -100);
        Savepoint sp = con.setSavepoint("sp1");
        change(2, 9999);
        con.rollback(sp);                            // undo only the change after sp1
        con.commit();
        System.out.println("Savepoint   " + balances());
        con.close();
    }
}
```

**Output:**

```
Committed   1:4300 2:1700
Rolled back 1:4300 2:1700  (Account 9 not found)
Savepoint   1:4200 2:1700
```

**Explanation:**

1. **First transfer:** 5000 - 700 = 4300 and 1000 + 700 = 1700. The sum stays 6000.
2. **Second transfer:** account 9 does not exist. The debit was already done, but `rollback()` undoes it.
3. **Savepoint:** the debit of 100 is before the savepoint and is kept: 4300 - 100 = 4200. The credit of 9999 is after it and is undone.

## 5.9.1 Batch updates

Several statements can be collected in a **batch** and sent together. This saves many steps over the network.

| Method | Meaning |
|---|---|
| addBatch() | Adds a statement to the batch |
| executeBatch() | Sends all; returns an array int[] with the number of changed rows of each statement |
| clearBatch() | Removes all statements from the batch |

The program in section 5.12 uses a batch.

## 5.9.2 Keeping a ResultSet open after a commit

After `commit()` an open ResultSet may be closed. The third argument of `createStatement()` sets the behaviour: **HOLD_CURSORS_OVER_COMMIT** keeps it open, **CLOSE_CURSORS_AT_COMMIT** closes it.

# 5.10 Metadata

**Metadata** are data **about data**, for example the name of a table, the number of columns or the type of a column. JDBC has two interfaces for them.

| DatabaseMetaData | ResultSetMetaData |
|---|---|
| Describes the whole database | Describes the columns of one ResultSet |
| `con.getMetaData()` | `rs.getMetaData()` |
| getDatabaseProductName(): name of the DBMS | getColumnCount(): number of columns |
| getUserName(): name of the user | getColumnName(int n): name of column n |
| getURL(): address of the database | getColumnType(int n): SQL type as a number |
| getSchemas(), getTables(...) | getColumnTypeName(int n): name of the type |
| getPrimaryKeys(...), getProcedures(...) | isNullable(int n): is NULL allowed? |

```
import java.sql.*;

public class MetaDemo {
    static final String URL = "jdbc:mysql://localhost:3306/college";

    public static void main(String[] args) throws SQLException {
        try (Connection con = DriverManager.getConnection(URL, "student", "secret")) {
            Setup.fill(con);
            DatabaseMetaData db = con.getMetaData();
            System.out.println("JDBC " + db.getJDBCMajorVersion() + "." + db.getJDBCMinorVersion()
                + ", transactions: " + db.supportsTransactions());
            try (ResultSet k = db.getPrimaryKeys(null, null, "student")) {
                while (k.next()) System.out.println("Primary key " + k.getString("COLUMN_NAME"));
            }
            try (Statement st = con.createStatement();
                 ResultSet rs = st.executeQuery("SELECT * FROM student WHERE usn = 'IS15'")) {
                ResultSetMetaData md = rs.getMetaData();
                for (int i = 1; i <= md.getColumnCount(); i++)
                    System.out.println(md.getColumnName(i) + ": type " + md.getColumnType(i)
                        + ", NULL allowed: " + (md.isNullable(i) == ResultSetMetaData.columnNullable));
                rs.next();
                int m = rs.getInt("marks");          // NULL is read as 0
                System.out.println("marks = " + m + ", was NULL: " + rs.wasNull());
            }
        }
    }
}
```

**Output:**

```
JDBC 4.2, transactions: true
Primary key usn
usn: type 12, NULL allowed: false
name: type 12, NULL allowed: false
marks: type 4, NULL allowed: true
marks = 0, was NULL: true
```

The numbers are constants of the class `java.sql.Types`: 12 is **VARCHAR** and 4 is **INTEGER**. After `getInt()` returned 0, **`wasNull()`** tells whether the value was NULL.

# 5.11 Data Types

SQL and Java have different data types. The `setX()` and `getX()` methods convert them.

| SQL type | Java type | Methods |
|---|---|---|
| CHAR, VARCHAR, LONGVARCHAR | String | setString, getString |
| NUMERIC, DECIMAL | java.math.BigDecimal | setBigDecimal, getBigDecimal |
| BIT, BOOLEAN | boolean | setBoolean, getBoolean |
| TINYINT | byte | setByte, getByte |
| SMALLINT | short | setShort, getShort |
| INTEGER | int | setInt, getInt |
| BIGINT | long | setLong, getLong |
| REAL | float | setFloat, getFloat |
| FLOAT, DOUBLE | double | setDouble, getDouble |
| BINARY, VARBINARY, LONGVARBINARY | byte[] | setBytes, getBytes |
| DATE | java.sql.Date | setDate, getDate |
| TIME | java.sql.Time | setTime, getTime |
| TIMESTAMP | java.sql.Timestamp | setTimestamp, getTimestamp |
| BLOB, CLOB | java.sql.Blob, java.sql.Clob | getBlob, getClob |
| ARRAY | java.sql.Array | setArray, getArray |

**Points to remember:**

- **java.sql.Date** contains only the date; **Time** contains only the time; **Timestamp** contains both.
- A date is written as year-month-day: `java.sql.Date.valueOf("2026-08-15")`.
- Money should be stored as DECIMAL and read as **BigDecimal**, because double is not exact.
- **BLOB** (binary large object) is for pictures and files, **CLOB** (character large object) for long texts.
- NULL is written with `ps.setNull(3, Types.INTEGER)`.

# 5.12 Exceptions

JDBC methods report errors with three exception classes.

:::fig Important exception classes of JDBC
type: draw
size: 460 126
poly 145 103 255 103 255 120 145 120 thin fill=grey
text 200 109.1 "java.lang.Exception" center bold size=6.6
poly 150 71 250 71 250 88 150 88 thin fill=pink
text 200 77.1 "SQLException" center bold size=6.6
arrow 200 88 200 103 navy
poly 17 35 107 35 107 52 17 52 thin fill=cream
text 62 41.1 "SQLWarning" center bold size=6.6
arrow 62 52 169.6 71 navy
poly 142 35 258 35 258 52 142 52 thin fill=lav
text 200 41.1 "BatchUpdateException" center bold size=6.6
arrow 200 52 200 71 navy
poly 282 29 422 29 422 54 282 54 thin fill=lav
text 352 43.4 "SQLIntegrityConstraint-" center bold size=6.6
text 352 34.8 "ViolationException" center bold size=6.6
arrow 352 54 233.4 71 navy
poly 17 7 107 7 107 24 17 24 thin fill=cream
text 62 13.1 "DataTruncation" center bold size=6.6
arrow 62 24 62 35 navy
:::

**1. SQLException:** an error of the SQL statement or of the connection. It is a checked exception, so it must be caught or declared.

| Method | Returns |
|---|---|
| getMessage() | The error message |
| getErrorCode() | The error number of the DBMS |
| getSQLState() | A code of five characters that is the same for many DBMS |
| getNextException() | The next exception of a chain, or null |

**2. SQLWarning:** a warning that does **not** stop the program. It is not thrown. It is read with `getWarnings()` of the Connection, Statement or ResultSet, and further ones with `getNextWarning()`.

**3. DataTruncation:** a value was cut because it is too long for the column. `getDataSize()` returns the correct length and `getTransferSize()` the length that was really transferred.

**Program:** a batch, followed by a row with an existing key

```
import java.sql.*;

public class BatchDemo {
    static final String URL = "jdbc:mysql://localhost:3306/college";

    public static void main(String[] args) {
        try (Connection con = DriverManager.getConnection(URL, "student", "secret")) {
            Setup.fill(con);
            try (PreparedStatement ps =
                     con.prepareStatement("INSERT INTO student VALUES (?, ?, ?)")) {
                for (int i = 41; i <= 43; i++) {
                    ps.setString(1, "IS" + i); ps.setString(2, "Student" + i); ps.setInt(3, i + 20);
                    ps.addBatch();                   // collect the statements
                }
                int[] r = ps.executeBatch();         // send them together
                System.out.println("Batch: " + r.length + " rows inserted");
            }
            try (Statement st = con.createStatement()) {
                st.executeUpdate("INSERT INTO student VALUES ('IS07', 'Copy', 50)");
            }
        } catch (SQLIntegrityConstraintViolationException e) {
            System.out.println("Duplicate key, SQLState class " + e.getSQLState().substring(0, 2));
        } catch (SQLException e) {
            System.out.println("Other database error: " + e.getMessage());
        }
    }
}
```

**Output:**

```
Batch: 3 rows inserted
Duplicate key, SQLState class 23
```

The states that begin with **23** mean that a rule of the table was broken, here the primary key. The special exception is caught **before** SQLException, because it is a subclass.

# 5.13 JSP with a Database: Login Page

**Lab program 12:** design a login page and check USER_ID and PASSWORD with JSP and a database.

**Table and one user (MySQL):**

```
CREATE TABLE users (user_id VARCHAR(20) PRIMARY KEY, password VARCHAR(40), name VARCHAR(30));
INSERT INTO users VALUES ('asha01', 'java#24', 'Asha');
```

**login.jsp**

```
<%@ page contentType="text/html" import="java.sql.*" %>
<html>
<body>
<%  String id = request.getParameter("USER_ID");
    String pw = request.getParameter("PASSWORD");
    if (id == null || pw == null) { %>
  <form action="login.jsp" method="post">
    User ID <input type="text" name="USER_ID" required><br>
    Password <input type="password" name="PASSWORD" required><br>
    <input type="submit" value="Login">
  </form>
<%  } else {
        String url = "jdbc:mysql://localhost:3306/college";
        String sql = "SELECT name FROM users WHERE user_id = ? AND password = ?";
        try (Connection con = DriverManager.getConnection(url, "student", "secret");
             PreparedStatement ps = con.prepareStatement(sql)) {
            ps.setString(1, id);
            ps.setString(2, pw);
            ResultSet rs = ps.executeQuery();
            if (rs.next()) {
                session.setAttribute("user", id); %>
  <h2>Welcome <%= rs.getString("name") %></h2>
<%          } else { %>
  <p>Wrong user ID or password. <a href="login.jsp">Try again</a></p>
<%          }
        } catch (SQLException e) { %>
  <p>The database is not available now.</p>
<%      }
    } %>
</body>
</html>
```

:::fig Login page and its two answers
type: draw
size: 460 109
poly 4 7 174 7 174 103 4 103 thin fill=white
poly 4 89 174 89 174 103 4 103 thin fill=grey
poly 29 91.5 165 91.5 165 100.5 29 100.5 thin fill=white
text 32 92.8 "localhost:8080/app/login.jsp" left size=6.2
text 13 92.4 "<" center bold size=6.6
text 14 68 "User ID" left bold size=6.8
poly 74 66 162 66 162 80 74 80 thin fill=white
text 80 69.8 "asha01" left size=6.8
text 14 48 "Password" left bold size=6.8
poly 74 46 162 46 162 60 74 60 thin fill=white
text 80 49.8 "•••••••" left size=6.8
poly 14 17.5 62 17.5 62 32.5 14 32.5 thin fill=blue
text 38 22.6 "Login" center bold size=6.8
poly 236 61 452 61 452 103 236 103 thin fill=white
poly 236 89 452 89 452 103 236 103 thin fill=grey
poly 261 91.5 443 91.5 443 100.5 261 100.5 thin fill=white
text 264 92.8 "localhost:8080/app/login.jsp" left size=6.2
text 245 92.4 "<" center bold size=6.6
text 248 68.4 "Welcome Asha" left bold size=9
poly 236 7 452 7 452 49 236 49 thin fill=white
poly 236 35 452 35 452 49 236 49 thin fill=grey
poly 261 37.5 443 37.5 443 46.5 261 46.5 thin fill=white
text 264 38.8 "localhost:8080/app/login.jsp" left size=6.2
text 245 38.4 "<" center bold size=6.6
text 248 14 "Wrong user ID or password. Try again" left size=6.8
arrow 176 61 234 81 navy
arrow 176 49 234 29 navy
text 202 76.4 "correct" center italic size=6.4
text 202 24.4 "wrong" center italic size=6.4
:::

**Explanation:**

- At the first call there are no parameters, so the form is shown. The form calls the same page with **POST**; the password is then not in the URL.
- The query is a **PreparedStatement**. The input `x' OR '1'='1` of Example 2 was tested: the page answers "Wrong user ID or password."
- After a correct login the ID is stored in the **session**. Other pages can test `session.getAttribute("user")`.
- The MySQL driver must be in the folder `WEB-INF/lib`.
- **In a real program** a password is never stored as plain text. Only its **hash value** is saved, and the page is used with HTTPS.

# 5.14 Practice (with answers)

:::panel
1. **What does JDBC stand for?** Java Database Connectivity.
2. **Which driver type is pure Java and talks directly to the DBMS?** Type 4.
3. **Which package contains DataSource?** javax.sql.
4. **What is the number of the first column of a ResultSet?** 1.
5. **Which method is used for a DELETE statement?** executeUpdate(); it returns the number of deleted rows.
6. **What is a DSN?** A name for an ODBC driver together with a database.
7. **A ResultSet has 8 rows. On which row is the cursor after absolute(-3)?** Row 6.
8. **What happens to a change if auto-commit is off and rollback() is called?** It is undone.
9. **How is the number of columns of a query found?** rs.getMetaData().getColumnCount().
10. **What does getInt() return for NULL?** 0; wasNull() is then true.
:::

# Quick Revision

:::panel
- JDBC: one Java interface for all relational databases; the driver translates.
- Types: 1 bridge (slow, removed in Java 8), 2 native API, 3 middleware, 4 pure Java and direct (fastest).
- Packages: java.sql (core), javax.sql (DataSource, pools).
- Process: load the driver, connect, create a statement, execute, read the result, close.
- URL: jdbc:subprotocol:subname. getConnection() has three forms.
- Statement: executeQuery (SELECT), executeUpdate (changes), execute (any).
- PreparedStatement: ? and setX(), compiled once, safe. CallableStatement: stored procedures, IN, OUT, INOUT.
- ResultSet: next(), getX(); scrollable: first, last, previous, absolute, relative; updatable: updateRow, deleteRow, insertRow.
- Transaction: setAutoCommit(false), commit(), rollback(), savepoint. Batch: addBatch(), executeBatch().
- Metadata: DatabaseMetaData, ResultSetMetaData.
- Exceptions: SQLException, SQLWarning, DataTruncation.
:::

# 5.15 Important Exam Questions

:::panel
1. Explain the concept of JDBC. What are the tasks of a JDBC driver?
2. Explain the four types of JDBC drivers with diagrams.
3. Explain the JDBC packages.
4. Explain the steps of the JDBC process with code.
5. Explain the forms of getConnection(). What are the parts of a JDBC URL?
6. What is a connection pool? How is it used?
7. Explain how the JDBC/ODBC bridge is associated with a database.
8. Explain Statement, PreparedStatement and CallableStatement with examples.
9. What is a ResultSet? Explain scrollable and updatable ResultSets with a program.
10. What is a transaction? Explain commit, rollback and savepoint with a program.
11. Explain batch updates.
12. What is metadata? Explain DatabaseMetaData and ResultSetMetaData.
13. List the SQL data types with their Java types.
14. Explain the exceptions of JDBC.
15. Write a Java program to insert, update, delete and search records of a student database.
16. Write a JSP program for a login page that checks the user ID and the password with a database.
:::

---
code: BIS402
subject: Advanced Java
scheme: VTU 2022 Scheme
module: 4
title: Servlets and Java Server Pages
syllabus: Introducing servlets: Background, The Life Cycle of a Servlet, Using Tomcat for Servlet Development, A Simple Servlet, The Servlet API, The jakarta.servlet Package, Reading Servlet Parameters, The jakarta.servlet.http Package, Handling HTTP Requests and Responses, Using Cookies, Session Tracking. Java Server Pages (JSP): JSP Tags, Variables and Objects, Methods, Control Statements, Loops, Request String, Parsing Other Information, User Sessions, Cookies, Session Objects. (Text Book 1: Ch. 36, Text Book 2: Ch. 11)
---

# 4.1 Background

A browser asks for a web page with an **HTTP request**. The web server sends back an **HTTP response**. The header of the response tells the kind of the content, for example `text/html` or `image/png` (the **MIME type**).

- A **static page** is a file on the server. Every user gets the same content.
- A **dynamic page** is made by a program at the time of the request, for example the result of a student from a database.

**Early solution: CGI.** With the **Common Gateway Interface** the web server starts a separate program for every request. The program can be written in C, C++ or Perl. CGI has serious problems:

1. A **new process** is started for each request. This costs much processor time and memory.
2. The connection to a **database is opened again** for each request.
3. CGI programs are **not independent of the platform**.

**Better solution: servlets.** A **servlet** is a small Java program that runs **on the server** and makes the answer to a request. It extends the functions of a web server.

:::fig Three requests with CGI and with a servlet
type: draw
size: 460 163.6
text 112 149 "(a) CGI program" center bold size=7.4
text 345 149 "(b) Servlet" center bold size=7.4
line 228 9.6 228 157.6 thin
text 8 114.6 "request 1" left size=6.6
arrow 46 119.6 66 119.6 navy
arrow 112 119.6 136 119.6 navy
poly 137 107.6 219 107.6 219 131.6 137 131.6 thin fill=pink
text 178 121.5 "process 1" center bold size=6.6
text 178 112.9 "CGI program" center bold size=6.6
text 236 114.6 "request 1" left size=6.6
arrow 274 119.6 300 119.6 navy
text 8 74.6 "request 2" left size=6.6
arrow 46 79.6 66 79.6 navy
arrow 112 79.6 136 79.6 navy
poly 137 67.6 219 67.6 219 91.6 137 91.6 thin fill=pink
text 178 81.5 "process 2" center bold size=6.6
text 178 72.9 "CGI program" center bold size=6.6
text 236 74.6 "request 2" left size=6.6
arrow 274 79.6 300 79.6 navy
text 8 34.6 "request 3" left size=6.6
arrow 46 39.6 66 39.6 navy
arrow 112 39.6 136 39.6 navy
poly 137 27.6 219 27.6 219 51.6 137 51.6 thin fill=pink
text 178 41.5 "process 3" center bold size=6.6
text 178 32.9 "CGI program" center bold size=6.6
text 236 34.6 "request 3" left size=6.6
arrow 274 39.6 300 39.6 navy
poly 66 27.6 112 27.6 112 131.6 66 131.6 thin fill=grey
text 89 81.4 "web" center bold size=7
text 89 72.8 "server" center bold size=7
poly 301 20.6 451 20.6 451 138.6 301 138.6 thin fill=grey
text 376 125 "web server with servlet container" center bold size=6.6
poly 357 31.6 443 31.6 443 115.6 357 115.6 thin fill=blue
text 400 104 "one servlet object" center bold size=6.6
poly 368 86.6 432 86.6 432 100.6 368 100.6 thin fill=cream
text 400 91.2 "thread 1" center size=6.6
poly 368 66.6 432 66.6 432 80.6 368 80.6 thin fill=cream
text 400 71.2 "thread 2" center size=6.6
poly 368 46.6 432 46.6 432 60.6 368 60.6 thin fill=cream
text 400 51.2 "thread 3" center size=6.6
arrow 304 119.6 366 93.6 navy
arrow 304 79.6 366 73.6 navy
arrow 304 39.6 366 53.6 navy
text 112 11 "a new process for every request" center italic size=6.6
text 345 7 "only a thread for every request" center italic size=6.6
:::

**Advantages of servlets:**

1. **Fast:** the servlet stays in the memory of the server. A request needs only a thread, no new process.
2. **Independent of the platform**, because servlets are written in Java.
3. **Safe:** the type checks, array checks and exceptions of Java protect the server from many errors that crash a C program.
4. **The full Java library** is available: collections, sockets, JDBC, and so on.

| Point | CGI | Servlet |
|---|---|---|
| For each request | A new process | A thread |
| Program in memory | Ends after the request | Stays until the server stops |
| Language | Any (C, Perl, ...) | Java |
| Database connection | Opened each time | Can be kept open |
| Data between requests | Not kept | Kept in fields and sessions |
| Speed with many users | Low | High |

# 4.2 The Life Cycle of a Servlet

The program that manages the servlets is called the **servlet container** (or servlet engine). It calls three methods of the interface `Servlet`: **init()**, **service()** and **destroy()**.

:::fig Life cycle of a servlet
type: draw
size: 460 125
poly 8 55.6 80 55.6 80 89.6 8 89.6 thin fill=grey
text 44 74.5 "container loads" center bold size=6.6
text 44 65.9 "the class" center bold size=6.6
poly 100 55.6 172 55.6 172 89.6 100 89.6 thin fill=grey
text 136 74.5 "object is" center bold size=6.6
text 136 65.9 "created" center bold size=6.6
poly 192 55.6 264 55.6 264 89.6 192 89.6 thin fill=green
text 228 74.4 "init()" center bold size=7
text 228 65.8 "once" center bold size=7
poly 284 55.6 360 55.6 360 89.6 284 89.6 thin fill=blue
text 322 74.4 "service()" center bold size=7
text 322 65.8 "each request" center bold size=7
poly 380 55.6 452 55.6 452 89.6 380 89.6 thin fill=pink
text 416 74.4 "destroy()" center bold size=7
text 416 65.8 "once" center bold size=7
arrow 80 72.6 100 72.6 navy
arrow 172 72.6 192 72.6 navy
arrow 264 72.6 284 72.6 navy
arrow 360 72.6 380 72.6 navy
pline 338.0 89.6 338.0 110.6 306.0 110.6 navy
arrow 306 110.6 306 89.6 navy
text 322 113 "next request" center size=6.4
arrow 322 18.6 322 55.6 navy
text 328 30 "request" left size=6.4
text 322 7 "browser" center bold size=6.6
text 416 36 "server stops or" center size=6.4
text 416 27 "servlet is removed" center size=6.4
:::

1. The user types a **URL** in the browser. The browser makes an HTTP request and sends it to the server.
2. The web server receives the request and **maps it to a servlet**. The servlet class is loaded into the memory of the server and one object is created.
3. The server calls **init()**. It is called **only once**, when the servlet is loaded. Initial parameters can be read here, or a database can be opened.
4. The server calls **service()** for **every request**. This method reads the data of the request and writes the response.
5. When the server removes the servlet from memory, it calls **destroy()** **once**. Here files and connections are closed.

The following servlet counts its requests and shows all three steps.

```
import java.io.IOException;
import jakarta.servlet.*;
import jakarta.servlet.http.*;

public class LifeServlet extends HttpServlet {
    private static final long serialVersionUID = 1L;
    private int calls = 0;

    @Override public void init(ServletConfig config) throws ServletException {
        super.init(config);
        log2("init:    unit = " + config.getInitParameter("unit"));
    }
    @Override protected void doGet(HttpServletRequest request, HttpServletResponse response)
            throws IOException {
        synchronized (this) { calls++; }             // several threads can be here
        log2("service: request " + calls);
        response.getWriter().println("Request " + calls);
    }
    @Override public void destroy() { log2("destroy: " + calls + " requests were served"); }

    private void log2(String s) { System.out.println(s); }
}
```

The initial parameter `unit` was set to `marks`. Two requests were sent and then the server was stopped.

**Output:**

```
init:    unit = marks
service: request 1
service: request 2
destroy: 2 requests were served
```

:::note Example 1 (how often is each method called)
A servlet receives 500 requests from 40 browsers. Then the server is stopped.

- Objects of the servlet: **1**
- Calls of `init()`: **1**
- Calls of `service()`: **500** (one for each request, not for each browser)
- Calls of `destroy()`: **1**

A CGI program would need **500 processes**.
:::

**Important:** many threads use the **same object** at the same time. Fields of a servlet are therefore shared by all users. Data of one user must be kept in local variables or in the session, and a change of a shared field must be synchronized.

# 4.3 Using Tomcat for Servlet Development

A servlet needs a container. **Apache Tomcat** is a free, open-source container that contains the libraries and the run-time support for servlets and JSP. It can be used alone or inside an IDE such as Eclipse or NetBeans.

**Folders of a web application with the name `app`:**

```
apache-tomcat-10.1.x
  bin                      startup.bat, shutdown.bat
  lib                      servlet-api.jar, jsp-api.jar
  webapps
    app                    web pages: result.html, first.jsp
      WEB-INF
        web.xml            deployment descriptor
        classes            HelloServlet.class, ...
        lib                extra libraries, for example the JDBC driver
```

The browser cannot open the files in **WEB-INF** directly. So classes and settings are protected.

**The deployment descriptor `web.xml`** connects the name of a servlet with its class and its URL:

```
<web-app>
  <servlet>
    <servlet-name>Life</servlet-name>
    <servlet-class>LifeServlet</servlet-class>
    <init-param>
      <param-name>unit</param-name>
      <param-value>marks</param-value>
    </init-param>
  </servlet>
  <servlet-mapping>
    <servlet-name>Life</servlet-name>
    <url-pattern>/life</url-pattern>
  </servlet-mapping>
</web-app>
```

Instead of the entries in `web.xml`, the **annotation** `@WebServlet("/life")` can be written before the class. This is shorter and is used in the later programs.

**Steps to run a servlet:**

1. Install the JDK and Tomcat. Set the environment variable **JAVA_HOME** to the folder of the JDK.
2. **Compile** the servlet with the servlet library:
   `javac -cp C:\\tomcat\\lib\\servlet-api.jar HelloServlet.java`
3. **Copy** the class file into the folder `WEB-INF/classes` of the application.
4. Add the **mapping** in `web.xml`, or use `@WebServlet`.
5. **Start Tomcat** with `startup.bat` (Windows) or `startup.sh` (Linux).
6. Open **http://localhost:8080/app/hello** in the browser. `localhost` is the own computer and **8080** is the default port of Tomcat.
7. Stop the server with `shutdown.bat`.

# 4.4 A Simple Servlet

```
import java.io.*;
import jakarta.servlet.*;

public class HelloServlet extends GenericServlet {
    private static final long serialVersionUID = 1L;

    @Override public void service(ServletRequest request, ServletResponse response)
            throws ServletException, IOException {
        response.setContentType("text/html");
        PrintWriter pw = response.getWriter();
        pw.println("<b>Hello from a servlet!</b>");
        pw.close();
    }
}
```

The browser shows **Hello from a servlet!** in bold letters.

**Explanation:**

- The class extends **GenericServlet**. This class already contains simple versions of `init()` and `destroy()`, so only `service()` must be written.
- **`service(ServletRequest, ServletResponse)`** is called for each request. The first object gives the data of the client, the second one takes the answer.
- **`setContentType("text/html")`** sets the MIME type. The browser then treats the text as HTML. It must be called **before** `getWriter()`.
- **`getWriter()`** returns a **PrintWriter**. Everything that is written to it is sent to the browser.

# 4.5 The Servlet API

The classes and interfaces for servlets are in two packages. They are **not a part of Java SE**; they come with the container.

| Package | Content |
|---|---|
| `jakarta.servlet` | Servlets for any protocol: Servlet, GenericServlet, ServletRequest, ... |
| `jakarta.servlet.http` | Servlets for HTTP: HttpServlet, HttpServletRequest, Cookie, HttpSession, ... |

**javax or jakarta?** In older versions the packages were called `javax.servlet` and `javax.servlet.http`. Since the enterprise part of Java moved to the Eclipse Foundation, its name is **Jakarta EE**, and the packages begin with **jakarta**. **Tomcat 10** and later use `jakarta.servlet`; Tomcat 9 and earlier use `javax.servlet`. An old program usually needs only a change of its import lines.

:::fig Main types of the Servlet API (violet = interface, dashed = implements)
type: draw
size: 460 140
poly 14 117 110 117 110 134 14 134 thin fill=lav
text 62 123.1 "Servlet" center bold size=6.6
poly 124 117 220 117 220 134 124 134 thin fill=lav
text 172 123.1 "ServletConfig" center bold size=6.6
poly 69 79 165 79 165 96 69 96 thin fill=cream
text 117 85.1 "GenericServlet" center bold size=6.6
poly 69 43 165 43 165 60 69 60 thin fill=blue
text 117 49.1 "HttpServlet" center bold size=6.6
poly 69 7 165 7 165 24 69 24 thin fill=green
text 117 13.1 "your servlet" center bold size=6.6
line 100 96 76.8 113.4 dash
arrow 76.8 113.4 72 117 thin
line 134 96 157.2 113.4 dash
arrow 157.2 113.4 162 117 thin
arrow 117 60 117 79 navy
arrow 117 24 117 43 navy
text 170 82.5 "abstract; any protocol" left italic size=6.4
text 170 46.5 "abstract; HTTP" left italic size=6.4
poly 272 117 368 117 368 134 272 134 thin fill=lav
text 320 123.1 "ServletRequest" center bold size=6.6
poly 272 79 368 79 368 96 272 96 thin fill=lav
text 320 85.1 "HttpServletRequest" center bold size=6.6
arrow 320 96 320 117 navy
poly 272 43 368 43 368 60 272 60 thin fill=lav
text 320 49.1 "ServletResponse" center bold size=6.6
poly 272 7 368 7 368 24 272 24 thin fill=lav
text 320 13.1 "HttpServletResponse" center bold size=6.6
arrow 320 24 320 43 navy
text 374 120.5 "jakarta.servlet" left italic size=6.4
text 374 82.5 "jakarta.servlet.http" left italic size=6.4
text 374 46.5 "jakarta.servlet" left italic size=6.4
text 374 10.5 "jakarta.servlet.http" left italic size=6.4
:::

# 4.6 The jakarta.servlet Package

| Interface | Purpose |
|---|---|
| Servlet | Declares the life-cycle methods of a servlet |
| ServletConfig | Lets a servlet read its initial parameters |
| ServletContext | Information about the application and the server |
| ServletRequest | Reads data from the request of a client |
| ServletResponse | Writes data to the response for a client |

| Class | Purpose |
|---|---|
| GenericServlet | Implements Servlet and ServletConfig |
| ServletInputStream | Input stream for the bytes of a request |
| ServletOutputStream | Output stream for the bytes of a response |
| ServletException | Shows that a servlet error occurred |
| UnavailableException | Shows that a servlet is not available |

## 4.6.1 The Servlet interface

| Method | Meaning |
|---|---|
| void init(ServletConfig sc) | Called once when the servlet is initialized |
| void service(ServletRequest req, ServletResponse res) | Called for each request |
| void destroy() | Called when the servlet is unloaded |
| ServletConfig getServletConfig() | Returns the object with the initial parameters |
| String getServletInfo() | Returns a text that describes the servlet |

## 4.6.2 ServletConfig and ServletContext

| ServletConfig | ServletContext |
|---|---|
| One object for **each servlet** | One object for the **whole application** |
| getInitParameter(String name) | getAttribute(String), setAttribute(String, Object) |
| getInitParameterNames() | getMimeType(String file) |
| getServletName() | getRealPath(String path), getServerInfo() |
| getServletContext() | log(String s) |

Data that all servlets need, such as the number of visitors of the website, are stored as attributes of the ServletContext.

## 4.6.3 ServletRequest

| Method | Returns |
|---|---|
| String getParameter(String name) | The value of a parameter, or null |
| Enumeration getParameterNames() | The names of all parameters |
| String[] getParameterValues(String name) | All values of a parameter |
| String getContentType(), int getContentLength() | Type and size of the request |
| String getProtocol(), String getScheme() | For example HTTP/1.1 and http |
| String getRemoteAddr(), String getRemoteHost() | Address and name of the client |
| String getServerName(), int getServerPort() | Name and port of the server |
| BufferedReader getReader() | A reader for text data |
| ServletInputStream getInputStream() | A stream for binary data |

## 4.6.4 ServletResponse

| Method | Meaning |
|---|---|
| PrintWriter getWriter() | Stream for text |
| ServletOutputStream getOutputStream() | Stream for binary data, such as a picture |
| void setContentType(String type) | Sets the MIME type |
| void setContentLength(int size) | Sets the length |
| String getCharacterEncoding() | Returns the character set |

Only **one** of `getWriter()` and `getOutputStream()` can be used for a response. Otherwise an IllegalStateException is thrown.

# 4.7 Reading Servlet Parameters

A **parameter** is a pair of a name and a value that comes from the client, usually from the fields of an HTML form. `ServletRequest` has methods to read them. The names are always `String`, and so are the values; numbers must be converted, for example with `Integer.parseInt()`.

The servlet below lists all parameters, whatever their names are.

```
import java.io.*;
import java.util.*;
import jakarta.servlet.*;

public class ParamServlet extends GenericServlet {
    private static final long serialVersionUID = 1L;

    @Override public void service(ServletRequest request, ServletResponse response)
            throws ServletException, IOException {
        response.setContentType("text/plain");
        PrintWriter pw = response.getWriter();
        Enumeration<String> e = request.getParameterNames();
        while (e.hasMoreElements()) {
            String name = e.nextElement();
            String value = request.getParameter(name);
            pw.println(name + " = " + value);
        }
        pw.close();
    }
}
```

For the address `http://localhost:8080/app/param?name=Ravi&sem=4`:

**Output:**

```
name = Ravi
sem = 4
```

| Method | If the parameter is missing | If the field is empty |
|---|---|---|
| getParameter("x") | null | "" (empty string) |
| getParameterValues("x") | null | An array with one empty string |

So a servlet should always test for **null** before it uses a value.

# 4.8 The jakarta.servlet.http Package

This package makes it easy to write servlets that work with HTTP requests and responses.

| Interface or class | Purpose |
|---|---|
| HttpServlet (class) | Base class with methods for each kind of HTTP request |
| HttpServletRequest | Reads data from an HTTP request |
| HttpServletResponse | Writes data to an HTTP response |
| HttpSession | Keeps data of one user between requests |
| Cookie (class) | Information stored on the computer of the client |

**Methods of HttpServletRequest**

| Method | Returns |
|---|---|
| Cookie[] getCookies() | The cookies of this request, or null |
| String getHeader(String name) | The value of a header field, such as User-Agent |
| String getMethod() | GET, POST, ... |
| String getQueryString() | The part of the URL after the ? |
| String getRequestURI(), StringBuffer getRequestURL() | The path, the complete URL |
| String getServletPath() | The part of the URL that names the servlet |
| HttpSession getSession() | The session; a new one if there is none |
| HttpSession getSession(boolean create) | With false: null if there is no session |

**Methods of HttpServletResponse**

| Method | Meaning |
|---|---|
| void addCookie(Cookie c) | Adds a cookie to the response |
| void setHeader(String name, String value) | Sets a header field |
| void setStatus(int code) | Sets the status code |
| void sendError(int code, String msg) | Sends an error code with a message |
| void sendRedirect(String url) | Sends the browser to another address |
| String encodeURL(String url) | Adds the session ID to the URL if it is needed |

**Common status codes:** SC_OK (200), SC_BAD_REQUEST (400), SC_FORBIDDEN (403), SC_NOT_FOUND (404), SC_INTERNAL_SERVER_ERROR (500).

# 4.9 Handling HTTP Requests and Responses

**HttpServlet** extends GenericServlet. Its method `service()` looks at the method of the HTTP request and calls the matching method. A programmer therefore overrides **doGet()** or **doPost()**, not `service()`.

:::fig service() calls the method for the kind of request
type: draw
size: 460 114
poly 20 42.5 100 42.5 100 72.5 20 72.5 thin fill=cream
text 60 59.4 "HTTP request" center bold size=6.8
text 60 50.8 "method, URI" center bold size=6.8
poly 150 39.5 242 39.5 242 75.5 150 75.5 thin fill=grey
text 196 59.3 "service()" center bold size=7
text 196 50.7 "of HttpServlet" center bold size=7
arrow 100 57.5 150 57.5 navy
arrow 242 57.5 322 99.5 navy
poly 322 91 398 91 398 108 322 108 thin fill=blue
text 360 97.1 "doGet()" center bold size=6.8
text 402 94.5 "GET" left size=6.6
arrow 242 57.5 322 71.5 navy
poly 322 63 398 63 398 80 322 80 thin fill=blue
text 360 69.1 "doPost()" center bold size=6.8
text 402 66.5 "POST" left size=6.6
arrow 242 57.5 322 43.5 navy
poly 322 35 398 35 398 52 322 52 thin fill=white
text 360 41.1 "doPut()" center bold size=6.8
text 402 38.5 "PUT" left size=6.6
arrow 242 57.5 322 15.5 navy
poly 322 7 398 7 398 24 322 24 thin fill=white
text 360 13.1 "doDelete()" center bold size=6.8
text 402 10.5 "DELETE" left size=6.6
:::

| Point | GET | POST |
|---|---|---|
| Place of the data | In the URL, after ? | In the body of the request |
| Visible in the address bar | Yes | No |
| Amount of data | Small (length of the URL is limited) | Large |
| Bookmark, reload | Possible without problem | Browser asks before sending again |
| Use | Read or search data | Change data, login, upload |
| Servlet method | doGet() | doPost() |

**POST does not encrypt the data.** Only **HTTPS** protects them on the way.

## 4.9.1 GET: greeting servlet

**Lab program 8:** accept the user name and show "Hello UserName" and "How Are You?".

**greet.html**

```
<form action="greet" method="get">
  Your name <input type="text" name="user">
  <input type="submit" value="Send">
</form>
```

**GreetServlet.java**

```
import java.io.*;
import jakarta.servlet.annotation.WebServlet;
import jakarta.servlet.http.*;

@WebServlet("/greet")
public class GreetServlet extends HttpServlet {
    private static final long serialVersionUID = 1L;

    @Override protected void doGet(HttpServletRequest request, HttpServletResponse response)
            throws IOException {
        response.setContentType("text/html");
        String name = request.getParameter("user");
        if (name == null || name.isBlank()) name = "UserName";
        PrintWriter pw = response.getWriter();
        pw.println("<html><body>");
        pw.println("<h2>Hello " + name + "</h2>");
        pw.println("<p>How Are You?</p>");
        pw.println("</body></html>");
        pw.close();
    }
}
```

If the user types Asha, the browser opens `/app/greet?user=Asha` and gets this page:

**Output:**

```
<html><body>
<h2>Hello Asha</h2>
<p>How Are You?</p>
</body></html>
```

## 4.9.2 POST: student details

**Lab program 9:** accept the name, USN and total marks of a student and display them.

**result.html**

```
<form action="result" method="post">
  Name        <input type="text" name="name"><br>
  USN         <input type="text" name="usn"><br>
  Total Marks <input type="text" name="total"><br>
  <input type="submit" value="Submit">
</form>
```

**ResultServlet.java**

```
import java.io.*;
import jakarta.servlet.annotation.WebServlet;
import jakarta.servlet.http.*;

@WebServlet("/result")
public class ResultServlet extends HttpServlet {
    private static final long serialVersionUID = 1L;

    @Override protected void doPost(HttpServletRequest request, HttpServletResponse response)
            throws IOException {
        response.setContentType("text/html");
        PrintWriter pw = response.getWriter();
        try {
            int total = Integer.parseInt(request.getParameter("total").trim());
            if (total < 0 || total > 600) throw new NumberFormatException();
            pw.println("<h2>Student Details</h2>");
            pw.println("<p>Name: " + safe(request.getParameter("name")) + "</p>");
            pw.println("<p>USN: " + safe(request.getParameter("usn")).toUpperCase() + "</p>");
            pw.println("<p>Total Marks: " + total + " of 600</p>");
            pw.printf("<p>Percentage: %.2f</p>%n", total * 100.0 / 600);
        } catch (NumberFormatException e) {
            response.setStatus(HttpServletResponse.SC_BAD_REQUEST);     // code 400
            pw.println("<p>Please enter total marks from 0 to 600.</p>");
        }
        pw.close();
    }
    private static String safe(String s) {           // no HTML from the user
        return s == null ? "" : s.replace("&", "&amp;").replace("<", "&lt;");
    }
}
```

:::fig Form and answer of the student servlet
type: draw
size: 460 125
poly 24 7 214 7 214 119 24 119 thin fill=white
poly 24 105 214 105 214 119 24 119 thin fill=grey
poly 49 107.5 205 107.5 205 116.5 49 116.5 thin fill=white
text 52 108.8 "localhost:8080/app/result.html" left size=6.2
text 33 108.4 "<" center bold size=6.6
text 34 84 "Name" left bold size=6.8
poly 102 82 202 82 202 96 102 96 thin fill=white
text 108 85.8 "Meena K" left size=6.8
text 34 64 "USN" left bold size=6.8
poly 102 62 202 62 202 76 102 76 thin fill=white
text 108 65.8 "2bu24is042" left size=6.8
text 34 44 "Total Marks" left bold size=6.8
poly 102 42 202 42 202 56 102 56 thin fill=white
text 108 45.8 "498" left size=6.8
poly 34 15.5 82 15.5 82 30.5 34 30.5 thin fill=blue
text 58 20.6 "Submit" center bold size=6.8
arrow 218 63 244 63 navy
poly 248 7 438 7 438 119 248 119 thin fill=white
poly 248 105 438 105 438 119 248 119 thin fill=grey
poly 273 107.5 429 107.5 429 116.5 273 116.5 thin fill=white
text 276 108.8 "localhost:8080/app/result" left size=6.2
text 257 108.4 "<" center bold size=6.6
text 258 84.4 "Student Details" left bold size=9
text 258 62 "Name: Meena K" left size=6.8
text 258 46 "USN: 2BU24IS042" left size=6.8
text 258 30 "Total Marks: 498 of 600" left size=6.8
text 258 14 "Percentage: 83.00" left size=6.8
:::

Percentage = 498 × 100 / 600 = **83.00**. With the text `abc` as marks, the servlet sends the status code 400 and the line "Please enter total marks from 0 to 600."

**Do not trust the input.** A user can type HTML or JavaScript instead of a name. If the servlet prints it as it is, the browser runs it. This attack is called **cross-site scripting (XSS)**. The method `safe()` replaces `<` and `&`, so the text is only shown. GreetServlet prints the name directly to stay short; a real program must also protect it.

:::note Example 2 (read a query string)
**Query string:** `name=Meena+K&city=Hubballi%2DDharwad&lang=C%2B%2B`

Fields are separated by **&**, the name and the value by **=**. In a value, **+** stands for a space and **%xx** for the character with the hexadecimal code xx: %2D is -, %2B is +.

| Call | Result |
|---|---|
| getParameter("name") | Meena K |
| getParameter("city") | Hubballi-Dharwad |
| getParameter("lang") | C++ |
| getParameter("sem") | null |

The container decodes the values itself. `getQueryString()` returns the text without decoding.
:::

# 4.10 Using Cookies

A **cookie** is a small text (a name and a value) that the server sends and the **browser stores**. The browser sends it back with each later request to the same server. Uses: remember a language, a login, or the way of a user through a shop.

A servlet writes a cookie with **`addCookie()`** of HttpServletResponse. This must be done before the output. It reads the cookies with **`getCookies()`** of HttpServletRequest.

:::fig A cookie is created and sent back
type: draw
size: 460 135
poly 28 109 112 109 112 129 28 129 thin fill=blue
text 70 116.4 "Browser" center bold size=7.2
line 70 109 70 7 thin
poly 340 109 440 109 440 129 340 129 thin fill=green
text 390 116.4 "Server" center bold size=7.2
line 390 109 390 7 thin
arrow 70 91 390 91 navy
text 230 94.4 "1. GET /add" center size=6.8
arrow 390 71 70 71 navy
text 230 74.4 "2. page + header Set-Cookie: EMPID=AN2356; Max-Age=86400" center size=6.8
arrow 70 45 390 45 navy
text 230 48.4 "3. GET /get + header Cookie: EMPID=AN2356" center size=6.8
arrow 390 23 70 23 navy
text 230 26.4 "4. page with EMPID = AN2356" center size=6.8
text 62 56.4 "stores the" right italic size=6.4
text 62 48.4 "cookie" right italic size=6.4
:::

A cookie has a name, a value, a **maximum age**, a **domain** and a **path**. The browser sends it only if the domain and the path match the URL.

| Method of the class Cookie | Meaning |
|---|---|
| Cookie(String name, String value) | Constructor |
| String getName(), String getValue() | Return the name and the value |
| void setValue(String v) | Changes the value |
| void setMaxAge(int seconds) | Sets the life time in seconds |
| void setDomain(String d), void setPath(String p) | Set where it is sent |
| void setSecure(boolean b) | true: send only with HTTPS |
| void setHttpOnly(boolean b) | true: scripts in the page cannot read it |

:::note Example 3 (life time of a cookie)
A cookie shall live for 30 days: 30 × 24 × 60 × 60 = **2 592 000 seconds**, so `c.setMaxAge(2592000)`.

| Value | Effect |
|---|---|
| Positive | The browser keeps the cookie for so many seconds |
| Negative (default -1) | It is deleted when the browser is closed |
| 0 | It is deleted at once |

There is no method "delete": send the same cookie again with `setMaxAge(0)`.
:::

**Lab program 10:** create a cookie with the name EMPID and the value AN2356, and read it.

**AddCookie.java**

```
import java.io.*;
import jakarta.servlet.annotation.WebServlet;
import jakarta.servlet.http.*;

@WebServlet("/add")
public class AddCookie extends HttpServlet {
    private static final long serialVersionUID = 1L;

    @Override protected void doGet(HttpServletRequest request, HttpServletResponse response)
            throws IOException {
        Cookie c = new Cookie("EMPID", "AN2356");
        c.setMaxAge(24 * 60 * 60);                   // one day, in seconds
        c.setHttpOnly(true);                         // not readable by scripts
        response.addCookie(c);                       // before any output
        response.setContentType("text/html");
        PrintWriter pw = response.getWriter();
        pw.println("<p>Cookie EMPID has been created.</p>");
        pw.println("<a href=\"get\">Read the cookie</a>");
        pw.close();
    }
}
```

**GetCookie.java**

```
import java.io.*;
import jakarta.servlet.annotation.WebServlet;
import jakarta.servlet.http.*;

@WebServlet("/get")
public class GetCookie extends HttpServlet {
    private static final long serialVersionUID = 1L;

    @Override protected void doGet(HttpServletRequest request, HttpServletResponse response)
            throws IOException {
        response.setContentType("text/html");
        PrintWriter pw = response.getWriter();
        Cookie[] all = request.getCookies();         // null if there is none
        String id = null;
        if (all != null)
            for (Cookie c : all)
                if (c.getName().equals("EMPID")) id = c.getValue();
        pw.println(id == null ? "<p>No cookie EMPID.</p>" : "<p>EMPID = " + id + "</p>");
        pw.close();
    }
}
```

| Request | Answer |
|---|---|
| /get (first) | No cookie EMPID. |
| /add | Cookie EMPID has been created. |
| /get (again) | EMPID = AN2356 |

# 4.11 Session Tracking

HTTP is a **stateless** protocol: each request is independent, and the server does not know that two requests came from the same user. A shop needs this knowledge, for example for the shopping cart. **Session tracking** joins the requests of one user.

**Methods of session tracking:**

1. **Cookies:** an ID of the user is stored in a cookie.
2. **URL rewriting:** the ID is added to every link, for example with `encodeURL()`. It works even if cookies are switched off.
3. **Hidden fields:** `<input type="hidden" name="id" value="42">` in each form.
4. **HttpSession:** the servlet API does the work. It uses the cookie **JSESSIONID**, or URL rewriting.

With **`request.getSession(true)`** a servlet gets the session of the user; a new one is created if there is none. The data are kept on the **server**; the browser stores only the ID.

:::fig Each browser has its own session object
type: draw
size: 460 137
poly 210 7 450 7 450 131 210 131 thin fill=grey
text 330 118.4 "server" center bold size=7
poly 12 81 84 81 84 109 12 109 thin fill=white
text 48 92.4 "Browser A" center bold size=7.2
arrow 84 95 222 95 navy
text 150 97.4 "Cookie: JSESSIONID=7F3A..." center size=6.4
poly 222 85 302 85 302 105 222 105 thin fill=cream
text 262 92.6 "7F3A..." center bold size=6.8
arrow 302 95 340 95 navy
poly 340 78 440 78 440 112 340 112 thin fill=cream
text 390 96.9 "HttpSession" center bold size=6.8
text 390 88.3 "count = 4" center bold size=6.8
poly 12 27 84 27 84 55 12 55 thin fill=white
text 48 38.4 "Browser B" center bold size=7.2
arrow 84 41 222 41 navy
text 150 43.4 "Cookie: JSESSIONID=C21E..." center size=6.4
poly 222 31 302 31 302 51 222 51 thin fill=blue
text 262 38.6 "C21E..." center bold size=6.8
arrow 302 41 340 41 navy
poly 340 24 440 24 440 58 340 58 thin fill=blue
text 390 42.9 "HttpSession" center bold size=6.8
text 390 34.3 "count = 1" center bold size=6.8
:::

| Method of HttpSession | Meaning |
|---|---|
| void setAttribute(String name, Object value) | Stores an object in the session |
| Object getAttribute(String name) | Returns it, or null |
| void removeAttribute(String name) | Removes it |
| Enumeration getAttributeNames() | All names |
| String getId() | The ID of the session |
| boolean isNew() | true if the client does not know the session yet |
| long getCreationTime(), long getLastAccessedTime() | Times in milliseconds since 1 January 1970, GMT |
| void setMaxInactiveInterval(int seconds) | Time without requests until the session ends |
| void invalidate() | Ends the session and removes its data |

**Program:** the servlet shows the number of visits and the time of the last visit.

```
import java.io.*;
import java.util.Date;
import jakarta.servlet.annotation.WebServlet;
import jakarta.servlet.http.*;

@WebServlet("/visit")
public class VisitServlet extends HttpServlet {
    private static final long serialVersionUID = 1L;

    @Override protected void doGet(HttpServletRequest request, HttpServletResponse response)
            throws IOException {
        HttpSession hs = request.getSession(true);   // the session, or a new one
        Date last = (Date) hs.getAttribute("date");
        Integer n = (Integer) hs.getAttribute("count");
        int count = n == null ? 1 : n + 1;
        hs.setAttribute("date", new Date());
        hs.setAttribute("count", count);

        response.setContentType("text/html");
        PrintWriter pw = response.getWriter();
        pw.println("<p>Visit number " + count + (hs.isNew() ? ", new session" : "") + "</p>");
        if (last != null) pw.println("<p>Last access: " + last + "</p>");
        pw.close();
    }
}
```

The first request gives **Visit number 1, new session**. The second one gives **Visit number 2** and a line with the date and time of the first visit. Another browser starts again with number 1, because it has its own session.

| Point | Cookie | HttpSession |
|---|---|---|
| Data are stored | In the browser | On the server |
| Type of data | Only text, about 4 KB | Any Java object |
| Safety | The user can see and change it | Safer; only the ID is sent |
| Life time | setMaxAge(); also for years | Until timeout or invalidate() |
| Load on the server | None | Memory for each user |

# 4.12 Java Server Pages (JSP)

In a servlet, HTML must be written inside `println()` calls. For a large page this is difficult to read and to change. A **Java Server Page (JSP)** is the opposite: an **HTML page with pieces of Java** inside special tags. The file has the extension **.jsp** and is saved in the folder of the web application, not in WEB-INF/classes.

**A JSP page becomes a servlet.** The container translates the page into a Java class, compiles it and runs it.

:::fig What happens with a JSP page
type: draw
size: 460 124.5
poly 10 67.1 82 67.1 82 97.1 10 97.1 thin fill=cream
text 46 79.5 "first.jsp" center bold size=7.2
poly 128 67.1 212 67.1 212 97.1 128 97.1 thin fill=blue
text 170 84 "first_jsp.java" center bold size=6.8
text 170 75.4 "(a servlet)" center bold size=6.8
poly 256 67.1 332 67.1 332 97.1 256 97.1 thin fill=blue
text 294 79.7 "first_jsp.class" center bold size=6.8
poly 374 67.1 450 67.1 450 97.1 374 97.1 thin fill=green
text 412 84 "object in" center bold size=6.8
text 412 75.4 "the container" center bold size=6.8
arrow 82 82.1 128 82.1 navy
text 105 85.5 "translate" center size=6.4
arrow 212 82.1 256 82.1 navy
text 234 85.5 "compile" center size=6.4
arrow 332 82.1 374 82.1 navy
text 353 85.5 "load" center size=6.4
poly 10 12.1 82 12.1 82 36.1 10 36.1 thin fill=white
text 46 21.5 "Browser" center bold size=7.2
arrow 82 29.1 374 29.1 navy
text 228 32 "every request" center size=6.4
arrow 374 19.1 82 19.1 navy
text 228 7 "HTML page" center size=6.4
poly 374 12.1 450 12.1 450 36.1 374 36.1 thin fill=green
text 412 21.7 "_jspService()" center bold size=6.8
line 412 36.1 412 67.1 thin
pline 10.0 106.1 10.0 110.1 450.0 110.1 450.0 106.1 thin
text 230 112.5 "only for the first request, or after a change of the page" center italic size=6.6
:::

The first request is therefore slower; later requests use the compiled class. If the page is changed, it is translated again.

**Life-cycle methods of a JSP page:**

| Method | When it is called | Same as in a servlet |
|---|---|---|
| jspInit() | Once, at the start | init() |
| _jspService() | For every request | service() |
| jspDestroy() | Once, at the end | destroy() |

The programmer may write jspInit() and jspDestroy(), but **never** _jspService(); it is made by the container.

| Point | Servlet | JSP |
|---|---|---|
| Basic form | Java code with HTML inside | HTML with Java inside |
| Best for | Program logic, control | Design of the page |
| Compilation | By the programmer | By the container |
| After a change | Compile and load again | Save the file |
| URL | Needs a mapping | Name of the file |

# 4.13 JSP Tags

A JSP tag begins with `<%` and ends with `%>`. There are five types.

| Tag | Form | Purpose |
|---|---|---|
| Comment | `<%-- text --%>` | Note for the programmer; it is not sent to the browser |
| Declaration | `<%! code %>` | Declares fields and methods of the class |
| Directive | `<%@ name attribute="value" %>` | Instruction for the translation of the page |
| Expression | `<%= expression %>` | Calculates a value and prints it; **no semicolon** |
| Scriptlet | `<% code %>` | Any Java statements; run for each request |

**Three directives:**

- **page:** settings of this page, for example `<%@ page import="java.util.*, java.sql.*" %>` or `<%@ page errorPage="error.jsp" %>`.
- **include:** puts the text of another file into the page when it is translated: `<%@ include file="menu.html" %>`.
- **taglib:** gives access to a library with own tags: `<%@ taglib uri="myTags.tld" prefix="my" %>`.

**Action tags** are written in XML form and work at run time: `<jsp:include page="news.jsp"/>`, `<jsp:forward page="login.jsp"/>`, `<jsp:useBean id="s" class="Student"/>`.

**first.jsp**

```
<%@ page contentType="text/html" import="java.util.*" %>
<html>
<body>
  <%-- this comment is not sent to the browser --%>
  <h2>My first JSP</h2>
  <%! private int visits = 0; %>
  <%! int square(int n) { return n * n; } %>
  <% visits++;
     String city = "Belagavi"; %>
  <p>City: <%= city %></p>
  <p>Square of 12: <%= square(12) %></p>
  <p>This page was called <%= visits %> time(s).</p>
</body>
</html>
```

Second request of the page (empty lines are left out):

**Output:**

```
<html>
<body>
  <h2>My first JSP</h2>
  <p>City: Belagavi</p>
  <p>Square of 12: 144</p>
  <p>This page was called 2 time(s).</p>
</body>
</html>
```

The comment is not in the output. The field `visits` keeps its value, so the second request shows 2.

# 4.14 Variables and Objects

Variables and objects can be made in two places:

- **In a declaration tag** `<%! int a = 0; %>`: a **field** of the servlet class. It is created once and is shared by all requests and all users.
- **In a scriptlet** `<% int b = 0; %>`: a **local variable** of _jspService(). It is new for every request.

Objects are declared in the same way: `<%! java.util.Random r = new java.util.Random(); %>`, and arrays: `<%! int[] m = {82, 34, 67}; %>`.

:::note Example 4 (declaration or scriptlet)
```
<%! int a = 0; %>
<% int b = 0;
   a++;  b++; %>
a = <%= a %>, b = <%= b %>
```

| Request | a (field) | b (local variable) |
|---|---|---|
| 1 | 1 | 1 |
| 2 | 2 | 1 |
| 3 (another browser) | 3 | 1 |
:::

**Implicit objects.** Nine objects are ready in every JSP page without a declaration.

| Object | Type | Use |
|---|---|---|
| request | HttpServletRequest | Data from the browser |
| response | HttpServletResponse | Cookies, headers, redirect |
| out | JspWriter | Writes to the page: `out.println("Hi")` |
| session | HttpSession | Data of one user |
| application | ServletContext | Data of the whole application |
| config | ServletConfig | Initial parameters |
| pageContext | PageContext | Access to all other objects and scopes |
| page | Object | This servlet object (this) |
| exception | Throwable | The error; only in an error page (`isErrorPage="true"`) |

# 4.15 Methods

A method is defined inside a **declaration tag** and is called in a scriptlet or an expression. A method cannot be defined in a scriptlet, because a scriptlet is already inside a method.

```
<%! int square(int n) { return n * n; } %>
<p>Square of 12: <%= square(12) %></p>
```

- Several methods can stand in one declaration tag, and they can be **overloaded**.
- The implicit objects (`request`, `out`, ...) are **not known** in such a method. They must be passed as arguments.

# 4.16 Control Statements and Loops

The statements **if**, **switch**, **for**, **while** and **do-while** are the same as in Java. The special point: HTML can stand **between the braces**. The parts of the statement are then written in several scriptlets.

- If the condition is false, the HTML between the braces is **not** sent.
- In a loop the HTML is sent **again for each round**. This is the usual way to fill a table or a list.

**control.jsp:** a method with `switch`, a `for` loop with `if-else`, and a `while` loop.

```
<%@ page contentType="text/html" %>
<%! String[] name = {"Asha", "Ravi", "Farha"};
    int[] marks = {82, 34, 67};
    String grade(int m) {                 // a method with a switch
        switch (m / 10) {
            case 10: case 9: case 8: return "A";
            case 7: case 6: return "B";
            case 5: case 4: return "C";
            default: return "F";
        }
    } %>
<html>
<body>
<table>
<% int i = 0;
   for (i = 0; i < name.length; i++) { %>
  <tr><td><%= name[i] %></td><td><%= grade(marks[i]) %></td>
  <% if (marks[i] >= 40) { %>
    <td>Pass</td></tr>
  <% } else { %>
    <td>Fail</td></tr>
  <% } %>
<% } %>
</table>
<% int sum = 0; i = 0;
   while (i < marks.length) sum += marks[i++]; %>
<p>Total <%= sum %></p>
</body>
</html>
```

:::fig The page in the browser
type: draw
size: 460 107
poly 130 7 330 7 330 101 130 101 thin fill=white
poly 130 87 330 87 330 101 130 101 thin fill=grey
poly 155 89.5 321 89.5 321 98.5 155 98.5 thin fill=white
text 158 90.8 "localhost:8080/app/control.jsp" left size=6.2
text 139 90.4 "<" center bold size=6.6
text 150 68 "Asha" left size=6.8
text 200 68 "A" left size=6.8
text 236 68 "Pass" left size=6.8
text 150 52 "Ravi" left size=6.8
text 200 52 "F" left size=6.8
text 236 52 "Fail" left size=6.8
text 150 36 "Farha" left size=6.8
text 200 36 "B" left size=6.8
text 236 36 "Pass" left size=6.8
text 150 14 "Total 183" left size=6.8
:::

**Take care of the braces:** every `{` of a scriptlet needs its `}` in a later scriptlet. A missing brace is reported as an error in the translated Java file.

# 4.17 Request String and Parsing Other Information

The browser sends a **request string** to the JSP page. It contains the URL and the values of the form.

:::fig Parts of the request string
type: draw
size: 460 81
poly 30 37.6 64 37.6 64 55.6 30 55.6 thin fill=cream
text 47 44.1 "http" center bold size=7
text 47 25 "protocol" center size=6.6
poly 64 37.6 82 37.6 82 55.6 64 55.6 thin fill=white
text 73 44.1 "://" center bold size=7
poly 82 37.6 140 37.6 140 55.6 82 55.6 thin fill=blue
text 111 44.1 "localhost" center bold size=7
text 111 25 "host" center size=6.6
poly 140 37.6 148 37.6 148 55.6 140 55.6 thin fill=white
text 144 44.1 ":" center bold size=7
poly 148 37.6 182 37.6 182 55.6 148 55.6 thin fill=green
text 165 44.1 "8080" center bold size=7
text 165 25 "port" center size=6.6
poly 182 37.6 280 37.6 280 55.6 182 55.6 thin fill=lav
text 231 44.1 "/app/welcome.jsp" center bold size=7
text 231 25 "virtual path" center size=6.6
poly 280 37.6 288 37.6 288 55.6 280 55.6 thin fill=white
text 284 44.1 "?" center bold size=7
poly 288 37.6 356 37.6 356 55.6 288 55.6 thin fill=pink
text 322 44.1 "fname=Asha" center bold size=7
text 322 25 "field = value" center size=6.6
poly 356 37.6 368 37.6 368 55.6 356 55.6 thin fill=white
text 362 44.1 "&" center bold size=7
poly 368 37.6 430 37.6 430 55.6 368 55.6 thin fill=pink
text 399 44.1 "lname=Rao" center bold size=7
text 399 25 "field = value" center size=6.6
pline 288.0 62.6 288.0 66.6 430.0 66.6 430.0 62.6 thin
text 359 69 "query string" center bold size=6.8
text 230 7 "request string" center bold size=6.8
pline 30.0 20.6 30.0 17.6 430.0 17.6 430.0 20.6 thin
:::

| Part | Meaning |
|---|---|
| Protocol | http, https, ftp, ... |
| Host | Name or IP address of the server |
| Port | Number of the service; without it 80 (http) or 443 (https) |
| Virtual path | Folder and file on the server; the server maps it to the real path |
| Query string | Fields with their values after ? |

**Reading the fields:**

- **`request.getParameter("fname")`** returns the value of one field.
- **`request.getParameterValues("skill")`** returns an array. It is used for fields with several values, such as check boxes and lists with multiple selection.

**Parsing other information:** `getMethod()`, `getRequestURI()`, `getQueryString()`, `getProtocol()`, `getServerName()`, `getServerPort()`, `getHeader("User-Agent")`.

**welcome.jsp**

```
<%@ page contentType="text/html" %>
<html>
<body>
<%  String first = request.getParameter("fname");
    String last = request.getParameter("lname");
    String[] skill = request.getParameterValues("skill"); %>
<p>Welcome <%= first + " " + last %></p>
<ul>
<%  if (skill != null)
        for (String s : skill) { %>
  <li><%= s %></li>
<%      } %>
</ul>
<p>Method: <%= request.getMethod() %></p>
<p>Page: <%= request.getRequestURI() %></p>
<p>Query string: <%= request.getQueryString() %></p>
<p>Protocol: <%= request.getProtocol() %></p>
</body>
</html>
```

Request: `/app/welcome.jsp?fname=Asha&lname=Rao&skill=Java&skill=SQL`

**Output:**

```
<html>
<body>
<p>Welcome Asha Rao</p>
<ul>
  <li>Java</li>
  <li>SQL</li>
</ul>
<p>Method: GET</p>
<p>Page: /app/welcome.jsp</p>
<p>Query string: fname=Asha&lname=Rao&skill=Java&skill=SQL</p>
<p>Protocol: HTTP/1.1</p>
</body>
</html>
```

:::note Example 5 (parts of a request string)
`https://www.example.com:8443/shop/find.jsp?item=pen&max=50`

Protocol **https**, host **www.example.com**, port **8443**, virtual path **/shop/find.jsp**, query string **item=pen&max=50**. Fields: item = pen, max = 50. The value of max is the **text** "50"; `Integer.parseInt()` gives the number.
:::

# 4.18 User Sessions, Cookies and Session Objects

## 4.18.1 User sessions

A JSP page must be able to follow a user from page to page. There are three usual ways: a **hidden field**, a **cookie** and a **session object**. A hidden field sends its value to the next page:

```
<form action="next.jsp" method="post">
  <input type="hidden" name="id" value="IS042">
  <input type="submit" value="Next">
</form>
```

It works only from form to form, and the user can see it in the source text of the page.

## 4.18.2 Cookies

A cookie is made and read as in a servlet. The implicit objects `response` and `request` are used.

**setcookie.jsp**

```
<%@ page contentType="text/html" %>
<%  Cookie c = new Cookie("lang", "Kannada");
    c.setMaxAge(7 * 24 * 60 * 60);        // one week
    response.addCookie(c); %>
<p>Cookie lang was sent. <a href="showcookie.jsp">Show it</a></p>
```

**showcookie.jsp**

```
<%@ page contentType="text/html" %>
<%  String value = "not found";
    Cookie[] all = request.getCookies();
    if (all != null)
        for (Cookie c : all)
            if (c.getName().equals("lang")) value = c.getValue(); %>
<p>lang = <%= value %></p>
```

Before the first page is opened, the second one shows `lang = not found`; afterwards it shows `lang = Kannada`.

## 4.18.3 Session objects

A session is created **automatically** when a user opens a JSP page. The object `session` is ready; `getSession()` is not needed. The attributes can be read by all pages of the application. A session ends

- when the user sends no request for some time (30 minutes is the default in Tomcat), or
- when the program calls `session.invalidate()`, for example at logout.

**cart.jsp:** a small shopping cart

```
<%@ page contentType="text/html" import="java.util.*" %>
<%  @SuppressWarnings("unchecked")
    List<String> cart = (List<String>) session.getAttribute("cart");
    if (cart == null) {                   // first visit of this user
        cart = new ArrayList<>();
        session.setAttribute("cart", cart);
    }
    String item = request.getParameter("item");
    if (item != null) cart.add(item); %>
<p>Your cart has <%= cart.size() %> item(s): <%= cart %></p>
<%  if ("yes".equals(request.getParameter("end"))) {
        session.invalidate(); %>
<p>You are logged out.</p>
<%  } %>
```

| Request | Answer |
|---|---|
| `/cart.jsp?item=Pen` | Your cart has 1 item(s): [Pen] |
| `/cart.jsp?item=Book` | Your cart has 2 item(s): [Pen, Book] |
| `/cart.jsp?end=yes` | Your cart has 2 item(s): [Pen, Book] You are logged out. |
| `/cart.jsp` | Your cart has 0 item(s): [] |

After `end=yes` the session is removed. The next request starts a new session with an empty cart.

# 4.19 Practice (with answers)

:::panel
1. **What is the default port of Tomcat?** 8080.
2. **Which method of a servlet is called for each request?** service().
3. **In which folder are the class files of the servlets?** WEB-INF/classes.
4. **Which method returns all values of a group of check boxes?** getParameterValues().
5. **How is a cookie deleted?** Send it again with setMaxAge(0) and the same path.
6. **What is the name of the session cookie of Tomcat?** JSESSIONID.
7. **`<%= 5 + 3; %>` gives an error. Why?** An expression must not end with a semicolon.
8. **What does getSession(false) return if there is no session?** null.
9. **Which JSP tag declares a method?** The declaration tag `<%! %>`.
10. **A page is requested 10 times and is not changed. How often is it translated?** Once.
:::

# Quick Revision

:::panel
- Servlet: Java program on the server; one object, one thread for each request. CGI: one process for each request.
- Life cycle: init() once, service() for each request, destroy() once.
- Tomcat: webapps/app/WEB-INF/classes, web.xml or @WebServlet, port 8080.
- jakarta.servlet: Servlet, ServletConfig, ServletContext, ServletRequest, ServletResponse, GenericServlet.
- jakarta.servlet.http: HttpServlet, HttpServletRequest, HttpServletResponse, HttpSession, Cookie.
- GET: data in the URL. POST: data in the body. doGet(), doPost().
- Cookie: addCookie(), getCookies(), setMaxAge(). It is stored in the browser.
- Session: getSession(), setAttribute(), getAttribute(), invalidate(). It is stored on the server.
- JSP is translated into a servlet: jspInit(), _jspService(), jspDestroy().
- Tags: comment `<%-- --%>`, declaration `<%! %>`, directive `<%@ %>`, expression `<%= %>`, scriptlet `<% %>`.
- Implicit objects: request, response, out, session, application, config, pageContext, page, exception.
:::

# 4.20 Important Exam Questions

:::panel
1. What is a servlet? What are its advantages over CGI?
2. Explain the life cycle of a servlet with a diagram.
3. Explain the steps to develop and run a servlet with Tomcat.
4. Write a simple servlet and explain each part of it.
5. Explain the interfaces and classes of the jakarta.servlet package.
6. Write a servlet that reads and displays all parameters of a request.
7. Explain the interfaces and classes of the jakarta.servlet.http package.
8. Differentiate between GET and POST. Explain how HttpServlet handles them.
9. Write a servlet program to accept the name, USN and total marks of a student and display them.
10. What is a cookie? Write a program to create and read a cookie with the name EMPID and the value AN2356.
11. What is session tracking? Explain HttpSession with a program.
12. What is JSP? How does it differ from a servlet? Explain what happens when a JSP page is requested.
13. Explain the different types of JSP tags with examples.
14. Explain the implicit objects of JSP.
15. Explain control statements, loops and methods in JSP with a program.
16. Explain the request string. How are the values of a form read in JSP?
17. Explain cookies and session objects in JSP with programs.
:::

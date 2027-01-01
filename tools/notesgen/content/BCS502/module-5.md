---
code: BCS502
subject: Computer Networks
scheme: VTU 2022 Scheme
module: 5
title: Application Layer
syllabus: Introduction to application layer: introduction, client-server programming, standard client-server protocols: World Wide Web and HTTP, FTP, electronic mail, domain name system (DNS), TELNET, secure shell (SSH). (Text: Behrouz A. Forouzan, Data Communications and Networking, 5th edition, chapters 25.1, 25.2, 26.1 to 26.6) 
---

# 5.1 Introduction to the Application Layer

The **application layer** provides services to the user. Communication is provided by a **logical connection**: the two application layers assume that there is an imaginary direct connection between them.

- The protocols of this layer do not provide services to any other protocol, so they can be **removed or added easily**. That makes the layer **flexible**: new protocols are added all the time.
- **Standard application-layer protocols:** standardized and documented, used in our daily interaction with the Internet (HTTP, FTP, SMTP). Each has a pair of programs.
- **Nonstandard application-layer protocols:** a programmer can write two programs that use the services of the transport layer, without asking anybody, if they are for private use.

## 5.1.1 Application-layer paradigms

Two application programs must interact: one on one computer and one on another. Should both be able to request and provide services, or only one of them?

:::fig Client-server and peer-to-peer paradigm
type: draw
size: 460 131.4
text 110 119.4 "(a) client-server" center bold size=7.4
poly 156.0 64 155.7 66.3 155.0 68.6 153.7 70.8 152.0 72.9 149.8 75 147.2 76.9 144.2 78.7 140.8 80.3 137.0 81.8 133.0 83.1 128.7 84.1 124.2 84.9 119.6 85.5 114.8 85.9 110.0 86 105.2 85.9 100.4 85.5 95.8 84.9 91.3 84.1 87.0 83.1 83.0 81.8 79.2 80.3 75.8 78.7 72.8 76.9 70.2 75 68.0 72.9 66.3 70.8 65.0 68.6 64.3 66.3 64.0 64 64.3 61.7 65.0 59.4 66.3 57.2 68.0 55.1 70.2 53 72.8 51.1 75.8 49.3 79.2 47.7 83.0 46.2 87.0 44.9 91.3 43.9 95.8 43.1 100.4 42.5 105.2 42.1 110.0 42 114.8 42.1 119.6 42.5 124.2 43.1 128.7 43.9 133.0 44.9 137.0 46.2 140.8 47.7 144.2 49.3 147.2 51.1 149.8 53 152.0 55.1 153.7 57.2 155.0 59.4 155.7 61.7 thin fill=grey
text 110 59.4 "Internet" center size=6.8
poly 77 7 143 7 143 25 77 25 thin fill=pink
text 110 13.4 "server" center bold size=7.2
line 110 42 110 25 navy
poly 8 92 52 92 52 108 8 108 thin fill=blue
text 30 97.6 "client" center size=6.6
poly 88 96 132 96 132 112 88 112 thin fill=blue
text 110 101.6 "client" center size=6.6
poly 168 92 212 92 212 108 168 108 thin fill=blue
text 190 97.6 "client" center size=6.6
line 50 92 80 80 navy
line 110 96 110 86 navy
line 170 92 140 80 navy
text 345 119.4 "(b) peer-to-peer" center bold size=7.4
poly 391.0 64 390.7 66.3 390.0 68.6 388.7 70.8 387.0 72.9 384.8 75 382.2 76.9 379.2 78.7 375.8 80.3 372.0 81.8 368.0 83.1 363.7 84.1 359.2 84.9 354.6 85.5 349.8 85.9 345.0 86 340.2 85.9 335.4 85.5 330.8 84.9 326.3 84.1 322.0 83.1 318.0 81.8 314.2 80.3 310.8 78.7 307.8 76.9 305.2 75 303.0 72.9 301.3 70.8 300.0 68.6 299.3 66.3 299.0 64 299.3 61.7 300.0 59.4 301.3 57.2 303.0 55.1 305.2 53 307.8 51.1 310.8 49.3 314.2 47.7 318.0 46.2 322.0 44.9 326.3 43.9 330.8 43.1 335.4 42.5 340.2 42.1 345.0 42 349.8 42.1 354.6 42.5 359.2 43.1 363.7 43.9 368.0 44.9 372.0 46.2 375.8 47.7 379.2 49.3 382.2 51.1 384.8 53 387.0 55.1 388.7 57.2 390.0 59.4 390.7 61.7 thin fill=grey
text 345 59.4 "Internet" center size=6.8
poly 243 90 287 90 287 106 243 106 thin fill=green
text 265 95.6 "peer" center size=6.6
line 285 90 313 80 navy
poly 323 96 367 96 367 112 323 112 thin fill=green
text 345 101.6 "peer" center size=6.6
line 345 96 345 86 navy
poly 403 90 447 90 447 106 403 106 thin fill=green
text 425 95.6 "peer" center size=6.6
line 405 90 377 80 navy
poly 253 14 297 14 297 30 253 30 thin fill=green
text 275 19.6 "peer" center size=6.6
line 290 30 314 48 navy
poly 393 14 437 14 437 30 393 30 thin fill=green
text 415 19.6 "peer" center size=6.6
line 400 30 376 48 navy
:::

- **Client-server paradigm (traditional):** the service provider is an application program, the **server process**. It runs continuously and waits for another program, the **client process**, to make a connection and ask for a service. Examples: HTTP, FTP, SSH, e-mail.
  Problem: the communication load is concentrated on the server, so it must be a powerful computer, and somebody must pay for it.
- **Peer-to-peer (P2P) paradigm (new):** there is no need for a server process that runs all the time. The responsibility is **shared between peers**. A computer can provide a service at one time and receive a service at another time. Examples: BitTorrent, Internet telephony.
  Advantages: easily **scalable** and **cost-effective**. Problems: **security**, and **applicability** (not every application can use it).
- **Mixed paradigm:** combines both. A light-load client-server communication is used to find the address of the peer that offers the service; then the service itself is received from the peer with the P2P paradigm.

| Point | Client-server | Peer-to-peer |
|---|---|---|
| Roles | Fixed: client or server | Each peer can be both |
| Server process | Must run all the time | Not needed |
| Load | On the server | Shared |
| Cost | A powerful server | Low |
| Security | Easier to control | More difficult |

# 5.2 Client-Server Programming

In the client-server paradigm the communication is between two running programs, **processes**: a client and a server. The **client** starts the communication by sending a request. It is **finite**: it starts when it is needed and stops when it has received the service. The **server** waits for requests, and its lifetime is **infinite**. The server must be started before the client.

## 5.2.1 Application programming interface (API)

If a process must communicate with another process, it needs new instructions: open the connection, send and receive data, close the connection. A set of instructions of this kind is an **application programming interface (API)**. It is an interface between the application layer and the operating system, which contains the first four layers of the TCP/IP suite. Three common APIs are the **socket interface**, the **Transport Layer Interface (TLI)** and **STREAM**.

**Socket interface:** started in the early 1980s at UC Berkeley as part of UNIX. A **socket** is a data structure that is created and used by the application program. It looks like a file or a terminal: the program reads from it and writes to it, but the data come from or go to another process.

**Socket address:** a combination of an IP address and a port number. Each interaction needs a pair: a **local** and a **remote** socket address.

| Site | Local socket address | Remote socket address |
|---|---|---|
| **Server** | Provided by the operating system; the port is assigned by the programmer, or is a well-known port | The socket address of the client; it is in the request packet |
| **Client** | IP address of the computer; an ephemeral port assigned by the operating system | The user or the program knows the server; often the IP address must be found with **DNS** |

**Using the services of the transport layer:** UDP if the messages are small and the simplicity and the speed are more important than reliability; TCP if long messages need reliability; SCTP for a combination.

## 5.2.2 Iterative communication using UDP

The server is **iterative**: it processes one request at a time. Only one socket is used at the server for all clients.

:::fig Iterative communication using UDP
type: draw
size: 460 150.9
text 110 138.9 "Server" center bold size=7.2
poly 58 115 162 115 162 132 58 132 thin fill=blue
text 110 121.1 "create a socket" center size=6.6
arrow 110 114.5 110 105.5 navy
poly 58 88 162 88 162 105 58 105 thin fill=blue
text 110 94.1 "bind the address" center size=6.6
arrow 110 87.5 110 78.5 navy
poly 58 61 162 61 162 78 58 78 thin fill=cream
text 110 67.1 "wait for a request" center size=6.6
arrow 110 60.5 110 51.5 navy
poly 58 34 162 34 162 51 58 51 thin fill=blue
text 110 40.1 "process the request" center size=6.6
arrow 110 33.5 110 24.5 navy
poly 58 7 162 7 162 24 58 24 thin fill=pink
text 110 13.1 "send the response" center size=6.6
text 340 138.9 "Client" center bold size=7.2
poly 288 115 392 115 392 132 288 132 thin fill=blue
text 340 121.1 "create a socket" center size=6.6
arrow 340 114.5 340 105.5 navy
poly 288 88 392 88 392 105 288 105 thin fill=pink
text 340 94.1 "send the request" center size=6.6
arrow 340 87.5 340 78.5 navy
poly 288 61 392 61 392 78 288 78 thin fill=cream
text 340 67.1 "wait for the response" center size=6.6
arrow 340 60.5 340 51.5 navy
poly 288 34 392 34 392 51 288 51 thin fill=blue
text 340 40.1 "use the response" center size=6.6
arrow 340 33.5 340 24.5 navy
poly 288 7 392 7 392 24 288 24 thin fill=blue
text 340 13.1 "destroy the socket" center size=6.6
arrow 286 96.5 164 69.5 red
text 226 90.9 "request" center size=6.6
arrow 164 15.5 286 69.5 red
text 214 22.9 "response" left size=6.6
pline 56.0 15.5 36.0 15.5 36.0 69.5 navy
arrow 36 69.5 56 69.5 navy
text 30 36.9 "next" right size=6.4
:::

- **Server process:** makes a **passive open**. It creates a socket, **binds** it to its local socket address and waits. When a datagram arrives, it processes it, sends the response to the client and waits for the next one. It never stops.
- **Client process:** makes an **active open**. It creates a socket (the address is filled in by the operating system), sends a request, waits for the response, and **destroys** the socket.

## 5.2.3 Iterative communication using TCP

TCP is connection-oriented: a connection must be established before the data are exchanged. The server uses **two sockets**:

- the **listen socket** is used only for the connection establishment;
- a new socket is created for each connection for the **data transfer** with this client, and then destroyed.

:::fig The socket calls of a server and a client (TCP)
type: draw
size: 460 194
poly 70 170 150 170 150 188 70 188 thin fill=blue
text 110 176.6 "server" center bold size=6.8
poly 310 170 390 170 390 188 310 188 thin fill=green
text 350 176.6 "client" center bold size=6.8
poly 67 145 153 145 153 161 67 161 thin fill=cream
text 110 150.6 "SOCKET" center size=6.8
arrow 110 145 110 138 navy
poly 67 122 153 122 153 138 67 138 thin fill=cream
text 110 127.6 "BIND" center size=6.8
arrow 110 122 110 115 navy
poly 67 99 153 99 153 115 67 115 thin fill=cream
text 110 104.6 "LISTEN" center size=6.8
arrow 110 99 110 92 navy
poly 67 76 153 76 153 92 67 92 thin fill=cream
text 110 81.6 "ACCEPT (waits)" center size=6.8
arrow 110 76 110 69 navy
poly 67 53 153 53 153 69 67 69 thin fill=cream
text 110 58.6 "RECEIVE" center size=6.8
arrow 110 53 110 46 navy
poly 67 30 153 30 153 46 67 46 thin fill=cream
text 110 35.6 "SEND" center size=6.8
arrow 110 30 110 23 navy
poly 67 7 153 7 153 23 67 23 thin fill=cream
text 110 12.6 "CLOSE" center size=6.8
poly 307 145 393 145 393 161 307 161 thin fill=cream
text 350 150.6 "SOCKET" center size=6.8
poly 307 76 393 76 393 92 307 92 thin fill=cream
text 350 81.6 "CONNECT" center size=6.8
poly 307 53 393 53 393 69 307 69 thin fill=cream
text 350 58.6 "SEND" center size=6.8
poly 307 30 393 30 393 46 307 46 thin fill=cream
text 350 35.6 "RECEIVE" center size=6.8
poly 307 7 393 7 393 23 307 23 thin fill=cream
text 350 12.6 "CLOSE" center size=6.8
arrow 350 145 350 92 navy
arrow 350 76 350 69 navy
arrow 350 53 350 46 navy
arrow 350 30 350 23 navy
arrow 307 84 153 84 red
text 230 86.4 "connection" center size=6.8
arrow 307 61 153 61 navy
text 230 63.4 "request" center size=6.8
arrow 153 38 307 38 navy
text 230 40.4 "reply" center size=6.8
:::

**Concurrent server:** several clients are served at the same time; a child process or a thread is created for each client.

| Point | UDP server | TCP server |
|---|---|---|
| Sockets | One for all clients | A listen socket and one socket for each connection |
| Calls | socket, bind, recvfrom, sendto | socket, bind, listen, accept, recv, send, close |
| Data | Separate messages | Stream of bytes |
| Java classes | DatagramSocket, DatagramPacket | ServerSocket, Socket |

### Program 1: File transfer with TCP sockets

**Question.** Using TCP/IP sockets, write a client-server program in which the client sends the file name and the server sends back the contents of the requested file, if it is present.

```
// file: FileServer.java
import java.io.*;
import java.net.*;
import java.nio.file.*;
class FileServer {
    static void serve(ServerSocket listen, int clients) throws IOException {
        for (int i = 0; i < clients; i++)                   // iterative server
            try (Socket s = listen.accept();                // new socket for the data
                 BufferedReader in = new BufferedReader(
                         new InputStreamReader(s.getInputStream()));
                 PrintWriter out = new PrintWriter(s.getOutputStream(), true)) {
                Path file = Path.of(in.readLine());
                if (Files.isReadable(file))
                    for (String line : Files.readAllLines(file)) out.println(line);
                else out.println("File not found: " + file.getFileName());
            }
    }
}
// file: FileClient.java
import java.io.*;
import java.net.*;
class FileClient {
    static void request(int port, String name) throws IOException {
        try (Socket s = new Socket("localhost", port);      // three-way handshake
             PrintWriter out = new PrintWriter(s.getOutputStream(), true);
             BufferedReader in = new BufferedReader(
                     new InputStreamReader(s.getInputStream()))) {
            out.println(name);                              // send the file name
            System.out.println("Reply:");
            String line;
            while ((line = in.readLine()) != null) System.out.println("  " + line);
        }
    }
}
// file: FileDemo.java
import java.net.*;
import java.nio.file.*;
class FileDemo {                                            // runs both on one computer
    public static void main(String[] args) throws Exception {
        Path f = Files.createTempFile("marks", ".txt");
        Files.writeString(f, "Asha 81\nRavi 74\n");
        ServerSocket listen = new ServerSocket(0);          // any free port
        Thread server = new Thread(() -> {
            try { FileServer.serve(listen, 2); }
            catch (Exception e) { e.printStackTrace(); }
        });
        server.start();
        FileClient.request(listen.getLocalPort(), f.toString());
        FileClient.request(listen.getLocalPort(), "nofile.txt");
        server.join();
        listen.close();
        Files.delete(f);
    }
}
```

**Output:**

```
Reply:
  Asha 81
  Ravi 74
Reply:
  File not found: nofile.txt
```

# 5.3 World Wide Web and HTTP

## 5.3.1 World Wide Web

The **Web** was proposed by **Tim Berners-Lee** in 1989 at CERN. It is a repository of information in which the documents, the **web pages**, are distributed all over the world, and related documents are **linked** together. The linking uses **hypertext**; with images, audio and video it is called **hypermedia**.

The WWW is a distributed client-server service: a client with a **browser** can access a service of a server. The service is distributed over many locations, the **sites**.

- **Web client (browser):** three parts: a **controller** (gets the input from the keyboard or the mouse), **client protocols** (HTTP, FTP) and **interpreters** (HTML, CSS, JavaScript, Java).
- **Web server:** stores the web pages. It normally keeps the requested files in a **cache** in its memory, and can use multithreading. Examples: Apache, Microsoft IIS.
- **Uniform resource locator (URL):** four identifiers define a web page: **protocol, host, port and path**.

:::panel
**protocol://host/path** (the port is the well-known one), or **protocol://host:port/path**
:::

**Web documents:**

| Type | How it is made | Examples |
|---|---|---|
| **Static** | Fixed contents, created and stored in the server; the client only gets a copy | HTML, XML |
| **Dynamic** | Created by the server when the browser requests it; the result can be different each time | JSP, ASP; date and time |
| **Active** | A program or script is sent and runs at the **client** site | Java applets, JavaScript |

## 5.3.2 HTTP

**HTTP (HyperText Transfer Protocol)** is the application-layer protocol of the Web. It is implemented in two programs: a **client** (the browser) and a **server** (Apache, nginx).

- A **web page** consists of **objects**: files that can be addressed by a single **URL**. Most pages have a **base HTML file** and several referenced objects. A page with text and five images has **six objects**.
- A URL has two main parts: the **host name** of the server and the **path name** of the object: *www.college.example/cse/timetable.pdf*.
- HTTP uses **TCP** as its transport protocol, normally on the server port **80**. TCP gives reliable data transfer, so HTTP need not worry about lost data.
- HTTP is a **stateless protocol**: the server keeps no information about the past requests of a client.

## 5.3.3 Nonpersistent and persistent connections

- **Non-persistent connection:** each TCP connection transports **exactly one request and one response**, and then it is closed. (HTTP/1.0)
- **Persistent connection:** the server leaves the TCP connection open after sending a response. Several objects, and even several pages, are sent over the same connection. It is closed after a timeout. (Default in HTTP/1.1)

The **round-trip time (RTT)** is the time for a small packet to travel from the client to the server and back. Opening the connection takes one RTT (the **three-way handshake**), and the request and the start of the response take another:

**Time for one object = 2 RTT + transmission time of the object**

:::fig Non-persistent and persistent HTTP connections
type: draw
size: 460 204.6
poly 25 182.6 75 182.6 75 198.6 25 198.6 thin fill=blue
text 50 188.2 "browser" center bold size=6.8
line 50 182.6 50 16.6 thin
poly 155 182.6 205 182.6 205 198.6 155 198.6 thin fill=green
text 180 188.2 "server" center bold size=6.8
line 180 182.6 180 16.6 thin
text 115 7 "(a) non-persistent" center bold size=7
arrow 50 176.6 180 167.6 navy
text 115 175.5 "open connection" center size=6.2
arrow 180 164.6 50 155.6 navy
arrow 50 152.6 180 143.6 navy
text 115 151.5 "GET page" center size=6.2
arrow 180 140.6 50 131.6 red
text 115 139.5 "page, close" center size=6.2
arrow 50 116.6 180 107.6 navy
text 115 115.5 "open connection" center size=6.2
arrow 180 104.6 50 95.6 navy
arrow 50 92.6 180 83.6 navy
text 115 91.5 "GET image 1" center size=6.2
arrow 180 80.6 50 71.6 red
text 115 79.5 "image 1, close" center size=6.2
arrow 50 56.6 180 47.6 navy
text 115 55.5 "open again for image 2 ..." center size=6.2
poly 255 182.6 305 182.6 305 198.6 255 198.6 thin fill=blue
text 280 188.2 "browser" center bold size=6.8
line 280 182.6 280 16.6 thin
poly 385 182.6 435 182.6 435 198.6 385 198.6 thin fill=green
text 410 188.2 "server" center bold size=6.8
line 410 182.6 410 16.6 thin
text 345 7 "(b) persistent" center bold size=7
arrow 280 176.6 410 167.6 navy
text 345 175.5 "open connection" center size=6.2
arrow 410 164.6 280 155.6 navy
arrow 280 152.6 410 143.6 navy
text 345 151.5 "GET page" center size=6.2
arrow 410 140.6 280 131.6 red
text 345 139.5 "page" center size=6.2
arrow 280 122.6 410 113.6 navy
text 345 121.5 "GET image 1" center size=6.2
arrow 410 110.6 280 101.6 red
text 345 109.5 "image 1" center size=6.2
arrow 280 92.6 410 83.6 navy
text 345 91.5 "GET image 2" center size=6.2
arrow 410 80.6 280 71.6 red
text 345 79.5 "image 2" center size=6.2
text 420 54 "" left size=7.2
line 40 176.6 40 155.6 thin
text 34 164 "RTT" right size=6.6
line 40 152.6 40 131.6 thin
text 34 140 "RTT" right size=6.6
text 345 48 "connection stays open" center italic size=6.8
:::

**Drawbacks of non-persistent connections:** (1) a new connection must be established for **each** object, with buffers and variables in the client and in the server; (2) each object suffers a delay of **two RTTs**. Browsers reduce the time by opening 5 to 10 **parallel** connections.

With **pipelining** the client sends requests back-to-back, without waiting for the replies to earlier requests.

:::note Example 2 (time to load a page)
A page has a base HTML file and 8 small images on the same server. RTT = 50 ms and each object needs 10 ms of transmission time. Find the total time for (a) non-persistent, one after the other; (b) non-persistent with 4 parallel connections; (c) persistent without pipelining; (d) persistent with pipelining. Assume that parallel transfers do not slow each other down.
(a) 9 objects × (2 × 50 + 10) = **990 ms**.
(b) Base file 110 ms, then two rounds of four images: 110 + 2 × 110 = **330 ms**.
(c) Base file 110 ms, then 8 × (50 + 10) = 480 ms: **590 ms**.
(d) 110 + 50 + 8 × 10 = **240 ms**.
:::

## 5.3.4 HTTP messages

**Request message:**

```
GET /cse/timetable.html HTTP/1.1
Host: www.college.example
Connection: close
User-agent: Mozilla/5.0
Accept-language: en
```

The first line is the **request line**, with three fields: the **method**, the **URL** and the **HTTP version**. The following lines are **header lines**. *Connection: close* tells the server not to use a persistent connection.

| Method | Purpose |
|---|---|
| **GET** | Request an object; form data can be sent in the URL (?name=asha&sem=4) |
| **POST** | Send the data of a form in the entity body |
| **HEAD** | Like GET, but the server leaves out the object (for debugging) |
| **PUT** | Upload an object to a path on the server |
| **DELETE** | Delete an object on the server |

:::fig General format of HTTP messages (sp = space, cr lf = end of line)
type: draw
size: 460 127.4
text 114 115.4 "request message" center bold size=7.2
poly 14 94 60 94 60 110 14 110 thin fill=blue
text 37 99.7 "method" center size=6.4
poly 60 94 76 94 76 110 60 110 thin fill=blue
text 68 99.7 "sp" center size=6.4
poly 76 94 138 94 138 110 76 110 thin fill=blue
text 107 99.7 "URL" center size=6.4
poly 138 94 154 94 154 110 138 110 thin fill=blue
text 146 99.7 "sp" center size=6.4
poly 154 94 200 94 200 110 154 110 thin fill=blue
text 177 99.7 "version" center size=6.4
poly 200 94 218 94 218 110 200 110 thin fill=blue
text 209 99.7 "crlf" center size=6.4
poly 14 76 88 76 88 92 14 92 thin fill=cream
text 51 81.7 "field name" center size=6.4
poly 88 76 104 76 104 92 88 92 thin fill=cream
text 96 81.7 "sp" center size=6.4
poly 104 76 188 76 188 92 104 92 thin fill=cream
text 146 81.7 "value" center size=6.4
poly 188 76 218 76 218 92 188 92 thin fill=cream
text 203 81.7 "cr lf" center size=6.4
text 114 68.4 "..." center bold size=7
poly 14 50 88 50 88 66 14 66 thin fill=cream
text 51 55.7 "field name" center size=6.4
poly 88 50 104 50 104 66 88 66 thin fill=cream
text 96 55.7 "sp" center size=6.4
poly 104 50 188 50 188 66 104 66 thin fill=cream
text 146 55.7 "value" center size=6.4
poly 188 50 218 50 218 66 188 66 thin fill=cream
text 203 55.7 "cr lf" center size=6.4
poly 14 33 44 33 44 47 14 47 thin fill=grey
text 29 37.7 "cr lf" center size=6.4
poly 14 7 218 7 218 29 14 29 thin fill=green
text 116 15.5 "entity body (used by POST)" center size=7
text 340 115.4 "response message" center bold size=7.2
poly 240 94 286 94 286 110 240 110 thin fill=blue
text 263 99.7 "version" center size=6.4
poly 286 94 302 94 302 110 286 110 thin fill=blue
text 294 99.7 "sp" center size=6.4
poly 302 94 364 94 364 110 302 110 thin fill=blue
text 333 99.7 "status code" center size=6.4
poly 364 94 380 94 380 110 364 110 thin fill=blue
text 372 99.7 "sp" center size=6.4
poly 380 94 426 94 426 110 380 110 thin fill=blue
text 403 99.7 "phrase" center size=6.4
poly 426 94 444 94 444 110 426 110 thin fill=blue
text 435 99.7 "crlf" center size=6.4
poly 240 76 314 76 314 92 240 92 thin fill=cream
text 277 81.7 "field name" center size=6.4
poly 314 76 330 76 330 92 314 92 thin fill=cream
text 322 81.7 "sp" center size=6.4
poly 330 76 414 76 414 92 330 92 thin fill=cream
text 372 81.7 "value" center size=6.4
poly 414 76 444 76 444 92 414 92 thin fill=cream
text 429 81.7 "cr lf" center size=6.4
text 340 68.4 "..." center bold size=7
poly 240 50 314 50 314 66 240 66 thin fill=cream
text 277 55.7 "field name" center size=6.4
poly 314 50 330 50 330 66 314 66 thin fill=cream
text 322 55.7 "sp" center size=6.4
poly 330 50 414 50 414 66 330 66 thin fill=cream
text 372 55.7 "value" center size=6.4
poly 414 50 444 50 444 66 414 66 thin fill=cream
text 429 55.7 "cr lf" center size=6.4
poly 240 33 270 33 270 47 240 47 thin fill=grey
text 255 37.7 "cr lf" center size=6.4
poly 240 7 444 7 444 29 240 29 thin fill=green
text 342 15.5 "entity body (the object)" center size=7
text 230 99.4 "" center size=7.2
:::

**Response message:**

```
HTTP/1.1 200 OK
Connection: close
Date: Mon, 05 Jan 2026 15:44:04 GMT
Server: Apache/2.4 (Unix)
Last-Modified: Fri, 02 Jan 2026 15:11:03 GMT
Content-Length: 6821
Content-Type: text/html

(data data data ...)
```

It has a **status line** (version, status code, phrase), header lines and the **entity body** with the object. *Date* is the time when the response was sent, and *Last-Modified* is important for caching.

| Code | Phrase | Meaning |
|---|---|---|
| **200** | OK | The request succeeded, and the object is in the response |
| **301** | Moved Permanently | The new URL is in the *Location:* header line |
| **304** | Not Modified | The copy in the cache is still up to date |
| **400** | Bad Request | The server did not understand the request |
| **404** | Not Found | The object does not exist on this server |
| **505** | HTTP Version Not Supported | The server does not support this version |

The first digit of the status code gives the class: 1xx informational, 2xx success, 3xx redirection, 4xx client error, 5xx server error.

## 5.3.5 Cookies

HTTP is stateless, but a site often wants to identify its users. **Cookies** allow this. The technology has **four components**:

1. a cookie header line in the HTTP **response** message (*Set-cookie:*);
2. a cookie header line in the HTTP **request** message (*Cookie:*);
3. a **cookie file** kept on the user's computer and managed by the browser;
4. a **back-end database** at the web site.

:::fig Cookies keep the state of the user
type: draw
size: 460 173
poly 45 147 115 147 115 167 45 167 thin fill=blue
text 80 154.4 "browser" center bold size=7.2
line 80 147 80 7 thin
poly 265 147 335 147 335 167 265 167 thin fill=green
text 300 154.4 "web server" center bold size=7.2
line 300 147 300 7 thin
poly 379 40 449 40 449 74 379 74 thin fill=cream
text 414 58.8 "database" center bold size=7
text 414 50.2 "of users" center bold size=7
arrow 80 135 300 129 navy
text 190 135.4 "request (no cookie)" center size=6.6
arrow 300 117 80 111 red
text 190 117.4 "response + Set-Cookie: 4021" center size=6.6
arrow 80 85 300 79 navy
text 190 85.4 "request + Cookie: 4021" center size=6.6
arrow 300 67 80 61 red
text 190 67.4 "response for this user" center size=6.6
arrow 80 35 300 29 navy
text 190 35.4 "one week later: request + Cookie: 4021" center size=6.6
arrow 300 17 80 11 red
text 190 17.4 "response for this user" center size=6.6
arrow 300.5 123 384 75 thin
text 352 108.4 "new entry 4021" left size=6.6
arrow 300.5 77 378 61 thin
arrow 300.5 27 378 47 thin
text 346 26.4 "access" left size=6.6
text 74 98.4 "cookie" right size=6.6
text 74 89.4 "file: 4021" right size=6.6
:::

**Uses:** shopping carts, recommendations, login sessions (web mail). **Criticism:** cookies can be used to collect information about a user and to sell it, so they are a threat to **privacy**.

## 5.3.6 Web caching: proxy servers

A **web cache (proxy server)** satisfies HTTP requests on behalf of an origin server. It has its own disk storage and keeps copies of recently requested objects.

:::fig A web cache answers requests on behalf of the origin server
type: draw
size: 460 103
poly 12 77 76 77 76 97 12 97 thin fill=blue
text 44 84.5 "browser 1" center size=7
poly 12 7 76 7 76 27 12 27 thin fill=blue
text 44 14.5 "browser 2" center size=7
poly 158 34 242 34 242 70 158 70 thin fill=cream
text 200 53.7 "web cache" center bold size=7.2
text 200 45.1 "(proxy server)" center bold size=7.2
poly 358 77 442 77 442 97 358 97 thin fill=green
text 400 84.5 "origin server" center size=7
poly 358 7 442 7 442 27 358 27 thin fill=green
text 400 14.5 "origin server" center size=7
arrow 76.5 90 157 64 navy
arrow 157 56 76.5 82 red
arrow 76.5 22 157 48 navy
arrow 157 40 76.5 14 red
arrow 242.5 62 357 90 navy
arrow 357 82 242.5 54 red
arrow 242.5 41 357 21 dash
text 122 85.4 "request" center size=6.6
text 110 52.4 "response" center size=6.6
text 296 85.4 "only if not in the cache" center size=6.6
text 200 22.4 "fast access inside the" center italic size=6.4
text 200 13.4 "institution" center italic size=6.4
:::

1. The browser opens a TCP connection to the cache and sends the request.
2. If the cache has a copy, it returns the object to the browser.
3. If not, the cache opens a connection to the **origin server** and asks for the object.
4. The cache stores a copy and sends another copy to the browser.

So a cache is **both a server and a client**. **Advantages:** (1) a shorter response time; (2) less traffic on the access link of the institution, so the upgrade can wait; (3) less web traffic in the whole Internet. **CDNs (content distribution networks)** install many caches all over the world.

- **Location:** on the client computer, in a company LAN or at the ISP.
- **Conditional request:** the cache asks the server with the header line **If-Modified-Since**. If the page has not changed, the server answers **304 Not Modified** with an empty body.

**HTTP security:** HTTP itself has no security, but it can run over the **Secure Socket Layer (SSL)**. It is then called **HTTPS**. It provides confidentiality, authentication of the client and the server, and data integrity.

# 5.4 File Transfer Protocol (FTP)

**FTP** is the standard protocol of TCP/IP for copying a file from one host to another. Transferring files has some problems: two systems may have different file name conventions, different ways to represent data, and different directory structures. FTP solves all of them in a simple way.

:::fig The basic model of FTP
type: draw
size: 460 129.4
text 90 117.4 "Client" center bold size=7.4
text 380 117.4 "Server" center bold size=7.4
poly 45 93 135 93 135 111 45 111 thin fill=blue
text 90 99.6 "user interface" center size=6.8
poly 45 51 135 51 135 73 45 73 thin fill=cream
text 90 59.5 "control process" center size=7
poly 45 7 135 7 135 29 45 29 thin fill=green
text 90 15.6 "data transfer process" center size=6.6
poly 335 51 425 51 425 73 335 73 thin fill=cream
text 380 59.5 "control process" center size=7
poly 335 7 425 7 425 29 335 29 thin fill=green
text 380 15.6 "data transfer process" center size=6.6
line 90 93 90 73 navy
line 90 51 90 29 navy
line 380 51 380 29 navy
line 135 62 335 62 red
text 235 65.4 "control connection, port 21: whole session" center size=6.6
line 135 18 335 18 navy
text 235 21.4 "data connection, port 20: one for each file" center size=6.6
poly 9 9 43 9 43 27 9 27 thin fill=grey
text 26 15.6 "files" center size=6.6
line 43 18 45 18 navy
poly 428 9 460 9 460 27 428 27 thin fill=grey
text 444 15.6 "files" center size=6.6
line 425 18 428 18 navy
:::

- The **client** has three components: the user interface, the client **control process** and the client **data transfer process**. The **server** has two: the control process and the data transfer process.
- **Two connections:** the separation of commands and data makes FTP more efficient.

| Point | Control connection | Data connection |
|---|---|---|
| Port of the server | **21** | **20** |
| Lifetime | The whole interactive session | Opened and closed for **each file** |
| Rules | Simple: one line of command or response at a time | More complex, because of the variety of data types |

**Opening the data connection:** (1) the client makes a passive open with an ephemeral port; (2) it sends this port number to the server with the command **PORT**; (3) the server makes an active open with its port 20 and this ephemeral port.

**Attributes of the communication over the data connection:** the client must define them before the transfer.

| Attribute | Values |
|---|---|
| **File type** | ASCII file, EBCDIC file, image file (binary, default) |
| **Data structure** | File structure (stream of bytes), record structure, page structure |
| **Transmission mode** | Stream mode (default), block mode, compressed mode |

**Commands and responses** are sent in ASCII over the control connection. A command has a name in uppercase letters; a response has a three-digit code and a text.

| Command | Meaning | Code | Response |
|---|---|---|---|
| **USER, PASS** | User information, password | **220** | Service ready |
| **LIST** | List the files of a directory | **331** | User name OK, password is needed |
| **CWD, PWD, MKD** | Change, show, make a directory | **230** | User login OK |
| **PORT** | Client chooses a port | **150** | File status OK, data connection will open |
| **RETR** | Retrieve files: server to client | **226** | Closing the data connection |
| **STOR** | Store files: client to server | **425** | Cannot open the data connection |
| **DELE** | Delete a file | **530** | User not logged in |
| **QUIT** | Log out | **221** | Service closing |

**Security:** FTP was designed when security was not a big issue. The password and the data are sent in **plaintext**. An SSL layer can be added (**SSL-FTP**), or **sftp** of SSH is used.

# 5.5 Electronic Mail

E-mail is different from the other applications. It is a **one-way transaction**: the receiver need not answer at once, and need not run a server program all the time. So the client-server programming is done by some **intermediate computers**, the mail servers.

## 5.5.1 Architecture

:::fig The path of an e-mail message: two user agents, two pairs of MTA, one pair of MAA
type: draw
size: 460 83.6
poly 8 43.6 84 43.6 84 71.6 8 71.6 thin fill=blue
text 46 59.4 "Ravi's" center bold size=7
text 46 50.8 "user agent" center bold size=7
poly 126 37.6 214 37.6 214 77.6 126 77.6 thin fill=cream
text 170 67 "Ravi's mail server" center bold size=6.6
poly 140 43.6 155 43.6 155 55.6 140 55.6 thin fill=white
poly 155 43.6 170 43.6 170 55.6 155 55.6 thin fill=white
poly 170 43.6 185 43.6 185 55.6 170 55.6 thin fill=white
poly 185 43.6 200 43.6 200 55.6 185 55.6 thin fill=white
poly 262 37.6 350 37.6 350 77.6 262 77.6 thin fill=cream
text 306 67 "Meena's mail server" center bold size=6.6
poly 276 43.6 336 43.6 336 55.6 276 55.6 thin fill=white
text 306 47.3 "mailbox" center size=6.4
poly 390 43.6 458 43.6 458 71.6 390 71.6 thin fill=green
text 424 59.4 "Meena's" center bold size=7
text 424 50.8 "user agent" center bold size=7
arrow 84.5 57.6 125.5 57.6 navy
arrow 214.5 57.6 261.5 57.6 navy
arrow 350.5 57.6 389.5 57.6 navy
text 105 62 "SMTP" center bold size=6.6
text 238 62 "SMTP" center bold size=6.6
text 370 67 "POP3," center bold size=6.4
text 370 60.5 "IMAP" center bold size=6.4
text 170 27 "message queue" center italic size=6.6
text 105 7 "push" center size=6.8
text 238 7 "push (TCP port 25)" center size=6.8
text 370 7 "pull" center size=6.8
:::

| Component | Task | Kind |
|---|---|---|
| **User agent (UA)** | Composing, reading, replying to, forwarding messages; handling mailboxes | Command-driven (mail, pine) or GUI-based (Outlook, Gmail) |
| **Message transfer agent (MTA)** | Transfers the mail across the Internet: from the sender to the mail server and between the two servers | **Push** program: SMTP |
| **Message access agent (MAA)** | Pulls the messages from the mail server of the receiver | **Pull** program: POP3, IMAP4 |

- Each administrator has one queue for outgoing messages and a **mailbox** for each user.
- **E-mail address:** **local part @ domain name**. The local part is the name of the mailbox. An **alias** can represent several addresses: a mailing list.
- A message has an **envelope** (sender and receiver addresses) and the **message** itself with a header and a body.

## 5.5.2 Message transfer agent: SMTP

**Simple Mail Transfer Protocol (SMTP)** is used two times: between the sender and the mail server of the sender, and between the two mail servers. It uses TCP port **25** and defines how commands and responses are sent.

- **Commands** (client to MTA server): HELO, MAIL FROM, RCPT TO, DATA, QUIT, RSET, VRFY, NOOP, TURN, EXPN, HELP.
- **Responses** (server to client): a three-digit code: 220 service ready, 221 service closing, 250 request command completed, 354 start mail input, 421 service not available, 500 syntax error, 550 command is not executed, mailbox unavailable.

**Mail transfer phases:**

1. **Connection establishment:** the server sends 220; the client sends HELO with its domain name; the server answers 250.
2. **Message transfer:** MAIL FROM (250), RCPT TO (250, once for each recipient), DATA (354), then the message in lines; a line with only a **period** ends it (250).
3. **Connection termination:** QUIT (221).

S is the server (science.example) and C is the client (college.example):

```
S: 220 science.example
C: HELO college.example
S: 250 Hello college.example, pleased to meet you
C: MAIL FROM: <ravi@college.example>
S: 250 ravi@college.example ... Sender ok
C: RCPT TO: <meena@science.example>
S: 250 meena@science.example ... Recipient ok
C: DATA
S: 354 Enter mail, end with "." on a line by itself
C: Shall we study networks on Sunday?
C: At 10 in the library?
C: .
S: 250 Message accepted for delivery
C: QUIT
S: 221 science.example closing connection
```

## 5.5.3 Message access agent: POP3 and IMAP4

SMTP is a **push** protocol, so it cannot be used to take the messages from the mail server. A **pull** protocol is needed.

| Point | POP3 | IMAP4 |
|---|---|---|
| Name | Post Office Protocol, version 3 | Internet Mail Access Protocol, version 4 |
| Port | TCP **110** | TCP **143** |
| Features | Simple, limited | More powerful and more complex |
| Modes | **Delete** mode (the mail is deleted after it was read) and **keep** mode | Mails stay on the server |
| Folders on the server | Not allowed | Create, delete and rename mailboxes; hierarchy of folders |
| Before downloading | The contents cannot be checked | Check the header, search for a string, download partially |

## 5.5.4 MIME

E-mail can send only messages in **NVT 7-bit ASCII**. **Multipurpose Internet Mail Extensions (MIME)** is a supplementary protocol that allows non-ASCII data to be sent: it transforms them to NVT ASCII at the sender and back at the receiver. So other languages, images, audio and video are possible.

| MIME header | Meaning |
|---|---|
| **MIME-Version** | 1.1 |
| **Content-Type** | Type and subtype: text/plain, text/html, multipart/mixed, image/jpeg, video/mpeg, audio/basic, application/octet-stream |
| **Content-Transfer-Encoding** | 7bit, 8bit, binary, **base64**, **quoted-printable** |
| **Content-ID** | Identifies the message |
| **Content-Description** | Explains the contents |

- **Base64:** 24 bits (3 bytes) are divided into four pieces of 6 bits. Each piece is one character. The overhead is 25% of the sent characters.
- **Quoted-printable:** for data that are mostly ASCII. An ASCII character is sent as it is; a non-ASCII byte is sent as three characters: the equal sign (=) and two hexadecimal digits.

:::note Example 3 (base64)
An image of 3000 bytes is sent by e-mail with base64 encoding. How many characters are sent?
Base64 turns each group of 3 bytes (24 bits) into 4 characters of 6 bits. 3000/3 × 4 = **4000 characters**, an increase of 33%.
:::

**Web-based mail:** HTTP is used between the user and the mail server (Gmail), and SMTP between the servers. **Security:** PGP and S/MIME.

# 5.6 TELNET

There can be many client-server programs, but it is impossible to have one for each need. A general client-server program lets a user **log in on a remote computer** and use all the services there: **remote logging**. **TELNET** (TErminaL NETwork) is one of the original protocols; it uses port **23**. Its use has decreased, because it sends **all data, also the password, in plaintext**.

:::fig Remote login with TELNET
type: draw
size: 460 119
poly 20 13 180 13 180 113 20 113 thin fill=white
poly 280 13 440 13 440 113 280 113 thin fill=white
text 100 100.4 "Local computer" center bold size=7.2
text 360 100.4 "Remote computer" center bold size=7.2
poly 27 75 93 75 93 91 27 91 thin fill=blue
text 60 80.8 "terminal driver" center size=6.2
poly 105 75 171 75 171 91 105 91 thin fill=pink
text 138 80.7 "TELNET client" center size=6.4
poly 105 51 171 51 171 67 105 67 thin fill=cream
text 138 56.6 "TCP/IP" center size=6.6
poly 105 27 171 27 171 43 105 43 thin fill=grey
text 138 32.9 "data link, physical" center size=5.8
poly 289 75 355 75 355 91 289 91 thin fill=pink
text 322 80.7 "TELNET server" center size=6.4
poly 365 75 435 75 435 91 365 91 thin fill=blue
text 400 80.7 "applications" center size=6.4
poly 289 51 355 51 355 67 289 67 thin fill=cream
text 322 56.6 "TCP/IP" center size=6.6
poly 289 27 355 27 355 43 289 43 thin fill=grey
text 322 32.9 "data link, physical" center size=5.8
poly 365 41 435 41 435 61 365 61 thin fill=green
text 400 53.1 "pseudoterminal" center size=6
text 400 44.5 "driver" center size=6
arrow 93 83 104 83 navy
arrow 138 75 138 68 navy
arrow 138 51 138 44 navy
arrow 322 43 322 50 navy
arrow 322 67 322 74 navy
arrow 356 79 374 62 navy
arrow 400 61 400 74 navy
text 34 52.4 "user" center size=6.6
arrow 36 63 48 74 navy
pline 138.0 27 138.0 7 322.0 7 red
arrow 322 7 322 26 red
text 230 9.4 "Internet: NVT characters" center size=6.6
:::

| Local login | Remote login |
|---|---|
| The keystrokes go from the terminal driver to the operating system and to the application program | The terminal driver gives the characters to the **TELNET client**, which transforms them into the NVT character set and sends them over TCP/IP |
| One computer | At the remote site the **TELNET server** changes them into characters that the remote computer understands. A **pseudoterminal driver** pretends that they come from a terminal |

**Network virtual terminal (NVT).** Each computer and its operating system accepts a special combination of characters as tokens; the end of file is Ctrl+Z in DOS and Ctrl+D in UNIX. TELNET solves the problem with a universal interface, the **NVT character set**. The client translates characters to the NVT form; the server translates them from the NVT form to the form of the remote computer.

- NVT uses two sets of 8-bit characters. **Data characters:** the highest bit is **0** (7-bit ASCII). **Control characters:** the highest bit is **1**.
- **Options:** client and server can negotiate options before or during the use: binary transmission, echo, line mode, terminal type.

# 5.7 Secure Shell (SSH)

**SSH** was originally designed to replace TELNET. Today it is used for several purposes. **SSH-1** is obsolete, because of security flaws; **SSH-2** is used. Port **22**.

:::fig Components of SSH
type: draw
size: 460 114
poly 120 90 340 90 340 108 120 108 thin fill=blue
text 230 96.5 "Applications: remote login, sftp, scp" center size=7
poly 130 68 330 68 330 86 130 86 thin fill=pink
text 230 74.5 "SSH-CONN: connection protocol" center size=7
poly 130 48 330 48 330 66 130 66 thin fill=cream
text 230 54.5 "SSH-AUTH: authentication protocol" center size=7
poly 130 28 330 28 330 46 130 46 thin fill=green
text 230 34.5 "SSH-TRANS: transport-layer protocol" center size=7
poly 120 7 340 7 340 23 120 23 thin fill=grey
text 230 12.5 "TCP" center size=7
text 122 54.4 "SSH" right bold size=7.6
pline 128.0 86 126.0 86 126.0 28 128.0 28 thin
:::

1. **SSH transport-layer protocol (SSH-TRANS):** TCP is not secure, so this protocol creates a secure channel on top of TCP. First a TCP connection is made, then security parameters are exchanged. Services: **privacy (confidentiality)**, **data integrity**, **server authentication**, **compression**.
2. **SSH authentication protocol (SSH-AUTH):** authenticates the **client** to the server. The request contains the user name, the server name, the method and the required data.
3. **SSH connection protocol (SSH-CONN):** multiplexing. The secure channel lets the client create several logical channels: for remote logging, file transfer and so on.

**Applications:**

- **Remote logging:** PuTTY, Tectia.
- **File transfer:** **sftp** (Secure File Transfer Program) and **scp** (Secure Copy).
- **Port forwarding (SSH tunnelling):** the secure channel of SSH is used for an application that is not secure, for example SMTP or FTP. Messages pass through an encrypted **tunnel**.

:::fig Port forwarding: SMTP through an SSH tunnel
type: draw
size: 460 95.4
poly 10 7 122 7 122 81 10 81 thin fill=white
poly 338 7 450 7 450 81 338 81 thin fill=white
text 66 83.4 "Client site" center bold size=7
text 394 83.4 "Server site" center bold size=7
poly 24 53.5 108 53.5 108 70.5 24 70.5 thin fill=blue
text 66 59.6 "SMTP client" center size=6.8
poly 24 17.5 108 17.5 108 34.5 24 34.5 thin fill=green
text 66 23.6 "SSH client" center size=6.8
poly 352 53.5 436 53.5 436 70.5 352 70.5 thin fill=blue
text 394 59.6 "SMTP server" center size=6.8
poly 352 17.5 436 17.5 436 34.5 352 34.5 thin fill=green
text 394 23.6 "SSH server" center size=6.8
arrow 66 53 66 35 navy
arrow 394 35 394 53 navy
poly 124 16 336 16 336 36 124 36 thick fill=cream
text 230 20.9 "encrypted tunnel (SSH over TCP)" center bold size=7
line 122 62 338 62 dash
text 230 65.4 "logical connection, not secure by itself" center size=6.6
:::

**SSH packet format:**

:::fig The SSH packet
type: draw
size: 460 65
poly 60 29.6 108 29.6 108 49.6 60 49.6 thin fill=cream
text 84 37.1 "Length" center size=7
poly 108 29.6 162 29.6 162 49.6 108 49.6 thin fill=grey
text 135 37.1 "Padding" center size=7
poly 162 29.6 204 29.6 204 49.6 162 49.6 thin fill=lav
text 183 37.1 "Type" center size=7
poly 204 29.6 344 29.6 344 49.6 204 49.6 thin fill=blue
text 274 37.1 "Data" center size=7
poly 344 29.6 392 29.6 392 49.6 344 49.6 thin fill=pink
text 368 37.1 "CRC" center size=7
text 84 53 "4 bytes" center size=6.4
text 135 53 "1 to 8 bytes" center size=6.4
text 183 53 "1 byte" center size=6.4
text 274 53 "variable" center size=6.4
text 368 53 "4 bytes" center size=6.4
pline 108.0 23.6 108.0 19.6 392.0 19.6 392.0 23.6 red
text 250 7 "encrypted for confidentiality" center size=6.4
:::

- **Length:** 4 bytes, length of the packet without padding. **Padding:** 1 to 8 bytes, makes attacks more difficult. **Type:** the type of the packet. **Data:** variable length. **CRC:** for error detection.

| Point | TELNET | SSH |
|---|---|---|
| Port | 23 | 22 |
| Data and password | Plaintext | Encrypted |
| Authentication | Only the password of the login | Server and client |
| File transfer, tunnelling | No | Yes |
| Use today | Diagnosis, old devices | Standard for remote login |

# 5.8 Domain Name System (DNS)

TCP/IP uses IP addresses to identify hosts, but people prefer **names**. The **Domain Name System** maps a name to an address. A single central computer would be a risk: if it failed, the whole Internet would collapse. So the information is **distributed** over many computers in the world.

**Steps of a file transfer with a name:** (1) the user passes the host name to the client program; (2) the client passes it to the **DNS client**; (3) the DNS client sends a **query** to a DNS server, whose address it knows; (4) the DNS server responds with the IP address; (5) the DNS client passes the address to the client program; (6) the program uses it.

## 5.8.1 Name space and domain name space

- **Flat name space:** a name is a sequence of characters without structure. It must be centrally controlled, so it cannot be used in a large system.
- **Hierarchical name space:** each name is made of several parts. The authority to assign names can be **decentralized**.

**Domain name space:** an **inverted tree** with the root at the top; at most 128 levels (0 to 127).

:::fig Domain name space: an inverted tree (red: one name)
type: draw
size: 460 153
line 230 139 90 107 navy
line 230 139 200 107 red
line 230 139 310 107 navy
line 230 139 400 107 navy
line 90 107 90 75 navy
line 200 107 200 75 red
line 400 107 400 75 navy
line 200 75 150 43 red
line 200 75 250 43 navy
line 150 43 150 15 red
poly 207 131 253 131 253 147 207 147 thin fill=pink
text 230 136.5 "root" center size=7
poly 67 99 113 99 113 115 67 115 thin fill=blue
text 90 104.5 "com" center size=7
poly 177 99 223 99 223 115 177 115 thin fill=pink
text 200 104.5 "edu" center size=7
poly 287 99 333 99 333 115 287 115 thin fill=blue
text 310 104.5 "org" center size=7
poly 377 99 423 99 423 115 377 115 thin fill=blue
text 400 104.5 "in" center size=7
poly 177 67 223 67 223 83 177 83 thin fill=pink
text 200 72.5 "college" center size=7
poly 67 67 113 67 113 83 67 83 thin fill=blue
text 90 72.5 "site" center size=7
poly 377 67 423 67 423 83 377 83 thin fill=blue
text 400 72.5 "ac" center size=7
poly 127 35 173 35 173 51 127 51 thin fill=pink
text 150 40.5 "cse" center size=7
poly 227 35 273 35 273 51 227 51 thin fill=blue
text 250 40.5 "mech" center size=7
poly 127 7 173 7 173 23 127 23 thin fill=pink
text 150 12.5 "lab" center size=7
text 262 9.4 "domain name: lab.cse.college.edu." left bold size=7
:::

- **Label:** each node has a label of at most 63 characters. The root label is an empty string. The children of a node have different labels.
- **Domain name:** the sequence of labels, separated by dots, read from the **node up to the root**.
- **Fully qualified domain name (FQDN):** ends with a dot (the null string of the root): *lab.cse.college.edu.* **Partially qualified domain name (PQDN):** does not reach the root; the resolver adds the **suffix**.
- **Domain:** a subtree of the domain name space.

**Distribution of the name space:**

- **Hierarchy of name servers**, like the hierarchy of names.
- **Zone:** what a server is responsible for. If a server does not divide its domain, the zone and the domain are the same. It keeps a **zone file**.
- **Root server:** its zone is the whole tree. It delegates its authority to other servers and keeps references to them.
- **Primary server:** stores the zone file, and can create, maintain and update it. **Secondary server:** transfers the complete information of a zone from another server (**zone transfer**) and cannot change it. Both are authoritative; the secondary is for redundancy.

## 5.8.2 DNS in the Internet

| Section | Use | Examples |
|---|---|---|
| **Generic domains** | Registered hosts by their generic behaviour | com, edu, gov, int, mil, net, org, biz, info |
| **Country domains** | Two-character country abbreviations | in, us, uk, jp |
| **Inverse domain** (today rarely used) | Maps an address to a name | in-addr.arpa |

## 5.8.3 Resolution

Mapping a name to an address is called **name-address resolution**. A host that needs it calls a DNS client, the **resolver**.

:::fig Recursive and iterative resolution (blue: query, red: response)
type: draw
size: 460 132.4
text 110 120.4 "(a) recursive" center bold size=7.2
poly 14 7 78 7 78 23 14 23 thin fill=green
text 46 12.6 "host" center size=6.6
poly 14 49 78 49 78 65 14 65 thin fill=cream
text 46 54.6 "local server" center size=6.6
poly 14 95 78 95 78 111 14 111 thin fill=blue
text 46 100.6 "root server" center size=6.6
poly 142 95 206 95 206 111 142 111 thin fill=blue
text 174 100.6 "edu server" center size=6.6
poly 142 49 206 49 206 65 142 65 thin fill=blue
text 174 54.6 "college server" center size=6.6
arrow 41 24 41 48 navy
text 36 31.4 "1" right bold size=6.8
arrow 41 66 41 94 navy
text 36 75.4 "2" right bold size=6.8
arrow 79 107 141 107 navy
text 110 109.4 "3" center bold size=6.8
arrow 169 94 169 66 navy
text 164 75.4 "4" right bold size=6.8
arrow 179 66 179 94 red
text 184 75.4 "5" left bold size=6.8
arrow 141 99 79 99 red
text 110 85.4 "6" center bold size=6.8
arrow 51 94 51 66 red
text 56 75.4 "7" left bold size=6.8
arrow 51 48 51 24 red
text 56 31.4 "8" left bold size=6.8
text 346 120.4 "(b) iterative" center bold size=7.2
poly 250 7 314 7 314 23 250 23 thin fill=green
text 282 12.6 "host" center size=6.6
poly 250 49 314 49 314 65 250 65 thin fill=cream
text 282 54.6 "local server" center size=6.6
poly 250 95 314 95 314 111 250 111 thin fill=blue
text 282 100.6 "root server" center size=6.6
poly 378 95 442 95 442 111 378 111 thin fill=blue
text 410 100.6 "edu server" center size=6.6
poly 378 49 442 49 442 65 378 65 thin fill=blue
text 410 54.6 "college server" center size=6.6
arrow 277 24 277 48 navy
text 272 31.4 "1" right bold size=6.8
arrow 277 66 277 94 navy
text 272 75.4 "2" right bold size=6.8
arrow 287 94 287 66 red
text 292 75.4 "3" left bold size=6.8
arrow 315 68 377 106 navy
text 338 90.4 "4" center bold size=6.8
arrow 377 100 315 62 red
text 358 73.4 "5" center bold size=6.8
arrow 315 61 377 61 navy
text 346 63.4 "6" center bold size=6.8
arrow 377 53 315 53 red
text 346 39.4 "7" center bold size=6.8
arrow 287 48 287 24 red
text 292 31.4 "8" left bold size=6.8
:::

- **Recursive resolution:** the resolver expects the **final answer**. Each server that does not know it sends the query to another server and waits for the response.
- **Iterative resolution:** a server that does not know the answer returns the **IP address of the next server**. The same local server asks the servers one after another.

**Caching:** when a server asks for a mapping from another server and receives it, it stores it in its cache memory before sending it to the client. The answer to the next client is then marked as **unauthoritative**. Outdated entries are avoided with a **time-to-live (TTL)** and by purging.

## 5.8.4 Resource records and DNS messages

A zone file is a collection of **resource records**: a 5-tuple (**domain name, type, class, TTL, value**).

| Type | Meaning of the value |
|---|---|
| **A** | 32-bit IPv4 address |
| **AAAA** | IPv6 address |
| **NS** | The authoritative servers of a zone |
| **CNAME** | An alias for the official name of a host |
| **SOA** | The beginning of a zone |
| **MX** | Redirects mail to a mail server |

DNS has two types of messages with the same format: **query** and **response**.

:::fig Format of a DNS message (32 bits per row)
type: draw
size: 460 127
poly 112 105 246.4 105 246.4 121 112 121 thin fill=cream
text 179.2 110.6 "identification" center size=6.8
poly 246.4 105 380.8 105 380.8 121 246.4 121 thin fill=pink
text 313.6 110.6 "flags" center size=6.8
poly 112 89 246.4 89 246.4 105 112 105 thin fill=cream
text 179.2 94.6 "number of question records" center size=6.8
poly 246.4 89 380.8 89 380.8 105 246.4 105 thin fill=cream
text 313.6 94.6 "number of answer records" center size=6.8
poly 112 73 246.4 73 246.4 89 112 89 thin fill=cream
text 179.2 78.6 "number of authoritative records" center size=6.8
poly 246.4 73 380.8 73 380.8 89 246.4 89 thin fill=cream
text 313.6 78.6 "number of additional records" center size=6.8
poly 112 55 380.8 55 380.8 71 112 71 thin fill=blue
text 246.4 60.6 "question section" center size=6.8
poly 112 39 380.8 39 380.8 55 112 55 thin fill=green
text 246.4 44.6 "answer section" center size=6.8
poly 112 23 380.8 23 380.8 39 112 39 thin fill=green
text 246.4 28.6 "authoritative section" center size=6.8
poly 112 7 380.8 7 380.8 23 112 23 thin fill=green
text 246.4 12.6 "additional section" center size=6.8
text 104 91.9 "header, 12 bytes" right bold size=7
text 390 26.4 "only in" left size=6.8
text 390 17.4 "responses" left size=6.8
text 390 58.4 "query and" left size=6.8
text 390 49.4 "response" left size=6.8
:::

- **Identification:** the client uses it to match the response with the query. **Flags:** query or response, errors, recursion.
- **Question section:** one or more question records. **Answer, authoritative and additional sections:** resource records; only in responses.

**Encapsulation:** DNS can use **UDP or TCP**, both with port **53**. UDP is used when the response is less than 512 bytes, because most UDP packets have this limit; otherwise TCP.

- **Registrars:** commercial entities accredited by ICANN add new domains.
- **Dynamic DNS (DDNS):** the DNS master file is updated automatically when a host joins or changes its address (with DHCP).
- **Security of DNS:** attacks: read the responses, change them, or flood the server. **DNSSEC** provides authentication of the origin and integrity of the messages with digital signatures, but not confidentiality.

### Program 4: RSA

**Question.** Write a program for a simple RSA algorithm to encrypt and decrypt the data.

RSA is a public-key method, as used in SSH and HTTPS: n = p × q; the public key is (e, n) and the private key (d, n), where e × d = 1 mod (p − 1)(q − 1). Encryption: C = P^{e} mod n. Decryption: P = C^{d} mod n.

```
import java.math.BigInteger;
class Rsa {
    public static void main(String[] args) {
        BigInteger p = new BigInteger(args[0]), q = new BigInteger(args[1]);
        BigInteger e = new BigInteger(args[2]), one = BigInteger.ONE;
        BigInteger n = p.multiply(q);
        BigInteger phi = p.subtract(one).multiply(q.subtract(one));
        if (!e.gcd(phi).equals(one)) {
            System.out.println("e and phi must have no common factor");
            return;
        }
        BigInteger d = e.modInverse(phi);
        System.out.println("n = " + n + ", phi = " + phi + ", d = " + d);
        StringBuilder back = new StringBuilder();
        for (char c : args[3].toCharArray()) {
            BigInteger m = BigInteger.valueOf(c);
            BigInteger cipher = m.modPow(e, n);             // encrypt with (e, n)
            BigInteger plain = cipher.modPow(d, n);         // decrypt with (d, n)
            System.out.println(c + " = " + m + " -> " + cipher + " -> " + plain);
            back.append((char) plain.intValue());
        }
        System.out.println("Decrypted text: " + back);
    }
}
```

**Output:**

```
n = 3233, phi = 3120, d = 2753
V = 86 -> 1906 -> 86
T = 84 -> 2159 -> 84
U = 85 -> 2310 -> 85
Decrypted text: VTU
```

Run with `java Rsa 61 53 17 VTU`. In practice p and q have hundreds of digits.

| Protocol | Transport, port | Use |
|---|---|---|
| **HTTP, HTTPS** | TCP 80, 443 | Web |
| **FTP** | TCP 21 (control), 20 (data) | File transfer |
| **SMTP** | TCP 25 | Sending e-mail |
| **POP3, IMAP4** | TCP 110, 143 | Reading e-mail |
| **TELNET, SSH** | TCP 23, 22 | Remote login |
| **DNS** | UDP and TCP 53 | Names and addresses |

:::note Common mistakes in this module
- Saying that FTP uses one connection. It uses two: control (21) and data (20).
- Writing that SMTP is used to read e-mail. SMTP pushes; POP3 and IMAP4 pull.
- Mixing static, dynamic and active documents: dynamic documents are created at the server, active ones run at the client.
- Forgetting that a TCP server uses a second socket for each connection.
- Saying that HTTP keeps the state of the user. HTTP is stateless; cookies keep the state.
- Mixing recursive and iterative resolution: in the iterative one the same server asks all the others.
- Reading a domain name from the root. It is read from the node up to the root.
- Saying that TELNET encrypts the password. It sends plaintext; SSH encrypts.
:::

# 5.9 Practice (with answers)

:::panel
1. **Which paradigm does BitTorrent use?** Peer-to-peer.
2. **Why must the server be started first?** It must wait for the requests; otherwise the connection of the client is refused.
3. **What does the status code 404 mean?** Not found: the object does not exist on the server.
4. **How many TCP connections does FTP open to transfer 3 files?** One control connection and three data connections.
5. **Which command of FTP stores a file on the server?** STOR.
6. **Which protocol brings non-ASCII data into e-mail?** MIME.
7. **What is the highest bit of an NVT control character?** 1.
8. **Which port does SSH use?** 22.
9. **What is the type of the record that gives an IPv4 address?** A.
10. **When does DNS use TCP?** When the response is more than 512 bytes, and for zone transfers.
:::

# Quick Revision

:::panel
- Paradigms: client-server (server always runs), peer-to-peer (shared, scalable), mixed.
- Socket = IP address + port; API: socket interface, TLI, STREAM. UDP server: one socket; TCP: listen socket and data sockets.
- HTTP: TCP 80, stateless; request and response; persistent and nonpersistent; cookies; proxy.
- URL = protocol://host:port/path. Documents: static, dynamic, active.
- FTP: control 21 (whole session), data 20 (each file); commands USER, PASS, LIST, RETR, STOR, QUIT.
- E-mail: UA, MTA (SMTP, push), MAA (POP3, IMAP4, pull), MIME for non-ASCII data.
- TELNET: remote login, NVT, plaintext, port 23. SSH: transport, authentication, connection; port 22; port forwarding.
- DNS: inverted tree, FQDN and PQDN, zones, root, primary and secondary servers; recursive and iterative; caching; port 53.
:::

# 5.10 Important Exam Questions

:::panel
1. Explain the client-server and the peer-to-peer paradigm. Compare them.
2. Explain the socket interface. What is a socket address?
3. Explain iterative communication using UDP and using TCP, with flow diagrams.
4. Explain the architecture of the WWW: client, server, URL and the types of web documents.
5. Explain the HTTP request and response messages with their formats.
6. Explain nonpersistent and persistent connections. Solve the numerical problem.
7. Explain cookies and web caching (proxy server).
8. Explain FTP with its two connections. List the commands and responses.
9. Explain the architecture of e-mail: UA, MTA and MAA.
10. Explain SMTP with its mail transfer phases.
11. Compare POP3 and IMAP4. Explain MIME.
12. Explain TELNET: local and remote login, and NVT.
13. Explain the components and the applications of SSH. What is port forwarding?
14. Explain the domain name space and the distribution of names in DNS.
15. Explain recursive and iterative resolution in DNS. What is caching?
16. Explain the DNS message format and the types of resource records.
17. Write programs for file transfer with TCP sockets and for RSA.
:::

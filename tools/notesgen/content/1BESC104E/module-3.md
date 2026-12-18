---
code: 1BESC104E
subject: Essentials of Information Technology
scheme: VTU 2025 Scheme
module: 3
title: Networking, the Internet, Cybersecurity and IT Ethics
syllabus: Networking and the Internet: network fundamentals, the Internet, the World Wide Web, Internet protocols, security. Cybersecurity: overview (what is cybersecurity?), brief history of cybersecurity events, the basic information security model, cyber hygiene, teams in cybersecurity. Ethical issues in information technology: overview, ownership rules, ethics and online content. (Text: Brookshear and Brylow, Computer Science: An Overview: Chapter 4; Roy, Daniel and Agrawal, Fundamentals of Information Technology: Chapters 16 and 17)
---

# 3.1 Network Fundamentals

A **computer network** is a collection of computers and devices **linked together so that they can share information and resources** (files, printers, internet connections, processing power).

## 3.1.1 Network classifications

**By coverage area:**

| Type | Coverage | Examples |
|---|---|---|
| **PAN** (personal area network) | A few metres, around one person | Bluetooth headset and phone, smartwatch |
| **LAN** (local area network) | A building or campus | College computer lab, office network, home Wi-Fi |
| **MAN** (metropolitan area network) | A city | Cable TV and city-wide networks |
| **WAN** (wide area network) | Countries and continents | Bank networks, the Internet |

**By ownership:** a network whose internal operation follows **public (open) standards** is **open** (the Internet's protocols are open: anyone can build compatible equipment); a network based on a company's own design is **closed or proprietary**.

**By topology** (the pattern of connections):

- **Bus topology:** all machines connected to a common communication line (the bus); popular in early Ethernet LANs.
- **Star topology:** each machine connected to a **central device** (a switch, hub or wireless **access point**); the most common today (wired Ethernet with a switch, and Wi-Fi).
- Others: **ring** (each machine connected to two neighbours) and **mesh** (multiple redundant paths, as in WANs).

**Transmission media:**

| Medium | Description | Typical use |
|---|---|---|
| Twisted-pair cable | Pairs of insulated copper wires twisted to reduce interference | Telephone lines, Ethernet LAN cables (Cat 5e, Cat 6) |
| Coaxial cable | Central copper conductor with shielding | Cable TV, older networks |
| Optical fibre | Light pulses in glass fibres; very high bandwidth, no electrical interference | Internet backbones, FTTH broadband, undersea cables |
| Wireless (radio, microwave, satellite) | Electromagnetic waves through the air | Wi-Fi, Bluetooth, mobile networks, satellite links |

## 3.1.2 Protocols

A **protocol** is a **set of rules that govern the communication** between devices (message format, timing, error handling).

- **CSMA/CD (carrier sense, multiple access with collision detection):** used in bus Ethernet. A machine listens to the line and transmits only when it is quiet; if two transmit at once (a collision), both stop and wait a random time before trying again.
- **CSMA/CA (collision avoidance):** used in Wi-Fi, where collisions cannot easily be detected (a machine cannot hear while transmitting, and the **hidden terminal problem**). Machines wait a short period after the channel becomes free, and sometimes reserve the channel first.

## 3.1.3 Combining networks

- **Repeater:** passes signals between two buses, amplifying them (extends a network).
- **Bridge:** connects two buses but forwards a message only if its destination is on the other side (reduces traffic).
- **Switch:** a bridge with many connections; forwards each message only to the port of its destination. Bus, star and switches build larger LANs.
- **Router:** connects **different networks** (possibly using different technologies) into an **internet** (a network of networks), forwarding messages between them according to a **forwarding table**. The point at which a network links to the internet is often a **gateway**.

| Device | Function |
|---|---|
| Hub | Repeats incoming data to all ports (old, simple) |
| Switch | Forwards data only to the port of the destination device within a LAN |
| Router | Connects different networks and forwards packets between them using IP addresses |
| Modem | Converts digital data to signals suitable for the telephone, cable or fibre line and back |
| Wireless access point | Connects wireless devices to a wired network |
| Network interface card (NIC) | Connects a computer to the network; has a unique MAC address |

## 3.1.4 Methods of process communication and distributed systems

- **Client/server model:** one process (the **server**) provides a service to many others (**clients**) that request it: web servers, mail servers, print and file servers. Servers must be available all the time.
- **Peer-to-peer (P2P) model:** processes provide services to and receive services from each other as equals, often temporarily (file sharing, some messaging and video-calling systems).
- **Distributed systems:** software that runs as units on several computers across a network: **cluster computing** (many independent machines working closely together for high performance or availability), **grid computing** (loosely coupled machines over a wide area, sharing computing power), and **cloud computing** (huge pools of shared computers on the Internet, rented as services: Amazon Web Services, Microsoft Azure, Google Cloud).

# 3.2 The Internet

The **Internet** is the **global internet**: a worldwide network of networks that uses the **TCP/IP** protocol suite. It grew from **ARPANET**, a research project of the US Department of Defense in the 1960s, designed to keep communication working even if parts of the network failed; it became public and commercial in the late 1980s and 1990s.

## 3.2.1 Internet architecture

The Internet is a hierarchy of networks operated by **Internet service providers (ISPs)**:

- **Tier-1 ISPs:** very high-speed, high-capacity international WANs forming the **backbone**.
- **Tier-2 ISPs:** regional networks connected to tier-1 ISPs.
- **Access ISPs:** provide Internet access to individual users and organisations (home broadband, mobile data: for example Airtel, Jio, BSNL, ACT).
- **End systems (hosts):** the devices that users connect: computers, phones, servers, smart devices (the **Internet of Things**).

Users connect through **telephone lines (DSL)**, **cable**, **optical fibre (FTTH)**, **mobile networks (4G, 5G)** and **Wi-Fi hotspots**.

## 3.2.2 Internet addressing

- **IP address:** every machine on the Internet has a unique numeric address. **IPv4** addresses are **32 bits**, written in **dotted decimal notation** as four bytes (for example 192.168.1.10). Because IPv4 provides only 2^{32} ≈ 4.3 billion addresses, the Internet is moving to **IPv6** with **128-bit** addresses (2^{128} ≈ 3.4 × 10^{38}).
- **Domain names:** human-friendly mnemonic addresses such as **braintube.site** or **vtu.ac.in**. A **domain** is a region of the Internet operated by one authority. **Top-level domains (TLDs)** include .com, .org, .edu, .net, .gov and country codes such as **.in**. Names are registered through **registrars** under ICANN.
- **Domain name system (DNS):** a worldwide directory of **name servers** that translates domain names into IP addresses (**DNS lookup**), like a telephone directory.

:::note Example 1 (IP addresses)
(a) Write 192.168.1.10 in binary. (b) How many addresses do IPv4 and IPv6 provide?
(a) 192 = 11000000, 168 = 10101000, 1 = 00000001, 10 = 00001010 → **11000000.10101000.00000001.00001010**.
(b) IPv4: 2^{32} = **4 294 967 296**; IPv6: 2^{128} ≈ **3.4 × 10^{38}** addresses.
:::

:::note Example 2 (a DNS lookup)
What happens when a user types www.vtu.ac.in into a browser?
The browser asks the computer's **DNS resolver** (usually provided by the ISP) for the IP address. If it is not cached, the resolver asks a **root name server**, which refers it to the **.in** top-level-domain server, which refers it to the name server for **ac.in**, then to the one for **vtu.ac.in**, which returns the IP address. The browser then connects to that IP address using HTTPS. The answer is **cached** so that later visits are faster.
:::

## 3.2.3 Internet applications

- **Electronic mail:** mail servers send messages using **SMTP**; users read mail with **POP3** (download) or **IMAP** (keep on the server); attachments are encoded with **MIME**.
- **Voice over IP (VoIP):** telephone calls carried over the Internet (WhatsApp calls, Skype).
- **Internet radio and streaming media:** audio and video delivered in real time, using **content delivery networks (CDNs)** with servers close to users (YouTube, Netflix).
- **File transfer (FTP), remote login (SSH)**, messaging, online banking, e-commerce, social media and cloud services.

# 3.3 The World Wide Web

The **World Wide Web (WWW)** was proposed by **Tim Berners-Lee** at **CERN** in 1989 to 1990. It is a system of linked documents (**hypertext** and **hypermedia**: text, images, audio, video) accessed over the Internet. **The Web is not the Internet**: it is one service that runs on the Internet.

- **Web page:** a hypertext document; a collection of related pages is a **website**.
- **Browser:** a client program (Chrome, Firefox, Edge, Safari) that requests pages from **web servers** and displays them.
- **HTTP (Hypertext Transfer Protocol):** the protocol used between browsers and servers; **HTTPS** is its secure, encrypted version.
- **URL (uniform resource locator):** the address of a document on the Web, consisting of the **protocol**, the **domain name of the server**, the **path** to the document and the document name: for example **https://braintube.site/subjects/1besc104e/** (protocol https, server braintube.site, path /subjects/1besc104e/).
- **HTML (Hypertext Markup Language):** the language in which web pages are written, using **tags** (Module 5). **XML** is a standard for defining markup languages for data.
- **Client-side versus server-side activities:** programs that run in the browser (**JavaScript**) are client-side; programs that run on the server to build pages (PHP, Python, Java servlets, ASP) are server-side.

# 3.4 Internet Protocols

## 3.4.1 The layered approach

Sending a message across the Internet is organised in **layers**, each with its own responsibility, like the postal system (letter writer → post office → transport company → delivery). The Internet software has **four layers**:

:::fig The four layers of the Internet software (TCP/IP model)
type: layers
labelw: 110
Application layer | uses the network for a task: HTTP (web), SMTP (mail), FTP, DNS, VoIP | blue
Transport layer | divides messages into segments (packets) and ensures delivery: TCP, UDP | cream
Network layer | routes each packet across the internet using IP addresses (routers) | green
Link layer | transfers packets across each individual network (Ethernet, Wi-Fi) | pink
:::

At the source, the message moves **down** the layers: the transport layer divides it into **packets** and numbers them; the network layer adds the destination IP address and decides the next hop; the link layer transmits it. At each **router**, packets are passed up to the network layer and forwarded towards their destination; at the destination they move **up** the layers and the transport layer **reassembles** them. Each packet carries a **hop count (time to live)**, reduced at each router, so lost packets do not circulate for ever. The **port number** identifies which application at the destination should receive the message (for example port 80 for HTTP, 443 for HTTPS).

**The OSI reference model:** the International Organization for Standardization (ISO) defined a seven-layer **Open System Interconnection (OSI)** model, often used to describe networks. The Internet's four layers correspond to it as follows:

| OSI layer | Function | TCP/IP layer |
|---|---|---|
| 7. Application | Network services to user applications | Application |
| 6. Presentation | Data format, encryption, compression | Application |
| 5. Session | Establishing and managing sessions | Application |
| 4. Transport | End-to-end delivery, segmentation, reliability | Transport |
| 3. Network | Logical addressing and routing | Network (Internet) |
| 2. Data link | Framing, physical (MAC) addressing, error detection | Link |
| 1. Physical | Transmission of raw bits over the medium | Link |

## 3.4.2 The TCP/IP protocol suite

| TCP (Transmission Control Protocol) | UDP (User Datagram Protocol) |
|---|---|
| **Connection-oriented**: establishes a connection (handshake) before sending | **Connectionless**: just sends |
| **Reliable**: acknowledgements, retransmission of lost packets, correct ordering | **Unreliable**: no acknowledgements or retransmission |
| Flow and congestion control | No such control; less overhead |
| Slower but accurate | Faster, simpler |
| Used for web pages, email, file transfer | Used for live video, VoIP, online games, DNS |

**IP (Internet Protocol)** works at the network layer: it provides the addressing and **routing** of packets (each packet may take a different route). The whole collection is called the **TCP/IP protocol suite**.

# 3.5 Security on the Internet

## 3.5.1 Forms of attack

- **Malware (malicious software):**
  - **Virus:** attaches itself to an existing program (host) and runs when the host runs, spreading to other programs and corrupting data.
  - **Worm:** an autonomous program that **copies itself across a network** without a host, consuming resources.
  - **Trojan horse:** disguised as a useful program (a game, a free utility) but performs harmful actions once installed.
  - **Spyware (sniffing software):** collects information about the user's activities (passwords, browsing) and sends it to others. **Adware** shows unwanted ads; **ransomware** encrypts the user's files and demands a payment.
- **Phishing:** obtaining passwords, card numbers and other information by **deception**, typically with fake emails, SMS or websites that look like a bank or a service.
- **Denial of service (DoS):** overloading a server with requests so that it cannot serve genuine users; a **distributed DoS (DDoS)** uses thousands of compromised computers (a **botnet**).
- **Spam:** unwanted bulk email, often carrying phishing links or malware.

## 3.5.2 Protection and cures

- **Firewall:** software or hardware at a network's gateway (or on a computer) that **filters traffic**, blocking messages from unwanted sources or to forbidden destinations. **Spam filters** and **proxy servers** (intermediaries that hide the internal network) are related tools.
- **Antivirus software:** detects and removes known malware (needs regular updates); network **auditing software** detects unusual activity.
- **Encryption:** **HTTPS** (HTTP over **SSL/TLS**) encrypts web traffic. **Public-key encryption** uses two keys: a **public key** (known to everyone, used to encrypt) and a **private key** (known only to the receiver, used to decrypt). **Certificates** issued by **certificate authorities** confirm who owns a public key, and **digital signatures** prove who sent a message and that it was not altered.
- **Legal approaches:** laws against computer fraud and abuse, protection of privacy and data (in India, the **Information Technology Act, 2000** and the **Digital Personal Data Protection Act, 2023**).

# 3.6 Cybersecurity

## 3.6.1 What is cybersecurity?

**Cybersecurity** is the **practice of protecting computers, networks, programs and data from digital attacks, unauthorised access, damage or theft**. It covers technologies, processes and people: secure systems, monitoring, incident response, and user awareness. As banking, health, government, power grids and daily life move online, cybersecurity has become essential for individuals, companies and nations.

## 3.6.2 Brief history of cybersecurity events

| Year | Event | Lesson |
|---|---|---|
| 1971 | **Creeper**, the first self-replicating program on ARPANET, and **Reaper**, the first program written to remove it | Self-replicating code is possible; the first "antivirus" |
| 1988 | **Morris worm** infected about 10% of the computers then on the Internet | Led to the first computer emergency response team (CERT) |
| 2000 | **ILOVEYOU** email worm infected millions of computers worldwide | Social engineering through email attachments |
| 2010 | **Stuxnet** worm damaged industrial centrifuges | Cyber attacks can damage physical infrastructure |
| 2013 to 2014 | Massive **data breaches** (retail and web companies, billions of accounts) | Need to protect stored personal data |
| 2017 | **WannaCry ransomware** encrypted computers in over 150 countries, including hospitals | Importance of software updates (patches) and backups |
| 2020 | **SolarWinds** supply-chain attack through a software update | Trust in software suppliers can be exploited |
| 2021 | Ransomware attack shut down a major US fuel pipeline | Critical infrastructure is a target |

In India, **CERT-In** (Indian Computer Emergency Response Team) is the national agency for responding to cyber incidents, and cyber crimes can be reported on the national portal **cybercrime.gov.in** (helpline 1930).

## 3.6.3 The basic information security model: the CIA triad

The foundation of information security is the **CIA triad**:

:::fig The CIA triad of information security
type: cards
cols: 3
Confidentiality | only authorised people can read the information; protected by passwords, encryption, access control | blue
Integrity | information is accurate and not altered without authorisation; protected by hashes, digital signatures, version control | cream
Availability | information and systems are accessible to authorised users when needed; protected by backups, redundancy, DoS protection | green
:::

The model is often extended with **authentication** (verifying the identity of users: something you know, have or are), **authorisation** (deciding what an authenticated user may do) and **non-repudiation** (a sender cannot deny having sent a message, through digital signatures and logs).

## 3.6.4 Cyber hygiene

**Cyber hygiene** is the set of **routine practices that users and organisations follow to keep their systems and data healthy and secure**, like personal hygiene for health:

1. Use **strong, unique passwords** (long passphrases, a mix of character types) and a **password manager**; never reuse passwords.
2. Enable **multi-factor authentication (MFA)** (OTP, authenticator app, fingerprint).
3. Keep the operating system, apps and antivirus **updated (patched)**.
4. **Back up** important data regularly (the 3-2-1 rule: three copies, two media, one off-site).
5. Be alert to **phishing**: check links and senders; never share OTPs or passwords; do not open unexpected attachments.
6. Use **secure networks**: avoid sensitive work on public Wi-Fi without a VPN; secure the home router (change default passwords).
7. Install apps only from trusted sources; review app permissions; lock devices with PINs or biometrics.
8. Follow the **principle of least privilege** in organisations; remove unused accounts and software.

:::note Example 3 (why long passwords matter)
An attacker can try 10^{10} passwords per second. Compare the time to try every password for (a) 8 lowercase letters (b) 8 characters from all 94 printable keyboard characters (c) 12 characters from all 94.
(a) 26^{8} = 2.09 × 10^{11} combinations → about **21 seconds**.
(b) 94^{8} = 6.10 × 10^{15} → 6.1 × 10^{5} s ≈ **7 days**.
(c) 94^{12} = 4.76 × 10^{23} → 4.76 × 10^{13} s ≈ **1.5 million years**. Length helps far more than complexity alone.
:::

## 3.6.5 Teams in cybersecurity

Organisations organise their security work into teams with different roles:

| Team | Role |
|---|---|
| **Red team** | **Attackers (offence)**: ethical hackers who simulate real attacks (penetration testing, social engineering) to find weaknesses before criminals do |
| **Blue team** | **Defenders**: monitor systems, detect and respond to attacks, harden systems, manage firewalls and patches; often work in a **security operations centre (SOC)** |
| **Purple team** | Combines red and blue: shares the findings of attacks to improve defences continuously |
| **White team** | Organises and referees exercises, sets rules and judges results |
| **Incident response team (CSIRT)** | Handles security incidents: containment, investigation (forensics), recovery and reporting |

# 3.7 Ethical Issues in Information Technology

## 3.7.1 Overview

**Ethics** is the study of **what is right and wrong** in human conduct. Information technology raises new ethical questions because it makes copying, sharing, tracking and publishing information **easy, fast, cheap and global**. Something can be **legal but unethical** (for example reading a colleague's unlocked email) or vary between countries. IT professionals follow **codes of ethics** (ACM and IEEE codes): contribute to society, avoid harm, be honest, respect privacy and intellectual property, and maintain professional competence.

## 3.7.2 Ownership rules: intellectual property

**Intellectual property (IP)** refers to creations of the mind (inventions, software, books, music, designs, brand names) protected by law:

- **Copyright:** protects the **expression** of original works (software code, books, music, films, websites) for a long period; the owner controls copying, distribution and adaptation. In India the **Copyright Act, 1957** applies.
- **Patents:** protect **inventions** (new, non-obvious, useful processes or devices) for about 20 years in exchange for public disclosure.
- **Trademarks:** protect **brand names, logos and slogans** that identify a company's goods or services.
- **Trade secrets:** confidential business information (formulas, algorithms) protected by keeping it secret.

**Software licences** define how software may be used:

| Type | Meaning |
|---|---|
| Proprietary (commercial) | Purchased licence to use; source code closed; copying forbidden (Microsoft Office) |
| Open source | Source code available to study, modify and share under licences such as GPL or MIT (Linux, Firefox) |
| Freeware | Free to use but not to modify; source usually closed |
| Shareware | Free trial; payment expected for continued use or full features |
| Public domain | No copyright; anyone may use it freely |
| Creative Commons | Flexible licences for content (attribution, non-commercial, share-alike) |

**Fair use (fair dealing)** allows limited use of copyrighted material without permission for purposes such as criticism, teaching, research and news reporting. **Software piracy** (copying or distributing software without a licence) and **plagiarism** (presenting others' work as one's own) are unethical and often illegal.

## 3.7.3 Ethics and online content

- **Privacy:** websites, apps and devices collect huge amounts of personal data (location, contacts, browsing). Ethical practice requires consent, minimal collection, security and transparency.
- **Misinformation and fake news:** false content spreads quickly on social media; users should **verify before sharing**. **Deepfakes** (AI-generated fake videos and voices) make this harder.
- **Hate speech, cyberbullying and harassment:** harmful content that platforms must moderate and users must not create or spread.
- **Content moderation and free speech:** platforms must balance freedom of expression with removing illegal or harmful content.
- **Digital footprint:** what we post stays online and can affect reputations and careers.
- **Plagiarism and AI-generated content:** students and professionals must acknowledge sources and the use of AI tools honestly.
- **Digital divide:** unequal access to technology and the Internet raises questions of fairness.

## 3.7.4 Practice problems (with answers)

:::panel
1. Write 10.0.0.1 in binary. Answer: 00001010.00000000.00000000.00000001.
2. Which transport protocol suits a live video call, and why? Answer: UDP; speed matters more than retransmitting lost packets.
3. Identify the parts of https://vtu.ac.in/en/notifications/. Answer: protocol https, server vtu.ac.in, path /en/notifications/.
4. A ransomware attack makes hospital records unreadable. Which part of the CIA triad is directly affected? Answer: availability (and possibly confidentiality and integrity).
5. Which team performs penetration testing? Answer: the red team.
:::

# Quick Revision

:::panel
- Networks: PAN, LAN, MAN, WAN; open vs proprietary; bus, star (most common), ring, mesh. Protocols: CSMA/CD (Ethernet), CSMA/CA (Wi-Fi).
- Combining networks: repeater, bridge, switch, router (connects networks into an internet). Client/server vs P2P; cluster, grid, cloud computing.
- Internet: ARPANET origins; tier-1, tier-2 and access ISPs; IPv4 (32 bits, dotted decimal) and IPv6 (128 bits); domain names, TLDs, DNS name servers.
- Applications: email (SMTP, POP3, IMAP), VoIP, streaming (CDNs), FTP, SSH.
- WWW (Berners-Lee, CERN): hypertext, browsers, web servers, HTTP/HTTPS, URL (protocol + server + path), HTML; client-side vs server-side.
- Internet layers: application, transport (TCP reliable/connection-oriented, UDP fast/connectionless), network (IP routing, hop count), link. Packets, ports.
- Attacks: virus, worm, Trojan horse, spyware, ransomware, phishing, DoS/DDoS, spam. Defences: firewall, antivirus, encryption (HTTPS, public/private keys, certificates, digital signatures), laws.
- Cybersecurity: protecting systems and data; history (Morris worm, ILOVEYOU, Stuxnet, WannaCry, SolarWinds); CERT-In.
- CIA triad: confidentiality, integrity, availability (+ authentication, non-repudiation).
- Cyber hygiene: strong unique passwords, MFA, updates, backups, phishing awareness, secure Wi-Fi, least privilege.
- Teams: red (attack), blue (defend, SOC), purple (combine), white (referee), incident response.
- Ethics: right and wrong in IT; IP: copyright, patents, trademarks, trade secrets; licences (proprietary, open source, freeware, shareware, public domain, Creative Commons); fair use; piracy; privacy, misinformation, deepfakes, cyberbullying, digital footprint.
:::

# 3.8 Important Exam Questions

:::panel
1. Classify networks by coverage, ownership and topology. Explain CSMA/CD and CSMA/CA.
2. Explain repeaters, bridges, switches and routers. Compare client/server and peer-to-peer models.
3. Explain the architecture of the Internet, IP addressing, domain names and DNS.
4. Explain the World Wide Web: browsers, servers, HTTP, URLs and HTML.
5. Explain the layered approach of Internet software. Compare TCP and UDP.
6. Explain the forms of attack on computers and networks and the methods of protection.
7. What is cybersecurity? Give a brief history of major cybersecurity events.
8. Explain the CIA triad (basic information security model).
9. What is cyber hygiene? List good cyber hygiene practices.
10. Explain the different teams in cybersecurity.
11. What are ownership rules in IT? Explain intellectual property and software licences.
12. Discuss the ethical issues related to online content.
:::

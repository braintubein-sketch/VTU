---
code: BCS601
subject: Cloud Computing
scheme: VTU 2022 Scheme
module: 4
title: Cloud Security and Trust Management
syllabus: Cloud security: top concern for cloud users, risks, privacy impact assessment, cloud data encryption, security of database services, OS security, VM security, security risks posed by shared images and management OS, XOAR, a trusted hypervisor, mobile devices and cloud security. Cloud security and trust management: cloud security defense strategies, distributed intrusion/anomaly detection, data and software protection techniques, reputation-guided protection of data centers. (Texts: 1. Kai Hwang, Geoffrey C. Fox and Jack J. Dongarra, Distributed and Cloud Computing, chapter 4: 4.6; 2. Dan C. Marinescu, Cloud Computing: Theory and Practice, chapter 11) 
---

# 4.1 Cloud Security: the Top Concern for Cloud Users

When an organization moves its data and applications to a cloud, they leave its own building. The users can no longer see the machines, the disks or the people who manage them. So **security is the top concern of the users of a public cloud**. This module explains the risks, the ways to protect data, operating systems and virtual machines, and the methods to build trust in a cloud.

## 4.1.1 Cloud security risks

A computer cloud is a target-rich environment for criminals, because many users and much data are at one place. The risks are of three broad classes.

| Class | Meaning | Examples |
|---|---|---|
| **Traditional security threats** | Those of any system connected to the Internet, with a greater effect in a cloud because of the huge resources and the large number of users | Attacks on the user's computer, weak authentication and authorization, **DDoS**, phishing, SQL injection, cross-site scripting |
| **Threats related to system availability** | The cloud service cannot be reached | System failures, power outages, natural disasters. **Data lock-in** makes it impossible to continue at another provider |
| **Threats related to third-party data control** | The user has little control and the provider may use subcontractors that are not trusted | Hardware from an unreliable supplier, loss of data by a storage subcontractor, spying by the provider, **deleted data that cannot be proved to be deleted** |

**Other risks:** the cloud is **not transparent**, so it is difficult to audit; the responsibility between the user and the provider is often not clear; and a user may use the large power of a cloud to attack others.

**Top threats to cloud computing.** The **Cloud Security Alliance (CSA)** listed seven top threats in 2010.

| Threat | Explanation |
|---|---|
| **1. Abusive use of the cloud** | The ability to do harmful activities from the cloud, for example many AWS instances used for a DDoS attack or for sending spam and malware |
| **2. Insecure APIs** | The APIs may not protect the users in authentication, access control, monitoring and control of the application |
| **3. Malicious insiders** | The employees of the provider; the providers do not tell their hiring standards. The damage can be very large |
| **4. Shared technology** | Multitenancy through a hypervisor: a flaw in it lets a guest get unauthorized rights |
| **5. Account hijacking** | The account or the service is stolen, by phishing or weak passwords |
| **6. Data loss or leakage** | If the only copy is in the cloud and replication fails, the data is lost for ever; leakage to others is also serious |
| **7. Unknown risk profile** | The users do not know or underestimate the risks |

The **IaaS** model can be affected by all of these threats, **PaaS** by all except shared technology, and **SaaS** by all except abuse and shared technology.

**Attacks in a cloud environment.** There are three actors: the **user, the service and the cloud infrastructure**, and two types of attacks between each pair (in both directions).

:::fig Attacks between the user, the service and the cloud
type: draw
size: 460 135.6
poly 175 105.6 285 105.6 285 129.6 175 129.6 thin fill=blue
text 230 114.8 "User" center bold size=7.8
poly 35 15.6 145 15.6 145 39.6 35 39.6 thin fill=green
text 90 24.8 "Service" center bold size=7.8
poly 310 15.6 430 15.6 430 39.6 310 39.6 thin fill=pink
text 370 24.9 "Cloud infrastructure" center bold size=7.4
arrow 190 103.6 104 41.6 red
arrow 118 41.6 204 103.6 navy
arrow 256 103.6 342 41.6 red
arrow 356 41.6 270 103.6 navy
arrow 147 33.6 308 33.6 red
arrow 308 21.6 147 21.6 navy
text 112 79 "buffer overflow," right size=6.8
text 112 70 "SQL injection" right size=6.8
text 172 59 "fake certificate," left size=6.8
text 172 50 "phishing" left size=6.8
text 348 79 "attack on the" left size=6.8
text 348 70 "control, DoS" left size=6.8
text 228 37 "asks for too many resources" center size=6.8
text 228 7 "limits or changes the service" center size=6.8
:::

| Attack | Typical form |
|---|---|
| **Service attacks the user** | SSL certificate spoofing, attacks on the browser cache, phishing |
| **User attacks the service** | Buffer overflow, SQL injection, privilege escalation |
| **Cloud attacks the service** | Limiting the access to resources, privilege-related attacks, changing of data, injecting extra operations. This is the most serious direction |
| **Service attacks the cloud** | Asking for an excessive amount of resources, which exhausts the system |
| **Cloud attacks the user** | The attack at the cloud control system (stolen control interface) |
| **User attacks the cloud** | An attack that targets the cloud infrastructure, its control or its resources (DoS) |

An example of a large failure: in April 2012 a storm in the eastern United States cut the power of an Amazon data center, and many services such as Instagram were not available for hours, because the backup and the load balancing did not work as planned.

## 4.1.2 Security: the top concern for cloud users

In the traditional model, a company has a **perimeter**: a secured area in which the data is stored and only few people have access. In a cloud this border vanishes. The concerns are:

1. **Unauthorized access to confidential information and data theft.** The data is more vulnerable in **storage** than during processing, because it is stored for a long time. Threats during processing (flaws in the VMM, rogue VMs, a VMBR) cannot be ignored either.
2. **Control over the life cycle of the data.** The user cannot be sure that a file was really **deleted**. Even if it was deleted, the media may not be wiped before the next user gets it. Backups are made without the knowledge of the users.
3. **Lack of standardization.** There are no interoperability standards. What happens when the service of a provider stops? What is the cost of moving to another provider?
4. **Auditing and compliance.** Full audit trails are difficult in a cloud.
5. **Multitenancy.** It is the base of the low cost, but it brings a risk, and its level depends on the service model. In SaaS, the private data (names, cards) of many users is stored in the same database.
6. **Legal protection.** Which law applies? That of the country of the user, of the provider, or of the place where the data is kept? Can a provider outsource to a third country?

**What should the users do?**

- Evaluate the security policies and mechanisms of the provider, and the information that will be stored.
- Write the **contract** clearly: (a) the provider handles the sensitive information securely and obeys the privacy laws; (b) the liabilities for mishandling and for data loss; (c) the rules on the ownership of the data; (d) the geographical regions where the information and the backups can be stored.
- **Avoid processing sensitive data** on a cloud, or separate it; or **encrypt** it before storing. Encrypted data cannot be indexed or searched easily.

## 4.1.3 Privacy and privacy impact assessment

**Privacy** is the right of an individual, a group or an organization to keep personal or proprietary information from being disclosed. Many nations see it as a basic human right. It is limited by law: taxation needs the income; the security of a nation needs some data.

**The main aspects of privacy in the cloud:**

- **Lack of user control:** the data is stored at the servers of the provider, and the user loses control over it. He may not know where the data is.
- **Potential unauthorized secondary use:** the provider may use the data for targeted advertising.
- **Data proliferation:** the data is copied to many places.
- **Dynamic provisioning:** threats due to **outsourcing**. Who are the subcontractors? What rights do they have on the data? What happens in a bankruptcy?

**Fair information practices.** The US Federal Trade Commission proposed four rules for the websites that collect personal information:

| Rule | Meaning |
|---|---|
| **Notice** | Tell the consumers clearly what is collected, how, how it is used and to whom it is given |
| **Choice** | Offer the consumers choices about the use of their information beyond the purpose for which it was given |
| **Access** | Give the consumers a reasonable access to the information collected about them, with a chance to correct or delete it |
| **Security** | Take reasonable steps to protect the information |

**Privacy impact assessment (PIA).** A **PIA** is a tool to **identify privacy issues in an information system before it is built**. It is better to design privacy in from the beginning than to make changes later. There are no international standards, but some countries require a PIA report. An example is the transfer of personal data from the European Union to a US company under the safe harbor rules.

:::fig A tool for privacy impact assessment
type: draw
size: 460 130.6
poly 11 76.6 101 76.6 101 116.6 11 116.6 thin fill=blue
text 56 98.4 "User answers the" center size=7
text 56 89.8 "questionnaire" center size=7
poly 141 76.6 231 76.6 231 116.6 141 116.6 thin fill=pink
text 186 98.3 "PIA tool" center bold size=7.2
text 186 89.7 "(cloud service)" center bold size=7.2
poly 126 18.6 246 18.6 246 42.6 126 42.6 thin fill=cream
text 186 28 "Rule engine" center size=7.2
poly 275 18.6 385 18.6 385 42.6 275 42.6 thin fill=green
text 330 28 "Knowledge base" center size=7.2
poly 297 68.6 447 68.6 447 124.6 297 124.6 thin fill=lav
text 372 107 "PIA report" center size=7
text 372 98.4 "risk summary, security," center size=7
text 372 89.8 "transparency," center size=7
text 372 81.2 "cross-border data flow" center size=7
arrow 102 102.6 140 102.6 navy
arrow 140 90.6 102 90.6 navy
text 121 105 "answers" center size=6.4
text 121 78 "questions" center size=6.4
arrow 232 96.6 296 96.6 navy
arrow 182 75.6 182 43.6 navy
arrow 190 43.6 190 75.6 navy
arrow 274 30.6 247 30.6 navy
text 330 7 "made by privacy experts" center size=6.8
:::

**A PIA tool as a cloud service (SaaS).** The user answers a **questionnaire**: project information, an outline of the documents, the privacy risks and the stakeholders. The tool may ask further questions. It uses a **knowledge base** made and maintained by domain experts, and a **rule engine (expert system)**. The result is a **PIA report** with: a summary of the findings, a risk summary, the **security, transparency and cross-border data flow** risks.

## 4.1.4 Trust

**Trust** in the context of cloud computing is related to the general idea of trust in online activities. It means that we rely on a person or a system because we believe that it is honest and able to do what it promises. Two conditions must exist for trust to develop: **risk** (the perceived chance of a loss) and **interdependence** (the interest of one cannot be reached without the other).

**Phases of trust:** (1) a **building phase**, when trust is formed; (2) a **stability phase**, when it exists; and (3) a **dissolution phase**, when it declines. Trust is hard to build, and easy to lose.

**Internet trust is difficult** because the identity, the personal characteristics and the role definitions are hidden or blurred:

- **Identity** is critical for decisions about risk and future interaction. Online, a person can be someone else.
- **Personal characteristics** such as experience can be tested when we meet. They cannot be seen online.
- **Role definitions** tell us what to expect; online there is no assurance.

**Mechanisms to support trust:** security mechanisms for access control, transparency of identity and surveillance; digital signatures and **digital certificates**; intrusion detection and the **logging and auditing** of actions.

| Kind | Meaning |
|---|---|
| **Policy-based trust** | Uses **credentials**: a set of documents signed by an authority. It decides to trust if the conditions are satisfied. Most systems with a trusted third party and digital certificates are of this type |
| **Reputation-based trust** | Uses the **history** of the interactions with the entity, or the opinion of others, to decide. It is a good method in an open system such as P2P |

# 4.2 Protecting Data and Systems in the Cloud

## 4.2.1 Cloud data encryption

Encryption is the obvious solution to protect outsourced data. The cloud providers encrypt the data, but the **keys** must be managed well: the loss of a key means the loss of the data, and a stolen key means the loss of the secrecy. AWS, for example, has a **Key Management Service (KMS)**.

**The problem.** Encrypted data must usually be **decrypted before it is processed**. At that moment it is open to attack. Three approaches try to solve this.

**1. Homomorphic encryption.** It makes it possible to **compute on encrypted data** and get an encrypted result. When the user decrypts the result, it is the same as if the operation were done on the plain data.

:::fig Homomorphic encryption: the cloud computes on encrypted data
type: draw
size: 460 126.4
poly 15 7 145 7 145 111 15 111 thin fill=white
text 80 114.4 "Client" center bold size=7.6
poly 315 7 445 7 445 111 315 111 thin fill=white
text 380 114.4 "Cloud" center bold size=7.6
poly 28 81 132 81 132 101 28 101 thin fill=blue
text 80 88.4 "data x and y" center size=7.2
poly 28 17 132 17 132 37 28 37 thin fill=green
text 80 24.4 "result: x op y" center size=7.2
poly 328 81 432 81 432 101 328 101 thin fill=pink
text 380 88.4 "E(x), E(y)" center size=7.2
poly 328 17 432 17 432 37 328 37 thin fill=pink
text 380 24.4 "E(x op y)" center size=7.2
arrow 380 80 380 39 navy
text 386 54.4 "compute" left size=7
arrow 134 91 326 91 navy
text 230 94.4 "encrypt with the key" center size=7
arrow 326 27 134 27 navy
text 230 30.4 "decrypt with the key" center size=7
text 230 58.4 "the key stays" center size=7
text 230 49.4 "with the client" center size=7
:::

An encryption E is homomorphic for an operation if E(x) combined with E(y) gives the encryption of x combined with y. A **fully homomorphic encryption (FHE)** by Gentry (2009) supports both addition and multiplication, so any function can be computed. At present it is not practical for most uses, because the processing time grows by many thousands of times.

:::note Example 1 (RSA is homomorphic for multiplication)
**Question.** In RSA with n = 33 and public key e = 3, private key d = 7, the client stores the encrypted values of 4 and 5. Show that the cloud can multiply them without knowing them.

**Solution.** E(4) = 4^{3} mod 33 = 64 mod 33 = **31**. E(5) = 125 mod 33 = **26**.

The cloud multiplies: 31 × 26 = 806, and 806 mod 33 = **14**.

The client decrypts: 14^{7} mod 33. 14^{2} = 196 mod 33 = 31; 14^{4} = 31^{2} = 961 mod 33 = 4; 14^{7} = 14^{4} × 14^{2} × 14 = 4 × 31 × 14 = 1736 mod 33 = **20** = 4 × 5. The cloud has never seen 4, 5 or 20.
:::

**2. Order-preserving encryption (OPE).** It is used for **range queries** on a database. If x < y then E(x) < E(y). So the server can sort and compare the encrypted numbers, and find all the records in a range. It gives less security, because the order is visible.

**3. Searchable symmetric encryption (SSE).** It is used when the encrypted databases are stored on a server and only **keyword searches** are needed. The client gives the server an encrypted index and, for each search, a token for the keyword. The server finds the matching documents but learns little. The server still learns the number of the documents and the **access pattern** (which documents match).

## 4.2.2 Security of database services

Cloud users often give the control of their data to a **Database as a Service (DBaaS)** provider. The cloud gives a low cost, but the security of the data is a great concern.

**Threats to the integrity and the confidentiality:**

- **Authorization and authentication mechanisms that are poor:** the biggest threat. A user gets more rights than needed, or an attacker steals the rights.
- **Lack of proper encryption and isolation** of the data and the key management.
- **Insider attacks:** a superuser of the provider can misuse unlimited privileges, and a database administrator who is a criminal can copy the data.
- **External attacks:** software that is a risk, such as spoofing, sniffing, man-in-the-middle, side channels and illegal transactions. Flaws in the multitenant environment.
- **DoS attacks** against the database service, which stop the legal users.

**Threats to availability:** resource exhaustion (when the provider has not enough resources), failures and mistakes in **consistency management** of the replicas, and failures of monitoring and recovery. Without a working **data backup and recovery** the data is lost. The **data provenance**, the history of origin and changes of a data item, needs a huge amount of computation but should also be secured.

**Auditing and monitoring** are difficult because there is a lack of transparency: an organization cannot see how its data is handled, and the providers are not willing to show their methods.

## 4.2.3 Operating system security

An OS allows many applications to share the hardware of a physical system, under a set of policies. A critical function of an OS is to **protect the applications against a wide range of malicious attacks**: unauthorized access to privileged information, tampering with executable code and spoofing. These attacks can now target even single-user systems.

**Elements of the mandatory OS security:**

| Policy | What it controls |
|---|---|
| **Access control** | How the OS controls the access to different system objects |
| **Authentication usage** | The authentication mechanisms that the OS uses to authenticate a principal |
| **Cryptographic usage** | The cryptographic mechanisms used to protect the data |

The security policy should be **mandatory** (fixed by a system administrator) and not left to the user's discretion. In **discretionary access control** a user can give his rights to others, and a virus that runs with his rights can do all that he can.

**Trusted path and trusted applications.** Applications with special privileges that perform security-related functions are called **trusted applications**. They should be given the **lowest level of privilege** needed for their work (type enforcement). A **trusted path** is a mechanism to ensure that the user really talks with a trusted application; without it a malicious program can copy the login window and steal the password. Another mechanism is a **digitally signed program**.

**Why commodity operating systems are not enough:**

- An OS is a complex software system with **millions of lines of code**, and is vulnerable to many attacks.
- An OS gives **poor isolation** between applications. Once one application is compromised, the whole physical platform with all the other applications is in danger. So the platform is only as secure as the **most vulnerable application** running on it.
- It gives only weak mechanisms for the applications to **authenticate one another** and there is no trusted path between the users and the applications.

Some applications create their own defense. **Java** programs run in the JVM, which has a security manager and a sandbox; but Java code can still be spoofed. **A specialized closed-box platform** such as a cell phone, game console or ATM has its own keys inside the hardware and lets the software authenticate itself to the other side. Such a facility is not available to an application on an ordinary OS. This is why **virtual machines** are used for protection.

## 4.2.4 Virtual machine security

The hybrid and the hosted VMs expose the whole system to the weaknesses of the host OS, so we discuss only the **traditional (native) model**, in which the VMM controls the access to the hardware.

:::fig Virtual security services
type: draw
size: 460 143.4
text 114 131.4 "(a) services in the VMM" center bold size=7.2
poly 16 7 212 7 212 25 16 25 thin fill=grey
text 114 13.5 "Hardware" center size=7
poly 16 29 212 29 212 55 16 55 thin fill=pink
text 114 36.4 "VMM with virtual security services" center size=7
poly 18 59 78 59 78 97 18 97 thin fill=blue
text 48 79.9 "guest OS" center size=6.6
text 48 71.3 "applications" center size=6.6
poly 84 59 144 59 144 97 84 97 thin fill=blue
text 114 79.9 "guest OS" center size=6.6
text 114 71.3 "applications" center size=6.6
poly 150 59 210 59 210 97 150 97 thin fill=blue
text 180 79.9 "guest OS" center size=6.6
text 180 71.3 "applications" center size=6.6
text 346 131.4 "(b) a dedicated security VM" center bold size=7.2
poly 248 7 444 7 444 25 248 25 thin fill=grey
text 346 13.5 "Hardware" center size=7
poly 248 29 444 29 444 55 248 55 thin fill=pink
text 346 36.4 "VMM with a security interface" center size=7
poly 250 59 310 59 310 97 250 97 thin fill=blue
text 280 79.9 "guest OS" center size=6.6
text 280 71.3 "applications" center size=6.6
poly 316 59 376 59 376 97 316 97 thin fill=blue
text 346 79.9 "guest OS" center size=6.6
text 346 71.3 "applications" center size=6.6
poly 382 59 442 59 442 97 382 97 thin fill=green
text 412 79.9 "security" center size=6.6
text 412 71.3 "services VM" center size=6.6
text 114 103.4 "front end in each guest VM" center size=6.8
:::

**Virtual security services** are given by the VMM (a) directly, or (b) through a **dedicated security services VM**. A secure **TCB (trusted computing base)** is necessary for the security of a VM environment. If the TCB is compromised, the security of the whole system is gone.

**Why the VMM can protect better:**

- The analysis of Xen and vBlades shows that the VM technology gives **stricter isolation** of the VMs from one another than the isolation of the processes in an OS. A VMM controls the execution of the privileged operations and so the access to memory, disk and network.
- The VMM is **much simpler and better specified** than a traditional OS. Xen has about 60,000 lines of code; the Denali VMM only half of it. The TCB is smaller.
- The security vulnerability is less because the VMM exposes a **smaller number of privileged functions**: Xen has 28 hypercalls, and a Linux kernel allows hundreds (289) of system calls.
- The state of a guest VM can be **saved, restored, cloned and encrypted**. Replication gives reliability; cloning lets us test a malicious program in a copy.

**The price of better security:** higher hardware cost (more CPU, memory, disk and network), the cost of developing VMMs and modifying the host OS for para-virtualization, and the overhead of the VMM in privileged operations.

**Security threats of VMs (NIST):**

| VMM-based threats | VM-based threats |
|---|---|
| **Starvation of resources and DoS** for some VMs: wrong resource limits, a rogue VM that goes around the limits | **Deployment of rogue or insecure VMs:** unauthorized users create insecure instances because of wrong access controls |
| **VM side-channel attacks:** a rogue VM attacks one or more VMs under the same VMM, because of the poor isolation of the inter-VM traffic | **Presence of insecure and tampered VM images** in the VM image repository: no access control to the images, no digital signature |
| **Buffer overflow attacks** | |

**A rootkit below everything.** A **VMBR (virtual-machine based rootkit)** installs a malicious hypervisor **below** the legal OS. The OS runs on top of it, and cannot see it. All its actions are then open to the attacker.

# 4.3 Risks of Shared Images and the Management OS

## 4.3.1 Security risks posed by shared images

In IaaS the users often take a ready-made image, such as an **Amazon Machine Image (AMI)**, from the quick-start or the community list. Many people give AMIs, and even if we trust the provider, the image itself may be dangerous. A group of researchers checked more than 5,000 public AMIs (out of about 8,500) over several months in 2010 and 2011 and found the following problems.

:::fig Risks of a shared machine image
type: draw
size: 460 118
poly 22 56 122 56 122 82 22 82 thin fill=blue
text 72 70.8 "Creator makes" center size=7
text 72 62.2 "an image" center size=7
poly 160 56 256 56 256 82 160 82 thin fill=cream
text 208 70.8 "Image store" center size=7
text 208 62.2 "(public list)" center size=7
poly 316 90 436 90 436 112 316 112 thin fill=green
text 376 98.5 "instance of user 1" center size=7
poly 316 58 436 58 436 80 316 80 thin fill=green
text 376 66.5 "instance of user 2" center size=7
poly 316 26 436 26 436 48 316 48 thin fill=green
text 376 34.5 "instance of user 3" center size=7
arrow 123 69 159 69 navy
arrow 257 73 315 99 navy
arrow 257 69 315 69 navy
arrow 257 65 315 39 navy
text 72 40.4 "forgets private keys," center size=6.8
text 72 31.4 "history, deleted files" center size=6.8
text 208 40.4 "old software," center size=6.8
text 208 31.4 "hidden SSH key, malware" center size=6.8
pline 72.0 27 72.0 7 376.0 7 red
arrow 376 7 376 25 red
text 226 9.4 "the creator can log in with the leftover key" center size=7
:::

| Problem | Findings |
|---|---|
| **Software vulnerabilities** | Almost all (98 percent of the Windows AMIs and 58 percent of the Linux AMIs) had critical vulnerabilities, because the software was old |
| **Leftover credentials (backdoor)** | The creator may leave a **public SSH key** or a password in the image. With it, he can log in to any running instance. About a fifth of the images had such keys |
| **Unsolicited connections** | Some images open outgoing connections to unknown addresses and send data, such as the system logs with IP addresses |
| **Malware** | Some Windows images had Trojans: one could log the keystrokes and take files |
| **Privacy risk for the creator** | The image may have the private keys, the history of commands, the browser history and **deleted files**. Deleted files could be recovered from most of the images with a standard tool |

**Rules for the user of an image:** update all the software, change all the passwords, remove the unknown SSH keys, recreate the host keys, check the cron jobs and the connections before use. **Rules for the creator:** remove the keys, the logs and the history; overwrite the free space of the disk; build a fresh image.

## 4.3.2 Security risks posed by a management OS

A VMM is small and can be checked carefully. However, the **trusted computing base** of a cloud computing environment contains not only the hardware and the hypervisor, but also the **management OS**. It supports administrative tools, live migration, device drivers and device emulators. In Xen, it is **Domain 0**.

**A large part of the attacks come from it.** In one study of 23 attacks on Xen, 21 were on the service components of the control VM: 11 due to problems in the guest OS caused by buffer overflow, and 8 were DoS attacks.

**What a malicious management OS can do during the building of a guest VM (DomU):**

- Refuse to start a new VM (a DoS attack).
- Change the kernel of the guest OS in such a way that a third party can monitor and control the applications.
- Set wrong page tables or virtual CPU registers, and so break the integrity of the VM.
- Keep the **foreign mapping** and read or write the memory of the VM while it runs.

**At run time** Dom0 works with DomU through split drivers and the **XenStore**, the system-wide registry. Without encryption Dom0 can also see and change all the network and the disk data.

**Solution.** Dom0 should not be able to use the foreign mapping for sharing memory with a VM unless a VM asks for it. If it happens, the VM should be informed. The **memory and the virtual CPU registers** should be encrypted whenever Dom0 needs to see them, for example when the VM is **saved, restored or migrated**. These protections cost some speed: the time of domain build, save and restore increases by about 1.7 to 2.3 times, 1.3 to 1.5 times and 1.7 to 1.9 times.

## 4.3.3 Xoar: breaking the monolithic design of the TCB

**Xoar** is a version of Xen that **increases the security by making the system modular**. Xen's control VM (Dom0) is monolithic: a fault in one part gives the attacker everything. Xoar breaks Dom0 into small **single-purpose service VMs**, as a microkernel does with an OS.

**Design goals of Xoar:**

1. Maintain the functions of Xen.
2. Ensure **transparency** with the existing management and VM interfaces.
3. **Tight control of the privileges:** each component has only those it needs.
4. **Minimize the interfaces** of all components, to reduce the chance of an attack.
5. **Eliminate sharing**, and make it explicit where it cannot be eliminated, so that there is meaningful logging and auditing.
6. **Reduce the window of attack** to the time in which a component is running: a component does not exist when it is not needed.

:::fig Xoar divides Domain 0 into single-purpose service VMs
type: draw
size: 460 142.4
poly 12 35 128 35 128 127 12 127 thin fill=white
text 70 130.4 "Xen: one big Dom0" center bold size=7.2
poly 18 41 122 41 122 121 18 121 thin fill=pink
text 70 91.4 "Domain 0" center size=7
text 70 82.8 "" center size=7
text 70 74.2 "drivers, XenStore," center size=7
text 70 65.6 "toolstack, builder" center size=7
arrow 132 91 160 91 navy
text 316 130.4 "Xoar: small service VMs" center bold size=7.2
poly 163 100 249 100 249 118 163 118 thin fill=blue
text 206 106.6 "XenStore-State" center size=6.8
poly 163 62 249 62 249 80 163 80 thin fill=grey
text 206 68.6 "Bootstrapper" center size=6.8
poly 163 40 249 40 249 58 163 58 thin fill=grey
text 206 46.6 "PCIBack" center size=6.8
poly 269 100 355 100 355 118 269 118 thin fill=cream
text 312 106.6 "Toolstack" center size=6.8
poly 269 78 355 78 355 96 269 96 thin fill=cream
text 312 84.6 "Builder" center size=6.8
poly 269 56 355 56 355 74 269 74 thin fill=cream
text 312 62.6 "XenStore-Logic" center size=6.8
poly 373 100 459 100 459 118 373 118 thin fill=green
text 416 106.6 "NetBack" center size=6.8
poly 373 78 459 78 459 96 373 96 thin fill=green
text 416 84.6 "BlkBack" center size=6.8
text 206 91.4 "permanent" center italic size=6.6
text 206 31.4 "only at boot" center italic size=6.6
text 312 47.4 "restarted on request" center italic size=6.6
text 416 69.4 "restarted on a timer" center italic size=6.6
poly 20 7 440 7 440 23 20 23 thin fill=lav
text 230 12.5 "Xen hypervisor" center size=7
:::

**Four types of components:**

| Type | Components |
|---|---|
| **Permanent components** | **XenStore-State**: keeps all information about the state of the system |
| **Components for booting** | They boot the system and then **destroy themselves** before any user VM starts: **PCIBack** (virtualizes the access to the PCI bus) and **Bootstrapper** |
| **Components restarted on each request** | **XenStore-Logic**, **Toolstack** (handles the VM management requests), **Builder** (starts the user VMs) |
| **Components restarted on a timer** | **NetBack** and **BlkBack**: they export the physical network and storage drivers, and are restarted at intervals, so an attacker cannot stay for long |

**Gain.** An attack on one component stays inside that component. The size of the privileged code falls: the Builder has about 13,000 lines, compared with several millions in Dom0. The change in the performance is small.

## 4.3.4 A trusted hypervisor: Terra

**Terra** is the concept of a **trusted VMM (TVMM)**. It partitions a tamper-resistant hardware platform into many **isolated virtual machines**. It gives two abstractions:

- **Open-box VM:** like an ordinary computer, for a commodity OS. The VMM does not limit it.
- **Closed-box VM:** it can be seen and changed only by those who made it. Its contents are hidden even from the owner of the platform. It is like a game console or an ATM.

:::fig Terra: open-box and closed-box virtual machines
type: draw
size: 460 125.4
poly 30 7 430 7 430 25 30 25 thin fill=grey
text 230 13.4 "Tamper-resistant hardware" center size=7.2
poly 30 30 430 30 430 54 30 54 thin fill=pink
text 230 39.3 "Trusted virtual machine monitor (TVMM)" center bold size=7.6
poly 43 60 129 60 129 108 43 108 thin fill=blue
text 86 93.4 "Open box" center bold size=7.2
text 86 80.4 "ordinary OS" center size=6.8
text 86 69.4 "web browser" center size=6.8
poly 139 60 225 60 225 108 139 108 thin fill=blue
text 182 93.4 "Open box" center bold size=7.2
text 182 80.4 "ordinary OS" center size=6.8
text 182 69.4 "games" center size=6.8
poly 235 60 321 60 321 108 235 108 thin fill=green
text 278 93.4 "Closed box" center bold size=7.2
text 278 80.4 "thin OS" center size=6.8
text 278 69.4 "banking" center size=6.8
poly 331 60 417 60 417 108 331 108 thin fill=green
text 374 93.4 "Closed box" center bold size=7.2
text 374 80.4 "own OS" center size=6.8
text 374 69.4 "tickets" center size=6.8
text 134 113.4 "like a normal PC" center size=7
text 326 113.4 "contents hidden, attestation to others" center size=7
:::

**Ideas used in Terra:**

- The TVMM supports the traditional VMM functions and also **closed-box VMs** with a very high isolation.
- The applications with special security needs run in their **own closed-box VM**, and can choose the OS that suits them: from a full OS to a very thin one.
- The TVMM gives a **trusted path** from the user to the application, so that the user knows which VM he talks to and both sides can trust each other.
- It supports **attestation**: an application in a closed box can **identify itself to a remote party** with cryptographic proof. The chain of certificates starts from the hardware (signed by the maker), then the firmware, the boot loader, the TVMM and the VM.
- The TVMM can be denied even to the **platform administrator**: there is no root access. Only hardware attacks by the owner remain a threat.

The device drivers are a challenge, because they are large and run often in the trusted part. The TVMM must be protected from them.

## 4.3.5 Mobile devices and cloud security

Mobile devices such as smartphones, tablets and laptops are an **integral part of the cloud ecosystem**. They use the cloud to store data and to run heavy tasks. But they bring new challenges, because they leave the protected area of the company.

**Why mobile devices are more at risk:**

- **They are lost or stolen** easily, with all the data and the saved logins.
- **Untrusted networks:** they use public Wi-Fi, where the traffic can be read (eavesdropping, man-in-the-middle).
- **Untrusted content:** apps from unknown stores, and QR codes that lead to harmful web sites.
- **Untrusted devices:** a personal phone with root access (jailbroken) has lost its built-in protection. In BYOD (bring your own device) the company does not control it.
- **Interaction with other systems:** data is synchronized with a personal laptop or a cloud of a third party, outside the control of the company.
- **Location services:** they tell where the user is, and help a targeted attack.

**Protection (NIST guidelines):**

1. Write a **mobile device security policy**: which devices, which resources and which apps are allowed.
2. Use **centralized mobile device management (MDM)**: it can force a policy, lock a phone and **wipe** it from a distance.
3. Strong **authentication** and automatic screen lock; a second factor for cloud access.
4. **Encrypt** the storage and the communication (VPN, TLS).
5. Separate the work data from the personal data (a secure container).
6. Allow apps only from known stores, and keep the OS **updated**.
7. Keep little sensitive data on the phone: let it stay in the cloud, with a backup.

# 4.4 Cloud Security and Trust Management

Lack of trust between the service providers and the users has held back the universal acceptance of cloud computing. For the web and cloud services, **trust and security** become even more demanding, because leaving the data and software in others' machines needs trust in those who own them.

## 4.4.1 Cloud security defense strategies

A healthy cloud ecosystem is desired to free the users from abuses, violence, cheating, hacking, viruses, rumors, spam, and privacy and copyright violations. The security demands of the three service models are different, and they are based on the SLAs.

**Basic cloud security.** Three enforcements are expected:

1. **Facility security** in data centers, on-site security all the year: biometric readers, CCTV, motion detection and **man traps**.
2. **Network security:** fault-tolerant external firewalls, **intrusion detection systems (IDS)** and third-party vulnerability assessment.
3. **Platform security:** SSL and data decryption, strict password policies and system **trust certification**.

**Who protects what?**

:::fig Who protects which part in the three service models
type: draw
size: 460 121.4
text 190 109.4 "IaaS" center bold size=7.8
poly 148 87 232 87 232 105 148 105 thin fill=blue
text 190 93.5 "user" center size=7
poly 148 67 232 67 232 85 148 85 thin fill=blue
text 190 73.5 "user" center size=7
poly 148 47 232 47 232 65 148 65 thin fill=blue
text 190 53.5 "user" center size=7
poly 148 27 232 27 232 45 148 45 thin fill=green
text 190 33.5 "provider" center size=7
poly 148 7 232 7 232 25 148 25 thin fill=green
text 190 13.5 "provider" center size=7
text 282 109.4 "PaaS" center bold size=7.8
poly 240 87 324 87 324 105 240 105 thin fill=blue
text 282 93.5 "user" center size=7
poly 240 67 324 67 324 85 240 85 thin fill=blue
text 282 73.5 "user" center size=7
poly 240 47 324 47 324 65 240 65 thin fill=green
text 282 53.5 "provider" center size=7
poly 240 27 324 27 324 45 240 45 thin fill=green
text 282 33.5 "provider" center size=7
poly 240 7 324 7 324 25 240 25 thin fill=green
text 282 13.5 "provider" center size=7
text 374 109.4 "SaaS" center bold size=7.8
poly 332 87 416 87 416 105 332 105 thin fill=cream
text 374 93.5 "shared" center size=7
poly 332 67 416 67 416 85 332 85 thin fill=green
text 374 73.5 "provider" center size=7
poly 332 47 416 47 416 65 332 65 thin fill=green
text 374 53.5 "provider" center size=7
poly 332 27 416 27 416 45 332 45 thin fill=green
text 374 33.5 "provider" center size=7
poly 332 7 416 7 416 25 332 25 thin fill=green
text 374 13.5 "provider" center size=7
text 138 90.9 "Data" right size=7.2
text 138 70.9 "Applications" right size=7.2
text 138 50.9 "OS, middleware" right size=7.2
text 138 30.9 "Hypervisor" right size=7.2
text 138 10.9 "Hardware, network" right size=7.2
:::

In IaaS the user controls the most and has the largest responsibility. In SaaS the provider has it.

**Security challenges in VMs.** Traditional network attacks include buffer overflows, DoS attacks, spyware, malware, rootkits, Trojan horses and worms. In a cloud, newer attacks come from **hypervisor malware, guest hopping and hijacking, or VM rootkits**. Another type is the **man-in-the-middle attack during VM migration**. *Passive* attacks steal sensitive data or passwords; *active* attacks may manipulate the kernel data and cause major damage.

**Cloud defense methods:**

| Protection scheme | Brief description |
|---|---|
| **Secure data centers and computer buildings** | Choose a hazard-free location, enforce building safety; windows are avoided; guards, cameras and checks |
| **Use redundant utilities at multiple sites** | Multiple power and supplies, alternate network connections, several copies of the database |
| **Trust delegation and negotiation** | Cross certificates must be used to delegate trust across the PKI domains of various data centers |
| **Worm containment and DDoS defense** | Internet worm containment and distributed defense against DDoS attacks |
| **Reputation system for data centers** | The reputation system could be built with P2P technology; a hierarchy of reputation from data centers to file systems |
| **Fine-grained file access control** | At the file or object level, with PKI and passwords; this adds more protection than a firewall |
| **Copyright protection and piracy prevention** | Prevents the peer collusion, by poisoning and watermarking |
| **Privacy protection** | Double authentication, biometrics, intrusion detection and disaster recovery, data **watermarking** |

**Defense with virtualization.** The VM can be **saved, cloned, encrypted, moved or restored with one click**. So the cloud enables **high availability and faster disaster recovery**. Live migration also helps to build a **distributed intrusion detection system (DIDS)**: many IDS VMs can be deployed at the critical places.

## 4.4.2 Distributed intrusion and anomaly detection

Data security is the weakest link in all cloud models. New standards are needed for it. The threats can hit VMs, guest OSs and the software on the cloud. IDSs try to stop these attacks before they take effect. Two methods are used: **signature matching** (the pattern of a known attack) and **anomaly detection** (any behaviour that is not normal).

**Distributed defense against DDoS flooding attacks.** A **distributed denial-of-service (DDoS)** attack is launched from many machines (**zombies**) and sends a flood to the victim. The defense must cover many network domains of the cloud. The flooding traffic shows an **attack-transit-pattern tree** toward the victim, the root.

:::fig Distributed detection of a DDoS attack over three domains
type: draw
size: 460 133.4
pline 28.0 120 152.0 120 152.0 42 28.0 42 28.0 120 dash
text 32 43.4 "domain 1" left bold size=6.8
poly 95 102 149 102 149 116 95 116 thin fill=cream
text 122 106.8 "CAT server" center size=6.2
pline 168.0 120 292.0 120 292.0 42 168.0 42 168.0 120 dash
text 172 43.4 "domain 2" left bold size=6.8
poly 235 102 289 102 289 116 235 116 thin fill=cream
text 262 106.8 "CAT server" center size=6.2
pline 308.0 120 432.0 120 432.0 42 308.0 42 308.0 120 dash
text 428 43.4 "domain 3" right bold size=6.8
poly 375 102 429 102 429 116 375 116 thin fill=cream
text 402 106.8 "CAT server" center size=6.2
arrow 60 85 79 61 red
arrow 104 81 85 61 red
arrow 212 81 227 61 red
arrow 252 77 233 61 red
arrow 344 81 367 61 red
arrow 392 81 373 61 red
arrow 86 52 208 20 red
arrow 230 50 230 26 red
arrow 366 52 252 20 red
circle 60 90 5 thin fill=blue
circle 104 86 5 thin fill=blue
circle 82 56 5 thin fill=blue
circle 212 86 5 thin fill=blue
circle 252 82 5 thin fill=blue
circle 230 56 5 thin fill=blue
circle 344 86 5 thin fill=blue
circle 392 86 5 thin fill=blue
circle 370 56 5 thin fill=blue
poly 210 7 250 7 250 25 210 25 thin fill=pink
text 230 13.5 "victim" center size=7
text 320 9.4 "global CAT tree is merged here" left size=6.8
line 149 109 235 109 dash
line 289 109 375 109 dash
text 192 121.4 "VPN" center size=6.6
text 332 121.4 "VPN" center size=6.6
:::

The system has three layers:

1. Each **router** watches the traffic and detects an abnormal rise (**change detection**).
2. The **attack-transit routers** of one domain report to the central **CAT server** of the domain, which builds a **change aggregation tree (CAT) subtree**.
3. The CAT servers of all the domains exchange their subtrees over a **virtual private network (VPN)** or an overlay and make the **global CAT** at the last domain. If the tree is large enough, a DDoS attack is announced early, before the victim is flooded.

## 4.4.3 Data and software protection techniques

**Data integrity and privacy protection.** The users desire a software environment with many useful tools to build cloud applications over large data sets. Some security and privacy features desired by cloud users are: special APIs for authenticating users and sending e-mail; fine-grained access control to protect the data integrity and stop intruders and hackers; shared data sets protected from malicious change, deletion or copyright violation; personal firewalls at the user end and shared data sets kept from Java, JavaScript and ActiveX applets; and a secure connection (SSL, VPN) with a clear privacy policy of the provider.

**Data coloring and cloud watermarking.** With shared files and data sets, the privacy, security and copyright could be damaged in a cloud. **Data coloring** labels each data object with a **unique color (a special mark)**. The user identification is also colored, so that it matches the data colors. Only when the colors match is the user the true owner.

:::fig Data coloring: the color of the user must match the color of the data
type: draw
size: 460 129.6
poly 20 99.6 120 99.6 120 123.6 20 123.6 thin fill=blue
text 70 113.4 "data owner" center size=7
text 70 104.8 "Ex, En, He" center size=7
poly 161 99.6 271 99.6 271 123.6 161 123.6 thin fill=cream
text 216 109 "color generator" center size=7.2
poly 316 99.6 436 99.6 436 123.6 316 123.6 thin fill=green
text 376 109.1 "colored data in the cloud" center size=7
arrow 121 111.6 160 111.6 navy
arrow 272 111.6 315 111.6 navy
poly 20 29.6 120 29.6 120 53.6 20 53.6 thin fill=blue
text 70 43.4 "user who asks" center size=7
text 70 34.8 "for the data" center size=7
poly 161 29.6 271 29.6 271 53.6 161 53.6 thin fill=cream
text 216 39 "user color" center size=7.2
poly 324 41.6 376 61.6 428 41.6 376 21.6 thin fill=cream
text 376 36.5 "colors match?" center size=6.8
arrow 121 41.6 160 41.6 navy
arrow 272 41.6 323 41.6 navy
arrow 376 98.6 376 62.6 navy
text 376 7 "yes: access; no: refused" center size=7
:::

- The **color generator** uses three characteristics: the **expected value (Ex), the entropy (En) and the hyperentropy (He)**. Ex depends on the content of the data; En and He add randomness known only to the data owner. Together they make a "cloud drop" that forms a unique color.
- The process uses much less computation than encryption. **Encryption and data coloring can be used together**: to make the life of the attacker more difficult.
- The **owner can be found** through the color, so a copy can be traced.

**Data lock-in problem and proactive solutions.** Cloud computing moves both the computation and the data to the server clusters of the providers. Once the data is moved into the cloud, the users **cannot easily extract** the data and the programs to run on another platform. This is the **data lock-in problem**. There are two reasons: **lack of interoperability** (each provider has its own API) and **lack of application compatibility** (the program must be rewritten). The solution is **standardized cloud APIs**, with a virtual platform that follows the **OVF**, a platform-independent, open VM format.

## 4.4.4 Reputation-guided protection of data centers

**Trust** is a personal opinion, which is often **subjective and biased**. Trust can be **transitive but not necessarily symmetric**. **Reputation** is a **public opinion**, which is more objective and often rests on a large opinion aggregation process. Reputation may change or decay with time, and **recent reputation should be given more preference** than past reputation.

:::fig Classes of reputation systems
type: draw
size: 460 125.6
poly 165 99.6 295 99.6 295 119.6 165 119.6 thin fill=lav
text 230 106.9 "Reputation systems" center bold size=7.6
poly 60 65.6 180 65.6 180 85.6 60 85.6 thin fill=cream
text 120 72.9 "Centralized" center bold size=7.4
poly 280 65.6 400 65.6 400 85.6 280 85.6 thin fill=cream
text 340 72.9 "Distributed" center bold size=7.4
line 230 99.6 120 85.6 thin
line 230 99.6 340 85.6 thin
poly 25 21.6 115 21.6 115 49.6 25 49.6 thin fill=blue
text 70 37.4 "eBay" center size=7
text 70 28.8 "user opinion" center size=7
line 70 49.6 120 65.6 thin
poly 125 21.6 215 21.6 215 49.6 125 49.6 thin fill=blue
text 170 37.4 "PageRank" center size=7
text 170 28.8 "page links" center size=7
line 170 49.6 120 65.6 thin
poly 245 21.6 335 21.6 335 49.6 245 49.6 thin fill=green
text 290 37.4 "PeerTrust," center size=7
text 290 28.8 "EigenTrust" center size=7
line 290 49.6 340 65.6 thin
poly 347 21.6 437 21.6 437 49.6 347 49.6 thin fill=green
text 392 37.4 "PowerTrust" center size=7
text 392 28.8 "P2P networks" center size=7
line 392 49.6 340 65.6 thin
text 120 7 "one server, easy to build" center size=7
text 340 7 "many nodes, scales well" center size=7
:::

**Classes of reputation systems.** They are divided by the way they are built: **centralized** (the reputation is managed by one central server, such as **eBay, Google's PageRank and Amazon**) or **distributed** (many centers work together; suitable for P2P: PeerTrust, EigenTrust, PowerTrust). A centralized system is easier to build but needs a more powerful and reliable server; a distributed one is scalable and more reliable for failures. In another way of division, they depend on **user-oriented** or **resource-based** evaluation.

**Reputation systems for clouds.** A cloud system can be redesigned to protect the resources: the **data centers, the services, the data files and the users** all can have a reputation. The reputation of the VMs, the sites and the files is aggregated. **SLAs** decide the criteria.

**Trust overlay networks.** Reputation represents a collective evaluation by users and resource owners. A **trust overlay network** can be built over the data centers. Two layers are suggested:

1. **The lower layer: trust overlay** for distributed trust negotiation and reputation aggregation over many resource sites. It handles the user/server authentication, access authorization, trust delegation and data integrity control.
2. **The upper layer: overlay for fast virus and worm signature generation and dissemination, and for piracy detection.** It helps to stop worms and DDoS attacks, and to find copyright violations.

:::note Example 2 (Reputation with more weight for recent ratings)
**Question.** A data center has a reputation of 0.9 from the past. The newest ratings by four users are 0.6, 0.5, 0.7 and 0.6. The system uses: new reputation = 0.3 × old + 0.7 × average of the new ratings. A customer wants at least 0.75. Will the data center be chosen?

**Solution.** Average = (0.6 + 0.5 + 0.7 + 0.6)/4 = 0.6.

New reputation = 0.3 × 0.9 + 0.7 × 0.6 = 0.27 + 0.42 = **0.69**. It is below 0.75, so the data center is **not chosen**, though its old reputation was high. Recent behaviour counts more.
:::

:::note Common mistakes in this module
- Saying that encryption solves all cloud security problems. The data must normally be decrypted for processing, and the keys need protection too.
- Mixing up trust and reputation. Trust is a personal opinion; reputation is a public opinion of many.
- Exchanging open-box and closed-box VMs of Terra. The closed box hides its contents even from the owner of the platform.
- Saying that only the hypervisor belongs to the trusted computing base. The management OS (Dom0) also belongs to it.
- Writing that Xoar adds more functions to Dom0. It divides Dom0 into small service VMs.
- Saying that a deleted file in a shared image is gone. It can be recovered if the disk space is not overwritten.
- Writing that the provider is responsible for everything in IaaS. There the user protects the OS, the applications and the data.
- Mixing up signature matching and anomaly detection. A signature finds only known attacks.
:::

# 4.5 Practice (with answers)

:::panel
1. Which tool finds the privacy issues of a system before it is built? **Answer:** Privacy impact assessment (PIA)
2. Which encryption keeps x < y after encryption? **Answer:** Order-preserving encryption
3. Which encryption lets the cloud add and multiply encrypted data? **Answer:** Fully homomorphic encryption
4. In RSA with n = 33, e = 3: find E(2) and E(3). **Answer:** 8 and 27
5. Which component of Xoar starts the user VMs? **Answer:** The Builder
6. Which Xoar components are restarted on a timer? **Answer:** NetBack and BlkBack
7. What is a VMBR? **Answer:** A rootkit that installs a malicious hypervisor below the OS
8. Name the four fair information practices. **Answer:** Notice, choice, access, security
9. Which method labels each data object with a unique mark of its owner? **Answer:** Data coloring
10. Name a centralized reputation system. **Answer:** eBay or PageRank
:::

# Quick Revision

:::panel
- Risks: traditional threats, availability, third-party data control.
- CSA top threats: abuse, insecure APIs, insiders, shared technology, hijacking, data loss, unknown risk.
- Three actors: user, service, cloud infrastructure. Six directions of attack.
- User concerns: unauthorized access, life cycle of the data, standards, audit, multitenancy, law.
- Privacy: lack of control, secondary use, proliferation, provisioning. PIA is done before building.
- Encryption for processing: homomorphic, order-preserving, searchable.
- OS policy: access control, authentication usage, cryptographic usage; trusted path.
- The VMM is smaller than an OS: about 60,000 lines and 28 hypercalls in Xen.
- Shared images: old software, SSH keys, connections, malware, deleted files.
- Xoar: permanent, boot, request-restarted and timer-restarted components.
- Terra: open-box and closed-box VMs, trusted path, attestation.
- Mobile devices: policy, MDM, authentication, encryption, separation.
- Defense: facility, network and platform security. DDoS: change aggregation tree. Data coloring. Reputation systems.
:::

# 4.6 Important Exam Questions

:::panel
1. Explain the cloud security risks and the top threats to cloud computing.
2. Explain the surfaces of attacks in a cloud environment with a neat diagram.
3. Why is security the top concern for cloud users? What should the users do?
4. What is a privacy impact assessment? Explain the PIA tool with a diagram.
5. Explain trust in cloud computing. Differentiate policy-based and reputation-based trust.
6. Explain cloud data encryption: homomorphic, order-preserving and searchable encryption.
7. Explain the security of database services in a cloud.
8. Explain operating system security and the trusted path.
9. Explain virtual machine security. Why does a VMM give better security than an OS?
10. Explain the security risks posed by shared images.
11. Explain the security risks posed by a management OS.
12. Explain Xoar with its design goals and components.
13. Explain the trusted hypervisor Terra with a neat diagram.
14. Explain mobile devices and cloud security.
15. Explain the cloud security defense strategies and the protection schemes.
16. Explain distributed defense against DDoS flooding attacks with a diagram.
17. Explain data coloring and the data lock-in problem. Explain reputation systems for data centers.
:::

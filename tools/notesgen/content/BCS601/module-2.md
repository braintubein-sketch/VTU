---
code: BCS601
subject: Cloud Computing
scheme: VTU 2022 Scheme
module: 2
title: Virtual Machines and Virtualization of Clusters and Data Centers
syllabus: Implementation levels of virtualization, virtualization structures, tools and mechanisms, virtualization of CPU, memory and I/O devices, virtual clusters and resource management, virtualization for data center automation. (Text: Kai Hwang, Geoffrey C. Fox and Jack J. Dongarra, Distributed and Cloud Computing, chapter 3: 3.1 to 3.5) 
---

# 2.1 Implementation Levels of Virtualization

**Virtualization** is a technology by which several virtual machines (VMs) are multiplexed on the same hardware. The idea is from the 1960s (IBM mainframes). Its purpose is to **share the resources among many users** and to improve the use and the flexibility of the computer. Hardware resources (CPU, memory, I/O) or software resources (OS, libraries) can be virtualized at different levels.

The main idea is to **separate the hardware from the software** for a better efficiency of the system. Virtual memory is the oldest example: a program sees much more memory than the machine really has.

## 2.1.1 Levels of virtualization implementation

A traditional computer runs one host OS made for its hardware. After virtualization, different user applications with their own **guest OS** run on the same hardware, independent of the host OS. This is done by a software layer called the **hypervisor** or **virtual machine monitor (VMM)**.

:::fig A computer before and after virtualization
type: draw
size: 460 137.4
text 110 125.4 "(a) Before" center bold size=7.6
poly 35 7 185 7 185 29 35 29 thin fill=grey
text 110 15.3 "Hardware (x86)" center size=7.4
poly 35 35 185 35 185 57 35 57 thin fill=cream
text 110 43.3 "Host operating system" center size=7.4
poly 41 64 83 64 83 88 41 88 thin fill=blue
text 62 73.4 "App" center size=7.2
poly 89 64 131 64 131 88 89 88 thin fill=blue
text 110 73.4 "App" center size=7.2
poly 137 64 179 64 179 88 137 88 thin fill=blue
text 158 73.4 "App" center size=7.2
text 345 125.4 "(b) After" center bold size=7.6
poly 250 7 440 7 440 29 250 29 thin fill=grey
text 345 15.3 "Hardware (x86)" center size=7.4
poly 250 35 440 35 440 57 250 57 thin fill=pink
text 345 43.4 "Virtualization layer (hypervisor, VMM)" center size=7.2
poly 252 63 310 63 310 81 252 81 thin fill=cream
text 281 69.6 "Guest OS 1" center size=6.8
poly 252 87 310 87 310 105 252 105 thin fill=blue
text 281 93.5 "Apps" center size=7
poly 316 63 374 63 374 81 316 81 thin fill=cream
text 345 69.6 "Guest OS 2" center size=6.8
poly 316 87 374 87 374 105 316 105 thin fill=blue
text 345 93.5 "Apps" center size=7
poly 380 63 438 63 438 81 380 81 thin fill=cream
text 409 69.6 "Guest OS 3" center size=6.8
poly 380 87 438 87 438 105 380 105 thin fill=blue
text 409 93.5 "Apps" center size=7
pline 216.0 60 216.0 109 440.0 109 dash
text 328 111.4 "virtual machines" center size=6.8
:::

The virtualization software can be placed at **five abstraction levels**.

:::fig The five levels of virtualization with examples
type: draw
size: 460 135
poly 45 107.1 235 107.1 235 128.1 45 128.1 thin fill=blue
text 140 114.9 "User-application level" center bold size=7.6
arrow 262 117.6 240 117.6 navy
text 268 112.4 "JVM, .NET CLR" left size=7.4
poly 45 83.1 235 83.1 235 104.1 45 104.1 thin fill=green
text 140 90.9 "Library (API) level" center bold size=7.6
arrow 262 93.6 240 93.6 navy
text 268 88.4 "WINE, vCUDA" left size=7.4
poly 45 59.1 235 59.1 235 80.1 45 80.1 thin fill=cream
text 140 66.9 "Operating system level" center bold size=7.6
arrow 262 69.6 240 69.6 navy
text 268 64.4 "Jail, OpenVZ, containers" left size=7.4
poly 45 35.1 235 35.1 235 56.1 45 56.1 thin fill=pink
text 140 42.9 "Hardware abstraction level" center bold size=7.6
arrow 262 45.6 240 45.6 navy
text 268 40.4 "VMware, Xen, Virtual PC" left size=7.4
poly 45 11.1 235 11.1 235 32.1 45 32.1 thin fill=lav
text 140 18.9 "Instruction set (ISA) level" center bold size=7.6
arrow 262 21.6 240 21.6 navy
text 268 16.4 "Bochs, QEMU, Crusoe" left size=7.4
arrow 22 19.6 22 119.6 navy
text 22 123 "top" center size=6.8
text 22 7 "bottom" center size=6.8
:::

**1. Instruction set architecture (ISA) level.** The ISA of one machine is **emulated** by the ISA of the host machine. For example, a program for a MIPS processor can run on an x86 host. The simple way is **code interpretation**: an interpreter changes the source instructions to target instructions one by one. One source instruction may need tens or hundreds of native instructions, so it is slow. A faster way is **dynamic binary translation**, which translates a **basic block** of instructions at a time and keeps the result for reuse. A processor-specific translation layer is added to the compiler (V-ISA). Examples: Bochs, QEMU, Crusoe, BIRD.

**2. Hardware abstraction level.** Virtualization is done directly on top of the bare hardware. It generates a virtual hardware environment for a VM and manages the real hardware (processor, memory, I/O). Many users share the hardware at the same time. Examples: **VMware, Xen, Virtual PC, Denali, L4**.

**3. Operating system level.** An abstraction layer between the traditional OS and the user applications. It creates **isolated containers** on one physical server. Each container acts like a real server. It is used in virtual hosting, where hardware is shared by many users who do not trust each other. Examples: Jail, OpenVZ, Linux VServer, Solaris Containers.

**4. Library support level.** Most applications use the APIs of user-level libraries and not long system calls. The communication link between the application and the system is controlled through **API hooks**. Examples: **WINE** (Windows applications on UNIX), **vCUDA** (GPU in a VM), WABI, LxRun, Visual MainWin.

**5. User-application level.** An application is virtualized as a VM. It is also called **process-level virtualization**. The usual way is a **high-level language (HLL) VM**: a layer that sits as an application on the OS and runs programs written for an abstract machine. Examples: **Java virtual machine (JVM), Microsoft .NET CLR**. Application isolation, sandboxing and streaming also belong here; an example is VMware ThinApp.

**Relative merits.** The numbers are from 1 (lowest) to 5 (highest).

| Level | Performance | Application flexibility | Cost of building it | Isolation of the applications |
|---|---|---|---|---|
| ISA | 1 | 5 | 3 | 3 |
| Hardware | 5 | 3 | 5 | 4 |
| OS | 5 | 2 | 3 | 2 |
| Library | 3 | 2 | 2 | 2 |
| User application | 2 | 2 | 5 | 5 |

Hardware and OS support give the best performance, but the hardware and the application levels are the most costly to build. User isolation is best at the application level. ISA-level virtualization gives the best flexibility.

## 2.1.2 VMM design requirements and providers

The VMM is a layer between the real hardware and the operating systems. It manages the hardware and gives each program the same hardware interface. Three requirements must be satisfied:

1. **Essentially identical environment:** a program should run in the VM as it runs on the original machine. Two differences are allowed: those caused by the sharing of resources and those caused by timing.
2. **Efficiency:** the programs should show at worst only a small loss of speed. So most of the virtual processor's instructions must be executed **directly by the real processor**, without the VMM. Emulators and complete interpreters are therefore not VMMs.
3. **Full control of the resources:** (a) the VMM allocates the hardware resources to the programs, (b) a program cannot use a resource that was not given to it, and (c) the VMM can take back a resource already given.

Not all processors satisfy these requirements. The x86 processor was difficult, because some of its privileged instructions did not trap. If a processor is not designed to support virtualization, the hardware must be changed; this is called **hardware-assisted virtualization**.

| VMM provider | Host CPU | Host OS | Guest OS | Architecture |
|---|---|---|---|---|
| VMware Workstation | x86, x86-64 | Windows, Linux | Windows, Linux, Solaris, FreeBSD and others | Full virtualization |
| VMware ESX Server | x86, x86-64 | No host OS | The same as VMware Workstation | Para-virtualization |
| Xen | x86, x86-64, IA-64 | NetBSD, Linux, Solaris | FreeBSD, NetBSD, Linux, Solaris, Windows XP and 2003 Server | Hypervisor |
| KVM | x86, x86-64, IA-64, S390, PowerPC | Linux | Linux, Windows, FreeBSD, Solaris | Para-virtualization |

## 2.1.3 Virtualization support at the OS level

**Why OS-level virtualization?** It is slow to start a hardware-level VM, because each VM creates its own image from the beginning. In a cloud, thousands of VMs must start at the same time. To store many VM images is also a problem, because much of their content is the same. And full virtualization at the hardware level has lower performance.

**OS-level virtualization** inserts a virtualization layer **inside an operating system**. It divides the physical resources of a machine and makes many isolated VMs within **one OS kernel**. Such a VM is called a **virtual execution environment (VE), virtual private system (VPS)** or a **container**. A VE looks like a real server: it has its own processes, file system, user accounts, network interfaces with IP addresses, routing tables and firewall rules. Different people can use different VEs, but **all of them share the same OS kernel**.

| Advantages | Disadvantages |
|---|---|
| Small start and stop cost, few resources, high scalability | All the VMs on one machine must have the **same kind of guest OS**. For example, a Windows container cannot run on a Linux host |
| The VMs and the host can **synchronize state changes** when necessary | The access to the resources must be isolated. Making a full copy for each VM is costly, so most common resources are shared and only the changed files are kept privately |

These advantages come from two mechanisms: all VMs of the same machine share one kernel, and the layer is designed so that the processes of the VMs can use as many resources of the host as possible without changing them.

**Linux and Windows.** Most OS-level systems are for Linux: **Linux vServer** and **OpenVZ**. FVM (Feather-weight VM) is a system for Windows NT. Today **Docker** uses the same idea.

## 2.1.4 Middleware support for virtualization

Library-level virtualization is also called **user-level ABI or API emulation**. It creates an execution environment to run alien programs on a platform, and not a VM to run the full OS. API call interception and remapping are the key functions.

| Middleware | Use |
|---|---|
| **WABI** | Runs Windows applications on Solaris |
| **Lxrun** | Runs Linux applications on SCO OpenServer, UnixWare |
| **WINE** | Runs Windows applications on Linux |
| **Visual MainWin** | A compiler support system to develop Windows applications with Visual Studio that run on UNIX |
| **vCUDA** | Lets a guest OS in a VM use the GPU. It intercepts the CUDA calls in the guest and sends them to the host |

**vCUDA** follows the client-server model with three components: the vCUDA library (client, in the guest OS), a virtual GPU (in the guest OS) and the vCUDA stub (server, in the host OS).

# 2.2 Virtualization Structures, Tools and Mechanisms

Before virtualization, the OS manages the hardware. After it, a virtualization layer stands between the hardware and the OS and changes portions of the real hardware into virtual hardware. Depending on the position of this layer, there are three classes: the **hypervisor architecture, para-virtualization and host-based virtualization**.

## 2.2.1 Hypervisor and the Xen architecture

The hypervisor supports hardware-level virtualization on bare metal devices. It sits directly between the hardware and the OS and gives **hypercalls** to the guest OSs. Two structures exist:

- **Micro-kernel architecture** (Microsoft Hyper-V, Xen): it includes only the basic and unchanging functions, such as the physical memory management and the processor scheduling. The device drivers and other changeable parts are outside. The code is small.
- **Monolithic architecture** (VMware ESX): it includes all these functions and the device drivers. The code is large.

**The Xen architecture.** **Xen** is an open-source hypervisor made by Cambridge University. It is a **micro-kernel hypervisor** that separates the policy from the mechanism. The Xen hypervisor implements all the mechanisms, and leaves the policy to **Domain 0**. Xen does not include any device drivers; it only gives a mechanism by which a guest OS can have direct access to the physical devices. So it stays small.

:::fig The Xen architecture: Domain 0 manages the hardware for the others
type: draw
size: 460 132.4
poly 65 7 395 7 395 27 65 27 thin fill=grey
text 230 14.3 "Hardware devices" center size=7.4
poly 65 31 395 31 395 55 65 55 thin fill=pink
text 230 40.3 "Xen hypervisor: scheduling, memory, hypercalls" center bold size=7.4
poly 72 62 172 62 172 116 72 116 thin fill=green
text 122 102.4 "Domain 0" center bold size=7.4
text 122 90.4 "control, I/O" center size=7
text 122 79.4 "device drivers" center size=7
poly 190 62 290 62 290 116 190 116 thin fill=blue
text 240 102.4 "Domain U" center bold size=7.4
text 240 90.4 "guest OS 1" center size=7
text 240 79.4 "" center size=7
poly 200 70 280 70 280 84 200 84 thin fill=white
text 240 74.6 "applications" center size=6.6
poly 298 62 398 62 398 116 298 116 thin fill=blue
text 348 102.4 "Domain U" center bold size=7.4
text 348 90.4 "guest OS 2" center size=7
text 348 79.4 "" center size=7
poly 308 70 388 70 388 84 308 84 thin fill=white
text 348 74.6 "applications" center size=6.6
text 122 120.4 "privileged" center size=7
text 294 120.4 "unprivileged user domains" center size=7
pline 80.0 62 80.0 55 red
:::

- **Domain 0 (Dom0):** the **privileged** guest OS. It is loaded first when Xen boots, without any file system driver. It has direct access to the hardware and manages the devices. It allocates and maps the hardware resources for the guest domains.
- **Domain U (DomU):** the **unprivileged** guest domains, in which the users run their applications.

**Security of Xen.** Dom0 can control all the VMs. If Dom0 is broken into, the hacker controls the whole system. So the security of Dom0 must be very strong. But it also lets the user create, copy, save, read, modify, share, migrate and **roll back** VMs as easily as a file. The state of a VM is like a **tree**: at any point the execution can go back to an old state or start a new branch. This is useful for repair, but brings new security problems.

## 2.2.2 Binary translation with full virtualization

Hardware virtualization is divided into **full virtualization** and **host-based virtualization**.

**Full virtualization.** The **noncritical instructions run directly on the hardware**, while the **critical instructions are discovered and replaced by traps into the VMM** and emulated by software. Noncritical instructions do not control the hardware or threaten the security of the system, so running them directly gives high efficiency. Both the hypervisor and the VMM approaches are full virtualization. The guest OS need **not be modified** and does not know that it is virtualized.

**Binary translation of guest OS requests using a VMM.** VMware puts the **VMM at Ring 0 and the guest OS at Ring 1**. The VMM scans the instruction stream and identifies the privileged, control-sensitive and behavior-sensitive instructions. When they are found, they are trapped into the VMM, which emulates their behaviour. The method of emulation is **binary translation**. So full virtualization = **binary translation + direct execution**.

:::fig Full virtualization: binary translation and direct execution
type: draw
size: 460 146.9
text 120 134.9 "Full virtualization" center bold size=7.6
poly 50 103 190 103 190 124 50 124 thin fill=blue
text 120 111 "User applications" center size=7
text 44 108.3 "Ring 3" right size=7
poly 50 79 190 79 190 100 50 100 thin fill=white
text 44 84.3 "Ring 2" right size=7
poly 50 55 190 55 190 76 50 76 thin fill=cream
text 120 63 "Guest OS (unmodified)" center size=7
text 44 60.3 "Ring 1" right size=7
poly 50 31 190 31 190 52 50 52 thin fill=pink
text 120 39 "VMM" center size=7
text 44 36.3 "Ring 0" right size=7
poly 50 7 190 7 190 28 50 28 thin fill=grey
text 120 15 "Host hardware" center size=7
text 44 12.3 "" right size=7
pline 190.0 113.5 214.0 113.5 214.0 17.5 194.0 17.5 green
arrow 214 17.5 191 17.5 green
text 219 86.9 "direct execution of" left size=7
text 219 77.9 "user requests" left size=7
arrow 312 53.5 193 45.5 red
poly 314 42.5 416 42.5 416 72.5 314 72.5 thin fill=white
text 365 59.3 "binary translation of" center size=7
text 365 50.7 "guest OS requests" center size=7
:::

Binary translation is slow for I/O-intensive applications. A **code cache** stores the translated hot instructions to improve the speed, but it needs more memory. On x86 the performance is about 80 to 97 percent of that of the host machine.

**Host-based virtualization.** The virtualization layer is installed **on top of the host OS**. The host OS still manages the hardware. The guest OSs run on the virtualization layer.

- **Advantages:** the user can install it without modifying the host OS, and it can use the device drivers of the host OS. It suits many host machine configurations.
- **Disadvantage:** the performance is low. When an application asks for hardware access, **four layers of mapping** are involved. If the ISA of the guest OS is different from that of the hardware, binary translation is also needed.

## 2.2.3 Para-virtualization with compiler support

**Para-virtualization needs to modify the guest OS.** A para-virtualized VM gives **special APIs** that need changes in the OS kernel. The aim is to reduce the virtualization overhead, because performance is a critical matter.

:::fig Para-virtualization: the guest OS is modified and makes hypercalls
type: draw
size: 460 146.9
text 120 134.9 "Para-virtualization" center bold size=7.6
poly 50 103 190 103 190 124 50 124 thin fill=blue
text 120 111 "User applications" center size=7
text 44 108.3 "Ring 3" right size=7
poly 50 79 190 79 190 100 50 100 thin fill=white
text 44 84.3 "Ring 2" right size=7
poly 50 55 190 55 190 76 50 76 thin fill=white
text 44 60.3 "Ring 1" right size=7
poly 50 31 190 31 190 52 50 52 thin fill=green
text 120 39 "Para-virtualized guest OS" center size=7
text 44 36.3 "Ring 0" right size=7
poly 50 7 190 7 190 28 50 28 thin fill=pink
text 120 15 "Hypervisor" center size=7
text 44 12.3 "" right size=7
pline 190.0 41.5 216.0 41.5 216.0 17.5 red
arrow 216 17.5 191 17.5 red
text 222 24.9 "hypercalls replace the instructions" left size=7
text 222 15.9 "that cannot be virtualized" left size=7
pline 190.0 113.5 206.0 113.5 206.0 51.5 green
arrow 206 51.5 191 51.5 green
text 222 86.9 "direct execution of user requests" left size=7
:::

The x86 processor has four execution rings: Ring 0, 1, 2 and 3. The lower the number, the higher the privilege. The OS runs at Ring 0 and the user applications at Ring 3. With a virtualization layer at Ring 0, the guest OS kernel has to run at Ring 1. In para-virtualization, the guest OS kernel is modified: the instructions that cannot be virtualized are **replaced by hypercalls**, which communicate directly with the hypervisor.

| | Full virtualization | Para-virtualization |
|---|---|---|
| **Guest OS** | Not modified | Modified (kernel changed) |
| **Method** | Binary translation at **run time** and direct execution | Hypercalls placed at **compile time** |
| **Compatibility** | High: any OS | Low: the OS source code must be available |
| **Performance** | Lower because of translation | Better, overhead depends on the workload |
| **Example** | VMware Workstation | Xen, KVM, VMware ESX |

**Problems of para-virtualization:** (1) compatibility and portability may be in doubt, because it must also support the unmodified OS; (2) the cost of maintaining the modified OS kernels is high; (3) the gain in performance varies greatly with the workload.

**KVM (Kernel-based VM).** It is a para-virtualization system for Linux and a part of the Linux kernel. The Linux kernel does the memory management and the scheduling, and KVM does the rest, so it is simpler than a complete hypervisor. With hardware support it can run unmodified guests such as Windows too.

**VMware ESX.** It is a VMM for bare-metal x86 servers. It has a virtualization layer, a resource manager, hardware interface components and a **service console**. The guest uses para-virtualized drivers (pvscsi and vmxnet3) for better performance.

# 2.3 Virtualization of CPU, Memory and I/O Devices

## 2.3.1 Hardware support for virtualization

Modern operating systems and processors permit several processes to run at the same time. If there were no protection, the instructions from different processes could access the hardware directly and crash the system. So all processors have at least two modes:

- **Supervisor mode:** privileged instructions can run.
- **User mode:** only unprivileged instructions can run.

In a virtualized environment it is more difficult to make the OS and the applications run correctly, because there are more layers in the machine stack. Hardware support solves it.

**Intel's hardware support.** For processor virtualization Intel gives **VT-x** (on IA-64: VT-i). It adds a privileged mode, the VMX root mode, and some instructions. It traps all the sensitive instructions in the VMM automatically. For memory virtualization there is the **EPT (extended page table)**, which translates the guest physical address to the machine address. For I/O virtualization there are **VT-d and VT-c**. AMD gives similar support with **AMD-V**.

## 2.3.2 CPU virtualization

The VM is a duplicate of a computer in which most of the instructions run on the host processor in native mode. The unprivileged instructions run directly for higher efficiency. Other **critical instructions** need care for correctness and stability. They are of three types:

| Type | Meaning | Example |
|---|---|---|
| **Privileged instructions** | They execute in a privileged mode and are **trapped** if executed outside it | HLT |
| **Control-sensitive instructions** | They try to **change the configuration** of the resources used | Loading a control register |
| **Behavior-sensitive instructions** | They behave **differently depending on the configuration** of the resources, including the load and store over virtual memory | Reading the processor flags (POPF, PUSHF) |

**Condition for virtualization.** A CPU architecture is virtualizable if it supports the ability to run the privileged and unprivileged instructions of the VM in the **user mode of the CPU while the VMM runs in the supervisor mode**. When the privileged instructions (including the control-sensitive and behavior-sensitive ones) are executed, they are trapped in the VMM. RISC architectures can be virtualized naturally because all their sensitive instructions are privileged. The x86 was not designed for it: about 10 of its sensitive instructions, such as SGDT and SMSW, are **not privileged** and cannot be trapped.

**Hardware-assisted CPU virtualization.** It simplifies the work, because full or para-virtualization is complicated. Intel and AMD add an extra mode called **privilege mode level, Ring −1**. The OS can still run at Ring 0 and the hypervisor runs at Ring −1. All privileged and sensitive instructions are trapped in the hypervisor automatically. There is no need of binary translation, and the OS runs **without modification**.

:::fig With hardware support the guest OS stays in Ring 0
type: draw
size: 460 122.9
text 120 110.9 "Hardware-assisted virtualization" center bold size=7.6
poly 50 79 190 79 190 100 50 100 thin fill=blue
text 120 87 "User applications" center size=7
text 44 84.3 "Ring 3" right size=7
poly 50 55 190 55 190 76 50 76 thin fill=cream
text 120 63 "Guest OS (unmodified)" center size=7
text 44 60.3 "Ring 0" right size=7
poly 50 31 190 31 190 52 50 52 thin fill=pink
text 120 39 "VMM (root mode)" center size=7
text 44 36.3 "Ring -1" right size=7
poly 50 7 190 7 190 28 50 28 thin fill=grey
text 120 15 "Hardware with VT-x or AMD-V" center size=7
text 44 12.3 "" right size=7
pline 190.0 65.5 216.0 65.5 216.0 41.5 red
arrow 216 41.5 191 41.5 red
text 222 54.9 "sensitive instructions trap" left size=7
text 222 45.9 "to the VMM automatically" left size=7
text 222 83.9 "direct execution of user requests" left size=7
:::

The transition from the hypervisor to the guest OS and back has a high overhead, because of the switches between the modes. So a **hybrid** approach is used in VMware: a part of the tasks is given to the hardware and the rest is done in software. Para-virtualization and hardware assistance can also be combined.

## 2.3.3 Memory virtualization

In a traditional machine the OS keeps the mapping of the **virtual memory to the machine memory** in page tables: this is a **one-stage mapping**. All modern x86 CPUs have a **memory management unit (MMU)** and a **translation look-aside buffer (TLB)** to make it fast.

In a virtual environment the physical system memory (RAM) is shared and allocated dynamically to the physical memory of the VMs. So **two stages of mapping** are needed:

1. the **guest OS** maps the **virtual memory to the physical memory** of the VM, and
2. the **VMM** maps the **physical memory to the machine memory**.

:::fig Two-stage memory mapping
type: draw
size: 460 151
text 126 139 "VM 1" center bold size=7.6
text 82 127 "process 1" center size=6.8
poly 55.5 111.1 72.5 111.1 72.5 124.1 55.5 124.1 thin fill=blue
poly 73.5 111.1 90.5 111.1 90.5 124.1 73.5 124.1 thin fill=lav
poly 91.5 111.1 108.5 111.1 108.5 124.1 91.5 124.1 thin fill=blue
text 170 127 "process 2" center size=6.8
poly 143.5 111.1 160.5 111.1 160.5 124.1 143.5 124.1 thin fill=blue
poly 161.5 111.1 178.5 111.1 178.5 124.1 161.5 124.1 thin fill=lav
poly 179.5 111.1 196.5 111.1 196.5 124.1 179.5 124.1 thin fill=blue
poly 54.5 67.1 71.5 67.1 71.5 80.1 54.5 80.1 thin fill=cream
poly 72.5 67.1 89.5 67.1 89.5 80.1 72.5 80.1 thin fill=white
poly 90.5 67.1 107.5 67.1 107.5 80.1 90.5 80.1 thin fill=white
poly 108.5 67.1 125.5 67.1 125.5 80.1 108.5 80.1 thin fill=cream
poly 126.5 67.1 143.5 67.1 143.5 80.1 126.5 80.1 thin fill=white
poly 144.5 67.1 161.5 67.1 161.5 80.1 144.5 80.1 thin fill=cream
poly 162.5 67.1 179.5 67.1 179.5 80.1 162.5 80.1 thin fill=white
poly 180.5 67.1 197.5 67.1 197.5 80.1 180.5 80.1 thin fill=cream
arrow 64 110.6 117 81.1 navy
arrow 82 110.6 63 81.1 navy
arrow 152 110.6 189 81.1 navy
arrow 188 110.6 153 81.1 navy
text 326 139 "VM 2" center bold size=7.6
text 282 127 "process 1" center size=6.8
poly 255.5 111.1 272.5 111.1 272.5 124.1 255.5 124.1 thin fill=blue
poly 273.5 111.1 290.5 111.1 290.5 124.1 273.5 124.1 thin fill=lav
poly 291.5 111.1 308.5 111.1 308.5 124.1 291.5 124.1 thin fill=blue
text 370 127 "process 2" center size=6.8
poly 343.5 111.1 360.5 111.1 360.5 124.1 343.5 124.1 thin fill=blue
poly 361.5 111.1 378.5 111.1 378.5 124.1 361.5 124.1 thin fill=lav
poly 379.5 111.1 396.5 111.1 396.5 124.1 379.5 124.1 thin fill=blue
poly 254.5 67.1 271.5 67.1 271.5 80.1 254.5 80.1 thin fill=cream
poly 272.5 67.1 289.5 67.1 289.5 80.1 272.5 80.1 thin fill=white
poly 290.5 67.1 307.5 67.1 307.5 80.1 290.5 80.1 thin fill=white
poly 308.5 67.1 325.5 67.1 325.5 80.1 308.5 80.1 thin fill=cream
poly 326.5 67.1 343.5 67.1 343.5 80.1 326.5 80.1 thin fill=white
poly 344.5 67.1 361.5 67.1 361.5 80.1 344.5 80.1 thin fill=cream
poly 362.5 67.1 379.5 67.1 379.5 80.1 362.5 80.1 thin fill=white
poly 380.5 67.1 397.5 67.1 397.5 80.1 380.5 80.1 thin fill=cream
arrow 264 110.6 317 81.1 navy
arrow 282 110.6 263 81.1 navy
arrow 352 110.6 389 81.1 navy
arrow 388 110.6 353 81.1 navy
poly 50.5 17.1 67.5 17.1 67.5 30.1 50.5 30.1 thin fill=white
poly 68.5 17.1 85.5 17.1 85.5 30.1 68.5 30.1 thin fill=green
poly 86.5 17.1 103.5 17.1 103.5 30.1 86.5 30.1 thin fill=white
poly 104.5 17.1 121.5 17.1 121.5 30.1 104.5 30.1 thin fill=white
poly 122.5 17.1 139.5 17.1 139.5 30.1 122.5 30.1 thin fill=green
poly 140.5 17.1 157.5 17.1 157.5 30.1 140.5 30.1 thin fill=white
poly 158.5 17.1 175.5 17.1 175.5 30.1 158.5 30.1 thin fill=green
poly 176.5 17.1 193.5 17.1 193.5 30.1 176.5 30.1 thin fill=white
poly 194.5 17.1 211.5 17.1 211.5 30.1 194.5 30.1 thin fill=white
poly 212.5 17.1 229.5 17.1 229.5 30.1 212.5 30.1 thin fill=green
poly 230.5 17.1 247.5 17.1 247.5 30.1 230.5 30.1 thin fill=white
poly 248.5 17.1 265.5 17.1 265.5 30.1 248.5 30.1 thin fill=white
poly 266.5 17.1 283.5 17.1 283.5 30.1 266.5 30.1 thin fill=green
poly 284.5 17.1 301.5 17.1 301.5 30.1 284.5 30.1 thin fill=white
poly 302.5 17.1 319.5 17.1 319.5 30.1 302.5 30.1 thin fill=green
poly 320.5 17.1 337.5 17.1 337.5 30.1 320.5 30.1 thin fill=white
poly 338.5 17.1 355.5 17.1 355.5 30.1 338.5 30.1 thin fill=white
poly 356.5 17.1 373.5 17.1 373.5 30.1 356.5 30.1 thin fill=green
poly 374.5 17.1 391.5 17.1 391.5 30.1 374.5 30.1 thin fill=white
poly 392.5 17.1 409.5 17.1 409.5 30.1 392.5 30.1 thin fill=green
arrow 63 66.6 77 31.1 red
arrow 117 66.6 131 31.1 red
arrow 153 66.6 167 31.1 red
arrow 189 66.6 275 31.1 red
arrow 263 66.6 221 31.1 red
arrow 317 66.6 311 31.1 red
arrow 353 66.6 365 31.1 red
arrow 389 66.6 401 31.1 red
text 40 112 "virtual" right size=6.8
text 40 68 "physical" right size=6.8
text 40 18 "machine" right size=6.8
text 228 95 "guest OS" center size=6.8
text 228 49 "" center size=7.2
text 232 7 "blue arrows: page tables of the guest OS; red arrows: mapping by the VMM" center size=6.8
:::

The guest OS cannot access the machine memory directly. The VMM maps the guest physical memory to the real machine memory.

**Shadow page table.** Each page table of a guest OS has a separate page table in the VMM, called the **shadow page table**. It maps the virtual address **directly to the machine address**, so the two levels of translation are avoided on every access. The TLB hardware uses it. When the guest OS changes its page table, the VMM updates the shadow page table. The cost is high in performance and in memory, because there is one table for each process.

**Nested page table (EPT).** The processor does the second stage of translation **in hardware**. The guest page table changes the virtual address to the guest physical address, and the **EPT** changes the guest physical address to the machine address. If the entry is not found in the EPT TLB, the CPU walks through the tables. The VMM no longer has to keep shadow page tables.

:::note Example 1 (Memory references with EPT)
**Question.** In a two-level scheme the guest page table has 4 levels and the EPT also has 4 levels. How many memory references can a TLB miss need? Compare it with a shadow page table of 4 levels.

**Solution.** Each of the 4 guest levels gives a guest physical address, which must be translated by the EPT (4 references) before the guest entry is read (1 reference): 4 × 5 = 20. The final guest physical address needs one more EPT walk: 4. Total = **24 references**.

With a shadow page table only 4 references are needed, but every change of the guest page table costs an exit to the VMM. So a large TLB is very important for EPT.
:::

## 2.3.4 I/O virtualization

I/O virtualization manages the **routing of I/O requests between the virtual devices and the shared physical hardware**. There are three ways.

:::fig Three ways of I/O virtualization
type: draw
size: 460 126.4
text 76 114.4 "(a) Full emulation" center bold size=7.2
poly 30 89 122 89 122 105 30 105 thin fill=blue
text 76 94.6 "guest OS, driver" center size=6.6
poly 30 56 122 56 122 82 30 82 thin fill=pink
text 76 70.9 "device emulation" center size=6.6
text 76 62.3 "in the VMM" center size=6.6
poly 30 33 122 33 122 49 30 49 thin fill=cream
text 76 38.6 "device driver" center size=6.6
poly 30 7 122 7 122 23 30 23 thin fill=grey
text 76 12.6 "physical device" center size=6.6
arrow 76 89 76 83 navy
arrow 76 56 76 50 navy
arrow 76 33 76 24 navy
text 232 114.4 "(b) Split driver (Xen)" center bold size=7.2
poly 154 82 226 82 226 104 154 104 thin fill=green
text 190 90.6 "Domain 0" center size=6.6
poly 240 82 312 82 312 104 240 104 thin fill=blue
text 276 90.6 "Domain U" center size=6.6
poly 154 59 226 59 226 75 154 75 thin fill=green
text 190 64.6 "backend driver" center size=6.6
poly 240 59 312 59 312 75 240 75 thin fill=blue
text 276 64.6 "frontend driver" center size=6.6
arrow 239 67 227 67 red
poly 154 33 312 33 312 49 154 49 thin fill=pink
text 233 38.6 "hypervisor, shared memory" center size=6.6
poly 154 7 312 7 312 23 154 23 thin fill=grey
text 233 12.6 "physical device" center size=6.6
arrow 168 58 168 24 navy
text 394 114.4 "(c) Direct I/O" center bold size=7.2
poly 348 83 440 83 440 103 348 103 thin fill=blue
text 394 90.6 "guest OS, driver" center size=6.6
poly 348 39 440 39 440 55 348 55 thin fill=pink
text 394 44.6 "hypervisor" center size=6.6
poly 348 7 440 7 440 23 348 23 thin fill=grey
text 394 12.6 "physical device" center size=6.6
pline 440.0 93 452.0 93 452.0 15 red
arrow 452 15 441 15 red
:::

| Way | How it works | Remarks |
|---|---|---|
| **Full device emulation** | All the functions of a well-known device (enumeration, identification, interrupts, DMA) are **copied in software** in the VMM and act as a virtual device. The I/O requests of the guest OS are trapped in the VMM | Works with any guest OS, but it is slow |
| **Para-virtualization** (split driver model, Xen) | It has a **frontend driver** in Domain U and a **backend driver** in Domain 0. They talk through a block of shared memory. The frontend takes the I/O requests of the guest; the backend manages the real devices and multiplexes the I/O data of the VMs | Better performance, but a higher CPU overhead |
| **Direct I/O** | The VM accesses the device **directly** | Near-native performance without high CPU cost, mainly used for network cards of mainframes; many challenges for commodity hardware |

**Hardware support for I/O.** **Intel VT-d** supports the remapping of I/O DMA transfers and device interrupts. **Self-virtualized I/O (SV-IO)** uses the rich resources of a multicore processor: all tasks of virtualizing one device are put in SV-IO. It defines one **virtual interface (VIF)** for every kind of virtual device. A VIF has two message queues, one for outgoing and one for incoming messages, and a unique ID.

## 2.3.5 Virtualization in multicore processors

Virtualizing a multicore processor is more complicated than a single-core one. Two difficulties are: (1) application programs must be **parallelized** to use all the cores fully, and (2) the software must **assign the tasks to the cores** explicitly.

- **Physical versus virtual processor cores.** A method by Wells and others lets the hardware designers give an abstraction of the processor cores. It hides the low-level details of the cores. **Virtual CPUs (VCPUs)** can be more in number than the physical cores, and a VCPU can move from one core to another, or be suspended when no core is free.
- **Virtual hierarchy.** In a many-core chip, a **two-level cache hierarchy** can be built over the physical tiles. Each VM works in a cluster of cores that is near to its data. At the first level, each VM keeps its cache misses within its own cluster; the second level is a globally shared memory for all VMs. This gives **space sharing** of the cores and isolation between the VMs.

# 2.4 Virtual Clusters and Resource Management

A **physical cluster** is a collection of servers (physical machines) joined by a physical network such as a LAN. A **virtual cluster** is built with VMs that are installed at distributed servers from one or more physical clusters. The VMs are joined logically by a **virtual network** across several physical networks.

## 2.4.1 Physical versus virtual clusters

:::fig Four virtual clusters over three physical clusters
type: draw
size: 460 130
poly 31 7 149 7 149 27 31 27 thin fill=grey
text 90 14.5 "Physical cluster 1" center size=7
line 30 45 150 45 thin
poly 37 31 67 31 67 43 37 43 thin fill=cream
text 52 34.8 "server" center size=6
poly 75 31 105 31 105 43 75 43 thin fill=cream
text 90 34.8 "server" center size=6
poly 113 31 143 31 143 43 113 43 thin fill=cream
text 128 34.8 "server" center size=6
poly 171 7 289 7 289 27 171 27 thin fill=grey
text 230 14.5 "Physical cluster 2" center size=7
line 170 45 290 45 thin
poly 177 31 207 31 207 43 177 43 thin fill=cream
text 192 34.8 "server" center size=6
poly 215 31 245 31 245 43 215 43 thin fill=cream
text 230 34.8 "server" center size=6
poly 253 31 283 31 283 43 253 43 thin fill=cream
text 268 34.8 "server" center size=6
poly 311 7 429 7 429 27 311 27 thin fill=grey
text 370 14.5 "Physical cluster 3" center size=7
line 310 45 430 45 thin
poly 317 31 347 31 347 43 317 43 thin fill=cream
text 332 34.8 "server" center size=6
poly 355 31 385 31 385 43 355 43 thin fill=cream
text 370 34.8 "server" center size=6
poly 393 31 423 31 423 43 393 43 thin fill=cream
text 408 34.8 "server" center size=6
poly 24 57.5 52 57.5 52 72.5 24 72.5 thin fill=blue
text 38 62.7 "VM" center size=6.4
poly 56 57.5 84 57.5 84 72.5 56 72.5 thin fill=blue
text 70 62.7 "VM" center size=6.4
poly 88 57.5 116 57.5 116 72.5 88 72.5 thin fill=green
text 102 62.7 "VM" center size=6.4
poly 120 57.5 148 57.5 148 72.5 120 72.5 thin fill=green
text 134 62.7 "VM" center size=6.4
poly 170 57.5 198 57.5 198 72.5 170 72.5 thin fill=blue
text 184 62.7 "VM" center size=6.4
poly 202 57.5 230 57.5 230 72.5 202 72.5 thin fill=green
text 216 62.7 "VM" center size=6.4
poly 234 57.5 262 57.5 262 72.5 234 72.5 thin fill=pink
text 248 62.7 "VM" center size=6.4
poly 266 57.5 294 57.5 294 72.5 266 72.5 thin fill=pink
text 280 62.7 "VM" center size=6.4
poly 312 57.5 340 57.5 340 72.5 312 72.5 thin fill=pink
text 326 62.7 "VM" center size=6.4
poly 344 57.5 372 57.5 372 72.5 344 72.5 thin fill=lav
text 358 62.7 "VM" center size=6.4
poly 376 57.5 404 57.5 404 72.5 376 72.5 thin fill=lav
text 390 62.7 "VM" center size=6.4
poly 408 57.5 436 57.5 436 72.5 408 72.5 thin fill=green
text 422 62.7 "VM" center size=6.4
poly 35 106 125 106 125 124 35 124 thin fill=blue
text 80 112.5 "Virtual cluster 1" center size=7
line 80 106 38 73 thin
line 80 106 70 73 thin
line 80 106 184 73 thin
poly 135 106 225 106 225 124 135 124 thin fill=green
text 180 112.5 "Virtual cluster 2" center size=7
line 180 106 102 73 thin
line 180 106 134 73 thin
line 180 106 216 73 thin
line 180 106 422 73 thin
poly 237 106 327 106 327 124 237 124 thin fill=pink
text 282 112.5 "Virtual cluster 3" center size=7
line 282 106 248 73 thin
line 282 106 280 73 thin
line 282 106 326 73 thin
poly 339 106 429 106 429 124 339 124 thin fill=lav
text 384 112.5 "Virtual cluster 4" center size=7
line 384 106 358 73 thin
line 384 106 390 73 thin
:::

**Properties of a virtual cluster:**

- The nodes can be physical or virtual machines. VMs with **different OSs** can run on the same physical node.
- A VM runs with a guest OS, which is often different from the host OS.
- The purpose of using VMs is to **consolidate** many functions on the same server. This raises the use of the servers and the flexibility.
- VMs can be **copied (replicated)** on many servers for parallelism, fault tolerance and disaster recovery.
- The **size (number of nodes)** of a virtual cluster can grow or shrink dynamically, like the overlay network of a P2P system.
- The failure of a physical node may disable some VMs, but the failure of a VM does not pull down the host system.

**Three critical design issues of virtual clusters:** (1) **live migration of VMs**, (2) **memory and file migration**, and (3) **dynamic deployment** of virtual clusters.

**Fast deployment and effective scheduling.** Deployment means (1) to construct and distribute the software stack (OS, libraries, applications) to a physical node in the cluster as fast as possible, and (2) to switch the runtime environment quickly from one user's virtual cluster to another's. When a user stops using the system, the virtual cluster should shut down or suspend quickly to save resources (**green computing**).

**High-performance virtual storage.** The template VM can be distributed to several physical hosts. To save disk space, the changed parts of a VM are kept as separate data blocks. Every block has a **hash value**, so the same blocks in many VMs need not be stored again. The users have their own profile blocks, and a changed block is newly created.

**Four steps to deploy a group of VMs on a cluster:**

1. **Prepare the disk image.** A **template** is a disk image with a preinstalled OS. The user chooses a proper one and makes a copy, in COW (copy on write) format.
2. **Configure the VMs:** a name, disk image, network setting, CPU and memory.
3. **Choose the destination nodes.** The strategy decides the best host; the aim is to balance the workload in the whole network.
4. **Execute the VM deployment** command on every host node.

## 2.4.2 Live VM migration steps and performance effects

In a cluster with host and guest systems, if a VM fails, its role can be taken over by another VM on a different node. So the VM has to be migrated, with the least effect on the users.

**Four ways to manage a virtual cluster:** (1) a **guest-based manager**, which sits in a guest system (example: openMosix, Sun's Oasis); (2) a **host-based manager** on the host systems, which supervises the guests and restarts them (VMware HA); (3) an **independent cluster manager** on both host and guest systems; (4) an **integrated cluster manager** on both, which can tell the difference between the virtualized and physical resources.

**States of a VM:** **inactive, active, paused and suspended**. An *inactive* VM is defined but not powered on; an *active* VM performs a real task; a *paused* VM is instantiated but waits; a *suspended* VM has its state and machine file stored on the disk.

Live migration should have **three properties**: low **downtime**, low use of the **network bandwidth**, and a reasonable **total migration time**.

:::fig Live migration: the VM stops only for a short time
type: draw
size: 460 101
arrow 20 21.6 446 21.6 thin
text 446 7 "time" right size=7
poly 20 28.6 86 28.6 86 66.6 20 66.6 thin fill=lav
text 53 49.5 "start," center size=6.6
text 53 40.9 "reserve" center size=6.6
poly 86 28.6 206 28.6 206 66.6 86 66.6 thin fill=blue
text 146 49.5 "round 1: copy all" center size=6.6
text 146 40.9 "memory pages" center size=6.6
poly 206 28.6 262 28.6 262 66.6 206 66.6 thin fill=blue
text 234 49.5 "round 2:" center size=6.6
text 234 40.9 "dirty pages" center size=6.6
poly 262 28.6 300 28.6 300 66.6 262 66.6 thin fill=blue
text 281 49.5 "round" center size=6.6
text 281 40.9 "3, 4 .." center size=6.6
poly 300 28.6 350 28.6 350 66.6 300 66.6 thin fill=pink
text 325 49.5 "stop" center size=6.6
text 325 40.9 "and copy" center size=6.6
poly 350 28.6 440 28.6 440 66.6 350 66.6 thin fill=green
text 395 49.5 "commit, activate" center size=6.6
text 395 40.9 "on the new host" center size=6.6
line 300 75.6 300 87.6 red
line 350 75.6 350 87.6 red
arrow 300 81.6 350 81.6 red
arrow 350 81.6 300 81.6 red
text 325 89 "downtime" center bold size=7
text 158 77 "precopy: the VM runs on host A" center size=7.2
text 398 77 "VM runs on host B" center size=7.2
line 20 17.6 20 25.6 thin
line 300 17.6 300 25.6 thin
line 350 17.6 350 25.6 thin
:::

**Steps of live migration:**

| Step | What happens |
|---|---|
| **0 and 1. Start the migration** | The VM to be moved and the destination host are decided, by the administrator or automatically by a strategy such as load balancing or server consolidation. Resources are reserved on the destination |
| **2. Transfer the memory** | The whole memory is copied to the destination. Then the pages changed (**dirty pages**) in the last round are sent again and again in rounds, until the dirty part is small. The VM **continues to run** during this phase. This is **precopy** |
| **3. Suspend the VM and copy the last portion** | The VM is stopped for a very short time. The last dirty pages and the CPU and network state are sent. This is the **downtime**; it should be as short as possible, often below 100 ms |
| **4 and 5. Commit and activate the new host** | The VM is restored on the destination. The network connection is redirected to the new host, and the VM continues. The original VM is removed from the source |

**Performance effect.** In an experiment with a web server, the throughput was 870 Mbps. During the first precopy of about 62 seconds it fell to 765 Mbps, and for about 10 seconds of the next rounds to 694 Mbps. The downtime was only **165 ms**. So the clients hardly noticed the migration.

:::note Example 2 (Precopy rounds)
**Question.** A VM has 4 GB of memory. The network carries 1 GB per second. The program changes the memory at 0.2 GB per second. Find the data sent in the first four rounds and the downtime if the VM is stopped after the fourth round.

**Solution.** In every round the time = data/1 GB/s, and the new dirty data = 0.2 × time.

Round 1: 4 GB, 4 s. Round 2: 0.8 GB, 0.8 s. Round 3: 0.16 GB, 0.16 s. Round 4: 0.032 GB, 0.032 s. Dirty data now: 0.0064 GB.

Stop and copy 0.0064 GB: downtime = **6.4 ms**. Total time = 4 + 0.8 + 0.16 + 0.032 + 0.0064 = **about 5 s**. If the VM is stopped and copied at once without precopy, the downtime is 4 s. Precopy works only when the dirty rate is less than the network rate.
:::

## 2.4.3 Migration of memory, files and network resources

- **Memory migration.** The memory can be from a few hundred megabytes to several gigabytes. The **Internet Suspend-Resume (ISR)** technique uses the fact that the suspended and the resumed state have much in common (temporal locality). The files are represented as a tree of small subfiles, and only the **changed files** are sent. In the **precopy** approach all pages are first transferred, and then only the modified pages. In the **postcopy** approach all memory pages are sent only **once** during the whole migration, after the VM is started at the destination; the total time falls but the downtime is higher.
- **File system migration.** Every VM needs a consistent view of the file system at every host. A simple way is to give each VM its own **virtual disk** and transport it with the other states, but this is slow for large disks. A better way is a **global file system** across all the machines, so that no file has to be copied. In **smart copying** the VMM uses spatial locality and sends only the difference between the two file systems. In **proactive state transfer** the VMM predicts the destination and sends the data earlier.
- **Network migration.** A migrating VM should keep **all open connections** without the help of the original host. So each VM has its own **virtual IP address** (and may have its own MAC address). When the source and the destination are on the same switched LAN, the VMM sends an unsolicited **ARP reply** to all: "this IP address has moved to a new location". The peers then send the next packets to the new place.
- **Live migration in Xen.** Xen supports live migration with precopy and compression. The migration daemons in Domain 0 do the work. Shadow page tables trace the modified pages (**dirty bitmap**).

## 2.4.4 Dynamic deployment of virtual clusters

| Project | Objective | Result |
|---|---|---|
| **Cluster-on-Demand (COD)**, Duke University | Dynamic resource allocation with a virtual cluster management system | Sharing of VMs by several virtual clusters, using the Sun Grid Engine |
| **Cellular Disco**, Stanford | To deploy a virtual cluster on a shared-memory multiprocessor | VMs over several processors under a VMM called Cellular Disco |
| **VIOLIN**, Purdue | Multiple VM clustering to prove the advantage of dynamic adaptation | Shorter execution time of applications that run on VIOLIN with adaptation |
| **GRAAL**, INRIA in France | Performance of parallel algorithms in Xen-enabled virtual clusters | 75 percent of the maximum performance with 30 percent of the resources free |

# 2.5 Virtualization for Data Center Automation

**Data center automation** means that a huge volume of hardware, software and database resources can be **allocated dynamically to millions of Internet users at the same time**, with guaranteed QoS and low cost. Google, Yahoo, Amazon, Microsoft, HP, Apple and IBM have spent billions of dollars on it.

## 2.5.1 Server consolidation in data centers

A data center runs two kinds of workloads: **chatty workloads**, which burst at some point and return to silence (a web video service used in the evening), and **noninteractive workloads**, which need no human effort after they are submitted (HPC). Enough resources must be reserved for the peak. So most of the servers are **underused**, and hardware, space, power and management cost are wasted.

**Server consolidation** improves the low use of the hardware by **reducing the number of physical servers**. Virtualization-based consolidation is the most powerful: it consolidates at a much smaller size than a whole physical server.

:::fig Server consolidation with virtual machines
type: draw
size: 460 127
text 92 115 "Before: four servers" center bold size=7.4
text 360 115 "After: one server" center bold size=7.4
poly 12 24.6 48 24.6 48 94.6 12 94.6 thin fill=white
poly 12 24.6 48 24.6 48 31.6 12 31.6 thin fill=pink
text 30 7 "10%" center size=7
text 30 97 "S1" center size=7
poly 54 24.6 90 24.6 90 94.6 54 94.6 thin fill=white
poly 54 24.6 90 24.6 90 35.1 54 35.1 thin fill=pink
text 72 7 "15%" center size=7
text 72 97 "S2" center size=7
poly 96 24.6 132 24.6 132 94.6 96 94.6 thin fill=white
poly 96 24.6 132 24.6 132 30.2 96 30.2 thin fill=pink
text 114 7 "8%" center size=7
text 114 97 "S3" center size=7
poly 138 24.6 174 24.6 174 94.6 138 94.6 thin fill=white
poly 138 24.6 174 24.6 174 33 138 33 thin fill=pink
text 156 7 "12%" center size=7
text 156 97 "S4" center size=7
arrow 186 59.6 246 59.6 navy
text 216 65 "consolidate" center size=7
poly 275 24.6 325 24.6 325 94.6 275 94.6 thin fill=white
poly 275 24.7 325 24.7 325 38.5 275 38.5 thin fill=pink
text 300 29.3 "S1" center size=6.4
poly 275 38.7 325 38.7 325 59.5 275 59.5 thin fill=blue
text 300 46.8 "S2" center size=6.4
poly 275 59.7 325 59.7 325 70.7 275 70.7 thin fill=green
text 300 62.9 "S3" center size=6.4
poly 275 70.9 325 70.9 325 87.5 275 87.5 thin fill=cream
text 300 76.9 "S4" center size=6.4
text 300 7 "45% and more" center size=7
text 336 71 "three servers can be" left size=7.2
text 336 61 "switched off: less power," left size=7.2
text 336 51 "space and cooling" left size=7.2
:::

**Benefits:**

- Better use of the hardware: many underused servers become a few servers. Backup and disaster recovery are easier.
- **Agile provisioning and deployment** of resources: the images of the guest OS are cloned and reused.
- **Lower total cost of ownership:** fewer new servers, a smaller data center, less power and cooling.
- **Availability and business continuity:** the crash of a guest OS has no effect on the host or on the other guests. VMs can be moved easily because they do not know the hardware below.

**Automation needs scheduling at many levels:** at the VM level, the server level and the data center level. **Dynamic CPU allocation** based on VM utilization and application-level QoS is a good method. A two-level resource management scheme uses a **local controller** in each VM and a **global controller** in each server.

## 2.5.2 Virtual storage management

In system virtualization, "virtual storage" means the storage managed by the VMMs and the guest OSs. The data is of two kinds: **VM images** and **application data**. The storage must be isolated for each VM, because there are thousands of VMs, and the images of these VMs would flood the data center.

**Parallax** is a distributed storage system made for virtualization. It gives each VM a **virtual disk (VDI)**. The storage features that were in expensive equipment are moved to a **federation of storage VMs** (storage appliance VM) on the same physical hosts. All the VDIs share a block device; the physical disks are shared by the cluster, and commodity disks can be used. Parallax can take many snapshots at high speed.

## 2.5.3 Cloud operating systems for virtualized data centers

A data center must be virtualized to serve as a cloud. **Virtual infrastructure (VI) managers** create VMs and group them in virtual clusters.

| VI manager | License and platform | Hypervisor | Public cloud interface |
|---|---|---|---|
| **Nimbus** | Apache v2, Linux | Xen, KVM | EC2, WSRF |
| **Eucalyptus** | BSD, Linux | Xen, KVM | EC2 |
| **OpenNebula** | Apache v2, Linux | Xen, KVM | EC2, ElasticHosts |
| **vSphere 4** | Proprietary, Linux and Windows | VMware ESX, ESXi | VMware vCloud partners |

**Eucalyptus** is open-source software to support **IaaS private clouds**. It manages VMs, virtual networking and (through Walrus) storage.

:::fig Eucalyptus: cloud, group and instance managers
type: draw
size: 460 125
poly 170 97 290 97 290 119 170 119 thin fill=pink
text 230 105.3 "Cloud manager (CM)" center bold size=7.4
text 40 102.4 "users" center size=7.2
arrow 58 108 168 108 navy
line 230 97 130 81 navy
poly 70 60 190 60 190 80 70 80 thin fill=cream
text 130 67.4 "Group manager (GM)" center size=7.2
line 130 60 70 44 navy
poly 45 24 95 24 95 44 45 44 thin fill=green
text 70 31.5 "IM" center size=7
poly 45 7 95 7 95 21 45 21 thin fill=blue
text 70 11.6 "VMs" center size=6.6
line 130 60 130 44 navy
poly 105 24 155 24 155 44 105 44 thin fill=green
text 130 31.5 "IM" center size=7
poly 105 7 155 7 155 21 105 21 thin fill=blue
text 130 11.6 "VMs" center size=6.6
line 130 60 190 44 navy
poly 165 24 215 24 215 44 165 44 thin fill=green
text 190 31.5 "IM" center size=7
poly 165 7 215 7 215 21 165 21 thin fill=blue
text 190 11.6 "VMs" center size=6.6
line 230 97 330 81 navy
poly 270 60 390 60 390 80 270 80 thin fill=cream
text 330 67.4 "Group manager (GM)" center size=7.2
line 330 60 270 44 navy
poly 245 24 295 24 295 44 245 44 thin fill=green
text 270 31.5 "IM" center size=7
poly 245 7 295 7 295 21 245 21 thin fill=blue
text 270 11.6 "VMs" center size=6.6
line 330 60 330 44 navy
poly 305 24 355 24 355 44 305 44 thin fill=green
text 330 31.5 "IM" center size=7
poly 305 7 355 7 355 21 305 21 thin fill=blue
text 330 11.6 "VMs" center size=6.6
line 330 60 390 44 navy
poly 365 24 415 24 415 44 365 44 thin fill=green
text 390 31.5 "IM" center size=7
poly 365 7 415 7 415 21 365 21 thin fill=blue
text 390 11.6 "VMs" center size=6.6
:::

- **Instance manager (IM):** controls the start, inspection and end of the VM instances on its host.
- **Group manager (GM):** collects information about the instance managers, schedules the VM execution and manages the virtual network.
- **Cloud manager (CM):** the entry point for users and administrators. It asks the group managers about the resources and takes the scheduling decisions.

**VMware vSphere 4** is a **commercial cloud operating system**. It creates and manages large pools of CPU, memory, storage and network. It has two functional parts: **infrastructure services** (vCompute with ESX, ESXi and DRS; vStorage with VMFS; vNetwork) and **application services** (availability: VMotion, HA, fault tolerance, data recovery; security: vShield; scalability: DRS and hot add). The **vCenter** gives the management interface.

## 2.5.4 Trust management in virtualized data centers

A VMM changes the architecture of the computer. It gives a layer of software between the OS and the hardware. The VM is **encapsulated**: its entire state is a file that can be moved or copied. This gives a new challenge in security. If a VM is rolled back, an old problem may return: a reused random number, a password list that was changed, or a patch that is lost. When the VMM is safe and runs with a privileged guest OS, **the VMM is the base of the security**. A hacker who enters the VMM or the management VM puts the whole system in danger.

**VM-based intrusion detection.** An **intrusion** is an unauthorized access to a computer from local or network users. An **intrusion detection system (IDS)** is built on the OS and works on the characteristics of intrusion actions. There are two usual types:

| Type | Place | Strength and weakness |
|---|---|---|
| **HIDS** (host-based) | On the monitored system | Sees everything inside, but when the host is attacked the IDS is also in danger |
| **NIDS** (network-based) | On the network | Is safe from the host attack, but cannot find fake actions inside the host |

**A VM-based IDS** joins both advantages. It **isolates the guest VMs on the same hardware**. Even if some VMs are attacked, they do not affect the other VMs, like a NIDS. And a VMM **monitors and audits the access requests** to the hardware and system software, like a HIDS. It can be built in two ways: (1) the IDS is an independent process in each VM or in a **high-privileged VM** on the VMM; (2) the IDS is **integrated into the VMM**, with the same privilege to access the hardware as the VMM.

:::fig Intrusion detection in a separate virtual machine
type: draw
size: 460 117.4
poly 50 7 410 7 410 25 50 25 thin fill=grey
text 230 13.4 "Hardware" center size=7.2
poly 50 28 410 28 410 52 50 52 thin fill=pink
text 120 34.4 "VMM" center bold size=7.4
poly 210 32 370 32 370 48 210 48 thin fill=white
text 290 37.6 "policy module, event monitor" center size=6.8
poly 57 58 139 58 139 102 57 102 thin fill=blue
text 98 81.8 "guest VM 1" center size=7
text 98 73.2 "applications" center size=7
arrow 98 58 98 53 navy
poly 155 58 237 58 237 102 155 102 thin fill=blue
text 196 81.8 "guest VM 2" center size=7
text 196 73.2 "applications" center size=7
arrow 196 58 196 53 navy
poly 255 58 405 58 405 102 255 102 thin fill=green
text 330 87.4 "high-privileged VM" center bold size=7.2
poly 265 65 395 65 395 81 265 81 thin fill=white
text 330 70.7 "IDS: policy engine, signatures" center size=6.4
arrow 330 53 330 58 red
text 330 105.4 "safe even if a guest is attacked" center size=6.8
:::

The VM-based IDS has a **policy engine** and a **policy module**. The policy framework can monitor the events in different guest VMs through an OS interface library.

**Honeypots and honeynets.** A **honeypot** is a purposely defective system that simulates an OS to cheat and monitor the actions of an attacker. It can be physical or virtual. A guest OS and the applications on it make a VM, and the host OS and the VMM must be protected from the attacks of the virtual honeypot.

:::note Common mistakes in this module
- Saying that para-virtualization runs an unmodified guest OS. The guest OS kernel must be modified; full virtualization runs it unmodified.
- Mixing up Domain 0 and Domain U in Xen. Domain 0 is the privileged one and holds the device drivers.
- Writing that the hypervisor runs over a host OS always. Only in host-based virtualization there is a host OS below.
- Forgetting the second stage of mapping in memory virtualization. The guest maps virtual to physical, and the VMM maps physical to machine memory.
- Writing that precopy stops the VM during the whole transfer. The VM runs during the rounds and is stopped only for the last part.
- Saying that containers have their own kernels. All of them share the kernel of the host.
- Leaving out the frontend and the backend driver in the para-virtualized I/O model.
- Exchanging HIDS and NIDS. HIDS is on the host, NIDS watches the network.
:::

# 2.6 Practice (with answers)

:::panel
1. At which level does the JVM virtualize? **Answer:** User-application level
2. WINE is an example of which level? **Answer:** Library support level
3. In which ring does the hypervisor run with hardware assistance? **Answer:** Ring −1
4. Which page table maps the virtual address directly to the machine address? **Answer:** The shadow page table
5. Which Xen domain has the backend driver? **Answer:** Domain 0
6. A VM has 2 GB of memory, the network gives 1 GB/s and the dirty rate is 0.5 GB/s. How much data is sent in the second round? **Answer:** 1 GB
7. Name the three properties wanted in live migration. **Answer:** Low downtime, low bandwidth use, reasonable total time
8. Which copy method sends every page only once? **Answer:** Postcopy
9. What does the VMM send on a LAN so that others learn the new place of a VM? **Answer:** An ARP reply
10. Which part of Eucalyptus is the entry point for the users? **Answer:** The cloud manager
:::

# Quick Revision

:::panel
- Virtualization: many VMs on the same hardware through a hypervisor (VMM).
- Five levels: ISA, hardware, OS, library, user application.
- VMM requirements: same environment, small loss of speed, full control of resources.
- OS level: containers that share one kernel. Fast start, but the same kind of OS for all.
- Micro-kernel hypervisor: Xen, Hyper-V. Monolithic: VMware ESX. Xen: Dom0 is privileged, DomU is the user domain.
- Full virtualization: binary translation + direct execution, guest OS unmodified.
- Para-virtualization: guest kernel modified, hypercalls.
- Hardware assistance: Intel VT-x, Ring −1; EPT for memory; VT-d for I/O.
- Critical instructions: privileged, control-sensitive, behavior-sensitive.
- Memory: two stages of mapping; shadow page table or EPT.
- I/O: full emulation, split driver (frontend, backend), direct I/O.
- Live migration: start, precopy rounds, stop and copy, commit, activate.
- Data center: server consolidation, Parallax storage, cloud OS (Nimbus, Eucalyptus, OpenNebula, vSphere), VM-based IDS.
:::

# 2.7 Important Exam Questions

:::panel
1. What is virtualization? Explain the five implementation levels of virtualization with examples.
2. Explain the design requirements of a VMM. Compare the VMM providers.
3. Explain OS-level virtualization with its advantages and disadvantages.
4. Explain the Xen architecture with a neat diagram. What is the role of Domain 0?
5. Explain full virtualization with binary translation and host-based virtualization.
6. Explain para-virtualization. Compare it with full virtualization.
7. Explain CPU virtualization and hardware-assisted virtualization.
8. Explain memory virtualization with the two-stage mapping, shadow page tables and EPT.
9. Explain the ways of I/O virtualization with a diagram.
10. Differentiate physical and virtual clusters. Explain the properties of virtual clusters.
11. Explain the steps of live migration of a VM with a neat diagram.
12. Explain the migration of memory, files and network resources.
13. What is server consolidation? Explain its benefits in data centers.
14. Explain the cloud operating systems Eucalyptus and vSphere.
15. Explain VM-based intrusion detection and trust management in virtualized data centers.
:::

---
code: BCS303
subject: Operating Systems
scheme: VTU 2022 Scheme
module: 5
title: File System, Secondary Storage and Protection
syllabus: File System, Implementation of File System: File system: File concept; Access methods; Directory and Disk structure; File system mounting; File sharing; Implementing File system: File system structure; File system implementation; Directory implementation; Allocation methods; Free space management. Secondary Storage Structure, Protection: Mass storage structures; Disk structure; Disk attachment; Disk scheduling; Disk management; Protection: Goals of protection, Principles of protection, Domain of protection, Access matrix. (Text book 1: Silberschatz, Galvin, Gagne, Operating System Principles, 8th edition: 10.1 to 10.5, 11.1 to 11.5, 12.1 to 12.5, 14.1 to 14.4)
---

# 5.1 File Concept

A **file** is a **named collection of related information** that is recorded on secondary storage. To the user it is the smallest unit of logical secondary storage: data cannot be written to secondary storage unless they are in a file. A file is a sequence of bits, bytes, lines or records whose meaning is defined by its creator and user.

## 5.1.1 File attributes

- **Name:** the only information kept in human-readable form.
- **Identifier:** a unique number that identifies the file within the file system.
- **Type:** needed for systems that support different types of files.
- **Location:** a pointer to the device and to the position of the file on it.
- **Size:** the current size in bytes, words or blocks.
- **Protection:** who can read, write, execute.
- **Time, date and user identification:** creation, last modification, last use.

This information is kept in the **directory structure**, which is also on secondary storage.

## 5.1.2 File operations

1. **Create:** find space for the file and make an entry in the directory.
2. **Write:** a system call with the name of the file and the information. The system keeps a **write pointer**.
3. **Read:** a system call with the name and the place in memory for the next block. A **read pointer** is kept. Usually one **current-file-position pointer** is used for both.
4. **Reposition (file seek):** the pointer is set to a given value. No actual I/O is needed.
5. **Delete:** release all the file space and erase the directory entry.
6. **Truncate:** erase the contents but keep the attributes; the length is reset to zero.

Other operations, such as append, rename and copy, can be built from these.

To avoid searching the directory for every operation, most systems require **open()** before the first use. The OS keeps a small **open-file table**. Two levels are used:

- **Per-process table:** the files that the process has open, with the current file pointer and the access rights.
- **System-wide table:** process-independent information: location on the disk, access dates, file size and the **file-open count** (number of processes that have the file open). When the count reaches zero, the entry is removed.

Some systems also provide **file locks**. A **shared lock** can be held by several processes at the same time (like a reader lock). An **exclusive lock** can be held by only one (like a writer lock). A lock may be **mandatory** (enforced by the OS) or **advisory**.

## 5.1.3 File types and file structure

The type is often shown by the **extension** of the file name:

| File type | Usual extension | Function |
|---|---|---|
| Executable | exe, com, bin | Ready-to-run machine-language program |
| Object | obj, o | Compiled machine language, not linked |
| Source code | c, cc, java, asm | Source code in various languages |
| Batch | bat, sh | Commands to the command interpreter |
| Text | txt, doc | Text data, documents |
| Library | lib, a, so, dll | Libraries of routines |
| Archive | zip, tar | Related files grouped into one file |
| Multimedia | mp3, mpeg, avi | Audio or audio-video information |

UNIX considers each file to be a sequence of 8-bit bytes and does not interpret them. Some systems support several file structures, which makes the OS larger.

**Internal structure.** The disk works in fixed-size **physical blocks**. **Packing** a number of logical records into a physical block is the common solution. All file systems suffer from **internal fragmentation**: a part of the last block is wasted. The larger the block, the greater the waste.

:::note Example 1 (packing and wasted space)
A block has 2048 bytes. (a) How many logical records of 128 bytes fit in a block? (b) How many blocks does a file of 10300 bytes need, and how much is wasted?
(a) 2048/128 = **16 records**. (b) 10300/2048 = 5.03, so **6 blocks** = 12288 bytes. Wasted: 12288 − 10300 = **1988 bytes**.
:::

# 5.2 Access Methods

**1. Sequential access.** The information is processed **in order, one record after the other**. It is the most common method, used by editors and compilers. The operations are `read next`, `write next` and `reset` (go to the beginning). It is based on a **tape model**.

**2. Direct (relative) access.** The file is a numbered sequence of blocks or records that can be read or written **in any order**. It is based on a **disk model**. The operations are `read n`, `write n`, or `position to n` followed by `read next`. The number n is a **relative block number**, counted from the beginning of the file. Databases are often of this type.

**3. Other methods: index.** An **index** is built for the file. It has pointers to the various blocks. To find a record we search the index and then use the pointer. For a large file the index itself may be too large to keep in memory, so an index for the index file is made. IBM's **indexed sequential-access method (ISAM)** uses a small master index that points to disk blocks of a secondary index, which points to the actual file blocks.

:::fig Sequential access, and an index with a relative file
type: draw
size: 460 191
text 230 179 "(a) sequential access" center bold size=7.2
poly 61 137.6 89 137.6 89 153.6 61 153.6 thin fill=blue
text 75 143.2 "0" center size=6.8
poly 89 137.6 117 137.6 117 153.6 89 153.6 thin fill=blue
text 103 143.2 "1" center size=6.8
poly 117 137.6 145 137.6 145 153.6 117 153.6 thin fill=blue
text 131 143.2 "2" center size=6.8
poly 145 137.6 173 137.6 173 153.6 145 153.6 thin fill=blue
text 159 143.2 "3" center size=6.8
poly 173 137.6 201 137.6 201 153.6 173 153.6 thin fill=blue
text 187 143.2 "4" center size=6.8
poly 201 137.6 229 137.6 229 153.6 201 153.6 thin fill=white
text 215 143.2 "5" center size=6.8
poly 229 137.6 257 137.6 257 153.6 229 153.6 thin fill=white
text 243 143.2 "6" center size=6.8
poly 257 137.6 285 137.6 285 153.6 257 153.6 thin fill=white
text 271 143.2 "7" center size=6.8
poly 285 137.6 313 137.6 313 153.6 285 153.6 thin fill=white
text 299 143.2 "8" center size=6.8
poly 313 137.6 341 137.6 341 153.6 313 153.6 thin fill=white
text 327 143.2 "9" center size=6.8
poly 341 137.6 369 137.6 369 153.6 341 153.6 thin fill=white
text 355 143.2 "10" center size=6.8
poly 369 137.6 397 137.6 397 153.6 369 153.6 thin fill=white
text 383 143.2 "11" center size=6.8
arrow 201 125.6 201 136.6 navy
text 201 117 "current position" center bold size=6.8
arrow 190 163.6 70 163.6 navy
text 130 168 "reset (rewind)" center size=6.8
arrow 212 163.6 270 163.6 navy
text 276 161 "read next, write next" left size=6.8
text 230 95 "(b) index and relative file" center bold size=7.2
poly 73 64.1 127 64.1 127 79.1 73 79.1 thin fill=blue
text 100 69.2 "Arun" center size=6.8
poly 127 64.1 159 64.1 159 79.1 127 79.1 thin fill=blue
text 143 69.2 "0" center bold size=6.8
poly 73 49.1 127 49.1 127 64.1 73 64.1 thin fill=cream
text 100 54.2 "Bhavya" center size=6.8
poly 127 49.1 159 49.1 159 64.1 127 64.1 thin fill=cream
text 143 54.2 "1" center bold size=6.8
poly 73 34.1 127 34.1 127 49.1 73 49.1 thin fill=green
text 100 39.2 "Chetan" center size=6.8
poly 127 34.1 159 34.1 159 49.1 127 49.1 thin fill=green
text 143 39.2 "2" center bold size=6.8
poly 73 19.1 127 19.1 127 34.1 73 34.1 thin fill=pink
text 100 24.2 "Deepa" center size=6.8
poly 127 19.1 159 19.1 159 34.1 127 34.1 thin fill=pink
text 143 24.2 "3" center bold size=6.8
text 100 82 "name" center italic size=6.4
text 146 82 "record" center italic size=6.4
poly 275 64.1 405 64.1 405 79.1 275 79.1 thin fill=blue
text 340 69.2 "Arun, 1BT23CS004" center size=6.8
arrow 160 71.6 273 71.6 navy
poly 275 49.1 405 49.1 405 64.1 275 64.1 thin fill=cream
text 340 54.2 "Bhavya, 1BT23CS011" center size=6.8
arrow 160 56.6 273 56.6 navy
poly 275 34.1 405 34.1 405 49.1 275 49.1 thin fill=green
text 340 39.2 "Chetan, 1BT23CS019" center size=6.8
arrow 160 41.6 273 41.6 navy
poly 275 19.1 405 19.1 405 34.1 275 34.1 thin fill=pink
text 340 24.2 "Deepa, 1BT23CS027" center size=6.8
arrow 160 26.6 273 26.6 navy
text 122 7 "index file" center bold size=7
text 340 7 "relative file" center bold size=7
:::

| Point | Sequential access | Direct access |
|---|---|---|
| Order | One record after another | Any order |
| Model | Tape | Disk |
| Operations | read next, write next | read n, write n |
| Use | Editors, compilers | Databases, large files |

:::note Example 2 (simulation of sequential access)
How is sequential access simulated on a direct-access file? Keep a variable `cp` (current position).
| Sequential access | Direct access |
|---|---|
| `reset` | `cp = 0;` |
| `read next` | `read cp; cp = cp + 1;` |
| `write next` | `write cp; cp = cp + 1;` |
The reverse, direct access on a sequential file, is very inefficient.
:::

# 5.3 Directory and Disk Structure

A disk can be used entirely for one file system, or be divided into **partitions**. A part of a disk with a file system is a **volume**. Each volume has a **device directory** (volume table of contents) with the name, location, size and type of all files on it.

**Operations on a directory:** search for a file; create a file; delete a file; list the directory; rename a file; traverse the file system.

## 5.3.1 Single-level directory

All files are in the **same directory**. It is simple, but all files must have **unique names**, which is difficult when there are many files or more than one user.

## 5.3.2 Two-level directory

Each user has a **user file directory (UFD)**. When a user logs in, the **master file directory (MFD)** is searched. It is indexed by the user name and points to the UFD of the user. Different users may have files with the same name. The disadvantage is that users are isolated and cannot cooperate easily. A user name and a file name define a **path name**, such as `/user2/test`. System files are kept in a special directory. The sequence of directories searched for a file is the **search path**.

:::fig Single-level and two-level directories
type: draw
size: 460 137
text 100 125 "(a) single-level directory" center bold size=7.2
poly 11 95.6 49 95.6 49 111.6 11 111.6 thin fill=blue
text 30 101.2 "notes" center size=6.8
poly 49 95.6 87 95.6 87 111.6 49 111.6 thin fill=blue
text 68 101.2 "lab" center size=6.8
poly 87 95.6 125 95.6 125 111.6 87 111.6 thin fill=blue
text 106 101.2 "quiz" center size=6.8
poly 125 95.6 163 95.6 163 111.6 125 111.6 thin fill=blue
text 144 101.2 "marks" center size=6.8
arrow 30 94.6 30 73.6 navy
arrow 68 94.6 68 73.6 navy
arrow 106 94.6 106 73.6 navy
arrow 144 94.6 144 73.6 navy
circle 30 67.6 5 thin fill=grey
circle 68 67.6 5 thin fill=grey
circle 106 67.6 5 thin fill=grey
circle 144 67.6 5 thin fill=grey
text 87 51 "files" center italic size=6.8
text 335 125 "(b) two-level directory" center bold size=7.2
poly 265 95.6 335 95.6 335 111.6 265 111.6 thin fill=pink
text 300 101.2 "user 1" center size=6.8
poly 335 95.6 405 95.6 405 111.6 335 111.6 thin fill=pink
text 370 101.2 "user 2" center size=6.8
text 258 101 "MFD" right bold size=7
poly 208 51.6 244 51.6 244 67.6 208 67.6 thin fill=blue
text 226 57.2 "notes" center size=6.8
poly 244 51.6 280 51.6 280 67.6 244 67.6 thin fill=blue
text 262 57.2 "lab" center size=6.8
poly 280 51.6 316 51.6 316 67.6 280 67.6 thin fill=blue
text 298 57.2 "test" center size=6.8
poly 338 51.6 374 51.6 374 67.6 338 67.6 thin fill=cream
text 356 57.2 "notes" center size=6.8
poly 374 51.6 410 51.6 410 67.6 374 67.6 thin fill=cream
text 392 57.2 "quiz" center size=6.8
poly 410 51.6 446 51.6 446 67.6 410 67.6 thin fill=cream
text 428 57.2 "test" center size=6.8
arrow 300 94.6 264 69.1 navy
arrow 370 94.6 390 69.1 navy
text 203 57 "UFD" right bold size=7
arrow 226 50.6 226 29.6 navy
arrow 262 50.6 262 29.6 navy
arrow 298 50.6 298 29.6 navy
arrow 356 50.6 356 29.6 navy
arrow 392 50.6 392 29.6 navy
arrow 428 50.6 428 29.6 navy
circle 226 23.6 5 thin fill=grey
circle 262 23.6 5 thin fill=grey
circle 298 23.6 5 thin fill=grey
circle 356 23.6 5 thin fill=grey
circle 392 23.6 5 thin fill=grey
circle 428 23.6 5 thin fill=grey
text 327 7 "files: the same name may be used by both users" center italic size=6.8
:::

## 5.3.3 Tree-structured directories

The tree has a **root directory**, and every file has a unique path name. A directory contains files or subdirectories. One bit in each entry shows whether it is a file (0) or a subdirectory (1). Each process has a **current directory**.

- **Absolute path name:** begins at the root: `/cse/notes/os/mod1`.
- **Relative path name:** begins at the current directory: `os/mod1`, if the current directory is `/cse/notes`.

To delete a directory, some systems require it to be **empty**. Others, such as `rm -r` in UNIX, delete all its files and subdirectories. This is convenient but dangerous.

:::fig Tree-structured directory (circles are files)
type: draw
size: 460 185.4
text 230 173.4 "root /" center bold size=7.2
poly 155 152 205 152 205 168 155 168 thin fill=pink
text 180 157.6 "cse" center size=6.8
poly 205 152 255 152 255 168 205 168 thin fill=pink
text 230 157.6 "ece" center size=6.8
poly 255 152 305 152 305 168 255 168 thin fill=pink
text 280 157.6 "bin" center size=6.8
poly 47 110 93 110 93 126 47 126 thin fill=blue
text 70 115.6 "notes" center size=6.8
poly 93 110 139 110 139 126 93 126 thin fill=blue
text 116 115.6 "lab" center size=6.8
poly 225 110 267 110 267 126 225 126 thin fill=blue
text 246 115.6 "list" center size=6.8
poly 267 110 309 110 309 126 267 126 thin fill=blue
text 288 115.6 "data" center size=6.8
poly 349 110 391 110 391 126 349 126 thin fill=blue
text 370 115.6 "sort" center size=6.8
poly 391 110 433 110 433 126 391 126 thin fill=blue
text 412 115.6 "copy" center size=6.8
arrow 180 151 93 127 navy
arrow 230 151 260 127 navy
arrow 280 151 386 127 navy
poly 20 68 60 68 60 84 20 84 thin fill=cream
text 40 73.6 "os" center size=6.8
poly 60 68 100 68 100 84 60 84 thin fill=cream
text 80 73.6 "ds" center size=6.8
arrow 70 109 60 85 navy
poly 140 68 180 68 180 84 140 84 thin fill=cream
text 160 73.6 "p1.c" center size=6.8
poly 180 68 220 68 220 84 180 84 thin fill=cream
text 200 73.6 "p2.c" center size=6.8
arrow 116 109 178 85 navy
poly 6 28 46 28 46 44 6 44 thin fill=green
text 26 33.6 "mod1" center size=6.8
poly 46 28 86 28 86 44 46 44 thin fill=green
text 66 33.6 "mod2" center size=6.8
arrow 40 67 44 45 navy
poly 118 28 158 28 158 44 118 44 thin fill=green
text 138 33.6 "mod1" center size=6.8
arrow 80 67 136 45 navy
arrow 246 109 246 96 navy
arrow 288 109 288 96 navy
arrow 370 109 370 96 navy
arrow 412 109 412 96 navy
circle 246 90 5 thin fill=grey
circle 288 90 5 thin fill=grey
circle 370 90 5 thin fill=grey
circle 412 90 5 thin fill=grey
arrow 160 67 160 58 navy
arrow 200 67 200 58 navy
circle 160 52 5 thin fill=grey
circle 200 52 5 thin fill=grey
arrow 26 27 26 18 navy
arrow 66 27 66 18 navy
arrow 138 27 138 18 navy
circle 26 12 5 thin fill=grey
circle 66 12 5 thin fill=grey
circle 138 12 5 thin fill=grey
text 330 39.4 "/cse/notes/os/mod1" center bold size=7.2
text 330 27.4 "an absolute path name" center italic size=6.8
:::

## 5.3.4 Acyclic-graph directories

A tree does not allow the sharing of files. An **acyclic graph** (a graph with no cycles) allows directories to **share subdirectories and files**. The same file may be in two directories, and only one actual file exists. Sharing is implemented by a **link** (a pointer to another file) or by duplicating the information about the file in both directories.

- A file may have several absolute path names (**aliasing**).
- **Deletion:** with **symbolic links**, the links are left when the file is deleted, and the user finds later that the file is gone (a **dangling pointer**). With **hard links**, a **reference count** is kept in the file, and the file is deleted when the count is 0.

## 5.3.5 General graph directory

If links are added to a tree without care, a **cycle** may appear. Then a search may go on for ever, and a reference count may not be 0 although the file cannot be reached. **Garbage collection** is needed: it traverses the entire file system, marks everything that can be accessed, and frees the rest. It is very time consuming, so acyclic graphs are easier to work with.

:::fig Acyclic-graph and general graph directories
type: draw
size: 460 151
text 100 139 "(a) acyclic graph" center bold size=7.2
poly 58 109.6 102 109.6 102 125.6 58 125.6 thin fill=pink
text 80 115.2 "anu" center size=6.8
poly 102 109.6 146 109.6 146 125.6 102 125.6 thin fill=pink
text 124 115.2 "ravi" center size=6.8
poly 8 65.6 52 65.6 52 81.6 8 81.6 thin fill=blue
text 30 71.2 "notes" center size=6.8
poly 52 65.6 96 65.6 96 81.6 52 81.6 thin fill=blue
text 74 71.2 "share" center size=6.8
poly 118 65.6 162 65.6 162 81.6 118 81.6 thin fill=blue
text 140 71.2 "share" center size=6.8
poly 162 65.6 206 65.6 206 81.6 162 81.6 thin fill=blue
text 184 71.2 "lab" center size=6.8
arrow 80 108.6 54 83.1 navy
arrow 124 108.6 160 83.1 navy
arrow 30 64.6 30 42.6 navy
arrow 74 64.6 102 31.1 navy
arrow 140 64.6 110 31.1 red
arrow 184 64.6 184 42.6 navy
circle 30 36.6 5 thin fill=grey
circle 184 36.6 5 thin fill=grey
circle 106 24.6 5 thin fill=grey
text 106 7 "one shared file" center italic size=6.8
text 345 139 "(b) general graph" center bold size=7.2
poly 298 109.6 342 109.6 342 125.6 298 125.6 thin fill=pink
text 320 115.2 "anu" center size=6.8
poly 342 109.6 386 109.6 386 125.6 342 125.6 thin fill=pink
text 364 115.2 "ravi" center size=6.8
poly 258 65.6 302 65.6 302 81.6 258 81.6 thin fill=blue
text 280 71.2 "old" center size=6.8
poly 302 65.6 346 65.6 346 81.6 302 81.6 thin fill=blue
text 324 71.2 "notes" center size=6.8
poly 368 65.6 412 65.6 412 81.6 368 81.6 thin fill=blue
text 390 71.2 "mail" center size=6.8
poly 412 65.6 456 65.6 456 81.6 412 81.6 thin fill=blue
text 434 71.2 "lab" center size=6.8
arrow 320 108.6 304 83.1 navy
arrow 364 108.6 410 83.1 navy
arrow 324 64.6 324 42.6 navy
circle 324 36.6 5 thin fill=grey
circle 390 36.6 5 thin fill=grey
circle 434 36.6 5 thin fill=grey
arrow 390 64.6 390 42.6 navy
arrow 434 64.6 434 42.6 navy
pline 280 64.6 280 47.6 244 47.6 244 117.6 red
arrow 244 117.6 297 117.6 red
text 300 13 "cycle: old points back to the directory anu" center italic size=6.8
:::

| Structure | Advantage | Disadvantage |
|---|---|---|
| **Single-level** | Simple | Unique names needed, no grouping |
| **Two-level** | Same name for different users, fast search | No grouping by a user, isolation |
| **Tree** | Grouping, efficient search | No sharing |
| **Acyclic graph** | Sharing of files and directories | Aliases, dangling pointers |
| **General graph** | Most flexible | Cycles; garbage collection needed |

# 5.4 File-System Mounting

A file system must be **mounted** before it can be available to the processes on the system. The OS is given the name of the device and the **mount point**, the location in the file structure where the file system is to be attached. Typically it is an **empty directory**.

1. The OS checks that the device contains a **valid file system**: the device driver reads the device directory and checks the format.
2. The OS notes in its directory structure that a file system is mounted at the mount point.

For example, if a file system with home directories is mounted at `/home`, the directory `jane` in it is accessed as `/home/jane`. Mac OS X searches for a file system on a disk when it finds the disk, and mounts it automatically. Windows gives each device a **drive letter**. In UNIX the mount commands are explicit, or listed in a configuration file.

:::fig Mounting a volume at /home
type: draw
size: 460 137
text 80 125 "(a) existing system" center bold size=7.2
poly 60 97.6 100 97.6 100 113.6 60 113.6 thin fill=pink
text 80 103.1 "/" center size=7
poly 25 57.6 65 57.6 65 73.6 25 73.6 thin fill=blue
text 45 63.1 "bin" center size=7
poly 95 57.6 135 57.6 135 73.6 95 73.6 thin fill=cream
text 115 63.1 "home" center size=7
line 80 97.6 45 73.6 navy
line 80 97.6 115 73.6 navy
text 115 47 "mount point" center italic size=6.6
text 230 125 "(b) unmounted volume" center bold size=7.2
poly 210 97.6 250 97.6 250 113.6 210 113.6 thin fill=green
text 230 103.1 "/" center size=7
poly 180 57.6 220 57.6 220 73.6 180 73.6 thin fill=green
text 200 63.1 "jane" center size=7
poly 240 57.6 280 57.6 280 73.6 240 73.6 thin fill=green
text 260 63.1 "amit" center size=7
line 230 97.6 200 73.6 navy
line 230 97.6 260 73.6 navy
text 380 125 "(c) after mounting at /home" center bold size=7.2
poly 360 97.6 400 97.6 400 113.6 360 113.6 thin fill=pink
text 380 103.1 "/" center size=7
poly 325 57.6 365 57.6 365 73.6 325 73.6 thin fill=blue
text 345 63.1 "bin" center size=7
poly 395 57.6 435 57.6 435 73.6 395 73.6 thin fill=cream
text 415 63.1 "home" center size=7
poly 365 17.6 405 17.6 405 33.6 365 33.6 thin fill=green
text 385 23.1 "jane" center size=7
poly 416 17.6 456 17.6 456 33.6 416 33.6 thin fill=green
text 436 23.1 "amit" center size=7
line 380 97.6 345 73.6 navy
line 380 97.6 415 73.6 navy
line 415 57.6 385 33.6 navy
line 415 57.6 436 33.6 navy
text 385 7 "/home/jane" center italic size=6.6
:::

# 5.5 File Sharing

**Multiple users.** Most systems use the concepts of **owner (user)** and **group**. The owner can change the attributes and grant access. The group is a subset of users who can share access to the file. The owner ID and group ID are stored with the other attributes.

**Remote file systems.** Files are shared through a network:

- manual transfer with programs such as **ftp**, with anonymous or authenticated access;
- a **distributed file system (DFS)**, in which remote directories are visible from a local machine;
- the **World Wide Web**.

In the **client-server model** the machine with the files is the **server** and the machine that wants access is the **client**. In UNIX, **NFS** authenticates by the network information of the client. **Distributed information systems** (naming services), such as DNS, NIS, Active Directory and LDAP, give a unified access to the information needed for remote computing.

**Failure modes.** Remote file systems have more failure modes, such as a network failure or a server crash. Recovery needs **state information** on both client and server. A **stateless** protocol (NFS version 3) carries all the information needed in each request.

**Consistency semantics** specify when modifications of data by one user are seen by other users:

- **UNIX semantics:** writes to an open file are visible **immediately** to other users that have the file open.
- **Session semantics (Andrew file system):** writes are not visible immediately to others. After the file is closed, the changes are visible only in **sessions that start later**.
- **Immutable-shared-files semantics:** once a file is declared shared by its creator, it **cannot be modified**.

# 5.6 File-System Structure

Disks are suitable for storing files, because a block can be **rewritten in place**, and any block can be accessed directly. Transfers between memory and disk are made in units of **blocks**. The file system is generally composed of many levels:

:::fig Layered file system
type: draw
size: 460 165
poly 55 142 205 142 205 159 55 159 thin fill=white
text 130 147.8 "application programs" center bold size=7.4
text 218 147.9 "open(), read(), write()" left size=7
poly 55 115 205 115 205 132 55 132 thin fill=pink
text 130 120.8 "logical file system" center bold size=7.4
text 218 120.9 "metadata, directories, FCB, protection" left size=7
arrow 130 142 130 132.5 navy
poly 55 88 205 88 205 105 55 105 thin fill=cream
text 130 93.8 "file-organization module" center bold size=7.4
text 218 93.9 "logical to physical block, free space" left size=7
arrow 130 115 130 105.5 navy
poly 55 61 205 61 205 78 55 78 thin fill=green
text 130 66.8 "basic file system" center bold size=7.4
text 218 66.9 "generic read and write commands, buffers" left size=7
arrow 130 88 130 78.5 navy
poly 55 34 205 34 205 51 55 51 thin fill=blue
text 130 39.8 "I/O control" center bold size=7.4
text 218 39.9 "device drivers, interrupt handlers" left size=7
arrow 130 61 130 51.5 navy
poly 55 7 205 7 205 24 55 24 thin fill=grey
text 130 12.8 "devices" center bold size=7.4
text 218 12.9 "disk" left size=7
arrow 130 34 130 24.5 navy
:::

- **I/O control:** device drivers and interrupt handlers transfer information between memory and disk. The driver translates commands such as "read block 540" into hardware instructions.
- **Basic file system:** issues generic commands to the driver to read and write physical blocks. It also manages the memory buffers and caches.
- **File-organization module:** knows the files and their **logical and physical blocks**, and translates logical block addresses to physical ones. It includes the free-space manager.
- **Logical file system:** manages the **metadata**: all the file-system structure except the contents of the files. It manages the directory structure and the file-control blocks, and is responsible for protection and security.

A **file-control block (FCB)** (an **inode** in UNIX) contains information about the file: ownership, permissions and the location of the contents.

Layering minimizes the duplication of code, but it can add overhead. Examples of file systems: UFS (UNIX), FAT, FAT32 and NTFS (Windows), ISO 9660 (CD-ROM), ext3 (Linux).

# 5.7 File-System Implementation

**On-disk structures**

- **Boot control block** (per volume): information needed to boot an OS from the volume. Usually the first block. Called boot block in UFS and partition boot sector in NTFS.
- **Volume control block** (per volume): number of blocks, block size, free-block count and pointers. Called **superblock** in UFS and master file table in NTFS.
- **Directory structure** (per file system).
- **FCB** (per file).

**In-memory structures** (loaded at mount time, discarded at dismount)

- a **mount table** with information about each mounted volume;
- a **directory-structure cache** with recently accessed directories;
- the **system-wide open-file table**, with a copy of the FCB of each open file;
- the **per-process open-file table**, with a pointer to the entry in the system-wide table;
- buffers for blocks that are being read or written.

**To create a file** the logical file system allocates a new FCB, reads the directory into memory, updates it with the new file name and FCB, and writes it back.

**To open a file** `open()` passes the name to the logical file system:

1. The system-wide open-file table is searched, to see if the file is already in use. If it is, a per-process entry is made that points to it.
2. Otherwise the directory is searched. The FCB is copied into the system-wide table.
3. An entry is made in the per-process table. `open()` returns a pointer to this entry. It is called a **file descriptor** in UNIX and a **file handle** in Windows.

When a process closes the file, the per-process entry is removed and the open count is decremented.

:::fig In-memory structures for open() and read()
type: draw
size: 460 249
line 126 137.6 126 225.6 dash
line 330 137.6 330 225.6 dash
text 20 237 "(a) opening a file" left bold size=7.2
text 66 133 "user space" center italic size=6.8
text 228 133 "kernel memory" center italic size=6.8
text 395 133 "secondary storage" center italic size=6.8
line 126 11.6 126 99.6 dash
line 330 11.6 330 99.6 dash
text 20 111 "(b) reading a file" left bold size=7.2
text 66 7 "user space" center italic size=6.8
text 228 7 "kernel memory" center italic size=6.8
text 395 7 "secondary storage" center italic size=6.8
poly 24 174.6 108 174.6 108 192.6 24 192.6 thin fill=blue
text 66 181.1 "open(file name)" center size=7
poly 182 168.6 274 168.6 274 198.6 182 198.6 thin fill=cream
text 228 185.4 "directory" center size=7
text 228 176.8 "structure" center size=7
poly 350 190.6 440 190.6 440 208.6 350 208.6 thin fill=grey
text 395 197.2 "directory structure" center size=6.8
poly 350 154.6 440 154.6 440 172.6 350 172.6 thin fill=green
text 395 161.2 "file-control block" center size=6.8
arrow 109 183.6 181 183.6 navy
arrow 275 187.6 349 198.6 navy
arrow 275 179.6 349 165.6 navy
poly 18 48.6 102 48.6 102 66.6 18 66.6 thin fill=blue
text 60 55.1 "read(index)" center size=7
poly 139 69.6 205 69.6 205 79.6 139 79.6 thin fill=white
poly 139 56.6 205 56.6 205 69.6 139 69.6 thin fill=blue
text 172 60.7 "index" center size=6.6
poly 139 36.6 205 36.6 205 56.6 139 56.6 thin fill=white
poly 241 61.6 307 61.6 307 79.6 241 79.6 thin fill=white
poly 241 48.6 307 48.6 307 61.6 241 61.6 thin fill=green
text 274 52.7 "FCB" center size=6.6
poly 241 36.6 307 36.6 307 48.6 241 48.6 thin fill=white
text 172 27.6 "per-process" center size=6.4
text 172 19 "open-file table" center size=6.4
text 274 27.6 "system-wide" center size=6.4
text 274 19 "open-file table" center size=6.4
arrow 103 60.6 138 62.6 navy
arrow 206 62.6 240 55.6 navy
poly 350 66.6 440 66.6 440 84.6 350 84.6 thin fill=grey
text 395 73.2 "data blocks" center size=6.8
poly 350 30.6 440 30.6 440 48.6 350 48.6 thin fill=green
text 395 37.2 "file-control block" center size=6.8
arrow 308 57.6 349 73.6 navy
arrow 308 52.6 349 40.6 navy
:::

**Partitions and mounting.** A partition can be **raw** (no file system, used for swap space or databases) or **cooked** (with a file system). Boot information is stored in a separate partition with its own format. The **root partition**, with the kernel, is mounted at boot time.

**Virtual file systems (VFS).** An OS must support several types of file systems at the same time. The implementation has three layers: the **file-system interface** (open, read, write, close); the **VFS layer**; and the actual file-system types and the remote protocols. The VFS layer:

1. separates generic operations from their implementation with a clean interface;
2. represents a file uniquely throughout a network by a structure called a **vnode**.

:::fig Schematic view of a virtual file system
type: draw
size: 460 156
poly 145 132 315 132 315 150 145 150 thin fill=pink
text 230 138.3 "file-system interface" center bold size=7.4
arrow 230 131.5 230 115 navy
poly 145 96 315 96 315 114 145 114 thin fill=cream
text 230 102.3 "VFS interface" center bold size=7.4
poly 33 50 137 50 137 76 33 76 thin fill=blue
text 85 64.8 "local file system" center size=7
text 85 56.2 "type 1" center size=7
arrow 85 49.5 85 37 navy
ellipse 85 28 22 7 thin
line 63 28 63 14 navy
line 107 28 107 14 navy
ellipse 85 14 22 7 thin
text 115 18.4 "disk" left size=7
poly 178 50 282 50 282 76 178 76 thin fill=blue
text 230 64.8 "local file system" center size=7
text 230 56.2 "type 2" center size=7
arrow 230 49.5 230 37 navy
ellipse 230 28 22 7 thin
line 208 28 208 14 navy
line 252 28 252 14 navy
ellipse 230 14 22 7 thin
text 260 18.4 "disk" left size=7
poly 323 50 427 50 427 76 323 76 thin fill=blue
text 375 64.8 "remote file system" center size=7
text 375 56.2 "type 1 (NFS)" center size=7
arrow 375 49.5 375 37 navy
poly 330 14 420 14 420 34 330 34 thin fill=green
text 375 21.4 "network" center size=7.2
arrow 200 95.5 100 77 navy
arrow 230 95.5 230 77 navy
arrow 260 95.5 360 77 navy
:::

# 5.8 Directory Implementation

- **Linear list** of file names with pointers to the data blocks. It is simple to program but **slow**: finding a file needs a linear search. To create a file, the directory is searched to be sure that no file has the same name. A sorted list allows a binary search, but it must be kept sorted. A cache of recently used directory information helps.
- **Hash table.** A hash value is computed from the file name, and it gives a pointer to the name in the linear list. It greatly **decreases the search time**. Difficulties: **collisions** (two names hash to the same location) and the generally **fixed size** of the hash table. A chained-overflow hash table, in which each entry is a linked list, can be used.

# 5.9 Allocation Methods

How is disk space allocated to files, so that it is used effectively and files can be accessed quickly?

## 5.9.1 Contiguous allocation

Each file occupies a **set of contiguous blocks**. The directory entry holds the address of the **first block and the length**. If a file starts at block b and is n blocks long, it occupies b, b + 1, ..., b + n − 1.

:::fig Contiguous allocation of disk space
type: draw
size: 460 105.9
poly 19 73 41 73 41 88 19 88 thin fill=white
text 30 78.1 "0" center size=6.6
poly 49 73 71 73 71 88 49 88 thin fill=white
text 60 78.1 "1" center size=6.6
poly 79 73 101 73 101 88 79 88 thin fill=blue
text 90 78.1 "2" center bold size=6.6
poly 109 73 131 73 131 88 109 88 thin fill=blue
text 120 78.1 "3" center bold size=6.6
poly 139 73 161 73 161 88 139 88 thin fill=blue
text 150 78.1 "4" center bold size=6.6
poly 169 73 191 73 191 88 169 88 thin fill=white
text 180 78.1 "5" center size=6.6
poly 199 73 221 73 221 88 199 88 thin fill=white
text 210 78.1 "6" center size=6.6
poly 229 73 251 73 251 88 229 88 thin fill=white
text 240 78.1 "7" center size=6.6
poly 19 51 41 51 41 66 19 66 thin fill=white
text 30 56.1 "8" center size=6.6
poly 49 51 71 51 71 66 49 66 thin fill=cream
text 60 56.1 "9" center bold size=6.6
poly 79 51 101 51 101 66 79 66 thin fill=cream
text 90 56.1 "10" center bold size=6.6
poly 109 51 131 51 131 66 109 66 thin fill=cream
text 120 56.1 "11" center bold size=6.6
poly 139 51 161 51 161 66 139 66 thin fill=cream
text 150 56.1 "12" center bold size=6.6
poly 169 51 191 51 191 66 169 66 thin fill=white
text 180 56.1 "13" center size=6.6
poly 199 51 221 51 221 66 199 66 thin fill=white
text 210 56.1 "14" center size=6.6
poly 229 51 251 51 251 66 229 66 thin fill=white
text 240 56.1 "15" center size=6.6
poly 19 29 41 29 41 44 19 44 thin fill=white
text 30 34.1 "16" center size=6.6
poly 49 29 71 29 71 44 49 44 thin fill=green
text 60 34.1 "17" center bold size=6.6
poly 79 29 101 29 101 44 79 44 thin fill=green
text 90 34.1 "18" center bold size=6.6
poly 109 29 131 29 131 44 109 44 thin fill=green
text 120 34.1 "19" center bold size=6.6
poly 139 29 161 29 161 44 139 44 thin fill=green
text 150 34.1 "20" center bold size=6.6
poly 169 29 191 29 191 44 169 44 thin fill=green
text 180 34.1 "21" center bold size=6.6
poly 199 29 221 29 221 44 199 44 thin fill=green
text 210 34.1 "22" center bold size=6.6
poly 229 29 251 29 251 44 229 44 thin fill=white
text 240 34.1 "23" center size=6.6
poly 19 7 41 7 41 22 19 22 thin fill=white
text 30 12.1 "24" center size=6.6
poly 49 7 71 7 71 22 49 22 thin fill=white
text 60 12.1 "25" center size=6.6
poly 79 7 101 7 101 22 79 22 thin fill=pink
text 90 12.1 "26" center bold size=6.6
poly 109 7 131 7 131 22 109 22 thin fill=pink
text 120 12.1 "27" center bold size=6.6
poly 139 7 161 7 161 22 139 22 thin fill=white
text 150 12.1 "28" center size=6.6
poly 169 7 191 7 191 22 169 22 thin fill=white
text 180 12.1 "29" center size=6.6
poly 199 7 221 7 221 22 199 22 thin fill=white
text 210 12.1 "30" center size=6.6
poly 229 7 251 7 251 22 229 22 thin fill=white
text 240 12.1 "31" center size=6.6
text 355 93.9 "directory" center bold size=7.2
poly 300 73.5 344 73.5 344 87.5 300 87.5 thin fill=grey
text 322 78.1 "file" center bold size=6.6
poly 344 73.5 378 73.5 378 87.5 344 87.5 thin fill=grey
text 361 78.1 "start" center bold size=6.6
poly 378 73.5 416 73.5 416 87.5 378 87.5 thin fill=grey
text 397 78.1 "length" center bold size=6.6
poly 300 59.5 344 59.5 344 73.5 300 73.5 thin fill=blue
text 322 64.1 "data" center size=6.8
poly 344 59.5 378 59.5 378 73.5 344 73.5 thin fill=blue
text 361 64.1 "2" center size=6.8
poly 378 59.5 416 59.5 416 73.5 378 73.5 thin fill=blue
text 397 64.1 "3" center size=6.8
poly 300 45.5 344 45.5 344 59.5 300 59.5 thin fill=cream
text 322 50.1 "prog" center size=6.8
poly 344 45.5 378 45.5 378 59.5 344 59.5 thin fill=cream
text 361 50.1 "9" center size=6.8
poly 378 45.5 416 45.5 416 59.5 378 59.5 thin fill=cream
text 397 50.1 "4" center size=6.8
poly 300 31.5 344 31.5 344 45.5 300 45.5 thin fill=green
text 322 36.1 "notes" center size=6.8
poly 344 31.5 378 31.5 378 45.5 344 45.5 thin fill=green
text 361 36.1 "17" center size=6.8
poly 378 31.5 416 31.5 416 45.5 378 45.5 thin fill=green
text 397 36.1 "6" center size=6.8
poly 300 17.5 344 17.5 344 31.5 300 31.5 thin fill=pink
text 322 22.1 "list" center size=6.8
poly 344 17.5 378 17.5 378 31.5 344 31.5 thin fill=pink
text 361 22.1 "26" center size=6.8
poly 378 17.5 416 17.5 416 31.5 378 31.5 thin fill=pink
text 397 22.1 "2" center size=6.8
:::

- Both sequential and direct access are supported. To access block i of a file that starts at b, go directly to block **b + i**.
- The number of disk seeks is minimal.
- Problems: finding space for a new file (first fit, best fit), **external fragmentation**, and a file **cannot grow** easily. The final size must be known when the file is created. Compaction is costly.
- A modified scheme adds another chunk of contiguous space, called an **extent**.

:::note Example 3 (contiguous allocation)
The directory has the entry: file `notes`, start 17, length 6. Which blocks are used? In which disk block is byte 2600, if the block size is 512 bytes?
Blocks 17 to 17 + 6 − 1 = **22**. 2600 = 5 × 512 + 40, so it is in logical block 5, disk block 17 + 5 = **22**, at offset 40.
:::

## 5.9.2 Linked allocation

Each file is a **linked list of disk blocks**, which may be scattered anywhere. The directory has a pointer to the first and the last block. Each block contains a pointer to the next block.

:::fig Linked allocation of disk space
type: draw
size: 460 105.9
poly 19 73 41 73 41 88 19 88 thin fill=white
text 30 78.1 "0" center size=6.6
poly 49 73 71 73 71 88 49 88 thin fill=cream
text 60 78.1 "1" center bold size=6.6
poly 79 73 101 73 101 88 79 88 thin fill=white
text 90 78.1 "2" center size=6.6
poly 109 73 131 73 131 88 109 88 thin fill=white
text 120 78.1 "3" center size=6.6
poly 139 73 161 73 161 88 139 88 thin fill=white
text 150 78.1 "4" center size=6.6
poly 169 73 191 73 191 88 169 88 thin fill=white
text 180 78.1 "5" center size=6.6
poly 199 73 221 73 221 88 199 88 thin fill=white
text 210 78.1 "6" center size=6.6
poly 229 73 251 73 251 88 229 88 thin fill=white
text 240 78.1 "7" center size=6.6
poly 19 51 41 51 41 66 19 66 thin fill=white
text 30 56.1 "8" center size=6.6
poly 49 51 71 51 71 66 49 66 thin fill=white
text 60 56.1 "9" center size=6.6
poly 79 51 101 51 101 66 79 66 thin fill=cream
text 90 56.1 "10" center bold size=6.6
poly 109 51 131 51 131 66 109 66 thin fill=white
text 120 56.1 "11" center size=6.6
poly 139 51 161 51 161 66 139 66 thin fill=cream
text 150 56.1 "12" center bold size=6.6
poly 169 51 191 51 191 66 169 66 thin fill=white
text 180 56.1 "13" center size=6.6
poly 199 51 221 51 221 66 199 66 thin fill=white
text 210 56.1 "14" center size=6.6
poly 229 51 251 51 251 66 229 66 thin fill=white
text 240 56.1 "15" center size=6.6
poly 19 29 41 29 41 44 19 44 thin fill=white
text 30 34.1 "16" center size=6.6
poly 49 29 71 29 71 44 49 44 thin fill=white
text 60 34.1 "17" center size=6.6
poly 79 29 101 29 101 44 79 44 thin fill=white
text 90 34.1 "18" center size=6.6
poly 109 29 131 29 131 44 109 44 thin fill=cream
text 120 34.1 "19" center bold size=6.6
poly 139 29 161 29 161 44 139 44 thin fill=white
text 150 34.1 "20" center size=6.6
poly 169 29 191 29 191 44 169 44 thin fill=cream
text 180 34.1 "21" center bold size=6.6
poly 199 29 221 29 221 44 199 44 thin fill=white
text 210 34.1 "22" center size=6.6
poly 229 29 251 29 251 44 229 44 thin fill=white
text 240 34.1 "23" center size=6.6
poly 19 7 41 7 41 22 19 22 thin fill=white
text 30 12.1 "24" center size=6.6
poly 49 7 71 7 71 22 49 22 thin fill=white
text 60 12.1 "25" center size=6.6
poly 79 7 101 7 101 22 79 22 thin fill=white
text 90 12.1 "26" center size=6.6
poly 109 7 131 7 131 22 109 22 thin fill=white
text 120 12.1 "27" center size=6.6
poly 139 7 161 7 161 22 139 22 thin fill=white
text 150 12.1 "28" center size=6.6
poly 169 7 191 7 191 22 169 22 thin fill=white
text 180 12.1 "29" center size=6.6
poly 199 7 221 7 221 22 199 22 thin fill=white
text 210 12.1 "30" center size=6.6
poly 229 7 251 7 251 22 229 22 thin fill=white
text 240 12.1 "31" center size=6.6
arrow 68 72.5 81 67.1 red
arrow 98 50.5 111 45.1 red
arrow 128 44.5 141 49.9 red
arrow 158 50.5 171 45.1 red
text 355 93.9 "directory" center bold size=7.2
poly 300 73.5 344 73.5 344 87.5 300 87.5 thin fill=grey
text 322 78.1 "file" center bold size=6.6
poly 344 73.5 378 73.5 378 87.5 344 87.5 thin fill=grey
text 361 78.1 "start" center bold size=6.6
poly 378 73.5 412 73.5 412 87.5 378 87.5 thin fill=grey
text 395 78.1 "end" center bold size=6.6
poly 300 59.5 344 59.5 344 73.5 300 73.5 thin fill=cream
text 322 64.1 "lab" center size=6.8
poly 344 59.5 378 59.5 378 73.5 344 73.5 thin fill=cream
text 361 64.1 "1" center size=6.8
poly 378 59.5 412 59.5 412 73.5 378 73.5 thin fill=cream
text 395 64.1 "21" center size=6.8
text 355 42.7 "1 to 10 to 19 to 12 to 21" center size=6.8
text 355 34.1 "each block holds the" center size=6.8
text 355 25.5 "number of the next block" center size=6.8
:::

- **No external fragmentation.** Any free block can be used. The size need not be declared, and the file can grow as long as there are free blocks.
- It is good **only for sequential access**. To find block i we must follow the pointers from the beginning.
- **Space is needed for the pointers.** Blocks can be grouped into **clusters**, which improves the throughput but increases internal fragmentation.
- **Reliability:** a lost or damaged pointer breaks the file.

:::note Example 4 (space for pointers)
A block has 512 bytes and a pointer needs 4 bytes. How much of the disk is used for pointers? In which block of the list is byte 2600 of the file?
4/512 = 0.78%. Each block holds 508 bytes of data. 2600 = 5 × 508 + 60, so it is in the **sixth block** of the list (logical block 5). Its displacement in the block is 60 + 4 = 64, if the pointer is stored first.
:::

**File-allocation table (FAT)** is an important variation, used by MS-DOS. A section of the disk at the beginning of the volume holds a table with **one entry for each block**, indexed by the block number. The directory entry has the number of the first block. The table entry of a block gives the number of the **next block** of the file. The last block has a special end-of-file value, and an unused block has the value 0. The random-access time is better, because the disk head can read the location of any block from the FAT.

:::fig File-allocation table
type: draw
size: 460 149.9
text 80 118.9 "directory entry" center bold size=7.2
poly 30 98.5 74 98.5 74 112.5 30 112.5 thin fill=grey
text 52 103.1 "name" center bold size=6.6
poly 74 98.5 130 98.5 130 112.5 74 112.5 thin fill=grey
text 102 103.1 "start block" center bold size=6.6
poly 30 84.5 74 84.5 74 98.5 30 98.5 thin fill=cream
text 52 89.1 "test" center size=6.8
poly 74 84.5 130 84.5 130 98.5 74 98.5 thin fill=cream
text 102 89.1 "120" center size=6.8
text 300 137.9 "FAT" center bold size=7.4
poly 265 111 335 111 335 124 265 124 thin fill=white
text 260 114.9 "0" right size=6.8
poly 265 98 335 98 335 111 265 111 thin fill=white
text 260 101.9 "..." right size=6.8
poly 265 85 335 85 335 98 265 98 thin fill=cream
text 300 89.1 "305" center size=6.8
text 260 88.9 "120" right bold size=6.8
poly 265 72 335 72 335 85 265 85 thin fill=white
text 260 75.9 "..." right size=6.8
poly 265 59 335 59 335 72 265 72 thin fill=cream
text 300 63.1 "end of file" center size=6.8
text 260 62.9 "212" right bold size=6.8
poly 265 46 335 46 335 59 265 59 thin fill=white
text 260 49.9 "..." right size=6.8
poly 265 33 335 33 335 46 265 46 thin fill=cream
text 300 37.1 "212" center size=6.8
text 260 36.9 "305" right bold size=6.8
poly 265 20 335 20 335 33 265 33 thin fill=white
text 260 23.9 "..." right size=6.8
poly 265 7 335 7 335 20 265 20 thin fill=white
text 260 10.9 "n − 1" right size=6.8
arrow 130 91.5 240 91.5 navy
pline 336 91.5 366 91.5 366 39.5 red
arrow 366 39.5 336.5 39.5 red
pline 336 36.5 350 36.5 350 65.5 red
arrow 350 65.5 336.5 65.5 red
text 80 46.3 "the file has the blocks" center size=7
text 80 37.7 "120, 305 and 212" center size=7
:::

## 5.9.3 Indexed allocation

All pointers are brought together into one location, the **index block**. Each file has its own index block, an array of disk-block addresses. The **ith entry points to the ith block** of the file. The directory has the address of the index block.

:::fig Indexed allocation of disk space
type: draw
size: 460 114.4
poly 19 81.5 41 81.5 41 96.5 19 96.5 thin fill=white
text 30 86.6 "0" center size=6.6
poly 49 81.5 71 81.5 71 96.5 49 96.5 thin fill=white
text 60 86.6 "1" center size=6.6
poly 79 81.5 101 81.5 101 96.5 79 96.5 thin fill=white
text 90 86.6 "2" center size=6.6
poly 109 81.5 131 81.5 131 96.5 109 96.5 thin fill=cream
text 120 86.6 "3" center bold size=6.6
poly 139 81.5 161 81.5 161 96.5 139 96.5 thin fill=white
text 150 86.6 "4" center size=6.6
poly 169 81.5 191 81.5 191 96.5 169 96.5 thin fill=white
text 180 86.6 "5" center size=6.6
poly 199 81.5 221 81.5 221 96.5 199 96.5 thin fill=white
text 210 86.6 "6" center size=6.6
poly 229 81.5 251 81.5 251 96.5 229 96.5 thin fill=white
text 240 86.6 "7" center size=6.6
poly 19 59.5 41 59.5 41 74.5 19 74.5 thin fill=cream
text 30 64.6 "8" center bold size=6.6
poly 49 59.5 71 59.5 71 74.5 49 74.5 thin fill=white
text 60 64.6 "9" center size=6.6
poly 79 59.5 101 59.5 101 74.5 79 74.5 thin fill=white
text 90 64.6 "10" center size=6.6
poly 109 59.5 131 59.5 131 74.5 109 74.5 thin fill=white
text 120 64.6 "11" center size=6.6
poly 139 59.5 161 59.5 161 74.5 139 74.5 thin fill=cream
text 150 64.6 "12" center bold size=6.6
poly 169 59.5 191 59.5 191 74.5 169 74.5 thin fill=white
text 180 64.6 "13" center size=6.6
poly 199 59.5 221 59.5 221 74.5 199 74.5 thin fill=white
text 210 64.6 "14" center size=6.6
poly 229 59.5 251 59.5 251 74.5 229 74.5 thin fill=white
text 240 64.6 "15" center size=6.6
poly 19 37.5 41 37.5 41 52.5 19 52.5 thin fill=white
text 30 42.6 "16" center size=6.6
poly 49 37.5 71 37.5 71 52.5 49 52.5 thin fill=cream
text 60 42.6 "17" center bold size=6.6
poly 79 37.5 101 37.5 101 52.5 79 52.5 thin fill=white
text 90 42.6 "18" center size=6.6
poly 109 37.5 131 37.5 131 52.5 109 52.5 thin fill=white
text 120 42.6 "19" center size=6.6
poly 139 37.5 161 37.5 161 52.5 139 52.5 thin fill=white
text 150 42.6 "20" center size=6.6
poly 169 37.5 191 37.5 191 52.5 169 52.5 thin fill=pink
text 180 42.6 "21" center bold size=6.6
poly 199 37.5 221 37.5 221 52.5 199 52.5 thin fill=white
text 210 42.6 "22" center size=6.6
poly 229 37.5 251 37.5 251 52.5 229 52.5 thin fill=white
text 240 42.6 "23" center size=6.6
poly 19 15.5 41 15.5 41 30.5 19 30.5 thin fill=white
text 30 20.6 "24" center size=6.6
poly 49 15.5 71 15.5 71 30.5 49 30.5 thin fill=white
text 60 20.6 "25" center size=6.6
poly 79 15.5 101 15.5 101 30.5 79 30.5 thin fill=cream
text 90 20.6 "26" center bold size=6.6
poly 109 15.5 131 15.5 131 30.5 109 30.5 thin fill=white
text 120 20.6 "27" center size=6.6
poly 139 15.5 161 15.5 161 30.5 139 30.5 thin fill=white
text 150 20.6 "28" center size=6.6
poly 169 15.5 191 15.5 191 30.5 169 30.5 thin fill=white
text 180 20.6 "29" center size=6.6
poly 199 15.5 221 15.5 221 30.5 199 30.5 thin fill=white
text 210 20.6 "30" center size=6.6
poly 229 15.5 251 15.5 251 30.5 229 30.5 thin fill=white
text 240 20.6 "31" center size=6.6
text 330 102.4 "directory" center bold size=7.2
poly 280 82 324 82 324 96 280 96 thin fill=grey
text 302 86.6 "file" center bold size=6.6
poly 324 82 380 82 380 96 324 96 thin fill=grey
text 352 86.6 "index block" center bold size=6.6
poly 280 68 324 68 324 82 280 82 thin fill=pink
text 302 72.6 "lab" center size=6.8
poly 324 68 380 68 380 82 324 82 thin fill=pink
text 352 72.6 "21" center size=6.8
text 420 102.4 "block 21" center bold size=7
poly 400 85 440 85 440 98 400 98 thin fill=cream
text 420 89.1 "8" center size=6.8
poly 400 72 440 72 440 85 400 85 thin fill=cream
text 420 76.1 "17" center size=6.8
poly 400 59 440 59 440 72 400 72 thin fill=cream
text 420 63.1 "3" center size=6.8
poly 400 46 440 46 440 59 400 59 thin fill=cream
text 420 50.1 "12" center size=6.8
poly 400 33 440 33 440 46 400 46 thin fill=cream
text 420 37.1 "26" center size=6.8
poly 400 20 440 20 440 33 400 33 thin fill=white
text 420 24.1 "−1" center size=6.8
poly 400 7 440 7 440 20 400 20 thin fill=white
text 420 11.1 "−1" center size=6.8
arrow 381 75 399 75 navy
text 330 44.9 "entry i points to" center size=6.8
text 330 36.3 "block i of the file" center size=6.8
:::

- Supports **direct access** without external fragmentation.
- Wasted space: the pointer overhead is generally greater than in linked allocation. A file of one or two blocks still needs an entire index block.

**How large should the index block be?** Three schemes for large files:

- **Linked scheme:** several index blocks are linked together.
- **Multilevel index:** a first-level index block points to a set of second-level index blocks, which point to the file blocks.
- **Combined scheme (UNIX inode):** 15 pointers are kept in the inode. The first **12 point to direct blocks**. The next three point to a **single, a double and a triple indirect block**.

:::fig The UNIX inode (combined scheme)
type: draw
size: 460 188.9
poly 22 156.5 118 156.5 118 171.5 22 171.5 thin fill=grey
text 70 161.6 "mode, owners" center size=6.8
poly 22 141.5 118 141.5 118 156.5 22 156.5 thin fill=grey
text 70 146.6 "timestamps, size" center size=6.8
poly 22 97.5 118 97.5 118 141.5 22 141.5 thin fill=blue
text 70 117.1 "direct blocks (12)" center size=6.8
poly 22 81.5 118 81.5 118 97.5 22 97.5 thin fill=cream
text 70 87.1 "single indirect" center size=6.8
poly 22 65.5 118 65.5 118 81.5 22 81.5 thin fill=green
text 70 71.1 "double indirect" center size=6.8
poly 22 49.5 118 49.5 118 65.5 22 65.5 thin fill=pink
text 70 55.1 "triple indirect" center size=6.8
text 70 176.9 "inode" center bold size=7.4
poly 157 130 183 130 183 141 157 141 thin fill=blue
text 170 133.3 "data" center size=6.2
arrow 119 131.5 156 135.5 navy
poly 157 116 183 116 183 127 157 127 thin fill=blue
text 170 119.3 "data" center size=6.2
arrow 119 118.5 156 121.5 navy
poly 157 102 183 102 183 113 157 113 thin fill=blue
text 170 105.3 "data" center size=6.2
arrow 119 105.5 156 107.5 navy
poly 166 76.5 194 76.5 194 96.5 166 96.5 thin fill=cream
arrow 119 89.5 165 87.5 navy
poly 227 88 253 88 253 99 227 99 thin fill=blue
text 240 91.3 "data" center size=6.2
poly 227 74 253 74 253 85 227 85 thin fill=blue
text 240 77.3 "data" center size=6.2
arrow 195 90.5 226 93.5 navy
arrow 195 82.5 226 79.5 navy
poly 166 45.5 194 45.5 194 65.5 166 65.5 thin fill=green
arrow 119 73.5 165 57.5 navy
poly 246 45.5 274 45.5 274 65.5 246 65.5 thin fill=cream
arrow 195 55.5 245 55.5 navy
poly 307 57 333 57 333 68 307 68 thin fill=blue
text 320 60.3 "data" center size=6.2
poly 307 43 333 43 333 54 307 54 thin fill=blue
text 320 46.3 "data" center size=6.2
arrow 275 58.5 306 62.5 navy
arrow 275 52.5 306 48.5 navy
poly 166 9.5 194 9.5 194 29.5 166 29.5 thin fill=pink
arrow 119 57.5 165 21.5 navy
poly 246 9.5 274 9.5 274 29.5 246 29.5 thin fill=green
arrow 195 19.5 245 19.5 navy
poly 326 9.5 354 9.5 354 29.5 326 29.5 thin fill=cream
arrow 275 19.5 325 19.5 navy
poly 387 21 413 21 413 32 387 32 thin fill=blue
text 400 24.3 "data" center size=6.2
poly 387 7 413 7 413 18 387 18 thin fill=blue
text 400 10.3 "data" center size=6.2
arrow 355 22.5 386 26.5 navy
arrow 355 16.5 386 12.5 navy
text 330 114.9 "boxes in the middle: blocks of pointers" center italic size=6.8
:::

:::note Example 5 (maximum file size)
The block size is 4 KB and a pointer needs 4 bytes. Find the maximum file size for (a) one index block, (b) a two-level index, (c) the UNIX inode.
Pointers in a block: 4096/4 = 1024.
(a) 1024 × 4 KB = **4 MB**. (b) 1024 × 1024 × 4 KB = **4 GB**.
(c) Direct: 12 × 4 KB = 48 KB. Single indirect: 4 MB. Double indirect: 4 GB. Triple indirect: 1024^{3} × 4 KB = 4 TB. The sum is a little more than **4 TB**.
:::

:::note Example 6 (number of disk operations)
A file has 80 blocks. The FCB (and the index block for indexed allocation) is in memory. How many disk operations are needed to add one block (a) at the beginning, (b) in the middle, (c) at the end? The new data are in memory. For contiguous allocation there is no room before the file, but there is room after it. For linked allocation the FCB has pointers to the first and the last block.
| Case | Contiguous | Linked | Indexed |
|---|---|---|---|
| (a) beginning | 80 reads + 80 writes + 1 = **161** | **1** | **1** |
| (b) middle | 40 reads + 40 writes + 1 = **81** | 40 reads + 2 writes = **42** | **1** |
| (c) end | **1** | 1 read + 2 writes = **3** | **1** |
:::

| Point | Contiguous | Linked | Indexed |
|---|---|---|---|
| Directory entry | Start and length | Start and end | Index block |
| Direct access | Yes, fast | No | Yes |
| External fragmentation | Yes | No | No |
| Growth of a file | Difficult | Easy | Easy up to the index size |
| Overhead | None | One pointer in each block | An index block for each file |

# 5.10 Free-Space Management

The system maintains a **free-space list** that records all free disk blocks.

**1. Bit vector (bit map).** Each block is represented by 1 bit: **1 = free, 0 = allocated**. It is simple and efficient for finding the first free block or n consecutive free blocks.

**Block number = (number of bits per word) × (number of 0-value words) + offset of the first 1 bit**

:::note Example 7 (bit vector)
(a) Blocks 1, 3, 4, 7, 8, 9 and 13 of a disk with 16 blocks are free. Write the bit map. (b) The words have 8 bits. The first two words are 00000000, and the third is 00000100. Find the first free block. (c) How large is the bit map of a 1 TB disk with blocks of 4 KB?
(a) **0101 1001 1100 0100**.
(b) 8 × 2 + 5 = **21** (the offset is counted from the left, starting at 0).
(c) 2^{40}/2^{12} = 2^{28} blocks = 2^{28} bits = 2^{25} bytes = **32 MB**.
:::

**2. Linked list.** All the free blocks are linked together. A pointer to the first one is kept in a special location. To traverse the list each block must be read, but this is not frequent: usually one free block is needed, and the first one is used. No space is wasted.

**3. Grouping.** The addresses of **n free blocks** are stored in the first free block. The first n − 1 of them are really free. The last one contains the addresses of another n free blocks, and so on. The addresses of many free blocks can be found quickly.

**4. Counting.** Several contiguous blocks are often allocated or freed at the same time. Each entry holds the **address of the first free block and the number of free contiguous blocks** that follow it.

:::note Example 8 (counting)
The free blocks are 2, 3, 4, 5, 8, 9, 17. Write the free list by counting.
**(2, 4), (8, 2), (17, 1)**.
:::

# 5.11 Mass-Storage Structure

## 5.11.1 Magnetic disks

Each disk **platter** has a flat circular shape and is covered with magnetic material. A **read-write head** flies just above each surface. The heads are attached to a **disk arm** that moves all of them as a unit. The surface is divided into circular **tracks**, which are divided into **sectors**. The set of tracks at one arm position is a **cylinder**.

:::fig Moving-head disk mechanism
type: draw
size: 460 163
text 105 151 "top view of a platter" center bold size=7.2
circle 105 81.6 60 thin fill=blue
circle 105 81.6 48 thin
circle 105 81.6 36 thin
circle 105 81.6 24 thin
circle 105 81.6 9 thin fill=white
poly 96.7 128.9 92.6 128 88.6 126.7 84.7 125.1 81 123.2 77.5 120.9 74.1 118.4 71.1 115.5 68.2 112.5 77.4 104.7 79.5 107.1 81.9 109.2 84.4 111.1 87 112.8 89.8 114.2 92.7 115.4 95.7 116.4 98.7 117.1 thin fill=pink
line 127.6 89.8 161.4 102.1 cons
line 117 102.4 135 133.6 cons
line 100.8 105.2 94.6 140.7 cons
line 86.6 97 59 120.2 cons
line 81 81.6 45 81.6 cons
line 86.6 66.2 59 43 cons
line 100.8 58 94.6 22.5 cons
line 117 60.8 135 29.6 cons
line 127.6 73.4 161.4 61.1 cons
line 190 27.6 143.9 65.9 thick
circle 143.9 65.9 3 thin fill=cream
text 192 17 "arm" center size=6.8
line 84 118 30 141.6 thin
text 26 144 "sector" center size=6.8
line 146.6 105.6 178 125.6 thin
text 181 123 "track" left size=6.8
text 345 151 "side view" center bold size=7.2
poly 296 19.6 304 19.6 304 139.6 296 139.6 thin fill=grey
poly 235 116.6 365 116.6 365 122.6 235 122.6 thin fill=blue
poly 235 80.6 365 80.6 365 86.6 235 86.6 thin fill=blue
poly 235 44.6 365 44.6 365 50.6 235 50.6 thin fill=blue
line 340 128.6 410 128.6 navy
circle 338 126.1 2.6 thin fill=cream
line 340 110.6 410 110.6 navy
circle 338 113.1 2.6 thin fill=cream
line 340 92.6 410 92.6 navy
circle 338 90.1 2.6 thin fill=cream
line 340 74.6 410 74.6 navy
circle 338 77.1 2.6 thin fill=cream
line 340 56.6 410 56.6 navy
circle 338 54.1 2.6 thin fill=cream
line 340 38.6 410 38.6 navy
circle 338 41.1 2.6 thin fill=cream
poly 410 33.6 422 33.6 422 133.6 410 133.6 thin fill=pink
line 338 15.6 338 143.6 dash
text 338 7 "cylinder" center size=6.8
text 300 9 "spindle" right size=6.8
text 424 81 "arm" left size=6.8
text 424 71 "assembly" left size=6.8
text 228 117 "platter" right size=6.8
:::

- **Transfer rate:** the rate at which data flow between the drive and the computer.
- **Positioning time (random-access time)** has two parts: **seek time**, to move the arm to the desired cylinder, and **rotational latency**, for the desired sector to rotate to the head.
- **Head crash:** the head makes contact with the surface. It normally cannot be repaired.
- The disk is attached to the computer by an **I/O bus**: EIDE, ATA, SATA, USB, Fibre Channel, SCSI. The **host controller** sends commands to the **disk controller** built into the drive.

:::note Example 9 (average access time)
A disk rotates at 7200 rpm and has an average seek time of 5 ms and a transfer rate of 80 MB per second. Find the average time to read a block of 4096 bytes.
One rotation = 60/7200 s = 8.33 ms. Average latency = half a rotation = 4.17 ms.
Transfer = 4096/80000000 s = 0.05 ms.
Total = 5 + 4.17 + 0.05 = **9.22 ms**. Almost all of it is positioning time, so good disk scheduling is important.
:::

**Magnetic tapes** hold large quantities of data, but the access is very slow, because the tape must be wound to the correct spot. They are used for backup and for rarely used information.

## 5.11.2 Disk structure

A disk is addressed as a large one-dimensional **array of logical blocks**. The logical block is the smallest unit of transfer, usually **512 bytes**. Sector 0 is the first sector of the first track on the **outermost cylinder**. The mapping goes through that track, then the other tracks of the cylinder, and then the other cylinders from the outermost to the innermost.

- **Constant linear velocity (CLV):** the density of bits per track is uniform. The rotation speed increases as the head moves to the inner tracks. Used in CD-ROM and DVD drives.
- **Constant angular velocity (CAV):** the rotation speed is constant. The density of bits decreases from the inner to the outer tracks. Used in hard disks.

## 5.11.3 Disk attachment

- **Host-attached storage:** accessed through local I/O ports, such as IDE, ATA, SATA, SCSI, Fibre Channel (FC).
- **Network-attached storage (NAS):** a special-purpose storage system that is accessed remotely over a data network by **remote procedure calls**, with NFS (UNIX) or CIFS (Windows). It is convenient for sharing, but less efficient than direct attachment. **iSCSI** carries the SCSI protocol over an IP network.
- **Storage-area network (SAN):** a **private network** with storage protocols that connects servers and storage units. Several hosts and storage arrays can attach to it, and storage can be allocated to hosts dynamically. It avoids the load on the data network.

:::fig Network-attached storage and storage-area network
type: draw
size: 460 121.4
text 105 109.4 "(a) network-attached storage" center bold size=7.2
poly 10 71 60 71 60 89 10 89 thin fill=blue
text 35 77.5 "client" center size=7
poly 10 39 60 39 60 57 10 57 thin fill=blue
text 35 45.5 "client" center size=7
poly 10 7 60 7 60 25 10 25 thin fill=blue
text 35 13.5 "client" center size=7
ellipse 115 48 28 18 thin fill=grey
text 115 45.4 "LAN" center bold size=7.2
poly 168 36 212 36 212 60 168 60 thin fill=green
text 190 45.3 "NAS" center bold size=7.4
line 60 80 90 58 navy
line 60 48 87 48 navy
line 60 16 90 38 navy
line 143 48 168 48 navy
text 345 109.4 "(b) storage-area network" center bold size=7.2
poly 233 59 277 59 277 77 233 77 thin fill=blue
text 255 65.5 "client" center size=7
poly 233 19 277 19 277 37 233 37 thin fill=blue
text 255 25.5 "client" center size=7
poly 295 59 341 59 341 77 295 77 thin fill=cream
text 318 65.5 "server" center size=7
poly 295 19 341 19 341 37 295 37 thin fill=cream
text 318 25.5 "server" center size=7
line 277 68 295 68 navy
line 277 28 295 28 navy
text 286 45.4 "LAN" center bold size=6.8
line 286 68 286 55 navy
line 286 41 286 28 navy
ellipse 375 48 24 18 thin fill=grey
text 375 45.4 "SAN" center bold size=7.2
line 341 68 357 60 navy
line 341 28 357 36 navy
poly 406 62 458 62 458 86 406 86 thin fill=green
text 432 75.9 "storage" center size=6.8
text 432 67.3 "array" center size=6.8
poly 406 10 458 10 458 34 406 34 thin fill=green
text 432 23.9 "tape" center size=6.8
text 432 15.3 "library" center size=6.8
line 394 59 406 71 navy
line 394 37 406 25 navy
:::

# 5.12 Disk Scheduling

The OS should use the disk efficiently: **short access time and a large bandwidth**. The **disk bandwidth** is the total number of bytes transferred, divided by the total time between the first request and the completion of the last transfer. Both can be improved by choosing the **order** in which the I/O requests are serviced.

:::note Example 10 (all algorithms, a typical exam problem)
A disk has 200 cylinders, numbered 0 to 199. The queue has requests for the cylinders **86, 170, 23, 140, 60, 112, 41, 190** in this order. The head is at cylinder **75** and moves toward the larger numbers. Find the total head movement for FCFS, SSTF, SCAN, C-SCAN, LOOK and C-LOOK.
:::

**1. FCFS (first-come, first-served).** The requests are serviced in the order of arrival. It is fair, but not the fastest: the head makes wild swings.

75 → 86 → 170 → 23 → 140 → 60 → 112 → 41 → 190

Total = 11 + 84 + 147 + 117 + 80 + 52 + 71 + 149 = **711 cylinders**

:::fig FCFS: 711 cylinders
type: draw
size: 460 132.4
line 40 113 422.1 113 navy
line 40 110 40 116 navy
text 40 120.4 "0" center size=6.4
line 84.2 110 84.2 116 navy
text 84.2 120.4 "23" center size=6.4
line 118.7 110 118.7 116 navy
text 118.7 120.4 "41" center size=6.4
line 155.2 110 155.2 116 navy
text 155.2 120.4 "60" center size=6.4
line 184 110 184 116 navy
text 184 120.4 "75" center bold size=6.4
line 205.1 110 205.1 116 navy
text 205.1 120.4 "86" center size=6.4
line 255 110 255 116 navy
text 255 120.4 "112" center size=6.4
line 308.8 110 308.8 116 navy
text 308.8 120.4 "140" center size=6.4
line 366.4 110 366.4 116 navy
text 366.4 120.4 "170" center size=6.4
line 404.8 110 404.8 116 navy
text 404.8 120.4 "190" center size=6.4
line 422.1 110 422.1 116 navy
text 422.1 120.4 "199" center size=6.4
line 184 103 205.1 91 red
line 205.1 91 366.4 79 red
line 366.4 79 84.2 67 red
line 84.2 67 308.8 55 red
line 308.8 55 155.2 43 red
line 155.2 43 255 31 red
line 255 31 118.7 19 red
line 118.7 19 404.8 7 red
dot 184.0 103
dot 205.1 91
dot 366.4 79
dot 84.2 67
dot 308.8 55
dot 155.2 43
dot 255.0 31
dot 118.7 19
dot 404.8 7
:::

**2. SSTF (shortest-seek-time-first).** The request with the **minimum seek time from the current head position** is selected. It is a form of SJF scheduling, so it may cause **starvation** of some requests. It is not optimal.

75 → 86 → 60 → 41 → 23 → 112 → 140 → 170 → 190

Total = 11 + 26 + 19 + 18 + 89 + 28 + 30 + 20 = **241 cylinders**

(At 86 the nearest requests are 60 and 112, both 26 away. We take 60; if 112 is taken, the total is different.)

:::fig SSTF: 241 cylinders
type: draw
size: 460 132.4
line 40 113 422.1 113 navy
line 40 110 40 116 navy
text 40 120.4 "0" center size=6.4
line 84.2 110 84.2 116 navy
text 84.2 120.4 "23" center size=6.4
line 118.7 110 118.7 116 navy
text 118.7 120.4 "41" center size=6.4
line 155.2 110 155.2 116 navy
text 155.2 120.4 "60" center size=6.4
line 184 110 184 116 navy
text 184 120.4 "75" center bold size=6.4
line 205.1 110 205.1 116 navy
text 205.1 120.4 "86" center size=6.4
line 255 110 255 116 navy
text 255 120.4 "112" center size=6.4
line 308.8 110 308.8 116 navy
text 308.8 120.4 "140" center size=6.4
line 366.4 110 366.4 116 navy
text 366.4 120.4 "170" center size=6.4
line 404.8 110 404.8 116 navy
text 404.8 120.4 "190" center size=6.4
line 422.1 110 422.1 116 navy
text 422.1 120.4 "199" center size=6.4
line 184 103 205.1 91 red
line 205.1 91 155.2 79 red
line 155.2 79 118.7 67 red
line 118.7 67 84.2 55 red
line 84.2 55 255 43 red
line 255 43 308.8 31 red
line 308.8 31 366.4 19 red
line 366.4 19 404.8 7 red
dot 184.0 103
dot 205.1 91
dot 155.2 79
dot 118.7 67
dot 84.2 55
dot 255.0 43
dot 308.8 31
dot 366.4 19
dot 404.8 7
:::

**3. SCAN (elevator algorithm).** The arm starts at one end of the disk and moves to the **other end**, servicing requests on its way. At the other end the direction is reversed.

75 → 86 → 112 → 140 → 170 → 190 → 199 → 60 → 41 → 23

Total = (199 − 75) + (199 − 23) = 124 + 176 = **300 cylinders**

:::fig SCAN: 300 cylinders
type: draw
size: 460 144.4
line 40 125 422.1 125 navy
line 40 122 40 128 navy
text 40 132.4 "0" center size=6.4
line 84.2 122 84.2 128 navy
text 84.2 132.4 "23" center size=6.4
line 118.7 122 118.7 128 navy
text 118.7 132.4 "41" center size=6.4
line 155.2 122 155.2 128 navy
text 155.2 132.4 "60" center size=6.4
line 184 122 184 128 navy
text 184 132.4 "75" center bold size=6.4
line 205.1 122 205.1 128 navy
text 205.1 132.4 "86" center size=6.4
line 255 122 255 128 navy
text 255 132.4 "112" center size=6.4
line 308.8 122 308.8 128 navy
text 308.8 132.4 "140" center size=6.4
line 366.4 122 366.4 128 navy
text 366.4 132.4 "170" center size=6.4
line 404.8 122 404.8 128 navy
text 404.8 132.4 "190" center size=6.4
line 422.1 122 422.1 128 navy
text 422.1 132.4 "199" center size=6.4
line 184 115 205.1 103 red
line 205.1 103 255 91 red
line 255 91 308.8 79 red
line 308.8 79 366.4 67 red
line 366.4 67 404.8 55 red
line 404.8 55 422.1 43 red
line 422.1 43 155.2 31 red
line 155.2 31 118.7 19 red
line 118.7 19 84.2 7 red
dot 184.0 115
dot 205.1 103
dot 255.0 91
dot 308.8 79
dot 366.4 67
dot 404.8 55
dot 422.1 43
dot 155.2 31
dot 118.7 19
dot 84.2 7
:::

**4. C-SCAN (circular SCAN).** The head moves from one end to the other and services requests. At the other end it **returns immediately to the beginning** without servicing any request on the return trip. It gives a **more uniform waiting time**.

75 → 86 → 112 → 140 → 170 → 190 → 199 → 0 → 23 → 41 → 60

Total = (199 − 75) + 199 + (60 − 0) = 124 + 199 + 60 = **383 cylinders**

:::fig C-SCAN: 383 cylinders (dashed: return without service)
type: draw
size: 460 156.4
line 40 137 422.1 137 navy
line 40 134 40 140 navy
text 40 144.4 "0" center size=6.4
line 84.2 134 84.2 140 navy
text 84.2 144.4 "23" center size=6.4
line 118.7 134 118.7 140 navy
text 118.7 144.4 "41" center size=6.4
line 155.2 134 155.2 140 navy
text 155.2 144.4 "60" center size=6.4
line 184 134 184 140 navy
text 184 144.4 "75" center bold size=6.4
line 205.1 134 205.1 140 navy
text 205.1 144.4 "86" center size=6.4
line 255 134 255 140 navy
text 255 144.4 "112" center size=6.4
line 308.8 134 308.8 140 navy
text 308.8 144.4 "140" center size=6.4
line 366.4 134 366.4 140 navy
text 366.4 144.4 "170" center size=6.4
line 404.8 134 404.8 140 navy
text 404.8 144.4 "190" center size=6.4
line 422.1 134 422.1 140 navy
text 422.1 144.4 "199" center size=6.4
line 184 127 205.1 115 red
line 205.1 115 255 103 red
line 255 103 308.8 91 red
line 308.8 91 366.4 79 red
line 366.4 79 404.8 67 red
line 404.8 67 422.1 55 red
line 422.1 55 40 43 dash
line 40 43 84.2 31 red
line 84.2 31 118.7 19 red
line 118.7 19 155.2 7 red
dot 184.0 127
dot 205.1 115
dot 255.0 103
dot 308.8 91
dot 366.4 79
dot 404.8 67
dot 422.1 55
dot 40.0 43
dot 84.2 31
dot 118.7 19
dot 155.2 7
:::

**5. LOOK and C-LOOK.** These are the practical versions of SCAN and C-SCAN. The arm goes **only as far as the final request** in each direction, not to the end of the disk.

LOOK: 75 → 86 → 112 → 140 → 170 → 190 → 60 → 41 → 23. Total = (190 − 75) + (190 − 23) = 115 + 167 = **282 cylinders**

C-LOOK: 75 → 86 → 112 → 140 → 170 → 190 → 23 → 41 → 60. Total = (190 − 75) + (190 − 23) + (60 − 23) = 115 + 167 + 37 = **319 cylinders**

:::fig LOOK (282 cylinders) and C-LOOK (319 cylinders)
type: draw
size: 460 256.4
line 40 105 422.1 105 navy
line 40 102 40 108 navy
text 40 112.4 "0" center size=6.4
line 84.2 102 84.2 108 navy
text 84.2 112.4 "23" center size=6.4
line 118.7 102 118.7 108 navy
text 118.7 112.4 "41" center size=6.4
line 155.2 102 155.2 108 navy
text 155.2 112.4 "60" center size=6.4
line 184 102 184 108 navy
text 184 112.4 "75" center bold size=6.4
line 205.1 102 205.1 108 navy
text 205.1 112.4 "86" center size=6.4
line 255 102 255 108 navy
text 255 112.4 "112" center size=6.4
line 308.8 102 308.8 108 navy
text 308.8 112.4 "140" center size=6.4
line 366.4 102 366.4 108 navy
text 366.4 112.4 "170" center size=6.4
line 404.8 102 404.8 108 navy
text 404.8 112.4 "190" center size=6.4
line 422.1 102 422.1 108 navy
text 422.1 112.4 "199" center size=6.4
line 184 95 205.1 84 red
line 205.1 84 255 73 red
line 255 73 308.8 62 red
line 308.8 62 366.4 51 red
line 366.4 51 404.8 40 red
line 404.8 40 84.2 29 dash
line 84.2 29 118.7 18 red
line 118.7 18 155.2 7 red
dot 184.0 95
dot 205.1 84
dot 255.0 73
dot 308.8 62
dot 366.4 51
dot 404.8 40
dot 84.2 29
dot 118.7 18
dot 155.2 7
text 36 48.4 "C-LOOK" right bold size=7
line 40 237 422.1 237 navy
line 40 234 40 240 navy
text 40 244.4 "0" center size=6.4
line 84.2 234 84.2 240 navy
text 84.2 244.4 "23" center size=6.4
line 118.7 234 118.7 240 navy
text 118.7 244.4 "41" center size=6.4
line 155.2 234 155.2 240 navy
text 155.2 244.4 "60" center size=6.4
line 184 234 184 240 navy
text 184 244.4 "75" center bold size=6.4
line 205.1 234 205.1 240 navy
text 205.1 244.4 "86" center size=6.4
line 255 234 255 240 navy
text 255 244.4 "112" center size=6.4
line 308.8 234 308.8 240 navy
text 308.8 244.4 "140" center size=6.4
line 366.4 234 366.4 240 navy
text 366.4 244.4 "170" center size=6.4
line 404.8 234 404.8 240 navy
text 404.8 244.4 "190" center size=6.4
line 422.1 234 422.1 240 navy
text 422.1 244.4 "199" center size=6.4
line 184 227 205.1 216 red
line 205.1 216 255 205 red
line 255 205 308.8 194 red
line 308.8 194 366.4 183 red
line 366.4 183 404.8 172 red
line 404.8 172 155.2 161 red
line 155.2 161 118.7 150 red
line 118.7 150 84.2 139 red
dot 184.0 227
dot 205.1 216
dot 255.0 205
dot 308.8 194
dot 366.4 183
dot 404.8 172
dot 155.2 161
dot 118.7 150
dot 84.2 139
text 36 180.4 "LOOK" right bold size=7
:::

| Algorithm | Total head movement | Remark |
|---|---|---|
| FCFS | 711 | Fair, slow |
| **SSTF** | **241** | Fast, may cause starvation |
| SCAN | 300 | Good for a heavy load |
| C-SCAN | 383 | Uniform waiting time |
| LOOK | 282 | SCAN without going to the end |
| C-LOOK | 319 | C-SCAN without going to the end |

**Selection of an algorithm**

- SSTF is common and gives a better performance than FCFS.
- SCAN and C-SCAN are better for systems with a **heavy load** on the disk, because they are less likely to cause starvation.
- The performance depends on the number and types of requests. If the queue usually has one request, all algorithms behave like FCFS.
- The requests are influenced by the file-allocation method and by the location of directories and index blocks.
- The algorithm should be written as a **separate module** of the OS, so that it can be replaced. **SSTF or LOOK** is a reasonable default choice.

**C program: SCAN with the head moving toward the larger numbers**

```
#include <stdio.h>
#include <stdlib.h>
int main(void)
{
    int q[50], n, head, size, i, j, t, pos, total = 0;
    printf("Number of requests, head position, number of cylinders: ");
    scanf("%d %d %d", &n, &head, &size);
    printf("Requests: ");
    for (i = 0; i < n; i++) scanf("%d", &q[i]);
    for (i = 0; i < n - 1; i++)              /* sort the requests */
        for (j = 0; j < n - 1 - i; j++)
            if (q[j] > q[j + 1]) { t = q[j]; q[j] = q[j + 1]; q[j + 1] = t; }
    pos = head;
    printf("%d", pos);
    for (i = 0; i < n; i++)                  /* move up */
        if (q[i] >= head) {
            total += abs(q[i] - pos);
            pos = q[i];
            printf(" -> %d", pos);
        }
    if (q[0] < head) {                       /* go to the end, then down */
        total += abs(size - 1 - pos);
        pos = size - 1;
        printf(" -> %d", pos);
        for (i = n - 1; i >= 0; i--)
            if (q[i] < head) {
                total += abs(q[i] - pos);
                pos = q[i];
                printf(" -> %d", pos);
            }
    }
    printf("\nTotal head movement = %d\n", total);
    return 0;
}
```

For the data of Example 10 (8 requests, head 75, 200 cylinders) it prints the total 300.

# 5.13 Disk Management

**Disk formatting**

- **Low-level (physical) formatting** divides the disk into sectors that the controller can read and write. Each sector has a **header, a data area (usually 512 bytes) and a trailer**. The header and trailer hold a sector number and an **error-correcting code (ECC)**.
- **Partitioning:** the OS divides the disk into one or more groups of cylinders. Each is treated as a separate disk.
- **Logical formatting:** a file system is created: maps of free and allocated space and an initial empty directory. Blocks are grouped into **clusters** to increase efficiency.
- Some programs use a partition as a large array of logical blocks without a file system: **raw disk**, raw I/O.

**Boot block.** The **bootstrap program** initializes the system, finds the kernel on the disk, loads it and starts it. A tiny **bootstrap loader** is stored in ROM. It brings in the full bootstrap program, which is stored in the **boot blocks** at a fixed location on the disk. A disk with a boot partition is a **boot disk**. In Windows the boot code is in the first sector, the **master boot record (MBR)**.

**Bad blocks.** Most disks come from the factory with some bad blocks.

- On simple disks they are handled **manually**: a program (such as `chkdsk`) finds them and marks them in the FAT.
- **Sector sparing (forwarding):** the controller keeps spare sectors and replaces each bad sector logically with a spare one.
- **Sector slipping:** all sectors from the bad one to the first spare are moved down by one.

:::note Example 11 (sector slipping)
Logical block 30 becomes defective, and the first available spare follows sector 150. What does the controller do in sector slipping?
Sector 150 is copied into the spare, 149 into 150, 148 into 149, and so on, until 31 is copied into 32. This frees sector 31, and sector 30 can be mapped to it.
:::

# 5.14 Goals and Principles of Protection

**Protection** is a mechanism for controlling the access of programs, processes or users to the resources defined by a computer system.

**Goals of protection**

- to prevent the mischievous, intentional **violation of an access restriction** by a user;
- to ensure that each program uses the resources only in ways that are **consistent with the stated policies**;
- to improve **reliability** by detecting errors at the interfaces between subsystems;
- to provide a **mechanism for the enforcement of the policies**. Mechanisms decide how something will be done; policies decide what will be done.

**Principle of least privilege.** Programs, users and systems should be given **just enough privileges to perform their tasks**. If one component fails or is compromised, the damage is as small as possible. For example, an account that can only read the marks file cannot change the marks, even if its password is stolen. In a computer system the principle is supported by fine-grained access controls, a separate account for each user, **role-based access control (RBAC)** and audit trails.

# 5.15 Domain of Protection

A computer system is a collection of **processes and objects**. Objects are **hardware objects** (CPU, memory segments, printers, disks) and **software objects** (files, programs, semaphores). Each has a unique name and can be accessed only by well-defined operations.

**Need-to-know principle:** at any time a process should be able to access only those resources that it **currently requires** to complete its task.

**Domain structure.** A process operates within a **protection domain**, which specifies the resources that it may access. An **access right** is the ability to execute an operation on an object. A domain is a collection of access rights, each an ordered pair **<object-name, rights-set>**. For example, if domain D has <file F, {read, write}>, a process in D can read and write F, but nothing else. Domains may **share** access rights.

:::fig System with three protection domains
type: draw
size: 460 125
ellipse 95 63.6 85 44 thin
ellipse 262 63.6 78 44 thin
ellipse 372 63.6 78 44 thin
text 95 113 "D1" center bold size=7.6
text 250 113 "D2" center bold size=7.6
text 384 113 "D3" center bold size=7.6
text 95 67 "<F1, {read}>" center size=7.2
text 95 55 "<F2, {read, write}>" center size=7.2
text 235 61 "<F3, {execute}>" center size=6.8
text 317 65.5 "<printer," center size=6.6
text 317 56.9 "{print}>" center size=6.6
text 396 67.2 "<F1, {read, write}>" center size=6.8
text 396 55.2 "<F4, {read}>" center size=6.8
text 317 7 "shared by D2 and D3" center italic size=6.8
line 317 15.6 317 49.6 thin
:::

The association between a process and a domain can be **static** or **dynamic**. If it is dynamic, a mechanism for **domain switching** is available. A domain can be a user, a process or a procedure.

- **UNIX:** a domain is associated with the user. Switching the domain means changing the user identification temporarily. Each file has an owner and a **setuid bit**. If the bit is on, the user ID of the process is set to that of the owner of the file while the program runs.
- **MULTICS:** the domains are organized in **rings**, numbered 0 to 7. If j < i, then **D_{i} is a subset of D_{j}**: ring 0 has the most privileges.

:::fig Ring structure of MULTICS
type: draw
size: 460 145
circle 170 73 66 thin fill=blue
circle 170 73 50 thin fill=cream
circle 170 73 34 thin fill=green
circle 170 73 17 thin fill=pink
text 170 128.9 "ring n − 1" center bold size=6.6
text 170 112.9 "..." center bold size=6.6
text 170 96.9 "ring 1" center bold size=6.6
text 170 70.4 "ring 0" center bold size=6.8
line 187 71 270 55 thin
text 274 52.4 "most privileges" left size=7
line 232 95 270 109 thin
text 274 106.4 "fewest privileges" left size=7
:::

# 5.16 Access Matrix

The **access matrix** is a model of protection. The **rows are domains** and the **columns are objects**. The entry **access(i, j)** is the set of operations that a process executing in domain D_{i} can invoke on object O_{j}.

:::note Example 12 (access matrix)
| Domain | F1 | F2 | F3 | Printer |
|---|---|---|---|---|
| D1 | read | read, write | | |
| D2 | | | read | print |
| D3 | | read | execute | |
| D4 | read, write | | | |
What can a process do in domain D1 and in D3? Which domains can print, and which can write F1?
D1: read F1; read and write F2. D3: read F2 and execute F3. Only **D2** can print, and only **D4** can write F1.
:::

The model separates **mechanism** (the matrix, and the rule that it cannot be bypassed) from **policy** (the users decide the contents of the entries).

**Domain switching.** The domains themselves are included as objects of the matrix. A process can switch from D_{i} to D_{j} if **switch ∈ access(i, j)**.

**Changing the contents of the matrix** needs three more rights:

- **Copy (\*):** an access right can be copied **within its column** (to other domains for the same object). Variants: *transfer* (the right is removed from the first domain) and *limited copy* (the copy cannot be copied again).
- **Owner:** a process in the domain with the owner right for O_{j} can **add and remove any right in column j**.
- **Control:** applies only to domain objects. If access(i, j) includes control, a process in D_{i} can **remove any access right from row j**.

:::fig Access matrix with domains as objects and the copy, owner, control and switch rights
type: draw
size: 460 142.4
poly 22 111 56 111 56 127 22 127 thin fill=grey
poly 56 111 114 111 114 127 56 127 thin fill=grey
text 85 116.6 "F1" center bold size=6.8
poly 114 111 184 111 184 127 114 127 thin fill=grey
text 149 116.6 "F2" center bold size=6.8
poly 184 111 246 111 246 127 184 127 thin fill=grey
text 215 116.6 "F3" center bold size=6.8
poly 246 111 292 111 292 127 246 127 thin fill=grey
text 269 116.6 "D1" center bold size=6.8
poly 292 111 338 111 338 127 292 127 thin fill=grey
text 315 116.6 "D2" center bold size=6.8
poly 338 111 392 111 392 127 338 127 thin fill=grey
text 365 116.6 "D3" center bold size=6.8
poly 392 111 438 111 438 127 392 127 thin fill=grey
text 415 116.6 "D4" center bold size=6.8
poly 22 85 56 85 56 111 22 111 thin fill=grey
text 39 95.6 "D1" center bold size=6.8
poly 56 85 114 85 114 111 56 111 thin fill=cream
text 85 95.6 "read*" center size=6.8
poly 114 85 184 85 184 111 114 111 thin fill=white
poly 184 85 246 85 246 111 184 111 thin fill=cream
text 215 99.9 "owner" center size=6.8
text 215 91.3 "read" center size=6.8
poly 246 85 292 85 292 111 246 111 thin fill=white
poly 292 85 338 85 338 111 292 111 thin fill=green
text 315 95.6 "switch" center size=6.8
poly 338 85 392 85 392 111 338 111 thin fill=white
poly 392 85 438 85 438 111 392 111 thin fill=white
poly 22 59 56 59 56 85 22 85 thin fill=grey
text 39 69.6 "D2" center bold size=6.8
poly 56 59 114 59 114 85 56 85 thin fill=white
poly 114 59 184 59 184 85 114 85 thin fill=cream
text 149 73.9 "read*" center size=6.8
text 149 65.3 "owner" center size=6.8
poly 184 59 246 59 246 85 184 85 thin fill=cream
text 215 69.6 "write" center size=6.8
poly 246 59 292 59 292 85 246 85 thin fill=white
poly 292 59 338 59 338 85 292 85 thin fill=white
poly 338 59 392 59 392 85 338 85 thin fill=green
text 365 73.9 "switch" center size=6.8
text 365 65.3 "control" center size=6.8
poly 392 59 438 59 438 85 392 85 thin fill=green
text 415 69.6 "switch" center size=6.8
poly 22 33 56 33 56 59 22 59 thin fill=grey
text 39 43.6 "D3" center bold size=6.8
poly 56 33 114 33 114 59 56 59 thin fill=white
poly 114 33 184 33 184 59 114 59 thin fill=cream
text 149 43.6 "read" center size=6.8
poly 184 33 246 33 246 59 184 59 thin fill=cream
text 215 43.6 "execute" center size=6.8
poly 246 33 292 33 292 59 246 59 thin fill=white
poly 292 33 338 33 338 59 292 59 thin fill=white
poly 338 33 392 33 392 59 338 59 thin fill=white
poly 392 33 438 33 438 59 392 59 thin fill=white
poly 22 7 56 7 56 33 22 33 thin fill=grey
text 39 17.6 "D4" center bold size=6.8
poly 56 7 114 7 114 33 56 33 thin fill=cream
text 85 21.9 "read" center size=6.8
text 85 13.3 "write" center size=6.8
poly 114 7 184 7 184 33 114 33 thin fill=white
poly 184 7 246 7 246 33 184 33 thin fill=white
poly 246 7 292 7 292 33 246 33 thin fill=green
text 269 17.6 "switch" center size=6.8
poly 292 7 338 7 338 33 292 33 thin fill=white
poly 338 7 392 7 392 33 338 33 thin fill=white
poly 392 7 438 7 438 33 392 33 thin fill=white
text 230 130.4 "objects (columns)" center italic size=6.8
:::

:::note Example 13 (copy and owner rights)
Object F2 has the entries: D1: `write*`, D2: `read* owner`, D3: empty. (a) Can D1 give the write right for F2 to D3? (b) Can D2 remove the write right of D1 for F2? (c) Can D1 give the write right for F1 to D3?
(a) **Yes**, the * allows copying within the column F2. (b) **Yes**, D2 is the owner of F2. (c) **No**, a copy right works only in its own column.
:::

**Implementation in brief:** the matrix is usually sparse, so it is stored in one of these forms:

- **Global table** of the triples <domain, object, rights-set>: simple but large.
- **Access lists for objects:** each column is stored with its object: a list of <domain, rights-set>.
- **Capability lists for domains:** each row is stored with its domain: a list of objects with the allowed operations.
- **Lock-key mechanism:** each object has a list of bit patterns (locks) and each domain a list of keys. Access is allowed if a key fits a lock.

# 5.17 Practice (with answers)

:::panel
1. **Which file operation needs no actual I/O?** Reposition (seek).
2. **Which directory structure allows sharing without cycles?** Acyclic graph.
3. **What is a mount point?** The directory at which a file system is attached.
4. **A file starts at block 30 and has the length 8 (contiguous). Which block holds logical block 5?** 30 + 5 = 35.
5. **Block size 1 KB, pointer 4 bytes. How large can a file be with one index block?** 256 × 1 KB = 256 KB.
6. **Which allocation method suffers from external fragmentation?** Contiguous.
7. **The head is at 60, and the queue is 30, 110, 85. Find the head movement for FCFS and SSTF.** FCFS: 30 + 80 + 25 = 135. SSTF: 85, 110, 30: 25 + 25 + 80 = 130.
8. **What is the average rotational latency at 6000 rpm?** One rotation is 10 ms, so 5 ms.
9. **Which principle says that a program gets just enough rights?** The principle of least privilege.
10. **What are the rows and columns of the access matrix?** Rows: domains. Columns: objects.
:::

# Quick Revision

:::panel
- File: attributes, operations, types. Access: sequential, direct, indexed.
- Directories: single-level, two-level, tree, acyclic graph, general graph.
- Mounting attaches a file system at a mount point. Consistency: UNIX, session, immutable.
- Layers: logical file system, file-organization module, basic file system, I/O control, devices.
- On disk: boot control block, volume control block, directory, FCB. VFS uses vnodes.
- Allocation: contiguous (start, length), linked (FAT), indexed (inode).
- Free space: bit vector, linked list, grouping, counting.
- Access time = seek time + rotational latency + transfer time.
- Scheduling: FCFS, SSTF, SCAN, C-SCAN, LOOK, C-LOOK.
- Protection: least privilege, need to know, domains, access matrix (copy, owner, control, switch).
:::

# 5.18 Important Exam Questions

:::panel
1. Explain the file attributes, file operations and access methods.
2. Explain the directory structures with diagrams.
3. What is file-system mounting? Explain file sharing and consistency semantics.
4. Explain the layered file system, and the on-disk and in-memory structures.
5. Explain contiguous, linked and indexed allocation with their advantages and disadvantages.
6. Explain the FAT and the UNIX inode.
7. Explain the methods of free-space management.
8. Explain the structure of a magnetic disk and the types of disk attachment.
9. For a given queue of requests, find the total head movement for all six algorithms.
10. Explain disk formatting, the boot block and the handling of bad blocks.
11. What are the goals and principles of protection? Explain the domain of protection.
12. Explain the access matrix with the copy, owner, control and switch rights.
:::

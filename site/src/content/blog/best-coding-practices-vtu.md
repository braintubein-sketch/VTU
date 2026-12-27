---
title: "VTU Lab Exam: Coding Habits That Save Marks"
description: "How VTU programming lab exams are marked, what to write in the procedure part, how to test and debug under time pressure, and how to answer common viva questions."
date: 2026-02-02
updated: 2026-12-27
author: "Braintube Editorial"
---
Most students lose lab marks for small reasons: a program that works for one input only, a write-up with no algorithm, or a viva answer that stops after one line. These habits fix that, and you can practise them in the weekly lab.

## How the lab exam is marked

VTU's syllabus suggests this split for practical exams: 20% for the write-up, 60% for conducting the experiment and the result, and 20% for the viva. You pick a program from a set prepared by the internal and external examiners.

You may change your program only once, and the marks for the procedure part are then taken away. So before you ask for a change, give the program you picked five honest minutes.

## 1. Write the algorithm before the code

The write-up is worth marks even if your program never runs. Give it:

- the aim in one sentence
- the algorithm in numbered steps
- the program, or its main function
- the expected output for one sample input

Writing the steps first also shows you the loops and conditions, so the typing goes faster.

## 2. Use names that explain themselves

Compare these two lines:

```c
if (a[m] == k) return m;
if (list[mid] == key) return mid;
```

They do the same thing, but the examiner can follow the second one without asking you. Short names such as `i` and `j` are fine for loop counters.

## 3. Compile early and often

Don't type 60 lines and then compile. Write the input part, compile and run it. Add one function, then compile again. When an error appears, you know it is in the last few lines.

Read the **first** error message only. A single missing semicolon can produce ten errors further down, and they vanish when you fix the first.

## 4. Test more than the easy case

Before you call the examiner, run your program with:

- a normal input
- the smallest input, such as one element or an empty list
- a case that should fail, such as searching for a value that is not there, popping an empty stack or dividing by zero

Handling these takes two or three `if` statements, and it answers the most common question in the viva: "What happens if I give this input?"

## 5. Learn to find a bug calmly

When the output is wrong, print the values inside the loop and compare them with what you expect on paper:

```c
printf("low=%d high=%d mid=%d\n", low, high, mid);
```

The first line where the two differ is where the bug is. Most bugs in lab programs are a loop that runs one time too many, a variable that was never given a starting value, or `=` typed in place of `==`.

## 6. Prepare the viva with the program in front of you

Examiners usually start from your own code. For every program in the manual, be ready to answer:

- What does this line do?
- What is the time complexity, and why?
- Where is this algorithm used?
- What changes if the input is already sorted, or has duplicates?
- Why did you use this data structure and not another?

If you don't know an answer, say so and tell them what you do know about the topic. Guessing usually leads to a harder question.

## The night before

Pick the five programs you find hardest and write each one from memory on paper. Check them against your record, then sleep. If you can write the difficult ones, the rest will come back to you in the lab.

For the theory behind the programs, use our [module-wise notes](/notes/), and read [how to prepare a lab record and manual](/blog/vtu-lab-manual-tips/) for the rest of the semester.

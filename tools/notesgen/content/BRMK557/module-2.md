---
code: BRMK557
subject: Research Methodology and Intellectual Property Rights
scheme: VTU 2022 Scheme
module: 2
title: Literature Review, Technical Reading and Citations
syllabus: Literature Review and Technical Reading: New and Existing Knowledge, Analysis and Synthesis of Prior Art, Bibliographic Databases, Web of Science, Google and Google Scholar, Effective Search, Introduction to Technical Reading, Conceptualizing Research, Critical and Creative Reading, Taking Notes While Reading, Reading Mathematics and Algorithms, Reading a Datasheet. Attributions and Citations: Giving Credit, Functions and Attributes of Citations, Impact of Title and Keywords, Knowledge Flow through Citation, Citing Datasets, Styles for Citations, Acknowledgments and Attributions. (Text: Santosh M. Nejakar and Harish Bendigeri, Research Methodology and Intellectual Property Rights)
---

# 2.1 Literature Review

The **literature** of a subject is everything that has been published about it: journal papers, conference papers, books, theses, patents, standards and reports. A **literature review** is a critical study of this material to find out what is known, what is not known, and where the new work fits.

**Why it is done**

- To learn the present state of the subject and its main methods
- To avoid repeating work that is already done
- To find the **gap** that the new project can fill
- To choose suitable methods, tools and data
- To compare the new results with earlier results later on
- To give credit to earlier workers

A review is not a list of summaries. It groups the papers, compares them and gives a judgement.

## 2.1.1 New and existing knowledge

Research moves between two kinds of knowledge.

**Existing knowledge** is what has already been found and published. It is needed to see the problem in its context. It tells us the theory, the methods that worked, the methods that failed and the values reported by others.

**New knowledge** is what the project adds. It can be a new fact, a new method, a better design, or a new explanation of an old result. It can be recognised as new only when it is compared with existing knowledge.

:::fig From existing knowledge to new knowledge
type: flow
Existing knowledge | papers, books, patents, standards | blue
Gap | what is missing, doubtful or in conflict | cream
Research | question, method, data, analysis | green
New knowledge | new fact, method or design | pink
Publication | becomes existing knowledge for others | lav
:::

**How existing knowledge contributes to the research process**

1. It gives the **background** and the meaning of technical terms.
2. It **justifies** the project: it shows that the problem is real and is not yet solved.
3. It helps to **narrow** the topic to a clear question.
4. It gives **tested methods** and saves time and money.
5. It gives **values for comparison** (a baseline or benchmark).
6. It warns about **mistakes** made earlier.

**How new knowledge contributes**

1. It fills the gap or removes a doubt.
2. It corrects or improves old results.
3. It extends a method to a new field.
4. It leads to new products, patents and new questions.

**Example.** Existing knowledge: solar panels lose power when dust collects on them, and washing needs much water. Gap: no low-cost dry cleaning method for small roof systems. New knowledge: a wiper driven by a small motor recovers a measured share of the lost power without water.

## 2.1.2 Analysis and synthesis of prior art

**Prior art** is all information made public before a given date about an idea: papers, patents, products and even talks. The review of prior art has two parts.

- **Analysis** takes each source apart. What was the problem? Which method and data were used? What was found? What are the strong and weak points?
- **Synthesis** puts the sources together. What do they agree on? Where do they differ? What pattern can be seen? What is missing?

A **synthesis matrix** is a table with one row for each source and one column for each point of comparison. Reading a row gives the analysis of one paper. Reading a column gives the synthesis.

| Source | Method | Data | Result | Limitation |
|---|---|---|---|---|
| Paper A | Sound sensor and threshold | 20 leaks in a laboratory | Finds 75% of the leaks | Fails in noise |
| Paper B | Pressure sensor and model | Computer simulation | Finds large leaks only | Not tested on a real pipe |
| Paper C | Sound sensor and neural network | 200 leaks in a laboratory | Finds 93% of the leaks | Metal pipes only |
| **Seen in the columns** | Sound works better | Mostly laboratory data | Learning methods are better | **Gap: buried plastic pipes in the field** |

**Good questions during analysis:** Is the sample large enough? Are the assumptions true? Is the comparison fair? Do the data support the conclusion? Who paid for the work?

**Writing the review:** arrange it by theme, by method or by time, and not paper by paper. End each group with one or two sentences of your own judgement. End the review with the gap and the aim of the project.

# 2.2 Bibliographic Databases

A **bibliographic database** is an organised digital collection of records of published work. A record holds the title, authors, abstract, keywords, journal, year, references and the number of citations. Some databases also give the full text.

**Examples:** Web of Science, Scopus, Google Scholar, IEEE Xplore, ScienceDirect, ASCE Library, ACM Digital Library, PubMed. Indian students also use **Shodhganga** (theses) and the **NDLI** (National Digital Library of India).

## 2.2.1 Web of Science

**Web of Science (WoS)** is a subscription database, now owned by **Clarivate**. It began with the work of Eugene Garfield on citation indexing. It covers selected journals, conference papers and books in science, engineering, social science and arts.

**Key features**

1. **Selected content.** Journals are chosen by editors, so most of the content is peer reviewed.
2. **Search by many fields:** topic, title, author, publication name, year, organisation, DOI.
3. **Search operators:** AND, OR, NOT, NEAR and wildcards such as \*.
4. **Citation network.** For each paper we can see the papers it cites, the papers that cite it, and related papers that share references.
5. **Filters** by year, subject, document type, country and open access.
6. **Sorting** by date, relevance or number of citations.
7. **Citation report** with the total citations and the h-index of an author or a set of papers.
8. **Journal data:** the impact factor is given in the Journal Citation Reports of the same company.
9. **Alerts and export.** Saved searches send an e-mail when a new paper appears; records go to reference managers such as EndNote, Zotero and Mendeley.

**How it is used in research:** start with a topic search, reduce the list with filters, sort by citations to find the key papers, follow their references **backward** and the citing papers **forward**, then save the list and set an alert.

**Limits:** it needs a paid subscription, it covers fewer conference papers and regional journals, and new papers have few citations.

## 2.2.2 Google and Google Scholar

**Google** searches the whole web. It is good for a first idea of a topic, for definitions, data sheets, news and company pages. The quality is mixed, anyone can publish on the web, and the order of results does not show scientific quality.

**Google Scholar** searches scholarly material: papers, theses, books, abstracts, patents and court opinions from publishers, universities and repositories. It is free.

**Features of Google Scholar:** "Cited by" link, "Related articles", "All versions" (often a free PDF), "Cite" button that gives the reference in common styles, author profiles with h-index, search within the citing papers, e-mail alerts, and a personal library.

**Limits:** it has little quality control, it may include papers from predatory journals, it has fewer filters, and its citation counts are higher because it counts many kinds of documents.

## 2.2.3 Comparison

| Point | Web of Science | Google Scholar | Google |
|---|---|---|---|
| Cost | Subscription | Free | Free |
| Content | Selected, mostly peer reviewed | Very wide scholarly content | The whole web |
| Quality control | High | Low | None |
| Filters | Many | Few | Few |
| Citation data | Exact and clean | Larger, may contain errors | No |
| Best use | Final, systematic review | Finding papers and free copies | First idea, products, datasheets |

# 2.3 Effective Search: The Way Forward

An effective search finds the important papers without a flood of useless ones.

:::fig Steps of an effective search
type: steps
cols: 4
Write the question | in one sentence | blue
Pick key ideas | two to four ideas | blue
List other words | synonyms, short forms, spellings | cream
Build the search text | AND, OR, quotation marks | cream
Search | two or more databases | green
Filter | year, type, subject | green
Follow the links | references and citing papers | pink
Record | save the search and the papers; set an alert | lav
:::

**Operators**

| Operator | Effect | Example |
|---|---|---|
| "..." | The exact phrase | "leak detection" |
| AND | Both words must occur; fewer results | pipe AND leak |
| OR | Either word; more results | leak OR leakage |
| NOT, or a minus sign | Leaves out a word | leak NOT gas |
| \* | Any ending (Web of Science) | detect\* finds detect, detection, detector |
| site: | One web site only (Google) | site:nptel.ac.in turbine |
| filetype: | One type of file (Google) | LM35 filetype:pdf |
| author: | Papers of one author (Google Scholar) | author:raman scattering |

:::note Example 1 (Building a search text)
**Question.** Build a search text for the question: "Can machine learning detect leaks in plastic water pipes?"

**Solution.**

**Key ideas:** machine learning; leak detection; plastic water pipe.

**Other words:** neural network, deep learning; leakage; PVC, HDPE, pipeline.

Words with the same meaning are joined by OR and put in brackets. The ideas are joined by AND:

("machine learning" OR "neural network" OR "deep learning") AND (leak OR leakage) AND (pipe OR pipeline) AND (PVC OR HDPE OR plastic)

If there are too many results, limit the years or add the word "water". If there are too few, remove the last bracket.
:::

**More advice for finding relevant literature with a search engine**

1. Start with a **recent review paper**; it gives the main references in one place.
2. Use the technical words of the subject and not a full sentence.
3. Look at the title first, then the abstract, then the conclusion.
4. Use the "Cited by" link to find newer papers and the reference list to find older ones.
5. Search the names of the main research groups.
6. Check the quality: peer review, publisher, number of citations, other work of the authors.
7. Do not stop at the first page of results.
8. Keep a record of the search words, the date and the database, so that the search can be repeated.
9. **Stop** when new searches keep giving papers that you already have.

# 2.4 Introduction to Technical Reading

Technical reading is different from reading a story. A paper is not read from the first line to the last. The reader looks for an answer and moves back and forth.

**Parts of a paper and what they give**

| Part | What the reader learns |
|---|---|
| Title, keywords | The subject; is it relevant? |
| Abstract | Problem, method and main result in short |
| Introduction | Background, gap and aim |
| Method | How the work was done; can it be repeated? |
| Results | What was found; figures and tables |
| Discussion | Meaning of the results; limits |
| Conclusion | Main message; future work |
| References | Where to read more |

**Reading in three passes**

:::fig Reading a paper in three passes
type: draw
size: 460 73.6
poly 0 22.6 94 22.6 94 62.6 0 62.6 thin fill=blue
text 47 46 "Pass 1: quick look" center size=6.8
text 47 37.6 "title, abstract, headings," center size=6.8
text 47 29.2 "figures, conclusion" center size=6.8
arrow 94 42.6 119 42.6 navy
poly 119 42.6 169 67.6 219 42.6 169 17.6 thin fill=cream
text 169 41.8 "Useful for" center size=6.4
text 169 33.4 "my work?" center size=6.4
arrow 219 42.6 244 42.6 navy
text 230 48 "Yes" center bold green size=6.2
text 169 7 "No: leave it" center italic size=6.2
poly 244 22.6 338 22.6 338 62.6 244 62.6 thin fill=green
text 291 46 "Pass 2: read for content" center size=6.8
text 291 37.6 "main ideas, results" center size=6.8
text 291 29.2 "skip long proofs" center size=6.8
arrow 338 42.6 366 42.6 navy
poly 366 22.6 460 22.6 460 62.6 366 62.6 thin fill=pink
text 413 46 "Pass 3: read in depth" center size=6.8
text 413 37.6 "redo the steps," center size=6.8
text 413 29.2 "question everything" center size=6.8
:::

- **Pass 1 (5 to 10 minutes):** read the title, abstract, headings, figures and conclusion. Decide if the paper is useful.
- **Pass 2 (about an hour):** read the content, study the figures and tables, mark the points not understood and the references worth reading. Skip long proofs.
- **Pass 3 (several hours):** do this only for the most important papers. Follow every step, repeat the calculations and question every assumption.

## 2.4.1 Conceptualizing research

**Conceptualizing** means forming a clear picture of the research: the problem, why it matters, what is known, what is missing and how it can be solved. It turns a general interest into a definite research question.

To do it, a researcher must read enough to know the **front line** of the subject. The gap must be:

- **significant:** other people want the answer;
- **new:** nobody has solved it;
- **possible:** it can be done with the time and equipment available.

**Steps:** (1) read reviews and key papers, (2) draw a concept map that joins the main ideas, (3) list what is agreed, what is doubtful and what is missing, (4) state the question, (5) state the expected contribution, (6) discuss it with the guide and improve it.

This is difficult for a beginner because it needs both wide reading and depth. It becomes easier with regular reading and discussion.

## 2.4.2 Critical and creative reading

**Critical reading** means not accepting a statement only because it is printed. The reader tests it.

*Questions of a critical reader*

1. Is the problem the right one, and is it stated clearly?
2. Are there simpler solutions that the authors did not consider?
3. Are the assumptions reasonable?
4. Is the method suitable, and is it explained fully?
5. Are the data enough and are they shown fairly? Are there error bars?
6. Does the conclusion follow from the data, or does it claim too much?
7. What are the limits, and do the authors admit them?

**Creative reading** is the positive side. The reader builds on the paper.

*Questions of a creative reader*

1. What are the good ideas in this paper?
2. Can they be used in another field or on another problem?
3. What can be improved or extended?
4. What would happen if an assumption is changed?
5. If I start today, what is the next step?

| Point | Critical reading | Creative reading |
|---|---|---|
| Attitude | Doubts and tests | Looks for new chances |
| Main question | Is it correct? | What can be done with it? |
| Result | Knows the strong and weak points | New ideas for research |
| Order | Usually first | Usually after the critical reading |

**Steps of the process:** get an overview, read for content, mark the claims and the evidence, test each claim, compare with other papers, list the weak points, think of extensions, and write a short note with your own view.

## 2.4.3 Taking notes while reading

Notes save the reader from reading the same paper again. They also help to avoid plagiarism, because the source is written down at once.

**What to note for each paper**

- Full reference (authors, title, journal, year, volume, pages, DOI)
- The problem and the main idea in one or two sentences **in your own words**
- Method, data and conditions
- Main results with numbers and units
- Strong points, weak points and open questions
- How it helps your own project
- Exact words, if copied, inside quotation marks with the page number

**Advice:** write notes on the paper or in a file, use a fixed format, write a summary after closing the paper, give keywords so that notes can be searched, and use a **reference manager** (Zotero, Mendeley, EndNote).

# 2.5 Reading Mathematics and Algorithms

## 2.5.1 Reading mathematics

Mathematics gives the idea in a short and exact form. It must be read slowly.

1. Read the text before and after the equation to know its purpose.
2. **List every symbol** with its meaning and unit.
3. Check the **units** on both sides.
4. Try **simple values or limits:** zero, one, very large.
5. Work out the missing steps on paper.
6. Say the equation in words.
7. Note the assumptions and the range in which it is valid.

:::note Example 2 (Reading an equation)
**Question.** A paper gives the terminal voltage of a battery as V = E − I r. Show how a careful reader studies this equation.

**Solution.**

**Symbols:** V terminal voltage (volt), E electromotive force (volt), I current (ampere), r internal resistance (ohm).

**Units:** ampere × ohm = volt, so all the terms are in volts. The equation is consistent.

**Limits:** for I = 0, V = E. This is the open circuit. For V = 0, I = E/r. This is the short-circuit current.

**Numbers:** for E = 12.6 V, r = 0.05 Ω and I = 20 A, V = 12.6 − 20 × 0.05 = 11.6 V. This looks right for a car battery.

**In words:** the voltage at the terminals falls in a straight line as the current rises.

**Assumption:** r is constant. In a real battery r changes with charge and temperature, so this is a point to question.
:::

## 2.5.2 Reading algorithms

An **algorithm** is a finite list of clear steps that turns an input into an output. It is given as pseudocode, a flow chart or a program.

1. Find the **input**, the **output** and the purpose.
2. Read the structure first: loops, conditions, functions.
3. **Trace it by hand** with a small input and write the variables in a table.
4. Ask when it stops and if it always stops.
5. Test special cases: empty input, one item, repeated items.
6. Find the time and the memory it needs.
7. Write the program yourself and compare the results with the paper.

:::note Example 3 (Tracing an algorithm)
**Question.** Trace the following steps for the list 7, 3, 9, 5. What does the algorithm find, and how many comparisons are made?

m = first item; for each later item x: if x > m then m = x; output m

**Solution.**

| Item x | Is x > m? | m after the step |
|---|---|---|
| start | – | 7 |
| 3 | No | 7 |
| 9 | Yes | 9 |
| 5 | No | 9 |

The output is 9, so the algorithm finds the **largest item**. For 4 items it makes 3 comparisons, and for n items it makes n − 1. A special case: the list must not be empty, because then there is no first item.
:::

# 2.6 Reading a Datasheet

A **datasheet** is a document from the manufacturer that describes a component, a material or a machine. It tells what the part does, its limits and how to use it. Engineers read datasheets to choose parts and to design safely.

**Order of reading**

1. **Title, features and applications** on the first page: is it the right part?
2. **Absolute maximum ratings:** limits that must never be crossed, even for a moment. They are not working values.
3. **Recommended operating conditions** and **electrical characteristics:** minimum, typical and maximum values and the conditions of the test.
4. **Pin diagram and package** size.
5. **Graphs:** how the values change with temperature, load or supply.
6. **Application circuits** and layout advice.
7. **Notes, revision date and ordering code.**

**Advice:** design with the **minimum or maximum** value and not with the typical value. Read the footnotes. Download the datasheet from the manufacturer and check the revision.

:::fig The LM35 sensor connected to a microcontroller
type: draw
size: 460 81.6
poly 85 23.6 155 23.6 155 63.6 85 63.6 thin fill=cream
text 120 42.8 "LM35" center size=6.8
text 120 34.4 "temperature sensor" center size=6.8
poly 275 23.6 365 23.6 365 63.6 275 63.6 thin fill=blue
text 320 42.8 "Microcontroller" center size=6.8
text 320 34.4 "10-bit ADC, 5 V" center size=6.8
arrow 155 43.6 275 43.6 navy
text 215 49 "output: 10 mV per °C" center size=6.8
line 120 63.6 120 75.6 navy
text 126 69 "+5 V supply" left size=6.6
line 120 23.6 120 11.6 navy
line 112 11.6 128 11.6 thick
text 134 7 "ground" left size=6.6
:::

:::note Example 4 (Using the datasheet of the LM35)
**Question.** The datasheet of the LM35 temperature sensor gives: scale factor 10 mV/°C, supply 4 V to 30 V, range −55°C to 150°C, accuracy ±0.5°C at 25°C. It is connected to a 10-bit converter with a 5 V reference. Find the output at 37°C, the reading of the converter and the smallest temperature change that can be seen. Is a 5 V supply allowed?

**Solution.**

**Supply:** 5 V lies between 4 V and 30 V, so it is allowed.

**Output at 37°C:** 37 × 10 = **370 mV**

**One step of the converter:** 5000 mV/1024 = 4.88 mV

**Reading:** 370/4.88 = 75.8, so the converter shows **75**

**Smallest change:** 4.88/10 = **0.49°C** for one step

The step is nearly equal to the accuracy of the sensor, so a finer converter alone would not make the thermometer much better. This is learnt only by reading both datasheets.
:::

# 2.7 Attributions and Citations

**Attribution** means naming the person whose idea, words, data or figure we use. A **citation** is a short mark in the text that points to the source. A **reference** is the full detail of the source, given in the list at the end.

## 2.7.1 Giving credit wherever due

Credit must be given for ideas, methods, data, figures, exact words and programs taken from others. It is not needed for **common knowledge**, such as "water boils at 100°C at sea level", or for the writer's own new results.

**Ways of using a source**

- **Quotation:** the exact words in quotation marks with the citation; used rarely in engineering.
- **Paraphrase:** the same idea in new words, with the citation.
- **Summary:** the main points in short form, with the citation.

If a figure is copied, permission of the owner may also be needed in addition to the citation.

## 2.7.2 Citations: functions and attributes

**Functions of a citation**

1. **It helps to verify.** The reader can check the source and judge the statement.
2. **It acknowledges.** Credit goes to the people who did the earlier work.
3. **It connects.** It shows how the new work is linked to the old, and it guides the reader to more information.
4. It **supports an argument** and shows that the writer has read the subject.
5. It **protects the writer** from the charge of plagiarism.

**Attributes of a good citation:** it is relevant, correct in every detail, complete enough to find the source, placed next to the statement it supports, taken from the original source, and written in one uniform style.

## 2.7.3 Citations that fail to achieve their goal

Some citations do not help the reader. They are not proper scholarly practice.

| Type | What is wrong | Why the reader does not benefit |
|---|---|---|
| **Spurious citation** | Added where none is needed, or it does not support the statement | The reader wastes time and does not find the proof |
| **Biased citation** | Friends' or colleagues' work is cited without a real link, or rivals' important work is left out | The reader gets a one-sided picture |
| **Unneeded self-citation** | The author cites own old papers only to raise the count | It gives a false idea of importance |
| **Coercive citation** | An editor or reviewer forces the author to cite certain papers without a scientific reason | It serves the journal's count and not the reader |

Self-citation is not wrong by itself. It is correct when the new paper really continues the author's earlier work.

Other failures are: citing a paper without reading it, giving a wrong page or a dead link, citing a review for a result that belongs to the original paper, and a long chain such as [3–25] without telling what each one says.

## 2.7.4 Impact of title and keywords on citations

A paper can be cited only if it is **found and understood**. The title is read most often, and databases search the title, abstract and keywords.

**Title**

- It should be short, clear and exact, and should contain the main technical words.
- A title that states the result or the method helps the reader to decide.
- Avoid unknown short forms, jokes, very long titles, formulas, and empty words such as "A study of".
- Studies of citation data have often found that very long titles get fewer citations, but this depends on the subject.

**Keywords**

- Choose words that other researchers will type in a search.
- Use both a wide term and a narrow term, and common synonyms.
- Do not only repeat the words of the title; add new ones.
- Use standard terms of the subject, such as the IEEE thesaurus.

| Poor title | Better title |
|---|---|
| A Study on Pipes | Detection of Small Leaks in Buried Plastic Pipes using Sound and a Neural Network |
| New Results on LDR and ESP | Low-Cost Street Light Control with Light Sensors and Wi-Fi |

Better title and keywords → the paper appears in more searches → more people read it → more citations.

## 2.7.5 Knowledge flow through citation

When a paper cites another, knowledge passes from the **cited** paper to the **citing** paper. Papers joined by such links form a **citation network**. Knowledge also flows when people write papers together; this gives a **co-authorship network**.

:::fig Knowledge flow through a citation network
type: draw
size: 460 135
poly 37 95.6 83 95.6 83 119.6 37 119.6 thin fill=cream
text 60 102.6 "P1" center bold size=7
text 60 123 "2016" center size=6.6
poly 37 39.6 83 39.6 83 63.6 37 63.6 thin fill=cream
text 60 46.6 "P2" center bold size=7
text 60 29 "2017" center size=6.6
poly 167 95.6 213 95.6 213 119.6 167 119.6 thin fill=blue
text 190 102.6 "P3" center bold size=7
text 190 123 "2019" center size=6.6
poly 167 39.6 213 39.6 213 63.6 167 63.6 thin fill=blue
text 190 46.6 "P4" center bold size=7
text 190 29 "2020" center size=6.6
poly 297 67.6 343 67.6 343 91.6 297 91.6 thin fill=green
text 320 74.6 "P5" center bold size=7
text 320 95 "2023" center size=6.6
poly 397 67.6 443 67.6 443 91.6 397 91.6 thin fill=pink
text 420 74.6 "P6" center bold size=7
text 420 95 "2025" center size=6.6
arrow 84 107.6 166 107.6 navy
arrow 84 99.6 166 57.6 navy
arrow 84 51.6 166 51.6 navy
arrow 214 105.6 296 85.6 navy
arrow 214 53.6 296 73.6 navy
arrow 344 79.6 396 79.6 navy
text 230 7 "An arrow from P1 to P3 means: P3 cites P1, so knowledge flows from P1 to P3." center italic size=6.8
:::

**Reading the network**

- P1 and P2 are the oldest papers. Their ideas flow to P3 and P4.
- P5 uses the ideas of P3 and P4. P6 uses P5. So the idea of P1 reaches P6 **indirectly**, though P6 does not cite P1.
- P4 joins two ideas, since it cites both P1 and P2.
- A paper with many outgoing arrows is an influential paper.
- Following the arrows **backward** gives the origin of an idea. Following them **forward** gives its later growth.

**Two useful relations**

:::fig Two ways in which citations join papers
type: draw
size: 460 108
poly 37 69.6 83 69.6 83 93.6 37 93.6 thin fill=blue
text 60 76.6 "A" center bold size=7
poly 37 21.6 83 21.6 83 45.6 37 45.6 thin fill=blue
text 60 28.6 "B" center bold size=7
poly 142 45.6 188 45.6 188 69.6 142 69.6 thin fill=cream
text 165 52.6 "C" center bold size=7
arrow 83 77.6 141 63.6 navy
arrow 83 37.6 141 51.6 navy
text 112 7 "A and B both cite C: bibliographic coupling" center size=6.6
poly 362 69.6 408 69.6 408 93.6 362 93.6 thin fill=cream
text 385 76.6 "A" center bold size=7
poly 362 21.6 408 21.6 408 45.6 362 45.6 thin fill=cream
text 385 28.6 "B" center bold size=7
poly 267 45.6 313 45.6 313 69.6 267 69.6 thin fill=green
text 290 52.6 "D" center bold size=7
arrow 314 63.6 361 77.6 navy
arrow 314 51.6 361 37.6 navy
text 338 7 "D cites both A and B: co-citation" center size=6.6
text 230 96 "(here an arrow points from the citing paper to the cited paper)" center italic size=6.4
:::

- **Bibliographic coupling:** two papers are coupled when both cite the same earlier paper. They probably work on similar problems.
- **Co-citation:** two papers are co-cited when a later paper cites both of them.

**Uses:** finding key papers, finding research groups, seeing how a subject grows, and measuring impact.

:::note Example 5 (Counting citations and the h-index)
**Question.** (a) In the network above, how many citations does each paper have? (b) An author has five papers with 12, 7, 4, 3 and 1 citations. Find the h-index.

**Solution.**

(a) Count the arrows that leave each paper: P1 has 2 (from P3 and P4), P2 has 1, P3 has 1, P4 has 1, P5 has 1 and P6 has 0.

(b) The **h-index** is the largest number h such that h papers have at least h citations each. The third paper has 4 citations (4 ≥ 3), but the fourth has only 3 (3 < 4). So **h = 3**.
:::

**Caution:** the number of citations is not the same as quality. A paper may be cited because it is wrong, and different subjects have different habits of citation.

## 2.7.6 Citing datasets

Data are also a product of research. A dataset must be cited like a paper so that the maker gets credit, other people can get the same data, and the results can be repeated.

**A dataset citation contains:** creator, year, title of the dataset, version, publisher or repository, and a permanent identifier such as a **DOI**. Add the date of access if the data change with time.

*Form:* Creator (Year). *Title of dataset* (Version). Repository. DOI or link.

*Example:* Fisher, R. A. (1936). *Iris* [Data set]. UCI Machine Learning Repository. https://doi.org/10.24432/C56C76

Follow the **licence** of the data, and do not cite only the web page from which it was downloaded if an original source exists.

## 2.7.7 Styles for citations

A **citation style** is a set of rules for the mark in the text and the entry in the reference list. Each journal asks for one style. Engineers in India mostly use the **IEEE** style (electrical, electronics, computer) and the **ASCE** style (civil).

| Style | Mark in the text | Order of the list | Used in |
|---|---|---|---|
| **IEEE** | Number in square brackets [1] | By order of appearance | Electrical, electronics, computer |
| **ASCE** | (Author Year) | Alphabetical | Civil engineering |
| **ASME** | Number in square brackets [1] | By order of appearance | Mechanical engineering |
| **APA** | (Author, Year) | Alphabetical | Social sciences, education |
| **MLA** | (Author page) | Alphabetical | Languages, arts |
| **Chicago** | Footnote, or (Author Year) | Alphabetical | History, books |

:::note Example 6 (One paper in three styles)
**Question.** Claude E. Shannon published the paper "A mathematical theory of communication" in the Bell System Technical Journal, volume 27, number 3, pages 379 to 423, in July 1948. Write the reference in the IEEE, ASCE and APA styles.

**Solution.**

**IEEE**

In the text: ... as shown in [1].

[1] C. E. Shannon, "A mathematical theory of communication," *Bell Syst. Tech. J.*, vol. 27, no. 3, pp. 379–423, Jul. 1948.

**ASCE**

In the text: ... as shown earlier (Shannon 1948).

Shannon, C. E. 1948. "A mathematical theory of communication." *Bell Syst. Tech. J.* 27 (3): 379–423.

**APA**

In the text: ... as shown earlier (Shannon, 1948).

Shannon, C. E. (1948). A mathematical theory of communication. *Bell System Technical Journal, 27*(3), 379–423.
:::

**Common forms in IEEE style**

- **Book:** [2] A. B. Author, *Title of the Book*, 3rd ed. City, Country: Publisher, year, pp. x–y.
- **Conference paper:** [3] A. B. Author, "Title of the paper," in *Proc. Name of the Conf.*, City, Country, year, pp. x–y.
- **Web page:** [4] A. B. Author. "Title of the page." Name of the site. Accessed: Jan. 10, 2025. [Online]. Available: link

# 2.8 Acknowledgments and Attributions

An **acknowledgment** is a short note that thanks the people and organisations who helped the work but are not authors. It is a duty and not only good manners.

## 2.8.1 What should be acknowledged?

- **Money:** the funding agency with the grant number
- **Technical help:** laboratory staff, help with a test or a program
- **Use of equipment, a laboratory, data or software** of others
- **Ideas and advice** in discussions; comments of reviewers
- **Editing and language help**
- **Permission** to use a figure or a photograph
- **Institution** that gave the facilities

Take the person's **permission** before printing the name, because the reader may think that the person agrees with the paper. Name the help exactly: "We thank R. Kumar for the tensile tests" is better than "We thank R. Kumar for his help". Help for which an author's place is due must not be hidden in the acknowledgment.

| Author | Acknowledged person |
|---|---|
| Made a substantial contribution to the content | Helped, but not in the main content |
| Is responsible for the paper | Is not responsible |
| Name is under the title | Name is at the end of the paper |
| Approves the final version | Only agrees to be named |

## 2.8.2 Acknowledgments in books and dissertations

**In journal papers** the note is short, two or three sentences, and is placed after the conclusion and before the references.

**In books** it is placed in the front pages or inside the preface. It thanks the reviewers, publisher, colleagues, students and family, and lists the owners of the copyright of figures.

**In dissertations** it is one page after the certificate. The usual order is: guide, committee and head, funding agency, laboratory staff, friends who helped in the work, and family. The tone can be personal but should be simple.

## 2.8.3 Dedication or acknowledgment?

| Point | Dedication | Acknowledgment |
|---|---|---|
| Purpose | Honours a person dear to the author | Thanks people who helped the work |
| Length | One line | A paragraph or a page |
| To whom | Parents, a teacher, soldiers, and so on | Guide, funding body, staff, colleagues |
| Reason stated | Not needed | Stated |
| Is it needed? | It is a free choice | It is needed when help was received |

*Dedication:* "To my parents, who taught me to ask questions."

*Acknowledgment:* "The authors thank the Department of Civil Engineering for the use of the Structures Laboratory and Ms. Latha for help with the strain gauges."

:::note Common mistakes in this module
- Writing a literature review as a list of summaries, one paper after another. Compare the papers and state the gap.
- Drawing the arrow of knowledge flow in the wrong direction. Knowledge flows from the cited (old) paper to the citing (new) paper.
- Using the absolute maximum rating of a datasheet as a working value.
- Mixing two citation styles in one report.
- Saying that every self-citation is wrong. It is wrong only when it has no scientific reason.
:::

# 2.9 Practice (with answers)

:::panel
1. Write a search text for papers on "use of plastic waste in road construction". **Answer:** For example: (plastic OR polymer) AND waste AND (road OR pavement OR bitumen).
2. An LM35 gives 285 mV. What is the temperature? **Answer:** 285/10 = 28.5°C.
3. An author has papers with 9, 8, 5, 5 and 2 citations. Find the h-index. **Answer:** 4, since four papers have at least 4 citations but not five papers with 5.
4. Papers X and Y both cite paper Z. What is the relation between X and Y? **Answer:** Bibliographic coupling.
5. A reviewer asks the author to add five papers of the reviewer that have no link with the work. Name this type of citation. **Answer:** Coercive citation.
6. Which style uses (Author Year) in the text and is common in civil engineering? **Answer:** ASCE style.
7. A friend corrected the language of a thesis. Where should the name appear? **Answer:** In the acknowledgments.
:::

# Quick Revision

:::panel
- **Literature review:** critical study of published work to find the gap.
- **Analysis** takes each source apart; **synthesis** joins the sources; use a matrix.
- **Web of Science:** selected, subscription, citation network. **Google Scholar:** free and wide, less control.
- **Search:** key ideas → synonyms → AND/OR → filter → follow references and citations → record.
- **Three passes:** quick look, content, depth.
- **Critical reading:** is it correct? **Creative reading:** what can I do with it?
- **Datasheet:** ratings, conditions, characteristics, pins, graphs, circuits.
- **Citation functions:** verify, acknowledge, connect.
- **Failed citations:** spurious, biased, self, coercive.
- **Knowledge flow:** cited paper → citing paper.
- **IEEE:** [1]; **ASCE:** (Author Year).
:::

# 2.10 Important Exam Questions

:::panel
1. How do new and existing knowledge contribute to the research process? Explain.
2. What is prior art? Explain the analysis and synthesis of prior art with a synthesis matrix.
3. What are the key features of the bibliographic database Web of Science, and how is it used in research?
4. Compare Web of Science and Google Scholar.
5. How can researchers effectively use search engines to find relevant literature in their field?
6. Explain the steps involved in the critical and creative reading process.
7. How should mathematics, algorithms and datasheets be read? Explain with examples.
8. What is the impact of title and keywords on citations? Explain citation based knowledge flow.
9. Explain how knowledge flows through a citation network using a flow diagram.
10. What types of citations fail to achieve their goal and do not benefit the reader?
11. Explain the most common styles for citation used by engineers, with an example.
12. What should be acknowledged? Explain acknowledgments in books and dissertations.
:::

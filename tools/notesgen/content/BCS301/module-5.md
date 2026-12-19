---
code: BCS301
subject: Mathematics for Computer Science
scheme: VTU 2022 Scheme
module: 5
title: Design of Experiments and ANOVA
syllabus: Principles of experimentation in design; analysis of completely randomised design; randomised block design. The ANOVA technique, basic principle of ANOVA, one-way ANOVA, two-way ANOVA, Latin square design, and analysis of covariance. (Text: Walpole, Myers, Myers and Ye; Ref: B. S. Grewal; S. C. Gupta and V. K. Kapoor, Fundamentals of Applied Statistics)
---

# 5.1 Design of Experiments

An **experiment** is a planned investigation in which the experimenter **deliberately changes one or more factors** and observes the effect on a response. **Design of experiments (DoE)** is the planning of an experiment so that the data collected can be analysed by statistical methods to give **valid and objective conclusions with minimum cost and effort**.

**Basic terms:**

| Term | Meaning | Example |
|---|---|---|
| **Treatment** | The condition or factor level being compared | Three sorting algorithms, four fertilisers, three teaching methods |
| **Experimental unit (plot)** | The item to which a treatment is applied | A test input, a plot of land, a student |
| **Response (yield)** | The quantity measured | Running time, crop yield, marks |
| **Factor** | A variable whose effect is studied | Algorithm, cache size, fertiliser |
| **Experimental error** | Variation among units receiving the same treatment, due to uncontrolled causes | Background load on a machine, soil fertility differences |
| **Block** | A group of homogeneous units | Inputs of the same size, plots in the same strip of land |

## 5.1.1 Principles of experimentation

R. A. Fisher laid down three basic principles of experimental design:

:::fig The three principles of experimental design
type: cards
cols: 3
Randomisation | treatments are allotted to units at random, so that uncontrolled factors affect all treatments equally and the error estimate is unbiased | blue
Replication | each treatment is repeated on several units, which gives an estimate of the experimental error and increases precision | green
Local control (blocking) | units are grouped into homogeneous blocks, and the comparison is made within blocks, which reduces the experimental error | cream
:::

1. **Randomisation:** allotting the treatments to the experimental units **at random** (by lottery or random numbers). It removes the bias of the experimenter and ensures that the effects of unknown factors are spread evenly, so that the error is truly random and the tests are valid.
2. **Replication:** **repeating** each treatment several times. With r replications, the standard error of a treatment mean is σ/√r, so more replication gives more precise comparisons. Replication is also essential to **estimate** the experimental error.
3. **Local control (error control):** grouping the experimental units into **homogeneous blocks** (for example programs of similar size, or plots of similar fertility) and comparing treatments within each block. The variation between blocks is then removed from the error, making the experiment more **efficient**.

# 5.2 The ANOVA Technique

**Analysis of variance (ANOVA)**, developed by R. A. Fisher, is a technique for **testing the equality of several population means at once** by **splitting the total variation in the data into components due to different sources**.

## 5.2.1 Basic principle of ANOVA

- The **total variation** in the observations is measured by the **total sum of squares (TSS)**.
- It is split into the variation **between groups (treatments)**, which reflects the effect of the treatments plus chance, and the variation **within groups (error)**, which reflects chance alone.
- Each sum of squares is divided by its degrees of freedom to give a **mean square** (an estimate of variance).
- If the treatments have no effect (H_{0}: all means equal), both mean squares estimate the same σ^{2}, and their ratio **F = MS(between)/MS(within)** should be close to 1. A large F (greater than the critical F value) shows that the treatment means differ significantly.

:::fig How ANOVA splits the total variation
type: flow
Total variation (TSS) | all N observations about the grand mean; N − 1 df | grey
Between treatments (SST) | differences among treatment means; k − 1 df | blue
Within treatments (SSE) | chance variation inside the groups; N − k df | cream
F = MST/MSE | large F means the treatment means differ | pink
:::

**Assumptions:** (1) the observations in each group come from **normal** populations; (2) the populations have **equal variances** (homogeneity); (3) the observations are **independent** (randomisation); (4) the effects are additive.

**Why not several t-tests?** Comparing k means two at a time needs kC2 t-tests, and the chance of at least one false significant result grows quickly (about 14% for three 5% tests). ANOVA tests all means with a single F-test at the chosen level.

## 5.2.2 Computation (short-cut method)

Let N be the total number of observations and G their grand total.

1. **Correction factor:** CF = G^{2}/N.
2. **Total sum of squares:** TSS = Σx^{2} − CF.
3. **Sum of squares between treatments:** SST = Σ(T_{i}^{2}/n_{i}) − CF, where T_{i} is the total of the i-th treatment (n_{i} observations).
4. **Error (within) sum of squares:** SSE = TSS − SST.
5. Mean squares and F, as in the ANOVA table below.

**Coding:** subtracting a constant from every observation (to make the numbers smaller) does not change any sum of squares or F.

# 5.3 One-Way ANOVA: Completely Randomised Design (CRD)

In a **completely randomised design**, the treatments are allotted to the experimental units **entirely at random** (no blocking). It is the simplest design, suitable when the units are **homogeneous** (for example identical machines, or a laboratory setting). The number of replications may differ between treatments. It is analysed by **one-way ANOVA** (one factor of classification).

**ANOVA table for one-way classification (k treatments, N observations):**

| Source of variation | Sum of squares | Degrees of freedom | Mean square | F |
|---|---|---|---|---|
| Between treatments | SST | k − 1 | MST = SST/(k − 1) | MST/MSE |
| Within (error) | SSE | N − k | MSE = SSE/(N − k) | |
| Total | TSS | N − 1 | | |

A possible random layout of a CRD with 3 treatments (A, B, C), each replicated 4 times on 12 units:

```
unit:       1  2  3  4  5  6  7  8  9  10 11 12
treatment:  B  A  C  A  C  B  B  A  C  A  B  C
```

**Merits of CRD:** simple to plan and analyse; flexible (any number of treatments and replications); the maximum degrees of freedom for error. **Demerits:** if the units are not homogeneous, the error is large and the design is inefficient.

:::note Example 1 (three teaching methods)
Fifteen students were divided at random into three groups taught by methods A, B and C. Their test marks were: A: 8, 10, 7, 14, 11; B: 7, 5, 10, 9, 9; C: 12, 9, 13, 12, 14. Test at the 5% level whether the methods differ.
Totals: T_{A} = 50, T_{B} = 40, T_{C} = 60; G = 150, N = 15. CF = 150^{2}/15 = 1500.
Σx^{2} = 1600, so TSS = 1600 − 1500 = **100**.
SST = (50^{2} + 40^{2} + 60^{2})/5 − 1500 = (2500 + 1600 + 3600)/5 − 1500 = **40**; SSE = 100 − 40 = **60**.

| Source | SS | df | MS | F |
|---|---|---|---|---|
| Methods | 40 | 2 | 20 | 20/5 = **4.0** |
| Error | 60 | 12 | 5 | |
| Total | 100 | 14 | | |

F_{0.05}(2, 12) = 3.89. Since 4.0 > 3.89, **reject H_{0}**: the teaching methods differ significantly (method C gives the highest mean, 12).
:::

:::note Example 2 (three varieties of wheat, unequal replications)
The yields (kg) of three varieties of wheat sown in 12 plots were: A: 14, 16, 18; B: 14, 13, 15, 22; C: 18, 16, 19, 19, 20. Is there a significant difference between the varieties?
T_{A} = 48 (n = 3), T_{B} = 64 (n = 4), T_{C} = 92 (n = 5); G = 204, N = 12; CF = 204^{2}/12 = 3468.
Σx^{2} = 3552, TSS = 84. SST = 48^{2}/3 + 64^{2}/4 + 92^{2}/5 − 3468 = 768 + 1024 + 1692.8 − 3468 = **16.8**; SSE = 84 − 16.8 = **67.2**.
MST = 16.8/2 = 8.4; MSE = 67.2/9 = 7.467; F = 8.4/7.467 = **1.125**.
F_{0.05}(2, 9) = 4.26. Since 1.125 < 4.26, the difference between the varieties is **not significant**.
:::

:::note Example 3 (response times of three web servers)
The response times (ms) of three web servers to four test requests were: S1: 25, 30, 28, 27; S2: 31, 35, 33, 32; S3: 26, 27, 29, 28. Do the servers differ?
Totals 110, 131, 110; G = 351, N = 12, CF = 351^{2}/12 = 10 266.75; Σx^{2} = 10 367, TSS = **100.25**.
SST = (110^{2} + 131^{2} + 110^{2})/4 − CF = **73.5**; SSE = **26.75**.
F = (73.5/2)/(26.75/9) = 36.75/2.972 = **12.36** > F_{0.05}(2, 9) = 4.26: the servers **differ significantly** (S2 is the slowest).
:::

## 5.3.1 Which means differ? The critical difference

A significant F says only that **not all** treatment means are equal. To find which pairs differ, compute the **critical difference (least significant difference)** CD = t_{0.05}(error df) × √(2 MSE/r) for r replications per treatment; two means differ significantly if their difference exceeds CD.
For Example 1: CD = t_{0.05}(12) × √(2 × 5/5) = 2.179 × 1.414 = **3.08**. The means are A 10, B 8, C 12: C − B = 4 > 3.08 is **significant**; C − A = 2 and A − B = 2 are not. So method C is better than method B.

# 5.4 Two-Way ANOVA: Randomised Block Design (RBD)

In a **randomised block design**, the experimental units are first grouped into **blocks** of homogeneous units, each block containing as many units as there are treatments; the treatments are then allotted **at random within each block**. Each treatment appears **once in every block**. It uses all three principles of design and is the most widely used design in practice.

The data form a table with **treatments in the rows and blocks in the columns** (or vice versa), and are analysed by **two-way ANOVA** (two factors of classification, one observation per cell). With k treatments and r blocks (N = kr):

- SST (treatments) = Σ(row totals)^{2}/r − CF; SSB (blocks) = Σ(column totals)^{2}/k − CF; SSE = TSS − SST − SSB.

| Source | SS | df | MS | F |
|---|---|---|---|---|
| Treatments | SST | k − 1 | MST | MST/MSE |
| Blocks | SSB | r − 1 | MSB | MSB/MSE |
| Error | SSE | (k − 1)(r − 1) | MSE | |
| Total | TSS | kr − 1 | | |

**Merits of RBD:** more accurate than CRD because the block variation is removed from the error; flexible; simple analysis; missing values can be estimated. **Demerits:** unsuitable for a large number of treatments (blocks become heterogeneous); controls only one source of variation.

:::note Example 4 (rice varieties in four blocks)
Three varieties of rice (A, B, C) were grown in four blocks. The yields were: A: 45, 49, 42, 52; B: 51, 52, 49, 55; C: 41, 45, 41, 46 (blocks 1 to 4 in order). Analyse the data.
Row (variety) totals: 188, 207, 173. Column (block) totals: 137, 146, 132, 153. G = 568, N = 12, CF = 568^{2}/12 = 26 885.33.
Σx^{2} = 27 128, TSS = **242.67**.
SST = (188^{2} + 207^{2} + 173^{2})/4 − CF = **145.17**; SSB = (137^{2} + 146^{2} + 132^{2} + 153^{2})/3 − CF = **87.33**; SSE = 242.67 − 145.17 − 87.33 = **10.17**.

| Source | SS | df | MS | F | F_{0.05} |
|---|---|---|---|---|---|
| Varieties | 145.17 | 2 | 72.58 | **42.84** | 5.14 |
| Blocks | 87.33 | 3 | 29.11 | **17.18** | 4.76 |
| Error | 10.17 | 6 | 1.694 | | |
| Total | 242.67 | 11 | | | |

Both F values exceed the critical values: the **varieties differ significantly** (B gives the most), and the **blocks also differ significantly**, so blocking was worthwhile. (Had the same data been analysed as a CRD, the block variation 87.33 would have gone into the error.)
:::

:::note Example 5 (bugs found by testers in four programs)
Three testers (rows) each tested the same four programs (columns, used as blocks), and the numbers of bugs found were: T1: 12, 16, 10, 13; T2: 15, 17, 12, 15; T3: 9, 13, 9, 10. Do the testers differ? Do the programs differ?
Row totals 51, 59, 41; column totals 36, 46, 31, 38; G = 151, CF = 151^{2}/12 = 1900.08; Σx^{2} = 1983, TSS = **82.92**.
SSR = (51^{2} + 59^{2} + 41^{2})/4 − CF = **40.67**; SSC = (36^{2} + 46^{2} + 31^{2} + 38^{2})/3 − CF = **38.92**; SSE = **3.33**, MSE = 3.33/6 = 0.556.
F (testers) = 20.33/0.556 = **36.6** > 5.14; F (programs) = 12.97/0.556 = **23.4** > 4.76. Both the **testers** and the **programs** differ significantly.
:::

## 5.4.1 Missing value in an RBD and efficiency of blocking

If one observation of an RBD is missing (a plot destroyed, a run crashed), it is estimated by the value that **minimises the error sum of squares**:

**x = (kT + rB − G)/((k − 1)(r − 1))**

where k = number of treatments, r = number of blocks, T = total of the observed values of the treatment with the missing value, B = total of the observed values of the block with the missing value, and G = total of all observed values. The analysis is then done as usual, with **one degree of freedom less for error**.

:::note Example 6 (estimating a missing yield)
In Example 4, suppose the yield of variety B in block 3 (actually 49) was lost. Estimate it.
k = 3, r = 4; T = 51 + 52 + 55 = 158; B = 42 + 41 = 83; G = 568 − 49 = 519.
x = (3 × 158 + 4 × 83 − 519)/(2 × 3) = (474 + 332 − 519)/6 = **47.83**, close to the lost value 49.
:::

**Efficiency of RBD over CRD:** the gain from blocking is measured by E = [(r − 1)MSB + r(k − 1)MSE]/[(rk − 1)MSE]. For Example 4: E = [3 × 29.11 + 4 × 2 × 1.694]/(11 × 1.694) = 100.88/18.64 = **5.41**: the RBD was about 5.4 times as efficient as a CRD would have been, because the blocks differed so much.

## 5.4.2 Two-way ANOVA with replication: interaction

When each combination of two factors A (a levels) and B (b levels) is repeated r times, two-way ANOVA can also test the **interaction AB**: whether the effect of one factor depends on the level of the other. With N = abr:
SSA = ΣA_{i}^{2}/(br) − CF, SSB = ΣB_{j}^{2}/(ar) − CF, SS(cells) = Σ(cell totals)^{2}/r − CF, SSAB = SS(cells) − SSA − SSB, SSE = TSS − SS(cells); the degrees of freedom are a − 1, b − 1, (a − 1)(b − 1) and ab(r − 1).

:::note Example 7 (cache and algorithm)
Response times (ms) were measured three times for each combination of a cache (off, on) and an algorithm (X, Y): off-X: 20, 22, 21; off-Y: 26, 25, 27; on-X: 15, 16, 14; on-Y: 24, 23, 25. Analyse the effects.
Cell totals 63, 78, 45, 72; cache totals off 141, on 117; algorithm totals X 108, Y 150; G = 258, N = 12, CF = 5547, Σx^{2} = 5762, TSS = 215.
SSA (cache) = (141^{2} + 117^{2})/6 − 5547 = **48**; SSB (algorithm) = (108^{2} + 150^{2})/6 − 5547 = **147**; SS(cells) = (63^{2} + 78^{2} + 45^{2} + 72^{2})/3 − 5547 = 207; SSAB = 207 − 48 − 147 = **12**; SSE = 215 − 207 = **8** (df 8), MSE = 1.
F (cache) = 48, F (algorithm) = 147, F (interaction) = **12**, each against F_{0.05}(1, 8) = 5.32: **all significant**. The cache helps much more for algorithm X (a saving of 6 ms per run: 21 to 15) than for Y (2 ms: 26 to 24): that difference is the interaction.
:::

# 5.5 Latin Square Design (LSD)

A **Latin square design** controls **two sources of variation** at once (for example soil fertility in two directions, or machine and operator). With m treatments, the experimental material is arranged in an **m × m square** of m rows and m columns, and the treatments (letters) are allotted so that **each treatment occurs exactly once in each row and exactly once in each column**.

```
A B C D
B C D A
C D A B
D A B C
```

The total variation is split into rows, columns, treatments and error:

| Source | SS | df | MS | F |
|---|---|---|---|---|
| Rows | SSR = Σ(row totals)^{2}/m − CF | m − 1 | MSR | MSR/MSE |
| Columns | SSC = Σ(column totals)^{2}/m − CF | m − 1 | MSC | MSC/MSE |
| Treatments | SST = Σ(treatment totals)^{2}/m − CF | m − 1 | MST | MST/MSE |
| Error | SSE = TSS − SSR − SSC − SST | (m − 1)(m − 2) | MSE | |
| Total | TSS | m^{2} − 1 | | |

**Merits:** controls two sources of variation, so it is more efficient than RBD; simple analysis. **Demerits:** the number of rows, columns and treatments must be equal; suitable only for about 5 to 10 treatments (a 2 × 2 or 3 × 3 square leaves too few error degrees of freedom); assumes no interaction between the factors.

:::note Example 8 (four fertilisers in a 4 × 4 Latin square)
Four fertilisers A, B, C, D were tried in a 4 × 4 Latin square (layout as above). The yields were: row 1: A 12, B 9, C 10, D 14; row 2: B 11, C 7, D 13, A 14; row 3: C 8, D 15, A 11, B 10; row 4: D 13, A 12, B 12, C 9. Analyse the data.
G = 180, N = 16, CF = 180^{2}/16 = 2025; Σx^{2} = 2104, TSS = **79**.
Row totals 45, 45, 44, 46: SSR = (2025 + 2025 + 1936 + 2116)/4 − 2025 = **0.5**.
Column totals 44, 43, 46, 47: SSC = (1936 + 1849 + 2116 + 2209)/4 − 2025 = **2.5**.
Treatment totals A 49, B 42, C 34, D 55: SST = (2401 + 1764 + 1156 + 3025)/4 − 2025 = **61.5**.
SSE = 79 − 0.5 − 2.5 − 61.5 = **14.5** (df = 3 × 2 = 6), MSE = 2.417.

| Source | SS | df | MS | F |
|---|---|---|---|---|
| Rows | 0.5 | 3 | 0.167 | 0.07 |
| Columns | 2.5 | 3 | 0.833 | 0.34 |
| Fertilisers | 61.5 | 3 | 20.5 | **8.48** |
| Error | 14.5 | 6 | 2.417 | |
| Total | 79 | 15 | | |

F_{0.05}(3, 6) = 4.76. The **fertilisers differ significantly** (D gives the highest yield, C the lowest); the rows and columns do not.
:::

:::note Example 9 (three machines, operators and days)
Three machines A, B, C were compared using three operators (rows) on three days (columns) in a 3 × 3 Latin square, with outputs: operator 1: A 18, B 22, C 25; operator 2: B 21, C 27, A 17; operator 3: C 26, A 19, B 23. Analyse the data.
G = 198, CF = 198^{2}/9 = 4356, Σx^{2} = 4458, TSS = **102**.
Rows 65, 65, 68: SSR = **2**; columns 65, 68, 65: SSC = **2**; machines A 54, B 66, C 78: SST = (54^{2} + 66^{2} + 78^{2})/3 − 4356 = **96**; SSE = 102 − 2 − 2 − 96 = **2** (df (3 − 1)(3 − 2) = 2), MSE = 1.
F (machines) = 48/1 = **48** > F_{0.05}(2, 2) = 19.0: the **machines differ significantly** (C produces the most); F for operators and days = 1 (not significant).
Note how few error degrees of freedom a 3 × 3 square leaves: the critical F is very large, which is why squares smaller than 4 × 4 are rarely used.
:::

# 5.6 Analysis of Covariance (ANCOVA)

**Analysis of covariance** combines ANOVA with regression. It is used when the response y is affected not only by the treatments but also by a **concomitant variable (covariate) x** that cannot be controlled but can be measured, such as the previous marks of students when comparing teaching methods, or the input size when comparing algorithms.

**Idea:** use the **regression of y on x** within the groups to **adjust** the response for differences in x, then compare the treatments on the adjusted values. This removes the variation due to x from the error and gives **fairer and more precise comparisons**.

**Uses of ANCOVA:** comparing teaching methods adjusted for students' previous marks; comparing diets adjusted for initial weight; comparing algorithms adjusted for input size or hardware; comparing crop varieties adjusted for the number of plants per plot. **Assumptions:** the ANOVA assumptions, plus a linear relation between y and x with the **same slope in every group**, and the covariate not affected by the treatments.

**Procedure (one-way ANCOVA, k treatments, N units):**

1. Compute for the total and for the within-group (error) data the sums of squares and products: T_{xx}, T_{yy}, T_{xy} (total) and E_{xx}, E_{yy}, E_{xy} (within groups).
2. **Adjusted error SS:** E′ = E_{yy} − E_{xy}^{2}/E_{xx}, with N − k − 1 df (one df is used for the regression).
3. **Adjusted total SS:** T′ = T_{yy} − T_{xy}^{2}/T_{xx}, with N − 2 df.
4. **Adjusted treatment SS** = T′ − E′, with k − 1 df.
5. F = [(T′ − E′)/(k − 1)]/[E′/(N − k − 1)].
6. **Adjusted treatment means:** ȳ_{i}(adj) = ȳ_{i} − b(x̄_{i} − x̄), where b = E_{xy}/E_{xx} is the within-group regression coefficient.

:::note Example 10 (teaching methods adjusted for pre-test marks)
Three teaching methods were tried on four students each. x = pre-test marks, y = final marks:
A: x = 10, 12, 14, 16, y = 20, 24, 24, 29; B: x = 11, 13, 15, 17, y = 19, 20, 24, 24; C: x = 9, 12, 13, 15, y = 23, 28, 27, 31.
Unadjusted one-way ANOVA on y: SST = 60.67, SSE = 94.25, F = (60.67/2)/(94.25/9) = **2.90** < F_{0.05}(2, 9) = 4.26: no significant difference.
ANCOVA: T_{xx} = 64.92, T_{yy} = 154.92, T_{xy} = 50.58; E_{xx} = 58.75, E_{yy} = 94.25, E_{xy} = 69.75.
E′ = 94.25 − 69.75^{2}/58.75 = **11.44** (df 8); T′ = 154.92 − 50.58^{2}/64.92 = **115.50**; adjusted treatment SS = **104.06** (df 2).
F = (104.06/2)/(11.44/8) = 52.03/1.430 = **36.4** > F_{0.05}(2, 8) = 4.46: **highly significant**.
b = 69.75/58.75 = 1.187; adjusted means: A 24.35, B 20.66, C 28.24 (x̄ = 13.08).
Once the students' starting ability is taken into account, method C is clearly the best: the covariate had hidden the treatment effect in the ordinary ANOVA.
:::

## 5.6.1 Comparison of the designs

| Feature | CRD | RBD | LSD |
|---|---|---|---|
| Principles used | Randomisation, replication | All three (one-way blocking) | All three (two-way blocking) |
| Sources of variation controlled | None | One (blocks) | Two (rows and columns) |
| Analysis | One-way ANOVA | Two-way ANOVA | Three-way (rows, columns, treatments) |
| Error df | N − k | (k − 1)(r − 1) | (m − 1)(m − 2) |
| Best when | Units homogeneous | One known source of heterogeneity | Two known sources of heterogeneity |

**Steps for any ANOVA problem:** (1) state H_{0} (all treatment, block, row or column means equal); (2) find the totals (treatments, blocks, rows, columns) and G, and CF = G^{2}/N; (3) compute TSS and each component SS; (4) find the error SS by subtraction; (5) write the ANOVA table with df, mean squares and F; (6) compare each F with the tabulated F at the error df; (7) state the conclusions in words, and if significant, use the critical difference to compare means.

## 5.6.2 Practice problems (with answers)

:::panel
1. In a one-way ANOVA with 4 treatments and 20 observations, find the degrees of freedom for treatments and error. Answer: 3 and 16.
2. If SST = 30, SSE = 48, k = 3 and N = 15, find F. Answer: MST = 15, MSE = 4, F = 3.75.
3. In an RBD with 5 treatments and 4 blocks, find the error df. Answer: 4 × 3 = 12.
4. How many error degrees of freedom does a 5 × 5 Latin square have? Answer: 4 × 3 = 12.
5. Does subtracting 40 from every observation change F? Answer: no.
:::

# Quick Revision

:::panel
- DoE terms: treatment, experimental unit, response, factor, block, experimental error.
- Fisher's principles: randomisation (validity), replication (estimate and reduce error), local control (blocking, efficiency).
- ANOVA: split total variation into between and within; F = MS between/MS within; assumptions: normality, equal variances, independence, additivity.
- Short-cut: CF = G^{2}/N; TSS = Σx^{2} − CF; SST = ΣT_{i}^{2}/n_{i} − CF; SSE = TSS − SST.
- One-way (CRD): df k − 1, N − k, N − 1.
- Two-way (RBD): SST, SSB, SSE; df k − 1, r − 1, (k − 1)(r − 1).
- LSD: each treatment once in every row and column; SSR, SSC, SST, SSE; error df (m − 1)(m − 2).
- ANCOVA: adjust y for a covariate x: E′ = E_{yy} − E_{xy}^{2}/E_{xx}, T′ = T_{yy} − T_{xy}^{2}/T_{xx}; adjusted treatment SS = T′ − E′; adjusted means ȳ_{i} − b(x̄_{i} − x̄).
:::

# 5.7 Important Exam Questions

:::panel
1. Explain the basic principles of experimental design: randomisation, replication and local control.
2. Explain the basic principle of ANOVA and its assumptions.
3. Explain the completely randomised design. Give its ANOVA table, merits and demerits.
4. Explain the randomised block design and its two-way ANOVA. Compare CRD and RBD.
5. What is a Latin square design? Give its layout, ANOVA table, merits and demerits.
6. What is analysis of covariance? Explain its procedure.
7. Numerical problems: one-way ANOVA (equal and unequal replications), two-way ANOVA (RBD), Latin square analysis.
:::

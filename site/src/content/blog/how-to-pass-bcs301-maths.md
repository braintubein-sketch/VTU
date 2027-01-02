---
title: "How to Pass BCS301 Maths: Topics That Repeat in VTU Papers"
description: "We read eight real VTU papers of BCS301 Mathematics for Computer Science. See which topics came every time, the order to study them, and worked steps."
date: 2027-01-02
author: "VTU Star Editorial"
---
BCS301, Mathematics for Computer Science, frightens many third semester students, because almost every question is a sum. You can't fill a page with a story. To find out what is really asked, we read eight VTU papers, from January 2024 to July 2026, and noted every topic. The same types of sums came again and again. This guide shows them in the order in which we would study them.

One note first: the July 2026 paper we found online has only modules 1 to 3. So for modules 4 and 5, "every paper" means the seven papers that show them.

## Know the rule before you start

The paper has two full questions from each module, and you answer one of them, five in all. To pass, you need at least 18 out of 50 in the final exam, which is about 36 on the 100-mark paper, and at least 40 out of 100 together with your internals.

Two things follow from this. Never leave a module empty. And write every step, because a maths answer with a wrong last line can still earn marks for the right method.

## Module 5: start with the last one

Every module 5 we read asked the same three methods: one-way ANOVA, two-way ANOVA and the Latin square. They are really one method that grows.

- **One-way ANOVA** splits the total variation into two parts: between the groups and inside the groups.
- **Two-way ANOVA** has three parts: rows, columns and error.
- **Latin square** has four parts: rows, columns, letters and error.

The steps never change:

1. Add everything up to get the grand total T, and find the correction factor CF = T²/N, where N is the number of values.
2. Square every value, add, and subtract CF. This is the total sum of squares.
3. For rows, columns or letters: square each total, divide by the number of values in it, add, and subtract CF.
4. What is left over is the error.
5. Divide each sum of squares by its degrees of freedom, and divide each result by the error mean square. This gives F.
6. Compare F with the table value. A larger F means that there is a real difference.

For a 5 × 5 Latin square the degrees of freedom are 4 for rows, 4 for columns, 4 for letters and 12 for the error. They add up to 24, one less than the 25 values. This check finds many slips.

## Module 2: three sure types of work

**Joint probability distribution.** Add the rows and the columns to get the marginal distributions. Then find E(X), E(Y) and E(XY). The covariance is E(XY) − E(X)E(Y).

**Fixed probability vector.** Write vP = v, and remember that the entries of v add up to 1. A small example with the rows (1/2, 1/2) and (1/4, 3/4): let v = (x, y). The first column gives x/2 + y/4 = x, so y = 2x. With x + y = 1 we get v = (1/3, 2/3). Put it back into vP to check it.

**Markov chain.** A gambler, a salesman or children who throw a ball: the story changes, the work does not. Turn the story into a matrix whose rows add up to 1. Multiply the start vector by the matrix once for every step.

## Module 1: formulas you can practise quickly

- **Find k from a probability table.** All probabilities add up to 1. Solve for k, and reject a value that makes a probability negative.
- **Derive the mean and the variance** of the binomial or the Poisson distribution. One of the two came in every paper. Binomial: mean np, variance npq. Poisson: both are m.
- **Normal distribution.** Change x into z = (x − μ)/σ, draw the curve, shade the part you need, and only then read the table.
- **Exponential distribution.** It came in six of the eight papers. P(X > x) = e^(−x/mean).

## Module 3: easy theory and two tests

Every paper asked for definitions: null hypothesis, Type I error, Type II error, level of significance. A Type I error rejects a true hypothesis. A Type II error accepts a false one. Learn them word by word, because they cost no calculation at all.

Then practise the test for a coin or a die, with z = (x − np)/√(npq), and the test for two proportions, which came in seven of the eight papers. At the 5% level of a two-sided test, reject the null hypothesis if |z| is larger than 1.96.

## Module 4: small samples

- **t-test:** for a sample smaller than 30. The degrees of freedom are n − 1 for one sample.
- **Chi-square test:** add (observed − expected)²/expected over all classes. The expected numbers must have the same total as the observed ones.
- **Central limit theorem:** the mean of a large sample is nearly normal, with the standard deviation σ/√n.
- **F-test:** divide the larger variance by the smaller one.

## If only one day is left

1. Module 5: solve one sum of each of the three types.
2. Module 2: one joint table, one fixed vector, one Markov chain.
3. Module 1: one sum to find k, one normal distribution sum and one derivation.
4. Modules 3 and 4: the definitions, and one test from each.

Write the sums with a pen. Reading a solved sum feels like learning, but the exam asks you to start with an empty page.

The newest paper we read allowed the formula handbook. Practise with it, and ask your college whether it is allowed in your exam.

## Free material

All these types are solved step by step in our [BCS301 notes](/subjects/bcs301/) and in the [important questions with answers](/subjects/bcs301/simp-questions/). If you have to clear the paper again, read [how to clear a maths backlog](/blog/vtu-maths-backlog-tips/) too. Our [6-minute video on BCS301](https://youtu.be/yr_CgLpRkz8) shows the same types, with one Latin square solved step by step.

Nobody can promise the exact questions of the next paper, so look at all five modules. But if your time is short, begin with the types that have come every time.

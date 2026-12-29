---
code: BCS515B
subject: Artificial Intelligence
scheme: VTU 2022 Scheme
module: 4
title: First Order Logic
syllabus: First Order Logic: Representation Revisited, Syntax and Semantics of First Order logic, Using First Order logic, Knowledge Engineering in First-Order Logic. Inference in First Order Logic: Propositional Versus First Order Inference, Unification, Forward Chaining. (Text book: Russell and Norvig, Artificial Intelligence, 3rd edition)
---

# 4.1 Representation Revisited

**Programming languages** are the largest class of formal languages, but they have no general mechanism to derive facts from other facts. Data structures are procedural and domain-specific, and they cannot easily say "there is a pit in [2,2] or [3,1]".

**Propositional logic** has these good points:

- it is **declarative**: the knowledge and the inference are separate, and inference does not depend on the domain;
- it can deal with **partial information**, using disjunction and negation;
- it is **compositional**: the meaning of a sentence is a function of the meaning of its parts;
- its meaning is **context-independent** and unambiguous.

But it **lacks the expressive power** to describe an environment with many objects concisely. For the rule "squares adjacent to pits are breezy" we need a separate rule for each square: B_{1,1} ⇔ (P_{1,2} ∨ P_{2,1}), and so on.

**Natural language** is very expressive, but it is **ambiguous**, and the meaning depends on the context ("Look!", or "bank" of a river and "bank" for money).

**First-order logic (FOL)** takes the good points of both. The world consists of:

- **Objects:** people, houses, numbers, colours, trucks, squares.
- **Relations:** unary relations or **properties** (red, round, prime), and n-ary relations (brother of, bigger than, part of, owns).
- **Functions:** relations in which there is only **one value** for a given input (father of, one more than, beginning of).

*"One plus two equals three"*: objects: one, two, three, one plus two; relation: equals; function: plus.

| Language | What exists in the world (ontological commitment) | What an agent believes about facts (epistemological commitment) |
|---|---|---|
| **Propositional logic** | Facts | True, false, unknown |
| **First-order logic** | Facts, objects, relations | True, false, unknown |
| **Temporal logic** | Facts, objects, relations, times | True, false, unknown |
| **Probability theory** | Facts | Degree of belief from 0 to 1 |
| **Fuzzy logic** | Facts with a degree of truth from 0 to 1 | Known interval value |

# 4.2 Syntax and Semantics of First-Order Logic

## 4.2.1 Models for first-order logic

A model has a **domain**: the set of objects that it contains. The domain must be **nonempty**. The objects are related in various ways:

- a **relation** is a set of **tuples** of objects that are related;
- a **function** relates a given tuple to exactly one object. Functions must be **total**: there must be a value for every input tuple.

:::fig A model with five objects, two binary relations and one function
type: draw
size: 460 99.6
poly 97 11.6 163 11.6 163 35.6 97 35.6 thin fill=pink
text 130 25.4 "Meera" center size=7
text 130 16.8 "(person)" center size=7
poly 258 11.6 342 11.6 342 35.6 258 35.6 thin fill=blue
text 300 25.5 "Rohan" center size=6.8
text 300 16.9 "(person, student)" center size=6.8
poly 275 73.6 325 73.6 325 93.6 275 93.6 thin fill=cream
text 300 81 "cap" center size=7.2
poly 10 12.6 70 12.6 70 34.6 10 34.6 thin fill=green
text 40 21.2 "Meera's bag" center size=6.8
poly 382 12.6 442 12.6 442 34.6 382 34.6 thin fill=green
text 412 21.2 "Rohan's bag" center size=6.8
arrow 164 29.6 257 29.6 navy
arrow 257 17.6 164 17.6 navy
text 210 33 "sibling" center italic size=6.8
text 210 7 "sibling" center italic size=6.8
arrow 300 73.1 300 36.1 navy
text 305 53 "on head" left italic size=6.8
arrow 96.5 23.6 70.5 23.6 red
text 84 29 "bag" center italic size=6.8
arrow 342.5 23.6 381.5 23.6 red
text 362 29 "bag" center italic size=6.8
text 40 85 "blue arrows: relations" left size=6.8
text 40 73 "red arrows: function" left size=6.8
:::

The model of the figure has 5 objects: Meera, Rohan, a cap and two bags. Binary relations: sibling and on-head. Unary relations: person, student, cap. One function: bag. The sibling relation is the set { (Meera, Rohan), (Rohan, Meera) }.

## 4.2.2 Symbols and interpretations

There are three kinds of symbols:

- **Constant symbols** stand for objects: Meera, Rohan.
- **Predicate symbols** stand for relations: Sibling, OnHead, Person.
- **Function symbols** stand for functions: BagOf.

The predicate and function symbols have an **arity**, the number of arguments. An **interpretation** specifies exactly which objects, relations and functions are referred to by the symbols.

```
Sentence        ->  AtomicSentence | ComplexSentence
AtomicSentence  ->  Predicate | Predicate(Term, ...) | Term = Term
ComplexSentence ->  ( Sentence ) | not Sentence
                 |  Sentence and Sentence | Sentence or Sentence
                 |  Sentence implies Sentence | Sentence iff Sentence
                 |  Quantifier Variable, ... Sentence
Term            ->  Function(Term, ...) | Constant | Variable
Quantifier      ->  for all | there exists
```

- **Term:** a logical expression that refers to an object: a constant (Meera), a variable (x), or a function with arguments (BagOf(Meera)). A term without variables is a **ground term**.
- **Atomic sentence:** a predicate symbol followed by a list of terms: Sibling(Meera, Rohan). It is **true** if the relation holds among the objects referred to by the arguments.
- **Complex sentence:** built with ¬, ∧, ∨, ⇒, ⇔: Student(Rohan) ∧ ¬Student(Meera).

## 4.2.3 Quantifiers

**Universal quantification (∀, "for all").** ∀x P(x) is true if P is true for **every** object x.

*All students are persons:* **∀x Student(x) ⇒ Person(x)**

It is equivalent to a big **conjunction** over all the objects. The implication is natural here: for objects that are not students the sentence is true automatically.

**Existential quantification (∃, "there exists").** ∃x P(x) is true if P is true for **at least one** object x.

*Rohan has a cap on his head:* **∃x Cap(x) ∧ OnHead(x, Rohan)**

It is equivalent to a big **disjunction** over all the objects.

:::panel
**Two common mistakes.** ⇒ is the natural connective with ∀, and ∧ is the natural connective with ∃.

- ∀x Student(x) ∧ Person(x) says "everything is a student and a person". This is too strong.
- ∃x Cap(x) ⇒ OnHead(x, Rohan) is true already if there is any object that is not a cap. This is too weak.
:::

**Nested quantifiers.** The **order** of different quantifiers is important:

- ∀x ∃y Loves(x, y): everybody loves somebody.
- ∃y ∀x Loves(x, y): there is somebody who is loved by everybody.

:::fig The order of the quantifiers changes the meaning
type: draw
size: 460 135
circle 60 109.6 8 thin fill=blue
text 60 107 "A" center bold size=7
circle 170 109.6 8 thin fill=green
text 170 107 "A" center bold size=7
circle 60 83.6 8 thin fill=blue
text 60 81 "B" center bold size=7
circle 170 83.6 8 thin fill=green
text 170 81 "B" center bold size=7
circle 60 57.6 8 thin fill=blue
text 60 55 "C" center bold size=7
circle 170 57.6 8 thin fill=green
text 170 55 "C" center bold size=7
circle 60 31.6 8 thin fill=blue
text 60 29 "D" center bold size=7
circle 170 31.6 8 thin fill=white
text 170 29 "D" center bold size=7
arrow 68.3 107.6 161.7 85.6 navy
arrow 68.3 81.6 161.7 59.6 navy
arrow 67.7 61.2 162.3 106 navy
arrow 68.3 33.6 161.7 55.6 navy
text 60 123 "x" center bold size=7.4
text 170 123 "y" center bold size=7.4
text 115 7 "for all x there is a y: everybody loves somebody" center size=6.8
circle 290 109.6 8 thin fill=blue
text 290 107 "A" center bold size=7
circle 400 109.6 8 thin fill=white
text 400 107 "A" center bold size=7
circle 290 83.6 8 thin fill=blue
text 290 81 "B" center bold size=7
circle 400 83.6 8 thin fill=green
text 400 81 "B" center bold size=7
circle 290 57.6 8 thin fill=blue
text 290 55 "C" center bold size=7
circle 400 57.6 8 thin fill=white
text 400 55 "C" center bold size=7
circle 290 31.6 8 thin fill=blue
text 290 29 "D" center bold size=7
circle 400 31.6 8 thin fill=white
text 400 29 "D" center bold size=7
arrow 298.3 107.6 391.7 85.6 navy
arrow 298.5 83.6 391.5 83.6 navy
arrow 298.3 59.6 391.7 81.6 navy
arrow 297.7 35.2 392.3 80 navy
text 290 123 "x" center bold size=7.4
text 400 123 "y" center bold size=7.4
text 345 7 "there is a y for all x: B is loved by all" center size=6.8
text 115 123 "loves" center italic size=7
text 345 123 "loves" center italic size=7
:::

**Connections between ∀ and ∃** (De Morgan's rules for quantifiers):

- ∀x ¬P ≡ ¬∃x P
- ¬∀x P ≡ ∃x ¬P
- ∀x P ≡ ¬∃x ¬P
- ∃x P ≡ ¬∀x ¬P

*"Everybody dislikes exams"* is the same as *"there is nobody who likes exams"*.

## 4.2.4 Equality

The **equality symbol** says that two terms refer to the same object: Father(Rohan) = Mohan. With negation it says that two terms are not the same object.

*Rohan has at least two sisters:* ∃x, y Sister(x, Rohan) ∧ Sister(y, Rohan) ∧ **¬(x = y)**. Without the last part, x and y could be the same person.

**Database semantics** is an alternative: different constants refer to different objects (**unique-names assumption**), atomic sentences not known to be true are false (**closed-world assumption**), and there are no more objects than those named (**domain closure**).

:::note Example 1 (translate into first-order logic)
| English sentence | First-order logic |
|---|---|
| Every student has an identity card. | ∀x Student(x) ⇒ ∃y IdCard(y) ∧ Has(x, y) |
| Some student failed in Mathematics. | ∃x Student(x) ∧ Failed(x, Maths) |
| No student likes all subjects. | ¬∃x Student(x) ∧ (∀y Subject(y) ⇒ Likes(x, y)) |
| Exactly one student failed in Physics. | ∃x Student(x) ∧ Failed(x, Physics) ∧ ∀y (Student(y) ∧ Failed(y, Physics) ⇒ y = x) |
| Not all birds can fly. | ¬[∀x Bird(x) ⇒ CanFly(x)], the same as ∃x Bird(x) ∧ ¬CanFly(x) |
| Every person who buys a ticket can enter. | ∀x (Person(x) ∧ ∃y (Ticket(y) ∧ Buys(x, y))) ⇒ CanEnter(x) |
| Asha likes everything that Ravi likes. | ∀x Likes(Ravi, x) ⇒ Likes(Asha, x) |
:::

# 4.3 Using First-Order Logic

A **domain** is some part of the world about which we wish to express some knowledge.

## 4.3.1 Assertions and queries

- Sentences are added with **TELL**: TELL(KB, Student(Rohan)), TELL(KB, ∀x Student(x) ⇒ Person(x)). They are called **assertions**.
- Questions are asked with **ASK**: ASK(KB, Person(Rohan)) returns true. They are called **queries** or goals.
- To know which value makes the query true we use **ASKVARS**(KB, Person(x)). The answer is a **substitution** or **binding list**: {x/Rohan}.

## 4.3.2 The kinship domain

Objects: people. Unary predicates: Male, Female. Binary predicates: Parent, Sibling, Brother, Sister, Child, Spouse, and so on. Functions: Mother, Father.

- One's mother is one's female parent: ∀m, c Mother(c) = m ⇔ Female(m) ∧ Parent(m, c)
- One's husband is one's male spouse: ∀w, h Husband(h, w) ⇔ Male(h) ∧ Spouse(h, w)
- Parent and child are inverse relations: ∀p, c Parent(p, c) ⇔ Child(c, p)
- A grandparent is a parent of one's parent: ∀g, c Grandparent(g, c) ⇔ ∃p Parent(g, p) ∧ Parent(p, c)
- A sibling is another child of one's parents: ∀x, y Sibling(x, y) ⇔ ¬(x = y) ∧ ∃p Parent(p, x) ∧ Parent(p, y)

These sentences are the **axioms** of the domain. Many of them are **definitions** of the form ∀x, y P(x, y) ⇔ ... **Theorems** are entailed by the axioms, for example ∀x, y Sibling(x, y) ⇔ Sibling(y, x). Theorems are not needed logically, but they reduce the cost of deriving new sentences.

:::note Example 2 (define relations)
Write axioms for (a) aunt (a sister of a parent) and (b) first cousin (a child of a sibling of a parent).
(a) ∀a, c Aunt(a, c) ⇔ ∃p Parent(p, c) ∧ Sister(a, p)
(b) ∀x, y FirstCousin(x, y) ⇔ ∃p, q Parent(p, x) ∧ Parent(q, y) ∧ Sibling(p, q)
:::

## 4.3.3 Numbers, sets and lists

**Natural numbers** are defined recursively with a constant 0 and a successor function S (**Peano axioms**):

- NatNum(0)
- ∀n NatNum(n) ⇒ NatNum(S(n))
- ∀n ¬(0 = S(n)), and ∀m, n ¬(m = n) ⇒ ¬(S(m) = S(n))
- Addition: ∀m NatNum(m) ⇒ +(0, m) = m, and ∀m, n NatNum(m) ∧ NatNum(n) ⇒ +(S(m), n) = S(+(m, n))

**Sets:** the constant { } (empty set), the predicates Set, ∈ and ⊆, and the functions ∩, ∪ and {x|s} (the set made by adding x to s). Examples:

- A set is empty or is made by adding something to a set: ∀s Set(s) ⇔ (s = { }) ∨ (∃x, t Set(t) ∧ s = {x|t})
- Subset: ∀s, t s ⊆ t ⇔ (∀x x ∈ s ⇒ x ∈ t)
- Equal sets: ∀s, t (s = t) ⇔ (s ⊆ t ∧ t ⊆ s)
- Intersection: ∀x, s, t x ∈ (s ∩ t) ⇔ (x ∈ s ∧ x ∈ t)

**Lists** are ordered, and the same element can appear more than once. Functions: Cons, Append, First, Rest. Predicate: Find. The empty list is Nil.

## 4.3.4 The Wumpus world in first-order logic

- **Percept with time:** Percept([Stench, Breeze, Glitter, None, None], 5)
- **Actions** are terms: Turn(Right), Turn(Left), Forward, Shoot, Grab, Climb. The query ASKVARS(∃a BestAction(a, 5)) returns a binding such as {a/Grab}.
- **Percept rules:** ∀t, s, g, m, c Percept([s, Breeze, g, m, c], t) ⇒ Breeze(t)
- **Reflex rule:** ∀t Glitter(t) ⇒ BestAction(Grab, t)
- **Adjacent squares:** ∀x, y, a, b Adjacent([x, y], [a, b]) ⇔ (x = a ∧ (y = b − 1 ∨ y = b + 1)) ∨ (y = b ∧ (x = a − 1 ∨ x = a + 1))
- **Breezy squares:** ∀s, t At(Agent, s, t) ∧ Breeze(t) ⇒ Breezy(s)
- **Pits:** **∀s Breezy(s) ⇔ ∃r Adjacent(r, s) ∧ Pit(r)**. This single sentence replaces the separate rules for all the 16 squares in propositional logic.
- **Arrow (successor-state axiom):** ∀t HaveArrow(t + 1) ⇔ (HaveArrow(t) ∧ ¬Action(Shoot, t))

| Point | Propositional logic | First-order logic |
|---|---|---|
| Basic elements | Facts (proposition symbols) | Objects, relations, functions |
| Variables and quantifiers | No | Yes |
| Expressive power | Low | High |
| "All squares next to a pit are breezy" | One rule for each square | One sentence |
| Entailment | Decidable | Semidecidable |

# 4.4 Knowledge Engineering in First-Order Logic

**Knowledge engineering** is the general process of building a knowledge base. A **knowledge engineer** studies a particular domain, learns which concepts are important in it, and creates a formal representation of the objects and relations of the domain.

## 4.4.1 The knowledge-engineering process

:::fig Seven steps of knowledge engineering
type: draw
size: 460 101
poly 13 65 111 65 111 95 13 95 thin fill=blue
text 62 81.8 "1. Identify" center size=7
text 62 73.2 "the task" center size=7
arrow 111.5 80 126.5 80 navy
poly 127 65 225 65 225 95 127 95 thin fill=cream
text 176 81.8 "2. Assemble the" center size=7
text 176 73.2 "relevant knowledge" center size=7
arrow 225.5 80 240.5 80 navy
poly 241 65 339 65 339 95 241 95 thin fill=green
text 290 81.8 "3. Decide on a" center size=7
text 290 73.2 "vocabulary" center size=7
arrow 339.5 80 354.5 80 navy
poly 355 65 453 65 453 95 355 95 thin fill=pink
text 404 81.8 "4. Encode general" center size=7
text 404 73.2 "knowledge (axioms)" center size=7
arrow 404 64.5 404 37.5 navy
poly 355 7 453 7 453 37 355 37 thin fill=blue
text 404 23.8 "5. Encode the" center size=7
text 404 15.2 "problem instance" center size=7
arrow 354.5 22 339.5 22 navy
poly 241 7 339 7 339 37 241 37 thin fill=cream
text 290 23.8 "6. Pose queries," center size=7
text 290 15.2 "get answers" center size=7
arrow 240.5 22 225.5 22 navy
poly 127 7 225 7 225 37 127 37 thin fill=lav
text 176 23.8 "7. Debug the" center size=7
text 176 15.2 "knowledge base" center size=7
arrow 162 37.5 276 64 red
text 196 49.4 "repair axioms" right italic size=6.6
:::

1. **Identify the task.** Which questions must the knowledge base answer, and which facts will be available for each problem? This is like the PEAS step in the design of an agent.
2. **Assemble the relevant knowledge.** The engineer may be an expert, or works with real experts to find out what they know (**knowledge acquisition**). The knowledge is not yet written formally.
3. **Decide on a vocabulary** of predicates, functions and constants. The result is the **ontology** of the domain: it says which kinds of things exist.
4. **Encode general knowledge about the domain.** Write the axioms for all the terms of the vocabulary. This often shows gaps in step 3, so we go back and repair the vocabulary.
5. **Encode a description of the specific problem instance.** If the ontology is good, this is easy: only simple atomic sentences.
6. **Pose queries to the inference procedure and get answers.** This is the reward: the inference procedure derives the facts that we want to know. No special algorithm has to be written.
7. **Debug the knowledge base.** Missing or weak axioms are found from wrong or missing answers. Each axiom can be tested alone: *it is true or false of the world*, without looking at the rest of the KB.

:::note Example 3 (debugging one axiom)
A student writes: ∀x NumberOfLegs(x, 4) ⇒ Mammal(x). Is the axiom correct?
**No.** Lizards, frogs and tables also have four legs. One counterexample from the world is enough to show that the axiom is false. In a normal program we would have to understand the whole program to find such a mistake.
:::

## 4.4.2 The electronic circuits domain

We follow the seven steps for digital circuits. The circuit C1 is a **one-bit full adder**: the first two inputs are the bits to be added, and the third input is the carry bit. The first output is the sum, and the second output is the carry for the next adder.

:::fig One-bit full adder C1 with its five gates
type: draw
size: 460 151
poly 120 133 122.4 132.9 124.8 132.8 127.2 132.4 129.6 131.8 132 131 134.4 129.9 136.8 128.6 139.2 127 141.6 125.2 144 123 144 123 141.6 120.8 139.2 119 136.8 117.4 134.4 116.1 132 115 129.6 114.2 127.2 113.6 124.8 113.2 122.4 113.1 120 113 122.2 115.5 123.8 118 124.7 120.5 125 123 124.7 125.5 123.8 128 122.2 130.5 fill=blue
pline 116.0 113 118.2 115.5 119.8 118 120.7 120.5 121.0 123 120.7 125.5 119.8 128 118.2 130.5 116.0 133 thick
line 116 128 119.8 128 navy
line 116 118 119.8 118 navy
text 132.6 120.4 "X1" center size=6.6
poly 262 125 264.4 124.9 266.8 124.8 269.2 124.4 271.6 123.8 274 123 276.4 121.9 278.8 120.6 281.2 119 283.6 117.2 286 115 286 115 283.6 112.8 281.2 111 278.8 109.4 276.4 108.1 274 107 271.6 106.2 269.2 105.6 266.8 105.2 264.4 105.1 262 105 264.2 107.5 265.8 110 266.7 112.5 267 115 266.7 117.5 265.8 120 264.2 122.5 fill=blue
pline 258.0 105 260.2 107.5 261.8 110 262.7 112.5 263.0 115 262.7 117.5 261.8 120 260.2 122.5 258.0 125 thick
line 258 120 261.8 120 navy
line 258 110 261.8 110 navy
text 274.6 112.4 "X2" center size=6.6
poly 236 49 250 49 251.7 49.2 253.4 49.6 255 50.3 256.4 51.3 257.7 52.6 258.7 54 259.4 55.6 259.8 57.3 260 59 259.8 60.7 259.4 62.4 258.7 64 257.7 65.4 256.4 66.7 255 67.7 253.4 68.4 251.7 68.8 250 69 236 69 fill=blue
text 246.6 56.4 "A2" center size=6.6
poly 236 13 250 13 251.7 13.2 253.4 13.6 255 14.3 256.4 15.3 257.7 16.6 258.7 18 259.4 19.6 259.8 21.3 260 23 259.8 24.7 259.4 26.4 258.7 28 257.7 29.4 256.4 30.7 255 31.7 253.4 32.4 251.7 32.8 250 33 236 33 fill=blue
text 246.6 20.4 "A1" center size=6.6
poly 330 51 332.4 50.9 334.8 50.8 337.2 50.4 339.6 49.8 342 49 344.4 47.9 346.8 46.6 349.2 45 351.6 43.2 354 41 354 41 351.6 38.8 349.2 37 346.8 35.4 344.4 34.1 342 33 339.6 32.2 337.2 31.6 334.8 31.2 332.4 31.1 330 31 332.2 33.5 333.8 36 334.7 38.5 335 41 334.7 43.5 333.8 46 332.2 48.5 fill=green
line 330 46 333.8 46 navy
line 330 36 333.8 36 navy
text 342.6 38.4 "O1" center size=6.6
pline 40.0 128 116.0 128 navy
pline 40.0 118 116.0 118 navy
pline 40.0 73 210.0 73 210.0 110 258.0 110 navy
pline 144.0 123 180.0 123 180.0 120 258.0 120 navy
pline 180.0 120 180.0 54 236.0 54 navy
dot 180 120
pline 210.0 73 210.0 64 236.0 64 navy
dot 210 73
pline 70.0 128 70.0 28 236.0 28 navy
dot 70 128
pline 90.0 118 90.0 18 236.0 18 navy
dot 90 118
pline 286.0 115 410.0 115 navy
pline 260.0 59 300.0 59 300.0 46 332.0 46 navy
pline 260.0 23 300.0 23 300.0 36 332.0 36 navy
pline 354.0 41 410.0 41 navy
text 36 122.9 "input 1" right size=7
text 36 112.9 "input 2" right size=7
text 36 67.9 "input 3" right size=7
text 414 109.9 "1: sum" left size=7
text 414 35.9 "2: carry" left size=7
pline 400.0 139 399.8 140.6 399.2 142 398.2 143.2 397.0 144.2 395.6 144.8 394.0 145 56.0 145 54.4 144.8 53.0 144.2 51.8 143.2 50.8 142 50.2 140.6 50.0 139 50.0 13 50.2 11.4 50.8 10 51.8 8.8 53.0 7.8 54.4 7.2 56.0 7 394.0 7 395.6 7.2 397.0 7.8 398.2 8.8 399.2 10 399.8 11.4 400.0 13 400.0 139 dash
text 376 130.4 "C1" left bold size=8
:::

**Step 1. Identify the task.** Does the circuit really add? If all the inputs are high, what is the output of the gate A2? Questions about the delay or the cost of a gate would need other facts.

**Step 2. Assemble the relevant knowledge.** A circuit is made of wires and gates. Signals flow along wires to the input terminals of gates, and each gate gives a signal on its output terminal. There are four types: AND, OR and XOR gates have two inputs, NOT gates have one. The size, the colour and the path of the wires are not relevant.

**Step 3. Decide on a vocabulary.**

| Symbol | Meaning |
|---|---|
| Gate(X1), Circuit(C1) | X1 is a gate, C1 is a circuit |
| Type(X1) = XOR | The type of a gate is a function: every gate has exactly one type |
| Terminal(x) | x is a terminal |
| In(1, X1), Out(1, X1) | First input terminal and first output terminal of X1 |
| Arity(c, i, j) | Circuit c has i input and j output terminals |
| Connected(t1, t2) | The terminals t1 and t2 are connected by a wire |
| Signal(t) | Value of the signal at the terminal t: 1 or 0 |

**Step 4. Encode general knowledge of the domain.**

- Two connected terminals have the same signal: ∀t1, t2 Terminal(t1) ∧ Terminal(t2) ∧ Connected(t1, t2) ⇒ Signal(t1) = Signal(t2)
- The signal is either 1 or 0: ∀t Terminal(t) ⇒ Signal(t) = 1 ∨ Signal(t) = 0
- Connected is commutative: ∀t1, t2 Connected(t1, t2) ⇔ Connected(t2, t1)
- There are four types of gates: ∀g Gate(g) ∧ k = Type(g) ⇒ k = AND ∨ k = OR ∨ k = XOR ∨ k = NOT
- **AND:** ∀g Gate(g) ∧ Type(g) = AND ⇒ (Signal(Out(1, g)) = 0 ⇔ ∃n Signal(In(n, g)) = 0)
- **OR:** ∀g Gate(g) ∧ Type(g) = OR ⇒ (Signal(Out(1, g)) = 1 ⇔ ∃n Signal(In(n, g)) = 1)
- **XOR:** ∀g Gate(g) ∧ Type(g) = XOR ⇒ (Signal(Out(1, g)) = 1 ⇔ Signal(In(1, g)) ≠ Signal(In(2, g)))
- **NOT:** ∀g Gate(g) ∧ Type(g) = NOT ⇒ Signal(Out(1, g)) ≠ Signal(In(1, g))

**Step 5. Encode the specific problem instance.** First the circuit and its gates: Circuit(C1) ∧ Arity(C1, 3, 2); Gate(X1) ∧ Type(X1) = XOR; Gate(X2) ∧ Type(X2) = XOR; Gate(A1) ∧ Type(A1) = AND; Gate(A2) ∧ Type(A2) = AND; Gate(O1) ∧ Type(O1) = OR. Then the connections:

| From the inputs of C1 | Between gates and to the outputs |
|---|---|
| Connected(In(1, C1), In(1, X1)) | Connected(Out(1, X1), In(1, X2)) |
| Connected(In(1, C1), In(1, A1)) | Connected(Out(1, X1), In(2, A2)) |
| Connected(In(2, C1), In(2, X1)) | Connected(Out(1, A2), In(1, O1)) |
| Connected(In(2, C1), In(2, A1)) | Connected(Out(1, A1), In(2, O1)) |
| Connected(In(3, C1), In(2, X2)) | Connected(Out(1, X2), Out(1, C1)) |
| Connected(In(3, C1), In(1, A2)) | Connected(Out(1, O1), Out(2, C1)) |

**Step 6. Pose queries.** Which inputs make the first output (sum) 0 and the second output (carry) 1?

∃i1, i2, i3 Signal(In(1, C1)) = i1 ∧ Signal(In(2, C1)) = i2 ∧ Signal(In(3, C1)) = i3 ∧ Signal(Out(1, C1)) = 0 ∧ Signal(Out(2, C1)) = 1

ASKVARS gives three substitutions: **{i1/1, i2/1, i3/0}, {i1/1, i2/0, i3/1} and {i1/0, i2/1, i3/1}**. If we ask for all the possible values of all the terminals, we get the complete input-output table. This is a simple example of **circuit verification**.

**Step 7. Debug the knowledge base.** Suppose that we forget to state 1 ≠ 0. Then the system cannot prove any output of the circuit except for the inputs 000 and 110. When we ask for the output of each gate, we see that no output is known for X1. The XOR axiom needs the fact that the two signals are different, so the missing fact is found.

**Python program: check of the answers of step 6**

```
from itertools import product
def gate(kind, a, b):
    return {"AND": a & b, "OR": a | b, "XOR": a ^ b}[kind]

def circuit(i1, i2, i3):              # one-bit full adder C1
    x1 = gate("XOR", i1, i2)
    a1 = gate("AND", i1, i2)
    x2 = gate("XOR", x1, i3)          # output 1 of C1: sum
    a2 = gate("AND", i3, x1)
    o1 = gate("OR", a2, a1)           # output 2 of C1: carry
    return x2, o1

for bits in product((0, 1), repeat=3):
    s, c = circuit(*bits)
    mark = "  <- answer of the query" if (s, c) == (0, 1) else ""
    print(bits, "sum", s, "carry", c, mark)
```

**Output:**

```
(0, 0, 0) sum 0 carry 0 
(0, 0, 1) sum 1 carry 0 
(0, 1, 0) sum 1 carry 0 
(0, 1, 1) sum 0 carry 1   <- answer of the query
(1, 0, 0) sum 1 carry 0 
(1, 0, 1) sum 0 carry 1   <- answer of the query
(1, 1, 0) sum 0 carry 1   <- answer of the query
(1, 1, 1) sum 1 carry 1 
```

:::note Example 4 (seven steps for a college library)
Build a small KB that answers: *may this student borrow this book?*
**Task:** decide MayBorrow(s, b). **Knowledge:** a student may borrow a book that is on the shelf if the student has no fine. **Vocabulary:** Student(s), Book(b), OnShelf(b), HasFine(s), MayBorrow(s, b).
**General axiom:** ∀s, b Student(s) ∧ Book(b) ∧ OnShelf(b) ∧ ¬HasFine(s) ⇒ MayBorrow(s, b)
**Instance:** Student(Asha), Book(B7), OnShelf(B7), ¬HasFine(Asha). **Query:** ASK(KB, MayBorrow(Asha, B7)).
**Answer:** with {s/Asha, b/B7} all four premises are true, so the answer is **yes**. **Debugging:** if the fact ¬HasFine(Asha) is missing, the system cannot prove the answer, and we see which fact must be added.
:::

# 4.5 Propositional versus First-Order Inference

## 4.5.1 Inference rules for quantifiers

**SUBST(θ, α)** is the result of applying the substitution θ to the sentence α.

- **Universal Instantiation (UI):** from ∀v α, infer **SUBST({v/g}, α)** for any variable v and **ground term g**. It can be applied many times to produce many different consequences.
- **Existential Instantiation (EI):** from ∃v α, infer **SUBST({v/k}, α)**, where k is a constant symbol that **does not appear elsewhere** in the KB (a **Skolem constant**). It is applied once, and then the existential sentence can be discarded.

:::note Example 5 (UI and EI)
(a) ∀x Student(x) ∧ Studies(x) ⇒ Passes(x). (b) ∃x Truck(x) ∧ Red(x). Apply UI and EI.
(a) With {x/Ravi}: Student(Ravi) ∧ Studies(Ravi) ⇒ Passes(Ravi). With {x/Father(Ravi)}: Student(Father(Ravi)) ∧ Studies(Father(Ravi)) ⇒ Passes(Father(Ravi)).
(b) Truck(C1) ∧ Red(C1), where C1 is a new constant that names this object.
:::

## 4.5.2 Reduction to propositional inference

Replace every universally quantified sentence by the set of **all possible instantiations**. Then treat the ground atomic sentences as proposition symbols. This technique is called **propositionalization**.

- With **function symbols**, the set of ground terms is **infinite**: Father(Ravi), Father(Father(Ravi)), and so on.
- **Herbrand's theorem (1930):** if a sentence is entailed by the original KB, there is a proof that involves only a **finite subset** of the propositionalized KB. So we can try depth 0 (constants only), then depth 1, and so on.
- If the sentence is **not** entailed, the procedure may go on for ever. Entailment for first-order logic is **semidecidable**: algorithms exist that say yes to every entailed sentence, but no algorithm exists that also says no to every nonentailed sentence.
- The method generates many **irrelevant** sentences.

:::fig Two ways to infer in first-order logic
type: draw
size: 460 111
poly 15 71 145 71 145 105 15 105 thin fill=blue
text 80 85.4 "KB in first-order logic" center bold size=7.2
poly 15 7 145 7 145 41 15 41 thin fill=green
text 80 25.8 "proof in first-order logic" center bold size=7
text 80 17.2 "(lifted, GMP)" center bold size=7
poly 295 71 445 71 445 105 295 105 thin fill=cream
text 370 89.8 "propositional sentences" center bold size=7
text 370 81.2 "(all ground instances)" center bold size=7
poly 295 7 445 7 445 41 295 41 thin fill=cream
text 370 21.4 "propositional proof" center bold size=7.2
arrow 146 88 294 88 navy
text 220 92.4 "instantiate all" center size=6.8
arrow 370 70.5 370 41.5 navy
arrow 80 70.5 80 41.5 red
text 86 53.4 "direct: only the needed substitutions" left italic size=6.8
text 220 27.4 "same conclusion" center size=6.8
line 146 24 294 24 dash
:::

:::note Example 6 (number of instantiations)
A KB has 5 constants, no functions, and one rule with 3 variables. How many ground instances does the rule have?
Each variable can take 5 values: 5^{3} = **125**. For k variables and n constants: n^{k}.
:::

# 4.6 Unification and Lifting

## 4.6.1 Generalized Modus Ponens

The inference that Ravi passes needs only one step: find a substitution θ that makes the premises identical to sentences already in the KB.

:::panel
**Generalized Modus Ponens (GMP).** For atomic sentences p1', p2', ..., pn' and (p1 ∧ p2 ∧ ... ∧ pn ⇒ q), where there is a substitution θ such that SUBST(θ, pi') = SUBST(θ, pi) for all i, infer **SUBST(θ, q)**.
:::

:::note Example 7 (GMP)
Student(x) ∧ Studies(x) ⇒ Passes(x); Student(Ravi); Studies(y) (everyone studies). Apply GMP.
p1' = Student(Ravi), p1 = Student(x); p2' = Studies(y), p2 = Studies(x); q = Passes(x).
θ = **{x/Ravi, y/Ravi}**. Result: SUBST(θ, q) = **Passes(Ravi)**.
:::

GMP is a **lifted** version of Modus Ponens: it raises Modus Ponens from ground propositional logic to first-order logic. It makes only those substitutions that are required.

## 4.6.2 Unification

**Unification** is the process of finding substitutions that make different logical expressions look identical:

**UNIFY(p, q) = θ, where SUBST(θ, p) = SUBST(θ, q)**

:::note Example 8 (unification)
Unify Knows(Asha, x) with each sentence.
| Sentence q | Result θ |
|---|---|
| Knows(Asha, Ravi) | {x/Ravi} |
| Knows(y, Meena) | {x/Meena, y/Asha} |
| Knows(y, Mother(y)) | {y/Asha, x/Mother(Asha)} |
| Knows(x, Ravi) | **fail**: x cannot be Asha and Ravi at the same time |
The last failure is only due to the same variable name x in both sentences. We **standardize apart**: rename the variable in one of them. UNIFY(Knows(Asha, x), Knows(z17, Ravi)) = {x/Ravi, z17/Asha}.
:::

**Most general unifier (MGU).** UNIFY(Knows(Asha, x), Knows(y, z)) could return {y/Asha, x/z} or {y/Asha, x/Asha, z/Asha}. The first is **more general**, because it places fewer restrictions on the variables. For every unifiable pair there is a single MGU (up to renaming of variables).

```
function UNIFY(x, y, theta) returns a substitution to make x and y identical
    if theta = failure then return failure
    else if x = y then return theta
    else if VARIABLE?(x) then return UNIFY-VAR(x, y, theta)
    else if VARIABLE?(y) then return UNIFY-VAR(y, x, theta)
    else if COMPOUND?(x) and COMPOUND?(y) then
        return UNIFY(x.ARGS, y.ARGS, UNIFY(x.OP, y.OP, theta))
    else if LIST?(x) and LIST?(y) then
        return UNIFY(x.REST, y.REST, UNIFY(x.FIRST, y.FIRST, theta))
    else return failure

function UNIFY-VAR(var, x, theta) returns a substitution
    if {var/val} is in theta then return UNIFY(val, x, theta)
    else if {x/val} is in theta then return UNIFY(var, val, theta)
    else if OCCUR-CHECK?(var, x) then return failure
    else return add {var/x} to theta
```

**Occur check:** when a variable is matched against a complex term, we must check whether the variable itself occurs inside the term. If it does, the match fails: S(x) cannot unify with S(S(x)).

**Python program: unification.** Names in small letters are variables; a function is written as a tuple.

```
def is_var(x): return isinstance(x, str) and x[0].islower()

def unify(x, y, s):
    if s is None: return None
    if x == y: return s
    if is_var(x): return unify_var(x, y, s)
    if is_var(y): return unify_var(y, x, s)
    if isinstance(x, tuple) and isinstance(y, tuple) and len(x) == len(y):
        for a, b in zip(x, y): s = unify(a, b, s)
        return s
    return None

def unify_var(v, t, s):
    if v in s: return unify(s[v], t, s)
    if is_var(t) and t in s: return unify(v, s[t], s)
    if occurs(v, t, s): return None                    # occur check
    return {**s, v: t}

def occurs(v, t, s):
    if v == t: return True
    if is_var(t) and t in s: return occurs(v, s[t], s)
    return isinstance(t, tuple) and any(occurs(v, a, s) for a in t)

tests = [(("Knows", "Asha", "x"), ("Knows", "Asha", "Ravi")),
         (("Knows", "Asha", "x"), ("Knows", "y", ("Mother", "y"))),
         (("Knows", "Asha", "x"), ("Knows", "x", "Ravi")),
         (("P", "x", ("F", "x")), ("P", "y", "y"))]
for a, b in tests: print(a, b, "->", unify(a, b, {}))
```

**Output:**

```
('Knows', 'Asha', 'x') ('Knows', 'Asha', 'Ravi') -> {'x': 'Ravi'}
('Knows', 'Asha', 'x') ('Knows', 'y', ('Mother', 'y')) -> {'y': 'Asha', 'x': ('Mother', 'y')}
('Knows', 'Asha', 'x') ('Knows', 'x', 'Ravi') -> None
('P', 'x', ('F', 'x')) ('P', 'y', 'y') -> None
```

In the second result x is Mother(y) with y = Asha, that is, Mother(Asha). The last pair fails because of the occur check.

## 4.6.3 Storage and retrieval

STORE(s) stores a sentence, and FETCH(q) returns all unifiers of the query q with sentences in the KB. **Predicate indexing** puts all the facts with the same predicate symbol in one bucket. For a fact such as Teaches(Asha, AI) we can index all the queries that unify with it. They form a **subsumption lattice**: a child is obtained from its parent by a single substitution.

:::fig Subsumption lattice of Teaches(Asha, AI)
type: draw
size: 460 127
line 214 102 140 74 navy
line 246 102 320 74 navy
line 140 54 214 26 navy
line 320 54 246 26 navy
poly 182 103 278 103 278 121 182 121 thin fill=white
text 230 109.4 "Teaches(x, y)" center bold size=7.2
poly 82 55 178 55 178 73 82 73 thin fill=blue
text 130 61.4 "Teaches(x, AI)" center bold size=7.2
poly 282 55 378 55 378 73 282 73 thin fill=blue
text 330 61.4 "Teaches(Asha, y)" center bold size=7.2
poly 182 7 278 7 278 25 182 25 thin fill=green
text 230 13.4 "Teaches(Asha, AI)" center bold size=7.2
text 300 109.4 "most general" left italic size=6.8
text 300 13.4 "the stored fact" left italic size=6.8
:::

The query Teaches(x, AI) asks who teaches AI, and Teaches(Asha, y) asks what Asha teaches. A predicate with n arguments gives a lattice with **O(2^{n})** nodes.

# 4.7 Forward Chaining

## 4.7.1 First-order definite clauses

They are disjunctions of literals of which exactly one is positive. They can include variables, which are assumed to be universally quantified: Driver(x) ∧ Carries(x, y) ⇒ ... A KB of definite clauses with **no function symbols** is a **Datalog** knowledge base.

:::note Example 9 (convert a story into definite clauses)
*The law says that a driver who carries hazardous goods in the city is an offender. Raju drives the truck T1, and it is loaded with some explosive. Prove that Raju is an offender.*
| Sentence | First-order logic |
|---|---|
| 1. A driver who carries hazardous goods is an offender | Driver(x) ∧ Carries(x, y) ∧ Hazardous(y) ⇒ Offender(x) |
| 2. Whoever drives a loaded vehicle carries the load | Drives(x, t) ∧ Loaded(t, y) ⇒ Carries(x, y) |
| 3. Explosives are hazardous | Explosive(y) ⇒ Hazardous(y) |
| 4. Whoever drives a truck is a driver | Truck(t) ∧ Drives(x, t) ⇒ Driver(x) |
| 5. Raju drives the truck T1 | Drives(Raju, T1), Truck(T1) |
| 6. T1 is loaded with some explosive: ∃y Loaded(T1, y) ∧ Explosive(y) | By Existential Instantiation: Loaded(T1, C1), Explosive(C1) |
:::

## 4.7.2 A simple forward-chaining algorithm

Starting from the known facts, it triggers all the rules whose premises are satisfied and adds their conclusions to the known facts. It repeats until the query is answered or no new facts are added (a **fixed point**).

```
function FOL-FC-ASK(KB, alpha) returns a substitution or false
    repeat until new is empty
        new = { }
        for each rule in KB do
            (p1 and ... and pn implies q) = STANDARDIZE-VARIABLES(rule)
            for each theta such that SUBST(theta, p1 and ... and pn)
                         = SUBST(theta, p1' and ... and pn')
                         for some p1', ..., pn' in KB
                q' = SUBST(theta, q)
                if q' does not unify with some sentence in KB or new then
                    add q' to new
                    phi = UNIFY(q', alpha)
                    if phi is not fail then return phi
        add new to KB
    return false
```

:::note Example 10 (forward chaining proof)
Prove Offender(Raju) with the KB of Example 9.
**Iteration 1:** rule 2 with {x/Raju, t/T1, y/C1} adds **Carries(Raju, C1)**. Rule 3 with {y/C1} adds **Hazardous(C1)**. Rule 4 with {t/T1, x/Raju} adds **Driver(Raju)**.
**Iteration 2:** rule 1 with {x/Raju, y/C1} adds **Offender(Raju)**. Proved.
:::

:::fig Proof tree generated by forward chaining
type: draw
size: 460 136.1
arrow 80 83.1 230 112.1 navy
arrow 240 83.1 230 112.1 navy
arrow 394 83.1 230 112.1 navy
arrow 38 34.1 80 64.1 navy
arrow 120 34.1 80 64.1 navy
arrow 218 34.1 240 64.1 navy
arrow 312 34.1 240 64.1 navy
arrow 410 34.1 394 64.1 navy
poly 180 113.1 280 113.1 280 130.1 180 130.1 thin fill=pink
text 230 119.2 "Offender(Raju)" center bold size=6.6
poly 32 65.1 128 65.1 128 82.1 32 82.1 thin fill=blue
text 80 71.2 "Driver(Raju)" center bold size=6.6
poly 192 65.1 288 65.1 288 82.1 192 82.1 thin fill=blue
text 240 71.2 "Carries(Raju, C1)" center bold size=6.6
poly 346 65.1 442 65.1 442 82.1 346 82.1 thin fill=blue
text 394 71.2 "Hazardous(C1)" center bold size=6.6
poly 6 17.1 70 17.1 70 34.1 6 34.1 thin fill=green
text 38 23.2 "Truck(T1)" center bold size=6.6
poly 78 17.1 162 17.1 162 34.1 78 34.1 thin fill=green
text 120 23.2 "Drives(Raju, T1)" center bold size=6.6
poly 176 17.1 260 17.1 260 34.1 176 34.1 thin fill=green
text 218 23.2 "Drives(Raju, T1)" center bold size=6.6
poly 272 17.1 352 17.1 352 34.1 272 34.1 thin fill=green
text 312 23.2 "Loaded(T1, C1)" center bold size=6.6
poly 372 17.1 448 17.1 448 34.1 372 34.1 thin fill=green
text 410 23.2 "Explosive(C1)" center bold size=6.6
text 230 7 "facts (bottom), iteration 1 (middle), iteration 2 (top)" center italic size=6.8
:::

**Python program: forward chaining for Example 9**

```
def is_var(x): return x[0].islower()          # variables start with a small letter

def match(pattern, fact, s):                  # one-way unification with a ground fact
    if len(pattern) != len(fact) or pattern[0] != fact[0]: return None
    s = dict(s)
    for p, f in zip(pattern[1:], fact[1:]):
        p = s.get(p, p)
        if is_var(p): s[p] = f
        elif p != f: return None
    return s

rules = [([("Driver", "x"), ("Carries", "x", "y"), ("Hazardous", "y")], ("Offender", "x")),
         ([("Drives", "x", "t"), ("Loaded", "t", "y")], ("Carries", "x", "y")),
         ([("Explosive", "y")], ("Hazardous", "y")),
         ([("Truck", "t"), ("Drives", "x", "t")], ("Driver", "x"))]
facts = [("Drives", "Raju", "T1"), ("Truck", "T1"), ("Loaded", "T1", "C1"),
         ("Explosive", "C1")]

def solve(premises, s):                       # all substitutions for the premises
    if not premises: yield s; return
    for f in list(facts):
        t = match(premises[0], f, s)
        if t is not None: yield from solve(premises[1:], t)

new, level = True, 0
while new:
    new, level = [], level + 1
    for premises, head in rules:
        for s in solve(premises, {}):
            fact = tuple(s.get(a, a) for a in head)
            if fact not in facts and fact not in new: new.append(fact)
    facts += new
    for f in new: print("Iteration", level, ":", f[0] + "(" + ", ".join(f[1:]) + ")")
print("Offender(Raju) proved:", ("Offender", "Raju") in facts)
```

**Output:**

```
Iteration 1 : Carries(Raju, C1)
Iteration 1 : Hazardous(C1)
Iteration 1 : Driver(Raju)
Iteration 2 : Offender(Raju)
Offender(Raju) proved: True
```

- It is **sound**, because every inference is an application of GMP.
- It is **complete** for definite clause KBs. For Datalog it always terminates: with p predicates, maximum arity k and n constants there are at most **p n^{k}** distinct facts.

:::note Example 11 (number of facts in Datalog)
A Datalog KB has 6 predicates of arity 2 at most, and 10 constants. What is the largest possible number of ground facts?
p n^{k} = 6 × 10^{2} = **600**. So forward chaining stops after at most 600 iterations that add a new fact.
:::

## 4.7.3 Efficient forward chaining

- **Matching rules against known facts:** find a good order for the premises (**conjunct ordering**), for example the premise with the fewest matching facts first (minimum-remaining-values heuristic).
- **Incremental forward chaining:** every new fact inferred in iteration t must be derived from at least one new fact of iteration t − 1. So check a rule only if one of its premises unifies with a new fact. The **Rete algorithm** stores partial matches.
- **Irrelevant facts:** restrict the forward chaining to a selected subset of rules, or use the **magic set** method, which uses information from the goal.

Forward chaining is used in **production systems** and in expert systems such as R1.

# 4.8 Practice (with answers)

:::panel
1. **What are the three kinds of symbols in FOL?** Constant, predicate and function symbols.
2. **Which connective goes with ∀, and which with ∃?** ⇒ with ∀; ∧ with ∃.
3. **Write in FOL: "Every teacher teaches some subject."** ∀x Teacher(x) ⇒ ∃y Subject(y) ∧ Teaches(x, y).
4. **Write ¬∀x P(x) with ∃.** ∃x ¬P(x).
5. **What is an ontology?** The vocabulary of a domain: which kinds of objects, relations and functions exist.
6. **When is the output of an AND gate 0?** When any one of its inputs is 0.
7. **Unify P(x, B) and P(A, y).** {x/A, y/B}.
8. **Unify Q(x, x) and Q(A, B).** Fail: x cannot be both A and B.
9. **What is a Skolem constant?** A new constant that replaces an existentially quantified variable.
10. **What is a Datalog KB?** First-order definite clauses without function symbols.
11. **When does forward chaining stop?** When the query is answered, or when no new fact is added (fixed point).
:::

# Quick Revision

:::panel
- FOL: objects, relations, functions; more expressive than propositional logic.
- Term: constant, variable or function. Atomic sentence: predicate with terms.
- ∀ with ⇒, ∃ with ∧; the order of different quantifiers matters.
- TELL, ASK, ASKVARS; axioms, definitions, theorems.
- Knowledge engineering: task, knowledge, vocabulary, axioms, instance, queries, debugging.
- Circuits: Gate, Type, In, Out, Connected, Signal.
- UI: any ground term, many times. EI: a new constant, once.
- GMP: one step with a substitution θ. Unification finds θ; use the MGU, standardize apart, occur check.
- Forward chaining: facts to goal, sound and complete for definite clauses.
:::

# 4.9 Important Exam Questions

:::panel
1. Compare propositional logic and first-order logic.
2. Explain the syntax and semantics of first-order logic with examples.
3. Explain the universal and existential quantifiers, nested quantifiers and their connections.
4. Translate given English sentences into first-order logic.
5. Explain the kinship domain with its axioms.
6. Write the Wumpus world rules in first-order logic.
7. Explain the steps of the knowledge-engineering process.
8. Explain knowledge engineering for the electronic circuits domain with the one-bit full adder.
9. Explain Universal Instantiation, Existential Instantiation and propositionalization.
10. State Generalized Modus Ponens. Explain unification with its algorithm and examples.
11. Explain first-order definite clauses with an example.
12. Explain forward chaining in first-order logic with an algorithm and an example.
:::

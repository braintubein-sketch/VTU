---
code: BAD402
subject: Artificial Intelligence
scheme: VTU 2022 Scheme
module: 4
title: First-Order Logic and Inference
syllabus: First Order Logic: Representation Revisited, Syntax and Semantics of First Order logic, Using First Order logic. Inference in First Order Logic: Propositional Versus First Order Inference, Unification, Forward Chaining, Backward Chaining, Resolution. (Text book 1: Russell and Norvig, Artificial Intelligence, 3rd edition: 8.1, 8.2, 8.3, 9.1, 9.2, 9.3, 9.4, 9.5)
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

# 4.4 Propositional versus First-Order Inference

## 4.4.1 Inference rules for quantifiers

**SUBST(θ, α)** is the result of applying the substitution θ to the sentence α.

- **Universal Instantiation (UI):** from ∀v α, infer **SUBST({v/g}, α)** for any variable v and **ground term g**. It can be applied many times to produce many different consequences.
- **Existential Instantiation (EI):** from ∃v α, infer **SUBST({v/k}, α)**, where k is a constant symbol that **does not appear elsewhere** in the KB (a **Skolem constant**). It is applied once, and then the existential sentence can be discarded.

:::note Example 3 (UI and EI)
(a) ∀x Student(x) ∧ Studies(x) ⇒ Passes(x). (b) ∃x Truck(x) ∧ Red(x). Apply UI and EI.
(a) With {x/Ravi}: Student(Ravi) ∧ Studies(Ravi) ⇒ Passes(Ravi). With {x/Father(Ravi)}: Student(Father(Ravi)) ∧ Studies(Father(Ravi)) ⇒ Passes(Father(Ravi)).
(b) Truck(C1) ∧ Red(C1), where C1 is a new constant that names this object.
:::

## 4.4.2 Reduction to propositional inference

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

:::note Example 4 (number of instantiations)
A KB has 5 constants, no functions, and one rule with 3 variables. How many ground instances does the rule have?
Each variable can take 5 values: 5^{3} = **125**. For k variables and n constants: n^{k}.
:::

# 4.5 Unification and Lifting

## 4.5.1 Generalized Modus Ponens

The inference that Ravi passes needs only one step: find a substitution θ that makes the premises identical to sentences already in the KB.

:::panel
**Generalized Modus Ponens (GMP).** For atomic sentences p1', p2', ..., pn' and (p1 ∧ p2 ∧ ... ∧ pn ⇒ q), where there is a substitution θ such that SUBST(θ, pi') = SUBST(θ, pi) for all i, infer **SUBST(θ, q)**.
:::

:::note Example 5 (GMP)
Student(x) ∧ Studies(x) ⇒ Passes(x); Student(Ravi); Studies(y) (everyone studies). Apply GMP.
p1' = Student(Ravi), p1 = Student(x); p2' = Studies(y), p2 = Studies(x); q = Passes(x).
θ = **{x/Ravi, y/Ravi}**. Result: SUBST(θ, q) = **Passes(Ravi)**.
:::

GMP is a **lifted** version of Modus Ponens: it raises Modus Ponens from ground propositional logic to first-order logic. It makes only those substitutions that are required.

## 4.5.2 Unification

**Unification** is the process of finding substitutions that make different logical expressions look identical:

**UNIFY(p, q) = θ, where SUBST(θ, p) = SUBST(θ, q)**

:::note Example 6 (unification)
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

## 4.5.3 Storage and retrieval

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

# 4.6 Forward Chaining

## 4.6.1 First-order definite clauses

They are disjunctions of literals of which exactly one is positive. They can include variables, which are assumed to be universally quantified: Driver(x) ∧ Carries(x, y) ⇒ ... A KB of definite clauses with **no function symbols** is a **Datalog** knowledge base.

:::note Example 7 (convert a story into definite clauses)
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

## 4.6.2 A simple forward-chaining algorithm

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

:::note Example 8 (forward chaining proof)
Prove Offender(Raju) with the KB of Example 7.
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

**Python program: forward chaining for Example 7**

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

:::note Example 9 (number of facts in Datalog)
A Datalog KB has 6 predicates of arity 2 at most, and 10 constants. What is the largest possible number of ground facts?
p n^{k} = 6 × 10^{2} = **600**. So forward chaining stops after at most 600 iterations that add a new fact.
:::

## 4.6.3 Efficient forward chaining

- **Matching rules against known facts:** find a good order for the premises (**conjunct ordering**), for example the premise with the fewest matching facts first (minimum-remaining-values heuristic).
- **Incremental forward chaining:** every new fact inferred in iteration t must be derived from at least one new fact of iteration t − 1. So check a rule only if one of its premises unifies with a new fact. The **Rete algorithm** stores partial matches.
- **Irrelevant facts:** restrict the forward chaining to a selected subset of rules, or use the **magic set** method, which uses information from the goal.

Forward chaining is used in **production systems** and in expert systems such as R1.

# 4.7 Backward Chaining

The algorithm works backward from the goal, chaining through rules to find known facts that support the proof. It is an **AND/OR search**: the OR part, because the goal can be proved by any rule in the KB; the AND part, because all the conjuncts in the premise must be proved.

```
function FOL-BC-ASK(KB, query) returns a generator of substitutions
    return FOL-BC-OR(KB, query, { })

generator FOL-BC-OR(KB, goal, theta) yields a substitution
    for each rule (lhs implies rhs) in FETCH-RULES-FOR-GOAL(KB, goal) do
        (lhs, rhs) = STANDARDIZE-VARIABLES((lhs, rhs))
        for each theta1 in FOL-BC-AND(KB, lhs, UNIFY(rhs, goal, theta)) do
            yield theta1

generator FOL-BC-AND(KB, goals, theta) yields a substitution
    if theta = failure then return
    else if LENGTH(goals) = 0 then yield theta
    else
        (first, rest) = (FIRST(goals), REST(goals))
        for each theta1 in FOL-BC-OR(KB, SUBST(theta, first), theta) do
            for each theta2 in FOL-BC-AND(KB, rest, theta1) do
                yield theta2
```

:::note Example 10 (backward chaining proof)
Prove Offender(Raju) by backward chaining.
**Goal:** Offender(Raju). Rule 1 with {x/Raju}: subgoals Driver(Raju), Carries(Raju, y), Hazardous(y).
**Driver(Raju):** rule 4: Truck(t) and Drives(Raju, t). Facts: {t/T1}. Proved.
**Carries(Raju, y):** rule 2: Drives(Raju, t) and Loaded(t, y). Facts: {t/T1}, {y/C1}. Proved with y = C1.
**Hazardous(C1):** rule 3: Explosive(C1). Fact. Proved. So the goal is proved.

The tree is read depth-first, from the left to the right. The binding {y/C1} found in one subgoal is applied to the next subgoals.
:::

:::fig Proof tree constructed by backward chaining, with the bindings
type: draw
size: 460 136.1
arrow 230 112.1 80 83.6 navy
arrow 230 112.1 240 83.6 navy
arrow 230 112.1 394 83.6 navy
arrow 80 64.6 38 35.1 navy
arrow 80 64.6 120 35.1 navy
arrow 240 64.6 218 35.1 navy
arrow 240 64.6 312 35.1 navy
arrow 394 64.6 410 35.1 navy
poly 180 113.1 280 113.1 280 130.1 180 130.1 thin fill=pink
text 230 119.2 "Offender(Raju)" center bold size=6.6
poly 32 65.1 128 65.1 128 82.1 32 82.1 thin fill=blue
text 80 71.2 "Driver(Raju)" center bold size=6.6
poly 192 65.1 288 65.1 288 82.1 192 82.1 thin fill=blue
text 240 71.2 "Carries(Raju, y)" center bold size=6.6
poly 346 65.1 442 65.1 442 82.1 346 82.1 thin fill=blue
text 394 71.2 "Hazardous(C1)" center bold size=6.6
poly 6 17.1 70 17.1 70 34.1 6 34.1 thin fill=green
text 38 23.2 "Truck(t)" center bold size=6.6
poly 78 17.1 162 17.1 162 34.1 78 34.1 thin fill=green
text 120 23.2 "Drives(Raju, t)" center bold size=6.6
poly 176 17.1 260 17.1 260 34.1 176 34.1 thin fill=green
text 218 23.2 "Drives(Raju, t)" center bold size=6.6
poly 272 17.1 352 17.1 352 34.1 272 34.1 thin fill=green
text 312 23.2 "Loaded(T1, y)" center bold size=6.6
poly 372 17.1 448 17.1 448 34.1 372 34.1 thin fill=green
text 410 23.2 "Explosive(C1)" center bold size=6.6
text 38 7 "{t/T1}" center bold size=6.8
text 120 7 "{ }" center bold size=6.8
text 218 7 "{t/T1}" center bold size=6.8
text 312 7 "{y/C1}" center bold size=6.8
text 410 7 "{ }" center bold size=6.8
:::

Backward chaining is a **depth-first search**, so its space requirement is linear in the size of the proof. But it suffers from **repeated states** and **incompleteness** (infinite loops).

## 4.7.1 Logic programming: Prolog

**Algorithm = Logic + Control** (Kowalski). A Prolog program is a set of definite clauses. **Uppercase** letters are used for variables and lowercase for constants. The head comes first, and commas separate the literals of the body.

```
offender(X)   :- driver(X), carries(X, Y), hazardous(Y).
carries(X, Y) :- drives(X, T), loaded(T, Y).
hazardous(Y)  :- explosive(Y).
driver(X)     :- truck(T), drives(X, T).
drives(raju, t1).   truck(t1).   loaded(t1, c1).   explosive(c1).

?- offender(raju).          % query, the answer is: true

append([], Y, Y).
append([A|X], Y, [A|Z]) :- append(X, Y, Z).
?- append([1], [2, 3], L).  % the answer is: L = [1, 2, 3]
```

- The clauses are tried in the order in which they are written, by **depth-first backward chaining**.
- Prolog uses **database semantics**, and **negation as failure**: not P is considered proved if the system fails to prove P.
- Arithmetic is built in: X is 4+3.
- The **occur check** is omitted, so some inferences can be unsound.
- A wrong order of clauses leads to an infinite loop. With path(X, Z) :- path(X, Y), link(Y, Z) as the first clause, Prolog never stops.

| Point | Forward chaining | Backward chaining |
|---|---|---|
| Starts from | Known facts | The goal |
| Search | Breadth-first, bottom-up | Depth-first, top-down |
| Result | All the facts that can be derived | Only answers to the query |
| Memory | Large (all facts stored) | Small (linear in the proof) |
| Problem | Irrelevant facts | Infinite loops, repeated subgoals |
| Example | Production systems, deductive databases | Prolog, diagnosis |

# 4.8 Resolution

Resolution is a **complete** inference procedure for the whole of first-order logic, not only for definite clauses.

## 4.8.1 Conjunctive normal form for first-order logic

Every sentence of first-order logic can be converted into an **inferentially equivalent CNF** sentence. Steps:

1. **Eliminate implications:** α ⇒ β becomes ¬α ∨ β.
2. **Move ¬ inwards:** ¬∀x p becomes ∃x ¬p, and ¬∃x p becomes ∀x ¬p.
3. **Standardize variables:** each quantifier gets its own variable name.
4. **Skolemize:** remove the existential quantifiers. Replace the variable with a **Skolem function** of all the universally quantified variables in whose scope it appears (or with a Skolem constant if there are none).
5. **Drop the universal quantifiers.**
6. **Distribute ∨ over ∧.**

:::fig Six steps to conjunctive normal form
type: draw
size: 460 89
poly 28 55 132 55 132 83 28 83 thin fill=blue
text 80 70.7 "1. remove" center bold size=7.2
text 80 62.1 "implications" center bold size=7.2
poly 178 55 282 55 282 83 178 83 thin fill=blue
text 230 70.7 "2. move NOT" center bold size=7.2
text 230 62.1 "inwards" center bold size=7.2
arrow 133 69 177 69 navy
poly 328 55 432 55 432 83 328 83 thin fill=blue
text 380 70.7 "3. standardize" center bold size=7.2
text 380 62.1 "variables" center bold size=7.2
arrow 283 69 327 69 navy
poly 28 7 132 7 132 35 28 35 thin fill=pink
text 80 18.4 "4. Skolemize" center bold size=7.2
poly 178 7 282 7 282 35 178 35 thin fill=cream
text 230 22.7 "5. drop the" center bold size=7.2
text 230 14.1 "universal" center bold size=7.2
arrow 133 21 177 21 navy
poly 328 7 432 7 432 35 328 35 thin fill=green
text 380 22.7 "6. distribute" center bold size=7.2
text 380 14.1 "OR over AND" center bold size=7.2
arrow 283 21 327 21 navy
pline 380 54.5 380 45 80 45 navy
arrow 80 45 80 35.5 navy
:::

:::note Example 11 (conversion to CNF)
Convert: *every student who solves all problems is praised by someone.*
∀x [∀y Problem(y) ⇒ Solves(x, y)] ⇒ [∃y Praises(y, x)]
**Step 1:** ∀x ¬[∀y ¬Problem(y) ∨ Solves(x, y)] ∨ [∃y Praises(y, x)]
**Step 2:** ∀x [∃y Problem(y) ∧ ¬Solves(x, y)] ∨ [∃y Praises(y, x)]
**Step 3:** ∀x [∃y Problem(y) ∧ ¬Solves(x, y)] ∨ [∃z Praises(z, x)]
**Step 4:** ∀x [Problem(F(x)) ∧ ¬Solves(x, F(x))] ∨ Praises(G(x), x)
**Step 5:** [Problem(F(x)) ∧ ¬Solves(x, F(x))] ∨ Praises(G(x), x)
**Step 6:** **[Problem(F(x)) ∨ Praises(G(x), x)] ∧ [¬Solves(x, F(x)) ∨ Praises(G(x), x)]**
F(x) is the problem that x cannot solve, and G(x) is the person who praises x. Both may be different for each x, so a Skolem constant would be wrong. (The variable x stands for a student here.)
:::

## 4.8.2 The resolution inference rule

Two clauses, which share no variables, can be resolved if they contain complementary literals. First-order literals are complementary if one **unifies** with the negation of the other:

**From l1 ∨ ... ∨ lk and m1 ∨ ... ∨ mn, where UNIFY(li, ¬mj) = θ, infer SUBST(θ, all the literals except li and mj)**

:::note Example 12 (one resolution step)
Resolve [Walks(x) ∨ Owns(x, BikeOf(x))] with [¬Owns(u, v) ∨ Rides(u, v)].
Unify Owns(x, BikeOf(x)) with Owns(u, v): θ = {u/x, v/BikeOf(x)}. **Resolvent: Walks(x) ∨ Rides(x, BikeOf(x))**.
:::

This is **binary resolution**, because it resolves exactly two literals. Together with **factoring** (two unifiable literals are reduced to one) it is complete.

**Proof method:** to prove KB ⊨ α, convert KB ∧ ¬α into CNF and derive the **empty clause**.

:::note Example 13 (resolution proof for the story of Raju)
Prove Offender(Raju).
| No. | Clause | From |
|---|---|---|
| 1 | ¬Driver(x) ∨ ¬Carries(x, y) ∨ ¬Hazardous(y) ∨ Offender(x) | KB |
| 2 | ¬Drives(x, t) ∨ ¬Loaded(t, y) ∨ Carries(x, y) | KB |
| 3 | ¬Explosive(y) ∨ Hazardous(y) | KB |
| 4 | ¬Truck(t) ∨ ¬Drives(x, t) ∨ Driver(x) | KB |
| 5 to 8 | Drives(Raju, T1); Truck(T1); Loaded(T1, C1); Explosive(C1) | KB |
| 9 | ¬Offender(Raju) | Negated goal |
| 10 | ¬Driver(Raju) ∨ ¬Carries(Raju, y) ∨ ¬Hazardous(y) | 1, 9 |
| 11 | ¬Truck(t) ∨ ¬Drives(Raju, t) ∨ ¬Carries(Raju, y) ∨ ¬Hazardous(y) | 10, 4 |
| 12 | ¬Drives(Raju, T1) ∨ ¬Carries(Raju, y) ∨ ¬Hazardous(y) | 11, 6 |
| 13 | ¬Carries(Raju, y) ∨ ¬Hazardous(y) | 12, 5 |
| 14 | ¬Drives(Raju, t) ∨ ¬Loaded(t, y) ∨ ¬Hazardous(y) | 13, 2 |
| 15 | ¬Loaded(T1, y) ∨ ¬Hazardous(y) | 14, 5 |
| 16 | ¬Hazardous(C1) | 15, 7 |
| 17 | ¬Explosive(C1) | 16, 3 |
| 18 | **empty clause** | 17, 8 |
The contradiction proves Offender(Raju). For definite clauses the proof has a single "spine", like backward chaining.
:::

:::note Example 14 (resolution with a clause that is not Horn)
Asha or Ravi broke the window. Whoever broke the window was in the playground. Asha was not in the playground. Prove that Ravi broke the window.
Clauses: (1) Broke(Asha) ∨ Broke(Ravi) (2) ¬Broke(x) ∨ InGround(x) (3) ¬InGround(Asha) and the negated goal (4) ¬Broke(Ravi).
(1) and (4): Broke(Asha). With (2), {x/Asha}: InGround(Asha). With (3): **empty clause**. Proved.
Forward or backward chaining cannot do this proof, because clause (1) has two positive literals.
:::

:::fig Resolution tree of Example 14
type: draw
size: 460 145
line 80 121.5 130 100.5 navy
line 190 121.5 160 100.5 navy
line 145 82.5 190 62.5 navy
line 310 121.5 220 62.5 navy
line 205 44.5 250 24.5 navy
line 410 121.5 290 24.5 navy
poly 19 122 141 122 141 139 19 139 thin fill=white
text 80 128.1 "Broke(Asha) or Broke(Ravi)" center bold size=6.8
poly 155 122 237 122 237 139 155 139 thin fill=pink
text 196 128.1 "not Broke(Ravi)" center bold size=6.8
poly 243 122 369 122 369 139 243 139 thin fill=white
text 306 128.1 "not Broke(x) or InGround(x)" center bold size=6.8
poly 376 122 464 122 464 139 376 139 thin fill=white
text 420 128.1 "not InGround(Asha)" center bold size=6.8
poly 110 83 180 83 180 100 110 100 thin fill=blue
text 145 89.1 "Broke(Asha)" center bold size=6.8
poly 165 45 245 45 245 62 165 62 thin fill=blue
text 205 51.1 "InGround(Asha)" center bold size=6.8
poly 232 7 308 7 308 24 232 24 thin fill=green
text 270 13.1 "empty clause" center bold size=6.8
:::

**Python program: resolution proof.** KB: *x likes z if x has a friend y who likes z; Asha is a friend of Ravi (Friend(Asha, Ravi)); Ravi likes chess.* Prove that Asha likes chess.

```
def is_var(x): return isinstance(x, str) and x[0].islower()

def unify(a, b, s):                            # atoms are tuples without functions
    if len(a) != len(b) or a[0] != b[0]: return None
    for x, y in zip(a[1:], b[1:]):
        while x in s: x = s[x]
        while y in s: y = s[y]
        if x == y: continue
        if is_var(x): s = {**s, x: y}
        elif is_var(y): s = {**s, y: x}
        else: return None
    return s

def apply(s, lit):
    def val(t):
        while t in s: t = s[t]
        return t
    return (lit[0], (lit[1][0],) + tuple(val(t) for t in lit[1][1:]))

def show(c):
    return " or ".join(("" if sign else "not ") + a[0] + "(" + ", ".join(a[1:]) + ")"
                       for sign, a in c) or "EMPTY CLAUSE"

def resolve(c, goal):                          # resolve on the first literal of the goal
    sign, atom = goal[0]
    c = [(sg, (a[0],) + tuple(t + "'" if is_var(t) else t for t in a[1:])) for sg, a in c]
    for i, (sg, a) in enumerate(c):
        if sg != sign:
            s = unify(a, atom, {})
            if s is not None:
                return [apply(s, l) for l in c[:i] + c[i+1:] + goal[1:]]
    return None

def prove(goal, clauses, depth=0):
    print("  " * depth + show(goal))
    if not goal: return True
    if depth > 8: return False
    for c in clauses:
        r = resolve(c, goal)
        if r is not None and prove(r, clauses, depth + 1): return True
    return False

KB = [[(True, ("Likes", "x", "z")), (False, ("Friend", "x", "y")), (False, ("Likes", "y", "z"))],
      [(True, ("Friend", "Asha", "Ravi"))], [(True, ("Likes", "Ravi", "Chess"))]]
KB = KB[1:] + KB[:1]                           # facts first
print("Proved:", prove([(False, ("Likes", "Asha", "Chess"))], KB))
```

**Output:**

```
not Likes(Asha, Chess)
  not Friend(Asha, y') or not Likes(y', Chess)
    not Likes(Ravi, Chess)
      EMPTY CLAUSE
Proved: True
```

## 4.8.3 Completeness, equality and strategies

- **Refutation completeness:** if a set of sentences is unsatisfiable, resolution will always be able to derive a contradiction. It cannot generate all the logical consequences of a set of sentences.
- **Equality** needs extra rules: axioms of equality (reflexive, symmetric, transitive, substitution), **demodulation** (replace a term x by y if x = y is known) or **paramodulation**.

**Resolution strategies** help to find proofs efficiently:

- **Unit preference:** prefer to resolve with a single literal (**unit clause**), because the result is shorter.
- **Set of support:** every resolution step involves at least one clause from a special set, usually the **negated query**.
- **Input resolution:** every step combines one of the input sentences (KB or query) with some other sentence. **Linear resolution** is a generalization and is complete.
- **Subsumption:** eliminate all sentences that are subsumed by (more specific than) an existing sentence. If P(x) is in the KB, there is no need to add P(A).

**Practical uses:** theorem provers for mathematics, verification and synthesis of hardware and software.

# 4.9 Practice (with answers)

:::panel
1. **What are the three kinds of symbols in FOL?** Constant, predicate and function symbols.
2. **Which connective goes with ∀, and which with ∃?** ⇒ with ∀; ∧ with ∃.
3. **Write in FOL: "Every teacher teaches some subject."** ∀x Teacher(x) ⇒ ∃y Subject(y) ∧ Teaches(x, y).
4. **Write ¬∀x P(x) with ∃.** ∃x ¬P(x).
5. **Unify P(x, B) and P(A, y).** {x/A, y/B}.
6. **Unify Q(x, x) and Q(A, B).** Fail: x cannot be both A and B.
7. **What is a Skolem constant?** A new constant that replaces an existentially quantified variable.
8. **Skolemize ∀x ∃y Loves(x, y).** Loves(x, F(x)).
9. **What is a Datalog KB?** First-order definite clauses without function symbols.
10. **What does the empty clause show?** A contradiction, so the negated goal is false and the goal is proved.
:::

# Quick Revision

:::panel
- FOL: objects, relations, functions; more expressive than propositional logic.
- Term: constant, variable or function. Atomic sentence: predicate with terms.
- ∀ with ⇒, ∃ with ∧; the order of different quantifiers matters.
- TELL, ASK, ASKVARS; axioms, definitions, theorems.
- UI: any ground term, many times. EI: a new constant, once.
- GMP: one step with a substitution θ. Unification finds θ; use the MGU, standardize apart, occur check.
- Forward chaining: facts to goal, sound and complete for definite clauses.
- Backward chaining: goal to facts, depth-first; Prolog.
- CNF steps: implications, ¬ inwards, standardize, Skolemize, drop ∀, distribute.
- Resolution: refutation-complete; strategies: unit preference, set of support, input, subsumption.
:::

# 4.10 Important Exam Questions

:::panel
1. Compare propositional logic and first-order logic.
2. Explain the syntax and semantics of first-order logic with examples.
3. Explain the universal and existential quantifiers, nested quantifiers and their connections.
4. Translate given English sentences into first-order logic.
5. Explain the kinship domain with its axioms.
6. Write the Wumpus world rules in first-order logic.
7. Explain Universal Instantiation, Existential Instantiation and propositionalization.
8. State Generalized Modus Ponens. Explain unification with its algorithm and examples.
9. Explain forward chaining in first-order logic with an algorithm and an example.
10. Explain backward chaining with an algorithm and a proof tree.
11. Explain the steps to convert a first-order sentence into CNF with an example.
12. Explain resolution in first-order logic. Prove a given statement by resolution.
:::

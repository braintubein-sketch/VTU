---
code: BCS515B
subject: Artificial Intelligence
scheme: VTU 2022 Scheme
module: 5
title: Inference and Classical Planning
syllabus: Inference in First Order Logic: Backward Chaining, Resolution. Classical Planning: Definition of Classical Planning, Algorithms for Planning as State-Space Search, Planning Graphs. (Text book: Russell and Norvig, Artificial Intelligence, 3rd edition)
---

# 5.1 Backward Chaining

The examples of this module use the story of Module 4 again.

:::note Example 1 (the knowledge base used in this module)
*The law says that a driver who carries hazardous goods in the city is an offender. Raju drives the truck T1, and it is loaded with some explosive.*
| Sentence | First-order logic |
|---|---|
| 1. A driver who carries hazardous goods is an offender | Driver(x) ∧ Carries(x, y) ∧ Hazardous(y) ⇒ Offender(x) |
| 2. Whoever drives a loaded vehicle carries the load | Drives(x, t) ∧ Loaded(t, y) ⇒ Carries(x, y) |
| 3. Explosives are hazardous | Explosive(y) ⇒ Hazardous(y) |
| 4. Whoever drives a truck is a driver | Truck(t) ∧ Drives(x, t) ⇒ Driver(x) |
| 5. Raju drives the truck T1 | Drives(Raju, T1), Truck(T1) |
| 6. T1 is loaded with some explosive: ∃y Loaded(T1, y) ∧ Explosive(y) | By Existential Instantiation: Loaded(T1, C1), Explosive(C1) |
:::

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

:::note Example 2 (backward chaining proof)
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

## 5.1.1 Logic programming: Prolog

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

# 5.2 Resolution

Resolution is a **complete** inference procedure for the whole of first-order logic, not only for definite clauses.

## 5.2.1 Conjunctive normal form for first-order logic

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

:::note Example 3 (conversion to CNF)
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

## 5.2.2 The resolution inference rule

Two clauses, which share no variables, can be resolved if they contain complementary literals. First-order literals are complementary if one **unifies** with the negation of the other:

**From l1 ∨ ... ∨ lk and m1 ∨ ... ∨ mn, where UNIFY(li, ¬mj) = θ, infer SUBST(θ, all the literals except li and mj)**

:::note Example 4 (one resolution step)
Resolve [Walks(x) ∨ Owns(x, BikeOf(x))] with [¬Owns(u, v) ∨ Rides(u, v)].
Unify Owns(x, BikeOf(x)) with Owns(u, v): θ = {u/x, v/BikeOf(x)}. **Resolvent: Walks(x) ∨ Rides(x, BikeOf(x))**.
:::

This is **binary resolution**, because it resolves exactly two literals. Together with **factoring** (two unifiable literals are reduced to one) it is complete.

**Proof method:** to prove KB ⊨ α, convert KB ∧ ¬α into CNF and derive the **empty clause**.

:::note Example 5 (resolution proof for the story of Raju)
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

:::note Example 6 (resolution with a clause that is not Horn)
Asha or Ravi broke the window. Whoever broke the window was in the playground. Asha was not in the playground. Prove that Ravi broke the window.
Clauses: (1) Broke(Asha) ∨ Broke(Ravi) (2) ¬Broke(x) ∨ InGround(x) (3) ¬InGround(Asha) and the negated goal (4) ¬Broke(Ravi).
(1) and (4): Broke(Asha). With (2), {x/Asha}: InGround(Asha). With (3): **empty clause**. Proved.
Forward or backward chaining cannot do this proof, because clause (1) has two positive literals.
:::

:::fig Resolution tree of Example 6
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

## 5.2.3 Completeness, equality and strategies

- **Refutation completeness:** if a set of sentences is unsatisfiable, resolution will always be able to derive a contradiction. It cannot generate all the logical consequences of a set of sentences.
- **Equality** needs extra rules: axioms of equality (reflexive, symmetric, transitive, substitution), **demodulation** (replace a term x by y if x = y is known) or **paramodulation**.

**Resolution strategies** help to find proofs efficiently:

- **Unit preference:** prefer to resolve with a single literal (**unit clause**), because the result is shorter.
- **Set of support:** every resolution step involves at least one clause from a special set, usually the **negated query**.
- **Input resolution:** every step combines one of the input sentences (KB or query) with some other sentence. **Linear resolution** is a generalization and is complete.
- **Subsumption:** eliminate all sentences that are subsumed by (more specific than) an existing sentence. If P(x) is in the KB, there is no need to add P(A).

**Practical uses:** theorem provers for mathematics, verification and synthesis of hardware and software.

# 5.3 Definition of Classical Planning

**Planning** means finding a sequence of actions that achieves a goal. A problem-solving agent can also do this, but it uses **atomic** states and needs a good heuristic for each domain. A planning system uses a **factored representation**: a state is a set of variables (facts), and the actions are described by a general scheme. So one planner can solve very many different problems.

**Classical planning** makes these assumptions about the environment:

- **fully observable:** the agent knows the complete state,
- **deterministic:** every action has exactly one result,
- **static:** nothing changes except by the actions of the agent,
- **discrete**, with a finite number of states and actions,
- **single agent**, and the time and cost of actions are not considered.

## 5.3.1 PDDL: Planning Domain Definition Language

PDDL describes the four things that are needed to define a search problem: the **initial state**, the **actions** that are available in a state, the **result** of an action and the **goal test**.

**State.** A state is a conjunction of **fluents**. They are **ground, functionless atoms**, for example At(P1, BLR) ∧ Plane(P1). PDDL uses **database semantics**:

- **Closed-world assumption:** a fluent that is not mentioned is false.
- **Unique names assumption:** P1 and P2 are different objects.
- Not allowed in a state: At(x, y) (not ground), ¬Poor (a negation) and At(Father(Ravi), BLR) (uses a function).

**Action schema.** A set of ground actions is described by one schema. It has the name of the action, a list of variables, a **precondition** and an **effect**:

```
Action(Fly(p, from, to),
    PRECOND: At(p, from) ∧ Plane(p) ∧ Airport(from) ∧ Airport(to)
    EFFECT:  ¬At(p, from) ∧ At(p, to))
```

- An action a is **applicable** in the state s if s entails its precondition: every positive literal is in s, and no negated literal is in s.
- The **delete list DEL(a)** has the fluents that are negative literals in the effect. The **add list ADD(a)** has the positive literals.
- **RESULT(s, a) = (s − DEL(a)) ∪ ADD(a)**

:::fig An action changes only the fluents in its delete list and add list
type: draw
size: 460 67
poly 11 7 149 7 149 61 11 61 thin fill=white
text 80 47.4 "state s" center bold size=7.4
text 80 34.4 "At(P1, BLR), In(C1, P1)" center size=6.8
text 80 22.4 "Plane(P1), Cargo(C1)" center size=6.8
poly 306 7 450 7 450 61 306 61 thin fill=white
text 378 47.4 "RESULT(s, a)" center bold size=7.4
text 378 34.4 "At(P1, DEL), In(C1, P1)" center size=6.8
text 378 22.4 "Plane(P1), Cargo(C1)" center size=6.8
poly 172 22 284 22 284 46 172 46 thin fill=cream
text 228 31.4 "Fly(P1, BLR, DEL)" center bold size=7.2
arrow 149.5 34 171.5 34 navy
arrow 284.5 34 305.5 34 navy
text 228 51.4 "delete At(P1, BLR)" center italic size=6.8
text 228 7.4 "add At(P1, DEL)" center italic size=6.8
:::

- Time is not written in the schema: the precondition refers to time t, and the effect to time t + 1.
- A **goal** is a conjunction of literals, and it may contain variables, for example At(p, DEL) ∧ Plane(p): some plane is at DEL. The variables are treated as existentially quantified.
- A **solution (plan)** is a sequence of actions that starts in the initial state and ends in a state s that entails the goal.

:::note Example 7 (applicable actions and the result)
s = At(P1, BLR) ∧ At(C1, BLR) ∧ Plane(P1) ∧ Cargo(C1) ∧ Airport(BLR) ∧ Airport(DEL). Find the result of Fly(P1, BLR, DEL). Is Load(C1, P1, BLR) applicable afterwards?
**Precondition of Fly:** At(P1, BLR), Plane(P1), Airport(BLR) and Airport(DEL) are all in s, so it is applicable.
DEL = {At(P1, BLR)}, ADD = {At(P1, DEL)}. **Result:** At(P1, DEL) ∧ At(C1, BLR) and the unchanged type facts.
**Load(C1, P1, BLR)** needs At(P1, BLR), which is now false. So it is **not applicable**: the plane left without the cargo.
:::

:::note Example 8 (number of ground actions)
How many ground actions does the schema Fly(p, from, to) give with 3 planes and 4 airports?
All the substitutions: 3 × 4 × 4 = **48**. Without the useless flights from an airport to the same airport: 3 × 4 × 3 = **36**.
:::

## 5.3.2 Example: air cargo transport

Cargo is loaded into planes, flown from place to place and unloaded. In(c, p) means that the cargo c is inside the plane p. At(x, a) means that the object x is at the airport a. **Cargo that is in a plane is not "At" anywhere** until it is unloaded.

:::fig Air cargo problem: exchange the two pieces of cargo
type: draw
size: 460 105.4
poly 30 7 170 7 170 23 30 23 thin fill=grey
text 100 9.8 "airport BLR" center bold size=7
poly 290 7 430 7 430 23 290 23 thin fill=grey
text 360 9.8 "airport DEL" center bold size=7
poly 105 43 104.8 44 104.1 44.9 102.9 45.9 101.4 46.8 99.4 47.6 97.1 48.3 94.4 49 91.5 49.5 88.3 49.9 85 50.2 81.5 50.4 78 50.5 74.5 50.4 71 50.2 67.7 49.9 64.5 49.5 61.6 49 58.9 48.3 56.6 47.6 54.6 46.8 53.1 45.9 51.9 44.9 51.2 44 51 43 51.2 42 51.9 41.1 53.1 40.1 54.6 39.2 56.6 38.4 58.9 37.7 61.6 37 64.5 36.5 67.7 36.1 71 35.8 74.5 35.6 78 35.5 81.5 35.6 85 35.8 88.3 36.1 91.5 36.5 94.4 37 97.1 37.7 99.4 38.4 101.4 39.2 102.9 40.1 104.1 41.1 104.8 42 thin fill=blue
text 78 40.5 "P1" center bold size=7
poly 53 46 44 57 50 57 61 48 thin fill=blue
poly 130 23 150 23 150 41 130 41 thin fill=pink
text 140 29.5 "C1" center bold size=7
poly 365 43 364.8 44 364.1 44.9 362.9 45.9 361.4 46.8 359.4 47.6 357.1 48.3 354.4 49 351.5 49.5 348.3 49.9 345 50.2 341.5 50.4 338 50.5 334.5 50.4 331 50.2 327.7 49.9 324.5 49.5 321.6 49 318.9 48.3 316.6 47.6 314.6 46.8 313.1 45.9 311.9 44.9 311.2 44 311 43 311.2 42 311.9 41.1 313.1 40.1 314.6 39.2 316.6 38.4 318.9 37.7 321.6 37 324.5 36.5 327.7 36.1 331 35.8 334.5 35.6 338 35.5 341.5 35.6 345 35.8 348.3 36.1 351.5 36.5 354.4 37 357.1 37.7 359.4 38.4 361.4 39.2 362.9 40.1 364.1 41.1 364.8 42 thin fill=green
text 338 40.5 "P2" center bold size=7
poly 313 46 304 57 310 57 321 48 thin fill=green
poly 390 23 410 23 410 41 390 41 thin fill=cream
text 400 29.5 "C2" center bold size=7
pline 110.0 65 150.0 85 230.0 91 310.0 85 346.0 65 navy
arrow 340 68.5 350 62.5 navy
text 230 93.4 "C1 must go to DEL" center italic size=7
pline 330.0 57 290.0 69 230.0 73 170.0 69 134.0 57 red
arrow 140 59.5 130 55 red
text 230 58.4 "C2 must go to BLR" center italic size=7
:::

```
Init(At(C1, BLR) ∧ At(C2, DEL) ∧ At(P1, BLR) ∧ At(P2, DEL)
     ∧ Cargo(C1) ∧ Cargo(C2) ∧ Plane(P1) ∧ Plane(P2)
     ∧ Airport(BLR) ∧ Airport(DEL))
Goal(At(C1, DEL) ∧ At(C2, BLR))
Action(Load(c, p, a),
    PRECOND: At(c, a) ∧ At(p, a) ∧ Cargo(c) ∧ Plane(p) ∧ Airport(a)
    EFFECT:  ¬At(c, a) ∧ In(c, p))
Action(Unload(c, p, a),
    PRECOND: In(c, p) ∧ At(p, a) ∧ Cargo(c) ∧ Plane(p) ∧ Airport(a)
    EFFECT:  At(c, a) ∧ ¬In(c, p))
Action(Fly(p, from, to),
    PRECOND: At(p, from) ∧ Plane(p) ∧ Airport(from) ∧ Airport(to)
    EFFECT:  ¬At(p, from) ∧ At(p, to))
```

**Plan:** [Load(C1, P1, BLR), Fly(P1, BLR, DEL), Unload(C1, P1, DEL), Load(C2, P2, DEL), Fly(P2, DEL, BLR), Unload(C2, P2, BLR)].

## 5.3.3 Example: the spare tyre problem

A car has a flat tyre on the axle and a good spare tyre in the trunk (boot). The goal is to have the good spare tyre on the axle. Four actions are possible. If the car is left overnight in a bad area, all the tyres disappear.

```
Init(Tyre(Flat) ∧ Tyre(Spare) ∧ At(Flat, Axle) ∧ At(Spare, Trunk))
Goal(At(Spare, Axle))
Action(Remove(obj, loc),
    PRECOND: At(obj, loc)
    EFFECT:  ¬At(obj, loc) ∧ At(obj, Ground))
Action(PutOn(t, Axle),
    PRECOND: Tyre(t) ∧ At(t, Ground) ∧ ¬At(Flat, Axle)
    EFFECT:  ¬At(t, Ground) ∧ At(t, Axle))
Action(LeaveOvernight,
    PRECOND:
    EFFECT:  ¬At(Spare, Ground) ∧ ¬At(Spare, Axle) ∧ ¬At(Spare, Trunk)
             ∧ ¬At(Flat, Ground) ∧ ¬At(Flat, Axle) ∧ ¬At(Flat, Trunk))
```

The four actions are: remove the spare from the trunk, remove the flat tyre from the axle, put the spare on the axle, and leave the car overnight. **Plan:** [Remove(Flat, Axle), Remove(Spare, Trunk), PutOn(Spare, Axle)].

## 5.3.4 Example: the blocks world

Cube-shaped blocks stand on a table. A block can be stacked on another block, but only **one block fits directly on another**. A robot arm picks up one block at a time, so it cannot move a block that has another block on it. On(b, x) means that the block b is on x (a block or the table). Clear(x) means that there is space on x for a block.

```
Init(On(A, Table) ∧ On(B, Table) ∧ On(C, A)
     ∧ Block(A) ∧ Block(B) ∧ Block(C) ∧ Clear(B) ∧ Clear(C))
Goal(On(A, B) ∧ On(B, C))
Action(Move(b, x, y),
    PRECOND: On(b, x) ∧ Clear(b) ∧ Clear(y) ∧ Block(b) ∧ Block(y)
             ∧ (b ≠ x) ∧ (b ≠ y) ∧ (x ≠ y)
    EFFECT:  On(b, y) ∧ Clear(x) ∧ ¬On(b, x) ∧ ¬Clear(y))
Action(MoveToTable(b, x),
    PRECOND: On(b, x) ∧ Clear(b) ∧ Block(b) ∧ (b ≠ x)
    EFFECT:  On(b, Table) ∧ Clear(x) ∧ ¬On(b, x))
```

The second schema is needed because the table is always clear: Move(b, x, Table) would wrongly delete Clear(Table).

:::fig Plan for the blocks world problem with three actions
type: draw
size: 460 89.6
line 14 23.6 80 23.6 thick
poly 20 23.6 40 23.6 40 43.6 20 43.6 thin fill=blue
text 30 30.7 "A" center bold size=8
poly 20 43.6 40 43.6 40 63.6 20 63.6 thin fill=pink
text 30 50.7 "C" center bold size=8
poly 54 23.6 74 23.6 74 43.6 54 43.6 thin fill=green
text 64 30.7 "B" center bold size=8
line 134 23.6 218 23.6 thick
poly 140 23.6 160 23.6 160 43.6 140 43.6 thin fill=blue
text 150 30.7 "A" center bold size=8
poly 166 23.6 186 23.6 186 43.6 166 43.6 thin fill=pink
text 176 30.7 "C" center bold size=8
poly 192 23.6 212 23.6 212 43.6 192 43.6 thin fill=green
text 202 30.7 "B" center bold size=8
line 268 23.6 330 23.6 thick
poly 274 23.6 294 23.6 294 43.6 274 43.6 thin fill=blue
text 284 30.7 "A" center bold size=8
poly 304 23.6 324 23.6 324 43.6 304 43.6 thin fill=pink
text 314 30.7 "C" center bold size=8
poly 304 43.6 324 43.6 324 63.6 304 63.6 thin fill=green
text 314 50.7 "B" center bold size=8
line 404 23.6 436 23.6 thick
poly 410 23.6 430 23.6 430 43.6 410 43.6 thin fill=pink
text 420 30.7 "C" center bold size=8
poly 410 43.6 430 43.6 430 63.6 410 63.6 thin fill=green
text 420 50.7 "B" center bold size=8
poly 410 63.6 430 63.6 430 83.6 410 83.6 thin fill=blue
text 420 70.7 "A" center bold size=8
text 47 7 "start state" center bold size=7
text 176 7 "state 1" center bold size=7
text 299 7 "state 2" center bold size=7
text 420 7 "goal state" center bold size=7
arrow 86 43.6 130 43.6 navy
arrow 224 43.6 262 43.6 navy
arrow 336 43.6 398 43.6 navy
text 108 59 "MoveToTable" center italic size=6.4
text 108 50 "(C, A)" center italic size=6.4
text 243 59 "Move(B," center italic size=6.4
text 243 50 "Table, C)" center italic size=6.4
text 367 59 "Move(A," center italic size=6.4
text 367 50 "Table, B)" center italic size=6.4
:::

**Plan:** [MoveToTable(C, A), Move(B, Table, C), Move(A, Table, B)]. The two subgoals cannot be reached one after the other without care: if we first put B on C, then A is still covered; if we first put A on B, then B is no longer clear. This is known as the **Sussman anomaly**.

## 5.3.5 Complexity of classical planning

| Question | Meaning | Complexity |
|---|---|---|
| **PlanSAT** | Is there any plan that solves the problem? | PSPACE |
| **Bounded PlanSAT** | Is there a solution of length k or less? | PSPACE |

- Both are **decidable** if there are no function symbols, because then the number of states is finite.
- PSPACE problems are at least as hard as NP problems. Even if negative effects are not allowed, both are still NP-hard. If negative preconditions are also not allowed, PlanSAT is in the class **P**.
- In many practical domains (blocks world, air cargo) finding **some** plan is easy, and finding the **shortest** plan is hard. So good heuristics are needed.

# 5.4 Algorithms for Planning as State-Space Search

The description of a planning problem defines a search problem. Because the actions are declarative, we can search in **both directions**.

:::fig Two ways to search for a plan: forward from the initial state, backward from the goal
type: draw
size: 460 158.4
poly 7 109 105 109 105 129 7 129 thin fill=blue
text 56 116.6 "At(P1, A), At(P2, A)" center bold size=6.6
poly 176 127 280 127 280 147 176 147 thin fill=white
text 228 134.6 "At(P1, B), At(P2, A)" center bold size=6.6
poly 176 91 280 91 280 111 176 111 thin fill=white
text 228 98.6 "At(P1, A), At(P2, B)" center bold size=6.6
arrow 105.5 123 175.5 135 navy
arrow 105.5 115 175.5 103 navy
text 130 136.4 "Fly(P1, A, B)" center italic size=6.4
text 130 90.4 "Fly(P2, A, B)" center italic size=6.4
arrow 280.5 137 318 143 navy
arrow 280.5 137 318 131 navy
arrow 280.5 101 318 107 navy
arrow 280.5 101 318 95 navy
text 326 114.4 "... until the goal is satisfied" left size=7
text 8 146.4 "(a) forward search" left bold size=7.4
text 8 64.4 "(b) backward search" left bold size=7.4
poly 348 25 452 25 452 45 348 45 thin fill=green
text 400 32.6 "At(P1, B), At(P2, B)" center bold size=6.6
poly 176 43 280 43 280 63 176 63 thin fill=white
text 228 50.6 "At(P1, A), At(P2, B)" center bold size=6.6
poly 176 7 280 7 280 27 176 27 thin fill=white
text 228 14.6 "At(P1, B), At(P2, A)" center bold size=6.6
arrow 347.5 39 280.5 51 red
arrow 347.5 31 280.5 19 red
text 322 53.4 "Fly(P1, A, B)" center italic size=6.4
text 322 7.4 "Fly(P2, A, B)" center italic size=6.4
arrow 175.5 53 138 59 red
arrow 175.5 53 138 47 red
arrow 175.5 17 138 23 red
arrow 175.5 17 138 11 red
text 130 29.9 "... until the initial state is reached" right size=7
:::

## 5.4.1 Forward (progression) state-space search

Start in the initial state, apply all the applicable actions, and stop in a state that satisfies the goal. Any search algorithm can be used: breadth-first search, A\* and so on.

Two problems make forward search slow without a heuristic:

1. **Irrelevant actions are explored.** To buy one book with a given ISBN number of 10 digits, a schema Buy(isbn) gives 10^{10} ground actions, and forward search may try all of them.
2. **The state space is very large,** even for small problems.

:::note Example 9 (branching factor of an air cargo problem)
There are 5 airports. Each airport has 2 planes and 6 pieces of cargo. The goal is to move all the cargo of airport A to airport B. Find the length of a simple plan and the size of the search.
**Simple plan:** load the 6 pieces into one plane at A (6 steps), fly to B (1 step), unload (6 steps). Length = **13**.
**Actions:** there are 10 planes and 30 pieces of cargo. Each plane can fly to 4 other airports: 10 × 4 = 40 flights. Each piece of cargo can be loaded into a plane at its airport or unloaded from its plane. The smallest number of actions is 40 (all the cargo is on the ground at airports without planes). The largest is 40 + 30 × 10 = **340** (all the cargo and all the planes at the same airport).
Even with only 100 actions on average, the tree up to depth 13 has about 100^{13} = **10^{26}** nodes. So an accurate heuristic is necessary.
:::

**Python program: forward planner for the blocks world**

```
from collections import deque
from itertools import permutations

def actions():                        # ground actions of the blocks world
    B = "ABC"
    for b, x in permutations(B, 2):
        yield (f"MoveToTable({b},{x})", {f"On({b},{x})", f"Clear({b})"},
               {f"On({b},Table)", f"Clear({x})"}, {f"On({b},{x})"})
        yield (f"Move({b},Table,{x})", {f"On({b},Table)", f"Clear({b})", f"Clear({x})"},
               {f"On({b},{x})"}, {f"On({b},Table)", f"Clear({x})"})
    for b, x, y in permutations(B, 3):
        yield (f"Move({b},{x},{y})", {f"On({b},{x})", f"Clear({b})", f"Clear({y})"},
               {f"On({b},{y})", f"Clear({x})"}, {f"On({b},{x})", f"Clear({y})"})

ACTIONS = list(actions())             # (name, precondition, add list, delete list)

def forward_plan(init, goal):         # breadth-first progression search
    frontier, seen = deque([(frozenset(init), [])]), {frozenset(init)}
    while frontier:
        s, plan = frontier.popleft()
        if goal <= s: return plan, len(seen)
        for name, pre, add, dele in ACTIONS:
            if pre <= s:                              # applicable
                t = frozenset((s - dele) | add)       # RESULT(s, a)
                if t not in seen:
                    seen.add(t); frontier.append((t, plan + [name]))
    return None, len(seen)

init = {"On(A,Table)", "On(B,Table)", "On(C,A)", "Clear(B)", "Clear(C)"}
plan, n = forward_plan(init, {"On(A,B)", "On(B,C)"})
print("Ground actions:", len(ACTIONS))
print("Plan:", ", ".join(plan))
print("States generated:", n)
```

**Output:**

```
Ground actions: 18
Plan: MoveToTable(C,A), Move(B,Table,C), Move(A,Table,B)
States generated: 13
```

The planner finds the same plan as above. Breadth-first search gives the shortest plan.

## 5.4.2 Backward (regression) relevant-states search

Start at the goal and apply the actions **backward** until a set of literals is found that is satisfied by the initial state. It considers only actions that are **relevant** to the goal.

- The goal describes a **set of states**, not one state. For n ground fluents there are 2^{n} states but 3^{n} descriptions (each fluent is positive, negative or not mentioned).
- **Regression** of a goal g over the action a: **g' = (g − ADD(a)) ∪ PRECOND(a)**. DEL(a) does not appear, because we do not know whether those fluents were true before.
- An action is **relevant** if at least one of its effects unifies with an element of the goal, and none of its effects negates an element of the goal. It could be the **last step** of a plan.

:::note Example 10 (regression)
The goal is At(C2, BLR). Regress it over a suitable action.
The effect At(c, a) of Unload(c, p, a) unifies with the goal, {c/C2, a/BLR}. The plane is not fixed, so we keep a new variable p'.
**Action:** Unload(C2, p', BLR). **g' = In(C2, p') ∧ At(p', BLR) ∧ Cargo(C2) ∧ Plane(p') ∧ Airport(BLR)**.
One description with the variable p' stands for all the planes. If there are 1000 planes, forward search has to try 1000 actions, and backward search only one.
:::

:::note Example 11 (a relevant and an irrelevant action)
The goal is A ∧ B ∧ ¬C. Is an action with the effect A ∧ B ∧ C relevant? And one with the effect A only?
**First action:** it makes A and B true, but its effect C negates the element ¬C of the goal. It can never be the last step, so it is **not relevant**.
**Second action:** its effect A is in the goal and nothing is negated, so it is **relevant**. The new goal is B ∧ ¬C ∧ (precondition).
:::

| Point | Forward search | Backward search |
|---|---|---|
| Starts from | Initial state | Goal |
| Actions tried | All **applicable** actions | Only **relevant** actions |
| Branching factor | Large | Usually much smaller |
| A node is | One complete state | A set of states (partial description) |
| Heuristics | Easy to find | Harder to find, because of the sets |
| Use | Most modern planners | Useful with few relevant actions |

## 5.4.3 Heuristics for planning

A heuristic h(s) estimates the distance from the state s to the goal. An admissible heuristic comes from a **relaxed problem** that is easier to solve. In a planning problem the relaxation can be made automatically from the schemas. The search problem is a graph: the states are nodes and the actions are edges. We can **add edges** (more actions are possible), or we can **group nodes** (fewer states).

**(a) Ignore preconditions.** Every action is applicable in every state, so any goal fluent is reached in one step. The number of steps is almost the number of goals that are not yet satisfied. If the effects that are not goals are also dropped, we need the smallest number of actions whose effects cover the goal. This is the **set-cover problem** (NP-hard), and a greedy algorithm gives a good estimate.

It is also possible to ignore only **selected** preconditions. For the 8-puzzle:

```
Action(Slide(t, s1, s2),
    PRECOND: On(t, s1) ∧ Tile(t) ∧ Blank(s2) ∧ Adjacent(s1, s2)
    EFFECT:  On(t, s2) ∧ Blank(s1) ∧ ¬On(t, s1) ∧ ¬Blank(s2))
```

- Without Blank(s2) ∧ Adjacent(s1, s2): every tile moves in one step to its place. This gives h1, the **number of misplaced tiles**.
- Without Blank(s2) only: this gives h2, the **Manhattan distance**.

**(b) Ignore delete lists.** Remove all the negative literals from the effects (goals and preconditions have only positive literals). No action can undo the progress of another action, so the search always moves closer to the goal. A solution of the relaxed problem is found by **hill climbing** in polynomial time.

**(c) State abstraction.** Many states are joined into one by leaving out some fluents. In an air cargo problem with 10 airports, 50 planes and 200 packages, suppose that all the packages are at only 5 airports and go to the same destination. Then we can drop all the At fluents except those of one plane and one package at each of the 5 airports. The small problem is solved, and its plan is extended to the big problem.

**(d) Decomposition.** Divide the problem into parts, solve each part and combine the results. **Subgoal independence:** the cost of a conjunction is about the sum of the costs of the single subgoals.

- The sum is **optimistic** if the subplans harm each other (an action of one subplan deletes a goal of the other).
- The sum is **pessimistic** (not admissible) if the subplans share actions.
- The **maximum** of the costs is always admissible: h = max COST(P_{i}).

The planner **FF** (Fast Forward) uses the ignore-delete-lists heuristic with the help of a planning graph, and then a hill-climbing search.

:::note Example 12 (heuristics for the blocks world)
In the start state of section 5.3.4 the goal is On(A, B) ∧ On(B, C). Find the estimate of the "ignore preconditions" heuristic and compare it with the true cost.
Neither On(A, B) nor On(B, C) is true. One action can make only one of them true, so h = **2**. The real plan has **3** actions, because C must be moved first. 2 ≤ 3, so the heuristic is **admissible** here.
:::

# 5.5 Planning Graphs

The heuristics above can be inaccurate. A **planning graph** gives better estimates, and the algorithm **GRAPHPLAN** extracts a plan directly from it. A planning graph works only for **propositional** problems (without variables), so the action schemas are first replaced by all their ground actions.

- It is a directed graph, organised into **levels**: S_{0}, A_{0}, S_{1}, A_{1}, ..., S_{i}. S_{0} has one node for each fluent of the initial state.
- **A_{i}** has all the ground actions that **might** be applicable in S_{i}. **S_{i}** has all the literals that **might** be true at time i, depending on the actions chosen before.
- A **persistence action (no-op)** keeps a literal true if no action negates it.
- **Mutex** (mutual exclusion) links connect literals, or actions, that cannot occur together.
- The graph is an **approximation** of the full search tree, and it has polynomial size. With l literals and a actions, a graph of n levels has the size **O(n(a + l)^{2})**, and the same time is needed to build it. The search tree is exponential.

## 5.5.1 The cake problem

*Have the cake and eat the cake too.*

```
Init(Have(Cake))
Goal(Have(Cake) ∧ Eaten(Cake))
Action(Eat(Cake),
    PRECOND: Have(Cake)
    EFFECT:  ¬Have(Cake) ∧ Eaten(Cake))
Action(Bake(Cake),
    PRECOND: ¬Have(Cake)
    EFFECT:  Have(Cake))
```

:::fig Planning graph of the cake problem (small squares: persistence actions, red: mutex links)
type: draw
size: 460 153.9
text 44 141.9 "S_{0}" center bold size=8.4
text 138 141.9 "A_{0}" center bold size=8.4
text 232 141.9 "S_{1}" center bold size=8.4
text 326 141.9 "A_{1}" center bold size=8.4
text 420 141.9 "S_{2}" center bold size=8.4
poly 12 97 76 97 76 112 12 112 thin fill=blue
text 44 102.2 "Have(Cake)" center size=6.4
poly 12 7 76 7 76 22 12 22 thin fill=blue
text 44 12.2 "not Eaten(Cake)" center size=6.4
poly 200 97 264 97 264 112 200 112 thin fill=blue
text 232 102.2 "Have(Cake)" center size=6.4
poly 200 67 264 67 264 82 200 82 thin fill=blue
text 232 72.2 "not Have(Cake)" center size=6.4
poly 200 37 264 37 264 52 200 52 thin fill=blue
text 232 42.2 "Eaten(Cake)" center size=6.4
poly 200 7 264 7 264 22 200 22 thin fill=blue
text 232 12.2 "not Eaten(Cake)" center size=6.4
poly 388 97 452 97 452 112 388 112 thin fill=green
text 420 102.2 "Have(Cake)" center size=6.4
poly 388 67 452 67 452 82 388 82 thin fill=blue
text 420 72.2 "not Have(Cake)" center size=6.4
poly 388 37 452 37 452 52 388 52 thin fill=green
text 420 42.2 "Eaten(Cake)" center size=6.4
poly 388 7 452 7 452 22 388 22 thin fill=blue
text 420 12.2 "not Eaten(Cake)" center size=6.4
poly 134 100.5 142 100.5 142 108.5 134 108.5 thin fill=white
poly 134 10.5 142 10.5 142 18.5 134 18.5 thin fill=white
poly 115 52 161 52 161 67 115 67 thin fill=cream
text 138 57.1 "Eat(Cake)" center bold size=6.6
line 76 104.5 134 104.5 navy
line 142 104.5 200 104.5 navy
line 76 14.5 134 14.5 navy
line 142 14.5 200 14.5 navy
line 76 100.5 115 64.5 navy
line 161 64.5 200 73.5 navy
line 161 56.5 200 45.5 navy
poly 303 119 349 119 349 134 303 134 thin fill=cream
text 326 124.1 "Bake(Cake)" center bold size=6.6
poly 303 52 349 52 349 67 303 67 thin fill=cream
text 326 57.1 "Eat(Cake)" center bold size=6.6
poly 322 100.5 330 100.5 330 108.5 322 108.5 thin fill=white
line 264 104.5 322 104.5 navy
line 330 104.5 388 104.5 navy
poly 322 70.5 330 70.5 330 78.5 322 78.5 thin fill=white
line 264 74.5 322 74.5 navy
line 330 74.5 388 74.5 navy
poly 322 40.5 330 40.5 330 48.5 322 48.5 thin fill=white
line 264 44.5 322 44.5 navy
line 330 44.5 388 44.5 navy
poly 322 10.5 330 10.5 330 18.5 322 18.5 thin fill=white
line 264 14.5 322 14.5 navy
line 330 14.5 388 14.5 navy
line 264 79.5 303 122.5 navy
line 349 122.5 388 108.5 navy
line 264 100.5 303 63.5 navy
line 349 64.5 388 73.5 navy
line 349 56.5 388 45.5 navy
pline 134.0 100.5 128.0 90.5 130.0 67.5 red
pline 134.0 18.5 128.0 30.5 130.0 51.5 red
pline 264.0 103.5 271.0 97.3 271.0 81.7 264.0 75.5 red
pline 264.0 43.5 271.0 37.3 271.0 21.7 264.0 15.5 red
pline 264.0 106.5 278.0 92.4 278.0 56.6 264.0 42.5 red
pline 264.0 72.5 278.0 59.3 278.0 25.7 264.0 12.5 red
pline 452.0 103.5 457.0 97.3 457.0 81.7 452.0 75.5 red
pline 452.0 43.5 457.0 37.3 457.0 21.7 452.0 15.5 red
pline 452.0 72.5 460.0 59.3 460.0 25.7 452.0 12.5 red
:::

- **S_{0}:** Have(Cake) and ¬Eaten(Cake). Only Eat(Cake) is applicable, together with two persistence actions.
- **S_{1}:** all four literals are possible. Have(Cake) and Eaten(Cake) are both present, but they are **mutex**, so the goal cannot be reached after one step.
- **A_{1}:** Bake(Cake) is now possible, because ¬Have(Cake) is in S_{1}. The mutex links of A_{1} are not drawn in the figure.
- **S_{2}:** Have(Cake) and Eaten(Cake) are **no longer mutex**: Bake(Cake) gives Have(Cake), and the persistence action keeps Eaten(Cake). So the plan [Eat(Cake), Bake(Cake)] is possible.
- When two consecutive levels are identical, the graph has **levelled off**. Here S_{3} would be the same as S_{2}, so the graph levels off at S_{2}.

## 5.5.2 Rules for mutex links

**Two actions** of the same level are mutex if one of these three conditions holds:

1. **Inconsistent effects:** one action negates an effect of the other. Eat(Cake) and the persistence of Have(Cake) disagree on the effect Have(Cake).
2. **Interference:** an effect of one action is the negation of a precondition of the other. Eat(Cake) negates the precondition of the persistence of Have(Cake).
3. **Competing needs:** a precondition of one action is mutex with a precondition of the other. Bake(Cake) needs ¬Have(Cake), and Eat(Cake) needs Have(Cake).

:::fig Three reasons why two actions of the same level are mutex (arrows up: preconditions, arrows down: effects)
type: draw
size: 460 124
text 78 112 "inconsistent effects" center bold size=7.6
text 230 112 "interference" center bold size=7.6
text 382 112 "competing needs" center bold size=7.6
poly 9 80.6 71 80.6 71 96.6 9 96.6 thin fill=cream
text 40 86.3 "Eat(Cake)" center bold size=6.4
poly 79 80.6 157 80.6 157 96.6 79 96.6 thin fill=white
text 118 86.3 "keep Have(Cake)" center bold size=6.4
poly 4 33.1 76 33.1 76 48.1 4 48.1 thin fill=blue
text 40 38.3 "not Have(Cake)" center size=6.4
poly 82 33.1 154 33.1 154 48.1 82 48.1 thin fill=blue
text 118 38.3 "Have(Cake)" center size=6.4
arrow 40 80.1 40 48.6 navy
arrow 118 80.1 118 48.6 navy
pline 76.5 40.6 81.5 40.6 red
poly 161 80.6 223 80.6 223 96.6 161 96.6 thin fill=cream
text 192 86.3 "Eat(Cake)" center bold size=6.4
poly 231 80.6 309 80.6 309 96.6 231 96.6 thin fill=white
text 270 86.3 "keep Have(Cake)" center bold size=6.4
poly 156 33.1 228 33.1 228 48.1 156 48.1 thin fill=blue
text 192 38.3 "not Have(Cake)" center size=6.4
poly 234 33.1 306 33.1 306 48.1 234 48.1 thin fill=blue
text 270 38.3 "Have(Cake)" center size=6.4
arrow 192 80.1 192 48.6 navy
arrow 270 48.6 270 80.1 navy
pline 228.5 40.6 233.5 40.6 red
poly 313 80.6 375 80.6 375 96.6 313 96.6 thin fill=cream
text 344 86.3 "Bake(Cake)" center bold size=6.4
poly 391 80.6 453 80.6 453 96.6 391 96.6 thin fill=cream
text 422 86.3 "Eat(Cake)" center bold size=6.4
poly 308 33.1 380 33.1 380 48.1 308 48.1 thin fill=blue
text 344 38.3 "not Have(Cake)" center size=6.4
poly 386 33.1 458 33.1 458 48.1 386 48.1 thin fill=blue
text 422 38.3 "Have(Cake)" center size=6.4
arrow 344 48.6 344 80.1 navy
arrow 422 48.6 422 80.1 navy
pline 380.5 40.6 385.5 40.6 red
text 78 16 "one adds what the" center italic size=6.8
text 78 7 "other deletes" center italic size=6.8
text 230 16 "an effect deletes the" center italic size=6.8
text 230 7 "precondition of the other" center italic size=6.8
text 382 16 "the two preconditions" center italic size=6.8
text 382 7 "exclude each other" center italic size=6.8
:::

**Two literals** of the same level are mutex if

- one is the **negation** of the other, or
- each possible pair of actions that could achieve the two literals is mutex (**inconsistent support**).

:::note Example 13 (mutex links in the cake problem)
(a) Why are Have(Cake) and Eaten(Cake) mutex in S_{1}? (b) Why are they not mutex in S_{2}?
(a) In A_{0}, Have(Cake) comes only from its persistence action, and Eaten(Cake) comes only from Eat(Cake). These two actions are mutex, so there is **no pair** that gives both literals: inconsistent support.
(b) In A_{1}, Have(Cake) can also come from **Bake(Cake)**, and Eaten(Cake) from its **persistence action**. This pair is not mutex: Bake needs ¬Have(Cake), which is not mutex with Eaten(Cake) in S_{1}. So the literals can be true together.
:::

**Python program: levels and mutex links of the cake problem**

```
from itertools import combinations
def neg(p): return p[1:] if p[0] == "-" else "-" + p

ACT = {"Eat": ({"Have"}, {"-Have", "Eaten"}), "Bake": ({"-Have"}, {"Have"})}

def expand(S, M):                     # one level: literals S, mutex pairs M
    acts = dict(ACT, **{"keep " + p: ({p}, {p}) for p in S})     # persistence actions
    A = {a: pe for a, pe in acts.items() if pe[0] <= S
         and not any(frozenset(q) in M for q in combinations(pe[0], 2))}
    def bad(a, b):
        (p1, e1), (p2, e2) = A[a], A[b]
        return (any(neg(x) in e2 | p2 for x in e1) or any(neg(x) in e1 for x in p2)
                or any(frozenset((x, y)) in M for x in p1 for y in p2))
    AM = {frozenset(q) for q in combinations(A, 2) if bad(*q)}
    T = set().union(*(e for _, e in A.values()))
    by = {p: [a for a in A if p in A[a][1]] for p in T}
    TM = {frozenset((x, y)) for x, y in combinations(T, 2) if x == neg(y)
          or all(a != b and frozenset((a, b)) in AM for a in by[x] for b in by[y])}
    return A, AM, T, TM

S, M, goal, t = {"Have", "-Eaten"}, set(), {"Have", "Eaten"}, 0
while True:
    ready = goal <= S and frozenset(goal) not in M
    print(f"S{t}: literals", len(S), " mutex pairs", len(M), " goals possible:", ready)
    if ready: break
    A, AM, S, M = expand(S, M)
    print(f"A{t}:", ", ".join(sorted(A)), " mutex pairs", len(AM)); t += 1
```

**Output:**

```
S0: literals 2  mutex pairs 0  goals possible: False
A0: Eat, keep -Eaten, keep Have  mutex pairs 2
S1: literals 4  mutex pairs 4  goals possible: False
A1: Bake, Eat, keep -Eaten, keep -Have, keep Eaten, keep Have  mutex pairs 12
S2: literals 4  mutex pairs 3  goals possible: True
```

The program agrees with the figure: 4 mutex pairs of literals in S_{1}, 3 in S_{2}, and the goal is possible first at S_{2}. (A minus sign stands for "not".)

## 5.5.3 Planning graphs for heuristic estimation

- If a goal literal does not appear in the last level of the graph, the problem is **unsolvable**.
- The **level cost** of a goal g is the first level at which g appears. It is an admissible estimate of the cost of a single goal. A **serial planning graph** allows only one action per level (all pairs of real actions are mutex), and it gives better estimates.

For a **conjunction** of goals there are three heuristics:

| Heuristic | Rule | Admissible? |
|---|---|---|
| **Max-level** | Largest level cost of all the goals | Yes, but not very accurate |
| **Level-sum** | Sum of the level costs | No, but works well for independent goals |
| **Set-level** | First level at which all the goals appear and no two of them are mutex | Yes, and it is at least as good as max-level |

:::note Example 14 (three heuristics for the cake problem)
The goal is Have(Cake) ∧ Eaten(Cake). Find the values of the three heuristics.
Level costs: Have(Cake) is in S_{0}, so 0. Eaten(Cake) appears first in S_{1}, so 1.
**Max-level** = max(0, 1) = **1**. **Level-sum** = 0 + 1 = **1**. **Set-level:** in S_{1} the two goals are mutex, in S_{2} they are not, so **2**.
The real plan [Eat, Bake] has 2 steps, so set-level gives the exact value here.
:::

## 5.5.4 The GRAPHPLAN algorithm

GRAPHPLAN adds one level at a time to the planning graph. When all the goals are present and not mutex, it tries to extract a plan.

```
function GRAPHPLAN(problem) returns solution or failure
    graph = INITIAL-PLANNING-GRAPH(problem)
    goals = CONJUNCTS(problem.GOAL)
    nogoods = an empty hash table
    for t = 0 to infinity do
        if goals all non-mutex in S(t) of graph then
            solution = EXTRACT-SOLUTION(graph, goals, NUMLEVELS(graph), nogoods)
            if solution is not failure then return solution
        if graph and nogoods have both leveled off then return failure
        graph = EXPAND-GRAPH(graph, problem)
```

:::fig Flow of the GRAPHPLAN algorithm
type: draw
size: 460 134.6
poly 155 108.6 305 108.6 305 128.6 155 128.6 thin fill=blue
text 230 116.1 "planning graph with level S_{0}" center bold size=7
poly 230 100.6 330 80.6 230 60.6 130 80.6 thin fill=cream
text 230 82.5 "all goals in the last level," center bold size=6.6
text 230 73.9 "no two of them mutex?" center bold size=6.6
arrow 230 108.1 230 101.1 navy
poly 352 67.6 448 67.6 448 93.6 352 93.6 thin fill=green
text 400 82.4 "EXTRACT-" center bold size=7
text 400 73.8 "SOLUTION" center bold size=7
arrow 330.5 80.6 351.5 80.6 navy
text 340 84 "yes" center size=6.8
poly 352 20.6 448 20.6 448 40.6 352 40.6 thin fill=green
text 400 28.1 "return the plan" center bold size=7
arrow 400 67.1 400 41.1 navy
text 404 50 "found" left size=6.8
poly 165 17.6 295 17.6 295 43.6 165 43.6 thin fill=cream
text 230 32.5 "graph and no-goods" center bold size=6.8
text 230 23.9 "levelled off?" center bold size=6.8
arrow 230 60.1 230 44.1 navy
text 234 47 "no" left size=6.8
arrow 351.5 72.6 284 44.1 navy
text 326 48 "not found" left italic size=6.4
poly 14 67.6 110 67.6 110 93.6 14 93.6 thin fill=lav
text 62 82.4 "EXPAND-GRAPH" center bold size=7
text 62 73.8 "(one more level)" center bold size=7
pline 164.5 30.6 62.0 30.6 62.0 66.6 navy
arrow 62 64.6 62 67.1 navy
text 120 34 "no" center size=6.8
arrow 110.5 80.6 129.5 80.6 navy
text 230 7 "yes: return failure" center italic size=6.8
:::

**EXTRACT-SOLUTION** can be written as a **backward search** problem:

- The initial state is the last level S_{n} with the set of goals.
- In level S_{i}, choose a set of actions of A_{i−1} that have **no conflicts** (no two of them are mutex, and their preconditions are not mutex) and that cover all the goals. Their preconditions are the goals for S_{i−1}.
- The search succeeds if it reaches S_{0} and all the goals are satisfied there.
- If it fails for a set of goals at some level, the pair (level, goals) is stored as a **no-good**, so that the same work is not repeated.
- A greedy rule helps: take the literal with the **highest level cost** first, and achieve it with the action whose preconditions are easiest.

:::note Example 15 (GRAPHPLAN on the spare tyre problem)
Apply GRAPHPLAN to the problem of section 5.3.3.
**S_{0}:** At(Spare, Trunk), At(Flat, Axle), and the needed negative literals ¬At(Spare, Axle), ¬At(Flat, Ground), ¬At(Spare, Ground). The goal At(Spare, Axle) is not present, so the graph is expanded.
**A_{0}:** Remove(Spare, Trunk), Remove(Flat, Axle), LeaveOvernight and the persistence actions. **S_{1}:** At(Spare, Ground), ¬At(Flat, Axle) and others. The goal is still not present.
**A_{1}:** PutOn(Spare, Axle) is now possible. **S_{2}:** the goal **At(Spare, Axle)** is present.
**Extraction:** PutOn(Spare, Axle) needs At(Spare, Ground) and ¬At(Flat, Axle). The first comes from Remove(Spare, Trunk). The second comes from Remove(Flat, Axle) or from LeaveOvernight, but LeaveOvernight is mutex with Remove(Spare, Trunk). So **Remove(Flat, Axle)** is chosen.
**Plan:** level A_{0}: Remove(Spare, Trunk) and Remove(Flat, Axle) in any order; level A_{1}: PutOn(Spare, Axle).
:::

:::fig Part of the planning graph of the spare tyre problem with the solution found by GRAPHPLAN
type: draw
size: 460 146.4
text 52 134.4 "S_{0}" center bold size=8.4
text 166 134.4 "A_{0}" center bold size=8.4
text 282 134.4 "S_{1}" center bold size=8.4
text 376 134.4 "A_{1}" center bold size=8.4
text 436 134.4 "S_{2}" center bold size=8.4
poly 9 106 95 106 95 120 9 120 thin fill=blue
text 52 110.7 "At(Spare, Trunk)" center size=6.4
poly 9 60 95 60 95 74 9 74 thin fill=blue
text 52 64.7 "At(Flat, Axle)" center size=6.4
poly 9 8 95 8 95 22 9 22 thin fill=blue
text 52 12.7 "not At(Spare, Axle)" center size=6.4
poly 114 91 218 91 218 107 114 107 thin fill=green
text 166 96.7 "Remove(Spare, Trunk)" center bold size=6.4
poly 114 47 218 47 218 63 114 63 thin fill=green
text 166 52.7 "Remove(Flat, Axle)" center bold size=6.4
poly 114 7 218 7 218 23 114 23 thin fill=white
text 166 12.7 "LeaveOvernight" center bold size=6.4
poly 239 92 325 92 325 106 239 106 thin fill=blue
text 282 96.7 "At(Spare, Ground)" center size=6.4
poly 239 48 325 48 325 62 239 62 thin fill=blue
text 282 52.7 "not At(Flat, Axle)" center size=6.4
poly 239 8 325 8 325 22 239 22 thin fill=blue
text 282 12.7 "not At(Spare, Ground)" center size=6.4
arrow 95.5 112 113.5 102 navy
arrow 95.5 66 113.5 58 navy
arrow 218.5 99 238.5 99 navy
arrow 218.5 55 238.5 55 navy
arrow 218.5 15 238.5 15 navy
arrow 218.5 21 238.5 49 navy
poly 348 62 404 62 404 92 348 92 thin fill=green
text 376 79 "PutOn" center bold size=6.4
text 376 70.4 "(Spare, Axle)" center bold size=6.4
arrow 325.5 97 347.5 84 navy
arrow 325.5 57 347.5 70 navy
poly 418 62 458 62 458 92 418 92 thin fill=pink
text 438 79 "At(Spare," center bold size=6.4
text 438 70.4 "Axle)" center bold size=6.4
arrow 404.5 77 417.5 77 navy
pline 166.0 46.5 160.0 35 166.0 23.5 red
pline 114.0 95 106.0 57 114.0 19 red
text 376 38.4 "goal reached at S_{2}" center italic size=7
text 376 26.4 "plan: green actions" center italic size=7
:::

**Mutex links in this problem:**

- **Inconsistent effects:** Remove(Spare, Trunk) adds At(Spare, Ground), and LeaveOvernight deletes it.
- **Interference:** Remove(Flat, Axle) needs At(Flat, Axle), and LeaveOvernight deletes it.
- **Competing needs:** PutOn(Spare, Axle) needs ¬At(Flat, Axle), and Remove(Flat, Axle) needs At(Flat, Axle).
- **Inconsistent support:** At(Spare, Axle) and At(Flat, Axle) are mutex in S_{2}, because the only way to get the first is PutOn(Spare, Axle), and it is mutex with the persistence action of At(Flat, Axle).

## 5.5.5 Termination of GRAPHPLAN

GRAPHPLAN always stops: it returns a plan, or it returns failure if there is no plan. The proof uses four properties:

1. **Literals increase monotonically:** a literal that appears at one level appears at all the later levels, because of the persistence actions.
2. **Actions increase monotonically:** their preconditions stay present.
3. **Mutexes decrease monotonically:** if two actions are mutex at one level, they were also mutex at all the earlier levels at which both appear.
4. **No-goods decrease monotonically:** if a set of goals cannot be achieved at one level, it could not be achieved at an earlier level.

There are only finitely many literals and actions, so the graph must level off. After that the no-goods must also level off. If the goals are still missing or mutex, or no plan can be extracted, then no plan exists.

| Approach | Idea | Strong point |
|---|---|---|
| Forward search | Apply actions from the initial state | Good heuristics are available |
| Backward search | Regress the goal | Low branching factor |
| GRAPHPLAN | Planning graph and extraction of a plan | Finds impossible goals early, parallel actions |

# 5.6 Practice (with answers)

:::panel
1. **What does Prolog do if it cannot prove P?** It takes not P as true: negation as failure.
2. **Skolemize ∀x ∃y Loves(x, y).** Loves(x, F(x)).
3. **What does the empty clause show?** A contradiction, so the negated goal is false and the goal is proved.
4. **Which four things does PDDL describe?** Initial state, actions, result of an action, goal test.
5. **s = {A, B}, DEL(a) = {B}, ADD(a) = {C}. Find RESULT(s, a).** {A, C}.
6. **How many ground actions does Load(c, p, a) give for 4 pieces of cargo, 2 planes and 3 airports?** 4 × 2 × 3 = 24.
7. **Regress the goal {A, B} over an action with ADD = {A} and PRECOND = {D}.** {B, D}.
8. **Which heuristic removes all the negative effects?** Ignore delete lists.
9. **Name the three conditions for a mutex between two actions.** Inconsistent effects, interference, competing needs.
10. **The level costs of three goals are 1, 2 and 4. Find max-level and level-sum.** 4 and 7.
11. **When has a planning graph levelled off?** When two consecutive levels are identical.
:::

# Quick Revision

:::panel
- Backward chaining: goal to facts, depth-first, AND/OR search; used in Prolog.
- CNF steps: implications, ¬ inwards, standardize, Skolemize, drop ∀, distribute.
- Resolution: refutation-complete; strategies: unit preference, set of support, input, subsumption.
- Classical planning: fully observable, deterministic, static, discrete, single agent.
- PDDL: state = ground fluents, closed world; action schema = PRECOND + EFFECT.
- RESULT(s, a) = (s − DEL(a)) ∪ ADD(a). Regression: g' = (g − ADD(a)) ∪ PRECOND(a).
- Forward search: applicable actions. Backward search: relevant actions.
- Heuristics: ignore preconditions, ignore delete lists, state abstraction, decomposition.
- Planning graph: S_{0}, A_{0}, S_{1}, ...; persistence actions; mutex links; polynomial size.
- Mutex of actions: inconsistent effects, interference, competing needs. Of literals: negation, inconsistent support.
- Max-level and set-level are admissible, level-sum is not.
- GRAPHPLAN: expand the graph, extract a solution, stop when graph and no-goods level off.
:::

# 5.7 Important Exam Questions

:::panel
1. Explain backward chaining with an algorithm and a proof tree.
2. Write a note on logic programming and Prolog. Compare forward and backward chaining.
3. Explain the steps to convert a first-order sentence into CNF with an example.
4. Explain resolution in first-order logic. Prove a given statement by resolution.
5. What is classical planning? Explain the representation of states, actions and goals in PDDL.
6. Write the PDDL description of the air cargo problem and give a plan.
7. Write the PDDL description of the spare tyre problem and give a plan.
8. Explain the blocks world problem with its action schemas and a plan.
9. Explain forward (progression) and backward (regression) state-space search.
10. Explain the heuristics for planning.
11. What is a planning graph? Explain it with the cake problem, and explain the mutex links.
12. Explain the GRAPHPLAN algorithm with the spare tyre problem. Why does it always stop?
:::

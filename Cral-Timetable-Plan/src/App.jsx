import { useState, useEffect, useMemo, useCallback } from "react";
import {
    LayoutDashboard, BarChart2, Calendar, Package,
    Zap, Target, GraduationCap, BookOpen,
    ChevronRight, ChevronDown, X, Shield,
    Check, Lock, Clock, ArrowRight, Layers, Cpu
} from "lucide-react";
import './index.css'

// ─────────────────────────────────────────────
// SECTION 1 — TRACK COLORS
// ─────────────────────────────────────────────
const TC = {
    primary: { pill: "bg-blue-50 text-blue-600 border-blue-200", badge: "bg-blue-100 text-blue-700", bar: "bg-blue-500", hex: "#3b82f6" },
    practice: { pill: "bg-green-50 text-green-600 border-green-200", badge: "bg-green-100 text-green-700", bar: "bg-green-500", hex: "#22c55e" },
    schoolprep: { pill: "bg-amber-50 text-amber-600 border-amber-200", badge: "bg-amber-100 text-amber-700", bar: "bg-amber-500", hex: "#f59e0b" },
    longterm: { pill: "bg-violet-50 text-violet-600 border-violet-200", badge: "bg-violet-100 text-violet-700", bar: "bg-violet-500", hex: "#8b5cf6" },
    project: { pill: "bg-pink-50 text-pink-600 border-pink-200", badge: "bg-pink-100 text-pink-700", bar: "bg-pink-500", hex: "#ec4899" },
};

// ─────────────────────────────────────────────
// SECTION 2 — HARDWARE SPEC (V2 addition)
// ─────────────────────────────────────────────
const HARDWARE_SPEC = [
    { label: "Machine", value: "Lenovo Legion 5 Pro" },
    { label: "CPU", value: "AMD Ryzen 9 7945HX — 16 cores / 32 threads" },
    { label: "GPU", value: "NVIDIA RTX 4060 Mobile — 8GB VRAM (Ada Lovelace)" },
    { label: "RAM", value: "16GB DDR5-5200 (~83.2 GB/s) → 32GB recommended" },
    { label: "LLM", value: "Qwen 2.5 7B in VRAM; 28B models viable at 32GB" },
];

// ─────────────────────────────────────────────
// SECTION 3 — MODULES (11 total)
// V2 changes: M0 +Makefile topic, M1 -Makefile topic,
//             M6 checkable:false, M10 context updated
// Check 1: length === 11 | Check 8: all topics[] non-empty
// ─────────────────────────────────────────────
const MODULES = [
    {
        id: "M0", title: "Environment & Tools",
        dateStr: "Jun 7 – Jun 9, 2026",
        start: new Date(2026, 5, 7), end: new Date(2026, 5, 9),
        duration: "3 days", phase: 1, track: "primary",
        prereq: "None", feedsInto: "Every module and project",
        context: "You already have functional competence — Fedora 44, Vim motions, basic GitHub. The missing piece is Git internals: what a commit object is, what HEAD means structurally, and what happens during a rebase. The Makefile also belongs here: it is build infrastructure, not language knowledge, and you will need it from the first day of multi-file C++ work.",
        purpose: "Build the infrastructure everything else runs on. Git tracks your learning history. The terminal is how you interact with your compiler and tools. Makefile is how multi-file projects compile without manually typing every file. Efficient workflows here reduce daily friction across the entire plan.",
        reason: "Compressed from 1 week to 3 days. Three targeted days fill only the real gaps: Git internals (Day 1), terminal efficiency (Day 2), GitHub workflow + Makefile + docs (Day 3). Anything more is review, not learning.",
        topics: [
            "Git object model: blobs, trees, commits — what is stored on disk",
            "What HEAD is: pointer to a pointer, detached HEAD state explained",
            "Branching model: a branch is a lightweight movable pointer, not a copy",
            "Merging vs rebasing: when to use each, what the DAG looks like after",
            "The staging area (index): why it exists, what git add actually does",
            "Terminal aliases and efficiency: custom .bashrc/.zshrc shortcuts",
            "Piping and redirection: |, >, >>, <, 2>&1 — compose commands",
            "GitHub workflow: fork, clone, PR model, .gitignore best practices",
            "Makefile basics: targets, dependencies, variable substitution — compiling multi-file C++ programs without repeating yourself",
            "Reading documentation and man pages effectively",
        ],
        completionCriteria: "You can explain Git's object model without referencing a guide. You understand why rebasing on shared branches is dangerous. Terminal has at least 5 custom aliases. You can write a basic Makefile that compiles a multi-file C++ project from scratch.",
    },
    {
        id: "M1", title: "C++ Fundamentals",
        dateStr: "Jun 10 – Jun 30, 2026",
        start: new Date(2026, 5, 10), end: new Date(2026, 5, 30),
        duration: "21 days", phase: 1, track: "primary",
        prereq: "M0 complete; C language background",
        feedsInto: "M2 (OOP), M3 (DSA), Timer App, all CP work",
        context: "You know C at the CS50 level — demonstrated by the Luhn's algorithm credit card validator, which is genuine algorithmic work. C++ is not a new language; it is C extended with objects, type safety, and the STL. The bridge is shorter than it looks. The hard part is unlearning C habits and building modern C++ thinking: RAII, references over raw pointers, STL containers by default.",
        purpose: "C++ is the language of competitive programming. It compiles to native machine code, the STL provides optimized data structure implementations, and contest judges optimize time limits for C++. Every CP problem from Day 1 is in the language you'll use for years.",
        reason: "Topic estimates: 14–18 days core content + 3 buffer days for TESDA energy dips = 21 days. CP practice begins Week 2 (Jun 17) to apply language features in real contest problems while learning. Note: Makefile moved to Module 0 — build infrastructure belongs with environment tools.",
        topics: [
            "Bridging from C to C++: #include <iostream>, using namespace std, what changed",
            "Variables, data types, auto keyword — type inference and when to use it",
            "Operators and expressions — same as C with additions (::, reference operators)",
            "Control flow — if/else, switch, for, while, do-while, range-based for",
            "Functions — overloading, default parameters, pass by value vs reference vs pointer",
            "Scope and lifetime — local, global, static, the stack frame model",
            "Pointers and references — the mental model, stack vs heap, & as reference vs address-of",
            "Arrays: C-style vs std::array — when each is appropriate",
            "Strings: char[] vs std::string, string methods, string streams",
            "Dynamic memory: new/delete, memory leaks, RAII concept introduction",
            "STL introduction: std::vector, std::string, std::pair, std::tuple",
            "STL containers: std::map, std::set, std::unordered_map, std::stack, std::queue",
            "Compilation pipeline: preprocessor → compiler → linker → executable",
            "Reading and understanding compiler error messages (GCC/Clang on Fedora)",
        ],
        completionCriteria: "You can write a correct C++ solution to a Codeforces Div.3 A-level problem from scratch, compile it on Fedora, and submit it. You understand what each step of compilation does. You can explain the difference between a reference and a pointer to someone who knows C.",
    },
    {
        id: "M2", title: "Object-Oriented Programming",
        dateStr: "Jul 1 – Jul 14, 2026",
        start: new Date(2026, 6, 1), end: new Date(2026, 6, 14),
        duration: "14 days", phase: 1, track: "primary",
        prereq: "M1 complete",
        feedsInto: "M3 (DSA uses classes), Timer App project, Gravity Sim project",
        context: "You've seen OOP before: CpE 12 was a 2nd year subject and TESDA Java NC III is actively reinforcing it. What's missing is a deep, language-agnostic mental model of why OOP works the way it does — not just syntax patterns.",
        purpose: "The Gravity Simulation has an Object class with position, velocity, acceleration, mass. The Atom Simulation has Particle and Atom structs. The Algorithm Visualizer has Algorithm, Bar, Visualizer components. OOP is the literal architecture of everything you want to build.",
        reason: "Timer App begins July 1 — same day as M2. This is intentional: as you learn constructor patterns on Day 2, you're writing them for your TimerState class. Learning and building happen simultaneously, dramatically improving retention.",
        topics: [
            "Classes and objects: difference between a class definition and an instantiated object",
            "Constructors: default, parameterized, copy — when each is called",
            "Destructors: when they run, the rule of three (constructor/destructor/copy)",
            "Access modifiers: public, private, protected — why they exist (invariants)",
            "Encapsulation: getters/setters, why internal state should be hidden",
            "this pointer: what it is and when you need it explicitly",
            "Inheritance: class Derived : public Base, what is inherited, what is not",
            "Method overriding vs overloading: the crucial distinction",
            "Polymorphism: runtime vs compile-time, virtual functions, vtable concept",
            "Abstract classes and pure virtual functions: interfaces in C++",
            "static class members: shared state across all instances",
            "OOP in Java vs C++: same concepts, different syntax — direct TESDA connection",
            "When OOP helps and when it doesn't: OOP is a tool, not a religion",
        ],
        completionCriteria: "Timer App has a working class structure with at least one base class and one derived class. You can explain the vtable to someone who knows basic programming.",
    },
    {
        id: "M3", title: "Data Structures",
        dateStr: "Jul 15 – Aug 3, 2026",
        start: new Date(2026, 6, 15), end: new Date(2026, 7, 3),
        duration: "20 cal. days (19 study days)", phase: 1, track: "primary",
        prereq: "M2 complete",
        feedsInto: "M4 (Algorithms), CP problems escalate, Algorithm Visualizer (P2)",
        context: "Data structures are the vocabulary of computer science. Your first decision in any CP problem is 'what structure holds my data?' The wrong choice makes a solution O(n²) when O(n log n) is possible. This module spans the TESDA end boundary — starts in afternoons, finishes in full days.",
        purpose: "Three things depend on this simultaneously: Module 4 cannot start without it, CP problems escalate to structure-dependent problems, and the Algorithm Visualizer is literally a visual representation of these structures.",
        reason: "20 calendar days at 3 hr/day = 60 hours. 8 distinct structures with implementation details, performance characteristics, and use cases. Jul 26 is a rest/transition day (TESDA ends ~this date).",
        topics: [
            "Arrays and dynamic arrays: std::vector internals, amortized resizing, contiguous memory",
            "Linked lists (singly): node structure, traversal, insertion, deletion, O(n) search",
            "Linked lists (doubly): std::list, bidirectional traversal, when to prefer over vector",
            "Stacks: LIFO principle, std::stack, call stack analogy, use cases (DFS, parsing)",
            "Queues: FIFO principle, std::queue, use cases (BFS, scheduling)",
            "Hash maps: std::unordered_map, hash functions, collision handling, O(1) avg lookup",
            "Hash sets: std::unordered_set, membership testing, deduplication",
            "Trees: binary tree terminology (root, leaf, depth, height), traversals (in/pre/post)",
            "Binary Search Trees: BST property, search O(log n), insertion, deletion",
            "Balanced BSTs: std::map and std::set use red-black trees — O(log n) guaranteed",
            "Heaps: max-heap/min-heap property, std::priority_queue, heapify operation",
            "Graphs: vertex and edge definitions, directed vs undirected, weighted vs unweighted",
            "Graph representations: adjacency list (vector<vector<int>>), adjacency matrix",
            "Decision framework: when to reach for which structure",
        ],
        completionCriteria: "You can implement a linked list, BST, and stack from scratch without documentation. You can explain time complexity of every major operation for every structure covered.",
    },
    {
        id: "M4", title: "Algorithms",
        dateStr: "Aug 17, 2026+ (School Year)",
        start: new Date(2026, 7, 17), end: new Date(2026, 10, 30),
        duration: "3–4 weeks (reduced pace)", phase: 4, track: "primary",
        prereq: "M3 complete",
        feedsInto: "Algorithm Visualizer (P2), CP escalation to Div.3 C/D",
        context: "Algorithms are the operations you perform on data structures. Big O analysis, sorting, recursion, BFS/DFS, divide-and-conquer, dynamic programming — these separate engineers who think algorithmically from those who can't. Placed post-school-start because the CP problems you've been solving since June 17 will have built intuition for this content.",
        purpose: "This is where competitive programming actually lives. Every CP problem above Div.3 B-level requires at least one algorithm from this module. Every software system benefits from knowing how to analyze and optimize operations. Big O notation is the language engineers use to discuss performance — without it, you're guessing; with it, you're designing.",
        reason: "Modules 0–3 fill the pre-school window with no slack. Attempting to compress M4 before August would sacrifice M3's depth or eliminate School Prep entirely. Post-school placement is not a deferral — it is correct sequencing. The CP problems solved since June 17 will have built algorithmic intuition, so M4 will feel like naming things you already sense.",
        topics: [
            "Big O notation: time and space complexity analysis from first principles — not memorization",
            "Sorting algorithms: bubble, selection, insertion (understand), merge sort (implement), quick sort (implement)",
            "Binary search: canonical O(log n) algorithm, variations (lower/upper bound)",
            "Recursion and the call stack: base case, recursive case, stack frame visualization",
            "Divide and conquer: merge sort as the canonical example, master theorem concept",
            "Two pointers technique: convergent pointers, parallel pointers, sliding window",
            "Graph traversal: BFS (queue, level-by-level), DFS (stack/recursion, backtracking)",
            "Introduction to dynamic programming: overlapping subproblems, memoization vs tabulation",
            "Greedy algorithms: when greedy is correct, exchange argument proof concept",
        ],
        completionCriteria: "You can implement merge sort, BFS, and DFS from memory. You can analyze the time complexity of any algorithm you write. You can solve Codeforces Div.3 C-level problems consistently.",
    },
    {
        id: "M5", title: "Mathematics for CP",
        dateStr: "Jul 15, 2026+ (Practice Track)",
        start: new Date(2026, 6, 15), end: null,
        duration: "Ongoing — 30–45 min/day", phase: 1, track: "practice",
        prereq: "M1 started (needs basic C++ for implementations)",
        feedsInto: "CP escalation, Math Olympiad (long-term pull goal)",
        context: "At Div.2 level on Codeforces, approximately 60% of problems require number theory or modular arithmetic. Your Discrete Mathematics (CpE 13) covers some of this ground at an introductory level. Without this foundation, you will hit a hard ceiling at Div.3 C/D regardless of how fluent your C++ becomes.",
        purpose: "These topics are the hidden prerequisite behind almost all CP problems above Div.3 B-level. Modular arithmetic unlocks problems with large numbers. Number theory appears in direct and disguised forms across problem categories. Combinatorics connects to dynamic programming counting problems. Bit manipulation separates fast solutions from TLE submissions.",
        reason: "CP math is a genuine subset of Olympiad math — nothing learned here is wasted if Olympiad work starts later. Running as practice track (30–45 min/day) keeps it from competing with M3→M4 while building the habit consistently. Starts Jul 15 alongside M3 because number theory and combinatorics are directly relevant to graph and hash problems.",
        topics: [
            "Number theory: divisors, prime factorization, sieve of Eratosthenes implementation",
            "GCD and LCM: Euclidean algorithm — understand the proof, not just the code",
            "Modular arithmetic: (a+b)%m, modular inverse, why CP uses mod 10^9+7",
            "Combinatorics: permutations n!/(n-k)!, combinations C(n,k), Pascal's triangle",
            "Bit manipulation: &, |, ^, ~, <<, >> — common tricks (check bit, set bit, power of 2)",
            "Proof by induction: the concept, applied to simple number theory statements",
        ],
        completionCriteria: "Ongoing. Milestone: implement sieve of Eratosthenes and modular exponentiation from memory. Solve CF problems tagged 'math' at B/C level consistently.",
    },
    {
        id: "M6", title: "Competitive Programming Practice",
        dateStr: "Jun 17, 2026+ (Practice Track)",
        start: new Date(2026, 5, 17), end: null,
        duration: "Daily habit — 30–45 min minimum", phase: 1, track: "practice",
        checkable: false,
        prereq: "M1 Week 2 (need basic C++ to submit)",
        feedsInto: "All future modules — CP problems expose gaps in knowledge",
        context: "This is not a module you 'complete' — it is a discipline you build. Starting from one Codeforces problem per day and growing from there. The problems are the curriculum; the modules teach you the tools to solve them.",
        purpose: "CP and software development are not competing goals at your level — both require the same foundation. Every module makes your CP work harder; every CP problem validates your module learning. Starting CP early (Week 2 of M1) means language features are learned in response to problems you're trying to solve, which is dramatically more effective than learning in a vacuum.",
        reason: "Without structure, CP practice degrades into cherry-picking easy problems (no growth) or rage-quitting hard ones (no learning). The escalation path prevents stagnation, the problem log prevents repeating mistakes, the editorial review rule prevents dishonest struggle, and contest participation creates external accountability.",
        topics: [
            "Codeforces: Div.3 A/B problems from Week 2 of Module 1 (June 17)",
            "Escalation path: A/B → C (after M3) → D (after M4) → Div.2",
            "Problem log: for every unsolved problem, record what concept was missing — this becomes your personal weak-spot tracker",
            "Editorial review: after 30 min of genuine attempt, reading the editorial is acceptable and often necessary for growth",
            "Contest participation: participate in rated Codeforces rounds when schedule allows — external accountability is a legitimate training tool",
        ],
        completionCriteria: "Ongoing. Milestone: consistent Div.3 C solves by end of school year. Div.2 A/B competency by mid-2027.",
    },
    {
        id: "M7", title: "Web Fundamentals",
        dateStr: "~Sep–Oct 2026 (Post-School)",
        start: new Date(2026, 8, 1), end: new Date(2026, 9, 31),
        duration: "~6 weeks (school pace)", phase: 4, track: "primary",
        prereq: "M2 (OOP thinking transfers), M4 started",
        feedsInto: "M8 (React + Algorithm Visualizer)",
        context: "Entry point to your software development goal. HTML, CSS, and JavaScript are the prerequisite stack for React, and React is what the Algorithm Visualizer is built in. Web fundamentals appear in virtually every software career path — systems engineering, data science, agentic engineering (agent frontends and monitoring tools).",
        purpose: "The Algorithm Visualizer (P2) requires React, which requires JavaScript, which requires the browser environment. Completing this means being able to build something publicly deployable, visually demonstrable, and directly connected to your DSA work. That combination — working public project + clear connection to CS knowledge — is what a software portfolio actually looks like.",
        reason: "Placed during school year at reduced pace because web fundamentals are lighter in mathematical density than M0–M4 — they do not compete with school subjects. Starting earlier would compress M3 or eliminate school prep. Waiting means you arrive with OOP foundation from M2 (JavaScript classes feel familiar) and algorithmic thinking from M4.",
        topics: [
            "HTML semantics: meaningful markup, document structure, accessibility basics",
            "CSS box model + flexbox: layout fundamentals, responsive behavior",
            "JavaScript fundamentals: types, functions, closures, this keyword — distinct from Java",
            "DOM manipulation: querySelector, event listeners, dynamic content updates",
            "Async concepts: callbacks, promises, async/await — the event loop mental model",
        ],
        completionCriteria: "You can build a static multi-section webpage with responsive layout and interactive DOM elements from scratch. You understand the event loop conceptually.",
    },
    {
        id: "M8", title: "React + Algorithm Visualizer",
        dateStr: "~Oct–Dec 2026 (Post-School)",
        start: new Date(2026, 9, 1), end: new Date(2026, 11, 31),
        duration: "~8 weeks (school pace)", phase: 4, track: "primary",
        prereq: "M7 complete, M4 well underway",
        feedsInto: "Project 2 (Algorithm Visualizer) completion and deployment",
        context: "This is where the Algorithm Visualizer gets built. The learning approach is deliberately iterative: you do not learn all of React before starting — you learn exactly as much React as the next visualization algorithm requires. Same approach as M2 (learning OOP while building the Timer App), and it works for the same reason.",
        purpose: "The Algorithm Visualizer is your first major public portfolio piece. It demonstrates three things simultaneously: DSA knowledge (you can only visualize what you genuinely understand), frontend engineering (you built a working React app from scratch), and discipline (built, deployed, public URL). It bridges CP problem-solving and software development in a way no other project does.",
        reason: "Runs at moderate pace during school because the Algorithm Visualizer is additive — each visualization adds incrementally without requiring long uninterrupted stretches. One algorithm per week is achievable even on a full school schedule. By December: 8–10 algorithms deployed to GitHub Pages, a completed demonstrable portfolio piece.",
        topics: [
            "React fundamentals: components, props, state, one-way data flow",
            "Hooks: useState, useEffect, useCallback, useMemo — when to use each",
            "Building Algorithm Visualizer iteratively: one algorithm per week as a visualization",
            "Deploying to GitHub Pages: build pipeline, static hosting, custom domain",
            "Portfolio presentation: README quality, live demo link, code readability",
        ],
        completionCriteria: "Algorithm Visualizer is deployed publicly on GitHub Pages with at least 4 algorithms visualized. The code is clean enough to show in an interview.",
    },
    {
        id: "M9", title: "School Prep Block",
        dateStr: "Aug 4 – Aug 16, 2026",
        start: new Date(2026, 7, 4), end: new Date(2026, 7, 16),
        duration: "13 days", phase: 3, track: "schoolprep",
        prereq: "M3 complete",
        feedsInto: "CpE 17, CpE 18, CpE 20, CpE Elec 1 — all 3rd year 1st sem",
        context: "The primary track shifts to targeted pre-semester prep. The goal is NOT to master these subjects before class — it's to build baseline familiarity so Week 1 of each class feels like recognition, not introduction.",
        purpose: "Walking in cold to Cisco, Control Systems, and Logic Circuits is avoidable. Five days of Cisco prep converts Week 1 from a lecture of unfamiliar terms into a recognition exercise. 13 day investment; full semester of reduced confusion.",
        reason: "Each sub-block is sized to cover conceptual backbone only: OSI/TCP/IP/subnetting (5 days), Laplace/transfer functions (5 days), Boolean/gates (2 days), process/memory model (1 day).",
        topics: [
            // CISCO — Days 1-5, Aug 4-8
            "OSI model: all 7 layers, what each does, why layered models exist",
            "TCP/IP model: 4 layers, how it maps to OSI, why TCP/IP is actually used",
            "IP addressing (IPv4): 32-bit structure, network vs host portion, classes A/B/C",
            "Subnetting: CIDR notation, subnet mask, network address, broadcast address, host range — practice 5 problems",
            "Routers vs switches vs hubs: what each does, which OSI layer each operates at",
            "Basic Cisco IOS: CLI navigation, show commands, show ip interface brief",
            "VLANs: what they are, why they exist (logical segmentation), basic config concept",
            "TCP vs UDP: connection-oriented vs connectionless, 3-way handshake, use cases",
            // F&C — Days 6-10, Aug 9-13
            "Laplace transform: definition, what moving to s-domain accomplishes (DE → algebra)",
            "Common transform pairs table: e^(-at), sin(ωt), cos(ωt), step, impulse — memorize",
            "Transfer function: H(s) = Y(s)/X(s), how to read a block diagram",
            "First-order system response: time constant τ, step response shape, settling time",
            "Second-order system: natural frequency ωn, damping ratio ζ, underdamped/overdamped",
            "Stability: poles in left half s-plane = stable, root locus concept",
            "Block diagram algebra: series, parallel, feedback reduction",
            // LOGIC — Days 11-12, Aug 14-15
            "Binary number system: counting in base 2, binary ↔ decimal ↔ hex conversion",
            "Hexadecimal: why hex exists in CS (1 digit = 4 bits), reading memory addresses",
            "Boolean algebra: AND, OR, NOT, NAND, NOR, XOR — truth tables for each",
            "Boolean laws: De Morgan's theorems, distributive law, absorption",
            "Logic gate combinations: building complex logic from basic gates",
            "Karnaugh maps: 2-variable and 3-variable K-maps, SOP minimization",
            // OS — Day 13, Aug 16
            "What an OS actually does: virtualization (CPU, memory), concurrency, persistence",
            "The process: what makes a program become a process, process memory image",
            "System calls: user space vs kernel space boundary, fork(), exec(), exit()",
            "Virtual memory: why every process thinks it has the whole address space, page tables",
            "OSTEP Chapters 1–4: read at ostep.org before class — clear, free, essential",
        ],
        completionCriteria: "You can explain the OSI model layers. You can apply a Laplace transform and read a block diagram. You can draw a truth table from a Boolean expression. You know what a process and system call are.",
    },
    {
        id: "M10", title: "Long-Term Project Track",
        dateStr: "~Jun 2027+ (Long-Term)",
        start: new Date(2027, 5, 1), end: null,
        duration: "Jun 2027 → Dec 2027+ (dedicated blocks)", phase: 5, track: "longterm",
        prereq: "M1–M8 complete; school subjects building system knowledge",
        feedsInto: "Projects 3 (Gravity Sim) and 4 (Quantum Atom Sim)",
        context: "The agentic engineering horizon. Your hardware — Legion 5 Pro with RTX 4060 Mobile (8GB VRAM), Ryzen 9 7945HX (16 cores / 32 threads), 16GB DDR5-5200 — is capable of running local LLMs right now with llama.cpp. Qwen 2.5 Coder 7B fits fully in VRAM; 28B models run with partial CPU offloading. A RAM upgrade to 32GB DDR5 is the single highest-impact hardware change, enabling comfortable full-offload of 28B+ models. The tools — Pi agent, OpenCode, local harness architecture — require exactly the foundation this plan is building.",
        purpose: "The model is now a commodity. What separates an engineer who builds with AI from one who merely uses it is the system built around the model: context engineering, tool calling, hook architecture, the harness that directs what the model sees and what it can do. Owning that system is agentic engineering. The Gravity and Atom Simulation projects are the proof that you understand the entire stack well enough to direct agents working on it.",
        reason: "The foundation is not optional. Running an agent you don't understand produces outputs you cannot verify, errors you cannot diagnose, and decisions you cannot improve. Reaching M10 with M0–M8 complete means arriving with the ability to understand every component in the stack: the C++ that llama.cpp is written in, the REST API the agent calls, the React frontend that displays output, the OS syscalls happening underneath. The tools will be substantially better in 12–18 months. The foundation compounds forever.",
        topics: [
            "OpenGL fundamentals: the render loop, vertex buffers, VAOs, shader programs",
            "GLSL shaders: vertex shaders and fragment shaders, the graphics pipeline",
            "GLM (OpenGL Mathematics): vectors, matrices, transformations, linear algebra in C++",
            "3D sphere rendering: geometry generation, normal calculation, camera systems",
            "Newton's gravity simulation (Project 3): force calculation, Euler integration, N-body",
            "Python basics for Project 4: NumPy arrays, SciPy for Schrödinger preprocessing",
            "Quantum probability distributions: CDF sampling, associated Laguerre polynomials",
            "Ray tracing (Project 4): Schrödinger equation electron orbital rendering, multithreading",
        ],
        completionCriteria: "Project 3 (Gravity Sim) deployed and running. Project 4 (Atom Sim) renders electron probability distributions in real-time with correct quantum mechanical behavior.",
    },
];

// ─────────────────────────────────────────────
// SECTION 4 — WEEKLY CALENDAR (10 weeks + final)
// V2 change: Week 1 Day 3 primary text updated (Makefile added)
// Check 3: WEEKS.length === 10 | Check 4: each has 7 days
// ─────────────────────────────────────────────
const WEEKS = [
    {
        weekNum: 1, label: "Jun 7–13", phaseLabel: "Phase 1 begins — TESDA Concurrent", days: [
            { day: "Sun", date: "Jun 7", primary: "M0 D1 — Git internals (object model, HEAD)", practice: null, notes: "Plan starts TODAY" },
            { day: "Mon", date: "Jun 8", primary: "M0 D2 — Terminal efficiency + aliases", practice: null, notes: "TESDA starts 8–11 AM" },
            { day: "Tue", date: "Jun 9", primary: "M0 D3 — GitHub workflow + Makefile + docs", practice: null, notes: "M0 complete ✅" },
            { day: "Wed", date: "Jun 10", primary: "M1 D1 — C→C++ bridge, iostream, namespaces", practice: null, notes: "Module 1 begins" },
            { day: "Thu", date: "Jun 11", primary: "M1 D2 — Variables, types, auto keyword", practice: null, notes: null },
            { day: "Fri", date: "Jun 12", primary: "M1 D3 — Operators, control flow", practice: null, notes: null },
            { day: "Sat", date: "Jun 13", primary: "M1 D4 — Functions, overloading, default params", practice: null, notes: "TESDA on Sat" },
        ]
    },
    {
        weekNum: 2, label: "Jun 14–20", phaseLabel: "CP practice begins Jun 17", days: [
            { day: "Sun", date: "Jun 14", primary: "M1 D5 — Scope, lifetime, stack frame model", practice: null, notes: null },
            { day: "Mon", date: "Jun 15", primary: "M1 D6 — Pointers Part 1: mental model", practice: null, notes: null },
            { day: "Tue", date: "Jun 16", primary: "M1 D7 — Arrays + strings (C-style vs STL)", practice: null, notes: null },
            { day: "Wed", date: "Jun 17", primary: "M1 D8 — Dynamic memory, RAII intro", practice: "⚡ CP STARTS — CF Div.3 A", notes: "CP habit begins" },
            { day: "Thu", date: "Jun 18", primary: "M1 D9 — STL intro: vector, pair, tuple", practice: "⚡ CP: Div.3 A/B", notes: null },
            { day: "Fri", date: "Jun 19", primary: "M1 D10 — STL: string, map, set", practice: "⚡ CP: Div.3 A/B", notes: null },
            { day: "Sat", date: "Jun 20", primary: "M1 D11 — Compilation pipeline: pre→compile→link", practice: "⚡ CP: Div.3 A/B", notes: null },
        ]
    },
    {
        weekNum: 3, label: "Jun 21–27", phaseLabel: "Module 1 deep end", days: [
            { day: "Sun", date: "Jun 21", primary: "M1 D12 — Compiler errors + messages", practice: "⚡ CP: Div.3 A/B", notes: null },
            { day: "Mon", date: "Jun 22", primary: "M1 D13 — STL deeper: unordered_map, stack, queue", practice: "⚡ CP: Div.3 A/B", notes: null },
            { day: "Tue", date: "Jun 23", primary: "M1 D14 — Pointers revisit + edge cases", practice: "⚡ CP: Div.3 A/B", notes: null },
            { day: "Wed", date: "Jun 24", primary: "M1 D15 — Memory model deep dive", practice: "⚡ CP", notes: null },
            { day: "Thu", date: "Jun 25", primary: "M1 D16 — STL review + containers practice", practice: "⚡ CP", notes: null },
            { day: "Fri", date: "Jun 26", primary: "M1 D17 — Applied: solve 3 CF A problems in C++", practice: "⚡ CP", notes: "Applied test" },
            { day: "Sat", date: "Jun 27", primary: "M1 D18 — Catch-up / review", practice: "⚡ CP", notes: null },
        ]
    },
    {
        weekNum: 4, label: "Jun 28 – Jul 4", phaseLabel: "M1 closes, M2 opens, Timer App starts", days: [
            { day: "Sun", date: "Jun 28", primary: "M1 D19 — Review + gap fill", practice: "⚡ CP", notes: null },
            { day: "Mon", date: "Jun 29", primary: "M1 D20 — Final topics + review", practice: "⚡ CP", notes: null },
            { day: "Tue", date: "Jun 30", primary: "M1 D21 — ✅ Module 1 Complete", practice: "⚡ CP", notes: null },
            { day: "Wed", date: "Jul 1", primary: "M2 D1 — Classes + objects", practice: "⚡ CP + 🚀 TIMER APP START", notes: "M2 + Project 1 begin" },
            { day: "Thu", date: "Jul 2", primary: "M2 D2 — Constructors / destructors, rule of three", practice: "⚡ CP + Timer App", notes: null },
            { day: "Fri", date: "Jul 3", primary: "M2 D3 — Encapsulation: getters/setters", practice: "⚡ CP + Timer App", notes: null },
            { day: "Sat", date: "Jul 4", primary: "M2 D4 — Access modifiers: public/private/protected", practice: "⚡ CP + Timer App", notes: null },
        ]
    },
    {
        weekNum: 5, label: "Jul 5–11", phaseLabel: "Module 2 mid-point", days: [
            { day: "Sun", date: "Jul 5", primary: "M2 D5 — this pointer, inheritance basics", practice: "⚡ CP + Timer App", notes: null },
            { day: "Mon", date: "Jul 6", primary: "M2 D6 — Polymorphism Part 1: runtime vs compile-time", practice: "⚡ CP + Timer App", notes: null },
            { day: "Tue", date: "Jul 7", primary: "M2 D7 — Polymorphism Part 2: vtable, dispatch", practice: "⚡ CP + Timer App", notes: null },
            { day: "Wed", date: "Jul 8", primary: "M2 D8 — Virtual functions in practice", practice: "⚡ CP + Timer App", notes: null },
            { day: "Thu", date: "Jul 9", primary: "M2 D9 — Abstract classes and pure virtual functions", practice: "⚡ CP + Timer App", notes: null },
            { day: "Fri", date: "Jul 10", primary: "M2 D10 — OOP: Java vs C++", practice: "⚡ CP + Timer App", notes: "TESDA Java connects here" },
            { day: "Sat", date: "Jul 11", primary: "M2 D11 — static members + review", practice: "⚡ CP + Timer App", notes: null },
        ]
    },
    {
        weekNum: 6, label: "Jul 12–18", phaseLabel: "M2 closes, M3 opens, Math Track starts", days: [
            { day: "Sun", date: "Jul 12", primary: "M2 D12 — OOP design: when it helps vs when it doesn't", practice: "⚡ CP + Timer App", notes: null },
            { day: "Mon", date: "Jul 13", primary: "M2 D13 — Review + apply to Timer App class structure", practice: "⚡ CP + Timer App", notes: null },
            { day: "Tue", date: "Jul 14", primary: "M2 D14 — ✅ Module 2 Complete", practice: "⚡ CP + Timer App", notes: null },
            { day: "Wed", date: "Jul 15", primary: "M3 D1 — Arrays / vectors internals, amortized resizing", practice: "⚡ CP + 📐 MATH TRACK START", notes: "M3 + Math begin" },
            { day: "Thu", date: "Jul 16", primary: "M3 D2 — Linked lists (singly): node, traversal, ops", practice: "⚡ CP + Math", notes: null },
            { day: "Fri", date: "Jul 17", primary: "M3 D3 — Linked lists (doubly): std::list", practice: "⚡ CP + Math", notes: null },
            { day: "Sat", date: "Jul 18", primary: "M3 D4 — Stacks: LIFO, std::stack, call stack analogy", practice: "⚡ CP + Math", notes: null },
        ]
    },
    {
        weekNum: 7, label: "Jul 19–25", phaseLabel: "M3 mid / TESDA final week", days: [
            { day: "Sun", date: "Jul 19", primary: "M3 D5 — Queues: FIFO, std::queue, use cases", practice: "⚡ CP + Math", notes: null },
            { day: "Mon", date: "Jul 20", primary: "M3 D6 — Hash maps: unordered_map, hash functions", practice: "⚡ CP + Math", notes: null },
            { day: "Tue", date: "Jul 21", primary: "M3 D7 — Hash sets + hash internals: collision handling", practice: "⚡ CP + Math", notes: null },
            { day: "Wed", date: "Jul 22", primary: "M3 D8 — Trees: terminology, binary tree traversals", practice: "⚡ CP + Math", notes: null },
            { day: "Thu", date: "Jul 23", primary: "M3 D9 — Binary Search Trees: property, insert, search", practice: "⚡ CP + Math", notes: null },
            { day: "Fri", date: "Jul 24", primary: "M3 D10 — Balanced BSTs: std::map and std::set internals", practice: "⚡ CP + Math", notes: "TESDA ends ~Jul 24–28" },
            { day: "Sat", date: "Jul 25", primary: "M3 D11 — Heaps: std::priority_queue, heapify", practice: "⚡ CP + Math", notes: "~TESDA last day" },
        ]
    },
    {
        weekNum: 8, label: "Jul 26 – Aug 1", phaseLabel: "🟢 Post-TESDA Free Window", days: [
            { day: "Sun", date: "Jul 26", primary: "REST / Transition Day", practice: "⚡ CP light", notes: "TESDA ends ~this day" },
            { day: "Mon", date: "Jul 27", primary: "M3 D12 — Graphs: vertex/edge definitions, adjacency list", practice: "⚡ CP + Math + Timer App", notes: "Phase 2 — full days now" },
            { day: "Tue", date: "Jul 28", primary: "M3 D13 — Graphs: adjacency matrix, directed vs undirected", practice: "⚡ CP + Math + Timer App", notes: null },
            { day: "Wed", date: "Jul 29", primary: "M3 D14 — Graph representation review + comparison", practice: "⚡ CP + Math + Timer App", notes: null },
            { day: "Thu", date: "Jul 30", primary: "M3 D15 — DSA decision framework: which structure when", practice: "⚡ CP + Math + Timer App", notes: null },
            { day: "Fri", date: "Jul 31", primary: "M3 D16 — DSA review Part 1: arrays → hash maps", practice: "⚡ CP + Math + Timer App", notes: null },
            { day: "Sat", date: "Aug 1", primary: "M3 D17 — Applied: solve DSA-adjacent CF problems", practice: "⚡ CP + Math", notes: "Applied DSA" },
        ]
    },
    {
        weekNum: 9, label: "Aug 2–8", phaseLabel: "M3 closes, School Prep Block opens", days: [
            { day: "Sun", date: "Aug 2", primary: "M3 D18 — Review + gap fill", practice: "⚡ CP + Math", notes: null },
            { day: "Mon", date: "Aug 3", primary: "M3 D19 — ✅ Module 3 Complete", practice: "⚡ CP + Math", notes: null },
            { day: "Tue", date: "Aug 4", primary: "SP: Cisco D1 — OSI Model (all 7 layers)", practice: "⚡ CP continues", notes: "School Prep begins" },
            { day: "Wed", date: "Aug 5", primary: "SP: Cisco D2 — TCP/IP + IP Addressing", practice: "⚡ CP", notes: null },
            { day: "Thu", date: "Aug 6", primary: "SP: Cisco D3 — Subnetting (CIDR, host range)", practice: "⚡ CP", notes: null },
            { day: "Fri", date: "Aug 7", primary: "SP: Cisco D4 — Routers/Switches + Basic Cisco IOS", practice: "⚡ CP", notes: null },
            { day: "Sat", date: "Aug 8", primary: "SP: Cisco D5 — VLANs + TCP vs UDP review", practice: "⚡ CP", notes: null },
        ]
    },
    {
        weekNum: 10, label: "Aug 9–15", phaseLabel: "School Prep intensifies", days: [
            { day: "Sun", date: "Aug 9", primary: "SP: F&C D1 — Laplace transforms (conceptual)", practice: "⚡ CP", notes: null },
            { day: "Mon", date: "Aug 10", primary: "SP: F&C D2 — Transfer functions H(s) = Y(s)/X(s)", practice: "⚡ CP", notes: null },
            { day: "Tue", date: "Aug 11", primary: "SP: F&C D3 — First-order system response, τ", practice: "⚡ CP", notes: null },
            { day: "Wed", date: "Aug 12", primary: "SP: F&C D4 — Second-order systems, ωn, ζ, stability", practice: "⚡ CP", notes: null },
            { day: "Thu", date: "Aug 13", primary: "SP: F&C D5 — Block diagram algebra + stability review", practice: "⚡ CP", notes: "F&C complete (5 days)" },
            { day: "Fri", date: "Aug 14", primary: "SP: Logic D1 — Binary/hex, Boolean algebra", practice: "⚡ CP", notes: null },
            { day: "Sat", date: "Aug 15", primary: "SP: Logic D2 — Truth tables, gates, K-maps", practice: "⚡ CP", notes: null },
        ]
    },
];

const FINAL_DAYS = [
    { day: "Sun", date: "Aug 16", primary: "SP: OS D1 — OSTEP Ch.1–4, process, virtual memory (1-day sprint)", practice: "⚡ CP", notes: "Final prep day" },
    { day: "Mon", date: "Aug 17", primary: "🏫 SCHOOL STARTS — SY 2026-2027, 3rd Year CpE", practice: null, notes: "BU Tertiary (est.)" },
];

// ─────────────────────────────────────────────
// SECTION 5 — PROJECTS (4 total)
// Check 7: PROJECTS.length === 4
// ─────────────────────────────────────────────
const PROJECTS = [
    {
        id: "P1", num: 1, title: "Timer App", subtitle: "CLI → TUI · Cross-Platform",
        start: "Jul 1, 2026", startDate: new Date(2026, 6, 1),
        track: "practice", langs: ["C++"], platform: "Linux (Fedora) + Windows",
        prereq: ["M1 complete"], locked: false,
        description: "Competitive programming timer with CPP Mode — a countdown timer where CPP Mode keeps the timer always running (time deducted from next interval), plus alarm and stopwatch modes.",
        milestones: ["CLI version functional", "CPP Mode logic implemented", "TUI with ncurses/PDCurses", "Cross-platform build tested"],
        whyItMatters: "First real project. Directly solves your daily CP problem. Teaches state machines, time handling, and cross-platform concerns.",
    },
    {
        id: "P2", num: 2, title: "Algorithm Visualizer", subtitle: "React · Web · Public Portfolio",
        start: "~Aug 17, 2026", startDate: new Date(2026, 7, 17),
        track: "practice", langs: ["JavaScript", "React"], platform: "Web (GitHub Pages)",
        prereq: ["M3 complete", "M7 started", "M4 underway"], locked: false,
        description: "Visualize sorting and graph algorithms in a React app. Each algorithm learned in Module 4 becomes a visualization component. Deployed publicly as a portfolio piece.",
        milestones: ["Bubble sort visualization", "Merge sort visualization", "Binary search animation", "BFS / DFS graph traversal", "Deployed to GitHub Pages"],
        whyItMatters: "Portfolio piece. Reinforces DSA through building. Demonstrates both CS knowledge and web engineering simultaneously.",
    },
    {
        id: "P3", num: 3, title: "Gravity Simulation", subtitle: "C++ / OpenGL · N-Body Physics",
        start: "~Jun 2027", startDate: new Date(2027, 5, 1),
        track: "longterm", langs: ["C++", "GLSL", "GLM"], platform: "Desktop (Linux + Windows)",
        prereq: ["M1–M4 complete", "OpenGL foundations (M10)"], locked: true,
        description: "Real-time gravity simulation with Newton's law of gravitation, 3D sphere rendering, camera controls, and spacetime grid. Reference: cited YouTube repo (~635 lines).",
        milestones: ["2D gravity N-body", "3D sphere rendering", "Camera system", "Spacetime grid overlay"],
        whyItMatters: "Requires everything — OOP, linear algebra, physics, graphics programming. Demonstrates end-to-end C++ engineering capability.",
    },
    {
        id: "P4", num: 4, title: "Quantum Atom Simulation", subtitle: "C++ / OpenGL / Python Pipeline",
        start: "~Dec 2027", startDate: new Date(2027, 11, 1),
        track: "longterm", langs: ["C++", "GLSL", "Python"], platform: "Desktop (Linux + Windows)",
        prereq: ["P3 complete", "Python basics", "Probability theory"], locked: true,
        description: "Quantum mechanical electron orbital simulation using the Schrödinger equation, Laguerre/Legendre polynomials, CDF sampling, and real-time ray tracing. Reference: Atoms-main repo (~1,881 lines).",
        milestones: ["Bohr model visualization", "Wave function probability distribution", "Schrödinger orbital rendering", "Multithreaded ray tracing"],
        whyItMatters: "The most technically ambitious project in the plan. Requires advanced math, physics, graphics, and systems programming simultaneously.",
    },
];

// ─────────────────────────────────────────────
// SECTION 6 — PRACTICE TRACKS (6 total)
// Check 5: start dates match spec
// ─────────────────────────────────────────────
const PRACTICE_TRACKS = [
    { id: "PT1", name: "Competitive Programming", startDate: "June 17, 2026", start: new Date(2026, 5, 17), format: "Codeforces problems", frequency: "Daily, 30–45 min", status: "running", track: "practice", escalation: ["Div.3 A", "Div.3 B", "Div.3 C", "Div.3 D", "Div.2 A/B"], currentLevel: 0 },
    { id: "PT2", name: "Timer App (Project 1)", startDate: "July 1, 2026", start: new Date(2026, 6, 1), format: "Building in C++", frequency: "~1 hr/day", status: "not-started", track: "project", escalation: ["CLI version", "CPP Mode logic", "TUI (ncurses)", "Cross-platform"], currentLevel: 0 },
    { id: "PT3", name: "Math Track", startDate: "July 15, 2026", start: new Date(2026, 6, 15), format: "Topic study + CF math problems", frequency: "30–45 min/day", status: "not-started", track: "practice", escalation: ["Number theory", "Modular arith.", "Combinatorics", "Bit manipulation"], currentLevel: 0 },
    { id: "PT4", name: "Algorithm Visualizer (P2)", startDate: "~Aug 17, 2026", start: new Date(2026, 7, 17), format: "React project", frequency: "~1 hr/day", status: "not-started", track: "project", escalation: ["Bubble sort", "Merge sort", "Binary search", "BFS / DFS", "Deployed"], currentLevel: 0 },
    { id: "PT5", name: "Gravity Simulation (P3)", startDate: "~Jun 2027", start: new Date(2027, 5, 1), format: "C++ / OpenGL project", frequency: "Dedicated blocks", status: "locked", track: "longterm", escalation: ["2D gravity", "3D rendering", "Spacetime grid"], currentLevel: 0 },
    { id: "PT6", name: "Atoms Simulation (P4)", startDate: "~Dec 2027", start: new Date(2027, 11, 1), format: "C++ / OpenGL / Python", frequency: "Dedicated blocks", status: "locked", track: "longterm", escalation: ["Bohr model", "Wave model", "Schrödinger orbital"], currentLevel: 0 },
];

// ─────────────────────────────────────────────
// SECTION 7 — SCHOOL PREP BLOCKS (4 total)
// Check 4b: 5+5+2+1 = 13
// ─────────────────────────────────────────────
const SCHOOL_PREP_BLOCKS = [
    {
        id: "SP1", name: "Cisco / CCNA Foundation", days: 5, dateRange: "Aug 4–8", icon: "🌐",
        context: "Your entire 3rd year Cognate (both semesters) is Cisco CCNA. Walking in cold means Week 1 is disorienting instead of reinforcing. 5 days of prep converts your first class from a lecture of unfamiliar terms into a recognition exercise.",
        purpose: "CCNA is a globally recognized certification track. The material is not wasted on school — it's the foundation of a potentially valuable credential you can pursue independently after school.",
        reason: "OSI model, TCP/IP, IP addressing, and subnetting form the conceptual backbone of the entire CCNA curriculum. If those four things are familiar before class, everything else is detail on top. 5 days covers them at the right depth — class-ready, not certification-ready.",
        topics: ["OSI model: all 7 layers, what each does, why layered models exist", "TCP/IP model: 4 layers, how it maps to OSI, why TCP/IP is actually used", "IP addressing (IPv4): 32-bit structure, network vs host portion, classes A/B/C", "Subnetting: CIDR notation, subnet mask, network/broadcast address, host range — practice 5 problems", "Routers vs switches vs hubs: what each does, which OSI layer each operates at", "Basic Cisco IOS: CLI navigation, show commands, show ip interface brief", "VLANs: what they are, logical segmentation, basic VLAN configuration concept", "TCP vs UDP: connection-oriented vs connectionless, 3-way handshake"],
    },
    {
        id: "SP2", name: "Feedback & Control Systems", days: 5, dateRange: "Aug 9–13", icon: "⚙️",
        context: "CpE 20 is your most mathematically demanding 3rd year subject. It is built on Differential Equations and uses Laplace transforms as its primary analytical tool. This prep targets exactly what you need.",
        purpose: "Laplace transforms convert differential equations into algebra. If you understand what these concepts mean — not just how to mechanically apply them — you will understand why control systems work the way they do. That understanding connects to real engineering: PID controllers, servo systems, signal processing.",
        reason: "You don't need to re-derive the Laplace transform from first principles. 5 days of targeted review covers: s-domain conceptual clarity, the common transforms table, transfer function setup, first/second order response shapes, and block diagram algebra.",
        topics: ["Laplace transform: definition, what moving to s-domain accomplishes (DE → algebra)", "Common transform pairs table: e^(-at), sin(ωt), cos(ωt), step, impulse — memorize", "Transfer function: H(s) = Y(s)/X(s), how to read a block diagram", "First-order system response: time constant τ, step response shape, settling time", "Second-order system: natural frequency ωn, damping ratio ζ, response types", "Stability: poles in left half s-plane = stable, root locus concept", "Block diagram algebra: series, parallel, feedback reduction"],
    },
    {
        id: "SP3", name: "Logic Circuits Prep", days: 2, dateRange: "Aug 14–15", icon: "🔲",
        context: "CpE 17 uses no calculus — it's discrete mathematics applied to switching circuits. Your CpE 13 (Discrete Mathematics) from 2nd year is the closest prerequisite. This prep is lighter because the concepts are immediately graspable.",
        purpose: "Logic circuits connects to CpE 26 (Microprocessor) in 2nd semester and CpE 23 (HDL Introduction). Understanding gates helps you understand how a CPU is built at the hardware level.",
        reason: "The conceptual foundations (binary arithmetic, Boolean algebra, truth tables) can be built in 2 focused days. Karnaugh maps take practice but the concept is graspable quickly. Advanced circuit design is what the class will teach — you're building the vocabulary.",
        topics: ["Binary number system: counting in base 2, binary ↔ decimal ↔ hex conversion", "Hexadecimal: why hex exists (1 digit = 4 bits), reading memory addresses", "Boolean algebra: AND, OR, NOT, NAND, NOR, XOR — truth tables for each", "Boolean laws: De Morgan's theorems, distributive law, absorption", "Logic gate combinations: building complex logic from basic gates", "Karnaugh maps: 2-variable and 3-variable K-maps, SOP minimization"],
    },
    {
        id: "SP4", name: "Operating Systems Prep", days: 1, dateRange: "Aug 16", icon: "💻",
        context: "CpE 18 is the subject your C/C++ work most directly prepares you for. Pointers, memory allocation, stack vs heap, and compilation pipelines give you concrete mental anchors for every OS concept. This is a 1-day focused sprint — reading the first four chapters of OSTEP (free online, written for readers at your level).",
        purpose: "OS is one of the most career-relevant subjects in your 3rd year. Understanding processes, virtual memory, file systems, and concurrency is foundational to systems programming — and directly relevant to understanding how llama.cpp, Pi agent, and OpenCode interact with the OS beneath them.",
        reason: "One day of targeted reading establishes the conceptual vocabulary. OSTEP's introduction chapters are fast to read and exceptionally clear. Goal: enter CpE 18 knowing what a process is, what a system call is, and what virtual memory means. Class handles the depth. 1 focused day is achievable and sufficient.",
        topics: ["What an OS actually does: virtualization (CPU, memory), concurrency, persistence", "The process: what makes a program become a process, memory image contents", "System calls: user space vs kernel space, fork(), exec(), exit()", "Virtual memory: why every process thinks it has the whole address space, page tables", "OSTEP Chapters 1–4: read at ostep.org before class — clear, free, essential"],
    },
];

// ─────────────────────────────────────────────
// SECTION 8 — CROSS-REFERENCE (12 subjects)
// V2: CpE Elec 1 corrected to "5 days" (was "6 days" in some references)
// V2: CpE 24 footnote added (intentionally omitted)
// ─────────────────────────────────────────────
const CROSS_REF = [
    { code: "CpE 17", name: "Logic Circuits & Design", sem: "1st", modules: ["M9"], prep: "SP: 2 days Boolean/gates (Aug 14–15)" },
    { code: "CpE 18", name: "Operating Systems", sem: "1st", modules: ["M1", "M9"], prep: "M1 (memory model, pointers) + SP: OSTEP Ch.1–4 (Aug 16)" },
    { code: "CpE 19", name: "Data & Digital Comms", sem: "1st", modules: [], prep: "No specific module — school handles this" },
    { code: "CpE 20", name: "Feedback & Control Systems", sem: "1st", modules: ["M9"], prep: "SP: 5 days Laplace/transfer functions (Aug 9–13)" },
    { code: "CpE 21", name: "Mixed Signals", sem: "1st", modules: [], prep: "No specific module — school handles this" },
    { code: "CpE 22", name: "Drafting & Design", sem: "1st", modules: [], prep: "No prep needed — lab-based" },
    { code: "CpE Elec 1", name: "Cisco CCNA (Cognate)", sem: "1st", modules: ["M9"], prep: "SP: 5 days OSI/TCP/IP/subnetting (Aug 4–8)" },
    { code: "GEC 20", name: "Entrepreneurial Mind", sem: "1st", modules: [], prep: "No prep needed" },
    { code: "CpE 23", name: "HDL Introduction", sem: "2nd", modules: ["M9"], prep: "Logic Circuits (1st sem) provides foundation via M9 SP3" },
    { code: "CpE 25", name: "Computer Networks", sem: "2nd", modules: ["M9"], prep: "SP: Cisco prep (M9) + 1st sem Cisco Elective reinforcement" },
    { code: "CpE 26", name: "Microprocessor Systems", sem: "2nd", modules: ["M1"], prep: "M1 (C foundation, compilation pipeline, memory model)" },
    { code: "CpE 27", name: "Methods of Research", sem: "2nd", modules: [], prep: "Writing and structured thinking built throughout this plan" },
];

// ─────────────────────────────────────────────
// SECTION 9 — INTEGRITY CHECKS (9 checks)
// Runs against data constants before any render
// ─────────────────────────────────────────────
function runIntegrityChecks() {
    const checks = [];

    checks.push({
        id: "module-count", label: "Module count = 11", pass: MODULES.length === 11,
        detail: `${MODULES.length === 11 ? "✓" : "✗"} Found ${MODULES.length} modules`
    });

    const seq = ["M0", "M1", "M2", "M3", "M9"];
    let overlapOk = true, overlapMsg = "✓ No overlaps in sequential modules";
    for (let i = 0; i < seq.length - 1; i++) {
        const a = MODULES.find(m => m.id === seq[i]);
        const b = MODULES.find(m => m.id === seq[i + 1]);
        if (a && b && a.end >= b.start) {
            overlapOk = false;
            overlapMsg = `✗ ${a.id} end overlaps ${b.id} start`;
            break;
        }
    }
    checks.push({ id: "no-overlap", label: "No sequential module overlap", pass: overlapOk, detail: overlapMsg });

    checks.push({
        id: "week-count", label: "Week count = 10", pass: WEEKS.length === 10,
        detail: `${WEEKS.length === 10 ? "✓" : "✗"} Found ${WEEKS.length} weeks`
    });

    const badWeeks = WEEKS.filter(w => w.days.length !== 7).map(w => w.weekNum);
    checks.push({
        id: "week-days", label: "All weeks have 7 days", pass: badWeeks.length === 0,
        detail: badWeeks.length === 0 ? "✓ All 10 weeks have 7 day entries" : `✗ Bad weeks: ${badWeeks.join(", ")}`
    });

    const prepSum = SCHOOL_PREP_BLOCKS.reduce((s, b) => s + b.days, 0);
    const prepOk = prepSum === 13 && SCHOOL_PREP_BLOCKS[0].days === 5 && SCHOOL_PREP_BLOCKS[1].days === 5 && SCHOOL_PREP_BLOCKS[2].days === 2 && SCHOOL_PREP_BLOCKS[3].days === 1;
    checks.push({
        id: "school-prep", label: "School Prep = 13 days (5+5+2+1)", pass: prepOk,
        detail: `${prepOk ? "✓" : "✗"} Cisco:${SCHOOL_PREP_BLOCKS[0].days} F&C:${SCHOOL_PREP_BLOCKS[1].days} Logic:${SCHOOL_PREP_BLOCKS[2].days} OS:${SCHOOL_PREP_BLOCKS[3].days} = ${prepSum}`
    });

    const cp = PRACTICE_TRACKS.find(t => t.id === "PT1")?.start;
    const timer = PRACTICE_TRACKS.find(t => t.id === "PT2")?.start;
    const math = PRACTICE_TRACKS.find(t => t.id === "PT3")?.start;
    const datesOk = cp?.getTime() === new Date(2026, 5, 17).getTime() && timer?.getTime() === new Date(2026, 6, 1).getTime() && math?.getTime() === new Date(2026, 6, 15).getTime();
    checks.push({
        id: "practice-dates", label: "Practice start dates correct", pass: datesOk,
        detail: datesOk ? "✓ CP=Jun17, Timer=Jul1, Math=Jul15" : "✗ Start date mismatch"
    });

    const validTracks = ["primary", "practice", "schoolprep", "longterm"];
    const badTracks = MODULES.filter(m => !validTracks.includes(m.track)).map(m => m.id);
    checks.push({
        id: "track-validity", label: "All modules have valid track", pass: badTracks.length === 0,
        detail: badTracks.length === 0 ? "✓ All 11 modules have valid track types" : `✗ Invalid: ${badTracks.join(", ")}`
    });

    checks.push({
        id: "project-count", label: "Project count = 4", pass: PROJECTS.length === 4,
        detail: `${PROJECTS.length === 4 ? "✓" : "✗"} Found ${PROJECTS.length} projects`
    });

    const emptyTopics = MODULES.filter(m => !m.topics || m.topics.length === 0).map(m => m.id);
    const topicSum = MODULES.reduce((s, m) => s + m.topics.length, 0);
    checks.push({
        id: "topics-non-empty", label: "All modules have topics", pass: emptyTopics.length === 0,
        detail: emptyTopics.length === 0 ? `✓ ${topicSum} total topics across 11 modules` : `✗ Empty: ${emptyTopics.join(", ")}`
    });

    return checks;
}

// ─────────────────────────────────────────────
// SECTION 10 — HELPERS
// ─────────────────────────────────────────────
const TODAY = new Date(2026, 5, 7);

function getProgress(moduleId, topicCompletion) {
    const mod = MODULES.find(m => m.id === moduleId);
    if (!mod) return { done: 0, total: 0, pct: 0 };
    if (mod.checkable === false) return { done: 0, total: 0, pct: 0 };
    const comp = topicCompletion[moduleId] || {};
    const done = mod.topics.filter((_, i) => comp[i]).length;
    return { done, total: mod.topics.length, pct: mod.topics.length > 0 ? Math.round(done / mod.topics.length * 100) : 0 };
}

function computeModuleStatus(mod, topicCompletion) {
    const { done, total } = getProgress(mod.id, topicCompletion);
    if (total > 0 && done === total) return "complete";
    if (mod.track === "practice" || mod.track === "longterm") {
        if (!mod.start || mod.start > TODAY) return "not-started";
        return "running";
    }
    if (!mod.end) return mod.start <= TODAY ? "in-progress" : "not-started";
    if (mod.start <= TODAY && TODAY <= mod.end) return "in-progress";
    return "not-started";
}

function daysUntilSchool() {
    return Math.ceil((new Date(2026, 7, 17) - TODAY) / 86400000);
}

function cpActiveDays() {
    const cpStart = new Date(2026, 5, 17);
    return Math.max(0, Math.ceil((TODAY - cpStart) / 86400000));
}

function daysPct(start, totalDays) {
    return Math.min(100, Math.round(Math.max(0, (TODAY - start) / 86400000) / totalDays * 100));
}

// ─────────────────────────────────────────────
// SECTION 11 — UI PRIMITIVES
// ─────────────────────────────────────────────
function ModuleBadge({ id, track }) {
    const c = TC[track]?.badge || "bg-gray-100 text-gray-600";
    return (
        <span className={`inline-flex items-center justify-center rounded-lg text-xs font-bold flex-shrink-0 ${c}`}
            style={{ width: id.length > 2 ? 40 : 32, height: 32 }}>
            {id}
        </span>
    );
}

function StatusBadge({ status }) {
    const cfg = {
        "complete": { sym: "✅", label: "Complete", cls: "bg-green-50 text-green-700" },
        "in-progress": { sym: "🔄", label: "In Progress", cls: "bg-blue-50 text-blue-700" },
        "not-started": { sym: "⬜", label: "Not Started", cls: "bg-gray-100 text-gray-500" },
        "locked": { sym: "🔒", label: "Locked", cls: "bg-gray-100 text-gray-400" },
        "running": { sym: "⚡", label: "Running", cls: "bg-amber-50 text-amber-700" },
    };
    const c = cfg[status] || cfg["not-started"];
    return (
        <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium flex-shrink-0 ${c.cls}`}>
            <span>{c.sym}</span>{c.label}
        </span>
    );
}

function TrackPill({ track }) {
    const labels = { primary: "[P] Primary", practice: "[PT] Practice", schoolprep: "[SP] School Prep", longterm: "Long-Term", project: "Project" };
    const c = TC[track]?.pill || TC.primary.pill;
    return (
        <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium border ${c}`}>
            {labels[track] || track}
        </span>
    );
}

function ProgressBar({ done, total, track }) {
    const pct = total > 0 ? (done / total) * 100 : 0;
    const fill = TC[track]?.bar || "bg-indigo-500";
    return (
        <div className="flex items-center gap-2">
            <div className="flex-1 h-1 bg-gray-100 rounded-full overflow-hidden">
                <div className={`h-full rounded-full ${fill}`} style={{ width: `${pct}%`, transition: "width 0.3s ease" }} />
            </div>
            <span className="text-xs text-gray-400 tabular-nums" style={{ minWidth: 44, textAlign: "right" }}>{done} / {total}</span>
        </div>
    );
}

function Checkbox({ checked, onChange }) {
    return (
        <button onClick={onChange}
            className={`w-4 h-4 rounded-full border-2 flex-shrink-0 flex items-center justify-center transition-all duration-150 ${checked ? "bg-indigo-600 border-indigo-600" : "border-gray-300 hover:border-indigo-400"}`}>
            {checked && <Check size={9} color="white" strokeWidth={3} />}
        </button>
    );
}

// ─────────────────────────────────────────────
// SECTION 12 — SIDEBAR
// V2: name changed from LM to Cral
// ─────────────────────────────────────────────
function Sidebar({ activeView, setActiveView, integrityResults, onClose }) {
    const [intOpen, setIntOpen] = useState(false);
    const allPass = integrityResults.every(r => r.pass);
    const passCount = integrityResults.filter(r => r.pass).length;

    const nav = [
        { id: "overview", label: "Overview", Icon: LayoutDashboard },
        { id: "timeline", label: "Timeline", Icon: BarChart2 },
        { id: "calendar", label: "Calendar", Icon: Calendar },
        { id: "modules", label: "Modules", Icon: Package },
        { id: "practice", label: "Practice Track", Icon: Zap },
        { id: "projects", label: "Projects", Icon: Target },
        { id: "schoolprep", label: "School Prep", Icon: GraduationCap },
        { id: "crossref", label: "Cross-Reference", Icon: BookOpen },
    ];

    const phase1Pct = daysPct(new Date(2026, 5, 7), 50);

    return (
        <div style={{ width: 220, borderRight: "1px solid #e5e7eb", display: "flex", flexDirection: "column", flexShrink: 0, backgroundColor: "#f9fafb", height: "100vh", overflow: "auto" }}>
            <div className="p-4 border-b border-gray-200">
                <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center flex-shrink-0">
                        <Layers size={15} color="white" />
                    </div>
                    <div>
                        <div className="text-sm font-bold text-gray-900 leading-tight">Cral Master Plan</div>
                        <div className="text-xs text-gray-400">Jun 7 – Aug 17, 2026</div>
                    </div>
                </div>
            </div>

            <div className="flex-1 p-3 space-y-0.5">
                {nav.map(({ id, label, Icon }) => {
                    const active = activeView === id;
                    return (
                        <button key={id} onClick={() => { setActiveView(id); if (onClose) onClose(); }}
                            className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm text-left transition-colors duration-100 ${active ? "bg-indigo-50 text-indigo-700 font-semibold" : "text-gray-600 hover:bg-gray-100 hover:text-gray-800"}`}>
                            <Icon size={15} strokeWidth={active ? 2.5 : 1.75} />
                            {label}
                        </button>
                    );
                })}

                <div className="mt-4 p-3 rounded-xl border border-gray-200 bg-white">
                    <div className="text-xs text-gray-400 uppercase tracking-wider font-semibold mb-2">Current Phase</div>
                    <div className="flex items-center gap-2 mb-0.5">
                        <div className="w-2 h-2 rounded-full bg-blue-500" />
                        <div className="text-xs font-bold text-gray-800">Phase 1</div>
                    </div>
                    <div className="text-xs text-gray-500 mb-2">TESDA Concurrent</div>
                    <div className="h-1 bg-gray-100 rounded-full overflow-hidden">
                        <div className="h-full rounded-full bg-blue-500" style={{ width: `${phase1Pct}%`, transition: "width 0.3s" }} />
                    </div>
                    <div className="text-xs text-gray-400 mt-1.5 tabular-nums">Jun 7 – Jul 26, 2026</div>
                    <div className="text-xs font-semibold text-indigo-600 mt-1">{daysUntilSchool()} days to school</div>
                </div>
            </div>

            <div className="p-3 border-t border-gray-200">
                <button onClick={() => setIntOpen(o => !o)}
                    className="w-full flex items-center justify-between px-2 py-1.5 rounded-lg hover:bg-gray-100 transition-colors duration-100">
                    <div className="flex items-center gap-2">
                        <Shield size={13} className={allPass ? "text-green-500" : "text-red-500"} />
                        <span className="text-xs font-semibold text-gray-600">Integrity</span>
                        <span className={`text-xs font-bold ${allPass ? "text-green-600" : "text-red-600"}`}>{passCount}/{integrityResults.length}</span>
                    </div>
                    <ChevronDown size={12} className={`text-gray-400 transition-transform duration-150 ${intOpen ? "rotate-180" : ""}`} />
                </button>
                {intOpen && (
                    <div className="mt-2 space-y-1.5 max-h-64 overflow-y-auto">
                        {integrityResults.map(r => (
                            <div key={r.id} className="flex items-start gap-2 px-1">
                                <div className={`w-1.5 h-1.5 rounded-full mt-1 flex-shrink-0 ${r.pass ? "bg-green-500" : "bg-red-500"}`} />
                                <div>
                                    <div className={`text-xs font-semibold ${r.pass ? "text-gray-600" : "text-red-600"}`}>{r.label}</div>
                                    <div className="text-xs text-gray-400 leading-relaxed">{r.detail}</div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}

// ─────────────────────────────────────────────
// SECTION 13 — OVERVIEW VIEW
// V2: CP Active stat (replaces Active Phase), hardware card added
// ─────────────────────────────────────────────
function OverviewView({ topicCompletion, setSelectedItem, setActiveView }) {
    const [hwOpen, setHwOpen] = useState(false);

    const checkableModules = MODULES.filter(m => m.checkable !== false);
    const totalTopics = checkableModules.reduce((s, m) => s + m.topics.length, 0);
    const doneTopics = checkableModules.reduce((s, m) => {
        const comp = topicCompletion[m.id] || {};
        return s + Object.values(comp).filter(Boolean).length;
    }, 0);
    const completeMods = MODULES.filter(m => {
        const { done, total } = getProgress(m.id, topicCompletion);
        return done === total && total > 0;
    }).length;

    const cpDays = cpActiveDays();
    const stats = [
        { label: "Days to School", value: daysUntilSchool(), color: "text-indigo-600", bg: "bg-indigo-50 border-indigo-100" },
        { label: "Modules Done", value: `${completeMods}/11`, color: "text-green-600", bg: "bg-green-50 border-green-100" },
        { label: "Topics Done", value: `${doneTopics}/${totalTopics}`, color: "text-blue-600", bg: "bg-blue-50 border-blue-100" },
        { label: cpDays > 0 ? "CP Active" : "CP Starts", value: cpDays > 0 ? `${cpDays}d` : "Jun 17", color: "text-amber-600", bg: "bg-amber-50 border-amber-100" },
    ];

    const thisWeek = WEEKS[0];
    const currentMod = MODULES.find(m => m.id === "M0");

    return (
        <div className="p-6" style={{ maxWidth: 760 }}>
            <div className="mb-6">
                <h1 className="text-2xl font-bold text-gray-900">Overview</h1>
                <p className="text-sm text-gray-500 mt-0.5">Cral Learning Master Plan · BSCpE 3rd Year · BUPC</p>
            </div>

            <div className="bg-white border border-gray-200 rounded-2xl p-5 mb-4 shadow-sm">
                <div className="flex items-start justify-between gap-4">
                    <div>
                        <div className="text-xs text-gray-400 uppercase tracking-wider font-semibold mb-1">Today</div>
                        <div className="text-xl font-bold text-gray-900">Sunday, June 7, 2026</div>
                        <div className="text-sm text-gray-500 mt-0.5">Phase 1 · Day 1 of 50 · TESDA starts tomorrow (Mon Jun 8)</div>
                    </div>
                    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-blue-50 text-blue-700 rounded-full text-xs font-bold flex-shrink-0">
                        📡 TESDA Concurrent
                    </span>
                </div>
                {currentMod && (
                    <div className="mt-4 pt-4 border-t border-gray-100">
                        <div className="text-xs text-gray-400 uppercase tracking-wider font-semibold mb-2">Today's Primary Track</div>
                        <div className="flex items-center gap-3">
                            <ModuleBadge id={currentMod.id} track={currentMod.track} />
                            <div>
                                <div className="text-sm font-semibold text-gray-800">{currentMod.title}</div>
                                <div className="text-xs text-gray-500 mt-0.5">{thisWeek.days[0].primary}</div>
                            </div>
                        </div>
                    </div>
                )}
            </div>

            <div className="grid grid-cols-4 gap-3 mb-4">
                {stats.map(s => (
                    <div key={s.label} className={`${s.bg} rounded-xl p-4 border`}>
                        <div className={`text-xl font-bold tabular-nums ${s.color}`}>{s.value}</div>
                        <div className="text-xs text-gray-500 mt-1">{s.label}</div>
                    </div>
                ))}
            </div>

            <div className="bg-white border border-gray-200 rounded-2xl p-5 mb-4 shadow-sm">
                <div className="flex items-center justify-between mb-3">
                    <div className="text-sm font-bold text-gray-800">This Week — {thisWeek.label}</div>
                    <button onClick={() => setActiveView("calendar")}
                        className="text-xs text-indigo-600 hover:text-indigo-700 flex items-center gap-1 font-medium">
                        Full calendar <ChevronRight size={12} />
                    </button>
                </div>
                <div className="space-y-1">
                    {thisWeek.days.map((d, i) => (
                        <button key={i} onClick={() => setSelectedItem({ type: "day", weekIdx: 0, dayIdx: i })}
                            className={`w-full flex items-start gap-3 p-2 rounded-lg text-left transition-colors duration-100 ${d.date === "Jun 7" ? "bg-indigo-50" : "hover:bg-gray-50"}`}>
                            <span className="text-xs text-gray-400 w-7 flex-shrink-0 pt-0.5 font-mono">{d.day}</span>
                            <span className="text-xs text-gray-400 w-10 flex-shrink-0 pt-0.5 tabular-nums">{d.date}</span>
                            <div className="flex-1 min-w-0">
                                <div className="text-xs font-medium text-gray-700 truncate">{d.primary}</div>
                                {d.practice && <div className="text-xs text-green-600 mt-0.5 truncate">{d.practice}</div>}
                            </div>
                            {d.notes && <span className="text-xs text-amber-600 flex-shrink-0">{d.notes}</span>}
                        </button>
                    ))}
                </div>
            </div>

            <div className="bg-gray-50 border border-gray-200 rounded-xl p-4 mb-3">
                <div className="text-xs text-gray-400 uppercase tracking-wider font-semibold mb-2">AI Usage Policy</div>
                <p className="text-sm text-gray-600 leading-relaxed">
                    Claude as tutor <strong className="text-gray-800">only</strong>. Never write code on your behalf.
                    Attempt all problems independently for <strong className="text-gray-800">minimum 10–15 minutes</strong> before asking.
                </p>
            </div>

            <div className="bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm">
                <button onClick={() => setHwOpen(o => !o)}
                    className="w-full flex items-center justify-between px-4 py-3 hover:bg-gray-50 transition-colors duration-100">
                    <div className="flex items-center gap-2">
                        <Cpu size={14} className="text-gray-400" />
                        <span className="text-xs font-bold text-gray-700">Hardware — Lenovo Legion 5 Pro</span>
                    </div>
                    <ChevronDown size={13} className={`text-gray-400 transition-transform duration-150 ${hwOpen ? "rotate-180" : ""}`} />
                </button>
                {hwOpen && (
                    <div className="px-4 pb-4 border-t border-gray-100">
                        <div className="mt-3 space-y-2">
                            {HARDWARE_SPEC.map(row => (
                                <div key={row.label} className="flex items-start gap-3">
                                    <span className="text-xs font-bold text-gray-400 w-10 flex-shrink-0 pt-0.5">{row.label}</span>
                                    <span className="text-xs text-gray-700 leading-relaxed">{row.value}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}

// ─────────────────────────────────────────────
// SECTION 14 — TIMELINE / GANTT VIEW
// ─────────────────────────────────────────────
function TimelineView() {
    const PLAN_START = new Date(2026, 5, 7);
    const TOTAL = 71;
    const pct = (d, dur) => ({ left: `${Math.max(0, (d - PLAN_START) / 86400000) / TOTAL * 100}%`, width: `${dur / TOTAL * 100}%` });
    const todayPct = `${Math.max(0, (TODAY - PLAN_START) / 86400000) / TOTAL * 100}%`;

    const phases = [
        { label: "Phase 1", name: "TESDA Concurrent", d: new Date(2026, 5, 7), dur: 50, hex: "#3b82f6", bg: "#dbeafe" },
        { label: "Phase 2", name: "Post-TESDA Window", d: new Date(2026, 6, 27), dur: 8, hex: "#22c55e", bg: "#dcfce7" },
        { label: "Phase 3", name: "School Prep", d: new Date(2026, 7, 4), dur: 13, hex: "#f59e0b", bg: "#fef3c7" },
        { label: "Phase 4", name: "School Starts →", d: new Date(2026, 7, 17), dur: 1, hex: "#8b5cf6", bg: "#ede9fe" },
    ];
    const modBars = [
        { label: "M0", d: new Date(2026, 5, 7), dur: 3, hex: "#3b82f6" },
        { label: "M1", d: new Date(2026, 5, 10), dur: 21, hex: "#3b82f6" },
        { label: "M2", d: new Date(2026, 6, 1), dur: 14, hex: "#3b82f6" },
        { label: "M3", d: new Date(2026, 6, 15), dur: 20, hex: "#3b82f6" },
        { label: "M9", d: new Date(2026, 7, 4), dur: 13, hex: "#f59e0b" },
    ];
    const pracBars = [
        { label: "CP (Codeforces)", d: new Date(2026, 5, 17), dur: 61, hex: "#22c55e" },
        { label: "Timer App", d: new Date(2026, 6, 1), dur: 47, hex: "#ec4899" },
        { label: "Math Track", d: new Date(2026, 6, 15), dur: 33, hex: "#22c55e" },
    ];
    const months = [
        { label: "Jun 2026", d: new Date(2026, 5, 7) },
        { label: "Jul 2026", d: new Date(2026, 6, 1) },
        { label: "Aug 2026", d: new Date(2026, 7, 1) },
    ];

    function Lane({ children, h = 32 }) {
        return (
            <div className="relative rounded-lg bg-gray-50" style={{ height: h }}>
                {children}
                <div className="absolute top-0 bottom-0 w-px z-10" style={{ left: todayPct, backgroundColor: "#ef4444" }} />
            </div>
        );
    }

    return (
        <div className="p-6">
            <h1 className="text-2xl font-bold text-gray-900 mb-1">Timeline</h1>
            <p className="text-sm text-gray-500 mb-5">Jun 7 – Aug 17, 2026 · 71 days · 4 phases</p>

            <div className="bg-white border border-gray-200 rounded-2xl p-5 shadow-sm mb-4">
                <div className="relative mb-3" style={{ height: 18 }}>
                    {months.map(m => (
                        <div key={m.label} className="absolute text-xs text-gray-400 font-medium"
                            style={{ left: `${Math.max(0, (m.d - PLAN_START) / 86400000) / TOTAL * 100}%` }}>{m.label}</div>
                    ))}
                    <div className="absolute text-xs text-red-500 font-semibold" style={{ left: todayPct, transform: "translateX(-50%)" }}>Today</div>
                </div>

                <div className="text-xs text-gray-400 uppercase tracking-wider font-semibold mb-1.5">Phases</div>
                <Lane h={36}>
                    {phases.map(p => (
                        <div key={p.label} className="absolute h-full flex items-center overflow-hidden rounded-md"
                            style={{ ...pct(p.d, p.dur), backgroundColor: p.bg, border: `1.5px solid ${p.hex}` }}>
                            <span className="text-xs font-bold px-2 truncate" style={{ color: p.hex }}>{p.label}</span>
                        </div>
                    ))}
                </Lane>

                <div className="text-xs text-gray-400 uppercase tracking-wider font-semibold mt-3 mb-1.5">Primary Modules</div>
                <Lane h={32}>
                    {modBars.map(m => (
                        <div key={m.label} className="absolute h-full flex items-center justify-center rounded"
                            style={{ ...pct(m.d, m.dur), backgroundColor: m.hex + "28", border: `1.5px solid ${m.hex}` }}>
                            <span className="text-xs font-bold" style={{ color: m.hex }}>{m.label}</span>
                        </div>
                    ))}
                </Lane>

                <div className="text-xs text-gray-400 uppercase tracking-wider font-semibold mt-3 mb-1.5">Practice Tracks</div>
                <div className="space-y-1.5">
                    {pracBars.map((p, i) => (
                        <Lane key={i} h={26}>
                            <div className="absolute h-full flex items-center rounded"
                                style={{ ...pct(p.d, p.dur), backgroundColor: p.hex + "28", border: `1.5px solid ${p.hex}` }}>
                                <span className="text-xs font-semibold px-2 truncate" style={{ color: p.hex }}>{p.label}</span>
                            </div>
                        </Lane>
                    ))}
                </div>

                <div className="mt-3 flex items-center gap-4 text-xs text-gray-400">
                    <div className="flex items-center gap-1.5"><div className="w-4 h-px bg-red-500" /><span>Today (Jun 7)</span></div>
                    <div className="flex items-center gap-1.5"><div className="w-3 h-3 rounded border-2 border-blue-500 bg-blue-100" /><span>Primary</span></div>
                    <div className="flex items-center gap-1.5"><div className="w-3 h-3 rounded border-2 border-amber-500 bg-amber-100" /><span>School Prep</span></div>
                    <div className="flex items-center gap-1.5"><div className="w-3 h-3 rounded border-2 border-green-500 bg-green-100" /><span>Practice</span></div>
                </div>
            </div>

            <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-sm">
                <div className="px-5 py-3 border-b border-gray-100">
                    <div className="text-sm font-bold text-gray-800">Phase Overview</div>
                </div>
                <table className="w-full text-sm">
                    <thead>
                        <tr className="bg-gray-50">
                            {["Phase", "Name", "Dates", "Days", "Primary", "Key Event"].map(h => (
                                <th key={h} className="px-4 py-2.5 text-left text-xs font-bold text-gray-400 uppercase tracking-wider">{h}</th>
                            ))}
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                        {[
                            { ph: "1", name: "TESDA Concurrent", dates: "Jun 7 – Jul 26", days: "50", primary: "M0,M1,M2,M3↑", key: "TESDA ends ~Jul 26", dot: "bg-blue-500" },
                            { ph: "2", name: "Post-TESDA Free Window", dates: "Jul 27 – Aug 3", days: "8", primary: "M3↓", key: "Full days available", dot: "bg-green-500" },
                            { ph: "3", name: "School Prep Block", dates: "Aug 4 – Aug 16", days: "13", primary: "Module 9 (SP)", key: "School starts ~Aug 17", dot: "bg-amber-500" },
                            { ph: "4+", name: "School Year + Long-Term", dates: "Aug 17, 2026+", days: "∞", primary: "M4 → M10", key: "3rd Year CpE begins", dot: "bg-violet-500" },
                        ].map(r => (
                            <tr key={r.ph} className="hover:bg-gray-50 transition-colors duration-100">
                                <td className="px-4 py-3"><div className="flex items-center gap-2"><div className={`w-2 h-2 rounded-full ${r.dot}`} /><span className="font-bold text-gray-700">{r.ph}</span></div></td>
                                <td className="px-4 py-3 text-gray-700 font-medium">{r.name}</td>
                                <td className="px-4 py-3 text-gray-500 tabular-nums text-xs">{r.dates}</td>
                                <td className="px-4 py-3 text-gray-600 font-bold tabular-nums">{r.days}</td>
                                <td className="px-4 py-3 font-mono text-xs text-gray-600">{r.primary}</td>
                                <td className="px-4 py-3 text-xs text-gray-500">{r.key}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

// ─────────────────────────────────────────────
// SECTION 15 — CALENDAR VIEW
// V2 UI addition: week view / grid view toggle
// ─────────────────────────────────────────────
function cellColors(d) {
    if (!d || !d.primary) return { bg: "#ffffff", border: "#e5e7eb" };
    if (d.primary.includes("SCHOOL")) return { bg: "#f5f3ff", border: "#8b5cf6" };
    if (d.primary.includes("SP:")) return { bg: "#fffbeb", border: "#f59e0b" };
    if (d.primary.includes("REST")) return { bg: "#f9fafb", border: "#d1d5db" };
    return { bg: "#eff6ff", border: "#3b82f6" };
}

function abbrev(text, len) {
    if (!text) return "";
    const t = text.replace(/^[🏫✅🔄]\s*/, "").replace(/^(M\d+\s+D\d+\s*[—\-]\s*|SP:\s+(?:F&C|Logic|OS|Cisco|CISCO)\s+D\d+\s*[—\-]\s*)/i, "").trim();
    return t.length > len ? t.slice(0, len - 1) + "…" : t;
}

function WeekView({ weekIdx, setWeekIdx, allWeeks, setSelectedItem }) {
    const week = allWeeks[weekIdx];
    return (
        <>
            <div className="flex items-center gap-3 mb-4">
                <button onClick={() => setWeekIdx(w => Math.max(0, w - 1))} disabled={weekIdx === 0}
                    className="p-2 rounded-lg border border-gray-200 hover:bg-gray-50 text-gray-500 disabled:opacity-30 transition-colors duration-100">
                    <ChevronRight size={14} style={{ transform: "rotate(180deg)" }} />
                </button>
                <div className="flex-1 text-center">
                    <span className="text-sm font-bold text-gray-800">
                        {week.weekNum === "Final" ? "Final Prep" : `Week ${week.weekNum}`} — {week.label}
                    </span>
                    <span className="text-xs text-gray-400 ml-2">· {week.phaseLabel}</span>
                </div>
                <button onClick={() => setWeekIdx(w => Math.min(allWeeks.length - 1, w + 1))} disabled={weekIdx === allWeeks.length - 1}
                    className="p-2 rounded-lg border border-gray-200 hover:bg-gray-50 text-gray-500 disabled:opacity-30 transition-colors duration-100">
                    <ChevronRight size={14} />
                </button>
            </div>

            <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-sm">
                <div style={{ display: "grid", gridTemplateColumns: `repeat(${week.days.length}, 1fr)`, borderBottom: "1px solid #f3f4f6" }}>
                    {week.days.map((d, i) => (
                        <div key={i} className="px-3 py-2 text-xs font-semibold text-gray-400 uppercase tracking-wider text-center"
                            style={{ borderRight: i < week.days.length - 1 ? "1px solid #f3f4f6" : "none" }}>{d.day}</div>
                    ))}
                </div>
                <div style={{ display: "grid", gridTemplateColumns: `repeat(${week.days.length}, 1fr)` }}>
                    {week.days.map((d, i) => {
                        const isToday = d.date === "Jun 7";
                        const { bg, border } = cellColors(d);
                        return (
                            <button key={i} onClick={() => setSelectedItem({ type: "day", weekIdx, dayIdx: i })}
                                className={`p-3 text-left cursor-pointer transition-colors duration-100 ${isToday ? "bg-indigo-50" : "hover:bg-gray-50"}`}
                                style={{ minHeight: 100, borderRight: i < week.days.length - 1 ? "1px solid #f3f4f6" : "none", display: "block" }}>
                                <div className={`inline-flex items-center justify-center w-6 h-6 rounded-full text-xs font-bold mb-2 ${isToday ? "bg-indigo-600 text-white" : "text-gray-400"}`}>
                                    {d.date.split(" ")[1]}
                                </div>
                                {d.primary && (
                                    <div className="text-xs p-1.5 rounded mb-1 border-l-2 leading-tight text-gray-700"
                                        style={{ backgroundColor: bg, borderLeftColor: border }}>{d.primary}</div>
                                )}
                                {d.practice && (
                                    <div className="text-xs p-1 rounded leading-tight text-green-700 border-l-2"
                                        style={{ backgroundColor: "#f0fdf4", borderLeftColor: "#22c55e" }}>{d.practice}</div>
                                )}
                                {d.notes && <div className="text-xs text-amber-600 mt-1 leading-tight font-medium">{d.notes}</div>}
                            </button>
                        );
                    })}
                </div>
            </div>

            <div className="flex items-center justify-center gap-1.5 mt-4">
                {allWeeks.map((_, i) => (
                    <button key={i} onClick={() => setWeekIdx(i)}
                        className={`rounded-full transition-all duration-150 ${i === weekIdx ? "bg-indigo-600" : "bg-gray-300 hover:bg-gray-400"}`}
                        style={{ width: i === weekIdx ? 16 : 8, height: 8 }} />
                ))}
            </div>
        </>
    );
}

function GridView({ allWeeks, setSelectedItem }) {
    const dayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
    const colTemplate = "52px repeat(7, 1fr)";

    return (
        <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-sm">
            {/* Header */}
            <div style={{ display: "grid", gridTemplateColumns: colTemplate, gap: 1, backgroundColor: "#f3f4f6", borderBottom: "1px solid #e5e7eb" }}>
                <div className="bg-white px-2 py-2" />
                {dayNames.map(d => (
                    <div key={d} className="bg-white text-center py-2 text-xs font-bold text-gray-400 uppercase tracking-wider">{d}</div>
                ))}
            </div>

            {/* Week rows */}
            <div style={{ display: "flex", flexDirection: "column", gap: 1, backgroundColor: "#f3f4f6" }}>
                {allWeeks.map((week, wi) => (
                    <div key={wi} style={{ display: "grid", gridTemplateColumns: colTemplate, gap: 1 }}>
                        {/* Week label */}
                        <div className="bg-white flex flex-col items-center justify-center px-1 py-2">
                            <span className="text-xs font-bold text-gray-500">
                                {week.weekNum === "Final" ? "Fin" : `W${week.weekNum}`}
                            </span>
                            <span className="text-gray-400 tabular-nums" style={{ fontSize: 9 }}>
                                {week.label.split("–")[0].trim()}
                            </span>
                        </div>

                        {/* Day cells */}
                        {week.days.map((d, di) => {
                            const { bg, border } = cellColors(d);
                            const isToday = d.date === "Jun 7";
                            return (
                                <button
                                    key={di}
                                    onClick={() => setSelectedItem({ type: "day", weekIdx: wi, dayIdx: di })}
                                    className="text-left transition-all duration-100 hover:opacity-90 active:opacity-75"
                                    style={{ backgroundColor: bg, borderLeft: `3px solid ${border}`, minHeight: 62, padding: "5px 7px" }}
                                >
                                    <div className={`text-xs font-bold mb-0.5 tabular-nums ${isToday ? "text-indigo-600" : "text-gray-500"}`}>
                                        {d.date.split(" ")[1]}
                                    </div>
                                    <div className="leading-tight text-gray-700 overflow-hidden" style={{ fontSize: 10, maxHeight: 24 }}>
                                        {abbrev(d.primary, 22)}
                                    </div>
                                    {d.practice && (
                                        <div className="mt-0.5" style={{ fontSize: 9, color: "#16a34a", lineHeight: 1.3 }}>⚡</div>
                                    )}
                                </button>
                            );
                        })}

                        {/* Empty cells for final row */}
                        {Array.from({ length: 7 - week.days.length }).map((_, i) => (
                            <div key={`e${i}`} className="bg-white" style={{ minHeight: 62 }} />
                        ))}
                    </div>
                ))}
            </div>

            {/* Legend */}
            <div className="px-4 py-3 border-t border-gray-100 bg-gray-50 flex items-center gap-4 flex-wrap">
                {[
                    { color: "#3b82f6", label: "Primary" },
                    { color: "#f59e0b", label: "School Prep" },
                    { color: "#8b5cf6", label: "School Start" },
                    { color: "#d1d5db", label: "Rest" },
                ].map(l => (
                    <div key={l.label} className="flex items-center gap-1.5">
                        <div className="w-2.5 h-2.5 rounded-sm border-l-2" style={{ backgroundColor: l.color + "22", borderLeftColor: l.color }} />
                        <span className="text-xs text-gray-500">{l.label}</span>
                    </div>
                ))}
                <div className="flex items-center gap-1.5 ml-auto">
                    <span className="text-xs text-gray-400">⚡ = Practice track active</span>
                </div>
            </div>
        </div>
    );
}

function CalendarView({ setSelectedItem }) {
    const [weekIdx, setWeekIdx] = useState(0);
    const [viewMode, setViewMode] = useState("week");
    const allWeeks = [...WEEKS, { weekNum: "Final", label: "Aug 16–17", phaseLabel: "Final Prep + School Starts", days: FINAL_DAYS }];

    return (
        <div className="p-6">
            <div className="flex items-center justify-between mb-5">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">Calendar</h1>
                    <p className="text-sm text-gray-500">Pre-school period · 10 weeks + final prep · click any day for detail</p>
                </div>
                <div className="flex items-center gap-1 bg-gray-100 p-1 rounded-lg flex-shrink-0">
                    <button onClick={() => setViewMode("week")}
                        className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-all duration-150 ${viewMode === "week" ? "bg-white text-gray-800 shadow-sm" : "text-gray-500 hover:text-gray-700"}`}>
                        Week
                    </button>
                    <button onClick={() => setViewMode("grid")}
                        className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-all duration-150 ${viewMode === "grid" ? "bg-white text-gray-800 shadow-sm" : "text-gray-500 hover:text-gray-700"}`}>
                        Grid
                    </button>
                </div>
            </div>

            {viewMode === "week"
                ? <WeekView weekIdx={weekIdx} setWeekIdx={setWeekIdx} allWeeks={allWeeks} setSelectedItem={setSelectedItem} />
                : <GridView allWeeks={allWeeks} setSelectedItem={setSelectedItem} />
            }
        </div>
    );
}

// ─────────────────────────────────────────────
// SECTION 16 — MODULES VIEW
// ─────────────────────────────────────────────
function ModulesView({ topicCompletion, setSelectedItem }) {
    const groups = [
        { label: "Phase 1 — TESDA Concurrent (Jun 7 – Jul 26)", ids: ["M0", "M1", "M2", "M3", "M5", "M6"] },
        { label: "Phase 3 — School Prep Block (Aug 4–16)", ids: ["M9"] },
        { label: "Phase 4+ — School Year & Long-Term (Aug 17+)", ids: ["M4", "M7", "M8", "M10"] },
    ];
    return (
        <div className="p-6">
            <h1 className="text-2xl font-bold text-gray-900 mb-1">Modules</h1>
            <p className="text-sm text-gray-500 mb-6">11 modules across 4 phases · click any module for full detail</p>
            {groups.map(g => (
                <div key={g.label} className="mb-6">
                    <div className="flex items-center gap-3 mb-3">
                        <div className="h-px flex-1 bg-gray-200" />
                        <span className="text-xs font-bold text-gray-400 uppercase tracking-wider px-2">{g.label}</span>
                        <div className="h-px flex-1 bg-gray-200" />
                    </div>
                    <div className="space-y-2">
                        {g.ids.map(mid => {
                            const mod = MODULES.find(m => m.id === mid);
                            if (!mod) return null;
                            const { done, total } = getProgress(mid, topicCompletion);
                            const status = computeModuleStatus(mod, topicCompletion);
                            return (
                                <button key={mid} onClick={() => setSelectedItem({ type: "module", id: mid })}
                                    className="w-full bg-white border border-gray-200 rounded-xl p-4 hover:border-indigo-200 hover:shadow-sm transition-all duration-150 text-left group">
                                    <div className="flex items-start gap-3">
                                        <ModuleBadge id={mod.id} track={mod.track} />
                                        <div className="flex-1 min-w-0">
                                            <div className="flex items-center justify-between gap-2 mb-0.5">
                                                <div className="text-sm font-bold text-gray-800 truncate">{mod.title}</div>
                                                <StatusBadge status={status} />
                                            </div>
                                            <div className="flex items-center gap-2 mb-2.5 flex-wrap">
                                                <span className="text-xs text-gray-400 tabular-nums">{mod.dateStr}</span>
                                                <span className="text-gray-200">·</span>
                                                <span className="text-xs text-gray-400">{mod.duration}</span>
                                                <span className="text-gray-200">·</span>
                                                <TrackPill track={mod.track} />
                                            </div>
                                            {mod.checkable !== false
                                                ? <ProgressBar done={done} total={total} track={mod.track} />
                                                : <div className="text-xs text-green-600 font-semibold">⚡ Ongoing habit track</div>
                                            }
                                        </div>
                                        <ChevronRight size={14} className="text-gray-300 group-hover:text-indigo-400 mt-1 flex-shrink-0 transition-colors duration-100" />
                                    </div>
                                </button>
                            );
                        })}
                    </div>
                </div>
            ))}
        </div>
    );
}

// ─────────────────────────────────────────────
// SECTION 17 — PRACTICE TRACK VIEW
// ─────────────────────────────────────────────
function PracticeView() {
    return (
        <div className="p-6">
            <h1 className="text-2xl font-bold text-gray-900 mb-1">Practice Track</h1>
            <p className="text-sm text-gray-500 mb-6">6 tracks · habit-based daily sessions · escalating difficulty</p>
            <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-sm">
                <table className="w-full text-sm">
                    <thead>
                        <tr className="bg-gray-50 border-b border-gray-200">
                            {["Track", "Start Date", "Format", "Frequency", "Status", "Escalation Path"].map(h => (
                                <th key={h} className="px-4 py-3 text-left text-xs font-bold text-gray-400 uppercase tracking-wider">{h}</th>
                            ))}
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                        {PRACTICE_TRACKS.map(pt => {
                            const hex = TC[pt.track]?.hex || "#6b7280";
                            return (
                                <tr key={pt.id} className="hover:bg-gray-50 transition-colors duration-100">
                                    <td className="px-4 py-4">
                                        <div className="flex items-center gap-2.5">
                                            <div className="w-1 h-8 rounded-full flex-shrink-0" style={{ backgroundColor: hex }} />
                                            <span className="font-semibold text-gray-800 text-xs">{pt.name}</span>
                                        </div>
                                    </td>
                                    <td className="px-4 py-4 text-xs text-gray-500 tabular-nums">{pt.startDate}</td>
                                    <td className="px-4 py-4 text-xs text-gray-500">{pt.format}</td>
                                    <td className="px-4 py-4 text-xs text-gray-500">{pt.frequency}</td>
                                    <td className="px-4 py-4"><StatusBadge status={pt.status} /></td>
                                    <td className="px-4 py-4">
                                        <div className="flex items-center gap-1 flex-wrap">
                                            {pt.escalation.map((step, i) => (
                                                <div key={i} className="flex items-center gap-1">
                                                    <span className={`text-xs px-1.5 py-0.5 rounded font-medium ${i === pt.currentLevel ? "text-indigo-700 bg-indigo-100" : "text-gray-400"}`}>{step}</span>
                                                    {i < pt.escalation.length - 1 && <ArrowRight size={9} className="text-gray-300" />}
                                                </div>
                                            ))}
                                        </div>
                                    </td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

// ─────────────────────────────────────────────
// SECTION 18 — PROJECTS VIEW
// ─────────────────────────────────────────────
function ProjectsView() {
    return (
        <div className="p-6">
            <h1 className="text-2xl font-bold text-gray-900 mb-1">Projects</h1>
            <p className="text-sm text-gray-500 mb-6">4 projects · progressive complexity · Jul 2026 → Dec 2027</p>
            <div className="grid grid-cols-2 gap-4">
                {PROJECTS.map(p => (
                    <div key={p.id} className={`bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-sm ${p.locked ? "opacity-60" : ""}`}>
                        <div className="h-1 bg-pink-500" />
                        <div className="p-5">
                            <div className="flex items-start justify-between mb-3">
                                <div>
                                    <div className="text-xs font-bold text-pink-600 uppercase tracking-wider mb-0.5">Project {p.num}</div>
                                    <div className="text-base font-bold text-gray-900">{p.title}</div>
                                    <div className="text-xs text-gray-500">{p.subtitle}</div>
                                </div>
                                {p.locked && (
                                    <div className="flex items-center gap-1 px-2 py-1 bg-gray-100 rounded-lg flex-shrink-0">
                                        <Lock size={10} className="text-gray-400" /><span className="text-xs text-gray-400 font-medium">Locked</span>
                                    </div>
                                )}
                            </div>
                            <div className="flex flex-wrap gap-1 mb-3">
                                {p.langs.map(l => <span key={l} className="text-xs px-2 py-0.5 bg-gray-100 text-gray-600 rounded-md font-semibold">{l}</span>)}
                                <span className="text-xs px-2 py-0.5 bg-gray-50 text-gray-400 rounded-md border border-gray-200">{p.platform}</span>
                            </div>
                            <div className="flex items-center gap-1.5 text-xs text-gray-400 mb-3">
                                <Clock size={11} /><span>Starts {p.start}</span>
                            </div>
                            <p className="text-xs text-gray-600 leading-relaxed mb-4">{p.description}</p>
                            <div className="mb-4">
                                <div className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Milestones</div>
                                <div className="space-y-1.5">
                                    {p.milestones.map((m, i) => (
                                        <div key={i} className="flex items-center gap-2">
                                            <div className="w-5 h-5 rounded-full border-2 border-gray-200 flex-shrink-0 flex items-center justify-center">
                                                <span className="text-xs text-gray-300 font-bold">{i + 1}</span>
                                            </div>
                                            <span className="text-xs text-gray-600">{m}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                            <div className="p-3 bg-gray-50 rounded-xl">
                                <div className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Why it matters</div>
                                <p className="text-xs text-gray-600 leading-relaxed">{p.whyItMatters}</p>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

// ─────────────────────────────────────────────
// SECTION 19 — SCHOOL PREP VIEW
// V2: removed amber discrepancy note (calendar corrected in V2)
// ─────────────────────────────────────────────
function SchoolPrepView({ topicCompletion, onTopicToggle }) {
    const [openBlock, setOpenBlock] = useState(null);

    return (
        <div className="p-6">
            <h1 className="text-2xl font-bold text-gray-900 mb-1">School Prep Block</h1>
            <p className="text-sm text-gray-500 mb-5">Module 9 · Aug 4–16, 2026 · 13 days · [SP] School Prep track</p>

            <div className="space-y-3">
                {SCHOOL_PREP_BLOCKS.map((block, bi) => {
                    const offset = SCHOOL_PREP_BLOCKS.slice(0, bi).reduce((s, b) => s + b.topics.length, 0);
                    const done = block.topics.filter((_, ti) => topicCompletion["M9"]?.[offset + ti]).length;
                    const isOpen = openBlock === block.id;
                    return (
                        <div key={block.id} className="bg-white border border-amber-200 rounded-2xl overflow-hidden shadow-sm">
                            <div className="h-1 bg-amber-400" />
                            <div className="p-5">
                                <button className="w-full text-left" onClick={() => setOpenBlock(isOpen ? null : block.id)}>
                                    <div className="flex items-start justify-between">
                                        <div className="flex items-start gap-3">
                                            <div className="w-10 h-10 bg-amber-100 rounded-xl flex items-center justify-center text-xl flex-shrink-0">{block.icon}</div>
                                            <div>
                                                <div className="text-sm font-bold text-gray-900">{block.name}</div>
                                                <div className="flex items-center gap-2 mt-0.5">
                                                    <span className="text-xs text-gray-500">{block.dateRange}</span>
                                                    <span className="text-gray-200">·</span>
                                                    <span className="text-xs font-bold text-amber-600">{block.days} day{block.days !== 1 ? "s" : ""}</span>
                                                    <span className="text-gray-200">·</span>
                                                    <span className="text-xs text-gray-400">{done}/{block.topics.length} topics</span>
                                                </div>
                                            </div>
                                        </div>
                                        <ChevronDown size={15} className={`text-gray-400 flex-shrink-0 transition-transform duration-150 ${isOpen ? "rotate-180" : ""}`} />
                                    </div>
                                    <div className="mt-3 h-1 bg-gray-100 rounded-full overflow-hidden">
                                        <div className="h-full rounded-full bg-amber-400" style={{ width: `${block.topics.length > 0 ? done / block.topics.length * 100 : 0}%`, transition: "width 0.3s" }} />
                                    </div>
                                </button>

                                {isOpen && (
                                    <div className="mt-4 pt-4 border-t border-gray-100">
                                        <div className="space-y-2 mb-4">
                                            {[{ icon: "⚡", label: "Context", text: block.context }, { icon: "🎯", label: "Purpose", text: block.purpose }, { icon: "🔧", label: `Reason (${block.days} days)`, text: block.reason }].map(s => (
                                                <div key={s.label} className="flex gap-2">
                                                    <span className="text-sm flex-shrink-0">{s.icon}</span>
                                                    <div><span className="text-xs font-bold text-gray-500">{s.label}: </span><span className="text-xs text-gray-600 leading-relaxed">{s.text}</span></div>
                                                </div>
                                            ))}
                                        </div>
                                        <div className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Topics</div>
                                        <div className="space-y-1.5">
                                            {block.topics.map((topic, ti) => {
                                                const gi = offset + ti;
                                                const checked = !!(topicCompletion["M9"]?.[gi]);
                                                return (
                                                    <button key={ti} onClick={() => onTopicToggle("M9", gi)}
                                                        className="flex items-start gap-2.5 w-full text-left p-1.5 rounded-lg hover:bg-gray-50 transition-colors duration-100">
                                                        <div className="mt-0.5 flex-shrink-0">
                                                            <Checkbox checked={checked} onChange={() => onTopicToggle("M9", gi)} />
                                                        </div>
                                                        <span className={`text-xs leading-relaxed ${checked ? "line-through text-gray-400" : "text-gray-700"}`}>{topic}</span>
                                                    </button>
                                                );
                                            })}
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}

// ─────────────────────────────────────────────
// SECTION 20 — CROSS-REFERENCE VIEW
// V2: CpE 24 footnote added
// ─────────────────────────────────────────────
function CrossRefView() {
    return (
        <div className="p-6">
            <h1 className="text-2xl font-bold text-gray-900 mb-1">3rd Year Subject Cross-Reference</h1>
            <p className="text-sm text-gray-500 mb-6">12 subjects · SY 2026-2027 · how this plan prepares each one</p>
            <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-sm mb-3">
                <table className="w-full text-sm">
                    <thead>
                        <tr className="bg-gray-50 border-b border-gray-200">
                            {["Code", "Subject", "Sem", "Module(s)", "Prep Strategy"].map(h => (
                                <th key={h} className="px-4 py-3 text-left text-xs font-bold text-gray-400 uppercase tracking-wider">{h}</th>
                            ))}
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                        {CROSS_REF.map((row, i) => (
                            <tr key={i} className="hover:bg-gray-50 transition-colors duration-100">
                                <td className="px-4 py-3">
                                    <span className="font-mono text-xs font-bold text-gray-700 bg-gray-100 px-2 py-0.5 rounded">{row.code}</span>
                                </td>
                                <td className="px-4 py-3 font-semibold text-gray-800 text-xs">{row.name}</td>
                                <td className="px-4 py-3">
                                    <span className={`text-xs px-2 py-0.5 rounded-full font-bold ${row.sem === "1st" ? "bg-blue-50 text-blue-600" : "bg-violet-50 text-violet-600"}`}>{row.sem}</span>
                                </td>
                                <td className="px-4 py-3">
                                    <div className="flex flex-wrap gap-1">
                                        {row.modules.length === 0
                                            ? <span className="text-xs text-gray-400">—</span>
                                            : row.modules.map(m => {
                                                const mod = MODULES.find(x => x.id === m);
                                                const c = mod ? TC[mod.track]?.badge : "bg-gray-100 text-gray-600";
                                                return <span key={m} className={`text-xs px-1.5 py-0.5 rounded font-bold ${c}`}>{m}</span>;
                                            })}
                                    </div>
                                </td>
                                <td className="px-4 py-3 text-xs text-gray-500 leading-relaxed">{row.prep}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
            <div className="text-xs text-gray-400 bg-gray-50 border border-gray-200 rounded-lg px-4 py-3 leading-relaxed">
                <strong className="text-gray-500">Note:</strong> CpE 24 (Basic Occupational Health and Safety) is intentionally omitted — no technical software or math prep is applicable. This is correct and expected.
            </div>
        </div>
    );
}

// ─────────────────────────────────────────────
// SECTION 21 — DETAIL PANEL
// V2: M6 topics render as behavioral guidelines (not checkboxes)
// ─────────────────────────────────────────────
function DetailPanel({ selectedItem, topicCompletion, onTopicToggle, onClose }) {
    const [openSection, setOpenSection] = useState(null);
    useEffect(() => { setOpenSection(null); }, [selectedItem?.id]);
    if (!selectedItem) return null;

    const panelStyle = { width: 360, borderLeft: "1px solid #e5e7eb", display: "flex", flexDirection: "column", backgroundColor: "#ffffff", height: "100vh", overflow: "auto", flexShrink: 0 };

    if (selectedItem.type === "module") {
        const mod = MODULES.find(m => m.id === selectedItem.id);
        if (!mod) return null;
        const { done, total } = getProgress(mod.id, topicCompletion);
        const status = computeModuleStatus(mod, topicCompletion);
        const isGuidelines = mod.checkable === false;

        return (
            <div style={panelStyle}>
                <div className="flex items-start justify-between p-5 border-b border-gray-100">
                    <div className="flex items-start gap-3">
                        <ModuleBadge id={mod.id} track={mod.track} />
                        <div>
                            <div className="text-base font-bold text-gray-900 leading-tight">{mod.title}</div>
                            <div className="text-xs text-gray-400 mt-0.5 tabular-nums">{mod.dateStr} · {mod.duration}</div>
                        </div>
                    </div>
                    <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-gray-100 transition-colors duration-100 flex-shrink-0">
                        <X size={15} className="text-gray-400" />
                    </button>
                </div>

                <div className="px-5 py-3 border-b border-gray-100 flex flex-wrap gap-2">
                    <TrackPill track={mod.track} />
                    <StatusBadge status={status} />
                    <span className="text-xs text-gray-400 self-center">Phase {mod.phase}</span>
                </div>

                {!isGuidelines && (
                    <div className="px-5 py-3 border-b border-gray-100">
                        <div className="flex items-center justify-between mb-1.5">
                            <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">Progress</span>
                            <span className="text-xs font-bold text-gray-600 tabular-nums">{total > 0 ? Math.round(done / total * 100) : 0}%</span>
                        </div>
                        <ProgressBar done={done} total={total} track={mod.track} />
                    </div>
                )}

                <div className="px-5 py-3 border-b border-gray-100 space-y-1">
                    <div className="text-xs"><span className="font-bold text-gray-600">Prereq: </span><span className="text-gray-500">{mod.prereq}</span></div>
                    <div className="text-xs"><span className="font-bold text-gray-600">Feeds into: </span><span className="text-gray-500">{mod.feedsInto}</span></div>
                </div>

                <div className="border-b border-gray-100">
                    {[
                        { key: "context", icon: "⚡", label: "Context", text: mod.context },
                        { key: "purpose", icon: "🎯", label: "Purpose", text: mod.purpose },
                        { key: "reason", icon: "🔧", label: `Reason (${mod.duration})`, text: mod.reason },
                    ].map(s => (
                        <div key={s.key} className="border-b border-gray-50 last:border-b-0">
                            <button onClick={() => setOpenSection(openSection === s.key ? null : s.key)}
                                className="w-full flex items-center justify-between px-5 py-3 hover:bg-gray-50 transition-colors duration-100">
                                <div className="flex items-center gap-2">
                                    <span className="text-sm">{s.icon}</span>
                                    <span className="text-xs font-bold text-gray-700">{s.label}</span>
                                </div>
                                <ChevronDown size={13} className={`text-gray-400 transition-transform duration-150 ${openSection === s.key ? "rotate-180" : ""}`} />
                            </button>
                            {openSection === s.key && (
                                <div className="px-5 pb-3">
                                    <p className="text-xs text-gray-600 leading-relaxed bg-gray-50 p-3 rounded-xl">{s.text}</p>
                                </div>
                            )}
                        </div>
                    ))}
                </div>

                <div className="flex-1 px-5 py-4 overflow-y-auto">
                    {isGuidelines ? (
                        <>
                            <div className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Ongoing Guidelines</div>
                            <div className="text-xs text-gray-400 mb-3 italic">Behavioral principles — habits to internalize, not tasks to check off</div>
                            <div className="space-y-2">
                                {mod.topics.map((topic, i) => (
                                    <div key={i} className="flex items-start gap-2.5 p-1.5">
                                        <div className="w-1.5 h-1.5 rounded-full bg-green-400 flex-shrink-0 mt-1.5" />
                                        <span className="text-xs text-gray-700 leading-relaxed">{topic}</span>
                                    </div>
                                ))}
                            </div>
                        </>
                    ) : (
                        <>
                            <div className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">Topics — {done}/{total} completed</div>
                            <div className="space-y-2">
                                {mod.topics.map((topic, i) => {
                                    const checked = !!(topicCompletion[mod.id]?.[i]);
                                    return (
                                        <button key={i} onClick={() => onTopicToggle(mod.id, i)}
                                            className="flex items-start gap-2.5 w-full text-left p-1.5 rounded-lg hover:bg-gray-50 transition-colors duration-100">
                                            <div className="mt-0.5 flex-shrink-0">
                                                <Checkbox checked={checked} onChange={() => onTopicToggle(mod.id, i)} />
                                            </div>
                                            <span className={`text-xs leading-relaxed ${checked ? "line-through text-gray-400" : "text-gray-700"}`}>{topic}</span>
                                        </button>
                                    );
                                })}
                            </div>
                        </>
                    )}

                    {mod.completionCriteria && (
                        <div className="mt-4 p-3 bg-indigo-50 rounded-xl border border-indigo-100">
                            <div className="flex items-center gap-1.5 mb-1.5">
                                <Target size={12} className="text-indigo-600" />
                                <span className="text-xs font-bold text-indigo-700">Completion Criteria</span>
                            </div>
                            <p className="text-xs text-indigo-600 leading-relaxed">{mod.completionCriteria}</p>
                        </div>
                    )}
                </div>
            </div>
        );
    }

    if (selectedItem.type === "day") {
        const allWeeks = [...WEEKS, { weekNum: "Final", label: "Aug 16–17", phaseLabel: "Final Prep", days: FINAL_DAYS }];
        const week = allWeeks[selectedItem.weekIdx ?? 0];
        const d = week?.days[selectedItem.dayIdx];
        if (!d) return null;
        return (
            <div style={panelStyle}>
                <div className="flex items-start justify-between p-5 border-b border-gray-100">
                    <div>
                        <div className="text-base font-bold text-gray-900">{d.day}, {d.date}</div>
                        <div className="text-xs text-gray-400 mt-0.5">Week {week.weekNum} · {week.phaseLabel}</div>
                    </div>
                    <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-gray-100 transition-colors duration-100">
                        <X size={15} className="text-gray-400" />
                    </button>
                </div>
                <div className="p-5 space-y-4">
                    {d.primary && (
                        <div>
                            <div className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Primary Track</div>
                            <div className="p-3 rounded-xl border-l-4 border-l-blue-500 bg-blue-50 border border-blue-100">
                                <p className="text-sm text-blue-800 font-semibold leading-relaxed">{d.primary}</p>
                                {!d.primary.includes("SCHOOL") && (
                                    <p className="text-xs text-blue-500 mt-1.5">3 hours · focused study session</p>
                                )}
                            </div>
                        </div>
                    )}
                    {d.practice && (
                        <div>
                            <div className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Practice Track</div>
                            <div className="p-3 rounded-xl border-l-4 border-l-green-500 bg-green-50 border border-green-100">
                                <p className="text-sm text-green-800 font-semibold leading-relaxed">{d.practice}</p>
                                <p className="text-xs text-green-500 mt-1.5">30–45 min · daily habit</p>
                            </div>
                        </div>
                    )}
                    {d.notes && (
                        <div className="p-3 bg-amber-50 border border-amber-100 rounded-xl">
                            <p className="text-xs text-amber-700 font-semibold">{d.notes}</p>
                        </div>
                    )}
                </div>
            </div>
        );
    }

    return null;
}

// ─────────────────────────────────────────────
// SECTION 22 — APP ROOT
// Storage key updated to cral-plan-v2
// ─────────────────────────────────────────────
export default function App() {
    const [activeView, setActiveView] = useState("overview");
    const [topicCompletion, setTopicCompletion] = useState({});
    const [selectedItem, setSelectedItem] = useState(null);
    const [storageReady, setStorageReady] = useState(false);

    const integrityResults = useMemo(() => runIntegrityChecks(), []);

    // Load on mount
    useEffect(() => {
        try {
            const saved = localStorage.getItem("cral-plan-v2-completion");
            if (saved) setTopicCompletion(JSON.parse(saved));
        } catch (_) { }
        setStorageReady(true);
    }, []);

    // Save on change
    useEffect(() => {
        if (!storageReady) return;
        try {
            localStorage.setItem("cral-plan-v2-completion", JSON.stringify(topicCompletion));
        } catch (_) { }
    }, [topicCompletion, storageReady]);

    const handleTopicToggle = useCallback((moduleId, idx) => {
        setTopicCompletion(prev => ({
            ...prev,
            [moduleId]: { ...(prev[moduleId] || {}), [idx]: !(prev[moduleId]?.[idx]) },
        }));
    }, []);

    const sharedProps = { topicCompletion, setSelectedItem, setActiveView, onTopicToggle: handleTopicToggle };

    return (
        <>
            <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap');
        *, *::before, *::after { font-family: 'Plus Jakarta Sans', system-ui, sans-serif; box-sizing: border-box; margin: 0; padding: 0; }
        ::-webkit-scrollbar { width: 4px; height: 4px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: #e5e7eb; border-radius: 2px; }
        ::-webkit-scrollbar-thumb:hover { background: #d1d5db; }
      `}</style>

            <div style={{ display: "flex", height: "100vh", overflow: "hidden", backgroundColor: "#ffffff" }}>
                <Sidebar
                    activeView={activeView}
                    setActiveView={setActiveView}
                    integrityResults={integrityResults}
                    onClose={() => setSelectedItem(null)}
                />
                <div style={{ flex: 1, overflow: "auto", backgroundColor: "#fafafa" }}>
                    {activeView === "overview" && <OverviewView  {...sharedProps} />}
                    {activeView === "timeline" && <TimelineView />}
                    {activeView === "calendar" && <CalendarView  {...sharedProps} />}
                    {activeView === "modules" && <ModulesView   {...sharedProps} />}
                    {activeView === "practice" && <PracticeView />}
                    {activeView === "projects" && <ProjectsView />}
                    {activeView === "schoolprep" && <SchoolPrepView {...sharedProps} />}
                    {activeView === "crossref" && <CrossRefView />}
                </div>
                {selectedItem && (
                    <DetailPanel
                        selectedItem={selectedItem}
                        topicCompletion={topicCompletion}
                        onTopicToggle={handleTopicToggle}
                        onClose={() => setSelectedItem(null)}
                    />
                )}
            </div>
        </>
    );
}

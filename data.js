// Verified 42cursus (cursus_id=21) & 1337 (campus_id=21) dataset
// Sources: gcc.42.fr official RNCP rule trees, projects.intra.42.fr catalog & subject PDFs, Supervisor 4-month slot rules

window.RNCP_DATA = {
  levelXP: [
    0, 462, 2688, 5885, 11777, 29217,
    46255, 63559, 74340, 85483, 95000,
    105630, 124446, 145782, 169932, 197316,
    228354, 263508, 303366, 348516, 399672,
    457632
  ],

  defaults: {
    startXP: 124258,        // Level 11.99
    we1XP: 42000,           // Work Experience I (100% base)
    slotStepStandard: 56485,// From Supervisor (+56,484.5 / 120d slot)
    slotStepStrict: 58275,  // Linear 5-slot pace from 166,258 -> 457,632
    logtimePerSlot: 400,
    correctionsPerSlot: 3
  },

  gotchas: [
    {
      severity: "danger",
      title: "ALWAYS Do Work Experience II Last",
      body: "Almost every outer-core project on 1337 Intra enforces the hard blocker: <code>You must not have those projects ongoing or validated: work-experience-ii</code>. Validate all campus RNCP projects before subscribing to <strong>Work Experience II</strong> (63,000 XP, Solo, ~120 days)."
    },
    {
      severity: "warning",
      title: "Symfony & RoR Piscines Are Blocked on 1337",
      body: "Although <code>Symfony - 0..3</code> and <code>RoR - 0..3</code> appear in <code>/projects/list</code> and GCC, their required parent pages (<code>/projects/piscine-symfony</code> and <code>/projects/piscine-ror</code>) are absent from 1337's Holy Graph and redirect to <code>profile-v3.intra.42.fr</code>. Use <strong>Piscine Django</strong> (<code>piscine-django</code>) for Web/Web-DB piscine XP."
    },
    {
      severity: "warning",
      title: "Missing Projects on 1337 (campus_id=21)",
      body: "<code>ft_malcolm</code>, <code>Vic-2-l</code>, and <code>Cow-Neck-TID</code> appear in GCC rule lists but do not exist in 1337's Intra catalog. Do not plan around them."
    },
    {
      severity: "info",
      title: "Intra Group ≠ Always GCC Group Tag",
      body: "<code>Peace_Break</code> (2–3), <code>ft_lgtm</code> (2–2), <code>Inception of context</code> (2–3), <code>Inception of wisdom</code> (2–3), and <code>RetroEmu</code> (2–4) are Group projects on Intra, but do <strong>not</strong> carry GCC's <code>Group</code> tag. They still give full XP and category credit, just not <code>Validate 2 Group Project</code>."
    },
    {
      severity: "info",
      title: "Piscine XP vs. GCC Project Count & Daily Clocks",
      body: "All sub-modules of an eligible piscine count toward GCC category <strong>XP</strong>, while only the <strong>final module</strong> counts as 1 project toward the category project count. Every child module is Solo, unlocked sequentially after registering to the 0 XP parent piscine, with <strong>1-day max duration / 2 days eval</strong> (exceptions: <code>Piscine Object M05</code> = 2d/3d; <code>Unity</code> = 7d eval)."
    },
    {
      severity: "info",
      title: "Supervisor Validates ALL 3 Metrics Every 4 Months",
      body: "Each 120-day slot requires: (1) <strong>Cumulative XP ≥ Slot Milestone</strong> (+56,485 XP/slot standard, carryover & 125%/coalition bonuses count), (2) <strong>Logtime ≥ 400h</strong> (~25h/week), and (3) <strong>Corrections ≥ 3</strong>. Knock out your 3 evaluations in month 1."
    }
  ],

  roadmaps: [
    {
      id: "rncp6-opt1",
      shortTitle: "RNCP 6 · Option 1",
      title: "RNCP 6 — Option 1: Web & Mobile",
      subtitle: "Fastest certification path · 1 Active Campus Slot (4 mo) + Work Experience II (4–6 mo)",
      targetLevel: 17,
      targetXP: 263508,
      minEvents: 10,
      durationLabel: "~8–10 months post-WE I",
      highlight: "music-room (25,200 XP) double-counts for Web, Mobile & Group; Inception-of-Things (25,450 XP) clears both Suite & the 2nd Group project with zero outer-core prerequisites.",
      categoryRules: [
        { id: "suite", label: "Validate 1 Suite Project", type: "count", req: 1, tag: "Suite" },
        { id: "work", label: "Validate 2 Work Projects", type: "count", req: 2, tag: "Work" },
        { id: "group", label: "Validate 2 Group Projects", type: "count", req: 2, tag: "Group" },
        { id: "web-c", label: "Validate 2 Web Projects", type: "count", req: 2, tag: "Web" },
        { id: "web-xp", label: "At least 15,000 XP in Web", type: "xp", req: 15000, tag: "Web XP" },
        { id: "mob-c", label: "Validate 2 Mobile Projects", type: "count", req: 2, tag: "Mobile" },
        { id: "mob-xp", label: "At least 10,000 XP in Mobile", type: "xp", req: 10000, tag: "Mobile XP" }
      ],
      slots: [
        {
          slotNum: 1,
          title: "Slot 1 — Campus Core (Months 1–4)",
          isWorkSlot: false,
          note: "Zero dependency chains — all 4 projects unlock immediately after Work Experience I.",
          projects: [
            {
              id: "r6o1-camagru",
              name: "camagru",
              slug: "42cursus-camagru",
              xp: 4200,
              mode: "Solo",
              hours: 49,
              prereq: "WE I + Common Core",
              tags: ["Web", "Web XP"]
            },
            {
              id: "r6o1-swifty-comp",
              name: "swifty-companion",
              slug: "42cursus-swifty-companion",
              xp: 4200,
              mode: "Solo",
              hours: 49,
              prereq: "WE I + Common Core",
              tags: ["Mobile", "Mobile XP"]
            },
            {
              id: "r6o1-music-room",
              name: "music-room",
              slug: "42cursus-music-room",
              xp: 25200,
              mode: "Group (2–4)",
              hours: 196,
              prereq: "WE I + Common Core",
              tags: ["Web", "Web XP", "Mobile", "Mobile XP", "Group"]
            },
            {
              id: "r6o1-iot",
              name: "Inception-of-Things",
              slug: "inception-of-things",
              xp: 25450,
              mode: "Group (2–3)",
              hours: 200,
              prereq: "WE I + Common Core",
              tags: ["Suite", "Group"]
            }
          ]
        },
        {
          slotNum: 2,
          title: "Slot 2 — Final Internship (Months 5–10)",
          isWorkSlot: true,
          note: "Register ONLY after all Slot 1 projects are validated!",
          projects: [
            {
              id: "r6o1-we2",
              name: "Work Experience II",
              slug: "work-experience-ii",
              xp: 63000,
              mode: "Solo",
              hours: 0,
              prereq: "WE I (Finish all campus projects first!)",
              tags: ["Work"]
            }
          ]
        }
      ],
      swaps: [
        {
          title: "No-DevOps Suite Swap",
          detail: "Replace Inception-of-Things (25,450) with dslr (6,000, Group 2–2) → total-perspective-vortex (9,450, Solo, Suite) + red-tetris (15,750, Group 2–2) = 31,200 XP."
        },
        {
          title: "No music-room Swap",
          detail: "Replace camagru + music-room (29,400) with red-tetris (15,750, Group 2–2, Web) + Piscine Django (9,450, Solo, Web) + swifty-proteins (15,750, Group 2–2, Mobile, prereq swifty-companion) = 40,950 XP."
        },
        {
          title: "RNCP 7 Upgrade Path",
          detail: "camagru, music-room, and Inception-of-Things carry straight into RNCP 7 — Option 2 (Web-Database & AI) with zero wasted XP."
        }
      ]
    },

    {
      id: "rncp6-opt2",
      shortTitle: "RNCP 6 · Option 2",
      title: "RNCP 6 — Option 2: Software Architecture",
      subtitle: "OOP, Functional & Imperative · 1 Active Campus Slot (4 mo) + Work Experience II (4–6 mo)",
      targetLevel: 17,
      targetXP: 263508,
      minEvents: 10,
      durationLabel: "~8–10 months post-WE I",
      highlight: "h42n42 (Solo) double-counts for Functional + OOP and darkly (Group 2–2) double-counts for OOP + Imperative + Group, clearing all 3 paradigms + Suite in just 5 projects.",
      categoryRules: [
        { id: "suite", label: "Validate 1 Suite Project", type: "count", req: 1, tag: "Suite" },
        { id: "work", label: "Validate 2 Work Projects", type: "count", req: 2, tag: "Work" },
        { id: "group", label: "Validate 2 Group Projects", type: "count", req: 2, tag: "Group" },
        { id: "oop-c", label: "Validate 2 OOP Projects", type: "count", req: 2, tag: "OOP" },
        { id: "oop-xp", label: "At least 10,000 XP in OOP", type: "xp", req: 10000, tag: "OOP XP" },
        { id: "fn-c", label: "Validate 2 Functional Projects", type: "count", req: 2, tag: "Functional" },
        { id: "fn-xp", label: "At least 10,000 XP in Functional", type: "xp", req: 10000, tag: "Functional XP" },
        { id: "imp-c", label: "Validate 2 Imperative Projects", type: "count", req: 2, tag: "Imperative" },
        { id: "imp-xp", label: "At least 10,000 XP in Imperative", type: "xp", req: 10000, tag: "Imperative XP" }
      ],
      slots: [
        {
          slotNum: 1,
          title: "Slot 1 — Multi-Paradigm Core (Months 1–4)",
          isWorkSlot: false,
          note: "Only 1 short prerequisite chain (ft_turing → h42n42). Every paradigm clears 15k+ XP.",
          projects: [
            {
              id: "r6o2-turing",
              name: "ft_turing",
              slug: "42cursus-ft_turing",
              xp: 9450,
              mode: "Group (2–2)",
              hours: 98,
              prereq: "WE I + Common Core",
              tags: ["Functional", "Functional XP", "Group"]
            },
            {
              id: "r6o2-h42n42",
              name: "h42n42",
              slug: "42cursus-h42n42",
              xp: 9450,
              mode: "Solo",
              hours: 98,
              prereq: "ft_turing",
              tags: ["Functional", "Functional XP", "OOP", "OOP XP"]
            },
            {
              id: "r6o2-darkly",
              name: "darkly",
              slug: "42cursus-darkly",
              xp: 6300,
              mode: "Group (2–2)",
              hours: 98,
              prereq: "WE I + Common Core",
              tags: ["OOP", "OOP XP", "Imperative", "Imperative XP", "Group"]
            },
            {
              id: "r6o2-malloc",
              name: "malloc",
              slug: "42cursus-malloc",
              xp: 9450,
              mode: "Solo",
              hours: 49,
              prereq: "WE I + Common Core",
              tags: ["Imperative", "Imperative XP"]
            },
            {
              id: "r6o2-iot",
              name: "Inception-of-Things",
              slug: "inception-of-things",
              xp: 25450,
              mode: "Group (2–3)",
              hours: 200,
              prereq: "WE I + Common Core",
              tags: ["Suite", "Group"]
            }
          ]
        },
        {
          slotNum: 2,
          title: "Slot 2 — Final Internship (Months 5–10)",
          isWorkSlot: true,
          note: "Register ONLY after all Slot 1 projects are validated!",
          projects: [
            {
              id: "r6o2-we2",
              name: "Work Experience II",
              slug: "work-experience-ii",
              xp: 63000,
              mode: "Solo",
              hours: 0,
              prereq: "WE I (Finish all campus projects first!)",
              tags: ["Work"]
            }
          ]
        }
      ],
      swaps: [
        {
          title: "Pure C / Systems Suite Swap (No DevOps)",
          detail: "Replace malloc + Inception-of-Things (34,900) with woody-woodpacker (9,450, Group 2–2) → famine (9,450, Group 2–2) → pestilence (15,750, Group 2–2, Suite + Imperative) = 34,650 XP (Slot 1 total: 59,850 XP)."
        },
        {
          title: "Deeper Solo OOP / OCaml Swap",
          detail: "Add Piscine Object (9,450, Solo, 63h) → Abstract_data (20,084, Solo, 290h), or pair Piscine OCaml (9,450, Solo, 63h) with ft_turing."
        },
        {
          title: "RNCP 7 Upgrade Path",
          detail: "darkly, malloc, and Inception-of-Things (or woody-woodpacker → pestilence) carry straight into RNCP 7 — Option 1 (SysAdmin, Kernel & Security)."
        }
      ]
    },

    {
      id: "rncp7-opt1",
      shortTitle: "RNCP 7 · Option 1",
      title: "RNCP 7 — Option 1: SysAdmin, Unix/Kernel & Security",
      subtitle: "Master-level (Lvl 21) · 4 Active Campus Slots (16 mo) + Work Experience II (4–6 mo)",
      targetLevel: 21,
      targetXP: 457632,
      minEvents: 15,
      durationLabel: "~20–22 months post-WE I",
      highlight: "SysAdmin clears in Slot 1, Unix/Kernel in Slot 2 (via Solo kernel modules), Security in Slot 3, leaving a light ~308h Slot 4 while you interview for Work Experience II.",
      categoryRules: [
        { id: "suite", label: "Validate 1 Suite Project", type: "count", req: 1, tag: "Suite" },
        { id: "work", label: "Validate 2 Work Projects", type: "count", req: 2, tag: "Work" },
        { id: "group", label: "Validate 2 Group Projects", type: "count", req: 2, tag: "Group" },
        { id: "sys-c", label: "Validate 3 SysAdmin Projects", type: "count", req: 3, tag: "SysAdmin" },
        { id: "sys-xp", label: "At least 50,000 XP in SysAdmin", type: "xp", req: 50000, tag: "SysAdmin XP" },
        { id: "unix-c", label: "Validate 2 Unix/Kernel Projects", type: "count", req: 2, tag: "Unix/Kernel" },
        { id: "unix-xp", label: "At least 30,000 XP in Unix/Kernel", type: "xp", req: 30000, tag: "Unix/Kernel XP" },
        { id: "sec-c", label: "Validate 3 Security Projects", type: "count", req: 3, tag: "Security" },
        { id: "sec-xp", label: "At least 50,000 XP in Security", type: "xp", req: 50000, tag: "Security XP" }
      ],
      slots: [
        {
          slotNum: 1,
          title: "Slot 1 — SysAdmin & Networking Core (Months 1–4)",
          isWorkSlot: false,
          note: "Clears SysAdmin (57,350/50k XP), Suite, and Group in Slot 1, while ft_linux unlocks Slot 2 kernel projects.",
          projects: [
            {
              id: "r7o1-iot",
              name: "Inception-of-Things",
              slug: "inception-of-things",
              xp: 25450,
              mode: "Group (2–3)",
              hours: 200,
              prereq: "WE I + Common Core",
              tags: ["SysAdmin", "SysAdmin XP", "Suite", "Group"]
            },
            {
              id: "r7o1-bgp",
              name: "Bgp At Doors of Autonomous Systems is Simple",
              slug: "bgp-at-doors-of-autonomous-systems-is-simple",
              xp: 22450,
              mode: "Group (2–3)",
              hours: 200,
              prereq: "WE I + Common Core",
              tags: ["SysAdmin", "SysAdmin XP", "Suite", "Group"]
            },
            {
              id: "r7o1-taskmaster",
              name: "taskmaster",
              slug: "42cursus-taskmaster",
              xp: 9450,
              mode: "Group (2–2)",
              hours: 98,
              prereq: "WE I + Common Core",
              tags: ["SysAdmin", "SysAdmin XP", "Unix/Kernel", "Unix/Kernel XP", "Group"]
            },
            {
              id: "r7o1-ftlinux",
              name: "ft_linux",
              slug: "42cursus-ft_linux",
              xp: 4200,
              mode: "Solo",
              hours: 49,
              prereq: "WE I + Common Core",
              tags: ["Unix/Kernel", "Unix/Kernel XP"]
            }
          ]
        },
        {
          slotNum: 2,
          title: "Slot 2 — Unix/Kernel Deep Dive & Observability (Months 5–8)",
          isWorkSlot: false,
          note: "3 Solo kernel/system projects + 1 Group observability stack. Clears Unix/Kernel (48,300/30k XP).",
          projects: [
            {
              id: "r7o1-drivers",
              name: "drivers-and-interrupts",
              slug: "42cursus-drivers-and-interrupts",
              xp: 15750,
              mode: "Solo",
              hours: 98,
              prereq: "ft_linux (Slot 1)",
              tags: ["Unix/Kernel", "Unix/Kernel XP"]
            },
            {
              id: "r7o1-procmem",
              name: "process-and-memory",
              slug: "42cursus-process-and-memory",
              xp: 9450,
              mode: "Solo",
              hours: 98,
              prereq: "ft_linux (Slot 1)",
              tags: ["Unix/Kernel", "Unix/Kernel XP"]
            },
            {
              id: "r7o1-malloc",
              name: "malloc",
              slug: "42cursus-malloc",
              xp: 9450,
              mode: "Solo",
              hours: 49,
              prereq: "WE I + Common Core",
              tags: ["Unix/Kernel", "Unix/Kernel XP"]
            },
            {
              id: "r7o1-lgtm",
              name: "ft_lgtm",
              slug: "ft_lgtm",
              xp: 25450,
              mode: "Group (2–2)",
              hours: 200,
              prereq: "Inception-of-Things (Slot 1)",
              tags: ["SysAdmin", "SysAdmin XP"]
            }
          ]
        },
        {
          slotNum: 3,
          title: "Slot 3 — Security & Exploitation (Months 9–12)",
          isWorkSlot: false,
          note: "Clears Security (61,900/50k XP, 4/3 projects) and unlocks override for Slot 4.",
          projects: [
            {
              id: "r7o1-snowcrash",
              name: "snow-crash",
              slug: "42cursus-snow-crash",
              xp: 9450,
              mode: "Group (2–2)",
              hours: 147,
              prereq: "WE I + Common Core",
              tags: ["Security", "Security XP", "Group"]
            },
            {
              id: "r7o1-rainfall",
              name: "rainfall",
              slug: "42cursus-rainfall",
              xp: 25200,
              mode: "Group (2–2)",
              hours: 196,
              prereq: "snow-crash",
              tags: ["Security", "Security XP", "Group"]
            },
            {
              id: "r7o1-boot2root",
              name: "boot2root",
              slug: "42cursus-boot2root",
              xp: 11500,
              mode: "Group (2–4)",
              hours: 49,
              prereq: "snow-crash",
              tags: ["Security", "Security XP", "Group"]
            },
            {
              id: "r7o1-unleash",
              name: "UnleashTheBox",
              slug: "unleashthebox",
              xp: 15750,
              mode: "Solo",
              hours: 147,
              prereq: "boot2root",
              tags: ["Security", "Security XP"]
            }
          ]
        },
        {
          slotNum: 4,
          title: "Slot 4 — Security Finale & Interview Buffer (Months 13–16)",
          isWorkSlot: false,
          note: "Intentionally light (~308h est.) thanks to cumulative surplus from Slots 1–3, giving bandwidth to interview for WE II.",
          projects: [
            {
              id: "r7o1-override",
              name: "override",
              slug: "42cursus-override",
              xp: 35700,
              mode: "Group (2–2)",
              hours: 196,
              prereq: "rainfall (Slot 3)",
              tags: ["Security", "Security XP", "Suite", "Group"]
            },
            {
              id: "r7o1-woody",
              name: "woody-woodpacker",
              slug: "42cursus-woody-woodpacker",
              xp: 9450,
              mode: "Group (2–2)",
              hours: 49,
              prereq: "WE I + Common Core",
              tags: ["Security", "Security XP", "Group"]
            },
            {
              id: "r7o1-cyberpiscine",
              name: "Cybersecurity Piscine (7 scored modules)",
              slug: "cybersecurity",
              xp: 9450,
              mode: "Solo",
              hours: 63,
              prereq: "Register to cybersecurity (Iron Dome optional)",
              tags: ["Security", "Security XP"]
            }
          ]
        },
        {
          slotNum: 5,
          title: "Slot 5 — Final Internship (Months 17–22)",
          isWorkSlot: true,
          note: "Register ONLY after Slots 1–4 are fully validated! Pushes cleanly past Level 21 (457,632 XP).",
          projects: [
            {
              id: "r7o1-we2",
              name: "Work Experience II",
              slug: "work-experience-ii",
              xp: 63000,
              mode: "Solo",
              hours: 0,
              prereq: "WE I (Finish all campus projects first!)",
              tags: ["Work"]
            }
          ]
        }
      ],
      swaps: [
        {
          title: "More DevOps / Cloud",
          detail: "Swap Slot 4's woody-woodpacker + Cybersecurity Piscine (18,900) for Inception of context (19,800, Group 2–3, prereq IoT) or cloud-1 (9,450) + ft_ping → ft_traceroute → ft_nmap (24,150)."
        },
        {
          title: "Deeper Kernel / OS Focus",
          detail: "Swap ft_lgtm (25,450) in Slot 2 for little-penguin-1 (9,450, Solo, prereq ft_linux) + filesystem (15,750, Group 2–2, prereq ft_linux) = 25,200 XP."
        }
      ]
    },

    {
      id: "rncp7-opt2",
      shortTitle: "RNCP 7 · Option 2",
      title: "RNCP 7 — Option 2: Web-Database & Artificial Intelligence",
      subtitle: "Master-level (Lvl 21) · 4 Active Campus Slots (16 mo) + Work Experience II (4–6 mo)",
      targetLevel: 21,
      targetXP: 457632,
      minEvents: 15,
      durationLabel: "~20–22 months post-WE I",
      highlight: "Clears Web-DB in Slot 1 (59.8k/50k), knocks out the ML/DL pipeline + Suite in Slot 2, hits high-XP/hour Game & Symbolic AI in Slot 3 (94.9k/70k), and caps off with Open Project + K8s in Slot 4.",
      categoryRules: [
        { id: "suite", label: "Validate 1 Suite Project", type: "count", req: 1, tag: "Suite" },
        { id: "work", label: "Validate 2 Work Projects", type: "count", req: 2, tag: "Work" },
        { id: "group", label: "Validate 2 Group Projects", type: "count", req: 2, tag: "Group" },
        { id: "web-c", label: "Validate 2 Web-DB Projects", type: "count", req: 2, tag: "Web-DB" },
        { id: "web-xp", label: "At least 50,000 XP in Web-DB", type: "xp", req: 50000, tag: "Web-DB XP" },
        { id: "ai-c", label: "Validate 3 AI Projects", type: "count", req: 3, tag: "AI" },
        { id: "ai-xp", label: "At least 70,000 XP in AI", type: "xp", req: 70000, tag: "AI XP" }
      ],
      slots: [
        {
          slotNum: 1,
          title: "Slot 1 — Full-Stack Web & Database Core (Months 1–4)",
          isWorkSlot: false,
          note: "Clears Web-Database (59,850/50k XP, 4/2 projects) and Group in Slot 1; matcha unlocks hypertube.",
          projects: [
            {
              id: "r7o2-django",
              name: "Piscine Django (Modules 0–3)",
              slug: "piscine-django",
              xp: 9450,
              mode: "Solo",
              hours: 63,
              prereq: "Register to piscine-django (9 sequential days)",
              tags: ["Web-DB", "Web-DB XP"]
            },
            {
              id: "r7o2-matcha",
              name: "matcha",
              slug: "42cursus-matcha",
              xp: 9450,
              mode: "Group (2–2)",
              hours: 98,
              prereq: "WE I + Common Core",
              tags: ["Web-DB", "Web-DB XP", "Group"]
            },
            {
              id: "r7o2-redtetris",
              name: "red-tetris",
              slug: "42cursus-red-tetris",
              xp: 15750,
              mode: "Group (2–2)",
              hours: 147,
              prereq: "WE I + Common Core",
              tags: ["Web-DB", "Web-DB XP", "Group"]
            },
            {
              id: "r7o2-musicroom",
              name: "music-room",
              slug: "42cursus-music-room",
              xp: 25200,
              mode: "Group (2–4)",
              hours: 196,
              prereq: "WE I + Common Core",
              tags: ["Web-DB", "Web-DB XP", "Group"]
            }
          ]
        },
        {
          slotNum: 2,
          title: "Slot 2 — ML Foundations & Web Streaming (Months 5–8)",
          isWorkSlot: false,
          note: "Two fast 1-week Python/DS piscines + shared Python/NumPy ML workflow (dslr → MLP, TPV, Learn2Slither). Clears Suite!",
          projects: [
            {
              id: "r7o2-hypertube",
              name: "hypertube",
              slug: "42cursus-hypertube",
              xp: 15750,
              mode: "Group (2–4)",
              hours: 196,
              prereq: "matcha (Slot 1)",
              tags: ["Web-DB", "Web-DB XP", "Group"]
            },
            {
              id: "r7o2-pyds",
              name: "Python for Data Science (Modules 0–4)",
              slug: "python-for-data-science",
              xp: 4725,
              mode: "Solo",
              hours: 35,
              prereq: "Register to python-for-data-science (5 days)",
              tags: ["AI", "AI XP"]
            },
            {
              id: "r7o2-piscineds",
              name: "Piscine Data Science (Modules 0–4)",
              slug: "piscine-data-science",
              xp: 4725,
              mode: "Solo",
              hours: 35,
              prereq: "Recommended: python-for-data-science (5 days)",
              tags: ["AI", "AI XP"]
            },
            {
              id: "r7o2-dslr",
              name: "dslr",
              slug: "42cursus-dslr",
              xp: 6000,
              mode: "Group (2–2)",
              hours: 98,
              prereq: "WE I + Common Core",
              tags: ["AI", "AI XP", "Group"]
            },
            {
              id: "r7o2-mlp",
              name: "multilayer-perceptron",
              slug: "42cursus-multilayer-perceptron",
              xp: 9450,
              mode: "Solo",
              hours: 98,
              prereq: "dslr",
              tags: ["AI", "AI XP"]
            },
            {
              id: "r7o2-tpv",
              name: "total-perspective-vortex",
              slug: "42cursus-total-perspective-vortex",
              xp: 9450,
              mode: "Solo",
              hours: 98,
              prereq: "dslr",
              tags: ["AI", "AI XP", "Suite"]
            },
            {
              id: "r7o2-l2s",
              name: "Learn2Slither",
              slug: "learn2slither",
              xp: 9450,
              mode: "Solo",
              hours: 98,
              prereq: "dslr",
              tags: ["AI", "AI XP"]
            }
          ]
        },
        {
          slotNum: 3,
          title: "Slot 3 — Game AI, Search & Symbolic AI (Months 9–12)",
          isWorkSlot: false,
          note: "n-puzzle unlocks gomoku, krpsim, and expert-system all at once. Clears AI (94,900/70k XP, 10/3 projects)!",
          projects: [
            {
              id: "r7o2-npuzzle",
              name: "n-puzzle",
              slug: "42cursus-n-puzzle",
              xp: 9450,
              mode: "Group (2–2)",
              hours: 98,
              prereq: "WE I + Common Core",
              tags: ["Group"]
            },
            {
              id: "r7o2-gomoku",
              name: "gomoku",
              slug: "42cursus-gomoku",
              xp: 25200,
              mode: "Group (2–2)",
              hours: 196,
              prereq: "n-puzzle (or rubik / lem_in)",
              tags: ["AI", "AI XP", "Group"]
            },
            {
              id: "r7o2-krpsim",
              name: "krpsim",
              slug: "42cursus-krpsim",
              xp: 9450,
              mode: "Group (2–3)",
              hours: 49,
              prereq: "n-puzzle (or rubik / lem_in)",
              tags: ["AI", "AI XP", "Group"]
            },
            {
              id: "r7o2-expert",
              name: "expert-system",
              slug: "42cursus-expert-system",
              xp: 9450,
              mode: "Group (2–2)",
              hours: 98,
              prereq: "n-puzzle (or rubik / lem_in)",
              tags: ["AI", "AI XP", "Group"]
            },
            {
              id: "r7o2-matrix",
              name: "matrix",
              slug: "matrix",
              xp: 7000,
              mode: "Solo",
              hours: 110,
              prereq: "WE I contract-upload + Common Core",
              tags: ["AI", "AI XP"]
            }
          ]
        },
        {
          slotNum: 4,
          title: "Slot 4 — Production Capstone & Deployment (Months 13–16)",
          isWorkSlot: false,
          note: "Submit your Open Project proposal near the end of Slot 3 so its 2-step flow finishes smoothly in Slot 4.",
          projects: [
            {
              id: "r7o2-open",
              name: "Open Project",
              slug: "open-project",
              xp: 31500,
              mode: "Group (4–5)",
              hours: 300,
              prereq: "WE I + Common Core (Define Subject → Complete)",
              tags: ["Group"]
            },
            {
              id: "r7o2-iot",
              name: "Inception-of-Things",
              slug: "inception-of-things",
              xp: 25450,
              mode: "Group (2–3)",
              hours: 200,
              prereq: "WE I + Common Core",
              tags: ["Suite", "Group"]
            }
          ]
        },
        {
          slotNum: 5,
          title: "Slot 5 — Final Internship (Months 17–22)",
          isWorkSlot: true,
          note: "Register ONLY after Slots 1–4 are fully validated! Pushes cleanly past Level 21 (457,632 XP).",
          projects: [
            {
              id: "r7o2-we2",
              name: "Work Experience II",
              slug: "work-experience-ii",
              xp: 63000,
              mode: "Solo",
              hours: 0,
              prereq: "WE I (Finish all campus projects first!)",
              tags: ["Work"]
            }
          ]
        }
      ],
      swaps: [
        {
          title: "Pure Web/AI Slot 4 (No DevOps IoT)",
          detail: "Swap Inception-of-Things (25,450) for Tokenizer (9,450, Solo) → TokenizeArt (9,450, Solo) + ready set boole (7,000, Solo) = 25,900 XP — all Solo, ideal while interviewing."
        },
        {
          title: "Computer Vision Focus",
          detail: "Swap hypertube (15,750) in Slot 2 for Leaffliction (15,750, Group 2–3, prereq dslr, AI) — identical XP, deeper CV portfolio (Web-DB is already cleared in Slot 1)."
        },
        {
          title: "Smaller Team Alternative to Open Project",
          detail: "Swap Open Project (31,500, Group 4–5) for ft_lgtm (25,450, Group 2–2, prereq IoT) + ft_linear_regression (4,200, Solo) + camagru (4,200, Solo) = 33,850 XP."
        }
      ]
    }
  ],

  piscines: [
    {
      name: "Piscine Django",
      slug: "piscine-django",
      status: "active",
      totalXP: 9450,
      mode: "Solo",
      timing: "9 days · 1d max / 2d eval",
      gccCredit: "Web, Web-DB & OOP XP (all); Django - 3 - Final = 1 project",
      modules: [
        ["Django - 0 - Initiation", 0],
        ["Django - 0 - Starting", 0],
        ["Django - 0 - Oob", 1500],
        ["Django - 1 - Lib", 0],
        ["Django - 1 - Base Django", 3475],
        ["Django - 2 - SQL", 1000],
        ["Django - 3 - Sessions", 0],
        ["Django - 3 - Advanced", 0],
        ["Django - 3 - Final", 3475]
      ]
    },
    {
      name: "Mobile",
      slug: "mobile",
      status: "active",
      totalXP: 9450,
      mode: "Solo",
      timing: "6 days · 1d max / 2d eval",
      gccCredit: "Mobile & OOP XP (all); Mobile - 5 = 1 project",
      modules: [
        ["Mobile - 0 - Basic of the mobile application", 500],
        ["Mobile - 1 - Structure and logic", 950],
        ["Mobile - 2 - API and data", 1000],
        ["Mobile - 3 - Design", 2000],
        ["Mobile - 4 - Auth and dataBase", 2000],
        ["Mobile - 5 - Manage data and display", 3000]
      ]
    },
    {
      name: "Cybersecurity",
      slug: "cybersecurity",
      status: "active",
      totalXP: 9450,
      mode: "Solo",
      timing: "7 scored days + 1 optional · 1d max / 2d eval",
      gccCredit: "Security XP (all); Vaccine - Web = 1 project (Iron Dome skippable)",
      modules: [
        ["Cybersecurity - arachnida - Web", 1350],
        ["Cybersecurity - ft_otp - OTP", 1350],
        ["Cybersecurity - ft_onion - Web", 1350],
        ["Cybersecurity - Reverse me - Rev", 1350],
        ["Cybersecurity - Stockholm - Malware", 1350],
        ["(Optional) Iron Dome - Malware — skippable", 0],
        ["Cybersecurity - Inquisitor - Network", 1350],
        ["Cybersecurity - Vaccine - Web", 1350]
      ]
    },
    {
      name: "Piscine Object",
      slug: "piscine-object",
      status: "active",
      totalXP: 9450,
      mode: "Solo",
      timing: "6 days · M00–04: 1d/2d eval; M05: 2d/3d eval",
      gccCredit: "OOP XP (all); Module 05 = 1 project (unlocks Abstract_data)",
      modules: [
        ["Module 00 - Encapsulation", 945],
        ["Module 01 - Relationship", 945],
        ["Module 02 - UML", 1890],
        ["Module 03 - SOLID", 1890],
        ["Module 04 - Design Pattern", 1890],
        ["Module 05 - Practical work (14h)", 1890]
      ]
    },
    {
      name: "Piscine OCaml",
      slug: "42cursus-piscine-ocaml",
      status: "active",
      totalXP: 9450,
      mode: "Solo",
      timing: "9 days · 1d max / 2d eval",
      gccCredit: "Functional XP (all); Monoids and Monads - 3 = 1 project",
      modules: [
        ["OCAML - Basic syntax and semantics - 0", 0],
        ["OCAML - Recursion and higher-order functions - 0", 0],
        ["OCAML - Pattern Matching and Data Types - 0", 1500],
        ["OCAML - OCaml's modules language - 1", 0],
        ["OCAML - Imperative features - 1", 0],
        ["OCAML - Functor - 1", 2250],
        ["OCAML - Object Oriented Programming - 1", 0],
        ["OCAML - Object Oriented Programming - 2", 2225],
        ["OCAML - Monoids and Monads - 3", 3475]
      ]
    },
    {
      name: "Python for Data Science",
      slug: "python-for-data-science",
      status: "active",
      totalXP: 4725,
      mode: "Solo",
      timing: "5 days · 1d max / 2d eval",
      gccCredit: "AI XP (all); Python - 4 - Dod = 1 project (not Common-Core Python Modules 00–10)",
      modules: [
        ["Python - 0 - Starting", 545],
        ["Python - 1 - Array", 545],
        ["Python - 2 - DataTable", 545],
        ["Python - 3 - OOP", 545],
        ["Python - 4 - Dod", 2545]
      ]
    },
    {
      name: "Piscine Data Science",
      slug: "piscine-data-science",
      status: "active",
      totalXP: 4725,
      mode: "Solo",
      timing: "5 days · 1d max / 2d eval",
      gccCredit: "AI XP (all); Data Science - 4 = 1 project (recommended: Python for DS)",
      modules: [
        ["Data Science - 0 (Data engineer)", 545],
        ["Data Science - 1 (Data Warehouse)", 545],
        ["Data Science - 2 (Data Analyst)", 545],
        ["Data Science - 3 (Data Scientist part 1)", 545],
        ["Data Science - 4 (Data Scientist part 2)", 2545]
      ]
    },
    {
      name: "Piscine Deep Learning",
      slug: "piscine-deep-learning",
      status: "active",
      totalXP: 3375,
      mode: "Solo",
      timing: "5 days · 1d max / 2d eval",
      gccCredit: "Level & Supervisor XP only (requires piscine-data-science; not in GCC AI tag)",
      modules: [
        ["Deep Learning - 0 (Tensors)", 675],
        ["Deep Learning - 1 (Networks)", 675],
        ["Deep Learning - 2 (Vision)", 675],
        ["Deep Learning - 3 (Sequences)", 675],
        ["Deep Learning - 4 (Ship it)", 675]
      ]
    },
    {
      name: "Unity",
      slug: "unity",
      status: "active",
      totalXP: 9450,
      mode: "Solo",
      timing: "7 days · 7d eval window",
      gccCredit: "Level & Supervisor XP only",
      modules: [
        ["Unity - 0 - The basics Unity tools", 500],
        ["Unity - 1 - 3D physics, Tags, Layers and Scene", 500],
        ["Unity - 2 - 2D environment, tiles and sprites", 1000],
        ["Unity - 3 - Advanced inputs and 2D GUI", 1000],
        ["Unity - 4 - Animations and Sound", 1000],
        ["Unity - 5 - Singleton, playerPrefs and coroutines", 2000],
        ["Unity - 6 - Navmesh, light, sound and camera", 3450]
      ]
    },
    {
      name: "Java Modules 00–09",
      slug: "java-module-09",
      status: "active",
      totalXP: 15750,
      mode: "Solo",
      timing: "10 sequential modules",
      gccCredit: "All 15,750 XP held in Java Module 09; unlocks avaj-launcher, swingy & fix-me (OOP)",
      modules: [
        ["Java Module 00 through 08 (each 0 XP)", 0],
        ["Java Module 09 (holds full chain XP)", 15750]
      ]
    },
    {
      name: "Symfony & Ruby on Rails",
      slug: "piscine-symfony / piscine-ror",
      status: "blocked",
      totalXP: 9450,
      mode: "Blocked on 1337",
      timing: "Parent redirects to profile-v3",
      gccCredit: "Unavailable parent registration on 1337 (campus_id=21) — use Piscine Django instead",
      modules: [
        ["0-Initiation / Starting (0 XP) → 0-Oob", 1500],
        ["1-Composer/Gems (0 XP) → 1-Base", 3475],
        ["2-SQL", 1000],
        ["3-Sessions / Advanced (0 XP) → 3-Final", 3475]
      ]
    }
  ]
};

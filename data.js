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
    startXP: 124258,         // Level 11.99
    we1XP: 42000,            // Work Experience I (100% base)
    slotStepStandard: 56485, // Observed Supervisor increment (+56,484.5 / 120d)
    slotStepStrict: 58275,   // Linear 5-slot pace from 166,258 -> 457,632
    logtimePerSlot: 400,
    correctionsPerSlot: 3
  },

  gotchas: [
    {
      num: "01",
      severity: "critical",
      tag: "INTRA BLOCKER",
      title: "Always register Work Experience II last",
      body: "Nearly every outer-core project on 1337 Intra enforces the hard rule <code>You must not have those projects ongoing or validated: work-experience-ii</code>. Validate all campus RNCP projects before subscribing to <strong>Work Experience II</strong> (63,000 XP, Solo, ~120 days)."
    },
    {
      num: "02",
      severity: "warn",
      tag: "1337 CAMPUS 21",
      title: "Symfony & RoR piscines cannot be registered on 1337",
      body: "Child modules (<code>Symfony - 0..3</code>, <code>RoR - 0..3</code>) appear in search and GCC, but their mandatory parent pages (<code>/projects/piscine-symfony</code>, <code>/projects/piscine-ror</code>) are absent from 1337's Holy Graph and redirect to <code>profile-v3.intra.42.fr</code>. Use <strong>Piscine Django</strong> instead."
    },
    {
      num: "03",
      severity: "warn",
      tag: "CATALOG GAP",
      title: "Three GCC-listed projects do not exist on 1337",
      body: "<code>ft_malcolm</code>, <code>Vic-2-l</code>, and <code>Cow-Neck-TID</code> appear in GCC eligibility modals but are missing from 1337's Intra project graph. Exclude them when calculating category XP."
    },
    {
      num: "04",
      severity: "neutral",
      tag: "GCC TAGGING",
      title: "Intra Group status does not always equal GCC Group tag",
      body: "<code>Peace_Break</code> (2–3), <code>ft_lgtm</code> (2–2), <code>Inception of context</code> (2–3), <code>Inception of wisdom</code> (2–3), and <code>RetroEmu</code> (2–4) require teams on Intra, yet do <strong>not</strong> carry GCC's <code>Group</code> tag. They still count for XP and their specialty categories."
    },
    {
      num: "05",
      severity: "neutral",
      tag: "PISCINE RULES",
      title: "Sequential Solo modules with strict 1-day clocks",
      body: "Every parent piscine holds <strong>0 XP</strong>; registering unlocks sequential Solo days with <strong>1-day max duration / 2-day eval</strong> (<code>Piscine Object M05</code>: 2d/3d; <code>Unity</code>: 7d eval). All sub-modules count for GCC category XP, while only the final day counts as 1 project."
    },
    {
      num: "06",
      severity: "neutral",
      tag: "SUPERVISOR",
      title: "Every 4-month slot checks 3 independent gates",
      body: "To keep school benefits, each 120-day slot requires: (1) <strong>Cumulative XP ≥ Slot Milestone</strong> (+56,485 XP/slot; surplus carries over and 125%/coalition bonuses count), (2) <strong>Logtime ≥ 400h</strong> (~25h/week), and (3) <strong>Corrections ≥ 3</strong>."
    }
  ],

  roadmaps: [
    {
      id: "rncp6-opt1",
      code: "RNCP 6 · OPT 1",
      name: "Web & Mobile",
      fullTitle: "RNCP 6 — Option 1: Web & Mobile",
      subtitle: "1 Active Campus Slot (4 mo) + Work Experience II (4–6 mo)",
      targetLevel: 17,
      targetXP: 263508,
      minEvents: 10,
      durationLabel: "8–10 mo",
      thesis: "music-room (25,200 XP) double-counts for Web, Mobile, and Group. Pairing it with Inception-of-Things (25,450 XP) clears Suite and the 2nd Group project with zero prerequisite chains.",
      categoryRules: [
        { id: "suite", label: "Suite Project", type: "count", req: 1, tag: "Suite" },
        { id: "work", label: "Work Experiences", type: "count", req: 2, tag: "Work" },
        { id: "group", label: "GCC Group Projects", type: "count", req: 2, tag: "Group" },
        { id: "web-c", label: "Web Projects", type: "count", req: 2, tag: "Web" },
        { id: "web-xp", label: "Web XP", type: "xp", req: 15000, tag: "Web XP" },
        { id: "mob-c", label: "Mobile Projects", type: "count", req: 2, tag: "Mobile" },
        { id: "mob-xp", label: "Mobile XP", type: "xp", req: 10000, tag: "Mobile XP" }
      ],
      slots: [
        {
          slotNum: 1,
          code: "SLOT 01",
          title: "Campus Core · Web, Mobile & DevOps",
          window: "Months 1–4",
          isWorkSlot: false,
          note: "Zero prerequisite chains — every project unlocks immediately after Work Experience I.",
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
          code: "SLOT 02",
          title: "Final Internship · Work Experience II",
          window: "Months 5–10",
          isWorkSlot: true,
          note: "Register strictly after validating all Slot 1 projects.",
          projects: [
            {
              id: "r6o1-we2",
              name: "Work Experience II",
              slug: "work-experience-ii",
              xp: 63000,
              mode: "Solo",
              hours: 0,
              prereq: "WE I (Finish campus projects first)",
              tags: ["Work"]
            }
          ]
        }
      ],
      swaps: [
        {
          id: "r6o1-swap-nodevops",
          title: "No-DevOps Suite (AI + Web)",
          summary: "Replace Inception-of-Things with dslr → total-perspective-vortex (Suite) + red-tetris (+5,750 XP net).",
          slotNum: 1,
          removeIds: ["r6o1-iot"],
          addProjects: [
            {
              id: "r6o1-swap-dslr",
              name: "dslr",
              slug: "42cursus-dslr",
              xp: 6000,
              mode: "Group (2–2)",
              hours: 98,
              prereq: "WE I + Common Core",
              tags: ["Group"]
            },
            {
              id: "r6o1-swap-tpv",
              name: "total-perspective-vortex",
              slug: "42cursus-total-perspective-vortex",
              xp: 9450,
              mode: "Solo",
              hours: 98,
              prereq: "dslr",
              tags: ["Suite"]
            },
            {
              id: "r6o1-swap-rt",
              name: "red-tetris",
              slug: "42cursus-red-tetris",
              xp: 15750,
              mode: "Group (2–2)",
              hours: 147,
              prereq: "WE I + Common Core",
              tags: ["Web", "Web XP", "Group"]
            }
          ]
        },
        {
          id: "r6o1-swap-nomusicroom",
          title: "Smaller Teams (No music-room)",
          summary: "Replace camagru + music-room with Piscine Django + red-tetris + swifty-proteins (+11,550 XP net).",
          slotNum: 1,
          removeIds: ["r6o1-camagru", "r6o1-music-room"],
          addProjects: [
            {
              id: "r6o1-swap-django",
              name: "Piscine Django (Modules 0–3)",
              slug: "piscine-django",
              xp: 9450,
              mode: "Solo",
              hours: 63,
              prereq: "Register to piscine-django",
              tags: ["Web", "Web XP"]
            },
            {
              id: "r6o1-swap-rt2",
              name: "red-tetris",
              slug: "42cursus-red-tetris",
              xp: 15750,
              mode: "Group (2–2)",
              hours: 147,
              prereq: "WE I + Common Core",
              tags: ["Web", "Web XP", "Group"]
            },
            {
              id: "r6o1-swap-sp",
              name: "swifty-proteins",
              slug: "42cursus-swifty-proteins",
              xp: 15750,
              mode: "Group (2–2)",
              hours: 147,
              prereq: "swifty-companion",
              tags: ["Mobile", "Mobile XP", "Group"]
            }
          ]
        }
      ],
      upgradeNote: "camagru, music-room, and Inception-of-Things carry straight into RNCP 7 — Option 2 (Web-DB & AI) with zero wasted XP."
    },

    {
      id: "rncp6-opt2",
      code: "RNCP 6 · OPT 2",
      name: "Software Architecture",
      fullTitle: "RNCP 6 — Option 2: Software Architecture",
      subtitle: "OOP, Functional & Imperative · 1 Active Campus Slot (4 mo) + Work Experience II",
      targetLevel: 17,
      targetXP: 263508,
      minEvents: 10,
      durationLabel: "8–10 mo",
      thesis: "h42n42 (Solo) double-counts for Functional + OOP, and darkly (Group 2–2) double-counts for OOP + Imperative + Group—clearing all three paradigms plus Suite in just 5 projects.",
      categoryRules: [
        { id: "suite", label: "Suite Project", type: "count", req: 1, tag: "Suite" },
        { id: "work", label: "Work Experiences", type: "count", req: 2, tag: "Work" },
        { id: "group", label: "GCC Group Projects", type: "count", req: 2, tag: "Group" },
        { id: "oop-c", label: "OOP Projects", type: "count", req: 2, tag: "OOP" },
        { id: "oop-xp", label: "OOP XP", type: "xp", req: 10000, tag: "OOP XP" },
        { id: "fn-c", label: "Functional Projects", type: "count", req: 2, tag: "Functional" },
        { id: "fn-xp", label: "Functional XP", type: "xp", req: 10000, tag: "Functional XP" },
        { id: "imp-c", label: "Imperative Projects", type: "count", req: 2, tag: "Imperative" },
        { id: "imp-xp", label: "Imperative XP", type: "xp", req: 10000, tag: "Imperative XP" }
      ],
      slots: [
        {
          slotNum: 1,
          code: "SLOT 01",
          title: "Campus Core · Multi-Paradigm Stack",
          window: "Months 1–4",
          isWorkSlot: false,
          note: "Single short prerequisite chain (ft_turing → h42n42). Every paradigm finishes above 15,750 XP.",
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
          code: "SLOT 02",
          title: "Final Internship · Work Experience II",
          window: "Months 5–10",
          isWorkSlot: true,
          note: "Register strictly after validating all Slot 1 projects.",
          projects: [
            {
              id: "r6o2-we2",
              name: "Work Experience II",
              slug: "work-experience-ii",
              xp: 63000,
              mode: "Solo",
              hours: 0,
              prereq: "WE I (Finish campus projects first)",
              tags: ["Work"]
            }
          ]
        }
      ],
      swaps: [
        {
          id: "r6o2-swap-elf",
          title: "Pure Low-Level Suite (ELF Chain)",
          summary: "Replace malloc + Inception-of-Things with woody-woodpacker → famine → pestilence (Suite + Imperative, 59,850 XP total).",
          slotNum: 1,
          removeIds: ["r6o2-malloc", "r6o2-iot"],
          addProjects: [
            {
              id: "r6o2-swap-ww",
              name: "woody-woodpacker",
              slug: "42cursus-woody-woodpacker",
              xp: 9450,
              mode: "Group (2–2)",
              hours: 49,
              prereq: "WE I + Common Core",
              tags: ["Imperative", "Imperative XP", "Group"]
            },
            {
              id: "r6o2-swap-fam",
              name: "famine",
              slug: "42cursus-famine",
              xp: 9450,
              mode: "Group (2–2)",
              hours: 98,
              prereq: "woody-woodpacker",
              tags: ["Imperative", "Imperative XP", "Group"]
            },
            {
              id: "r6o2-swap-pest",
              name: "pestilence",
              slug: "42cursus-pestilence",
              xp: 15750,
              mode: "Group (2–2)",
              hours: 196,
              prereq: "famine",
              tags: ["Imperative", "Imperative XP", "Suite", "Group"]
            }
          ]
        }
      ],
      upgradeNote: "darkly, malloc, and Inception-of-Things (or the woody-woodpacker → pestilence chain) roll directly into RNCP 7 — Option 1."
    },

    {
      id: "rncp7-opt1",
      code: "RNCP 7 · OPT 1",
      name: "SysAdmin, Kernel & Sec",
      fullTitle: "RNCP 7 — Option 1: SysAdmin, Unix/Kernel & Security",
      subtitle: "4 Active Campus Slots (16 mo) + Work Experience II (4–6 mo)",
      targetLevel: 21,
      targetXP: 457632,
      minEvents: 15,
      durationLabel: "20–22 mo",
      thesis: "SysAdmin clears in Slot 1, Unix/Kernel in Slot 2 via fast Solo kernel modules, and Security in Slot 3—leaving a light ~308h Slot 4 buffer while interviewing for Work Experience II.",
      categoryRules: [
        { id: "suite", label: "Suite Project", type: "count", req: 1, tag: "Suite" },
        { id: "work", label: "Work Experiences", type: "count", req: 2, tag: "Work" },
        { id: "group", label: "GCC Group Projects", type: "count", req: 2, tag: "Group" },
        { id: "sys-c", label: "SysAdmin Projects", type: "count", req: 3, tag: "SysAdmin" },
        { id: "sys-xp", label: "SysAdmin XP", type: "xp", req: 50000, tag: "SysAdmin XP" },
        { id: "unix-c", label: "Unix/Kernel Projects", type: "count", req: 2, tag: "Unix/Kernel" },
        { id: "unix-xp", label: "Unix/Kernel XP", type: "xp", req: 30000, tag: "Unix/Kernel XP" },
        { id: "sec-c", label: "Security Projects", type: "count", req: 3, tag: "Security" },
        { id: "sec-xp", label: "Security XP", type: "xp", req: 50000, tag: "Security XP" }
      ],
      slots: [
        {
          slotNum: 1,
          code: "SLOT 01",
          title: "SysAdmin & Networking Core",
          window: "Months 1–4",
          isWorkSlot: false,
          note: "Clears SysAdmin (57,350/50k XP), Suite, and Group in Slot 1; ft_linux unlocks Slot 2 kernel projects.",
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
          code: "SLOT 02",
          title: "Unix/Kernel Deep Dive & Observability",
          window: "Months 5–8",
          isWorkSlot: false,
          note: "3 Solo kernel projects + 1 Group observability stack. Clears Unix/Kernel (48,300/30k XP).",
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
          code: "SLOT 03",
          title: "Security & Exploitation",
          window: "Months 9–12",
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
          code: "SLOT 04",
          title: "Security Finale & Interview Buffer",
          window: "Months 13–16",
          isWorkSlot: false,
          note: "Intentionally light (~308h est.) thanks to surplus from Slots 1–3, leaving bandwidth for WE II interviews.",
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
              name: "Cybersecurity Piscine (7 scored days)",
              slug: "cybersecurity",
              xp: 9450,
              mode: "Solo",
              hours: 63,
              prereq: "Register to cybersecurity (Iron Dome skippable)",
              tags: ["Security", "Security XP"]
            }
          ]
        },
        {
          slotNum: 5,
          code: "SLOT 05",
          title: "Final Internship · Work Experience II",
          window: "Months 17–22",
          isWorkSlot: true,
          note: "Register strictly after Slots 1–4 validate. Clears Level 21 (457,632 XP).",
          projects: [
            {
              id: "r7o1-we2",
              name: "Work Experience II",
              slug: "work-experience-ii",
              xp: 63000,
              mode: "Solo",
              hours: 0,
              prereq: "WE I (Finish campus projects first)",
              tags: ["Work"]
            }
          ]
        }
      ],
      swaps: [
        {
          id: "r7o1-swap-cloud",
          title: "Cloud / K8s Slot 4",
          summary: "Swap woody-woodpacker + Cybersecurity Piscine for Inception of context (19,800 XP, Group 2–3, prereq IoT).",
          slotNum: 4,
          removeIds: ["r7o1-woody", "r7o1-cyberpiscine"],
          addProjects: [
            {
              id: "r7o1-swap-ioc",
              name: "Inception of context",
              slug: "inception-of-context",
              xp: 19800,
              mode: "Group (2–3)",
              hours: 220,
              prereq: "Inception-of-Things (Slot 1)",
              tags: ["SysAdmin", "SysAdmin XP"]
            }
          ]
        },
        {
          id: "r7o1-swap-kernel",
          title: "Deeper Kernel Slot 2",
          summary: "Swap ft_lgtm for little-penguin-1 (Solo) + filesystem (Group 2–2) for pure OS/kernel focus (25,200 XP).",
          slotNum: 2,
          removeIds: ["r7o1-lgtm"],
          addProjects: [
            {
              id: "r7o1-swap-lp1",
              name: "little-penguin-1",
              slug: "42cursus-little-penguin-1",
              xp: 9450,
              mode: "Solo",
              hours: 100,
              prereq: "ft_linux (Slot 1)",
              tags: ["Unix/Kernel", "Unix/Kernel XP"]
            },
            {
              id: "r7o1-swap-fs",
              name: "filesystem",
              slug: "42cursus-filesystem",
              xp: 15750,
              mode: "Group (2–2)",
              hours: 196,
              prereq: "ft_linux (Slot 1)",
              tags: ["Unix/Kernel", "Unix/Kernel XP", "Group"]
            }
          ]
        }
      ],
      upgradeNote: "Already clears RNCP 6 — Option 2 prerequisites along the way if you add ft_turing + h42n42."
    },

    {
      id: "rncp7-opt2",
      code: "RNCP 7 · OPT 2",
      name: "Web-Database & AI",
      fullTitle: "RNCP 7 — Option 2: Web-Database & Artificial Intelligence",
      subtitle: "4 Active Campus Slots (16 mo) + Work Experience II (4–6 mo)",
      targetLevel: 21,
      targetXP: 457632,
      minEvents: 15,
      durationLabel: "20–22 mo",
      thesis: "Clears Web-DB in Slot 1 (59.8k/50k), runs the full ML/DL stack + Suite in Slot 2, hits high-XP/hour Game & Symbolic AI in Slot 3 (94.9k/70k), and caps off with Open Project + K8s in Slot 4.",
      categoryRules: [
        { id: "suite", label: "Suite Project", type: "count", req: 1, tag: "Suite" },
        { id: "work", label: "Work Experiences", type: "count", req: 2, tag: "Work" },
        { id: "group", label: "GCC Group Projects", type: "count", req: 2, tag: "Group" },
        { id: "web-c", label: "Web-DB Projects", type: "count", req: 2, tag: "Web-DB" },
        { id: "web-xp", label: "Web-DB XP", type: "xp", req: 50000, tag: "Web-DB XP" },
        { id: "ai-c", label: "AI Projects", type: "count", req: 3, tag: "AI" },
        { id: "ai-xp", label: "AI XP", type: "xp", req: 70000, tag: "AI XP" }
      ],
      slots: [
        {
          slotNum: 1,
          code: "SLOT 01",
          title: "Full-Stack Web & Database Core",
          window: "Months 1–4",
          isWorkSlot: false,
          note: "Clears Web-Database (59,850/50k XP) and Group in Slot 1; matcha unlocks hypertube.",
          projects: [
            {
              id: "r7o2-django",
              name: "Piscine Django (Modules 0–3)",
              slug: "piscine-django",
              xp: 9450,
              mode: "Solo",
              hours: 63,
              prereq: "Register to piscine-django (9 days)",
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
          code: "SLOT 02",
          title: "ML Foundations & Streaming",
          window: "Months 5–8",
          isWorkSlot: false,
          note: "Two 1-week Python/DS piscines + shared NumPy/ML pipeline (dslr → MLP, TPV, Learn2Slither). Clears Suite.",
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
              name: "Python for Data Science (0–4)",
              slug: "python-for-data-science",
              xp: 4725,
              mode: "Solo",
              hours: 35,
              prereq: "Register to python-for-data-science",
              tags: ["AI", "AI XP"]
            },
            {
              id: "r7o2-piscineds",
              name: "Piscine Data Science (0–4)",
              slug: "piscine-data-science",
              xp: 4725,
              mode: "Solo",
              hours: 35,
              prereq: "Recommended: python-for-data-science",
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
          code: "SLOT 03",
          title: "Game AI, Search & Symbolic AI",
          window: "Months 9–12",
          isWorkSlot: false,
          note: "n-puzzle unlocks gomoku, krpsim, and expert-system at once. Clears AI (94,900/70k XP).",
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
          code: "SLOT 04",
          title: "Production Capstone & Deployment",
          window: "Months 13–16",
          isWorkSlot: false,
          note: "Submit your Open Project subject near the end of Slot 3 so its 2-step flow finishes in Slot 4.",
          projects: [
            {
              id: "r7o2-open",
              name: "Open Project",
              slug: "open-project",
              xp: 31500,
              mode: "Group (4–5)",
              hours: 300,
              prereq: "WE I + Common Core (Define → Complete)",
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
          code: "SLOT 05",
          title: "Final Internship · Work Experience II",
          window: "Months 17–22",
          isWorkSlot: true,
          note: "Register strictly after Slots 1–4 validate. Clears Level 21 (457,632 XP).",
          projects: [
            {
              id: "r7o2-we2",
              name: "Work Experience II",
              slug: "work-experience-ii",
              xp: 63000,
              mode: "Solo",
              hours: 0,
              prereq: "WE I (Finish campus projects first)",
              tags: ["Work"]
            }
          ]
        }
      ],
      swaps: [
        {
          id: "r7o2-swap-solo4",
          title: "Pure Web/AI Slot 4 (No DevOps)",
          summary: "Replace Inception-of-Things with Tokenizer → TokenizeArt + ready set boole (25,900 XP, all Solo).",
          slotNum: 4,
          removeIds: ["r7o2-iot"],
          addProjects: [
            {
              id: "r7o2-swap-tok",
              name: "Tokenizer",
              slug: "tokenizer",
              xp: 9450,
              mode: "Solo",
              hours: 98,
              prereq: "WE I + Common Core",
              tags: ["Web-DB", "Web-DB XP"]
            },
            {
              id: "r7o2-swap-tokart",
              name: "TokenizeArt",
              slug: "tokenizeart",
              xp: 9450,
              mode: "Solo",
              hours: 98,
              prereq: "Tokenizer",
              tags: ["Web-DB", "Web-DB XP"]
            },
            {
              id: "r7o2-swap-rsb",
              name: "ready set boole",
              slug: "ready-set-boole",
              xp: 7000,
              mode: "Solo",
              hours: 110,
              prereq: "WE I + Common Core",
              tags: ["AI", "AI XP"]
            }
          ]
        },
        {
          id: "r7o2-swap-cv",
          title: "Computer Vision Slot 2",
          summary: "Replace hypertube with Leaffliction (15,750 XP, Group 2–3, prereq dslr) for deeper CV focus.",
          slotNum: 2,
          removeIds: ["r7o2-hypertube"],
          addProjects: [
            {
              id: "r7o2-swap-leaf",
              name: "Leaffliction",
              slug: "leaffliction",
              xp: 15750,
              mode: "Group (2–3)",
              hours: 294,
              prereq: "dslr",
              tags: ["AI", "AI XP", "Group"]
            }
          ]
        }
      ],
      upgradeNote: "Swap Open Project (31,500) for ft_lgtm (25,450) + ft_linear_regression (4,200) + camagru (4,200) if you prefer smaller teams."
    }
  ],

  piscines: [
    {
      name: "Piscine Django",
      slug: "piscine-django",
      category: "Web / OOP",
      status: "active",
      totalXP: 9450,
      days: 9,
      timing: "1d max · 2d eval",
      gccCredit: "All modules count for Web, Web-DB & OOP XP; Django - 3 - Final counts as 1 project.",
      modules: [
        ["0 · Initiation", 0],
        ["0 · Starting", 0],
        ["0 · Oob", 1500],
        ["1 · Lib", 0],
        ["1 · Base Django", 3475],
        ["2 · SQL", 1000],
        ["3 · Sessions", 0],
        ["3 · Advanced", 0],
        ["3 · Final", 3475]
      ]
    },
    {
      name: "Mobile",
      slug: "mobile",
      category: "Mobile / OOP",
      status: "active",
      totalXP: 9450,
      days: 6,
      timing: "1d max · 2d eval",
      gccCredit: "All modules count for Mobile & OOP XP; Mobile - 5 counts as 1 project.",
      modules: [
        ["0 · Basic of the mobile application", 500],
        ["1 · Structure and logic", 950],
        ["2 · API and data", 1000],
        ["3 · Design", 2000],
        ["4 · Auth and dataBase", 2000],
        ["5 · Manage data and display", 3000]
      ]
    },
    {
      name: "Cybersecurity",
      slug: "cybersecurity",
      category: "Security",
      status: "active",
      totalXP: 9450,
      days: 7,
      timing: "1d max · 2d eval",
      gccCredit: "All 7 scored modules count for Security XP; Vaccine - Web = 1 project. Iron Dome (0 XP) is skippable.",
      modules: [
        ["arachnida · Web", 1350],
        ["ft_otp · OTP", 1350],
        ["ft_onion · Web", 1350],
        ["Reverse me · Rev", 1350],
        ["Stockholm · Malware", 1350],
        ["Iron Dome (Optional, skippable)", 0],
        ["Inquisitor · Network", 1350],
        ["Vaccine · Web", 1350]
      ]
    },
    {
      name: "Piscine Object",
      slug: "piscine-object",
      category: "OOP",
      status: "active",
      totalXP: 9450,
      days: 6,
      timing: "M00–04: 1d/2d · M05: 2d/3d",
      gccCredit: "All modules count for OOP XP; Module 05 = 1 project and unlocks Abstract_data (20,084 XP).",
      modules: [
        ["Module 00 · Encapsulation", 945],
        ["Module 01 · Relationship", 945],
        ["Module 02 · UML", 1890],
        ["Module 03 · SOLID", 1890],
        ["Module 04 · Design Pattern", 1890],
        ["Module 05 · Practical work (14h)", 1890]
      ]
    },
    {
      name: "Piscine OCaml",
      slug: "42cursus-piscine-ocaml",
      category: "Functional",
      status: "active",
      totalXP: 9450,
      days: 9,
      timing: "1d max · 2d eval",
      gccCredit: "All modules count for Functional XP; Monoids and Monads - 3 counts as 1 project.",
      modules: [
        ["0 · Basic syntax & semantics", 0],
        ["0 · Recursion & higher-order", 0],
        ["0 · Pattern Matching & Data Types", 1500],
        ["1 · OCaml's modules language", 0],
        ["1 · Imperative features", 0],
        ["1 · Functor", 2250],
        ["1 · Object Oriented Programming", 0],
        ["2 · Object Oriented Programming", 2225],
        ["3 · Monoids and Monads", 3475]
      ]
    },
    {
      name: "Python for Data Science",
      slug: "python-for-data-science",
      category: "AI",
      status: "active",
      totalXP: 4725,
      days: 5,
      timing: "1d max · 2d eval",
      gccCredit: "All modules count for AI XP; Python - 4 - Dod = 1 project. Distinct from Common-Core Python Modules 00–10.",
      modules: [
        ["0 · Starting", 545],
        ["1 · Array", 545],
        ["2 · DataTable", 545],
        ["3 · OOP", 545],
        ["4 · Dod", 2545]
      ]
    },
    {
      name: "Piscine Data Science",
      slug: "piscine-data-science",
      category: "AI",
      status: "active",
      totalXP: 4725,
      days: 5,
      timing: "1d max · 2d eval",
      gccCredit: "All modules count for AI XP; Data Science - 4 = 1 project. Recommended prereq: Python for Data Science.",
      modules: [
        ["0 · Data engineer", 545],
        ["1 · Data Warehouse", 545],
        ["2 · Data Analyst", 545],
        ["3 · Data Scientist part 1", 545],
        ["4 · Data Scientist part 2", 2545]
      ]
    },
    {
      name: "Piscine Deep Learning",
      slug: "piscine-deep-learning",
      category: "General XP",
      status: "active",
      totalXP: 3375,
      days: 5,
      timing: "1d max · 2d eval",
      gccCredit: "Requires piscine-data-science. Counts toward Level & Supervisor XP only (not in GCC AI tag list).",
      modules: [
        ["0 · Tensors", 675],
        ["1 · Networks", 675],
        ["2 · Vision", 675],
        ["3 · Sequences", 675],
        ["4 · Ship it", 675]
      ]
    },
    {
      name: "Unity",
      slug: "unity",
      category: "General XP",
      status: "active",
      totalXP: 9450,
      days: 7,
      timing: "7d eval window",
      gccCredit: "Counts toward Level & Supervisor XP only.",
      modules: [
        ["0 · Basics Unity tools", 500],
        ["1 · 3D physics, Tags, Layers", 500],
        ["2 · 2D environment & sprites", 1000],
        ["3 · Inputs & 2D GUI", 1000],
        ["4 · Animations & Sound", 1000],
        ["5 · Singleton & coroutines", 2000],
        ["6 · Navmesh, light & camera", 3450]
      ]
    },
    {
      name: "Java Modules 00–09",
      slug: "java-module-09",
      category: "OOP Unlock",
      status: "active",
      totalXP: 15750,
      days: 10,
      timing: "10 sequential modules",
      gccCredit: "All 15,750 XP is concentrated on Java Module 09. Unlocks avaj-launcher (4.2k), swingy (9.45k) & fix-me (15.75k).",
      modules: [
        ["Java Modules 00 – 08 (each 0 XP)", 0],
        ["Java Module 09 (Full chain XP)", 15750]
      ]
    },
    {
      name: "Symfony & Ruby on Rails",
      slug: "piscine-symfony / piscine-ror",
      category: "Blocked on 1337",
      status: "blocked",
      totalXP: 9450,
      days: 9,
      timing: "Parent redirects to profile-v3",
      gccCredit: "Parent registration pages are inaccessible on 1337 (campus 21). Use Piscine Django instead.",
      modules: [
        ["0 · Initiation / Starting (0) → Oob", 1500],
        ["1 · Composer/Gems (0) → Base", 3475],
        ["2 · SQL", 1000],
        ["3 · Sessions / Advanced (0) → Final", 3475]
      ]
    }
  ]
};

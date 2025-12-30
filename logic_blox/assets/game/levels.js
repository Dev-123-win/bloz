export const levels = [
    {
        level: 1,
        name: "The Fit",
        map: [
            [1, 1, 1, 0, 0, 0],
            [1, 8, 1, 1, 1, 1], // Wide space to experiment
            [1, 1, 1, 1, 1, 1],
            [0, 0, 0, 1, 0, 0], // The "Neck"
            [0, 0, 0, 9, 0, 0], // The Island. Must be upright here.
            [0, 0, 0, 1, 0, 0]  // Safety tile
        ],
        switches: []
    },
    {
        level: 2,
        name: "The L-Shape",
        map: [
            [0, 0, 0, 1, 1, 1, 1],
            [0, 0, 0, 1, 1, 1, 1],
            [1, 1, 1, 1, 0, 0, 0],
            [1, 8, 1, 1, 0, 0, 0],
            [1, 1, 1, 0, 0, 0, 0],
            [0, 9, 0, 0, 0, 0, 0], // Offset hole
            [0, 1, 0, 0, 0, 0, 0]  // Safety tile
        ],
        switches: []
    },
    {
        level: 3,
        name: "The Gap",
        map: [
            [1, 8, 1, 0, 0, 0, 0, 0, 0],
            [1, 1, 1, 0, 0, 0, 1, 1, 1], // Gap at index 3
            [0, 0, 0, 0, 3, 0, 1, 9, 1], // Switch at y=2, x=4
            [0, 0, 0, 0, 0, 0, 1, 1, 1]
        ],
        switches: [
            { type: 'soft', x: 4, y: 2, targets: [{ x: 3, y: 1 }, { x: 4, y: 1 }, { x: 5, y: 1 }] }
        ]
    },
    {
        level: 4,
        name: "Heavy Duty",
        map: [
            [1, 8, 1, 1, 1, 0],
            [1, 1, 1, 1, 1, 0],
            [0, 0, 4, 0, 0, 0], // Hard switch isolated
            [0, 0, 0, 0, 0, 0], // Bridge starts empty
            [0, 0, 1, 1, 1, 0],
            [0, 0, 1, 9, 1, 0],
            [0, 0, 0, 1, 0, 0] // Safety tile
        ],
        switches: [
            { type: 'hard', x: 2, y: 2, targets: [{ x: 2, y: 3 }] }
        ]
    },
    {
        level: 5,
        name: "Fragile Path",
        map: [
            [1, 8, 1, 0, 0],
            [1, 1, 1, 0, 0],
            [0, 2, 0, 0, 0], // Fragile!
            [0, 2, 0, 0, 0], // Fragile!
            [0, 2, 0, 0, 0], // Fragile!
            [1, 1, 1, 0, 0],
            [1, 9, 1, 0, 0],
            [0, 1, 0, 0, 0] // Safety tile
        ],
        switches: []
    },
    {
        level: 6,
        name: "On and Off",
        map: [
            [1, 8, 1, 3, 1, 0, 0, 0], // Switch A (Opens)
            [1, 1, 1, 1, 1, 0, 0, 0],
            [0, 0, 0, 0, 0, 0, 1, 1], // Bridge y=2, x=5
            [0, 0, 0, 0, 0, 1, 9, 1], // Added safety left of goal
            [0, 0, 0, 3, 0, 0, 1, 1]  // Switch B (Closes/Traps)
        ],
        switches: [
            { type: 'soft', x: 3, y: 0, targets: [{ x: 5, y: 2 }, { x: 5, y: 3 }, { x: 5, y: 4 }] },
            { type: 'soft', x: 3, y: 4, targets: [{ x: 5, y: 2 }, { x: 5, y: 3 }, { x: 5, y: 4 }] }
        ]
    },
    {
        level: 7,
        name: "Islands",
        map: [
            [1, 1, 1, 0, 0, 1, 1, 1],
            [1, 8, 1, 1, 1, 1, 9, 1],
            [1, 1, 1, 0, 0, 1, 1, 1]
        ],
        switches: []
    },
    {
        level: 8,
        name: "Careful Steps",
        map: [
            [1, 8, 1, 0, 0, 0],
            [1, 1, 1, 1, 0, 9, 1], // Fixed gap (index 3), Bridge (index 4), Goal (index 5), Safety (index 6)
            [0, 2, 0, 0, 0, 0],
            [0, 2, 4, 2, 0, 0],
            [0, 2, 2, 2, 0, 0],
            [0, 0, 0, 0, 0, 0]
        ],
        switches: [
            { type: 'hard', x: 2, y: 3, targets: [{ x: 4, y: 1 }] }
        ]
    },
    {
        level: 9,
        name: "Snake",
        map: [
            [1, 1, 1, 1, 1, 1, 1, 1, 1, 9, 1], // Safety right of goal
            [1, 0, 0, 0, 0, 0, 0, 0, 0, 1],
            [1, 0, 1, 1, 1, 1, 1, 1, 0, 1],
            [1, 0, 1, 0, 0, 0, 0, 1, 0, 1],
            [1, 0, 1, 0, 1, 8, 0, 1, 0, 1],
            [1, 0, 1, 0, 1, 1, 0, 1, 0, 1],
            [1, 0, 1, 1, 1, 1, 1, 1, 0, 1],
            [1, 1, 1, 1, 1, 1, 1, 1, 1, 1]
        ],
        switches: []
    },
    {
        level: 10,
        name: "Mastery",
        map: [
            [0, 0, 1, 1, 1, 0, 0, 0],
            [0, 0, 1, 8, 1, 0, 0, 0],
            [3, 1, 1, 2, 1, 1, 1, 4],
            [0, 0, 0, 2, 0, 0, 0, 0],
            [0, 0, 0, 0, 0, 0, 0, 0], // Bridge A y=4
            [0, 0, 0, 0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0, 0, 0, 0], // Bridge B y=6
            [0, 0, 0, 9, 0, 0, 0, 0],
            [0, 0, 0, 1, 0, 0, 0, 0] // Safety tile
        ],
        switches: [
            { type: 'soft', x: 0, y: 2, targets: [{ x: 3, y: 4 }, { x: 3, y: 5 }] },
            { type: 'hard', x: 7, y: 2, targets: [{ x: 3, y: 6 }] }
        ]
    },
    {
        level: 11,
        name: "The Butterfly",
        map: [
            [2, 2, 0, 0, 0, 0, 2, 2],
            [2, 2, 1, 1, 1, 1, 2, 2],
            [0, 1, 1, 8, 1, 1, 1, 0],
            [0, 1, 1, 1, 1, 1, 1, 0],
            [2, 2, 1, 1, 1, 1, 2, 2],
            [2, 2, 0, 0, 0, 0, 9, 2], // 9 Goal
            [0, 0, 0, 0, 0, 0, 1, 0]  // Safety
        ],
        switches: []
    },
    {
        level: 12,
        name: "Double Cross",
        map: [
            [1, 8, 1, 0, 0, 0, 1, 9, 1], // Goal at end
            [1, 1, 1, 0, 0, 0, 1, 1, 1],
            [0, 3, 0, 0, 0, 0, 0, 3, 0], // Switches
            [0, 1, 0, 0, 0, 0, 0, 1, 0],
            [0, 1, 1, 1, 1, 1, 1, 1, 0]  // Connection
        ],
        switches: [
            { type: 'soft', x: 1, y: 2, targets: [{ x: 3, y: 0 }, { x: 4, y: 0 }, { x: 5, y: 0 }] }, // Opens Bridge A
            { type: 'soft', x: 7, y: 2, targets: [{ x: 3, y: 1 }, { x: 4, y: 1 }, { x: 5, y: 1 }] }  // Opens Bridge B (useless path?) or toggle logic
            // Note: Simplistic toggle implementation in main.js toggles visible state.
            // So hitting switch 1 makes Bridge A visible. Hitting it again makes it invisible.
        ]
    },
    {
        level: 13,
        name: "Fragile Highway",
        map: [
            [1, 8, 1, 0, 0, 0, 0],
            [2, 2, 2, 2, 2, 2, 0], // Fragile path
            [1, 1, 1, 1, 1, 1, 0], // Safe path
            [0, 0, 0, 0, 0, 1, 1],
            [0, 0, 0, 0, 0, 9, 1],
            [0, 0, 0, 0, 0, 1, 0]  // Safety
        ],
        switches: []
    },
    {
        level: 14,
        name: "Triple Lock",
        map: [
            [1, 8, 1, 0, 4, 1, 1],
            [1, 1, 1, 0, 0, 0, 1],
            [0, 0, 0, 0, 0, 0, 4],
            [4, 0, 0, 1, 1, 1, 1],
            [1, 1, 1, 1, 0, 0, 0],
            [0, 0, 0, 0, 0, 1, 9],
            [0, 0, 0, 0, 0, 0, 1]  // Safety
        ],
        switches: [
            { type: 'hard', x: 4, y: 0, targets: [{ x: 3, y: 5 }] }, // Bridge part 1
            { type: 'hard', x: 6, y: 2, targets: [{ x: 4, y: 5 }] }, // Bridge part 2
            { type: 'hard', x: 0, y: 3, targets: [{ x: 2, y: 5 }] }  // Bridge part 3
        ]
    },
    {
        level: 15,
        name: "Spiral Cage",
        map: [
            [1, 1, 1, 1, 1, 1, 9],
            [1, 0, 0, 0, 0, 0, 1],
            [1, 0, 1, 1, 1, 0, 1],
            [1, 0, 1, 8, 1, 0, 1], // Start center
            [1, 0, 1, 0, 0, 0, 1],
            [1, 0, 1, 1, 1, 1, 1],
            [1, 0, 0, 0, 0, 0, 0],
            [1, 1, 1, 1, 1, 1, 1],
            [0, 0, 0, 0, 0, 0, 1] // Safety
        ],
        switches: []
    },
    {
        level: 16,
        name: "Leap of Faith",
        map: [
            [1, 8, 1, 0, 0, 0, 0],
            [1, 1, 1, 0, 0, 0, 0],
            [0, 3, 0, 0, 0, 0, 0], // Switch reveals hidden path
            [0, 0, 0, 0, 0, 0, 0], // Hidden path
            [0, 0, 0, 0, 0, 0, 0],
            [0, 0, 0, 0, 1, 9, 1],
            [0, 0, 0, 0, 0, 1, 0]  // Safety
        ],
        switches: [
            { type: 'soft', x: 1, y: 2, targets: [{ x: 3, y: 2 }, { x: 3, y: 3 }, { x: 3, y: 4 }, { x: 4, y: 4 }] }
        ]
    },
    {
        level: 17,
        name: "Checkerboard",
        map: [
            [1, 8, 1, 0, 1, 0, 1],
            [0, 1, 0, 1, 0, 1, 0],
            [1, 0, 1, 0, 1, 0, 1],
            [0, 1, 0, 1, 0, 1, 0],
            [1, 0, 1, 0, 1, 9, 1],
            [0, 1, 0, 0, 0, 1, 0] // Safety
        ],
        switches: []
    },
    {
        level: 18,
        name: "The Fork",
        map: [
            [0, 0, 1, 9, 1, 0, 0],
            [0, 0, 0, 1, 0, 0, 0], // Safety
            [1, 1, 1, 1, 1, 1, 1], // The Junction
            [1, 0, 0, 0, 0, 0, 1],
            [1, 0, 0, 8, 0, 0, 1],
            [1, 0, 0, 1, 0, 0, 1],
            [1, 1, 1, 1, 1, 1, 1]
        ],
        switches: []
    },
    {
        level: 19,
        name: "Orange Prison",
        map: [
            [1, 8, 1, 0, 0, 0],
            [1, 1, 1, 0, 2, 2], // Fragile surrounding
            [0, 0, 0, 2, 9, 2], // Goal inside
            [0, 0, 0, 2, 1, 2], // Entry point?
            [0, 0, 0, 1, 1, 1]
        ],
        switches: []
    },
    {
        level: 20,
        name: "Grandmaster",
        map: [
            [1, 8, 1, 0, 0, 4, 0, 0],
            [1, 1, 1, 0, 0, 1, 0, 0],
            [0, 0, 0, 0, 0, 1, 0, 0],
            [0, 3, 0, 0, 2, 2, 2, 0],
            [0, 1, 0, 0, 2, 1, 2, 0],
            [0, 0, 0, 0, 2, 9, 2, 0],
            [0, 0, 0, 0, 0, 1, 0, 0] // Safety
        ],
        switches: [
            { type: 'soft', x: 1, y: 3, targets: [{ x: 2, y: 1 }, { x: 3, y: 1 }] },
            { type: 'hard', x: 5, y: 0, targets: [{ x: 3, y: 3 }] } // Bridge to fragile section
        ]
    },
    {
        level: 21,
        name: "The Mesh",
        map: [
            [1, 0, 1, 0, 1, 0, 1, 8],
            [0, 1, 0, 1, 0, 1, 0, 1],
            [1, 0, 1, 0, 1, 0, 1, 0],
            [0, 1, 0, 1, 0, 1, 0, 1],
            [1, 0, 1, 0, 1, 0, 1, 9],
            [0, 1, 0, 1, 0, 0, 1, 1], // Safety
            [1, 1, 1, 1, 1, 1, 1, 1]  // Safe return path
        ],
        switches: []
    },
    {
        level: 22,
        name: "Three Keys",
        map: [
            [3, 0, 0, 0, 1, 0, 0, 0, 3], // Switches Left/Right
            [1, 1, 1, 0, 1, 0, 1, 1, 1],
            [0, 0, 0, 0, 1, 0, 0, 0, 0],
            [0, 0, 0, 0, 8, 0, 0, 0, 0], // Center Start
            [0, 0, 0, 0, 1, 0, 0, 0, 0],
            [3, 1, 1, 1, 1, 1, 1, 1, 1], // Switch Bottom
            [0, 0, 0, 0, 0, 0, 0, 0, 0], // Bridge Gap
            [0, 0, 0, 0, 9, 0, 0, 0, 0],
            [0, 0, 0, 0, 1, 0, 0, 0, 0] // Safety
        ],
        switches: [
            { type: 'soft', x: 0, y: 0, targets: [{ x: 4, y: 6 }] },
            { type: 'soft', x: 8, y: 0, targets: [{ x: 3, y: 6 }] },
            { type: 'soft', x: 0, y: 5, targets: [{ x: 5, y: 6 }] }
        ]
    },
    {
        level: 23,
        name: "Fragile Spiral",
        map: [
            [2, 2, 2, 2, 2, 2, 9],
            [2, 0, 0, 0, 0, 0, 1], // Safety
            [2, 0, 2, 2, 2, 0, 0],
            [2, 0, 2, 8, 2, 0, 0],
            [2, 0, 2, 0, 0, 0, 0],
            [2, 0, 2, 2, 2, 2, 2],
            [2, 0, 0, 0, 0, 0, 0],
            [2, 2, 2, 2, 2, 2, 2]
        ],
        switches: []
    },
    {
        level: 24,
        name: "The Decoy",
        map: [
            [1, 8, 3, 1, 1, 1, 1], // Switch A (Decoy/Close)
            [1, 1, 0, 0, 0, 0, 0],
            [1, 0, 0, 0, 0, 0, 0],
            [1, 1, 1, 3, 1, 0, 0], // Switch B (Real)
            [0, 0, 0, 1, 0, 0, 0],
            [0, 0, 0, 1, 0, 0, 1], // Bridge
            [0, 0, 0, 1, 1, 1, 9],
            [0, 0, 0, 0, 0, 0, 1] // Safety
        ],
        switches: [
            { type: 'soft', x: 2, y: 0, targets: [{ x: 6, y: 5 }] }, // Toggles bridge
            { type: 'soft', x: 3, y: 3, targets: [{ x: 6, y: 5 }] }  // Toggles bridge
        ]
    },
    {
        level: 25,
        name: "Tightrope",
        map: [
            [1, 8, 0, 0, 0, 0, 0],
            [1, 1, 1, 1, 1, 0, 0],
            [0, 0, 0, 0, 1, 0, 0],
            [0, 1, 1, 1, 1, 0, 0],
            [0, 1, 0, 0, 0, 0, 0],
            [0, 1, 1, 1, 1, 1, 0],
            [0, 0, 0, 0, 0, 1, 0],
            [9, 1, 1, 1, 1, 1, 0],
            [1, 0, 0, 0, 0, 0, 0] // Safety
        ],
        switches: []
    },
    {
        level: 26,
        name: "The Teleport",
        map: [
            [1, 8, 1, 3, 0, 0, 0, 0, 9],
            [1, 1, 1, 1, 0, 0, 0, 0, 1], // Safety
            [0, 0, 0, 0, 0, 0, 0, 0, 0], // Huge gap
            [0, 0, 0, 0, 0, 0, 0, 0, 0]
        ],
        switches: [
            // Fills the gap with a massive floor
            {
                type: 'soft', x: 3, y: 0, targets: [
                    { x: 4, y: 0 }, { x: 5, y: 0 }, { x: 6, y: 0 }, { x: 7, y: 0 },
                    { x: 4, y: 1 }, { x: 5, y: 1 }, { x: 6, y: 1 }, { x: 7, y: 1 }
                ]
            }
        ]
    },
    {
        level: 27,
        name: "X Marks",
        map: [
            [1, 8, 1, 1, 1, 1, 1],
            [1, 1, 4, 1, 4, 1, 1], // Fake Xs
            [1, 1, 1, 1, 1, 1, 1],
            [1, 4, 1, 4, 1, 4, 1], // Middle is Real
            [1, 1, 1, 1, 1, 1, 1],
            [0, 0, 0, 1, 0, 0, 0], // Bridge
            [0, 0, 0, 9, 0, 0, 0],
            [0, 0, 0, 1, 0, 0, 0] // Safety
        ],
        switches: [
            { type: 'hard', x: 1, y: 3, targets: [] },   // Dud
            { type: 'hard', x: 3, y: 3, targets: [{ x: 3, y: 5 }] }, // Real
            { type: 'hard', x: 5, y: 3, targets: [] }    // Dud
        ]
    },
    {
        level: 28,
        name: "Hourglass",
        map: [
            [1, 1, 1, 0, 0, 1, 1, 1],
            [1, 8, 1, 0, 0, 1, 9, 1],
            [1, 1, 1, 0, 0, 1, 1, 1],
            [0, 1, 0, 2, 2, 0, 1, 0], // 2x2 Fragile neck
            [0, 0, 0, 2, 2, 0, 0, 0],
            [0, 0, 0, 0, 1, 0, 0, 0] // Safety
        ],
        switches: []
    },
    {
        level: 29,
        name: "Imp. Angle",
        map: [
            [8, 1, 0, 0, 0, 0, 0],
            [1, 1, 1, 0, 0, 0, 0],
            [0, 1, 1, 1, 0, 0, 0],
            [0, 0, 1, 1, 1, 0, 0],
            [0, 0, 0, 1, 1, 1, 0],
            [0, 0, 0, 0, 1, 1, 1],
            [0, 0, 0, 0, 0, 1, 9],
            [0, 0, 0, 0, 0, 0, 1] // Safety
        ],
        switches: []
    },
    {
        level: 30,
        name: "Final Exam",
        map: [
            [1, 8, 1, 0, 0, 0, 0, 0],
            [1, 1, 1, 2, 2, 0, 0, 0],
            [0, 0, 0, 2, 2, 0, 0, 0], // Fragile
            [0, 0, 0, 0, 1, 4, 1, 0], // Hard Switch
            [0, 0, 0, 0, 0, 0, 0, 0], // Bridge A
            [3, 1, 1, 1, 0, 0, 0, 0], // Soft Switch
            [0, 0, 0, 0, 0, 0, 1, 0], // Bridge B
            [0, 0, 0, 0, 0, 0, 9, 1],
            [0, 0, 0, 0, 0, 0, 1, 0] // Safety
        ],
        switches: [
            { type: 'soft', x: 0, y: 5, targets: [{ x: 4, y: 4 }, { x: 5, y: 4 }, { x: 6, y: 4 }, { x: 7, y: 4 }] },
            { type: 'hard', x: 5, y: 3, targets: [{ x: 6, y: 6 }] }
        ]
    },
    {
        level: 31,
        name: "Fragile Intro",
        map: [
            [1, 8, 1, 0, 0, 0],
            [1, 1, 1, 0, 1, 1],
            [0, 2, 0, 0, 0, 1],
            [0, 2, 2, 2, 2, 1], // Fragile path
            [0, 0, 0, 0, 0, 9],
            [0, 0, 0, 0, 0, 1]  // Safety
        ],
        switches: []
    },
    {
        level: 32,
        name: "Orange Snake",
        map: [
            [1, 8, 1, 1, 1, 1],
            [0, 0, 0, 0, 0, 2],
            [2, 2, 2, 2, 2, 2],
            [2, 0, 0, 0, 0, 0],
            [2, 2, 2, 2, 2, 9],
            [0, 0, 0, 0, 0, 1]  // Safety
        ],
        switches: []
    },
    {
        level: 33,
        name: "The Moat",
        map: [
            [1, 8, 1, 0, 0, 0, 0],
            [1, 2, 1, 1, 1, 1, 1],
            [0, 2, 0, 0, 0, 0, 1],
            [0, 2, 2, 2, 2, 0, 1], // Moat
            [0, 0, 0, 0, 2, 0, 1],
            [1, 9, 1, 2, 2, 0, 1], // Inner island
            [0, 1, 0, 0, 0, 0, 1]  // Safety
        ],
        switches: []
    },
    {
        level: 34,
        name: "Tiptoe",
        map: [
            [1, 8, 1, 0, 0, 0],
            [0, 2, 0, 0, 1, 1],
            [0, 2, 0, 0, 2, 0],
            [0, 2, 2, 2, 2, 0], // T shape
            [0, 0, 2, 0, 0, 0],
            [0, 0, 9, 0, 0, 0],
            [0, 0, 1, 0, 0, 0] // Safety
        ],
        switches: []
    },
    {
        level: 35,
        name: "Center Stage",
        map: [
            [0, 0, 0, 2, 2, 2, 0, 0, 0],
            [0, 0, 2, 0, 0, 0, 2, 0, 0],
            [0, 2, 0, 0, 8, 0, 0, 2, 0], // Start Center
            [2, 0, 0, 1, 1, 1, 0, 0, 2],
            [2, 0, 0, 1, 9, 1, 0, 0, 2], // Goal Center (blocked by void?)
            [1, 0, 0, 1, 1, 1, 0, 0, 0], // Safety to Left (1)
            [0, 2, 0, 0, 0, 0, 0, 2, 0],
            [0, 0, 2, 0, 0, 0, 2, 0, 0],
            [0, 0, 0, 2, 2, 2, 0, 0, 0]
        ],
        switches: []
    },
    {
        level: 36,
        name: "Hazard",
        map: [
            [1, 8, 1, 2, 1, 2, 1], // Alternating
            [0, 0, 0, 2, 0, 2, 0],
            [1, 2, 1, 2, 1, 2, 1],
            [2, 0, 2, 0, 2, 0, 0],
            [1, 9, 1, 2, 1, 0, 0],
            [0, 1, 0, 0, 0, 0, 0] // Safety
        ],
        switches: []
    },
    {
        level: 37,
        name: "The Sandwich",
        map: [
            [1, 8, 1, 0, 0, 0, 0],
            [1, 1, 1, 0, 0, 0, 0],
            [2, 2, 2, 1, 3, 1, 0], // Switch on solid, surrounded by fragile
            [1, 1, 1, 0, 0, 0, 0],
            [0, 0, 0, 0, 1, 9, 1], // Goal bridge?
            [0, 0, 0, 0, 0, 1, 0] // Safety
        ],
        switches: [
            { type: 'soft', x: 4, y: 2, targets: [{ x: 4, y: 4 }] }
        ]
    },
    {
        level: 38,
        name: "Caution",
        map: [
            [0, 0, 1, 8, 1, 0, 0],
            [0, 2, 2, 2, 2, 2, 0],
            [1, 2, 0, 0, 0, 2, 1],
            [1, 2, 0, 9, 0, 2, 1],
            [0, 2, 0, 1, 0, 2, 0], // Safety
            [0, 2, 2, 2, 2, 2, 0],
            [0, 0, 1, 1, 1, 0, 0]
        ],
        switches: []
    },
    {
        level: 39,
        name: "Breakable",
        map: [
            [1, 8, 1, 0, 0, 0],
            [1, 2, 1, 0, 0, 0],
            [1, 2, 2, 2, 2, 0],
            [0, 0, 0, 0, 2, 0],
            [0, 2, 2, 2, 2, 0],
            [0, 2, 0, 0, 0, 0],
            [0, 2, 2, 9, 1, 0],
            [0, 0, 0, 1, 0, 0] // Safety
        ],
        switches: []
    },
    {
        level: 40,
        name: "Glass Floor",
        map: [
            [1, 1, 1, 2, 2, 2, 1, 1],
            [1, 8, 0, 2, 0, 2, 0, 1],
            [1, 0, 0, 2, 0, 2, 0, 1],
            [1, 1, 1, 2, 0, 2, 2, 1],
            [0, 0, 0, 0, 0, 0, 0, 0],
            [1, 1, 1, 4, 1, 1, 1, 1], // Hard switch
            [0, 0, 0, 1, 0, 0, 0, 0], // Bridge
            [0, 0, 0, 9, 0, 0, 0, 0],
            [0, 0, 0, 1, 0, 0, 0, 0] // Safety
        ],
        switches: [
            { type: 'hard', x: 3, y: 5, targets: [{ x: 3, y: 6 }] }
        ]
    },
    {
        level: 41,
        name: "The XOR Gate",
        map: [
            [1, 8, 1, 0, 0, 0],
            [1, 1, 1, 0, 0, 0],
            [3, 0, 3, 0, 0, 0], // Two soft switches
            [1, 1, 1, 0, 0, 0],
            [0, 0, 0, 0, 1, 9], // Goal
            [0, 0, 0, 0, 0, 1] // Safety
        ],
        switches: [
            { type: 'soft', x: 0, y: 2, targets: [{ x: 3, y: 4 }] },
            { type: 'soft', x: 2, y: 2, targets: [{ x: 3, y: 4 }] } // Both toggle same bridge
        ]
    },
    {
        level: 42,
        name: "Sequencer",
        map: [
            [1, 8, 1, 1, 1, 0],
            [0, 0, 0, 3, 0, 0],
            [0, 3, 0, 0, 0, 3],
            [1, 1, 1, 1, 1, 0],
            [0, 0, 0, 1, 0, 0],
            [0, 0, 0, 9, 0, 0],
            [0, 0, 0, 1, 0, 0]
        ],
        switches: [
            { type: 'soft', x: 3, y: 1, targets: [] }, // Dummy
            { type: 'soft', x: 1, y: 2, targets: [{ x: 3, y: 4 }] }, // Real
            { type: 'soft', x: 5, y: 2, targets: [] } // Dummy
        ]
    },
    {
        level: 43,
        name: "Toggle Trap",
        map: [
            [1, 8, 1, 3, 1, 9],
            [1, 1, 1, 1, 1, 0], // Gap at 5,0 is bridge
            [0, 0, 0, 0, 0, 0],
            [0, 0, 0, 0, 1, 0] // Safety
        ],
        switches: [
            { type: 'soft', x: 3, y: 0, targets: [{ x: 5, y: 1 }] } // Closes the path?
        ]
    },
    {
        level: 44,
        name: "Remote Control",
        map: [
            [1, 8, 1, 0, 0, 0],
            [1, 1, 1, 0, 0, 0],
            [0, 0, 0, 1, 3, 1], // Remote island with switch
            [0, 0, 0, 0, 0, 0],
            [0, 1, 1, 1, 9, 1], // Goal island
            [0, 0, 0, 0, 1, 0] // Safety
        ],
        switches: [
            { type: 'soft', x: 4, y: 2, targets: [{ x: 2, y: 2 }, { x: 3, y: 3 }] } // Bridge to island + Bridge to goal
        ]
    },
    {
        level: 45,
        name: "AND Gate",
        map: [
            [1, 8, 1, 0, 0],
            [4, 1, 4, 0, 0], // Two hard switches
            [0, 0, 0, 0, 0],
            [0, 0, 1, 0, 0], // Bridge A
            [0, 0, 1, 0, 0], // Bridge B
            [0, 0, 9, 0, 0],
            [0, 0, 1, 0, 0]
        ],
        switches: [
            { type: 'hard', x: 0, y: 1, targets: [{ x: 2, y: 3 }] },
            { type: 'hard', x: 2, y: 1, targets: [{ x: 2, y: 4 }] }
        ]
    },
    {
        level: 46,
        name: "Binary",
        map: [
            [1, 8, 1, 0, 0, 0, 9],
            [1, 0, 1, 0, 1, 0, 1],
            [3, 0, 3, 0, 3, 0, 0],
            [0, 0, 0, 0, 0, 0, 1]
        ],
        switches: [
            { type: 'soft', x: 0, y: 2, targets: [{ x: 1, y: 0 }] },
            { type: 'soft', x: 2, y: 2, targets: [{ x: 3, y: 0 }] },
            { type: 'soft', x: 4, y: 2, targets: [{ x: 5, y: 0 }] }
        ]
    },
    {
        level: 47,
        name: "Crosswire",
        map: [
            [1, 8, 1, 0, 1, 1, 1],
            [0, 3, 0, 0, 0, 3, 0],
            [0, 1, 0, 0, 0, 1, 0],
            [0, 0, 0, 9, 0, 0, 0],
            [0, 0, 0, 1, 0, 0, 0]
        ],
        switches: [
            { type: 'soft', x: 1, y: 1, targets: [{ x: 3, y: 2 }] }, // Left opens right
            { type: 'soft', x: 5, y: 1, targets: [{ x: 3, y: 0 }] }  // Right opens left (useless)
        ]
    },
    {
        level: 48,
        name: "The Button",
        map: [
            [1, 8, 1, 1, 1],
            [1, 1, 1, 1, 1],
            [0, 0, 4, 0, 0],
            [0, 0, 0, 0, 0],
            [0, 1, 1, 1, 0],
            [0, 1, 9, 1, 0],
            [0, 0, 1, 0, 0]
        ],
        switches: [
            { type: 'hard', x: 2, y: 2, targets: [{ x: 2, y: 3 }] }
        ]
    },
    {
        level: 49,
        name: "Flip Flop",
        map: [
            [1, 8, 1, 3, 0, 0],
            [1, 1, 1, 1, 0, 0],
            [0, 0, 0, 0, 0, 0],
            [0, 0, 1, 1, 1, 1],
            [0, 0, 3, 1, 9, 1],
            [0, 0, 0, 0, 1, 0]
        ],
        switches: [
            { type: 'soft', x: 3, y: 0, targets: [{ x: 4, y: 2 }, { x: 5, y: 2 }] },
            { type: 'soft', x: 2, y: 4, targets: [{ x: 4, y: 2 }, { x: 5, y: 2 }] } // Toggles same bridge
        ]
    },
    {
        level: 50,
        name: "Combo Lock",
        map: [
            [1, 8, 1, 3, 3, 3, 1],
            [1, 1, 1, 1, 1, 1, 1],
            [0, 0, 0, 0, 0, 0, 0], // Bridge Gap
            [0, 0, 0, 1, 9, 1, 0],
            [0, 0, 0, 0, 1, 0, 0]
        ],
        switches: [
            { type: 'soft', x: 3, y: 0, targets: [{ x: 3, y: 2 }] },
            { type: 'soft', x: 4, y: 0, targets: [{ x: 4, y: 2 }] },
            { type: 'soft', x: 5, y: 0, targets: [{ x: 5, y: 2 }] }
        ]
    },
    {
        level: 51,
        name: "Thin Line",
        map: [
            [1, 8, 0, 0, 0, 0, 0],
            [1, 1, 1, 1, 1, 1, 0],
            [0, 0, 0, 0, 0, 1, 0],
            [0, 0, 1, 1, 1, 1, 0],
            [0, 0, 1, 0, 0, 0, 0],
            [0, 0, 1, 9, 1, 0, 0],
            [0, 0, 0, 1, 0, 0, 0]
        ],
        switches: []
    },
    {
        level: 52,
        name: "Zig Zag",
        map: [
            [1, 8, 1, 0, 0, 0],
            [0, 0, 1, 1, 0, 0],
            [0, 0, 0, 1, 1, 0],
            [0, 0, 0, 0, 1, 1],
            [0, 0, 0, 0, 0, 9],
            [0, 0, 0, 0, 0, 1]
        ],
        switches: []
    },
    {
        level: 53,
        name: "The Hook",
        map: [
            [1, 8, 1, 1, 1, 0],
            [1, 0, 0, 0, 1, 0],
            [1, 0, 1, 0, 1, 0],
            [1, 0, 9, 0, 1, 0],
            [1, 1, 1, 1, 1, 0],
            [0, 0, 1, 0, 0, 0]
        ],
        switches: []
    },
    {
        level: 54,
        name: "Balance",
        map: [
            [0, 0, 1, 8, 1, 0, 0],
            [0, 0, 0, 1, 0, 0, 0],
            [1, 1, 1, 1, 1, 1, 1],
            [0, 0, 0, 1, 0, 0, 0],
            [0, 0, 1, 9, 1, 0, 0],
            [0, 0, 0, 1, 0, 0, 0]
        ],
        switches: []
    },
    {
        level: 55,
        name: "Snake 2",
        map: [
            [1, 1, 1, 1, 1, 9],
            [1, 0, 0, 0, 0, 1], // Safety
            [1, 0, 1, 1, 1, 1],
            [1, 0, 1, 0, 0, 0],
            [1, 8, 1, 0, 0, 0]
        ],
        switches: []
    },
    {
        level: 56,
        name: "Dead End",
        map: [
            [1, 8, 1, 1, 1, 1],
            [0, 0, 1, 0, 0, 1],
            [0, 0, 1, 0, 0, 9],
            [0, 0, 1, 0, 0, 1], // Safety
            [0, 0, 1, 1, 1, 1]
        ],
        switches: []
    },
    {
        level: 57,
        name: "Gap Jump",
        map: [
            [1, 8, 1, 0, 1, 1, 1],
            [0, 0, 0, 0, 1, 0, 1],
            [0, 0, 0, 0, 1, 9, 1],
            [0, 0, 0, 0, 0, 1, 0]
        ],
        switches: []
    },
    {
        level: 58,
        name: "Narrow Bridge",
        map: [
            [1, 8, 1, 0, 0, 0],
            [1, 1, 1, 0, 0, 0],
            [0, 3, 0, 0, 0, 0],
            [0, 0, 0, 0, 0, 0], // Long Gap
            [0, 0, 0, 1, 1, 1],
            [0, 0, 0, 1, 9, 1],
            [0, 0, 0, 0, 1, 0]
        ],
        switches: [
            { type: 'soft', x: 1, y: 2, targets: [{ x: 3, y: 3 }, { x: 2, y: 3 }, { x: 1, y: 3 }] }
        ]
    },
    {
        level: 59,
        name: "U-Turn",
        map: [
            [1, 8, 1, 0, 1, 1, 1],
            [1, 0, 1, 0, 1, 0, 1],
            [1, 0, 1, 0, 1, 0, 1],
            [1, 1, 1, 1, 1, 9, 1],
            [0, 0, 0, 0, 0, 1, 0]
        ],
        switches: []
    },
    {
        level: 60,
        name: "No Return",
        map: [
            [1, 8, 1, 1, 1, 0],
            [0, 0, 3, 0, 1, 0],
            [0, 0, 1, 0, 1, 0],
            [0, 0, 0, 0, 0, 0], // Bridge
            [0, 0, 1, 1, 1, 0],
            [0, 0, 1, 9, 1, 0],
            [0, 0, 0, 1, 0, 0]
        ],
        switches: [
            { type: 'soft', x: 2, y: 1, targets: [{ x: 4, y: 3 }] }
        ]
    },
    {
        level: 61,
        name: "Islands 1",
        map: [
            [1, 8, 1, 0, 1, 1],
            [1, 1, 1, 0, 1, 1],
            [0, 0, 0, 0, 0, 0],
            [1, 1, 0, 0, 1, 1],
            [1, 9, 1, 0, 1, 1],
            [0, 1, 0, 0, 0, 0]
        ],
        switches: []
    },
    {
        level: 62,
        name: "Hopscotch",
        map: [
            [1, 8],
            [1, 1],
            [0, 0],
            [1, 1],
            [0, 0],
            [1, 1],
            [0, 0],
            [1, 1],
            [1, 9],
            [0, 1]
        ],
        switches: []
    },
    {
        level: 63,
        name: "Remote Island",
        map: [
            [1, 8, 1, 0, 0, 0],
            [1, 1, 1, 0, 0, 0],
            [0, 3, 0, 0, 1, 1],
            [0, 0, 0, 0, 1, 9],
            [0, 0, 0, 0, 0, 1]
        ],
        switches: [
            { type: 'soft', x: 1, y: 2, targets: [{ x: 3, y: 1 }, { x: 3, y: 2 }] }
        ]
    },
    {
        level: 64,
        name: "Corner Pocket",
        map: [
            [1, 8, 1, 0, 0, 1],
            [1, 1, 0, 0, 0, 1],
            [0, 0, 0, 0, 0, 1],
            [1, 0, 0, 0, 0, 0],
            [1, 1, 0, 0, 1, 9],
            [0, 0, 0, 0, 0, 1]
        ],
        switches: []
    },
    {
        level: 65,
        name: "Gridlock",
        map: [
            [1, 8, 0, 1, 1],
            [0, 0, 0, 0, 0],
            [1, 1, 0, 1, 1],
            [0, 0, 0, 0, 0],
            [1, 1, 0, 1, 9],
            [0, 0, 0, 0, 1]
        ],
        switches: []
    },
    {
        level: 66,
        name: "Two Way",
        map: [
            [1, 8, 1, 0, 0, 0, 0],
            [1, 1, 1, 0, 1, 1, 1],
            [0, 0, 0, 0, 1, 9, 1],
            [0, 0, 0, 0, 0, 1, 0]
        ],
        switches: []
    },
    {
        level: 67,
        name: "Bridge Builder",
        map: [
            [1, 8, 1, 3, 0, 0, 0],
            [1, 1, 1, 0, 0, 0, 0],
            [0, 0, 0, 0, 0, 0, 0], // Bridge x=3
            [0, 0, 0, 1, 3, 0, 0],
            [0, 0, 0, 0, 0, 0, 0], // Bridge x=6
            [0, 0, 0, 0, 0, 1, 9],
            [0, 0, 0, 0, 0, 0, 1]
        ],
        switches: [
            { type: 'soft', x: 3, y: 0, targets: [{ x: 3, y: 2 }] },
            { type: 'soft', x: 4, y: 3, targets: [{ x: 6, y: 4 }] }
        ]
    },
    {
        level: 68,
        name: "Safety First",
        map: [
            [1, 8, 1, 0, 1, 1],
            [0, 0, 0, 0, 1, 9],
            [1, 1, 1, 0, 0, 1]
        ],
        switches: []
    },
    {
        level: 69,
        name: "Triple Jump",
        map: [
            [1, 8, 1],
            [0, 0, 0],
            [1, 1, 1],
            [0, 0, 0],
            [1, 1, 1],
            [0, 0, 0],
            [1, 9, 1],
            [0, 1, 0]
        ],
        switches: []
    },
    {
        level: 70,
        name: "Teleporter",
        map: [
            [1, 8, 1, 3, 0, 0, 0, 0, 0, 9],
            [0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
            [0, 0, 0, 0, 0, 0, 0, 0, 0, 0] // Bridge
        ],
        switches: [
            { type: 'soft', x: 3, y: 0, targets: [{ x: 4, y: 0 }, { x: 5, y: 0 }, { x: 6, y: 0 }, { x: 7, y: 0 }, { x: 8, y: 0 }] }
        ]
    },
    {
        level: 71,
        name: "Labyrinth",
        map: [
            [1, 8, 1, 1, 1, 1, 1],
            [1, 0, 0, 0, 0, 0, 1],
            [1, 0, 1, 1, 1, 0, 1],
            [1, 0, 1, 9, 1, 0, 1],
            [1, 0, 1, 0, 1, 0, 1],
            [1, 1, 1, 0, 1, 1, 1],
            [0, 0, 0, 0, 0, 1, 0] // Safety
        ],
        switches: []
    },
    {
        level: 72,
        name: "Dead Ends",
        map: [
            [1, 8, 1, 1, 1, 0, 0, 0],
            [0, 0, 0, 1, 0, 0, 0, 0],
            [1, 1, 1, 1, 1, 1, 1, 1],
            [1, 0, 0, 1, 0, 0, 0, 1],
            [1, 1, 1, 1, 0, 0, 1, 9],
            [0, 0, 0, 0, 0, 0, 0, 1]
        ],
        switches: []
    },
    {
        level: 73,
        name: "Crawlspace",
        map: [
            [1, 8, 1, 0, 1, 1, 1],
            [1, 0, 1, 0, 1, 0, 1],
            [1, 0, 1, 1, 1, 0, 1],
            [1, 0, 0, 0, 0, 0, 1],
            [1, 1, 1, 1, 1, 9, 1],
            [0, 0, 0, 0, 0, 1, 0]
        ],
        switches: []
    },
    {
        level: 74,
        name: "Spiral Out",
        map: [
            [0, 0, 0, 1, 9, 1, 0],
            [0, 0, 1, 1, 0, 1, 0],
            [0, 1, 1, 0, 0, 1, 0],
            [1, 1, 0, 1, 1, 1, 0],
            [1, 0, 0, 8, 0, 0, 0],
            [1, 1, 1, 1, 0, 0, 0]
        ],
        switches: []
    },
    {
        level: 75,
        name: "Rat Run",
        map: [
            [1, 8, 1, 1, 1, 1],
            [1, 0, 0, 0, 0, 1],
            [1, 1, 1, 1, 0, 1],
            [0, 0, 0, 1, 0, 1],
            [1, 1, 1, 1, 0, 1],
            [1, 9, 1, 0, 0, 1],
            [0, 1, 0, 0, 0, 1]
        ],
        switches: []
    },
    {
        level: 76,
        name: "Choices",
        map: [
            [1, 8, 1, 1, 1],
            [0, 0, 1, 0, 0],
            [1, 1, 1, 1, 1],
            [1, 0, 1, 0, 1],
            [1, 0, 9, 0, 1],
            [1, 0, 1, 0, 1],
            [1, 1, 1, 1, 1]
        ],
        switches: []
    },
    {
        level: 77,
        name: "Long Walk",
        map: [
            [1, 8, 1, 1, 1, 1, 1, 1, 1, 1],
            [1, 0, 0, 0, 0, 0, 0, 0, 0, 1],
            [1, 1, 1, 1, 1, 1, 1, 1, 1, 9],
            [0, 0, 0, 0, 0, 0, 0, 0, 0, 1]
        ],
        switches: []
    },
    {
        level: 78,
        name: "Pillars",
        map: [
            [1, 8, 1, 0, 1, 1, 1],
            [0, 0, 0, 0, 0, 0, 0],
            [1, 1, 1, 0, 1, 1, 1],
            [0, 0, 0, 0, 0, 0, 0],
            [1, 1, 1, 0, 1, 9, 1],
            [0, 0, 0, 0, 0, 1, 0]
        ],
        switches: []
    },
    {
        level: 79,
        name: "Tight Squeeze",
        map: [
            [1, 8, 0, 0, 0, 0],
            [1, 1, 1, 1, 1, 1],
            [0, 0, 0, 0, 0, 1],
            [1, 1, 1, 1, 1, 1],
            [1, 0, 0, 0, 0, 0],
            [1, 9, 1, 0, 0, 0],
            [0, 1, 0, 0, 0, 0]
        ],
        switches: []
    },
    {
        level: 80,
        name: "Minotaur",
        map: [
            [1, 8, 1, 1, 1],
            [1, 0, 1, 0, 1],
            [1, 0, 1, 0, 1],
            [1, 0, 1, 0, 1],
            [1, 1, 1, 1, 1],
            [0, 0, 0, 0, 0],
            [1, 1, 1, 1, 1],
            [1, 9, 1, 0, 0],
            [0, 1, 0, 0, 0]
        ],
        switches: []
    },
    {
        level: 81,
        name: "Mirror A",
        map: [
            [1, 8, 1, 0, 1, 1, 1],
            [1, 1, 0, 0, 0, 1, 1],
            [1, 0, 0, 0, 0, 0, 1],
            [0, 0, 0, 9, 0, 0, 0],
            [0, 0, 0, 1, 0, 0, 0]
        ],
        switches: []
    },
    {
        level: 82,
        name: "Mirror B",
        map: [
            [1, 8, 1, 0, 0, 0, 1], // Asymmetrical start
            [1, 1, 1, 0, 0, 1, 1],
            [1, 0, 1, 0, 1, 0, 1],
            [1, 0, 0, 9, 0, 0, 1],
            [0, 0, 0, 1, 0, 0, 0]
        ],
        switches: []
    },
    {
        level: 83,
        name: "Twin Paths",
        map: [
            [1, 8, 1, 0, 1, 1, 1],
            [1, 0, 1, 0, 1, 0, 1],
            [1, 0, 1, 0, 1, 0, 1],
            [1, 0, 0, 9, 0, 0, 1],
            [0, 0, 0, 1, 0, 0, 0]
        ],
        switches: []
    },
    {
        level: 84,
        name: "Illusion",
        map: [
            [1, 1, 1, 1, 1],
            [1, 8, 1, 0, 1],
            [1, 0, 0, 0, 1],
            [1, 0, 9, 0, 1], // Goal looks close but blocked by parity
            [1, 1, 1, 1, 1],
            [0, 0, 1, 0, 0]
        ],
        switches: []
    },
    {
        level: 85,
        name: "Reflection",
        map: [
            [1, 8, 1, 0, 0, 1, 1, 1],
            [0, 0, 0, 0, 0, 0, 0, 0],
            [1, 1, 1, 0, 0, 1, 9, 1],
            [0, 0, 0, 0, 0, 0, 1, 0]
        ],
        switches: []
    },
    {
        level: 86,
        name: "Copycat",
        map: [
            [1, 8, 1, 1],
            [1, 1, 0, 0],
            [0, 0, 1, 1],
            [1, 1, 0, 0],
            [1, 9, 1, 1],
            [0, 1, 0, 0]
        ],
        switches: []
    },
    {
        level: 87,
        name: "Split Brain",
        map: [
            [1, 8, 1, 0, 0, 0],
            [0, 0, 0, 0, 1, 1],
            [1, 1, 0, 0, 1, 9],
            [1, 1, 0, 0, 1, 1],
            [0, 0, 0, 0, 0, 1]
        ],
        switches: []
    },
    {
        level: 88,
        name: "Echo",
        map: [
            [1, 8, 1, 0, 1, 0, 1],
            [1, 1, 1, 0, 1, 1, 1],
            [1, 0, 1, 0, 1, 0, 1],
            [1, 0, 0, 0, 0, 0, 1],
            [1, 1, 1, 9, 1, 1, 1],
            [0, 0, 0, 1, 0, 0, 0]
        ],
        switches: []
    },
    {
        level: 89,
        name: "Parity Check",
        map: [
            [1, 8, 1, 1],
            [1, 1, 1, 1],
            [1, 1, 1, 1],
            [1, 1, 1, 9],
            [0, 0, 0, 1]
        ],
        switches: []
    },
    {
        level: 90,
        name: "Duality",
        map: [
            [1, 8, 1, 0, 1, 1, 1],
            [0, 0, 0, 0, 0, 0, 0], // Void Separator
            [1, 1, 1, 0, 1, 9, 1],
            [0, 0, 0, 0, 0, 1, 0]
        ],
        switches: []
    },
    {
        level: 91,
        name: "Endurance 1",
        map: [
            [1, 8, 1, 0, 0, 0, 0, 0, 0, 0],
            [1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
            [0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
            [1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
            [1, 9, 1, 0, 0, 0, 0, 0, 0, 0],
            [0, 1, 0, 0, 0, 0, 0, 0, 0, 0]
        ],
        switches: []
    },
    {
        level: 92,
        name: "Endurance 2",
        map: [
            [1, 8, 1, 1, 1],
            [0, 0, 0, 0, 1],
            [1, 1, 1, 0, 1],
            [1, 0, 1, 0, 1],
            [1, 0, 1, 1, 1],
            [1, 0, 0, 0, 0],
            [1, 1, 1, 9, 1],
            [0, 0, 0, 1, 0]
        ],
        switches: []
    },
    {
        level: 93,
        name: "Hard Light",
        map: [
            [1, 8, 1, 0, 0, 0],
            [4, 0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0, 0], // Bridge A
            [0, 0, 3, 0, 0, 0],
            [0, 0, 0, 0, 0, 0], // Bridge B (needs 3)
            [0, 0, 0, 0, 0, 9],
            [0, 0, 0, 0, 0, 1]
        ],
        switches: [
            { type: 'hard', x: 0, y: 1, targets: [{ x: 0, y: 2 }] }, // Hard switch opens path to soft
            { type: 'soft', x: 2, y: 3, targets: [{ x: 2, y: 4 }, { x: 3, y: 4 }, { x: 4, y: 4 }, { x: 5, y: 4 }] }
        ]
    },
    {
        level: 94,
        name: "The Bridge",
        map: [
            [1, 8, 1, 0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0, 0, 0, 0], // HUGE Gap
            [0, 0, 0, 0, 0, 0, 0, 0],
            [0, 0, 0, 1, 3, 1, 0, 0], // Island with switch
            [0, 0, 0, 0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0, 1, 9, 1],
            [0, 0, 0, 0, 0, 0, 1, 0]
        ],
        switches: [
            {
                type: 'soft', x: 4, y: 3, targets: [
                    { x: 3, y: 1 }, { x: 3, y: 2 }, { x: 3, y: 3 }, // Path to island
                    { x: 4, y: 3 }, { x: 4, y: 4 }, { x: 4, y: 5 }  // Path from island
                ]
            }
        ]
    },
    {
        level: 95,
        name: "Marathon",
        map: [
            [1, 8, 1, 1, 1, 1, 1, 1],
            [1, 0, 0, 0, 0, 0, 0, 1],
            [1, 0, 1, 1, 1, 1, 0, 1],
            [1, 0, 1, 0, 0, 1, 0, 1],
            [1, 0, 1, 0, 0, 1, 0, 1],
            [1, 0, 1, 1, 1, 1, 0, 1],
            [1, 0, 0, 0, 0, 0, 0, 1],
            [1, 1, 1, 1, 1, 1, 1, 9],
            [0, 0, 0, 0, 0, 0, 0, 1]
        ],
        switches: []
    },
    {
        level: 96,
        name: "Alpha",
        map: [
            [1, 8, 1, 0, 0, 1],
            [1, 0, 1, 0, 0, 1],
            [1, 1, 1, 0, 0, 1],
            [1, 0, 1, 0, 0, 1],
            [1, 0, 1, 1, 1, 9],
            [0, 0, 0, 0, 0, 1]
        ],
        switches: []
    },
    {
        level: 97,
        name: "Omega",
        map: [
            [1, 8, 1, 1, 1, 1],
            [1, 0, 0, 0, 0, 1],
            [1, 0, 0, 0, 0, 1],
            [1, 1, 1, 1, 1, 9],
            [0, 0, 0, 0, 0, 1]
        ],
        switches: []
    },
    {
        level: 98,
        name: "Penultimate",
        map: [
            [1, 8, 0, 0, 1],
            [1, 1, 0, 0, 1],
            [0, 1, 1, 1, 1],
            [0, 0, 0, 0, 1],
            [0, 0, 0, 0, 9],
            [0, 0, 0, 0, 1]
        ],
        switches: []
    },
    {
        level: 99,
        name: "The End?",
        map: [
            [1, 8, 1, 0, 2, 0, 1, 9, 1],
            [0, 0, 0, 0, 2, 0, 0, 1, 0]
        ],
        switches: []
    },
    {
        level: 100,
        name: "Victory Lap",
        map: [
            [1, 8, 1, 0, 0, 0, 0, 0],
            [1, 1, 1, 0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0, 0, 0, 0],
            [0, 0, 0, 1, 1, 1, 1, 1],
            [0, 0, 0, 1, 1, 1, 1, 1],
            [0, 0, 0, 0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0, 1, 9, 1],
            [0, 0, 0, 0, 0, 0, 0, 1]
        ],
        switches: []
    },
    // ===== LEVELS 101-110: SIMPLE SHAPES =====
    {
        level: 101,
        name: "The Plus",
        map: [
            [0, 0, 1, 1, 1, 0, 0],
            [0, 0, 1, 1, 1, 0, 0],
            [1, 1, 1, 9, 1, 1, 1],
            [1, 1, 1, 1, 1, 1, 1],
            [1, 1, 1, 1, 1, 1, 1],
            [0, 0, 1, 8, 1, 0, 0],
            [0, 0, 1, 1, 1, 0, 0]
        ],
        switches: []
    },
    {
        level: 102,
        name: "The L",
        map: [
            [1, 8, 1, 0, 0],
            [1, 1, 1, 0, 0],
            [1, 1, 1, 0, 0],
            [1, 1, 1, 1, 1],
            [1, 1, 1, 9, 1],
            [0, 0, 0, 1, 0]
        ],
        switches: []
    },
    {
        level: 103,
        name: "The T",
        map: [
            [1, 1, 1, 8, 1, 1, 1],
            [1, 1, 1, 1, 1, 1, 1],
            [0, 0, 1, 1, 1, 0, 0],
            [0, 0, 1, 1, 1, 0, 0],
            [0, 0, 1, 9, 1, 0, 0],
            [0, 0, 0, 1, 0, 0, 0]
        ],
        switches: []
    },
    {
        level: 104,
        name: "The Z",
        map: [
            [1, 8, 1, 1, 1],
            [0, 0, 0, 1, 1],
            [0, 0, 1, 1, 0],
            [0, 1, 1, 0, 0],
            [1, 1, 9, 0, 0],
            [0, 1, 0, 0, 0]
        ],
        switches: []
    },
    {
        level: 105,
        name: "The Diamond",
        map: [
            [0, 0, 1, 1, 0, 0],
            [0, 1, 1, 1, 1, 0],
            [1, 1, 1, 8, 1, 1],
            [1, 1, 1, 1, 1, 1],
            [0, 1, 1, 9, 1, 0],
            [0, 0, 1, 1, 0, 0]
        ],
        switches: []
    },
    {
        level: 106,
        name: "The Triangle",
        map: [
            [0, 0, 0, 1, 0, 0, 0],
            [0, 0, 1, 9, 1, 0, 0],
            [0, 1, 1, 1, 1, 1, 0],
            [1, 1, 1, 8, 1, 1, 1],
            [0, 0, 0, 1, 0, 0, 0]
        ],
        switches: []
    },
    {
        level: 107,
        name: "The H",
        map: [
            [1, 8, 0, 0, 0, 1, 1],
            [1, 1, 0, 0, 0, 1, 1],
            [1, 1, 1, 1, 1, 1, 1],
            [1, 1, 0, 0, 0, 1, 1],
            [1, 1, 0, 0, 0, 9, 1],
            [0, 0, 0, 0, 0, 1, 0]
        ],
        switches: []
    },
    {
        level: 108,
        name: "The U",
        map: [
            [1, 8, 1, 0, 1, 9, 1],
            [1, 1, 1, 0, 1, 1, 0],
            [1, 1, 1, 0, 1, 1, 0],
            [1, 1, 1, 1, 1, 1, 0],
            [0, 1, 1, 1, 1, 0, 0]
        ],
        switches: []
    },
    {
        level: 109,
        name: "The X",
        map: [
            [1, 8, 0, 0, 0, 1, 1],
            [0, 1, 1, 0, 1, 1, 0],
            [0, 0, 1, 1, 1, 0, 0],
            [0, 1, 1, 1, 1, 1, 0],
            [1, 1, 0, 0, 0, 9, 1],
            [0, 0, 0, 0, 0, 1, 0]
        ],
        switches: []
    },
    {
        level: 110,
        name: "The O",
        map: [
            [0, 1, 1, 1, 1, 0],
            [1, 8, 0, 0, 1, 1],
            [1, 1, 0, 0, 1, 1],
            [1, 1, 0, 0, 9, 1],
            [0, 1, 1, 1, 1, 0]
        ],
        switches: []
    },
    // ===== LEVELS 111-120: PRECISION PATHS =====
    {
        level: 111,
        name: "Tightrope",
        map: [
            [1, 8, 1, 1, 1, 1, 1, 1, 1, 9],
            [0, 0, 0, 0, 0, 0, 0, 0, 0, 1]
        ],
        switches: []
    },
    {
        level: 112,
        name: "The Needle",
        map: [
            [1, 8, 0, 0, 0],
            [1, 1, 1, 0, 0],
            [0, 0, 1, 0, 0],
            [0, 0, 1, 1, 1],
            [0, 0, 0, 0, 9],
            [0, 0, 0, 0, 1]
        ],
        switches: []
    },
    {
        level: 113,
        name: "Slalom",
        map: [
            [1, 8, 0, 0, 0, 0],
            [1, 1, 1, 0, 0, 0],
            [0, 0, 1, 1, 0, 0],
            [0, 0, 0, 1, 1, 0],
            [0, 0, 1, 1, 0, 0],
            [0, 1, 1, 0, 0, 0],
            [0, 9, 0, 0, 0, 0],
            [0, 1, 0, 0, 0, 0]
        ],
        switches: []
    },
    {
        level: 114,
        name: "The Edge",
        map: [
            [1, 8, 1, 1, 1, 1],
            [1, 0, 0, 0, 0, 1],
            [1, 0, 0, 0, 0, 1],
            [1, 0, 0, 0, 0, 1],
            [9, 0, 0, 0, 0, 1],
            [1, 1, 1, 1, 1, 1]
        ],
        switches: []
    },
    {
        level: 115,
        name: "Stepping Stones",
        map: [
            [1, 8, 0, 1, 1, 0, 1, 1, 0, 9],
            [0, 0, 0, 0, 0, 0, 0, 0, 0, 1]
        ],
        switches: []
    },
    {
        level: 116,
        name: "The Plank",
        map: [
            [1, 8],
            [1, 1],
            [1, 1],
            [1, 1],
            [1, 1],
            [1, 1],
            [1, 1],
            [1, 9],
            [0, 1]
        ],
        switches: []
    },
    {
        level: 117,
        name: "Hairpin",
        map: [
            [1, 8, 1, 1, 1, 1],
            [0, 0, 0, 0, 0, 1],
            [0, 0, 0, 0, 0, 1],
            [9, 1, 1, 1, 1, 1],
            [1, 0, 0, 0, 0, 0]
        ],
        switches: []
    },
    {
        level: 118,
        name: "The Comb",
        map: [
            [1, 8, 0, 1, 0, 1, 0],
            [1, 1, 0, 1, 0, 1, 0],
            [1, 1, 1, 1, 1, 1, 1],
            [0, 1, 0, 1, 0, 9, 0],
            [0, 0, 0, 0, 0, 1, 0]
        ],
        switches: []
    },
    {
        level: 119,
        name: "Thread Needle",
        map: [
            [1, 8, 1, 0, 0, 0],
            [1, 1, 1, 0, 0, 0],
            [0, 1, 0, 0, 0, 0],
            [0, 1, 0, 0, 0, 0],
            [0, 1, 1, 1, 1, 1],
            [0, 0, 0, 0, 9, 1],
            [0, 0, 0, 0, 1, 0]
        ],
        switches: []
    },
    {
        level: 120,
        name: "Final Inch",
        map: [
            [1, 8, 1, 1, 1, 0, 0],
            [0, 0, 0, 0, 1, 0, 0],
            [0, 0, 0, 0, 1, 0, 0],
            [0, 0, 0, 0, 1, 1, 9],
            [0, 0, 0, 0, 0, 0, 1]
        ],
        switches: []
    },
    // ===== LEVELS 121-130: SWITCH MASTERY =====
    {
        level: 121,
        name: "One Switch",
        map: [
            [1, 8, 1, 3, 0, 0],
            [1, 1, 1, 0, 0, 0],
            [0, 0, 0, 0, 0, 0],
            [0, 0, 0, 1, 9, 1],
            [0, 0, 0, 0, 1, 0]
        ],
        switches: [
            { type: 'soft', x: 3, y: 0, targets: [{ x: 3, y: 2 }] }
        ]
    },
    {
        level: 122,
        name: "Two Switches",
        map: [
            [1, 8, 1, 0, 0, 0],
            [3, 0, 3, 0, 0, 0],
            [1, 1, 1, 0, 0, 0],
            [0, 0, 0, 0, 9, 1],
            [0, 0, 0, 0, 1, 0]
        ],
        switches: [
            { type: 'soft', x: 0, y: 1, targets: [{ x: 3, y: 3 }] },
            { type: 'soft', x: 2, y: 1, targets: [{ x: 4, y: 3 }] }
        ]
    },
    {
        level: 123,
        name: "Toggle Twice",
        map: [
            [1, 8, 1, 0, 0],
            [1, 3, 1, 0, 0],
            [0, 0, 0, 0, 0],
            [0, 0, 1, 9, 1],
            [0, 0, 0, 1, 0]
        ],
        switches: [
            { type: 'soft', x: 1, y: 1, targets: [{ x: 2, y: 2 }] }
        ]
    },
    {
        level: 124,
        name: "Chain React",
        map: [
            [1, 8, 1, 0, 0, 0],
            [0, 3, 0, 0, 0, 0],
            [0, 0, 0, 3, 0, 0],
            [0, 0, 0, 0, 0, 0],
            [0, 0, 0, 1, 9, 1],
            [0, 0, 0, 0, 1, 0]
        ],
        switches: [
            { type: 'soft', x: 1, y: 1, targets: [{ x: 1, y: 2 }] },
            { type: 'soft', x: 3, y: 2, targets: [{ x: 3, y: 3 }] }
        ]
    },
    {
        level: 125,
        name: "The Decoy",
        map: [
            [1, 8, 1, 3, 0, 0],
            [1, 1, 1, 3, 0, 0],
            [0, 0, 0, 0, 0, 0],
            [0, 0, 0, 1, 9, 1],
            [0, 0, 0, 0, 1, 0]
        ],
        switches: [
            { type: 'soft', x: 3, y: 0, targets: [] },
            { type: 'soft', x: 3, y: 1, targets: [{ x: 3, y: 2 }] }
        ]
    },
    {
        level: 126,
        name: "Hard Lock",
        map: [
            [1, 8, 1, 0, 0],
            [1, 1, 1, 0, 0],
            [0, 4, 0, 0, 0],
            [0, 0, 0, 0, 0],
            [0, 1, 9, 1, 0],
            [0, 0, 1, 0, 0]
        ],
        switches: [
            { type: 'hard', x: 1, y: 2, targets: [{ x: 1, y: 3 }] }
        ]
    },
    {
        level: 127,
        name: "Soft Hard",
        map: [
            [1, 8, 1, 0, 0],
            [3, 1, 4, 0, 0],
            [0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0],
            [0, 1, 9, 1, 0],
            [0, 0, 1, 0, 0]
        ],
        switches: [
            { type: 'soft', x: 0, y: 1, targets: [{ x: 1, y: 2 }] },
            { type: 'hard', x: 2, y: 1, targets: [{ x: 1, y: 3 }] }
        ]
    },
    {
        level: 128,
        name: "Remote Bridge",
        map: [
            [1, 8, 1, 0, 0, 0, 0],
            [1, 1, 1, 0, 0, 0, 0],
            [0, 0, 0, 0, 0, 0, 3],
            [0, 0, 0, 0, 0, 0, 1],
            [0, 0, 0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0, 1, 9],
            [0, 0, 0, 0, 0, 0, 1]
        ],
        switches: [
            { type: 'soft', x: 6, y: 2, targets: [{ x: 2, y: 1 }, { x: 3, y: 1 }, { x: 4, y: 1 }, { x: 5, y: 2 }, { x: 6, y: 4 }] }
        ]
    },
    {
        level: 129,
        name: "Triple Lock",
        map: [
            [1, 8, 1, 0, 0],
            [4, 1, 4, 0, 0],
            [0, 4, 0, 0, 0],
            [0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0],
            [0, 1, 9, 1, 0],
            [0, 0, 1, 0, 0]
        ],
        switches: [
            { type: 'hard', x: 0, y: 1, targets: [{ x: 1, y: 3 }] },
            { type: 'hard', x: 2, y: 1, targets: [{ x: 1, y: 4 }] },
            { type: 'hard', x: 1, y: 2, targets: [{ x: 1, y: 5 }] }
        ]
    },
    {
        level: 130,
        name: "Puzzle Box",
        map: [
            [1, 8, 1, 0, 0, 0],
            [3, 3, 3, 3, 0, 0],
            [1, 1, 1, 1, 0, 0],
            [0, 0, 0, 0, 0, 0],
            [0, 0, 0, 1, 9, 1],
            [0, 0, 0, 0, 1, 0]
        ],
        switches: [
            { type: 'soft', x: 0, y: 1, targets: [{ x: 4, y: 3 }] },
            { type: 'soft', x: 1, y: 1, targets: [{ x: 3, y: 3 }] },
            { type: 'soft', x: 2, y: 1, targets: [{ x: 2, y: 3 }] },
            { type: 'soft', x: 3, y: 1, targets: [{ x: 1, y: 3 }] }
        ]
    },
    // ===== LEVELS 131-140: FRAGILE DANCE =====
    {
        level: 131,
        name: "Orange Line",
        map: [
            [1, 8, 1, 0, 0],
            [0, 2, 0, 0, 0],
            [0, 2, 0, 0, 0],
            [0, 2, 0, 0, 0],
            [1, 9, 1, 0, 0],
            [0, 1, 0, 0, 0]
        ],
        switches: []
    },
    {
        level: 132,
        name: "Orange Box",
        map: [
            [2, 2, 2, 2, 2],
            [2, 1, 8, 1, 2],
            [2, 1, 1, 1, 2],
            [2, 1, 9, 1, 2],
            [2, 2, 1, 2, 2]
        ],
        switches: []
    },
    {
        level: 133,
        name: "Safe Haven",
        map: [
            [1, 8, 1, 2, 2],
            [2, 2, 2, 2, 2],
            [2, 2, 1, 2, 2],
            [2, 2, 2, 2, 2],
            [2, 2, 9, 1, 2],
            [0, 0, 1, 0, 0]
        ],
        switches: []
    },
    {
        level: 134,
        name: "Fragile Cross",
        map: [
            [0, 0, 2, 2, 0, 0],
            [0, 0, 2, 2, 0, 0],
            [2, 2, 1, 8, 2, 2],
            [2, 2, 2, 2, 2, 2],
            [0, 0, 2, 9, 0, 0],
            [0, 0, 0, 1, 0, 0]
        ],
        switches: []
    },
    {
        level: 135,
        name: "Minefield",
        map: [
            [1, 8, 1, 1, 1],
            [1, 2, 1, 2, 1],
            [1, 1, 2, 1, 1],
            [1, 2, 1, 2, 1],
            [1, 1, 1, 9, 1],
            [0, 0, 0, 1, 0]
        ],
        switches: []
    },
    {
        level: 136,
        name: "Fragile Bridge",
        map: [
            [1, 8, 1, 0, 0, 0],
            [1, 1, 1, 0, 0, 0],
            [0, 2, 2, 2, 2, 0],
            [0, 0, 0, 1, 9, 1],
            [0, 0, 0, 0, 1, 0]
        ],
        switches: []
    },
    {
        level: 137,
        name: "Cracking Ice",
        map: [
            [1, 8, 2, 2, 2, 2, 2, 9],
            [0, 0, 0, 0, 0, 0, 0, 1]
        ],
        switches: []
    },
    {
        level: 138,
        name: "Safety Last",
        map: [
            [1, 8, 1, 0, 0],
            [2, 2, 2, 0, 0],
            [2, 2, 2, 0, 0],
            [2, 9, 2, 0, 0],
            [0, 1, 0, 0, 0]
        ],
        switches: []
    },
    {
        level: 139,
        name: "The Trap",
        map: [
            [1, 8, 1, 0, 0],
            [1, 1, 1, 0, 0],
            [0, 0, 2, 2, 2],
            [0, 0, 2, 9, 2],
            [0, 0, 2, 1, 2]
        ],
        switches: []
    },
    {
        level: 140,
        name: "Glass Floor II",
        map: [
            [1, 8, 2, 2, 2],
            [2, 2, 2, 2, 2],
            [2, 2, 2, 2, 2],
            [2, 2, 2, 2, 2],
            [2, 2, 2, 9, 1],
            [0, 0, 0, 1, 0]
        ],
        switches: []
    },
    // ===== LEVELS 141-150: ISLAND HOPPING =====
    {
        level: 141,
        name: "Two Islands",
        map: [
            [1, 8, 1, 0, 1, 9],
            [1, 1, 1, 0, 0, 1]
        ],
        switches: []
    },
    {
        level: 142,
        name: "Three Islands",
        map: [
            [0, 0, 1, 9, 0, 0],
            [0, 0, 1, 1, 0, 0],
            [1, 8, 0, 0, 1, 1],
            [1, 1, 0, 0, 1, 1]
        ],
        switches: []
    },
    {
        level: 143,
        name: "Four Corners",
        map: [
            [1, 8, 0, 0, 1, 1],
            [1, 1, 0, 0, 1, 1],
            [0, 0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0, 0],
            [1, 1, 0, 0, 9, 1],
            [1, 1, 0, 0, 1, 0]
        ],
        switches: []
    },
    {
        level: 144,
        name: "The Chain",
        map: [
            [1, 8, 0, 1, 1, 0, 1, 1, 0, 9],
            [1, 1, 0, 1, 1, 0, 1, 1, 0, 1]
        ],
        switches: []
    },
    {
        level: 145,
        name: "Star Pattern",
        map: [
            [0, 0, 1, 9, 0, 0],
            [0, 0, 1, 1, 0, 0],
            [1, 1, 1, 1, 1, 1],
            [1, 1, 1, 8, 1, 1],
            [0, 0, 1, 1, 0, 0],
            [0, 0, 1, 1, 0, 0]
        ],
        switches: []
    },
    {
        level: 146,
        name: "Scatter",
        map: [
            [1, 8, 0, 0, 1, 0],
            [1, 1, 0, 0, 1, 0],
            [0, 0, 1, 0, 0, 0],
            [0, 0, 1, 0, 1, 9],
            [1, 0, 0, 0, 0, 1]
        ],
        switches: []
    },
    {
        level: 147,
        name: "Big Small",
        map: [
            [1, 8, 1, 1, 0, 1],
            [1, 1, 1, 1, 0, 0],
            [1, 1, 1, 1, 0, 1],
            [0, 0, 0, 0, 0, 0],
            [1, 0, 0, 0, 9, 1],
            [0, 0, 0, 0, 1, 0]
        ],
        switches: []
    },
    {
        level: 148,
        name: "Archipelago",
        map: [
            [1, 8, 0, 1, 0, 1, 0],
            [0, 0, 0, 0, 0, 0, 0],
            [1, 0, 1, 0, 1, 0, 1],
            [0, 0, 0, 0, 0, 0, 0],
            [0, 1, 0, 1, 0, 9, 0],
            [0, 0, 0, 0, 0, 1, 0]
        ],
        switches: []
    },
    {
        level: 149,
        name: "Single File",
        map: [
            [1, 8],
            [0, 0],
            [1, 1],
            [0, 0],
            [1, 1],
            [0, 0],
            [9, 1],
            [1, 0]
        ],
        switches: []
    },
    {
        level: 150,
        name: "The Leap",
        map: [
            [1, 8, 1, 0, 0, 0, 0, 0, 1, 9],
            [1, 1, 1, 0, 0, 0, 0, 0, 0, 1]
        ],
        switches: []
    },
    // ===== LEVELS 151-160: MIRROR WORLD =====
    {
        level: 151,
        name: "Left Right",
        map: [
            [1, 8, 0, 0, 9, 1],
            [1, 1, 0, 0, 1, 0],
            [1, 1, 1, 1, 1, 1]
        ],
        switches: []
    },
    {
        level: 152,
        name: "Up Down",
        map: [
            [1, 8, 1],
            [1, 1, 1],
            [0, 0, 0],
            [1, 1, 1],
            [1, 9, 1],
            [0, 1, 0]
        ],
        switches: []
    },
    {
        level: 153,
        name: "Quad Mirror",
        map: [
            [1, 1, 0, 1, 1],
            [1, 8, 0, 9, 1],
            [0, 0, 0, 0, 0],
            [1, 1, 0, 1, 0],
            [1, 1, 0, 1, 1]
        ],
        switches: []
    },
    {
        level: 154,
        name: "Broken Mirror",
        map: [
            [1, 8, 1, 0, 1, 1],
            [1, 1, 1, 0, 0, 1],
            [0, 0, 0, 0, 0, 0],
            [1, 0, 0, 0, 9, 1],
            [1, 1, 0, 0, 1, 0]
        ],
        switches: []
    },
    {
        level: 155,
        name: "Twin Paths",
        map: [
            [1, 8, 0, 0, 1, 1],
            [1, 1, 0, 0, 1, 1],
            [1, 1, 0, 0, 1, 1],
            [1, 1, 0, 0, 9, 1],
            [1, 1, 1, 1, 1, 0]
        ],
        switches: []
    },
    {
        level: 156,
        name: "Reflection",
        map: [
            [1, 8, 1, 1],
            [0, 1, 1, 0],
            [0, 0, 1, 1],
            [0, 0, 9, 1],
            [0, 0, 1, 0]
        ],
        switches: []
    },
    {
        level: 157,
        name: "Double Start",
        map: [
            [1, 8, 1, 1, 1, 1],
            [1, 1, 1, 1, 1, 1],
            [0, 0, 1, 9, 0, 0],
            [0, 0, 0, 1, 0, 0]
        ],
        switches: []
    },
    {
        level: 158,
        name: "Parallel",
        map: [
            [1, 8, 1, 0, 1, 1],
            [0, 0, 0, 0, 0, 0],
            [1, 1, 1, 0, 9, 1],
            [0, 0, 0, 0, 1, 0]
        ],
        switches: []
    },
    {
        level: 159,
        name: "The Clone",
        map: [
            [1, 8, 1, 1, 1, 1],
            [1, 1, 0, 0, 1, 1],
            [1, 1, 0, 0, 9, 1],
            [0, 0, 0, 0, 1, 0]
        ],
        switches: []
    },
    {
        level: 160,
        name: "Perfect Sym",
        map: [
            [0, 1, 1, 1, 0],
            [1, 8, 1, 1, 1],
            [1, 1, 1, 1, 1],
            [1, 1, 9, 1, 1],
            [0, 1, 1, 1, 0]
        ],
        switches: []
    },
    // ===== LEVELS 161-170: ONE-WAY STREETS =====
    {
        level: 161,
        name: "Closing Door",
        map: [
            [1, 8, 1, 3, 0, 0],
            [1, 1, 1, 0, 0, 0],
            [0, 0, 0, 0, 9, 1],
            [0, 0, 0, 0, 1, 0]
        ],
        switches: [
            { type: 'soft', x: 3, y: 0, targets: [{ x: 3, y: 1 }] }
        ]
    },
    {
        level: 162,
        name: "No Return",
        map: [
            [1, 8, 1, 0, 0],
            [0, 3, 0, 0, 0],
            [0, 1, 1, 1, 0],
            [0, 0, 0, 9, 1],
            [0, 0, 0, 1, 0]
        ],
        switches: [
            { type: 'soft', x: 1, y: 1, targets: [{ x: 1, y: 0 }] }
        ]
    },
    {
        level: 163,
        name: "Burn Bridge",
        map: [
            [1, 8, 1, 3, 1, 9],
            [0, 0, 0, 0, 0, 1]
        ],
        switches: [
            { type: 'soft', x: 3, y: 0, targets: [{ x: 2, y: 0 }] }
        ]
    },
    {
        level: 164,
        name: "Sequence",
        map: [
            [1, 8, 3, 0, 0, 0],
            [0, 0, 0, 3, 0, 0],
            [0, 0, 0, 0, 9, 1],
            [0, 0, 0, 0, 1, 0]
        ],
        switches: [
            { type: 'soft', x: 2, y: 0, targets: [{ x: 2, y: 1 }] },
            { type: 'soft', x: 3, y: 1, targets: [{ x: 3, y: 2 }] }
        ]
    },
    {
        level: 165,
        name: "Fork Road",
        map: [
            [0, 1, 8, 1, 0],
            [0, 1, 1, 1, 0],
            [1, 1, 0, 1, 1],
            [1, 0, 0, 0, 9],
            [0, 0, 0, 0, 1]
        ],
        switches: []
    },
    {
        level: 166,
        name: "Ratchet",
        map: [
            [1, 8, 3, 1, 3, 9],
            [0, 0, 0, 0, 0, 1]
        ],
        switches: [
            { type: 'soft', x: 2, y: 0, targets: [{ x: 1, y: 0 }] },
            { type: 'soft', x: 4, y: 0, targets: [{ x: 3, y: 0 }] }
        ]
    },
    {
        level: 167,
        name: "Maze Close",
        map: [
            [1, 8, 1, 0, 0],
            [1, 3, 1, 0, 0],
            [0, 1, 3, 0, 0],
            [0, 0, 1, 9, 1],
            [0, 0, 0, 1, 0]
        ],
        switches: [
            { type: 'soft', x: 1, y: 1, targets: [{ x: 0, y: 1 }] },
            { type: 'soft', x: 2, y: 2, targets: [{ x: 1, y: 2 }] }
        ]
    },
    {
        level: 168,
        name: "Final App",
        map: [
            [1, 8, 1, 1, 9],
            [0, 0, 0, 0, 1]
        ],
        switches: []
    },
    {
        level: 169,
        name: "Trust Fall",
        map: [
            [1, 8, 1, 3, 0, 0],
            [0, 0, 0, 0, 0, 0],
            [0, 0, 0, 1, 9, 1],
            [0, 0, 0, 0, 1, 0]
        ],
        switches: [
            { type: 'soft', x: 3, y: 0, targets: [{ x: 3, y: 1 }] }
        ]
    },
    {
        level: 170,
        name: "One Chance",
        map: [
            [1, 8, 1, 1, 1, 9],
            [0, 0, 0, 0, 0, 1]
        ],
        switches: []
    },
    // ===== LEVELS 171-180: GAUNTLET II =====
    {
        level: 171,
        name: "Marathon",
        map: [
            [1, 8, 1, 1, 1, 1, 1, 1],
            [0, 0, 0, 0, 0, 0, 0, 1],
            [1, 1, 1, 1, 1, 1, 1, 1],
            [1, 0, 0, 0, 0, 0, 0, 0],
            [1, 1, 1, 1, 1, 1, 9, 1],
            [0, 0, 0, 0, 0, 0, 1, 0]
        ],
        switches: []
    },
    {
        level: 172,
        name: "Snake III",
        map: [
            [1, 8, 1, 1, 1, 1],
            [0, 0, 0, 0, 0, 1],
            [1, 1, 1, 1, 0, 1],
            [1, 0, 0, 1, 0, 1],
            [1, 0, 0, 1, 1, 1],
            [9, 0, 0, 0, 0, 0],
            [1, 0, 0, 0, 0, 0]
        ],
        switches: []
    },
    {
        level: 173,
        name: "Endurance",
        map: [
            [1, 8, 1, 0, 0, 0, 0, 0],
            [1, 1, 1, 1, 1, 1, 1, 1],
            [0, 0, 0, 0, 0, 0, 0, 1],
            [1, 1, 1, 1, 1, 1, 1, 1],
            [1, 0, 0, 0, 0, 0, 0, 0],
            [1, 1, 1, 1, 1, 9, 1, 0],
            [0, 0, 0, 0, 0, 1, 0, 0]
        ],
        switches: []
    },
    {
        level: 174,
        name: "No Breaks",
        map: [
            [1, 8, 1, 1, 1, 1, 1, 1, 1, 9],
            [0, 0, 0, 0, 0, 0, 0, 0, 0, 1]
        ],
        switches: []
    },
    {
        level: 175,
        name: "Journey",
        map: [
            [1, 8, 1, 0, 1, 1, 1],
            [0, 0, 0, 0, 1, 0, 1],
            [1, 1, 1, 0, 1, 0, 1],
            [1, 0, 1, 1, 1, 0, 1],
            [1, 0, 0, 0, 0, 0, 1],
            [9, 1, 1, 1, 1, 1, 1],
            [1, 0, 0, 0, 0, 0, 0]
        ],
        switches: []
    },
    {
        level: 176,
        name: "Epic Quest",
        map: [
            [1, 8, 1, 1, 1, 1],
            [1, 1, 0, 0, 0, 1],
            [1, 0, 0, 0, 0, 1],
            [1, 0, 0, 0, 0, 1],
            [1, 1, 1, 1, 1, 9],
            [0, 0, 0, 0, 0, 1]
        ],
        switches: []
    },
    {
        level: 177,
        name: "Long Road",
        map: [
            [1, 8],
            [1, 1],
            [1, 1],
            [1, 1],
            [1, 1],
            [1, 1],
            [1, 1],
            [1, 1],
            [1, 1],
            [9, 1],
            [1, 0]
        ],
        switches: []
    },
    {
        level: 178,
        name: "Patience",
        map: [
            [1, 8, 1, 1, 1],
            [1, 0, 0, 0, 1],
            [1, 0, 1, 0, 1],
            [1, 0, 1, 0, 1],
            [1, 1, 1, 1, 9],
            [0, 0, 0, 0, 1]
        ],
        switches: []
    },
    {
        level: 179,
        name: "The Trial",
        map: [
            [1, 8, 1, 1, 1, 1, 1],
            [1, 0, 0, 0, 0, 0, 1],
            [1, 0, 1, 1, 1, 0, 1],
            [1, 0, 1, 0, 1, 0, 1],
            [1, 1, 1, 0, 1, 1, 9],
            [0, 0, 0, 0, 0, 0, 1]
        ],
        switches: []
    },
    {
        level: 180,
        name: "Ultimate",
        map: [
            [1, 8, 1, 1, 1, 1, 1, 1],
            [1, 0, 0, 0, 0, 0, 0, 1],
            [1, 0, 1, 1, 1, 1, 0, 1],
            [1, 0, 1, 0, 0, 1, 0, 1],
            [1, 0, 1, 0, 0, 1, 0, 1],
            [1, 0, 1, 1, 1, 1, 0, 1],
            [1, 0, 0, 0, 0, 0, 0, 1],
            [1, 1, 1, 1, 1, 1, 1, 9],
            [0, 0, 0, 0, 0, 0, 0, 1]
        ],
        switches: []
    },
    // ===== LEVELS 181-190: ABSTRACT ART =====
    {
        level: 181,
        name: "Spiral III",
        map: [
            [1, 1, 1, 1, 1],
            [1, 0, 0, 0, 1],
            [1, 0, 9, 8, 1],
            [1, 0, 1, 1, 1],
            [1, 1, 1, 0, 0]
        ],
        switches: []
    },
    {
        level: 182,
        name: "Waves",
        map: [
            [1, 8, 1, 0, 1, 1],
            [0, 1, 1, 0, 1, 0],
            [0, 0, 1, 1, 1, 0],
            [0, 0, 0, 1, 9, 0],
            [0, 0, 0, 0, 1, 0]
        ],
        switches: []
    },
    {
        level: 183,
        name: "Checker III",
        map: [
            [1, 8, 1, 0, 1],
            [0, 1, 0, 1, 0],
            [1, 0, 1, 0, 1],
            [0, 1, 0, 9, 0],
            [0, 0, 0, 1, 0]
        ],
        switches: []
    },
    {
        level: 184,
        name: "Pyramid",
        map: [
            [0, 0, 1, 0, 0],
            [0, 1, 9, 1, 0],
            [1, 1, 1, 1, 1],
            [1, 1, 8, 1, 1],
            [0, 0, 1, 0, 0]
        ],
        switches: []
    },
    {
        level: 185,
        name: "Fractal",
        map: [
            [1, 8, 0, 1, 1],
            [1, 1, 0, 1, 1],
            [0, 0, 0, 0, 0],
            [1, 1, 0, 9, 1],
            [1, 1, 0, 1, 0]
        ],
        switches: []
    },
    {
        level: 186,
        name: "The Web",
        map: [
            [0, 1, 8, 1, 0],
            [1, 0, 1, 0, 1],
            [1, 1, 1, 1, 1],
            [1, 0, 9, 0, 1],
            [0, 0, 1, 0, 0]
        ],
        switches: []
    },
    {
        level: 187,
        name: "Helix",
        map: [
            [1, 8, 0, 0, 1],
            [1, 1, 0, 1, 1],
            [0, 1, 1, 1, 0],
            [1, 1, 0, 9, 1],
            [1, 0, 0, 1, 0]
        ],
        switches: []
    },
    {
        level: 188,
        name: "Abstract",
        map: [
            [1, 8, 1, 0, 1],
            [0, 1, 0, 1, 0],
            [1, 1, 1, 1, 1],
            [0, 1, 0, 9, 0],
            [0, 0, 0, 1, 0]
        ],
        switches: []
    },
    {
        level: 189,
        name: "Maze III",
        map: [
            [1, 8, 1, 1, 1],
            [1, 0, 0, 0, 1],
            [1, 1, 1, 0, 1],
            [0, 0, 1, 0, 1],
            [1, 1, 1, 9, 1],
            [0, 0, 0, 1, 0]
        ],
        switches: []
    },
    {
        level: 190,
        name: "Chaos",
        map: [
            [1, 8, 0, 1, 0],
            [1, 1, 1, 0, 1],
            [0, 1, 0, 1, 1],
            [1, 0, 1, 9, 0],
            [0, 0, 0, 1, 0]
        ],
        switches: []
    },
    // ===== LEVELS 191-200: THE FINALS =====
    {
        level: 191,
        name: "Review 1",
        map: [
            [1, 8, 1, 3, 0, 0],
            [1, 1, 1, 0, 0, 0],
            [0, 0, 0, 0, 1, 1],
            [0, 0, 0, 0, 9, 1],
            [0, 0, 0, 0, 1, 0]
        ],
        switches: [
            { type: 'soft', x: 3, y: 0, targets: [{ x: 3, y: 2 }] }
        ]
    },
    {
        level: 192,
        name: "Review 2",
        map: [
            [1, 8, 1, 0, 0],
            [2, 2, 2, 0, 0],
            [2, 2, 2, 0, 0],
            [1, 9, 1, 0, 0],
            [0, 1, 0, 0, 0]
        ],
        switches: []
    },
    {
        level: 193,
        name: "Review 3",
        map: [
            [1, 8, 1, 1, 1, 1],
            [0, 0, 0, 0, 0, 1],
            [1, 1, 1, 1, 1, 9],
            [0, 0, 0, 0, 0, 1]
        ],
        switches: []
    },
    {
        level: 194,
        name: "Nightmare",
        map: [
            [1, 8, 2, 2, 2],
            [2, 2, 2, 2, 2],
            [2, 2, 2, 2, 2],
            [2, 9, 2, 2, 2],
            [0, 1, 0, 0, 0]
        ],
        switches: []
    },
    {
        level: 195,
        name: "Mastermind",
        map: [
            [1, 8, 1, 0, 0],
            [4, 3, 4, 0, 0],
            [0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0],
            [0, 1, 9, 1, 0],
            [0, 0, 1, 0, 0]
        ],
        switches: [
            { type: 'hard', x: 0, y: 1, targets: [{ x: 1, y: 2 }] },
            { type: 'soft', x: 1, y: 1, targets: [{ x: 1, y: 3 }] },
            { type: 'hard', x: 2, y: 1, targets: [{ x: 2, y: 2 }] }
        ]
    },
    {
        level: 196,
        name: "Acrobat",
        map: [
            [1, 8, 0, 0, 0],
            [1, 1, 1, 0, 0],
            [0, 0, 1, 0, 0],
            [0, 0, 1, 1, 1],
            [0, 0, 0, 0, 9],
            [0, 0, 0, 0, 1]
        ],
        switches: []
    },
    {
        level: 197,
        name: "Scholar",
        map: [
            [1, 8, 1, 1],
            [1, 1, 1, 1],
            [1, 1, 1, 1],
            [1, 1, 9, 1],
            [0, 0, 1, 0]
        ],
        switches: []
    },
    {
        level: 198,
        name: "Legend",
        map: [
            [1, 8, 1, 3, 0, 0],
            [2, 2, 2, 0, 0, 0],
            [0, 0, 0, 0, 1, 1],
            [0, 0, 0, 0, 9, 1],
            [0, 0, 0, 0, 1, 0]
        ],
        switches: [
            { type: 'soft', x: 3, y: 0, targets: [{ x: 3, y: 2 }] }
        ]
    },
    {
        level: 199,
        name: "Penultimate",
        map: [
            [1, 8, 1, 0, 0, 0],
            [4, 2, 4, 0, 0, 0],
            [0, 0, 0, 0, 0, 0],
            [0, 0, 0, 0, 1, 1],
            [0, 0, 0, 0, 9, 1],
            [0, 0, 0, 0, 1, 0]
        ],
        switches: [
            { type: 'hard', x: 0, y: 1, targets: [{ x: 3, y: 3 }] },
            { type: 'hard', x: 2, y: 1, targets: [{ x: 4, y: 2 }] }
        ]
    },
    {
        level: 200,
        name: "Victory II",
        map: [
            [1, 8, 1, 1, 1],
            [1, 1, 1, 1, 1],
            [1, 1, 1, 1, 1],
            [1, 1, 9, 1, 1],
            [0, 0, 1, 0, 0]
        ],
        switches: []
    }
];

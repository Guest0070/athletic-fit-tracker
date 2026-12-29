# Design log

**29 December 2026, whole app**

- Palette: competition plate colours. Yellow #f8c51c for lifts, red #f0604f for warm-up, green #3fb277 for abs and cardio, blue #86b5f0 for stretching and rest, on chalk #f7f8f8 and rubber #1d2023.
- Typeface: Mona Sans, stretched to 125% for headings and numbers, like the lettering cast into plates.
- Signature: the barbell. The day fills up as plates on a bar, and each weight is drawn with the plates to load.
- Motion: finished plates slide onto the bar, plates load as the weight changes, and the lifter shows each exercise. All of it except the lifter stops under reduced motion.

**29 December 2026, opening film and big moments**

- A scroll-driven 3D opening for new visitors (replay it in Settings, or open the site with `#intro` when signed in): deadlift, plates loading, muscles lighting up, exercise cuts, falling plates.
- In the app: a plate wipe when a workout starts, a slam for a new best, and a 3D finish with the total weight lifted.
- All of it is skipped or stilled under reduced motion.

**29 December 2026, landing page, laptop layout and studio 3D**

- Landing page: one lifter travels down the page and does what each section is about: a deadlift you scroll through, eight exercises to pick and turn, plates that load with a slider, the five plans, and a muscle map. Same plate colours and Mona Sans.
- Laptop: a top menu, a fixed 3D stage on the left and content on the right.
- 3D: a studio made of light panels for reflections, steel hubs and moulded rings on the plates, knurled bars, shadows where things touch the floor, 2048 px textures, and a muscle tint that keeps the cloth folds. The bar now clears his legs in both deadlifts.
- No motion or pinning under reduced motion.

**29 December 2026, the muscle body**

- The lifter is now a real man's anatomy: every muscle is its own mesh with its own fibre direction. Working muscles glow ice blue with light running along the fibres.
- Each muscle's length is measured in every frame, so it thickens as it shortens and burns brighter on the way up than on the way down. Breathing, a slight sway, and lifts that slow at the hard point.
- The figure always stands on a near-black navy stage (#07121e). Plate colours moved from the backgrounds to the big words, buttons and progress bar.

**29 December 2026, liquid glass and speed**

- Floating controls are glass pills: header, tab bar, rest timer, camera views and play bar. The chosen tab is a drop of glass that slides across. Chrome and Edge also bend the page at the rim. Content stays on solid surfaces so it reads well.
- Over the 3D stage the glass is only tinted, never blurred, so it costs nothing while he moves. Slow devices and "reduce transparency" get solid pills.
- Speed: a budget of pixels per frame, 60 frames a second at most, nothing drawn off screen, shadows taking turns, small pictures drawn without resizing the canvas, and 47% fewer triangles (the ones no movement ever shows, see tools/muscles/visible.py).

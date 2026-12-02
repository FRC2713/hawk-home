# FRC 2713 robotics and vision repos

Competition robot code, coprocessor vision pipelines, and pathing libraries for Red Hawk Robotics.

## Public repos

- **Robot2026** (2026 competition robot code, Java 17 + WPILib GradleRIO + AdvantageKit + Phoenix 6, public): `../Robot2026`. Clone from `https://github.com/FRC2713/Robot2026.git` if missing. Read `rhr_docs/ARCHITECTURE.md` and `rhr_docs/WORKFLOW.md` first. Never prefix constants with `k`, use WPILib SI units, and avoid running Gradle `deploy` on `event-*` branches unless you want an automatic commit.
- **FuelDetector** (Python coprocessor scripts analyzing robot camera data to detect clusters of fuel, Python, public): `../FuelDetector`. Clone from `https://github.com/FRC2713/FuelDetector.git` if missing. Read its `README.md` before changing pipeline code.
- **BLine-Lib-2026** (2026 pathing library, Java, public): `../BLine-Lib-2026`. Clone from `https://github.com/FRC2713/BLine-Lib-2026.git` if missing.
- **BLine-GUI** (Fork of BLine-GUI with macOS build support, Python, public): `../BLine-GUI`. Clone from `https://github.com/FRC2713/BLine-GUI.git` if missing.

## Private repos

These require `FRC2713` GitHub org access. Read each repo's own docs once cloned.

- **preseason2027** (2027 preseason robot work, private): `../preseason2027`. Remote: `https://github.com/FRC2713/preseason2027.git`.
- **object-detection-pipeline** (Vision and object detection pipeline, private): `../object-detection-pipeline`. Remote: `https://github.com/FRC2713/object-detection-pipeline.git`.
- **PhunWithPhysics26** (2026 physics and simulation experiments, private): `../PhunWithPhysics26`. Remote: `https://github.com/FRC2713/PhunWithPhysics26.git`.

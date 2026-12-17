# Anatomy model attribution

BodyParts3D, © The Database Center for Life Science licensed under CC Attribution-Share Alike 2.1 Japan.

- Original dataset: [BodyParts3D](https://dbarchive.biosciencedbc.jp/en/bodyparts3d/download.html), release 3.0 (20110915), polygon reduction 95%.
- Copy used: binary STL conversions of that release in [Kevin-Mattheus-Moerman/BodyParts3D](https://github.com/Kevin-Mattheus-Moerman/BodyParts3D) at commit `f0eeb6e` (`assets/BodyParts3D_data/stl/`), which distributes the data under CC BY-SA 2.1 Japan.
- Model/data license: [CC BY-SA 2.1 Japan](https://creativecommons.org/licenses/by-sa/2.1/jp/deed.en). Both `skeleton.glb` and `muscles.glb` are adaptations and are shared under the same license.
- Original work: Mitsuhashi et al., “BodyParts3D: 3D structure database for anatomical concepts”, Nucleic Acids Research 37 (2009), D782–D785. [DOI](https://doi.org/10.1093/nar/gkn613).

## Skeletal model (`skeleton.glb`)

Adapted via [OrganUI](https://github.com/organui): selected 242 bone, cartilage and disc meshes, welded duplicate STL vertices, simplified each mesh with meshoptimizer (2.1 million to about 277,000 triangles), recentered and uniformly scaled coordinates, changed axes from Z-up to Y-up, recomputed smooth normals, assigned illustrative colors, and converted STL to GLB. No sculpting or invented anatomy.

## Muscular model (`muscles.glb`)

Adapted via [OrganUI Muscles](https://github.com/organui/muscles-3d): selected 428 source muscle, tendon, and aponeurosis meshes grouped into 177 anatomical structures across 15 body regions, welded duplicate STL vertices, simplified with meshoptimizer (17.76 million to ~301,724 triangles), uniformly scaled and converted from Z-up to Y-up, recomputed smooth normals, assigned FMA concept metadata, and converted to GLB.

## Nervous system models (`brain.glb`, `spinal-cord.glb`, `nerves.glb`)

- **Brain (`brain.glb`)**: Adapted via [OrganUI Brain](https://github.com/organui/brain-3d) from BodyParts3D release 4.0 (CC BY 4.0), comprising 19 selectable central nervous system meshes (cerebral lobes, hippocampi, cerebellum, midbrain, pons, medulla oblongata, and ventricular system).
- **Spinal cord (`spinal-cord.glb`)**: Adapted via [OrganUI Spinal Cord](https://github.com/organui/spinal-cord-3d) from BodyParts3D release 4.3 (CC BY-SA 2.1 Japan), supplying the spinal cord neural tissue (`FMA242005`) co-registered into the vertebral canal.
- **Cranial & peripheral nerves (`nerves.glb`)**: Adapted via [OrganUI Nerves](https://organui.com/nerves) from Z-Anatomy (CC BY-SA 4.0) and BodyParts3D (CC BY-SA 2.1 Japan), providing 41 selectable cranial, spinal, autonomic, and peripheral nerve structures across the entire human body.

## Cardiovascular, Respiratory, Urinary, Endocrine, Lymphatic, Reproductive & Integumentary models

Adapted via [OrganUI](https://github.com/organui) from BodyParts3D (DBCLS, [CC BY-SA 2.1 Japan](https://creativecommons.org/licenses/by-sa/2.1/jp/deed.en)) and [NIH HuBMAP Human Reference Atlas](https://humanatlas.io/) ([CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)) / OrganUI specimens:

- **Cardiovascular (`heart.glb`, `vessels.glb`)**: 11-mesh segmented heart (`organui/heart-3d`, CC BY 4.0) and 52-mesh systemic/pulmonary/portal vascular tree (`organui/vessels-3d`, BodyParts3D CC BY-SA 2.1 Japan).
- **Respiratory (`nose.glb`, `larynx.glb`, `lungs.glb`)**: Nasal cavity, paranasal sinuses & nasopharynx (`organui/nose-3d`), 20-mesh laryngeal cartilages & muscles (`organui/larynx-3d`, CC BY-SA 2.1 Japan), and 20-mesh trachea, bronchial trees & 17 FMA bronchopulmonary segments (`organui/lungs-3d`, CC BY-SA 2.1 Japan).
- **Urinary (`kidneys.glb`, `bladder.glb`)**: Retroperitoneal kidneys, renal arteries & ureters (`organui/kidneys-3d`, CC BY 4.0) and urinary bladder, distal ureters, urethra & pelvic floor context (`organui/bladder-3d`, CC BY-SA 2.1 Japan).
- **Endocrine (`thyroid.glb`, `adrenals.glb`, `pancreas.glb`, plus `nose.glb` pituitary & `brain.glb` hypothalamic region)**: Thyroid lobes, isthmus & 4 parathyroids (`organui/thyroid-3d`), bilateral adrenal glands (`organui/adrenals-3d`), and pancreas head/body/tail & duct (`organui/pancreas-3d`), CC BY-SA 2.1 Japan.
- **Lymphatic & Immune (`thymus.glb`, `spleen.glb`, `lymph-node.glb`)**: Bilobed thymus (`organui/thymus-3d`, CC BY-SA 2.1 Japan), spleen & splenic vessels (`organui/spleen-3d`, CC BY-SA 2.1 Japan), and NIH HuBMAP 7-layer 3D lymph node specimen (`organui/lymph-3d`, CC BY 4.0).
- **Reproductive (`reproductive.glb`, `prostate.glb`)**: NIH HuBMAP 27-mesh female pelvic reproductive specimen (`organui/uterus-3d`, CC BY 4.0) and BodyParts3D 13-mesh male pelvic reproductive specimen (`organui/prostate-3d`, CC BY-SA 2.1 Japan).
- **Integumentary (`skin.glb`)**: OrganUI 13-mesh 3D skin cross-section specimen (`organui/skin-3d`, CC0 1.0).

The MIT license for original application code does not relicense these models or their derived screenshots. Preserve this attribution, the license link and the modification notice when redistributing the models or images of them. DBCLS and NIH HuBMAP do not endorse this demonstration. The source can contain missing or incorrect anatomical representations.

---

# Specialty 3D Lab Models Attribution (`spec-*.glb`)

All specialty 3D models (`spec-*.glb.br`) are authentic pre-made open-source 3D meshes stored in self-contained GLB 2.0 containers and Brotli-compressed for fast delivery:

- **NASA 3D Resources (Public Domain / NASA Open Media Policy)** — [github.com/nasa/NASA-3D-Resources](https://github.com/nasa/NASA-3D-Resources): `spec-saturn-v`, `spec-shuttle`, `spec-rocket-engine` (RS-25), `spec-rocket-booster` (SRB), `spec-crawler`, `spec-canadarm`, `spec-ingenuity`, `spec-dsn-dish` (70m Deep Space Network), `spec-iss`, `spec-jwst`, `spec-hubble`, `spec-apollo-lunar`, `spec-parker-probe`, `spec-voyager`, `spec-cassini`, `spec-viking-lander`, `spec-mission-control` (JSC), `spec-astronaut`, `spec-tdrs-sat`, `spec-cubesat`, `spec-docking-sys`, `spec-chandra`.
- **Khronos Group glTF Sample Models & Sample Assets** — [KhronosGroup/glTF-Sample-Assets](https://github.com/KhronosGroup/glTF-Sample-Assets) & [glTF-Sample-Models](https://github.com/KhronosGroup/glTF-Sample-Models): `spec-engine` (`2CylinderEngine`, MIT/CC0), `spec-gearbox` (`GearboxAssy`, MIT/CC0), `spec-saw` (`ReciprocatingSaw`, MIT/CC0), `spec-buggy` (`Buggy`, MIT/CC0), `spec-virtual-city` (`VirtualCity`, CC-BY/MIT), `spec-milk-truck` (`CesiumMilkTruck`, CC-BY 4.0), `spec-helmet` (`DamagedHelmet`, CC BY-NC 4.0 by theblueturtle_), `spec-chair` (`SheenChair`, CC BY 4.0 by Wayfair).
- **Three.js Official Examples** — [mrdoob/three.js](https://github.com/mrdoob/three.js/tree/dev/examples/models/gltf): `spec-gears` (`gears.glb`, MIT), `spec-ferrari` (`ferrari.glb`, MIT), `spec-robot` (`RobotExpressive.glb`, CC0), `spec-xbot` (`Xbot.glb`, MIT), `spec-ion-drive` (`PrimaryIonDrive.glb`, CC BY 4.0), `spec-littlest-tokyo` (`LittlestTokyo.glb`, CC BY 4.0 by Glen Fox), `spec-ship-hallway` (`space_ship_hallway.glb`, CC BY 4.0), `spec-rolex` (`rolex.glb`, MIT), `spec-nefertiti` (`Nefertiti.glb`, CC BY-NC-SA 3.0), `spec-steampunk-cam` (`steampunk_camera.glb`, CC BY 4.0), `spec-boombox-pro` (`BoomBox.glb`, CC0).
- **Poly Haven 3D Models (CC0 1.0 Public Domain)** — [polyhaven.com](https://polyhaven.com/models): `spec-barber-chair`, `spec-barrel`, `spec-binoculars`, `spec-bunsen`, `spec-cake`, `spec-camera`, `spec-cargo-crate`, `spec-cash-register`, `spec-chalkboard`, `spec-chemistry-set`, `spec-chess`, `spec-compass`, `spec-electric-stove`, `spec-encyclopedia`, `spec-fire-alarm`, `spec-fire-extinguisher`, `spec-football`, `spec-gamepad`, `spec-gas-mask`, `spec-generator`, `spec-hand-truck`, `spec-industrial-pipes`, `spec-laptop`, `spec-led-bulb`, `spec-lifebuoy`, `spec-marble-bust`, `spec-megaphone`, `spec-microscope`, `spec-multimeter`, `spec-ocean-buoy`, `spec-pcb`, `spec-powerbox`, `spec-projector`, `spec-security-cam`, `spec-seedling-tray`, `spec-sofa`, `spec-space-instrument`, `spec-spinning-wheel`, `spec-sprinkler`, `spec-suitcase`, `spec-tea-service`, `spec-ukulele`, `spec-videocam`, `spec-warehouse-shelf`, `spec-welding`, `spec-wheelchair`.


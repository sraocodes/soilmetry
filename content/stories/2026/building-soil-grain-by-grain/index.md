---
title: "Building soil grain by grain inside a computer"
description: "Engineers can test a digging tool on virtual soil made of separate balls. The difficult part is choosing how firmly the balls hold together when the soil is damp."
date: 2027-01-09T05:57:00+05:30
draft: false
subjects: ["ground-and-buildings"]
tags: ["Computer models", "Soil strength", "Clay", "Farm machinery"]
cover: "building-soil-grain-by-grain.svg"
share: "building-soil-grain-by-grain.png"
cover_alt: "Drawing of a cone of round brown grains on a grid, with a clear tube of grains lifted above it."
cover_caption: "Grains spreading from a lifted tube, a common test for real and virtual soil. Not to scale. Drawing: SOILMETRY"
linkedin_post: ""
---

Fill a short tube with dry sand, stand it on a table and lift it. The sand spreads into a cone. Its slope, called the angle of repose, depends on how the grains press, roll and rub against each other.

A computer can repeat this experiment with imaginary grains. If the virtual cone has the right slope, the rules given to the grains are at least partly right. This is useful to people who design ploughs and digging blades, because making a real blade for every idea is expensive.

## Thousands of small collisions

The technique is called the discrete element method. Soil is represented by separate balls, each with a position and a speed. At every step, a tiny fraction of a second, the computer finds the balls that touch. It calculates how they push and rub, then moves each one slightly. Damp soil is more difficult to imitate, because its particles also hold on to each other.

## Attraction and glue

Two extra rules are often added. The first is attraction, set by a number called surface energy. Balls that touch need a small force to separate, and they can stick again when they meet. This stands for water between the particles.

The second is a bond, a solid link between two neighbours. Like dried glue, it resists up to a limit, then breaks and does not return. Many broken bonds in a row form a crack.

## Stickier, and yet weaker

Chao Ji and colleagues [used both rules](https://doi.org/10.3390/agriculture15141548) for a red clay from the tropical island of Hainan, in southern China. They prepared small cylinders at five moisture contents, crushed them in a press and recorded the highest load.

{{< fig-building-soil-grain-by-grain >}}

The wettest soil carried about a quarter less than the driest. The strength of the virtual bonds was calculated from these loads, so the bonds were weaker in wetter clay. The team then adjusted the attraction between the balls and the stiffness of the bonds until the virtual clay failed at nearly the same loads. Wetter clay needed more attraction.

Wet clay behaves in a similar way in the hand. It clings to the fingers but changes shape easily. In the simulations, cracks spread more slowly in wetter clay.

The virtual loads were within 3 to 8 per cent of the real ones. Close agreement was expected, because the settings had been chosen to match those same loads.

## A test the model had not seen

A stronger check uses a different task. Wen Zhou and colleagues [tuned virtual soil](https://doi.org/10.3390/agriculture15171879) for sandy peanut fields in Xinjiang, western China, by matching cones and crushed cylinders. They then pulled a digging blade through a block of hundreds of thousands of virtual balls and compared the result with a real harvester blade.

The average drag in the model was about 5 per cent lower than in the field, a good result for a task that was not used in tuning. So far this has been shown for one blade in one field.

## Settings that belong to the model

The balls in that block were a centimetre across, while most of the real grains were smaller than half a millimetre. True sizes would require far too many balls.

The clay model also used balls far larger than clay particles. Its surface energy was hundreds of times greater than that of real water. This setting makes large balls behave like fine soil. It is not a measured property of clay. Changing the size of the balls would probably mean tuning everything again.

Such a model is most useful for comparing two blades in the same virtual soil. A single force deserves more caution until the real tool has been pulled through the real field.

## Read the original

<div class="refs">

Ji, C., Liu, W., Deng, Y., Wang, Y., Chen, P. and Yan, B. (2025). Calibration of DEM Parameters and Microscopic Deformation Characteristics During Compression Process of Lateritic Soil with Different Moisture Contents. Agriculture 15(14), 1548. Free to read: [doi.org/10.3390/agriculture15141548](https://doi.org/10.3390/agriculture15141548)

Zhou, W., Guo, H., Zhang, Y., Gao, X., Yang, C. and Wu, T. (2025). DEM-Based Parameter Calibration of Soils with Varying Moisture Contents in Southern Xinjiang Peanut Cultivation Zones. Agriculture 15(17), 1879. Free to read: [doi.org/10.3390/agriculture15171879](https://doi.org/10.3390/agriculture15171879)

</div>

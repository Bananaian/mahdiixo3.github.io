# Laptop viewport checks

Chrome used a temporary test profile, Playwright, Browser.setContentsSize and Chrome's default zoom control. Each measurement checked the resulting CSS viewport and pixel ratio. Measurements are in CSS pixels. At 150% zoom a 1280 × 720 window provides 853 × 480 CSS pixels. The baseline came from commit 499c99c.

The old hero sized its minimum height mainly from width. Both buttons technically fit the 24 original test windows, with just one pixel left in the tightest case. The portrait and lower content extended outside several viewports. The new layout uses small viewport height, fluid spacing, a short-window header, a height-aware heading and proportional portrait width. The document has no fixed-height clipping. Narrow layouts retain the separate portrait below the introduction.

Each of the 24 cases passed the first-screen checks for navigation, name, both heading lines, support line, paragraph, both CTAs, complete social row and portrait height. The expertise strip fits all six 100% windows. At high zoom the strip can move below the fold to preserve readable content.

| Window | Zoom | CSS viewport | Old CTA bottom | New CTA bottom | Social bottom | Portrait top to bottom | Strip bottom |
| --- | --- | --- | ---: | ---: | ---: | --- | ---: |
| 1280×720 | 100% | 1280×720 | 583 | 507 | 563 | 65–626 | 710 |
| 1280×720 | 110% | 1164×655 | 531 | 461 | 517 | 59–561 | 640 |
| 1280×720 | 125% | 1024×576 | 492 | 433 | 484 | 60–565 | 640 |
| 1280×720 | 150% | 853×480 | 479 | 378 | 429 | 60–469 | 541 |
| 1366×768 | 100% | 1366×768 | 622 | 545 | 601 | 69–674 | 762 |
| 1366×768 | 110% | 1242×698 | 565 | 491 | 547 | 63–605 | 687 |
| 1366×768 | 125% | 1093×614 | 519 | 457 | 508 | 60–603 | 679 |
| 1366×768 | 150% | 911×512 | 487 | 395 | 446 | 60–500 | 573 |
| 1440×900 | 100% | 1440×900 | 649 | 628 | 684 | 81–792 | 887 |
| 1440×900 | 110% | 1309×818 | 596 | 569 | 625 | 74–720 | 809 |
| 1440×900 | 125% | 1152×720 | 527 | 497 | 553 | 65–627 | 708 |
| 1440×900 | 150% | 960×600 | 468 | 445 | 496 | 60–589 | 664 |
| 1536×864 | 100% | 1536×864 | 693 | 617 | 673 | 78–761 | 856 |
| 1536×864 | 110% | 1396×785 | 636 | 559 | 615 | 71–692 | 780 |
| 1536×864 | 125% | 1229×691 | 559 | 486 | 542 | 62–598 | 679 |
| 1536×864 | 150% | 1024×576 | 492 | 433 | 484 | 60–564 | 640 |
| 1600×900 | 100% | 1600×900 | 707 | 644 | 700 | 81–792 | 890 |
| 1600×900 | 110% | 1455×818 | 656 | 583 | 639 | 74–720 | 812 |
| 1600×900 | 125% | 1280×720 | 583 | 507 | 563 | 65–627 | 710 |
| 1600×900 | 150% | 1067×600 | 508 | 448 | 499 | 60–589 | 664 |
| 1920×1080 | 100% | 1920×1080 | 708 | 708 | 770 | 87–885 | 996 |
| 1920×1080 | 110% | 1745×982 | 709 | 693 | 749 | 89–864 | 966 |
| 1920×1080 | 125% | 1536×864 | 693 | 617 | 673 | 78–761 | 855 |
| 1920×1080 | 150% | 1280×720 | 583 | 507 | 563 | 65–627 | 710 |

[Baseline measurements](before-zoom.json) · [Current measurements](after-zoom.json)

[1366 before](screenshots/before-1366x768-100.png) · [1366 after](screenshots/after-1366x768-100.png) · [1440 after](screenshots/after-1440x900-100.png) · [1280 at 150%](screenshots/after-1280x720-150.png) · [Mobile](screenshots/four-390.png)

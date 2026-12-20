window.DEMO = {
"photos": [
{
"id": "roof-wind-nola",
"file": "../img/building-damage/roof-wind-nola.webp",
"thumb": "../img/building-damage/roof-wind-nola-s.webp",
"w": 1280,
"h": 960,
"name": "Shingle roof, side slope",
"group": "Roofing",
"quality": "Good",
"cause": "Wind damage after Hurricane Katrina, according to the photographer",
"missed": "",
"ask": [
"Close-up of each patch with a scale",
"Attic side below the largest patch",
"The other roof slopes"
],
"findings": [
{
"n": 1,
"label": "Missing shingles",
"status": "observed",
"note": "Largest patch, close to the ridge. The darker layer underneath is visible.",
"model": "Roof opening",
"score": 0.337,
"box": [
245,
124,
547,
267
],
"path": "M255 137L257 140L251 148L253 151L262 157L271 159L281 164L297 167L305 174L306 177L305 179L292 177L287 181L347 197L359 208L359 211L373 223L387 225L392 227L415 233L462 253L467 253L477 247L485 250L535 261L539 260L541 257L539 253L527 249L519 238L509 232L500 221L492 216L490 211L493 209L498 209L504 207L512 208L512 203L522 204L519 199L509 195L505 192L427 173L422 173L417 176L402 174L382 168L375 164L369 159L363 158L341 150L332 149L319 141L311 139L305 135L295 135L290 133L283 133L289 137L289 141L287 143L281 143L267 138Z",
"merged": 0
},
{
"n": 2,
"label": "Missing shingles",
"status": "observed",
"note": "Separate patch, lower right.",
"model": "Roof opening",
"score": 0.317,
"box": [
1079,
415,
1222,
476
],
"path": "M1082 429L1105 439L1106 441L1102 445L1109 448L1153 457L1161 461L1207 471L1213 466L1213 463L1193 456L1189 451L1193 448L1188 444L1138 434L1095 423L1091 423Z",
"merged": 0
},
{
"n": 3,
"label": "Missing shingles",
"status": "observed",
"note": "Separate patch beside the vent pipe.",
"model": "Roof opening",
"score": 0.247,
"box": [
893,
329,
1067,
411
],
"path": "M900 335L903 338L906 347L909 350L927 357L930 361L933 362L937 368L947 373L945 377L1019 393L1029 397L1037 403L1047 405L1057 409L1065 407L1047 399L1045 395L1048 393L1049 390L1057 387L1053 384L1037 381L1031 377L1032 374L1039 373L1036 369L1036 365L1025 361L991 356L982 352L949 343L913 336Z",
"merged": 0
}
],
"rejected": [
{
"box": [
1,
51,
1278,
581
],
"model": "Missing shingles",
"score": 0.608,
"why": "Box covers the whole roof slope"
},
{
"box": [
315,
366,
391,
950
],
"model": "Fallen branch",
"score": 0.222,
"why": "Downpipe, not a branch"
}
],
"raw": 5,
"merged": 0,
"marks": [],
"seconds": 3.31,
"credit": {
"title": "WindDamageRoof",
"author": "Infrogmation",
"license": "CC BY-SA 2.5",
"licenseUrl": "https://creativecommons.org/licenses/by-sa/2.5",
"source": "https://commons.wikimedia.org/wiki/File:WindDamageRoof.jpg"
}
},
{
"id": "shingle-storm",
"file": "../img/building-damage/shingle-storm.webp",
"thumb": "../img/building-damage/shingle-storm-s.webp",
"w": 1280,
"h": 960,
"name": "Asphalt shingles, hit by branches",
"group": "Roofing",
"quality": "Good",
"cause": "Branches blown onto the roof in a thunderstorm, according to the photographer",
"missed": "Several other displaced tabs across the middle of the slope.",
"ask": [
"Same area with the debris cleared",
"Straight-down view with a scale",
"The branches, if still on site"
],
"findings": [
{
"n": 1,
"label": "Puncture and torn edge",
"status": "observed",
"note": "Small hole and a lifted, torn edge in the same shingle.",
"model": "Roof opening",
"score": 0.277,
"box": [
268,
703,
383,
755
],
"path": "M378 712L376 709L372 708L362 710L355 717L341 724L341 728L342 729L339 730L338 734L317 733L310 732L307 728L305 728L302 731L301 729L303 725L299 723L294 715L289 713L283 714L272 725L277 727L280 733L277 748L286 751L297 751L305 745L313 748L317 745L322 747L327 745L337 745L342 741L349 740L357 734L363 737L365 736L368 728L378 719Z",
"merged": 1
},
{
"n": 2,
"label": "Torn or lifted shingle",
"status": "observed",
"note": "Tab is torn on several sides and sits out of line with its row.",
"model": "Torn or lifted shingle",
"score": 0.244,
"box": [
629,
309,
813,
471
],
"path": "M757 322L727 325L718 317L705 316L693 318L663 333L652 333L637 339L640 361L647 369L648 396L645 420L645 445L647 452L651 457L662 459L667 464L674 467L698 465L721 454L735 444L751 437L759 431L767 423L786 422L799 415L808 407L806 403L801 399L800 395L795 389L792 388L786 381L782 370L783 365L768 347L765 335Z",
"merged": 0
},
{
"n": 3,
"label": "Torn shingle",
"status": "suspected",
"note": "Dark slit partly hidden by a leaf. Clear it and photograph again.",
"model": "Roof opening",
"score": 0.235,
"box": [
283,
561,
317,
624
],
"path": "M317 557L313 557L303 568L302 572L293 583L290 599L287 605L287 619L291 617L297 617L306 609L309 597L309 586Z",
"merged": 0
}
],
"rejected": [],
"raw": 4,
"merged": 1,
"marks": [],
"seconds": 2.41,
"credit": {
"title": "Asphalt shingles damage",
"author": "Samuel Bolton",
"license": "CC BY-SA 4.0",
"licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
"source": "https://commons.wikimedia.org/wiki/File:Asphalt_shingles_damage.jpg"
}
},
{
"id": "shingle-install",
"file": "../img/building-damage/shingle-install.webp",
"thumb": "../img/building-damage/shingle-install-s.webp",
"w": 1181,
"h": 886,
"name": "Asphalt shingles, broken tabs",
"group": "Roofing",
"quality": "Good",
"cause": "Poor installation and age, according to the photographer",
"missed": "Cracked and eroded tab edges on the lower right.",
"ask": [
"Nail positions under a lifted tab",
"Roof edge from the ladder",
"Installation date"
],
"findings": [
{
"n": 1,
"label": "Broken shingle tab",
"status": "observed",
"note": "Lower part of the tab is gone and the layer below is exposed.",
"model": "Roof opening",
"score": 0.374,
"box": [
455,
186,
618,
276
],
"path": "M453 232L462 241L491 256L503 267L514 271L523 270L534 261L549 263L565 271L582 268L604 268L616 261L608 248L597 237L569 225L564 220L522 213L519 208L510 206L503 200L495 198L492 191L485 193L475 201L457 223Z",
"merged": 1
},
{
"n": 2,
"label": "Broken shingle tab",
"status": "observed",
"note": "Next tab in the same row, also broken.",
"model": "Roof opening",
"score": 0.357,
"box": [
617,
256,
795,
348
],
"path": "M620 259L630 273L656 283L666 292L698 310L729 333L748 342L763 344L772 338L780 325L792 323L789 320L777 318L764 309L741 300L735 294L722 290L699 274L666 274L637 267Z",
"merged": 0
},
{
"n": 3,
"label": "Broken shingle tab",
"status": "observed",
"note": "Long strip lost along the course below.",
"model": "Roof opening",
"score": 0.245,
"box": [
334,
328,
602,
560
],
"path": "M345 353L342 364L348 377L398 427L403 428L408 435L412 435L427 448L434 450L436 454L440 454L451 472L461 479L463 489L477 496L489 510L513 523L519 520L524 524L539 527L547 537L554 541L555 545L565 544L576 547L588 555L596 557L596 562L604 557L605 550L612 548L600 540L593 539L585 531L574 527L570 522L569 515L554 506L549 500L537 497L531 489L516 478L514 470L506 458L491 447L481 443L477 438L472 438L460 427L459 422L449 415L440 403L415 386L394 362L384 354L357 339Z",
"merged": 0
},
{
"n": 4,
"label": "Missing tab at roof edge",
"status": "suspected",
"note": "Dark strip at the edge. Could be a lost tab or an exposed starter strip.",
"model": "Roof opening",
"score": 0.22,
"box": [
89,
537,
174,
701
],
"path": "M132 541L102 563L98 582L104 610L104 618L98 624L98 632L121 693L126 698L134 697L160 680L168 671L168 661L162 646L158 621L145 585L146 579Z",
"merged": 0
}
],
"rejected": [],
"raw": 5,
"merged": 1,
"marks": [],
"seconds": 2.23,
"credit": {
"title": "Damaged shingles",
"author": "Sandul1234",
"license": "CC BY-SA 4.0",
"licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
"source": "https://commons.wikimedia.org/wiki/File:Damaged_shingles.jpg"
}
},
{
"id": "shingle-age",
"file": "../img/building-damage/shingle-age.webp",
"thumb": "../img/building-damage/shingle-age-s.webp",
"w": 1280,
"h": 960,
"name": "Asphalt shingles, end of life",
"group": "Roofing",
"quality": "Good",
"cause": "Age and weathering, according to the photographer",
"missed": "The main problem: widespread granule loss, curling and torn tabs over most of the photo.",
"ask": [
"Wider view of the whole slope",
"Attic side for signs of leaking"
],
"findings": [
{
"n": 1,
"label": "Hole in shingle",
"status": "observed",
"note": "Small opening through the worn surface.",
"model": "Roof opening",
"score": 0.295,
"box": [
816,
281,
844,
305
],
"path": "M838 283L827 282L819 289L819 291L821 294L821 301L827 302L838 298L837 291L840 287Z",
"merged": 0
},
{
"n": 2,
"label": "Exposed nail head",
"status": "observed",
"note": "Raised nail under the edge of a worn tab.",
"model": "Roof opening",
"score": 0.24,
"box": [
287,
477,
316,
499
],
"path": "M290 493L293 495L304 496L313 489L313 487L310 483L296 481L291 487Z",
"merged": 0
},
{
"n": 3,
"label": "Hole in shingle",
"status": "observed",
"note": "Small opening, lower layer visible.",
"model": "Roof opening",
"score": 0.222,
"box": [
990,
354,
1013,
377
],
"path": "M1010 357L1008 355L999 357L993 363L993 367L995 370L1002 373L1006 372L1008 370Z",
"merged": 0
}
],
"rejected": [
{
"box": [
176,
11,
241,
39
],
"model": "Roof opening",
"score": 0.312,
"why": "Bright object out of focus, not roof damage"
}
],
"raw": 4,
"merged": 0,
"marks": [],
"seconds": 2.4,
"credit": {
"title": "Failure of asphalt shingles allowing roof leakage",
"author": "Dale Mahalko, Gilman, WI, USA",
"license": "CC BY-SA 3.0",
"licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
"source": "https://commons.wikimedia.org/wiki/File:Failure_of_asphalt_shingles_allowing_roof_leakage.JPG"
}
},
{
"id": "roof-branch",
"file": "../img/building-damage/roof-branch.webp",
"thumb": "../img/building-damage/roof-branch-s.webp",
"w": 1181,
"h": 886,
"name": "Asphalt shingles, branch impact",
"group": "Roofing",
"quality": "Limited",
"cause": "Branch fell and went through the shingles and sheathing, according to the photographer",
"missed": "",
"ask": [
"The opening after the branch is removed",
"Attic side of the same spot",
"A sharper photo in better light"
],
"findings": [
{
"n": 1,
"label": "Branch through roof",
"status": "observed",
"note": "The branch is standing in the roof surface.",
"model": "Fallen branch",
"score": 0.389,
"box": [
446,
313,
789,
533
],
"path": "M482 418L478 419L467 433L465 461L453 466L445 475L445 482L463 470L480 470L476 459L477 451L486 441L486 425ZM786 354L774 343L773 334L765 325L749 318L713 339L697 343L640 376L624 382L609 382L594 388L588 396L589 404L581 420L574 424L566 421L550 427L537 437L532 444L518 452L513 459L505 463L485 466L482 470L485 480L475 506L489 522L498 518L512 520L564 518L574 514L585 502L606 493L624 478L646 472L658 460L680 448L692 435L745 403L780 368Z",
"merged": 0
}
],
"rejected": [
{
"box": [
584,
1,
1179,
500
],
"model": "Fallen branch",
"score": 0.323,
"why": "Tree in the background"
},
{
"box": [
337,
647,
367,
673
],
"model": "Roof opening",
"score": 0.245,
"why": "Small dark speck, no visible damage"
},
{
"box": [
100,
664,
119,
683
],
"model": "Roof opening",
"score": 0.229,
"why": "Small dark speck, no visible damage"
},
{
"box": [
634,
829,
655,
854
],
"model": "Roof opening",
"score": 0.221,
"why": "Small dark speck, no visible damage"
}
],
"raw": 5,
"merged": 0,
"marks": [],
"seconds": 2.25,
"credit": {
"title": "Branch in a roof",
"author": "Sandul1234",
"license": "CC BY-SA 4.0",
"licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
"source": "https://commons.wikimedia.org/wiki/File:Branch_in_a_roof.jpg"
}
},
{
"id": "hail-pozega",
"file": "../img/building-damage/hail-pozega.webp",
"thumb": "../img/building-damage/hail-pozega-s.webp",
"w": 1280,
"h": 910,
"name": "Rendered facade after hail",
"group": "Hail",
"quality": "Good",
"cause": "Hailstorm of 25 June 2021, according to the photographer",
"missed": "Broken slats on most of the other shutters.",
"ask": [
"Straight-on view of each elevation",
"Close-up with a coin or scale",
"Shutters one by one"
],
"findings": [
{
"n": 1,
"label": "Surface loss across the facade",
"status": "observed",
"note": "325 separate marks counted automatically on the visible wall, windows left out. The smallest marks are not counted.",
"model": "Wall surface loss",
"score": 0.46,
"box": [
551,
2,
1277,
649
],
"path": "",
"merged": 1
},
{
"n": 2,
"label": "Damaged roller shutter",
"status": "suspected",
"note": "Gap in the shutter. Could be hail damage or a shutter left part open.",
"model": "Wall surface loss",
"score": 0.228,
"box": [
648,
347,
701,
371
],
"path": "M648 351L649 356L667 362L674 362L692 367L697 367L700 364L695 360L658 351Z",
"merged": 0
}
],
"rejected": [
{
"box": [
153,
658,
409,
882
],
"model": "Possible impact mark",
"score": 0.377,
"why": "Parked car, not part of the building"
},
{
"box": [
323,
700,
544,
906
],
"model": "Possible impact mark",
"score": 0.301,
"why": "Parked car, not part of the building"
}
],
"raw": 5,
"merged": 1,
"marks": [
[
615.6,
0.0,
4.4,
2.6
],
[
832.4,
0.0,
7.0,
6.1
],
[
845.5,
0.9,
6.1,
5.2
],
[
1097.1,
0.0,
4.4,
6.1
],
[
579.0,
2.6,
2.6,
3.5
],
[
799.3,
4.4,
8.7,
3.5
],
[
822.0,
3.5,
3.5,
5.2
],
[
855.1,
4.4,
4.4,
10.4
],
[
833.3,
7.8,
6.1,
6.1
],
[
813.3,
8.7,
3.5,
4.4
],
[
864.7,
8.7,
2.6,
2.6
],
[
1105.0,
8.7,
3.5,
4.4
],
[
609.5,
13.1,
3.5,
7.0
],
[
1139.8,
12.2,
4.4,
6.1
],
[
806.3,
13.9,
7.8,
6.1
],
[
876.8,
13.9,
2.6,
4.4
],
[
1145.9,
18.3,
6.1,
6.1
],
[
576.4,
20.0,
4.4,
8.7
],
[
1153.7,
20.9,
3.5,
2.6
],
[
594.7,
23.5,
6.1,
2.6
],
[
842.0,
22.6,
4.4,
7.0
],
[
871.6,
22.6,
2.6,
7.0
],
[
1132.0,
23.5,
4.4,
4.4
],
[
816.8,
24.4,
7.0,
6.1
],
[
826.3,
24.4,
3.5,
2.6
],
[
1168.5,
25.3,
3.5,
3.5
],
[
597.3,
28.7,
2.6,
3.5
],
[
1143.3,
28.7,
4.4,
4.4
],
[
850.7,
30.5,
5.2,
4.4
],
[
644.4,
33.1,
2.6,
3.5
],
[
607.8,
34.8,
2.6,
3.5
],
[
804.6,
34.8,
4.4,
5.2
],
[
834.2,
35.7,
5.2,
5.2
],
[
725.3,
37.4,
6.1,
5.2
],
[
698.3,
38.3,
2.6,
2.6
],
[
1136.3,
38.3,
6.1,
3.5
],
[
759.3,
41.8,
5.2,
6.1
],
[
615.6,
44.4,
3.5,
6.1
],
[
817.6,
43.5,
6.1,
4.4
],
[
575.6,
46.1,
5.2,
5.2
],
[
607.8,
46.1,
4.4,
3.5
],
[
649.6,
45.3,
6.1,
8.7
],
[
671.3,
45.3,
3.5,
4.4
],
[
599.9,
47.9,
3.5,
4.4
],
[
709.7,
47.9,
5.2,
6.1
],
[
1100.6,
47.9,
3.5,
3.5
],
[
1153.7,
47.9,
4.4,
5.2
],
[
1120.7,
49.6,
3.5,
2.6
],
[
1192.1,
49.6,
3.5,
3.5
],
[
1169.4,
50.5,
4.4,
3.5
],
[
696.6,
54.9,
2.6,
4.4
],
[
817.6,
54.0,
5.2,
4.4
],
[
839.4,
54.9,
4.4,
6.1
],
[
1108.5,
54.9,
3.5,
2.6
],
[
737.5,
56.6,
3.5,
5.2
],
[
766.3,
56.6,
5.2,
7.0
],
[
595.6,
58.3,
2.6,
2.6
],
[
745.4,
58.3,
3.5,
2.6
],
[
807.2,
57.5,
4.4,
3.5
],
[
941.3,
58.3,
4.4,
3.5
],
[
665.3,
60.1,
3.5,
5.2
],
[
711.4,
59.2,
2.6,
3.5
],
[
910.8,
61.8,
5.2,
6.1
],
[
602.6,
62.7,
3.5,
2.6
],
[
776.7,
63.6,
4.4,
6.1
],
[
963.0,
63.6,
4.4,
5.2
],
[
1004.0,
62.7,
4.4,
3.5
],
[
1022.3,
63.6,
6.1,
5.2
],
[
1088.4,
63.6,
3.5,
3.5
],
[
576.4,
65.3,
5.2,
3.5
],
[
877.7,
64.4,
9.6,
9.6
],
[
967.4,
65.3,
7.0,
5.2
],
[
691.4,
66.2,
4.4,
11.3
],
[
766.3,
67.0,
4.4,
4.4
],
[
829.0,
66.2,
6.1,
9.6
],
[
648.7,
67.9,
7.8,
6.1
],
[
982.2,
68.8,
3.5,
3.5
],
[
1141.6,
68.8,
4.4,
3.5
],
[
896.9,
72.3,
2.6,
5.2
],
[
1037.1,
71.4,
7.0,
12.2
],
[
1095.4,
72.3,
5.2,
3.5
],
[
1119.8,
71.4,
7.0,
4.4
],
[
579.0,
75.8,
2.6,
3.5
],
[
969.1,
75.8,
9.6,
10.4
],
[
627.8,
76.6,
1.7,
4.4
],
[
633.0,
77.5,
2.6,
3.5
],
[
697.5,
77.5,
3.5,
5.2
],
[
715.8,
76.6,
4.4,
6.1
],
[
803.7,
77.5,
2.6,
4.4
],
[
902.1,
76.6,
5.2,
3.5
],
[
988.3,
76.6,
2.6,
3.5
],
[
1180.7,
76.6,
4.4,
3.5
],
[
586.0,
79.2,
1.7,
3.5
],
[
674.0,
78.4,
2.6,
4.4
],
[
683.5,
78.4,
4.4,
6.1
],
[
1001.4,
78.4,
13.9,
8.7
],
[
1016.2,
79.2,
7.0,
9.6
],
[
1085.0,
79.2,
5.2,
5.2
],
[
592.1,
81.0,
7.8,
7.8
],
[
778.4,
81.0,
6.1,
5.2
],
[
571.2,
82.7,
3.5,
5.2
],
[
633.0,
84.5,
5.2,
4.4
],
[
1024.0,
84.5,
8.7,
11.3
],
[
1137.2,
83.6,
2.6,
2.6
],
[
1171.2,
84.5,
10.4,
6.1
],
[
793.3,
85.3,
2.6,
3.5
],
[
932.6,
86.2,
2.6,
3.5
],
[
760.2,
87.9,
4.4,
2.6
],
[
1050.1,
87.1,
5.2,
4.4
],
[
1213.8,
87.9,
6.1,
3.5
],
[
674.8,
89.7,
3.5,
4.4
],
[
751.5,
89.7,
7.0,
7.0
],
[
1008.3,
88.8,
14.8,
11.3
],
[
645.2,
91.4,
3.5,
5.2
],
[
806.3,
91.4,
6.1,
7.0
],
[
882.1,
90.6,
3.5,
5.2
],
[
942.1,
90.6,
9.6,
7.8
],
[
1071.0,
91.4,
8.7,
8.7
],
[
1240.8,
91.4,
4.4,
1.7
],
[
621.7,
93.2,
4.4,
5.2
],
[
1042.3,
93.2,
2.6,
4.4
],
[
578.2,
94.0,
7.0,
8.7
],
[
630.4,
94.0,
6.1,
4.4
],
[
704.4,
94.9,
6.1,
8.7
],
[
929.1,
96.7,
5.2,
7.0
],
[
1057.1,
95.8,
5.2,
7.8
],
[
1159.0,
95.8,
8.7,
4.4
],
[
1264.3,
95.8,
5.2,
4.4
],
[
584.3,
98.4,
10.4,
7.0
],
[
721.9,
98.4,
4.4,
4.4
],
[
727.1,
98.4,
2.6,
4.4
],
[
767.1,
97.5,
7.0,
6.1
],
[
977.9,
97.5,
2.6,
3.5
],
[
1239.9,
98.4,
5.2,
9.6
],
[
599.1,
99.3,
2.6,
4.4
],
[
688.8,
99.3,
4.4,
6.1
],
[
1004.8,
100.1,
7.8,
6.1
],
[
1064.9,
99.3,
6.1,
4.4
],
[
1278.3,
100.1,
1.7,
7.8
],
[
674.0,
101.9,
7.0,
6.1
],
[
980.5,
101.0,
3.5,
4.4
],
[
611.3,
102.7,
3.5,
3.5
],
[
954.3,
103.6,
3.5,
3.5
],
[
1085.8,
103.6,
6.1,
7.8
],
[
704.4,
104.5,
2.6,
3.5
],
[
900.4,
105.4,
11.3,
11.3
],
[
932.6,
105.4,
4.4,
4.4
],
[
1024.0,
104.5,
2.6,
2.6
],
[
1037.9,
105.4,
5.2,
4.4
],
[
1147.6,
105.4,
5.2,
5.2
],
[
1164.2,
104.5,
7.8,
11.3
],
[
1189.4,
104.5,
4.4,
3.5
],
[
1201.6,
104.5,
12.2,
7.0
],
[
692.2,
106.2,
7.8,
8.7
],
[
1154.6,
107.1,
3.5,
4.4
],
[
996.1,
108.8,
4.4,
7.0
],
[
1051.0,
108.0,
6.1,
6.1
],
[
1176.4,
108.8,
6.1,
8.7
],
[
1260.0,
108.0,
2.6,
2.6
],
[
1063.2,
110.6,
3.5,
6.1
],
[
1246.9,
109.7,
5.2,
2.6
],
[
682.7,
111.5,
4.4,
3.5
],
[
835.0,
112.3,
2.6,
2.6
],
[
622.6,
113.2,
3.5,
3.5
],
[
658.3,
114.1,
4.4,
3.5
],
[
783.7,
114.1,
5.2,
5.2
],
[
936.9,
113.2,
31.3,
17.4
],
[
1091.9,
113.2,
4.4,
6.1
],
[
1185.1,
113.2,
4.4,
3.5
],
[
1225.1,
113.2,
4.4,
6.1
],
[
582.5,
115.8,
4.4,
4.4
],
[
694.9,
114.9,
4.4,
7.8
],
[
924.7,
114.9,
8.7,
16.5
],
[
1267.8,
115.8,
12.2,
13.9
],
[
616.5,
116.7,
4.4,
4.4
],
[
713.1,
116.7,
2.6,
2.6
],
[
1240.8,
117.6,
4.4,
4.4
],
[
738.4,
118.4,
4.4,
5.2
],
[
882.1,
119.3,
3.5,
3.5
],
[
714.9,
121.9,
3.5,
6.1
],
[
986.6,
121.9,
2.6,
2.6
],
[
1118.0,
121.9,
5.2,
2.6
],
[
1258.2,
123.6,
3.5,
4.4
],
[
759.3,
126.3,
7.0,
7.8
],
[
809.8,
126.3,
3.5,
4.4
],
[
1184.2,
126.3,
2.6,
2.6
],
[
1110.2,
128.0,
3.5,
4.4
],
[
1074.5,
129.7,
2.6,
2.6
],
[
1195.5,
129.7,
6.1,
5.2
],
[
1220.8,
129.7,
7.8,
7.8
],
[
920.4,
130.6,
3.5,
5.2
],
[
1037.1,
130.6,
12.2,
7.8
],
[
861.2,
133.2,
2.6,
3.5
],
[
997.0,
133.2,
3.5,
2.6
],
[
1264.3,
132.4,
4.4,
3.5
],
[
1273.0,
133.2,
4.4,
3.5
],
[
971.8,
134.1,
6.1,
3.5
],
[
1248.7,
134.1,
7.0,
3.5
],
[
872.5,
136.7,
3.5,
3.5
],
[
952.6,
135.8,
7.0,
8.7
],
[
1206.0,
135.8,
3.5,
2.6
],
[
822.9,
137.6,
3.5,
3.5
],
[
959.6,
138.4,
13.9,
8.7
],
[
581.7,
139.3,
8.7,
8.7
],
[
888.2,
139.3,
3.5,
3.5
],
[
1218.2,
140.2,
2.6,
2.6
],
[
617.4,
143.7,
2.6,
3.5
],
[
1038.8,
142.8,
4.4,
4.4
],
[
1177.3,
142.8,
2.6,
4.4
],
[
599.9,
144.5,
3.5,
3.5
],
[
814.1,
145.4,
6.1,
7.0
],
[
1185.1,
145.4,
6.1,
6.1
],
[
1127.6,
146.3,
3.5,
3.5
],
[
909.1,
148.9,
5.2,
5.2
],
[
968.3,
148.9,
3.5,
3.5
],
[
825.5,
149.8,
3.5,
2.6
],
[
586.9,
151.5,
3.5,
4.4
],
[
595.6,
152.4,
3.5,
3.5
],
[
835.9,
152.4,
5.2,
5.2
],
[
953.5,
151.5,
5.2,
4.4
],
[
1028.4,
152.4,
3.5,
5.2
],
[
562.5,
153.3,
2.6,
2.6
],
[
1004.8,
154.1,
7.8,
6.1
],
[
1243.4,
155.9,
12.2,
9.6
],
[
998.7,
157.6,
4.4,
3.5
],
[
586.0,
158.5,
2.6,
2.6
],
[
1111.9,
158.5,
3.5,
3.5
],
[
808.1,
162.0,
2.6,
2.6
],
[
1165.9,
164.6,
5.2,
5.2
],
[
1226.0,
166.3,
5.2,
4.4
],
[
1159.8,
168.1,
5.2,
4.4
],
[
1266.1,
168.9,
2.6,
3.5
],
[
620.0,
174.1,
3.5,
4.4
],
[
1193.8,
174.1,
3.5,
3.5
],
[
1219.9,
174.1,
4.4,
3.5
],
[
1252.1,
175.9,
3.5,
3.5
],
[
775.8,
177.6,
12.2,
11.3
],
[
1181.6,
177.6,
4.4,
2.6
],
[
579.0,
179.4,
3.5,
2.6
],
[
590.4,
182.0,
2.6,
2.6
],
[
1213.8,
181.1,
7.0,
3.5
],
[
827.2,
184.6,
6.1,
4.4
],
[
1252.1,
190.7,
6.1,
4.4
],
[
561.6,
198.5,
2.6,
4.4
],
[
831.6,
202.9,
3.5,
5.2
],
[
1050.1,
206.4,
4.4,
5.2
],
[
792.4,
211.6,
4.4,
5.2
],
[
814.1,
210.7,
3.5,
3.5
],
[
855.1,
212.5,
3.5,
2.6
],
[
1107.6,
216.8,
3.5,
2.6
],
[
848.1,
218.6,
3.5,
4.4
],
[
858.6,
218.6,
3.5,
2.6
],
[
1085.8,
223.8,
5.2,
4.4
],
[
786.3,
229.0,
5.2,
5.2
],
[
1132.0,
229.9,
2.6,
4.4
],
[
849.0,
237.7,
4.4,
3.5
],
[
568.6,
239.5,
3.5,
7.0
],
[
1040.5,
239.5,
7.0,
5.2
],
[
1051.0,
240.3,
3.5,
2.6
],
[
617.4,
242.9,
2.6,
3.5
],
[
808.9,
243.8,
4.4,
3.5
],
[
1109.3,
247.3,
4.4,
2.6
],
[
1062.3,
249.9,
3.5,
2.6
],
[
1132.0,
249.9,
6.1,
6.1
],
[
639.1,
253.4,
4.4,
6.1
],
[
1135.5,
256.9,
5.2,
3.5
],
[
1046.6,
258.6,
3.5,
2.6
],
[
807.2,
260.4,
4.4,
4.4
],
[
1109.3,
259.5,
3.5,
3.5
],
[
751.5,
262.1,
3.5,
3.5
],
[
1098.9,
261.2,
4.4,
3.5
],
[
1074.5,
273.4,
3.5,
4.4
],
[
1127.6,
275.2,
4.4,
3.5
],
[
802.0,
283.0,
3.5,
2.6
],
[
617.4,
284.7,
1.7,
3.5
],
[
627.8,
285.6,
3.5,
5.2
],
[
930.0,
291.7,
2.6,
3.5
],
[
909.1,
294.3,
3.5,
2.6
],
[
1044.9,
297.8,
4.4,
4.4
],
[
865.5,
301.3,
3.5,
2.6
],
[
956.1,
304.8,
3.5,
2.6
],
[
896.9,
309.1,
2.6,
2.6
],
[
1096.3,
308.2,
7.8,
6.1
],
[
874.2,
312.6,
4.4,
3.5
],
[
681.8,
314.3,
2.6,
2.6
],
[
854.2,
314.3,
4.4,
3.5
],
[
913.4,
317.8,
3.5,
2.6
],
[
1008.3,
317.0,
5.2,
5.2
],
[
614.7,
321.3,
2.6,
3.5
],
[
881.2,
321.3,
6.1,
3.5
],
[
874.2,
322.2,
4.4,
3.5
],
[
1037.1,
323.9,
2.6,
4.4
],
[
800.2,
330.9,
5.2,
2.6
],
[
1147.6,
332.6,
4.4,
3.5
],
[
864.7,
343.1,
3.5,
3.5
],
[
823.7,
352.7,
3.5,
2.6
],
[
911.7,
354.4,
5.2,
3.5
],
[
1128.5,
354.4,
4.4,
3.5
],
[
947.4,
356.1,
3.5,
2.6
],
[
902.1,
357.0,
3.5,
3.5
],
[
919.5,
358.7,
4.4,
3.5
],
[
822.0,
364.0,
3.5,
2.6
],
[
976.1,
365.7,
5.2,
3.5
],
[
1152.9,
367.5,
3.5,
3.5
],
[
802.8,
377.9,
3.5,
2.6
],
[
1049.3,
383.1,
4.4,
3.5
],
[
1202.5,
384.0,
4.4,
3.5
],
[
1129.4,
386.6,
2.6,
2.6
],
[
1120.7,
389.2,
3.5,
3.5
],
[
1032.7,
391.0,
3.5,
2.6
],
[
1127.6,
390.1,
3.5,
3.5
],
[
1208.6,
391.0,
4.4,
4.4
],
[
1129.4,
394.4,
6.1,
6.1
],
[
1261.7,
395.3,
4.4,
3.5
],
[
1226.9,
406.6,
3.5,
2.6
],
[
1054.5,
408.4,
6.1,
6.1
],
[
1154.6,
411.9,
3.5,
1.7
],
[
1051.0,
424.1,
3.5,
2.6
],
[
1269.6,
424.9,
7.8,
8.7
],
[
1047.5,
432.8,
3.5,
2.6
],
[
737.5,
445.8,
4.4,
4.4
],
[
723.6,
455.4,
3.5,
2.6
],
[
620.0,
469.3,
1.7,
3.5
],
[
1054.5,
474.6,
4.4,
3.5
],
[
1005.7,
510.3,
3.5,
2.6
]
],
"seconds": 1.32,
"credit": {
"title": "PosljediceTuce Pozega20210625",
"author": "Nikola",
"license": "CC BY-SA 4.0",
"licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
"source": "https://commons.wikimedia.org/wiki/File:PosljediceTuce_Pozega20210625.jpg"
}
},
{
"id": "hail-ok-71",
"file": "../img/building-damage/hail-ok-71.webp",
"thumb": "../img/building-damage/hail-ok-71-s.webp",
"w": 1280,
"h": 832,
"name": "Metal roof after hail",
"group": "Hail",
"quality": "Not enough",
"cause": "FEMA recorded hail damage on this roof",
"missed": "",
"ask": [
"Close-ups of each suspected dent with a scale",
"Low-angle light across the panels",
"Chalk circles around the dents",
"Vents, gutters and other soft metal"
],
"findings": [],
"rejected": [
{
"box": [
3,
370,
1277,
828
],
"model": "Wall surface loss",
"score": 0.61,
"why": "Box covers the whole roof"
},
{
"box": [
207,
85,
314,
392
],
"model": "Possible impact mark",
"score": 0.423,
"why": "The inspector, not damage"
},
{
"box": [
541,
762,
558,
778
],
"model": "Wall surface loss",
"score": 0.239,
"why": "Roof fastener"
},
{
"box": [
391,
764,
409,
782
],
"model": "Wall surface loss",
"score": 0.237,
"why": "Roof fastener"
},
{
"box": [
689,
755,
704,
770
],
"model": "Wall surface loss",
"score": 0.228,
"why": "Roof fastener"
}
],
"raw": 5,
"merged": 0,
"marks": [],
"seconds": 1.45,
"credit": {
"title": "FEMA - 44371 - FEMA PA inspection of a hail damaged roof in OK",
"author": "Win Henderson",
"license": "Public domain",
"licenseUrl": null,
"source": "https://commons.wikimedia.org/wiki/File:FEMA_-_44371_-_FEMA_PA_inspection_of_a_hail_damaged_roof_in_OK.jpg"
}
},
{
"id": "water-ceiling-panel",
"file": "../img/building-damage/water-ceiling-panel.webp",
"thumb": "../img/building-damage/water-ceiling-panel-s.webp",
"w": 1280,
"h": 960,
"name": "Ceiling panel under a pipe",
"group": "Water",
"quality": "Good",
"cause": "Leaking pipe, according to the photographer",
"missed": "",
"ask": [
"Moisture reading of the panel",
"The pipe above the panel"
],
"findings": [
{
"n": 1,
"label": "Water stain with surface break-up",
"status": "observed",
"note": "Covers most of one panel. The surface is cracked and swollen.",
"model": "Water stain",
"score": 0.72,
"box": [
381,
139,
844,
527
],
"path": "M837 208L830 206L819 206L806 197L796 193L783 184L768 184L763 186L751 187L731 183L725 177L721 169L703 151L691 149L683 146L675 146L661 149L639 161L626 163L615 172L590 174L579 178L573 188L571 195L562 206L557 209L547 211L527 227L525 231L523 238L518 246L501 263L495 277L495 287L493 294L482 301L472 310L463 327L451 335L445 346L445 361L441 365L437 375L436 393L433 400L433 417L437 421L448 440L459 450L469 471L455 477L434 493L423 495L418 499L388 511L385 515L385 519L389 523L403 526L436 523L463 517L503 514L523 510L553 508L567 504L588 502L637 493L653 493L707 486L719 483L769 478L795 471L802 467L821 463L828 455L831 426L832 383L834 367L833 351L835 329L836 287L837 285L839 215L836 211Z",
"merged": 0
}
],
"rejected": [
{
"box": [
3,
1,
1035,
584
],
"model": "Missing ceiling tile",
"score": 0.506,
"why": "Panels are in place, none is missing"
},
{
"box": [
1,
173,
333,
586
],
"model": "Missing ceiling tile",
"score": 0.241,
"why": "Intact panel"
}
],
"raw": 3,
"merged": 0,
"marks": [],
"seconds": 2.33,
"credit": {
"title": "Ceiling water damage",
"author": "Atomicdragon136",
"license": "CC BY 3.0",
"licenseUrl": "https://creativecommons.org/licenses/by/3.0",
"source": "https://commons.wikimedia.org/wiki/File:Ceiling_water_damage.jpg"
}
},
{
"id": "water-church",
"file": "../img/building-damage/water-church.webp",
"thumb": "../img/building-damage/water-church-s.webp",
"w": 1280,
"h": 960,
"name": "Suspended church ceiling",
"group": "Water",
"quality": "Good",
"cause": "Water damage, according to the preservation group that took the photo",
"missed": "The open bay, the hanging panel and the large stained area on the left were not marked as separate items.",
"ask": [
"Above the ceiling through the open bay",
"Roof over this corner",
"Moisture readings"
],
"findings": [
{
"n": 1,
"label": "Water stain",
"status": "observed",
"note": "",
"model": "Water stain",
"score": 0.553,
"box": [
849,
112,
1001,
217
],
"path": "M982 119L979 118L964 119L921 131L913 137L907 138L897 149L887 156L875 159L868 173L862 171L859 173L852 174L851 177L852 185L856 190L861 193L868 193L871 196L871 207L874 210L881 213L888 212L894 215L898 215L908 210L929 211L942 209L967 210L978 207L987 202L992 202L993 201L993 193L985 145Z",
"merged": 0
},
{
"n": 2,
"label": "Water stain",
"status": "observed",
"note": "",
"model": "Water stain",
"score": 0.464,
"box": [
638,
172,
785,
287
],
"path": "M779 263L775 253L765 241L749 205L743 197L733 177L725 179L717 185L710 185L697 189L686 189L677 194L667 196L654 207L645 211L645 216L651 223L663 223L671 226L677 232L679 238L683 240L683 243L674 252L667 255L657 257L655 261L651 262L651 264L653 267L661 273L667 274L678 279L683 279L692 283L734 283L747 278L753 277L761 272L777 271L779 269Z",
"merged": 0
},
{
"n": 3,
"label": "Water stain",
"status": "observed",
"note": "Heaviest area, next to the open bay.",
"model": "Water stain",
"score": 0.445,
"box": [
341,
206,
679,
365
],
"path": "M618 302L623 309L621 313L628 314L630 316L629 320L633 324L633 327L650 331L657 328L663 323L663 317L646 305L630 301ZM679 241L676 232L671 227L662 223L657 225L651 224L647 221L637 224L617 221L608 226L566 227L561 229L550 227L541 227L541 231L548 234L549 237L557 247L565 248L566 249L565 253L572 253L579 257L583 262L593 260L606 262L613 261L617 264L622 264L622 261L618 257L621 254L627 253L638 253L642 255L645 254L665 254L669 252L662 251L659 249L659 248L672 248L678 245ZM609 324L607 317L602 313L597 314L595 309L581 307L579 305L582 300L586 300L589 298L587 294L578 284L575 283L561 262L537 238L530 227L517 217L507 216L499 219L442 228L397 239L372 241L353 246L349 251L355 264L361 271L363 275L377 294L381 297L381 301L393 313L411 321L424 325L437 333L451 339L454 343L472 347L477 349L481 353L493 358L529 361L535 359L543 359L553 353L563 353L568 351L573 346L597 343Z",
"merged": 0
},
{
"n": 4,
"label": "Water stain",
"status": "observed",
"note": "",
"model": "Water stain",
"score": 0.426,
"box": [
441,
399,
565,
469
],
"path": "M444 411L444 421L451 427L457 429L462 434L473 440L491 445L518 449L531 459L541 464L557 463L563 465L565 463L562 461L552 459L539 448L532 446L521 440L523 435L531 433L533 429L531 418L525 413L513 407L514 403L502 406L499 405L471 405L465 407L452 408Z",
"merged": 0
},
{
"n": 5,
"label": "Water stain",
"status": "observed",
"note": "",
"model": "Water stain",
"score": 0.386,
"box": [
163,
36,
229,
75
],
"path": "M165 51L165 55L168 59L178 61L188 66L198 67L206 71L217 69L227 58L218 47L211 43L193 40L187 42L173 41Z",
"merged": 0
},
{
"n": 6,
"label": "Water stain",
"status": "observed",
"note": "",
"model": "Water stain",
"score": 0.354,
"box": [
294,
174,
374,
221
],
"path": "M295 185L295 189L303 201L313 209L333 216L345 219L357 218L368 213L372 209L372 201L368 195L359 188L338 179L323 177L311 177L302 179Z",
"merged": 0
},
{
"n": 7,
"label": "Water stain",
"status": "observed",
"note": "",
"model": "Water stain",
"score": 0.35,
"box": [
423,
141,
510,
184
],
"path": "M428 159L426 164L427 173L432 177L446 181L457 181L467 173L470 167L470 165L465 159L453 154L433 156ZM471 144L471 148L477 153L483 163L489 167L497 178L503 178L509 171L508 164L496 151L477 143Z",
"merged": 0
},
{
"n": 8,
"label": "Water stain",
"status": "observed",
"note": "",
"model": "Water stain",
"score": 0.342,
"box": [
624,
387,
661,
407
],
"path": "M625 396L627 400L635 403L648 404L656 401L661 395L652 389L634 389L630 390Z",
"merged": 0
},
{
"n": 9,
"label": "Water stain",
"status": "observed",
"note": "",
"model": "Water stain",
"score": 0.335,
"box": [
911,
269,
938,
297
],
"path": "M915 273L913 275L915 279L914 283L919 290L923 293L932 294L934 291L934 279L927 275L919 273Z",
"merged": 0
},
{
"n": 10,
"label": "Water stain",
"status": "observed",
"note": "On a panel that has dropped.",
"model": "Water stain",
"score": 0.327,
"box": [
849,
388,
873,
413
],
"path": "M852 390L851 393L857 412L867 411L871 405L871 400L867 394L862 391Z",
"merged": 0
},
{
"n": 11,
"label": "Water stain",
"status": "observed",
"note": "",
"model": "Water stain",
"score": 0.323,
"box": [
907,
381,
927,
403
],
"path": "M917 383L909 387L912 400L915 401L921 399L925 395L923 389Z",
"merged": 0
}
],
"rejected": [
{
"box": [
2,
1,
1277,
487
],
"model": "Missing ceiling tile",
"score": 0.626,
"why": "Box covers the whole ceiling"
}
],
"raw": 12,
"merged": 0,
"marks": [],
"seconds": 2.56,
"credit": {
"title": "Malone's Church, ceiling damage (42269613195)",
"author": "Preservation Maryland",
"license": "CC BY-SA 2.0",
"licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0",
"source": "https://commons.wikimedia.org/wiki/File:Malone%27s_Church,_ceiling_damage_(42269613195).jpg"
}
},
{
"id": "water-mold-ceiling",
"file": "../img/building-damage/water-mold-ceiling.webp",
"thumb": "../img/building-damage/water-mold-ceiling-s.webp",
"w": 1280,
"h": 960,
"name": "Bedroom ceiling after roof leaks",
"group": "Water",
"quality": "Good",
"cause": "Storm leaks in an empty house after Hurricane Katrina, according to the photographer",
"missed": "Staining across the main ceiling area.",
"ask": [
"Lab sample or tape lift",
"Moisture readings",
"Roof above this room"
],
"findings": [
{
"n": 1,
"label": "Suspected mold growth",
"status": "suspected",
"note": "Dark spotting above the wall line. Needs a lab sample to confirm.",
"model": "Water stain",
"score": 0.295,
"box": [
843,
407,
1153,
547
],
"path": "M1149 410L1147 408L1124 412L1104 418L1097 418L1052 427L1006 439L913 458L898 465L893 471L893 475L888 466L876 467L873 473L865 480L863 485L854 493L846 508L847 531L851 553L853 556L851 560L851 563L858 563L865 561L861 559L859 555L865 552L874 553L877 558L887 558L894 555L923 553L933 550L970 545L996 539L1035 534L1079 524L1102 521L1107 519L1109 516L1115 515L1107 515L1104 508L1107 505L1111 506L1112 508L1113 507L1111 503L1107 503L1105 500L1107 497L1111 497L1113 499L1117 498L1119 501L1122 501L1125 495L1132 489L1129 482L1130 475L1136 459L1148 441L1149 437L1148 433L1152 427Z",
"merged": 0
},
{
"n": 2,
"label": "Suspected mold growth",
"status": "suspected",
"note": "Spotting and staining along the window side.",
"model": "Missing ceiling tile",
"score": 0.229,
"box": [
2,
255,
659,
596
],
"path": "M0 256L0 411L54 427L75 431L83 429L105 439L127 445L147 453L172 462L177 462L189 469L217 475L237 481L242 481L275 493L297 497L307 502L338 509L351 515L378 519L383 523L397 525L411 531L437 537L452 546L469 547L501 555L515 557L523 561L536 563L554 569L571 572L609 585L627 589L632 592L636 587L636 571L634 568L633 537L630 513L631 507L627 499L608 493L595 485L559 473L529 459L505 451L483 440L465 435L462 432L422 419L417 420L408 415L403 415L370 399L339 389L283 365L277 365L265 361L243 349L237 349L217 339L150 313L137 307L109 298L85 287L78 285L50 271L34 269L8 257Z",
"merged": 0
}
],
"rejected": [
{
"box": [
330,
66,
990,
409
],
"model": "Suspected mold",
"score": 0.447,
"why": "Ceiling fan, not mold"
},
{
"box": [
3,
1,
1273,
513
],
"model": "Missing ceiling tile",
"score": 0.37,
"why": "Box covers the whole ceiling"
},
{
"box": [
577,
627,
1103,
957
],
"model": "Suspected mold",
"score": 0.314,
"why": "Wooden cabinet, not mold"
}
],
"raw": 5,
"merged": 0,
"marks": [],
"seconds": 2.44,
"credit": {
"title": "Mold on Ceiling on House on Dublin Street New Orleans after Katrina",
"author": "Infrogmation",
"license": "CC BY 3.0",
"licenseUrl": "https://creativecommons.org/licenses/by/3.0",
"source": "https://commons.wikimedia.org/wiki/File:Mold_on_Ceiling_on_House_on_Dublin_Street_New_Orleans_after_Katrina.jpg"
}
},
{
"id": "crack-seattle",
"file": "../img/building-damage/crack-seattle.webp",
"thumb": "../img/building-damage/crack-seattle-s.webp",
"w": 1280,
"h": 960,
"name": "Interior wall with crack gauge",
"group": "Cracks",
"quality": "Good",
"cause": "Not stated. The building was being monitored with the gauge in the photo",
"missed": "",
"ask": [
"Gauge readings over time",
"Both sides of the wall",
"Structural engineer's review"
],
"findings": [
{
"n": 1,
"label": "Wide crack",
"status": "observed",
"note": "Runs through the full height of the photo and is open.",
"model": "Crack",
"score": 0.378,
"box": [
431,
0,
723,
958
],
"path": "M507 0L500 11L498 19L493 27L478 39L475 53L458 79L447 90L444 101L437 112L433 127L436 132L450 145L455 155L464 163L466 171L466 189L469 193L469 197L477 221L475 246L483 279L493 291L503 297L510 309L517 314L522 327L554 362L554 373L556 379L568 392L571 399L572 426L568 443L570 453L569 459L570 465L569 479L572 487L572 493L582 506L586 519L582 523L580 533L585 541L582 553L587 560L590 567L597 573L603 587L601 597L606 605L609 620L605 631L605 649L601 661L601 677L597 683L597 692L606 711L610 715L612 727L616 731L620 731L622 733L623 738L628 739L630 741L633 751L630 759L631 788L622 797L617 804L619 820L617 824L615 837L617 848L617 861L615 869L607 877L604 891L607 897L607 905L601 912L602 924L591 931L588 935L570 939L561 945L557 950L540 954L542 956L557 955L567 957L577 955L587 957L592 955L603 955L607 956L609 959L622 959L627 954L628 943L634 929L637 927L661 919L667 914L682 911L689 905L692 901L696 863L698 857L703 853L707 845L707 829L705 821L707 815L708 787L713 775L715 765L717 761L720 727L717 719L711 715L705 707L693 695L692 687L685 676L685 654L687 643L686 619L688 613L687 601L689 594L687 567L685 561L671 538L669 529L665 523L662 520L653 519L655 518L663 518L666 515L668 510L668 497L661 484L658 469L654 460L656 447L655 433L653 426L653 410L647 403L643 395L642 356L638 343L637 342L632 347L627 348L619 343L617 324L610 315L603 301L599 298L587 279L577 271L569 266L567 261L567 253L559 226L557 211L559 195L551 175L551 156L544 147L535 130L523 121L518 114L523 96L529 89L531 77L535 71L547 60L563 24L567 17L580 5L582 0Z",
"merged": 0
},
{
"n": 2,
"label": "Fine crack along joint",
"status": "suspected",
"note": "Left side. Could be a joint line under the paint.",
"model": "Crack",
"score": 0.313,
"box": [
2,
80,
443,
117
],
"path": "M438 91L346 85L318 89L289 87L267 89L215 89L199 91L187 90L182 91L179 93L172 96L148 98L127 95L115 97L99 96L93 97L76 97L72 95L67 98L37 96L28 91L22 95L17 95L9 91L5 91L0 93L0 111L9 114L12 112L17 113L21 111L51 112L105 107L132 114L147 111L167 114L182 107L201 107L211 96L218 98L249 95L269 96L277 94L281 96L296 94L302 95L313 95L317 97L327 94L373 95L377 94L409 93L417 95L422 93L433 93Z",
"merged": 1
},
{
"n": 3,
"label": "Fine crack along joint",
"status": "suspected",
"note": "Right side of the same line.",
"model": "Crack",
"score": 0.286,
"box": [
775,
52,
1278,
88
],
"path": "M1279 56L1250 57L1237 61L1192 59L1187 63L1171 63L1167 62L1163 64L1157 60L1148 60L1143 62L1137 61L1133 64L1121 62L1112 65L1097 64L1089 66L1081 64L1077 67L1065 65L1045 66L1037 63L1022 63L1017 61L1011 63L1002 63L993 60L982 60L977 63L962 61L957 66L946 65L937 67L933 65L927 67L922 65L917 67L913 66L909 62L906 61L901 63L897 66L875 63L862 57L851 58L853 59L853 62L851 63L849 59L844 57L816 59L806 61L803 63L791 62L784 57L777 59L771 57L767 62L775 69L778 77L782 80L792 85L797 85L843 82L875 73L898 75L917 79L948 79L968 82L972 78L977 78L983 73L982 69L989 69L991 68L997 69L1006 69L1015 73L1029 75L1094 73L1102 77L1110 77L1123 74L1133 79L1149 74L1163 73L1167 71L1189 71L1193 72L1205 68L1234 69L1255 63L1279 62Z",
"merged": 0
},
{
"n": 4,
"label": "Hairline crack",
"status": "suspected",
"note": "Thin line beside the gauge. Only the box is shown because the outline was poor.",
"model": "Crack",
"score": 0.252,
"box": [
739,
435,
855,
957
],
"path": "",
"merged": 0
}
],
"rejected": [],
"raw": 5,
"merged": 1,
"marks": [],
"seconds": 0.79,
"credit": {
"title": "Seattle - 619 Western - crack in wall",
"author": "Joe Mabel",
"license": "CC BY-SA 3.0",
"licenseUrl": "http://creativecommons.org/licenses/by-sa/3.0/",
"source": "https://commons.wikimedia.org/wiki/File:Seattle_-_619_Western_-_crack_in_wall.jpg"
}
},
{
"id": "crack-willowbank",
"file": "../img/building-damage/crack-willowbank.webp",
"thumb": "../img/building-damage/crack-willowbank-s.webp",
"w": 825,
"h": 1100,
"name": "Stone wall beside a window",
"group": "Cracks",
"quality": "Good",
"cause": "Not stated",
"missed": "",
"ask": [
"Crack width with a gauge",
"Inside face of the same wall",
"Ground level below the window"
],
"findings": [
{
"n": 1,
"label": "Stepped crack through mortar and stone",
"status": "observed",
"note": "Four overlapping boxes were one crack, so it is counted once. The outline covers the upper section only.",
"model": "Crack",
"score": 0.26,
"box": [
296,
4,
490,
1097
],
"path": "M365 94L362 101L376 118L376 122L370 127L370 134L374 144L383 156L382 178L386 189L386 206L379 221L373 226L372 238L376 247L381 252L382 260L378 272L378 285L374 301L373 316L370 328L363 337L365 350L358 393L355 397L354 415L350 424L350 436L352 445L361 451L382 431L384 431L390 427L401 428L406 425L403 384L405 376L411 368L413 368L421 352L420 341L417 333L417 310L412 291L414 277L417 274L427 272L428 269L427 263L424 265L419 260L415 248L415 234L412 225L411 207L416 192L414 180L416 169L413 165L407 164L403 161L399 119L394 110L388 107L373 103Z",
"merged": 3
}
],
"rejected": [],
"raw": 4,
"merged": 3,
"marks": [],
"seconds": 0.7,
"credit": {
"title": "Willowbank crack 1",
"author": "Achim Hering",
"license": "CC BY 3.0",
"licenseUrl": "https://creativecommons.org/licenses/by/3.0",
"source": "https://commons.wikimedia.org/wiki/File:Willowbank_crack_1.jpg"
}
},
{
"id": "fire-highfield",
"file": "../img/building-damage/fire-highfield.webp",
"thumb": "../img/building-damage/fire-highfield-s.webp",
"w": 1280,
"h": 960,
"name": "House with burned roof",
"group": "Fire",
"quality": "Good",
"cause": "House fire, according to the photographer",
"missed": "",
"ask": [
"Rooms below the roof for smoke and water",
"Chimney and party wall",
"Structural engineer's review"
],
"findings": [
{
"n": 1,
"label": "Fire-damaged roof",
"status": "observed",
"note": "Covering lost and rafters charred. The outline also includes roof tiles that look unburned.",
"model": "Fire-damaged roof",
"score": 0.499,
"box": [
150,
125,
1263,
627
],
"path": "M407 437L395 435L393 437L394 441L392 443L386 442L385 445L389 448L383 449L383 456L376 459L375 471L373 473L368 471L370 467L363 463L370 459L367 455L370 451L368 450L362 451L359 447L361 439L363 437L366 438L368 437L364 435L361 429L360 423L361 421L347 422L353 422L355 425L353 428L347 426L342 432L337 427L332 432L329 427L323 425L331 422L336 423L339 422L337 419L338 410L342 395L347 400L347 395L352 391L358 392L348 389L337 391L337 396L330 405L324 407L326 410L321 418L315 421L316 425L312 429L307 429L303 441L296 445L290 456L283 459L283 464L277 465L271 470L271 473L273 473L272 475L267 474L270 476L269 482L274 485L272 487L267 486L259 495L242 497L243 502L248 506L247 515L242 522L240 519L235 518L235 523L231 529L227 531L230 532L232 538L237 539L242 532L247 532L253 527L257 527L259 525L258 519L260 512L268 504L268 501L273 497L282 497L284 501L282 508L289 508L293 510L294 523L296 523L299 523L300 519L302 518L307 519L312 512L327 518L332 518L337 523L349 522L352 518L357 520L362 515L367 515L371 511L366 510L363 507L369 504L368 500L372 497L377 498L383 497L387 500L390 497L382 497L377 493L381 485L387 485L389 481L387 478L391 475L390 471L392 468L397 470L393 475L397 476L397 469L400 467L399 457L401 451L405 454L410 451L403 449L404 446L409 445ZM341 310L337 309L332 316L333 321L327 324L327 330L332 331L335 333L335 337L332 339L327 336L325 338L323 343L315 344L312 347L303 345L302 343L307 364L302 369L297 361L294 363L294 370L293 371L291 370L290 361L285 360L282 363L280 361L279 347L277 344L275 345L275 351L272 353L267 354L263 364L259 359L257 359L254 361L253 366L248 365L250 363L248 359L249 351L249 346L245 343L249 339L247 335L257 327L257 321L252 327L247 321L241 327L237 328L240 331L239 337L232 343L227 343L216 353L207 354L204 357L199 359L197 362L197 365L203 366L204 369L199 375L197 375L197 380L193 388L203 399L202 403L209 407L214 413L211 417L216 421L216 429L213 433L217 435L221 433L219 427L222 421L227 425L231 421L239 418L241 406L239 403L239 397L241 391L243 391L247 394L253 388L249 381L241 383L238 381L238 377L241 373L244 374L247 379L252 377L257 385L259 378L263 374L265 375L267 377L268 377L266 373L270 369L269 367L264 365L273 361L277 365L276 369L280 373L292 373L295 376L295 381L293 383L287 383L287 386L288 387L281 391L281 395L277 399L277 401L280 404L287 404L291 400L292 395L297 398L301 389L301 381L307 380L311 374L313 373L307 365L311 362L315 363L316 366L314 370L318 371L320 361L323 358L321 356L321 346L323 346L325 351L324 354L328 355L329 355L328 350L331 347L332 341L337 340L339 331L342 328ZM533 151L538 155L535 159L535 162L537 163L537 167L539 167L546 175L550 175L550 171L552 169L555 171L554 175L551 177L554 179L557 188L559 180L563 177L560 174L561 171L565 169L571 168L577 169L580 173L584 174L583 178L587 182L581 186L587 189L589 189L592 181L597 185L602 183L617 183L619 187L615 189L615 193L617 194L623 193L619 190L619 187L623 187L625 192L630 192L629 183L632 180L636 182L635 188L636 192L652 195L658 200L659 209L657 211L659 216L652 221L647 221L647 223L657 223L661 227L659 229L660 238L672 240L677 239L685 241L687 244L689 240L698 238L698 225L689 219L692 211L697 213L697 211L691 205L691 197L697 195L698 191L697 188L693 189L691 187L691 182L687 179L684 177L677 178L679 181L679 185L673 187L667 182L668 174L662 175L657 172L652 172L640 167L629 166L621 163L615 167L617 171L613 173L607 171L605 169L600 169L592 172L590 170L591 167L599 159L591 159L582 155L579 158L571 159L566 155L562 155L559 151L553 152L555 155L551 157L550 156L551 151ZM406 145L405 148L407 150L413 151L413 160L408 157L406 158L412 167L417 165L422 165L425 170L423 174L414 172L411 175L412 180L418 185L416 188L418 192L417 197L422 195L427 198L432 198L435 204L431 206L427 202L425 207L419 208L415 217L412 219L411 223L402 227L402 231L417 229L422 224L427 227L431 225L435 227L437 237L436 246L432 249L432 255L427 257L427 258L429 257L433 258L434 268L445 278L445 283L442 287L446 291L447 298L443 303L445 307L451 311L449 317L455 325L456 328L454 332L457 335L457 340L460 337L463 337L464 339L464 342L459 346L462 351L467 351L473 349L478 357L467 367L465 373L461 379L463 384L461 387L459 392L460 395L465 399L461 403L481 404L483 407L482 410L484 407L489 408L492 411L492 418L496 417L498 418L496 428L497 430L501 426L507 429L512 422L517 425L522 414L527 419L537 419L552 421L557 425L552 429L546 429L550 432L548 435L542 433L538 436L539 440L535 444L539 448L532 449L528 452L533 455L533 459L530 460L530 463L537 469L544 471L546 475L549 474L547 470L551 467L558 466L559 471L557 474L559 478L553 481L557 485L554 489L555 493L545 496L540 496L537 494L533 497L536 499L543 499L546 505L551 505L558 513L565 513L567 511L561 507L561 497L562 496L567 498L573 497L577 492L579 500L583 502L585 505L581 507L577 511L573 507L568 511L578 512L581 515L580 517L576 519L580 520L581 523L573 525L574 528L579 529L585 520L589 520L595 529L598 530L599 527L598 524L599 512L602 509L617 511L621 509L683 509L687 513L693 513L697 517L705 518L705 521L699 523L701 523L715 523L711 521L709 519L712 513L717 513L719 517L723 519L719 521L720 523L727 521L739 525L776 525L780 530L777 534L780 539L799 539L807 546L812 545L822 555L832 557L841 564L842 569L883 571L883 573L877 573L874 575L887 582L899 582L912 585L943 585L957 593L967 589L969 584L972 583L973 575L979 566L981 557L987 552L991 551L994 537L1000 531L1000 526L1007 519L1011 511L1021 500L1021 489L1024 485L1033 478L1035 473L1037 471L1043 449L1052 447L1052 445L1055 444L1053 444L1051 441L1057 438L1059 425L1063 421L1063 418L1060 414L1062 410L1061 407L1063 405L1078 410L1067 413L1067 415L1084 419L1087 423L1091 421L1096 421L1098 423L1098 426L1094 430L1097 431L1099 433L1097 434L1092 433L1095 444L1103 451L1102 455L1105 457L1105 461L1109 463L1105 465L1105 467L1113 474L1112 479L1115 481L1117 489L1119 491L1119 495L1117 497L1124 503L1124 506L1122 507L1122 515L1125 517L1126 521L1131 523L1131 527L1137 538L1137 542L1141 539L1144 540L1149 545L1147 549L1153 556L1151 560L1158 560L1155 564L1159 566L1160 568L1154 571L1157 581L1163 577L1164 580L1161 583L1167 591L1167 594L1169 595L1173 591L1174 596L1178 597L1177 599L1172 599L1170 601L1176 613L1175 617L1178 617L1182 614L1187 618L1191 617L1189 612L1192 601L1198 606L1199 611L1198 615L1193 617L1199 620L1195 624L1202 624L1205 621L1207 611L1208 617L1212 625L1217 622L1228 622L1233 624L1242 620L1250 622L1263 621L1267 617L1267 611L1263 609L1271 605L1269 598L1272 595L1272 590L1269 587L1271 583L1266 579L1264 574L1261 574L1257 579L1249 571L1252 570L1269 571L1275 568L1273 557L1269 549L1265 548L1263 544L1260 544L1259 547L1257 549L1253 544L1250 543L1251 541L1257 543L1260 540L1268 540L1275 537L1273 531L1270 527L1274 524L1275 519L1273 516L1267 515L1270 515L1271 512L1275 508L1275 503L1273 497L1274 492L1271 483L1274 477L1269 467L1271 463L1269 459L1265 455L1265 453L1260 451L1265 451L1267 452L1272 449L1273 445L1271 443L1262 439L1257 444L1252 440L1232 437L1232 436L1239 435L1240 433L1239 428L1215 429L1208 434L1204 435L1199 432L1176 433L1169 425L1162 424L1157 419L1151 419L1149 414L1140 410L1138 407L1131 405L1127 402L1127 399L1119 399L1111 392L1100 387L1089 373L1089 361L1083 354L1078 351L1040 353L1027 351L1027 347L1019 350L1013 349L1011 346L1019 343L1017 340L1012 341L1011 336L1007 333L1000 331L998 327L993 326L986 320L979 319L977 316L971 316L964 313L968 310L967 309L962 309L955 302L944 298L942 294L937 293L928 286L921 287L920 283L909 275L901 273L897 267L892 268L887 263L883 263L881 265L879 275L881 287L880 290L881 306L883 309L881 313L881 320L884 324L882 327L881 333L883 339L881 351L883 354L880 358L882 361L887 358L903 360L904 362L899 365L907 371L909 369L910 361L912 359L923 361L922 363L918 365L917 368L920 376L917 383L912 381L903 372L897 372L889 369L883 363L879 365L879 369L877 371L863 367L855 367L847 363L842 363L841 362L842 360L847 361L850 357L841 356L837 359L831 359L828 355L822 355L817 349L813 349L808 344L803 343L797 335L792 335L789 331L787 325L773 321L768 316L769 313L767 309L752 308L743 303L742 299L747 298L738 297L731 293L728 287L730 284L728 279L726 277L719 275L717 271L712 269L707 260L699 256L695 255L687 246L677 247L679 255L677 258L678 262L681 264L677 268L687 271L694 271L698 275L696 279L700 283L694 284L687 279L682 281L679 277L672 277L670 275L670 270L667 263L662 265L660 261L656 260L655 257L651 255L647 251L642 252L641 248L636 246L631 241L627 233L622 233L619 226L613 224L610 219L602 214L599 209L590 207L587 203L585 204L585 208L579 209L578 207L581 205L579 201L581 192L578 189L567 195L567 203L572 198L574 202L574 205L567 209L559 209L559 204L557 203L555 204L553 207L551 207L549 203L546 201L543 208L549 209L553 219L552 221L551 217L547 217L542 222L539 215L542 208L541 206L541 197L545 195L547 198L547 195L545 191L539 188L532 190L527 186L525 186L523 191L521 190L519 181L525 181L527 185L533 177L527 171L519 171L517 170L520 168L520 166L512 167L504 165L502 163L503 167L501 171L507 173L512 172L518 178L513 181L515 185L513 188L507 186L503 188L497 187L493 191L491 191L487 187L482 191L480 186L481 180L483 179L487 183L493 182L497 184L501 178L500 173L496 172L492 177L488 170L489 165L485 162L479 162L474 164L476 177L472 177L468 172L462 170L459 163L452 163L451 161L451 155L454 157L455 160L457 162L461 155L468 152L468 149L459 147L457 143L455 146L451 146L449 137L444 137L437 142L428 144L422 144L417 140Z",
"merged": 1
}
],
"rejected": [
{
"box": [
651,
577,
777,
798
],
"model": "Damaged window",
"score": 0.704,
"why": "Window looks intact"
},
{
"box": [
1,
443,
179,
735
],
"model": "Damaged window",
"score": 0.582,
"why": "Neighbour's window"
},
{
"box": [
1193,
637,
1279,
829
],
"model": "Damaged window",
"score": 0.502,
"why": "Window looks intact"
},
{
"box": [
872,
597,
1152,
815
],
"model": "Damaged window",
"score": 0.487,
"why": "Window looks intact"
},
{
"box": [
1,
147,
221,
470
],
"model": "Fire-damaged roof",
"score": 0.223,
"why": "Neighbour's roof, no visible fire damage"
}
],
"raw": 7,
"merged": 1,
"marks": [],
"seconds": 1.91,
"credit": {
"title": "Fire-damaged house in Highfield Road (geograph 4659111)",
"author": "Chris Reynolds",
"license": "CC BY-SA 2.0",
"licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0",
"source": "https://commons.wikimedia.org/wiki/File:Fire-damaged_house_in_Highfield_Road_(geograph_4659111).jpg"
}
}
],
"totals": {
"raw": 69,
"kept": 36,
"merged": 8,
"rejected": 25,
"observed": 28,
"suspected": 8
},
"fails": [
{
"credit": {
"title": "Mold on Ceiling on House on Dublin Street New Orleans after Katrina",
"author": "Infrogmation",
"license": "CC BY 3.0",
"licenseUrl": "https://creativecommons.org/licenses/by/3.0",
"source": "https://commons.wikimedia.org/wiki/File:Mold_on_Ceiling_on_House_on_Dublin_Street_New_Orleans_after_Katrina.jpg"
},
"file": "../img/building-damage/fail-water-mold-ceiling.webp",
"text": "Ceiling fan marked as mold",
"score": 0.447,
"box": [
73,
41,
487,
257
]
},
{
"credit": {
"title": "Fire-damaged house in Highfield Road (geograph 4659111)",
"author": "Chris Reynolds",
"license": "CC BY-SA 2.0",
"licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0",
"source": "https://commons.wikimedia.org/wiki/File:Fire-damaged_house_in_Highfield_Road_(geograph_4659111).jpg"
},
"file": "../img/building-damage/fail-fire-highfield.webp",
"text": "Intact window marked as damaged",
"score": 0.704,
"box": [
191,
54,
369,
366
]
},
{
"credit": {
"title": "Spalling concrete below A167(M), Sandyford Road - geograph.org.uk - 8090941",
"author": "Chris Morgan",
"license": "CC BY-SA 2.0",
"licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0",
"source": "https://commons.wikimedia.org/wiki/File:Spalling_concrete_below_A167(M),_Sandyford_Road_-_geograph.org.uk_-_8090941.jpg"
},
"file": "../img/building-damage/fail-spall-sandyford.webp",
"text": "Road surface marked as spalling",
"score": 0.366,
"box": [
2,
301,
490,
418
]
},
{
"credit": {
"title": "FEMA - 44371 - FEMA PA inspection of a hail damaged roof in OK",
"author": "Win Henderson",
"license": "Public domain",
"licenseUrl": null,
"source": "https://commons.wikimedia.org/wiki/File:FEMA_-_44371_-_FEMA_PA_inspection_of_a_hail_damaged_roof_in_OK.jpg"
},
"file": "../img/building-damage/fail-hail-ok-71.webp",
"text": "Inspector marked as a dent",
"score": 0.423,
"box": [
210,
54,
318,
366
]
}
],
"seconds": [
0.7,
3.31
],
"tried": 28
};

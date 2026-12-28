/**
 * The political map's colours. Each land has a fixed one of the seven, shared out so that no two
 * neighbours have the same, and few that are close (never Portugal and Spain); a country keeps it when it gets its ledger.
 */
const COLOURS: [colour: string, ids: string][] = [
  ['#c2a56c', '196 226 248 262 288 316 320 417 442 462 540 554 562 584 600 608 612 624 634 643 660 663 703 729 740 756 788 831 834 051 004'],
  ['#9aa45f', '124 140 170 214 242 258 334 372 380 388 492 498 533 580 688 760 832 092 090 008'],
  ['#c0946b', '112 144 178 218 260 300 352 376 392 426 450 480 500 585 642 674 764 780 826 833 840 983 016 052 020 070'],
  ['#a99495', '100 116 132 156 158 203 232 233 234 239 250 266 268 296 308 324 336 340 400 404 410 422 440 454 458 478 499 531 566 598 646 670 705 716 768 784 795 804 818 024 084 050 048'],
  ['#ab8070', '148 152 174 246 332 368 470 520 528 570 583 591 620 626 659 702 728 748 776 854 860 887 060 076 044 031 040 012 072'],
  ['#cfb87e', '180 184 188 192 212 270 276 344 348 356 364 414 418 430 446 466 504 508 512 516 574 654 666 690 706 752 850 858 862 096 068 036 028'],
  ['#869464', '104 108 120 136 191 204 208 222 231 238 275 304 328 360 384 398 408 428 434 438 484 496 524 534 548 558 578 586 604 616 630 652 662 678 682 686 694 704 710 724 732 762 792 796 800 807 876 882 894 064 032 086 056'],
];
const BY_ID = new Map(COLOURS.flatMap(([colour, ids]) => ids.split(' ').map((id) => [id, colour] as const)));

export const colourFor = (id: string) => BY_ID.get(id) ?? COLOURS[0][0];

/** Ice: Antarctica, and Greenland under its ice sheet */
export const ICE = '#ece6d8';
export const GREENLAND_ID = '304';
/** Nations without a ledger yet stay unpainted */
export const UNCHARTED = '#c0b6a2';

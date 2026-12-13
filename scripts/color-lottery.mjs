#!/usr/bin/env node
/**
 * Curated Catalog Color Lottery (Node.js, zero dependencies)
 *
 * Embeds a 214-palette curated JSON catalog across 12 hue sectors (Light & Dark).
 * Supports 4 lottery modes:
 *   1. Full lottery (完全抽選): draws from the full curated catalog.
 *   2. Main-constrained (メインカラー限定抽選): filters to nearest palettes by primary, draws 1, substitutes --main.
 *   3. Sub-constrained (サブカラー限定抽選): filters to nearest palettes by secondary, draws 1, substitutes --sub.
 *   4. Main+Sub-constrained (メイン＋サブカラー限定抽選): filters by combined distance, draws 1, substitutes both.
 *
 * Usage:
 *   node scripts/color-lottery.mjs
 *   node scripts/color-lottery.mjs --main "#d94f30"
 *   node scripts/color-lottery.mjs --sub "oklch(0.55 0.16 240)" --polarity light
 *   node scripts/color-lottery.mjs --main "vermilion" --sub "indigo" --top-k 6
 *   node scripts/color-lottery.mjs --count 4 --json
 */

import crypto from "node:crypto";

const PALETTE_CATALOG = [{"id":"pal-001","polarity":"dark","surface":"#000000","ink":"#dbdac9","primary":"#d55a3a","secondary":"#7e7d14","tertiary":"#2a5c8a"},{"id":"pal-002","polarity":"dark","surface":"#000000","ink":"#dbdac9","primary":"#d55a3a","secondary":"#2a5c8a","tertiary":"#2a5c8a"},{"id":"pal-003","polarity":"dark","surface":"#000000","ink":"#d1d7d3","primary":"#ea432c","secondary":"#ffae43","tertiary":"#9dc35e"},{"id":"pal-004","polarity":"dark","surface":"#191e36","ink":"#f0f1f4","primary":"#f40104","secondary":"#99673a","tertiary":"#f6c0b3"},{"id":"pal-005","polarity":"dark","surface":"#1e1a43","ink":"#f5d4bc","primary":"#bf4a2b","secondary":"#cd902a","tertiary":"#4e4973"},{"id":"pal-006","polarity":"dark","surface":"#161616","ink":"#ebdec4","primary":"#f05e3b","secondary":"#ffdb00","tertiary":"#ffdb00"},{"id":"pal-007","polarity":"dark","surface":"#2d1922","ink":"#fffcc9","primary":"#ed555d","secondary":"#eda126","tertiary":"#41b797"},{"id":"pal-008","polarity":"dark","surface":"#020202","ink":"#fddc3f","primary":"#ff6936","secondary":"#00bb70","tertiary":"#0075ca"},{"id":"pal-009","polarity":"dark","surface":"#3c1c03","ink":"#dfe2b4","primary":"#e16503","secondary":"#dc9a0f","tertiary":"#66a7a6"},{"id":"pal-010","polarity":"dark","surface":"#212121","ink":"#fffcea","primary":"#ff4328","secondary":"#21b929","tertiary":"#ffcc21"},{"id":"pal-011","polarity":"dark","surface":"#031634","ink":"#e8ddcb","primary":"#cdb380","secondary":"#e8ddcb","tertiary":"#e8ddcb"},{"id":"pal-012","polarity":"dark","surface":"#000000","ink":"#ffffff","primary":"#d1e751","secondary":"#26ade4","tertiary":"#4dbce9"},{"id":"pal-013","polarity":"dark","surface":"#2a044a","ink":"#f2f3f5","primary":"#7ab317","secondary":"#a0c55f","tertiary":"#a0c55f"},{"id":"pal-014","polarity":"dark","surface":"#170409","ink":"#f2f3f5","primary":"#e33258","secondary":"#b8af03","tertiary":"#ccbf82"},{"id":"pal-015","polarity":"dark","surface":"#0e2430","ink":"#e8d5b9","primary":"#fc3a51","secondary":"#f5b349","tertiary":"#e8d5b7"},{"id":"pal-016","polarity":"dark","surface":"#230f2b","ink":"#ebebbc","primary":"#f21d41","secondary":"#ebebbc","tertiary":"#bce3c5"},{"id":"pal-017","polarity":"dark","surface":"#3a111c","ink":"#e6f9bc","primary":"#bcdea5","secondary":"#e6f9bc","tertiary":"#83988e"},{"id":"pal-018","polarity":"dark","surface":"#000000","ink":"#cccccc","primary":"#b11623","secondary":"#9f111b","tertiary":"#cccccc"},{"id":"pal-019","polarity":"dark","surface":"#1a1f1e","ink":"#e3dfba","primary":"#6cbdb5","secondary":"#93ccc6","tertiary":"#e3dfba"},{"id":"pal-020","polarity":"dark","surface":"#040004","ink":"#c8ff00","primary":"#fa023c","secondary":"#c8ff00","tertiary":"#c8ff00"},{"id":"pal-021","polarity":"dark","surface":"#151101","ink":"#edf6ee","primary":"#b3204d","secondary":"#d1c089","tertiary":"#edf6ee"},{"id":"pal-022","polarity":"dark","surface":"#1f1c0d","ink":"#e0fbac","primary":"#bbb749","secondary":"#78ae62","tertiary":"#379f7a"},{"id":"pal-023","polarity":"dark","surface":"#2c1507","ink":"#eccf8d","primary":"#bb8138","secondary":"#eccf8d","tertiary":"#84b295"},{"id":"pal-024","polarity":"dark","surface":"#000000","ink":"#ffffff","primary":"#680148","secondary":"#7db4b5","tertiary":"#e0eff1"},{"id":"pal-025","polarity":"dark","surface":"#270a33","ink":"#b1e6d1","primary":"#3d7b80","secondary":"#b1e6d1","tertiary":"#77b1a9"},{"id":"pal-026","polarity":"dark","surface":"#041122","ink":"#e6f99d","primary":"#7fda89","secondary":"#c8e98e","tertiary":"#e6f99d"},{"id":"pal-027","polarity":"dark","surface":"#3b0819","ink":"#f0ffc9","primary":"#a9da88","secondary":"#62997a","tertiary":"#f0ffc9"},{"id":"pal-028","polarity":"dark","surface":"#340735","ink":"#f2f3f5","primary":"#a3c68c","secondary":"#879676","tertiary":"#879676"},{"id":"pal-029","polarity":"dark","surface":"#230b00","ink":"#f8ecd4","primary":"#d4cfa5","secondary":"#aabe9b","tertiary":"#a29d7f"},{"id":"pal-030","polarity":"dark","surface":"#1a081f","ink":"#f2f3f5","primary":"#489c79","secondary":"#ebc288","tertiary":"#ebc288"},{"id":"pal-031","polarity":"dark","surface":"#340a0b","ink":"#f2f3f5","primary":"#e8c382","secondary":"#a86b4c","tertiary":"#b39d69"},{"id":"pal-032","polarity":"dark","surface":"#0e0b29","ink":"#ebeaa9","primary":"#ebc588","secondary":"#ebeaa9","tertiary":"#ebeaa9"},{"id":"pal-033","polarity":"dark","surface":"#1f1f20","ink":"#dce0e6","primary":"#567ebb","secondary":"#dce0e6","tertiary":"#dce0e6"},{"id":"pal-034","polarity":"dark","surface":"#001449","ink":"#17f9ff","primary":"#00b4fc","secondary":"#17f9ff","tertiary":"#17f9ff"},{"id":"pal-035","polarity":"dark","surface":"#130912","ink":"#f2f3f5","primary":"#f6921d","secondary":"#b14623","tertiary":"#b14623"},{"id":"pal-036","polarity":"dark","surface":"#2b1719","ink":"#f2f3f5","primary":"#f8be00","secondary":"#9bb61b","tertiary":"#9bb61b"},{"id":"pal-037","polarity":"dark","surface":"#2e1437","ink":"#e7eed0","primary":"#e7eed0","secondary":"#cad1c3","tertiary":"#948e99"},{"id":"pal-038","polarity":"dark","surface":"#0c0d02","ink":"#fdffd9","primary":"#8b911a","secondary":"#36bba6","tertiary":"#fdffd9"},{"id":"pal-039","polarity":"dark","surface":"#30091e","ink":"#faf6d0","primary":"#c7d8ab","secondary":"#faf6d0","tertiary":"#909a92"},{"id":"pal-040","polarity":"dark","surface":"#000000","ink":"#fbffcd","primary":"#79ae92","secondary":"#fbffcd","tertiary":"#1c5560"},{"id":"pal-041","polarity":"dark","surface":"#020304","ink":"#f2f3f5","primary":"#cc9e61","secondary":"#938172","tertiary":"#626266"},{"id":"pal-042","polarity":"dark","surface":"#1f0310","ink":"#f6f0bc","primary":"#a3d95b","secondary":"#aae3ab","tertiary":"#f6f0bc"},{"id":"pal-043","polarity":"dark","surface":"#241811","ink":"#f2f3f5","primary":"#d4a979","secondary":"#e3c88f","tertiary":"#c2c995"},{"id":"pal-044","polarity":"dark","surface":"#1d1016","ink":"#f2f3f5","primary":"#79a687","secondary":"#718063","tertiary":"#718063"},{"id":"pal-045","polarity":"dark","surface":"#2e0331","ink":"#f2f3f5","primary":"#5adb94","secondary":"#0ba18c","tertiary":"#368986"},{"id":"pal-046","polarity":"dark","surface":"#1f0a1d","ink":"#e5ead4","primary":"#9acc77","secondary":"#45936c","tertiary":"#e5ead4"},{"id":"pal-047","polarity":"dark","surface":"#000000","ink":"#f2f3f5","primary":"#8870ff","secondary":"#9e906e","tertiary":"#9684a3"},{"id":"pal-048","polarity":"dark","surface":"#000706","ink":"#f2f3f5","primary":"#0c7e7e","secondary":"#bfac8b","tertiary":"#bfac8b"},{"id":"pal-049","polarity":"dark","surface":"#0d0c0c","ink":"#f9f6ec","primary":"#88a1a8","secondary":"#f9f6ec","tertiary":"#f9f6ec"},{"id":"pal-050","polarity":"dark","surface":"#000000","ink":"#ffffff","primary":"#464d70","secondary":"#a1ac88","tertiary":"#ffffff"},{"id":"pal-051","polarity":"dark","surface":"#210123","ink":"#fef7d5","primary":"#0ec0c1","secondary":"#fef7d5","tertiary":"#fef7d5"},{"id":"pal-052","polarity":"dark","surface":"#1a1c27","ink":"#e9e4bb","primary":"#f3d915","secondary":"#a89907","tertiary":"#e9e4bb"},{"id":"pal-053","polarity":"dark","surface":"#000039","ink":"#f8f69f","primary":"#f8f69f","secondary":"#bab986","tertiary":"#7c7b6c"},{"id":"pal-054","polarity":"dark","surface":"#221d34","ink":"#dae2cb","primary":"#6cb6a5","secondary":"#96c3a6","tertiary":"#dae2cb"},{"id":"pal-055","polarity":"dark","surface":"#030506","ink":"#fffbf0","primary":"#968f4b","secondary":"#7a6248","tertiary":"#ab9597"},{"id":"pal-056","polarity":"dark","surface":"#141827","ink":"#fffae3","primary":"#736681","secondary":"#fffae3","tertiary":"#c1d9d0"},{"id":"pal-057","polarity":"dark","surface":"#390039","ink":"#f2f3f5","primary":"#fe1cac","secondary":"#fe40b9","tertiary":"#fe59c2"},{"id":"pal-058","polarity":"light","surface":"#f4e9d5","ink":"#000000","primary":"#d55a3a","secondary":"#7e7d14","tertiary":"#2a5c8a"},{"id":"pal-059","polarity":"light","surface":"#e0eff0","ink":"#16181d","primary":"#f0527f","secondary":"#78496b","tertiary":"#78496b"},{"id":"pal-060","polarity":"light","surface":"#f7f4ed","ink":"#16181d","primary":"#ff5736","secondary":"#ff99b4","tertiary":"#ff99b4"},{"id":"pal-061","polarity":"light","surface":"#e9ecde","ink":"#16181d","primary":"#ff7044","secondary":"#66aeaa","tertiary":"#5c5f46"},{"id":"pal-062","polarity":"light","surface":"#f5e9de","ink":"#553c60","primary":"#ff6749","secondary":"#553c60","tertiary":"#553c60"},{"id":"pal-063","polarity":"light","surface":"#faf4e4","ink":"#423c6f","primary":"#bbd444","secondary":"#fa7b53","tertiary":"#fa7b53"},{"id":"pal-064","polarity":"light","surface":"#f6f4ed","ink":"#0d4a4e","primary":"#ff947b","secondary":"#5284ab","tertiary":"#5284ab"},{"id":"pal-065","polarity":"light","surface":"#f0efe2","ink":"#363d4a","primary":"#ff9369","secondary":"#7b8a56","tertiary":"#7b8a56"},{"id":"pal-066","polarity":"light","surface":"#abe9e8","ink":"#16181d","primary":"#ff7a5a","secondary":"#b460a6","tertiary":"#765aa6"},{"id":"pal-067","polarity":"light","surface":"#f6e0b8","ink":"#16181d","primary":"#f77656","secondary":"#3c70bd","tertiary":"#66bee4"},{"id":"pal-068","polarity":"light","surface":"#efe0bc","ink":"#050006","primary":"#e55486","secondary":"#e77b4d","tertiary":"#395e54"},{"id":"pal-069","polarity":"light","surface":"#d5c08e","ink":"#16181d","primary":"#ac6548","secondary":"#000000","tertiary":"#000000"},{"id":"pal-070","polarity":"light","surface":"#e3cd98","ink":"#000000","primary":"#c37c2b","secondary":"#386a7a","tertiary":"#386a7a"},{"id":"pal-071","polarity":"light","surface":"#ecddc5","ink":"#000000","primary":"#c75669","secondary":"#11706a","tertiary":"#11706a"},{"id":"pal-072","polarity":"light","surface":"#ffc34b","ink":"#16181d","primary":"#d9574a","secondary":"#4a2839","tertiary":"#6b5c6e"},{"id":"pal-073","polarity":"light","surface":"#ecddc5","ink":"#000000","primary":"#c47c2b","secondary":"#5f5726","tertiary":"#7e8a84"},{"id":"pal-074","polarity":"light","surface":"#dfc79b","ink":"#000000","primary":"#c15e1f","secondary":"#4d545a","tertiary":"#4d545a"},{"id":"pal-075","polarity":"light","surface":"#f6eccb","ink":"#000000","primary":"#d3990e","secondary":"#c65f75","tertiary":"#597e7a"},{"id":"pal-076","polarity":"light","surface":"#fbb900","ink":"#16181d","primary":"#dd614a","secondary":"#1a1e4f","tertiary":"#1a1e4f"},{"id":"pal-077","polarity":"light","surface":"#f0f0f2","ink":"#48233b","primary":"#c92a28","secondary":"#e69301","tertiary":"#13652b"},{"id":"pal-078","polarity":"light","surface":"#f0e0c6","ink":"#2a1f1d","primary":"#df4a33","secondary":"#af592c","tertiary":"#7a999c"},{"id":"pal-079","polarity":"light","surface":"#dfc792","ink":"#16181d","primary":"#e42184","secondary":"#d72a25","tertiary":"#9d2787"},{"id":"pal-080","polarity":"light","surface":"#ede4cb","ink":"#180305","primary":"#e85b30","secondary":"#ef9e28","tertiary":"#ee854e"},{"id":"pal-081","polarity":"light","surface":"#e6e2d6","ink":"#023629","primary":"#c03a53","secondary":"#eba735","tertiary":"#6c4127"},{"id":"pal-082","polarity":"light","surface":"#f0f5f6","ink":"#42064f","primary":"#da0607","secondary":"#df9f00","tertiary":"#1f6f50"},{"id":"pal-083","polarity":"light","surface":"#e3e2c5","ink":"#2e2c1d","primary":"#d00701","secondary":"#cfb610","tertiary":"#dba78d"},{"id":"pal-084","polarity":"light","surface":"#e5e2cf","ink":"#313a42","primary":"#df4822","secondary":"#cc3d3f","tertiary":"#ec8b1c"},{"id":"pal-085","polarity":"light","surface":"#f4fdec","ink":"#265487","primary":"#f14d42","secondary":"#4fbe5d","tertiary":"#2e99d6"},{"id":"pal-086","polarity":"light","surface":"#f0dbbc","ink":"#0b1952","primary":"#e93e48","secondary":"#ed817d","tertiary":"#01799c"},{"id":"pal-087","polarity":"light","surface":"#f0c328","ink":"#16181d","primary":"#de4037","secondary":"#4e9e48","tertiary":"#5399b1"},{"id":"pal-088","polarity":"light","surface":"#fbf5e9","ink":"#231e58","primary":"#ff514e","secondary":"#a71172","tertiary":"#4561cc"},{"id":"pal-089","polarity":"light","surface":"#fbf5e9","ink":"#2a303e","primary":"#ff514e","secondary":"#4561cc","tertiary":"#fdbc2e"},{"id":"pal-090","polarity":"light","surface":"#f5ede1","ink":"#16181d","primary":"#e95145","secondary":"#589da1","tertiary":"#589da1"},{"id":"pal-091","polarity":"light","surface":"#e3ded8","ink":"#16181d","primary":"#1477bb","secondary":"#41bb9b","tertiary":"#41bb9b"},{"id":"pal-092","polarity":"light","surface":"#ffffff","ink":"#3056a2","primary":"#e72e81","secondary":"#f0bf36","tertiary":"#f0bf36"},{"id":"pal-093","polarity":"light","surface":"#ffffff","ink":"#16181d","primary":"#7ac943","secondary":"#ff921e","tertiary":"#ff7bac"},{"id":"pal-094","polarity":"light","surface":"#dfd4c1","ink":"#16181d","primary":"#5ec227","secondary":"#de442f","tertiary":"#d57846"},{"id":"pal-095","polarity":"light","surface":"#e2e6e8","ink":"#16181d","primary":"#2969de","secondary":"#f1594a","tertiary":"#14a160"},{"id":"pal-096","polarity":"light","surface":"#fff3dd","ink":"#144714","primary":"#2f04fc","secondary":"#ff5500","tertiary":"#e276af"},{"id":"pal-097","polarity":"light","surface":"#fff","ink":"#484a42","primary":"#bcaa8c","secondary":"#9a8c73","tertiary":"#746b58"},{"id":"pal-098","polarity":"light","surface":"#f5f5f5","ink":"#16181d","primary":"#f6c103","secondary":"#d1cdc7","tertiary":"#d1cdc7"},{"id":"pal-099","polarity":"light","surface":"#fff","ink":"#2c2825","primary":"#f6a74b","secondary":"#589286","tertiary":"#4f423a"},{"id":"pal-100","polarity":"light","surface":"#fff","ink":"#212121","primary":"#1767d2","secondary":"#f9ab00","tertiary":"#f9ab00"},{"id":"pal-101","polarity":"light","surface":"#efdea2","ink":"#16181d","primary":"#f8a100","secondary":"#8e1752","tertiary":"#ce565e"},{"id":"pal-102","polarity":"light","surface":"#fff8e7","ink":"#004996","primary":"#ffc000","secondary":"#567bae","tertiary":"#567bae"},{"id":"pal-103","polarity":"light","surface":"#fff8e7","ink":"#004996","primary":"#60bf3c","secondary":"#567bae","tertiary":"#567bae"},{"id":"pal-104","polarity":"light","surface":"#f6f6f4","ink":"#16181d","primary":"#4169ff","secondary":"#ff5937","tertiary":"#ff5937"},{"id":"pal-105","polarity":"light","surface":"#fdd4bd","ink":"#18181b","primary":"#78cdd0","secondary":"#f9c1ce","tertiary":"#f9c1ce"},{"id":"pal-106","polarity":"light","surface":"#f9c1ce","ink":"#18181b","primary":"#0093a5","secondary":"#a5c8d1","tertiary":"#a5c8d1"},{"id":"pal-107","polarity":"light","surface":"#f8b6ba","ink":"#18181b","primary":"#62c6bf","secondary":"#9a72aa","tertiary":"#9a72aa"},{"id":"pal-108","polarity":"light","surface":"#f8b6ba","ink":"#18181b","primary":"#7a4456","secondary":"#c0a9b3","tertiary":"#c0a9b3"},{"id":"pal-109","polarity":"light","surface":"#f8b6ba","ink":"#18181b","primary":"#f3a257","secondary":"#c27544","tertiary":"#c27544"},{"id":"pal-110","polarity":"light","surface":"#f5ecc2","ink":"#18181b","primary":"#837e31","secondary":"#f8b6ba","tertiary":"#ca92a8"},{"id":"pal-111","polarity":"light","surface":"#fdbf68","ink":"#18181b","primary":"#986f2d","secondary":"#f8b6ba","tertiary":"#253122"},{"id":"pal-112","polarity":"light","surface":"#d1b0a7","ink":"#18181b","primary":"#0093a5","secondary":"#40456a","tertiary":"#40456a"},{"id":"pal-113","polarity":"light","surface":"#e2b540","ink":"#18181b","primary":"#006eb8","secondary":"#b59392","tertiary":"#b59392"},{"id":"pal-114","polarity":"light","surface":"#b4cdc2","ink":"#18181b","primary":"#cab356","secondary":"#b59392","tertiary":"#b59392"},{"id":"pal-115","polarity":"light","surface":"#bce4e5","ink":"#253122","primary":"#bb7125","secondary":"#b59392","tertiary":"#253122"},{"id":"pal-116","polarity":"light","surface":"#f5ecc2","ink":"#253122","primary":"#97acc8","secondary":"#b59392","tertiary":"#253122"},{"id":"pal-117","polarity":"light","surface":"#f5ecc2","ink":"#18181b","primary":"#bf5892","secondary":"#f48067","tertiary":"#f3a257"},{"id":"pal-118","polarity":"light","surface":"#ebd3a2","ink":"#18181b","primary":"#bb7125","secondary":"#6b7140","tertiary":"#34454c"},{"id":"pal-119","polarity":"light","surface":"#ffdd00","ink":"#18181b","primary":"#bb7125","secondary":"#1c4286","tertiary":"#00978d"},{"id":"pal-120","polarity":"light","surface":"#78cdd0","ink":"#18181b","primary":"#bb7125","secondary":"#cab356","tertiary":"#111314"},{"id":"pal-121","polarity":"light","surface":"#f8ed43","ink":"#18181b","primary":"#006eb8","secondary":"#ae5224","tertiary":"#96d1aa"},{"id":"pal-122","polarity":"light","surface":"#fcb315","ink":"#18181b","primary":"#b73f74","secondary":"#59256a","tertiary":"#59256a"},{"id":"pal-123","polarity":"light","surface":"#a5c8d1","ink":"#18181b","primary":"#b73f74","secondary":"#c27544","tertiary":"#c27544"},{"id":"pal-124","polarity":"light","surface":"#b5decc","ink":"#18181b","primary":"#b73f74","secondary":"#c7d14f","tertiary":"#6d7e77"},{"id":"pal-125","polarity":"light","surface":"#eeb480","ink":"#18181b","primary":"#005b8d","secondary":"#7c4226","tertiary":"#7c4226"},{"id":"pal-126","polarity":"light","surface":"#fdbf68","ink":"#18181b","primary":"#00978d","secondary":"#793327","tertiary":"#8b835b"},{"id":"pal-127","polarity":"light","surface":"#bce4e5","ink":"#18181b","primary":"#6450a1","secondary":"#793327","tertiary":"#62c6bf"},{"id":"pal-128","polarity":"light","surface":"#fdbf68","ink":"#18181b","primary":"#4f4086","secondary":"#6d4145","tertiary":"#6d4145"},{"id":"pal-129","polarity":"light","surface":"#ffefae","ink":"#6d4145","primary":"#96d1aa","secondary":"#6d4145","tertiary":"#555832"},{"id":"pal-130","polarity":"light","surface":"#f5ecc2","ink":"#18181b","primary":"#437742","secondary":"#97acc8","tertiary":"#97acc8"},{"id":"pal-131","polarity":"light","surface":"#f5ecc2","ink":"#18181b","primary":"#099197","secondary":"#007190","tertiary":"#007190"},{"id":"pal-132","polarity":"light","surface":"#f5ecc2","ink":"#253122","primary":"#837e31","secondary":"#eeb480","tertiary":"#253122"},{"id":"pal-133","polarity":"light","surface":"#ffefae","ink":"#18181b","primary":"#00978d","secondary":"#007190","tertiary":"#96d1aa"},{"id":"pal-134","polarity":"light","surface":"#ebd3a2","ink":"#18181b","primary":"#099197","secondary":"#a5c8d1","tertiary":"#a5c8d1"},{"id":"pal-135","polarity":"light","surface":"#ebd3a2","ink":"#18181b","primary":"#4f4086","secondary":"#a36752","tertiary":"#a36752"},{"id":"pal-136","polarity":"light","surface":"#fdd4bd","ink":"#18181b","primary":"#b2b73e","secondary":"#b4cdc2","tertiary":"#b4cdc2"},{"id":"pal-137","polarity":"light","surface":"#fdd4bd","ink":"#18181b","primary":"#afd472","secondary":"#837e31","tertiary":"#007190"},{"id":"pal-138","polarity":"light","surface":"#eeb480","ink":"#18181b","primary":"#6450a1","secondary":"#c1c494","tertiary":"#c1c494"},{"id":"pal-139","polarity":"light","surface":"#ffdd00","ink":"#18181b","primary":"#b2b73e","secondary":"#eeb480","tertiary":"#b5decc"},{"id":"pal-140","polarity":"light","surface":"#fdc57e","ink":"#18181b","primary":"#66629c","secondary":"#648f7b","tertiary":"#648f7b"},{"id":"pal-141","polarity":"light","surface":"#fdc57e","ink":"#18181b","primary":"#9a72aa","secondary":"#b6bfc1","tertiary":"#b6bfc1"},{"id":"pal-142","polarity":"light","surface":"#fdc57e","ink":"#111314","primary":"#b2b73e","secondary":"#762c19","tertiary":"#111314"},{"id":"pal-143","polarity":"light","surface":"#fdc57e","ink":"#111314","primary":"#1c4286","secondary":"#a36aa5","tertiary":"#111314"},{"id":"pal-144","polarity":"light","surface":"#fdbf68","ink":"#18181b","primary":"#bf5892","secondary":"#006eb8","tertiary":"#006eb8"},{"id":"pal-145","polarity":"light","surface":"#fdbf68","ink":"#18181b","primary":"#d6b43e","secondary":"#437742","tertiary":"#004f46"},{"id":"pal-146","polarity":"light","surface":"#fff200","ink":"#1e0e3f","primary":"#006eb8","secondary":"#fdbf68","tertiary":"#1e0e3f"},{"id":"pal-147","polarity":"light","surface":"#fdbf68","ink":"#18181b","primary":"#501345","secondary":"#c0a9b3","tertiary":"#34454c"},{"id":"pal-148","polarity":"light","surface":"#bce4e5","ink":"#18181b","primary":"#099197","secondary":"#c1c494","tertiary":"#97acc8"},{"id":"pal-149","polarity":"light","surface":"#c1c494","ink":"#18181b","primary":"#501345","secondary":"#437742","tertiary":"#253122"},{"id":"pal-150","polarity":"light","surface":"#a7d4e4","ink":"#18181b","primary":"#064f6e","secondary":"#c2ae93","tertiary":"#c2ae93"},{"id":"pal-151","polarity":"light","surface":"#f8ed43","ink":"#18181b","primary":"#87c540","secondary":"#c27544","tertiary":"#c27544"},{"id":"pal-152","polarity":"light","surface":"#f8ed43","ink":"#18181b","primary":"#8c4c62","secondary":"#064f6e","tertiary":"#064f6e"},{"id":"pal-153","polarity":"light","surface":"#f8ed43","ink":"#253122","primary":"#62c6bf","secondary":"#253122","tertiary":"#253122"},{"id":"pal-154","polarity":"light","surface":"#f8ed43","ink":"#18181b","primary":"#005b8d","secondary":"#099197","tertiary":"#a1a39a"},{"id":"pal-155","polarity":"light","surface":"#f8ed43","ink":"#1e0e3f","primary":"#c7d14f","secondary":"#1e0e3f","tertiary":"#40456a"},{"id":"pal-156","polarity":"light","surface":"#f8ed43","ink":"#18181b","primary":"#009465","secondary":"#00978d","tertiary":"#bce4e5"},{"id":"pal-157","polarity":"light","surface":"#ffdd00","ink":"#18181b","primary":"#007190","secondary":"#b5decc","tertiary":"#b5decc"},{"id":"pal-158","polarity":"light","surface":"#fcb315","ink":"#18181b","primary":"#d6b43e","secondary":"#0093a5","tertiary":"#0093a5"},{"id":"pal-159","polarity":"light","surface":"#96d1aa","ink":"#18181b","primary":"#d6b43e","secondary":"#4f4086","tertiary":"#4f4086"},{"id":"pal-160","polarity":"light","surface":"#a7d4e4","ink":"#18181b","primary":"#b2b73e","secondary":"#6450a1","tertiary":"#6450a1"},{"id":"pal-161","polarity":"light","surface":"#b5decc","ink":"#18181b","primary":"#96d1aa","secondary":"#34454c","tertiary":"#34454c"},{"id":"pal-162","polarity":"light","surface":"#c7d14f","ink":"#18181b","primary":"#00b49b","secondary":"#78cdd0","tertiary":"#96d1aa"},{"id":"pal-163","polarity":"light","surface":"#96d1aa","ink":"#18181b","primary":"#8fa071","secondary":"#97acc8","tertiary":"#97acc8"},{"id":"pal-164","polarity":"light","surface":"#b6bfc1","ink":"#18181b","primary":"#051230","secondary":"#97acc8","tertiary":"#97acc8"},{"id":"pal-165","polarity":"light","surface":"#e8ddcb","ink":"#031634","primary":"#036564","secondary":"#031634","tertiary":"#033649"},{"id":"pal-166","polarity":"light","surface":"#e5fcc2","ink":"#594f4f","primary":"#45ada8","secondary":"#547980","tertiary":"#594f4f"},{"id":"pal-167","polarity":"light","surface":"#00dffc","ink":"#16181d","primary":"#008c9e","secondary":"#005f6b","tertiary":"#343838"},{"id":"pal-168","polarity":"light","surface":"#f9f2e7","ink":"#16181d","primary":"#8fbe00","secondary":"#00a8c6","tertiary":"#40c0cb"},{"id":"pal-169","polarity":"light","surface":"#ebe3aa","ink":"#16181d","primary":"#5d4157","secondary":"#838689","tertiary":"#838689"},{"id":"pal-170","polarity":"light","surface":"#ffffff","ink":"#000000","primary":"#26ade4","secondary":"#4dbce9","tertiary":"#000000"},{"id":"pal-171","polarity":"light","surface":"#eafde6","ink":"#16181d","primary":"#88c425","secondary":"#519548","tertiary":"#1b676b"},{"id":"pal-172","polarity":"light","surface":"#eee6ab","ink":"#36393b","primary":"#696758","secondary":"#45484b","tertiary":"#36393b"},{"id":"pal-173","polarity":"light","surface":"#f0f0d8","ink":"#604848","primary":"#789048","secondary":"#607848","tertiary":"#604848"},{"id":"pal-174","polarity":"light","surface":"#dad6ca","ink":"#16181d","primary":"#1bb0ce","secondary":"#4f8699","tertiary":"#563444"},{"id":"pal-175","polarity":"light","surface":"#e3dfba","ink":"#1a1f1e","primary":"#6cbdb5","secondary":"#1a1f1e","tertiary":"#1a1f1e"},{"id":"pal-176","polarity":"light","surface":"#fbeec2","ink":"#16181d","primary":"#61a6ab","secondary":"#c1b398","tertiary":"#605951"},{"id":"pal-177","polarity":"light","surface":"#ffe9af","ink":"#16181d","primary":"#8dccad","secondary":"#988864","tertiary":"#988864"},{"id":"pal-178","polarity":"light","surface":"#ecbe13","ink":"#16181d","primary":"#046d8b","secondary":"#309292","tertiary":"#309292"},{"id":"pal-179","polarity":"light","surface":"#fffbb7","ink":"#4f2958","primary":"#4f2958","secondary":"#66b6ab","tertiary":"#5b7c8d"},{"id":"pal-180","polarity":"light","surface":"#aaff00","ink":"#16181d","primary":"#aa00ff","secondary":"#ff00aa","tertiary":"#00aaff"},{"id":"pal-181","polarity":"light","surface":"#e0fbac","ink":"#1f1c0d","primary":"#bbb749","secondary":"#78ae62","tertiary":"#379f7a"},{"id":"pal-182","polarity":"light","surface":"#ebf7f8","ink":"#16181d","primary":"#49708a","secondary":"#88abc2","tertiary":"#88abc2"},{"id":"pal-183","polarity":"light","surface":"#bffa37","ink":"#16181d","primary":"#94b053","secondary":"#82837e","tertiary":"#82837e"},{"id":"pal-184","polarity":"light","surface":"#e4f5b1","ink":"#512b52","primary":"#512b52","secondary":"#635274","tertiary":"#7bb0a8"},{"id":"pal-185","polarity":"light","surface":"#e5eaa4","ink":"#66245b","primary":"#66245b","secondary":"#69a5a4","tertiary":"#616382"},{"id":"pal-186","polarity":"light","surface":"#ffffff","ink":"#000000","primary":"#680148","secondary":"#7db4b5","tertiary":"#000000"},{"id":"pal-187","polarity":"light","surface":"#e9d558","ink":"#16181d","primary":"#72ad75","secondary":"#0e8d94","tertiary":"#434d53"},{"id":"pal-188","polarity":"light","surface":"#c0de5d","ink":"#16181d","primary":"#6da67a","secondary":"#99a66d","tertiary":"#99a66d"},{"id":"pal-189","polarity":"light","surface":"#ffffff","ink":"#16181d","primary":"#44749d","secondary":"#bdb8ad","tertiary":"#bdb8ad"},{"id":"pal-190","polarity":"light","surface":"#f2e8c4","ink":"#16181d","primary":"#3ec9a7","secondary":"#2b879e","tertiary":"#616668"},{"id":"pal-191","polarity":"light","surface":"#f5dd9d","ink":"#16181d","primary":"#92a68a","secondary":"#7b8f8a","tertiary":"#506266"},{"id":"pal-192","polarity":"light","surface":"#e6f99d","ink":"#041122","primary":"#259073","secondary":"#041122","tertiary":"#041122"},{"id":"pal-193","polarity":"light","surface":"#f0ffc9","ink":"#3b0819","primary":"#a9da88","secondary":"#72243d","tertiary":"#3b0819"},{"id":"pal-194","polarity":"light","surface":"#e6eba9","ink":"#16181d","primary":"#703d6f","secondary":"#706482","tertiary":"#abbb9f"},{"id":"pal-195","polarity":"light","surface":"#b1cf72","ink":"#16181d","primary":"#5e405f","secondary":"#4f364c","tertiary":"#6b6b6b"},{"id":"pal-196","polarity":"light","surface":"#ffff99","ink":"#663366","primary":"#663366","secondary":"#8c6673","tertiary":"#b39980"},{"id":"pal-197","polarity":"light","surface":"#f0f0d8","ink":"#16181d","primary":"#77cca4","secondary":"#666666","tertiary":"#666666"},{"id":"pal-198","polarity":"light","surface":"#ebc288","ink":"#16181d","primary":"#4d1d4d","secondary":"#489c79","tertiary":"#05676e"},{"id":"pal-199","polarity":"light","surface":"#b8fd99","ink":"#16181d","primary":"#14c3a2","secondary":"#595b5a","tertiary":"#595b5a"},{"id":"pal-200","polarity":"light","surface":"#fdeecf","ink":"#37260c","primary":"#97bea9","secondary":"#37260c","tertiary":"#37260c"},{"id":"pal-201","polarity":"light","surface":"#e8d3a9","ink":"#16181d","primary":"#89b399","secondary":"#6e6460","tertiary":"#6e6460"},{"id":"pal-202","polarity":"light","surface":"#f8be00","ink":"#16181d","primary":"#057c46","secondary":"#02483e","tertiary":"#2b1719"},{"id":"pal-203","polarity":"light","surface":"#e7eed0","ink":"#2e1437","primary":"#2e1437","secondary":"#51425f","tertiary":"#948e99"},{"id":"pal-204","polarity":"light","surface":"#ded1b6","ink":"#16181d","primary":"#6d997a","secondary":"#6ca19e","tertiary":"#84abaa"},{"id":"pal-205","polarity":"light","surface":"#faf6d0","ink":"#30091e","primary":"#744f78","secondary":"#30091e","tertiary":"#909a92"},{"id":"pal-206","polarity":"light","surface":"#dbd9b7","ink":"#16181d","primary":"#615566","secondary":"#949a8e","tertiary":"#949a8e"},{"id":"pal-207","polarity":"light","surface":"#b6ff00","ink":"#16181d","primary":"#ba01ff","secondary":"#ff0092","tertiary":"#228dff"},{"id":"pal-208","polarity":"light","surface":"#fcfdeb","ink":"#322030","primary":"#725b75","secondary":"#322030","tertiary":"#c1a2a0"},{"id":"pal-209","polarity":"light","surface":"#d8ccb2","ink":"#260729","primary":"#260729","secondary":"#2a2344","tertiary":"#495168"},{"id":"pal-210","polarity":"light","surface":"#ffffff","ink":"#000000","primary":"#464d70","secondary":"#a1ac88","tertiary":"#757575"},{"id":"pal-211","polarity":"light","surface":"#e6e8e3","ink":"#16181d","primary":"#65727a","secondary":"#8f9a9c","tertiary":"#8f9a9c"},{"id":"pal-212","polarity":"light","surface":"#f1ebeb","ink":"#16181d","primary":"#24c0eb","secondary":"#5cceee","tertiary":"#5cceee"},{"id":"pal-213","polarity":"light","surface":"#fafad7","ink":"#16181d","primary":"#2b9eb3","secondary":"#85cc9c","tertiary":"#85cc9c"},{"id":"pal-214","polarity":"light","surface":"#e9f0c9","ink":"#20130a","primary":"#3b657a","secondary":"#123142","tertiary":"#20130a"}];

export const STYLE_SIGNATURE_COLORS = {"glassmorphism":{"main":"#7928ca","sub":"#00dfd8","polarity":"dark"},"liquid-glass-refraction":{"main":"#0a84ff","sub":"#32d74b","polarity":"dark"},"aurora-mesh-gradient":{"main":"#0070f3","sub":"#10b981","polarity":"dark"},"spatial-floating-panes":{"main":"#0a84ff","sub":"#ff9f0a","polarity":"dark"},"dark-luxury-obsidian":{"main":"#d4af6a","sub":"#26262b","polarity":"dark"},"solarpunk-biophilic-tech":{"main":"#166534","sub":"#fbbf24","polarity":"light"},"grainy-aurora-tactile":{"main":"#f43f5e","sub":"#6366f1","polarity":"dark"},"glossy-aero-eco-tech":{"main":"#00bfff","sub":"#32cd32","polarity":"light"},"futurist-kinetic-type":{"main":"#e07a32","sub":"#141414","polarity":"light"},"vorticist-diagonal-blast":{"main":"#e04882","sub":"#111111","polarity":"light"},"constructivist-diagonal-poster":{"main":"#d42b23","sub":"#111111","polarity":"light"},"suprematist-floating-geometry":{"main":"#1b3d8f","sub":"#d42b23","polarity":"light"},"neoplastic-primary-grid":{"main":"#d4271d","sub":"#1d335e","polarity":"light"},"central-euro-typophoto":{"main":"#d12c24","sub":"#141414","polarity":"light"},"prewar-tokyo-constructivist":{"main":"#cc2929","sub":"#161616","polarity":"light"},"concrete-spatial-poetry":{"main":"#141414","sub":"#d62828","polarity":"light"},"neo-brutalism":{"main":"#ffeb3b","sub":"#ff5252","polarity":"light"},"maximalism-mixed-media":{"main":"#f725a0","sub":"#fad141","polarity":"dark"},"anti-design-experimental":{"main":"#0000ee","sub":"#ff0000","polarity":"light"},"playful-gamified-pop":{"main":"#1cb0f6","sub":"#ffc800","polarity":"light"},"illustration-led":{"main":"#eb5e40","sub":"#1c8c82","polarity":"light"},"psychedelic-vibrating-poster":{"main":"#e20263","sub":"#7eaa01","polarity":"dark"},"acid-distorted-typography":{"main":"#ccff00","sub":"#8e1ea2","polarity":"dark"},"chrome-blob-3d-typography":{"main":"#00f0ff","sub":"#ff2a85","polarity":"dark"},"duotone-graphic":{"main":"#0078bf","sub":"#ff48b0","polarity":"light"},"bauhaus-primary-geometry":{"main":"#d42c24","sub":"#1c4ea8","polarity":"light"},"art-deco-gilded-symmetry":{"main":"#d4a64a","sub":"#1a3352","polarity":"dark"},"mid-century-modern-atomic":{"main":"#e04502","sub":"#e6a11c","polarity":"light"},"stencil-overprint-indie-zine":{"main":"#ff48b0","sub":"#0078bf","polarity":"light"},"pop-art-comic-halftone":{"main":"#ee3123","sub":"#ffd700","polarity":"light"},"symbolic-painterly-poster":{"main":"#d63026","sub":"#1b3b7a","polarity":"light"},"surrealist-symbolic-poster":{"main":"#8c1d2c","sub":"#4a8cc7","polarity":"light"},"wa-modern-tategaki":{"main":"#1e4ca1","sub":"#d92e28","polarity":"dark"},"japanese-geometric-illusion":{"main":"#f5d018","sub":"#111111","polarity":"light"},"mandala-cosmic-editorial":{"main":"#1c3f8c","sub":"#d6a738","polarity":"dark"},"hyper-editorial-annotated-grid":{"main":"#cc2626","sub":"#141414","polarity":"light"},"vernacular-psyche-collage":{"main":"#ff3b8e","sub":"#1982d8","polarity":"light"},"underground-theatrical-woodblock":{"main":"#b81d24","sub":"#e8c824","polarity":"dark"},"theatrical-high-contrast-editorial":{"main":"#d42228","sub":"#cfa242","polarity":"dark"},"retro-pop-curated-collage":{"main":"#f5681e","sub":"#2ab7e8","polarity":"light"},"minimalism":{"main":"#4b3a2f","sub":"#a89f94","polarity":"light"},"editorial-magazine":{"main":"#ee2536","sub":"#1b1b1b","polarity":"light"},"japanese-editorial-grid":{"main":"#7f0019","sub":"#516fb9","polarity":"light"},"wabi-sabi-organic-minimal":{"main":"#7a9033","sub":"#c2643a","polarity":"light"},"monochrome-high-contrast":{"main":"#ffffff","sub":"#7f7f7f","polarity":"dark"},"luxury-fashion-lookbook":{"main":"#c19a6b","sub":"#251f1c","polarity":"light"},"nocturnal-aesthetic-sleeve":{"main":"#c8b193","sub":"#8b0000","polarity":"dark"},"expressive-calligraphic-cover":{"main":"#c94a29","sub":"#141414","polarity":"light"},"kinetic-motion":{"main":"#4f46e5","sub":"#a3e635","polarity":"dark"},"kinetic-poster-typography":{"main":"#e63928","sub":"#111111","polarity":"light"},"scrollytelling-cinematic":{"main":"#e5a93c","sub":"#64748b","polarity":"dark"},"3d-webgl-spatial":{"main":"#38bdf8","sub":"#8b5cf6","polarity":"dark"},"interactive-canvas-generative":{"main":"#14b8a6","sub":"#fb7185","polarity":"dark"},"photography-led":{"main":"#9c7a4c","sub":"#1c1b18","polarity":"light"},"jitter-cinematic-title-motion":{"main":"#c91f24","sub":"#e6e3dc","polarity":"dark"},"neon-layered-cyber-editorial":{"main":"#ff5e1a","sub":"#00e5ff","polarity":"dark"},"postmodern-geometric-pattern":{"main":"#0cb2c0","sub":"#f725a0","polarity":"light"},"stepped-new-wave-type":{"main":"#141414","sub":"#0078bf","polarity":"light"},"layered-digital-new-wave":{"main":"#ff3b9a","sub":"#00b8e6","polarity":"dark"},"layered-discourse-typography":{"main":"#d42c24","sub":"#eab308","polarity":"light"},"modular-bitmap-editorial":{"main":"#f2d024","sub":"#e03c31","polarity":"light"},"neo-constructivist-magazine":{"main":"#d92626","sub":"#f5c518","polarity":"dark"},"dutch-systematic-play":{"main":"#e64818","sub":"#1e40af","polarity":"light"},"new-wave-eclectic-sleeve":{"main":"#0038a8","sub":"#ec008c","polarity":"light"},"dada-anti-order-collage":{"main":"#141414","sub":"#c92a2a","polarity":"light"},"detournement-collage-zine":{"main":"#f06424","sub":"#1d63b8","polarity":"light"},"fluxus-score-broadsheet":{"main":"#141414","sub":"#d9483b","polarity":"light"},"punk-ransom-collage":{"main":"#f81596","sub":"#fff200","polarity":"light"},"grunge-deconstructed-editorial":{"main":"#8a4b2a","sub":"#e2d828","polarity":"dark"},"polemic-banner-photomontage":{"main":"#e01e26","sub":"#ffffff","polarity":"dark"},"new-rave-stencil-collage":{"main":"#ff2a9d","sub":"#00e5ff","polarity":"dark"},"rave-flyer-high-density":{"main":"#ff2eb8","sub":"#39ff14","polarity":"dark"},"swiss-international":{"main":"#d92b2b","sub":"#ffffff","polarity":"dark"},"bento-modular":{"main":"#007aff","sub":"#34c759","polarity":"light"},"corporate-enterprise":{"main":"#635bff","sub":"#00d4ff","polarity":"light"},"archival-index":{"main":"#d9381e","sub":"#1b365d","polarity":"light"},"newspaper-broadsheet-grid":{"main":"#1c1a17","sub":"#c0392b","polarity":"light"},"academic-scientific-monograph":{"main":"#215caf","sub":"#007894","polarity":"light"},"asymmetric-new-typography":{"main":"#d62828","sub":"#111111","polarity":"light"},"archival-specimen-observation":{"main":"#c96a2b","sub":"#3a648c","polarity":"light"},"neumorphism-soft-ui":{"main":"#6c63ff","sub":"#a3b1c6","polarity":"light"},"organic-claymorphic":{"main":"#fdbcb4","sub":"#add8e6","polarity":"light"},"tactile-material-realism":{"main":"#8b4513","sub":"#d2691e","polarity":"light"},"industrial-hardware-tactile":{"main":"#f26200","sub":"#00d5f4","polarity":"light"},"warm-craft-artisan-shop":{"main":"#a0522d","sub":"#637545","polarity":"light"},"hand-drawn-collage":{"main":"#d95f43","sub":"#e5b53a","polarity":"light"},"woodcut-symbolic-folk":{"main":"#cf3327","sub":"#1e4582","polarity":"light"},"ironic-vernacular-everyday":{"main":"#e02b20","sub":"#ffd600","polarity":"light"},"cyberpunk-terminal":{"main":"#00f0ff","sub":"#ff007f","polarity":"dark"},"blueprint-cad-schematic":{"main":"#1848a0","sub":"#ffffff","polarity":"dark"},"developer-cli-docs-minimal":{"main":"#5e6ad2","sub":"#27a644","polarity":"dark"},"futuristic-hud-telemetry":{"main":"#00d4ff","sub":"#ff9f0a","polarity":"dark"},"retro-y2k-pixel":{"main":"#018281","sub":"#000080","polarity":"light"},"vaporwave-synth-horizon":{"main":"#ff71ce","sub":"#01cdfe","polarity":"dark"},"hyper-technical-data-graphic":{"main":"#215caf","sub":"#e65100","polarity":"light"},"generative-glitch-data":{"main":"#00f0ff","sub":"#ff0055","polarity":"dark"}};

const NAMED_HUES = {
  red: 25, vermilion: 30, orange: 50, amber: 70, yellow: 95,
  lime: 125, green: 145, emerald: 160, teal: 185, cyan: 205,
  blue: 250, indigo: 270, violet: 295, purple: 305, magenta: 330,
  pink: 350, brown: 45,
};

function randInt(maxExclusive) {
  return crypto.randomInt(0, maxExclusive);
}

function choice(arr) {
  return arr.length ? arr[randInt(arr.length)] : null;
}

function wrapHue(h) {
  return ((h % 360) + 360) % 360;
}

function clamp(v, lo, hi) {
  return Math.min(hi, Math.max(lo, v));
}

function srgbToLinear(c) {
  return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
}

function linearToSrgb(c) {
  const v = clamp(c, 0, 1);
  return v <= 0.0031308 ? 12.92 * v : 1.055 * v ** (1 / 2.4) - 0.055;
}

function hexToLinearRgb(hex) {
  let h = hex.replace("#", "").trim().toLowerCase();
  if (h.length === 3) h = h.split("").map((x) => x + x).join("");
  return {
    r: srgbToLinear(parseInt(h.slice(0, 2), 16) / 255),
    g: srgbToLinear(parseInt(h.slice(2, 4), 16) / 255),
    b: srgbToLinear(parseInt(h.slice(4, 6), 16) / 255),
  };
}

function linearSrgbToOklab(r, g, b) {
  const l = 0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b;
  const m = 0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b;
  const s = 0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b;
  const l_ = Math.cbrt(l), m_ = Math.cbrt(m), s_ = Math.cbrt(s);
  const L = 0.2104542553 * l_ + 0.793617785 * m_ - 0.0040720468 * s_;
  const a = 1.9779984951 * l_ - 2.428592205 * m_ + 0.4505937099 * s_;
  const b_ = 0.0259040371 * l_ + 0.7827717662 * m_ - 0.808675766 * s_;
  const C = Math.hypot(a, b_);
  const H = C < 0.002 ? 0 : wrapHue((Math.atan2(b_, a) * 180) / Math.PI);
  return { L, a, b: b_, C, H };
}

function oklabToLinearSrgb(L, a, b) {
  const l_ = L + 0.3963377774 * a + 0.2158037573 * b;
  const m_ = L - 0.1055613458 * a - 0.0638541728 * b;
  const s_ = L - 0.0894841775 * a - 1.291485548 * b;
  const l = l_ * l_ * l_, m = m_ * m_ * m_, s = s_ * s_ * s_;
  return {
    r: +4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    g: -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    b: -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s,
  };
}

function inGamut(r, g, b) {
  return r >= -0.0005 && r <= 1.0005 && g >= -0.0005 && g <= 1.0005 && b >= -0.0005 && b <= 1.0005;
}

function oklchToHex(L, C, H) {
  const rad = (H * Math.PI) / 180;
  let cTry = C;
  let rgb = null;
  for (let i = 0; i < 24; i += 1) {
    const candidate = oklabToLinearSrgb(L, cTry * Math.cos(rad), cTry * Math.sin(rad));
    if (inGamut(candidate.r, candidate.g, candidate.b)) { rgb = candidate; break; }
    cTry *= 0.9;
  }
  if (!rgb) rgb = oklabToLinearSrgb(L, 0, 0);
  const toByte = (v) => Math.round(linearToSrgb(v) * 255).toString(16).padStart(2, "0");
  return "#" + toByte(rgb.r) + toByte(rgb.g) + toByte(rgb.b);
}

function hexToOklch(hex) {
  const { r, g, b } = hexToLinearRgb(hex);
  return linearSrgbToOklab(r, g, b);
}

function computeApcaLc(textHex, bgHex) {
  const t = hexToLinearRgb(textHex);
  const b = hexToLinearRgb(bgHex);
  const lum = (c) => 0.2126729 * clamp(c.r, 0, 1) + 0.7151522 * clamp(c.g, 0, 1) + 0.072175 * clamp(c.b, 0, 1);
  const sc = (y) => (y > 0.022 ? y : y + Math.pow(0.022 - y, 1.414));
  const ty = sc(lum(t)), by = sc(lum(b));
  if (Math.abs(by - ty) < 0.0005) return 0;
  if (by > ty) {
    const s = (Math.pow(by, 0.56) - Math.pow(ty, 0.57)) * 1.14;
    return s < 0.1 ? 0 : (s - 0.027) * 100;
  }
  const s = (Math.pow(by, 0.65) - Math.pow(ty, 0.62)) * 1.14;
  return s > -0.1 ? 0 : (s + 0.027) * 100;
}

export function parseColorSpec(spec) {
  if (!spec) return null;
  const s = spec.trim().toLowerCase();
  if (s === "mono" || s === "achromatic" || s === "neutral") {
    const L = 0.25, C = 0.01, H = 0;
    return { L, C, H, hex: oklchToHex(L, C, H), hueOnly: false, exactHex: false };
  }
  if (NAMED_HUES[s] !== undefined) {
    const L = 0.56, C = 0.18, H = NAMED_HUES[s];
    return { L, C, H, hex: oklchToHex(L, C, H), hueOnly: true, exactHex: false };
  }
  const hueMatch = /^hue\s*:\s*(-?\d+(?:\.\d+)?)$/.exec(s);
  if (hueMatch) {
    const L = 0.56, C = 0.18, H = wrapHue(Number(hueMatch[1]));
    return { L, C, H, hex: oklchToHex(L, C, H), hueOnly: true, exactHex: false };
  }
  const oklchMatch = /^oklch\(\s*([0-9.]+)\s+([0-9.]+)\s+(-?[0-9.]+)\s*\)$/.exec(s);
  if (oklchMatch) {
    const L = clamp(Number(oklchMatch[1]), 0.05, 0.98);
    const C = clamp(Number(oklchMatch[2]), 0, 0.37);
    const H = wrapHue(Number(oklchMatch[3]));
    return { L, C, H, hex: oklchToHex(L, C, H), hueOnly: false, exactHex: true };
  }
  const hexMatch = /^#?([0-9a-f]{3}|[0-9a-f]{6})$/.exec(s);
  if (hexMatch) {
    let hex = hexMatch[1];
    if (hex.length === 3) hex = hex.split("").map((ch) => ch + ch).join("");
    const fullHex = "#" + hex;
    const ok = hexToOklch(fullHex);
    return { ...ok, hex: fullHex, hueOnly: false, exactHex: true };
  }
  throw new Error(`Unsupported color format: "${spec}". Use HEX (#d94f30), oklch(L C H), hue:deg, or color name.`);
}

function hueDistanceDeg(h1, h2) {
  const d = Math.abs(h1 - h2) % 360;
  return d > 180 ? 360 - d : d;
}

function colorDistance(target, candidateHex) {
  const c = hexToOklch(candidateHex);
  const dH = hueDistanceDeg(target.H, c.H) / 180; // 0..1
  if (target.hueOnly) return dH;
  const dL = Math.abs(target.L - c.L);
  const dC = Math.abs(target.C - c.C) / 0.37;
  return dH * 1.4 + dL * 0.7 + dC * 0.5;
}

export function drawCatalogPalette(options = {}) {
  const styleSig = options.style ? STYLE_SIGNATURE_COLORS[options.style] || null : null;
  const effectiveMain = options.main || (styleSig ? styleSig.main : null);
  const effectiveSub = options.sub || (styleSig ? styleSig.sub : null);
  const effectivePolarity = options.polarity || (styleSig ? styleSig.polarity : null);
  const mainSpec = parseColorSpec(effectiveMain);
  const subSpec = parseColorSpec(effectiveSub);
  const topK = Math.max(1, Number(options.topK) || 8);
  const replace = options.noReplace ? false : true;

  let modeLabel = "完全抽選";
  if (mainSpec && subSpec) modeLabel = "メイン＋サブカラー限定抽選";
  else if (mainSpec) modeLabel = "メインカラー限定抽選";
  else if (subSpec) modeLabel = "サブカラー限定抽選";

  let pool = PALETTE_CATALOG;
  if (effectivePolarity) {
    const polFiltered = pool.filter((p) => p.polarity === effectivePolarity.toLowerCase());
    if (polFiltered.length) pool = polFiltered;
  }
  if (options.excludeIds && options.excludeIds.size) {
    const filtered = pool.filter((p) => !options.excludeIds.has(p.id));
    if (filtered.length) pool = filtered;
  }

  let picked;
  let candidatePoolSize = pool.length;
  if (!mainSpec && !subSpec) {
    picked = choice(pool);
  } else {
    const scored = pool.map((p) => {
      let dist = 0;
      if (mainSpec) dist += colorDistance(mainSpec, p.primary);
      if (subSpec) dist += colorDistance(subSpec, p.secondary);
      return { p, dist };
    });
    scored.sort((a, b) => a.dist - b.dist);
    const shortlisted = scored.slice(0, Math.min(topK, scored.length));
    candidatePoolSize = shortlisted.length;
    picked = choice(shortlisted).p;
  }

  // Substitute specified colors into the drawn harmonious palette
  let finalPrimary = picked.primary;
  let finalSecondary = picked.secondary;
  if (replace && mainSpec) {
    finalPrimary = mainSpec.exactHex ? mainSpec.hex : oklchToHex(hexToOklch(picked.primary).L, hexToOklch(picked.primary).C, mainSpec.H);
  }
  if (replace && subSpec) {
    finalSecondary = subSpec.exactHex ? subSpec.hex : oklchToHex(hexToOklch(picked.secondary).L, hexToOklch(picked.secondary).C, subSpec.H);
  }

  const surfOk = hexToOklch(picked.surface);
  const inkOk = hexToOklch(picked.ink);
  const surfChroma = surfOk.C < 0.002 ? 0 : surfOk.C + 0.004;
  const surfaceElevatedHex = oklchToHex(
    picked.polarity === "light" ? clamp(surfOk.L - 0.035, 0.05, 0.98) : clamp(surfOk.L + 0.055, 0.05, 0.98),
    surfChroma,
    surfOk.H
  );
  const inkMutedHex = oklchToHex(
    picked.polarity === "light" ? 0.42 : 0.74,
    inkOk.C < 0.002 ? 0 : 0.012,
    inkOk.H
  );
  const borderHex = oklchToHex(
    picked.polarity === "light" ? 0.82 : 0.28,
    surfOk.C < 0.002 ? 0 : 0.015,
    surfOk.H
  );

  const decorate = (role, hex) => {
    const ok = hexToOklch(hex);
    const apca = Number(Math.abs(computeApcaLc(hex, picked.surface)).toFixed(1));
    return {
      role,
      hex,
      oklch: `oklch(${ok.L.toFixed(3)} ${ok.C.toFixed(3)} ${Math.round(ok.H)})`,
      apcaVsSurface: apca,
    };
  };

  const tokens = {
    surface: decorate("surface", picked.surface),
    surfaceElevated: decorate("surfaceElevated", surfaceElevatedHex),
    ink: decorate("ink", picked.ink),
    inkMuted: decorate("inkMuted", inkMutedHex),
    primary: decorate("primary", finalPrimary),
    secondary: decorate("secondary", finalSecondary),
    tertiary: decorate("tertiary", picked.tertiary),
    border: decorate("border", borderHex),
  };

  const warnings = [];
  if (tokens.primary.apcaVsSurface < 45) warnings.push(`primary APCA |Lc|=${tokens.primary.apcaVsSurface} (< 45)`);
  if (tokens.secondary.apcaVsSurface < 45) warnings.push(`secondary APCA |Lc|=${tokens.secondary.apcaVsSurface} (< 45)`);

  return {
    mode: styleSig ? `スタイル連動抽選 (${options.style} / ${modeLabel})` : modeLabel,
    style: options.style || null,
    catalogSize: PALETTE_CATALOG.length,
    candidatePoolSize,
    sourcePaletteId: picked.id,
    replaced: { main: Boolean(replace && mainSpec), sub: Boolean(replace && subSpec) },
    polarity: picked.polarity,
    warnings,
    tokens,
  };
}

function parseArgs(argv) {
  const args = { style: null, main: null, sub: null, polarity: null, topK: 8, noReplace: false, count: 1, json: false };
  for (let i = 2; i < argv.length; i += 1) {
    const a = argv[i];
    if (a === "--style") args.style = argv[++i];
    else if (a === "--main" || a === "--primary") args.main = argv[++i];
    else if (a === "--sub" || a === "--secondary") args.sub = argv[++i];
    else if (a === "--polarity") args.polarity = argv[++i];
    else if (a === "--top-k") args.topK = Number(argv[++i]) || 8;
    else if (a === "--no-replace") args.noReplace = true;
    else if (a === "--count") args.count = Math.max(1, Number(argv[++i]) || 1);
    else if (a === "--json") args.json = true;
  }
  return args;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const args = parseArgs(process.argv);
  const results = [];
  for (let i = 0; i < args.count; i += 1) {
    results.push(drawCatalogPalette(args));
  }
  if (args.json) {
    console.log(JSON.stringify(args.count === 1 ? results[0] : results, null, 2));
  } else {
    results.forEach((res, idx) => {
      console.log(args.count > 1 ? `=== 配色抽選結果 #${idx + 1} ===` : "=== 配色抽選結果 ===");
      console.log(`モード     : ${res.mode} (カタログ ${res.catalogSize}件 → 候補 ${res.candidatePoolSize}件から ${res.sourcePaletteId} を抽選)`);
      console.log(`極性       : ${res.polarity}`);
      if (res.warnings.length) console.log(`注意       : ${res.warnings.join(", ")}`);
      for (const t of Object.values(res.tokens)) {
        const apcaNote = t.role === "surface" ? "" : ` | APCA |Lc|=${t.apcaVsSurface}`;
        console.log(`  ${t.role.padEnd(15)}: ${t.hex}  ${t.oklch}${apcaNote}`);
      }
      console.log("");
    });
  }
}

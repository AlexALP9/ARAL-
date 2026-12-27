(()=>{
'use strict';
const OFFICIAL='https://msdspds.aral.com/';
const B2C='https://centravtomasel.ru/search?pcode=aral';
const BACKUP=[{"internal_id":"ARAL-001","commercial_name":"Aral BlueTronic II 10W-40","category":"PKW","sae":"10W-40","variants":[{"sku":"15F073","volume":"208 L","image":"../media/01_products/ARAL-001/ARAL-001_15F073_208L.jpg"},{"sku":"15F076","volume":"1 L","image":"../media/01_products/ARAL-001/ARAL-001_15F076_1L.jpg"},{"sku":"15F078","volume":"4 L","image":"../media/01_products/ARAL-001/ARAL-001_15F078_4L.jpg"},{"sku":"15F471","volume":"5 L","image":"../media/01_products/ARAL-001/ARAL-001_15F471_5L.jpg"}],"content":{},"technical":{}},{"internal_id":"ARAL-002","commercial_name":"Aral EcoTronic F 5W-20","category":"PKW","sae":"5W-20","variants":[{"sku":"25094","volume":"4 L","image":"../media/01_products/ARAL-002/ARAL-002_25094_4L.jpg"}],"content":{},"technical":{}},{"internal_id":"ARAL-003","commercial_name":"Aral HighTronic 5W-40","category":"PKW","sae":"5W-40","variants":[{"sku":"20637","volume":"1 L","image":"../media/01_products/ARAL-003/ARAL-003_20637_1L.jpg"},{"sku":"20632","volume":"208 L","image":"../media/01_products/ARAL-003/ARAL-003_20632_208L.jpg"},{"sku":"20634","volume":"4 L","image":"../media/01_products/ARAL-003/ARAL-003_20634_4L.jpg"},{"sku":"20635","volume":"5 L","image":"../media/01_products/ARAL-003/ARAL-003_20635_5L.jpg"}],"content":{},"technical":{}},{"internal_id":"ARAL-004","commercial_name":"Aral HighTronic F 5W-30","category":"PKW","sae":"5W-30","variants":[{"sku":"10332","volume":"1 L","image":"../media/01_products/ARAL-004/ARAL-004_10332_1L.jpg"},{"sku":"10333","volume":"208 L","image":"../media/01_products/ARAL-004/ARAL-004_10333_208L.jpg"},{"sku":"10334","volume":"4 L","image":"../media/01_products/ARAL-004/ARAL-004_10334_4L.jpg"}],"content":{},"technical":{}},{"internal_id":"ARAL-005","commercial_name":"Aral HighTronic J 5W-30","category":"PKW","sae":"5W-30","variants":[{"sku":"20198","volume":"1 L","image":"../media/01_products/ARAL-005/ARAL-005_20198_1L.jpg"},{"sku":"20190","volume":"208 L","image":"../media/01_products/ARAL-005/ARAL-005_20190_208L.jpg"},{"sku":"20194","volume":"4 L","image":"../media/01_products/ARAL-005/ARAL-005_20194_4L.jpg"},{"sku":"20191","volume":"60 L","image":"../media/01_products/ARAL-005/ARAL-005_20191_60L.jpg"}],"content":{},"technical":{}},{"internal_id":"ARAL-006","commercial_name":"Aral HighTronic M 5W-40","category":"PKW","sae":"5W-40","variants":[{"sku":"21407","volume":"1 L","image":"../media/01_products/ARAL-006/ARAL-006_21407_1L.jpg"},{"sku":"156EC2","volume":"208 L","image":"../media/01_products/ARAL-006/ARAL-006_156EC2_208L.jpg"},{"sku":"21404","volume":"4 L","image":"../media/01_products/ARAL-006/ARAL-006_21404_4L.jpg"}],"content":{},"technical":{}},{"internal_id":"ARAL-007","commercial_name":"Aral HighTronic R 5W-30","category":"PKW","sae":"5W-30","variants":[{"sku":"16008","volume":"1 L","image":"../media/01_products/ARAL-007/ARAL-007_16008_1L.jpg"},{"sku":"16004","volume":"4 L","image":"../media/01_products/ARAL-007/ARAL-007_16004_4L.jpg"}],"content":{},"technical":{}},{"internal_id":"ARAL-008","commercial_name":"Aral SuperTronic E 0W-30","category":"PKW","sae":"0W-30","variants":[{"sku":"10508","volume":"1 L","image":"../media/01_products/ARAL-008/ARAL-008_10508_1L.jpg"},{"sku":"10502","volume":"208 L","image":"../media/01_products/ARAL-008/ARAL-008_10502_208L.jpg"},{"sku":"10504","volume":"4 L","image":"../media/01_products/ARAL-008/ARAL-008_10504_4L.jpg"}],"content":{},"technical":{}},{"internal_id":"ARAL-009","commercial_name":"Aral SuperTronic G 0W-40","category":"PKW","sae":"0W-40","variants":[{"sku":"15A8A","volume":"1 L","image":"../media/01_products/ARAL-009/ARAL-009_15A8A_1L.jpg"},{"sku":"15A8AD","volume":"4 L","image":"../media/01_products/ARAL-009/ARAL-009_15A8AD_4L.jpg"}],"content":{},"technical":{}},{"internal_id":"ARAL-010","commercial_name":"Aral SuperTronic K 5W-30","category":"PKW","sae":"5W-30","variants":[{"sku":"15DBCC","volume":"1 L","image":"../media/01_products/ARAL-010/ARAL-010_15DBCC_1L.jpg"},{"sku":"15DBC5","volume":"20 L","image":"../media/01_products/ARAL-010/ARAL-010_15DBC5_20L.jpg"},{"sku":"15DBCE","volume":"4 L","image":"../media/01_products/ARAL-010/ARAL-010_15DBCE_4L.jpg"},{"sku":"15F477","volume":"5 L","image":"../media/01_products/ARAL-010/ARAL-010_15F477_5L.jpg"}],"content":{},"technical":{}},{"internal_id":"ARAL-011","commercial_name":"Aral SuperTronic Longlife III 0W-30","category":"PKW","sae":"0W-30","variants":[{"sku":"15F474","volume":"1 L","image":"../media/01_products/ARAL-011/ARAL-011_15F474_1L-supplied.png"},{"sku":"160EC7","volume":"5 L","image":"../media/01_products/ARAL-011/ARAL-011_160EC7_5L.jpg"}],"content":{},"technical":{}},{"internal_id":"ARAL-012","commercial_name":"Aral SuperTronic Longlife IV FE 0W-20","category":"PKW","sae":"0W-20","variants":[{"sku":"15F45F","volume":"1 L","image":"../media/01_products/ARAL-012/ARAL-012_15F45F_1L.png"},{"sku":"15F460","volume":"5 L","image":"../media/01_products/ARAL-012/ARAL-012_15F460_5L.png"}],"content":{},"technical":{}},{"internal_id":"ARAL-013","commercial_name":"Aral MegaTurboral 10W-40","category":"Truck","sae":"10W-40","variants":[{"sku":"23937","volume":"208 L","image":"../media/01_products/ARAL-013/ARAL-013_23937_208L.jpg"},{"sku":"13932","volume":"20 L","image":"../media/01_products/ARAL-013/ARAL-013_13932_20L.jpg"},{"sku":"10625","volume":"5 L","image":"../media/01_products/ARAL-013/ARAL-013_10625_5L.png"}],"content":{},"technical":{}},{"internal_id":"ARAL-014","commercial_name":"Aral MegaTurboral LA 10W-40","category":"Truck","sae":"10W-40","variants":[{"sku":"1620","volume":"20 L","image":"../media/01_products/ARAL-014/ARAL-014_1620_20L.jpg"},{"sku":"11289","volume":"208 L","image":"../media/01_products/ARAL-014/ARAL-014_11289_208L.jpg"}],"content":{},"technical":{}},{"internal_id":"ARAL-015","commercial_name":"Aral ExtraTurboral SAE 10W-40","category":"Truck","sae":"10W-40","variants":[{"sku":"11190","volume":"208 L","image":"../media/01_products/ARAL-015/ARAL-015_11190_208L.jpg"},{"sku":"22003","volume":"20 L","image":"../media/01_products/ARAL-015/ARAL-015_22003_20L.png"},{"sku":"22004","volume":"5 L","image":"../media/01_products/ARAL-015/ARAL-015_22004_5L-approved.webp"},{"sku":"2682","volume":"60 L","image":"../media/01_products/ARAL-015/ARAL-015_2682_60L.jpg"}],"content":{},"technical":{}},{"internal_id":"ARAL-016","commercial_name":"Aral масло Turboral (Plus) 15W-40","category":"Truck","sae":"15W-40","variants":[{"sku":"22119","volume":"208 L","image":"../media/01_products/ARAL-016/ARAL-016_22119_208L.jpg"},{"sku":"11281","volume":"20 L","image":"../media/01_products/ARAL-016/ARAL-016_11281_20L-approved.webp"},{"sku":"14047","volume":"60 L","image":"../media/01_products/ARAL-016/ARAL-016_14047_60L.jpg"}],"content":{},"technical":{}},{"internal_id":"ARAL-017","commercial_name":"Aral Silikatfrei G12","category":"Coolant","sae":null,"variants":[{"sku":"90837","volume":"1 L","image":"../media/01_products/ARAL-017/ARAL-017_90837_1L.jpg"}],"content":{},"technical":{}}];
const BUY_LINKS={"ARAL-001":"https://skladspk.ru/search?source=text_search&psearchid=K%2BM0LaUDdFZ%2F%2Favyeo4kP6tWKkgqSsxLyUvMTVWyUnIMcvRR0oGJleYmpRYBRQ1N3QzMzZRqAVhaDio%3D","ARAL-002":"https://skladspk.ru/search?source=text_search&psearchid=9A3gLQVzWp8WvzjQrgzv6atWKkgqSsxLyUvMTVWyUnIMcvRR0oGJleYmpRYBRY1MDSzNlWoBSiAN6A%3D%3D","ARAL-003":"https://skladspk.ru/search?source=text_search&psearchid=gxn7eeP4cDNbuLk%2F%2Bk%2Fd%2FatWKkgqSsxLyUvMTVWyUnIMcvRR0oGJleYmpRYBRY0MzIzNlWoBSggN4w%3D%3D","ARAL-004":"https://skladspk.ru/search?source=text_search&psearchid=aXdugjpTn%2BaMYnR0Vbe8T6tWKkgqSsxLyUvMTVWyUnIMcvRR0oGJleYmpRYBRQ0NjI2NlGoBSeMN2g%3D%3D","ARAL-005":"https://skladspk.ru/search?source=text_search&psearchid=TFIhE7395Rr5CjL%2FrFBKRatWKkgqSsxLyUvMTVWyUnIMcvRR0oGJleYmpRYBRY0MDC0tlGoBSgoN5Q%3D%3D","ARAL-006":"https://skladspk.ru/search?source=text_search&psearchid=Vd1tIPpAhuGVRoXBLuhA96tWKkgqSsxLyUvMTVWyUnIMcvRR0oGJleYmpRYBRY0MTQzMlWoBSfgN3w%3D%3D","ARAL-007":"https://skladspk.ru/search?source=text_search&psearchid=Wo3%2B9xuCkuJi4eM%2FGuvEAatWKkgqSsxLyUvMTVWyUnIMcvRR0oGJleYmpRYBRQ3NDAwslGoBSf4N4A%3D%3D","ARAL-008":"https://skladspk.ru/search?source=text_search&psearchid=eHC6hS%2BFD%2FoxWbBMgVCn96tWKkgqSsxLyUvMTVWyUnIMcvRR0oGJleYmpRYBRQ0NTA0slGoBSfMN3w%3D%3D","ARAL-009":"https://skladspk.ru/search?source=text_search&psearchid=EUfc90X02tEyHp%2Bc%2FItZjKtWKkgqSsxLyUvMTVWyUnIMcvRR0oGJleYmpRYBRQ1NHS0clWoBSogOAQ%3D%3D","ARAL-010":"https://skladspk.ru/search?source=text_search&psearchid=rgMeDElE5I6kaQ71VGyttqtWKkgqSsxLyUvMTVWyUnIMcvRR0oGJleYmpRYBRQ1NXZycnZVqAVj%2FDlM%3D","ARAL-011":"https://skladspk.ru/search?source=text_search&psearchid=ATxbmKsJajJpL78BfIjMwKtWKkgqSsxLyUvMTVWyUnIMcvRR0oGJleYmpRYBRQ1N3UzMTZRqAVhoDiw%3D&selectLinkName=availability&selectSortDirection=1","ARAL-012":"https://skladspk.ru/search?source=text_search&psearchid=pSvSI0zMIAztu6CR5TP6eatWKkgqSsxLyUvMTVWyUnIMcvRR0oGJleYmpRYBRQ1N3UxM3ZRqAViWDjw%3D","ARAL-013":"https://skladspk.ru/search?source=text_search&psearchid=NgXafZHAMhbgZ3tiWa4TvKtWKkgqSsxLyUvMTVWyUnIMcvRR0oGJleYmpRYBRQ0NzIxMlWoBSfcN3w%3D%3D","ARAL-014":"https://skladspk.ru/search?psearchid=ngxX0DgL%2BuU4ihO95VyRWatWKkgqSsxLyUvMTVWyUnIMcvRR0oGJleYmpRYBRQ2NLc1MlWoBSigN6Q%3D%3D","ARAL-015":"https://skladspk.ru/search?psearchid=mFgS%2BUGRfUEEpiMU3SGqwatWKkgqSsxLyUvMTVWyUnIMcvRR0oGJleYmpRYBRQ0NDS0NlGoBSfEN3Q%3D%3D","ARAL-016":"https://skladspk.ru/search?source=text_search&psearchid=GMGYLnaHHLAgjc6rumZEBatWKkgqSsxLyUvMTVWyUnIMcvRR0oGJleYmpRYBRY2MDA0tlWoBSfkN4A%3D%3D"};
// Two images are not publication-ready in the supplied approved-photo register.
// Offline verified public catalog subset: product/SKU from original HTML; specifications from main catalog.json (read-only).
const PUBLIC_PERFORMANCE={"ARAL-001":{"api":["SP"],"acea":["A3/B4"],"official_approvals":["MB-Approval 229.3"],"meets":["Meets - Fiat 9.55535-D2"],"performance_levels":["VW 5 01 01 / 505 00"]},"ARAL-002":{"api":["SN"],"meets":["Meets - Ford WSS-M2C948-B"],"application_references":["Ford WSS-M2C913-B","Ford WSS-M2C913-C","Ford WSS-M2C925-B"],"other":["ILSAC GF-5"]},"ARAL-003":{"api":["CF","SN"],"acea":["C3"],"official_approvals":["MB-Approval 229.31/ 229.51"],"meets":["Meets Fiat 9.55535-S2, Ford WSS-M2C917-A, MB-226.5"],"performance_levels":["GMdexos2™ supersedes GM-LL-B-025 and GM-LL-A-025","OPEL OV 040 1547-D40","Porsche A40","Renault RN 0700 / RN 0710","VW 505 00/ 505 01"]},"ARAL-004":{"api":["SP","CF"],"acea":["A5/B5"],"meets":["Meets Ford WSS-M2C913-A/ B/ C/ D"],"recommended_for":["Ford diesel engines"],"application_references":["ACEA A1/B1; ACEA A5/B5; Ford, Volvo, Jaguar, Land Rover"],"other":["ILSAC GF-6"]},"ARAL-005":{"acea":["C2"],"official_approvals":["PSA Approval B71 2290"],"meets":["Meets Fiat 9.55535-S1"],"application_references":["Бензиновые и дизельные двигатели; сажевые фильтры"]},"ARAL-006":{"api":["SP"],"acea":["A3/B4"],"official_approvals":["MB-Approval 226.5/ 229.3/ 229.5"],"application_references":["Mercedes-Benz; AMG; Brabus; VW"],"performance_levels":["BMW Longlife-01","Porsche A40","Renault RN 0700 / RN 0710","VW 502 00/ 505 00"]},"ARAL-007":{"acea":["C4"],"official_approvals":["MB-Approval 226.51"],"application_references":["ACEA C4; Renault; DPF"],"performance_levels":["Renault RN 0720"]},"ARAL-008":{},"ARAL-009":{"api":["SQ"],"acea":["A3/B4"],"official_approvals":["MB-Approval 229.5"],"meets":["Fulfils the technical requirements of MB 229.3"],"application_references":["ACEA A3/B3; ACEA A3/B4; API SQ"],"performance_levels":["BMW Longlife-01","Porsche A40","Renault RN 0700 / RN 0710","VW 502 00 / 505 00"]},"ARAL-010":{"api":["SQ"],"acea":["C3"],"official_approvals":["MB-Approval 229.51/ 229.52"],"meets":["Fulfils technical requirement of MB 229.31"],"application_references":["VW; Audi; SEAT; Skoda; Mercedes-Benz; BMW"],"performance_levels":["BMW Longlife-04","OPEL OV 040 1547 - D30/ G30","Porsche C30","Renault RN 0700 / RN 0710","VW 504 00/ 507 00"]},"ARAL-011":{"official_approvals":["MB-Approval 229.31/ 229.51/ 229.52","Porsche C30","VW 504 00/ 507 00"],"performance_levels":["BMW Longlife-04"]},"ARAL-012":{"api":["SQ"],"acea":["C5","C6"],"official_approvals":["MB-Approval 229.71/ 229.72"],"meets":["Fulfills the technical requirement of BMW Longlife-14 FE+"],"application_references":["ACEA C5/C6; SAE 0W-20"],"performance_levels":["BMW Longlife-17 FE+","Porsche C20","VW 508 00/ 509 00"],"other":["ILSAC GF-7"]},"ARAL-013":{"api":["CI-4"],"acea":["E4","E7"],"performance_levels":["Cummins CES 20077, CES 20078","DDC Powerguard 93K215","Deutz DQC III-18","DTFR 15B120","Mack EO-N","MAN M 3277","MTU Oil Category 3","RVI RLD-2","Volvo VDS-3"],"other":["JASO DH-1"]},"ARAL-014":{"api":["CJ-4"],"acea":["E6","E7","E8","E9","E11"],"meets":["Meets requirements of- MAN M 3271-1, M 3477"],"recommended_for":["For Iveco trucks requiring ACEA E6, E7, E8, E9, E11","For DAF trucks requiring ACEA E6, E7, E8, E9, E11"],"performance_levels":["CAT ECF-3","Cummins CES 20081","Deutz DQC IV-18 LA","DTFR 15C110","Mack EO-O Premium Plus, EOS-4.5","MTU Oil Category 3.1","RVI RLD-3","Volvo CNG, VDS-4.5"],"other":["JASO DH-2"]},"ARAL-015":{"api":["CI-4","SL"],"acea":["E7"],"meets":["Meets requirements of MAN M 3275-1"],"performance_levels":["CAT ECF-2","Cummins CES 20077, CES 20078","DDC Powerguard 93K215","Deutz DQC III-18","DTFR 15B110","Mack EO-M Plus, EO-N","MTU Oil Category 2","RVI RLD-2","Volvo VDS-3"]},"ARAL-016":{"api":["CI-4","SL"],"acea":["E7"],"meets":["Meets requirements of MAN M 3275-1"],"performance_levels":["CAT ECF-2","Cummins CES 20077, CES 20078","DDC Powerguard 93K215","Deutz DQC III-18","DTFR 15B110","Mack EO-M Plus EO-N","MTU Oil Category 2","RVI RLD-2","Volvo VDS-3"]},"ARAL-017":{}};
const PUBLIC_DESCRIPTIONS={};
const PUBLIC_APPLICATIONS={};
function seriesOf(p){return ['BlueTronic','EcoTronic','HighTronic','SuperTronic','MegaTurboral','ExtraTurboral','Turboral','Silikatfrei'].find(s=>p.commercial_name.toLowerCase().includes(s.toLowerCase()))||'Прочие'}
function terms(p,k){return (p.technical?.performance?.[k]||[]).map(x=>typeof x==='string'?x:x.text).filter(Boolean)}
// РЕДАКЦИЯ 07: новые тексты для ОЦЕНКИ пользователем. Оригинальные PUBLIC CATALOG / MASTER не затрагиваются.
const DRAFT_PDP_TEXTS={"ARAL-001":{"description":"Моторное масло, изготовленное с применением Aral Synth Technology. Обладает противоизносными свойствами и способствует поддержанию чистоты двигателя."},"ARAL-002":{"description":"Высокоэффективное моторное масло с технологией Aral Synthetic-Technology. Производитель отмечает защиту от износа, характеристики холодного пуска и потенциал снижения расхода топлива."},"ARAL-003":{"description":"Высокоэффективное моторное масло на основе Aral Synthetic Technology с малозольными присадками. Производитель отмечает противоизносные свойства и эксплуатационные характеристики для сложных условий работы двигателя."},"ARAL-004":{"description":"Высокоэффективное моторное масло на основе Aral Synthetic Technology. Производитель отмечает термическую и окислительную стабильность, защиту от износа и потенциал экономии топлива."},"ARAL-005":{"description":"Современное малозольное моторное масло на основе Aral Synthetic-Technology для бензиновых и дизельных двигателей. Рецептура направлена на уменьшение зольных отложений и поддержку систем очистки отработавших газов."},"ARAL-006":{"description":"Высокоэффективное моторное масло с технологией Aral Synth Technology. Технический паспорт отмечает защитные свойства в различных условиях эксплуатации, включая холодный запуск."},"ARAL-007":{"description":"Современное малозольное моторное масло с технологией Aral Synth-Technology. Способствует поддержанию эффективности и ресурса систем очистки отработавших газов, включая дизельные сажевые фильтры."},"ARAL-009":{"description":"Высокоэффективное моторное масло на основе синтетической технологии. Производитель отмечает противоизносные свойства и потенциал снижения расхода топлива и масла."},"ARAL-010":{"description":"Высокоэффективное моторное масло с технологией Aral Low SAPS для поддержки работоспособности дизельных сажевых фильтров. Производитель отмечает противоизносные свойства и потенциал повышения топливной экономичности."},"ARAL-011":{"description":"Моторное масло с технологией Aral Low SAPS, направленной на защиту от износа, поддержание чистоты двигателя и работоспособности дизельных сажевых фильтров."},"ARAL-012":{"description":"Высокоэффективное моторное масло для бензиновых и дизельных двигателей. Производитель отмечает защиту от износа, свойства при низких температурах и потенциал снижения расхода топлива и масла."},"ARAL-013":{"description":"Моторное масло для высоконагруженных дизельных двигателей коммерческого транспорта, изготовленное по Aral Synthese-Technologie с присадками XMF®. Производитель отмечает защиту от износа благодаря устойчивой масляной плёнке при высоких температурах и нагрузках, а также хорошие характеристики холодного пуска.","application":"Для дизельных двигателей коммерческого транспорта. Подбор масла и интервал замены определяются требованиями изготовителя техники к вязкости, спецификациям и обслуживанию."},"ARAL-014":{"description":"Моторное масло Low SAPS для высоконагруженных дизельных двигателей. Производитель отмечает защиту от отложений и сажи, а также поддержку работоспособности систем очистки выхлопа."},"ARAL-015":{"description":"Моторное масло с хорошими характеристиками холодного пуска и быстрой подачей масла к деталям двигателя. Производитель отмечает защиту от низкотемпературных и сажевых отложений."},"ARAL-016":{"description":"Моторное масло на минеральной основе с пакетом присадок для коммерческой техники. Производитель отмечает поддержание чистоты двигателя, удержание сажи во взвешенном состоянии и уменьшение отложений в тяжёлых условиях эксплуатации."}};
for(const [id,item] of Object.entries(DRAFT_PDP_TEXTS)) {
  if(item.description) PUBLIC_DESCRIPTIONS[id]=item.description;
  if(item.application) PUBLIC_APPLICATIONS[id]=item.application;
}
// ARAL-001 MB-Approval 229.3 is a genuine manufacturer approval in the 2025-11-03 official German PDS; catalog.json is authoritative.
// Точное сопоставление будущих ИМЁН с исходниками Google Drive, без автоматической публикации PDF.
// Архивная China SDS ARAL-005 намеренно отсутствует в активной карте.
const DOCUMENT_SOURCE_MAP=Object.freeze({"ARAL-001":{"pds":{"target":"ARAL-001_PDS.pdf","local_url":"../docs/products/ARAL-001/ARAL-001_PDS.pdf","source_name":"wepp-dcrgw2.pdf"},"sds":{"target":"ARAL-001_SDS.pdf","local_url":"../docs/products/ARAL-001/ARAL-001_SDS.pdf","source_name":"3312743.pdf"}},"ARAL-002":{"pds":{"target":"ARAL-002_PDS.pdf","local_url":"../docs/products/ARAL-002/ARAL-002_PDS.pdf","source_name":"Aral EcoTronic F 5W-20 — PDS.pdf"},"sds":{"target":"ARAL-002_SDS.pdf","local_url":"../docs/products/ARAL-002/ARAL-002_SDS.pdf","source_name":"3099885.pdf"}},"ARAL-003":{"pds":{"target":"ARAL-003_PDS.pdf","local_url":"../docs/products/ARAL-003/ARAL-003_PDS.pdf","source_name":"wepp-dav4bq.pdf"},"sds":{"target":"ARAL-003_SDS.pdf","local_url":"../docs/products/ARAL-003/ARAL-003_SDS.pdf","source_name":"3322935.pdf"}},"ARAL-004":{"pds":{"target":"ARAL-004_PDS.pdf","local_url":"../docs/products/ARAL-004/ARAL-004_PDS.pdf","source_name":"wepp-dejrb4.pdf"},"sds":{"target":"ARAL-004_SDS.pdf","local_url":"../docs/products/ARAL-004/ARAL-004_SDS.pdf","source_name":"3276387.pdf"}},"ARAL-005":{"pds":{"target":"ARAL-005_PDS.pdf","local_url":"../docs/products/ARAL-005/ARAL-005_PDS.pdf","source_name":"wepp-dea9dl.pdf"},"sds":{"target":"ARAL-005_SDS.pdf","local_url":"../docs/products/ARAL-005/ARAL-005_SDS.pdf","source_name":"ARAL-005_SDS.pdf"}},"ARAL-006":{"pds":{"target":"ARAL-006_PDS.pdf","local_url":"../docs/products/ARAL-006/ARAL-006_PDS.pdf","source_name":"wepp-ch72wf.pdf"},"sds":{"target":"ARAL-006_SDS.pdf","local_url":"../docs/products/ARAL-006/ARAL-006_SDS.pdf","source_name":"3354098.pdf"}},"ARAL-007":{"pds":{"target":"ARAL-007_PDS.pdf","local_url":"../docs/products/ARAL-007/ARAL-007_PDS.pdf","source_name":"wepp-d6fpfv.pdf"},"sds":{"target":"ARAL-007_SDS.pdf","local_url":"../docs/products/ARAL-007/ARAL-007_SDS.pdf","source_name":"3321075.pdf"}},"ARAL-008":{"pds":{"target":"ARAL-008_PDS.pdf","source_name":"wepp-djce7p.pdf"},"sds":{"target":"ARAL-008_SDS.pdf","local_url":"../docs/products/ARAL-008/ARAL-008_SDS.pdf","source_name":"3361629.pdf"}},"ARAL-009":{"pds":{"target":"ARAL-009_PDS.pdf","local_url":"../docs/products/ARAL-009/ARAL-009_PDS.pdf","source_name":"wepp-dh9j8d.pdf"},"sds":{"target":"ARAL-009_SDS.pdf","local_url":"../docs/products/ARAL-009/ARAL-009_SDS.pdf","source_name":"3313307.pdf"}},"ARAL-010":{"pds":{"target":"ARAL-010_PDS.pdf","local_url":"../docs/products/ARAL-010/ARAL-010_PDS.pdf","source_name":"wepp-df3s57.pdf"},"sds":{"target":"ARAL-010_SDS.pdf","local_url":"../docs/products/ARAL-010/ARAL-010_SDS.pdf","source_name":"3356411.pdf"}},"ARAL-011":{"pds":{"target":"ARAL-011_PDS.pdf","local_url":"../docs/products/ARAL-011/ARAL-011_PDS.pdf","source_name":"wepp-dbd8r2.pdf"},"sds":{"target":"ARAL-011_SDS.pdf","local_url":"../docs/products/ARAL-011/ARAL-011_SDS.pdf","source_name":"3294383.pdf"}},"ARAL-012":{"pds":{"target":"ARAL-012_PDS.pdf","local_url":"../docs/products/ARAL-012/ARAL-012_PDS.pdf","source_name":"wepp-d5wgdw.pdf"},"sds":{"target":"ARAL-012_SDS.pdf","local_url":"../docs/products/ARAL-012/ARAL-012_SDS.pdf","source_name":"3354099.pdf"}},"ARAL-013":{"pds":{"target":"ARAL-013_2025-03-25_DE.pdf","source_name":"wepp-d2wkke.pdf","asset":"assets/pds-r12/ARAL-013_2025-03-25_DE.pdf","date":"2025-03-25","language":"DE"},"sds":{"target":"ARAL-013_SDS.pdf","local_url":"../docs/products/ARAL-013/ARAL-013_SDS.pdf","source_name":"3332204.pdf"}},"ARAL-014":{"pds":{"target":"ARAL-014_PDS.pdf","local_url":"../docs/products/ARAL-014/ARAL-014_PDS.pdf","source_name":"wepp-df4cev.pdf"},"sds":{"target":"ARAL-014_SDS.pdf","local_url":"../docs/products/ARAL-014/ARAL-014_SDS.pdf","source_name":"3319928.pdf"}},"ARAL-015":{"pds":{"target":"ARAL-015_PDS.pdf","local_url":"../docs/products/ARAL-015/ARAL-015_PDS.pdf","source_name":"aral_turboral_10w-40_germany_german_pdb_467759.pdf"},"sds":{"target":"ARAL-015_SDS.pdf","local_url":"../docs/products/ARAL-015/ARAL-015_SDS.pdf","source_name":"3278043.pdf"}},"ARAL-016":{"pds":{"target":"ARAL-016_PDS.pdf","source_name":"aral_turboral_15w-40_germany_german_pdb_467736.pdf"},"sds":{"target":"ARAL-016_SDS.pdf","local_url":"../docs/products/ARAL-016/ARAL-016_SDS.pdf","source_name":"Aral Turboral 15W-40 — SDS.pdf"}},"ARAL-017":{"pds":{"target":"ARAL-017_PDS.pdf","source_name":"bpxe-a9q6w8.pdf"},"sds":{"target":"ARAL-017_SDS.pdf","source_name":"Aral Silikatfrei G12 — SDS.pdf"}}});
function updateOfflineData(){for(const p of BACKUP){p.technical={performance:PUBLIC_PERFORMANCE[p.internal_id]||{}};p.content={description:PUBLIC_DESCRIPTIONS[p.internal_id]||'',application:PUBLIC_APPLICATIONS[p.internal_id]||'',advantages:[]}}}
updateOfflineData();
const HELD_PHOTOS=new Set(['22003']);
const SUPPLIED_PHOTOS={"15F474":"../media/01_products/ARAL-011/ARAL-011_15F474_1L-supplied.png"};
const escape=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const names={all:'Все товары',PKW:'Для легковых',Truck:'Грузовые масла',Coolant:'Охлаждение'};
const longNames={PKW:'Масла для легковых автомобилей',Truck:'Масла для грузового транспорта',Coolant:'Охлаждающие жидкости'};
const browser = typeof document !== 'undefined';
const main = browser ? document.getElementById('main') : null;
const legacy = '/pages/products-employer-feedback-r12-preview.html';
const catalog = '/catalog/';
const compare = '/catalog/compare/';
const productPaths = {
 'ARAL-001': '/products/bluetronic-ii-10w-40/',
 'ARAL-002': '/products/ecotronic-f-5w-20/',
 'ARAL-003': '/products/hightronic-5w-40/',
 'ARAL-004': '/products/hightronic-f-5w-30/',
 'ARAL-005': '/products/hightronic-j-5w-30/',
 'ARAL-006': '/products/hightronic-m-5w-40/',
 'ARAL-007': '/products/hightronic-r-5w-30/',
 'ARAL-008': '/products/supertronic-e-0w-30/',
 'ARAL-009': '/products/supertronic-g-0w-40/',
 'ARAL-010': '/products/supertronic-k-5w-30/',
 'ARAL-011': '/products/supertronic-longlife-iii-0w-30/',
 'ARAL-012': '/products/supertronic-longlife-iv-fe-0w-20/',
 'ARAL-013': '/products/megaturboral-10w-40/',
 'ARAL-014': '/products/megaturboral-la-10w-40/',
 'ARAL-015': '/products/extraturboral-10w-40/',
 'ARAL-016': '/products/turboral-plus-15w-40/'
};
const categories = {
 '': {
  path: catalog,
  title: 'Каталог моторных масел ARAL — характеристики и фасовки',
  description: 'Моторные масла ARAL для легковых автомобилей и грузового транспорта. Вязкость, артикулы, спецификации, фасовки и техническая документация.'
 },
 '5W-30': {
  path: '/catalog/5w-30/',
  title: 'Моторные масла ARAL 5W-30 — каталог',
  description: 'Масла ARAL вязкости 5W-30: SuperTronic K, HighTronic F, J и R. Сравните спецификации, фасовки и технические характеристики.'
 },
 '5W-40': {
  path: '/catalog/5w-40/',
  title: 'Моторные масла ARAL 5W-40 — каталог',
  description: 'Aral HighTronic и HighTronic M 5W-40. Технические характеристики, фасовки, спецификации и условия покупки.'
 },
 '0W-20': {
  path: '/catalog/0w-20/',
  title: 'Моторное масло ARAL 0W-20 — выбор, фасовки и артикулы',
  description: 'Как выбрать масло ARAL 0W-20 по требованиям автомобиля. Сверьте API, ACEA и одобрения, найдите артикулы для заказа канистр 1 и 5 л, откройте PDS и SDS.'
 },
 '0W-30': {
  path: '/catalog/0w-30/',
  title: 'Моторные масла ARAL 0W-30 — каталог',
  description: 'Моторные масла Aral SuperTronic E и SuperTronic Longlife III 0W-30. Сравните фасовки, артикулы и опубликованные технические документы.'
 },
 '0W-40': {
  path: '/catalog/0w-40/',
  title: 'Моторные масла ARAL 0W-40 — каталог',
  description: 'Aral SuperTronic G 0W-40 для легковых автомобилей. Спецификации, одобрения, варианты упаковки и документы PDS и SDS.',
  noindex: true
 },
 '10W-40': {
  path: '/catalog/10w-40/',
  title: 'Моторные масла ARAL 10W-40 — каталог',
  description: 'Масла ARAL 10W-40 для легковых автомобилей и грузового транспорта. Сравните BlueTronic II, MegaTurboral, MegaTurboral LA и ExtraTurboral для закупки.'
 },
 '15W-40': {
  path: '/catalog/15w-40/',
  title: 'Моторные масла ARAL 15W-40 — каталог',
  description: 'Масло ARAL Turboral (Plus) 15W-40 для грузового транспорта. Артикулы и фасовки для оптовой заявки, технический паспорт и паспорт безопасности.',
  noindex: true
 },
 '5W-20': {
  path: '/catalog/5w-20/',
  title: 'Моторные масла ARAL 5W-20 — каталог',
  description: 'Aral EcoTronic F 5W-20. Характеристики, соответствие требованиям Ford, фасовки и документы PDS и SDS для проверки при подборе.',
  noindex: true
 }
};
const productHref = id => productPaths[id] || legacy + '#/product/' + encodeURIComponent(id);
const categoryFor = path => Object.keys(categories).find(key => categories[key].path === path);
const catalogHeading = key => key && categories[key]
 ? 'Моторные масла <span class="catalog-sae">' + key + '</span>' : 'Продукция <span>ARAL</span>';
const canonical = path => 'https://araloil.ru' + path;
function productMeta(p) {
 const packs = p.variants.map(v => parseInt(v.volume,10)).sort((a,b) => a-b);
 const facts = ['acea','api'].flatMap(key => {
  const values = terms(p,key);
  if (key === 'api' && p.internal_id === 'ARAL-003') values.sort().reverse();
  return values.length ? [key.toUpperCase() + ' ' + values.join('/')] : [];
 });
 const claims = terms(p,'official_approvals');
 if (claims.length) facts.push(...claims);
 else facts.push(...terms(p,'meets'));
 return {
  title: nameOf(p) + ' — характеристики и фасовки',
  description: 'Моторное масло ' + nameOf(p) + '. ' + (facts.length ? facts.join(', ') + '. ' : '') +
    (packs.length === 1 ? 'Фасовка ' + packs[0] : 'Фасовки ' + packs.slice(0,-1).join(', ') + ' и ' + packs.at(-1)) +
    ' л. Артикулы, PDS и SDS. Оптовая заявка.'
 };
}
let products=BACKUP.filter(p=>p.category!=='Coolant'), activeCat='all', search='', sae='', volume='', acea='', api='', official='', meets='', recommended='', series='', sort='default', selected=[], currentVariant={};
const totalSKU=products.reduce((sum,p)=>sum+p.variants.length,0);
const sitePath = file => file.replace(/^(?:\.\.\/|\/)/,'/');
const pic = v => sitePath(SUPPLIED_PHOTOS[v?.sku] || v?.image || '');
const nameOf=p=>p?.commercial_name||'Товар ARAL';
const startVariant=p=>(p.variants||[]).find(v=>v.volume==='1 L')||(p.variants||[]).reduce((smallest,v)=>!smallest||parseFloat(v.volume)<parseFloat(smallest.volume)?v:smallest,null);
const effectiveVariant=p=>p.variants?.find(v=>v.sku===currentVariant[p.internal_id])||startVariant(p);
const find=id=>products.find(p=>p.internal_id===id);
const fields=o=>Array.isArray(o)?o:[];
const chunks=t=>String(t||'').replace(/[•●]/g,'').split(/[\n]+/).map(x=>x.trim()).filter(Boolean).map(escape).join('<br>');
const toast=(msg)=>{let x=document.getElementById('toast');x.textContent=msg;x.classList.add('show');clearTimeout(window._aralToast);window._aralToast=setTimeout(()=>x.classList.remove('show'),3400)};
function setCompare(id){if(selected.includes(id))selected=selected.filter(a=>a!==id);else{if(selected.length>=4){toast('Можно сравнить не более четырёх продуктов.');return}selected.push(id)}try{localStorage.setItem('aralProductsV13Compare',JSON.stringify(selected))}catch{};updateButtons();updateCompare()}
function updateButtons(){document.querySelectorAll('[data-compare]').forEach(el=>{const yes=selected.includes(el.dataset.compare);el.classList.toggle('selected',yes);el.textContent=yes?'✓ Добавлено':(el.closest('#assortment .product-card, .product-detail .pdp-actions')?'Сравнить':'+ Сравнить')});}
function updateCompare(){document.getElementById('compareCount').textContent=selected.length;const t=document.getElementById('floatingCompare');t.classList.toggle('active',selected.length>0);document.getElementById('floatCount').textContent=selected.length;}
function imgHTML(v,cls='',alt=''){if(HELD_PHOTOS.has(v?.sku))return '<span class="photo-notice" style="display:block">Фото этой фасовки ожидает сверки</span>';return `<img class="${cls}" src="${escape(pic(v))}" alt="${escape(alt)}" loading="lazy" onload="this.parentElement.classList.add('photo-loaded')" onerror="this.style.display='none';this.parentElement.classList.add('image-missing')"><span class="photo-notice"><strong>ARAL</strong><small>Фотография упаковки загружается из GitHub</small></span>`}
function labels(p){let arr=[];if(p.sae)arr.push('SAE '+escape(p.sae));arr.push((p.variants?.length||0)+' фас.');return arr.map(x=>`<span>${x}</span>`).join('')}
function cardBadges(p){
 const arr=KEY_TECH_LABELS[p.internal_id]||[];
 return arr.length?arr.map(x=>`<span>${escape(x)}</span>`).join(''):'<span>Технические данные не опубликованы</span>';
}
function cards(p){
 const v=startVariant(p),is=selected.includes(p.internal_id);
 return `<article class="product-card product-card--minimal" data-product-open="${escape(p.internal_id)}">
 <h3 class="pc-title"><a class="product-link" href="${productHref(p.internal_id)}">${escape(nameOf(p))}</a></h3>
 <div class="product-photo">${imgHTML(v,'',nameOf(p)+' '+v?.volume)}</div>
 <div class="pc-body">
 <div class="specchips" aria-label="Подтверждённые технические обозначения">${cardBadges(p)}</div>
 <div class="pc-volumes" aria-label="Доступные фасовки">${p.variants.map(v=>`<span>${escape(v.volume)}</span>`).join('')}</div>
 <div class="pc-foot"><button type="button" class="compare-add ${is?'selected':''}" data-compare="${escape(p.internal_id)}">${is?'✓ Добавлено':'Сравнить'}</button></div></div><span class="pin-perspective" aria-hidden="true"><span class="pin-label">ARAL · Подробнее о товаре</span><span class="pin-stem"></span><span class="pin-tip"></span><span class="pin-wave"></span><span class="pin-wave"></span><span class="pin-wave"></span></span></article>`;
}
function saeGuide(list) {
 if (sae !== '0W-20') return '';
 const p = list.find(item => item.internal_id === 'ARAL-012');
 if (!p) return '';
 const values = key => terms(p,key).map(escape).join(', ');
 const level = terms(p,'performance_levels').find(value => value === 'BMW Longlife-17 FE+');
 const packs = p.variants.map(v =>
  `<tr><th scope="row">${escape(v.volume.replace(/ L$/, ' л'))}</th><td>${escape(v.sku)}</td></tr>`
 ).join('');
 return `<section class="steps" id="sae-0w-20" aria-labelledby="sae-guide-title">
 <div class="detail-box">
 <h2 id="sae-guide-title">Как выбрать масло 0W-20 и указать фасовку в заявке</h2>
 <p>Найдите в руководстве автомобиля вязкость SAE 0W-20 и выпишите требуемые спецификации и одобрения. Для <a href="${productHref(p.internal_id)}">${escape(nameOf(p))}</a> указаны API ${values('api')} и ACEA ${values('acea')}. Сверьте каждое требование по отдельности.</p>
 <p>Если производитель требует официального одобрения, проверьте его точное обозначение. У этого масла в разделе одобрений указано ${values('official_approvals')}. ${level ? `Обозначение ${escape(level)} относится к уровню характеристик. Оно не подтверждает официального одобрения BMW.` : ''}</p>
 <h3>Артикулы для заказа</h3>
 <p>Для каждой фасовки укажите в заявке свой артикул и количество канистр. Если нужны обе фасовки, добавьте их отдельными строками.</p>
 <table class="technical-table" aria-label="Фасовки и артикулы масла 0W-20">
 <thead><tr><th scope="col">Фасовка</th><th scope="col">Артикул</th></tr></thead><tbody>${packs}</tbody></table>
 <a class="document-view" href="/pages/ARAL-business-preview-B11.html">Сформировать заявку</a>
 </div>
 <div class="document-slots">${documentSlot(p,'pds')}${documentSlot(p,'sds')}</div>
 </section>`;
}

function catalogHTML(list){
const saes=[...new Set(products.map(p=>p.sae).filter(Boolean))].sort(); const vols=[...new Set(products.flatMap(p=>p.variants.map(v=>v.volume)))].sort((a,b)=>parseInt(a)-parseInt(b));
const opts=(key)=>[...new Set(products.flatMap(p=>terms(p,key)))].sort((a,b)=>a.localeCompare(b,'ru'));const seriesList=[...new Set(products.map(seriesOf))].sort();const selectOptions=(arr,prompt)=>'<option value="">'+prompt+'</option>'+arr.map(x=>'<option value="'+escape(x)+'">'+escape(x)+'</option>').join('');
return `<section class="hero"><div class="wrap hero-grid"><div class="hero-copy"><h1>${catalogHeading(sae)}</h1><div class="intro"><p>В каталоге представлены моторные масла ARAL для легковых автомобилей и грузового транспорта.</p><p>Искать продукт можно по категории, вязкости SAE или артикулу. В карточке товара представлены область применения, доступные фасовки и опубликованные технические характеристики. Также можно ознакомиться с доступной документацией: техническим паспортом продукта (PDS) и паспортом безопасности (SDS).</p><p>Несколько продуктов можно сравнить между собой по подтверждённым техническим характеристикам.</p></div><div class="hero-links"><a class="btn btn-primary" data-magnetic="products-catalog" href="#assortment">Перейти к продукции </a><a class="btn btn-outline" data-magnetic="products-guide" href="#howto">Как выбрать продукт </a></div></div><div class="hero-art hero-art--supplied"><img src="/media/01_products/hero/product-1.png" alt="Упаковки продукции ARAL: канистры моторного масла и промышленная тара" fetchpriority="high" decoding="async"></div></div></section>
<section class="wrap" id="assortment"><div class="section-intro"><div><h2>Найдите нужную продукцию.</h2></div></div><div class="aral-vehicle-chooser" role="group" aria-label="Выбор типа транспорта"><button type="button" data-vehicle="PKW" aria-pressed="false"><span class="vehicle-label">Легковые автомобили</span></button><button type="button" data-vehicle="Truck" aria-pressed="false"><span class="vehicle-label">Грузовой транспорт</span></button></div><div class="catalog-layout"><div id="filterShade" class="filter-shade" hidden></div><aside class="filters" id="filtersPanel" aria-label="Фильтры каталога"><div class="filter-head">Фильтры <span class="filters-buttons"><button class="clear-btn" id="clearFilters">Сбросить</button><button type="button" class="filters-close" id="closeFilters" aria-label="Закрыть фильтры">✕</button></span></div><div class="filter-group"><label>КАТЕГОРИЯ</label><div class="cat-list" id="categoryFilters">${categoryButtons()}</div></div><div class="filter-group"><div class="sae-heading"><label for="saeFilter">ВЯЗКОСТЬ SAE</label></div><select id="saeFilter"><option value="">Любая вязкость</option>${saes.map(x=>`<option value="${escape(x)}"${x===sae?' selected':''}>${escape(x)}</option>`).join('')}</select></div><div class="filter-group"><label for="volumeFilter">ФАСОВКА</label><select id="volumeFilter"><option value="">Все объёмы</option>${vols.map(x=>`<option value="${escape(x)}">${escape(x)}</option>`).join('')}</select></div><div class="filter-group"><label for="aceaFilter">ACEA</label><select id="aceaFilter">${selectOptions(opts('acea'),'Любая ACEA')}</select></div><div class="filter-group"><label for="apiFilter">API</label><select id="apiFilter">${selectOptions(opts('api'),'Любая API')}</select></div><div class="filter-group"><label for="officialFilter">ОФИЦИАЛЬНОЕ ОДОБРЕНИЕ OEM</label><select id="officialFilter">${selectOptions(opts('official_approvals'),'Любое одобрение')}</select></div><div class="filter-group"><label for="meetsFilter">СООТВЕТСТВИЕ ТРЕБОВАНИЯМ OEM</label><select id="meetsFilter">${selectOptions(opts('meets'),'Любое соответствие')}</select></div><div class="filter-group"><label for="recommendedFilter">РЕКОМЕНДАЦИИ ПО ПРИМЕНЕНИЮ</label><select id="recommendedFilter">${selectOptions(opts('recommended_for'),'Любая рекомендация')}</select></div><div class="filter-group"><label for="seriesFilter">СЕРИЯ ARAL</label><select id="seriesFilter">${selectOptions(seriesList,'Все серии')}</select></div><p class="filter-foot">OEM-поля разделены по статусу: официальные одобрения, заявленные соответствия (Meets) и рекомендации. Это не равнозначные подтверждения. Сверяйте требования производителя техники.</p><button class="btn btn-primary filters-apply" id="applyFilters" type="button">Показать товары</button></aside><div><div class="catalog-toolbar"><button class="btn btn-outline mobile-filter-open" id="openFilters" type="button" aria-expanded="false" aria-controls="filtersPanel">☷ Фильтры <span id="filterNum"></span></button><label class="searchbox"><input id="searchBox" type="search" value="${escape(search)}" placeholder="Название, артикул, SAE или допуски…" aria-label="Поиск по названию, артикулу, вязкости и спецификациям или допускам"></label><select id="sortBox" class="select-sort" aria-label="Сортировка товаров"><option value="default">Порядок каталога</option><option value="az">Название: А—Я</option><option value="za">Название: Я—А</option><option value="sae">Вязкость SAE</option></select></div><div id="activeChips" class="active-chips" aria-live="polite"></div><div class="result-note"><span><span class="dot"></span><strong id="resultCount">${list.length}</strong> позиций</span></div><div class="cards" id="cards">${list.map(cards).join('')}</div><p class="catalog-disclaimer">Проверяйте соответствие требованиям производителя автомобиля по подтверждённым характеристикам конкретного масла. Неуказанные допуски и спецификации не следует считать подтверждёнными.</p>${saeGuide(list)}</div></div></section>
<section class="info-section" id="howto"><div class="wrap info-grid"><div><h2>Сначала требования двигателя. Затем масло.</h2><p class="lead">Класс SAE характеризует вязкость моторного масла, но сам по себе не определяет его пригодность для конкретного двигателя. При подборе важно сопоставлять предписания автопроизводителя с категорией ACEA или API и, если это требуется, с допуском производителя техники. Масла одинаковой вязкости могут существенно отличаться по эксплуатационным требованиям и назначению.</p><nav class="sae-categories" aria-label="Категории масел по вязкости SAE">${Object.keys(categories).filter(Boolean).map(key=>`<a href="${categories[key].path}">${key}</a>`).join('')}</nav></div><div class="steps"><div class="step"><span class="step-index">01</span><div><h3>Начните с руководства автомобиля</h3><p>Проверьте рекомендованный класс SAE, требуемую категорию ACEA/API и обозначения допусков OEM. Учитывайте специальные требования двигателя и системы нейтрализации выхлопа, включая DPF или GPF, если они предусмотрены производителем.</p></div></div><div class="step"><span class="step-index">02</span><div><h3>Различайте спецификации и одобрения</h3><p>API и ACEA описывают эксплуатационные категории масел. Официальное одобрение автопроизводителя и формулировка «соответствует требованиям» (Meets) имеют разный статус. Не считайте их взаимозаменяемыми.</p></div></div><div class="step"><span class="step-index">03</span><div><h3>Сверьте выбранное масло по документам</h3><p>Сопоставьте сведения карточки с требованиями двигателя и техническим паспортом PDS. Если спецификация или допуск не указаны, это не подтверждает совместимость и не означает автоматического отсутствия одобрения. Выберите фасовку уже после определения подходящего продукта.</p></div></div></div></div></section>
<section class="direction"><div class="wrap direction-content"><div class="direction-intro"><div><h2>Два маршрута</h2></div></div><article class="direction-card"><h3>Подбираете масло для автомобиля?</h3><p>Изучите характеристики и доступные фасовки, затем перейдите к розничному каталогу. Совместимость уточняйте по требованиям производителя автомобиля.</p><a class="btn btn-yellow" data-magnetic="route-retail" href="${B2C}" target="_blank" rel="noopener noreferrer">Розничная продукция</a></article><article class="direction-card"><h3>Изучаете ассортимент для закупки?</h3><p>В карточках доступны артикулы и подтверждённые технические данные. Для уточнения доступности фасовок и условий заказа свяжитесь с отделом оптовых продаж.</p><a class="btn btn-yellow" data-magnetic="route-importer" href="/where-to-buy/#contacts-wholesale">Отдел оптовых продаж</a></article></div></section>`;
}
function categoryButtons(){
 let cats=['all','PKW','Truck'];return cats.map(v=>`<button type="button" class="catbtn ${v===activeCat?'active':''}" data-cat="${v}">${names[v]}<span>${v==='all'?products.length:products.filter(p=>p.category===v).length}</span></button>`).join('');
}
function renderCatalog(){
const list = filteredProducts();
main.innerHTML = catalogHTML(list);
main.querySelectorAll('[data-vehicle]').forEach(b=>b.setAttribute('aria-pressed', String(activeCat===b.dataset.vehicle)));
const select=document.getElementById('sortBox');select.value=sort;document.getElementById('saeFilter').value=sae;document.getElementById('volumeFilter').value=volume;for(const [key,st] of [['aceaFilter',acea],['apiFilter',api],['officialFilter',official],['meetsFilter',meets],['recommendedFilter',recommended],['seriesFilter',series]])document.getElementById(key).value=st;

document.querySelectorAll('[data-cat]').forEach(b=>b.onclick=()=>{activeCat=b.dataset.cat;document.querySelectorAll('[data-cat]').forEach(x=>x.classList.toggle('active',x===b));document.querySelectorAll('[data-vehicle]').forEach(v=>{let on=v.dataset.vehicle===activeCat;v.setAttribute('aria-pressed',String(on));});fillCards()});document.querySelectorAll('[data-vehicle]').forEach(b=>b.onclick=()=>{activeCat=activeCat===b.dataset.vehicle?'all':b.dataset.vehicle;document.querySelectorAll('[data-cat]').forEach(x=>x.classList.toggle('active',x.dataset.cat===activeCat));document.querySelectorAll('[data-vehicle]').forEach(x=>{let on=x.dataset.vehicle===activeCat;x.setAttribute('aria-pressed',String(on));});fillCards()});
document.getElementById('saeFilter').onchange=e=>{sae=e.target.value;fillCards()};document.getElementById('volumeFilter').onchange=e=>{volume=e.target.value;fillCards()};for(const [key,prop] of [['aceaFilter','acea'],['apiFilter','api'],['officialFilter','official'],['meetsFilter','meets'],['recommendedFilter','recommended'],['seriesFilter','series']])document.getElementById(key).onchange=e=>{switch(prop){case 'acea':acea=e.target.value;break;case 'api':api=e.target.value;break;case 'official':official=e.target.value;break;case 'meets':meets=e.target.value;break;case 'recommended':recommended=e.target.value;break;case 'series':series=e.target.value;}fillCards()};document.getElementById('sortBox').onchange=e=>{sort=e.target.value;fillCards()};document.getElementById('searchBox').oninput=e=>{search=e.target.value;fillCards()};document.getElementById('clearFilters').onclick=()=>{activeCat='all';sae='';volume='';acea='';api='';official='';meets='';recommended='';series='';sort='default';search='';renderCatalog();document.getElementById('assortment').scrollIntoView()};bindMobileFilters();fillCards(list);}
function matchSearch(p,rawTerm){
 const perf=p.technical?.performance||{};
 const technical=Object.values(perf).flatMap(x=>Array.isArray(x)?x:[]).map(x=>typeof x==='string'?x:(x?.text||''));
 const searchable=[p.commercial_name,p.internal_id,p.sae||'',...p.variants.map(v=>v.sku),...technical];
 const text=searchable.join(' ').toLocaleLowerCase('ru');
 if(text.includes(rawTerm))return true;
 // Допуски часто пишут с пробелами/точками/«MB-Approval»: пример MB 229.51.
 const normalize=x=>String(x).toLocaleLowerCase('ru').replace(/approval|одобрение/gi,'').replace(/[^a-zа-яё0-9]+/gi,'');
 const q=normalize(rawTerm);
 return q.length>=3&&searchable.some(x=>normalize(x).includes(q));
}
function filteredProducts(){const t=search.trim().toLocaleLowerCase('ru');let r=products.filter(p=>{
const match=(k,x)=>!x||terms(p,k).includes(x);
return (activeCat==='all'||p.category===activeCat)&&(!sae||p.sae===sae)&&(!volume||p.variants.some(v=>v.volume===volume))&&match('acea',acea)&&match('api',api)&&match('official_approvals',official)&&match('meets',meets)&&match('recommended_for',recommended)&&(!series||seriesOf(p)===series)&&(!t||matchSearch(p,t));});
if(sort==='az')r.sort((a,b)=>a.commercial_name.localeCompare(b.commercial_name,'ru'));if(sort==='za')r.sort((a,b)=>b.commercial_name.localeCompare(a.commercial_name,'ru'));if(sort==='sae')r.sort((a,b)=>(a.sae||'zzz').localeCompare(b.sae||'zzz'));
return r;
}
function fillCards(initial){
syncCatalog();
const r = initial || filteredProducts();
if (!initial) {
 const guide = main.querySelector('#sae-0w-20');
 const show = sae === '0W-20' && r.some(p=>p.internal_id==='ARAL-012');
 if (guide && !show) guide.remove();
 if (!guide && show) main.querySelector('.catalog-disclaimer').insertAdjacentHTML('afterend',saeGuide(r));
}
const count=document.getElementById('resultCount');if(!count)return;count.textContent=r.length;
if(!initial || !r.length) document.getElementById('cards').innerHTML=r.length?r.map(cards).join(''):'<div class="empty"><strong>По выбранным условиям товары не найдены.</strong><p>Измените параметры или сбросьте фильтры.</p><button class="btn btn-primary" id="emptyReset">Сбросить фильтры</button></div>';
const chips=[['Категория',activeCat==='all'?'':names[activeCat],'category'],['SAE',sae,'sae'],['Фасовка',volume,'volume'],['ACEA',acea,'acea'],['API',api,'api'],['Одобрение OEM',official,'official'],['Соответствие OEM',meets,'meets'],['Рекомендация',recommended,'recommended'],['Серия',series,'series'],['Поиск',search,'search']].filter(x=>x[1]);const chipHost=document.getElementById('activeChips');chipHost.innerHTML=chips.map(([label,value,k])=>`<button type="button" class="active-chip" data-clear-one="${k}" aria-label="Убрать ${escape(label)}: ${escape(value)}">${escape(label)}: ${escape(value)} <span>×</span></button>`).join('');
document.getElementById('filterNum').textContent=chips.length?'('+chips.length+')':'';
chipHost.querySelectorAll('[data-clear-one]').forEach(b=>b.onclick=()=>{const x=b.dataset.clearOne;switch(x){case 'category':activeCat='all';break;case 'sae':sae='';break;case 'volume':volume='';break;case 'acea':acea='';break;case 'api':api='';break;case 'official':official='';break;case 'meets':meets='';break;case 'recommended':recommended='';break;case 'series':series='';break;case 'search':search='';break;}renderCatalog()});
document.getElementById('emptyReset')?.addEventListener('click',()=>{activeCat='all';sae='';volume='';acea='';api='';official='';meets='';recommended='';series='';sort='default';search='';renderCatalog()});bindCompare();}
let mobileFilterBindings;
function bindMobileFilters(){
 mobileFilterBindings?.abort();mobileFilterBindings=new AbortController();
 const signal=mobileFilterBindings.signal;
 const panel=document.getElementById('filtersPanel'),shade=document.getElementById('filterShade'),btn=document.getElementById('openFilters');
 document.body.classList.remove('filters-locked');
 let returnFocus=null;
 const close=(restoreFocus=true)=>{
  panel.classList.remove('drawer-open');shade.hidden=true;document.body.classList.remove('filters-locked');btn.setAttribute('aria-expanded','false');
  if(restoreFocus&&returnFocus?.isConnected)returnFocus.focus({preventScroll:true});
 };
 const open=()=>{
  returnFocus=document.activeElement;panel.classList.add('drawer-open');shade.hidden=false;document.body.classList.add('filters-locked');btn.setAttribute('aria-expanded','true');
  document.getElementById('closeFilters').focus({preventScroll:true});
 };
 btn.addEventListener('click',open,{signal});
 document.getElementById('closeFilters').addEventListener('click',()=>close(),{signal});
 document.getElementById('applyFilters').addEventListener('click',()=>close(),{signal});
 shade.addEventListener('click',()=>close(),{signal});
 document.addEventListener('keydown',e=>{
  if(!panel.classList.contains('drawer-open'))return;
  if(e.key==='Escape'){e.preventDefault();close()}
  else if(e.key==='Tab'){
   const focusables=[...panel.querySelectorAll('button,select,input')].filter(x=>x.offsetParent!==null);
   const first=focusables[0],last=focusables[focusables.length-1];
   if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}
   else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}
  }
 },{signal});
 window.addEventListener('hashchange',()=>close(false),{signal});
 matchMedia('(max-width:900px)').addEventListener('change',e=>{if(!e.matches)close(false)},{signal});
}

function bindCompare(){
 document.querySelectorAll('[data-compare]').forEach(b=>b.onclick=e=>{e.stopPropagation();setCompare(b.dataset.compare)});
 document.querySelectorAll('[data-product-open]').forEach(card=>{
  const link = card.querySelector('.product-link');
  card.onclick = e => {
   if (e.target.closest('button,a,input,select')) return;
   if (e.ctrlKey || e.metaKey || e.shiftKey) window.open(link.href, '_blank', 'noopener');
   else link.click();
  };
  link.onkeydown = e => {if(e.key===' '){e.preventDefault();link.click()}};
 });
}
const prettyValues=a=>fields(a).map(x=>escape(typeof x==='string'?x:(x?.text??''))).filter(Boolean).join('<br>');
function technicalRows(p){const perf=p.technical?.performance||{},labels=[['API','api'],['ACEA','acea'],['Официальные одобрения','official_approvals'],['Соответствует требованиям (Meets)','meets'],['Рекомендуется для','recommended_for'],['Ссылки на применение','application_references'],['Уровни характеристик','performance_levels'],['Другие сведения','other']];let rows=labels.filter(([_,key])=>fields(perf[key]).length).map(([label,key])=>`<tr><th>${label}</th><td>${prettyValues(perf[key])}</td></tr>`).join('');return rows||'<tr><td colspan="2">API, ACEA и допуски OEM пока не опубликованы.</td></tr>'}

// Этот отдельный HTML не содержит ни одного PDF; утверждённый build_docs.py позднее создаёт
// docs/available.json ТОЛЬКО для реально проверенных, разрешённых и созданных файлов.
// Не превращаем любую запись PDS/SDS_REGISTER или потенциальный source_url в ссылку на PDF.
// Формат для будущей сборки: {'ARAL-001': {pds:{href:'data:application/pdf;base64,...',verified:true,allowed:true,available:true}}}
// Эти имена — только подписи для будущей сборки. Они не являются файлами сайта.
// У заблокированных PDS на публичной карточке имя пока не показываем.
// РЕДАКЦИЯ 08: только краткие технические примечания и видимые на карточках подтверждённые обозначения.
// Это визуальные предложения. Статусы API, ACEA, Meets, OEM approval и уровней характеристик не смешиваем.
const KEY_TECH_LABELS=Object.freeze({"ARAL-001":["API SP","ACEA A3/B4","MB 229.3 · одобр."],"ARAL-002":["API SN","Ford WSS-M2C948-B · Meets","ILSAC GF-5"],"ARAL-003":["ACEA C3","API SN/CF","MB 229.31/229.51 · одобр."],"ARAL-004":["ACEA A5/B5","API SP/CF","Ford WSS-M2C913 · Meets"],"ARAL-005":["ACEA C2","PSA B71 2290 · одобр.","Fiat 9.55535-S1 · Meets"],"ARAL-006":["ACEA A3/B4","API SP","MB 226.5/229.3/229.5 · одобр."],"ARAL-007":["ACEA C4","MB 226.51 · одобр.","Renault RN 0720 · уровень"],"ARAL-008":[],"ARAL-009":["ACEA A3/B4","API SQ","MB 229.5 · одобр."],"ARAL-010":["ACEA C3","API SQ","MB 229.51/229.52 · одобр."],"ARAL-011":["VW 504 00/507 00 · одобр.","Porsche C30 · одобр.","MB 229.31/229.51/229.52 · одобр."],"ARAL-012":["ACEA C5/C6","API SQ","MB 229.71/229.72 · одобр."],"ARAL-013":["ACEA E4/E7","API CI-4","MAN M 3277 · уровень"],"ARAL-014":["ACEA E6/E7/E8/E9/E11","API CJ-4","MAN M 3271-1/M 3477 · Meets"],"ARAL-015":["ACEA E7","API CI-4/SL","MAN M 3275-1 · Meets"],"ARAL-016":["ACEA E7","API CI-4/SL","MAN M 3275-1 · Meets"],"ARAL-017":[]});
// Существующее описание под заголовком перенесено в раздел «Примечание».
// Для позиций с технической блокировкой выводим только нейтральное пояснение.
// Revision 12: свойства, применение и условия выбора разделены без повторных перечней допусков.
// Действующие технические блокировки и категории статусов сохраняются.
const PRODUCT_NOTE_TEXTS=Object.freeze({"ARAL-001":"Масло предназначено для бензиновых и дизельных двигателей легковых автомобилей с соответствующими требованиями к смазочному материалу. При выборе сопоставляйте вязкость и эксплуатационные спецификации из карточки с указаниями производителя конкретного автомобиля. Заявление о соответствии техническим требованиям не следует считать равнозначным официальному одобрению изготовителя двигателя. Совпадение одного обозначения ещё не заменяет проверку остальных условий применения, перечисленных в руководстве автомобиля.","ARAL-002":"Масло разработано для бензиновых двигателей Ford EcoBoost, которым требуется продукт по спецификации Ford WSS-M2C948-B. PDS также предусматривает применение в большинстве современных бензиновых двигателей Ford с требованиями WSS-M2C913-B, WSS-M2C913-C или WSS-M2C925-B. Из указанной в техническом паспорте области применения исключены Ford Ka, Focus ST и Focus RS. Выбор для конкретного автомобиля проверяйте по руководству, поскольку принадлежность к марке Ford сама по себе недостаточна.","ARAL-003":"Применение предусмотрено в бензиновых и дизельных двигателях, для которых подходят приведённые в карточке спецификации. Возможность увеличенного интервала обслуживания определяется исключительно регламентом изготовителя автомобиля, а не общим описанием масла. Указанные в таблице официальные одобрения и уровни характеристик следует учитывать раздельно при подборе продукта. Перед заменой сверяйте весь набор требований двигателя, включая вязкость, а не только одно совпавшее обозначение.","ARAL-004":"Масло разработано для соответствующих бензиновых и дизельных двигателей легковых автомобилей Ford, Volvo, Jaguar и Land Rover. Производитель масла особо рекомендует его для подходящих дизельных двигателей Ford при соблюдении требований конкретного автомобиля. Формулировка Meets обозначает соответствие требованиям и не должна восприниматься как самостоятельное официальное одобрение автопроизводителя. Перечень марок описывает область применения, но окончательный выбор необходимо сверять с руководством конкретной модели.","ARAL-005":"Перед применением проверьте требования изготовителя двигателя к вязкости и эксплуатационным спецификациям используемого масла. В таблице отдельно приведены официальные одобрения и заявления о соответствии требованиям, поскольку это разные типы утверждений. Отсутствие отдельной строки не позволяет самостоятельно приписать продукту дополнительный допуск или сделать вывод о совместимости. Паспорт безопасности содержит сведения об обращении с продуктом и не заменяет технический паспорт при подборе масла.","ARAL-006":"Масло предназначено для автомобильных бензиновых и дизельных двигателей при соответствии требованиям изготовителя конкретной модели. При подборе выбирайте именно предусмотренную для двигателя спецификацию, поскольку перечисленные номера одобрений не являются взаимозаменяемыми. Заявленные свойства холодного пуска не отменяют необходимости соблюдать рекомендованную автомобилю вязкость и остальные эксплуатационные требования. Общее указание на бензиновый или дизельный двигатель не означает применимость продукта ко всем автомобилям такого типа.","ARAL-007":"Масло предназначено для соответствующих дизельных двигателей, в том числе двигателей Renault с указанными изготовителем требованиями. Совместимость проверяйте по руководству конкретного автомобиля, сопоставляя требуемую вязкость и спецификации с данными карточки. Обозначения в категории уровней характеристик не следует автоматически считать официальными одобрениями производителя двигателя. Упоминание автомобильной марки описывает область применения и само по себе не заменяет проверку требований отдельной модели.","ARAL-008":"Подбор масла для конкретного автомобиля необходимо выполнять по требованиям, приведённым в руководстве производителя двигателя. Для этой позиции подтверждённые технические заявления пока не опубликованы, поэтому карточка не служит доказательством совместимости. Отсутствующие сведения нельзя восстанавливать по названию продукта, его вязкости или характеристикам другого масла той же серии. Паспорт безопасности следует использовать для сведений об обращении с продуктом, а не вместо подтверждения эксплуатационных требований.","ARAL-009":"Масло предназначено для соответствующих бензиновых и дизельных двигателей легковых автомобилей с указанными в карточке требованиями. PDS предусматривает рекомендованный уровень API либо соответствующий более ранний уровень, однако выбор определяется требованиями конкретного двигателя. Применение при гибких интервалах обслуживания допускается в рамках регламента производителя автомобиля и не задаёт универсального пробега замены. Официальные одобрения и заявления о соответствии техническим требованиям учитывайте раздельно, сохраняя указанный для каждого заявления статус.","ARAL-010":"Применение предусмотрено в бензиновых и дизельных двигателях с требованиями к спецификациям, приведённым в карточке продукта. PDS допускает использование в автомобилях с системой обслуживания LongLife и без неё при соблюдении условий изготовителя. Наличие такого указания не устанавливает единый интервал замены для всех моделей и вариантов эксплуатации автомобиля. При подборе учитывайте конкретные требования двигателя и различайте официальные одобрения и отдельно указанные заявления Meets.","ARAL-011":"Масло предназначено для соответствующих современных европейских автомобилей, прежде всего подходящих моделей группы Volkswagen. Необходимую спецификацию и вязкость определяйте по руководству автомобиля, а затем сопоставляйте с приведёнными в карточке обозначениями. Одного упоминания автомобильной марки недостаточно, чтобы подтвердить применимость продукта ко всем её двигателям. Название Longlife не следует воспринимать как самостоятельное разрешение менять установленный изготовителем автомобиля порядок обслуживания.","ARAL-012":"Применение масла определяется требованиями производителя автомобиля к вязкости и эксплуатационным спецификациям смазочного материала. При подборе учитывайте одновременно все необходимые условия, а не только одно совпавшее обозначение в таблице. Официальные одобрения и заявления о соответствии требованиям представлены отдельно и не должны подменять друг друга. Описанные свойства продукта не устанавливают самостоятельного интервала замены и не заменяют указаний руководства автомобиля.","ARAL-013":"При выборе масла руководствуйтесь требованиями изготовителя техники к вязкости, эксплуатационным спецификациям и порядку обслуживания. Обозначения в разделе уровней характеристик не следует представлять как отдельные официальные одобрения производителя двигателя. Описание защитных свойств продукта не устанавливает универсальную совместимость со всей техникой определённой марки или категории. Интервалы обслуживания определяйте по регламенту оборудования, не выводя дополнительный допустимый пробег из общего описания масла.","ARAL-014":"Применение предусмотрено в соответствующих двигателях коммерческого транспорта, включая технику с требованиями Euro 4, Euro 5 и Euro 6. В PDS приведены рекомендации для отдельных автомобилей Iveco и DAF при наличии соответствующих классов ACEA. Эти рекомендации не следует приравнивать к официальным одобрениям или распространять на все модели указанных марок. Окончательный выбор проверяйте по требованиям изготовителя конкретного двигателя, поскольку одного экологического класса техники недостаточно.","ARAL-015":"Масло предусмотрено для соответствующих бензиновых и дизельных двигателей грузовых автомобилей, автобусов и малотоннажного коммерческого транспорта. PDS также указывает тракторы, сельскохозяйственную и строительную технику, а также аварийные генераторные установки с подходящими требованиями. Увеличенные интервалы замены допустимы только согласно предписаниям изготовителя техники и не определяются одним названием продукта. Широкая область применения не отменяет проверки требуемой вязкости и спецификаций для каждого конкретного двигателя.","ARAL-016":"Масло предназначено для соответствующих бензиновых и дизельных двигателей грузовых автомобилей, автобусов и другой коммерческой техники. В область применения также входят подходящие двигатели строительных машин, тракторов и другой сельскохозяйственной техники. Режимы эксплуатации и интервалы обслуживания определяются требованиями изготовителя оборудования, а не общим перечнем возможных применений. Перед использованием сопоставляйте предусмотренные двигателю вязкость и эксплуатационные спецификации с данными этой карточки продукта.","ARAL-017":"Обозначение G12 само по себе не подтверждает совместимость охлаждающей жидкости с конкретной системой охлаждения автомобиля. Подбор необходимо сверять с требованиями изготовителя техники, не ориентируясь только на название или внешний вид продукта. Технические сведения этой позиции пока не опубликованы, поэтому отсутствующие параметры нельзя восстанавливать по аналогии с другими жидкостями. Паспорт безопасности описывает обращение с продуктом и не является самостоятельным подтверждением совместимости или требуемых пропорций смешивания."});
const PDS_MASTER_BLOCKED=new Set(['ARAL-008','ARAL-016','ARAL-017']);
const TECHNICAL_BLOCKED=new Set(['ARAL-008','ARAL-017']);
// Owner-supplied PDS replaces the older Drive PDS only for MegaTurboral without LA.
const APPROVED_PDS_R12=Object.freeze({"ARAL-013":{"asset":"assets/pds-r12/ARAL-013_2025-03-25_DE.pdf","document":"Aral MegaTurboral 10W-40","date":"2025-03-25","language":"DE","sha256":"09ca801a6782df9b75a1794e159c079917fa683d5126fe5d5e2dd74c0c6527e9","source_file":"wepp-d2wkke.pdf","approved_by_owner":true,"approval_date":"2026-11-17"}});
const MEGATURBORAL_PDS_ROWS_R12=[["Плотность при 15 °C","0,868 г/мл","ASTM D4052"],["Кинематическая вязкость при 100 °C","14,8 мм²/с","ASTM D445"],["Динамическая вязкость CCS при −25 °C","6100 мПа·с","ASTM D5293"],["Кинематическая вязкость при 40 °C","98 мм²/с","ASTM D445"],["Сульфатная зольность","1,83 % масс.","ASTM D874"],["Щелочное число TBN","12,7 мг KOH/г","ASTM D2896"],["Температура застывания","−42 °C","ASTM D97"]];
function verifiedPdsCharacteristics(p){if(p.internal_id!=="ARAL-013")return "";return `<article class="detail-box wide"><h3>Типичные характеристики</h3><p class="muted">По техническому паспорту ARAL от 25.03.2025. Типичные значения не являются гарантированными пределами спецификации.</p><table class="technical-table"><thead><tr><th scope="col">Показатель</th><th scope="col">Значение</th><th scope="col">Метод</th></tr></thead><tbody>${MEGATURBORAL_PDS_ROWS_R12.map(row=>`<tr>${row.map(v=>`<td>${escape(v)}</td>`).join('')}</tr>`).join('')}</tbody></table></article>`;}
function documentSlot(p, kind) {
 const isPDS=kind==='pds';
 const blocked=(isPDS&&PDS_MASTER_BLOCKED.has(p.internal_id)) ||
      (p.internal_id==='ARAL-017' && !isPDS);
 const title=isPDS?'PDS · технический паспорт':'SDS · паспорт безопасности';
 // R7 exceptions are restricted to these approved files. Without the manifest
 // the previous document restriction still applies, including to older Drive links.
 const approved=isPDS && (APPROVED_PDS_R12[p.internal_id] || globalThis.ARALApprovedPdsR7?.[p.internal_id]);
 if(approved){
  const edition=approved.date.split('-').reverse().join('.')+' · '+approved.language;
  return `<div class="document-slot"><strong>${title}</strong><span class="document-filename">${edition} · PDF</span><a class="document-view" href="/${escape(approved.asset)}" target="_blank" rel="noopener noreferrer" aria-label="Открыть PDS для ${escape(nameOf(p))}, ${edition}">Открыть PDF</a></div>`;
 }
 const metadata=DOCUMENT_SOURCE_MAP[p.internal_id]?.[kind];
 if(blocked)return `<div class="document-slot"><strong>${title}</strong><p>Документ пока недоступен для просмотра в каталоге: действует ограничение публикации.</p></div>`;
 if(!metadata?.source_name||!metadata?.local_url)return `<div class="document-slot"><strong>${title}</strong><p>Ссылка на подтверждённый файл пока не подготовлена.</p></div>`;
 const url=sitePath(metadata.local_url);
 // Открываются только локальные оригиналы.
 return `<div class="document-slot"><strong>${title}</strong><span class="document-filename">${escape(metadata.target)}</span><a class="document-view" href="${escape(url)}" target="_blank" rel="noopener noreferrer" aria-label="Посмотреть ${title} для ${escape(nameOf(p))}">Просмотреть документ</a></div>`;
}
function renderProduct(id){const p=find(id);if(!p){document.title="Товар не найден — ARAL";main.innerHTML='<div class="wrap empty" style="margin:65px auto">Товар не найден. <a href="/catalog/">Вернуться к продукции</a></div>';return}document.title=productPaths[id] ? productMeta(p).title : nameOf(p)+' — ARAL';
main.innerHTML=productHTML(p);
bindProduct(p,id);
}
function productHTML(p){
const id=p.internal_id, v=effectiveVariant(p), c=p.content||{};
return `<div class="wrap product-detail"><div class="subnav"><a href="/catalog/">Продукция</a> / ${escape(names[p.category]||p.category)} / ${escape(nameOf(p))}</div><div class="detail-hero"><div class="detail-stage" id="detailStage">${imgHTML(v,'',nameOf(p)+' '+v.volume)}</div><div class="detail-copy"><span class="item-id">${escape(p.internal_id)} · ${escape(longNames[p.category]||p.category)}</span><h1>${escape(nameOf(p))}</h1><div class="detail-facts">${(KEY_TECH_LABELS[id]||[]).map(t=>`<b>${escape(t)}</b>`).join('')}<b>${p.variants.length} фасовок / SKU</b><b>${escape(names[p.category]||'ARAL')}</b></div><div class="variant-label">ВЫБЕРИТЕ ФАСОВКУ</div><div class="variant-row">${p.variants.map(x=>`<button class="variant ${x.sku===v.sku?'active':''}" data-variant="${escape(x.sku)}" title="Артикул: ${escape(x.sku)}">${escape(x.volume)}</button>`).join('')}</div><noscript><ul>${p.variants.map(x=>`<li>${escape(x.volume)} · ${escape(x.sku)}</li>`).join('')}</ul></noscript><div id="skuText" class="sku-text">Артикул: <b>${escape(v.sku)}</b></div></div></div><div class="pdp-actions"><section class="pdp-purchase-p21" aria-labelledby="pdp-purchase-title"><h2 id="pdp-purchase-title">Выберите способ покупки</h2><div class="pdp-purchase-p21-options"><div class="pdp-purchase-p21-option"><h3>Оптовые поставки</h3><p>Выберите нужные позиции и отправьте заявку на электронную почту менеджера. Он уточнит наличие, стоимость и условия поставки, а также обсудит специальные условия.</p><a class="btn btn-primary" href="/pages/ARAL-business-preview-B11.html">Сформировать заявку</a></div><div class="pdp-purchase-p21-option"><h3>Розничная покупка</h3><p>На странице «Где купить» собраны адреса магазинов и доступные онлайн-каналы. Выберите удобный способ покупки — в магазине или онлайн.</p><a class="btn btn-primary" style="border:1px solid transparent" href="/where-to-buy/">Купить в розницу</a></div></div></section><button class="btn btn-outline compare-add ${selected.includes(id)?'selected':''}" data-compare="${id}">${selected.includes(id)?'✓ Добавлено':'Сравнить'}</button></div><div class="details-grid"><details class="detail-box product-accordion product-description" data-toggle-card="description"><summary><span class="section-title">Описание</span></summary><p>${c.description?chunks(c.description):'Описание пока недоступно.'}</p></details><details class="detail-box product-accordion product-note" data-toggle-card="note" data-product-note="${escape(id)}"><summary><span class="section-title">Примечание</span></summary><p>${escape(PRODUCT_NOTE_TEXTS[id]||'Подтверждённые сведения для этой позиции пока не опубликованы.')}</p></details><details class="detail-box wide product-accordion" open><summary><span class="section-title">Спецификации и допуски</span></summary><table class="technical-table"><tbody>${technicalRows(p)}</tbody></table></details>${verifiedPdsCharacteristics(p)}${c.storage?`<article class="detail-box wide"><h3>Хранение</h3><p>${chunks(c.storage)}</p></article>`:''}</div><div class="pdf-info"><div class="document-heading"><h3>PDS и SDS · документы выбранного продукта</h3></div><div class="document-slots">${documentSlot(p,'pds')}${documentSlot(p,'sds')}</div></div></div>`;
}
function bindProduct(p,id){
main.querySelectorAll('[data-variant]').forEach(b=>b.onclick=()=>{currentVariant[id]=b.dataset.variant;let x=p.variants.find(v=>v.sku===b.dataset.variant);const stage=document.getElementById('detailStage');stage.classList.remove('photo-loaded','image-missing');stage.innerHTML=imgHTML(x,'',nameOf(p)+' '+x.volume);document.getElementById('skuText').innerHTML='Артикул: <b>'+escape(x.sku)+'</b>';main.querySelectorAll('[data-variant]').forEach(z=>z.classList.toggle('active',z===b))});bindCompare();}
function value(p,key){let perf=p.technical?.performance||{};if(key==='category')return escape(longNames[p.category]||p.category);if(key==='sae')return escape(p.sae||'—');if(key==='volumes')return p.variants.map(x=>escape(x.volume)).join(', ');if(key==='description')return p.content?.description?chunks(p.content.description).slice(0,360):'—';return prettyValues(perf[key])||'—';}
let comparisonResizeObserver;
function renderCompare() {
  comparisonResizeObserver?.disconnect();
  document.title = 'Сравнение масел — ARAL';
  main.innerHTML = compareHTML();
  bindComparison();
}

function compareHTML() {
  const productsToCompare = selected.map(find).filter(Boolean);
  const fieldsList = [
    ['Категория','category'],
    ['Вязкость SAE','sae'],
    ['API','api'],
    ['ACEA','acea'],
    ['Официальные одобрения','official_approvals'],
    ['Соответствует требованиям (Meets)','meets'],
    ['Рекомендуется для','recommended_for'],
    ['Уровни характеристик','performance_levels'],
    ['Фасовки','volumes'],
    ['Описание','description'],
  ];
  const intro = `<section class="comparison-intro">
    <div class="comparison-inner">
      <nav class="comparison-path ds-small" aria-label="Хлебные крошки">
        <a href="/catalog/">Продукция</a><span aria-hidden="true">/</span>
        <span aria-current="page">Сравнение</span>
      </nav>
      <h1 class="compare-title ds-h1">Сравнение масел</h1>
      <p class="ds-body">Сопоставьте до четырёх продуктов по опубликованным характеристикам.</p>
    </div>
  </section>`;

  if (!productsToCompare.length) {
    return `<div class="aral-ds comparison-layout">${intro}
      <section class="comparison-inner comparison-empty">
        <h2 class="ds-h2" tabindex="-1">Список сравнения пока пуст</h2>
        <p class="ds-body">Вернитесь в каталог и добавьте интересующие масла.</p>
        <a class="ds-button" href="/catalog/">Открыть продукцию</a>
      </section>
    </div>`;
  }

  const headings = productsToCompare.map(product => {
    const productName = nameOf(product);
    const name = escape(productName);
    const id = escape(product.internal_id);
    return `<th id="compare-${id}" scope="col">
      <div class="comparison-oil">
        <div class="comparison-oil-name">${name}</div>
        <div class="comparison-oil-photo">${imgHTML(startVariant(product),'',productName)}</div>
        <div class="comparison-oil-actions">
          <a class="ds-link" href="${productHref(product.internal_id)}" aria-label="Подробнее о ${name}">Подробнее</a>
          <button type="button" data-remove="${id}" aria-label="Убрать ${name} из сравнения">Убрать <span aria-hidden="true">×</span></button>
        </div>
      </div>
    </th>`;
  }).join('');

  const bands = fieldsList.map(([label,key]) => {
    const cells = productsToCompare.map(product =>
      `<td headers="field-${key} compare-${escape(product.internal_id)}">${value(product,key)}</td>`
    ).join('');
    return `<tbody class="comparison-band">
      <tr><th id="field-${key}" colspan="${productsToCompare.length}" scope="rowgroup">${label}</th></tr>
      <tr>${cells}</tr>
    </tbody>`;
  }).join('');

  return `<div class="aral-ds comparison-layout">${intro}
    <section class="comparison-content" aria-label="Параметры выбранных масел">
      <div class="comparison-inner">
        <div class="comparison-bar">
          <p class="ds-small" aria-live="polite">Выбрано <strong>${productsToCompare.length} из 4</strong></p>
          <div class="comparison-tools">
            <button type="button" class="ds-button ds-button--outline" id="clearCompare">Очистить сравнение</button>
            <button type="button" class="ds-button" id="printCompare">Распечатать / сохранить PDF</button>
          </div>
        </div>
        <p class="comparison-scroll-note ds-small" id="comparisonScrollNote" hidden>Листайте таблицу вбок, чтобы увидеть все масла.</p>
        <div class="comparison-scroll" tabindex="0" role="region" aria-label="Таблица сравнения" data-oils="${productsToCompare.length}">
          <table class="comparison-table" aria-label="Сравнение выбранных масел">
            <thead><tr>${headings}</tr></thead>
            ${bands}
          </table>
        </div>
        <p class="comparison-note ds-small">«—» означает, что значение не опубликовано. Это не подтверждает отсутствие характеристики или допуска.</p>
      </div>
    </section>
  </div>`;
}

function bindComparison() {
  const scroll = main.querySelector('.comparison-scroll');
  if (!scroll) return;

  main.querySelector('#clearCompare').addEventListener('click', () => {
    selected = [];
    try { localStorage.removeItem('aralProductsV13Compare'); } catch {}
    updateCompare();
    renderCompare();
    main.querySelector('.comparison-empty h2').focus();
  });
  main.querySelector('#printCompare').addEventListener('click', () => window.print());
  scroll.querySelectorAll('[data-remove]').forEach((button,index) => {
    button.addEventListener('click', () => {
      const left = scroll.scrollLeft;
      setCompare(button.dataset.remove);
      renderCompare();
      const remaining = main.querySelectorAll('[data-remove]');
      if (remaining.length === 0) {
        main.querySelector('.comparison-empty h2').focus();
        return;
      }
      main.querySelector('.comparison-scroll').scrollLeft = left;
      remaining[Math.min(index,remaining.length - 1)].focus({preventScroll:true});
    });
  });

  const note = main.querySelector('#comparisonScrollNote');
  const updateOverflow = () => {
    const overflowing = scroll.scrollWidth > scroll.clientWidth;
    note.hidden = !overflowing;
    if (overflowing) scroll.setAttribute('aria-describedby',note.id);
    else scroll.removeAttribute('aria-describedby');
  };
  updateOverflow();
  comparisonResizeObserver = new ResizeObserver(updateOverflow);
  comparisonResizeObserver.observe(scroll);
}

// Keep transient filters in session history, never in an indexable query string.
function filters() {
 return {activeCat,search,sae,volume,acea,api,official,meets,recommended,series,sort};
}
function syncCatalog() {
 const page = categories[sae] || categories[''];
 const path = location.pathname;
 const move = categoryFor(path) !== undefined ? page.path !== path : !!categories[sae] && !!sae;
 const state = {aralFilters: filters()};
 if (move) history.pushState(state, '', page.path + location.search + location.hash);
 else history.replaceState(state, '');
 const heading = main.querySelector('h1');
 const next = catalogHeading(sae);
 if (heading.innerHTML !== next) heading.innerHTML = next;
 document.title = page.title;
 document.querySelector('meta[name="description"]').content = page.description;
 let link = document.querySelector('link[rel="canonical"]');
 if (!link) {
  link = document.createElement('link');
  link.rel = 'canonical';
  document.head.append(link);
 }
 link.href = canonical(page.path);
 let robots = document.querySelector('meta[name="robots"]');
 if (page.noindex) {
  if (!robots) {
   robots = document.createElement('meta');
   robots.name = 'robots';
   document.head.append(robots);
  }
  robots.content = 'noindex';
 } else robots?.remove();
}
const legacyDescription = browser && location.pathname === legacy
 ? document.querySelector('meta[name="description"]').content : '';
function route() {
 const path = location.pathname;
 const hash = location.hash;
 const isLegacy = path === legacy;
 let id = Object.keys(productPaths).find(key => productPaths[key] === path);
 if (isLegacy && /^#\/?product\//.test(hash)) {
  const raw = hash.replace(/^#\/?product\//,'');
  try { id = decodeURIComponent(raw); } catch { id = raw; }
 }
 if (isLegacy) {
  // Only destinations from our fixed map may replace a legacy history entry.
  const target = id === undefined && !/^#\/?compare$/.test(hash) ? catalog
    : /^#\/?compare$/.test(hash) ? compare
   : Object.hasOwn(productPaths, id) ? productPaths[id] : null;
  if (target) {
   const anchor = target === catalog && !/^#\/?catalog$/.test(hash) ? hash : '';
   location.replace(target + location.search + anchor);
   return;
  }
  if (id !== undefined) {
   document.querySelector('link[rel="canonical"]')?.remove();
   document.querySelector('meta[name="description"]').content = legacyDescription;
  }
 }
 if (id !== undefined) renderProduct(id);
 else if (path === compare) renderCompare();
 else {
  const saved = history.state?.aralFilters || {};
  ({activeCat='all',search='',sae='',volume='',acea='',api='',official='',meets='',
    recommended='',series='',sort='default'} = saved);
  const key = categoryFor(path);
  if (key || (key === '' && categories[sae])) sae = key;
  renderCatalog();
 }
 updateCompare();
 if (hash === '#assortment' || hash === '#howto') {
  document.getElementById(hash.slice(1))?.scrollIntoView({behavior:'instant'});
 } else if (isLegacy) window.scrollTo({top:0,behavior:'instant'});
}
// The static build and the browser share the same product data, cards and tables.
function pages() {
 const output = [];
 for (const [key,meta] of Object.entries(categories)) {
  sae = key;
  const list = filteredProducts();
  output.push({...meta, html:catalogHTML(list), ids:list.map(p=>p.internal_id)});
 }
 sae = '';
 for (const [id,path] of Object.entries(productPaths)) {
  const p = find(id);
  output.push({path, ...productMeta(p), html:productHTML(p)});
 }
 output.push({path:compare, description:'Сравните до четырёх масел ARAL по опубликованным спецификациям, одобрениям и доступным фасовкам.', title:'Сравнение масел — ARAL', noindex:true, html:compareHTML()});
 return output;
}
if (!browser) {
 module.exports = {pages,escape,canonical,productPaths};
 return;
}
function restoreSelection() {
 let data = [];
 try { data = JSON.parse(localStorage.getItem('aralProductsV13Compare') || '[]'); } catch {}
 selected = Array.isArray(data) ? [...new Set(data.filter(id=>find(id)))].slice(0,4) : [];
}
function refreshSelection() {
 restoreSelection();
 updateCompare();
 if (main.querySelector('.compare-title')) renderCompare();
 else updateButtons();
}
window.addEventListener('pageshow', e=>{if(e.persisted) refreshSelection()});
window.addEventListener('storage', e=>{if(!e.key || e.key==='aralProductsV13Compare') refreshSelection()});
main.addEventListener('click', event => {
 const anchor = event.target.closest('a[href="#assortment"],a[href="#howto"]');
 if (!anchor || event.defaultPrevented || event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
 event.preventDefault();
 if (location.hash !== anchor.hash) history.pushState(history.state,'',anchor.hash);
 document.getElementById(anchor.hash.slice(1)).scrollIntoView();
});
window.addEventListener('popstate',route);
// Only adjust catalogue destinations here, after R12 installs the shared controls.
window.addEventListener('load',()=>{
 for (const a of document.querySelectorAll('#aral-header-11b a, .aral-global-footer a')) {
  if (a.pathname !== legacy) continue;
  if (a.hash === '#/catalog') a.href = catalog;
  if (a.hash === '#/compare') a.href = compare;
 }
});
restoreSelection();
route();
})();

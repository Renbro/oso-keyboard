function pcb_smooth_extrude_1_8_outline_fn(){
    return new CSG.Path2D([[-8.1276667,-9.748988],[-28.0217503,59.6299266]]).appendArc([-26.0072041,63.3281493],{"radius":3,"clockwise":true,"large":false}).appendPoint([4.5629043,72.5827132]).appendArc([6.5891764,74.6691568],{"radius":3,"clockwise":false,"large":false}).appendPoint([9.4643329,85.276111]).appendArc([11.8668365,87.4504574],{"radius":3,"clockwise":true,"large":false}).appendPoint([34.8895255,91.2860562]).appendArc([37.3481278,93.7086134],{"radius":3,"clockwise":false,"large":false}).appendPoint([38.5228233,100.1694384]).appendArc([41.474433,102.6327822],{"radius":3,"clockwise":true,"large":false}).appendPoint([62.5641892,102.6327822]).appendArc([65.4927504,100.2835737],{"radius":3,"clockwise":true,"large":false}).appendPoint([66.5389475,95.5756865]).appendArc([68.928631,93.2752729],{"radius":3,"clockwise":false,"large":false}).appendPoint([82.2934504,90.834913]).appendArc([82.8346963,90.6825172],{"radius":3,"clockwise":true,"large":false}).appendPoint([99.9231213,84.0877077]).appendArc([101.8213607,81.6485568],{"radius":3,"clockwise":true,"large":false}).appendPoint([101.9429532,80.6416376]).appendArc([104.7120467,78.0086038],{"radius":3,"clockwise":false,"large":false}).appendPoint([129.1742659,76.2980387]).appendArc([131.9576885,73.096077],{"radius":3,"clockwise":true,"large":false}).appendPoint([128.4843207,23.4246017]).appendArc([129.5227382,20.9391929],{"radius":3,"clockwise":false,"large":false}).appendPoint([149.6864287,3.6268107]).appendArc([150.1519571,-0.4226172],{"radius":3,"clockwise":true,"large":false}).appendPoint([139.4956286,-14.9640857]).appendArc([139.0013074,-17.4500303],{"radius":3,"clockwise":false,"large":false}).appendPoint([140.7663495,-24.6674703]).appendArc([139.5729543,-27.8375825],{"radius":3,"clockwise":true,"large":false}).appendPoint([127.7377779,-36.1246622]).appendArc([123.5595925,-35.3879354],{"radius":3,"clockwise":true,"large":false}).appendPoint([114.5464693,-22.5158615]).appendArc([114.1769308,-22.0823855],{"radius":3,"clockwise":false,"large":false}).appendPoint([110.4192436,-18.4403271]).appendArc([110.0089048,-18.1074196],{"radius":3,"clockwise":false,"large":false}).appendPoint([100.4726352,-11.6751245]).appendArc([100.070392,-11.4468147],{"radius":3,"clockwise":false,"large":false}).appendPoint([95.1521428,-9.1368914]).appendArc([94.7037195,-8.9685288],{"radius":3,"clockwise":false,"large":false}).appendPoint([83.6287769,-5.7928401]).appendArc([83.1627818,-5.6984145],{"radius":3,"clockwise":false,"large":false}).appendPoint([77.8557291,-5.0552746]).appendArc([77.3901135,-5.0353128],{"radius":3,"clockwise":false,"large":false}).appendPoint([65.9047832,-5.4363893]).appendArc([65.3634935,-5.5049374],{"radius":3,"clockwise":false,"large":false}).appendPoint([60.1811881,-6.6476463]).appendArc([59.6549829,-6.815756],{"radius":3,"clockwise":false,"large":false}).appendPoint([46.0985531,-12.5701191]).appendArc([42.424456,-11.4640432],{"radius":3,"clockwise":true,"large":false}).appendPoint([37.383429,-3.84542]).appendArc([34.1841494,-2.5830398],{"radius":3,"clockwise":false,"large":false}).appendPoint([-4.5465058,-11.8398947]).appendArc([-8.1276667,-9.748988],{"radius":3,"clockwise":true,"large":false}).close().innerToCAG()
.extrude({ offset: [0, 0, 1.8] });
}


function mono_mcu_roof_solid_extrude_12_outline_fn(){
    return new CSG.Path2D([[104.7120467,78.0086037],[129.1742659,76.2980387]]).appendArc([131.9576885,73.096077],{"radius":3,"clockwise":true,"large":false}).appendPoint([128.4843207,23.4246017]).appendArc([128.7843048,21.8927124],{"radius":3,"clockwise":false,"large":false}).appendPoint([115.9096308,22.7929973]).appendArc([114.7526219,23.1709268],{"radius":2.5,"clockwise":true,"large":false}).appendPoint([101.3098988,31.6292479]).appendArc([100.1473888,33.9196195],{"radius":2.5,"clockwise":true,"large":false}).appendPoint([103.2647618,78.5001307]).appendArc([104.7120467,78.0086038],{"radius":3,"clockwise":false,"large":false}).close().innerToCAG()
.extrude({ offset: [0, 0, 12] });
}


function switch_holes_extrude_15_outline_fn(){
    return new CSG.Path2D([[99.7598575,10.2231422],[112.2155344,4.2820891]]).appendPoint([118.1565875,16.737766]).appendPoint([105.7009106,22.6788191]).appendPoint([99.7598575,10.2231422]).close().innerToCAG()
.union(
    new CSG.Path2D([[115.58637,-20.3397553],[123.5017248,-31.6440535]]).appendPoint([134.806023,-23.7286987]).appendPoint([126.8906682,-12.4244005]).appendPoint([115.58637,-20.3397553]).close().innerToCAG()
).union(
    new CSG.Path2D([[64.6582683,-3.3786385],[78.4498617,-2.8970255]]).appendPoint([77.9682487,10.8945679]).appendPoint([64.1766553,10.4129549]).appendPoint([64.6582683,-3.3786385]).close().innerToCAG()
).union(
    new CSG.Path2D([[43.070704,80.7327822],[56.870704,80.7327822]]).appendPoint([56.870704,94.5327822]).appendPoint([43.070704,94.5327822]).appendPoint([43.070704,80.7327822]).close().innerToCAG()
).union(
    new CSG.Path2D([[43.070704,46.7327822],[56.870704,46.7327822]]).appendPoint([56.870704,60.5327822]).appendPoint([43.070704,60.5327822]).appendPoint([43.070704,46.7327822]).close().innerToCAG()
).union(
    new CSG.Path2D([[43.070704,29.7327822],[56.870704,29.7327822]]).appendPoint([56.870704,43.5327822]).appendPoint([43.070704,43.5327822]).appendPoint([43.070704,29.7327822]).close().innerToCAG()
).union(
    new CSG.Path2D([[43.070704,63.7327822],[56.870704,63.7327822]]).appendPoint([56.870704,77.5327822]).appendPoint([43.070704,77.5327822]).appendPoint([43.070704,63.7327822]).close().innerToCAG()
).union(
    new CSG.Path2D([[19.6318441,70.7900082],[33.328981,72.4718051]]).appendPoint([31.6471841,86.168942]).appendPoint([17.9500472,84.4871451]).appendPoint([19.6318441,70.7900082]).close().innerToCAG()
).union(
    new CSG.Path2D([[21.7036229,53.9167236],[35.4007598,55.5985205]]).appendPoint([33.7189629,69.2956574]).appendPoint([20.021826,67.6138605]).appendPoint([21.7036229,53.9167236]).close().innerToCAG()
).union(
    new CSG.Path2D([[23.7754017,37.043439],[37.4725386,38.7252359]]).appendPoint([35.7907417,52.4223728]).appendPoint([22.0936048,50.7405759]).appendPoint([23.7754017,37.043439]).close().innerToCAG()
).union(
    new CSG.Path2D([[25.8471805,20.1701544],[39.5443174,21.8519513]]).appendPoint([37.8625205,35.5490882]).appendPoint([24.1653836,33.8672913]).appendPoint([25.8471805,20.1701544]).close().innerToCAG()
).union(
    new CSG.Path2D([[62.0920525,40.1894988],[75.8584364,39.2268595]]).appendPoint([76.8210757,52.9932434]).appendPoint([63.0546918,53.9558827]).appendPoint([62.0920525,40.1894988]).close().innerToCAG()
).union(
    new CSG.Path2D([[82.9989508,66.7959193],[96.7653347,65.83328]]).appendPoint([97.727974,79.5996639]).appendPoint([83.9615901,80.5623032]).appendPoint([82.9989508,66.7959193]).close().innerToCAG()
).union(
    new CSG.Path2D([[81.8130907,49.8373304],[95.5794746,48.8746911]]).appendPoint([96.5421139,62.641075]).appendPoint([82.77573,63.6037143]).appendPoint([81.8130907,49.8373304]).close().innerToCAG()
).union(
    new CSG.Path2D([[80.6272306,32.8787415],[94.3936145,31.9161022]]).appendPoint([95.3562538,45.6824861]).appendPoint([81.5898699,46.6451254]).appendPoint([80.6272306,32.8787415]).close().innerToCAG()
).union(
    new CSG.Path2D([[79.4413705,15.9201526],[93.2077544,14.9575133]]).appendPoint([94.1703937,28.7238972]).appendPoint([80.4040098,29.6865365]).appendPoint([79.4413705,15.9201526]).close().innerToCAG()
).union(
    new CSG.Path2D([[64.4637727,74.1066766],[78.2301566,73.1440373]]).appendPoint([79.1927959,86.9104212]).appendPoint([65.426412,87.8730605]).appendPoint([64.4637727,74.1066766]).close().innerToCAG()
).union(
    new CSG.Path2D([[63.2779126,57.1480877],[77.0442965,56.1854484]]).appendPoint([78.0069358,69.9518323]).appendPoint([64.2405519,70.9144716]).appendPoint([63.2779126,57.1480877]).close().innerToCAG()
).union(
    new CSG.Path2D([[60.9061924,23.2309099],[74.6725763,22.2682706]]).appendPoint([75.6352156,36.0346545]).appendPoint([61.8688317,36.9972938]).appendPoint([60.9061924,23.2309099]).close().innerToCAG()
).union(
    new CSG.Path2D([[100.7085109,-9.301167],[112.1492294,-17.0180291]]).appendPoint([119.8660915,-5.5773106]).appendPoint([108.425373,2.1395515]).appendPoint([100.7085109,-9.301167]).close().innerToCAG()
).union(
    new CSG.Path2D([[83.1132353,-3.4603821],[96.3786467,-7.2641777]]).appendPoint([100.1824423,6.0012337]).appendPoint([86.9170309,9.8050293]).appendPoint([83.1132353,-3.4603821]).close().innerToCAG()
).union(
    new CSG.Path2D([[-14.1024779,24.1482941],[-0.8370665,27.9520897]]).appendPoint([-4.6408621,41.2175011]).appendPoint([-17.9062735,37.4137055]).appendPoint([-14.1024779,24.1482941]).close().innerToCAG()
).union(
    new CSG.Path2D([[-1.6268901,49.5718994],[11.6385213,53.375695]]).appendPoint([7.8347257,66.6411064]).appendPoint([-5.4306857,62.8373108]).appendPoint([-1.6268901,49.5718994]).close().innerToCAG()
).union(
    new CSG.Path2D([[3.0589449,33.2304506],[16.3243563,37.0342462]]).appendPoint([12.5205607,50.2996576]).appendPoint([-0.7448507,46.495862]).appendPoint([3.0589449,33.2304506]).close().innerToCAG()
).union(
    new CSG.Path2D([[7.7447799,16.8890018],[21.0101913,20.6927974]]).appendPoint([17.2063957,33.9582088]).appendPoint([3.9409843,30.1544132]).appendPoint([7.7447799,16.8890018]).close().innerToCAG()
).union(
    new CSG.Path2D([[12.4306149,0.547553],[25.6960263,4.3513486]]).appendPoint([21.8922307,17.61676]).appendPoint([8.6268193,13.8129644]).appendPoint([12.4306149,0.547553]).close().innerToCAG()
).union(
    new CSG.Path2D([[-18.7883129,40.4897429],[-5.5229015,44.2935385]]).appendPoint([-9.3266971,57.5589499]).appendPoint([-22.5921085,53.7551543]).appendPoint([-18.7883129,40.4897429]).close().innerToCAG()
).union(
    new CSG.Path2D([[-9.4166429,7.8068453],[3.8487685,11.6106409]]).appendPoint([0.0449729,24.8760523]).appendPoint([-13.2204385,21.0722567]).appendPoint([-9.4166429,7.8068453]).close().innerToCAG()
).union(
    new CSG.Path2D([[-4.7308079,-8.5346035],[8.5346035,-4.7308079]]).appendPoint([4.7308079,8.5346035]).appendPoint([-8.5346035,4.7308079]).appendPoint([-4.7308079,-8.5346035]).close().innerToCAG()
).union(
    new CSG.Path2D([[47.2152653,-9.8147461],[59.9182323,-4.4226565]]).appendPoint([54.5261427,8.2803105]).appendPoint([41.8231757,2.8882209]).appendPoint([47.2152653,-9.8147461]).close().innerToCAG()
).union(
    new CSG.Path2D([[120.8764326,-1.5509348],[130.8033219,-11.1372203]]).appendPoint([140.3896074,-1.210331]).appendPoint([130.4627181,8.3759545]).appendPoint([120.8764326,-1.5509348]).close().innerToCAG()
).extrude({ offset: [0, 0, 15] });
}


function switch_rebates_upper_extrude_0_6_outline_fn(){
    return new CSG.Path2D([[104.1062557,-1.5813658],[118.0340869,-10.9758066]]).appendPoint([120.5504549,-7.2451376]).appendPoint([106.6226237,2.1493032]).appendPoint([104.1062557,-1.5813658]).close().innerToCAG()
.union(
    new CSG.Path2D([[42.5914397,-2.7606525],[58.0559212,3.8036305]]).appendPoint([56.2976311,7.9459023]).appendPoint([40.8331496,1.3816193]).appendPoint([42.5914397,-2.7606525]).close().innerToCAG()
).union(
    new CSG.Path2D([[62.8695162,4.8639561],[79.6592821,5.4502676]]).appendPoint([79.5022344,9.9475263]).appendPoint([62.7124685,9.3612148]).appendPoint([62.8695162,4.8639561]).close().innerToCAG()
).union(
    new CSG.Path2D([[-5.3565727,57.1369155],[10.7926238,61.7676231]]).appendPoint([9.5522557,66.0933007]).appendPoint([-6.5969408,61.4625931]).appendPoint([-5.3565727,57.1369155]).close().innerToCAG()
).union(
    new CSG.Path2D([[4.0150973,24.4540179],[20.1642938,29.0847255]]).appendPoint([18.9239257,33.4104031]).appendPoint([2.7747292,28.7796955]).appendPoint([4.0150973,24.4540179]).close().innerToCAG()
).union(
    new CSG.Path2D([[-17.8321605,31.7133102],[-1.682964,36.3440178]]).appendPoint([-2.9233321,40.6696954]).appendPoint([-19.0725286,36.0389878]).appendPoint([-17.8321605,31.7133102]).close().innerToCAG()
).union(
    new CSG.Path2D([[-8.4604905,-0.9695874],[7.688706,3.6611202]]).appendPoint([6.4483379,7.9867978]).appendPoint([-9.7008586,3.3560902]).appendPoint([-8.4604905,-0.9695874]).close().innerToCAG()
).union(
    new CSG.Path2D([[83.9591328,4.931546],[100.1083293,0.3008384]]).appendPoint([101.3486974,4.626516]).appendPoint([85.1995009,9.2572236]).appendPoint([83.9591328,4.931546]).close().innerToCAG()
).union(
    new CSG.Path2D([[-0.6707377,40.7954667],[15.4784588,45.4261743]]).appendPoint([14.2380907,49.7518519]).appendPoint([-1.9111058,45.1211443]).appendPoint([-0.6707377,40.7954667]).close().innerToCAG()
).union(
    new CSG.Path2D([[8.7009323,8.1125691],[24.8501288,12.7432767]]).appendPoint([23.6097607,17.0689543]).appendPoint([7.4605642,12.4382467]).appendPoint([8.7009323,8.1125691]).close().innerToCAG()
).union(
    new CSG.Path2D([[-22.5179955,48.054759],[-6.368799,52.6854666]]).appendPoint([-7.6091671,57.0111442]).appendPoint([-23.7583636,52.3804366]).appendPoint([-22.5179955,48.054759]).close().innerToCAG()
).union(
    new CSG.Path2D([[-13.1463255,15.3718614],[3.002871,20.002569]]).appendPoint([1.7625029,24.3282466]).appendPoint([-14.3866936,19.697539]).appendPoint([-13.1463255,15.3718614]).close().innerToCAG()
).union(
    new CSG.Path2D([[41.570704,89.0327822],[58.370704,89.0327822]]).appendPoint([58.370704,93.5327822]).appendPoint([41.570704,93.5327822]).appendPoint([41.570704,89.0327822]).close().innerToCAG()
).union(
    new CSG.Path2D([[41.570704,72.0327822],[58.370704,72.0327822]]).appendPoint([58.370704,76.5327822]).appendPoint([41.570704,76.5327822]).appendPoint([41.570704,72.0327822]).close().innerToCAG()
).union(
    new CSG.Path2D([[41.570704,55.0327822],[58.370704,55.0327822]]).appendPoint([58.370704,59.5327822]).appendPoint([41.570704,59.5327822]).appendPoint([41.570704,55.0327822]).close().innerToCAG()
).union(
    new CSG.Path2D([[41.570704,38.0327822],[58.370704,38.0327822]]).appendPoint([58.370704,42.5327822]).appendPoint([41.570704,42.5327822]).appendPoint([41.570704,38.0327822]).close().innerToCAG()
).union(
    new CSG.Path2D([[63.5464053,82.491093],[80.3054814,81.3191842]]).appendPoint([80.6193855,85.8082224]).appendPoint([63.8603094,86.9801312]).appendPoint([63.5464053,82.491093]).close().innerToCAG()
).union(
    new CSG.Path2D([[61.1746851,48.5739152],[77.9337612,47.4020064]]).appendPoint([78.2476653,51.8910446]).appendPoint([61.4885892,53.0629534]).appendPoint([61.1746851,48.5739152]).close().innerToCAG()
).union(
    new CSG.Path2D([[82.0815834,75.1803357],[98.8406595,74.0084269]]).appendPoint([99.1545636,78.4974651]).appendPoint([82.3954875,79.6693739]).appendPoint([82.0815834,75.1803357]).close().innerToCAG()
).union(
    new CSG.Path2D([[80.8957233,58.2217468],[97.6547994,57.049838]]).appendPoint([97.9687035,61.5388762]).appendPoint([81.2096274,62.710785]).appendPoint([80.8957233,58.2217468]).close().innerToCAG()
).union(
    new CSG.Path2D([[79.7098632,41.2631579],[96.4689393,40.0912491]]).appendPoint([96.7828434,44.5802873]).appendPoint([80.0237673,45.7521961]).appendPoint([79.7098632,41.2631579]).close().innerToCAG()
).union(
    new CSG.Path2D([[78.5240031,24.304569],[95.2830792,23.1326602]]).appendPoint([95.5969833,27.6216984]).appendPoint([78.8379072,28.7936072]).appendPoint([78.5240031,24.304569]).close().innerToCAG()
).union(
    new CSG.Path2D([[62.3605452,65.5325041],[79.1196213,64.3605953]]).appendPoint([79.4335254,68.8496335]).appendPoint([62.6744493,70.0215423]).appendPoint([62.3605452,65.5325041]).close().innerToCAG()
).union(
    new CSG.Path2D([[59.988825,31.6153263],[76.7479011,30.4434175]]).appendPoint([77.0618052,34.9324557]).appendPoint([60.3027291,36.1043645]).appendPoint([59.988825,31.6153263]).close().innerToCAG()
).union(
    new CSG.Path2D([[101.9792216,18.3603667],[117.1426544,11.1277803]]).appendPoint([119.0799544,15.1894141]).appendPoint([103.9165216,22.4220005]).appendPoint([101.9792216,18.3603667]).close().innerToCAG()
).union(
    new CSG.Path2D([[21.2750669,45.0987681],[37.9498423,47.146173]]).appendPoint([37.4014303,51.6126307]).appendPoint([20.7266549,49.5652258]).appendPoint([21.2750669,45.0987681]).close().innerToCAG()
).union(
    new CSG.Path2D([[19.2032881,61.9720527],[35.8780635,64.0194576]]).appendPoint([35.3296515,68.4859153]).appendPoint([18.6548761,66.4385104]).appendPoint([19.2032881,61.9720527]).close().innerToCAG()
).union(
    new CSG.Path2D([[23.3468457,28.2254835],[40.0216211,30.2728884]]).appendPoint([39.4732091,34.7393461]).appendPoint([22.7984337,32.6919412]).appendPoint([23.3468457,28.2254835]).close().innerToCAG()
).union(
    new CSG.Path2D([[17.1315093,78.8453373],[33.8062847,80.8927422]]).appendPoint([33.2578727,85.3591999]).appendPoint([16.5830973,83.311795]).appendPoint([17.1315093,78.8453373]).close().innerToCAG()
).union(
    new CSG.Path2D([[121.5249673,-14.3503428],[131.1610515,-28.1120972]]).appendPoint([134.8472357,-25.5310032]).appendPoint([125.2111515,-11.7692488]).appendPoint([121.5249673,-14.3503428]).close().innerToCAG()
).union(
    new CSG.Path2D([[125.5630874,5.4615732],[137.6479961,-6.2086875]]).appendPoint([140.7739588,-2.9716584]).appendPoint([128.6890501,8.6986023]).appendPoint([125.5630874,5.4615732]).close().innerToCAG()
).extrude({ offset: [0, 0, 0.6] });
}


function switch_rebates_lower_extrude_0_6_outline_fn(){
    return new CSG.Path2D([[100.0241475,-7.63334],[113.9519787,-17.0277808]]).appendPoint([116.4683467,-13.2971118]).appendPoint([102.5405155,-3.902671]).appendPoint([100.0241475,-7.63334]).close().innerToCAG()
.union(
    new CSG.Path2D([[45.4437769,-9.4803379],[60.9082584,-2.9160549]]).appendPoint([59.1499683,1.2262169]).appendPoint([43.6854868,-5.3380661]).appendPoint([45.4437769,-9.4803379]).close().innerToCAG()
).union(
    new CSG.Path2D([[63.1242826,-2.4315969],[79.9140485,-1.8452854]]).appendPoint([79.7570008,2.6519733]).appendPoint([62.9672349,2.0656618]).appendPoint([63.1242826,-2.4315969]).close().innerToCAG()
).union(
    new CSG.Path2D([[81.9469802,-2.0856644],[98.0961767,-6.716372]]).appendPoint([99.3365448,-2.3906944]).appendPoint([83.1873483,2.2400132]).appendPoint([81.9469802,-2.0856644]).close().innerToCAG()
).union(
    new CSG.Path2D([[6.0272499,17.4368075],[22.1764464,22.0675151]]).appendPoint([20.9360783,26.3931927]).appendPoint([4.7868818,21.7624851]).appendPoint([6.0272499,17.4368075]).close().innerToCAG()
).union(
    new CSG.Path2D([[10.7130849,1.0953587],[26.8622814,5.7260663]]).appendPoint([25.6219133,10.0517439]).appendPoint([9.4727168,5.4210363]).appendPoint([10.7130849,1.0953587]).close().innerToCAG()
).union(
    new CSG.Path2D([[-15.8200079,24.6960998],[0.3291886,29.3268074]]).appendPoint([-0.9111795,33.652485]).appendPoint([-17.060376,29.0217774]).appendPoint([-15.8200079,24.6960998]).close().innerToCAG()
).union(
    new CSG.Path2D([[-6.4483379,-7.9867978],[9.7008586,-3.3560902]]).appendPoint([8.4604905,0.9695874]).appendPoint([-7.688706,-3.6611202]).appendPoint([-6.4483379,-7.9867978]).close().innerToCAG()
).union(
    new CSG.Path2D([[-3.3444201,50.1197051],[12.8047764,54.7504127]]).appendPoint([11.5644083,59.0760903]).appendPoint([-4.5847882,54.4453827]).appendPoint([-3.3444201,50.1197051]).close().innerToCAG()
).union(
    new CSG.Path2D([[1.3414149,33.7782563],[17.4906114,38.4089639]]).appendPoint([16.2502433,42.7346415]).appendPoint([0.1010468,38.1039339]).appendPoint([1.3414149,33.7782563]).close().innerToCAG()
).union(
    new CSG.Path2D([[-20.5058429,41.0375486],[-4.3566464,45.6682562]]).appendPoint([-5.5970145,49.9939338]).appendPoint([-21.746211,45.3632262]).appendPoint([-20.5058429,41.0375486]).close().innerToCAG()
).union(
    new CSG.Path2D([[-11.1341729,8.354651],[5.0150236,12.9853586]]).appendPoint([3.7746555,17.3110362]).appendPoint([-12.374541,12.6803286]).appendPoint([-11.1341729,8.354651]).close().innerToCAG()
).union(
    new CSG.Path2D([[41.570704,81.7327822],[58.370704,81.7327822]]).appendPoint([58.370704,86.2327822]).appendPoint([41.570704,86.2327822]).appendPoint([41.570704,81.7327822]).close().innerToCAG()
).union(
    new CSG.Path2D([[41.570704,64.7327822],[58.370704,64.7327822]]).appendPoint([58.370704,69.2327822]).appendPoint([41.570704,69.2327822]).appendPoint([41.570704,64.7327822]).close().innerToCAG()
).union(
    new CSG.Path2D([[41.570704,47.7327822],[58.370704,47.7327822]]).appendPoint([58.370704,52.2327822]).appendPoint([41.570704,52.2327822]).appendPoint([41.570704,47.7327822]).close().innerToCAG()
).union(
    new CSG.Path2D([[41.570704,30.7327822],[58.370704,30.7327822]]).appendPoint([58.370704,35.2327822]).appendPoint([41.570704,35.2327822]).appendPoint([41.570704,30.7327822]).close().innerToCAG()
).union(
    new CSG.Path2D([[63.0371831,75.2088754],[79.7962592,74.0369666]]).appendPoint([80.1101633,78.5260048]).appendPoint([63.3510872,79.6979136]).appendPoint([63.0371831,75.2088754]).close().innerToCAG()
).union(
    new CSG.Path2D([[60.6654629,41.2916976],[77.424539,40.1197888]]).appendPoint([77.7384431,44.608827]).appendPoint([60.979367,45.7807358]).appendPoint([60.6654629,41.2916976]).close().innerToCAG()
).union(
    new CSG.Path2D([[81.5723612,67.8981181],[98.3314373,66.7262093]]).appendPoint([98.6453414,71.2152475]).appendPoint([81.8862653,72.3871563]).appendPoint([81.5723612,67.8981181]).close().innerToCAG()
).union(
    new CSG.Path2D([[80.3865011,50.9395292],[97.1455772,49.7676204]]).appendPoint([97.4594813,54.2566586]).appendPoint([80.7004052,55.4285674]).appendPoint([80.3865011,50.9395292]).close().innerToCAG()
).union(
    new CSG.Path2D([[79.200641,33.9809403],[95.9597171,32.8090315]]).appendPoint([96.2736212,37.2980697]).appendPoint([79.5145451,38.4699785]).appendPoint([79.200641,33.9809403]).close().innerToCAG()
).union(
    new CSG.Path2D([[78.0147809,17.0223514],[94.773857,15.8504426]]).appendPoint([95.0877611,20.3394808]).appendPoint([78.328685,21.5113896]).appendPoint([78.0147809,17.0223514]).close().innerToCAG()
).union(
    new CSG.Path2D([[61.851323,58.2502865],[78.6103991,57.0783777]]).appendPoint([78.9243032,61.5674159]).appendPoint([62.1652271,62.7393247]).appendPoint([61.851323,58.2502865]).close().innerToCAG()
).union(
    new CSG.Path2D([[59.4796028,24.3331087],[76.2386789,23.1611999]]).appendPoint([76.552583,27.6502381]).appendPoint([59.7935069,28.8221469]).appendPoint([59.4796028,24.3331087]).close().innerToCAG()
).union(
    new CSG.Path2D([[98.8364906,11.7714941],[113.9999234,4.5389077]]).appendPoint([115.9372234,8.6005415]).appendPoint([100.7737906,15.8331279]).appendPoint([98.8364906,11.7714941]).close().innerToCAG()
).union(
    new CSG.Path2D([[20.0929343,54.7264657],[36.7677097,56.7738706]]).appendPoint([36.2192977,61.2403283]).appendPoint([19.5445223,59.1929234]).appendPoint([20.0929343,54.7264657]).close().innerToCAG()
).union(
    new CSG.Path2D([[22.1647131,37.8531811],[38.8394885,39.900586]]).appendPoint([38.2910765,44.3670437]).appendPoint([21.6163011,42.3196388]).appendPoint([22.1647131,37.8531811]).close().innerToCAG()
).union(
    new CSG.Path2D([[24.2364919,20.9798965],[40.9112673,23.0273014]]).appendPoint([40.3628553,27.4937591]).appendPoint([23.6880799,25.4463542]).appendPoint([24.2364919,20.9798965]).close().innerToCAG()
).union(
    new CSG.Path2D([[18.0211555,71.5997503],[34.6959309,73.6471552]]).appendPoint([34.1475189,78.1136129]).appendPoint([17.4727435,76.066208]).appendPoint([18.0211555,71.5997503]).close().innerToCAG()
).union(
    new CSG.Path2D([[115.5451573,-18.5374508],[125.1812415,-32.2992052]]).appendPoint([128.8674257,-29.7181112]).appendPoint([119.2313415,-15.9563568]).appendPoint([115.5451573,-18.5374508]).close().innerToCAG()
).union(
    new CSG.Path2D([[120.4920812,0.2103926],[132.5769899,-11.4598681]]).appendPoint([135.7029526,-8.222839]).appendPoint([123.6180439,3.4474217]).appendPoint([120.4920812,0.2103926]).close().innerToCAG()
).extrude({ offset: [0, 0, 0.6] });
}


function m2_plate_holes_extrude_15_outline_fn(){
    return CAG.circle({"center":[14.22087,-4.2446266],"radius":1.1})
.union(
    CAG.circle({"center":[65.8626109,16.575548],"radius":1.1})
).union(
    CAG.circle({"center":[135.026021,-15.1513098],"radius":1.1})
).union(
    CAG.circle({"center":[100.0532406,25.4054469],"radius":1.1})
).union(
    CAG.circle({"center":[86.2127198,85.5173426],"radius":1.1})
).union(
    CAG.circle({"center":[37.470704,87.1327822],"radius":1.1})
).union(
    CAG.circle({"center":[-11.1169522,62.3511296],"radius":1.1})
).extrude({ offset: [0, 0, 15] });
}


function mono_mcu_cavity_extrude_11_4_outline_fn(){
    return new CSG.Path2D([[105.7663889,78.4360979],[129.2091441,76.7968207]]).appendArc([132.4564706,73.0611988],{"radius":3.5,"clockwise":true,"large":false}).appendPoint([129.0523547,24.3800733]).appendPoint([116.084022,25.2869074]).appendPoint([102.6412989,33.7452285]).appendPoint([105.7663889,78.4360979]).close().innerToCAG()
.subtract(
    CAG.circle({"center":[127.9221139,65.5592252],"radius":3})
).extrude({ offset: [0, 0, 11.4] });
}


function mcu_pillar_insert_extrude_7_outline_fn(){
    return CAG.circle({"center":[127.9221139,65.5592252],"radius":1.6})
.extrude({ offset: [0, 0, 7] });
}




                function top_case_fn() {
                    

                // creating part 0 of case top
                let top__part_0 = pcb_smooth_extrude_1_8_outline_fn();

                // make sure that rotations are relative
                let top__part_0_bounds = top__part_0.getBounds();
                let top__part_0_x = top__part_0_bounds[0].x + (top__part_0_bounds[1].x - top__part_0_bounds[0].x) / 2
                let top__part_0_y = top__part_0_bounds[0].y + (top__part_0_bounds[1].y - top__part_0_bounds[0].y) / 2
                top__part_0 = translate([-top__part_0_x, -top__part_0_y, 0], top__part_0);
                top__part_0 = rotate([0,0,0], top__part_0);
                top__part_0 = translate([top__part_0_x, top__part_0_y, 0], top__part_0);

                top__part_0 = translate([0,0,0], top__part_0);
                let result = top__part_0;
                
            

                // creating part 1 of case top
                let top__part_1 = mono_mcu_roof_solid_extrude_12_outline_fn();

                // make sure that rotations are relative
                let top__part_1_bounds = top__part_1.getBounds();
                let top__part_1_x = top__part_1_bounds[0].x + (top__part_1_bounds[1].x - top__part_1_bounds[0].x) / 2
                let top__part_1_y = top__part_1_bounds[0].y + (top__part_1_bounds[1].y - top__part_1_bounds[0].y) / 2
                top__part_1 = translate([-top__part_1_x, -top__part_1_y, 0], top__part_1);
                top__part_1 = rotate([0,0,0], top__part_1);
                top__part_1 = translate([top__part_1_x, top__part_1_y, 0], top__part_1);

                top__part_1 = translate([0,0,0], top__part_1);
                result = result.union(top__part_1);
                
            

                // creating part 2 of case top
                let top__part_2 = switch_holes_extrude_15_outline_fn();

                // make sure that rotations are relative
                let top__part_2_bounds = top__part_2.getBounds();
                let top__part_2_x = top__part_2_bounds[0].x + (top__part_2_bounds[1].x - top__part_2_bounds[0].x) / 2
                let top__part_2_y = top__part_2_bounds[0].y + (top__part_2_bounds[1].y - top__part_2_bounds[0].y) / 2
                top__part_2 = translate([-top__part_2_x, -top__part_2_y, 0], top__part_2);
                top__part_2 = rotate([0,0,0], top__part_2);
                top__part_2 = translate([top__part_2_x, top__part_2_y, 0], top__part_2);

                top__part_2 = translate([0,0,-1], top__part_2);
                result = result.subtract(top__part_2);
                
            

                // creating part 3 of case top
                let top__part_3 = switch_rebates_upper_extrude_0_6_outline_fn();

                // make sure that rotations are relative
                let top__part_3_bounds = top__part_3.getBounds();
                let top__part_3_x = top__part_3_bounds[0].x + (top__part_3_bounds[1].x - top__part_3_bounds[0].x) / 2
                let top__part_3_y = top__part_3_bounds[0].y + (top__part_3_bounds[1].y - top__part_3_bounds[0].y) / 2
                top__part_3 = translate([-top__part_3_x, -top__part_3_y, 0], top__part_3);
                top__part_3 = rotate([0,0,0], top__part_3);
                top__part_3 = translate([top__part_3_x, top__part_3_y, 0], top__part_3);

                top__part_3 = translate([0,0,0], top__part_3);
                result = result.subtract(top__part_3);
                
            

                // creating part 4 of case top
                let top__part_4 = switch_rebates_lower_extrude_0_6_outline_fn();

                // make sure that rotations are relative
                let top__part_4_bounds = top__part_4.getBounds();
                let top__part_4_x = top__part_4_bounds[0].x + (top__part_4_bounds[1].x - top__part_4_bounds[0].x) / 2
                let top__part_4_y = top__part_4_bounds[0].y + (top__part_4_bounds[1].y - top__part_4_bounds[0].y) / 2
                top__part_4 = translate([-top__part_4_x, -top__part_4_y, 0], top__part_4);
                top__part_4 = rotate([0,0,0], top__part_4);
                top__part_4 = translate([top__part_4_x, top__part_4_y, 0], top__part_4);

                top__part_4 = translate([0,0,0], top__part_4);
                result = result.subtract(top__part_4);
                
            

                // creating part 5 of case top
                let top__part_5 = m2_plate_holes_extrude_15_outline_fn();

                // make sure that rotations are relative
                let top__part_5_bounds = top__part_5.getBounds();
                let top__part_5_x = top__part_5_bounds[0].x + (top__part_5_bounds[1].x - top__part_5_bounds[0].x) / 2
                let top__part_5_y = top__part_5_bounds[0].y + (top__part_5_bounds[1].y - top__part_5_bounds[0].y) / 2
                top__part_5 = translate([-top__part_5_x, -top__part_5_y, 0], top__part_5);
                top__part_5 = rotate([0,0,0], top__part_5);
                top__part_5 = translate([top__part_5_x, top__part_5_y, 0], top__part_5);

                top__part_5 = translate([0,0,-1], top__part_5);
                result = result.subtract(top__part_5);
                
            

                // creating part 6 of case top
                let top__part_6 = mono_mcu_cavity_extrude_11_4_outline_fn();

                // make sure that rotations are relative
                let top__part_6_bounds = top__part_6.getBounds();
                let top__part_6_x = top__part_6_bounds[0].x + (top__part_6_bounds[1].x - top__part_6_bounds[0].x) / 2
                let top__part_6_y = top__part_6_bounds[0].y + (top__part_6_bounds[1].y - top__part_6_bounds[0].y) / 2
                top__part_6 = translate([-top__part_6_x, -top__part_6_y, 0], top__part_6);
                top__part_6 = rotate([0,0,0], top__part_6);
                top__part_6 = translate([top__part_6_x, top__part_6_y, 0], top__part_6);

                top__part_6 = translate([0,0,-1], top__part_6);
                result = result.subtract(top__part_6);
                
            

                // creating part 7 of case top
                let top__part_7 = mcu_pillar_insert_extrude_7_outline_fn();

                // make sure that rotations are relative
                let top__part_7_bounds = top__part_7.getBounds();
                let top__part_7_x = top__part_7_bounds[0].x + (top__part_7_bounds[1].x - top__part_7_bounds[0].x) / 2
                let top__part_7_y = top__part_7_bounds[0].y + (top__part_7_bounds[1].y - top__part_7_bounds[0].y) / 2
                top__part_7 = translate([-top__part_7_x, -top__part_7_y, 0], top__part_7);
                top__part_7 = rotate([0,0,0], top__part_7);
                top__part_7 = translate([top__part_7_x, top__part_7_y, 0], top__part_7);

                top__part_7 = translate([0,0,0], top__part_7);
                result = result.subtract(top__part_7);
                
            
                    return result;
                }
            
            
        
            function main() {
                return top_case_fn();
            }

        
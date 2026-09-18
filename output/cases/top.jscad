function pcb_smooth_extrude_1_8_outline_fn(){
    return new CSG.Path2D([[-8.1276667,-9.748988],[-28.0217503,59.6299266]]).appendArc([-26.0072041,63.3281493],{"radius":3,"clockwise":true,"large":false}).appendPoint([4.5629043,72.5827132]).appendArc([6.5891764,74.6691568],{"radius":3,"clockwise":false,"large":false}).appendPoint([9.4643329,85.276111]).appendArc([11.8668365,87.4504574],{"radius":3,"clockwise":true,"large":false}).appendPoint([34.8895255,91.2860562]).appendArc([37.3481278,93.7086134],{"radius":3,"clockwise":false,"large":false}).appendPoint([38.5228233,100.1694384]).appendArc([41.474433,102.6327822],{"radius":3,"clockwise":true,"large":false}).appendPoint([62.5641892,102.6327822]).appendArc([65.4927504,100.2835737],{"radius":3,"clockwise":true,"large":false}).appendPoint([66.5389475,95.5756865]).appendArc([68.928631,93.2752729],{"radius":3,"clockwise":false,"large":false}).appendPoint([82.2587968,90.8412406]).appendArc([82.8648217,90.6629759],{"radius":3,"clockwise":true,"large":false}).appendPoint([96.7589506,84.9263121]).appendArc([97.5400878,84.4534523],{"radius":3,"clockwise":true,"large":false}).appendPoint([100.2278298,82.2027924]).appendArc([101.9446002,81.5101808],{"radius":3,"clockwise":false,"large":false}).appendPoint([133.8935005,79.2760959]).appendArc([136.6769231,76.0741342],{"radius":3,"clockwise":true,"large":false}).appendPoint([130.6699606,-9.829433]).appendArc([131.1299738,-11.646663],{"radius":3,"clockwise":false,"large":false}).appendPoint([139.3073186,-24.5266993]).appendArc([138.4953689,-28.5921159],{"radius":3,"clockwise":true,"large":false}).appendPoint([127.7377779,-36.1246622]).appendArc([123.5595925,-35.3879354],{"radius":3,"clockwise":true,"large":false}).appendPoint([114.5464693,-22.5158615]).appendArc([114.1769308,-22.0823855],{"radius":3,"clockwise":false,"large":false}).appendPoint([110.4192436,-18.4403271]).appendArc([110.0089048,-18.1074196],{"radius":3,"clockwise":false,"large":false}).appendPoint([100.4726352,-11.6751245]).appendArc([100.070392,-11.4468147],{"radius":3,"clockwise":false,"large":false}).appendPoint([95.1521428,-9.1368914]).appendArc([94.7037195,-8.9685288],{"radius":3,"clockwise":false,"large":false}).appendPoint([83.6287769,-5.7928401]).appendArc([83.1627818,-5.6984145],{"radius":3,"clockwise":false,"large":false}).appendPoint([77.8557291,-5.0552746]).appendArc([77.3901135,-5.0353128],{"radius":3,"clockwise":false,"large":false}).appendPoint([65.9047832,-5.4363893]).appendArc([65.3634935,-5.5049374],{"radius":3,"clockwise":false,"large":false}).appendPoint([60.1811881,-6.6476463]).appendArc([59.6549829,-6.815756],{"radius":3,"clockwise":false,"large":false}).appendPoint([46.0985531,-12.5701191]).appendArc([42.424456,-11.4640432],{"radius":3,"clockwise":true,"large":false}).appendPoint([37.383429,-3.84542]).appendArc([34.1841494,-2.5830398],{"radius":3,"clockwise":false,"large":false}).appendPoint([-4.5465058,-11.8398947]).appendArc([-8.1276667,-9.748988],{"radius":3,"clockwise":true,"large":false}).close().innerToCAG()
.extrude({ offset: [0, 0, 1.8] });
}


function mcu_cover_solid_extrude_6_5_outline_fn(){
    return new CSG.Path2D([[101.9446002,81.5101807],[133.8935005,79.2760959]]).appendArc([136.6769231,76.0741342],{"radius":3,"clockwise":true,"large":false}).appendPoint([130.8666811,-7.0161981]).appendPoint([98.0624301,14.3316071]).appendArc([96.9315224,16.6017617],{"radius":2.5,"clockwise":true,"large":false}).appendPoint([101.4752873,81.5806262]).appendArc([101.9446002,81.5101808],{"radius":3,"clockwise":false,"large":false}).close().innerToCAG()
.extrude({ offset: [0, 0, 6.5] });
}


function encoder_tube_solid_extrude_7_5_outline_fn(){
    return new CSG.Path2D([[119.4865915,13.0196738],[120.3236692,24.9904424]]).appendArc([118.9319578,26.5914232],{"radius":1.5,"clockwise":false,"large":false}).appendPoint([102.4721509,27.742405]).appendArc([100.8711701,26.3506936],{"radius":1.5,"clockwise":false,"large":false}).appendPoint([100.0340924,14.379925]).appendArc([101.4258038,12.7789442],{"radius":1.5,"clockwise":false,"large":false}).appendPoint([117.8856107,11.6279624]).appendArc([119.4865915,13.0196738],{"radius":1.5,"clockwise":false,"large":false}).close().innerToCAG()
.extrude({ offset: [0, 0, 7.5] });
}


function switch_holes_extrude_15_outline_fn(){
    return new CSG.Path2D([[115.58637,-20.3397553],[123.5017248,-31.6440535]]).appendPoint([134.806023,-23.7286987]).appendPoint([126.8906682,-12.4244005]).appendPoint([115.58637,-20.3397553]).close().innerToCAG()
.union(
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
).extrude({ offset: [0, 0, 15] });
}


function encoder_hole_extrude_15_outline_fn(){
    return new CSG.Path2D([[117.9902454,13.1243085],[118.8273231,25.0950771]]).appendPoint([102.3675162,26.2460589]).appendPoint([101.5304385,14.2752903]).appendPoint([117.9902454,13.1243085]).close().innerToCAG()
.extrude({ offset: [0, 0, 15] });
}


function extra_button_hole_extrude_15_outline_fn(){
    return new CSG.Path2D([[30.6355219,9.0709748],[37.5833449,9.9240602]]).appendPoint([36.7302595,16.8718832]).appendPoint([29.7824365,16.0187978]).appendPoint([30.6355219,9.0709748]).close().innerToCAG()
.union(
    new CSG.Path2D([[46.470704,18.1327822],[53.470704,18.1327822]]).appendPoint([53.470704,25.1327822]).appendPoint([46.470704,25.1327822]).appendPoint([46.470704,18.1327822]).close().innerToCAG()
).extrude({ offset: [0, 0, 15] });
}


function switch_rebates_upper_extrude_0_6_outline_fn(){
    return new CSG.Path2D([[103.9944171,-1.7471734],[117.9222483,-11.1416141]]).appendPoint([120.6622935,-7.07933]).appendPoint([106.7344623,2.3151107]).appendPoint([103.9944171,-1.7471734]).close().innerToCAG()
.union(
    new CSG.Path2D([[121.3611369,-14.4650581],[130.9972211,-28.2268124]]).appendPoint([135.0110661,-25.4162879]).appendPoint([125.3749819,-11.6545336]).appendPoint([121.3611369,-14.4650581]).close().innerToCAG()
).union(
    new CSG.Path2D([[42.6695859,-2.9447535],[58.1340674,3.6195295]]).appendPoint([56.2194849,8.1300033]).appendPoint([40.7550034,1.5657203]).appendPoint([42.6695859,-2.9447535]).close().innerToCAG()
).union(
    new CSG.Path2D([[8.7560598,7.9203168],[24.9052563,12.5510243]]).appendPoint([23.5546332,17.2612066]).appendPoint([7.4054367,12.6304991]).appendPoint([8.7560598,7.9203168]).close().innerToCAG()
).union(
    new CSG.Path2D([[83.9040053,4.7392936],[100.0532018,0.1085861]]).appendPoint([101.4038249,4.8187684]).appendPoint([85.2546284,9.4494759]).appendPoint([83.9040053,4.7392936]).close().innerToCAG()
).union(
    new CSG.Path2D([[-5.3014452,56.9446632],[10.8477513,61.5753707]]).appendPoint([9.4971282,66.285553]).appendPoint([-6.6520683,61.6548455]).appendPoint([-5.3014452,56.9446632]).close().innerToCAG()
).union(
    new CSG.Path2D([[-0.6156102,40.6032144],[15.5335863,45.2339219]]).appendPoint([14.1829632,49.9441042]).appendPoint([-1.9662333,45.3133967]).appendPoint([-0.6156102,40.6032144]).close().innerToCAG()
).union(
    new CSG.Path2D([[4.0702248,24.2617656],[20.2194213,28.8924731]]).appendPoint([18.8687982,33.6026554]).appendPoint([2.7196017,28.9719479]).appendPoint([4.0702248,24.2617656]).close().innerToCAG()
).union(
    new CSG.Path2D([[-22.462868,47.8625067],[-6.3136715,52.4932142]]).appendPoint([-7.6642946,57.2033965]).appendPoint([-23.8134911,52.572689]).appendPoint([-22.462868,47.8625067]).close().innerToCAG()
).union(
    new CSG.Path2D([[-17.777033,31.5210579],[-1.6278365,36.1517654]]).appendPoint([-2.9784596,40.8619477]).appendPoint([-19.1276561,36.2312402]).appendPoint([-17.777033,31.5210579]).close().innerToCAG()
).union(
    new CSG.Path2D([[-13.091198,15.1796091],[3.0579985,19.8103166]]).appendPoint([1.7073754,24.5204989]).appendPoint([-14.4418211,19.8897914]).appendPoint([-13.091198,15.1796091]).close().innerToCAG()
).union(
    new CSG.Path2D([[-8.405363,-1.1618397],[7.7438335,3.4688678]]).appendPoint([6.3932104,8.1790501]).appendPoint([-9.7559861,3.5483426]).appendPoint([-8.405363,-1.1618397]).close().innerToCAG()
).union(
    new CSG.Path2D([[41.570704,54.8327822],[58.370704,54.8327822]]).appendPoint([58.370704,59.7327822]).appendPoint([41.570704,59.7327822]).appendPoint([41.570704,54.8327822]).close().innerToCAG()
).union(
    new CSG.Path2D([[41.570704,37.8327822],[58.370704,37.8327822]]).appendPoint([58.370704,42.7327822]).appendPoint([41.570704,42.7327822]).appendPoint([41.570704,37.8327822]).close().innerToCAG()
).union(
    new CSG.Path2D([[41.570704,88.8327822],[58.370704,88.8327822]]).appendPoint([58.370704,93.7327822]).appendPoint([41.570704,93.7327822]).appendPoint([41.570704,88.8327822]).close().innerToCAG()
).union(
    new CSG.Path2D([[41.570704,71.8327822],[58.370704,71.8327822]]).appendPoint([58.370704,76.7327822]).appendPoint([41.570704,76.7327822]).appendPoint([41.570704,71.8327822]).close().innerToCAG()
).union(
    new CSG.Path2D([[61.1607338,48.3744024],[77.9198099,47.2024936]]).appendPoint([78.2616166,52.0905574]).appendPoint([61.5025405,53.2624662]).appendPoint([61.1607338,48.3744024]).close().innerToCAG()
).union(
    new CSG.Path2D([[80.881772,58.022234],[97.6408481,56.8503252]]).appendPoint([97.9826548,61.738389]).appendPoint([81.2235787,62.9102978]).appendPoint([80.881772,58.022234]).close().innerToCAG()
).union(
    new CSG.Path2D([[79.6959119,41.0636451],[96.454988,39.8917363]]).appendPoint([96.7967947,44.7798001]).appendPoint([80.0377186,45.9517089]).appendPoint([79.6959119,41.0636451]).close().innerToCAG()
).union(
    new CSG.Path2D([[78.5100518,24.1050562],[95.2691279,22.9331474]]).appendPoint([95.6109346,27.8212112]).appendPoint([78.8518585,28.99312]).appendPoint([78.5100518,24.1050562]).close().innerToCAG()
).union(
    new CSG.Path2D([[59.9748737,31.4158135],[76.7339498,30.2439047]]).appendPoint([77.0757565,35.1319685]).appendPoint([60.3166804,36.3038773]).appendPoint([59.9748737,31.4158135]).close().innerToCAG()
).union(
    new CSG.Path2D([[82.0676321,74.9808229],[98.8267082,73.8089141]]).appendPoint([99.1685149,78.6969779]).appendPoint([82.4094388,79.8688867]).appendPoint([82.0676321,74.9808229]).close().innerToCAG()
).union(
    new CSG.Path2D([[63.532454,82.2915802],[80.2915301,81.1196714]]).appendPoint([80.6333368,86.0077352]).appendPoint([63.8742607,87.179644]).appendPoint([63.532454,82.2915802]).close().innerToCAG()
).union(
    new CSG.Path2D([[62.3465939,65.3329913],[79.10567,64.1610825]]).appendPoint([79.4474767,69.0491463]).appendPoint([62.6884006,70.2210551]).appendPoint([62.3465939,65.3329913]).close().innerToCAG()
).union(
    new CSG.Path2D([[62.8764961,4.6640779],[79.666262,5.2503894]]).appendPoint([79.4952545,10.1474045]).appendPoint([62.7054886,9.561093]).appendPoint([62.8764961,4.6640779]).close().innerToCAG()
).union(
    new CSG.Path2D([[21.2994408,44.9002588],[37.9742162,46.9476638]]).appendPoint([37.3770564,51.81114]).appendPoint([20.702281,49.763735]).appendPoint([21.2994408,44.9002588]).close().innerToCAG()
).union(
    new CSG.Path2D([[17.1558832,78.646828],[33.8306586,80.694233]]).appendPoint([33.2334988,85.5577092]).appendPoint([16.5587234,83.5103042]).appendPoint([17.1558832,78.646828]).close().innerToCAG()
).union(
    new CSG.Path2D([[19.227662,61.7735434],[35.9024374,63.8209484]]).appendPoint([35.3052776,68.6844246]).appendPoint([18.6305022,66.6370196]).appendPoint([19.227662,61.7735434]).close().innerToCAG()
).union(
    new CSG.Path2D([[23.3712196,28.0269742],[40.045995,30.0743792]]).appendPoint([39.4488352,34.9378554]).appendPoint([22.7740598,32.8904504]).appendPoint([23.3712196,28.0269742]).close().innerToCAG()
).extrude({ offset: [0, 0, 0.6] });
}


function switch_rebates_lower_extrude_0_6_outline_fn(){
    return new CSG.Path2D([[99.9123089,-7.7991476],[113.8401401,-17.1935883]]).appendPoint([116.5801853,-13.1313042]).appendPoint([102.6523541,-3.7368635]).appendPoint([99.9123089,-7.7991476]).close().innerToCAG()
.union(
    new CSG.Path2D([[115.3813269,-18.6521661],[125.0174111,-32.4139204]]).appendPoint([129.0312561,-29.6033959]).appendPoint([119.3951719,-15.8416416]).appendPoint([115.3813269,-18.6521661]).close().innerToCAG()
).union(
    new CSG.Path2D([[45.5219231,-9.6644389],[60.9864046,-3.1001559]]).appendPoint([59.0718221,1.4103179]).appendPoint([43.6073406,-5.1539651]).appendPoint([45.5219231,-9.6644389]).close().innerToCAG()
).union(
    new CSG.Path2D([[81.8918527,-2.2779168],[98.0410492,-6.9086243]]).appendPoint([99.3916723,-2.198442]).appendPoint([83.2424758,2.4322655]).appendPoint([81.8918527,-2.2779168]).close().innerToCAG()
).union(
    new CSG.Path2D([[1.3965424,33.586004],[17.5457389,38.2167115]]).appendPoint([16.1951158,42.9268938]).appendPoint([0.0459193,38.2961863]).appendPoint([1.3965424,33.586004]).close().innerToCAG()
).union(
    new CSG.Path2D([[10.7682124,0.9031064],[26.9174089,5.5338139]]).appendPoint([25.5667858,10.2439962]).appendPoint([9.4175893,5.6132887]).appendPoint([10.7682124,0.9031064]).close().innerToCAG()
).union(
    new CSG.Path2D([[-3.2892926,49.9274528],[12.8599039,54.5581603]]).appendPoint([11.5092808,59.2683426]).appendPoint([-4.6399157,54.6376351]).appendPoint([-3.2892926,49.9274528]).close().innerToCAG()
).union(
    new CSG.Path2D([[6.0823774,17.2445552],[22.2315739,21.8752627]]).appendPoint([20.8809508,26.585445]).appendPoint([4.7317543,21.9547375]).appendPoint([6.0823774,17.2445552]).close().innerToCAG()
).union(
    new CSG.Path2D([[-20.4507154,40.8452963],[-4.3015189,45.4760038]]).appendPoint([-5.652142,50.1861861]).appendPoint([-21.8013385,45.5554786]).appendPoint([-20.4507154,40.8452963]).close().innerToCAG()
).union(
    new CSG.Path2D([[-15.7648804,24.5038475],[0.3843161,29.134555]]).appendPoint([-0.966307,33.8447373]).appendPoint([-17.1155035,29.2140298]).appendPoint([-15.7648804,24.5038475]).close().innerToCAG()
).union(
    new CSG.Path2D([[-11.0790454,8.1623987],[5.0701511,12.7931062]]).appendPoint([3.719528,17.5032885]).appendPoint([-12.4296685,12.872581]).appendPoint([-11.0790454,8.1623987]).close().innerToCAG()
).union(
    new CSG.Path2D([[-6.3932104,-8.1790501],[9.7559861,-3.5483426]]).appendPoint([8.405363,1.1618397]).appendPoint([-7.7438335,-3.4688678]).appendPoint([-6.3932104,-8.1790501]).close().innerToCAG()
).union(
    new CSG.Path2D([[41.570704,47.5327822],[58.370704,47.5327822]]).appendPoint([58.370704,52.4327822]).appendPoint([41.570704,52.4327822]).appendPoint([41.570704,47.5327822]).close().innerToCAG()
).union(
    new CSG.Path2D([[41.570704,81.5327822],[58.370704,81.5327822]]).appendPoint([58.370704,86.4327822]).appendPoint([41.570704,86.4327822]).appendPoint([41.570704,81.5327822]).close().innerToCAG()
).union(
    new CSG.Path2D([[41.570704,64.5327822],[58.370704,64.5327822]]).appendPoint([58.370704,69.4327822]).appendPoint([41.570704,69.4327822]).appendPoint([41.570704,64.5327822]).close().innerToCAG()
).union(
    new CSG.Path2D([[41.570704,30.5327822],[58.370704,30.5327822]]).appendPoint([58.370704,35.4327822]).appendPoint([41.570704,35.4327822]).appendPoint([41.570704,30.5327822]).close().innerToCAG()
).union(
    new CSG.Path2D([[60.6515116,41.0921848],[77.4105877,39.920276]]).appendPoint([77.7523944,44.8083398]).appendPoint([60.9933183,45.9802486]).appendPoint([60.6515116,41.0921848]).close().innerToCAG()
).union(
    new CSG.Path2D([[80.3725498,50.7400164],[97.1316259,49.5681076]]).appendPoint([97.4734326,54.4561714]).appendPoint([80.7143565,55.6280802]).appendPoint([80.3725498,50.7400164]).close().innerToCAG()
).union(
    new CSG.Path2D([[79.1866897,33.7814275],[95.9457658,32.6095187]]).appendPoint([96.2875725,37.4975825]).appendPoint([79.5284964,38.6694913]).appendPoint([79.1866897,33.7814275]).close().innerToCAG()
).union(
    new CSG.Path2D([[78.0008296,16.8228386],[94.7599057,15.6509298]]).appendPoint([95.1017124,20.5389936]).appendPoint([78.3426363,21.7109024]).appendPoint([78.0008296,16.8228386]).close().innerToCAG()
).union(
    new CSG.Path2D([[81.5584099,67.6986053],[98.317486,66.5266965]]).appendPoint([98.6592927,71.4147603]).appendPoint([81.9002166,72.5866691]).appendPoint([81.5584099,67.6986053]).close().innerToCAG()
).union(
    new CSG.Path2D([[63.0232318,75.0093626],[79.7823079,73.8374538]]).appendPoint([80.1241146,78.7255176]).appendPoint([63.3650385,79.8974264]).appendPoint([63.0232318,75.0093626]).close().innerToCAG()
).union(
    new CSG.Path2D([[61.8373717,58.0507737],[78.5964478,56.8788649]]).appendPoint([78.9382545,61.7669287]).appendPoint([62.1791784,62.9388375]).appendPoint([61.8373717,58.0507737]).close().innerToCAG()
).union(
    new CSG.Path2D([[59.4656515,24.1335959],[76.2247276,22.9616871]]).appendPoint([76.5665343,27.8497509]).appendPoint([59.8074582,29.0216597]).appendPoint([59.4656515,24.1335959]).close().innerToCAG()
).union(
    new CSG.Path2D([[63.1312625,-2.6314751],[79.9210284,-2.0451636]]).appendPoint([79.7500209,2.8518515]).appendPoint([62.960255,2.26554]).appendPoint([63.1312625,-2.6314751]).close().innerToCAG()
).union(
    new CSG.Path2D([[20.1173082,54.5279564],[36.7920836,56.5753614]]).appendPoint([36.1949238,61.4388376]).appendPoint([19.5201484,59.3914326]).appendPoint([20.1173082,54.5279564]).close().innerToCAG()
).union(
    new CSG.Path2D([[22.189087,37.6546718],[38.8638624,39.7020768]]).appendPoint([38.2667026,44.565553]).appendPoint([21.5919272,42.518148]).appendPoint([22.189087,37.6546718]).close().innerToCAG()
).union(
    new CSG.Path2D([[24.2608658,20.7813872],[40.9356412,22.8287922]]).appendPoint([40.3384814,27.6922684]).appendPoint([23.663706,25.6448634]).appendPoint([24.2608658,20.7813872]).close().innerToCAG()
).union(
    new CSG.Path2D([[18.0455294,71.401241],[34.7203048,73.448646]]).appendPoint([34.123145,78.3121222]).appendPoint([17.4483696,76.2647172]).appendPoint([18.0455294,71.401241]).close().innerToCAG()
).extrude({ offset: [0, 0, 0.6] });
}


function encoder_rebates_upper_extrude_0_6_outline_fn(){
    return new CSG.Path2D([[105.7111346,15.286122],[106.3668454,24.6632241]]).appendPoint([102.3765892,24.94225]).appendPoint([101.7208784,15.5651479]).appendPoint([105.7111346,15.286122]).close().innerToCAG()
.extrude({ offset: [0, 0, 0.6] });
}


function encoder_rebates_lower_extrude_0_6_outline_fn(){
    return new CSG.Path2D([[117.9811724,14.4281174],[118.6368832,23.8052195]]).appendPoint([114.646627,24.0842454]).appendPoint([113.9909162,14.7071433]).appendPoint([117.9811724,14.4281174]).close().innerToCAG()
.extrude({ offset: [0, 0, 0.6] });
}


function m2_plate_holes_extrude_15_outline_fn(){
    return CAG.circle({"center":[14.22087,-4.2446266],"radius":1.1})
.union(
    CAG.circle({"center":[75.8216197,17.9239338],"radius":1.1})
).union(
    CAG.circle({"center":[86.2127198,85.5173426],"radius":1.1})
).union(
    CAG.circle({"center":[37.470704,87.1327822],"radius":1.1})
).union(
    CAG.circle({"center":[-11.1169522,62.3511296],"radius":1.1})
).extrude({ offset: [0, 0, 15] });
}


function mcu_cover_cavity_extrude_5_outline_fn(){
    return new CSG.Path2D([[104.0014572,81.8675722],[133.9283787,79.7748779]]).appendArc([137.1757052,76.039256],{"radius":3.5,"clockwise":true,"large":false}).appendPoint([131.5455827,-4.4752468]).appendPoint([99.4254325,16.4273705]).appendPoint([104.0014572,81.8675722]).close().innerToCAG()
.subtract(
    CAG.circle({"center":[123.666969,4.7078182],"radius":3})
.union(
    CAG.circle({"center":[128.1208966,75.569744],"radius":3})
)).extrude({ offset: [0, 0, 5] });
}


function m2_mcu_pillar_insert_extrude_4_5_outline_fn(){
    return CAG.circle({"center":[123.666969,4.7078182],"radius":1.6})
.union(
    CAG.circle({"center":[128.1208966,75.569744],"radius":1.6})
).extrude({ offset: [0, 0, 4.5] });
}


function jst_cutout_extrude_6_outline_fn(){
    return new CSG.Path2D([[122.2367289,55.9323671],[131.2148054,55.3045588]]).appendPoint([132.2262743,69.7692375]).appendPoint([123.2481978,70.3970458]).appendPoint([122.2367289,55.9323671]).close().innerToCAG()
.extrude({ offset: [0, 0, 6] });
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
                let top__part_1 = mcu_cover_solid_extrude_6_5_outline_fn();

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
                let top__part_2 = encoder_tube_solid_extrude_7_5_outline_fn();

                // make sure that rotations are relative
                let top__part_2_bounds = top__part_2.getBounds();
                let top__part_2_x = top__part_2_bounds[0].x + (top__part_2_bounds[1].x - top__part_2_bounds[0].x) / 2
                let top__part_2_y = top__part_2_bounds[0].y + (top__part_2_bounds[1].y - top__part_2_bounds[0].y) / 2
                top__part_2 = translate([-top__part_2_x, -top__part_2_y, 0], top__part_2);
                top__part_2 = rotate([0,0,0], top__part_2);
                top__part_2 = translate([top__part_2_x, top__part_2_y, 0], top__part_2);

                top__part_2 = translate([0,0,0], top__part_2);
                result = result.union(top__part_2);
                
            

                // creating part 3 of case top
                let top__part_3 = switch_holes_extrude_15_outline_fn();

                // make sure that rotations are relative
                let top__part_3_bounds = top__part_3.getBounds();
                let top__part_3_x = top__part_3_bounds[0].x + (top__part_3_bounds[1].x - top__part_3_bounds[0].x) / 2
                let top__part_3_y = top__part_3_bounds[0].y + (top__part_3_bounds[1].y - top__part_3_bounds[0].y) / 2
                top__part_3 = translate([-top__part_3_x, -top__part_3_y, 0], top__part_3);
                top__part_3 = rotate([0,0,0], top__part_3);
                top__part_3 = translate([top__part_3_x, top__part_3_y, 0], top__part_3);

                top__part_3 = translate([0,0,-1], top__part_3);
                result = result.subtract(top__part_3);
                
            

                // creating part 4 of case top
                let top__part_4 = encoder_hole_extrude_15_outline_fn();

                // make sure that rotations are relative
                let top__part_4_bounds = top__part_4.getBounds();
                let top__part_4_x = top__part_4_bounds[0].x + (top__part_4_bounds[1].x - top__part_4_bounds[0].x) / 2
                let top__part_4_y = top__part_4_bounds[0].y + (top__part_4_bounds[1].y - top__part_4_bounds[0].y) / 2
                top__part_4 = translate([-top__part_4_x, -top__part_4_y, 0], top__part_4);
                top__part_4 = rotate([0,0,0], top__part_4);
                top__part_4 = translate([top__part_4_x, top__part_4_y, 0], top__part_4);

                top__part_4 = translate([0,0,-1], top__part_4);
                result = result.subtract(top__part_4);
                
            

                // creating part 5 of case top
                let top__part_5 = extra_button_hole_extrude_15_outline_fn();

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
                let top__part_6 = switch_rebates_upper_extrude_0_6_outline_fn();

                // make sure that rotations are relative
                let top__part_6_bounds = top__part_6.getBounds();
                let top__part_6_x = top__part_6_bounds[0].x + (top__part_6_bounds[1].x - top__part_6_bounds[0].x) / 2
                let top__part_6_y = top__part_6_bounds[0].y + (top__part_6_bounds[1].y - top__part_6_bounds[0].y) / 2
                top__part_6 = translate([-top__part_6_x, -top__part_6_y, 0], top__part_6);
                top__part_6 = rotate([0,0,0], top__part_6);
                top__part_6 = translate([top__part_6_x, top__part_6_y, 0], top__part_6);

                top__part_6 = translate([0,0,0], top__part_6);
                result = result.subtract(top__part_6);
                
            

                // creating part 7 of case top
                let top__part_7 = switch_rebates_lower_extrude_0_6_outline_fn();

                // make sure that rotations are relative
                let top__part_7_bounds = top__part_7.getBounds();
                let top__part_7_x = top__part_7_bounds[0].x + (top__part_7_bounds[1].x - top__part_7_bounds[0].x) / 2
                let top__part_7_y = top__part_7_bounds[0].y + (top__part_7_bounds[1].y - top__part_7_bounds[0].y) / 2
                top__part_7 = translate([-top__part_7_x, -top__part_7_y, 0], top__part_7);
                top__part_7 = rotate([0,0,0], top__part_7);
                top__part_7 = translate([top__part_7_x, top__part_7_y, 0], top__part_7);

                top__part_7 = translate([0,0,0], top__part_7);
                result = result.subtract(top__part_7);
                
            

                // creating part 8 of case top
                let top__part_8 = encoder_rebates_upper_extrude_0_6_outline_fn();

                // make sure that rotations are relative
                let top__part_8_bounds = top__part_8.getBounds();
                let top__part_8_x = top__part_8_bounds[0].x + (top__part_8_bounds[1].x - top__part_8_bounds[0].x) / 2
                let top__part_8_y = top__part_8_bounds[0].y + (top__part_8_bounds[1].y - top__part_8_bounds[0].y) / 2
                top__part_8 = translate([-top__part_8_x, -top__part_8_y, 0], top__part_8);
                top__part_8 = rotate([0,0,0], top__part_8);
                top__part_8 = translate([top__part_8_x, top__part_8_y, 0], top__part_8);

                top__part_8 = translate([0,0,0], top__part_8);
                result = result.subtract(top__part_8);
                
            

                // creating part 9 of case top
                let top__part_9 = encoder_rebates_lower_extrude_0_6_outline_fn();

                // make sure that rotations are relative
                let top__part_9_bounds = top__part_9.getBounds();
                let top__part_9_x = top__part_9_bounds[0].x + (top__part_9_bounds[1].x - top__part_9_bounds[0].x) / 2
                let top__part_9_y = top__part_9_bounds[0].y + (top__part_9_bounds[1].y - top__part_9_bounds[0].y) / 2
                top__part_9 = translate([-top__part_9_x, -top__part_9_y, 0], top__part_9);
                top__part_9 = rotate([0,0,0], top__part_9);
                top__part_9 = translate([top__part_9_x, top__part_9_y, 0], top__part_9);

                top__part_9 = translate([0,0,0], top__part_9);
                result = result.subtract(top__part_9);
                
            

                // creating part 10 of case top
                let top__part_10 = m2_plate_holes_extrude_15_outline_fn();

                // make sure that rotations are relative
                let top__part_10_bounds = top__part_10.getBounds();
                let top__part_10_x = top__part_10_bounds[0].x + (top__part_10_bounds[1].x - top__part_10_bounds[0].x) / 2
                let top__part_10_y = top__part_10_bounds[0].y + (top__part_10_bounds[1].y - top__part_10_bounds[0].y) / 2
                top__part_10 = translate([-top__part_10_x, -top__part_10_y, 0], top__part_10);
                top__part_10 = rotate([0,0,0], top__part_10);
                top__part_10 = translate([top__part_10_x, top__part_10_y, 0], top__part_10);

                top__part_10 = translate([0,0,-1], top__part_10);
                result = result.subtract(top__part_10);
                
            

                // creating part 11 of case top
                let top__part_11 = mcu_cover_cavity_extrude_5_outline_fn();

                // make sure that rotations are relative
                let top__part_11_bounds = top__part_11.getBounds();
                let top__part_11_x = top__part_11_bounds[0].x + (top__part_11_bounds[1].x - top__part_11_bounds[0].x) / 2
                let top__part_11_y = top__part_11_bounds[0].y + (top__part_11_bounds[1].y - top__part_11_bounds[0].y) / 2
                top__part_11 = translate([-top__part_11_x, -top__part_11_y, 0], top__part_11);
                top__part_11 = rotate([0,0,0], top__part_11);
                top__part_11 = translate([top__part_11_x, top__part_11_y, 0], top__part_11);

                top__part_11 = translate([0,0,-1], top__part_11);
                result = result.subtract(top__part_11);
                
            

                // creating part 12 of case top
                let top__part_12 = m2_mcu_pillar_insert_extrude_4_5_outline_fn();

                // make sure that rotations are relative
                let top__part_12_bounds = top__part_12.getBounds();
                let top__part_12_x = top__part_12_bounds[0].x + (top__part_12_bounds[1].x - top__part_12_bounds[0].x) / 2
                let top__part_12_y = top__part_12_bounds[0].y + (top__part_12_bounds[1].y - top__part_12_bounds[0].y) / 2
                top__part_12 = translate([-top__part_12_x, -top__part_12_y, 0], top__part_12);
                top__part_12 = rotate([0,0,0], top__part_12);
                top__part_12 = translate([top__part_12_x, top__part_12_y, 0], top__part_12);

                top__part_12 = translate([0,0,-1], top__part_12);
                result = result.subtract(top__part_12);
                
            

                // creating part 13 of case top
                let top__part_13 = jst_cutout_extrude_6_outline_fn();

                // make sure that rotations are relative
                let top__part_13_bounds = top__part_13.getBounds();
                let top__part_13_x = top__part_13_bounds[0].x + (top__part_13_bounds[1].x - top__part_13_bounds[0].x) / 2
                let top__part_13_y = top__part_13_bounds[0].y + (top__part_13_bounds[1].y - top__part_13_bounds[0].y) / 2
                top__part_13 = translate([-top__part_13_x, -top__part_13_y, 0], top__part_13);
                top__part_13 = rotate([0,0,0], top__part_13);
                top__part_13 = translate([top__part_13_x, top__part_13_y, 0], top__part_13);

                top__part_13 = translate([0,0,-1], top__part_13);
                result = result.subtract(top__part_13);
                
            
                    return result;
                }
            
            
        
            function main() {
                return top_case_fn();
            }

        
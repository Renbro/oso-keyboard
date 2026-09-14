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


function switch_rebates_extrude_0_6_outline_fn(){
    return new CSG.Path2D([[46.4206047,-11.7816],[61.8850862,-5.2173171]]).appendPoint([55.3208033,10.2471644]).appendPoint([39.8563218,3.6828815]).appendPoint([46.4206047,-11.7816]).close().innerToCAG()
.union(
    new CSG.Path2D([[113.4972773,-19.9713919],[123.1333614,-33.7331462]]).appendPoint([136.8951157,-24.0970621]).appendPoint([127.2590316,-10.3353078]).appendPoint([113.4972773,-19.9713919]).close().innerToCAG()
).union(
    new CSG.Path2D([[118.7554354,-1.5879569],[130.840344,-13.2582175]]).appendPoint([142.5106046,-1.1733089]).appendPoint([130.425696,10.4969517]).appendPoint([118.7554354,-1.5879569]).close().innerToCAG()
).union(
    new CSG.Path2D([[81.39797,65.404208],[98.157046,64.2322992]]).appendPoint([99.3289548,80.9913752]).appendPoint([82.5698788,82.163284]).appendPoint([81.39797,65.404208]).close().innerToCAG()
).union(
    new CSG.Path2D([[77.8403897,14.5284413],[94.5994657,13.3565325]]).appendPoint([95.7713745,30.1156085]).appendPoint([79.0122985,31.2875173]).appendPoint([77.8403897,14.5284413]).close().innerToCAG()
).union(
    new CSG.Path2D([[62.8627919,72.7149653],[79.6218679,71.5430565]]).appendPoint([80.7937767,88.3021325]).appendPoint([64.0347007,89.4740413]).appendPoint([62.8627919,72.7149653]).close().innerToCAG()
).union(
    new CSG.Path2D([[80.2121099,48.4456191],[96.9711859,47.2737103]]).appendPoint([98.1430947,64.0327863]).appendPoint([81.3840187,65.2046951]).appendPoint([80.2121099,48.4456191]).close().innerToCAG()
).union(
    new CSG.Path2D([[79.0262498,31.4870302],[95.7853258,30.3151214]]).appendPoint([96.9572346,47.0741974]).appendPoint([80.1981586,48.2461062]).appendPoint([79.0262498,31.4870302]).close().innerToCAG()
).union(
    new CSG.Path2D([[59.3052116,21.8391986],[76.0642876,20.6672898]]).appendPoint([77.2361964,37.4263658]).appendPoint([60.4771204,38.5982746]).appendPoint([59.3052116,21.8391986]).close().innerToCAG()
).union(
    new CSG.Path2D([[61.6769318,55.7563764],[78.4360078,54.5844676]]).appendPoint([79.6079166,71.3435436]).appendPoint([62.8488406,72.5154524]).appendPoint([61.6769318,55.7563764]).close().innerToCAG()
).union(
    new CSG.Path2D([[60.4910717,38.7977875],[77.2501477,37.6258787]]).appendPoint([78.4220565,54.3849547]).appendPoint([61.6629805,55.5568635]).appendPoint([60.4910717,38.7977875]).close().innerToCAG()
).union(
    new CSG.Path2D([[11.4021783,-1.3077955],[27.5513748,3.322912]]).appendPoint([22.9206673,19.4721085]).appendPoint([6.7714708,14.841401]).appendPoint([11.4021783,-1.3077955]).close().innerToCAG()
).union(
    new CSG.Path2D([[-10.4450795,5.9514968],[5.704117,10.5822043]]).appendPoint([1.0734095,26.7314008]).appendPoint([-15.075787,22.1006933]).appendPoint([-10.4450795,5.9514968]).close().innerToCAG()
).union(
    new CSG.Path2D([[-5.7592445,-10.389952],[10.389952,-5.7592445]]).appendPoint([5.7592445,10.389952]).appendPoint([-10.389952,5.7592445]).appendPoint([-5.7592445,-10.389952]).close().innerToCAG()
).union(
    new CSG.Path2D([[-2.6553267,47.7165509],[13.4938698,52.3472584]]).appendPoint([8.8631623,68.4964549]).appendPoint([-7.2860342,63.8657474]).appendPoint([-2.6553267,47.7165509]).close().innerToCAG()
).union(
    new CSG.Path2D([[2.0305083,31.3751021],[18.1797048,36.0058096]]).appendPoint([13.5489973,52.1550061]).appendPoint([-2.6001992,47.5242986]).appendPoint([2.0305083,31.3751021]).close().innerToCAG()
).union(
    new CSG.Path2D([[-19.8167495,38.6343944],[-3.667553,43.2651019]]).appendPoint([-8.2982605,59.4142984]).appendPoint([-24.447457,54.7835909]).appendPoint([-19.8167495,38.6343944]).close().innerToCAG()
).union(
    new CSG.Path2D([[-15.1309145,22.2929456],[1.018282,26.9236531]]).appendPoint([-3.6124255,43.0728496]).appendPoint([-19.761622,38.4421421]).appendPoint([-15.1309145,22.2929456]).close().innerToCAG()
).union(
    new CSG.Path2D([[81.2578868,-4.4888187],[97.4070833,-9.1195262]]).appendPoint([102.0377908,7.0296703]).appendPoint([85.8885943,11.6603778]).appendPoint([81.2578868,-4.4888187]).close().innerToCAG()
).union(
    new CSG.Path2D([[6.7163433,15.0336533],[22.8655398,19.6643608]]).appendPoint([18.2348323,35.8135573]).appendPoint([2.0856358,31.1828498]).appendPoint([6.7163433,15.0336533]).close().innerToCAG()
).union(
    new CSG.Path2D([[98.6261652,-9.705934],[112.5539964,-19.1003748]]).appendPoint([121.9484372,-5.1725436]).appendPoint([108.020606,4.2218972]).appendPoint([98.6261652,-9.705934]).close().innerToCAG()
).union(
    new CSG.Path2D([[41.570704,79.2327822],[58.370704,79.2327822]]).appendPoint([58.370704,96.0327822]).appendPoint([41.570704,96.0327822]).appendPoint([41.570704,79.2327822]).close().innerToCAG()
).union(
    new CSG.Path2D([[41.570704,45.2327822],[58.370704,45.2327822]]).appendPoint([58.370704,62.0327822]).appendPoint([41.570704,62.0327822]).appendPoint([41.570704,45.2327822]).close().innerToCAG()
).union(
    new CSG.Path2D([[41.570704,28.2327822],[58.370704,28.2327822]]).appendPoint([58.370704,45.0327822]).appendPoint([41.570704,45.0327822]).appendPoint([41.570704,28.2327822]).close().innerToCAG()
).union(
    new CSG.Path2D([[41.570704,62.2327822],[58.370704,62.2327822]]).appendPoint([58.370704,79.0327822]).appendPoint([41.570704,79.0327822]).appendPoint([41.570704,62.2327822]).close().innerToCAG()
).union(
    new CSG.Path2D([[63.2115313,-4.930074],[80.0012972,-4.3437625]]).appendPoint([79.4149857,12.4460034]).appendPoint([62.6252198,11.8596919]).appendPoint([63.2115313,-4.930074]).close().innerToCAG()
).union(
    new CSG.Path2D([[97.7602129,9.5150309],[112.9236457,2.2824445]]).appendPoint([120.1562321,17.4458773]).appendPoint([104.9927993,24.6784637]).appendPoint([97.7602129,9.5150309]).close().innerToCAG()
).union(
    new CSG.Path2D([[20.3976077,52.2451003],[37.0723831,54.2925053]]).appendPoint([35.0249781,70.9672807]).appendPoint([18.3502027,68.9198757]).appendPoint([20.3976077,52.2451003]).close().innerToCAG()
).union(
    new CSG.Path2D([[18.3258289,69.1183849],[35.0006043,71.1657899]]).appendPoint([32.9531993,87.8405653]).appendPoint([16.2784239,85.7931603]).appendPoint([18.3258289,69.1183849]).close().innerToCAG()
).union(
    new CSG.Path2D([[22.4693865,35.3718157],[39.1441619,37.4192207]]).appendPoint([37.0967569,54.0939961]).appendPoint([20.4219815,52.0465911]).appendPoint([22.4693865,35.3718157]).close().innerToCAG()
).union(
    new CSG.Path2D([[24.5411653,18.4985311],[41.2159407,20.5459361]]).appendPoint([39.1685357,37.2207115]).appendPoint([22.4937603,35.1733065]).appendPoint([24.5411653,18.4985311]).close().innerToCAG()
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
                let top__part_3 = switch_rebates_extrude_0_6_outline_fn();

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
                let top__part_4 = m2_plate_holes_extrude_15_outline_fn();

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
                let top__part_5 = mono_mcu_cavity_extrude_11_4_outline_fn();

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
                let top__part_6 = mcu_pillar_insert_extrude_7_outline_fn();

                // make sure that rotations are relative
                let top__part_6_bounds = top__part_6.getBounds();
                let top__part_6_x = top__part_6_bounds[0].x + (top__part_6_bounds[1].x - top__part_6_bounds[0].x) / 2
                let top__part_6_y = top__part_6_bounds[0].y + (top__part_6_bounds[1].y - top__part_6_bounds[0].y) / 2
                top__part_6 = translate([-top__part_6_x, -top__part_6_y, 0], top__part_6);
                top__part_6 = rotate([0,0,0], top__part_6);
                top__part_6 = translate([top__part_6_x, top__part_6_y, 0], top__part_6);

                top__part_6 = translate([0,0,0], top__part_6);
                result = result.subtract(top__part_6);
                
            
                    return result;
                }
            
            
        
            function main() {
                return top_case_fn();
            }

        
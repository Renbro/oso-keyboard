function pcb_smooth_extrude_1_2_outline_fn(){
    return new CSG.Path2D([[-7.1685543,-9.4658554],[-26.321345,57.3278639]]).appendArc([-24.6267149,60.9090293],{"radius":3,"clockwise":true,"large":false}).appendPoint([-12.7866098,66.0210208]).appendArc([-12.6114827,66.090196],{"radius":3,"clockwise":true,"large":false}).appendPoint([5.6745173,72.6575718]).appendArc([7.5560005,74.6961332],{"radius":3,"clockwise":false,"large":false}).appendPoint([10.4577796,85.4013029]).appendArc([12.8554709,87.5748436],{"radius":3,"clockwise":true,"large":false}).appendPoint([35.0343369,91.3069442]).appendArc([37.4469447,93.537745],{"radius":3,"clockwise":false,"large":false}).appendPoint([38.4026057,97.360389]).appendArc([41.3130332,99.6327822],{"radius":3,"clockwise":true,"large":false}).appendPoint([60.9707039,99.6327822]).appendArc([63.7399347,97.7866284],{"radius":3,"clockwise":true,"large":false}).appendPoint([64.8321339,95.1653505]).appendArc([67.1084197,93.3599729],{"radius":3,"clockwise":false,"large":false}).appendPoint([82.2584402,90.8362956]).appendArc([82.8662444,90.6678336],{"radius":3,"clockwise":true,"large":false}).appendPoint([100.0213584,83.9014096]).appendArc([101.6174126,82.4248971],{"radius":3,"clockwise":true,"large":false}).appendPoint([102.9773196,79.6344054]).appendArc([105.4648535,77.9559625],{"radius":3,"clockwise":false,"large":false}).appendPoint([127.1791378,76.4375517]).appendArc([129.9625604,73.23559],{"radius":3,"clockwise":true,"large":false}).appendPoint([126.5173471,23.9667442]).appendArc([127.4401748,21.5859174],{"radius":3,"clockwise":false,"large":false}).appendPoint([147.5545004,2.4135338]).appendArc([148.0174001,-1.3658499],{"radius":3,"clockwise":true,"large":false}).appendPoint([139.3541309,-15.012858]).appendArc([138.9727706,-17.3333403],{"radius":3,"clockwise":false,"large":false}).appendPoint([140.7663495,-24.6674703]).appendArc([139.5729543,-27.8375825],{"radius":3,"clockwise":true,"large":false}).appendPoint([127.7377779,-36.1246622]).appendArc([123.5595925,-35.3879354],{"radius":3,"clockwise":true,"large":false}).appendPoint([114.5464693,-22.5158615]).appendArc([114.1769308,-22.0823855],{"radius":3,"clockwise":false,"large":false}).appendPoint([110.4192436,-18.4403271]).appendArc([110.0089048,-18.1074196],{"radius":3,"clockwise":false,"large":false}).appendPoint([100.4726352,-11.6751245]).appendArc([100.070392,-11.4468147],{"radius":3,"clockwise":false,"large":false}).appendPoint([95.1521428,-9.1368914]).appendArc([94.7037195,-8.9685288],{"radius":3,"clockwise":false,"large":false}).appendPoint([83.6287769,-5.7928401]).appendArc([83.1627818,-5.6984145],{"radius":3,"clockwise":false,"large":false}).appendPoint([77.8557291,-5.0552746]).appendArc([77.3901135,-5.0353128],{"radius":3,"clockwise":false,"large":false}).appendPoint([65.9047832,-5.4363893]).appendArc([65.3634935,-5.5049374],{"radius":3,"clockwise":false,"large":false}).appendPoint([60.1811881,-6.6476463]).appendArc([59.6549829,-6.815756],{"radius":3,"clockwise":false,"large":false}).appendPoint([47.0190579,-12.1793879]).appendArc([43.3449609,-11.0733121],{"radius":3,"clockwise":true,"large":false}).appendPoint([38.3072798,-3.4597456]).appendArc([35.1000907,-2.1992673],{"radius":3,"clockwise":false,"large":false}).appendPoint([-3.579484,-11.5548603]).appendArc([-7.1685543,-9.4658554],{"radius":3,"clockwise":true,"large":false}).close().innerToCAG()
.extrude({ offset: [0, 0, 1.2] });
}


function mono_mcu_roof_solid_extrude_9_outline_fn(){
    return new CSG.Path2D([[102.217795,81.1929288],[102.9773196,79.6344054]]).appendArc([105.4648535,77.9559625],{"radius":3,"clockwise":false,"large":false}).appendPoint([127.1791378,76.4375517]).appendArc([129.9625604,73.23559],{"radius":3,"clockwise":true,"large":false}).appendPoint([126.5173471,23.9667442]).appendArc([127.0646799,22.0195974],{"radius":3,"clockwise":false,"large":false}).appendArc([126.8828356,22.0256762],{"radius":2.5,"clockwise":true,"large":false}).appendPoint([113.9145027,22.9325103]).appendArc([112.7574938,23.3104398],{"radius":2.5,"clockwise":true,"large":false}).appendPoint([99.3147707,31.7687609]).appendArc([98.1522607,34.0591325],{"radius":2.5,"clockwise":true,"large":false}).appendPoint([101.3261802,79.4482969]).appendArc([102.217795,81.1929288],{"radius":2.5,"clockwise":true,"large":false}).close().innerToCAG()
.extrude({ offset: [0, 0, 9] });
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


function m2_plate_holes_extrude_15_outline_fn(){
    return CAG.circle({"center":[14.22087,-4.2446266],"radius":1.1})
.union(
    CAG.circle({"center":[65.8626109,16.575548],"radius":1.1})
).union(
    CAG.circle({"center":[135.026021,-15.1513098],"radius":1.1})
).union(
    CAG.circle({"center":[100.0532406,25.4054469],"radius":1.1})
).union(
    CAG.circle({"center":[126.0664987,67.6938663],"radius":1.1})
).union(
    CAG.circle({"center":[86.2127198,85.5173426],"radius":1.1})
).union(
    CAG.circle({"center":[37.470704,87.1327822],"radius":1.1})
).union(
    CAG.circle({"center":[-11.1169522,62.3511296],"radius":1.1})
).extrude({ offset: [0, 0, 15] });
}


function mono_mcu_cavity_extrude_8_4_outline_fn(){
    return new CSG.Path2D.arc({"center":[105.674123,80.9486546],"radius":2.5,"startangle":222.1258461,"endangle":265.9999987}).appendPoint([127.214016,76.9363337]).appendArc([130.4613425,73.2007118],{"radius":3.5,"clockwise":true,"large":false}).appendPoint([127.0572266,24.5195863]).appendPoint([114.0888939,25.4264204]).appendPoint([100.6461708,33.8847415]).appendPoint([103.8199397,79.2717515]).close().innerToCAG()
.subtract(
    CAG.circle({"center":[126.0664987,67.6938663],"radius":2.5})
).extrude({ offset: [0, 0, 8.4] });
}




                function top_case_fn() {
                    

                // creating part 0 of case top
                let top__part_0 = pcb_smooth_extrude_1_2_outline_fn();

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
                let top__part_1 = mono_mcu_roof_solid_extrude_9_outline_fn();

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
                let top__part_3 = m2_plate_holes_extrude_15_outline_fn();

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
                let top__part_4 = mono_mcu_cavity_extrude_8_4_outline_fn();

                // make sure that rotations are relative
                let top__part_4_bounds = top__part_4.getBounds();
                let top__part_4_x = top__part_4_bounds[0].x + (top__part_4_bounds[1].x - top__part_4_bounds[0].x) / 2
                let top__part_4_y = top__part_4_bounds[0].y + (top__part_4_bounds[1].y - top__part_4_bounds[0].y) / 2
                top__part_4 = translate([-top__part_4_x, -top__part_4_y, 0], top__part_4);
                top__part_4 = rotate([0,0,0], top__part_4);
                top__part_4 = translate([top__part_4_x, top__part_4_y, 0], top__part_4);

                top__part_4 = translate([0,0,-1], top__part_4);
                result = result.subtract(top__part_4);
                
            
                    return result;
                }
            
            
        
            function main() {
                return top_case_fn();
            }

        
function test_plate_extrude_1_2_outline_fn(){
    return new CSG.Path2D([[-6.6870586,-9.6194203],[8.2558619,-8.3120842]]).appendArc([10.0739399,-6.1453834],{"radius":2,"clockwise":false,"large":false}).appendPoint([9.8996284,-4.1529939]).appendPoint([11.2353181,-4.0361362]).appendPoint([44.0311829,-19.8472194]).appendPoint([44.2527067,-20.7357028]).appendPoint([46.1369757,-20.2659018]).appendArc([46.6960994,-20.2079106],{"radius":2,"clockwise":true,"large":false}).appendPoint([86.6039935,-21.7111043]).appendArc([87.3739504,-21.8970715],{"radius":2,"clockwise":true,"large":false}).appendPoint([90.0167002,-23.1294059]).appendArc([90.3762489,-23.3456216],{"radius":2,"clockwise":true,"large":false}).appendPoint([105.7921169,-34.9798056]).appendArc([105.9513284,-35.113498],{"radius":2,"clockwise":true,"large":false}).appendPoint([108.2817328,-37.2866354]).appendArc([111.1084369,-37.1879248],{"radius":2,"clockwise":false,"large":false}).appendPoint([120.6564139,-26.9489729]).appendArc([120.5577034,-24.1222688],{"radius":2,"clockwise":false,"large":false}).appendPoint([117.7210327,-21.4770307]).appendArc([117.2294275,-19.2681725],{"radius":2,"clockwise":true,"large":false}).appendPoint([122.7937361,-5.4302947]).appendArc([122.991263,-5.0580597],{"radius":2,"clockwise":true,"large":false}).appendPoint([124.4571808,-2.8847473]).appendPoint([123.1529353,-2.0050226]).appendPoint([118.3057247,6.0558931]).appendArc([116.5817961,7.0252106],{"radius":2,"clockwise":false,"large":false}).appendPoint([109.8149433,6.9915665]).appendPoint([108.7054669,7.7399178]).appendPoint([108.1952658,6.9835136]).appendPoint([103.2931563,6.9591409]).appendArc([101.3344726,9.4090184],{"radius":2,"clockwise":true,"large":false}).appendPoint([113.3397996,61.4098026]).appendArc([111.8409617,63.8084449],{"radius":2,"clockwise":false,"large":false}).appendPoint([97.2254105,67.1827107]).appendArc([95.7265725,69.5813528],{"radius":2,"clockwise":true,"large":false}).appendPoint([96.1764747,71.5300933]).appendArc([94.6776368,73.9287354],{"radius":2,"clockwise":false,"large":false}).appendPoint([80.0620858,77.3030012]).appendArc([77.6634435,75.8041633],{"radius":2,"clockwise":false,"large":false}).appendPoint([77.4251662,74.7720709]).appendArc([73.5010494,75.5348421],{"radius":2,"clockwise":true,"large":false}).appendPoint([74.657999,82.8395338]).appendArc([72.9954913,85.1277795],{"radius":2,"clockwise":false,"large":false}).appendPoint([58.1801662,87.4742965]).appendArc([55.8919205,85.8117889],{"radius":2,"clockwise":false,"large":false}).appendPoint([54.4670912,76.815771]).appendArc([52.8814706,75.166985],{"radius":2,"clockwise":true,"large":false}).appendPoint([50.015717,74.5975962]).appendArc([47.6271793,76.6290502],{"radius":2,"clockwise":true,"large":false}).appendPoint([47.7053592,78.86783]).appendArc([45.7763765,80.9364107],{"radius":2,"clockwise":false,"large":false}).appendPoint([30.7855142,81.4599032]).appendArc([28.7169335,79.5309205],{"radius":2,"clockwise":false,"large":false}).appendPoint([28.2723759,66.8004555]).appendArc([27.3766133,65.2019174],{"radius":2,"clockwise":true,"large":false}).appendPoint([25.9515642,64.2597478]).appendArc([22.8561557,65.7537735],{"radius":2,"clockwise":true,"large":false}).appendPoint([22.8135814,66.2403994]).appendPoint([5.8782716,64.7587518]).appendArc([4.0601936,62.592051],{"radius":2,"clockwise":false,"large":false}).appendArc([2.2421157,60.42535],{"radius":2,"clockwise":true,"large":false}).appendPoint([-12.7008046,59.1180139]).appendArc([-14.5188826,56.9513131],{"radius":2,"clockwise":false,"large":false}).appendPoint([-13.2115465,42.0083925]).appendPoint([-13.1243907,41.0121979]).appendPoint([-11.7298989,25.0730826]).appendPoint([-11.6427431,24.076888]).appendPoint([-10.2482513,8.1377727]).appendPoint([-10.1610955,7.1415781]).appendPoint([-8.8537594,-7.8013423]).appendArc([-6.6870586,-9.6194203],{"radius":2,"clockwise":false,"large":false}).close().innerToCAG()
.subtract(
    new CSG.Path2D([[35.5724357,12.2506815],[41.9340928,12.0285275]]).appendArc([43.8396705,9.7168768],{"radius":2,"clockwise":true,"large":false}).appendPoint([43.3230203,6.454876]).appendArc([40.3235944,5.0498034],{"radius":2,"clockwise":true,"large":false}).appendPoint([34.4785875,8.5339582]).appendArc([35.5724357,12.2506815],{"radius":2,"clockwise":true,"large":false}).close().innerToCAG()
.union(
    new CSG.Path2D([[65.2720988,9.9025553],[72.7966284,8.1653807]]).appendArc([72.9668282,4.3152009],{"radius":2,"clockwise":true,"large":false}).appendPoint([64.55532,1.5720197]).appendPoint([63.859622,1.6574407]).appendPoint([63.8196764,1.3321099]).appendPoint([61.6356821,0.6198605]).appendPoint([62.84682,8.2666842]).appendArc([65.2720988,9.9025553],{"radius":2,"clockwise":true,"large":false}).close().innerToCAG()
).union(
    new CSG.Path2D([[82.7174876,-17.4086335],[95.224535,-23.2407655]]).appendPoint([101.056667,-10.7337181]).appendPoint([88.5496196,-4.9015861]).appendPoint([82.7174876,-17.4086335]).close().innerToCAG()
).union(
    new CSG.Path2D([[9.3434123,32.0362397],[23.0908991,33.2389889]]).appendPoint([21.8881499,46.9864757]).appendPoint([8.1406631,45.7837265]).appendPoint([9.3434123,32.0362397]).close().innerToCAG()
).union(
    new CSG.Path2D([[12.3067075,-1.8343801],[26.0541943,-0.6316309]]).appendPoint([24.8514451,13.1158559]).appendPoint([11.1039583,11.9131067]).appendPoint([12.3067075,-1.8343801]).close().innerToCAG()
).union(
    new CSG.Path2D([[7.8617647,48.9715496],[21.6092515,50.1742988]]).appendPoint([20.4065023,63.9217856]).appendPoint([6.6590155,62.7190364]).appendPoint([7.8617647,48.9715496]).close().innerToCAG()
).union(
    new CSG.Path2D([[10.8250599,15.1009298],[24.5725467,16.303679]]).appendPoint([23.3697975,30.0511658]).appendPoint([9.6223107,28.8484166]).appendPoint([10.8250599,15.1009298]).close().innerToCAG()
).union(
    new CSG.Path2D([[-10.7173116,43.3308117],[3.0301752,44.5335609]]).appendPoint([1.827426,58.2810477]).appendPoint([-11.9200608,57.0782985]).appendPoint([-10.7173116,43.3308117]).close().innerToCAG()
).union(
    new CSG.Path2D([[-9.235664,26.3955018],[4.5118228,27.598251]]).appendPoint([3.3090736,41.3457378]).appendPoint([-10.4384132,40.1429886]).appendPoint([-9.235664,26.3955018]).close().innerToCAG()
).union(
    new CSG.Path2D([[-6.2723688,-7.475118],[7.475118,-6.2723688]]).appendPoint([6.2723688,7.475118]).appendPoint([-7.475118,6.2723688]).appendPoint([-6.2723688,-7.475118]).close().innerToCAG()
).union(
    new CSG.Path2D([[-7.7540164,9.4601919],[5.9934704,10.6629411]]).appendPoint([4.7907212,24.4104279]).appendPoint([-8.9567656,23.2076787]).appendPoint([-7.7540164,9.4601919]).close().innerToCAG()
).union(
    new CSG.Path2D([[99.1824361,-25.9300163],[109.2751172,-35.3415936]]).appendPoint([118.6866945,-25.2489125]).appendPoint([108.5940134,-15.8373352]).appendPoint([99.1824361,-25.9300163]).close().innerToCAG()
).union(
    new CSG.Path2D([[29.0503725,14.579717],[42.8419659,14.098104]]).appendPoint([43.3235789,27.8896974]).appendPoint([29.5319855,28.3713104]).appendPoint([29.0503725,14.579717]).close().innerToCAG()
).union(
    new CSG.Path2D([[30.2369553,48.5590052],[44.0285487,48.0773922]]).appendPoint([44.5101617,61.8689856]).appendPoint([30.7185683,62.3505986]).appendPoint([30.2369553,48.5590052]).close().innerToCAG()
).union(
    new CSG.Path2D([[29.6436639,31.5693611],[43.4352573,31.0877481]]).appendPoint([43.9168703,44.8793415]).appendPoint([30.1252769,45.3609545]).appendPoint([29.6436639,31.5693611]).close().innerToCAG()
).union(
    new CSG.Path2D([[30.8302467,65.5486493],[44.6218401,65.0670363]]).appendPoint([45.1034531,78.8586297]).appendPoint([31.3118597,79.3402427]).appendPoint([30.8302467,65.5486493]).close().innerToCAG()
).union(
    new CSG.Path2D([[46.2674396,-18.0690849],[59.6575206,-14.7305627]]).appendPoint([56.3189984,-1.3404817]).appendPoint([42.9289174,-4.6790039]).appendPoint([46.2674396,-18.0690849]).close().innerToCAG()
).union(
    new CSG.Path2D([[94.2333109,51.555256],[107.6796178,48.4509315]]).appendPoint([110.7839423,61.8972384]).appendPoint([97.3376354,65.0015629]).appendPoint([94.2333109,51.555256]).close().innerToCAG()
).union(
    new CSG.Path2D([[90.409143,34.9909649],[103.8554499,31.8866404]]).appendPoint([106.9597744,45.3329473]).appendPoint([93.5134675,48.4372718]).appendPoint([90.409143,34.9909649]).close().innerToCAG()
).union(
    new CSG.Path2D([[86.5849751,18.4266738],[100.031282,15.3223493]]).appendPoint([103.1356065,28.7686562]).appendPoint([89.6892996,31.8729807]).appendPoint([86.5849751,18.4266738]).close().innerToCAG()
).union(
    new CSG.Path2D([[73.2458181,45.1112554],[86.692125,42.0069309]]).appendPoint([89.7964495,55.4532378]).appendPoint([76.3501426,58.5575623]).appendPoint([73.2458181,45.1112554]).close().innerToCAG()
).union(
    new CSG.Path2D([[69.4216502,28.5469643],[82.8679571,25.4426398]]).appendPoint([85.9722816,38.8889467]).appendPoint([72.5259747,41.9932712]).appendPoint([69.4216502,28.5469643]).close().innerToCAG()
).union(
    new CSG.Path2D([[82.7608072,1.8623827],[96.2071141,-1.2419418]]).appendPoint([99.3114386,12.2043651]).appendPoint([85.8651317,15.3086896]).appendPoint([82.7608072,1.8623827]).close().innerToCAG()
).union(
    new CSG.Path2D([[77.069986,61.6755465],[90.5162929,58.571222]]).appendPoint([93.6206174,72.0175289]).appendPoint([80.1743105,75.1218534]).appendPoint([77.069986,61.6755465]).close().innerToCAG()
).union(
    new CSG.Path2D([[65.5974823,11.9826732],[79.0437892,8.8783487]]).appendPoint([82.1481137,22.3246556]).appendPoint([68.7018068,25.4289801]).appendPoint([65.5974823,11.9826732]).close().innerToCAG()
).union(
    new CSG.Path2D([[64.5025194,-14.4409034],[78.1996563,-16.1227003]]).appendPoint([79.8814532,-2.4255634]).appendPoint([66.1843163,-0.7437665]).appendPoint([64.5025194,-14.4409034]).close().innerToCAG()
).union(
    new CSG.Path2D([[56.2854711,71.6761913],[69.9155702,69.5173956]]).appendPoint([72.0743659,83.1474947]).appendPoint([58.4442668,85.3062904]).appendPoint([56.2854711,71.6761913]).close().innerToCAG()
).union(
    new CSG.Path2D([[53.6260852,54.8854895],[67.2561843,52.7266938]]).appendPoint([69.41498,66.3567929]).appendPoint([55.7848809,68.5155886]).appendPoint([53.6260852,54.8854895]).close().innerToCAG()
).union(
    new CSG.Path2D([[45.6479275,4.5133841],[59.2780266,2.3545884]]).appendPoint([61.4368223,15.9846875]).appendPoint([47.8067232,18.1434832]).appendPoint([45.6479275,4.5133841]).close().innerToCAG()
).union(
    new CSG.Path2D([[50.9666993,38.0947877],[64.5967984,35.935992]]).appendPoint([66.7555941,49.5660911]).appendPoint([53.125495,51.7248868]).appendPoint([50.9666993,38.0947877]).close().innerToCAG()
).union(
    new CSG.Path2D([[48.3073134,21.3040859],[61.9374125,19.1452902]]).appendPoint([64.0962082,32.7753893]).appendPoint([50.4661091,34.934185]).appendPoint([48.3073134,21.3040859]).close().innerToCAG()
).union(
    new CSG.Path2D([[101.9697974,-6.8956811],[113.4105159,-14.6125432]]).appendPoint([121.127378,-3.1718247]).appendPoint([109.6866595,4.5450374]).appendPoint([101.9697974,-6.8956811]).close().innerToCAG()
)).extrude({ offset: [0, 0, 1.2] });
}


function wall_perimeter_extrude_6_outline_fn(){
    return new CSG.Path2D([[-6.6870586,-9.6194203],[8.2558619,-8.3120842]]).appendArc([10.0739399,-6.1453834],{"radius":2,"clockwise":false,"large":false}).appendPoint([9.8996284,-4.1529939]).appendPoint([11.2353181,-4.0361362]).appendPoint([44.0311829,-19.8472194]).appendPoint([44.2527067,-20.7357028]).appendPoint([46.1369757,-20.2659018]).appendArc([46.6960994,-20.2079106],{"radius":2,"clockwise":true,"large":false}).appendPoint([86.6039935,-21.7111043]).appendArc([87.3739504,-21.8970715],{"radius":2,"clockwise":true,"large":false}).appendPoint([90.0167002,-23.1294059]).appendArc([90.3762489,-23.3456216],{"radius":2,"clockwise":true,"large":false}).appendPoint([105.7921169,-34.9798056]).appendArc([105.9513284,-35.113498],{"radius":2,"clockwise":true,"large":false}).appendPoint([108.2817328,-37.2866354]).appendArc([111.1084369,-37.1879248],{"radius":2,"clockwise":false,"large":false}).appendPoint([120.6564139,-26.9489729]).appendArc([120.5577034,-24.1222688],{"radius":2,"clockwise":false,"large":false}).appendPoint([117.7210327,-21.4770307]).appendArc([117.2294275,-19.2681725],{"radius":2,"clockwise":true,"large":false}).appendPoint([122.7937361,-5.4302947]).appendArc([122.991263,-5.0580597],{"radius":2,"clockwise":true,"large":false}).appendPoint([124.4571808,-2.8847473]).appendPoint([123.1529353,-2.0050226]).appendPoint([118.3057247,6.0558931]).appendArc([116.5817961,7.0252106],{"radius":2,"clockwise":false,"large":false}).appendPoint([109.8149433,6.9915665]).appendPoint([108.7054669,7.7399178]).appendPoint([108.1952658,6.9835136]).appendPoint([103.2931563,6.9591409]).appendArc([101.3344726,9.4090184],{"radius":2,"clockwise":true,"large":false}).appendPoint([113.3397996,61.4098026]).appendArc([111.8409617,63.8084449],{"radius":2,"clockwise":false,"large":false}).appendPoint([97.2254105,67.1827107]).appendArc([95.7265725,69.5813528],{"radius":2,"clockwise":true,"large":false}).appendPoint([96.1764747,71.5300933]).appendArc([94.6776368,73.9287354],{"radius":2,"clockwise":false,"large":false}).appendPoint([80.0620858,77.3030012]).appendArc([77.6634435,75.8041633],{"radius":2,"clockwise":false,"large":false}).appendPoint([77.4251662,74.7720709]).appendArc([73.5010494,75.5348421],{"radius":2,"clockwise":true,"large":false}).appendPoint([74.657999,82.8395338]).appendArc([72.9954913,85.1277795],{"radius":2,"clockwise":false,"large":false}).appendPoint([58.1801662,87.4742965]).appendArc([55.8919205,85.8117889],{"radius":2,"clockwise":false,"large":false}).appendPoint([54.4670912,76.815771]).appendArc([52.8814706,75.166985],{"radius":2,"clockwise":true,"large":false}).appendPoint([50.015717,74.5975962]).appendArc([47.6271793,76.6290502],{"radius":2,"clockwise":true,"large":false}).appendPoint([47.7053592,78.86783]).appendArc([45.7763765,80.9364107],{"radius":2,"clockwise":false,"large":false}).appendPoint([30.7855142,81.4599032]).appendArc([28.7169335,79.5309205],{"radius":2,"clockwise":false,"large":false}).appendPoint([28.2723759,66.8004555]).appendArc([27.3766133,65.2019174],{"radius":2,"clockwise":true,"large":false}).appendPoint([25.9515642,64.2597478]).appendArc([22.8561557,65.7537735],{"radius":2,"clockwise":true,"large":false}).appendPoint([22.8135814,66.2403994]).appendPoint([5.8782716,64.7587518]).appendArc([4.0601936,62.592051],{"radius":2,"clockwise":false,"large":false}).appendArc([2.2421157,60.42535],{"radius":2,"clockwise":true,"large":false}).appendPoint([-12.7008046,59.1180139]).appendArc([-14.5188826,56.9513131],{"radius":2,"clockwise":false,"large":false}).appendPoint([-13.2115465,42.0083925]).appendPoint([-13.1243907,41.0121979]).appendPoint([-11.7298989,25.0730826]).appendPoint([-11.6427431,24.076888]).appendPoint([-10.2482513,8.1377727]).appendPoint([-10.1610955,7.1415781]).appendPoint([-8.8537594,-7.8013423]).appendArc([-6.6870586,-9.6194203],{"radius":2,"clockwise":false,"large":false}).close().innerToCAG()
.subtract(
    new CSG.Path2D([[-6.8613701,-7.6270309],[8.0815504,-6.3196948]]).appendPoint([7.907239,-4.3273054]).appendArc([9.7253169,-2.1606045],{"radius":2,"clockwise":true,"large":false}).appendPoint([11.0610066,-2.0437468]).appendArc([12.1038626,-2.2345729],{"radius":2,"clockwise":true,"large":false}).appendPoint([44.8997274,-18.0456561]).appendArc([45.3994959,-18.3885489],{"radius":2,"clockwise":true,"large":false}).appendPoint([45.6531319,-18.3253103]).appendArc([46.7713792,-18.2093278],{"radius":4,"clockwise":true,"large":false}).appendPoint([86.6792733,-19.7125216]).appendArc([88.219187,-20.0844559],{"radius":4,"clockwise":true,"large":false}).appendPoint([90.8619367,-21.3167904]).appendArc([91.5810342,-21.7492218],{"radius":4,"clockwise":true,"large":false}).appendPoint([106.9969021,-33.3834057]).appendArc([107.3153251,-33.6507907],{"radius":4,"clockwise":true,"large":false}).appendPoint([109.6457295,-35.823928]).appendPoint([119.1937066,-25.5849763]).appendPoint([116.3574986,-22.9401694]).appendArc([115.3738254,-18.5220217],{"radius":4,"clockwise":true,"large":false}).appendPoint([120.938134,-4.684144]).appendArc([121.3331879,-3.9396739],{"radius":4,"clockwise":true,"large":false}).appendPoint([121.7064814,-3.3862435]).appendArc([121.4389503,-3.0356804],{"radius":2,"clockwise":true,"large":false}).appendPoint([116.5917398,5.0252352]).appendPoint([109.824887,4.9915912]).appendArc([109.0141966,5.1588623],{"radius":2,"clockwise":true,"large":false}).appendArc([108.2052095,4.9835383],{"radius":2,"clockwise":true,"large":false}).appendPoint([103.3031,4.9591656]).appendArc([99.3857325,9.8589206],{"radius":4,"clockwise":true,"large":false}).appendPoint([111.3910594,61.8597047]).appendPoint([96.7755084,65.2339706]).appendArc([93.7778324,70.0312548],{"radius":4,"clockwise":true,"large":false}).appendPoint([94.2277346,71.9799954]).appendPoint([79.6121837,75.3542611]).appendPoint([79.3740485,74.3227851]).appendArc([71.5256728,75.8477111],{"radius":4,"clockwise":true,"large":false}).appendPoint([72.6826223,83.1524028]).appendPoint([57.8672973,85.4989198]).appendPoint([56.4424679,76.5029021]).appendArc([53.2712266,73.20533],{"radius":4,"clockwise":true,"large":false}).appendPoint([50.4054729,72.6359412]).appendArc([45.6283977,76.6988492],{"radius":4,"clockwise":true,"large":false}).appendPoint([45.7065776,78.937629]).appendPoint([30.7157152,79.4611215]).appendPoint([30.2711576,66.7306565]).appendArc([28.4796325,63.5335803],{"radius":4,"clockwise":true,"large":false}).appendPoint([27.0545834,62.5914106]).appendArc([21.2909547,64.0995471],{"radius":4,"clockwise":true,"large":false}).appendPoint([6.0525831,62.7663624]).appendArc([2.4164271,58.4329606],{"radius":4,"clockwise":true,"large":false}).appendPoint([-12.5264931,57.1256245]).appendPoint([-11.2191571,42.182704]).appendPoint([-11.1320013,41.1865095]).appendPoint([-9.7375095,25.2473941]).appendPoint([-9.6503537,24.2511996]).appendPoint([-8.2558619,8.3120842]).appendPoint([-8.1687061,7.3158897]).appendPoint([-6.86137,-7.6270308]).close().innerToCAG()
).union(
    new CSG.Path2D([[35.6422347,14.2494632],[42.0038918,14.0273092]]).appendArc([45.8150471,9.4040078],{"radius":4,"clockwise":true,"large":false}).appendPoint([45.298397,6.142007]).appendArc([39.2995452,3.3318618],{"radius":4,"clockwise":true,"large":false}).appendPoint([33.4545383,6.8160166]).appendArc([35.6422347,14.2494631],{"radius":4,"clockwise":true,"large":false}).close().innerToCAG()
.subtract(
    new CSG.Path2D([[35.5724357,12.2506815],[41.9340928,12.0285275]]).appendArc([43.8396705,9.7168768],{"radius":2,"clockwise":true,"large":false}).appendPoint([43.3230203,6.454876]).appendArc([40.3235944,5.0498034],{"radius":2,"clockwise":true,"large":false}).appendPoint([34.4785875,8.5339582]).appendArc([35.5724357,12.2506815],{"radius":2,"clockwise":true,"large":false}).close().innerToCAG()
)).union(
    new CSG.Path2D([[65.7226171,11.8511531],[73.2465305,10.1141209]]).appendArc([73.5869302,2.413761],{"radius":4,"clockwise":true,"large":false}).appendPoint([65.1754221,-0.3294201]).appendArc([64.7958874,-0.4134594],{"radius":2,"clockwise":true,"large":false}).appendArc([64.4397785,-0.5693299],{"radius":2,"clockwise":true,"large":false}).appendPoint([62.2557842,-1.2815793]).appendArc([59.6603054,0.9327294],{"radius":2,"clockwise":true,"large":false}).appendPoint([60.8714433,8.5795531]).appendArc([65.722001,11.8512954],{"radius":4,"clockwise":true,"large":false}).close().innerToCAG()
.subtract(
    new CSG.Path2D([[65.2720988,9.9025553],[72.7966284,8.1653807]]).appendArc([72.9668282,4.3152009],{"radius":2,"clockwise":true,"large":false}).appendPoint([64.55532,1.5720197]).appendPoint([63.859622,1.6574407]).appendPoint([63.8196764,1.3321099]).appendPoint([61.6356821,0.6198605]).appendPoint([62.84682,8.2666842]).appendArc([65.2720988,9.9025553],{"radius":2,"clockwise":true,"large":false}).close().innerToCAG()
)).extrude({ offset: [0, 0, 6] });
}




                function switch_plate_with_walls_case_fn() {
                    

                // creating part 0 of case switch_plate_with_walls
                let switch_plate_with_walls__part_0 = test_plate_extrude_1_2_outline_fn();

                // make sure that rotations are relative
                let switch_plate_with_walls__part_0_bounds = switch_plate_with_walls__part_0.getBounds();
                let switch_plate_with_walls__part_0_x = switch_plate_with_walls__part_0_bounds[0].x + (switch_plate_with_walls__part_0_bounds[1].x - switch_plate_with_walls__part_0_bounds[0].x) / 2
                let switch_plate_with_walls__part_0_y = switch_plate_with_walls__part_0_bounds[0].y + (switch_plate_with_walls__part_0_bounds[1].y - switch_plate_with_walls__part_0_bounds[0].y) / 2
                switch_plate_with_walls__part_0 = translate([-switch_plate_with_walls__part_0_x, -switch_plate_with_walls__part_0_y, 0], switch_plate_with_walls__part_0);
                switch_plate_with_walls__part_0 = rotate([0,0,0], switch_plate_with_walls__part_0);
                switch_plate_with_walls__part_0 = translate([switch_plate_with_walls__part_0_x, switch_plate_with_walls__part_0_y, 0], switch_plate_with_walls__part_0);

                switch_plate_with_walls__part_0 = translate([0,0,0], switch_plate_with_walls__part_0);
                let result = switch_plate_with_walls__part_0;
                
            

                // creating part 1 of case switch_plate_with_walls
                let switch_plate_with_walls__part_1 = wall_perimeter_extrude_6_outline_fn();

                // make sure that rotations are relative
                let switch_plate_with_walls__part_1_bounds = switch_plate_with_walls__part_1.getBounds();
                let switch_plate_with_walls__part_1_x = switch_plate_with_walls__part_1_bounds[0].x + (switch_plate_with_walls__part_1_bounds[1].x - switch_plate_with_walls__part_1_bounds[0].x) / 2
                let switch_plate_with_walls__part_1_y = switch_plate_with_walls__part_1_bounds[0].y + (switch_plate_with_walls__part_1_bounds[1].y - switch_plate_with_walls__part_1_bounds[0].y) / 2
                switch_plate_with_walls__part_1 = translate([-switch_plate_with_walls__part_1_x, -switch_plate_with_walls__part_1_y, 0], switch_plate_with_walls__part_1);
                switch_plate_with_walls__part_1 = rotate([0,0,0], switch_plate_with_walls__part_1);
                switch_plate_with_walls__part_1 = translate([switch_plate_with_walls__part_1_x, switch_plate_with_walls__part_1_y, 0], switch_plate_with_walls__part_1);

                switch_plate_with_walls__part_1 = translate([0,0,0], switch_plate_with_walls__part_1);
                result = result.union(switch_plate_with_walls__part_1);
                
            
                    return result;
                }
            
            
        
            function main() {
                return switch_plate_with_walls_case_fn();
            }

        
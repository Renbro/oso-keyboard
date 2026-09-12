function case_outer_extrude_5_outline_fn(){
    return new CSG.Path2D.arc({"center":[-25.0567618,52.9177382],"radius":6.3,"startangle":196.0000024,"endangle":196.0102084}).appendPoint([-31.1127104,51.1812229]).close().innerToCAG()
.union(
    new CSG.Path2D([[-31.112401,51.1801439],[-13.3799681,-10.6601992]]).appendArc([-2.0555339,-17.0858319],{"radius":9.3,"clockwise":false,"large":false}).appendPoint([34.011676,-7.5175934]).appendPoint([39.1499213,-14.5551046]).appendArc([39.1505829,-14.556011],{"radius":6.3,"clockwise":false,"large":false}).appendArc([50.2954331,-17.6327195],{"radius":9.3,"clockwise":false,"large":false}).appendPoint([61.8357244,-12.7341566]).appendPoint([66.4258023,-11.722035]).appendPoint([77.3530367,-11.3404477]).appendPoint([82.14443,-11.9210969]).appendPoint([92.7131549,-14.95163]).appendPoint([97.1612448,-17.0407365]).appendPoint([106.2441154,-23.1672102]).appendPoint([109.5663213,-26.3871878]).appendPoint([117.8253581,-38.1823149]).appendArc([130.7777329,-40.4661681],{"radius":9.3,"clockwise":false,"large":false}).appendPoint([142.6778097,-32.1336447]).appendArc([146.4518035,-22.6367818],{"radius":9.3,"clockwise":false,"large":false}).appendPoint([145.3229635,-17.1641171]).appendPoint([153.2452132,-3.4223106]).appendArc([153.2457739,-3.4213383],{"radius":6.3,"clockwise":false,"large":false}).appendArc([151.6051031,7.9556556],{"radius":9.3,"clockwise":false,"large":false}).appendArc([151.6042903,7.9564302],{"radius":6.3,"clockwise":false,"large":false}).appendPoint([134.8356403,23.9385065]).appendPoint([138.242342,72.6566112]).appendArc([129.6157032,82.5825541],{"radius":9.3,"clockwise":false,"large":false}).appendArc([129.6137316,82.5826923],{"radius":6.3,"clockwise":false,"large":false}).appendPoint([107.4548987,84.1321887]).appendArc([99.4905118,89.901811],{"radius":9.3,"clockwise":false,"large":false}).appendPoint([89.1108289,90.6276292]).appendArc([81.0443246,97.2512022],{"radius":9.3,"clockwise":false,"large":false}).appendPoint([66.8265407,98.558774]).appendPoint([66.5553193,99.2097053]).appendArc([57.9707039,104.9327822],{"radius":9.3,"clockwise":false,"large":false}).appendPoint([42.2336082,104.9327822]).appendArc([33.2914355,98.1876886],{"radius":9.3,"clockwise":false,"large":false}).appendPoint([33.0045499,97.183589]).appendPoint([16.1473854,94.3379693]).appendArc([8.438661,86.0637292],{"radius":9.3,"clockwise":false,"large":false}).appendArc([8.4385529,86.0626122],{"radius":6.3,"clockwise":false,"large":false}).appendPoint([7.702229,78.455688]).appendPoint([-13.1681276,70.4000299]).appendArc([-14.8651198,69.5360355],{"radius":9.3,"clockwise":false,"large":false}).appendPoint([-27.2188283,61.5567809]).appendArc([-31.1127104,51.1812226],{"radius":9.3,"clockwise":false,"large":false}).appendPoint([-31.112401,51.1801439]).close().innerToCAG()
).extrude({ offset: [0, 0, 5] });
}


function case_inner_extrude_2_outline_fn(){
    return new CSG.Path2D([[-7.6123979,-9.0063751],[-25.3451403,52.835047]]).appendArc([-23.9634402,56.5166966],{"radius":3.3,"clockwise":true,"large":false}).appendPoint([-11.6097315,64.4959514]).appendArc([-11.007573,64.8025301],{"radius":3.3,"clockwise":true,"large":false}).appendPoint([11.7626657,73.5915153]).appendArc([13.478084,75.8503438],{"radius":2.7,"clockwise":false,"large":false}).appendPoint([14.4107483,85.485652]).appendArc([17.146102,88.4216727],{"radius":3.3,"clockwise":true,"large":false}).appendPoint([36.0552913,91.6136901]).appendArc([38.2019835,93.5342766],{"radius":2.7,"clockwise":false,"large":false}).appendPoint([39.0605119,96.5391263]).appendArc([42.2336082,98.9327822],{"radius":3.3,"clockwise":true,"large":false}).appendPoint([57.9707039,98.9327822]).appendArc([61.0168577,96.902013],{"radius":3.3,"clockwise":true,"large":false}).appendPoint([62.0525101,94.4164475]).appendArc([64.2976436,92.7660294],{"radius":2.7,"clockwise":false,"large":false}).appendPoint([80.4948392,91.2764163]).appendArc([83.3883814,88.8131593],{"radius":3.3,"clockwise":true,"large":false}).appendPoint([83.8992896,86.8283301]).appendArc([86.3257727,84.8077279],{"radius":2.7,"clockwise":false,"large":false}).appendPoint([99.0719729,83.9164266]).appendArc([101.9969498,81.5913578],{"radius":3.3,"clockwise":true,"large":false}).appendPoint([102.4219607,80.2044577]).appendArc([104.8151237,78.3021285],{"radius":2.7,"clockwise":false,"large":false}).appendPoint([129.1951927,76.597308]).appendArc([132.2569577,73.0751501],{"radius":3.3,"clockwise":true,"large":false}).appendPoint([128.7420102,22.8090591]).appendArc([129.5726178,20.6659946],{"radius":2.7,"clockwise":false,"large":false}).appendPoint([147.4655513,3.6123722]).appendArc([148.0477249,-0.4246257],{"radius":3.3,"clockwise":true,"large":false}).appendPoint([139.4985184,-15.2539409]).appendArc([139.1933085,-17.1479047],{"radius":2.7,"clockwise":false,"large":false}).appendPoint([140.5755102,-23.8488779]).appendArc([139.236351,-27.2187324],{"radius":3.3,"clockwise":true,"large":false}).appendPoint([127.3362743,-35.5512559]).appendArc([122.7402703,-34.7408563],{"radius":3.3,"clockwise":true,"large":false}).appendPoint([114.3007237,-22.6879344]).appendArc([113.968139,-22.2978061],{"radius":2.7,"clockwise":false,"large":false}).appendPoint([110.2104518,-18.6557475]).appendArc([109.8411469,-18.3561308],{"radius":2.7,"clockwise":false,"large":false}).appendPoint([100.3048773,-11.9238358]).appendArc([99.9428584,-11.7183569],{"radius":2.7,"clockwise":false,"large":false}).appendPoint([95.0246093,-9.4084336]).appendArc([94.6210283,-9.2569074],{"radius":2.7,"clockwise":false,"large":false}).appendPoint([83.5460857,-6.0812186]).appendArc([83.1266901,-5.9962356],{"radius":2.7,"clockwise":false,"large":false}).appendPoint([77.8196374,-5.3530957]).appendArc([77.4005833,-5.3351301],{"radius":2.7,"clockwise":false,"large":false}).appendPoint([65.915253,-5.7362065]).appendArc([65.4280923,-5.7978998],{"radius":2.7,"clockwise":false,"large":false}).appendPoint([60.2457869,-6.9406087]).appendArc([59.7722023,-7.0919074],{"radius":2.7,"clockwise":false,"large":false}).appendPoint([47.9510466,-12.1096904]).appendArc([43.9964223,-11.017955],{"radius":3.3,"clockwise":true,"large":false}).appendPoint([37.5270113,-2.1572348]).appendArc([34.6540512,-1.1396328],{"radius":2.7,"clockwise":false,"large":false}).appendPoint([-3.5940503,-11.2864382]).appendArc([-7.612398,-9.0063751],{"radius":3.3,"clockwise":true,"large":false}).close().innerToCAG()
.extrude({ offset: [0, 0, 2] });
}


function socket_pockets_extrude_2_outline_fn(){
    return new CSG.Path2D([[45.9284922,-6.0155073],[58.0791563,-0.8578564]]).appendPoint([55.8129158,4.4810717]).appendPoint([43.6622517,-0.6765792]).appendPoint([45.9284922,-6.0155073]).close().innerToCAG()
.union(
    new CSG.Path2D([[103.1939938,-6.1527746],[114.1372898,-13.5341209]]).appendPoint([117.3806086,-8.725703]).appendPoint([106.4373126,-1.3443567]).appendPoint([103.1939938,-6.1527746]).close().innerToCAG()
).union(
    new CSG.Path2D([[64.8184876,0.6293946],[78.0104465,1.090068]]).appendPoint([77.8080294,6.8865348]).appendPoint([64.6160705,6.4258614]).appendPoint([64.8184876,0.6293946]).close().innerToCAG()
).union(
    new CSG.Path2D([[43.370704,84.7327822],[56.570704,84.7327822]]).appendPoint([56.570704,90.5327822]).appendPoint([43.370704,90.5327822]).appendPoint([43.370704,84.7327822]).close().innerToCAG()
).union(
    new CSG.Path2D([[43.370704,67.7327822],[56.570704,67.7327822]]).appendPoint([56.570704,73.5327822]).appendPoint([43.370704,73.5327822]).appendPoint([43.370704,67.7327822]).close().innerToCAG()
).union(
    new CSG.Path2D([[43.370704,50.7327822],[56.570704,50.7327822]]).appendPoint([56.570704,56.5327822]).appendPoint([43.370704,56.5327822]).appendPoint([43.370704,50.7327822]).close().innerToCAG()
).union(
    new CSG.Path2D([[43.370704,33.7327822],[56.570704,33.7327822]]).appendPoint([56.570704,39.5327822]).appendPoint([43.370704,39.5327822]).appendPoint([43.370704,33.7327822]).close().innerToCAG()
).union(
    new CSG.Path2D([[23.5856882,41.0501844],[36.6872974,42.6588597]]).appendPoint([35.9804552,48.4156274]).appendPoint([22.878846,46.8069521]).appendPoint([23.5856882,41.0501844]).close().innerToCAG()
).union(
    new CSG.Path2D([[21.5139094,57.923469],[34.6155186,59.5321443]]).appendPoint([33.9086764,65.288912]).appendPoint([20.8070672,63.6802367]).appendPoint([21.5139094,57.923469]).close().innerToCAG()
).union(
    new CSG.Path2D([[25.657467,24.1768998],[38.7590762,25.7855751]]).appendPoint([38.052234,31.5423428]).appendPoint([24.9506248,29.9336675]).appendPoint([25.657467,24.1768998]).close().innerToCAG()
).union(
    new CSG.Path2D([[19.4421306,74.7967536],[32.5437398,76.4054289]]).appendPoint([31.8368976,82.1621966]).appendPoint([18.7352884,80.5535213]).appendPoint([19.4421306,74.7967536]).close().innerToCAG()
).union(
    new CSG.Path2D([[119.0350511,-18.2911952],[126.6062601,-29.1040022]]).appendPoint([131.3573419,-25.7772588]).appendPoint([123.7861329,-14.9644518]).appendPoint([119.0350511,-18.2911952]).close().innerToCAG()
).union(
    new CSG.Path2D([[63.8562077,61.117417],[77.0240532,60.1966315]]).appendPoint([77.4286407,65.982503]).appendPoint([64.2607952,66.9032885]).appendPoint([63.8562077,61.117417]).close().innerToCAG()
).union(
    new CSG.Path2D([[83.5772459,70.7652486],[96.7450914,69.8444631]]).appendPoint([97.1496789,75.6303346]).appendPoint([83.9818334,76.5511201]).appendPoint([83.5772459,70.7652486]).close().innerToCAG()
).union(
    new CSG.Path2D([[82.3913858,53.8066597],[95.5592313,52.8858742]]).appendPoint([95.9638188,58.6717457]).appendPoint([82.7959733,59.5925312]).appendPoint([82.3913858,53.8066597]).close().innerToCAG()
).union(
    new CSG.Path2D([[81.2055257,36.8480708],[94.3733712,35.9272853]]).appendPoint([94.7779587,41.7131568]).appendPoint([81.6101132,42.6339423]).appendPoint([81.2055257,36.8480708]).close().innerToCAG()
).union(
    new CSG.Path2D([[65.0420678,78.0760059],[78.2099133,77.1552204]]).appendPoint([78.6145008,82.9410919]).appendPoint([65.4466553,83.8618774]).appendPoint([65.0420678,78.0760059]).close().innerToCAG()
).union(
    new CSG.Path2D([[62.6703476,44.1588281],[75.8381931,43.2380426]]).appendPoint([76.2427806,49.0239141]).appendPoint([63.0749351,49.9446996]).appendPoint([62.6703476,44.1588281]).close().innerToCAG()
).union(
    new CSG.Path2D([[61.4844875,27.2002392],[74.652333,26.2794537]]).appendPoint([75.0569205,32.0653252]).appendPoint([61.889075,32.9861107]).appendPoint([61.4844875,27.2002392]).close().innerToCAG()
).union(
    new CSG.Path2D([[80.0196656,19.8894819],[93.1875111,18.9686964]]).appendPoint([93.5920986,24.7545679]).appendPoint([80.4242531,25.6753534]).appendPoint([80.0196656,19.8894819]).close().innerToCAG()
).union(
    new CSG.Path2D([[84.5041633,0.3019734],[97.1928177,-3.3364397]]).appendPoint([98.7915143,2.2388782]).appendPoint([86.1028599,5.8772913]).appendPoint([84.5041633,0.3019734]).close().innerToCAG()
).union(
    new CSG.Path2D([[-2.4410611,53.4996374],[10.2475933,57.1380505]]).appendPoint([8.6488967,62.7133684]).appendPoint([-4.0397577,59.0749553]).appendPoint([-2.4410611,53.4996374]).close().innerToCAG()
).union(
    new CSG.Path2D([[2.2447739,37.1581886],[14.9334283,40.7966017]]).appendPoint([13.3347317,46.3719196]).appendPoint([0.6460773,42.7335065]).appendPoint([2.2447739,37.1581886]).close().innerToCAG()
).union(
    new CSG.Path2D([[-19.6024839,44.4174809],[-6.9138295,48.055894]]).appendPoint([-8.5125261,53.6312119]).appendPoint([-21.2011805,49.9927988]).appendPoint([-19.6024839,44.4174809]).close().innerToCAG()
).union(
    new CSG.Path2D([[6.9306089,20.8167398],[19.6192633,24.4551529]]).appendPoint([18.0205667,30.0304708]).appendPoint([5.3319123,26.3920577]).appendPoint([6.9306089,20.8167398]).close().innerToCAG()
).union(
    new CSG.Path2D([[11.6164439,4.475291],[24.3050983,8.1137041]]).appendPoint([22.7064017,13.689022]).appendPoint([10.0177473,10.0506089]).appendPoint([11.6164439,4.475291]).close().innerToCAG()
).union(
    new CSG.Path2D([[-5.5449789,-4.6068655],[7.1436755,-0.9684524]]).appendPoint([5.5449789,4.6068655]).appendPoint([-7.1436755,0.9684524]).appendPoint([-5.5449789,-4.6068655]).close().innerToCAG()
).union(
    new CSG.Path2D([[-14.9166489,28.0760321],[-2.2279945,31.7144452]]).appendPoint([-3.8266911,37.2897631]).appendPoint([-16.5153455,33.65135]).appendPoint([-14.9166489,28.0760321]).close().innerToCAG()
).union(
    new CSG.Path2D([[-10.2308139,11.7345833],[2.4578405,15.3729964]]).appendPoint([0.8591439,20.9483143]).appendPoint([-11.8295105,17.3099012]).appendPoint([-10.2308139,11.7345833]).close().innerToCAG()
).union(
    new CSG.Path2D([[123.870868,1.1180269],[133.3661534,-8.0514636]]).appendPoint([137.395172,-3.8792927]).appendPoint([127.8998866,5.2901978]).appendPoint([123.870868,1.1180269]).close().innerToCAG()
).union(
    new CSG.Path2D([[101.7526774,13.70433],[113.6668032,8.0215835]]).appendPoint([116.1637676,13.2565782]).appendPoint([104.2496418,18.9393247]).appendPoint([101.7526774,13.70433]).close().innerToCAG()
).extrude({ offset: [0, 0, 2] });
}


function diode_pockets_extrude_1_5_outline_fn(){
    return new CSG.Path2D([[23.7370281,73.4602075],[28.6997588,74.0695542]]).appendPoint([28.2732161,77.5434657]).appendPoint([23.3104854,76.934119]).appendPoint([23.7370281,73.4602075]).close().innerToCAG()
.union(
    new CSG.Path2D([[29.9523645,22.8403537],[34.9150952,23.4497004]]).appendPoint([34.4885525,26.9236119]).appendPoint([29.5258218,26.3142652]).appendPoint([29.9523645,22.8403537]).close().innerToCAG()
).union(
    new CSG.Path2D([[25.8088069,56.5869229],[30.7715376,57.1962696]]).appendPoint([30.3449949,60.6701811]).appendPoint([25.3822642,60.0608344]).appendPoint([25.8088069,56.5869229]).close().innerToCAG()
).union(
    new CSG.Path2D([[27.8805857,39.7136383],[32.8433164,40.322985]]).appendPoint([32.4167737,43.7968965]).appendPoint([27.454043,43.1875498]).appendPoint([27.8805857,39.7136383]).close().innerToCAG()
).union(
    new CSG.Path2D([[125.5350433,-3.060851],[129.1317423,-6.5341429]]).appendPoint([131.5630465,-4.0164536]).appendPoint([127.9663475,-0.5431617]).appendPoint([125.5350433,-3.060851]).close().innerToCAG()
).union(
    new CSG.Path2D([[68.9805541,-1.0763905],[73.9775082,-0.901893]]).appendPoint([73.8553599,2.5959749]).appendPoint([68.8584058,2.4214774]).appendPoint([68.9805541,-1.0763905]).close().innerToCAG()
).union(
    new CSG.Path2D([[104.6568316,10.2694517],[109.169758,8.1168962]]).appendPoint([110.6765468,11.2759447]).appendPoint([106.1636204,13.4285002]).appendPoint([104.6568316,10.2694517]).close().innerToCAG()
).union(
    new CSG.Path2D([[105.558541,-9.979185],[109.7037289,-12.7751495]]).appendPoint([111.660904,-9.873518]).appendPoint([107.5157161,-7.0775535]).appendPoint([105.558541,-9.979185]).close().innerToCAG()
).union(
    new CSG.Path2D([[47.470704,82.8827822],[52.470704,82.8827822]]).appendPoint([52.470704,86.3827822]).appendPoint([47.470704,86.3827822]).appendPoint([47.470704,82.8827822]).close().innerToCAG()
).union(
    new CSG.Path2D([[47.470704,65.8827822],[52.470704,65.8827822]]).appendPoint([52.470704,69.3827822]).appendPoint([47.470704,69.3827822]).appendPoint([47.470704,65.8827822]).close().innerToCAG()
).union(
    new CSG.Path2D([[47.470704,48.8827822],[52.470704,48.8827822]]).appendPoint([52.470704,52.3827822]).appendPoint([47.470704,52.3827822]).appendPoint([47.470704,48.8827822]).close().innerToCAG()
).union(
    new CSG.Path2D([[47.470704,31.8827822],[52.470704,31.8827822]]).appendPoint([52.470704,35.3827822]).appendPoint([47.470704,35.3827822]).appendPoint([47.470704,31.8827822]).close().innerToCAG()
).union(
    new CSG.Path2D([[50.4254147,-6.1164437],[55.027939,-4.1627881]]).appendPoint([53.6603801,-0.9410211]).appendPoint([49.0578558,-2.8946767]).appendPoint([50.4254147,-6.1164437]).close().innerToCAG()
).union(
    new CSG.Path2D([[119.8712832,-22.710835],[122.7391654,-26.8065952]]).appendPoint([125.6061976,-24.7990776]).appendPoint([122.7383154,-20.7033174]).appendPoint([119.8712832,-22.710835]).close().innerToCAG()
).union(
    new CSG.Path2D([[87.9354071,-2.6064739],[92.7417156,-3.9846607]]).appendPoint([93.7064463,-0.6202447]).appendPoint([88.9001378,0.7579421]).appendPoint([87.9354071,-2.6064739]).close().innerToCAG()
).union(
    new CSG.Path2D([[2.010041,52.8514164],[6.8163495,54.2296032]]).appendPoint([5.8516188,57.5940192]).appendPoint([1.0453103,56.2158324]).appendPoint([2.010041,52.8514164]).close().innerToCAG()
).union(
    new CSG.Path2D([[6.695876,36.5099676],[11.5021845,37.8881544]]).appendPoint([10.5374538,41.2525704]).appendPoint([5.7311453,39.8743836]).appendPoint([6.695876,36.5099676]).close().innerToCAG()
).union(
    new CSG.Path2D([[-15.1513818,43.7692599],[-10.3450733,45.1474467]]).appendPoint([-11.309804,48.5118627]).appendPoint([-16.1161125,47.1336759]).appendPoint([-15.1513818,43.7692599]).close().innerToCAG()
).union(
    new CSG.Path2D([[11.381711,20.1685188],[16.1880195,21.5467056]]).appendPoint([15.2232888,24.9111216]).appendPoint([10.4169803,23.5329348]).appendPoint([11.381711,20.1685188]).close().innerToCAG()
).union(
    new CSG.Path2D([[16.067546,3.82707],[20.8738545,5.2052568]]).appendPoint([19.9091238,8.5696728]).appendPoint([15.1028153,7.191486]).appendPoint([16.067546,3.82707]).close().innerToCAG()
).union(
    new CSG.Path2D([[-5.7797118,11.0863623],[-0.9734033,12.4645491]]).appendPoint([-1.938134,15.8289651]).appendPoint([-6.7444425,14.4507783]).appendPoint([-5.7797118,11.0863623]).close().innerToCAG()
).union(
    new CSG.Path2D([[-1.0938768,-5.2550865],[3.7124317,-3.8768997]]).appendPoint([2.747701,-0.5124837]).appendPoint([-2.0586075,-1.8906705]).appendPoint([-1.0938768,-5.2550865]).close().innerToCAG()
).union(
    new CSG.Path2D([[-10.4655468,27.4278111],[-5.6592383,28.8059979]]).appendPoint([-6.623969,32.1704139]).appendPoint([-11.4302775,30.7922271]).appendPoint([-10.4655468,27.4278111]).close().innerToCAG()
).union(
    new CSG.Path2D([[87.538209,68.6337535],[92.5260293,68.2849711]]).appendPoint([92.770177,71.7764453]).appendPoint([87.7823567,72.1252277]).appendPoint([87.538209,68.6337535]).close().innerToCAG()
).union(
    new CSG.Path2D([[86.3523489,51.6751646],[91.3401692,51.3263822]]).appendPoint([91.5843169,54.8178564]).appendPoint([86.5964966,55.1666388]).appendPoint([86.3523489,51.6751646]).close().innerToCAG()
).union(
    new CSG.Path2D([[85.1664888,34.7165757],[90.1543091,34.3677933]]).appendPoint([90.3984568,37.8592675]).appendPoint([85.4106365,38.2080499]).appendPoint([85.1664888,34.7165757]).close().innerToCAG()
).union(
    new CSG.Path2D([[69.0030309,75.9445108],[73.9908512,75.5957284]]).appendPoint([74.2349989,79.0872026]).appendPoint([69.2471786,79.435985]).appendPoint([69.0030309,75.9445108]).close().innerToCAG()
).union(
    new CSG.Path2D([[67.8171708,58.9859219],[72.8049911,58.6371395]]).appendPoint([73.0491388,62.1286137]).appendPoint([68.0613185,62.4773961]).appendPoint([67.8171708,58.9859219]).close().innerToCAG()
).union(
    new CSG.Path2D([[66.6313107,42.027333],[71.619131,41.6785506]]).appendPoint([71.8632787,45.1700248]).appendPoint([66.8754584,45.5188072]).appendPoint([66.6313107,42.027333]).close().innerToCAG()
).union(
    new CSG.Path2D([[83.9806287,17.7579868],[88.968449,17.4092044]]).appendPoint([89.2125967,20.9006786]).appendPoint([84.2247764,21.249461]).appendPoint([83.9806287,17.7579868]).close().innerToCAG()
).union(
    new CSG.Path2D([[65.4454506,25.0687441],[70.4332709,24.7199617]]).appendPoint([70.6774186,28.2114359]).appendPoint([65.6895983,28.5602183]).appendPoint([65.4454506,25.0687441]).close().innerToCAG()
).extrude({ offset: [0, 0, 1.5] });
}


function encoder_pocket_extrude_2_outline_fn(){
    return new CSG.Path2D([[99.1960367,9.2733495],[111.8322307,3.2461941]]).appendPoint([118.7204083,17.6875587]).appendPoint([106.0842143,23.7147141]).appendPoint([99.1960367,9.2733495]).close().innerToCAG()
.extrude({ offset: [0, 0, 2] });
}


function feet_extrude_1_outline_fn(){
    return CAG.circle({"center":[49.970704,96.6327822],"radius":5.5})
.union(
    CAG.circle({"center":[122.7404404,-35.9615118],"radius":5.5})
).union(
    CAG.circle({"center":[-8.0931425,-11.6833662],"radius":5.5})
).union(
    CAG.circle({"center":[130.4752937,73.4002247],"radius":5.5})
).union(
    CAG.circle({"center":[-27.9390319,57.5274758],"radius":5.5})
).extrude({ offset: [0, 0, 1] });
}




                function bottom_case_fn() {
                    

                // creating part 0 of case bottom
                let bottom__part_0 = case_outer_extrude_5_outline_fn();

                // make sure that rotations are relative
                let bottom__part_0_bounds = bottom__part_0.getBounds();
                let bottom__part_0_x = bottom__part_0_bounds[0].x + (bottom__part_0_bounds[1].x - bottom__part_0_bounds[0].x) / 2
                let bottom__part_0_y = bottom__part_0_bounds[0].y + (bottom__part_0_bounds[1].y - bottom__part_0_bounds[0].y) / 2
                bottom__part_0 = translate([-bottom__part_0_x, -bottom__part_0_y, 0], bottom__part_0);
                bottom__part_0 = rotate([0,0,0], bottom__part_0);
                bottom__part_0 = translate([bottom__part_0_x, bottom__part_0_y, 0], bottom__part_0);

                bottom__part_0 = translate([0,0,0], bottom__part_0);
                let result = bottom__part_0;
                
            

                // creating part 1 of case bottom
                let bottom__part_1 = case_inner_extrude_2_outline_fn();

                // make sure that rotations are relative
                let bottom__part_1_bounds = bottom__part_1.getBounds();
                let bottom__part_1_x = bottom__part_1_bounds[0].x + (bottom__part_1_bounds[1].x - bottom__part_1_bounds[0].x) / 2
                let bottom__part_1_y = bottom__part_1_bounds[0].y + (bottom__part_1_bounds[1].y - bottom__part_1_bounds[0].y) / 2
                bottom__part_1 = translate([-bottom__part_1_x, -bottom__part_1_y, 0], bottom__part_1);
                bottom__part_1 = rotate([0,0,0], bottom__part_1);
                bottom__part_1 = translate([bottom__part_1_x, bottom__part_1_y, 0], bottom__part_1);

                bottom__part_1 = translate([0,0,3], bottom__part_1);
                result = result.subtract(bottom__part_1);
                
            

                // creating part 2 of case bottom
                let bottom__part_2 = socket_pockets_extrude_2_outline_fn();

                // make sure that rotations are relative
                let bottom__part_2_bounds = bottom__part_2.getBounds();
                let bottom__part_2_x = bottom__part_2_bounds[0].x + (bottom__part_2_bounds[1].x - bottom__part_2_bounds[0].x) / 2
                let bottom__part_2_y = bottom__part_2_bounds[0].y + (bottom__part_2_bounds[1].y - bottom__part_2_bounds[0].y) / 2
                bottom__part_2 = translate([-bottom__part_2_x, -bottom__part_2_y, 0], bottom__part_2);
                bottom__part_2 = rotate([0,0,0], bottom__part_2);
                bottom__part_2 = translate([bottom__part_2_x, bottom__part_2_y, 0], bottom__part_2);

                bottom__part_2 = translate([0,0,1], bottom__part_2);
                result = result.subtract(bottom__part_2);
                
            

                // creating part 3 of case bottom
                let bottom__part_3 = diode_pockets_extrude_1_5_outline_fn();

                // make sure that rotations are relative
                let bottom__part_3_bounds = bottom__part_3.getBounds();
                let bottom__part_3_x = bottom__part_3_bounds[0].x + (bottom__part_3_bounds[1].x - bottom__part_3_bounds[0].x) / 2
                let bottom__part_3_y = bottom__part_3_bounds[0].y + (bottom__part_3_bounds[1].y - bottom__part_3_bounds[0].y) / 2
                bottom__part_3 = translate([-bottom__part_3_x, -bottom__part_3_y, 0], bottom__part_3);
                bottom__part_3 = rotate([0,0,0], bottom__part_3);
                bottom__part_3 = translate([bottom__part_3_x, bottom__part_3_y, 0], bottom__part_3);

                bottom__part_3 = translate([0,0,1.5], bottom__part_3);
                result = result.subtract(bottom__part_3);
                
            

                // creating part 4 of case bottom
                let bottom__part_4 = encoder_pocket_extrude_2_outline_fn();

                // make sure that rotations are relative
                let bottom__part_4_bounds = bottom__part_4.getBounds();
                let bottom__part_4_x = bottom__part_4_bounds[0].x + (bottom__part_4_bounds[1].x - bottom__part_4_bounds[0].x) / 2
                let bottom__part_4_y = bottom__part_4_bounds[0].y + (bottom__part_4_bounds[1].y - bottom__part_4_bounds[0].y) / 2
                bottom__part_4 = translate([-bottom__part_4_x, -bottom__part_4_y, 0], bottom__part_4);
                bottom__part_4 = rotate([0,0,0], bottom__part_4);
                bottom__part_4 = translate([bottom__part_4_x, bottom__part_4_y, 0], bottom__part_4);

                bottom__part_4 = translate([0,0,1], bottom__part_4);
                result = result.subtract(bottom__part_4);
                
            

                // creating part 5 of case bottom
                let bottom__part_5 = feet_extrude_1_outline_fn();

                // make sure that rotations are relative
                let bottom__part_5_bounds = bottom__part_5.getBounds();
                let bottom__part_5_x = bottom__part_5_bounds[0].x + (bottom__part_5_bounds[1].x - bottom__part_5_bounds[0].x) / 2
                let bottom__part_5_y = bottom__part_5_bounds[0].y + (bottom__part_5_bounds[1].y - bottom__part_5_bounds[0].y) / 2
                bottom__part_5 = translate([-bottom__part_5_x, -bottom__part_5_y, 0], bottom__part_5);
                bottom__part_5 = rotate([0,0,0], bottom__part_5);
                bottom__part_5 = translate([bottom__part_5_x, bottom__part_5_y, 0], bottom__part_5);

                bottom__part_5 = translate([0,0,0], bottom__part_5);
                result = result.subtract(bottom__part_5);
                
            
                    return result;
                }
            
            
        
            function main() {
                return bottom_case_fn();
            }

        
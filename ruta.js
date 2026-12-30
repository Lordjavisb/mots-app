/* Rutas de formación por ciudad y nivel (herramientas/ruta) */
const RUTAS = {"lyon":{"A1":{"units":["presquile","vieux-lyon","fourviere","croix-rousse"],"pts":[770,1060,778,1062,774,1242,738,1274,706,1282,686,1318,686,1362,714,1394,702,1422,706,1522,698,1534,700,1600,694,1610,650,1610,630,1630,566,1634,542,1618,514,1622,490,1610,480,1580,502,1554,514,1518,466,1474,470,1438,442,1414,434,1378,462,1334,494,1314,522,1282,530,1230,566,1198,560,1110,542,1118,494,1166,442,1170,430,1180,418,1194,426,1214,410,1230,346,1242,310,1306,286,1302,250,1330,230,1330,206,1306,174,1254,162,1242,150,1242,158,1230,150,1214,154,1190,134,1146,158,1126,158,1102,210,1050,222,1050,238,1034,262,1034,280,1020,254,982,254,946,310,914,322,914,338,890,370,890,380,880,390,862,486,822,514,802,542,794,562,802,566,762,546,742,546,722,530,702,538,658,582,610,582,586,622,542,622,530,638,510,638,494,662,470,706,438,722,438,760,470],"stops":[0.0,86.9,173.8,260.6,347.5,434.4,521.3,608.1,871.8,953.0,1034.2,1115.4,1196.6,1277.9,1359.1,1440.3,1595.6,1700.0,1804.3,1908.6,2012.9,2117.2,2221.6,2325.9,2559.4,2662.9,2766.5,2870.0,2973.5,3077.1,3180.6,3284.1]},"A2":{"units":["tete-dor","brotteaux","part-dieu","guillotiere"],"pts":[1180,420,1206,402,1218,402,1278,462,1306,458,1322,466,1350,498,1350,538,1342,550,1350,562,1338,558,1286,586,1222,670,1226,690,1238,702,1250,702,1226,718,1190,722,1142,770,1130,770,1094,746,1080,720,1074,730,1042,710,1018,718,998,738,1002,770,994,778,994,822,1000,830,1010,858,1226,838,1266,862,1306,906,1302,922,1314,950,1294,970,1058,998,1026,998,1022,978,1030,970,1022,978,1030,1066,1018,1078,1000,1080,1034,1082,1046,1174,1054,1182,1222,1182,1282,1150,1254,1170,1234,1170,1222,1182,1210,1182,1198,1194,1206,1290,1190,1314,1222,1342,1250,1350,1226,1342,1210,1346,1190,1366,1070,1382,998,1382,994,1398,1000,1400,1002,1458,970,1482,950,1520,962,1498,994,1502,1014,1486,1070,1514,1094,1538,1118,1538,1130,1550,1162,1550,1226,1582,1242,1598,1242,1614,1250,1622,1246,1698,1262,1722,1262,1738,1234,1762,1234,1778,1214,1786,1202,1802,1170,1790,1130,1830,1114,1862,1074,1894,1046,1898,1006,1870,970,1866,950,1830],"stops":[0.0,104.3,208.7,313.0,417.4,521.7,626.1,730.4,931.0,1035.2,1139.4,1243.6,1347.8,1452.0,1556.2,1660.4,1795.1,1931.9,2068.6,2205.4,2342.1,2478.9,2615.6,2752.4,2893.4,3025.0,3156.7,3288.3,3420.0,3551.6,3683.3,3814.9]},"B1":{"units":["confluence","gerland","guillotiere","presquile"],"pts":[560,1690,578,1702,578,1710,482,1882,458,1906,430,1902,426,1922,434,1934,426,1970,378,2054,382,2118,378,2138,360,2150,390,2154,434,2190,570,2262,570,2366,606,2414,600,2450,622,2458,774,2458,782,2450,802,2450,814,2438,854,2438,878,2414,878,2398,890,2378,894,2318,918,2226,930,2130,934,2114,950,2100,942,2082,950,2026,946,1938,958,1922,958,1906,994,1882,1026,1882,1050,1900,1066,1902,1086,1878,1098,1878,1130,1830,1170,1790,1206,1794,1234,1778,1234,1762,1262,1738,1262,1722,1218,1674,1218,1658,1158,1602,1106,1598,1094,1586,1018,1570,990,1554,950,1560,906,1558,894,1550,854,1582,834,1586,802,1566,786,1546,798,1522,780,1500,802,1486,806,1470,790,1438,794,1418,762,1386,762,1318,774,1302,790,1298,790,1274,774,1242,778,1130,800,1100],"stops":[0.0,80.5,161.0,241.5,322.0,402.5,482.9,563.4,1004.9,1094.5,1184.0,1273.5,1363.0,1452.6,1542.1,1631.6,1937.2,2036.3,2135.4,2234.5,2333.6,2432.7,2531.8,2630.9,2879.6,2944.9,3010.3,3075.7,3141.0,3206.4,3271.7,3337.1]},"B2":{"units":["part-dieu","brotteaux","tete-dor","croix-rousse"],"pts":[1300,1400,1302,1410,1294,1418,1254,1418,1198,1362,1190,1350,1190,1306,1206,1290,1198,1194,1186,1182,1054,1182,1046,1174,1042,1146,1050,1100,1034,1090,1026,1038,1026,1010,1050,1000,1162,986,1174,974,1170,934,1182,918,1202,902,1230,894,1262,862,1286,862,1298,850,1330,846,1350,820,1342,782,1322,766,1326,742,1300,700,1286,718,1238,722,1190,686,1122,690,1094,666,1090,634,1118,602,1146,590,1146,546,1182,506,1186,482,1170,462,1194,438,1238,418,1250,400,1206,402,1154,438,1134,442,1098,406,1082,398,1050,402,1018,374,966,426,890,438,882,446,794,446,766,462,746,462,722,438,706,438,690,454,670,458,650,420,610,430,594,446,554,430,502,426,486,426,470,442,470,478,450,550,462,558,462,582,450,594,458,706,450,726,422,750,422,766,414,774,366,770,350,800],"stops":[0.0,79.0,158.1,237.1,316.2,395.2,474.3,553.3,678.8,735.4,792.0,848.6,905.1,961.7,1018.3,1074.9,1213.1,1297.7,1382.4,1467.1,1551.8,1636.5,1721.2,1805.9,2515.1,2607.1,2699.1,2791.1,2883.1,2975.1,3067.1,3159.1]},"C1":{"units":["fourviere","vieux-lyon","presquile","confluence"],"pts":[120,1400,130,1422,174,1418,226,1446,250,1450,262,1430,262,1390,278,1378,302,1374,306,1354,326,1338,330,1322,358,1302,362,1282,338,1262,302,1190,286,1174,266,1170,254,1158,214,1162,200,1150,214,1154,238,1146,238,1062,262,1050,318,1046,326,1054,374,1058,394,1070,414,1070,442,1102,450,1100,434,1110,406,1150,402,1186,450,1226,450,1246,490,1274,502,1306,470,1326,378,1426,378,1466,390,1478,386,1486,422,1514,434,1542,450,1550,458,1582,482,1606,506,1610,558,1562,586,1506,606,1486,642,1490,650,1480,674,1530,730,1534,762,1558,782,1558,838,1590,834,1650,814,1682,800,1680,802,1698,766,1734,710,1714,678,1714,646,1750,630,1750,622,1742,600,1750,590,1762,546,1778,522,1802,506,1842,482,1866,470,1866,450,1850,470,1874,470,1898,418,1978,402,2014,402,2050,386,2050,378,2058,378,2098,390,2138,386,2178,380,2180],"stops":[0.0,86.7,173.4,260.2,346.9,433.6,520.3,607.1,967.5,1053.6,1139.7,1225.9,1312.0,1398.1,1484.2,1570.4,1872.3,1922.0,1971.8,2021.5,2071.2,2121.0,2170.7,2220.4,2479.8,2564.5,2649.1,2733.8,2818.5,2903.1,2987.8,3072.5]}},"lisboa":{"A1":{"units":["chiado","baixa","alfama","graca"],"pts":[369,1575,382,1570,406,1594,414,1634,426,1646,434,1694,454,1706,454,1718,486,1698,518,1710,518,1694,546,1678,550,1670,538,1662,546,1638,530,1626,538,1602,530,1618,534,1630,566,1638,574,1630,571,1621,578,1630,589,1625,618,1642,638,1638,646,1646,662,1674,662,1686,646,1694,658,1694,702,1750,730,1750,738,1742,766,1750,810,1710,810,1694,818,1686,782,1650,770,1602,782,1586,817,1595,850,1618,896,1558,918,1574,938,1606,926,1630,958,1590,958,1578,974,1590,990,1574,1014,1530,1006,1502,1026,1474,1022,1454,1006,1454,982,1430,970,1438,918,1434,910,1450,910,1442,950,1406,967,1414,958,1410,970,1391,934,1366,934,1322,942,1314,958,1314,982,1338,1022,1334,1030,1342,1038,1326,1062,1322,1078,1306,1074,1250,1054,1242,1018,1190,998,1186,995,1160],"stops":[0.0,69.8,139.5,209.3,279.0,348.8,418.5,488.3,512.1,586.8,661.4,736.1,810.7,885.4,960.0,1034.7,1150.6,1228.8,1307.0,1385.2,1463.4,1541.5,1619.7,1697.9,1730.4,1795.2,1859.9,1924.7,1989.5,2054.2,2119.0,2183.8]},"A2":{"units":["mouraria","graca","marvila","oriente"],"pts":[643,1455,658,1450,654,1438,662,1430,654,1442,666,1462,682,1478,686,1474,694,1482,702,1474,734,1502,786,1494,794,1486,810,1490,814,1474,798,1462,798,1414,826,1402,798,1406,770,1378,770,1366,786,1350,816,1352,826,1362,838,1362,854,1338,890,1322,893,1305,890,1318,922,1338,934,1334,942,1314,958,1314,982,1338,1022,1334,1030,1342,1038,1326,1062,1322,1078,1306,1074,1250,1054,1242,1018,1190,1002,1190,1023,1167,1014,1162,1022,1126,1058,1102,1070,1082,1067,1072,1090,1058,1086,1042,1098,1018,1134,966,1146,954,1166,950,1178,918,1246,914,1266,894,1286,794,1286,762,1270,746,1150,706,1138,698,1139,688,1146,658,1162,638,1166,594,1133,592,1146,590,1162,570,1162,514,1178,510,1186,490,1250,438,1198,386,1150,386,1142,378,1134,266,1111,208],"stops":[0.0,71.2,142.5,213.7,285.0,356.2,427.4,498.7,610.6,673.4,736.3,799.1,862.0,924.8,987.7,1050.5,1175.2,1262.2,1349.2,1436.2,1523.2,1610.2,1697.2,1784.2,1917.9,1992.5,2067.2,2141.8,2216.5,2291.2,2365.8,2440.5]},"B1":{"units":["baixa","cais-sodre","lapa","belem"],"pts":[741,1567,758,1574,770,1602,750,1594,718,1606,702,1594,674,1598,650,1586,626,1594,618,1606,618,1622,630,1642,638,1638,662,1674,662,1686,646,1694,658,1694,702,1750,694,1738,678,1734,650,1751,638,1758,641,1767,614,1786,666,1830,666,1854,690,1878,650,1918,622,1906,602,1914,590,1894,554,1882,534,1854,538,1814,516,1833,510,1846,498,1842,454,1882,418,1882,410,1890,370,1894,322,1858,322,1830,294,1802,295,1789,278,1806,230,1806,218,1742,198,1742,186,1730,146,1730,122,1698,98,1690,134,1710,146,1730,150,1758,210,1822,186,1862,165,1882,168,1908,174,1942,166,1950,178,1970,126,2010,98,2010,78,2038,78,2114,126,2154,154,2154,190,2178,210,2178,218,2187],"stops":[0.0,69.7,139.3,209.0,278.6,348.3,418.0,487.6,511.0,572.9,634.7,696.5,758.3,820.2,882.0,943.8,1258.2,1334.7,1411.2,1487.8,1564.3,1640.8,1717.3,1793.8,1821.0,1883.6,1946.3,2008.9,2071.5,2134.2,2196.8,2259.5]},"B2":{"units":["belem","lapa","chiado","mouraria"],"pts":[201,2182,154,2154,126,2154,78,2114,78,2038,98,2010,126,2010,178,1970,166,1950,174,1942,168,1908,165,1882,182,1858,182,1834,134,1826,114,1834,78,1794,78,1762,70,1750,90,1726,98,1694,94,1674,70,1662,90,1670,114,1698,130,1698,174,1682,194,1654,198,1694,210,1718,206,1735,222,1746,266,1754,314,1750,338,1734,382,1682,378,1666,390,1654,388,1644,426,1658,434,1694,454,1706,454,1718,486,1698,518,1710,518,1694,534,1690,550,1670,538,1662,546,1638,530,1626,538,1602,522,1578,526,1530,530,1526,538,1538,550,1526,562,1535,554,1522,582,1494,594,1462,653,1465,662,1458,654,1442,662,1430,654,1442,666,1462,682,1478,686,1474,694,1482,702,1474,734,1502,786,1494,794,1486,810,1490,814,1474,798,1462,798,1414,826,1402,798,1406,770,1378,778,1354,806,1345],"stops":[0.0,59.7,119.3,179.0,238.7,298.4,358.0,417.7,444.9,527.1,609.3,691.5,773.7,855.9,938.1,1020.3,1272.9,1338.1,1403.4,1468.6,1533.9,1599.1,1664.3,1729.6,1877.9,1948.3,2018.7,2089.1,2159.5,2229.8,2300.2,2370.6]},"C1":{"units":["cais-sodre","chiado","alfama","marvila"],"pts":[644,1942,634,1914,622,1906,602,1914,590,1894,554,1882,534,1854,538,1806,594,1790,594,1774,594,1790,574,1794,556,1758,546,1738,538,1738,518,1710,506,1710,494,1698,454,1718,454,1706,434,1694,426,1646,414,1634,406,1594,426,1586,418,1518,418,1526,442,1542,466,1546,490,1522,510,1534,530,1526,522,1578,530,1598,542,1602,569,1587,610,1574,642,1530,682,1538,702,1510,726,1530,774,1522,794,1486,846,1502,878,1538,888,1540,906,1518,918,1538,918,1558,898,1574,898,1594,910,1610,926,1614,926,1630,958,1590,958,1578,974,1590,990,1574,1014,1530,1006,1502,1026,1474,1022,1454,1006,1454,982,1430,991,1411,1010,1390,1030,1382,1038,1386,1054,1370,1054,1342,1078,1306,1050,1234,1026,1206,1014,1150,1022,1126,1066,1106,1096,1067,1086,1042,1098,1018,1134,966,1146,954,1166,950,1170,926,1178,918,1246,918,1266,894,1286,762,1262,742,1214,730,1204,713],"stops":[0.0,51.5,103.0,154.6,206.1,257.6,309.1,360.7,383.3,469.8,556.2,642.7,729.1,815.6,902.0,988.5,1395.5,1464.2,1532.9,1601.6,1670.3,1739.0,1807.7,1876.4,2322.5,2397.4,2472.2,2547.1,2621.9,2696.8,2771.6,2846.5]}},"amman":{"Alif":{"units":["wasat","qalaa","luweibdeh","shmeisani"],"pts":[893,1628,842,1586,842,1574,894,1502,910,1470,910,1450,926,1430,926,1414,958,1382,970,1382,1010,1358,974,1358,942,1322,958,1238,934,1222,906,1222,850,1194,830,1174,830,1153,828,1137,858,1138,878,1150,914,1130,946,1094,946,1018,934,998,930,962,918,950,894,862,858,858,834,890,814,898,786,870,762,878,726,878,658,862,638,870,613,844,600,838,578,842,570,854,546,854,534,846,546,882,546,918,530,934,510,938,510,958,502,938,478,938,422,958,410,970,382,966,338,922,306,914,302,898,326,862,326,826,286,750,266,742,258,754,274,734,274,694,286,666,274,610,306,610,362,558,386,546,398,550,402,538,422,530,486,526,542,538,558,558,534,586,570,550,590,551,590,542,642,498,640,485,650,494,674,470,694,470,718,450,754,470,782,466,818,490,838,474,854,482,866,434,862,390,874,370,874,354,866,346,866,294,830,258,827,240],"stops":[0.0,100.9,201.8,302.7,403.6,504.5,605.4,706.3,722.8,824.6,926.4,1028.2,1130.0,1231.9,1333.7,1435.5,1450.3,1631.0,1811.7,1992.4,2173.1,2353.7,2534.4,2715.1,2805.1,2879.5,2953.8,3028.1,3102.5,3176.8,3251.1,3325.5]},"A1":{"units":["jabal-amman","wasat","ashrafiyeh","abdoun"],"pts":[38,1504,70,1498,126,1506,150,1498,186,1542,286,1538,306,1562,306,1578,322,1594,322,1606,354,1630,322,1606,314,1586,318,1550,342,1526,394,1502,410,1486,442,1478,454,1462,458,1422,474,1410,510,1406,530,1430,573,1423,582,1430,593,1420,602,1430,622,1422,662,1422,698,1458,698,1478,722,1498,722,1522,770,1554,818,1538,838,1506,862,1518,878,1518,890,1506,930,1518,970,1516,986,1522,995,1546,1022,1546,1034,1538,1066,1566,1098,1538,1118,1538,1162,1510,1182,1510,1186,1502,1218,1538,1234,1538,1242,1546,1302,1546,1310,1534,1322,1642,1362,1666,1394,1698,1390,1770,1378,1814,1366,1826,1330,1834,1302,1878,1274,1894,1250,1886,1230,1906,1190,1898,1150,1910,1090,1874,1078,1878,1058,1866,1026,1874,1018,1869,1014,1878,974,1882,962,1916,938,1934,886,1922,806,1918,786,1938,770,1934,702,2038,634,2018,598,1974,594,1994,570,2018,554,2018,510,2062,486,2110,486,2130,478,2138,478,2234,486,2266,478,2282,478,2324],"stops":[0.0,118.4,236.8,355.2,473.6,592.0,710.4,828.8,854.1,924.0,993.9,1063.8,1133.7,1203.6,1273.5,1343.4,1386.0,1545.8,1705.6,1865.3,2025.1,2184.8,2344.6,2504.3,2590.5,2714.2,2837.9,2961.6,3085.3,3209.0,3332.7,3456.4]},"A2":{"units":["shmeisani","luweibdeh","jabal-amman","abdoun"],"pts":[827,240,638,250,630,258,574,266,614,298,618,342,610,350,606,398,662,426,658,478,646,490,640,485,642,498,590,542,590,551,570,550,470,654,434,658,410,682,302,686,278,722,278,738,310,786,326,826,326,862,302,898,294,1022,310,1046,378,1070,384,1081,390,1086,380,1107,378,1186,338,1226,338,1238,366,1270,362,1282,374,1294,370,1350,338,1390,286,1398,262,1438,234,1450,198,1482,178,1482,158,1494,158,1510,186,1542,286,1538,326,1586,362,1582,386,1594,406,1614,406,1638,446,1678,454,1698,509,1763,522,1774,523,1787,498,1846,510,1966,494,2050,506,2066,506,2106,518,2138,514,2170,570,2246,646,2250,694,2298,722,2302,766,2334,846,2350,881,2393],"stops":[0.0,78.8,157.6,236.3,315.1,393.9,472.7,551.4,641.4,758.5,875.6,992.6,1109.7,1226.8,1343.8,1460.9,1491.3,1641.0,1790.8,1940.5,2090.3,2240.0,2389.8,2539.5,2569.6,2691.7,2813.9,2936.0,3058.1,3180.3,3302.4,3424.6]},"B1":{"units":["qalaa","wasat","jabal-amman","luweibdeh"],"pts":[767,682,714,714,678,746,674,818,698,882,698,918,666,994,706,1046,722,1094,750,1134,828,1137,830,1153,830,1174,850,1194,850,1206,826,1238,850,1206,842,1174,858,1158,902,1138,938,1106,966,1126,966,1154,946,1182,914,1206,958,1238,962,1266,982,1270,1038,1326,1042,1378,1006,1414,1010,1422,1002,1414,966,1422,946,1454,914,1454,878,1522,886,1546,870,1542,854,1558,830,1610,814,1622,814,1634,790,1646,766,1634,746,1634,714,1602,722,1566,722,1498,702,1482,686,1486,690,1478,638,1426,602,1430,593,1420,582,1430,573,1423,530,1430,506,1402,506,1374,498,1362,498,1378,458,1422,454,1474,466,1502,486,1518,470,1542,466,1602,442,1654,458,1718,430,1746,414,1750,406,1762,406,1750,390,1734,374,1738,342,1762,286,1826,278,1818,246,1822,218,1814,178,1778,174,1762,182,1742,166,1654,170,1630,150,1598,146,1558,138,1550,150,1442,130,1418,130,1394,114,1366,114,1342,138,1318,138,1302,146,1294,146,1226,178,1198,186,1178,262,1174,302,1210,374,1218,374,1238,380,1107,390,1086,384,1081,414,1082,430,1066,494,1042,562,1038,578,1030,602,974,606,926,630,890,630,862,602,826,590,790,578,778,574,782,542,742,470,698,470,658,558,558,550,542,494,530,470,514,471,470],"stops":[0.0,87.3,174.7,262.0,349.3,436.7,524.0,611.4,627.9,838.0,1048.2,1258.4,1468.5,1678.7,1888.9,2099.1,2124.4,2395.9,2667.3,2938.8,3210.3,3481.8,3753.3,4024.8,4055.2,4190.9,4326.6,4462.3,4598.0,4733.7,4869.4,5005.0]},"B2":{"units":["abdoun","ashrafiyeh","wasat","qalaa"],"pts":[478,2324,506,2314,562,2318,586,2306,630,2306,658,2278,674,2278,694,2298,722,2302,734,2314,762,2314,794,2286,810,2286,826,2270,842,2266,842,2258,790,2214,790,2182,810,2158,798,2142,854,2074,866,2070,930,2002,950,1994,950,1946,962,1934,962,1916,974,1882,1014,1878,1018,1869,1026,1874,1058,1866,1102,1882,1118,1866,1126,1838,1186,1762,1242,1706,1314,1738,1246,1710,1218,1674,1202,1674,1158,1650,1146,1634,1126,1630,1066,1550,1050,1550,1034,1538,1022,1546,995,1546,986,1522,970,1516,978,1506,966,1494,966,1462,926,1430,926,1414,1002,1326,978,1350,958,1342,942,1322,958,1238,934,1222,906,1222,850,1194,830,1174,830,1153,828,1137,858,1138,878,1150,914,1130,942,1102,946,1018,930,986,930,962,914,938,918,914,914,918,906,910,898,882,866,850,838,838,830,822,806,822,794,810,790,722,767,682],"stops":[0.0,124.1,248.2,372.3,496.5,620.6,744.7,868.8,955.0,1069.1,1183.2,1297.3,1411.4,1525.5,1639.6,1753.7,1796.4,1879.3,1962.3,2045.2,2128.1,2211.1,2294.0,2376.9,2393.5,2485.8,2578.1,2670.4,2762.7,2855.0,2947.3,3039.6]},"C1":{"units":["luweibdeh","jabal-amman","abdoun","ashrafiyeh"],"pts":[471,470,466,522,398,538,362,558,310,618,274,694,274,730,286,738,282,746,310,786,326,826,326,862,302,898,294,1022,310,1046,378,1070,384,1081,390,1086,380,1107,378,1186,338,1226,338,1238,366,1270,362,1282,374,1294,370,1350,338,1390,286,1398,262,1438,234,1450,198,1482,178,1482,158,1494,158,1510,186,1542,286,1538,326,1586,362,1582,386,1594,406,1614,406,1638,446,1678,454,1698,509,1763,522,1774,523,1787,498,1846,498,1894,510,1946,506,1982,586,2066,586,2082,606,2110,678,2170,662,2214,662,2238,674,2254,674,2294,666,2302,678,2290,678,2278,698,2266,710,2230,734,2198,770,2170,842,2086,930,2002,950,1994,950,1946,962,1934,962,1916,974,1882,1014,1878,1018,1869,1026,1874,1058,1866,1150,1910,1190,1898,1202,1902,1242,1870,1266,1862,1334,1870,1342,1842,1366,1834,1382,1818,1402,1634,1402,1546],"stops":[0.0,113.6,227.1,340.7,454.3,567.9,681.4,795.0,825.4,975.2,1124.9,1274.7,1424.4,1574.1,1723.9,1873.6,1903.7,2063.1,2222.6,2382.0,2541.5,2700.9,2860.4,3019.9,3106.1,3205.1,3304.1,3403.2,3502.2,3601.2,3700.2,3799.3]}},"cambridge":{"A1":{"units":["regent-street","market-hill"],"pts":[955,1934,962,1914,938,1870,950,1882,982,1882,1018,1898,1030,1878,1030,1850,1010,1814,986,1802,990,1806,998,1798,990,1770,966,1722,938,1694,938,1670,914,1626,898,1606,886,1610,894,1598,890,1578,870,1558,859,1559,862,1534,846,1494,814,1450,823,1420,842,1386,834,1382,806,1382,782,1402,718,1422,710,1430,714,1434,702,1430,678,1446,650,1446,630,1418,642,1390,638,1342,646,1330,634,1318,642,1298,654,1294,682,1262,718,1286,750,1290,777,1240],"stops":[0.0,86.5,173.1,259.6,346.1,432.6,519.2,605.7,759.1,846.9,934.7,1022.5,1110.3,1198.1,1286.0,1373.8]},"A2":{"units":["trinity-street","midsummer-common"],"pts":[565,1085,574,1074,590,1074,614,1102,614,1114,586,1134,598,1142,630,1134,650,1158,650,1178,642,1186,690,1178,686,1142,702,1126,702,1074,694,1066,702,1018,690,1010,715,1035,866,1070,910,1070,926,1058,926,1034,934,1022,934,958,946,946,965,950,982,950,990,958,958,914,934,914,822,834,906,894,966,886,930,886,914,846,922,834,914,842,922,854,946,854,954,862,978,858,1052,919],"stops":[0.0,70.3,140.6,210.9,281.2,351.5,421.8,492.1,850.9,948.4,1045.9,1143.5,1241.0,1338.5,1436.0,1533.5]},"B1":{"units":["chesterton","riverside"],"pts":[526,578,486,642,478,666,486,682,466,710,474,730,466,742,478,734,530,786,546,786,586,762,598,762,690,710,702,694,689,684,706,698,718,698,830,650,842,650,858,666,862,750,930,882,934,1058,950,1074,1038,1078,1158,1058,1170,1050,1170,1022,1184,1007,1206,994,1210,974,1222,966,1358,950,1342,966,1342,1010,1358,1042,1310,1038,1298,1058,1302,1082,1316,1093],"stops":[0.0,70.6,141.2,211.8,282.5,353.1,423.7,494.3,1389.2,1448.2,1507.2,1566.2,1625.3,1684.3,1743.3,1802.3]},"B2":{"units":["mill-road","station"],"pts":[1192,1464,1182,1462,1154,1482,1130,1478,1090,1518,1082,1550,1054,1578,1054,1590,1070,1606,1054,1590,1034,1610,1034,1630,1214,1825,1230,1838,1258,1842,1270,1862,1250,1994,1242,2002,1224,1999,1210,2022,1222,2006,1266,2010,1278,2022,1274,2046,1306,2086,1286,2106,1274,2134,1266,2190,1222,2214,1234,2234,1230,2242,1240,2248],"stops":[0.0,81.2,162.4,243.7,324.9,406.1,487.3,568.5,803.7,859.9,916.1,972.2,1028.4,1084.6,1140.8,1197.0]},"C1":{"units":["the-backs","newnham"],"pts":[429,1132,426,1162,394,1174,406,1170,458,1222,490,1230,498,1250,518,1254,542,1278,530,1406,514,1426,430,1438,418,1450,418,1470,398,1486,330,1486,334,1434,314,1410,314,1390,294,1370,290,1390,296,1397,282,1346,286,1306,278,1298,222,1298,178,1342,178,1406,162,1422,162,1446,150,1458,154,1510,162,1518,186,1518,206,1542,224,1541,190,1562,190,1578,174,1590,166,1610,138,1614,122,1630,122,1646,114,1654,102,1662,82,1662,78,1654,74,1662,58,1662,22,1698,22,1834,46,1858,67,1855],"stops":[0.0,112.9,225.9,338.8,451.8,564.7,677.7,790.6,1278.3,1347.8,1417.3,1486.9,1556.4,1626.0,1695.5,1765.0]}}};
/* Formación dentro del plano de los casos: cada unidad es un barrio y cada lección una parada.
   De lejos se ve la insignia de formación (color del idioma, el libro del Parcours); al acercarse, la ruta,
   las paradas y el vehículo de la ciudad. No hay pantalla de recorrido aparte. Rutas: herramientas/ruta. */
const RUTA_CITIES = {
  fr: { map: 'lyon', ride: 'velov', rideName: 'Vélo’v' },
  pt: { map: 'lisboa', ride: 'tram', rideName: 'el eléctrico' },
  ar: { map: 'amman', ride: 'servis', rideName: 'el servís' },
  en: { map: 'cambridge', ride: 'bici', rideName: 'la bicicleta' }
};

const Ruta = (() => {
  const R = { bike: null, anim: 0, model: null, key: '', want: false, touched: false };
  const LINE_S = 0.3, STOPS_S = 0.42; /* escalas del plano a las que aparecen la ruta y las paradas */
  const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  const city = () => { const c = RUTA_CITIES[S.lang]; return c && RUTAS[c.map] ? Object.assign(c, { line: (LANGS[S.lang] || {}).accent || '#2F4B8C' }) : null; };
  const active = () => !!city() && !!L.index && L.course === S.lang;
  const ready = () => active() && C.index && (C.index.map || 'lyon') === city().map;

  function geo(lv) {
    const d = city() && RUTAS[city().map][lv.id]; if (!d) return null;
    const P = []; for (let i = 0; i < d.pts.length; i += 2) P.push([d.pts[i], d.pts[i + 1]]);
    const cum = [0]; for (let i = 1; i < P.length; i++) cum.push(cum[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]));
    const at = s => {
      s = Math.max(0, Math.min(cum[cum.length - 1], s));
      let i = 1; while (i < cum.length - 1 && cum[i] < s) i++;
      const a = P[i - 1], b = P[i], t = (s - cum[i - 1]) / ((cum[i] - cum[i - 1]) || 1);
      return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
    };
    return { P, cum, at, stops: d.stops, units: d.units, pos: d.stops.map(at) };
  }
  /* Nivel en curso: paradas y estado. Se recalcula al montar el plano (el progreso solo cambia fuera de él) */
  function model() {
    if (!ready()) return null;
    const lv = currentLevel(); if (!lv || !lv.units.every(f => L.units[f])) return null;
    const key = S.lang + '|' + lv.id;
    if (R.model && R.key === key) return R.model;
    const m = mapModel(), g = geo(lv);
    if (!g || g.stops.length !== m.nodes.length || g.units.length !== m.banners.length) { R.model = null; return null; }
    R.model = { m, g, lv, cur: m.cur >= 0 ? m.cur : m.nodes.length - 1 }; R.key = key;
    return R.model;
  }
  const refresh = () => { R.model = null; R.key = ''; };
  const zoneName = id => { const z = PLANOS[city().map].z[id]; if (z && z.l) return z.l;
    const d = C.index && C.index.districts.find(q => q.id === id); return (d && ((d.pin && d.pin.label) || d.name)) || id.replace(/-/g, ' ').replace(/\b\w/g, c => c.toUpperCase()); };

  /* Dibujo en el lienzo del plano. top=false: ruta y paradas, bajo los casos; top=true: insignia o vehículo, encima */
  const P2 = typeof Path2D === 'function';
  const TICK = P2 ? new Path2D('M5 12.5l4.5 4.5L19 7.5') : null;
  const LOCK = P2 ? [new Path2D('M7 11h10a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2z'), new Path2D('M8 11V8a4 4 0 0 1 8 0v3')] : null;
  const FLAG = P2 ? new Path2D('M6 21V4M6 5h11l-2.5 3.5L17 12H6') : null;
  const BOOK = P2 ? [new Path2D('M4 5.5C6.5 4.2 9.3 4.2 12 5.8v13c-2.7-1.6-5.5-1.6-8-.3z'), new Path2D('M20 5.5c-2.5-1.3-5.3-1.3-8 .3v13c2.7-1.6 5.5-1.6 8-.3z')] : null;
  function icon(g, path, x, y, size, color, lw, fill) {
    if (!path) return; g.save(); g.translate(x - size / 2, y - size / 2); g.scale(size / 24, size / 24);
    g.lineCap = g.lineJoin = 'round'; if (fill) { g.fillStyle = color; g.fill(path); } else { g.strokeStyle = color; g.lineWidth = lw; g.stroke(path); } g.restore();
  }
  function bikeGlyph(g, x, y, k, col = '#D52B1E') {
    g.save(); g.translate(x, y); g.scale(k, k); g.lineCap = g.lineJoin = 'round';
    g.strokeStyle = '#2A2F38'; g.lineWidth = 1.9;
    g.beginPath(); g.arc(-6.5, 3, 4.6, 0, 7); g.stroke(); g.beginPath(); g.arc(6.5, 3, 4.6, 0, 7); g.stroke();
    g.strokeStyle = col; g.lineWidth = 2.2;
    g.beginPath(); g.moveTo(-6.5, 3); g.lineTo(-1.5, -4.5); g.lineTo(4.5, -4.5); g.lineTo(6.5, 3); g.moveTo(-1.5, -4.5); g.lineTo(0.5, 3); g.lineTo(-6.5, 3); g.stroke();
    g.strokeStyle = '#2A2F38'; g.lineWidth = 2; g.beginPath(); g.moveTo(-3.2, -7.5); g.lineTo(0, -7.5); g.moveTo(4.5, -4.5); g.lineTo(4.2, -8.2); g.stroke();
    g.fillStyle = col; g.fillRect(2.6, -10.8, 6, 3.2); /* la cesta delantera */
    g.restore();
  }
  /* Vehículos vistos desde arriba, como el coche de un navegador: dibujados hacia +x y girados según la calle */
  function rideTop(g, x, y, ang) {
    const kind = city().ride;
    g.save(); g.translate(x, y); g.rotate(ang); g.lineCap = g.lineJoin = 'round';
    g.shadowColor = 'rgba(20,15,5,.38)'; g.shadowBlur = 7; g.shadowOffsetY = 3;
    const body = (w, h, r, fill) => { rrect(g, -w / 2, -h / 2, w, h, r); g.fillStyle = fill; g.fill(); };
    if (kind === 'velov' || kind === 'bici') {
      const fr = kind === 'bici' ? '#2E6B4F' : '#D52B1E'; /* Vélo'v rojo; la bici de estudiante de Cambridge, verde */
      body(34, 6, 3, 'rgba(0,0,0,0)'); g.shadowColor = 'transparent';
      g.save(); g.shadowColor = 'rgba(20,15,5,.38)'; g.shadowBlur = 6; g.shadowOffsetY = 3;
      g.fillStyle = '#2A2F38'; rrect(g, -17, -2.2, 11, 4.4, 2.2); g.fill(); rrect(g, 6, -2.2, 11, 4.4, 2.2); g.fill(); g.restore();
      g.strokeStyle = fr; g.lineWidth = 3.2; g.beginPath(); g.moveTo(-11, 0); g.lineTo(11, 0); g.stroke();
      g.strokeStyle = '#2A2F38'; g.lineWidth = 2.6; g.beginPath(); g.moveTo(9, -7); g.lineTo(9, 7); g.stroke();
      g.fillStyle = fr; rrect(g, 12, -4.5, 6, 9, 1.5); g.fill();
      g.strokeStyle = '#2F3B55'; g.lineWidth = 2.6; g.beginPath(); g.moveTo(-1, -5); g.lineTo(8.5, -6.2); g.moveTo(-1, 5); g.lineTo(8.5, 6.2); g.stroke();
      g.fillStyle = '#2F3B55'; g.beginPath(); g.ellipse(-3, 0, 5, 7.5, 0, 0, 7); g.fill();
      g.fillStyle = '#5A3B24'; g.beginPath(); g.arc(1.5, 0, 3.8, 0, 7); g.fill();
    } else if (kind === 'tram') {
      body(46, 16, 4, '#F2B705'); g.shadowColor = 'transparent';
      g.fillStyle = '#FFF4D6'; rrect(g, -21, -5.5, 42, 11, 3); g.fill();
      g.fillStyle = '#D99A00'; rrect(g, -18, -3, 36, 6, 2); g.fill();
      g.strokeStyle = '#2A2F38'; g.lineWidth = 1.6; g.beginPath(); g.moveTo(-4, 0); g.lineTo(6, -7); g.moveTo(6, -7); g.lineTo(6, 7); g.stroke();
      g.fillStyle = '#2A2F38'; g.fillRect(21, -5, 2, 10); g.fillRect(-23, -5, 2, 10);
    } else if (kind === 'bus') {
      body(44, 17, 4, '#C8102E'); g.shadowColor = 'transparent';
      g.fillStyle = '#A50D25'; rrect(g, -19, -6, 36, 12, 2.5); g.fill();
      g.fillStyle = '#E8E2D4'; g.fillRect(-12, -3.5, 6, 7); g.fillRect(2, -3.5, 6, 7);
      g.fillStyle = '#2A2F38'; rrect(g, 17, -7, 4, 14, 1.5); g.fill();
    } else { /* el servís, un taxi compartido blanco */
      body(32, 15, 5, '#F7F4EC'); g.shadowColor = 'transparent';
      g.strokeStyle = 'rgba(42,47,56,.55)'; g.lineWidth = 1; rrect(g, -16, -7.5, 32, 15, 5); g.stroke();
      g.fillStyle = '#4A5A6E'; rrect(g, 4, -6, 5, 12, 1.5); g.fill(); rrect(g, -12, -6, 4, 12, 1.5); g.fill();
      g.fillStyle = '#E7E1D2'; rrect(g, -7, -5.5, 10, 11, 2); g.fill();
      g.fillStyle = '#2E6B4F'; rrect(g, -4, -2.5, 5, 5, 1); g.fill();
    }
    g.restore();
  }
  /* El vehículo de cada ciudad, dibujado en unos 24 px */
  function rideGlyph(g, x, y, k) {
    const kind = city().ride; if (kind === 'velov') return bikeGlyph(g, x, y, k);
    if (kind === 'bici') return bikeGlyph(g, x, y, k, '#2E6B4F'); /* la bicicleta de estudiante de Cambridge */
    g.save(); g.translate(x, y); g.scale(k, k); g.lineJoin = 'round'; g.lineCap = 'round';
    const box = (x0, y0, w, h, r, fill) => { rrect(g, x0, y0, w, h, r); g.fillStyle = fill; g.fill(); };
    if (kind === 'tram') { /* el eléctrico amarillo de Lisboa */
      g.strokeStyle = '#2A2F38'; g.lineWidth = 1.4; g.beginPath(); g.moveTo(-2, -9); g.lineTo(3, -13); g.moveTo(3, -13); g.lineTo(7, -13); g.stroke();
      box(-11, -9, 22, 15, 3, '#F2B705'); box(-11, 2, 22, 4, 1.5, '#FFF4D6');
      g.fillStyle = '#2A2F38'; [-8, -3, 2, 7].forEach(wx => g.fillRect(wx - 1.5, -6, 3.4, 5));
      g.beginPath(); g.arc(-6, 8, 2, 0, 7); g.arc(6, 8, 2, 0, 7); g.fill();
    } else { /* el servís: taxi compartido blanco */
      g.fillStyle = '#F5F1E8'; g.strokeStyle = '#2A2F38'; g.lineWidth = 1.5;
      g.beginPath(); g.moveTo(-12, 4); g.lineTo(-12, -1); g.lineTo(-7, -2); g.lineTo(-4, -8); g.lineTo(5, -8); g.lineTo(8, -2); g.lineTo(12, -1); g.lineTo(12, 4); g.closePath(); g.fill(); g.stroke();
      g.fillStyle = '#9CB6C9'; g.fillRect(-3, -6.5, 3.5, 4); g.fillRect(1.5, -6.5, 3.5, 4);
      g.fillStyle = '#2E6B4F'; g.fillRect(-2, -11, 5, 3);
      g.fillStyle = '#2A2F38'; g.beginPath(); g.arc(-6.5, 5, 2.6, 0, 7); g.arc(6.5, 5, 2.6, 0, 7); g.fill();
    }
    g.restore();
  }
  const alpha = (hex, a) => { const n = parseInt(hex.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${a})`; };
  const rrect = (g, x, y, w, h, r) => { g.beginPath(); if (g.roundRect) g.roundRect(x, y, w, h, r); else g.rect(x, y, w, h); };
  function paint(g, M, W, H, top) {
    const md = model(); if (!md) return;
    const { m, g: G } = md, scr = p => [p[0] * M.s + M.x, p[1] * M.s + M.y], bikeS = R.bike != null ? R.bike : G.stops[md.cur];
    if (top) {
      const near = M.s >= STOPS_S || R.bike != null, col = city().line;
      if (near) { /* de cerca, el vehículo suelto sobre la calle, orientado según la marcha y un poco antes de su parada */
        const a = scr(G.at(bikeS - 8)), b = scr(G.at(bikeS + 8)), [px, py] = scr(G.at(bikeS)), ang = Math.atan2(b[1] - a[1], b[0] - a[0]);
        const off = R.bike != null ? 0 : 24; /* parado, a un lado de su parada para no taparla; en marcha, sobre la calle */
        rideTop(g, px - Math.sin(ang) * off, py + Math.cos(ang) * off, ang);
        return;
      }
      const [bx, by] = scr(G.at(bikeS));
      g.save(); g.shadowColor = 'rgba(40,30,15,.35)'; g.shadowBlur = 8; g.shadowOffsetY = 2;
      /* de lejos, la chincheta de formación con la forma de las de los casos: el libro del Parcours en el color del idioma */
      const r = 19, cy = by - 24;
      g.fillStyle = col; g.beginPath(); g.arc(bx, cy, r, Math.PI / 2 + .38, Math.PI * 2.5 - .38); g.lineTo(bx, cy + r + 9); g.closePath(); g.fill(); g.restore();
      if (BOOK) BOOK.forEach(q => icon(g, q, bx, cy, 19, '#fff', 2));
      const t1 = 'Formación ' + md.lv.id, t2 = zoneName(G.units[Math.floor(md.cur / 8)]);
      g.font = 'italic 500 10.5px Archivo, sans-serif'; const w2 = g.measureText(t2).width;
      g.font = '600 13px Archivo, sans-serif'; const pw = Math.max(g.measureText(t1).width, w2) + 16, ph = 34;
      const lx = bx - pw / 2, ly = cy + r + 12;
      g.fillStyle = 'rgba(255,253,248,.93)'; rrect(g, lx, ly, pw, ph, 11); g.fill();
      g.fillStyle = col; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(t1, bx, ly + 11);
      g.font = 'italic 500 10.5px Archivo, sans-serif'; g.fillStyle = '#6B7280'; g.fillText(t2, bx, ly + ph - 7.5);
      return;
    }
    const a = Math.max(0, Math.min(1, (M.s - LINE_S) / (STOPS_S - LINE_S))); if (!a && R.bike == null) return;
    g.save(); g.globalAlpha = R.bike != null ? 1 : a;
    const line = (from, to, color, w) => {
      g.beginPath(); let st = false;
      for (let i = 0; i < G.P.length; i++) {
        if (G.cum[i] < from) continue;
        if (!st) { const p = scr(G.at(from)); g.moveTo(p[0], p[1]); st = true; }
        if (G.cum[i] > to) break;
        const p = scr(G.P[i]); g.lineTo(p[0], p[1]);
      }
      const e = scr(G.at(to)); g.lineTo(e[0], e[1]); g.strokeStyle = color; g.lineWidth = w; g.lineCap = g.lineJoin = 'round'; g.stroke();
    };
    const end = G.cum[G.cum.length - 1];
    line(0, end, 'rgba(255,253,248,.95)', 10); line(0, end, alpha(city().line, .34), 5); if (bikeS > 0) line(0, bikeS, city().line, 5);
    if (M.s >= STOPS_S) m.nodes.forEach((it, i) => {
      const [x, y] = scr(G.pos[i]); if (x < -30 || x > W + 30 || y < -30 || y > H + 30) return;
      const boss = it.boss, rad = boss ? 15 : 13, st = it.state, shape = () => boss ? rrect(g, x - rad, y - rad, rad * 2, rad * 2, 6) : (g.beginPath(), g.arc(x, y, rad, 0, 7));
      g.save(); g.shadowColor = 'rgba(40,30,15,.28)'; g.shadowBlur = st === 'locked' ? 2 : 6; g.shadowOffsetY = 1.5;
      g.fillStyle = st === 'done' ? (boss ? '#C9952B' : city().line) : st === 'locked' ? 'rgba(250,247,240,.94)' : '#fff'; shape(); g.fill(); g.restore();
      if (st === 'current' || st === 'skip') { g.strokeStyle = city().line; g.lineWidth = 3; g.setLineDash(st === 'skip' ? [4, 3] : []); shape(); g.stroke(); g.setLineDash([]); }
      else if (st === 'locked') { g.strokeStyle = 'rgba(94,87,77,.45)'; g.lineWidth = 1.5; shape(); g.stroke(); }
      if (st === 'done') icon(g, TICK, x, y, 16, '#fff', 3);
      else if (boss) icon(g, FLAG, x, y, 17, st === 'locked' ? '#8E8370' : city().line, 2.2);
      else if (st === 'locked') { icon(g, LOCK[0], x, y, 13, '#8E8370', 0, true); icon(g, LOCK[1], x, y, 13, '#8E8370', 2.4); }
      else { g.fillStyle = city().line; g.font = '600 15px Newsreader, Georgia, serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(String(it.num), x, y + 1); }
    });
    g.restore();
  }

  /* Botones invisibles sobre lo pintado: paradas y la insignia o el vehículo */
  const lessonsLoaded = () => L.index && L.course === S.lang && L.index.levels.every(l => l.units.every(f => L.units[f]));
  function attach(el) {
    refresh(); R.touched = false;
    const v = el && el.querySelector('.pl-view'); if (!v) return;
    let lay = v.querySelector('.rt-layer'); if (!lay) { lay = document.createElement('div'); lay.className = 'rt-layer'; v.querySelector('.pl-sheet').after(lay); }
    lay.innerHTML = ''; delete lay.dataset.k;
    v.addEventListener('pointerdown', () => { R.touched = true; R.hold = false; if (R.bike != null) { cancelAnimationFrame(R.anim); R.bike = null; Plano.redraw(); } }, { passive: true });
    if (city() && !model()) (async () => {
      try { if (!lessonsLoaded()) await ensureLessons(null); } catch (e) { return; }
      if (!C.index && ui().cases) { try { const r = await fetch(ui().cases); if (r.ok && !C.index) C.index = await UL.json(r, ui().cases); } catch (e) { return; } }
      refresh(); if (!el.isConnected) return; Plano.redraw();
      if (S.view === 'home' && typeof drawHome === 'function') drawHome();
      if (R.want || !R.touched) settle();
    })();
  }
  function place(el, M) {
    const lay = el && el.querySelector('.rt-layer'); if (!lay) return;
    const md = model(); if (!md) { if (lay.childElementCount) { lay.innerHTML = ''; delete lay.dataset.k; } return; }
    const { m, g: G } = md;
    if (lay.dataset.k !== R.key) {
      lay.dataset.k = R.key;
      lay.innerHTML = m.nodes.map((it, i) => {
        const kind = it.boss ? 'Control de unidad' : it.reading ? 'Lectura' : 'Lección ' + it.num;
        const label = `${kind}: ${it.title}. ${it.state === 'locked' ? 'Bloqueada' : it.state === 'done' ? it.stars + ' de 3 estrellas' : it.state === 'skip' ? 'Permite saltar la unidad' : 'Disponible'}`;
        return `<button type="button" class="node rt-hit ${it.state}${it.boss ? ' boss' : ''}" data-rtnode="${i}" aria-label="${esc(label)}" aria-haspopup="dialog" hidden></button>`;
      }).join('') + `<button type="button" class="rt-bike" data-rtbike aria-label="Formación ${esc(md.lv.id)}, ${esc(zoneName(G.units[Math.floor(md.cur / 8)]))}. Acercar a las paradas"></button>`;
    }
    const W = el.clientWidth, H = el.clientHeight, show = M.s >= STOPS_S;
    lay.querySelectorAll('.rt-hit').forEach((b, i) => {
      const x = G.pos[i][0] * M.s + M.x, y = G.pos[i][1] * M.s + M.y, out = !show || x < -10 || x > W + 10 || y < -10 || y > H + 10;
      b.hidden = out; if (!out) b.style.transform = `translate3d(${x - 22}px,${y - 22}px,0)`;
    });
    const bk = lay.querySelector('.rt-bike'), p = G.at(R.bike != null ? R.bike : G.stops[md.cur]);
    if (bk) { bk.hidden = show; bk.style.transform = `translate3d(${p[0] * M.s + M.x - 24}px,${p[1] * M.s + M.y - 48}px,0)`; }
  }

  /* Cámara: la unidad en curso, con sitio arriba y abajo para lo que tapa el plano */
  function unitView(u, md) {
    const v = Plano.view(), M = Plano.cam(); if (!v || !M) return null;
    const ins = M.insets ? M.insets() : { top: 0, bottom: 0 };
    const pts = md.g.pos.slice(u * 8, u * 8 + 8), top = ins.top + 30, bot = ins.bottom + 20;
    const W = v.clientWidth, H = Math.max(160, v.clientHeight - top - bot), xs = pts.map(p => p[0]), ys = pts.map(p => p[1]);
    const x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
    const s = Math.max(STOPS_S + .04, Math.min(0.78, (W - 70) / Math.max(1, x1 - x0), (H - 50) / Math.max(1, y1 - y0)));
    return { s, x: W / 2 - (x0 + x1) / 2 * s, y: top + H / 2 - (y0 + y1) / 2 * s };
  }
  /* Acercar el plano a la formación; si la bici avanzó desde la última vez, recorre el tramo */
  function settle() {
    const md = model(); if (!md) return; R.want = false; R.hold = true;
    const lvId = md.lv.id, from = L.pinAt[lvId], to = md.cur; L.pinAt[lvId] = to;
    const t = unitView(Math.floor(to / 8), md); if (!t) return;
    if (from != null && from !== to && from >= 0 && md.g.stops[from] != null && !calm()) {
      const f = unitView(Math.floor(from / 8), md); Plano.setCam(f.s, f.x, f.y); R.bike = md.g.stops[from]; Plano.redraw();
      setTimeout(() => ride(from, to), 450);
    } else Plano.fly(t.s, t.x, t.y);
  }
  function ride(from, to) {
    const md = model(); if (!md || R.bike == null) { R.bike = null; return; }
    const G = md.g, a = G.stops[from], b = G.stops[to], ms = Math.max(900, Math.min(2600, Math.abs(b - a) * 4));
    const t0 = performance.now(), target = unitView(Math.floor(to / 8), md);
    cancelAnimationFrame(R.anim);
    const step = now => {
      const M = Plano.cam(), v = Plano.view(); if (!M || !v || R.bike == null) { R.bike = null; return; }
      const q = Math.min(1, (now - t0) / ms), e = q < .5 ? 2 * q * q : 1 - Math.pow(-2 * q + 2, 2) / 2;
      R.bike = a + (b - a) * e;
      const p = G.at(R.bike), k = M.s + (target.s - M.s) * .06, ins = M.insets ? M.insets() : { top: 0, bottom: 0 };
      const wx = v.clientWidth / 2 - p[0] * k, wy = (ins.top + v.clientHeight - ins.bottom) / 2 - p[1] * k;
      Plano.setCam(k, M.x + (wx - M.x) * .12, M.y + (wy - M.y) * .12);
      if (q < 1) R.anim = requestAnimationFrame(step);
      else { R.bike = null; Plano.fly(target.s, target.x, target.y); const n = v.querySelector(`.rt-hit[data-rtnode="${to}"]`); if (n) setTimeout(() => n.classList.add('unlocked'), 300); }
    };
    R.anim = requestAnimationFrame(step);
  }

  /* «Abrir el recorrido» y la pestaña Parcours: el despacho, con el plano sobre la formación */
  function openOnMap() {
    R.want = true;
    if (S.view === 'home' && Plano.view()) { if (typeof hm2Snap === 'function') hm2Snap(0); refresh(); Plano.redraw(); settle(); return; }
    if (typeof HM2 !== 'undefined') HM2.st = 0;
    setView('home');
  }
  /* Al montar el plano del despacho: sobre la formación (si ya está cargada) */
  function focus() { const md = model(); return md ? unitView(Math.floor(md.cur / 8), md) : null; }
  function mounted() { if (model() && (R.want || L.pinAt[model().lv.id] !== model().cur)) settle(); }

  /* Ficha de la parada, en la tarjeta del plano */
  function cardHtml(i) {
    const md = model(), it = md && md.m.nodes[i]; if (!it) return '';
    const u = Math.floor(i / 8), kind = it.boss ? 'Control de unidad' : it.reading ? 'Lectura' : 'Lección ' + it.num;
    const b = md.m.banners[u], prev = md.m.nodes[i - 1], rec = md.m.P.lessons[it.key], res = loadResume();
    const canResume = res && res.key === it.key && L.units[res.file];
    let body;
    if (it.state === 'skip') body = `<p class="pl-lock">Si aciertas al menos el ${Math.round(SKIP_RATIO * 100)} % de este examen mixto, se dan por superadas las lecciones pendientes de la unidad.</p><button type="button" class="btn-primary sheet-btn" data-rtgo="${i}">Intentar el salto</button>`;
    else if (it.state === 'locked') body = `<p class="pl-lock">Supera antes <strong ${la(prev ? prev.title : '')}>${esc(prev ? prev.title : '')}</strong> para abrir esta parada.</p>`;
    else body = `${it.stars ? `<p class="rt-best">${starsHtml(it.stars)} Mejor marca: ${Math.round(((rec && rec.best) || 0) * 100)} %</p>` : ''}
      ${canResume ? `<button type="button" class="btn-primary sheet-btn" data-rtres="1">${bt('resume')} <small class="bt-n">${res.ei + 1}/${res.total}</small></button><button type="button" class="btn-link" data-rtgo="${i}">Empezar de nuevo</button>`
        : `<button type="button" class="btn-primary sheet-btn" data-rtgo="${i}">${it.state === 'done' ? bt('repeat') : bt('start')}</button>`}`;
    return `<article class="pl-case rt-card"><div class="pl-case-in">
      <p class="pl-kick"><span class="rt-badge" aria-hidden="true" style="--pc:${city().line}"><svg viewBox="0 0 24 24" width="14" height="14"><path d="M4 5.5C6.5 4.2 9.3 4.2 12 5.8v13c-2.7-1.6-5.5-1.6-8-.3zM20 5.5c-2.5-1.3-5.3-1.3-8 .3v13c2.7-1.6 5.5-1.6 8-.3z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg></span>Formación ${esc(md.lv.id)} · ${esc(zoneName(md.g.units[u]))} · ${UI().stage} ${b.num}</p>
      <h3 ${la(it.title)}>${esc(it.title)}</h3>${it.boss ? '' : glosaHtml(it)}
      <p class="rt-sub">${esc(kind)} · ${it.count} ejercicios · ${esc(it.sub)}${b.u.region ? ` · Lecturas de ${esc(b.u.region)}` : ''}</p>${body}</div></article>`;
  }

  document.addEventListener('click', e => {
    const bk = e.target.closest('[data-rtbike]');
    if (bk) { const md = model(); const t = md && unitView(Math.floor(md.cur / 8), md); if (t) Plano.fly(t.s, t.x, t.y); return; }
    const hit = e.target.closest('[data-rtnode]');
    if (hit) { const i = +hit.dataset.rtnode, md = model(); if (md) Plano.showCard(cardHtml(i), md.g.pos[i]); return; }
    const go = e.target.closest('[data-rtgo]');
    if (go) {
      const md = model(), it = md && md.m.nodes[+go.dataset.rtgo]; if (!it || it.state === 'locked') return;
      Plano.closeCard(); L.pending = { kind: 'next', file: it.f, idx: it.idx }; L.phase = 'list'; L.fromHome = true; setView('lessons'); return;
    }
    if (e.target.closest('[data-rtres]')) { Plano.closeCard(); L.pending = { kind: 'resume' }; L.phase = 'list'; L.fromHome = true; setView('lessons'); }
  });

  /* Fondo de la lección: el trozo del plano alrededor de su parada */
  function lessonBg(on) {
    const h = document.documentElement;
    const lvs = on && city() && L.unit && L.idx != null ? (L.index.levels || []) : [];
    const lv = lvs.find(l => l.units.some(f => L.units[f] === L.unit)), G = lv && geo(lv);
    if (!G) { h.classList.remove('rt-bg'); return; }
    const u = lv.units.findIndex(f => L.units[f] === L.unit), k = L.idx === 'control' ? 7 : Math.min(7, +L.idx), p = G.pos[u * 8 + k];
    if (!p) { h.classList.remove('rt-bg'); return; }
    h.style.setProperty('--rt-x', `calc(50vw - ${Math.round(p[0])}px)`); h.style.setProperty('--rt-y', `calc(46vh - ${Math.round(p[1])}px)`);
    h.style.setProperty('--rt-img', `url(${PLANOS[city().map].img})`);
    h.classList.add('rt-bg');
  }
  /* Para la hoja del despacho: la parada en curso y abrir su ficha en el plano */
  function tile() {
    refresh(); const md = model(); if (!md) return null;
    const it = md.m.nodes[md.cur], u = Math.floor(md.cur / 8), res = loadResume(), going = res && res.key === it.key;
    const left = md.m.nodes.filter(n => n.state !== 'done').length;
    return { lv: md.lv.id, zone: zoneName(md.g.units[u]), title: it.boss ? UI().controlTitle : it.title, es: it.boss ? '' : glosa(it),
      status: going ? `en curso, ${res.ei + 1}/${res.total}` : !left ? 'nivel completado' : (it.boss ? 'control' : 'lección ' + it.num) + ' de 8' };
  }
  function openCur() {
    const md = model(); if (!md || !Plano.view()) return false;
    R.hold = true; const t = unitView(Math.floor(md.cur / 8), md);
    if (t) Plano.setCam(t.s, t.x, t.y);
    Plano.showCard(cardHtml(md.cur), md.g.pos[md.cur]);
    return true;
  }
  return { paint, place, attach, refresh, focus, mounted, openOnMap, lessonBg, active, cardHtml, tile, openCur, holds: () => !!R.hold, release: () => { R.hold = false; } };
})();

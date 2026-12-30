/* Rutas de formación por ciudad y nivel (herramientas/ruta) */
const RUTAS = {"lyon":{"A1":{"units":["presquile","vieux-lyon","fourviere","croix-rousse"],"pts":[1134,1706,1142,1708,1138,1888,1102,1920,1070,1928,1050,1964,1050,2008,1078,2040,1066,2068,1070,2168,1062,2180,1064,2246,1058,2256,1014,2256,994,2276,930,2280,906,2264,878,2268,854,2256,844,2226,866,2200,878,2164,830,2120,834,2084,806,2060,798,2024,826,1980,858,1960,886,1928,894,1876,930,1844,924,1756,906,1764,858,1812,806,1816,794,1826,782,1840,790,1860,774,1876,710,1888,674,1952,650,1948,614,1976,594,1976,570,1952,538,1900,526,1888,514,1888,522,1876,514,1860,518,1836,498,1792,522,1772,522,1748,574,1696,586,1696,602,1680,626,1680,644,1666,618,1628,618,1592,674,1560,686,1560,702,1536,734,1536,744,1526,754,1508,850,1468,878,1448,906,1440,926,1448,930,1408,910,1388,910,1368,894,1348,902,1304,946,1256,946,1232,986,1188,986,1176,1002,1156,1002,1140,1026,1116,1070,1084,1086,1084,1124,1116],"stops":[0.0,86.9,173.8,260.6,347.5,434.4,521.3,608.1,871.8,953.0,1034.2,1115.4,1196.6,1277.9,1359.1,1440.3,1595.6,1700.0,1804.3,1908.6,2012.9,2117.2,2221.6,2325.9,2559.4,2662.9,2766.5,2870.0,2973.5,3077.1,3180.6,3284.1]},"A2":{"units":["tete-dor","brotteaux","part-dieu","guillotiere"],"pts":[1544,1066,1570,1048,1582,1048,1642,1108,1670,1104,1686,1112,1714,1144,1714,1184,1706,1196,1714,1208,1702,1204,1650,1232,1586,1316,1590,1336,1602,1348,1614,1348,1590,1364,1554,1368,1506,1416,1494,1416,1458,1392,1444,1366,1438,1376,1406,1356,1382,1364,1362,1384,1366,1416,1358,1424,1358,1468,1364,1476,1374,1504,1590,1484,1630,1508,1670,1552,1666,1568,1678,1596,1658,1616,1422,1644,1390,1644,1386,1624,1394,1616,1386,1624,1394,1712,1382,1724,1364,1726,1398,1728,1410,1820,1418,1828,1586,1828,1646,1796,1618,1816,1598,1816,1586,1828,1574,1828,1562,1840,1570,1936,1554,1960,1586,1988,1614,1996,1590,1988,1574,1992,1554,2012,1434,2028,1362,2028,1358,2044,1364,2046,1366,2104,1334,2128,1314,2166,1326,2144,1358,2148,1378,2132,1434,2160,1458,2184,1482,2184,1494,2196,1526,2196,1590,2228,1606,2244,1606,2260,1614,2268,1610,2344,1626,2368,1626,2384,1598,2408,1598,2424,1578,2432,1566,2448,1534,2436,1494,2476,1478,2508,1438,2540,1410,2544,1370,2516,1334,2512,1314,2476],"stops":[0.0,104.3,208.7,313.0,417.4,521.7,626.1,730.4,931.0,1035.2,1139.4,1243.6,1347.8,1452.0,1556.2,1660.4,1795.1,1931.9,2068.6,2205.4,2342.1,2478.9,2615.6,2752.4,2893.4,3025.0,3156.7,3288.3,3420.0,3551.6,3683.3,3814.9]},"B1":{"units":["confluence","gerland","guillotiere","presquile"],"pts":[924,2336,942,2348,942,2356,846,2528,822,2552,794,2548,790,2568,798,2580,790,2616,742,2700,746,2764,742,2784,724,2796,754,2800,799,2836,935,2908,935,3012,971,3060,965,3096,987,3104,1139,3104,1147,3096,1167,3096,1179,3084,1219,3084,1243,3060,1243,3044,1255,3024,1259,2964,1283,2872,1294,2776,1298,2760,1314,2746,1306,2728,1314,2672,1310,2584,1322,2568,1322,2552,1358,2528,1390,2528,1414,2546,1430,2548,1450,2524,1462,2524,1494,2476,1534,2436,1570,2440,1598,2424,1598,2408,1626,2384,1626,2368,1582,2320,1582,2304,1522,2248,1470,2244,1458,2232,1382,2216,1354,2200,1314,2206,1270,2204,1258,2196,1218,2228,1198,2232,1166,2212,1150,2192,1162,2168,1144,2146,1166,2132,1170,2116,1154,2084,1158,2064,1126,2032,1126,1964,1138,1948,1154,1944,1154,1920,1138,1888,1142,1776,1164,1746],"stops":[0.0,80.5,161.0,241.5,322.0,402.5,482.9,563.4,1004.9,1094.5,1184.0,1273.5,1363.0,1452.6,1542.1,1631.6,1937.2,2036.3,2135.4,2234.5,2333.6,2432.7,2531.8,2630.9,2879.6,2944.9,3010.3,3075.7,3141.0,3206.4,3271.7,3337.1]},"B2":{"units":["part-dieu","brotteaux","tete-dor","croix-rousse"],"pts":[1664,2046,1666,2056,1658,2064,1618,2064,1562,2008,1554,1996,1554,1952,1570,1936,1562,1840,1550,1828,1418,1828,1410,1820,1406,1792,1414,1746,1398,1736,1390,1684,1390,1656,1414,1646,1526,1632,1538,1620,1534,1580,1546,1564,1566,1548,1594,1540,1626,1508,1650,1508,1662,1496,1694,1492,1714,1466,1706,1428,1686,1412,1690,1388,1664,1346,1650,1364,1602,1368,1554,1332,1486,1336,1458,1312,1454,1280,1482,1248,1510,1236,1510,1192,1546,1152,1550,1128,1534,1108,1558,1084,1602,1064,1614,1046,1570,1048,1518,1084,1498,1088,1462,1052,1446,1044,1414,1048,1382,1020,1330,1072,1254,1084,1246,1092,1158,1092,1130,1108,1110,1108,1086,1084,1070,1084,1054,1100,1034,1104,1014,1066,974,1076,958,1092,918,1076,866,1072,850,1072,834,1088,834,1124,814,1196,826,1204,826,1228,814,1240,822,1352,814,1372,786,1396,786,1412,778,1420,730,1416,714,1446],"stops":[0.0,79.0,158.1,237.1,316.2,395.2,474.3,553.3,678.8,735.4,792.0,848.6,905.1,961.7,1018.3,1074.9,1213.1,1297.7,1382.4,1467.1,1551.8,1636.5,1721.2,1805.9,2515.1,2607.1,2699.1,2791.1,2883.1,2975.1,3067.1,3159.1]},"C1":{"units":["fourviere","vieux-lyon","presquile","confluence"],"pts":[484,2046,494,2068,538,2064,590,2092,614,2096,626,2076,626,2036,642,2024,666,2020,670,2000,690,1984,694,1968,722,1948,726,1928,702,1908,666,1836,650,1820,630,1816,618,1804,578,1808,564,1796,578,1800,602,1792,602,1708,626,1696,682,1692,690,1700,738,1704,758,1716,778,1716,806,1748,814,1746,798,1756,770,1796,766,1832,814,1872,814,1892,854,1920,866,1952,834,1972,742,2072,742,2112,754,2124,750,2132,786,2160,798,2188,814,2196,822,2228,846,2252,870,2256,922,2208,950,2152,970,2132,1006,2136,1014,2126,1038,2176,1094,2180,1126,2204,1146,2204,1202,2236,1198,2296,1178,2328,1164,2326,1166,2344,1130,2380,1074,2360,1042,2360,1010,2396,994,2396,986,2388,964,2396,954,2408,910,2424,886,2448,870,2488,846,2512,834,2512,814,2496,834,2520,834,2544,782,2624,766,2660,766,2696,750,2696,742,2704,742,2744,754,2784,751,2824,745,2826],"stops":[0.0,86.7,173.4,260.2,346.9,433.6,520.3,607.1,967.5,1053.6,1139.7,1225.9,1312.0,1398.1,1484.2,1570.4,1872.3,1922.0,1971.8,2021.5,2071.2,2121.0,2170.7,2220.4,2479.8,2564.5,2649.1,2733.8,2818.5,2903.1,2987.8,3072.5]}},"lisboa":{"A1":{"units":["chiado","baixa","alfama","graca"],"pts":[733,2218,746,2213,770,2237,778,2277,790,2289,798,2337,818,2349,818,2361,850,2341,882,2353,882,2337,910,2321,914,2313,902,2305,910,2281,894,2269,902,2245,894,2261,898,2273,930,2281,938,2273,935,2264,942,2273,953,2268,982,2285,1002,2281,1010,2289,1026,2317,1026,2329,1010,2337,1022,2337,1066,2393,1094,2393,1102,2385,1130,2393,1174,2354,1174,2338,1182,2330,1146,2293,1134,2245,1146,2229,1181,2239,1214,2262,1260,2202,1282,2218,1302,2250,1290,2274,1322,2234,1322,2222,1338,2234,1354,2218,1378,2174,1370,2146,1390,2118,1386,2098,1370,2098,1346,2074,1334,2082,1282,2078,1274,2094,1274,2086,1314,2050,1331,2058,1322,2054,1334,2035,1298,2010,1298,1966,1306,1958,1322,1958,1346,1982,1386,1978,1394,1986,1402,1970,1426,1966,1442,1950,1438,1894,1418,1886,1382,1834,1362,1830,1359,1804],"stops":[0.0,69.8,139.5,209.3,279.0,348.8,418.5,488.3,512.1,586.8,661.4,736.1,810.7,885.4,960.0,1034.7,1150.6,1228.8,1307.0,1385.2,1463.4,1541.5,1619.7,1697.9,1730.4,1795.2,1859.9,1924.7,1989.5,2054.2,2119.0,2183.8]},"A2":{"units":["mouraria","graca","marvila","oriente"],"pts":[1007,2098,1022,2093,1018,2081,1026,2073,1018,2085,1030,2105,1046,2121,1050,2117,1058,2125,1066,2117,1098,2145,1150,2137,1158,2130,1174,2134,1178,2118,1162,2106,1162,2058,1190,2046,1162,2050,1134,2021,1134,2009,1150,1993,1180,1996,1190,2006,1202,2006,1218,1982,1254,1966,1257,1949,1254,1962,1286,1982,1298,1978,1306,1958,1322,1958,1346,1982,1386,1978,1394,1986,1402,1970,1426,1966,1442,1950,1438,1894,1418,1886,1382,1834,1366,1834,1387,1811,1378,1806,1386,1770,1422,1746,1434,1726,1431,1716,1454,1702,1450,1686,1462,1662,1498,1610,1510,1598,1530,1594,1542,1562,1610,1558,1630,1538,1650,1438,1650,1406,1634,1390,1514,1350,1502,1342,1503,1332,1510,1302,1526,1282,1530,1238,1497,1236,1510,1234,1526,1214,1526,1158,1542,1154,1550,1134,1614,1082,1562,1030,1514,1030,1506,1022,1498,910,1475,852],"stops":[0.0,71.2,142.5,213.7,285.0,356.2,427.4,498.7,610.6,673.4,736.3,799.1,862.0,924.8,987.7,1050.5,1175.2,1262.2,1349.2,1436.2,1523.2,1610.2,1697.2,1784.2,1917.9,1992.5,2067.2,2141.8,2216.5,2291.2,2365.8,2440.5]},"B1":{"units":["baixa","cais-sodre","lapa","belem"],"pts":[1105,2210,1122,2217,1134,2245,1114,2237,1082,2249,1066,2237,1038,2241,1014,2229,990,2237,982,2249,982,2265,994,2285,1002,2281,1026,2317,1026,2329,1010,2337,1022,2337,1066,2393,1058,2381,1042,2377,1014,2394,1002,2401,1005,2410,978,2429,1030,2473,1030,2497,1054,2521,1014,2561,986,2549,966,2557,954,2537,918,2525,898,2497,902,2457,880,2476,874,2489,862,2485,818,2525,782,2525,774,2533,734,2537,686,2501,686,2473,658,2445,659,2432,642,2449,594,2449,582,2385,562,2385,550,2373,510,2373,486,2341,462,2333,498,2353,510,2373,514,2401,574,2465,550,2505,529,2525,532,2551,538,2585,530,2593,542,2613,490,2653,462,2653,442,2681,442,2757,490,2797,518,2797,554,2821,574,2821,582,2830],"stops":[0.0,69.7,139.3,209.0,278.6,348.3,418.0,487.6,511.0,572.9,634.7,696.5,758.3,820.2,882.0,943.8,1258.2,1334.7,1411.2,1487.8,1564.3,1640.8,1717.3,1793.8,1821.0,1883.6,1946.3,2008.9,2071.5,2134.2,2196.8,2259.5]},"B2":{"units":["belem","lapa","chiado","mouraria"],"pts":[565,2825,518,2797,490,2797,442,2757,442,2681,462,2653,490,2653,542,2613,530,2593,538,2585,532,2551,529,2525,546,2501,546,2477,498,2469,478,2477,442,2437,442,2405,434,2393,454,2369,462,2337,458,2317,434,2305,454,2313,478,2341,494,2341,538,2325,558,2297,562,2337,574,2361,570,2378,586,2389,630,2397,678,2393,702,2377,746,2325,742,2309,754,2297,752,2287,790,2301,798,2337,818,2349,818,2361,850,2341,882,2353,882,2337,898,2333,914,2313,902,2305,910,2281,894,2269,902,2245,886,2221,890,2173,894,2169,902,2181,914,2169,926,2178,918,2165,946,2137,958,2105,1017,2108,1026,2101,1018,2085,1026,2073,1018,2085,1030,2105,1046,2121,1050,2117,1058,2125,1066,2117,1098,2145,1150,2137,1158,2130,1174,2134,1178,2118,1162,2106,1162,2058,1190,2046,1162,2050,1134,2021,1142,1997,1170,1989],"stops":[0.0,59.7,119.3,179.0,238.7,298.4,358.0,417.7,444.9,527.1,609.3,691.5,773.7,855.9,938.1,1020.3,1272.9,1338.1,1403.4,1468.6,1533.9,1599.1,1664.3,1729.6,1877.9,1948.3,2018.7,2089.1,2159.5,2229.8,2300.2,2370.6]},"C1":{"units":["cais-sodre","chiado","alfama","marvila"],"pts":[1008,2585,998,2557,986,2549,966,2557,954,2537,918,2525,898,2497,902,2449,958,2433,958,2417,958,2433,938,2437,920,2401,910,2381,902,2381,882,2353,870,2353,858,2341,818,2361,818,2349,798,2337,790,2289,778,2277,770,2237,790,2229,782,2161,782,2169,806,2185,830,2189,854,2165,874,2177,894,2169,886,2221,894,2241,906,2245,933,2230,974,2217,1006,2173,1046,2181,1066,2153,1090,2173,1138,2165,1158,2130,1210,2146,1242,2182,1252,2184,1270,2162,1282,2182,1282,2202,1262,2218,1262,2238,1274,2254,1290,2258,1290,2274,1322,2234,1322,2222,1338,2234,1354,2218,1378,2174,1370,2146,1390,2118,1386,2098,1370,2098,1346,2074,1355,2055,1374,2034,1394,2026,1402,2030,1418,2014,1418,1986,1442,1950,1414,1878,1390,1850,1378,1794,1386,1770,1430,1750,1460,1711,1450,1686,1462,1662,1498,1610,1510,1598,1530,1594,1534,1570,1542,1562,1610,1562,1630,1538,1650,1406,1626,1386,1578,1374,1568,1357],"stops":[0.0,51.5,103.0,154.6,206.1,257.6,309.1,360.7,383.3,469.8,556.2,642.7,729.1,815.6,902.0,988.5,1395.5,1464.2,1532.9,1601.6,1670.3,1739.0,1807.7,1876.4,2322.5,2397.4,2472.2,2547.1,2621.9,2696.8,2771.6,2846.5]}},"amman":{"Alif":{"units":["wasat","qalaa","luweibdeh","shmeisani"],"pts":[1257,2270,1206,2228,1206,2216,1258,2144,1274,2112,1274,2092,1290,2072,1290,2056,1322,2024,1334,2024,1374,2001,1338,2000,1306,1964,1322,1880,1298,1864,1270,1864,1214,1836,1194,1816,1194,1795,1192,1779,1222,1780,1242,1792,1278,1772,1311,1736,1311,1660,1299,1640,1295,1604,1283,1592,1259,1504,1223,1500,1199,1532,1179,1540,1151,1512,1127,1520,1091,1520,1023,1504,1003,1512,978,1486,965,1480,943,1484,935,1496,911,1496,899,1488,911,1524,911,1560,895,1576,875,1580,875,1600,867,1580,843,1580,787,1600,775,1612,747,1608,703,1564,671,1556,667,1540,691,1504,691,1468,651,1392,631,1384,623,1396,639,1376,639,1336,651,1308,639,1252,671,1252,727,1200,751,1188,763,1192,767,1180,787,1172,851,1168,907,1180,923,1200,899,1228,935,1192,955,1193,955,1184,1007,1140,1005,1127,1015,1136,1039,1112,1059,1112,1083,1092,1119,1112,1147,1108,1183,1132,1203,1116,1219,1124,1231,1076,1227,1032,1239,1012,1239,996,1231,988,1231,936,1195,900,1192,882],"stops":[0.0,100.9,201.8,302.7,403.6,504.5,605.4,706.3,722.8,824.6,926.4,1028.2,1130.0,1231.9,1333.7,1435.5,1450.3,1631.0,1811.7,1992.4,2173.1,2353.7,2534.4,2715.1,2805.1,2879.5,2953.8,3028.1,3102.5,3176.8,3251.1,3325.5]},"A1":{"units":["jabal-amman","wasat","ashrafiyeh","abdoun"],"pts":[402,2146,434,2140,490,2148,514,2140,550,2184,650,2180,670,2204,670,2220,686,2236,686,2248,718,2272,686,2248,678,2228,682,2192,706,2168,758,2144,774,2128,806,2120,818,2104,822,2064,838,2052,874,2048,894,2072,937,2065,946,2072,957,2062,966,2072,986,2064,1026,2064,1062,2100,1062,2120,1086,2140,1086,2164,1134,2196,1182,2180,1202,2148,1226,2160,1242,2160,1254,2148,1294,2160,1334,2158,1350,2164,1359,2188,1386,2189,1398,2181,1430,2209,1462,2181,1482,2181,1526,2153,1546,2153,1550,2145,1582,2181,1598,2181,1606,2189,1666,2189,1674,2177,1686,2285,1726,2309,1758,2341,1754,2413,1742,2457,1730,2469,1694,2477,1666,2521,1638,2537,1614,2529,1594,2549,1554,2541,1514,2553,1454,2517,1442,2521,1422,2509,1390,2517,1382,2512,1378,2521,1338,2524,1326,2558,1302,2576,1250,2564,1170,2560,1150,2580,1134,2576,1066,2680,998,2660,962,2616,958,2636,934,2660,918,2660,874,2704,850,2752,850,2772,842,2780,842,2876,850,2908,842,2924,842,2966],"stops":[0.0,118.4,236.8,355.2,473.6,592.0,710.4,828.8,854.1,924.0,993.9,1063.8,1133.7,1203.6,1273.5,1343.4,1386.0,1545.8,1705.6,1865.3,2025.1,2184.8,2344.6,2504.3,2590.5,2714.2,2837.9,2961.6,3085.3,3209.0,3332.7,3456.4]},"A2":{"units":["shmeisani","luweibdeh","jabal-amman","abdoun"],"pts":[1192,882,1003,892,995,900,939,908,979,940,983,984,975,992,971,1040,1027,1068,1023,1120,1011,1132,1005,1127,1007,1140,955,1184,955,1193,935,1192,835,1296,799,1300,775,1324,667,1328,643,1364,643,1380,675,1428,691,1468,691,1504,667,1540,659,1664,675,1688,743,1712,749,1723,755,1728,745,1749,742,1828,702,1868,702,1880,730,1912,726,1924,738,1936,734,1992,702,2032,650,2040,626,2080,598,2092,562,2124,542,2124,522,2136,522,2152,550,2184,650,2180,690,2228,726,2224,750,2236,770,2256,770,2280,810,2320,818,2340,873,2405,886,2416,887,2429,862,2488,874,2608,858,2692,870,2708,870,2748,882,2780,878,2812,934,2888,1010,2892,1058,2940,1086,2944,1130,2976,1210,2992,1245,3035],"stops":[0.0,78.8,157.6,236.3,315.1,393.9,472.7,551.4,641.4,758.5,875.6,992.6,1109.7,1226.8,1343.8,1460.9,1491.3,1641.0,1790.8,1940.5,2090.3,2240.0,2389.8,2539.5,2569.6,2691.7,2813.9,2936.0,3058.1,3180.3,3302.4,3424.6]},"B1":{"units":["qalaa","wasat","jabal-amman","luweibdeh"],"pts":[1132,1324,1079,1356,1043,1388,1039,1460,1063,1524,1063,1560,1031,1636,1071,1688,1087,1736,1114,1776,1192,1779,1194,1795,1194,1816,1214,1836,1214,1848,1190,1880,1214,1848,1206,1816,1222,1800,1266,1780,1303,1748,1331,1768,1330,1796,1310,1824,1278,1848,1322,1880,1326,1908,1346,1912,1402,1969,1406,2021,1370,2057,1374,2065,1366,2057,1330,2064,1310,2096,1278,2096,1242,2164,1250,2188,1234,2184,1218,2200,1194,2252,1178,2264,1178,2276,1154,2288,1130,2276,1110,2276,1078,2244,1086,2208,1086,2140,1066,2124,1050,2128,1054,2120,1002,2068,966,2072,957,2062,946,2072,937,2065,894,2072,870,2044,870,2016,862,2004,862,2020,822,2064,818,2116,830,2144,850,2160,834,2184,830,2244,806,2296,822,2360,794,2388,778,2392,770,2404,770,2392,754,2376,738,2380,706,2404,650,2468,642,2460,610,2464,582,2456,542,2420,538,2404,546,2384,530,2296,534,2272,514,2240,510,2200,502,2192,514,2084,494,2060,494,2036,478,2008,478,1984,502,1960,502,1944,510,1936,510,1868,542,1840,550,1820,626,1816,666,1852,738,1860,738,1880,745,1749,755,1728,749,1723,779,1724,795,1708,859,1684,927,1680,943,1672,967,1616,971,1568,995,1532,995,1504,967,1468,955,1432,943,1420,939,1424,907,1384,835,1340,835,1300,923,1200,915,1184,859,1172,835,1156,836,1112],"stops":[0.0,87.3,174.7,262.0,349.3,436.7,524.0,611.4,627.9,838.0,1048.2,1258.4,1468.5,1678.7,1888.9,2099.1,2124.4,2395.9,2667.3,2938.8,3210.3,3481.8,3753.3,4024.8,4055.2,4190.9,4326.6,4462.3,4598.0,4733.7,4869.4,5005.0]},"B2":{"units":["abdoun","ashrafiyeh","wasat","qalaa"],"pts":[842,2966,870,2956,926,2960,950,2948,994,2948,1022,2920,1038,2920,1058,2940,1086,2944,1098,2956,1126,2956,1158,2928,1174,2928,1190,2912,1206,2908,1206,2900,1154,2856,1154,2824,1174,2800,1162,2784,1218,2716,1230,2712,1294,2644,1314,2636,1314,2588,1326,2576,1326,2558,1338,2524,1378,2521,1382,2512,1390,2517,1422,2509,1466,2525,1482,2509,1490,2481,1550,2405,1606,2349,1678,2381,1610,2353,1582,2317,1566,2317,1522,2293,1510,2277,1490,2273,1430,2193,1414,2193,1398,2181,1386,2189,1359,2188,1350,2164,1334,2158,1342,2148,1330,2136,1330,2104,1290,2072,1290,2056,1366,1969,1342,1992,1322,1984,1306,1964,1322,1880,1298,1864,1270,1864,1214,1836,1194,1816,1194,1795,1192,1779,1222,1780,1242,1792,1278,1772,1307,1744,1311,1660,1295,1628,1295,1604,1279,1580,1283,1556,1279,1560,1271,1552,1263,1524,1231,1492,1203,1480,1195,1464,1171,1464,1159,1452,1155,1364,1132,1324],"stops":[0.0,124.1,248.2,372.3,496.5,620.6,744.7,868.8,955.0,1069.1,1183.2,1297.3,1411.4,1525.5,1639.6,1753.7,1796.4,1879.3,1962.3,2045.2,2128.1,2211.1,2294.0,2376.9,2393.5,2485.8,2578.1,2670.4,2762.7,2855.0,2947.3,3039.6]},"C1":{"units":["luweibdeh","jabal-amman","abdoun","ashrafiyeh"],"pts":[836,1112,831,1164,763,1180,727,1200,675,1260,639,1336,639,1372,651,1380,647,1388,675,1428,691,1468,691,1504,667,1540,659,1664,675,1688,743,1712,749,1723,755,1728,745,1749,742,1828,702,1868,702,1880,730,1912,726,1924,738,1936,734,1992,702,2032,650,2040,626,2080,598,2092,562,2124,542,2124,522,2136,522,2152,550,2184,650,2180,690,2228,726,2224,750,2236,770,2256,770,2280,810,2320,818,2340,873,2405,886,2416,887,2429,862,2488,862,2536,874,2588,870,2624,950,2708,950,2724,970,2752,1042,2812,1026,2856,1026,2880,1038,2896,1038,2936,1030,2944,1042,2932,1042,2920,1062,2908,1074,2872,1098,2840,1134,2812,1206,2728,1294,2644,1314,2636,1314,2588,1326,2576,1326,2558,1338,2524,1378,2521,1382,2512,1390,2517,1422,2509,1514,2553,1554,2541,1566,2545,1606,2513,1630,2505,1698,2513,1706,2485,1730,2477,1746,2461,1766,2277,1766,2189],"stops":[0.0,113.6,227.1,340.7,454.3,567.9,681.4,795.0,825.4,975.2,1124.9,1274.7,1424.4,1574.1,1723.9,1873.6,1903.7,2063.1,2222.6,2382.0,2541.5,2700.9,2860.4,3019.9,3106.1,3205.1,3304.1,3403.2,3502.2,3601.2,3700.2,3799.3]}},"cambridge":{"A1":{"units":["regent-street","market-hill"],"pts":[1319,2578,1326,2558,1302,2514,1314,2526,1346,2526,1382,2542,1394,2522,1394,2494,1374,2458,1350,2446,1354,2450,1362,2442,1354,2414,1330,2366,1302,2338,1302,2314,1278,2270,1262,2250,1250,2254,1258,2242,1254,2222,1234,2202,1223,2203,1226,2178,1210,2138,1178,2094,1187,2064,1206,2030,1198,2026,1170,2026,1146,2046,1082,2066,1074,2074,1078,2078,1066,2074,1042,2090,1014,2090,994,2062,1006,2034,1002,1986,1010,1974,998,1962,1006,1942,1018,1938,1046,1906,1082,1930,1114,1934,1141,1884],"stops":[0.0,86.5,173.1,259.6,346.1,432.6,519.2,605.7,759.1,846.9,934.7,1022.5,1110.3,1198.1,1286.0,1373.8]},"A2":{"units":["trinity-street","midsummer-common"],"pts":[929,1729,938,1718,954,1718,978,1746,978,1758,950,1778,962,1786,994,1778,1014,1802,1014,1822,1006,1830,1054,1822,1050,1786,1066,1770,1066,1718,1058,1710,1066,1662,1054,1654,1079,1679,1230,1714,1274,1714,1290,1702,1290,1678,1298,1666,1298,1602,1310,1590,1329,1594,1346,1594,1354,1602,1322,1558,1298,1558,1186,1478,1270,1538,1330,1530,1294,1530,1278,1490,1286,1478,1278,1486,1286,1498,1310,1498,1318,1506,1342,1502,1416,1563],"stops":[0.0,70.3,140.6,210.9,281.2,351.5,421.8,492.1,850.9,948.4,1045.9,1143.5,1241.0,1338.5,1436.0,1533.5]},"B1":{"units":["chesterton","riverside"],"pts":[890,1222,850,1286,842,1310,850,1326,830,1354,838,1374,830,1386,842,1378,894,1430,910,1430,950,1406,962,1406,1054,1354,1066,1338,1053,1328,1070,1342,1082,1342,1194,1294,1206,1294,1222,1310,1226,1394,1294,1526,1298,1702,1314,1718,1402,1722,1522,1702,1534,1694,1534,1666,1548,1651,1570,1638,1574,1618,1586,1610,1722,1594,1706,1610,1706,1654,1722,1686,1674,1682,1662,1702,1666,1726,1680,1737],"stops":[0.0,70.6,141.2,211.8,282.5,353.1,423.7,494.3,1389.2,1448.2,1507.2,1566.2,1625.3,1684.3,1743.3,1802.3]},"B2":{"units":["mill-road","station"],"pts":[1556,2108,1546,2106,1518,2126,1494,2122,1454,2162,1446,2194,1418,2222,1418,2234,1434,2250,1418,2234,1398,2254,1398,2274,1578,2469,1594,2482,1622,2486,1634,2506,1614,2638,1606,2646,1588,2643,1574,2666,1586,2650,1630,2654,1642,2666,1638,2690,1670,2730,1650,2750,1638,2778,1630,2834,1586,2858,1598,2878,1594,2886,1604,2892],"stops":[0.0,81.2,162.4,243.7,324.9,406.1,487.3,568.5,803.7,859.9,916.1,972.2,1028.4,1084.6,1140.8,1197.0]},"C1":{"units":["the-backs","newnham"],"pts":[793,1776,790,1806,758,1818,770,1814,822,1866,854,1874,862,1894,882,1898,906,1922,894,2050,878,2070,794,2082,782,2094,782,2114,762,2130,694,2129,698,2077,678,2053,678,2033,658,2013,654,2033,660,2040,646,1989,650,1949,642,1941,586,1941,542,1985,542,2049,526,2065,526,2089,514,2101,518,2153,526,2161,550,2161,570,2185,588,2184,554,2205,554,2221,538,2233,530,2253,502,2257,486,2273,486,2289,478,2297,466,2305,446,2305,442,2297,438,2305,422,2305,386,2341,386,2477,410,2501,431,2498],"stops":[0.0,112.9,225.9,338.8,451.8,564.7,677.7,790.6,1278.3,1347.8,1417.3,1486.9,1556.4,1626.0,1695.5,1765.0]}}};
/* Formación dentro del plano de los casos: cada unidad es un barrio y cada lección una parada.
   Tu avatar marca dónde vas (en una chincheta del color del idioma); al acercarse aparecen la ruta y las paradas. No hay pantalla de recorrido aparte. Rutas: herramientas/ruta. */
const RUTA_CITIES = { fr: { map: 'lyon' }, pt: { map: 'lisboa' }, ar: { map: 'amman' }, en: { map: 'cambridge' } };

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
  /* La cabeza del avatar como imagen para el lienzo: el SVG del avatar con su expresión neutra fijada */
  function headImg() {
    if (typeof avatarSvg !== 'function') return null;
    const key = JSON.stringify(avCur());
    if (R.headKey !== key) {
      R.headKey = key; R.head = null;
      let svg = avatarSvg(avCur(), 'neutral', 96).replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" ');
      svg = svg.replace(/(<svg[^>]*>)/, '$1<style>.av-mouth>*,.av-brows>g,.av-eyes-yay,.av-angry,.av-spark{display:none}.m-neutral,.av-brows>.b-neutral{display:inline}</style>');
      const i = new Image(); i.onload = () => { if (R.headKey === key) { R.head = i; if (typeof Plano !== 'undefined') Plano.redraw(); } };
      i.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
    }
    return R.head;
  }
  const alpha = (hex, a) => { const n = parseInt(hex.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${a})`; };
  const rrect = (g, x, y, w, h, r) => { g.beginPath(); if (g.roundRect) g.roundRect(x, y, w, h, r); else g.rect(x, y, w, h); };
  function paint(g, M, W, H, top) {
    const md = model(); if (!md) return;
    const { m, g: G } = md, scr = p => [p[0] * M.s + M.x, p[1] * M.s + M.y], bikeS = R.bike != null ? R.bike : G.stops[md.cur];
    if (top) {
      /* tu avatar: la cabeza en una chincheta con el color del idioma. De cerca, sobre su parada (que sigue viéndose debajo)
         o recorriendo la calle; de lejos, con la etiqueta de la formación */
      const near = M.s >= STOPS_S || R.bike != null, col = city().line, [bx, by0] = scr(G.at(bikeS));
      const r = near ? 18 : 21, by = near && R.bike == null ? by0 - 15 : by0, cy = by - r - 9;
      g.save(); g.shadowColor = 'rgba(40,30,15,.35)'; g.shadowBlur = 8; g.shadowOffsetY = 2;
      g.fillStyle = col; g.beginPath(); g.arc(bx, cy, r + 3, Math.PI / 2 + .42, Math.PI * 2.5 - .42); g.lineTo(bx, by); g.closePath(); g.fill(); g.restore();
      const av = typeof avCur === 'function' ? avCur() : null, img = headImg();
      g.save(); g.beginPath(); g.arc(bx, cy, r, 0, 7); g.clip();
      g.fillStyle = (av && av.bg) || '#E9EEF8'; g.fillRect(bx - r, cy - r, r * 2, r * 2);
      if (img) g.drawImage(img, bx - r * 1.12, cy - r * 1.05, r * 2.24, r * 2.24);
      else if (BOOK) BOOK.forEach(q => icon(g, q, bx, cy, r, col, 2));
      g.restore();
      if (near) return;
      const t1 = 'Formación ' + md.lv.id, t2 = zoneName(G.units[Math.floor(md.cur / 8)]);
      g.font = 'italic 500 10.5px Archivo, sans-serif'; const w2 = g.measureText(t2).width;
      g.font = '600 13px Archivo, sans-serif'; const pw = Math.max(g.measureText(t1).width, w2) + 16, ph = 34;
      const lx = bx - pw / 2, ly = by + 6;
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
    h.style.setProperty('--rt-w', (PLANOS[city().map].w || 1449) + 'px');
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

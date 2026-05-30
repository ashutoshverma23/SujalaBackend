INSERT INTO prices (variant_id, width_id, length_id, type_id, price) VALUES
  (
    (SELECT id FROM product_variants WHERE name = 'Sujala 5' LIMIT 1),
    (SELECT id FROM widths WHERE value_mm = 1000 LIMIT 1),
    (SELECT id FROM lengths WHERE value_m = 300 LIMIT 1),
    (SELECT id FROM types WHERE name = 'PLAIN' LIMIT 1),
    1165
  ),
  (
    (SELECT id FROM product_variants WHERE name = 'Sujala 5' LIMIT 1),
    (SELECT id FROM widths WHERE value_mm = 1000 LIMIT 1),
    (SELECT id FROM lengths WHERE value_m = 300 LIMIT 1),
    (SELECT id FROM types WHERE name = 'HOLE PUNCH' LIMIT 1),
    1220
  ),
  (
    (SELECT id FROM product_variants WHERE name = 'Sujala 5' LIMIT 1),
    (SELECT id FROM widths WHERE value_mm = 1000 LIMIT 1),
    (SELECT id FROM lengths WHERE value_m = 365 LIMIT 1),
    (SELECT id FROM types WHERE name = 'PLAIN' LIMIT 1),
    1335
  ),
  (
    (SELECT id FROM product_variants WHERE name = 'Sujala 5' LIMIT 1),
    (SELECT id FROM widths WHERE value_mm = 1000 LIMIT 1),
    (SELECT id FROM lengths WHERE value_m = 365 LIMIT 1),
    (SELECT id FROM types WHERE name = 'HOLE PUNCH' LIMIT 1),
    1390
  ),
  (
    (SELECT id FROM product_variants WHERE name = 'Sujala 5' LIMIT 1),
    (SELECT id FROM widths WHERE value_mm = 1000 LIMIT 1),
    (SELECT id FROM lengths WHERE value_m = 400 LIMIT 1),
    (SELECT id FROM types WHERE name = 'PLAIN' LIMIT 1),
    1440
  ),
  (
    (SELECT id FROM product_variants WHERE name = 'Sujala 5' LIMIT 1),
    (SELECT id FROM widths WHERE value_mm = 1000 LIMIT 1),
    (SELECT id FROM lengths WHERE value_m = 400 LIMIT 1),
    (SELECT id FROM types WHERE name = 'HOLE PUNCH' LIMIT 1),
    1495
  ),
  (
    (SELECT id FROM product_variants WHERE name = 'Sujala 5' LIMIT 1),
    (SELECT id FROM widths WHERE value_mm = 1000 LIMIT 1),
    (SELECT id FROM lengths WHERE value_m = 500 LIMIT 1),
    (SELECT id FROM types WHERE name = 'PLAIN' LIMIT 1),
    1780
  ),
  (
    (SELECT id FROM product_variants WHERE name = 'Sujala 5' LIMIT 1),
    (SELECT id FROM widths WHERE value_mm = 1000 LIMIT 1),
    (SELECT id FROM lengths WHERE value_m = 500 LIMIT 1),
    (SELECT id FROM types WHERE name = 'HOLE PUNCH' LIMIT 1),
    1855
  ),
  (
    (SELECT id FROM product_variants WHERE name = 'Sujala 5' LIMIT 1),
    (SELECT id FROM widths WHERE value_mm = 1000 LIMIT 1),
    (SELECT id FROM lengths WHERE value_m = 800 LIMIT 1),
    (SELECT id FROM types WHERE name = 'PLAIN' LIMIT 1),
    2850
  ),
  (
    (SELECT id FROM product_variants WHERE name = 'Sujala 5' LIMIT 1),
    (SELECT id FROM widths WHERE value_mm = 1000 LIMIT 1),
    (SELECT id FROM lengths WHERE value_m = 800 LIMIT 1),
    (SELECT id FROM types WHERE name = 'HOLE PUNCH' LIMIT 1),
    2950
  ),
  (
    (SELECT id FROM product_variants WHERE name = 'Sujala 5' LIMIT 1),
    (SELECT id FROM widths WHERE value_mm = 1200 LIMIT 1),
    (SELECT id FROM lengths WHERE value_m = 300 LIMIT 1),
    (SELECT id FROM types WHERE name = 'PLAIN' LIMIT 1),
    1405
  ),
  (
    (SELECT id FROM product_variants WHERE name = 'Sujala 5' LIMIT 1),
    (SELECT id FROM widths WHERE value_mm = 1200 LIMIT 1),
    (SELECT id FROM lengths WHERE value_m = 300 LIMIT 1),
    (SELECT id FROM types WHERE name = 'HOLE PUNCH' LIMIT 1),
    1460
  ),
  (
    (SELECT id FROM product_variants WHERE name = 'Sujala 5' LIMIT 1),
    (SELECT id FROM widths WHERE value_mm = 1200 LIMIT 1),
    (SELECT id FROM lengths WHERE value_m = 365 LIMIT 1),
    (SELECT id FROM types WHERE name = 'PLAIN' LIMIT 1),
    1630
  ),
  (
    (SELECT id FROM product_variants WHERE name = 'Sujala 5' LIMIT 1),
    (SELECT id FROM widths WHERE value_mm = 1200 LIMIT 1),
    (SELECT id FROM lengths WHERE value_m = 365 LIMIT 1),
    (SELECT id FROM types WHERE name = 'HOLE PUNCH' LIMIT 1),
    1685
  ),
  (
    (SELECT id FROM product_variants WHERE name = 'Sujala 5' LIMIT 1),
    (SELECT id FROM widths WHERE value_mm = 1200 LIMIT 1),
    (SELECT id FROM lengths WHERE value_m = 400 LIMIT 1),
    (SELECT id FROM types WHERE name = 'PLAIN' LIMIT 1),
    1740
  ),
  (
    (SELECT id FROM product_variants WHERE name = 'Sujala 5' LIMIT 1),
    (SELECT id FROM widths WHERE value_mm = 1200 LIMIT 1),
    (SELECT id FROM lengths WHERE value_m = 400 LIMIT 1),
    (SELECT id FROM types WHERE name = 'HOLE PUNCH' LIMIT 1),
    1795
  ),
  (
    (SELECT id FROM product_variants WHERE name = 'Sujala 5' LIMIT 1),
    (SELECT id FROM widths WHERE value_mm = 1200 LIMIT 1),
    (SELECT id FROM lengths WHERE value_m = 500 LIMIT 1),
    (SELECT id FROM types WHERE name = 'PLAIN' LIMIT 1),
    2160
  ),
  (
    (SELECT id FROM product_variants WHERE name = 'Sujala 5' LIMIT 1),
    (SELECT id FROM widths WHERE value_mm = 1200 LIMIT 1),
    (SELECT id FROM lengths WHERE value_m = 500 LIMIT 1),
    (SELECT id FROM types WHERE name = 'HOLE PUNCH' LIMIT 1),
    2235
  ),
  (
    (SELECT id FROM product_variants WHERE name = 'Sujala 5' LIMIT 1),
    (SELECT id FROM widths WHERE value_mm = 1200 LIMIT 1),
    (SELECT id FROM lengths WHERE value_m = 800 LIMIT 1),
    (SELECT id FROM types WHERE name = 'PLAIN' LIMIT 1),
    3690
  ),
  (
    (SELECT id FROM product_variants WHERE name = 'Sujala 5' LIMIT 1),
    (SELECT id FROM widths WHERE value_mm = 1200 LIMIT 1),
    (SELECT id FROM lengths WHERE value_m = 800 LIMIT 1),
    (SELECT id FROM types WHERE name = 'HOLE PUNCH' LIMIT 1),
    3790
  ),
  (
    (SELECT id FROM product_variants WHERE name = 'Sujala 7' LIMIT 1),
    (SELECT id FROM widths WHERE value_mm = 1000 LIMIT 1),
    (SELECT id FROM lengths WHERE value_m = 300 LIMIT 1),
    (SELECT id FROM types WHERE name = 'PLAIN' LIMIT 1),
    1280
  ),
  (
    (SELECT id FROM product_variants WHERE name = 'Sujala 7' LIMIT 1),
    (SELECT id FROM widths WHERE value_mm = 1000 LIMIT 1),
    (SELECT id FROM lengths WHERE value_m = 300 LIMIT 1),
    (SELECT id FROM types WHERE name = 'HOLE PUNCH' LIMIT 1),
    1335
  ),
  (
    (SELECT id FROM product_variants WHERE name = 'Sujala 7' LIMIT 1),
    (SELECT id FROM widths WHERE value_mm = 1000 LIMIT 1),
    (SELECT id FROM lengths WHERE value_m = 365 LIMIT 1),
    (SELECT id FROM types WHERE name = 'PLAIN' LIMIT 1),
    1490
  ),
  (
    (SELECT id FROM product_variants WHERE name = 'Sujala 7' LIMIT 1),
    (SELECT id FROM widths WHERE value_mm = 1000 LIMIT 1),
    (SELECT id FROM lengths WHERE value_m = 365 LIMIT 1),
    (SELECT id FROM types WHERE name = 'HOLE PUNCH' LIMIT 1),
    1545
  ),
  (
    (SELECT id FROM product_variants WHERE name = 'Sujala 7' LIMIT 1),
    (SELECT id FROM widths WHERE value_mm = 1000 LIMIT 1),
    (SELECT id FROM lengths WHERE value_m = 400 LIMIT 1),
    (SELECT id FROM types WHERE name = 'PLAIN' LIMIT 1),
    1570
  ),
  (
    (SELECT id FROM product_variants WHERE name = 'Sujala 7' LIMIT 1),
    (SELECT id FROM widths WHERE value_mm = 1000 LIMIT 1),
    (SELECT id FROM lengths WHERE value_m = 400 LIMIT 1),
    (SELECT id FROM types WHERE name = 'HOLE PUNCH' LIMIT 1),
    1625
  ),
  (
    (SELECT id FROM product_variants WHERE name = 'Sujala 7' LIMIT 1),
    (SELECT id FROM widths WHERE value_mm = 1000 LIMIT 1),
    (SELECT id FROM lengths WHERE value_m = 500 LIMIT 1),
    (SELECT id FROM types WHERE name = 'PLAIN' LIMIT 1),
    1925
  ),
  (
    (SELECT id FROM product_variants WHERE name = 'Sujala 7' LIMIT 1),
    (SELECT id FROM widths WHERE value_mm = 1000 LIMIT 1),
    (SELECT id FROM lengths WHERE value_m = 500 LIMIT 1),
    (SELECT id FROM types WHERE name = 'HOLE PUNCH' LIMIT 1),
    2000
  ),
  (
    (SELECT id FROM product_variants WHERE name = 'Sujala 7' LIMIT 1),
    (SELECT id FROM widths WHERE value_mm = 1000 LIMIT 1),
    (SELECT id FROM lengths WHERE value_m = 800 LIMIT 1),
    (SELECT id FROM types WHERE name = 'PLAIN' LIMIT 1),
    2955
  ),
  (
    (SELECT id FROM product_variants WHERE name = 'Sujala 7' LIMIT 1),
    (SELECT id FROM widths WHERE value_mm = 1000 LIMIT 1),
    (SELECT id FROM lengths WHERE value_m = 800 LIMIT 1),
    (SELECT id FROM types WHERE name = 'HOLE PUNCH' LIMIT 1),
    3055
  ),
  (
    (SELECT id FROM product_variants WHERE name = 'Sujala 7' LIMIT 1),
    (SELECT id FROM widths WHERE value_mm = 1200 LIMIT 1),
    (SELECT id FROM lengths WHERE value_m = 300 LIMIT 1),
    (SELECT id FROM types WHERE name = 'PLAIN' LIMIT 1),
    1520
  ),
  (
    (SELECT id FROM product_variants WHERE name = 'Sujala 7' LIMIT 1),
    (SELECT id FROM widths WHERE value_mm = 1200 LIMIT 1),
    (SELECT id FROM lengths WHERE value_m = 300 LIMIT 1),
    (SELECT id FROM types WHERE name = 'HOLE PUNCH' LIMIT 1),
    1575
  ),
  (
    (SELECT id FROM product_variants WHERE name = 'Sujala 7' LIMIT 1),
    (SELECT id FROM widths WHERE value_mm = 1200 LIMIT 1),
    (SELECT id FROM lengths WHERE value_m = 365 LIMIT 1),
    (SELECT id FROM types WHERE name = 'PLAIN' LIMIT 1),
    1780
  ),
  (
    (SELECT id FROM product_variants WHERE name = 'Sujala 7' LIMIT 1),
    (SELECT id FROM widths WHERE value_mm = 1200 LIMIT 1),
    (SELECT id FROM lengths WHERE value_m = 365 LIMIT 1),
    (SELECT id FROM types WHERE name = 'HOLE PUNCH' LIMIT 1),
    1835
  ),
  (
    (SELECT id FROM product_variants WHERE name = 'Sujala 7' LIMIT 1),
    (SELECT id FROM widths WHERE value_mm = 1200 LIMIT 1),
    (SELECT id FROM lengths WHERE value_m = 400 LIMIT 1),
    (SELECT id FROM types WHERE name = 'PLAIN' LIMIT 1),
    1970
  ),
  (
    (SELECT id FROM product_variants WHERE name = 'Sujala 7' LIMIT 1),
    (SELECT id FROM widths WHERE value_mm = 1200 LIMIT 1),
    (SELECT id FROM lengths WHERE value_m = 400 LIMIT 1),
    (SELECT id FROM types WHERE name = 'HOLE PUNCH' LIMIT 1),
    2025
  ),
  (
    (SELECT id FROM product_variants WHERE name = 'Sujala 7' LIMIT 1),
    (SELECT id FROM widths WHERE value_mm = 1200 LIMIT 1),
    (SELECT id FROM lengths WHERE value_m = 500 LIMIT 1),
    (SELECT id FROM types WHERE name = 'PLAIN' LIMIT 1),
    2290
  ),
  (
    (SELECT id FROM product_variants WHERE name = 'Sujala 7' LIMIT 1),
    (SELECT id FROM widths WHERE value_mm = 1200 LIMIT 1),
    (SELECT id FROM lengths WHERE value_m = 500 LIMIT 1),
    (SELECT id FROM types WHERE name = 'HOLE PUNCH' LIMIT 1),
    2365
  ),
  (
    (SELECT id FROM product_variants WHERE name = 'Sujala 7' LIMIT 1),
    (SELECT id FROM widths WHERE value_mm = 1200 LIMIT 1),
    (SELECT id FROM lengths WHERE value_m = 800 LIMIT 1),
    (SELECT id FROM types WHERE name = 'PLAIN' LIMIT 1),
    3760
  ),
  (
    (SELECT id FROM product_variants WHERE name = 'Sujala 7' LIMIT 1),
    (SELECT id FROM widths WHERE value_mm = 1200 LIMIT 1),
    (SELECT id FROM lengths WHERE value_m = 800 LIMIT 1),
    (SELECT id FROM types WHERE name = 'HOLE PUNCH' LIMIT 1),
    3860
  ),
  (
    (SELECT id FROM product_variants WHERE name = 'Sujala 10' LIMIT 1),
    (SELECT id FROM widths WHERE value_mm = 1000 LIMIT 1),
    (SELECT id FROM lengths WHERE value_m = 300 LIMIT 1),
    (SELECT id FROM types WHERE name = 'PLAIN' LIMIT 1),
    1560
  ),
  (
    (SELECT id FROM product_variants WHERE name = 'Sujala 10' LIMIT 1),
    (SELECT id FROM widths WHERE value_mm = 1000 LIMIT 1),
    (SELECT id FROM lengths WHERE value_m = 300 LIMIT 1),
    (SELECT id FROM types WHERE name = 'HOLE PUNCH' LIMIT 1),
    1615
  ),
  (
    (SELECT id FROM product_variants WHERE name = 'Sujala 10' LIMIT 1),
    (SELECT id FROM widths WHERE value_mm = 1000 LIMIT 1),
    (SELECT id FROM lengths WHERE value_m = 365 LIMIT 1),
    (SELECT id FROM types WHERE name = 'PLAIN' LIMIT 1),
    1855
  ),
  (
    (SELECT id FROM product_variants WHERE name = 'Sujala 10' LIMIT 1),
    (SELECT id FROM widths WHERE value_mm = 1000 LIMIT 1),
    (SELECT id FROM lengths WHERE value_m = 365 LIMIT 1),
    (SELECT id FROM types WHERE name = 'HOLE PUNCH' LIMIT 1),
    1910
  ),
  (
    (SELECT id FROM product_variants WHERE name = 'Sujala 10' LIMIT 1),
    (SELECT id FROM widths WHERE value_mm = 1000 LIMIT 1),
    (SELECT id FROM lengths WHERE value_m = 400 LIMIT 1),
    (SELECT id FROM types WHERE name = 'PLAIN' LIMIT 1),
    2010
  ),
  (
    (SELECT id FROM product_variants WHERE name = 'Sujala 10' LIMIT 1),
    (SELECT id FROM widths WHERE value_mm = 1000 LIMIT 1),
    (SELECT id FROM lengths WHERE value_m = 400 LIMIT 1),
    (SELECT id FROM types WHERE name = 'HOLE PUNCH' LIMIT 1),
    2065
  ),
  (
    (SELECT id FROM product_variants WHERE name = 'Sujala 10' LIMIT 1),
    (SELECT id FROM widths WHERE value_mm = 1000 LIMIT 1),
    (SELECT id FROM lengths WHERE value_m = 500 LIMIT 1),
    (SELECT id FROM types WHERE name = 'PLAIN' LIMIT 1),
    2565
  ),
  (
    (SELECT id FROM product_variants WHERE name = 'Sujala 10' LIMIT 1),
    (SELECT id FROM widths WHERE value_mm = 1000 LIMIT 1),
    (SELECT id FROM lengths WHERE value_m = 500 LIMIT 1),
    (SELECT id FROM types WHERE name = 'HOLE PUNCH' LIMIT 1),
    2640
  ),
  (
    (SELECT id FROM product_variants WHERE name = 'Sujala 10' LIMIT 1),
    (SELECT id FROM widths WHERE value_mm = 1000 LIMIT 1),
    (SELECT id FROM lengths WHERE value_m = 800 LIMIT 1),
    (SELECT id FROM types WHERE name = 'PLAIN' LIMIT 1),
    3925
  ),
  (
    (SELECT id FROM product_variants WHERE name = 'Sujala 10' LIMIT 1),
    (SELECT id FROM widths WHERE value_mm = 1000 LIMIT 1),
    (SELECT id FROM lengths WHERE value_m = 800 LIMIT 1),
    (SELECT id FROM types WHERE name = 'HOLE PUNCH' LIMIT 1),
    4025
  ),
  (
    (SELECT id FROM product_variants WHERE name = 'Sujala 10' LIMIT 1),
    (SELECT id FROM widths WHERE value_mm = 1200 LIMIT 1),
    (SELECT id FROM lengths WHERE value_m = 300 LIMIT 1),
    (SELECT id FROM types WHERE name = 'PLAIN' LIMIT 1),
    1840
  ),
  (
    (SELECT id FROM product_variants WHERE name = 'Sujala 10' LIMIT 1),
    (SELECT id FROM widths WHERE value_mm = 1200 LIMIT 1),
    (SELECT id FROM lengths WHERE value_m = 300 LIMIT 1),
    (SELECT id FROM types WHERE name = 'HOLE PUNCH' LIMIT 1),
    1895
  ),
  (
    (SELECT id FROM product_variants WHERE name = 'Sujala 10' LIMIT 1),
    (SELECT id FROM widths WHERE value_mm = 1200 LIMIT 1),
    (SELECT id FROM lengths WHERE value_m = 365 LIMIT 1),
    (SELECT id FROM types WHERE name = 'PLAIN' LIMIT 1),
    2220
  ),
  (
    (SELECT id FROM product_variants WHERE name = 'Sujala 10' LIMIT 1),
    (SELECT id FROM widths WHERE value_mm = 1200 LIMIT 1),
    (SELECT id FROM lengths WHERE value_m = 365 LIMIT 1),
    (SELECT id FROM types WHERE name = 'HOLE PUNCH' LIMIT 1),
    2275
  ),
  (
    (SELECT id FROM product_variants WHERE name = 'Sujala 10' LIMIT 1),
    (SELECT id FROM widths WHERE value_mm = 1200 LIMIT 1),
    (SELECT id FROM lengths WHERE value_m = 400 LIMIT 1),
    (SELECT id FROM types WHERE name = 'PLAIN' LIMIT 1),
    2415
  ),
  (
    (SELECT id FROM product_variants WHERE name = 'Sujala 10' LIMIT 1),
    (SELECT id FROM widths WHERE value_mm = 1200 LIMIT 1),
    (SELECT id FROM lengths WHERE value_m = 400 LIMIT 1),
    (SELECT id FROM types WHERE name = 'HOLE PUNCH' LIMIT 1),
    2470
  ),
  (
    (SELECT id FROM product_variants WHERE name = 'Sujala 10' LIMIT 1),
    (SELECT id FROM widths WHERE value_mm = 1200 LIMIT 1),
    (SELECT id FROM lengths WHERE value_m = 500 LIMIT 1),
    (SELECT id FROM types WHERE name = 'PLAIN' LIMIT 1),
    2980
  ),
  (
    (SELECT id FROM product_variants WHERE name = 'Sujala 10' LIMIT 1),
    (SELECT id FROM widths WHERE value_mm = 1200 LIMIT 1),
    (SELECT id FROM lengths WHERE value_m = 500 LIMIT 1),
    (SELECT id FROM types WHERE name = 'HOLE PUNCH' LIMIT 1),
    3055
  ),
  (
    (SELECT id FROM product_variants WHERE name = 'Sujala 10' LIMIT 1),
    (SELECT id FROM widths WHERE value_mm = 1200 LIMIT 1),
    (SELECT id FROM lengths WHERE value_m = 800 LIMIT 1),
    (SELECT id FROM types WHERE name = 'PLAIN' LIMIT 1),
    4680
  ),
  (
    (SELECT id FROM product_variants WHERE name = 'Sujala 10' LIMIT 1),
    (SELECT id FROM widths WHERE value_mm = 1200 LIMIT 1),
    (SELECT id FROM lengths WHERE value_m = 800 LIMIT 1),
    (SELECT id FROM types WHERE name = 'HOLE PUNCH' LIMIT 1),
    4780
  ),
  (
    (SELECT id FROM product_variants WHERE name = 'Sujala 12' LIMIT 1),
    (SELECT id FROM widths WHERE value_mm = 1000 LIMIT 1),
    (SELECT id FROM lengths WHERE value_m = 300 LIMIT 1),
    (SELECT id FROM types WHERE name = 'PLAIN' LIMIT 1),
    1820
  ),
  (
    (SELECT id FROM product_variants WHERE name = 'Sujala 12' LIMIT 1),
    (SELECT id FROM widths WHERE value_mm = 1000 LIMIT 1),
    (SELECT id FROM lengths WHERE value_m = 300 LIMIT 1),
    (SELECT id FROM types WHERE name = 'HOLE PUNCH' LIMIT 1),
    1875
  ),
  (
    (SELECT id FROM product_variants WHERE name = 'Sujala 12' LIMIT 1),
    (SELECT id FROM widths WHERE value_mm = 1000 LIMIT 1),
    (SELECT id FROM lengths WHERE value_m = 365 LIMIT 1),
    (SELECT id FROM types WHERE name = 'PLAIN' LIMIT 1),
    2235
  ),
  (
    (SELECT id FROM product_variants WHERE name = 'Sujala 12' LIMIT 1),
    (SELECT id FROM widths WHERE value_mm = 1000 LIMIT 1),
    (SELECT id FROM lengths WHERE value_m = 365 LIMIT 1),
    (SELECT id FROM types WHERE name = 'HOLE PUNCH' LIMIT 1),
    2290
  ),
  (
    (SELECT id FROM product_variants WHERE name = 'Sujala 12' LIMIT 1),
    (SELECT id FROM widths WHERE value_mm = 1000 LIMIT 1),
    (SELECT id FROM lengths WHERE value_m = 400 LIMIT 1),
    (SELECT id FROM types WHERE name = 'PLAIN' LIMIT 1),
    2390
  ),
  (
    (SELECT id FROM product_variants WHERE name = 'Sujala 12' LIMIT 1),
    (SELECT id FROM widths WHERE value_mm = 1000 LIMIT 1),
    (SELECT id FROM lengths WHERE value_m = 400 LIMIT 1),
    (SELECT id FROM types WHERE name = 'HOLE PUNCH' LIMIT 1),
    2445
  ),
  (
    (SELECT id FROM product_variants WHERE name = 'Sujala 12' LIMIT 1),
    (SELECT id FROM widths WHERE value_mm = 1000 LIMIT 1),
    (SELECT id FROM lengths WHERE value_m = 500 LIMIT 1),
    (SELECT id FROM types WHERE name = 'PLAIN' LIMIT 1),
    2965
  ),
  (
    (SELECT id FROM product_variants WHERE name = 'Sujala 12' LIMIT 1),
    (SELECT id FROM widths WHERE value_mm = 1000 LIMIT 1),
    (SELECT id FROM lengths WHERE value_m = 500 LIMIT 1),
    (SELECT id FROM types WHERE name = 'HOLE PUNCH' LIMIT 1),
    3040
  ),
  (
    (SELECT id FROM product_variants WHERE name = 'Sujala 12' LIMIT 1),
    (SELECT id FROM widths WHERE value_mm = 1000 LIMIT 1),
    (SELECT id FROM lengths WHERE value_m = 800 LIMIT 1),
    (SELECT id FROM types WHERE name = 'PLAIN' LIMIT 1),
    4665
  ),
  (
    (SELECT id FROM product_variants WHERE name = 'Sujala 12' LIMIT 1),
    (SELECT id FROM widths WHERE value_mm = 1000 LIMIT 1),
    (SELECT id FROM lengths WHERE value_m = 800 LIMIT 1),
    (SELECT id FROM types WHERE name = 'HOLE PUNCH' LIMIT 1),
    4765
  ),
  (
    (SELECT id FROM product_variants WHERE name = 'Sujala 12' LIMIT 1),
    (SELECT id FROM widths WHERE value_mm = 1200 LIMIT 1),
    (SELECT id FROM lengths WHERE value_m = 300 LIMIT 1),
    (SELECT id FROM types WHERE name = 'PLAIN' LIMIT 1),
    2185
  ),
  (
    (SELECT id FROM product_variants WHERE name = 'Sujala 12' LIMIT 1),
    (SELECT id FROM widths WHERE value_mm = 1200 LIMIT 1),
    (SELECT id FROM lengths WHERE value_m = 300 LIMIT 1),
    (SELECT id FROM types WHERE name = 'HOLE PUNCH' LIMIT 1),
    2240
  ),
  (
    (SELECT id FROM product_variants WHERE name = 'Sujala 12' LIMIT 1),
    (SELECT id FROM widths WHERE value_mm = 1200 LIMIT 1),
    (SELECT id FROM lengths WHERE value_m = 365 LIMIT 1),
    (SELECT id FROM types WHERE name = 'PLAIN' LIMIT 1),
    2640
  ),
  (
    (SELECT id FROM product_variants WHERE name = 'Sujala 12' LIMIT 1),
    (SELECT id FROM widths WHERE value_mm = 1200 LIMIT 1),
    (SELECT id FROM lengths WHERE value_m = 365 LIMIT 1),
    (SELECT id FROM types WHERE name = 'HOLE PUNCH' LIMIT 1),
    2695
  ),
  (
    (SELECT id FROM product_variants WHERE name = 'Sujala 12' LIMIT 1),
    (SELECT id FROM widths WHERE value_mm = 1200 LIMIT 1),
    (SELECT id FROM lengths WHERE value_m = 400 LIMIT 1),
    (SELECT id FROM types WHERE name = 'PLAIN' LIMIT 1),
    2860
  ),
  (
    (SELECT id FROM product_variants WHERE name = 'Sujala 12' LIMIT 1),
    (SELECT id FROM widths WHERE value_mm = 1200 LIMIT 1),
    (SELECT id FROM lengths WHERE value_m = 400 LIMIT 1),
    (SELECT id FROM types WHERE name = 'HOLE PUNCH' LIMIT 1),
    2915
  ),
  (
    (SELECT id FROM product_variants WHERE name = 'Sujala 12' LIMIT 1),
    (SELECT id FROM widths WHERE value_mm = 1200 LIMIT 1),
    (SELECT id FROM lengths WHERE value_m = 500 LIMIT 1),
    (SELECT id FROM types WHERE name = 'PLAIN' LIMIT 1),
    3555
  ),
  (
    (SELECT id FROM product_variants WHERE name = 'Sujala 12' LIMIT 1),
    (SELECT id FROM widths WHERE value_mm = 1200 LIMIT 1),
    (SELECT id FROM lengths WHERE value_m = 500 LIMIT 1),
    (SELECT id FROM types WHERE name = 'HOLE PUNCH' LIMIT 1),
    3630
  ),
  (
    (SELECT id FROM product_variants WHERE name = 'Sujala 12' LIMIT 1),
    (SELECT id FROM widths WHERE value_mm = 1200 LIMIT 1),
    (SELECT id FROM lengths WHERE value_m = 800 LIMIT 1),
    (SELECT id FROM types WHERE name = 'PLAIN' LIMIT 1),
    5595
  ),
  (
    (SELECT id FROM product_variants WHERE name = 'Sujala 12' LIMIT 1),
    (SELECT id FROM widths WHERE value_mm = 1200 LIMIT 1),
    (SELECT id FROM lengths WHERE value_m = 800 LIMIT 1),
    (SELECT id FROM types WHERE name = 'HOLE PUNCH' LIMIT 1),
    5695
  );
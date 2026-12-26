ServerEvents.recipes((event) => {
  global.cutting(event, "wheat", "c:tools/knife", [
    { id: "create:wheat_flour", chance: 0.5 },
    { id: "farmersdelight:straw", chance: 0.5 },
  ]);

  global.pressing(event, "bread", "nomansland:hardtack");

  global.grinding(event, "wheat", "create:wheat_flour", 1, 0.66, 1);
  global.grinding(event, "brewinandchewin:corn_kernels", "brewinandchewin:cornmeal", 1, 0.66, 1);

  global.removeIds(event, ["farmersdelight:wheat_dough_from_egg", "farmersdelight:wheat_dough_from_water"]);
  ["egg", "#wayfarer:water_crafting"].forEach((binder) => {
    event.shapeless("8x farmersdelight:wheat_dough", [
      "4x create:wheat_flour",
      `1x ${binder}`,
      "4x create:wheat_flour",
    ]);
  });

  global.swapInput(event, "supplementaries:sack_2", "wheat", "farmersdelight:canvas");

  global.swapInput(event, [
    "farmersdelight:honey_cookie",
    "farmersdelight:sweet_berry_cookie",
    "farmersdelight:apple_pie",
    "farmersdelight:pie_crust",
    "nomansland:food/pear_cobbler",
    "farmersdelight:cake_from_milk_bottle",
    "cake",
    "cookie",
    "nomansland:food/fruit_cake",
    "nomansland:food/sweet_tart",
    "nomansland:food/maple_tart",
    "brewinandchewin:pizza",
    "brewinandchewin:rich_chocolate_cake",
    "abundant_atmosphere:squashberry_bread",
    "abundant_atmosphere:integration/farmersdelight/squashberry_cookie",
    "nirvana:weed_brownie",
  ], "wheat", "farmersdelight:wheat_dough");

  global.removeIds(event, [
    "bread",
    "abundant_atmosphere:squashberry_bread",
    "packed_mud",
    "snowyspirit:gingerbread",
    "snowyspirit:gingerbread_compressed",
    "snowyspirit:gingerbread_cookie",
    "farmersdelight:wheat_dough",
    "farmersdelight.dough",
    "farmersdelight:cake_from_milk_bottle",
    "create:crafting/curiosities/cake",
    "farmersdelight:pumpkin_pie_from_pie_crust",
  ]);

  global.reshaped(event, "nomansland:pear_cobbler", ["NNN", "PSP", "DCD"], {
    N: "nomansland:walnuts",
    P: "nomansland:pear",
    S: "sugar",
    C: "farmersdelight:pie_crust",
    D: "farmersdelight:wheat_dough",
  }, "nomansland:food/pear_cobbler");

  global.reshaped(event, "pumpkin_pie", ["PSP", "PPP", "DCD"], {
    P: "farmersdelight:pumpkin_slice",
    S: "sugar",
    C: "farmersdelight:pie_crust",
    D: "farmersdelight:wheat_dough",
  });

  global.reshapeless(event, "farmersdelight:pie_crust", [
    "farmersdelight:wheat_dough",
    "#c:milk",
    "egg",
    "sugar",
  ]);
});

ServerEvents.recipes((event) => {
  event.shaped("wayfarer:pestle", ["L", "D", "D"], {
    L: "leather",
    D: "diorite",
  });
  event.shaped("wayfarer:mortar", ["M M", "MMM", "S S"], {
    M: "supplementaries:slidy_block",
    S: "stick",
  });

  global.removeIds(event, [
    "bone_meal",
    "caverns_and_chasms:bone_meal_from_bone_flute",
    "nomansland:bone_meal_from_seashells",
    "upgrade_aquatic:bone_meal_from_thrasher_tooth",
    "blaze_powder",
    "wind_charge",
  ]);

  [
    ["bone", "bone_meal", 3, 0.6, 1],
    ["caverns_and_chasms:bone_flute", "bone_meal", 3, 0.6, 1],
    ["nomansland:seashells", "bone_meal", 1, 0.3, 1],
    ["upgrade_aquatic:thrasher_tooth", "bone_meal", 5, 0.6, 1],
    ["glow_berries", "glowstone_dust", 1, 0.33, 1],
    ["blaze_rod", "blaze_powder", 2, 0.3, 1],
    ["breeze_rod", "wind_charge", 3, 0.3, 1],
    ["ender_pearl", "wayfarer:rift_sediment", 3, 0.3, 1],
    ["sugar_cane", "sugar", 2, 0.3, 1],
    ["beetroot", "sugar", 1, 0.6, 1],
    ["charcoal", "supplementaries:ash", 2, 0.6, 1],
    ["coal", "supplementaries:ash", 4, 0.6, 1],
    ["wayfarer:lifegem", "wayfarer:lifesalt", 3, 0.0, 0],
    ["cobblestone", "gravel", 1, 0.0, 0],
    ["gravel", "sand", 1, 0.0, 0],
    ["wayfarer:patina", "cyan_dye", 1, 0.0, 0],
  ].forEach((recipe) => {
    global.grinding(event, recipe[0], recipe[1], recipe[2], recipe[3], recipe[4]);
  });
});

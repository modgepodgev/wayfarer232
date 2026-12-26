ServerEvents.recipes((event) => {
  const steel = "wayfarer:steel_ingot";

  global.removeIds(event, [
    "netherite_ingot",
    "farmersdelight:netherite_knife_smithing",
    "farmersdelight:diamond_knife",
  ].concat(["helmet", "chestplate", "leggings", "boots", "sword", "shovel", "axe", "pickaxe", "hoe"].map((piece) => `netherite_${piece}_smithing`))
    .concat(["sword", "shovel", "axe", "pickaxe", "hoe"].map((tool) => `diamond_${tool}`)));

  global.compress(event, "wayfarer:steel_nugget", steel);
  global.compress(event, steel, "wayfarer:steel_block");
  global.compress(event, "wayfarer:coke_coal", "wayfarer:coke_coal_block");

  event.shaped("saddle", ["LLL", "LIL", " L "], {
    I: steel,
    L: "leather",
  });

  [
    ["diamond_sword", "sword"],
    ["diamond_shovel", "shovel"],
    ["diamond_pickaxe", "pickaxe"],
    ["diamond_axe", "axe"],
    ["farmersdelight:diamond_knife", "knife"],
  ].forEach((pair) => {
    event.shaped(pair[0], global.toolPatterns[pair[1]], {
      C: steel,
      S: "stick",
    });
  });

  event.shaped("wayward:backpack", ["LLL", "RCR", "LLL"], {
    C: steel,
    L: "leather",
    R: "farmersdelight:rope",
  });

  event.shaped("wayward:rucksack", ["LSL", "RCR", "LSL"], {
    C: "wayward:backpack",
    L: "leather",
    R: "farmersdelight:rope",
    S: steel,
  });

  global.reshaped(event, "piglinproliferation:buckler", ["SLS", "LLL", "SLS"], {
    S: steel,
    L: "leather",
  });

  global.reshaped(event, "shieldexp:diamond_shield", ["SLS", "LIL", "SLS"], {
    S: "wayfarer:steel_nugget",
    L: steel,
    I: steel,
  });
});

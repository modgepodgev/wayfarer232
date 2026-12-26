LootJS.modifiers((event) => {
  const modifier = event.addTableModifier("chest");

  [
    ["wayfarer:arcane_tome", "emerald"],

    ["iron_pickaxe", "wayfarer:bronze_pickaxe"],
    ["iron_sword", "wayfarer:bronze_nugget"],
    ["iron_axe", "wayfarer:bronze_axe"],
    ["iron_hoe", "iron_hoe"],
    ["iron_shovel", "wayfarer:bronze_shovel"],
    ["farmersdelight:iron_knife", "wayfarer:bronze_knife"],

    ["diamond_pickaxe", "iron_pickaxe"],
    ["diamond_sword", "iron_sword"],
    ["diamond_axe", "iron_axe"],
    ["diamond_hoe", "iron_hoe"],
    ["diamond_shovel", "iron_shovel"],
    ["farmersdelight:diamond_knife", "farmersdelight:iron_knife"],

    ["stone_pickaxe", "wayfarer:bronze_pickaxe"],
    ["stone_sword", "wayfarer:bronze_nugget"],
    ["stone_axe", "wayfarer:bronze_axe"],
    ["stone_hoe", "iron_hoe"],
    ["stone_shovel", "wayfarer:bronze_shovel"],

    ["wooden_pickaxe", "wayfarer:bone_pick"],
    ["wooden_sword", "wayfarer:flint_axe"],
    ["wooden_axe", "wayfarer:flint_axe"],
    ["wooden_hoe", "wayfarer:bone_pick"],
    ["stone_shovel", "wayfarer:flint_shovel"],

    ["netherite_ingot", "netherite_scrap"],
  ].forEach((pair) => modifier.replaceLoot(pair[0], pair[1], true));
});

//TODO: remove hidden items from creative menus and EMI
//TODO: TOOLTIP

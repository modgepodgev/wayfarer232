ServerEvents.tags("item", (event) => {
  event.add("wayfarer:cannot_upgrade_with", "caverns_and_chasms:zirconia");

  const pieces = ["helmet", "chestplate", "leggings", "boots"];
  const vanillaTools = ["sword", "axe", "shovel", "pickaxe"];

  event.add("wayfarer:upgradeable", [
    "wayfarer:bronze_nugget",
    "wayfarer:bronze_axe",
    "wayfarer:bronze_shovel",
    "wayfarer:bronze_pickaxe",
    "wayfarer:bronze_knife",

    "turtle_shell",
    "wayfarer:mining_helmet",
    "goated:barbaric_helmet",

    "iron_hoe",
    "wayfarer:hammer",
    "wayfarer:sledgehammer",
    "farmersdelight:skillet",

    "mace",
    "trident",
    "wayfarer:stormtuning_fork",
    "wayfarer:dampening_fork",
    "nomansland:tortoise_shell",

    "wayfarer:wilted_greatsword",
    "wayfarer:sacrificial_kris",

    "wayfarer:gauntlet",
    "wayfarer:warp_gauntlet",

    "wayfarer:mercurial_hand",
    "wayfarer:mercurial_pickaxe",
    "wayfarer:mercurial_axe",
    "wayfarer:mercurial_shovel",
    "wayfarer:mercurial_sword",
    "wayfarer:mercurial_knife",
    "wayfarer:mercurial_hammer",

    "newworld:ancient_mattock",
    "wayfarer:bronze_mattock",

    "wayfarer:silver_sword",
    "wayfarer:silver_axe",
    "wayfarer:silver_knife",
    "wayfarer:silver_mallet",
    "wayfarer:silver_pickaxe",
    "wayfarer:silver_shovel",

    "wayfarer:enchanted_sword",
    "wayfarer:enchanted_axe",
    "wayfarer:enchanted_pickaxe",
    "wayfarer:enchanted_shovel",
    "wayfarer:enchanted_knife"

  ]
    .concat(pieces.map((piece) => `wayfarer:briar_${piece}`))
    .concat(pieces.map((piece) => `leather_${piece}`))
    .concat(pieces.map((piece) => `chainmail_${piece}`)));

  ["iron", "golden", "diamond"].forEach((material) => {
    event.add("wayfarer:upgradeable", vanillaTools.map((tool) => `${material}_${tool}`)
      .concat([`farmersdelight:${material}_knife`])
      .concat(pieces.map((piece) => `${material}_${piece}`)));
  });

  event.add("wayfarer:upgrade/attack", [
    "#swords",
    "#axes",
    "#c:tools/hammers",
    "#pickaxes",
    "trident",
    "wayfarer:stormtuning_fork",
    "wayfarer:gauntlet",
    "wayfarer:warp_gauntlet",
    "#farmersdelight:tools/knives",
  ]);
  event.add("wayfarer:upgrade/mining", [
    "#pickaxes",
    "#axes",
    "#shovels",
    "#hoes",
    "#c:tools/hammers",
    "#farmersdelight:tools/knives",
  ]);
});

ServerEvents.recipes((event) => {
  event.shaped("wayfarer:anvil", ["BBB", " I ", "PIP"], {
    B: "iron_block",
    I: "iron_ingot",
    P: "create:iron_sheet",
  });
});

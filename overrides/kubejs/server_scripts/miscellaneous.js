ServerEvents.recipes((event) => {
  event.remove({ id: "newworld:ancient_mattock_crafting" });
  event.remove({ id: "minecraft:beacon" });

  event.shaped("wayfarer:mattock_mould", ["BBB", "BMB", "BBB"], {
    M: "newworld:ancient_mattock",
    B: "brick",
  });

  event.shaped("wayfarer:bronze_mattock", [" B ", "BMB", " B "], {
    M: "wayfarer:mattock_mould",
    B: "wayfarer:bronze_ingot",
  });

  global.compress(event, "quartz", "wayfarer:quartz_storage_block");

  const sediment = "wayfarer:rift_sediment";

  global.compress(event, sediment, "wayfarer:rift_sediment_block");

  global.swapInput(event, "amendments:dragon_charge", "obsidian", sediment);

  event.shaped("crying_obsidian", [" E ", "EME", " E "], {
    E: sediment,
    M: "obsidian",
  });

  ["helmet", "chestplate", "leggings", "boots"].forEach((piece) => {
    event.shaped(`chainmail_${piece}`, global.plainArmorPatterns[piece], {
      C: "chain",
    });
  });

  const tin = "wayfarer:tin_ingot";

  global.compress(event, "wayfarer:tin_nugget", tin);
  global.compress(event, tin, "wayfarer:tin_block");
  global.compress(event, "wayfarer:raw_tin", "wayfarer:raw_tin_block");

  global.swapInput(event, "supplementaries:bubble_blower", "iron_ingot", tin);
  global.swapInput(event, "supplementaries:bubble_blower", "iron_nugget", "wayfarer:tin_nugget");
  global.swapInput(event, "supplementaries:lunch_basket", "bamboo", tin);
  global.swapInput(event, "supplementaries:lunch_basket", "#wool_carpets", "wayfarer:spoon");
});

ServerEvents.tags("item", (event) => {
  event.add("wayfarer:scrap_for_iron", ["sword", "shovel", "axe", "pickaxe", "knife"].map((tool) => `wayfarer:ruined_${tool}`));
});

ServerEvents.tags("block", (event) => {
  event.add("flower_pots", [
    "abundant_atmosphere:potted_catsbane",
    "abundant_atmosphere:potted_poreshroom",
    "nirvana:potted_wild_hemp",
    "tolerable_creepers:potted_creeper_spores",
  ]);
});

ServerEvents.tags("entity_type", (event) => {
  event.add("wayfarer:anomalous", ["caverns_and_chasms:mime", "wayfarer:dreg"]);
  event.add("wayfarer:resurrects_as_dreg", ["zombie", "husk", "drowned", "zombie_villager", "skeleton", "stray", "bogged"]);
  event.add("nomansland:ward_repelled_blacklist", ["#wayfarer:anomalous", "#wayfarer:apparition", "wayfarer:pale_eye"]);
  event.add("wayfarer:wither_boss_ally", ["wither_skeleton"]);
  event.add("wayfarer:rift_fire_immune", ["endermite"]);
  event.add("wayfarer:magical_projectiles", ["shulker_bullet", "wither_skull", "wayfarer:wither_skull", "dragon_fireball", "fireball", "small_fireball"]);
});

ServerEvents.tags("mob_effect", (event) => {
  event.add("wayfarer:arcane_afflictions", "wither");
  event.remove("brewinandchewin:old_wine_effects", "night_vision");
});

LootJS.modifiers((event) => {
  [
    [["nomansland:deer", "llama", "trader_llama", "sheep", "goat", "mooshroom", "pig", "wolf", "panda"], 0.8],
    [["cow", "camel", "polar_bear", "horse", "mule", "donkey", "hoglin"], 1],
    [["fox", "rabbit", "chicken"], 0.2],
  ].forEach((group) => {
    const modifier = event.addEntityModifier(group[0]);
    if (group[1] < 1) modifier.randomChance(group[1]);
    modifier.matchMainHand("#farmersdelight:tools/knives").addLoot("bone");
  });

  event.addTableModifier(/.*/).removeLoot("portablehole:portable_hole");
});

//ServerEvents.recipes((event) => {
//  event.smelting(['#wayfarer:scrap_for_iron'], 'minecraft:iron_nugget')
//})

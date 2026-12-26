LootJS.modifiers((event) => {
  [
    ["blaze", "blaze_rod", [0, 1]],
    ["chicken", "feather", [1, 2]],
    [["skeleton", "pillager"], "arrow", [0, 3]],
    ["pillager", "emerald", [0, 1]],
    ["pig", "porkchop", [1, 1]],
    [["squid", "glow_squid"], "ink_sac", [1, 2]],
    ["silverfish", "wayfarer:silverfish_eggs", [0, 1]],
    ["skeleton", "bone", [1, 1]],
  ].forEach((drop) => {
    event
      .addEntityModifier(drop[0])
      .addLoot(drop[1])
      .setCount(drop[2]);
  });

  [
    ["zombie", "iron_ingot"],
    ["drowned", "copper_ingot"],
    ["silverfish", "caverns_and_chasms:silver_nugget"],
  ].forEach((drop) => {
    event.addEntityModifier(drop[0]).removeLoot(drop[1]);
  });

  event
    .addEntityModifier("wither_skeleton")
    .matchEntityCustom((entity) => String(entity.getMainHandItem().getId()) === "wayfarer:wilted_greatsword")
    .addLoot("wayfarer:wilted_greatsword")
    .randomChance(0.0015);

  event
    .addEntityModifier("wither_skeleton")
    .addLoot("wayfarer:mercury_droplet")
    .randomChance(0.05);

  event
    .addBlockModifier("snowyspirit:ginger")
    .addLoot(LootEntry.of("wayfarer:weird_ginger", [1]))
    .randomChance(0.05);
});

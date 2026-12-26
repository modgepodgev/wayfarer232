LootJS.modifiers((event) => {
  [
    ["endermite", [1, 3]],
    ["enderman", [1, 3]],
    ["shulker", [1, 2]],
  ].forEach((drop) => {
    event
      .addEntityModifier(drop[0])
      .addLoot("wayfarer:rift_sediment")
      .setCount(drop[1]);
  });

  event
    .addEntityModifier("shulker")
    .addLoot("aeronautics:end_stone_powder")
    .setCount([1, 6]);

  event
    .addTableModifier("entities/endermite")
    .randomChance(0.6)
    .addLoot("wayfarer:rift_sediment");

  event
    .addTableModifier("chests/ruined_portal")
    .randomChance(0.5)
    .addLoot("3x wayfarer:rift_sediment");
});

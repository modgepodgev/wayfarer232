ServerEvents.tags("entity_type", (event) => {
  event.add("wayfarer:subject_of_evil", [
    "#illager",
    "#illager_friends",
    "#raiders",
    "vex",
    "wither_skeleton",
    "phantom",
  ]);
});

LootJS.modifiers((event) => {
  event
    .addEntityModifier("#wayfarer:subject_of_evil")
    .addLoot("wayfarer:chthonic_calculus")
    .randomChance(0.05);

  [
    ["blocks/spawner", [2, 4]],
    ["blocks/trial_spawner", [2, 4]],
    ["nomansland:blocks/monster_anchor", [1, 3]],
  ].forEach((drop) => {
    event
      .addTableModifier(drop[0])
      .addLoot("wayfarer:chthonic_calculus")
      .setCount(drop[1]);
  });
});

ServerEvents.recipes((event) => {
  const stone = (stone, wall) => {
    event.stonecutting(stone, `${stone}_stairs`);
    event.shapeless(stone, [`2x ${stone}_slab`]);
    if (wall) event.stonecutting(stone, `${stone}_wall`);
  };

  stone("sandstone", true);
  stone("smooth_sandstone", false);
  stone("red_sandstone", true);
  stone("smooth_red_sandstone", false);
  stone("nomansland:polished_stone", false);
  stone("polished_blackstone", true);
  stone("polished_tuff", true);

  [
    "stone_brick",
    "polished_blackstone_brick",
    "mud_brick",
    "mossy_stone_brick",
    "nomansland:cobblestone_brick",
    "nomansland:mossy_cobblestone_brick",
    "tuff_brick",
    "brick",
  ].forEach((brick) => {
    event.stonecutting(`${brick}s`, `${brick}_stairs`);
    event.shapeless(`${brick}s`, [`2x ${brick}_slab`]);
    event.stonecutting(`${brick}s`, `${brick}_wall`);
  });

  ["andesite", "diorite", "granite"].forEach((stone) => {
    event.stonecutting(`blockbox:${stone}_bricks`, stone);
    event.stonecutting(`2x blockbox:${stone}_brick_slab`, stone);
    event.stonecutting(`blockbox:${stone}_brick_stairs`, stone);
    event.stonecutting(`blockbox:${stone}_brick_wall`, stone);
  });

  event.stonecutting("wayfarer:stone_pillar", "stone");
  event.stonecutting("wayfarer:stone_pillar", "nomansland:polished_stone");
  event.shaped("2x wayfarer:stone_pillar", ["S", "S"], {
    S: "nomansland:polished_stone",
  });
});

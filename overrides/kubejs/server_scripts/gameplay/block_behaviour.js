ServerEvents.tags("block", (event) => {
  event.removeAll("fall_damage_resetting");
  event.removeAll("enderman_holdable");
  event.remove("beds", "@tuttasbeds", /^farmersdelight:(canvas|straw)_(mattress|bed)/);

  event.add("supplementaries:map_tint_grass_color", [
    "nomansland:grass_sprouts",
    "nomansland:oat_grass",
    "#small_flowers",
    "#c:mushrooms",
  ]);

  event.add("wayfarer:needs_stable_footing", [
    "farmersdelight:safety_net",
    "#climbable",
    "cobweb",
    "powder_snow",
    "sweet_berry_bush",
    "slime_block",
    "honey_block",
    "hay_block",
    "farmersdelight:rice_bale",
    "farmersdelight:straw_bale",
    "supplementaries:flax_block",
    "supplementaries:feather_block",
    "#supplementaries:awnings",
    "#create:windmill_sails",
    "#simulated:symmetric_sails",
    "#aeronautics:envelope",
    "#create:seats",
    "blocksabound:bumper",
    "blocksabound:wheel",
    "supplementaries:bamboo_spikes",
    "#blockbox:spiked_palisades",
    "upgrade_aquatic:pickerelweed",
    "upgrade_aquatic:tall_pickerelweed",
    "upgrade_aquatic:mulberry_jam_block",
  ]);

  global.dyes.forEach(dye => {
    event.add("wayfarer:needs_stable_footing", [
        `${dye}_bed`,
        `wayfarer:${dye}_cushion`
    ])
  })

  event.add("wayfarer:stilled_by_old_sun", [
    "brewinandchewin:corn_crop",
    "brewinandchewin:red_grape_bush",
    "brewinandchewin:white_grape_bush",
    "brewinandchewin:red_grape_stem",
    "brewinandchewin:white_grape_stem",
    "brewinandchewin:red_rope_grape",
    "brewinandchewin:white_rope_grape",
    "brewinandchewin:trellis_grape",
    "supplementaries:flax",
    "nomansland:apple_fruit_leaves",
    "nomansland:pear_fruit_leaves",
  ]);

  event.add("nether_carver_replaceables", "caverns_and_chasms:cylindrite");
  event.add("dirt", "farmland");
  event.add("upgradeaquatic:pike_spawnable_in", ["nomansland:reeds", "nomansland:cattail"]);

  event.add("c:storage_blocks", [
    "caverns_and_chasms:amethyst_block",
    "upgrade_aquatic:boiled_pickerelweed_block",
    "caverns_and_chasms:echo_block",
    "caverns_and_chasms:gunpowder_block",
    "caverns_and_chasms:rotten_flesh_block",
  ]);

  event.add("supplementaries:bomb_breakable", "nirvana:thc");
  event.add("supplementaries:cannon_tnts", "nirvana:thc");
});

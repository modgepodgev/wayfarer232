ServerEvents.recipes((event) => {
  const coralstones = [
    "",
    "tube_",
    "brain_",
    "bubble_",
    "fire_",
    "horn_",
    "acan_",
    "finger_",
    "star_",
    "moss_",
    "petal_",
    "branch_",
    "rock_",
    "pillow_",
    "silk_",
    "chrome_",
    "prismarine_",
    "dead_",
    "elder_prismarine_",
  ].map((kind) => [`upgrade_aquatic:chiseled_${kind}coralstone`, `upgrade_aquatic:${kind}coralstone`]);

  [
    ["caverns_and_chasms:chiseled_polished_granite", "polished_granite"],
    ["caverns_and_chasms:chiseled_polished_diorite", "polished_diorite"],
    ["caverns_and_chasms:chiseled_polished_andesite", "polished_andesite"],
    ["caverns_and_chasms:chiseled_calcite_bricks", "caverns_and_chasms:calcite_bricks"],
    ["caverns_and_chasms:chiseled_tuff_bricks", "caverns_and_chasms:tuff_bricks"],
    ["chiseled_tuff", "polished_tuff"],
    ["caverns_and_chasms:chiseled_dripstone_bricks", "caverns_and_chasms:dripstone_bricks"],
    ["caverns_and_chasms:chiseled_cylindrite_bricks", "caverns_and_chasms:cylindrite_bricks"],
    ["caverns_and_chasms:chiseled_cassiterite_bricks", "caverns_and_chasms:cassiterite_bricks"],
    ["caverns_and_chasms:chiseled_rhyolite_bricks", "caverns_and_chasms:rhyolite_bricks"],
    ["caverns_and_chasms:chiseled_magmatic_rhyolite_bricks", "caverns_and_chasms:magmatic_rhyolite_bricks"],
    ["chiseled_deepslate", "deepslate_bricks"],
    ["abundant_atmosphere:chiseled_mud_bricks", "mud_bricks"],
    ["upgrade_aquatic:chiseled_tooth_bricks", "upgrade_aquatic:tooth_bricks"],
  ].concat(coralstones).concat([
    ["caverns_and_chasms:chiseled_basalt_bricks", "caverns_and_chasms:basalt_bricks"],
    ["blocksabound:chiseled_tawny_plate", "blocksabound:cut_tawny_plate"],
    ["blocksabound:chiseled_pyrite_plate", "blocksabound:cut_pyrite_plate"],
    ["blocksabound:chiseled_reinforced_iron", "blocksabound:reinforced_iron"],
    ["clayworks:chiseled_terracotta_bricks", "clayworks:terracotta_bricks"],
    ["bamboo_mosaic", "bamboo_planks"],
  ]).forEach((pair) => {
    event.remove({ id: pair[0] });
    global.chiseled(event, pair[0], pair[1]);
  });

  event.remove({ id: "abundant_atmosphere:wood/red_bamboo/red_bamboo_mosaic" });
  global.chiseled(event, "abundant_atmosphere:red_bamboo_mosaic", "abundant_atmosphere:red_bamboo_planks");

  global.chiseled(event, "caverns_and_chasms:chiseled_calcite", "abundant_atmosphere:polished_calcite");
});

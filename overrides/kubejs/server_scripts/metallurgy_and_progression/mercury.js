ServerEvents.recipes((event) => {
  event.smelting("wayfarer:mercury_droplet", "caverns_and_chasms:zirconia");
  event.smelting("wayfarer:mercury_droplet", "wayfarer:cinnabar");

  global.compress(event, "wayfarer:mercury_droplet", "wayfarer:mercury_ingot");
  global.compress(event, "wayfarer:mercury_ingot", "wayfarer:mercury_block");
  global.compress(event, "wayfarer:cinnabar", "wayfarer:cinnabar_block");

  event.shaped("simulated:gyroscopic_mechanism", [" I ", "IMI", " I "], {
    M: "wayfarer:mercury_ingot",
    I: "iron_ingot",
  });
});

LootJS.modifiers((event) => {
  ["redstone_ore", "deepslate_redstone_ore"].forEach((ore) => {
    event.addBlockModifier(ore).randomChance(0.15).replaceLoot("redstone", LootEntry.of("wayfarer:cinnabar", [1]));
  });
});

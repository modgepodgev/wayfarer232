ServerEvents.recipes((event) => {
  global.compress(event, "wayfarer:titanium_shard", "caverns_and_chasms:raw_tin");
  global.compress(event, "wayfarer:titanium_nugget", "wayfarer:titanium_ingot");
});

LootJS.modifiers((event) => {
  [
    ["caverns_and_chasms:tin_ore", [1, 3]],
    ["caverns_and_chasms:deepslate_tin_ore", [1, 3]],
    ["caverns_and_chasms:cylindrite_tin_ore", [2, 8]],
  ].forEach((ore) => {
    event.addBlockModifier(ore[0]).replaceLoot("caverns_and_chasms:raw_tin", LootEntry.of("wayfarer:titanium_shard", ore[1]));
  });
});

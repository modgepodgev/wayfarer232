LootJS.lootTables((event) => {
  event
    .getLootTable("nova_structures:chests/pillager_outpost_treasure")
    .firstPool()
    .addEntry(LootEntry.of("wayfarer:allay_calling_bell").withWeight(8));

  event
    .getLootTable("nova_structures:chests/illager_camp")
    .firstPool()
    .addEntry(LootEntry.of("wayfarer:allay_calling_bell").withWeight(2));
});

LootJS.modifiers((event) => {
  event
    .addEntityModifier("evoker")
    .addLoot("wayfarer:vex_calling_bell")
    .randomChance(0.2);
});

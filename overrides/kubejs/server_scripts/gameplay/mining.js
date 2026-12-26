ServerEvents.tags("block", (event) => {
  event.remove("needs_diamond_tool", ["obsidian", "crying_obsidian"]);
  event.add("needs_iron_tool", ["obsidian", "crying_obsidian"]);

  event.remove("mineable/axe", [
    "create:brass_casing",
    "create:brass_encased_shaft",
    "create:brass_encased_cogwheel",
    "create:brass_encased_large_cogwheel",
  ]);

  event.remove("mineable/pickaxe", "create:andesite_casing");
  event.add("mineable/pickaxe", /caverns_and_chasms:tuff_tile.*/);
});

ServerEvents.tags("item", (event) => {
  event.remove("beds", "@tuttasbeds", /^farmersdelight:(canvas|straw)_(mattress|bed)/);

  event.add("wayfarer:will_despawn", [
    "egg",
    "feather",
    "ink_sac",
    "glowstone_dust",
    "rotten_flesh",
    "bone",
    "gunpowder",
    "arrow",
    "sweet_berries",
    "cobblestone",
    "gravel",
    "flint",
    "stick",
  ]);

  event.add("wayfarer:fire_immune", [
    "blaze_rod",
    "blaze_powder",
    "fire_charge",
    "nether_star",
    "ghast_tear",
    "magma_cream",
    "wayfarer:chthonic_calculus",
    "wayfarer:sinister_horn",
    "wayfarer:sacrificial_kris",
    "wayfarer:ring_of_torment",
    "wayfarer:malevolent_ring",
  ]);

  event.add("wayfarer:water_crafting", ["potion", "water_bucket"]);

  event.add("wayfarer:durability_crafting", [
    "newworld:ancient_mattock",
    "create:super_glue",
    "simulated:honey_glue",
    "#c:tools/hammers",
  ]);

  event.add("c:tools/hammers", "mace");

  event.remove("simulated:handle_variants", "simulated:copper_handle");

  event.removeAll("wayfarer:rope_couplings");
  event.add("wayfarer:rope_couplings", "farmersdelight:rope");

  event.add("wayfarer:utility", [
    "totem_of_undying",
    "bundle",
    "caverns_and_chasms:packing_container",
    "compass",
    "recovery_compass",
    "clock",
    "create:schematic",
    "wayward:depth_meter",
    "wayfarer:sanity_meter",
    "supplementaries:quiver",
    "supplementaries:flute",
    "supplementaries:bubble_blower",
    "spyglass",
    "writable_book",
    "written_book",
    "minecart",
    "chest_minecart",
    "furnace_minecart",
    "hopper_minecart",
    "tnt_minecart",
    "nomansland:bandage",
    "nomansland:antidote_bandage",
    "nomansland:medicinal_bandage",
    "nomansland:warding_bandage",
    "goat_horn",
    "map_atlases:atlas",
    "horseman:copper_horn",
    "create:clipboard",
    "caverns_and_chasms:bone_flute",
    "#wayfarer:lunchboxes",
    "#c:tools/fishing_rod",
  ]);

  event.add("wayward:backpack_attachments", "#wayfarer:lunchboxes");
});

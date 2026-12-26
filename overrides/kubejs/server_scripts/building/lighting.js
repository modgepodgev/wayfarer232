ServerEvents.recipes((event) => {
  const nugget = "#wayfarer:generic_metal_nugget";
  const ingot = "#wayfarer:generic_metal_ingot";

  const lit = (output, fuel, base) => {
    event.shaped(output, ["S", "A"], { S: fuel, A: base });
  };
  const lantern = (output, torch) => {
    event.shaped(output, [" N ", "NTN", " N "], { T: torch, N: nugget });
  };
  const sconce = (output, torch) => {
    event.shaped(output, ["T", "N"], { T: torch, N: nugget });
  };
  const brazier = (output, fuel) => {
    event.shaped(output, ["C C", "IRI", " I "], { C: "chain", I: ingot, R: fuel });
  };
  const stoneBrazier = (output, fuel) => {
    event.shaped(output, ["IRI", "CCC"], { C: "#stone_tool_materials", I: ingot, R: fuel });
  };
  const bulb = (output, torch) => {
    event.shaped(output, [" G ", "NTN"], { G: "glass", N: nugget, T: torch });
  };

  event.remove({ id: "lantern" });
  lantern("lantern", "torch");
  event.remove({ id: "nomansland:building/sconce_torch" });
  sconce("nomansland:sconce_torch", "torch");

  event.remove({ id: "soul_torch" });
  lit("soul_torch", "wayfarer:bone_ash", "torch");
  event.remove({ id: "soul_campfire" });
  lit("soul_campfire", "wayfarer:bone_ash", "campfire");
  event.remove({ id: "soul_lantern" });
  lantern("soul_lantern", "soul_torch");
  event.remove({ id: "nomansland:building/sconce_soul_torch" });
  sconce("nomansland:sconce_soul_torch", "soul_torch");

  global.removeIds(event, ["caverns_and_chasms:cupric_torch", "caverns_and_chasms:cupric_campfire", "caverns_and_chasms:cupric_lantern"]);
  lit("caverns_and_chasms:cupric_torch", "wayfarer:patina", "torch");
  lit("caverns_and_chasms:cupric_campfire", "wayfarer:patina", "campfire");
  lantern("caverns_and_chasms:cupric_lantern", "caverns_and_chasms:cupric_torch");
  sconce("wayfarer:sconce_cupric_torch", "caverns_and_chasms:cupric_torch");
  brazier("wayfarer:cupric_brazier", "wayfarer:patina");
  stoneBrazier("wayfarer:cupric_stone_brazier", "wayfarer:patina");

  lit("wayfarer:rift_campfire", "wayfarer:rift_sediment", "campfire");
  lit("wayfarer:rift_torch", "wayfarer:rift_sediment", "torch");
  lantern("wayfarer:rift_lantern", "wayfarer:rift_torch");
  sconce("wayfarer:sconce_rift_torch", "wayfarer:rift_torch");
  brazier("wayfarer:rift_brazier", "wayfarer:rift_sediment");
  stoneBrazier("wayfarer:rift_stone_brazier", "wayfarer:rift_sediment");

  lit("wayfarer:flux_campfire", "lapis_lazuli", "campfire");
  lit("wayfarer:flux_torch", "lapis_lazuli", "torch");
  lantern("wayfarer:flux_lantern", "wayfarer:flux_torch");
  sconce("wayfarer:sconce_flux_torch", "wayfarer:flux_torch");
  brazier("wayfarer:flux_brazier", "lapis_lazuli");
  stoneBrazier("wayfarer:flux_stone_brazier", "lapis_lazuli");

  global.swapInput(event, ["blocksabound:light_bulb", "blocksabound:soul_light_bulb", "blocksabound:redstone_light_bulb"], "iron_nugget", nugget);
  bulb("wayfarer:rift_light_bulb", "wayfarer:rift_torch");
  bulb("wayfarer:flux_light_bulb", "wayfarer:flux_torch");
  bulb("blocksabound:copper_light_bulb", "caverns_and_chasms:cupric_torch");

  global.swapInput(event, "blocksabound:aberrant_fluorescent_tube", "emerald", "wayfarer:patina");
  global.swapInput(event, "blocksabound:hot_fluorescent_tube", "amethyst_shard", "wayfarer:rift_sediment");
  global.swapInput(event, "blocksabound:warm_fluorescent_tube", "lapis_lazuli", "wayfarer:bone_ash");
  global.swapInput(event, "blocksabound:cool_fluorescent_tube", "glowstone", "glowstone_dust");
  global.swapInput(event, ["", "aberrant_", "hot_", "warm_", "cool_", "cold_"].map((kind) => `blocksabound:${kind}fluorescent_tube`), "iron_nugget", nugget);

  global.swapInput(event, [
    "abundant_atmosphere:stone_brazier",
    "abundant_atmosphere:soul_stone_brazier",
    "blockbox:brazier",
    "blockbox:soul_brazier",
  ], "iron_ingot", ingot);
  global.swapInput(event, "blockbox:brazier", "netherrack", "#coals");

  global.swapInput(event, ["supplementaries:candle_holders/candle_holder"].concat(global.dyes.map((dye) => `supplementaries:candle_holders/candle_holder_${dye}`)), "iron_ingot", nugget);

  global.reshaped(event, "piglinproliferation:stone_fire_ring", [" C ", "WWW", "SSS"], {
    S: "#stone_tool_materials",
    W: "nether_wart",
    C: "#coals",
  });

  global.reshaped(event, "supplementaries:lumisene_bucket", [" R ", "RBR", " R "], {
    R: "nomansland:resin_oil_bottle",
    B: "bucket",
  });
});

ServerEvents.tags("item", (event) => {
  event.add("amendments:sets_on_fire", [
    "nomansland:sconce_torch",
    "nomansland:sconce_soul_torch",
    "nomansland:chthonic_torch",
    "nomansland:sconce_chthonic_torch",
  ]);

  event.add("nomansland:firestarters", [
    "nomansland:chthonic_torch",
    "nomansland:sconce_chthonic_torch",
    "caverns_and_chasms:cupric_torch",
    "nomansland:chthonic_campfire",
  ]);

  event.add("connectiblechains:hangable_items", ["caverns_and_chasms:cupric_lantern", "nomansland:chthonic_lantern"]);
});

ServerEvents.tags("block", (event) => {
  event.add("fire", "nomansland:chthonic_fire");
  event.add("candles", "#caverns_and_chasms:sparklers");

  event.add("wall_post_override", [
    "nomansland:chthonic_torch",
    "nomansland:sconce_chthonic_torch",
    "nomansland:extinguished_chthonic_torch",
    "nomansland:extinguished_sconce_chthonic_torch",
  ]);
});

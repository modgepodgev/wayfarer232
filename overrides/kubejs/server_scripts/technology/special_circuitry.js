ServerEvents.recipes((event) => {
  [
    ["wayfarer:amethyst_crystal", "amethyst_shard"],
    ["wayfarer:quartz_crystal", "quartz"],
  ].forEach((pair) => {
    event.shaped(pair[0], ["GGG", "GAG", "GGG"], {
      A: "nomansland:aqua_regia",
      G: pair[1],
    });
  });

  // event.shaped("wayfarer:rare_earth_detector", [
  //   "SOS",
  //   "RCR",
  //   "MMM"
  // ], {
  //   S: "wayfarer:steel_ingot",
  //   M: "wayfarer:magnetite",
  //   R: "minecraft:redstone_lamp",
  //   O: "minecraft:observer",
  //   C: "wayfarer:radio_circuit",
  // });

  [
    ["wayfarer:audio_circuit", "gold_ingot", "wayfarer:amethyst_crystal"],
    ["wayfarer:video_circuit", "wayfarer:silver_ingot", "wayfarer:quartz_crystal"],
    ["wayfarer:radio_circuit", "wayfarer:tin_ingot", "caverns_and_chasms:zirconia"],
  ].forEach((set) => {
    event.shaped(set[0], ["RAR", "SCS"], {
      R: "redstone",
      S: set[1],
      C: "wayfarer:redstone_circuit",
      A: set[2],
    });
  });

  global.reshaped(event, "etched:radio", ["IAI", "BCL", "NDN"], {
    A: "wayfarer:audio_circuit",
    C: "wayfarer:radio_circuit",
    N: "note_block",
    D: "diamond",
    B: "stone_button",
    L: "lever",
    I: "iron_ingot",
  });

  global.reshaped(event, "vista:television", ["PVP", "IGI", "PCP"], {
    V: "wayfarer:video_circuit",
    C: "wayfarer:radio_circuit",
    P: "#planks",
    I: "iron_ingot",
    G: "tinted_glass",
  });

  global.reshaped(event, "6x note_block", ["DQD", "QXQ", "DQD"], {
    D: "#planks",
    X: "wayfarer:audio_circuit",
    Q: "wayfarer:rubber",
  });

  global.reshaped(event, "jukebox", [" D ", "NXN"], {
    X: "wayfarer:audio_circuit",
    N: "note_block",
    D: "diamond",
  });
});

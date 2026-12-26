ServerEvents.recipes((event) => {
  const circuit = "wayfarer:redstone_circuit";

  event.shaped(`2x ${circuit}`, ["DD", "IT"], {
    I: "copper_ingot",
    T: "redstone_torch",
    D: "redstone",
  });

  event.shaped("wayfarer:redstone_gauge", [" I ", "IPI", " I "], {
    I: "copper_ingot",
    P: "paper",
  });

  global.swapInput(event, ["dispenser", "create:crafting/kinetics/clutch", "create:crafting/kinetics/gearshift", "dropper"], "redstone", circuit);
  global.swapInput(event, "create:crafting/kinetics/analog_lever", "create:andesite_casing", circuit);
  global.swapInput(event, "simulated:directional_gearshift", "redstone_torch", circuit);

  global.reshaped(event, "observer", ["CCC", "DXQ", "CCC"], {
    C: "cobblestone",
    D: "redstone",
    X: circuit,
    Q: "quartz",
  });

  global.reshaped(event, "piston", ["PPP", "IEI", "CRC"], {
    C: "cobblestone",
    I: "iron_ingot",
    R: circuit,
    E: "create:piston_extension_pole",
    P: "#planks",
  });

global.reshaped(event, "caverns_and_chasms:refractor", [" T ", "TDT", "SSS"], {
    S: "stone",
    T: "redstone_torch",
    D: "wayfarer:rift_sediment",
  });

global.reshaped(event, "caverns_and_chasms:resistor", [" T ", "RBR", "SSS"], {
    S: "stone",
    T: "redstone_torch",
    B: "brick",
    R: "redstone",
  });

  global.reshaped(event, "supplementaries:relayer", ["CCC", "DXT", "CCC"], {
    C: "cobblestone",
    D: "redstone",
    X: circuit,
    T: "wayfarer:tin_ingot",
  });

  global.reshaped(event, "daylight_detector", ["GGG", "QXQ", "PDP"], {
    P: "#planks",
    D: "redstone",
    X: circuit,
    G: "#c:glass_blocks",
    Q: "quartz",
  });

  global.reshaped(event, "redstone_lamp", [" G ", "GDG", " C "], {
    D: "glowstone_dust",
    C: circuit,
    G: "#c:glass_blocks",
  });
  global.reshaped(event, "supplementaries:redstone_illuminator", [" G ", "GDG", " C "], {
    D: "glowstone_dust",
    C: circuit,
    G: "prismarine_crystals",
  });

  global.reshaped(event, "crafter", ["IRI", "CXC", "DDD"], {
    D: "redstone",
    X: circuit,
    C: "copper_ingot",
    I: "iron_ingot",
    R: "crafting_table",
  });

  global.reshaped(event, "4x create:piston_extension_pole", ["P", "I", "P"], {
    P: "#planks",
    I: "iron_ingot",
  }, "create:crafting/kinetics/piston_extension_pole");

  global.reshaped(event, "supplementaries:turn_table", ["PPP", "CIC", "CXC"], {
    X: circuit,
    C: "cobblestone",
    I: "create:cogwheel",
    P: "#planks",
  });
  global.swapInput(event, "create:crafting/kinetics/water_wheel", "create:shaft", "supplementaries:turn_table");

  global.reshaped(event, "supplementaries:spring_launcher", ["PPP", "IEI", "CRC"], {
    C: "cobblestone",
    R: circuit,
    I: "simulated:spring",
    E: "create:piston_extension_pole",
    P: "#planks",
  });

  global.reshaped(event, "supplementaries:speaker_block", [" D ", "NXN"], {
    X: circuit,
    N: "note_block",
    D: "wayfarer:scribing_tools",
  });

  
  global.reshaped(event, "simulated:laser_pointer", ["NLN", "IPI", "BCB"], {
    L: "wayfarer:lens",
    C: circuit,
    P: "wayfarer:quartz_crystal",
    N: "iron_nugget",
    I: "iron_ingot",
    B: "wayfarer:bronze_ingot",
  });
  global.reshaped(event, "simulated:laser_sensor", ["BLB", "RRR", "ICI"], {
    L: "wayfarer:lens",
    R: "redstone",
    C: circuit,
    I: "iron_ingot",
    B: "wayfarer:bronze_ingot",
  });
  
  global.reshaped(event, "caverns_and_chasms:winch", ["L", "R", "S"], {
    L: "supplementaries:crank",
    R: circuit,
    S: "simulated:spring",
  });

  global.reshaped(event, "supplementaries:crank", ["L", "R", "S"], {
    L: "lever",
    R: circuit,
    S: "smooth_stone",
  });

event.shaped("caverns_and_chasms:dimmer", ["NCN", "NGN", " N "], {
    N: "#wayfarer:generic_metal_nugget",
    C: circuit,
    G: "glowstone_dust",
  });
  event.remove({ id: "supplementaries:sconce_lever" });
  [
    ["supplementaries:sconce_lever", "nomansland:sconce_torch"],
    ["wayfarer:sconce_soul_torch_lever", "nomansland:sconce_soul_torch"],
    ["wayfarer:sconce_cupric_torch_lever", "wayfarer:sconce_cupric_torch"],
    ["wayfarer:sconce_rift_torch_lever", "wayfarer:sconce_rift_torch"],
    ["wayfarer:sconce_flux_torch_lever", "wayfarer:sconce_flux_torch"],
  ].forEach((pair) => {
    event.shaped(pair[0], ["S", "L"], {
      S: pair[1],
      L: "lever",
    });
  });

  event.remove({ id: "create:crafting/kinetics/encased_chain_drive" });
  // event.remove([{ id: "create:crafting/kinetics/encased_chain_drive_from_zinc" }]);
  //
  // event.shapeless("create:encased_chain_drive", [
  //   "create:andesite_casing",
  //   "minecraft:chain",
  // ]);

  //event.shapeless("create:adjustable_chain_gearshift", [
  //  "create:andesite_casing",
  //  "minecraft:chain",
  //  "wayfarer:redstone_circuit"
  //]);

  ["", "exposed_", "weathered_", "oxidized_"].forEach((stage) => {
    ["", "waxed_"].forEach((waxed) => {
      const id = `${waxed}${stage}copper_bulb`;
      global.swapInput(event, id, "blaze_rod", "glowstone_dust");
      global.swapInput(event, id, "redstone", circuit);
    });
  });
});

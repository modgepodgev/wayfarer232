ServerEvents.recipes((event) => {
  global.reshaped(event, "2x caverns_and_chasms:kunai", [" N ", "NSN"], {
    S: "stick",
    N: "#wayfarer:generic_metal_nugget",
  });

  global.reshaped(event, "2x caverns_and_chasms:large_arrow", ["I", "S", "F"], {
    S: "stick",
    F: "feather",
    I: "#wayfarer:generic_metal_ingot",
  });

  global.reshaped(event, "4x tolerable_creepers:mischief_arrow", [" A ", "ACA", " A "], {
    A: "arrow",
    C: "tolerable_creepers:creeper_spores",
  });
});

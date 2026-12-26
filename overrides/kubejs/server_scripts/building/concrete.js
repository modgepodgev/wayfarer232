ServerEvents.recipes((event) => {
  event.shaped("8x wayfarer:concrete_powder", ["GSG", "SCS", "GSG"], {
    S: "sand",
    G: "gravel",
    C: "clay_ball",
  });
  event.shaped("8x wayfarer:concrete", ["CCC", "CWC", "CCC"], {
    W: "#wayfarer:water_crafting",
    C: "wayfarer:concrete_powder",
  });
  event.shaped("8x wayfarer:concrete_powder", ["CCC", "CSC", "CCC"], {
    C: "#c:concrete_powders",
    S: "supplementaries:soap",
  });

  global.dyes.forEach((dye) => {
    global.reshaped(event, `8x ${dye}_concrete_powder`, ["CCC", "CDC", "CCC"], {
      D: `${dye}_dye`,
      C: "wayfarer:concrete_powder",
    });
    event.shaped(`8x ${dye}_concrete`, ["CCC", "CDC", "CCC"], {
      D: `${dye}_dye`,
      C: "wayfarer:concrete",
    });
    event.shaped(`8x ${dye}_concrete`, ["CCC", "CDC", "CCC"], {
      C: `${dye}_concrete_powder`,
      D: "#wayfarer:water_crafting",
    });
  });

  event.shaped("6x wayfarer:concrete_slab", ["CCC"], {
    C: "wayfarer:concrete",
  });
  event.shaped("4x wayfarer:concrete_stairs", ["C  ", "CC ", "CCC"], {
    C: "wayfarer:concrete",
  });

  global.removeIds(event, [
    "supplementaries:soap_clean_minecraft_concrete",
    "supplementaries:soap_clean_minecraft_concrete_powder",
  ]);
});

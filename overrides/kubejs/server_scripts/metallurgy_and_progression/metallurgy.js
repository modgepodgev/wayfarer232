ServerEvents.recipes((event) => {
  event.remove({ type: "blasting" });
  ["iron_ingot", "copper_ingot", "gold_ingot"].forEach((ingot) => {
    event.remove({ type: "smelting", output: ingot });
  });

  global.reshaped(event, "supplementaries:slidy_block", ["TDT", "DBD", "TDT"], {
    D: ["deepslate", "tuff", "caverns_and_chasms:schist", "caverns_and_chasms:rhyolite"],
    T: ["granite", "blackstone", "caverns_and_chasms:cylindrite", "caverns_and_chasms:cassiterite"],
    B: "wayfarer:bone_ash",
  });

  event.shaped("wayfarer:hammer", ["TTT", " S ", " S "], {
    S: "stick",
    T: "supplementaries:slidy_block",
  });

  [
    ["create:iron_sheet", "iron_ingot"],
    ["create:copper_sheet", "copper_ingot"],
    ["create:golden_sheet", "gold_ingot"],
    ["wayfarer:titanium_plate", "wayfarer:titanium_ingot"],
  ].forEach((pair) => {
    event.shaped(pair[0], ["HII"], {
      H: "#c:tools/hammers",
      I: pair[1],
    });
  });

  global.pressing(event, "wayfarer:titanium_ingot", "wayfarer:titanium_plate");
});

ServerEvents.recipes((event) => {
  event.shaped("wayfarer:repeating_crossbow", ["RJR", "HTH", " S "], {
    S: "stick",
    H: "string",
    R: "repeater",
    J: "wayfarer:steel_ingot",
    T: "tripwire_hook",
  });

  event.shaped("wayfarer:arbalest", ["RJR", "HTH", " S "], {
    S: "#planks",
    H: "string",
    R: "#c:stripped_logs",
    J: "wayfarer:steel_ingot",
    T: "tripwire_hook",
  });
});

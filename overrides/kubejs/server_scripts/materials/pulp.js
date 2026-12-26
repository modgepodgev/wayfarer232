ServerEvents.recipes((event) => {
  global.removeIds(event, ["paper", "farmersdelight:paper_from_tree_bark"]);

  global.grinding(event, "farmersdelight:tree_bark", "create:pulp", 2, 0.6, 1);
  global.grinding(event, "#wayfarer:makes_pulp", "create:pulp", 1, 0.5, 1);

  event.shaped("paper", ["HMM"], {
    M: "create:pulp",
    H: "#c:tools/hammers",
  });

  global.pressing(event, "create:pulp", "paper");
});

ServerEvents.tags("item", (event) => {
  event.add("wayfarer:makes_pulp", [
    "#saplings",
    "bamboo",
    "abundant_atmosphere:red_bamboo",
    "nomansland:reeds",
    "supplementaries:flax",
    "nirvana:hemp",
  ]);
});

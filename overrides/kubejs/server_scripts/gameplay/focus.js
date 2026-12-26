ServerEvents.tags("item", (event) => {
  event.add("viriditas:uses_focus", ["nomansland:ancestral_oath_sword", "nomansland:ritual_pick", "wayfarer:stormtuning_fork", "wayfarer:dampening_fork", "wayfarer:arcane_tome"]);
});

ServerEvents.tags("mob_effect", (event) => {
  event.add("viriditas:drains_focus", ["brewinandchewin:tipsy", "nirvana:peace"]);
});

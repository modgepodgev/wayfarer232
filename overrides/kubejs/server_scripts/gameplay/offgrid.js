ServerEvents.tags("block", (event) => {
  const dyed = (format) => global.dyes.map((dye) => format.replace("%", dye));
  const withWall = (ids) => ids.reduce((all, id) => all.concat([id, id.replace(/torch$/, "wall_torch")]), []);

  event.add("offgrid:can_offset", "wayfarer:iron_bloom");

  event.add("offgrid:can_overlay", withWall([
    "wayfarer:rift_torch",
    "wayfarer:sconce_rift_torch",
    "wayfarer:sconce_cupric_torch",
    "wayfarer:extinguished_rift_torch",
    "wayfarer:extinguished_sconce_rift_torch",
    "wayfarer:extinguished_cupric_torch",
    "wayfarer:extinguished_sconce_cupric_torch",
    "wayfarer:flux_torch",
    "nomansland:chthonic_torch",
    "wayfarer:sconce_flux_torch",
    "nomansland:sconce_chthonic_torch",
    "wayfarer:extinguished_flux_torch",
    "nomansland:extinguished_chthonic_torch",
    "wayfarer:extinguished_sconce_flux_torch",
    "nomansland:extinguished_sconce_chthonic_torch",
  ])
    .concat([
      "wayfarer:rift_lantern",
      "wayfarer:flux_lantern",
      "nomansland:chthonic_lantern",
      "#blocksabound:light_bulbs",
      "wayfarer:item_gauge",
      "wayfarer:fluid_gauge",
      "wayfarer:redstone_gauge",
      "wayfarer:amethyst_crystal",
      "wayfarer:quartz_crystal",
      "wayfarer:glass_brain",
    ])
    .concat(dyed("wayfarer:%_toolbox"))
    .concat(dyed("wayfarer:%_lunchbox"))
    .concat(dyed("wayfarer:%_cushion")));

  event.add("offgrid:no_overlays", dyed("wayfarer:%_cushion"));

  event.add("offgrid:facing_attaching", [
    "wayfarer:item_gauge",
    "wayfarer:fluid_gauge",
    "wayfarer:redstone_gauge",
    "wayfarer:rift_wall_torch",
    "wayfarer:sconce_rift_wall_torch",
    "wayfarer:sconce_cupric_wall_torch",
    "wayfarer:extinguished_rift_wall_torch",
    "wayfarer:extinguished_sconce_rift_wall_torch",
    "wayfarer:extinguished_cupric_wall_torch",
    "wayfarer:extinguished_sconce_cupric_wall_torch",
    "wayfarer:flux_wall_torch",
    "nomansland:chthonic_wall_torch",
    "wayfarer:sconce_flux_wall_torch",
    "nomansland:sconce_chthonic_wall_torch",
    "wayfarer:extinguished_flux_wall_torch",
    "nomansland:extinguished_chthonic_wall_torch",
    "wayfarer:extinguished_sconce_flux_wall_torch",
    "nomansland:extinguished_sconce_chthonic_wall_torch",
    "wayfarer:amethyst_crystal",
    "wayfarer:quartz_crystal",
  ]);
});

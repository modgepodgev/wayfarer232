const TORCHES = [
  "minecraft:torch",
  "minecraft:wall_torch",
  "minecraft:soul_torch",
  "minecraft:soul_wall_torch",
  "caverns_and_chasms:cupric_torch",
  "caverns_and_chasms:cupric_wall_torch",
  "wayfarer:rift_torch",
  "wayfarer:rift_wall_torch",
  "wayfarer:flux_torch",
  "nomansland:chthonic_torch",
  "wayfarer:flux_wall_torch",
  "nomansland:chthonic_wall_torch",
  "upgrade_aquatic:blue_jelly_torch",
  "upgrade_aquatic:blue_jelly_wall_torch",
  "upgrade_aquatic:green_jelly_torch",
  "upgrade_aquatic:green_jelly_wall_torch",
  "upgrade_aquatic:orange_jelly_torch",
  "upgrade_aquatic:orange_jelly_wall_torch",
  "upgrade_aquatic:pink_jelly_torch",
  "upgrade_aquatic:pink_jelly_wall_torch",
  "upgrade_aquatic:purple_jelly_torch",
  "upgrade_aquatic:purple_jelly_wall_torch",
  "upgrade_aquatic:red_jelly_torch",
  "upgrade_aquatic:red_jelly_wall_torch",
  "upgrade_aquatic:white_jelly_torch",
  "upgrade_aquatic:white_jelly_wall_torch",
  "upgrade_aquatic:yellow_jelly_torch",
  "upgrade_aquatic:yellow_jelly_wall_torch",
];

const SCONCES = [
  "nomansland:sconce_torch",
  "nomansland:sconce_wall_torch",
  "nomansland:sconce_soul_torch",
  "nomansland:sconce_soul_wall_torch",
  "wayfarer:sconce_rift_torch",
  "wayfarer:sconce_rift_wall_torch",
  "wayfarer:sconce_rift_torch_lever",
  "wayfarer:sconce_flux_torch",
  "nomansland:sconce_chthonic_torch",
  "wayfarer:sconce_flux_wall_torch",
  "nomansland:sconce_chthonic_wall_torch",
  "wayfarer:sconce_flux_torch_lever",
  "wayfarer:sconce_chthonic_torch_lever",
  "wayfarer:sconce_cupric_torch",
  "wayfarer:sconce_cupric_wall_torch",
  "wayfarer:sconce_cupric_torch_lever",
  "wayfarer:sconce_soul_torch_lever",
  "supplementaries:sconce",
  "supplementaries:sconce_wall",
  "supplementaries:sconce_soul",
  "supplementaries:sconce_wall_soul",
  "supplementaries:sconce_ender",
  "supplementaries:sconce_wall_ender",
  "supplementaries:sconce_glow",
  "supplementaries:sconce_wall_glow",
  "supplementaries:sconce_green",
  "supplementaries:sconce_wall_green",
  "supplementaries:sconce_nether_brass",
  "supplementaries:sconce_wall_nether_brass",
  "supplementaries:sconce_lever",
];

const dim = (event, ids, amount) => {
  ids.forEach((id) => {
    event.modify(id, (modifications) => {
      modifications.block().getBlockStates().forEach((state) => {
        const light = state.getLightEmission();

        if (light > 0) {
          state.setLightEmission(Math.max(light - amount, 0));
        }
      });
    });
  });
};

BlockEvents.modification((event) => {
  dim(event, TORCHES, 2);
  dim(event, SCONCES, 1);
});

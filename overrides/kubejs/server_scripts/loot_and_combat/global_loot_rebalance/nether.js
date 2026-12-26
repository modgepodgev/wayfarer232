LootJS.lootTables(event => {
//fortress
    event.getLootTable("minecraft:chests/nether_bridge")
        .clear()
        .createPool(pool => {
            pool.addEntry(
                LootEntry.alternative(
                    LootEntry.reference("wayfarer:wither_reward").when(c => c.randomChance(0.25)),//25%
                    LootEntry.reference("wayfarer:wither_food").when(c => c.randomChance(0.2)),//15%
                    LootEntry.reference("wayfarer:wither_materials").when(c => c.randomChance(0.33)),//20%
                    LootEntry.reference("wayfarer:wither_potions").when(c => c.randomChance(0.5)),//20%
                    LootEntry.reference("wayfarer:wither_library")//20%
                )
            )
        })

        .createPool(pool => {
            pool.addEntry(
                LootEntry.of("vanity:design[vanity:design=\"ancient_tools:ancient\", minecraft:item_name=\"'Ancient Design'\"]").withWeight(10)
            )
            pool.addEntry(
                LootEntry.of("vanity:design[vanity:design=\"vanity_deep_forged:stygian_brass\", minecraft:item_name=\"'Stygian Brass Design'\"]").withWeight(10)
            )
            pool.when(conditions => {
                conditions.randomChance(0.1)
            })
        })

    event.getLootTable("minecraft:chests/nether_fortress/fort_inside")
        .clear()
        .createPool(pool => {
            pool.addEntry(
                LootEntry.reference("minecraft:chests/nether_bridge")
            )
        })

    event.getLootTable("minecraft:chests/nether_fortress/fort_inside_generic")
        .clear()
        .createPool(pool => {
            pool.addEntry(
                LootEntry.reference("minecraft:chests/nether_bridge")
            )
        })

    event.getLootTable("nova_structures:chests/nether_keep/fortress_overhaul_loot")
        .clear()
        .createPool(pool => {
            pool.addEntry(
                LootEntry.reference("minecraft:chests/nether_bridge")
            )
        })

    event.getLootTable("nova_structures:chests/nether_port/nether_port_chest")
        .clear()
        .createPool(pool => {
            pool.addEntry(
                LootEntry.reference("minecraft:chests/nether_bridge")
            )
        })

    event.getLootTable("nova_structures:chests/nether_port/nether_port_supplies")
        .clear()
        .createPool(pool => {
            pool.addEntry(
                LootEntry.reference("minecraft:chests/nether_bridge")
            )
        })

//bastion
    event.getLootTable("minecraft:chests/bastion_bridge")
        .clear()
        .createPool(pool => {
            pool.addEntry(
                LootEntry.alternative(
                    LootEntry.reference("wayfarer:piglin_reward").when(c => c.randomChance(0.25)),//25%
                    LootEntry.reference("wayfarer:piglin_food").when(c => c.randomChance(0.2)),//15%
                    LootEntry.reference("wayfarer:piglin_materials").when(c => c.randomChance(0.66)),//40%
                    LootEntry.reference("wayfarer:piglin_potions")//20%
                )
            )
        })

        .createPool(pool => {
            pool.addEntry(
                LootEntry.of("minecraft:music_disc_pigstep").withWeight(10)
            )
            pool.addEntry(
                LootEntry.of("minecraft:piglin_banner_pattern").withWeight(10)
            )
            pool.when(conditions => {
                conditions.randomChance(0.2)
            })
        })

    event.getLootTable("minecraft:chests/bastion_hoglin_stable")
        .clear()
        .createPool(pool => {
            pool.addEntry(
                LootEntry.alternative(
                    LootEntry.reference("wayfarer:piglin_food").when(c => c.randomChance(0.5)),//50%
                    LootEntry.reference("wayfarer:piglin_materials").when(c => c.randomChance(0.6)),//30%
                    LootEntry.reference("wayfarer:piglin_reward").when(c => c.randomChance(0.5)),//10%
                    LootEntry.reference("wayfarer:piglin_potions")//10%
                )
            )
        })

        .createPool(pool => {
            pool.addEntry(
                LootEntry.of("minecraft:music_disc_pigstep").withWeight(10)
            )
            pool.addEntry(
                LootEntry.of("minecraft:piglin_banner_pattern").withWeight(10)
            )
            pool.when(conditions => {
                conditions.randomChance(0.1)
            })
        })

    event.getLootTable("minecraft:chests/bastion_other")
        .clear()
        .createPool(pool => {
            pool.addEntry(
                LootEntry.alternative(
                    LootEntry.reference("wayfarer:piglin_food").when(c => c.randomChance(0.45)),//45%
                    LootEntry.reference("wayfarer:piglin_materials").when(c => c.randomChance(0.3)),//35%
                    LootEntry.reference("wayfarer:piglin_reward").when(c => c.randomChance(0.5)),//10%
                    LootEntry.reference("wayfarer:piglin_potions")//10%
                )
            )
        })

        .createPool(pool => {
            pool.addEntry(
                LootEntry.of("minecraft:music_disc_pigstep").withWeight(10)
            )
            pool.addEntry(
                LootEntry.of("minecraft:piglin_banner_pattern").withWeight(10)
            )
            pool.when(conditions => {
                conditions.randomChance(0.05)
            })
        })

    event.getLootTable("minecraft:chests/bastion_treasure")
        .clear()
        .createPool(pool => {
            pool.addEntry(
                LootEntry.reference("wayfarer:piglin_reward")
            )
        })

        .createPool(pool => {
            pool.addEntry(
                LootEntry.of("minecraft:mace[wayfarer:upgrade_count=1]").withWeight(3).damage([0.2, 0.8])
            )
            pool.addEntry(
                LootEntry.of("minecraft:mace[wayfarer:upgrade_count=2]").withWeight(2).damage([0.2, 0.8])
            )
            pool.when(conditions => {
                conditions.randomChance(0.5)
            })
        })

        .createPool(pool => {
            pool.addEntry(
                LootEntry.of("minecraft:music_disc_pigstep").withWeight(10)
            )
            pool.addEntry(
                LootEntry.of("minecraft:piglin_banner_pattern").withWeight(10)
            )
            pool.when(conditions => {
                conditions.randomChance(0.5)
            })
        })

//hamlet
    event.getLootTable("nova_structures:chests/hamlet/hamlet")
        .clear()
        .createPool(pool => {
            pool.addEntry(
                LootEntry.reference("minecraft:chests/bastion_other")
            )
        })

    event.getLootTable("nova_structures:chests/hamlet/hamlet_tresure")
        .clear()
        .createPool(pool => {
            pool.addEntry(
                LootEntry.of("wayfarer:grume").withWeight(15).setCount([4, 8])
            )
            pool.addEntry(
                LootEntry.of("minecraft:gold_ingot").withWeight(20).setCount([5, 10])
            )
            pool.addEntry(
                LootEntry.of("minecraft:gold_nugget").withWeight(15).setCount([6, 12])
            )
            pool.addEntry(
                LootEntry.of("minecraft:netherite_scrap").withWeight(5).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("caverns_and_chasms:zirconia").withWeight(5).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("minecraft:obsidian").withWeight(5).setCount([2, 4])
            )
            pool.rolls([1, 3])
        })

        .createPool(pool => {
            pool.addEntry(
                LootEntry.of("minecraft:golden_apple").withWeight(10).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("minecraft:enchanted_golden_apple").withWeight(5)
            )
            pool.addEntry(
                LootEntry.of("minecraft:mace").withWeight(12).damage([0.2, 0.8])
            )
            pool.addEntry(
                LootEntry.of("minecraft:mace[wayfarer:upgrade_count=1]").withWeight(8).damage([0.2, 0.8])
            )
            pool.addEntry(
                LootEntry.reference("wayfarer:nether_rings").withWeight(5)
            )
        })

        .createPool(pool => {
            pool.addEntry(
                LootEntry.of("minecraft:map").jsonFunction({
                    "function": "minecraft:exploration_map",
                    "destination": "minecraft:fortress",
                    "decoration": "target_point",
                    "skip_existing_chunks": false
                }).setName("Fortress Map").withWeight(10)
            )
            pool.addEntry(
                LootEntry.of("minecraft:map").jsonFunction({
                    "function": "minecraft:exploration_map",
                    "destination": "minecraft:bastion_remnant",
                    "decoration": "target_point",
                    "skip_existing_chunks": false
                }).setName("Bastion Map").withWeight(10)
            )
        })

    event.getLootTable("nova_structures:pots/pot_piglin")
        .clear()
        .createPool(pool => {
            pool.addEntry(
                LootEntry.of("supplementaries:ash").withWeight(20).setCount([3, 6])
            )
            pool.addEntry(
                LootEntry.of("minecraft:coal").withWeight(20).setCount([3, 6])
            )
            pool.addEntry(
                LootEntry.of("minecraft:gunpowder").withWeight(10).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("minecraft:glowstone_dust").withWeight(15).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("minecraft:magma_cream").withWeight(5).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("minecraft:crimson_fungus").withWeight(20).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("minecraft:nether_wart").withWeight(5).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.of("wayfarer:wax").withWeight(10).setCount([2, 4])
            )
            pool.addEntry(
                LootEntry.empty().withWeight(15)
            )
        })
})
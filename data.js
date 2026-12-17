// Para adicionar uma vara: copie uma linha e troque o nome e a forma de obter.
// Para criar uma região: copie um bloco inteiro. Os totais se ajustam sozinhos.
const REGIOES = [
  { nome: "Moosewood", varas: [
    ["Carbon Rod", "2k"],
    ["Fast Rod", "4k"],
    ["Flimsy Rod", "inicial"],
    ["Friendly Rod", "missão"],
    ["Long Rod", "3k"],
    ["Lucky Rod", "4,5k"],
    ["Plastic Rod", "750"],
    ["Training Rod", "300"],
  ]},
  { nome: "Ocean", varas: [
    ["Auric Rod", "baú submerso"],
    ["Cinder Block Rod", "50k"],
    ["Dead Man's Rod", "craft 5M, Lv1000"],
    ["Destiny Rod", "190k"],
    ["Great Rod of Oscar", "2,5M, Lv250"],
    ["Hammyshork", "missão, Lv250"],
    ["Midas Rod", "55k"],
    ["Mythical Rod", "90k"],
    ["Sunken Rod", "caça ao tesouro"],
  ]},
  { nome: "Roslit Bay", varas: [
    ["Blade Of Glorp", "missão, Lv888"],
    ["Crowbar", "missão"],
    ["Fortune Rod", "11k"],
    ["Rapid Rod", "12k"],
    ["Steady Rod", "7k"],
  ]},
  { nome: "Mushgrove Swamp", varas: [
    ["Frog Rod", "Best. 50%, 12k"],
    ["Fungal Rod", "missão"],
  ]},
  { nome: "Terrapin Island", varas: [
    ["Magnet Rod", "15k"],
    ["Wildflower Rod", "40k"],
  ]},
  { nome: "Sunstone Island", varas: [
    ["Merlin's Staff", "800k"],
    ["Nates Blade", "missão"],
  ]},
  { nome: "Abyssal Zenith", varas: [
    ["Rod Of The Zenith", "700k, Lv150"],
  ]},
  { nome: "Ancient Archives", varas: [
    ["Celestial Rod", "craft, Lv250"],
    ["Precision Rod", "craft, Lv25"],
    ["Resourceful Rod", "craft, Lv50"],
    ["Riptide Rod", "craft, Lv30"],
    ["Rod Of The Eternal King", "craft, Lv400"],
    ["Rod Of The Forgotten Fang", "500k, Lv450"],
    ["Seasons Rod", "craft, Lv40"],
    ["Spiritbinder", "500k, Lv500"],
    ["The Lost Rod", "craft, Lv100"],
    ["Voyager Rod", "craft, Lv80"],
    ["Wisdom Rod", "craft, Lv50"],
  ]},
  { nome: "Ancient Isle", varas: [
    ["Phoenix Rod", "50k"],
    ["Stone Rod", "2k"],
  ]},
  { nome: "Apollo's Song of Light", varas: [
    ["Apollo's Sunshot", "Best. 100%, 17,5M, Lv350"],
  ]},
  { nome: "Astral Observatory", varas: [
    ["Meteoric Rod", "missão"],
    ["Rod of the Singularity", "missão"],
    ["Scavenger Rod", "missão"],
    ["Stellarwave Melody", "missão"],
  ]},
  { nome: "Atlantis", varas: [
    ["Abyssal Specter Rod", "300k, Lv170"],
    ["Champions Rod", "90k"],
    ["Depthseeker Rod", "40k"],
    ["Kraken Rod", "950k, Lv180"],
    ["Poseidon Rod", "450k, Lv200"],
    ["Tempest Rod", "100k, Lv120"],
    ["Zeus Rod", "500k, Lv250"],
  ]},
  { nome: "Bellona's Frenzy of War", varas: [
    ["Bellona's Waraxe", "Best. 100%, 5M, Lv200"],
  ]},
  { nome: "Boreal Pines", varas: [
    ["Boreal Rod", "42k"],
    ["Cryolash", "Best. 100%, 3,5M, Lv650"],
  ]},
  { nome: "Brine Pool", varas: [
    ["Brine-Infused Rod", "75k"],
  ]},
  { nome: "Calm Zone", varas: [
    ["Ethereal Prism Rod", "Best. 100%, 3,5M, Lv250"],
    ["Fabulous Rod", "missão, Lv1000"],
  ]},
  { nome: "Carrot Garden", varas: [
    ["Carrot Rod", "Best. 100%, 45k"],
  ]},
  { nome: "Castaway Cliffs", varas: [
    ["Firefly Rod", "Best. 40%, 9,5k"],
    ["Rainbow Cluster Rod", "250k"],
  ]},
  { nome: "Challenger's Deep", varas: [
    ["Challenger's Rod", "400k, Lv110"],
  ]},
  { nome: "Coral Bastion", varas: [
    ["Coral Rod", "Best. 50%, 30k"],
  ]},
  { nome: "Crimson Cavern", varas: [
    ["Evil Pitchfork", "craft 1,666M, Lv666"],
    ["Ruinous Oath", "Best. 100% Sparkling/Shiny, 5M, Lv750"],
    ["Scarlet Spincaster Rod", "craft 15k, Lv100"],
    ["Wicked Fang Rod", "400k, Lv300"],
  ]},
  { nome: "Cryogenic Canal", varas: [
    ["Summit Rod", "500k"],
  ]},
  { nome: "Crystal Cove", varas: [
    ["Duskwire", "missão, Lv275"],
    ["Nico's Yarncaster", "missão"],
    ["Pinion's Aria", "missão, Lv424"],
  ]},
  { nome: "Cultist Lair", varas: [
    ["Dreambreaker", "missão 5M, Lv750"],
    ["Eidolon Rod", "2M, Lv350"],
    ["Lucid Rod", "craft 80k, Lv50"],
  ]},
  { nome: "Cursed Isle", varas: [
    ["Great Dreamer Rod", "Best. 50%, 275k"],
  ]},
  { nome: "Desolate Deep", varas: [
    ["Reinforced Rod", "20k"],
    ["The Boom Ball", "50k"],
    ["Trident Rod", "150k"],
  ]},
  { nome: "Drylands", varas: [
    ["Marrow Rod", "craft 100k, Lv200"],
    ["Terrotrapper", "craft 100k, Lv200"],
  ]},
  { nome: "Everturn Forest", varas: [
    ["Spirit of the Forest", "missão"],
    ["Splitbranch Twig", "25k"],
  ]},
  { nome: "Forsaken Shores", varas: [
    ["Scurvy Rod", "40k"],
  ]},
  { nome: "Frigid Cavern", varas: [
    ["Avalanche Rod", "35k"],
    ["Ice Warpers Rod", "65k"],
  ]},
  { nome: "Glacial Grotto", varas: [
    ["Heaven's Rod", "800k, Lv220"],
    ["Wind Elemental", "missão, Lv800"],
  ]},
  { nome: "Hades' Underworld", varas: [
    ["Hades' Soul-Scythe", "Best. 100%, 25M, Lv750"],
  ]},
  { nome: "Keepers Altar", varas: [
    ["Kings Rod", "100k"],
  ]},
  { nome: "Living Garden", varas: [
    ["Bloomspire", "1,25M"],
    ["Bloomspire: Blooming Splendor", "Living Lotus, Lv350"],
    ["Bloomspire: Twisted Toxins", "Toxic Lotus, Lv150"],
    ["Gardenkeeper Rod", "craft 150k, Lv150"],
    ["Verdant Oath", "Best. 100%, 12,5M, Lv1000"],
  ]},
  { nome: "Lost Jungle", varas: [
    ["Azure Of Lagoon", "Best. 85%, 80k"],
    ["Elder Mossripper", "craft 2,5M, Lv350"],
    ["Toxic Spire Rod", "craft 170k, Lv90"],
    ["Verdant Shear Rod", "Best. 75%, 50k"],
    ["Vineweaver Rod", "craft 150k, Lv70"],
  ]},
  { nome: "Luminescent Cavern", varas: [
    ["Cerulean Fang Rod", "800k, Lv400"],
    ["Luminescent Oath", "Best. 100%, 1M, Lv500"],
  ]},
  { nome: "Mineshaft", varas: [
    ["Free Spirit Rod", "Best. 100%, 200k"],
  ]},
  { nome: "Nectar Den", varas: [
    ["Sweet-Stinger", "Best. 100%, 150k"],
  ]},
  { nome: "Northern Summit", varas: [
    ["Arctic Rod", "25k"],
  ]},
  { nome: "Obsidian Trench", varas: [
    ["Chasm-Stalker", "Best. 100%, 5M"],
  ]},
  { nome: "Olympian Fissure", varas: [
    ["Olympian Godbreaker", "Best. 100% olímpicos, 50M, Lv981"],
  ]},
  { nome: "Overgrowth Caves", varas: [
    ["Crystalized Rod", "35k"],
  ]},
  { nome: "Poseidon's Storm of Floods", varas: [
    ["Poseidon's Lance", "Best. 100%, 13M, Lv500"],
  ]},
  { nome: "Roslit Volcano", varas: [
    ["Blazebringer Rod", "Best. 80%, 70k"],
    ["Magma Rod", "missão"],
    ["Tryhard Rod", "missão, Lv999"],
  ]},
  { nome: "Scoria Reach", varas: [
    ["Daybreaker Rod", "Best. 50%, 750k, Lv50"],
    ["Igneous Rupturer", "Best. 100%, 5M, Lv500"],
  ]},
  { nome: "Skycrest", varas: [
    ["Abaia's Spite", "craft 750k, Lv850"],
    ["Ancient Idol Rod", "missão"],
    ["Artisan Rod", "loja semanal 80k"],
    ["Breeze Caster", "missão"],
  ]},
  { nome: "Sunken Reliquary", varas: [
    ["Requiem", "craft 15M, Lv1000"],
  ]},
  { nome: "The Deep", varas: [
    ["Cusk Purger", "craft 750k, Lv400"],
    ["Halibut Harpoon", "missão 50M, Lv1000"],
    ["Luminous Rod", "missão"],
    ["Scalding Hook", "missão"],
    ["Titanium Rod", "craft 200k, Lv250"],
  ]},
  { nome: "The Depths", varas: [
    ["Onirifalx", "missão, Lv1000"],
    ["Rod Of The Depths", "750k"],
  ]},
  { nome: "Tidefall", varas: [
    ["Anchor n' Chain", "craft 5k, Lv25"],
    ["Fallen Rod", "175k"],
    ["Thalassar's Ruin", "14,5M"],
    ["Tidemourner", "craft 1,2M, Lv200"],
  ]},
  { nome: "Toxic Grove", varas: [
    ["Decayed Rod", "2k"],
    ["Plaguereaver", "missão 13,75M, Lv650"],
    ["Toxinburst Rod", "craft 185k, Lv325"],
  ]},
  { nome: "Treasure Island", varas: [
    ["Treasure Rod", "50k"],
  ]},
  { nome: "Volcanic Vents", varas: [
    ["Volcanic Rod", "150k"],
  ]},
  { nome: "Zeus's Thunder of Chaos", varas: [
    ["Zeus's Thundermaul", "Best. 100%, 18,75M, Lv600"],
  ]},
  { nome: "Vertigo", varas: [
    ["Aurora Rod", "70k"],
    ["Nocturnal Rod", "15k"],
  ]},
  { nome: "Veil of the Forsaken", varas: [
    ["Leviathan's Fang Rod", "350k"],
  ]},
  { nome: "Sem região", varas: [
    ["No-Life Rod", "subir de nível, Lv500"],
    ["Random Rod", "Lv100"],
    ["Rod Of The Exalted One", "The Keeper's Secret, Lv150"],
    ["Seraphic Rod", "subir de nível, Lv1000"],
    ["Tranquility Rod", "missão"],
  ]},
];

/* Game pack: Palworld.
   A pack holds everything that is specific to one game. The builder engine reads it and has no game data of its own.
   To add a game, copy games/_template and fill it in (see README). */
(function(){var P=window.MEGABASE_PACKS=window.MEGABASE_PACKS||{};
P.palworld={
 id:'palworld',
 name:'Palworld',
 owner:'Pocketpair, Inc.',
 notice:'Palworld and related names are trademarks of Pocketpair, Inc. This tool is not affiliated with, endorsed by or sponsored by Pocketpair, Inc.',
 /* Words the interface uses for this game's units and creatures. */
 vocab:{unit:'panel',units:'panels',workers:'Pals',worker:'Pal'},
 /* The one object the base is built around (checks and build radius use it). Set to null if a game has none. */
 anchor:{id:'palbox',cat:'pal',name:'Palbox',glyph:'📦',radiusLabel:'Palbox build radius (tiles, 0 = off)'},
 defaults:{floorHeight:6,mat:'wood',req:{minH:5,minSide:4,minStairW:3,minVoid:3,radius:0}},
 /* Space types: [id, name, dark-theme colour, light-theme colour]. The last one should be a catch-all. */
 types:[
  ['mine','Mining & Crafting','#ff9a4d','#d9480f'],
  ['breed','Breeding','#ff6fa5','#d1155f'],
  ['cook','Cooking & Farming','#4be38a','#12922f'],
  ['stor','Misc & Storage','#6f9bff','#2447d6'],
  ['hub','Hub / Tower','#ffd23f','#d9a000'],
  ['rest','Rest / Living','#c79bff','#7b3fb8'],
  ['walk','Walkway','#4fe0d6','#0b8a8f'],
  ['arch','Archway / opening','#ffd23f','#d9a000'],
  ['other','Other','#93aab6','#456068']
 ],
 /* Wall and structure sets: id:[name, unlock, main resource, colour, texture]. Textures: planks, brick, plate, glass, lattice, circuit, chevron, or leave off for plain. */
 materials:{wood:['Wooden','Lv 2','Wood','#8d5a2b','planks'],stone:['Stone','Lv 19','Stone','#8a96a0','brick'],metal:['Metal','Lv 30','Stone and Ingot','#5f86ad','plate'],glass:['Glass','Lv 45','Stone and Paldium Fragment','#2fc4f2','glass'],japanese:['Japanese-Style','Lv 49','Hardwood','#d0544a','lattice'],future:['Futuristic (Clean)','Lv 62','Polymer','#9a73e8','circuit'],ancient:['Ancient','Lv 67','Soralite Ingot','#d9a92f','chevron']},
 /* Buildables categories (shown in this order; Pal first so the Palbox is the obvious first placement): [id, name, colour, glyph]. The 'found' category holds the structure pieces generated from "structure" below. */
 categories:[['pal','Pal','#ff6fa5','🐾'],['prod','Production','#ff9a4d','⚒️'],['stor','Storage','#6f9bff','📦'],['food','Food','#4be38a','🍲'],['infra','Infrastructure','#c79bff','⚡'],['light','Lighting','#ffd23f','💡'],['found','Foundations','#4fe0d6','▦'],['def','Defenses','#ff7b80','🛡️'],['furn','Furniture','#d9a066','🪑'],['other','Other','#9fb3c8','✦'],['deco','Foliage and decor','#7bd88f','🌿']],
 /* Items by category, separated by |. Footprints default to 1 x 1 and can be edited in the tool. */
 items:{
prod:'Primitive Workbench|High-Quality Workbench|Advanced Workshop|Weapon Workbench|Pal Gear Workbench|Repair Bench|Drafting Table|Primitive Furnace|Improved Furnace|Electric Furnace|Gigantic Furnace|Medieval Medicine Workbench|Electric Medicine Workbench|Advanced Medicine Workbench|Sphere Workbench|Sphere Assembly Line|Sphere Assembly Line II|Advanced Sphere Assembly Line|Production Assembly Line|Production Assembly Line II|Weapon Assembly Line|Weapon Assembly Line II|Advanced Weapon Assembly Line|Gold Coin Assembly Line|Stone Pit|Logging Site|Logging Site II|Ore Mining Site|Ore Mining Site II|Coal Quarry|Sulfur Quarry|Pure Quartz Quarry|Hexolite Quartz Mine|Soralite Quarry|Crude Oil Extractor|High-Pressure Crude Oil Extractor|Crusher|Cryogenic Crusher|Mill|Fishing Pond|Large Fishing Pond|Ancient Workbench|Ancient Furnace|Ancient Material Synthesizer|Ancient Relic Recycler',
pal:'Palbox|Global Palbox|Statue of Power|Viewing Cage|Pal Essence Condenser|Egg Incubator|Electric Egg Incubator|Large-Scale Electric Egg Incubator|Large Incubator|Breeding Farm|Monitoring Stand|High Quality Monitoring Stand|Ancient Monitoring Stand|Ranch|Summoning Altar|Pal Disassembly Conveyor|Pal Dressing Facility|Pal Expedition Station|Pal Labor Research Lab|Pal Surgery Table|Dimensional Pal Storage|Palbox Control Device|Ancient Hatchery',
stor:'Wooden Chest|Metal Chest|Refined Metal Chest|Advanced Chest|Japanese-Style Chest|Guild Chest|Cooler Box|Refrigerator|Wooden Barrel|Wooden Box|Wooden Shelf|Wooden Barrel Shelf|Wooden Wall Shelf|Iron Shelf|Long Iron Shelf|Iron Wall Shelf|Antique Bookshelf|Antique Wardrobe|Antique Chest|Antique Side Chest|Antique Cabinet|Antique Long Cabinet|Large Antique Cabinet|Antique Wall Cabinet|Locker|Orange Locker|Small Container|Large Container|Cloth Covered Container|Item Retrieval Machine',
food:'Campfire|Cooking Pot|Electric Kitchen|Large-Scale Stone Oven|Ancient Kitchen|Cold Food Box|Feed Box|Wheat Plantation|Tomato Plantation|Lettuce Plantation|Berry Plantation|Carrot Plantation|Onion Plantation|Potato Plantation|Skillfruit Orchard|Ancient Farm',
infra:'Shoddy Bed|Fine Bed|Straw Pal Bed|Fluffy Pal Bed|Large Pal Bed|Ancient Pal Bed|Pal Pod|Hot Spring|High Quality Hot Spring|Japanese-Style Hot Spring|Ancient Hot Spring|Clinic|Ancient Clinic|Medicine Rack|Heater|Electric Heater|Cooler|Electric Cooler|Ancient Air Conditioner|Human-Powered Generator|Power Generator|Large Power Generator|Ancient Power Generator|Accumulator|Great Eagle Statue',
light:'Mounted Torch|Wall Torch|Lamp|Ceiling Lamp|Large Mounted Lamp|Large Ceiling Lamp|Wall Lamp|Chandelier|Fireplace|Brick Fireplace|Simple Street Lamp|Double Street Lamp|Retro Street Lamp|Stylish Street Lamp|Antique Brown Floor Lamp|Antique Red Floor Lamp|Japanese Paper Lantern|Paper Lantern|Red Wooden Lantern|Majestic Wall Torch|Majestic Candlestick|Ceremonial Candlestick',
def:'Wooden Defensive Wall|Wooden Gate|Stone Defensive Wall|Stone Gate|Metal Defensive Wall|Iron Gate|Mounted Crossbow|Mounted Machine Gun|Mounted Missile Launcher|Ancient Turret|Sandbag|Bear Trap (Small)|Bear Trap (Large)|Hanging Trap|Moving Panels|Electric Mine|Ice Mine|Mine|Alarm Bell',
furn:'Square Table|Round Table|Tidy Square Table|Tidy Round Table|Wooden Bench|Wooden Stool|Wooden Bar Stool|Wooden Chair|Wooden Counter|Wooden Decorative Wall Shelf|Antique Desk|Antique Round Table|Antique Dresser|Antique Armchair|Antique Couch|Antique Ottoman|Antique Wooden Chair|Antique Stool|Antique Bathtub|Antique Washstand|Antique Toilet|Antique Stove|Antique Carpet|Antique Red Carpet|Antique Green Carpet|Antique Long Carpet|Antique Partition|Antique Curtain|Antique Mirror|Antique Wall Mirror|Antique Globe|Antique Grandfather Clock|Wall Clock|Grand Piano|Upright Piano|Leather Chair|Leather Armchair|Leather Couch|Iron Chair|Iron Stool|Iron Desk|Round Iron Table|Ironwood Table|Ironwood Side Table|Ironwood Low Table|Frog Chair|Fur rug|Laboratory Desk|Laboratory Chair|Old TV|Arcade Game Cabinet|Claw Machine|Cola Vending Machine|Soccer Goal|Folding Screen|Hanging Scroll|Japanese Floor Chair|Japanese Floor Cushion|Japanese Hearth|Japanese Writing Table|Stone Lantern|Bonsai|Incense Burner|Flower Arrangement|Houseplant|Houseplant and Chair|Tabletop Houseplant|Potted Houseplant|Big Wall Ivy|Small Wall Ivy|Horizontal Wall Ivy|Faux Greenery A|Faux Bush|Faux Flowering Bush A|Faux Bamboo A|Faux Rock|Barricade|Wooden Barricade|Iron Fence|Wire Fence|Traffic Cone|Traffic Light|Stop Sign|Free Pal Alliance Flag|Rayne Syndicate Flag|PIDF Standard|Moonflower Standard|Feybreak Flag|Azure Covenant Flag|Lyleen Statue|Yakumo Statue|Moon Lord Statue|Jetragon Statue|Frostallion Statue',
other:'Ladder|Sign|Wall-Mounted Sign|Large Toolbox|Flame Cauldron|Witch Cauldron|Water Fountain|Flower Bed|Silo|Stump and Axe|Mining Cart|Snowman|Electric Pylon|Training Dummy|Alpha Wave Generator|Beta Wave Generator|Flea Market (Items)|Flea Market (Pals)|Tombstone'},
 /* Structure pieces are made for every set: sets x pieces, minus the skips. Piece shape names are drawn by the engine. */
 structure:{sets:[['wood','Wooden'],['stone','Stone'],['metal','Metal'],['glass','Glass'],['japanese','Japanese-Style'],['future','Clean'],['ancient','Ancient']],pieces:[['Foundation','found'],['Wall','wall'],['Wall and Window','win'],['Wall and Door','door'],['Triangular Wall','tri'],['Roof','roof'],['Slanted Roof','roof'],['Stairs','stairs'],['Pillar','pillar'],['Fence','fence'],['Triangular Foundation','tfound'],['Diagonal Wall','diag'],['Pal Passage Entrance','door']],skip:[['ancient','fence']]},
 /* Simple foliage and decor shown under the decor category. [id, glyph, name] */
 decor:[['tree','🌳','Tree'],['palm','🌴','Palm'],['fern','🌿','Fern'],['flowers','🌸','Flowers'],['tulip','🌷','Tulips'],['sunflower','🌻','Sunflower'],['pot','🪴','Potted plant'],['mush','🍄','Mushroom'],['cactus','🌵','Cactus'],['bamboo','🎋','Bamboo'],['clover','🍀','Clover'],['lantern','🏮','Lantern'],['lamp','💡','Lamp'],['candle','🕯️','Candle'],['seat','🪑','Seat'],['bed','🛏️','Bed'],['rock','🪨','Rock'],['statue','🗿','Statue'],['fountain','⛲','Fountain'],['banner','🚩','Banner']],
 texts:{
  minSide:'so working Pals can pass each other.',
  support:'Players report that unsupported Palworld structures can break down, so plan a wall or pillar beneath.',
  finalStep:['Test and assign Pals','Walk your largest Pal through every room and door, then assign Pals to each room.']
 }
};})();

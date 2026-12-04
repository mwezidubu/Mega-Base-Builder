/* Game pack TEMPLATE. Copy this folder to games/<your-game-id>/, rename the id, and fill every section.
   Then add the game to games.js. The builder needs no other change. */
(function(){var P=window.MEGABASE_PACKS=window.MEGABASE_PACKS||{};
P.yourgame={
 id:'yourgame',                                   // lowercase letters, digits and hyphens; same as the folder name
 name:'Your Game',
 owner:'Publisher, Inc.',                         // who owns the game's names and marks
 notice:'Your Game and related names are trademarks of Publisher, Inc. This tool is not affiliated with, endorsed by or sponsored by Publisher, Inc.',
 vocab:{unit:'block',units:'blocks',workers:'workers',worker:'worker'},
 anchor:null,                                     // or {id:'core',cat:'prod',name:'Core',glyph:'⭐',radiusLabel:'Core build radius (tiles, 0 = off)'}
 defaults:{floorHeight:4,mat:'wood',req:{minH:3,minSide:2,minStairW:1,minVoid:1,radius:0}},
 types:[                                          // [id, name, dark colour, light colour]
  ['living','Living','#c79bff','#7b3fb8'],
  ['other','Other','#93aab6','#456068']
 ],
 materials:{                                      // id:[name, unlock, main resource, colour, texture]
  wood:['Wood','Start','Logs','#8d5a2b','planks'],
  stone:['Stone','Tier 2','Stone','#8a96a0','brick']
 },
 categories:[                                     // [id, name, colour, glyph]; keep 'found' for structure pieces and 'deco' for decor
  ['found','Structure','#4fe0d6','▦'],
  ['prod','Production','#ff9a4d','⚒️'],
  ['deco','Foliage and decor','#7bd88f','🌿']
 ],
 items:{prod:'Workbench|Furnace'},                 // names separated by |
 structure:{sets:[['wood','Wooden'],['stone','Stone']],pieces:[['Foundation','found'],['Wall','wall'],['Wall and Door','door'],['Roof','roof'],['Stairs','stairs']],skip:[]},
 decor:[['tree','🌳','Tree']],
 texts:{
  minSide:'so workers can pass each other.',
  support:'Unsupported structures may collapse, so plan a wall or pillar beneath.',
  finalStep:['Test your base','Walk through every room and door before you finish.']
 }
};})();

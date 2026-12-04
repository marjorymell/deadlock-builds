/*
 * Counter items per enemy hero.
 * source "lista": curated community list (item names fixed to match the game).
 * source "dados": heroes missing from the list, filled from deadlock-api item stats
 *                 (normal matches, last 30 days). Worth double-checking in game.
 * Item names must match the in-game names exactly.
 */
window.COUNTERS = {
  'Abrams': { source: 'lista', groups: [
    ['Melee Resist', ['Rebuttal', 'Juggernaut']],
    ['Anti-Heal', ['Decay', 'Toxic Bullets']],
    ['Anti-Ult', ['Warp Stone']],
  ], avoid: ['Indomitable'] },
  'Apollo': { source: 'lista', groups: [
    ['Anti-Apollo', ['Slowing Hex', 'Silence Wave']],
    ['Anti-Ult', ['Counterspell']],
    ['Anti-Spirit', ['Spirit Resilience', 'Spellbreaker']],
  ] },
  'Bebop': { source: 'lista', groups: [
    ['Anti-Hook', ['Unstoppable', 'Indomitable']],
    ['Anti-Bomb', ['Counterspell', 'Dispel Magic']],
  ] },
  'Billy': { source: 'lista', groups: [
    ['Early lane', ['Rebuttal']],
    ['Anti-Ram', ['Slowing Hex']],
    ['Anti-Ult', ['Counterspell', 'Unstoppable', 'Ethereal Shift']],
    ['Anti-Debuff', ['Dispel Magic']],
  ] },
  'Calico': { source: 'lista', groups: [
    ['Anti-Calico', ['Slowing Hex', 'Silence Wave', 'Cursed Relic']],
    ['Anti-Spirit', ['Spirit Resilience']],
  ] },
  'Celeste': { source: 'lista', groups: [
    ['Anti-Flee', ['Slowing Hex', 'Knockdown']],
    ['Anti-Damage', ['Dispel Magic']],
    ['Anti-Gun', ['Disarming Hex']],
  ] },
  'The Doorman': { source: 'lista', groups: [
    ['Anti-Door', ['Silence Wave', 'Cursed Relic']],
    ['Anti-Hotel', ['Warp Stone', 'Unstoppable', 'Counterspell']],
  ], avoid: ['Slowing Hex'],
    tip: 'No Hotel: Warp Stone evita o dano alto depois de escapar, Unstoppable evita a lentidão do tempo, Counterspell bloqueia o golpe inicial ou o dano depois.' },
  'Drifter': { source: 'lista', groups: [
    ['Anti-Debuff', ['Dispel Magic']],
    ['Anti-Ult', ['Counterspell', 'Divine Barrier']],
    ['Anti-Gun', ['Disarming Hex', 'Metal Skin']],
  ], tip: 'Divine Barrier é para quando você já foi pego pela ult. Metal Skin não tira os debuffs.' },
  'Dynamo': { source: 'lista', groups: [
    ['Antes da ult', ['Unstoppable']],
    ['Salvar da ult', ['Rescue Beam']],
  ], avoid: ['Indomitable'],
    tip: 'Quase nada funciona dentro da ult. Ative Unstoppable antes, ou um aliado tira você com Rescue Beam.' },
  'Graves': { source: 'lista', groups: [
    ['Anti-Skull (heróis de arma)', ['Ricochet']],
    ['Anti-Wall e debuff', ['Dispel Magic']],
    ['Funciona às vezes', ['Return Fire']],
  ] },
  'Grey Talon': { source: 'lista', groups: [
    ['Early lane', ['Rusted Barrel']],
    ['Anti-Movement', ['Slowing Hex', 'Knockdown']],
    ['Anti-Spirit', ['Spellbreaker']],
  ], tip: 'A habilidade 1 dele no late game anula o Spellbreaker.' },
  'Haze': { source: 'lista', groups: [
    ['Anti-Combo', ['Indomitable']],
    ['Anti-Stacks', ['Plated Armor', 'Dispel Magic']],
  ] },
  'Holliday': { source: 'lista', groups: [
    ['Anti-Lasso (ativo)', ['Counterspell', 'Unstoppable']],
    ['Anti-Lasso (passivo)', ['Indomitable']],
    ['Anti-Barrel', ['Spirit Resilience']],
    ['Anti-Movement', ['Slowing Hex']],
  ] },
  'Infernus': { source: 'lista', groups: [
    ['Anti-Infernus', ['Dispel Magic']],
    ['Anti-Ult', ['Counterspell', 'Warp Stone']],
    ['Anti-Stacks', ['Plated Armor', 'Juggernaut']],
  ] },
  'Ivy': { source: 'lista', groups: [
    ['Anti-Gun', ['Dispel Magic', 'Metal Skin']],
    ['Spirit', ['Counterspell', 'Unstoppable']],
  ] },
  'Kelvin': { source: 'lista', groups: [
    ['Anti-Movement (antes do caminho)', ['Slowing Hex']],
    ['Anti-Movement (no caminho)', ['Knockdown']],
    ['Anti-Ult', ['Silence Wave', 'Healbane', 'Spirit Burn', 'Toxic Bullets', 'Ethereal Shift']],
  ], tip: 'Contra a ult, qualquer anti-heal ajuda.' },
  'Lady Geist': { source: 'lista', groups: [
    ['Anti-Heal', ['Decay', 'Silence Wave']],
    ['Anti-Ult', ['Silence Wave', 'Counterspell']],
    ['Anti-Drain', ['Dispel Magic']],
    ['Anti-Gun', ['Metal Skin', 'Plated Armor']],
  ] },
  'Lash': { source: 'lista', groups: [
    ['Anti-Spirit', ["Enchanter's Emblem", 'Spirit Resilience']],
    ['Anti-Ult', ['Indomitable', 'Unstoppable', 'Counterspell', 'Ethereal Shift']],
    ['Anti-Lash', ['Slowing Hex', 'Knockdown']],
  ] },
  'McGinnis': { source: 'lista', groups: [
    ['Anti-Turrets', ['Monster Rounds', 'Cultist Sacrifice']],
    ['Anti-Ult', ['Silence Wave', 'Knockdown']],
  ], tip: 'Contra a ult: Silence Wave (para dispel) junto com Knockdown.' },
  'Mina': { source: 'lista', groups: [
    ['Anti-Mina', ['Slowing Hex', 'Silence Wave', 'Cursed Relic']],
  ], tip: 'Quase toda Mina compra Dispel Magic: compre dois Slowing Hex ou combine com um aliado.' },
  'Mirage': { source: 'lista', groups: [
    ['Anti-Debuff', ['Dispel Magic', 'Unstoppable']],
    ['Anti-Movement', ['Slowing Hex']],
  ], tip: 'Vale ter dois Slowing Hex no time.' },
  'Mo & Krill': { source: 'lista', groups: [
    ['Anti-Ult', ['Counterspell', 'Indomitable', 'Unstoppable']],
    ['Anti-Heal', ['Decay', 'Toxic Bullets']],
    ['Anti-Debuff', ['Debuff Reducer']],
  ], tip: 'Counterspell contra a ult é difícil de acertar, mas dá.' },
  'Paige': { source: 'lista', groups: [
    ['Anti-Paige', ['Dispel Magic', 'Unstoppable']],
  ] },
  'Paradox': { source: 'lista', groups: [
    ['Anti-Debuff', ['Unstoppable', 'Dispel Magic']],
  ] },
  'Pocket': { source: 'lista', groups: [
    ['Anti-Pocket', ['Slowing Hex', 'Silence Wave', 'Cursed Relic']],
    ['Anti-Ult', ['Counterspell', 'Divine Barrier']],
  ] },
  'Rem': { source: 'lista', groups: [
    ['Anti-Jump', ['Slowing Hex']],
    ['Anti-Ult', ['Counterspell']],
    ['Anti-Heal', ['Healbane', 'Decay']],
  ] },
  'Seven': { source: 'lista', groups: [
    ['Anti-Debuff/Stun', ['Dispel Magic']],
    ['Anti-Ult', ['Knockdown']],
    ['Anti-Gun', ['Disarming Hex']],
  ] },
  'Shiv': { source: 'lista', groups: [
    ['Anti-Shiv', ['Dispel Magic', 'Spellbreaker']],
    ['Anti-Heal', ['Healbane', 'Decay']],
  ] },
  'Silver': { source: 'lista', groups: [
    ['Anti-forma humana', ['Return Fire']],
    ['Anti-Gun (e garra)', ['Metal Skin', 'Disarming Hex']],
    ['Anti-Dash', ['Warp Stone']],
  ] },
  'Sinclair': { source: 'lista', groups: [
    ['Anti-Movement', ['Slowing Hex']],
    ['Anti-Ult', ['Knockdown', 'Unstoppable']],
    ['Anti-Spirit', ['Spellbreaker']],
  ], tip: 'Contra a ult, depende de qual ult ele copiou.' },
  'Venator': { source: 'lista', groups: [
    ['Anti-Venator/Gun', ['Metal Skin', 'Disarming Hex']],
  ] },
  'Victor': { source: 'lista', groups: [
    ['Anti-Heal', ['Decay', 'Healbane', 'Spirit Burn']],
    ['Anti-Chase', ['Slowing Hex', 'Cursed Relic']],
  ] },
  'Vindicta': { source: 'lista', groups: [
    ['Anti-Vindicta', ['Knockdown', 'Slowing Hex', 'Phantom Strike']],
  ] },
  'Viscous': { source: 'lista', groups: [
    ['Anti-Cube', ['Cursed Relic']],
    ['Anti-Punch', ['Rebuttal']],
  ] },
  'Vyper': { source: 'lista', groups: [
    ['Anti-Vyper', ['Return Fire']],
    ['Anti-Gun', ['Metal Skin', 'Disarming Hex']],
    ['CC', ['Knockdown']],
    ['Anti-Debuff', ['Dispel Magic']],
    ['Anti-Stun', ['Indomitable']],
  ] },
  'Warden': { source: 'lista', groups: [
    ['Anti-Cage', ['Dispel Magic', 'Unstoppable']],
    ['Anti-Gun', ['Metal Skin', 'Plated Armor']],
    ['Anti-Heal (ult)', ['Healbane', 'Decay']],
  ] },
  'Wraith': { source: 'lista', groups: [
    ['Anti-Ult', ['Indomitable', 'Unstoppable']],
    ['Anti-Card', ['Plated Armor']],
  ], tip: 'Unstoppable é para usar depois que a ult começa.' },
  'Yamato': { source: 'lista', groups: [
    ['Anti-Yamato', ['Dispel Magic', 'Divine Barrier', 'Cursed Relic', 'Silencer', 'Silence Wave']],
    ['Anti-Spirit', ['Spirit Resilience', 'Counterspell']],
  ] },

  /* heroes missing from the list, filled from data */
  'Deadman Danny': { source: 'dados', groups: [
    ['Anti-Gun', ['Plated Armor', 'Metal Skin', 'Bullet Resilience']],
    ['Anti-Spirit', ['Spellbreaker']],
    ['Anti-Debuff', ['Indomitable', 'Unstoppable']],
  ] },
  'Nurse Harrow': { source: 'dados', groups: [
    ['Anti-Heal', ['Spirit Burn', 'Decay']],
    ['Anti-Movement', ['Phantom Strike', 'Knockdown']],
    ['Anti-Debuff', ['Unstoppable', 'Indomitable']],
  ] },
  'Rat King': { source: 'dados', groups: [
    ['Melee Resist', ['Juggernaut']],
    ['Anti-Gun', ['Plated Armor', 'Metal Skin']],
    ['Anti-Movement', ['Phantom Strike', 'Cursed Relic']],
    ['Anti-Heal', ['Spirit Burn', 'Decay']],
  ], avoid: ['Return Fire'] },
  'Solomon': { source: 'dados', groups: [
    ['Anti-Spirit', ['Counterspell', 'Spellbreaker']],
    ['Anti-Movement', ['Phantom Strike', 'Knockdown']],
    ['Anti-Debuff', ['Dispel Magic']],
  ], tip: 'Nenhum item se destaca muito contra ele nos dados.' },
  'Violet': { source: 'dados', groups: [
    ['Anti-Movement', ['Knockdown', 'Phantom Strike']],
    ['Anti-Debuff', ['Dispel Magic']],
    ['Escape', ['Warp Stone']],
  ], tip: 'Nenhum item se destaca muito contra ela nos dados.' },
  'Baba': { source: 'dados', groups: [
    ['Anti-Spirit', ['Spellbreaker']],
    ['Anti-Debuff', ['Indomitable', 'Unstoppable', 'Divine Barrier']],
    ['Anti-Movement', ['Cursed Relic', 'Knockdown']],
    ['Anti-Gun', ['Plated Armor', 'Return Fire']],
  ], avoid: ['Slowing Hex'] },
};

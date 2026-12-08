export const CARD_PRICE = 25;
export const CARD_PRICE_MULTIPLIER = 1.2;
export const REROLL_PRICE = 10;

export const RUN_CARDS = Object.freeze([
  { id: 'damage', name: 'Сильный удар', description: (bonus) => `+${bonus} к урону по врагам.`, bonus: 1 },
  { id: 'bounty', name: 'Бонус за килл', description: (bonus) => `+${bonus} крист. за победу над врагом.`, bonus: 1 },
  { id: 'speed', name: 'Быстрые ноги', description: (bonus) => `+${bonus} к скорости бега.`, bonus: 5 },
]);

export function drawRunCards(random, previous = [], settings = {}) {
  const pool = RUN_CARDS.filter(({ id }) => settings[id]?.enabled !== false);
  const offers = Array.from({ length: Math.min(3, pool.length) }, () => pool.splice(Math.floor(random() * pool.length), 1)[0]);
  if (pool.length && offers.every((card) => previous.includes(card))) {
    offers[Math.floor(random() * offers.length)] = pool[Math.floor(random() * pool.length)];
  }
  return offers;
}

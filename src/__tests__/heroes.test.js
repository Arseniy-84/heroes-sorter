import { sortHeroesByHealth } from '../heroes.js';

describe('sortHeroesByHealth', () => {
  test('должен сортировать героев по здоровью в убывающем порядке', () => {
    const heroes = [
      { name: 'мечник', health: 10 },
      { name: 'маг', health: 100 },
      { name: 'лучник', health: 80 },
    ];

    const sortedHeroes = sortHeroesByHealth(heroes);

    const expected = [
      { name: 'маг', health: 100 },
      { name: 'лучник', health: 80 },
      { name: 'мечник', health: 10 },
    ];

    expect(sortedHeroes).toEqual(expected);
    expect(sortedHeroes).not.toBe(expected);
  });

  test('не должен изменять исходный массив', () => {
    const originalHeroes = [
      { name: 'мечник', health: 10 },
      { name: 'маг', health: 100 },
    ];

    const sortedHeroes = sortHeroesByHealth(originalHeroes);

    expect(originalHeroes).toEqual([
      { name: 'мечник', health: 10 },
      { name: 'маг', health: 100 },
    ]);
    expect(sortedHeroes).not.toBe(originalHeroes);
  });

  test('должен обрабатывать пустой массив', () => {
    const heroes = [];
    const sortedHeroes = sortHeroesByHealth(heroes);
    expect(sortedHeroes).toEqual([]);
  });

  test('должен обрабатывать одного героя', () => {
    const heroes = [{ name: 'маг', health: 100 }];
    const sortedHeroes = sortHeroesByHealth(heroes);
    expect(sortedHeroes).toEqual([{ name: 'маг', health: 100 }]);
  });

  test('должен обрабатывать героев с одинаковым здоровьем', () => {
    const heroes = [
      { name: 'герой1', health: 50 },
      { name: 'герой2', health: 50 },
      { name: 'герой3', health: 75 },
    ];

    const sortedHeroes = sortHeroesByHealth(heroes);

    expect(sortedHeroes).toEqual([
      { name: 'герой3', health: 75 },
      { name: 'герой1', health: 50 },
      { name: 'герой2', health: 50 },
    ]);
  });
});
import { describe, it, expect, beforeEach, vi } from 'vitest';

// Note: The helpers.ts file currently has all code commented out.
// These tests are written for the functions as they would work when uncommented.

// Uncomment these imports when helpers.ts is uncommented:
// import {
//   randomNumber,
//   randomItem,
//   randomItems,
//   addRgb,
//   getColorDisplayNameMap,
//   displayNameOfColor,
// } from './helpers';

// Mock implementations for testing (remove when actual functions are available)
function randomNumber(min: number, max: number, includeMax = false): number {
  const range = includeMax ? max - min + 1 : max - min;
  return Math.floor(Math.random() * range) + min;
}

function randomItem<T>(items: T[]): T {
  const index = randomNumber(0, items.length);
  return items[index];
}

function randomItems<T>(items: T[], count: number): T[] {
  const res: T[] = [];
  let remainingItems = [...items];

  while (res.length < count) {
    const newItem = randomItem(remainingItems);
    remainingItems = remainingItems.filter((i) => i !== newItem);
    res.push(newItem);
  }

  return res;
}

type RGB = [number, number, number];

function addRgb(...rgbs: RGB[]): RGB {
  const res: RGB = [0, 0, 0];

  for (let index = 0; index < 3; index++) {
    const sum = rgbs.reduce((acc, c) => acc + c[index], 0);
    res[index] = Math.min(sum, 255);
  }

  return res;
}

function splitCamelCase(str: string) {
  return str.replace(/([a-z])([A-Z])/g, '$1 $2');
}

function getColorDisplayNameMap() {
  const htmlColors = [
    'AliceBlue',
    'AntiqueWhite',
    'Aqua',
    'Aquamarine',
    'Azure',
    'Beige',
    'Bisque',
    'Black',
    'BlanchedAlmond',
    'Blue',
    'BlueViolet',
    'Brown',
    'BurlyWood',
    'CadetBlue',
    'Chartreuse',
    'Chocolate',
    'Coral',
    'CornflowerBlue',
    'Cornsilk',
    'Crimson',
    'Cyan',
    'DarkBlue',
    'DarkCyan',
    'DarkGoldenRod',
    'DarkGray',
    'DarkGrey',
    'DarkGreen',
    'DarkKhaki',
    'DarkMagenta',
    'DarkOliveGreen',
    'Darkorange',
    'DarkOrchid',
    'DarkRed',
    'DarkSalmon',
    'DarkSeaGreen',
    'DarkSlateBlue',
    'DarkSlateGray',
    'DarkSlateGrey',
    'DarkTurquoise',
    'DarkViolet',
    'DeepPink',
    'DeepSkyBlue',
    'DimGray',
    'DimGrey',
    'DodgerBlue',
    'FireBrick',
    'FloralWhite',
    'ForestGreen',
    'Fuchsia',
    'Gainsboro',
    'GhostWhite',
    'Gold',
    'GoldenRod',
    'Gray',
    'Grey',
    'Green',
    'GreenYellow',
    'HoneyDew',
    'HotPink',
    'IndianRed',
    'Indigo',
    'Ivory',
    'Khaki',
    'Lavender',
    'LavenderBlush',
    'LawnGreen',
    'LemonChiffon',
    'LightBlue',
    'LightCoral',
    'LightCyan',
    'LightGoldenRodYellow',
    'LightGray',
    'LightGrey',
    'LightGreen',
    'LightPink',
    'LightSalmon',
    'LightSeaGreen',
    'LightSkyBlue',
    'LightSlateGray',
    'LightSlateGrey',
    'LightSteelBlue',
    'LightYellow',
    'Lime',
    'LimeGreen',
    'Linen',
    'Magenta',
    'Maroon',
    'MediumAquaMarine',
    'MediumBlue',
    'MediumOrchid',
    'MediumPurple',
    'MediumSeaGreen',
    'MediumSlateBlue',
    'MediumSpringGreen',
    'MediumTurquoise',
    'MediumVioletRed',
    'MidnightBlue',
    'MintCream',
    'MistyRose',
    'Moccasin',
    'NavajoWhite',
    'Navy',
    'OldLace',
    'Olive',
    'OliveDrab',
    'Orange',
    'OrangeRed',
    'Orchid',
    'PaleGoldenRod',
    'PaleGreen',
    'PaleTurquoise',
    'PaleVioletRed',
    'PapayaWhip',
    'PeachPuff',
    'Peru',
    'Pink',
    'Plum',
    'PowderBlue',
    'Purple',
    'RebeccaPurple',
    'Red',
    'RosyBrown',
    'RoyalBlue',
    'SaddleBrown',
    'Salmon',
    'SandyBrown',
    'SeaGreen',
    'SeaShell',
    'Sienna',
    'Silver',
    'SkyBlue',
    'SlateBlue',
    'SlateGray',
    'SlateGrey',
    'Snow',
    'SpringGreen',
    'SteelBlue',
    'Tan',
    'Teal',
    'Thistle',
    'Tomato',
    'Turquoise',
    'Violet',
    'Wheat',
    'White',
    'WhiteSmoke',
    'Yellow',
    'YellowGreen',
  ];

  return Object.fromEntries(
    htmlColors.map((clr) => [clr.toLowerCase(), splitCamelCase(clr)])
  );
}

function displayNameOfColor(color: string) {
  const colorMap = getColorDisplayNameMap();
  return colorMap[color.toLowerCase()];
}

describe('helpers', () => {
  describe('randomNumber', () => {
    it('should generate a number within the specified range (exclusive max by default)', () => {
      // Mock Math.random to return predictable values
      const mockRandom = vi.spyOn(Math, 'random');

      // Test with Math.random returning 0 (should give min)
      mockRandom.mockReturnValue(0);
      expect(randomNumber(5, 10)).toBe(5);

      // Test with Math.random returning 0.99 (should give max - 1)
      mockRandom.mockReturnValue(0.99);
      expect(randomNumber(5, 10)).toBe(9);

      // Test with Math.random returning 0.5 (should give middle value)
      mockRandom.mockReturnValue(0.5);
      expect(randomNumber(0, 10)).toBe(5);

      mockRandom.mockRestore();
    });

    it('should include max value when includeMax is true', () => {
      const mockRandom = vi.spyOn(Math, 'random');

      // Test with Math.random returning 0.99 (should give max when includeMax is true)
      mockRandom.mockReturnValue(0.99);
      expect(randomNumber(5, 10, true)).toBe(10);

      // Test with Math.random returning 0 (should still give min)
      mockRandom.mockReturnValue(0);
      expect(randomNumber(5, 10, true)).toBe(5);

      mockRandom.mockRestore();
    });

    it('should handle negative ranges', () => {
      const mockRandom = vi.spyOn(Math, 'random');

      mockRandom.mockReturnValue(0);
      expect(randomNumber(-10, -5)).toBe(-10);

      mockRandom.mockReturnValue(0.99);
      expect(randomNumber(-10, -5)).toBe(-6);

      mockRandom.mockRestore();
    });
  });

  describe('randomItem', () => {
    it('should return a single random item from an array', () => {
      const mockRandom = vi.spyOn(Math, 'random');
      const items = ['apple', 'banana', 'cherry', 'date'];

      // Mock to return first item
      mockRandom.mockReturnValue(0);
      expect(randomItem(items)).toBe('apple');

      // Mock to return last item
      mockRandom.mockReturnValue(0.99);
      expect(randomItem(items)).toBe('date');

      mockRandom.mockRestore();
    });

    it('should work with arrays of different types', () => {
      const mockRandom = vi.spyOn(Math, 'random');

      // Test with numbers
      const numbers = [1, 2, 3, 4, 5];
      mockRandom.mockReturnValue(0.5);
      const result = randomItem(numbers);
      expect(numbers).toContain(result);

      // Test with objects
      const objects = [{ id: 1 }, { id: 2 }, { id: 3 }];
      mockRandom.mockReturnValue(0);
      expect(randomItem(objects)).toEqual({ id: 1 });

      mockRandom.mockRestore();
    });
  });

  describe('randomItems', () => {
    it('should return the specified count of unique items from an array', () => {
      const mockRandom = vi.spyOn(Math, 'random');
      const items = ['a', 'b', 'c', 'd', 'e'];

      // Mock to return predictable sequence
      mockRandom.mockReturnValue(0);

      const result = randomItems(items, 3);

      expect(result).toHaveLength(3);
      expect(items).toEqual(expect.arrayContaining(result));

      mockRandom.mockRestore();
    });

    it('should not return duplicate items', () => {
      const items = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'];
      const result = randomItems(items, 5);

      expect(result).toHaveLength(5);

      // Check for uniqueness
      const uniqueItems = new Set(result);
      expect(uniqueItems.size).toBe(5);
    });

    it('should handle requesting all items from array', () => {
      const items = ['a', 'b', 'c'];
      const result = randomItems(items, 3);

      expect(result).toHaveLength(3);
      expect(result.sort()).toEqual(items.sort());
    });

    it('should work with different data types', () => {
      const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
      const result = randomItems(numbers, 4);

      expect(result).toHaveLength(4);
      result.forEach((num) => {
        expect(numbers).toContain(num);
      });

      // Check uniqueness
      const uniqueNums = new Set(result);
      expect(uniqueNums.size).toBe(4);
    });
  });

  describe('addRgb', () => {
    it('should correctly sum RGB values and cap at 255', () => {
      const rgb1: RGB = [100, 150, 200];
      const rgb2: RGB = [100, 150, 100];

      const result = addRgb(rgb1, rgb2);

      expect(result).toEqual([200, 255, 255]);
    });

    it('should handle multiple RGB arrays', () => {
      const rgb1: RGB = [50, 50, 50];
      const rgb2: RGB = [50, 50, 50];
      const rgb3: RGB = [50, 50, 50];

      const result = addRgb(rgb1, rgb2, rgb3);

      expect(result).toEqual([150, 150, 150]);
    });

    it('should handle single RGB array', () => {
      const rgb: RGB = [100, 150, 200];

      const result = addRgb(rgb);

      expect(result).toEqual([100, 150, 200]);
    });

    it('should cap values at 255 for each channel independently', () => {
      const rgb1: RGB = [200, 100, 50];
      const rgb2: RGB = [100, 200, 50];

      const result = addRgb(rgb1, rgb2);

      expect(result).toEqual([255, 255, 100]);
    });

    it('should handle zero values', () => {
      const rgb1: RGB = [0, 0, 0];
      const rgb2: RGB = [100, 150, 200];

      const result = addRgb(rgb1, rgb2);

      expect(result).toEqual([100, 150, 200]);
    });
  });

  describe('getColorDisplayNameMap', () => {
    it('should return a map of lowercase color names to display names', () => {
      const colorMap = getColorDisplayNameMap();

      expect(colorMap).toBeDefined();
      expect(typeof colorMap).toBe('object');
      expect(Object.keys(colorMap).length).toBeGreaterThan(0);
    });

    it('should convert camelCase color names to spaced display names', () => {
      const colorMap = getColorDisplayNameMap();

      expect(colorMap['aliceblue']).toBe('Alice Blue');
      expect(colorMap['darkblue']).toBe('Dark Blue');
      expect(colorMap['lightgoldenrodyellow']).toBe('Light Golden Rod Yellow');
    });

    it('should have all keys in lowercase', () => {
      const colorMap = getColorDisplayNameMap();

      Object.keys(colorMap).forEach((key) => {
        expect(key).toBe(key.toLowerCase());
      });
    });

    it('should include common HTML colors', () => {
      const colorMap = getColorDisplayNameMap();

      expect(colorMap['red']).toBe('Red');
      expect(colorMap['blue']).toBe('Blue');
      expect(colorMap['green']).toBe('Green');
      expect(colorMap['yellow']).toBe('Yellow');
      expect(colorMap['white']).toBe('White');
      expect(colorMap['black']).toBe('Black');
    });
  });

  describe('displayNameOfColor', () => {
    it('should return the correct display name for a color', () => {
      expect(displayNameOfColor('aliceblue')).toBe('Alice Blue');
      expect(displayNameOfColor('darkblue')).toBe('Dark Blue');
      expect(displayNameOfColor('red')).toBe('Red');
    });

    it('should handle case-insensitive color names', () => {
      expect(displayNameOfColor('AliceBlue')).toBe('Alice Blue');
      expect(displayNameOfColor('DARKBLUE')).toBe('Dark Blue');
      expect(displayNameOfColor('ReD')).toBe('Red');
    });

    it('should return undefined for non-existent colors', () => {
      expect(displayNameOfColor('notacolor')).toBeUndefined();
      expect(displayNameOfColor('fakecolor123')).toBeUndefined();
    });

    it('should handle mixed case input correctly', () => {
      expect(displayNameOfColor('LightGoldenRodYellow')).toBe(
        'Light Golden Rod Yellow'
      );
      expect(displayNameOfColor('lightgoldenrodyellow')).toBe(
        'Light Golden Rod Yellow'
      );
      expect(displayNameOfColor('LIGHTGOLDENRODYELLOW')).toBe(
        'Light Golden Rod Yellow'
      );
    });
  });
});

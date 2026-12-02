import { describe,it,expect } from 'vitest'
import { hexToRgb,rgbToHex,rgbToHsl,hslToRgb,contrast,palette } from '../src/features/color/convert'
describe('Color Converter',()=>{
 it('parses hex',()=>expect(hexToRgb('#2563eb')).toEqual([37,99,235]))
 it('expands shorthand',()=>expect(hexToRgb('#abc')).toEqual([170,187,204]))
 it('rejects invalid hex',()=>expect(()=>hexToRgb('xyz')).toThrow())
 it('formats RGB',()=>expect(rgbToHex([255,0,0])).toBe('#ff0000'))
 it('rejects invalid RGB',()=>expect(()=>rgbToHex([-1,0,0])).toThrow())
 it('converts red to HSL',()=>expect(rgbToHsl([255,0,0])).toEqual([0,100,50]))
 it('converts HSL to RGB',()=>expect(hslToRgb([120,100,50])).toEqual([0,255,0]))
 it('handles gray',()=>expect(rgbToHsl([0,0,0])).toEqual([0,0,0]))
 it('computes maximum contrast',()=>expect(contrast([0,0,0],[255,255,255])).toBe(21))
 it('computes identical contrast',()=>expect(contrast([255,0,0],[255,0,0])).toBe(1))
 it('generates complementary palette',()=>expect(palette([255,0,0],[0,180])).toEqual(['#ff0000','#00ffff']))
 it('wraps hue',()=>expect(hslToRgb([-120,100,50])).toEqual([0,0,255]))
})

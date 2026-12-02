import { describe,it,expect } from 'vitest'
import { fromTimestamp,fromDate } from '../src/features/extra/time'
describe('timestamp',()=>{it('seconds',()=>expect(fromTimestamp('1','s').getTime()).toBe(1000));it('milliseconds',()=>expect(fromTimestamp('1','ms').getTime()).toBe(1));it('negative',()=>expect(fromTimestamp('-1','s').getTime()).toBe(-1000));it('invalid',()=>expect(()=>fromTimestamp('','s')).toThrow());it('ISO',()=>expect(fromDate('1970-01-01T00:00:00Z').getTime()).toBe(0));it('invalid date',()=>expect(()=>fromDate('invalid')).toThrow())})

import { expect, it } from 'vitest'
import { numberBase, dataSize, yamlConvert, csvConvert, formatCode } from '../src/features/converters/transform'
it('converts exact integers',()=>{expect(numberBase('ff',16,10)).toBe('255');expect(numberBase('-10',10,2)).toBe('-1010');expect(numberBase('9007199254740993',10,16)).toBe('20000000000001')})
it('rejects invalid integers',()=>{expect(()=>numberBase('2',2,10)).toThrow();expect(()=>numberBase('',10,2)).toThrow();expect(()=>numberBase('1',3,10)).toThrow()})
it('converts decimal and binary units',()=>{expect(dataSize('1','KiB','B')).toBe('1024');expect(dataSize('1','MB','KB')).toBe('1000');expect(dataSize('1','B','B')).toBe('1')})
it('rejects invalid sizes',()=>{for(const v of ['','-1','NaN','Infinity'])expect(()=>dataSize(v,'B','KB')).toThrow();expect(()=>dataSize('1','bad','B')).toThrow()})
it('converts YAML both ways',()=>{expect(JSON.parse(yamlConvert(yamlConvert('{"a":1}',false),true))).toEqual({a:1})})
it('converts CSV with quoted values',()=>{expect(JSON.parse(csvConvert(csvConvert('[{"a":"x,y"}]',false),true))).toEqual([{a:'x,y'}]);expect(()=>csvConvert('[{"a":{}}]',false)).toThrow()})
it('formats code',async()=>{expect(await formatCode('html','<div>hi</div>')).toContain('<div>hi</div>');expect(await formatCode('css','a{color:red}')).toContain('color: red');expect(await formatCode('xml','<a><b/></a>')).toContain('<b');expect(await formatCode('sql','select 1')).toContain('SELECT')})

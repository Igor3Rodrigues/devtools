import { expect,it } from 'vitest'
import { cases,diff,cron,tsType,gitCommand,curlConvert,mock,validate } from '../../src/features/developer/transform'
it('converts case',()=>expect(cases('helloWorld').snake_case).toBe('hello_world'))
it('diffs lines',()=>expect(diff('a\nb','a\nc')).toBe('  a\n- b\n+ c'))
it('validates cron',()=>{expect(cron('0 9 * * 1-5')).toBe('0 9 * * 1-5');expect(()=>cron('60 9 * * *')).toThrow()})
it('infers types',()=>expect(tsType({a:[1,'x']})).toContain('(number | string)[]'))
it('generates git commands',()=>{expect(gitCommand('create','feat/test')).toBe('git switch -c feat/test');expect(()=>gitCommand('switch','a; b')).toThrow()})
it('converts curl',()=>{expect(curlConvert('curl https://example.com -X POST -d "hello"')).toContain('"POST"');expect(()=>curlConvert('curl --unknown')).toThrow()})
it('generates samples',()=>{expect(mock(2)).toHaveLength(2);expect(()=>mock(0)).toThrow()})
it('validates schema subset',()=>{const s={type:'object',required:['x'],properties:{x:{type:'integer'}},additionalProperties:false};expect(validate({x:1},s)).toBe(true);expect(validate({x:'a'},s)).toBe(false);expect(validate({},s)).toBe(false);expect(()=>validate(1,{minimum:2})).toThrow()})

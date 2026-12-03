import { expect,it } from 'vitest'
import { hash,decodeJwt,aes,strength,entity } from '../../src/features/security/transform'
it('hashes known text',async()=>{expect(await hash('abc','SHA-256')).toBe('ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad');expect(await hash('abc','SHA-512')).toHaveLength(128)})
it('decodes without verifying',()=>{expect(JSON.parse(decodeJwt('eyJhbGciOiJub25lIn0.eyJhIjoxfQ.')).payload).toEqual({a:1});expect(()=>decodeJwt('bad')).toThrow()})
it('encrypts and authenticates',async()=>{const encrypted=await aes('olá','test password',false);expect(await aes(encrypted,'test password',true)).toBe('olá');await expect(aes(encrypted,'wrong',true)).rejects.toThrow()},15000)
it('estimates length and obvious patterns',()=>{expect(strength('')).toBe(0);expect(strength('password123')).toBe(1);expect(strength('long unique example phrase')).toBe(4)})
it('converts entities without HTML rendering',()=>{expect(entity(entity('<a>é &',false),true)).toBe('<a>é &');expect(entity('&#x1F600;',true)).toBe('😀')})

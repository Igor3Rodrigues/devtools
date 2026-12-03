import { describe, expect, it } from 'vitest'
import { tools, availableTools, filterTools } from '../src/core/registry/catalog'
import { parseToolHash } from '../src/core/navigation/hash'
describe('tool registry',()=>{
 it('contains twenty-three unique tools',()=>{expect(tools).toHaveLength(23);expect(availableTools.size).toBe(23)})
 it('filters categories',()=>{expect(filterTools('encode','',[]).map(t=>t[0])).toEqual(['base64','url'])})
 it('filters favorites',()=>{expect(filterTools('favorites','',['qr']).map(t=>t[0])).toEqual(['qr'])})
 it('searches Portuguese descriptions',()=>{expect(filterTools('all','  SENHAS ',[]).map(t=>t[0])).toEqual(['password'])})
 it('searches English descriptions',()=>{expect(filterTools('all','unique identifiers',[]).map(t=>t[0])).toEqual(['uuid'])})
 it('returns no matches',()=>{expect(filterTools('all','not-a-tool',[])).toEqual([])})
 it('accepts every registered hash',()=>{for(const tool of tools) expect(parseToolHash('#/'+tool[0])).toBe(tool[0])})
 it('rejects invalid hashes',()=>{for(const hash of ['','#/','#/unknown','#xjson']) expect(parseToolHash(hash)).toBe('')})
})

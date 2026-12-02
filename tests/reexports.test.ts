import { expect, it } from 'vitest'
import { tools, availableTools } from '../src/lib/tools'
import * as catalog from '../src/core/registry/catalog'
it('preserves catalog compatibility exports',()=>{expect(tools).toBe(catalog.tools);expect(availableTools).toBe(catalog.availableTools)})

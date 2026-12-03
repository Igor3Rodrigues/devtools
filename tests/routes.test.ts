import { expect,it } from 'vitest'
import { categoryHref,readRoute,toolHref,routePaths } from '../src/core/navigation/routes'
import { tools } from '../src/core/registry/catalog'
it('round trips all registered tools',()=>{for(const tool of tools){expect(readRoute(toolHref(tool[0])).active).toBe(tool[0]);expect(readRoute('/devtools/','#/'+tool[0]).active).toBe(tool[0])}expect(new Set(routePaths).size).toBe(routePaths.length)})
it('handles category and unknown routes',()=>{expect(readRoute(categoryHref('favorites')).category).toBe('favorites');expect(readRoute('/devtools/nope').missing).toBe(true);expect(readRoute('/devtools/').missing).toBe(false)})

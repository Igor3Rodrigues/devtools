/// <reference lib="dom" />
import { groups, tools, toolGroup, type ToolId } from '../registry/catalog.js'
export const base = '/devtools/'
const groupPaths: Record<string,string> = {main:'',all:'all',favorites:'favorites',formatters:'formatters-converters',security:'security-encoding',programming:'developer-tools',network:'network-infrastructure',design:'design-images',productivity:'productivity'}
export function categoryHref(id:string) { return base + (groupPaths[id] ?? '') }
export function toolHref(id:ToolId) { const tool=tools.find(t=>t[0]===id)!; return categoryHref(toolGroup(tool))+'/'+tool[1].toLowerCase().replace(/↔/g,'to').replace(/[^a-z0-9]+/g,'-').replace(/-$/,'') }
export const routePaths = [...Object.keys(groupPaths).map(categoryHref),...tools.map(t=>toolHref(t[0]))]
export function readRoute(path:string,hash=''):{category:string;active:ToolId|'';missing:boolean} {
 const legacy=hash.startsWith('#/') ? hash.slice(2) : null
 const tool=tools.find(t=>legacy!==null ? t[0]===legacy : toolHref(t[0])===path.replace(/\/$/,''))
 if(tool) return {category:toolGroup(tool),active:tool[0],missing:false}
 const category=Object.keys(groupPaths).find(id=>categoryHref(id).replace(/\/$/,'')===path.replace(/\/$/,''))
 return {category:category ?? 'main',active:'',missing:legacy!==null ? legacy!=='' : !category && path!=='/'}
}
export function navigate(path:string) { if(window.location.pathname!==path || window.location.hash) window.history.pushState(null,'',path); window.dispatchEvent(new PopStateEvent('popstate')) }
export function normalizeLegacy() { if(!window.location.hash.startsWith('#/')) return; const route=readRoute(window.location.pathname,window.location.hash); if(!route.missing) window.history.replaceState(null,'',route.active?toolHref(route.active):categoryHref('main')) }
export const categoryIds = groups.map(g=>g[0])

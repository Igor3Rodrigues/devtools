// @vitest-environment jsdom
import { afterEach, beforeEach, expect, it } from 'vitest'
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react'
import App from '../../src/App'
beforeEach(() => { localStorage.clear(); window.history.replaceState(null, '', '#/') })
afterEach(cleanup)
const search = () => screen.getByRole('textbox', { name: 'Buscar ferramentas' })
it('shows seventeen tools', () => { render(<App/>); expect(screen.getAllByRole('article')).toHaveLength(17) })
it('filters search', () => { render(<App/>); fireEvent.change(search(), {target:{value:'JSON'}}); expect(screen.getAllByRole('article')).toHaveLength(3) })
it('shows empty state', () => { render(<App/>); fireEvent.change(search(), {target:{value:'zzzz'}}); expect(screen.getByRole('status')).toHaveTextContent('Nenhuma ferramenta') })
it('filters category', () => { render(<App/>); fireEvent.click(within(screen.getByRole('navigation')).getByRole('button',{name:'Formatadores e conversores'})); expect(screen.getAllByRole('article')).toHaveLength(9) })
it('focuses search with shortcut', () => { render(<App/>); fireEvent.keyDown(window,{key:'k',ctrlKey:true}); expect(search()).toHaveFocus() })
it('toggles menu', () => { render(<App/>); const button=screen.getByRole('button',{name:'Menu'}); fireEvent.click(button); expect(button).toHaveAttribute('aria-expanded','true') })
it('persists favorite', () => { render(<App/>); fireEvent.click(screen.getByRole('button',{name:'Favoritar JSON Formatter'})); expect(JSON.parse(localStorage.getItem('dt-favorites') ?? '[]')).toEqual(['json']) })
it('restores favorite', () => { localStorage.setItem('dt-favorites','["json"]'); render(<App/>); expect(screen.getByRole('button',{name:'Favoritar JSON Formatter'})).toHaveAttribute('aria-pressed','true') })
it('filters favorites', () => { render(<App/>); fireEvent.click(screen.getByRole('button',{name:'Favoritar JSON Formatter'})); fireEvent.click(within(screen.getByRole('navigation')).getByRole('button',{name:'Favoritos'})); expect(screen.getAllByRole('article')).toHaveLength(1) })
it('removes favorite', () => { localStorage.setItem('dt-favorites','["json"]'); render(<App/>); fireEvent.click(screen.getByRole('button',{name:'Favoritar JSON Formatter'})); expect(localStorage.getItem('dt-favorites')).toBe('[]') })
it('changes language', () => { render(<App/>); fireEvent.click(screen.getByRole('button',{name:'PT-BR'})); expect(screen.getByRole('textbox',{name:'Search tools'})).toBeInTheDocument(); expect(localStorage.getItem('dt-lang')).toBe('en') })
it('restores language', () => { localStorage.setItem('dt-lang','en'); render(<App/>); expect(screen.getByRole('textbox',{name:'Search tools'})).toBeInTheDocument() })
it('persists theme', () => { render(<App/>); fireEvent.change(screen.getByRole('combobox',{name:'Tema'}),{target:{value:'dark'}}); expect(localStorage.getItem('dt-theme')).toBe('dark') })
it('restores theme', () => { localStorage.setItem('dt-theme','dark'); render(<App/>); expect(screen.getByRole('combobox',{name:'Tema'})).toHaveValue('dark') })
it('handles malformed favorites', () => { localStorage.setItem('dt-favorites','bad'); render(<App/>); expect(screen.getAllByRole('article')).toHaveLength(17) })
it('opens direct JSON route', async () => { window.history.replaceState(null,'','#/json'); render(<App/>); expect(await screen.findByRole('heading',{name:'JSON Formatter'})).toBeInTheDocument() })
it('returns to dashboard on hash change', async () => { window.history.replaceState(null,'','#/json'); render(<App/>); await screen.findByRole('heading',{name:'JSON Formatter'}); window.history.replaceState(null,'','#/'); fireEvent(window,new Event('hashchange')); expect(screen.getAllByRole('article')).toHaveLength(17) })
it('handles unknown route', () => { window.history.replaceState(null,'','#/unknown'); render(<App/>); expect(screen.getAllByRole('article')).toHaveLength(17) })

it('opens all tools and returns to main',()=>{render(<App/>);const nav=within(screen.getByRole('navigation'));fireEvent.click(nav.getByRole('button',{name:'Todas as ferramentas'}));expect(screen.getByRole('heading',{name:'Todas as ferramentas'})).toBeInTheDocument();fireEvent.click(nav.getByRole('button',{name:'Principais'}));expect(screen.getByRole('heading',{name:'Principais'})).toBeInTheDocument()})
it('opens a category from main',()=>{render(<App/>);fireEvent.click(screen.getAllByRole('button',{name:'Ver todas'})[0]);expect(screen.getAllByRole('article')).toHaveLength(9)})

it('shows nine desktop cards and disables pagination at the boundary',()=>{render(<App/>);const nav=within(screen.getByRole('navigation'));fireEvent.click(nav.getByRole('button',{name:'Formatadores e conversores'}));expect(screen.getAllByRole('article')).toHaveLength(9);expect(screen.getByText('Página 1 de 1')).toBeInTheDocument();expect(screen.getByRole('button',{name:'Próxima página'})).toBeDisabled();expect(screen.getByRole('button',{name:'Página anterior'})).toBeDisabled()})
it('paginates compact categories and resets on navigation',()=>{const original=Object.getOwnPropertyDescriptor(window,'matchMedia');Object.defineProperty(window,'matchMedia',{configurable:true,value:()=>({matches:true,addEventListener:()=>{},removeEventListener:()=>{}})});try{render(<App/>);const nav=within(screen.getByRole('navigation'));fireEvent.click(nav.getByRole('button',{name:'Formatadores e conversores'}));expect(screen.getAllByRole('article')).toHaveLength(3);fireEvent.click(screen.getByRole('button',{name:'Próxima página'}));expect(screen.getByText('Página 2 de 3')).toBeInTheDocument();fireEvent.click(screen.getByRole('button',{name:'Próxima página'}));expect(screen.getByRole('button',{name:'Próxima página'})).toBeDisabled();fireEvent.click(screen.getByRole('button',{name:'Página anterior'}));fireEvent.click(nav.getByRole('button',{name:'Favoritos'}));fireEvent.click(nav.getByRole('button',{name:'Formatadores e conversores'}));expect(screen.getByText('Página 1 de 3')).toBeInTheDocument()}finally{cleanup();if(original)Object.defineProperty(window,'matchMedia',original);else Reflect.deleteProperty(window,'matchMedia')}})

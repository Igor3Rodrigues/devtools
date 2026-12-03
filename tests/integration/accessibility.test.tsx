// @vitest-environment jsdom
import { afterEach, beforeEach, expect, it } from 'vitest'
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import App from '../../src/App'
beforeEach(() => { localStorage.clear(); window.history.replaceState(null, '', '/devtools/') })
afterEach(cleanup)
it('provides a skip link without changing the route', () => { render(<App/>); fireEvent.click(screen.getByRole('link',{name:'Pular para o conteúdo'})); expect(screen.getByRole('main')).toHaveFocus(); expect(window.location.hash).toBe('') })
it('connects the menu toggle to the sidebar', () => { render(<App/>); const toggle=screen.getByRole('button',{name:'Menu'}); expect(document.getElementById(toggle.getAttribute('aria-controls')!)).toBeInTheDocument() })
it('closes menu with Escape and restores focus', () => { render(<App/>); const toggle=screen.getByRole('button',{name:'Menu'}); fireEvent.click(toggle); fireEvent.keyDown(window,{key:'Escape'}); expect(toggle).toHaveAttribute('aria-expanded','false'); expect(toggle).toHaveFocus() })
it('announces the filtered tool count', () => { render(<App/>); fireEvent.change(screen.getByRole('textbox',{name:'Buscar ferramentas'}),{target:{value:'JSON'}}); expect(screen.getByText('3 ferramentas')).toHaveAttribute('aria-live','polite') })
it('exposes a named filter group', () => { render(<App/>); expect(screen.getByRole('group',{name:'Filtrar ferramentas'})).toBeInTheDocument() })
it('moves focus to main content on route change', () => { render(<App/>); window.history.replaceState(null,'','#/json'); fireEvent(window,new Event('hashchange')); expect(screen.getByRole('main')).toHaveFocus() })

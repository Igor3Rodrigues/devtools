// @vitest-environment jsdom
import { afterEach, expect, it } from 'vitest'
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import Markdown from '../../src/features/extra/Markdown'
afterEach(cleanup)
it('renders initial preview', () => { render(<Markdown pt/>); expect(screen.getByRole('heading',{name:'DevTools'})).toBeInTheDocument() })
it('updates preview', () => { render(<Markdown pt/>); fireEvent.change(screen.getByRole('textbox',{name:'Markdown'}),{target:{value:'# Hello'}}); expect(screen.getByRole('heading',{name:'Hello'})).toBeInTheDocument() })
it('switches to editor', () => { render(<Markdown pt/>); fireEvent.change(screen.getByRole('combobox',{name:'Visualização'}),{target:{value:'edit'}}); expect(screen.queryByRole('heading',{name:'DevTools'})).not.toBeInTheDocument() })
it('switches to preview', () => { render(<Markdown pt/>); fireEvent.change(screen.getByRole('combobox',{name:'Visualização'}),{target:{value:'preview'}}); expect(screen.queryByRole('textbox',{name:'Markdown'})).not.toBeInTheDocument() })
it('does not render external images or links', () => { render(<Markdown pt/>); fireEvent.change(screen.getByRole('textbox',{name:'Markdown'}),{target:{value:'![Alt](https://example.com/a.png) [Link](https://example.com)'}}); expect(screen.queryByRole('img')).not.toBeInTheDocument(); expect(screen.queryByRole('link')).not.toBeInTheDocument() })

it('does not render raw HTML', () => { render(<Markdown pt/>); fireEvent.change(screen.getByRole('textbox',{name:'Markdown'}),{target:{value:'<iframe src="https://example.com"></iframe>'}}); expect(document.querySelector('iframe')).toBeNull() })
it('rejects oversized imports', () => { render(<Markdown pt/>); const file=new File([new Uint8Array(1024*1024+1)],'large.md'); fireEvent.change(screen.getByLabelText('Importar'),{target:{files:[file]}}); expect(screen.getByRole('status')).toHaveTextContent('Arquivo excede 1 MiB') })

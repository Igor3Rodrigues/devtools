// @vitest-environment jsdom
import { afterEach, expect, it } from 'vitest'
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import ColorConverter from '../../src/features/color/ColorConverter'
afterEach(cleanup)
it('shows default hex', () => { render(<ColorConverter pt/>); expect(screen.getByRole('textbox',{name:'HEX'})).toHaveValue('#2563eb') })
it('converts black', () => { render(<ColorConverter pt/>); fireEvent.change(screen.getByRole('textbox',{name:'HEX'}),{target:{value:'#000000'}}); expect(screen.getByText(/21.00:1/)).toBeInTheDocument() })
it('rejects invalid hex', () => { render(<ColorConverter pt/>); fireEvent.change(screen.getByRole('textbox',{name:'HEX'}),{target:{value:'bad!'}}); expect(screen.getByRole('status')).toHaveTextContent('HEX inválido') })
it('shows three palettes', () => { render(<ColorConverter pt/>); for(const name of ['Complementar','Análoga','Triádica']) expect(screen.getByRole('heading',{name})).toBeInTheDocument() })
it('updates RGB field', () => { render(<ColorConverter pt/>); fireEvent.change(screen.getByRole('spinbutton',{name:'R'}),{target:{value:'255'}}); expect(screen.getByRole('textbox',{name:'HEX'})).toHaveValue('#ff63eb') })

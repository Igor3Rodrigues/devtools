// @vitest-environment jsdom
import { afterEach, expect, it } from 'vitest'
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import Timestamp from '../../src/features/extra/Timestamp'
afterEach(cleanup)
it('converts epoch seconds', () => { render(<Timestamp pt/>); fireEvent.change(screen.getByRole('textbox',{name:'Entrada'}),{target:{value:'0'}}); expect(screen.getByText('1970-01-01T00:00:00.000Z')).toBeInTheDocument() })
it('converts milliseconds', () => { render(<Timestamp pt/>); fireEvent.change(screen.getByRole('combobox',{name:'Formato'}),{target:{value:'ms'}}); fireEvent.change(screen.getByRole('textbox',{name:'Entrada'}),{target:{value:'1000'}}); expect(screen.getByText('1970-01-01T00:00:01.000Z')).toBeInTheDocument() })
it('converts ISO date', () => { render(<Timestamp pt/>); fireEvent.change(screen.getByRole('combobox',{name:'Formato'}),{target:{value:'date'}}); fireEvent.change(screen.getByRole('textbox',{name:'Entrada'}),{target:{value:'1970-01-01T00:00:01Z'}}); expect(screen.getByText('1000')).toBeInTheDocument() })
it('rejects invalid input', () => { render(<Timestamp pt/>); fireEvent.change(screen.getByRole('textbox',{name:'Entrada'}),{target:{value:'bad'}}); expect(screen.getByRole('alert')).toHaveTextContent('Entrada inválida') })

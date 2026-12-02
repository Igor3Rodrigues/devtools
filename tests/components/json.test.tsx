// @vitest-environment jsdom
import { afterEach, expect, it } from 'vitest'
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import JsonFormatter from '../../src/features/json/JsonFormatter'
afterEach(cleanup)
const input = () => screen.getByRole('textbox',{name:'Entrada'})
const output = () => screen.getByRole('textbox',{name:'Resultado'})
it.each([['Formatar','{\n  "a": 1\n}'],['Compactar','{"a":1}'],['Validar','']])('runs %s', (action,expected) => { render(<JsonFormatter pt/>); fireEvent.change(input(),{target:{value:'{ "a": 1 }'}}); fireEvent.click(screen.getByRole('button',{name:action})); expect(output()).toHaveValue(expected); expect(screen.getByRole('status')).toHaveTextContent('JSON válido') })
it('rejects invalid JSON', () => { render(<JsonFormatter pt/>); fireEvent.change(input(),{target:{value:'{bad'}}); fireEvent.click(screen.getByRole('button',{name:'Validar'})); expect(screen.getByRole('status')).toHaveTextContent('JSON inválido') })
it('clears example', () => { render(<JsonFormatter pt/>); fireEvent.click(screen.getByRole('button',{name:'Exemplo'})); expect(input()).not.toHaveValue(''); fireEvent.click(screen.getByRole('button',{name:'Limpar'})); expect(input()).toHaveValue('') })

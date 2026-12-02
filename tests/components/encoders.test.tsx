// @vitest-environment jsdom
import { afterEach, describe, expect, it } from 'vitest'
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import Encoder from '../../src/features/encoders/Encoder'
afterEach(cleanup)
const input = () => screen.getByRole('textbox',{name:'Entrada'})
const output = () => screen.getByRole('textbox',{name:'Resultado'})
describe.each([['base64','hello','aGVsbG8=','!'],['url','a b','a%20b','%ZZ']] as const)('%s', (kind,plain,encoded,invalid) => {
 it('encodes', () => { render(<Encoder pt kind={kind}/>); fireEvent.change(input(),{target:{value:plain}}); fireEvent.click(screen.getByRole('button',{name:'Codificar'})); expect(output()).toHaveValue(encoded) })
 it('decodes', () => { render(<Encoder pt kind={kind}/>); fireEvent.change(input(),{target:{value:encoded}}); fireEvent.click(screen.getByRole('button',{name:'Decodificar'})); expect(output()).toHaveValue(plain) })
 it('rejects invalid input', () => { render(<Encoder pt kind={kind}/>); fireEvent.change(input(),{target:{value:invalid}}); fireEvent.click(screen.getByRole('button',{name:'Decodificar'})); expect(screen.getByRole('status')).toHaveTextContent('Entrada inválida') })
 it('reuses output', () => { render(<Encoder pt kind={kind}/>); fireEvent.change(input(),{target:{value:plain}}); fireEvent.click(screen.getByRole('button',{name:'Codificar'})); fireEvent.click(screen.getByRole('button',{name:'Usar resultado como entrada'})); expect(input()).toHaveValue(encoded); expect(output()).toHaveValue('') })
})

// @vitest-environment jsdom
import { afterEach, expect, it } from 'vitest'
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import Generator from '../../src/features/generators/Generator'
afterEach(cleanup)
const output = () => screen.getByRole('textbox',{name:'Resultado'}) as HTMLTextAreaElement
const generate = () => fireEvent.click(screen.getByRole('button',{name:'Gerar'}))
it('generates UUID v4', () => { render(<Generator pt kind="uuid"/>); generate(); expect(output().value).toMatch(/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/) })
it('generates three UUIDs', () => { render(<Generator pt kind="uuid"/>); fireEvent.change(screen.getByRole('spinbutton'),{target:{value:3}}); generate(); expect(new Set(output().value.split('\n')).size).toBe(3) })
it('rejects invalid count', () => { render(<Generator pt kind="uuid"/>); fireEvent.change(screen.getByRole('spinbutton'),{target:{value:0}}); generate(); expect(screen.getByRole('status')).toHaveTextContent('Configuração inválida') })
it('clears UUID output', () => { render(<Generator pt kind="uuid"/>); generate(); fireEvent.click(screen.getByRole('button',{name:'Limpar'})); expect(output()).toHaveValue('') })
it('generates default password length', () => { render(<Generator pt kind="password"/>); generate(); expect(output().value).toHaveLength(24) })
it('uses custom length', () => { render(<Generator pt kind="password"/>); fireEvent.change(screen.getByRole('spinbutton'),{target:{value:12}}); generate(); expect(output().value).toHaveLength(12) })
it('rejects invalid length', () => { render(<Generator pt kind="password"/>); fireEvent.change(screen.getByRole('spinbutton'),{target:{value:2}}); generate(); expect(screen.getByRole('status')).toHaveTextContent('Configuração inválida') })
it('excludes disabled groups', () => { render(<Generator pt kind="password"/>); for(const name of ['Maiúsculas','Números','Símbolos']) fireEvent.click(screen.getByRole('checkbox',{name})); generate(); expect(output().value).toMatch(/^[a-z]+$/) })
it('rejects no groups', () => { render(<Generator pt kind="password"/>); for(const name of ['Maiúsculas','Minúsculas','Números','Símbolos']) fireEvent.click(screen.getByRole('checkbox',{name})); generate(); expect(screen.getByRole('status')).toHaveTextContent('Configuração inválida') })

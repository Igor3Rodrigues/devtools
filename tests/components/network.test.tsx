// @vitest-environment jsdom
import { afterEach,expect,it } from 'vitest'
import { cleanup,fireEvent,render,screen } from '@testing-library/react'
import Network from '../../src/features/network/Network'
import type { Kind } from '../../src/features/network/tools'
afterEach(cleanup)
const kinds:Kind[]=['subnet','url-parser','compose','http-status','env','mac']
it.each(kinds)('runs example %s',kind=>{render(<Network kind={kind} pt/>);fireEvent.click(screen.getByText('Executar'));expect(screen.getByRole('status')).toHaveTextContent('Concluído.');expect(screen.getByLabelText<HTMLTextAreaElement>('Resultado').value).not.toBe('');fireEvent.click(screen.getByText('Limpar'));expect(screen.getByLabelText('Resultado')).toHaveValue('');fireEvent.click(screen.getByText('Exemplo'));expect(screen.getByLabelText<HTMLTextAreaElement>('Entrada').value).not.toBe('')})
it('handles invalid input in English',()=>{render(<Network kind="subnet" pt={false}/>);fireEvent.change(screen.getByLabelText('Input'),{target:{value:'bad'}});fireEvent.click(screen.getByText('Run'));expect(screen.getByRole('status')).toHaveTextContent('Invalid input')})

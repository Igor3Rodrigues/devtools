// @vitest-environment jsdom
import { afterEach,expect,it } from 'vitest'
import { cleanup,fireEvent,render,screen } from '@testing-library/react'
import Developer from '../../src/features/developer/Developer'
afterEach(cleanup)
it('converts case in UI',()=>{render(<Developer kind="case" pt/>);fireEvent.change(screen.getByLabelText('Entrada'),{target:{value:'hello world'}});fireEvent.click(screen.getByRole('button',{name:'Executar'}));const result = screen.getByLabelText<HTMLTextAreaElement>('Resultado')
expect(JSON.parse(result.value)).toEqual({
    camelCase: 'helloWorld',
    PascalCase: 'HelloWorld',
    snake_case: 'hello_world',
    kebab_case: 'hello-world',
    UPPER_CASE: 'HELLO_WORLD',
    lower: 'hello world',
})})
it('shows invalid JSON',()=>{render(<Developer kind="tree" pt/>);fireEvent.change(screen.getByLabelText('Entrada'),{target:{value:'bad'}});fireEvent.click(screen.getByRole('button',{name:'Executar'}));expect(screen.getByRole('status')).toHaveTextContent('Entrada inválida')})

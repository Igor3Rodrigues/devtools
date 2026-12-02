// @vitest-environment jsdom
import { afterEach, expect, it, vi } from 'vitest'
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react'
import Converter from '../../src/features/converters/Converter'
afterEach(()=>{cleanup();vi.restoreAllMocks()})
it.each([
 ['xml','<a/>','<a'],['html','<div>hi</div>','<div>hi</div>'],['css','a{color:red}','color: red'],['sql','select 1','SELECT'],['yaml','{"a":1}','a: 1'],['csv','[{"a":1}]','a'],['number-base','255','ff'],['data-size','1024','1'],
] as const)('runs %s',async(kind,input,expected)=>{
 render(<Converter kind={kind} pt={false}/>);fireEvent.change(screen.getByLabelText('Input'),{target:{value:input}})
 fireEvent.click(screen.getByRole('button',{name:/^(Format|Convert)$/}));await waitFor(()=>expect((screen.getByLabelText('Output') as HTMLTextAreaElement).value).toContain(expected),{timeout:10000})
 fireEvent.click(screen.getByRole('button',{name:'Clear'}));expect(screen.getByLabelText('Output')).toHaveValue('')
},15000)
it('validates XML and rejects malformed XML',async()=>{render(<Converter kind="xml" pt={false}/>);const input=screen.getByLabelText('Input');fireEvent.change(input,{target:{value:'<a/>'}});fireEvent.click(screen.getByText('Validate XML'));expect(await screen.findByText('Valid XML.')).toBeInTheDocument();fireEvent.change(input,{target:{value:'<a>'}});fireEvent.click(screen.getByText('Validate XML'));expect(await screen.findByText('Invalid or unsupported input.')).toBeInTheDocument()})
it('changes bases and copies result',async()=>{const writeText=vi.fn().mockResolvedValue(undefined);Object.defineProperty(navigator,'clipboard',{configurable:true,value:{writeText}});render(<Converter kind="number-base" pt={false}/>);fireEvent.change(screen.getByLabelText('From'),{target:{value:'16'}});fireEvent.change(screen.getByLabelText('To'),{target:{value:'10'}});fireEvent.change(screen.getByLabelText('Input'),{target:{value:'ff'}});fireEvent.click(screen.getByText('Convert'));fireEvent.click(screen.getByText('Copy result'));await waitFor(()=>expect(writeText).toHaveBeenCalledWith('255'))})
it('converts YAML in reverse',async()=>{render(<Converter kind="yaml" pt/>);fireEvent.change(screen.getByLabelText('Direção'),{target:{value:'true'}});fireEvent.change(screen.getByLabelText('Entrada'),{target:{value:'a: 1'}});fireEvent.click(screen.getByText('Converter'));expect(screen.getByLabelText('Resultado')).toHaveValue('{\n  "a": 1\n}')})

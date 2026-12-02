// @vitest-environment jsdom
import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react'
import JsonFormatter from '../../src/features/json/JsonFormatter'
import Encoder from '../../src/features/encoders/Encoder'
import Generator from '../../src/features/generators/Generator'
import ColorConverter from '../../src/features/color/ColorConverter'
import Timestamp from '../../src/features/extra/Timestamp'
import Markdown from '../../src/features/extra/Markdown'
const writeText = vi.fn()
const originalClipboard = Object.getOwnPropertyDescriptor(navigator, 'clipboard')
beforeEach(() => { writeText.mockReset(); writeText.mockResolvedValue(undefined); Object.defineProperty(navigator, 'clipboard', { configurable: true, value: { writeText } }) })
afterEach(() => { cleanup(); vi.restoreAllMocks(); if (originalClipboard) Object.defineProperty(navigator, 'clipboard', originalClipboard); else Reflect.deleteProperty(navigator, 'clipboard') })
const click = (name: string) => fireEvent.click(screen.getByRole('button', { name, exact: true }))
const change = (name: string, value: string) => fireEvent.change(screen.getByLabelText(name), { target: { value } })
it.each([true, false])('copies JSON with clipboard success=%s', async success => {
  if (!success) writeText.mockRejectedValueOnce(new Error('denied'))
  render(<JsonFormatter pt={false}/>); change('Input', '{"a":1}'); change('Indentation', '4'); click('Format'); click('Copy result')
  await waitFor(() => expect(screen.getByRole('status')).toHaveTextContent(success ? 'Copied!' : 'Could not copy.'))
  expect(writeText).toHaveBeenCalledWith('{\n    "a": 1\n}')
})
it.each([true, false])('copies encoded output with success=%s', async success => {
  if (!success) writeText.mockRejectedValueOnce(new Error('denied'))
  render(<Encoder pt={false} kind="url"/>); click('Example'); click('Encode'); click('Copy output')
  await waitFor(() => expect(screen.getByRole('status')).toHaveTextContent(success ? 'Copied!' : 'Could not copy.'))
  expect(writeText).toHaveBeenCalledWith(encodeURIComponent('Olá mundo & teste=1')); click('Clear'); expect(screen.getByLabelText('Input')).toHaveValue('')
})
it.each([true, false])('copies UUID with success=%s', async success => {
  if (!success) writeText.mockRejectedValueOnce(new Error('denied'))
  render(<Generator pt={false} kind="uuid"/>); click('Generate'); click('Copy')
  await waitFor(() => expect(screen.getByRole('status')).toHaveTextContent(success ? 'Copied!' : 'Could not copy.'))
  expect(writeText).toHaveBeenCalledWith((screen.getByLabelText('Output') as HTMLTextAreaElement).value)
})
it.each([true, false])('copies CSS with success=%s', async success => {
  if (!success) writeText.mockRejectedValueOnce(new Error('denied'))
  render(<ColorConverter pt={false}/>); click('Copy CSS')
  await waitFor(() => expect(screen.getByRole('status')).toHaveTextContent(success ? 'Copied!' : 'Could not copy.'))
  expect(writeText).toHaveBeenCalledWith(expect.stringContaining('color: #2563eb'))
})
it.each([true, false])('copies timestamp with success=%s', async success => {
  if (!success) writeText.mockRejectedValueOnce(new Error('denied'))
  render(<Timestamp pt={false}/>); change('Input','0'); fireEvent.click(screen.getAllByRole('button',{name:'Copy',exact:true})[0])
  await waitFor(() => expect(screen.getByRole('status')).toHaveTextContent(success ? 'Copied' : 'Copy failed'))
  expect(writeText).toHaveBeenCalledWith('0')
})
it('formats selected Markdown text', () => {
  render(<Markdown pt={false}/>); change('Markdown','hello'); const editor=screen.getByLabelText('Markdown') as HTMLTextAreaElement; editor.setSelectionRange(0,5); click('B'); expect(editor).toHaveValue('**hello**')
})
it.each([true,false])('imports Markdown with success=%s', async success => {
  render(<Markdown pt={false}/>); const file=new File(['# Imported'],'test.md'); Object.defineProperty(file,'text',{value: success ? vi.fn().mockResolvedValue('# Imported') : vi.fn().mockRejectedValue(new Error('read'))}); fireEvent.change(screen.getByLabelText('Import'),{target:{files:[file]}})
  if(success) await waitFor(()=>expect(screen.getByLabelText('Markdown')).toHaveValue('# Imported'))
  else await waitFor(()=>expect(screen.getByRole('status')).toHaveTextContent('Import failed'))
})

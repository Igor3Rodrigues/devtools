// @vitest-environment jsdom
import { afterEach, expect, it, vi } from 'vitest'
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { downloadFile } from '../../src/features/extra/download'
import Markdown from '../../src/features/extra/Markdown'
import Generator from '../../src/features/generators/Generator'
afterEach(()=>{cleanup();vi.restoreAllMocks();vi.unstubAllGlobals();vi.useRealTimers()})
it.each(['helper','markdown','uuid'])('exports %s and revokes object URL', kind=>{
  vi.useFakeTimers()
  const create=vi.fn().mockReturnValue('blob:test'), revoke=vi.fn()
  const NativeURL=URL
  class TestURL extends NativeURL { static createObjectURL=create; static revokeObjectURL=revoke }
  vi.stubGlobal('URL',TestURL)
  const clicks: string[]=[]
  vi.spyOn(HTMLAnchorElement.prototype,'click').mockImplementation(function(this: HTMLAnchorElement){clicks.push(this.download)})
  if(kind==='helper') downloadFile(new Blob(['hello']),'test.txt')
  else if(kind==='markdown'){render(<Markdown pt={false}/>);fireEvent.click(screen.getByRole('button',{name:'Export MD'}))}
  else {render(<Generator pt={false} kind="uuid"/>);fireEvent.click(screen.getByRole('button',{name:'Generate'}));fireEvent.click(screen.getByRole('button',{name:'Export TXT'}))}
  expect(create).toHaveBeenCalledWith(expect.any(Blob));expect(clicks).toEqual([kind==='helper'?'test.txt':kind==='markdown'?'document.md':'uuids.txt']);expect(revoke).not.toHaveBeenCalled();vi.advanceTimersByTime(1000);expect(revoke).toHaveBeenCalledWith('blob:test')
})

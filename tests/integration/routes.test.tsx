// @vitest-environment jsdom
import { afterEach, expect, it, vi } from 'vitest'
import { cleanup, render, screen } from '@testing-library/react'
import ToolView from '../../src/app/routes/ToolView'
import ToolErrorBoundary from '../../src/app/routes/ToolErrorBoundary'
afterEach(cleanup)
it.each([['json','JSON Formatter'],['base64','Base64 Encoder / Decoder'],['url','URL Encoder / Decoder'],['uuid','UUID Generator'],['password','Password Generator'],['color','Color Converter'],['timestamp','Timestamp Converter'],['markdown','Markdown Editor'],['qr','QR Code Generator']] as const)('loads %s', async (active,name) => { render(<ToolView active={active} pt/>); expect(await screen.findByRole('heading',{name},{timeout:15000})).toBeInTheDocument() },20000)
it('shows return link', () => { render(<ToolView active="json" pt/>); expect(screen.getByRole('link',{name:/Voltar ao dashboard/})).toHaveAttribute('href','/devtools/') })
it('isolates render error', () => { const spy=vi.spyOn(console,'error').mockImplementation(()=>{}); function Broken(): never { throw new Error('test') } try { render(<ToolErrorBoundary pt><Broken/></ToolErrorBoundary>); expect(screen.getByRole('alert')).toHaveTextContent('Não foi possível carregar') } finally { spy.mockRestore() } })

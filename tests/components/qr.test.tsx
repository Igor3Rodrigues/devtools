// @vitest-environment jsdom
import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react'
import QR from '../../src/features/extra/QR'
import QRCode from 'qrcode'
vi.mock('qrcode', () => ({default:{toDataURL:vi.fn(),toString:vi.fn()}}))
beforeEach(() => { vi.mocked(QRCode.toDataURL).mockReset().mockResolvedValue('data:image/png;base64,AA=='); vi.mocked(QRCode.toString).mockReset().mockResolvedValue('<svg/>') })
afterEach(cleanup)
it('disables downloads initially', () => { render(<QR pt/>); expect(screen.getByRole('button',{name:'PNG'})).toBeDisabled() })
it('renders generated preview', async () => { render(<QR pt/>); expect(await screen.findByRole('img',{name:'QR Code'})).toBeInTheDocument(); expect(screen.getByRole('button',{name:'SVG'})).toBeEnabled() })
it('clears preview when input is empty', async () => { render(<QR pt/>); await screen.findByRole('img'); fireEvent.change(screen.getByRole('textbox',{name:'Texto ou URL'}),{target:{value:''}}); expect(screen.queryByRole('img')).not.toBeInTheDocument(); expect(screen.getByRole('button',{name:'PNG'})).toBeDisabled() })
it('passes size to generator', async () => { render(<QR pt/>); fireEvent.change(screen.getByRole('combobox',{name:'Tamanho'}),{target:{value:'512'}}); await waitFor(() => expect(QRCode.toDataURL).toHaveBeenCalledWith(expect.any(String),expect.objectContaining({width:512}))) })
it('handles generation error', async () => { vi.mocked(QRCode.toDataURL).mockRejectedValue(new Error('test')); render(<QR pt/>); expect(await screen.findByRole('alert')).toHaveTextContent('Não foi possível gerar') })

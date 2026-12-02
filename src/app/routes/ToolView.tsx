import { lazy, Suspense } from 'react'
import ToolErrorBoundary from './ToolErrorBoundary'
const Converter = lazy(() => import('../../features/converters/Converter'))
const JsonFormatter = lazy(() => import('../../features/json/JsonFormatter'))

const Encoder = lazy(() => import('../../features/encoders/Encoder'))
const Generator = lazy(() => import('../../features/generators/Generator'))
const ColorConverter = lazy(() => import('../../features/color/ColorConverter'))

const Timestamp = lazy(() => import('../../features/extra/Timestamp'))
const Markdown = lazy(() => import('../../features/extra/Markdown'))
const QR = lazy(() => import('../../features/extra/QR'))
import '../../features/extra/extra.css'

import type { ToolId } from '../../core/registry/catalog'
export default function ToolView({active,pt}:{active:ToolId;pt:boolean}) { return <section className="dt-content"><a href="#/">← {pt?'Voltar ao dashboard':'Back to dashboard'}</a><ToolErrorBoundary key={active} pt={pt}><Suspense fallback={<p role="status">{pt ? 'Carregando ferramenta…' : 'Loading tool…'}</p>}>{active === 'timestamp' ? <Timestamp pt={pt}/> : active === 'markdown' ? <Markdown pt={pt}/> : active === 'qr' ? <QR pt={pt}/> : active === 'color' ? <ColorConverter pt={pt}/> : active === 'json' ? <JsonFormatter pt={pt}/> : active === 'uuid' || active === 'password' ? <Generator key={active} pt={pt} kind={active}/> : active === 'base64' || active === 'url' ? <Encoder key={active} pt={pt} kind={active === 'base64' ? 'base64' : 'url'}/> : <Converter key={active} kind={active} pt={pt}/>}</Suspense></ToolErrorBoundary></section> }

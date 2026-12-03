import { navigate, categoryHref } from '../../core/navigation/routes'
import { lazy, Suspense } from 'react'
import ToolErrorBoundary from './ToolErrorBoundary'
const Network = lazy(() => import('../../features/network/Network'))
const Developer = lazy(() => import('../../features/developer/Developer'))
const Security = lazy(() => import('../../features/security/Security'))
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
export default function ToolView({active,pt}:{active:ToolId;pt:boolean}) { return <section className="dt-content"><a href={categoryHref('main')} onClick={event=>{if(!event.ctrlKey&&!event.metaKey&&!event.shiftKey&&!event.altKey&&event.button===0){event.preventDefault();navigate(categoryHref('main'))}}}>← {pt?'Voltar ao dashboard':'Back to dashboard'}</a><ToolErrorBoundary key={active} pt={pt}><Suspense fallback={<p role="status">{pt ? 'Carregando ferramenta…' : 'Loading tool…'}</p>}>{active === 'timestamp' ? <Timestamp pt={pt}/> : active === 'markdown' ? <Markdown pt={pt}/> : active === 'qr' ? <QR pt={pt}/> : active === 'color' ? <ColorConverter pt={pt}/> : active === 'json' ? <JsonFormatter pt={pt}/> : active === 'uuid' || active === 'password' ? <Generator key={active} pt={pt} kind={active}/> : active === 'base64' || active === 'url' ? <Encoder key={active} pt={pt} kind={active === 'base64' ? 'base64' : 'url'}/> : active === 'hash' || active === 'jwt' || active === 'aes' || active === 'password-strength' || active === 'checksum' || active === 'html-entity' ? <Security key={active} kind={active} pt={pt}/> : active === 'regex' || active === 'diff' || active === 'case' || active === 'cron' || active === 'schema' || active === 'json-ts' || active === 'curl' || active === 'git' || active === 'tree' || active === 'mock' ? <Developer key={active} kind={active} pt={pt}/> : active === 'subnet' || active === 'url-parser' || active === 'compose' || active === 'http-status' || active === 'env' || active === 'mac' ? <Network key={active} kind={active} pt={pt}/> : <Converter key={active} kind={active} pt={pt}/>}</Suspense></ToolErrorBoundary></section> }

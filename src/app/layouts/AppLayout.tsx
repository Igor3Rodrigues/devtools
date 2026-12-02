import type { ReactNode } from 'react'
export default function AppLayout({theme,pt,sidebar,header,children}:{theme:string;pt:boolean;sidebar:ReactNode;header:ReactNode;children:ReactNode}) {
return <div className="dt-shell" data-theme={theme}><a className="dt-skip" href="#dt-main-content" onClick={event=>{event.preventDefault();document.getElementById('dt-main-content')?.focus()}}>{pt?'Pular para o conteúdo':'Skip to content'}</a>{sidebar}<div className="dt-main">{header}<main id="dt-main-content" tabIndex={-1}>{children}</main></div></div>
}

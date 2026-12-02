import type { ReactNode } from 'react'
export default function AppLayout({theme,sidebar,header,children}:{theme:string;sidebar:ReactNode;header:ReactNode;children:ReactNode}) {
return <div className="dt-shell" data-theme={theme}>{sidebar}<main className="dt-main">{header}{children}</main></div>
}

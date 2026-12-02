import { Component, type ReactNode } from 'react'

type Props = { pt: boolean; children: ReactNode }
type State = { failed: boolean }

export default class ToolErrorBoundary extends Component<Props, State> {
  state: State = { failed: false }

  static getDerivedStateFromError(): State {
    return { failed: true }
  }

  render() {
    if (!this.state.failed) return this.props.children
    const { pt } = this.props
    return <div role="alert">
      <p>{pt ? 'Não foi possível carregar a ferramenta.' : 'Could not load the tool.'}</p>
      <button type="button" onClick={() => window.location.reload()}>
        {pt ? 'Recarregar página' : 'Reload page'}
      </button>
    </div>
  }
}

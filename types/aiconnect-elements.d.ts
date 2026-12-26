// JSX typing for the TensorPass AI Connect custom elements used in components/AskMyWork.tsx.
import type { DetailedHTMLProps, HTMLAttributes } from 'react'

type AiconnectChatAttributes = DetailedHTMLProps<HTMLAttributes<HTMLElement>, HTMLElement> & {
  variant?: 'inline' | 'panel' | 'popup' | 'page'
  mcp?: string
  heading?: string
  intro?: string
  placeholder?: string
  system?: string
  suggestions?: string
  'tool-labels'?: string
  credit?: string
}

declare global {
  namespace JSX {
    interface IntrinsicElements {
      'aiconnect-chat': AiconnectChatAttributes
    }
  }
}

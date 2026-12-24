const Icon = ({ children }) => (
  <svg className="icon" viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor"
    strokeWidth="1.5" strokeLinecap="square" aria-hidden="true">{children}</svg>
)

export const SearchIcon = () => <Icon><circle cx="6.75" cy="6.75" r="4.25" /><path d="M10.2 10.2 14 14" /></Icon>
export const CopyIcon = () => <Icon><path d="M5.5 5.5h8v8h-8z" /><path d="M10.5 3V2.5h-8v8H3" /></Icon>
export const CheckIcon = () => <Icon><path d="m3 8.5 3.2 3.2L13 4.8" /></Icon>
export const DownIcon = () => <Icon><path d="m4 6 4 4 4-4" /></Icon>

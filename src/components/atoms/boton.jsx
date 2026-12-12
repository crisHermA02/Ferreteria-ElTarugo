export function Boton(props) {
  const variant = props.variant ?? 'primary'
  const type = props.type ?? 'button'
  const disabled = props.disabled ?? false
  const clases = ['btn', `btn-${variant}`, props.size && `btn-${props.size}`, props.className].filter(Boolean).join(' ')

  return (
    <button type={type} className={clases} onClick={props.onClick} disabled={disabled}>
      {props.children}
    </button>
  )
}

export default Boton;

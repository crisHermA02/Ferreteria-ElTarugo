export const CLAVE_PEDIDO_EN_PAGO = 'pedido_en_pago'

export function redirigirAWebpay({ url, token }) {
  const formulario = document.createElement('form')
  formulario.method = 'POST'
  formulario.action = url

  const campo = document.createElement('input')
  campo.type = 'hidden'
  campo.name = 'token_ws'
  campo.value = token

  formulario.appendChild(campo)
  document.body.appendChild(formulario)
  formulario.submit()
}

const TIPOS_PAGO = {
  VD: 'Débito',
  VP: 'Prepago',
  VN: 'Crédito sin cuotas',
  VC: 'Crédito en cuotas',
  SI: 'Crédito, 3 cuotas sin interés',
  S2: 'Crédito, 2 cuotas sin interés',
  NC: 'Crédito, cuotas sin interés',
}

export const nombreTipoPago = (codigo) => TIPOS_PAGO[codigo] || codigo || 'No informado'

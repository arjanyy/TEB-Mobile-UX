const invoices = [
  { supplier: 'Letra Studio', ref: 'F-104', cents: 32000 },
  { supplier: 'Print Lab', ref: 'F-208', cents: 14550 }
]
const balance = 248000
const euro = cents => (cents / 100).toFixed(2).replace('.', ',') + ' €'
const panel = document.querySelector('#flow')
let selected = 0

function draw(step) {
  const item = invoices[selected]
  const review = step === 2
  const rows = invoices.map((invoice, i) =>
    `<button data-invoice="${i}" aria-pressed="${selected === i}">
      <span>${invoice.supplier}<br><small>${invoice.ref}</small></span>
      <b>${euro(invoice.cents)}</b></button>`).join('')
  panel.innerHTML = `<div class="progress" aria-label="Hapi ${step} nga 3">
    ${[1,2,3].map(n=>`<i class="${n<=step?'on':''}"></i>`).join('')}</div>` +
    (step === 1 ? `
      <div class="balance">Bilanci shembull<strong>${euro(balance)}</strong></div>
      <h3>Zgjidh faturën</h3>${rows}
      <button id="review" class="action">Rishiko pagesën →</button>` : `
      ${review?'':'<div class="check">✓</div>'}
      <h3>${review?'Kontrollo të dhënat':'Simulim i përfunduar'}</h3>
      <div class="details">
        <p>Furnitori <b>${item.supplier}</b></p><p>Fatura <b>${item.ref}</b></p>
        <p>Shuma <b>${euro(item.cents)}</b></p>
        <p>Mbeten <b>${euro(balance-item.cents)}</b></p>
      </div>
      ${review ? '<button class="action" id="finish">Konfirmo simulimin</button><button id="back">← Ndrysho faturën</button>'
        : '<p>Nuk është dërguar asnjë pagesë.</p><button class="action" id="reset">Provo përsëri</button>'}`)
}
panel.onclick = event => {
  const button = event.target.closest('button')
  if (!button) return
  if (button.hasAttribute('data-invoice')) {
    selected = Number(button.dataset.invoice)
    panel.querySelectorAll('[data-invoice]').forEach((b,i)=>b.setAttribute('aria-pressed',i===selected))
    return
  }
  if(button.id === 'reset') selected = 0
  draw(button.id==='review' ? 2 : button.id==='finish' ? 3 : 1)
  document.querySelector('#device').focus({preventScroll:true})
}
draw(1)

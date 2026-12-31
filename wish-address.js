// "Is my web address still free?" Use: <wish-address></wish-address> plus wish-address.css.
// It follows <html lang> (en, de, fr, lb) and asks tools/address-check/server.py.
// Another server address: <wish-address api="https://…/api/address">.
(() => {
const TEXT = {
 en: { label: 'Is your web address still free?', hint: 'mybakery.lu', go: 'Check', wait: 'Checking…', free: 'Looks free', taken: 'Taken', blocked: 'Not available', unknown: 'Not sure',
  look: 'Check it at the registry', bad: 'Please type 3 to 63 letters, numbers or hyphens.', busy: 'That was a lot of checks. Please try again in a minute.', down: 'The check isn’t working right now, so I can’t tell. Please try again later.',
  other: 'I can’t check .{} here. These are the endings I can check:', done: 'Results for {}', note: 'This check doesn’t reserve the address. Whether you can have it is only certain once it’s registered. The name you type is sent to the registries.' },
 de: { label: 'Ist Ihre Webadresse noch frei?', hint: 'meinebaeckerei.lu', go: 'Prüfen', wait: 'Wird geprüft …', free: 'Sieht frei aus', taken: 'Vergeben', blocked: 'Nicht verfügbar', unknown: 'Nicht sicher',
  look: 'Bei der Registrierungsstelle prüfen', bad: 'Bitte 3 bis 63 Buchstaben, Ziffern oder Bindestriche eingeben.', busy: 'Das waren viele Abfragen. Bitte versuchen Sie es in einer Minute noch einmal.', down: 'Die Prüfung funktioniert gerade nicht, deshalb kann ich nichts dazu sagen. Bitte versuchen Sie es später noch einmal.',
  other: '.{} kann ich hier nicht prüfen. Diese Endungen kann ich prüfen:', done: 'Ergebnisse für {}', note: 'Diese Prüfung reserviert die Adresse nicht. Ob Sie sie bekommen, ist erst mit der Registrierung sicher. Der eingegebene Name wird an die Registrierungsstellen gesendet.' },
 fr: { label: 'Votre adresse web est-elle encore libre ?', hint: 'maboulangerie.lu', go: 'Vérifier', wait: 'Vérification…', free: 'Semble libre', taken: 'Déjà prise', blocked: 'Non disponible', unknown: 'Pas certain',
  look: 'Vérifier auprès du registre', bad: 'Saisissez 3 à 63 lettres, chiffres ou tirets.', busy: 'Cela fait beaucoup de vérifications. Réessayez dans une minute.', down: 'La vérification ne fonctionne pas pour le moment, je ne peux donc rien affirmer. Réessayez plus tard.',
  other: 'Je ne peux pas vérifier .{} ici. Voici les extensions que je peux vérifier :', done: 'Résultats pour {}', note: 'Cette vérification ne réserve pas l’adresse. Seul l’enregistrement garantit que vous pouvez l’obtenir. Le nom saisi est envoyé aux registres.' },
 lb: { label: 'Ass Är Webadress nach fräi?', hint: 'mengbaeckerei.lu', go: 'Kucken', wait: 'Gëtt gekuckt …', free: 'Gesäit fräi aus', taken: 'Scho verginn', blocked: 'Net disponibel', unknown: 'Net sécher',
  look: 'Beim Registre nokucken', bad: 'Gitt w.e.g. 3 bis 63 Buschtawen, Zifferen oder Bindestrécher an.', busy: 'Dat ware vill Ufroen. Probéiert w.e.g. an enger Minutt nach eng Kéier.', down: 'D’Kontroll geet grad net, dofir kann ech näischt dozou soen. Probéiert w.e.g. méi spéit nach eng Kéier.',
  other: '.{} kann ech hei net kucken. Dës Endunge kann ech kucken:', done: 'Resultater fir {}', note: 'Dës Kontroll reservéiert d’Adress net. Ob Dir se kritt, ass eréischt mat der Registréierung sécher. Den Numm, deen Dir agitt, gëtt un d’Registrë geschéckt.' }
}
const REGISTRY = { lu: 'https://dns.lu/en/domains/availability', com: 'https://lookup.icann.org/', eu: 'https://eurid.eu/', de: 'https://www.denic.de/en/', fr: 'https://www.afnic.fr/en/', be: 'https://www.dnsbelgium.be/en' }

// "https://www.My-Bakery.lu/menu" and "Bäckerei Müller" become {name, ending}
function read(typed) {
 let s = typed.trim().toLowerCase().replace(/ß/g, 'ss').replace(/œ/g, 'oe').replace(/æ/g, 'ae').replace(/[äöü]|[aou]\u0308/g, c => c.normalize('NFC')).replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').normalize('NFD').replace(/[\u0300-\u036f]/g, '')
 s = s.replace(/^[a-z]+:\/\//, '').replace(/^.*@/, '').replace(/[/?#:].*$/, '').replace(/^www\./, '').replace(/\.+$/, '')
 let ending = ''
 if (!/\s/.test(s) && s.includes('.')) {
  const parts = s.split('.')
  ending = parts.pop()
  s = ending in REGISTRY ? parts.pop() : parts[0]
 }
 return { name: s.replace(/&/g, '-').replace(/[\s.'’]+/g, '').replace(/^-+|-+$/g, ''), ending }
}

class WishAddress extends HTMLElement {
 connectedCallback() {
  if (!this.form) this.build()
  this.watch = new MutationObserver(() => this.paint())
  this.watch.observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] })
  this.paint()
 }
 disconnectedCallback() { this.watch.disconnect() }
 build() {
  const id = 'wish-' + Math.random().toString(36).slice(2, 8)
  this.dataset.keep = ''                    // the homepage's own translator leaves it alone
  this.innerHTML = `<form novalidate><label for="${id}"></label><div class="wish-row"><input id="${id}" name="address" type="text" maxlength="100" autocapitalize="none" autocomplete="off" spellcheck="false" inputmode="url"><button></button></div><p class="wish-say" role="status"></p><ul hidden></ul><small></small></form>`
  this.form = this.firstElementChild
  this.input = this.querySelector('input'); this.say = this.querySelector('.wish-say'); this.list = this.querySelector('ul')
  this.form.onsubmit = e => { e.preventDefault(); this.check() }
 }
 paint() {
  const t = TEXT[document.documentElement.lang.split('-')[0]] || TEXT.en, m = this.message, button = this.querySelector('button')
  this.querySelector('label').textContent = t.label
  this.querySelector('small').textContent = t.note
  this.input.placeholder = t.hint
  button.textContent = this.busy ? t.wait : t.go
  button.setAttribute('aria-disabled', String(!!this.busy))
  this.say.textContent = m ? t[m[0]].replace('{}', m[1] || '') : ''
  this.input.setAttribute('aria-invalid', String(m?.[0] === 'bad'))
  this.list.hidden = !this.results
  this.list.replaceChildren(...(this.results || []).map(({ domain, state }) => {
   const li = document.createElement('li'), b = document.createElement('b'), span = document.createElement('span')
   if (!['free', 'taken', 'blocked'].includes(state)) state = 'unknown'
   li.className = state; b.textContent = domain; span.textContent = t[state]; li.append(b, span)
   if (state === 'unknown') {
    const a = document.createElement('a')
    a.href = REGISTRY[domain.split('.').pop()] || 'https://lookup.icann.org/'; a.target = '_blank'; a.rel = 'noopener'
    a.textContent = t.look + ' ↗'; li.append(a)
   }
   return li
  }))
 }
 async check() {
  if (this.busy) return
  const { name, ending } = read(this.input.value)
  this.results = null
  if (!/^(?!..--)[a-z0-9][a-z0-9-]{1,61}[a-z0-9]$/.test(name)) { this.message = ['bad']; this.paint(); this.input.focus(); return }
  this.busy = true; this.message = null; this.paint()
  try {
   const r = await fetch((this.getAttribute('api') || '/api/address') + '?name=' + name, { credentials: 'omit', signal: AbortSignal.timeout(15000) })
   if (r.status === 429) this.message = ['busy']
   else {
    const found = r.ok && (await r.json()).results
    if (!Array.isArray(found) || !found.length) throw 0
    this.results = found.filter(x => x.domain.endsWith('.' + ending)).concat(found.filter(x => !x.domain.endsWith('.' + ending)))
    this.message = ending && !(ending in REGISTRY) ? ['other', ending] : ['done', name]
   }
  } catch { this.results = null; this.message = ['down'] }
  this.busy = false; this.paint()
 }
}
customElements.define('wish-address', WishAddress)
})()

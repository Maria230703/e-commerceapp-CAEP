import { DomTranslator } from './dom-translator';

describe('DomTranslator', () => {
  let root: HTMLElement;
  let translator: DomTranslator;

  const settle = () => new Promise<void>((resolve) => setTimeout(resolve, 20));

  beforeEach(() => {
    root = document.createElement('div');
    root.innerHTML = `
      <h2 data-test="title">Compra il look</h2>
      <button data-test="add" aria-label="Aggiungi: Vaso Duna" title="Copia codice">Aggiungi</button>
      <input data-test="search" placeholder="Es. lampada, vaso..." />
      <img data-test="photo" alt="Angolo soggiorno" />
      <p data-test="name">Vaso Duna</p>
      <p data-test="description">Ceramica smaltata a mano con finitura opaca.</p>
      <p data-test="unknown">Una frase che il dizionario non conosce.</p>
      <script data-test="script">var x = 'Aggiungi';</script>`;
    document.body.appendChild(root);
    translator = new DomTranslator(root);
    translator.start('ita');
  });

  afterEach(() => {
    translator.stop();
    root.remove();
  });

  const text = (test: string) => root.querySelector(`[data-test="${test}"]`)!.textContent!.trim();
  const attr = (test: string, name: string) => root.querySelector(`[data-test="${test}"]`)!.getAttribute(name);

  // §REQ:LNGG-STT-8DN3DY
  it('translates texts, placeholders, aria-label, alt and title of the page at once', () => {
    translator.setLanguage('eng');

    expect(text('title')).toBe('Shop the look');
    expect(text('add')).toBe('Add');
    expect(attr('add', 'aria-label')).toBe('Add: Vaso Duna');
    expect(attr('add', 'title')).toBe('Copy code');
    expect(attr('search', 'placeholder')).toBe('E.g. lamp, vase...');
    expect(attr('photo', 'alt')).toBe('Living corner');
  });

  // §REQ:LNGG-STT-8DN3DY
  it('translates into Spanish and goes back to Italian with the original texts', () => {
    translator.setLanguage('esp');
    expect(text('title')).toBe('Compra el look');
    expect(text('add')).toBe('Añadir');

    translator.setLanguage('ita');

    expect(text('title')).toBe('Compra il look');
    expect(text('add')).toBe('Aggiungi');
    expect(attr('add', 'aria-label')).toBe('Aggiungi: Vaso Duna');
    expect(attr('search', 'placeholder')).toBe('Es. lampada, vaso...');
  });

  // §REQ:LNGG-STT-4GTG63
  it('leaves the product name unchanged and translates its description', () => {
    translator.setLanguage('eng');

    expect(text('name')).toBe('Vaso Duna');
    expect(text('description')).toBe('Hand-glazed ceramic with a matt finish.');
  });

  // §REQ:LNGG-STT-3QZFSC
  it('leaves a text without a translation as received', () => {
    translator.setLanguage('eng');

    expect(text('unknown')).toBe('Una frase che il dizionario non conosce.');
  });

  // §REQ:LNGG-STT-84QFZY
  it('translates what appears afterwards: a new element and a text the page rewrites', async () => {
    translator.setLanguage('eng');
    const later = document.createElement('button');
    later.setAttribute('data-test', 'later');
    later.textContent = 'Aggiunto';
    root.appendChild(later);
    root.querySelector('[data-test="title"]')!.firstChild!.nodeValue = 'Aggiungi';
    await settle();

    expect(text('later')).toBe('Added');
    expect(text('title')).toBe('Add');
  });

  // §REQ:LNGG-STT-84QFZY
  it('switches back to Italian for a text the page rewrote while in another language', async () => {
    translator.setLanguage('eng');
    root.querySelector('[data-test="title"]')!.firstChild!.nodeValue = 'Aggiunto';
    await settle();

    translator.setLanguage('ita');

    expect(text('title')).toBe('Aggiunto');
  });

  // §REQ:LNGG-STT-84QFZY
  it('does not touch the page when the language does not change and does not loop on its own changes', async () => {
    translator.setLanguage('eng');
    await settle();
    const before = root.innerHTML;

    await settle();

    expect(root.innerHTML).toBe(before);
  });

  // §REQ:LNGG-STT-8DN3DY
  it('does not translate the code of a script', () => {
    translator.setLanguage('eng');

    expect(root.querySelector('[data-test="script"]')!.textContent).toBe("var x = 'Aggiungi';");
  });
});

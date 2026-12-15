import { translate, type Language } from './translator';

const ATTRIBUTES = ['placeholder', 'aria-label', 'alt', 'title'] as const;
const SKIPPED = new Set(['SCRIPT', 'STYLE', 'NOSCRIPT', 'TEMPLATE']);

interface Written {
  original: string;
  written: string;
}

/**
 * §REQ:LNGG-STT-8DN3DY Translates every text of the page, and its placeholder, aria-label, alt and title, with the dictionary.
 * §REQ:LNGG-STT-84QFZY It follows what the page adds or rewrites afterwards; the original (Italian) text of each node is kept,
 * so going back to Italian restores it, and what it writes itself is recognised and not translated again (no loop).
 */
export class DomTranslator {
  private language: Language = 'ita';
  private observer?: MutationObserver;
  private readonly texts = new WeakMap<Node, Written>();
  private readonly attributes = new WeakMap<Element, Map<string, Written>>();

  constructor(private readonly root: Node) {}

  start(language: Language): void {
    this.language = language;
    this.observer = new MutationObserver((records) => this.onMutations(records));
    this.observer.observe(this.root, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: [...ATTRIBUTES] });
    this.processTree(this.root);
  }

  stop(): void {
    this.observer?.disconnect();
    this.observer = undefined;
  }

  setLanguage(language: Language): void {
    if (language === this.language) return;
    this.language = language;
    this.processTree(this.root);
  }

  private onMutations(records: MutationRecord[]): void {
    for (const record of records) {
      if (record.type === 'characterData') this.processText(record.target);
      else if (record.type === 'attributes') this.processAttribute(record.target as Element, record.attributeName!);
      else record.addedNodes.forEach((node) => this.processTree(node));
    }
  }

  private processTree(node: Node): void {
    if (node.nodeType === Node.TEXT_NODE) {
      this.processText(node);
      return;
    }
    if (node.nodeType !== Node.ELEMENT_NODE && node.nodeType !== Node.DOCUMENT_FRAGMENT_NODE) return;
    if (node instanceof Element) {
      if (SKIPPED.has(node.tagName)) return;
      for (const name of ATTRIBUTES) this.processAttribute(node, name);
    }
    node.childNodes.forEach((child) => this.processTree(child));
  }

  private processText(node: Node): void {
    const parent = node.parentElement;
    if (!parent || SKIPPED.has(parent.tagName)) return;
    const current = node.nodeValue ?? '';
    const known = this.texts.get(node);
    // What the page wrote is a new original; what this class wrote is left as it is.
    const original = known && known.written === current ? known.original : current;
    const target = translate(original, this.language);
    if (target === current) {
      if (known && target === original) this.texts.delete(node);
      return;
    }
    this.texts.set(node, { original, written: target });
    node.nodeValue = target;
  }

  private processAttribute(element: Element, name: string): void {
    if (SKIPPED.has(element.tagName) || !element.hasAttribute(name)) return;
    const current = element.getAttribute(name) ?? '';
    const map = this.attributes.get(element) ?? new Map<string, Written>();
    const known = map.get(name);
    const original = known && known.written === current ? known.original : current;
    const target = translate(original, this.language);
    if (target === current) {
      if (known && target === original) map.delete(name);
      return;
    }
    map.set(name, { original, written: target });
    this.attributes.set(element, map);
    element.setAttribute(name, target);
  }
}

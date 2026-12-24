// rehype-url-text: a link whose whole text is one http(s) URL shows the address without the scheme
// (see lib/url-text.ts). The href is untouched.

import type { Root } from 'hast';
import { visit } from 'unist-util-visit';
import { toString } from 'hast-util-to-string';
import { urlText } from './url-text';

const FULL_URL = /^https?:\/\/\S+$/i;

export default function rehypeUrlText() {
  return (tree: Root): void => {
    visit(tree, 'element', (node) => {
      if (node.tagName !== 'a') return;
      const text = toString(node).trim();
      if (!FULL_URL.test(text)) return;
      node.children = [{ type: 'text', value: urlText(text) }];
    });
  };
}

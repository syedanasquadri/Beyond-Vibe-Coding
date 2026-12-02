import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { visit } from 'unist-util-visit';

const GITHUB_ALERT_MAP = {
  NOTE: 'note',
  TIP: 'tip',
  IMPORTANT: 'info',
  WARNING: 'warning',
  CAUTION: 'danger',
};

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = path.resolve(__dirname, '../../..');
const ROOT_README = path.resolve(REPO_ROOT, 'README.md');

function getPlainText(node) {
  if (!node) return '';
  if (typeof node.value === 'string') return node.value;
  if (Array.isArray(node.children)) {
    return node.children.map(getPlainText).join('');
  }
  return '';
}

function isGitHubBreadcrumbParagraph(node) {
  if (!node || node.type !== 'paragraph' || !Array.isArray(node.children)) {
    return false;
  }
  const text = getPlainText(node).trim();
  return text.startsWith('Handbook Home') && text.includes('·');
}

function isShieldsBadgeParagraph(node) {
  if (!node || node.type !== 'paragraph' || !Array.isArray(node.children)) {
    return false;
  }
  const meaningful = node.children.filter(
    (c) => !(c.type === 'text' && !c.value.trim())
  );
  if (meaningful.length === 0) return false;
  return meaningful.every(
    (c) =>
      c.type === 'image' &&
      typeof c.url === 'string' &&
      c.url.includes('img.shields.io')
  );
}

function isFooterNavTable(node) {
  if (!node || node.type !== 'table' || !Array.isArray(node.children) || node.children.length === 0) {
    return false;
  }
  const headerRow = node.children[0];
  if (!headerRow || !Array.isArray(headerRow.children)) return false;
  const headers = headerRow.children.map((cell) => getPlainText(cell).trim());
  return (
    headers.length === 3 &&
    headers[0] === 'Previous' &&
    headers[1] === 'Curriculum' &&
    headers[2] === 'Next'
  );
}

export default function remarkGithubHandbook() {
  return (tree, file) => {
    const filePath = file?.path || file?.history?.[0];

    // 1. Clean top GitHub-only breadcrumbs, badge rows, and trailing nav tables
    if (Array.isArray(tree.children) && tree.children.length > 0) {
      // Remove leading GitHub breadcrumb + optional hr before H1
      if (isGitHubBreadcrumbParagraph(tree.children[0])) {
        tree.children.shift();
        if (tree.children[0]?.type === 'thematicBreak') {
          tree.children.shift();
        }
      }

      // Remove badge-only paragraph right after H1
      const h1Index = tree.children.findIndex(
        (n) => n.type === 'heading' && n.depth === 1
      );
      if (h1Index !== -1 && isShieldsBadgeParagraph(tree.children[h1Index + 1])) {
        tree.children.splice(h1Index + 1, 1);
      }

      // Remove trailing GitHub Previous | Curriculum | Next table
      const lastIdx = tree.children.length - 1;
      if (lastIdx >= 0 && isFooterNavTable(tree.children[lastIdx])) {
        tree.children.pop();
      }
    }

    // 2. Rewrite links pointing to root README.md -> '/'
    if (filePath) {
      visit(tree, 'link', (node) => {
        if (!node.url || node.url.startsWith('http') || node.url.startsWith('#') || node.url.startsWith('mailto:')) {
          return;
        }
        const [rawPath, hash] = node.url.split('#');
        if (!rawPath) return;
        const resolved = path.resolve(path.dirname(filePath), rawPath);
        if (resolved === ROOT_README) {
          node.url = hash ? `/#${hash}` : '/';
        }
      });
    }

    // 3. Transform GitHub Alerts (> [!TIP], > [!IMPORTANT], etc.) into Docusaurus containerDirective
    visit(tree, 'blockquote', (node, index, parent) => {
      if (!parent || typeof index !== 'number' || !Array.isArray(node.children) || node.children.length === 0) {
        return;
      }
      const firstPara = node.children[0];
      if (!firstPara || firstPara.type !== 'paragraph' || !Array.isArray(firstPara.children) || firstPara.children.length === 0) {
        return;
      }
      const firstChild = firstPara.children[0];
      if (!firstChild || firstChild.type !== 'text') return;

      const match = firstChild.value.match(/^\[!(NOTE|TIP|IMPORTANT|WARNING|CAUTION)\](?:\s*\n?|\s+)?/);
      if (!match) return;

      const alertKind = GITHUB_ALERT_MAP[match[1]];
      firstChild.value = firstChild.value.slice(match[0].length);
      if (!firstChild.value) {
        firstPara.children.shift();
      }
      if (firstPara.children[0]?.type === 'break') {
        firstPara.children.shift();
      }
      if (firstPara.children.length === 0) {
        node.children.shift();
      }

      parent.children[index] = {
        type: 'containerDirective',
        name: alertKind,
        attributes: {},
        children: node.children,
      };
    });
  };
}


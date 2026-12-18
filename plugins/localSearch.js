const {readFile} = require('node:fs/promises');
const path = require('node:path');

// Keep command examples and flags searchable without indexing MDX or front matter.
function plainText(markdown) {
  return markdown
    .replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n/, '')
    .replace(/^(?:import |\s*```|:::|# ).*$/gm, '')
    .replace(/<!--[\s\S]*?-->|<\/?[A-Za-z][^>]*>|\{#[^}]+\}/g, '')
    .replace(/!?\[([^\]]*)\]\([^)]+\)/g, '$1')
    .replace(/^[#➤\s]+|[`*]/gm, '')
    .replace(/\s+/g, ' ')
    .trim();
}

module.exports = function localSearch({siteDir}) {
  return {
    name: 'gowall-search',
    async allContentLoaded({allContent, actions}) {
      const {loadedVersions} = allContent['docusaurus-plugin-content-docs'].default;
      const {blogPosts} = allContent['docusaurus-plugin-content-blog'].default;
      const pages = [
        ...loadedVersions.flatMap(version => version.docs),
        ...blogPosts.map(post => post.metadata),
      ].filter(page => !page.draft && !page.unlisted);

      const index = await Promise.all(pages.map(async ({source, title, permalink}) => {
        const markdown = await readFile(path.resolve(siteDir, source.replace(/^@site\//, '')), 'utf8');
        return {title, permalink, text: plainText(markdown)};
      }));
      await actions.createData('index.json', JSON.stringify(index));
    },
  };
};

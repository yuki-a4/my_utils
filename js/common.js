// Common JavaScript for My Utils

// Tool definitions
const tools = [
  {
    id: 'diff',
    name: 'Text Diff',
    description: '2つのテキストを比較して差分を表示',
    icon: '📝',
    path: '/tools/diff/'
  },
  {
    id: 'image-resize',
    name: 'Image Resize',
    description: '画像のサイズを変更してダウンロード',
    icon: '🖼️',
    path: '/tools/image-resize/'
  },
  {
    id: 'json-formatter',
    name: 'JSON Formatter',
    description: 'JSONを整形・圧縮・検証',
    icon: '{ }',
    path: '/tools/json-formatter/'
  }
];

// Get base path for GitHub Pages compatibility
function getBasePath() {
  const path = window.location.pathname;
  // Check if we're on GitHub Pages (path starts with /repo-name/)
  const match = path.match(/^\/[^\/]+\//);
  if (match && !path.startsWith('/tools/')) {
    return match[0].slice(0, -1); // Remove trailing slash
  }
  // Check if we're in a subdirectory (tools page)
  if (path.includes('/tools/')) {
    const basePath = path.split('/tools/')[0];
    return basePath || '';
  }
  return '';
}

// Create header HTML
function createHeader(currentToolId = null) {
  const basePath = getBasePath();

  const navLinks = tools.map(tool => {
    const isActive = tool.id === currentToolId;
    return `<a href="${basePath}${tool.path}" ${isActive ? 'style="color: var(--primary-color);"' : ''}>${tool.name}</a>`;
  }).join('');

  return `
    <header class="header">
      <div class="header-content">
        <h1><a href="${basePath}/">My Utils</a></h1>
        <nav class="nav">
          ${navLinks}
        </nav>
      </div>
    </header>
  `;
}

// Insert header into page
function initHeader(currentToolId = null) {
  const headerHtml = createHeader(currentToolId);
  document.body.insertAdjacentHTML('afterbegin', headerHtml);
}

// Get tools list
function getTools() {
  return tools;
}

// Export for use in other files
window.MyUtils = {
  initHeader,
  getTools,
  getBasePath
};

(function () {
  const defaults = JSON.parse(JSON.stringify(window.DOLLISH_CMS_DEFAULTS || {}));
  let data = load();
  const editor = document.getElementById('editor');
  const status = document.getElementById('status');

  function load() {
    try {
      return Object.assign({}, defaults, JSON.parse(localStorage.getItem('dollishCmsData') || '{}'));
    } catch (error) {
      return JSON.parse(JSON.stringify(defaults));
    }
  }

  function escapeHtml(value) {
    return String(value ?? '').replace(/[&<>"']/g, (character) =>
      ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[character],
    );
  }

  function field(key, label, multiline = false) {
    const tag = multiline
      ? `<textarea id="${key}" data-key="${key}">${escapeHtml(data[key])}</textarea>`
      : `<input id="${key}" data-key="${key}" value="${escapeHtml(data[key])}">`;
    return `<div class="field ${multiline ? 'full' : ''}"><label for="${key}">${label}</label>${tag}</div>`;
  }

  function imageField(key, label, value) {
    return `<div class="field"><label for="${key}-url">${label}</label>
      <input id="${key}-url" data-image-url="${key}" value="${escapeHtml(value)}" placeholder="assets/photo.jpg or https://...">
      ${value ? `<img class="preview" data-preview="${key}" src="${escapeHtml(value)}" alt="${label} preview">` : ''}</div>`;
  }

  function renderList(type, fields) {
    const names = { services: 'Service', gallery: 'Gallery image', products: 'Product' };
    const host = document.getElementById(type);
    host.innerHTML = (data[type] || []).map((item, index) => `
      <div class="entry">
        <div class="entry-head"><strong>${names[type]} ${index + 1}</strong>
          <button type="button" class="remove" data-remove="${type}" data-index="${index}">Remove</button></div>
        <div class="grid">
          ${fields.map(([key, label]) => `<div class="field ${key === 'description' ? 'full' : ''}">
            <label>${label}</label>
            ${key === 'description'
              ? `<textarea data-list="${type}" data-index="${index}" data-field="${key}">${escapeHtml(item[key])}</textarea>`
              : `<input data-list="${type}" data-index="${index}" data-field="${key}" value="${escapeHtml(item[key])}">`}
          </div>`).join('')}
          ${type === 'services' ? `<div class="field"><label>Small label</label><input data-list="${type}" data-index="${index}" data-field="label" value="${escapeHtml(item.label)}"></div>` : ''}
          ${type === 'products' ? `<div class="field"><label>Display price</label><input data-list="${type}" data-index="${index}" data-field="price" value="${escapeHtml(item.price)}"></div>` : ''}
          ${imageField(`${type}.${index}.image`, 'Image', item.image)}
        </div>
      </div>`).join('');
  }

  function render() {
    editor.innerHTML = `
      <section class="card"><h2>Brand and homepage</h2><div class="grid">
        ${field('brand', 'Brand name')}
        ${field('tagline', 'Signature tagline')}
        ${field('heroEyebrow', 'Hero eyebrow')}
        ${field('heroTitle', 'Hero headline')}
        ${field('serviceArea', 'Service area')}
        ${field('whatsapp', 'WhatsApp (digits only)')}
        ${field('instagram', 'Instagram username')}
        ${field('tiktok', 'TikTok username')}
        ${field('snapchat', 'Snapchat username')}
        ${field('heroDescription', 'Hero description', true)}
        ${imageField('heroImage', 'Hero image', data.heroImage)}
        ${field('introTitle', 'Intro heading')}
        ${field('introDescription', 'Intro description', true)}
        ${field('shopTitle', 'Shop heading')}
        ${field('shopDescription', 'Shop description', true)}
        ${field('aboutTitle', 'About heading')}
        ${field('aboutDescription', 'About story', true)}
      </div></section>
      <section class="card"><h2>Services</h2><div id="services"></div>
        <button type="button" class="secondary" data-add="services">+ Add service</button></section>
      <section class="card"><h2>Portfolio gallery</h2><div id="gallery"></div>
        <button type="button" class="secondary" data-add="gallery">+ Add gallery image</button></section>
      <section class="card"><h2>Hair products</h2><div id="products"></div>
        <button type="button" class="secondary" data-add="products">+ Add product</button></section>`;

    renderList('services', [['title', 'Service name'], ['description', 'Description']]);
    renderList('gallery', [['caption', 'Caption']]);
    renderList('products', [['title', 'Product name'], ['description', 'Description']]);
  }

  function readInputs() {
    document.querySelectorAll('[data-key]').forEach((input) => {
      data[input.dataset.key] = input.value;
    });
    document.querySelectorAll('[data-list][data-field]').forEach((input) => {
      const items = data[input.dataset.list];
      if (items && items[Number(input.dataset.index)]) {
        items[Number(input.dataset.index)][input.dataset.field] = input.value;
      }
    });
    document.querySelectorAll('[data-image-url]').forEach((input) => {
      const parts = input.dataset.imageUrl.split('.');
      if (parts.length === 3) {
        const items = data[parts[0]];
        if (items && items[Number(parts[1])]) items[Number(parts[1])][parts[2]] = input.value;
      } else {
        data[input.dataset.imageUrl] = input.value;
      }
    });
  }

  function setStatus(message) {
    status.textContent = message;
  }

  document.getElementById('save').addEventListener('click', () => {
    readInputs();
    localStorage.setItem('dollishCmsData', JSON.stringify(data));
    setStatus('Saved on this device. Open the preview to see the changes.');
  });

  document.getElementById('download').addEventListener('click', () => {
    readInputs();
    const content = '/* Dollish Beauty CMS content */\nwindow.DOLLISH_CMS_DEFAULTS = ' +
      JSON.stringify(data, null, 2) + ';\n';
    const url = URL.createObjectURL(new Blob([content], { type: 'text/javascript' }));
    const link = document.createElement('a');
    link.href = url;
    link.download = 'cms-data.js';
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    setStatus('Downloaded cms-data.js. Replace the existing file to publish these changes.');
  });

  document.addEventListener('input', (event) => {
    const input = event.target;
    if (!input.matches('[data-image-url]')) return;
    let preview = document.querySelector(`[data-preview="${CSS.escape(input.dataset.imageUrl)}"]`);
    if (!preview) {
      preview = document.createElement('img');
      preview.className = 'preview';
      preview.dataset.preview = input.dataset.imageUrl;
      preview.alt = 'Image preview';
      input.after(preview);
    }
    preview.src = input.value;
  });

  document.addEventListener('click', (event) => {
    const add = event.target.closest('[data-add]');
    if (add) {
      readInputs();
      const type = add.dataset.add;
      const blank = type === 'services'
        ? { title: 'New service', description: 'Add a service description.', label: 'NEW / SERVICE', image: '', price: '' }
        : type === 'gallery'
          ? { caption: 'NEW LOOK', image: '' }
          : { title: 'New product', description: 'Add product details.', price: 'Enquire for price', image: '' };
      data[type].push(blank);
      render();
      return;
    }

    const remove = event.target.closest('[data-remove]');
    if (remove) {
      readInputs();
      data[remove.dataset.remove].splice(Number(remove.dataset.index), 1);
      render();
    }
  });

  render();
})();

(function () {
  const defaults = window.DOLLISH_CMS_DEFAULTS || {};
  const config = window.DOLLISH_CMS_CONFIG || {};
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));

  function localContent() {
    try {
      return Object.assign(
        {},
        defaults,
        JSON.parse(localStorage.getItem('dollishCmsData') || '{}'),
      );
    } catch (error) {
      console.error('Could not load saved Dollish Beauty preview content.', error);
      return defaults;
    }
  }

  function setText(element, value) {
    if (element && value != null) element.textContent = value;
  }

  function setImage(image, source, alt) {
    if (image && source) {
      image.src = source;
      if (alt) image.alt = alt;
    }
  }

  function applyContent(data) {
    const hero = $('.hero h1');
    if (hero && data.heroTitle) {
      const words = data.heroTitle.split(' ');
      const cut = Math.max(1, Math.ceil(words.length * 0.62));
      hero.replaceChildren(document.createTextNode(words.slice(0, cut).join(' ') + ' '));
      const emphasis = document.createElement('em');
      emphasis.textContent = words.slice(cut).join(' ');
      hero.append(emphasis);
    }
    setText($('.hero .eyebrow'), data.heroEyebrow);
    setText($('.hero-description'), data.heroDescription);
    setText(
      $('.hero-note span:last-child'),
      'Professional beauty services in ' + (data.serviceArea || 'Accra, Ghana'),
    );
    setImage($('.hero-visual img'), data.heroImage, 'Dollish Beauty makeup and hair portfolio');
    setText($('.intro h2'), data.introTitle);
    setText($('.intro-copy'), data.introDescription);
    setText($('.shop-heading h2'), data.shopTitle);
    setText($('.shop-heading p'), data.shopDescription);
    setText($('.about-copy h2'), data.aboutTitle);

    const aboutParagraphs = $$('.about-copy p:not(.eyebrow)');
    if (aboutParagraphs.length && data.aboutDescription) {
      const chunks = data.aboutDescription.split(/(?<=[.!?])\s+/);
      const midpoint = Math.ceil(chunks.length / 2);
      aboutParagraphs[0].textContent = chunks.slice(0, midpoint).join(' ');
      if (aboutParagraphs[1]) {
        aboutParagraphs[1].textContent = chunks.slice(midpoint).join(' ');
      }
    }

    $$('.brand-name').forEach((element) => setText(element, data.brand || 'Dollish Beauty'));
    $$('.footer-main > p').forEach((element) => setText(element, data.tagline));

    const whatsapp = (data.whatsapp || '233535889669').replace(/\D/g, '');
    $$('a[href*="wa.me/"]').forEach((anchor) => {
      const url = new URL(anchor.href);
      url.pathname = '/' + whatsapp;
      anchor.href = url.toString();
    });

    const instagram = $('a[href*="instagram.com/"]');
    if (instagram && data.instagram) {
      instagram.href = 'https://instagram.com/' + data.instagram.replace(/^@/, '');
    }
    const tiktok = $('a[href*="tiktok.com/@"]');
    if (tiktok && data.tiktok) {
      tiktok.href = 'https://tiktok.com/@' + data.tiktok.replace(/^@/, '');
    }

    const serviceGrid = $('.service-grid');
    if (serviceGrid && Array.isArray(data.services)) {
      serviceGrid.replaceChildren();
      data.services.forEach((item, index) => {
        const article = document.createElement('article');
        article.className = 'service-card' + (index === 0 ? ' service-makeup' : '');
        article.innerHTML =
          '<div class="service-image"><img loading="lazy"></div>' +
          '<div class="service-info"><span class="service-number"></span><h3></h3>' +
          '<span class="service-price"></span><p></p>' +
          '<a href="#book" class="text-link service-link">Enquire about service <span>↗</span></a></div>';
        setImage($('img', article), item.image, item.title);
        setText(
          $('.service-number', article),
          item.label || String(index + 1).padStart(2, '0') + ' / SERVICE',
        );
        setText($('h3', article), item.title);
        setText($('.service-price', article), item.price || '');
        setText($('p', article), item.description);
        const link = $('.service-link', article);
        link.dataset.service = item.title;
        link.firstChild.textContent = 'Enquire about ' + item.title.toLowerCase() + ' ';
        serviceGrid.append(article);
      });
    }

    const gallery = $('.portfolio-grid');
    if (gallery && Array.isArray(data.gallery)) {
      gallery.replaceChildren();
      data.gallery.forEach((item, index) => {
        const figure = document.createElement('figure');
        if (index === 0) figure.className = 'portfolio-tall';
        figure.dataset.category = item.category || ['makeup', 'bridal', 'hair'][index % 3];
        const image = document.createElement('img');
        image.loading = 'lazy';
        setImage(image, item.image, item.caption || 'Dollish Beauty portfolio');
        const caption = document.createElement('figcaption');
        caption.textContent = item.caption || 'DOLLISH BEAUTY';
        figure.append(image, caption);
        gallery.append(figure);
      });
    }

    const productGrid = $('.product-grid');
    if (productGrid && Array.isArray(data.products)) {
      productGrid.replaceChildren();
      data.products.forEach((item) => {
        const card = document.createElement('article');
        card.className = 'product-card';
        card.innerHTML =
          '<div class="product-image"><img loading="lazy"><span class="product-tag"></span></div>' +
          '<div class="product-meta"><div><h3></h3><p></p></div>' +
          '<button class="round-arrow product-enquire" aria-label="Enquire about product">↗</button></div>';
        setImage($('img', card), item.image, item.title);
        setText($('.product-tag', card), item.price || 'ENQUIRE');
        setText($('h3', card), item.title);
        setText($('.product-meta p', card), item.description);
        const button = $('button', card);
        button.dataset.product = item.title;
        button.setAttribute('aria-label', 'Enquire about ' + item.title);
        productGrid.append(card);
      });
    }

    const lightbox = $('#image-lightbox');
    if (lightbox) {
      $$('main img').forEach((image) => {
        image.classList.add('clickable-image');
        image.tabIndex = 0;
        image.setAttribute('role', 'button');
        image.setAttribute('aria-label', 'Open image');
      });
    }

    document.addEventListener('click', (event) => {
      if (!(event.target instanceof Element)) return;
      const productButton = event.target.closest('.product-enquire');
      if (productButton) {
        const message =
          `Hello Dollish Beauty! I'd like to enquire about ${productButton.dataset.product}. ` +
          'Please share the available options, prices and delivery details. Thank you.';
        window.open(
          `https://wa.me/${whatsapp}?text=${encodeURIComponent(message)}`,
          '_blank',
          'noopener',
        );
        return;
      }

      const serviceLink = event.target.closest('.service-link');
      if (serviceLink) {
        const select = document.getElementById('service');
        if (select) select.value = serviceLink.dataset.service;
      }
    });

    window.DOLLISH_CMS_ACTIVE = data;
  }

  async function fetchPublishedContent() {
    if (!/^[a-z0-9]{8}$/.test(config.projectId || '')) return localContent();

    const query =
      '*[_type == "siteSettings" && _id == "dollishBeautySite"][0]{' +
      'brand,tagline,heroEyebrow,heroTitle,heroDescription,serviceArea,whatsapp,instagram,tiktok,snapchat,' +
      'introTitle,introDescription,shopTitle,shopDescription,aboutTitle,aboutDescription,heroImage,' +
      'services[]{title,description,image,price,label},gallery[]{caption,category,image},' +
      'products[]{title,description,image,price}}';
    const endpoint = new URL(
      `https://${config.projectId}.api.sanity.io/v2025-02-19/data/query/${encodeURIComponent(config.dataset || 'production')}`,
    );
    endpoint.searchParams.set('query', query);

    const response = await fetch(endpoint);
    if (!response.ok) {
      throw new Error(`Sanity content request failed with HTTP ${response.status}.`);
    }
    const result = await response.json();
    if (!result.result) {
      throw new Error('The published Dollish Beauty content document was not found in Sanity.');
    }
    return Object.assign({}, defaults, result.result);
  }

  fetchPublishedContent()
    .then(applyContent)
    .catch((error) => {
      console.error('Could not load published Dollish Beauty CMS content; using site defaults.', error);
      applyContent(localContent());
    });
})();

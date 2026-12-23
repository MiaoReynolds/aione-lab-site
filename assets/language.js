let language = 'en';
let detailId;
const staticTranslations = [];

function tr(text) {
    if (language !== 'en') return text;
    return english[text] ?? text.replaceAll('，', ', ').replaceAll('、', ', ').replaceAll('＜', '<');
}

function localizedProduct(p) {
    if (language === 'zh') return p;
    return {
        ...p, name: tr(p.name), subtitle: tr(p.subtitle), badge: tr(p.badge),
        description: tr(p.description),
        photos: Object.fromEntries(Object.entries(p.photos).map(([key, label]) => [key, tr(label)])),
        specs: p.specs.map(({key, val}) => ({key: tr(key), val: tr(val)}))
    };
}

// Register static text once. The catalog and quote list render from their original data.
function initLanguage() {
    const walker = document.createTreeWalker(document.documentElement, NodeFilter.SHOW_TEXT);
    for (let node = walker.nextNode(); node; node = walker.nextNode()) {
        if (node.parentElement.closest('script,style,#languageSelect,#rfqItemsList')) continue;
        const original = node.data;
        const key = original.trim();
        if (english[key]) staticTranslations.push(() => {
            node.data = original.replace(key, tr(key));
        });
    }
    for (const attr of ['title', 'aria-label', 'placeholder', 'alt']) {
        for (const el of document.querySelectorAll('[' + attr + ']')) {
            const original = el.getAttribute(attr);
            if (english[original]) staticTranslations.push(() => el.setAttribute(attr, tr(original)));
        }
    }
    let saved;
    try { saved = localStorage.getItem('sugitech.language'); } catch {}
    setLanguage(saved === 'zh' ? 'zh' : 'en', false);
}

function setLanguage(value, remember = true) {
    language = value;
    document.documentElement.lang = value === 'en' ? 'en' : 'zh-CN';
    document.getElementById('languageSelect').value = value;
    if (remember) {
        try { localStorage.setItem('sugitech.language', value); } catch {}
    }
    staticTranslations.forEach(update => update());
    renderHomeProducts();
    renderServices();
    renderCatalog();
    renderRFQList();
    updateInquiryLink();
    if (detailId) openProductDetail(detailId, false);
}

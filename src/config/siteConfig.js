export const SITE_CONFIG = {
  // REEMPLAZAR 569XXXXXXXX POR EL NÚMERO REAL (sin + ni espacios)
  whatsappNumber: '569XXXXXXXX',
  calEmbedUrl: 'https://cal.com/abogamedia/15min?embed=true&theme=light',
  tallyFormId: 'PRA8rx',
  tallyEmoji: '⚖️',
  tallyAnimation: 'head-shake',
  tallyAutoClose: '3000',
};

export function getWhatsAppUrl(customText) {
  const defaultText =
    'Hola Carolina, vengo desde abogamedia.cl y me gustaría agendar una orientación';
  const message = encodeURIComponent(customText || defaultText);
  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${message}`;
}

export const TALLY_POPUP_ATTRS = {
  'data-tally-open': SITE_CONFIG.tallyFormId,
  'data-tally-emoji-text': SITE_CONFIG.tallyEmoji,
  'data-tally-emoji-animation': SITE_CONFIG.tallyAnimation,
  'data-tally-auto-close': SITE_CONFIG.tallyAutoClose,
  'data-tally-form-events-forwarding': '1',
};
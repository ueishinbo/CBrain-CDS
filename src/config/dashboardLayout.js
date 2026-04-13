export const CARD_WIDTH_OPTIONS = [
  { value: 'single', label: '1列' },
  { value: 'double', label: '2列' },
  { value: 'full', label: '整行' },
];

export const CARD_HEIGHT_OPTIONS = [
  { value: 'standard', label: '标准' },
  { value: 'tall', label: '加高' },
  { value: 'hero', label: '超高' },
];

export const getCardWidthClass = (width) => {
  if (width === 'double') return 'md:col-span-2 xl:col-span-2';
  if (width === 'full') return 'md:col-span-2 xl:col-span-3';
  return 'md:col-span-1 xl:col-span-1';
};

export const getHomeAiCardWidthClass = () => 'md:col-span-1 xl:col-span-1';

export const getCardHeightClass = (height) => {
  if (height === 'hero') return 'h-[48rem]';
  if (height === 'tall') return 'h-[40rem]';
  return 'h-[30rem]';
};

export const getHomepageCardClass = (card, isHomeCopilotOpen = false) => {
  const widthClass = isHomeCopilotOpen ? getHomeAiCardWidthClass() : getCardWidthClass(card.layout?.width);
  const heightClass = !isHomeCopilotOpen && card.layout?.width === 'full'
    ? 'min-h-[calc(100vh-6.5rem)]'
    : getCardHeightClass(card.layout?.height);

  return `${widthClass} ${heightClass}`;
};

export const getCardSummaryMode = (card, forceCompact = false) => {
  if (forceCompact) {
    return card.layout?.width === 'single' && card.layout?.height === 'standard' ? 'mini' : 'compact';
  }

  const width = card.layout?.width || 'single';
  const height = card.layout?.height || 'standard';

  if (width === 'full') return 'presentation';
  if (width === 'single' && height === 'standard') return 'mini';
  if (width === 'single' || height === 'standard') return 'compact';
  return 'full';
};

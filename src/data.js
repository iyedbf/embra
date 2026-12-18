export const DELIVERY_FEE = 7

export const PRODUCTS = [
  {
    id: 'single-pack',
    name: 'Single Pack',
    subtitle: '1 Pack / 10 Herbal Cigarettes',
    packs: 1,
    price: 16,
    badge: 'Essential',
    description:
      'A sleek pocket pack of 10 hand-rolled botanical cigarettes crafted with organic Verbascum thapsus, Rubus idaeus, and Matricaria chamomilla.',
  },
  {
    id: 'duo-bundle',
    name: 'Duo Bundle',
    subtitle: '2 Packs / 20 Herbal Cigarettes',
    packs: 2,
    price: 30,
    badge: 'Save 2 TND',
    description:
      'Two full packs (20 herbal cigarettes total) for extended evening calm and effortless sharing. Ideal for a full week of tobacco-free mindfulness.',
  },
  {
    id: 'trio-bundle',
    name: 'Trio Bundle',
    subtitle: '3 Packs / 30 Herbal Cigarettes',
    packs: 3,
    price: 44,
    badge: 'Best Value • Save 4 TND',
    featured: true,
    description:
      'Our signature reserve featuring three packs (30 herbal cigarettes total). Crafted for dedicated ritualists seeking maximum value.',
  },
]

export const PILLARS = [
  {
    icon: 'ShieldCheck',
    title: '100% Tobacco & Nicotine Free',
    text: 'Free from nicotine, synthetic flavorings, preservatives, and chemical burn accelerants. Just pure sun-dried botanicals.',
  },
  {
    icon: 'Sprout',
    title: 'Organic Blend',
    text: 'Formulated with velvet Verbascum thapsus for a silky draw, Rubus idaeus leaf for smooth body, and calming Matricaria chamomilla blossoms.',
  },
  {
    icon: 'Moon',
    title: 'Mindful & Nicotine-Free Ritual',
    text: 'Designed for those transitioning away from traditional cigarettes, seeking a grounding evening wind-down ritual, or for cinema and stage productions requiring a tobacco-free alternative.',
  },
  {
    icon: 'Recycle',
    title: 'Biodegradable & Conscious Craft',
    text: 'The filters and paper are made from bioderived materials. Specifically, the filters are composed of certified FSC™ wood fibers, which are non-toxic and biodegradable, ensuring minimal environmental impact. The paper used in these products is also made from natural fibers, contributing to their eco-friendly nature.',
  },
]

export const BOTANICALS = [
  {
    latin: 'Verbascum thapsus',
    role: 'Silky draw',
    text: 'Its velvety leaves give a remarkably smooth, light smoke.',
  },
  {
    latin: 'Rubus idaeus',
    role: 'Smooth body',
    text: 'Its leaves bring a natural, rounded body to every draw.',
  },
  {
    latin: 'Matricaria chamomilla',
    role: 'Calming finish',
    text: 'Its calming blossoms leave a gentle, aromatic finish.',
  },
]

export const FAQS = [
  {
    question: 'Are your herbal cigarettes 100% tobacco-free and nicotine-free?',
    answer:
      'Yes, completely. Every cigarette is crafted strictly from sun-dried organic herbs and flowers. There is zero tobacco, zero nicotine, and zero addictive chemical additives—allowing you to enjoy the soothing physical ritual without dependency.',
  },
  {
    question: 'What botanical ingredients are inside each blend?',
    answer:
      'Our signature organic blend combines velvet Verbascum thapsus for a remarkably smooth, light smoke, Rubus idaeus for natural body, and calming Matricaria chamomilla for a gentle, aromatic finish.',
  },
  {
    question: 'What does smoking an herbal cigarette feel and taste like?',
    answer:
      'Unlike harsh commercial tobacco, herbal cigarettes burn gently with a light, floral, and slightly earthy aroma. The draw is smooth and grounding, leaving a clean botanical aftertaste rather than heavy smoke.',
  },
  {
    question: 'How does delivery work and what is the shipping fee?',
    answer:
      'We deliver directly to your doorstep across all governorates in Tunisia within 24 to 72 hours. A flat delivery fee of 7 TND applies to all orders, whether you choose a Single Pack, Duo Bundle, or Trio Bundle, with convenient Cash on Delivery.',
  },
  {
    question: 'Who are herbal cigarettes made for?',
    answer:
      'They are designed for those transitioning away from traditional cigarettes, seeking a grounding evening wind-down ritual, or for cinema and stage productions requiring a tobacco-free alternative.',
  },
  {
    question: 'Are herbal cigarettes a healthy alternative to smoking?',
    answer:
      'No. Smoking anything is still harmful. Burning plant material produces smoke, and inhaling smoke affects your lungs and heart, with or without tobacco. EMBƎR doesn’t claim to be healthy. It was made to help you recenter, redefine the ritual and take back control of the habit, not to make smoking safe.',
  },
]

export const GOVERNORATES = [
  { value: 'Tunis', label: 'Tunis' },
  { value: 'Ariana', label: 'Ariana' },
  { value: 'Ben Arous', label: 'Ben Arous' },
  { value: 'Manouba', label: 'Manouba' },
  { value: 'Sousse', label: 'Sousse' },
  { value: 'Sfax', label: 'Sfax' },
  { value: 'Nabeul', label: 'Nabeul' },
  { value: 'Bizerte', label: 'Bizerte' },
  { value: 'Monastir', label: 'Monastir' },
  { value: 'Mahdia', label: 'Mahdia' },
  { value: 'Kairouan', label: 'Kairouan' },
  { value: 'Gabes', label: 'Gabès' },
  { value: 'Medenine', label: 'Médenine' },
  { value: 'Other', label: 'Other Governorate' },
]

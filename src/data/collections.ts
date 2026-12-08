import type { ArtSpec } from './products'
export interface Collection { id: string; name: string; blurb: string; art: ArtSpec; tone: string }
export const collections: Collection[] = [
  { id: 'ritual-pagi', name: 'Ritual Pagi', blurb: 'Membersihkan, menyegarkan, menyiapkan kulit untuk hari.', tone: '#E4DCCD',
    art: { photo: '/images/sereh.jpg', vessel: 'pump', body: '#8C7A55', cap: '#2A2723', label: '#F2EDE3', bg: '#E4DCCD' } },
  { id: 'ritual-malam', name: 'Ritual Malam', blurb: 'Menutrisi dan memulihkan selagi Anda beristirahat.', tone: '#CFC4B2',
    art: { photo: '/images/serum.jpg', vessel: 'dropper', body: '#2C2622', cap: '#B79B72', label: '#E9E2D5', bg: '#CFC4B2' } },
  { id: 'ritual-mandi', name: 'Ritual Mandi', blurb: 'Lulur, sabun, dan losion dari resep warisan.', tone: '#E9E1D3',
    art: { photo: '/images/lulur.jpg', vessel: 'jar', body: '#C9A15B', cap: '#2B2824', label: '#F5EFE3', bg: '#E9E1D3' } },
  { id: 'ruang-teduh', name: 'Ruang Teduh', blurb: 'Aroma untuk rumah yang tenang dan hangat.', tone: '#D8CCB9',
    art: { photo: '/images/lilin.jpg', vessel: 'candle', body: '#B07A55', cap: '#F2ECE1', label: '#F2ECE1', bg: '#D8CCB9' } },
]

import type { Plate, PlateCrop, PlateId, Rect, Structure } from '@/lib/types'
import geometry from './plate-geometry.json'

// Every scientific term in the interface comes from this file.
const content: Record<PlateId, { title: string; structures: Structure[] }> = {
  'animal-cell': {
    title: 'الخلية الحيوانية',
    structures: [
      { id: 'membrane', order: 1, name: 'غشاء بلازمي', anchors: [[1086, 262]], side: 'right' },
      { id: 'nucleus', order: 2, name: 'نواة', anchors: [[884, 408]], side: 'right' },
      { id: 'nucleolus', order: 3, name: 'نوية', anchors: [[722, 470]], side: 'right' },
      { id: 'roughEr', order: 4, name: 'شبكة إندوبلازمية خشنة', anchors: [[948, 662]], side: 'right' },
      { id: 'smoothEr', order: 5, name: 'شبكة إندوبلازمية ملساء', anchors: [[968, 785]], side: 'right' },
      { id: 'golgi', order: 6, name: 'جهاز جولجي', anchors: [[392, 272]], side: 'left' },
      { id: 'mitochondrion', order: 7, name: 'ميتوكوندريا', anchors: [[226, 516]], side: 'left' },
      { id: 'lysosome', order: 8, name: 'ليسوسوم', anchors: [[198, 694]], side: 'left' },
      { id: 'ribosome', order: 9, name: 'ريبوسوم', anchors: [[296, 770]], side: 'left' },
      { id: 'centrosome', order: 10, name: 'جسم مركزي', anchors: [[400, 792]], side: 'left' },
    ],
  },
  'lymph-node': {
    title: 'العقدة الليمفاوية',
    structures: [
      { id: 'capsule', order: 1, name: 'محفظة', anchors: [[790, 111], [596, 97]], side: 'right' },
      { id: 'afferent', order: 2, name: 'وعاء ليمفاوي وارد', anchors: [[1232, 254]], side: 'right' },
      { id: 'follicle', order: 3, name: 'حويصلة ليمفاوية', anchors: [[1118, 392], [258, 300]], side: 'right' },
      { id: 'germinal', order: 4, name: 'مركز إنباتي', anchors: [[1130, 490], [960, 279], [440, 227]], side: 'right' },
      { id: 'medulla', order: 5, name: 'نخاع', anchors: [[880, 596]], side: 'right' },
      { id: 'efferent', order: 6, name: 'وعاء ليمفاوي صادر', anchors: [[650, 884], [652, 780]], side: 'right' },
    ],
  },
  'leaf-section': {
    title: 'قطاع في ورقة نبات',
    structures: [
      { id: 'upperEpidermis', order: 1, name: 'بشرة عليا', anchors: [[1880, 82]], side: 'right' },
      { id: 'vein', order: 2, name: 'حزمة وعائية', anchors: [[1640, 322]], side: 'right' },
      { id: 'spongy', order: 3, name: 'نسيج إسفنجي', anchors: [[1370, 335]], side: 'right' },
      { id: 'palisade', order: 4, name: 'نسيج عمادي', anchors: [[1150, 180]], side: 'left' },
      { id: 'stoma', order: 5, name: 'ثغر', anchors: [[930, 434]], side: 'left' },
    ],
  },
  antibody: {
    title: 'الجسم المضاد',
    structures: [
      { id: 'bindingSite', order: 1, name: 'موقع ارتباط الأنتيجين', anchors: [[792, 226]], side: 'right' },
      { id: 'variableRegion', order: 2, name: 'منطقة متغيرة', anchors: [[792, 330]], side: 'right' },
      { id: 'lightChain', order: 3, name: 'سلسلة خفيفة', anchors: [[676, 502]], side: 'right' },
      { id: 'heavyChain', order: 4, name: 'سلسلة ثقيلة', anchors: [[606, 795]], side: 'right' },
    ],
  },
  stoma: {
    title: 'الثغر',
    structures: [
      { id: 'guardCell', order: 1, name: 'خلية حارسة', anchors: [[704, 330]], side: 'right' },
      { id: 'pore', order: 2, name: 'فتحة الثغر', anchors: [[520, 500]], side: 'right' },
    ],
  },
}

export const plates = Object.fromEntries(
  (Object.keys(content) as PlateId[]).map((id) => [
    id,
    {
      id,
      ...content[id],
      viewBox: geometry[id].viewBox as unknown as Rect,
      outlines: geometry[id].outlines as Record<string, string>,
    },
  ]),
) as unknown as Record<PlateId, Plate>

/** 16:9 framings of the plates. They are sample media: none belongs to a specific lesson yet. */
export const crops = {
  nucleus: { plate: 'animal-cell', view: [480, 232, 672, 378], structures: [{ id: 'nucleus' }, { id: 'nucleolus' }] },
  golgi: { plate: 'animal-cell', view: [170, 130, 560, 315], structures: [{ id: 'golgi' }] },
  reticulum: { plate: 'animal-cell', view: [540, 560, 592, 333], structures: [{ id: 'roughEr' }, { id: 'smoothEr' }] },
  mitochondrion: { plate: 'animal-cell', view: [110, 420, 544, 306], structures: [{ id: 'mitochondrion' }, { id: 'lysosome' }] },
  centrosome: { plate: 'animal-cell', view: [180, 668, 416, 234], structures: [{ id: 'ribosome' }, { id: 'centrosome' }] },
  cortex: {
    plate: 'lymph-node',
    view: [800, 186, 592, 333],
    structures: [{ id: 'afferent' }, { id: 'follicle' }, { id: 'germinal' }],
  },
  hilum: { plate: 'lymph-node', view: [360, 500, 608, 342], structures: [{ id: 'medulla' }, { id: 'efferent', anchor: 1 }] },
  palisade: { plate: 'leaf-section', view: [1010, 60, 416, 234], structures: [{ id: 'palisade' }] },
  vein: { plate: 'leaf-section', view: [1450, 200, 448, 252], structures: [{ id: 'vein' }] },
  stoma: { plate: 'leaf-section', view: [800, 288, 320, 180], structures: [{ id: 'stoma' }] },
  guardCells: { plate: 'stoma', view: [180, 230, 800, 450], structures: [{ id: 'guardCell' }, { id: 'pore' }] },
  antibody: { plate: 'antibody', view: [470, 160, 544, 306], structures: [{ id: 'bindingSite' }, { id: 'variableRegion' }] },
} satisfies Record<string, PlateCrop>

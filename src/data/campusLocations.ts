export type CampusZone = 'overview' | 'south' | 'center' | 'west' | 'east';

export interface CampusLocation {
  id: string;
  name: string;
  shortName: string;
  zone: CampusZone;
  zoneLabel: string;
  description: string;
  accentColor: string;
  labelPosition: [number, number, number];
  cameraPosition: [number, number, number];
  targetPosition: [number, number, number];
  showFloatingLabel: boolean;
}

export const CAMPUS_LOCATIONS: CampusLocation[] = [
  {
    id: 'overview',
    name: 'ภาพรวมโรงเรียนบ้านหนองกรด',
    shortName: 'ภาพรวมทั้งหมด',
    zone: 'overview',
    zoneLabel: 'มุมมองมุมสูง',
    description:
      'แผนที่จำลอง 3 มิติสไตล์ Low-Poly ของโรงเรียนบ้านหนองกรด อ้างอิงตำแหน่งอาคาร รั้วโรงเรียน ถนน และแหล่งเรียนรู้ตามผังจริง',
    accentColor: '#0284c7',
    labelPosition: [-2, 16, -34],
    cameraPosition: [44, 44, 68],
    targetPosition: [-6, 1, -8],
    showFloatingLabel: false,
  },

  // ด้านหน้า (ทิศใต้)
  {
    id: 'main_road',
    name: 'ถนนใหญ่ กำแพงเพชร - พิจิตร',
    shortName: 'ถนนใหญ่ กำแพงเพชร-พิจิตร',
    zone: 'south',
    zoneLabel: 'ด้านหน้า (ทิศใต้)',
    description:
      'ถนนสายหลัก กำแพงเพชร - พิจิตร ด้านหน้าโรงเรียน มีรถยนต์แล่นสัญจรไปมาและเสาไฟส่องสว่างตลอดแนวถนน',
    accentColor: '#475569',
    labelPosition: [14, 4.5, 45],
    cameraPosition: [30, 13, 64],
    targetPosition: [4, 1, 43],
    showFloatingLabel: true,
  },
  {
    id: 'school_sign',
    name: 'ป้ายชื่อโรงเรียนบ้านหนองกรด',
    shortName: 'ป้ายชื่อโรงเรียน',
    zone: 'south',
    zoneLabel: 'ด้านหน้า (ทิศใต้)',
    description:
      'ป้ายชื่อโรงเรียนบ้านหนองกรด สพป. กำแพงเพชร เขต ๑ ประดับธงชาติ 7 ผืน กังหันลมสีขาว หลัก กม. 4 และตัวอักษร WELCOME',
    accentColor: '#1d4ed8',
    labelPosition: [-17.5, 7.0, 36.5],
    cameraPosition: [-8, 8.5, 54],
    targetPosition: [-17.5, 2.2, 36.5],
    showFloatingLabel: true,
  },
  {
    id: 'gate',
    name: 'ประตูทางเข้าโรงเรียน',
    shortName: 'ประตูทางเข้า',
    zone: 'south',
    zoneLabel: 'ด้านหน้า (ทิศใต้)',
    description:
      'ทางเข้าจากถนนใหญ่ฝั่งซ้ายเลียบแนวรั้วโรงเรียน เชื่อมต่อโซนศาลพระภูมิ แท้งน้ำ อนุบาล สนามกีฬา และถนนตัดผ่านกลาง',
    accentColor: '#0891b2',
    labelPosition: [-30.5, 6.2, 36.5],
    cameraPosition: [-21, 9, 54],
    targetPosition: [-30.5, 1.5, 36.5],
    showFloatingLabel: true,
  },
  {
    id: 'basketball',
    name: 'สนามบาสเก็ตบอล',
    shortName: 'สนามบาสเก็ตบอล',
    zone: 'south',
    zoneLabel: 'ด้านหน้า (ทิศใต้)',
    description:
      'สนามบาสเก็ตบอลพื้นคอนกรีตสีเหลืองอยู่ติดแนวรั้วโรงเรียนด้านหน้า พร้อมแป้นบาส 2 ฝั่ง',
    accentColor: '#ea580c',
    labelPosition: [0, 5.4, 28.5],
    cameraPosition: [16, 12, 43],
    targetPosition: [0, 1.2, 28.5],
    showFloatingLabel: true,
  },
  {
    id: 'football',
    name: 'สนามฟุตบอล',
    shortName: 'สนามฟุตบอล',
    zone: 'south',
    zoneLabel: 'ด้านหน้า (ทิศใต้)',
    description:
      'สนามฟุตบอลหญ้าเขียวขจีถัดจากสนามบาสเก็ตบอล มีนักเรียนกำลังฝึกซ้อมและเตะฟุตบอลอย่างสนุกสนาน',
    accentColor: '#16a34a',
    labelPosition: [0, 4.8, 13.5],
    cameraPosition: [20, 13, 27],
    targetPosition: [0, 0.8, 13.5],
    showFloatingLabel: true,
  },

  // โซนกลาง
  {
    id: 'flagpole',
    name: 'เสาธงชาติ',
    shortName: 'เสาธงชาติ',
    zone: 'center',
    zoneLabel: 'โซนกลาง',
    description:
      'เสาธงชาติไทยบนฐานอิฐมอญ 3 ชั้น พร้อมธงสีเหลือง 6 ผืนและลานเข้าแถวเคารพธงชาติยามเช้า',
    accentColor: '#dc2626',
    labelPosition: [-2, 14.0, -22],
    cameraPosition: [10, 9, -8],
    targetPosition: [-2, 4.5, -22],
    showFloatingLabel: true,
  },
  {
    id: 'volleyball',
    name: 'สนามวอลเลย์บอล',
    shortName: 'สนามวอลเลย์บอล',
    zone: 'center',
    zoneLabel: 'โซนกลาง',
    description:
      'สนามวอลเลย์บอลพื้นสีฟ้า-เขียววางตัวหันขวางกับตัวอาคารเรียนหลัก คั่นจากสนามฟุตบอลด้วยถนนคอนกรีต',
    accentColor: '#0d9488',
    labelPosition: [0, 4.6, -9],
    cameraPosition: [18, 11, 4],
    targetPosition: [0, 1, -9],
    showFloatingLabel: true,
  },
  {
    id: 'main_building',
    name: 'อาคารเรียนหลัก 2 ชั้น',
    shortName: 'อาคารเรียนหลัก 2 ชั้น',
    zone: 'center',
    zoneLabel: 'โซนกลาง',
    description:
      'อาคารเรียน 2 ชั้นสีเขียวมิ้นท์หลังคาสีฟ้า มีป้ายโรงเรียน ตุ๊กตายีราฟ-ม้าลาย จานดาวเทียม และระเบียงทางเดิน 2 ชั้น',
    accentColor: '#2563eb',
    labelPosition: [-2, 11.8, -34],
    cameraPosition: [13, 11, -12],
    targetPosition: [-2, 4.2, -34],
    showFloatingLabel: true,
  },
  {
    id: 'khok_nong_na',
    name: 'โคกหนองนาด้านหลังอาคารเรียน',
    shortName: 'โคกหนองนา',
    zone: 'center',
    zoneLabel: 'โซนกลาง',
    description:
      'ศูนย์การเรียนรู้ศาสตร์พระราชา โคก หนอง นา แห่งน้ำใจและความหวัง ด้านหลังอาคารเรียนหลัก',
    accentColor: '#15803d',
    labelPosition: [-2, 6.2, -49],
    cameraPosition: [18, 13, -34],
    targetPosition: [-2, 1.2, -49],
    showFloatingLabel: true,
  },
  {
    id: 'canteen',
    name: 'โรงอาหาร',
    shortName: 'โรงอาหาร',
    zone: 'center',
    zoneLabel: 'โซนกลาง',
    description:
      'โรงอาหารและอาคารรับประทานอาหารกลางวันของนักเรียน อยู่ด้านหลังโคกหนองนา',
    accentColor: '#10b981',
    labelPosition: [-2, 6.8, -64],
    cameraPosition: [-18, 10, -50],
    targetPosition: [-2, 2, -64],
    showFloatingLabel: true,
  },
  {
    id: 'parking_garage',
    name: 'โรงจอดรถ',
    shortName: 'โรงจอดรถ',
    zone: 'center',
    zoneLabel: 'โซนกลาง',
    description:
      'โรงจอดรถยนต์และรถจักรยานยนต์ของคณะครู ตั้งอยู่ติดกับโรงอาหารฝั่งแนวรั้วด้านซ้าย',
    accentColor: '#475569',
    labelPosition: [-17.5, 5.4, -64],
    cameraPosition: [-30, 9.5, -50],
    targetPosition: [-17.5, 1.5, -64],
    showFloatingLabel: true,
  },
  {
    id: 'multipurpose',
    name: 'อาคารอเนกประสงค์',
    shortName: 'อาคารอเนกประสงค์',
    zone: 'center',
    zoneLabel: 'โซนกลาง',
    description:
      'อาคารอเนกประสงค์เฉลิมพระเกียรติ อยู่ลำดับต่อจากโคกหนองนาและโรงอาหาร สำหรับจัดประชุม กิจกรรม และกีฬา',
    accentColor: '#0284c7',
    labelPosition: [-2, 7.8, -78],
    cameraPosition: [16, 12, -61],
    targetPosition: [-2, 2.5, -78],
    showFloatingLabel: true,
  },
  {
    id: 'toilets_hall',
    name: 'ห้องน้ำด้านหลังอาคารอเนกประสงค์',
    shortName: 'ห้องน้ำหลังอเนกประสงค์',
    zone: 'center',
    zoneLabel: 'โซนกลาง',
    description:
      'อาคารห้องน้ำนักเรียน 1 หลัง ตั้งอยู่ด้านหลังอาคารอเนกประสงค์',
    accentColor: '#eab308',
    labelPosition: [-2, 5.4, -89.5],
    cameraPosition: [13, 9.5, -82],
    targetPosition: [-2, 1.5, -89.5],
    showFloatingLabel: true,
  },
  {
    id: 'hall_toilet_right',
    name: 'ห้องน้ำข้างอาคารอเนกประสงค์ฝั่งขวา',
    shortName: 'ห้องน้ำข้างอเนกประสงค์ (ขวา)',
    zone: 'center',
    zoneLabel: 'โซนกลาง',
    description:
      'อาคารห้องน้ำนักเรียนที่เพิ่มขึ้นมา ตั้งอยู่ด้านข้างอาคารอเนกประสงค์ฝั่งขวา',
    accentColor: '#eab308',
    labelPosition: [8.2, 5.4, -78],
    cameraPosition: [21, 9.5, -66],
    targetPosition: [8.2, 1.5, -78],
    showFloatingLabel: true,
  },

  // โซนซ้าย (ตามแนวรั้วริมถนน -> ศาลพระภูมิ -> แท้งน้ำ -> ซุ้มพระ -> อาคารอนุบาล -> บ้านชาวบ้าน)
  {
    id: 'spirit_house',
    name: 'ศาลพระภูมิ',
    shortName: 'ศาลพระภูมิ',
    zone: 'west',
    zoneLabel: 'โซนซ้าย',
    description:
      'ศาลพระภูมิประจำโรงเรียนบนฐานกระเบื้องสีฟ้า ตั้งอยู่มุมด้านหน้าภายในแนวรั้วโรงเรียนฝั่งถนนซ้าย',
    accentColor: '#38bdf8',
    labelPosition: [-40.5, 5.2, 31],
    cameraPosition: [-24, 7.5, 42],
    targetPosition: [-40.5, 1.8, 31],
    showFloatingLabel: true,
  },
  {
    id: 'water_tower',
    name: 'แท้งน้ำ',
    shortName: 'แท้งน้ำ',
    zone: 'west',
    zoneLabel: 'โซนซ้าย',
    description:
      'ถังเก็บน้ำปูนทรงกระบอกคู่สีขาวมีหลังคาจั่วคลุม ตั้งอยู่ภายในแนวรั้วโรงเรียนถัดจากศาลพระภูมิ หน้าอาคารอนุบาล',
    accentColor: '#94a3b8',
    labelPosition: [-43.5, 6.2, 19.5],
    cameraPosition: [-25, 8.5, 29],
    targetPosition: [-43.5, 2.2, 19.5],
    showFloatingLabel: true,
  },
  {
    id: 'shrine',
    name: 'ซุ้มพระ',
    shortName: 'ซุ้มพระ',
    zone: 'west',
    zoneLabel: 'โซนซ้าย',
    description:
      'ซุ้มพระพุทธรูปสีขาวขอบทองบนฐานกระเบื้อง ริมแนวรั้วโรงเรียนติดถนนฝั่งซ้าย ต่อจากแท้งน้ำและหน้าอาคารอนุบาล',
    accentColor: '#d97706',
    labelPosition: [-38.5, 6.6, 12.5],
    cameraPosition: [-23, 7, 21],
    targetPosition: [-38.5, 2.2, 12.5],
    showFloatingLabel: true,
  },
  {
    id: 'kindergarten',
    name: 'อาคารอนุบาล',
    shortName: 'อาคารอนุบาล',
    zone: 'west',
    zoneLabel: 'โซนซ้าย',
    description:
      'อาคารเรียนระดับปฐมวัยสีฟ้าหลังคาสีฟ้า ภายในแนวรั้วโรงเรียนฝั่งซ้าย ถัดจากแท้งน้ำและซุ้มพระ',
    accentColor: '#0ea5e9',
    labelPosition: [-44.5, 7.2, 1.5],
    cameraPosition: [-23, 9.5, 11],
    targetPosition: [-44.5, 2.2, 1.5],
    showFloatingLabel: true,
  },
  {
    id: 'villager_houses',
    name: 'บ้านชาวบ้าน',
    shortName: 'บ้านชาวบ้าน',
    zone: 'west',
    zoneLabel: 'โซนซ้าย',
    description:
      'ชุมชนบ้านชาวบ้านและสวนเกษตรเรียงรายต่อเนื่องจากโซนอาคารอนุบาลตามแนวถนนฝั่งตะวันตก',
    accentColor: '#f97316',
    labelPosition: [-46.5, 6.4, -22],
    cameraPosition: [-23, 11, -10],
    targetPosition: [-46.5, 2, -24],
    showFloatingLabel: true,
  },
  {
    id: 'cross_road',
    name: 'ถนนตัดผ่านระหว่างสนามวอลเล่ย์กับสนามฟุตบอล',
    shortName: 'ถนนตัดผ่านกลาง',
    zone: 'west',
    zoneLabel: 'โซนซ้าย',
    description:
      'ถนนคอนกรีตภายในโรงเรียนที่ตัดผ่านเชื่อมต่อโซนซ้าย-ขวา คั่นระหว่างสนามวอลเลย์บอลกับสนามฟุตบอล',
    accentColor: '#64748b',
    labelPosition: [-14, 3.6, 2.5],
    cameraPosition: [-26, 11, 13],
    targetPosition: [0, 0.5, 2.5],
    showFloatingLabel: true,
  },

  // โซนขวา
  {
    id: 'playground',
    name: 'สนามเด็กเล่น',
    shortName: 'สนามเด็กเล่น',
    zone: 'east',
    zoneLabel: 'โซนขวา',
    description:
      'สนามเด็กเล่น BBL ใต้ร่มเงาต้นหูกวางใหญ่ มีสไลเดอร์อุโมงค์ ชิงช้า ม้าหมุน และฐานยางรถยนต์หลากสี',
    accentColor: '#ec4899',
    labelPosition: [19.5, 6.0, -12],
    cameraPosition: [34, 9.5, 2],
    targetPosition: [19.5, 1.5, -12],
    showFloatingLabel: true,
  },
  {
    id: 'school_shop',
    name: 'ร้านค้าโรงเรียน',
    shortName: 'ร้านค้า',
    zone: 'east',
    zoneLabel: 'โซนขวา',
    description:
      'ร้านค้าสวัสดิการโรงเรียนบ้านหนองกรดสำหรับบริการเครื่องเขียนและขนมของนักเรียน',
    accentColor: '#92400e',
    labelPosition: [22.8, 5.2, -23],
    cameraPosition: [10, 7.5, -13],
    targetPosition: [22.8, 1.6, -23],
    showFloatingLabel: true,
  },
  {
    id: 'toilet_east',
    name: 'ห้องน้ำฝั่งขวา',
    shortName: 'ห้องน้ำฝั่งขวา',
    zone: 'east',
    zoneLabel: 'โซนขวา',
    description:
      'อาคารห้องน้ำนักเรียน 1 หลังที่แบ่งมาตั้งอยู่ฝั่งขวา ถัดจากร้านค้าโรงเรียนและใกล้แนวอาคารเรียนหลัก 2 ชั้น',
    accentColor: '#eab308',
    labelPosition: [21.8, 5.4, -32],
    cameraPosition: [10, 8.5, -21],
    targetPosition: [21.8, 1.5, -32],
    showFloatingLabel: true,
  },
  {
    id: 'east_houses',
    name: 'บ้านคนหลังอาคารเรียน 2 ชั้น',
    shortName: 'บ้านคนหลังอาคารเรียน',
    zone: 'east',
    zoneLabel: 'โซนขวา',
    description:
      'บ้านเรือนของชาวบ้านท่ามกลางต้นไม้ร่มรื่น ตั้งอยู่ด้านหลังแนวสนามและอาคารเรียนหลัก 2 ชั้น ฝั่งตะวันออก',
    accentColor: '#f59e0b',
    labelPosition: [38.5, 6.2, -42],
    cameraPosition: [54, 12, -26],
    targetPosition: [38.5, 2.0, -44],
    showFloatingLabel: true,
  },
  {
    id: 'east_fence',
    name: 'กำแพงรั้วและแนวต้นไม้ฝั่งขวา',
    shortName: 'กำแพงรั้ว',
    zone: 'east',
    zoneLabel: 'โซนขวา',
    description:
      'แนวกำแพงรั้วคอนกรีตสีขาวและถนนทางเข้าฝั่งตะวันออก พร้อมทิวต้นไม้ร่มรื่นตลอดแนวโรงเรียน',
    accentColor: '#15803d',
    labelPosition: [31, 6.2, 8],
    cameraPosition: [47, 13, 22],
    targetPosition: [29, 2.2, 6],
    showFloatingLabel: true,
  },
];

export const ZONE_GROUPS: { key: CampusZone; title: string }[] = [
  { key: 'overview', title: 'มุมมองหลัก' },
  { key: 'south', title: 'ด้านหน้า (ทิศใต้)' },
  { key: 'center', title: 'โซนกลาง' },
  { key: 'west', title: 'โซนซ้าย' },
  { key: 'east', title: 'โซนขวา' },
];

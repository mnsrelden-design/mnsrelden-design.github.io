// بيانات منيو روستو — منقولة من «Rosto Last Update Menu.pdf» (الأسعار بالجنيه السوداني)
const MENU = [
  { id: 'pizza', ar: 'البيتزا والفطائر', en: 'Pizza & Pastries', cover: 'p02', icon: '🍕', items: [
    { id: 'pizza', ar: 'البيتزا', en: 'Pizza', img: 'p03', real: ['08'], opts: [
      ['صغيرة', 'Small', 36000], ['وسط', 'Medium', 47000], ['كبيرة', 'Large', 56000], ['عائلي', 'Family', 70000], ['جامبو', 'Jumbo', 90000]] },
    { id: 'savory', ar: 'الفطيرة المالحة', en: 'Savory Pie', img: 'p04', opts: [
      ['صغيرة', 'Small', 42000], ['وسط', 'Medium', 53000], ['كبيرة', 'Large', 62000], ['عائلي', 'Family', 77000], ['جامبو', 'Jumbo', 99000]] },
    { id: 'eastern', ar: 'الفطيرة الشرقية', en: 'Eastern Pie', img: 'p05', opts: [
      ['صغيرة', 'Small', 42000], ['وسط', 'Medium', 53000], ['كبير', 'Large', 62000], ['عائلي', 'Family', 77000]] },
    { id: 'sweet', ar: 'الفطيرة الحلوة', en: 'Sweet Pie', img: 'p06', opts: [
      ['وسط', 'Medium', 45000], ['كبير', 'Large', 52000], ['عائلي', 'Family', 66000]] },
    { id: 'sawarikh', ar: 'الصواريخ', en: 'Al-Sawarikh', img: 'p07', real: ['03'], opts: [['سعر القطعة', 'Per piece', 28000]] },
  ]},
  { id: 'chicken', ar: 'الدجاج', en: 'Chicken', cover: 'p08', icon: '🍗', items: [
    { id: 'broast', ar: 'البروست', en: 'Broast', img: 'p09', real: ['11'], opts: [
      ['قطعتين', '2 pcs', 30000], ['4 قطع', '4 pcs', 60000], ['6 قطع', '6 pcs', 90000], ['8 قطع', '8 pcs', 120000], ['12 قطعة', '12 pcs', 180000]] },
    { id: 'strips', ar: 'الاستربس', en: 'Strips', img: 'p10', opts: [['الطلب', 'Plate', 70000]] },
    { id: 'fries', ar: 'طلب البطاطس', en: 'French Fries Plate', img: 'p11', opts: [['الطلب', 'Plate', 30000]] },
  ]},
  { id: 'sandwiches', ar: 'السندويتشات', en: 'Sandwiches', cover: 'p12', icon: '🍔', items: [
    { id: 'smash', ar: 'سماش برغر', en: 'Smash Burger', img: 'p13', real: ['14', '15', '12'], opts: [
      ['قطعة', 'Single', 26000], ['دبل', 'Double', 32000], ['3 قطع', 'Triple', 38000]] },
    { id: 'supreme', ar: 'السوبريم', en: 'Supreme', img: 'p14', real: ['06'], opts: [['السندويتش', 'Sandwich', 35000]] },
    { id: 'shawarma', ar: 'شاورما', en: 'Shawarma', img: 'p15', real: ['16', '09'], opts: [['السندويتش', 'Sandwich', 30000]] },
    { id: 'crispy', ar: 'الكريسبي', en: 'Crispy', img: 'p16', real: ['13', '07'], opts: [['السندويتش', 'Sandwich', 25000]] },
    { id: 'hotdog', ar: 'هوت دوق كريسبي', en: 'Hotdog Crispy', img: 'p17', opts: [['السندويتش', 'Sandwich', 20000]] },
    { id: 'crispyburger', ar: 'برغر كرسبي', en: 'Crispy Burger', img: 'p18', opts: [['السندويتش', 'Sandwich', 20000]] },
    { id: 'potato', ar: 'ساندويتش البطاطس', en: 'Potato Sandwich', img: 'p19', real: ['01'], opts: [['السندويتش', 'Sandwich', 20000]] },
  ]},
  { id: 'juices', ar: 'العصائر', en: 'Juices', cover: 'p20', icon: '🥤', items: [
    { id: 'strawmilk', ar: 'فراولة بالحليب', en: 'Strawberry with Milk', img: 'p21', real: ['05'], opts: [['الكوب', 'Cup', 15000]] },
    { id: 'straworeo', ar: 'فراولة بالأوريو', en: 'Strawberry with Oreo', img: 'p22', opts: [['الكوب', 'Cup', 17000]] },
    { id: 'strawchoc', ar: 'فراولة بالشوكولاتة', en: 'Strawberry with Chocolate', img: 'p23', real: ['10'], opts: [['الكوب', 'Cup', 17000]] },
    { id: 'straw', ar: 'فراولة', en: 'Strawberry', img: 'p24', opts: [['الكوب', 'Cup', 15000]] },
    { id: 'pineapple', ar: 'الأناناس', en: 'Pineapple', img: 'p25', opts: [['بالحليب', 'With milk', 17000], ['سادة', 'Plain', 17000]] },
    { id: 'mango', ar: 'مانجو', en: 'Mango', img: 'p26', opts: [['سادة', 'Plain', 15000], ['بالحليب', 'With milk', 15000]] },
    { id: 'guava', ar: 'الجوافة', en: 'Guava', img: 'p27', opts: [['بالحليب', 'With milk', 15000], ['سادة', 'Plain', 15000]] },
    { id: 'mixed', ar: 'المشكل', en: 'Mixed Juice', img: 'p28', opts: [['الكوب', 'Cup', 17000]] },
  ]},
  { id: 'drinks', ar: 'المشروبات', en: 'Hot & Cold Drinks', cover: 'p29', icon: '☕', items: [
    { id: 'soft', ar: 'المياه الغازية', en: 'Soft Drinks', img: 'p30', opts: [['العبوة', 'Bottle', 5000]] },
    { id: 'mojito', ar: 'الموهيتو', en: 'Mojito', img: 'p31', opts: [['الكوب', 'Cup', 15000]] },
    { id: 'water', ar: 'مياه معدنية', en: 'Mineral Water', img: 'p32', opts: [['330 مل', '330 ml', 3000]] },
    { id: 'tea', ar: 'شاي', en: 'Tea', img: 'p33', opts: [['الكوب', 'Cup', 5000]] },
    { id: 'coffee', ar: 'القهوة', en: 'Coffee', img: 'p34', opts: [['الفنجان', 'Cup', 8000]] },
  ]},
];
const SHOP = {
  phone: '0918295606', wa: '249918295606',
  address: 'الأبيض - حي الدرجة - شارع بابل شرق التقاطع',
  facebook: 'https://www.facebook.com/share/1G18tFvAzk/', fbName: 'Rosto Sudan',
};

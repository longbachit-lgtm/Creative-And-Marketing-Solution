import { DesignStyle, InnovationStyle, Generation } from './types';

export const GENERATIONS: Generation[] = ['Gen Alpha', 'Gen Z', 'Gen Y', 'Gen X'];

export const INNOVATION_STYLES: InnovationStyle[] = [
  {
    id: 'new_needs',
    name: 'Nhu Cầu Mới',
    description: 'Tập trung vào nhu cầu và tâm lý xã hội mới.',
    icon: 'BrainCircuit',
    colorClass: 'bg-blue-600',
    type: 'product'
  },
  {
    id: 'new_trends',
    name: 'Xu Hướng Mới',
    description: 'Tập trung vào xu hướng xã hội.',
    icon: 'TrendingUp',
    colorClass: 'bg-emerald-600',
    type: 'product'
  },
  {
    id: 'new_tech',
    name: 'Công Nghệ Mới',
    description: 'Đổi mới công nghệ, chất liệu.',
    icon: 'Cpu',
    colorClass: 'bg-purple-600',
    type: 'product'
  },
  {
    id: 'new_culture',
    name: 'Văn Hóa Mới',
    description: 'Thiết kế theo văn hóa thị trường mục tiêu.',
    icon: 'Globe',
    colorClass: 'bg-amber-600',
    type: 'product'
  },
  {
    id: 'new_aesthetics',
    name: 'Thẩm Mỹ Mới',
    description: 'Thiết kế theo gu thẩm mỹ của từng thế hệ.',
    icon: 'Palette',
    colorClass: 'bg-pink-600',
    type: 'product'
  },
  {
    id: 'new_concepts',
    name: 'Khái Niệm Mới',
    description: 'Tạo ra thị trường mới, khái niệm hoàn toàn mới chưa ai làm.',
    icon: 'Lightbulb',
    colorClass: 'bg-indigo-600',
    type: 'product'
  },
  {
    id: 'new_expertise',
    name: 'Chuyên Môn Mới',
    description: 'Tư vấn phương thức tiếp thị và giải pháp bán hàng mới.',
    icon: 'Users',
    colorClass: 'bg-orange-600',
    type: 'marketing'
  },
  {
    id: 'new_context',
    name: 'Bối Cảnh Mới',
    description: 'Lên ý tưởng tiếp thị dựa trên bối cảnh sử dụng cụ thể.',
    icon: 'Layout',
    colorClass: 'bg-rose-600',
    type: 'marketing'
  }
];

export const DESIGN_STYLES: DesignStyle[] = [
  {
    id: 'minimalist',
    name: 'Tối Giản Hiện Đại',
    promptModifier: 'Apply a Minimalist Modern design style: clean lines, monochromatic color palette (whites, greys), matte finishes, functional simplicity, Scandinavian influence. Remove unnecessary ornamentation.',
    description: 'Sạch sẽ, công năng và đơn giản.',
    colorClass: 'bg-zinc-200 text-zinc-800'
  },
  {
    id: 'futuristic',
    name: 'Tương Lai Cyberpunk',
    promptModifier: 'Apply a Futuristic Cyberpunk design style: neon accents, dark metallic materials, sleek curves, carbon fiber textures, glowing interfaces, high-tech aesthetic.',
    description: 'Neon, công nghệ cao và bóng bẩy.',
    colorClass: 'bg-fuchsia-900 text-fuchsia-100'
  },
  {
    id: 'organic',
    name: 'Hữu Cơ Tự Nhiên',
    promptModifier: 'Apply an Organic Biophilic design style: natural flowing shapes, wood and stone textures, soft earth tones, parametric patterns inspired by nature, eco-friendly appearance.',
    description: 'Hình khối tự nhiên và chất liệu ấm áp.',
    colorClass: 'bg-emerald-900 text-emerald-100'
  },
  {
    id: 'industrial',
    name: 'Công Nghiệp Thô Mộc',
    promptModifier: 'Apply a Raw Industrial design style: exposed mechanisms, brushed steel, copper accents, rugged durability, utilitarian aesthetics, brutalist geometry.',
    description: 'Mạnh mẽ, thô mộc và tiện dụng.',
    colorClass: 'bg-slate-700 text-slate-200'
  },
  {
    id: 'luxury',
    name: 'Sang Trọng Cao Cấp',
    promptModifier: 'Apply a High Luxury design style: premium materials like gold, marble, and velvet, glossy finishes, elegant curves, sophisticated detailing, expensive and exclusive look.',
    description: 'Chất liệu cao cấp và sự thanh lịch.',
    colorClass: 'bg-amber-900 text-amber-100'
  }
];
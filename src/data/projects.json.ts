export interface Project {
  id: string
  name: string
  description: string
  client: string
  startDate: string
  endDate?: string
  status: 'planning' | 'in_progress' | 'completed' | 'on_hold'
  agents: {
    id: string
    name: string
    role: string
  }[]
  imageUrl?: string
}

export const projectsData: Project[] = [
  {
    id: '1',
    name: 'Company Website Redesign',
    description: 'Redesign เว็บไซต์บริษัทให้ทันสมัย รองรับ mobile และ dark mode',
    client: 'Internal',
    startDate: '2025-01-15',
    endDate: '2025-03-31',
    status: 'in_progress',
    agents: [
      { id: '1', name: 'สมชาย ใจดี', role: 'Lead' },
      { id: '2', name: 'สุนี ไชยวงศ์', role: 'Frontend' },
      { id: '4', name: 'นภา วงศ์ไทย', role: 'Designer' }
    ],
    imageUrl: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800'
  },
  {
    id: '2',
    name: 'E-Commerce Platform',
    description: 'พัฒนาแพลตฟอร์ม E-Commerce สำหรับลูกค้าในกลุ่มค้าปลีก',
    client: 'Retail Plus Co.',
    startDate: '2024-11-01',
    endDate: '2025-04-30',
    status: 'in_progress',
    agents: [
      { id: '1', name: 'สมชาย ใจดี', role: 'Lead' },
      { id: '3', name: 'วิชัย พัฒน์สุข', role: 'Backend' }
    ],
    imageUrl: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800'
  },
  {
    id: '3',
    name: 'Mobile Banking App',
    description: 'พัฒนาแอป Mobile Banking สำหรับธนาคารพาณิชย์',
    client: 'Bank of Thailand',
    startDate: '2024-06-01',
    endDate: '2024-12-31',
    status: 'completed',
    agents: [
      { id: '1', name: 'สมชาย ใจดี', role: 'Lead' },
      { id: '2', name: 'สุนี ไชยวงศ์', role: 'Frontend' },
      { id: '3', name: 'วิชัย พัฒน์สุข', role: 'Backend' }
    ],
    imageUrl: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=800'
  },
  {
    id: '4',
    name: 'Inventory Management System',
    description: 'ระบบจัดการคลังสินค้าสำหรับโรงงานผลิต',
    client: 'Factory Co.',
    startDate: '2025-02-01',
    status: 'planning',
    agents: [
      { id: '3', name: 'วิชัย พัฒน์สุข', role: 'Lead' }
    ],
    imageUrl: 'https://images.unsplash.com/photo-1553413077-190dd305871c?w=800'
  },
  {
    id: '5',
    name: 'Healthcare Portal',
    description: 'พอร์ทัลสำหรับผู้ป่วยและแพทย์ เชื่อมต่อข้อมูลการรักษา',
    client: 'Health Corp',
    startDate: '2024-09-01',
    endDate: '2024-11-30',
    status: 'completed',
    agents: [
      { id: '1', name: 'สมชาย ใจดี', role: 'Lead' },
      { id: '3', name: 'วิชัย พัฒน์สุข', role: 'Backend' },
      { id: '4', name: 'นภา วงศ์ไทย', role: 'Designer' }
    ],
    imageUrl: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800'
  }
]
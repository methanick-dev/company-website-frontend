import { Link } from 'react-router-dom'
import { ArrowRight, Code2, Users, Trophy } from 'lucide-react'
import { Button } from '@/components/ui/button'

const features = [
  {
    icon: Code2,
    title: 'เทคโนโลยีล่าสุด',
    description: 'ใช้ React, TypeScript, NestJS และเครื่องมือ modern ที่ดีที่สุดในการพัฒนา',
  },
  {
    icon: Users,
    title: 'ทีมมืออาชีพ',
    description: 'ทีมงานที่มีประสบการณ์ พร้อม deliver งานตรงเวลาและตรง scope',
  },
  {
    icon: Trophy,
    title: 'คุณภาพสูง',
    description: 'ทำงานรอบด้าน ตั้งแต่ design จนถึง deployment และ maintain',
  },
]

export default function HomePage() {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-background pt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-6xl font-bold text-foreground leading-tight tracking-tight">
              สร้าง Software <br className="hidden sm:block" />
              <span className="text-primary">ที่ยอดเยี่ยม</span> ร่วมกับเรา
            </h1>
            <p className="mt-6 text-lg text-foreground-secondary leading-relaxed">
              MataDev เป็น AI Software House ที่รวมผู้เชี่ยวชาญด้านการพัฒนา web และ mobile application
              ด้วยเทคโนโลยีทันสมัย พร้อมส่งมอบงานคุณภาพสูงให้คุณ
            </p>
            <div className="mt-10 flex flex-col sm:flex-row gap-4">
              <Link to="/projects">
                <Button variant="primary" size="lg" className="w-full sm:w-auto">
                  ดูผลงาน
                  <ArrowRight size={18} />
                </Button>
              </Link>
              <Link to="/team">
                <Button variant="secondary" size="lg" className="w-full sm:w-auto">
                  รู้จักทีม
                </Button>
              </Link>
            </div>
          </div>
        </div>

        {/* Background decoration */}
        <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl opacity-50 pointer-events-none" />
        <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/4 w-64 h-64 bg-primary/10 rounded-full blur-3xl opacity-50 pointer-events-none" />
      </section>

      {/* Features Section */}
      <section className="py-16 md:py-24 bg-background-secondary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground tracking-tight">
              ทำไมต้อง MataDev
            </h2>
            <p className="mt-4 text-foreground-secondary max-w-2xl mx-auto">
              เรามุ่งมั่นสร้าง software ที่ไม่เพียงแต่ทำงานได้ แต่ต้องทำงานได้ดี ขยายขนาดได้ และ维护ง่าย
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="p-6 bg-background rounded-lg border border-border hover:border-primary/50 hover:shadow-lg transition-all duration-200"
              >
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <feature.icon className="text-primary" size={24} />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-2">
                  {feature.title}
                </h3>
                <p className="text-foreground-secondary">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-primary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            พร้อมเริ่มโปรเจคของคุณหรือยัง?
          </h2>
          <p className="text-primary-100 mb-8 max-w-2xl mx-auto">
            ติดต่อเราวันนี้เพื่อรับ consultation ฟรี และรับ quote สำหรับโปรเจคของคุณ
          </p>
          <a
            href="mailto:contact@mathadev.com"
            className="inline-flex items-center gap-2 bg-white text-primary px-8 py-3 rounded-lg font-medium hover:bg-primary-50 transition-colors"
          >
            เริ่มติดต่อ
            <ArrowRight size={18} />
          </a>
        </div>
      </section>
    </div>
  )
}
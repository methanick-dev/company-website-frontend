import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="bg-background-secondary border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">M</span>
              </div>
              <span className="font-semibold text-foreground">MataDev</span>
            </div>
            <p className="text-sm text-foreground-muted">
              AI Software House สร้างซอฟต์แวร์คุณภาพสูงด้วยเทคโนโลยีล่าสุด
            </p>
          </div>

          {/* Links */}
          <div>
            <h3 className="font-medium text-foreground mb-4">ลิงก์</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-sm text-foreground-secondary hover:text-foreground transition-colors">
                  หน้าแรก
                </Link>
              </li>
              <li>
                <Link to="/team" className="text-sm text-foreground-secondary hover:text-foreground transition-colors">
                  ทีม
                </Link>
              </li>
              <li>
                <Link to="/projects" className="text-sm text-foreground-secondary hover:text-foreground transition-colors">
                  ผลงาน
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-medium text-foreground mb-4">ติดต่อ</h3>
            <ul className="space-y-2 text-sm text-foreground-muted">
              <li>📧 contact@mathadev.com</li>
              <li>📍 กรุงเทพฯ, ประเทศไทย</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border mt-8 pt-8 text-center">
          <p className="text-sm text-foreground-muted">
            © {new Date().getFullYear()} MataDev. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
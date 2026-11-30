import { AudioLines, ArrowRight, BookOpen, CalendarClock } from 'lucide-react'

interface Props {
  onSelectNearby: (pageId?: string) => void
  onSelectLabBooking: (pageId?: string) => void
}

export function HandbookSelector({ onSelectNearby, onSelectLabBooking }: Props) {
  return (
    <div className="handbook-app selector-app">
      <header className="app-header">
        <div className="brand">
          <div className="brand-mark" aria-hidden="true">
            <BookOpen size={24} />
          </div>
          <div>
            <span className="brand-name">Cổng Sổ Tay Sản Phẩm</span>
            <span className="brand-caption">Tài liệu yêu cầu, kiến trúc hệ thống, sơ đồ &amp; mã nguồn</span>
          </div>
        </div>
      </header>

      <main id="reading-content" className="reading-desk selector-desk">
        <div className="desk-topline">
          <div className="breadcrumbs">
            <BookOpen size={15} />
            <span>Thư viện sổ tay</span>
            <span>·</span>
            <strong>Chọn dự án để đọc</strong>
          </div>
          <span className="edition-label">2 sổ tay trong cùng hệ thống</span>
        </div>

        <section className="selector-hero">
          <span className="eyebrow">Sổ tay kỹ thuật phần mềm</span>
          <h1>Chọn sổ tay sản phẩm bạn muốn tra cứu</h1>
          <p className="lead full-lead">
            Mỗi cuốn sổ tay quản lý độc lập mục lục, yêu cầu nghiệp vụ, sơ đồ thiết kế và ánh xạ mã nguồn trên cùng một nền tảng đọc trực tuyến.
          </p>
        </section>

        <div className="handbook-cards" role="list">
          <article className="handbook-card" role="listitem">
            <div className="handbook-card-header">
              <span className="handbook-card-icon" aria-hidden="true">
                <AudioLines size={24} />
              </span>
              <div>
                <span className="eyebrow">Sổ tay 01 · Đã hoàn chỉnh</span>
                <h2>Nearby Stories Handbook</h2>
              </div>
            </div>
            <p className="handbook-card-summary">
              Hệ thống thuyết minh địa điểm đa ngôn ngữ (Việt, Anh, Nhật, Hàn, Trung) theo vị trí thực tế, kiến trúc microservices, dịch tự động và tổng hợp giọng đọc nền.
            </p>
            <ul className="handbook-card-highlights">
              <li>23 User Stories, 16 Business Rules &amp; 9 Use Cases v2</li>
              <li>35 sơ đồ hệ thống (Activity, DFD Level 0–2, ERD, Class, Sequence, Component, Deployment)</li>
              <li>32 bảng dữ liệu trên 4 database &amp; lịch sử 49 commit của nhóm phát triển</li>
            </ul>
            <div className="handbook-card-actions">
              <a
                href="#/nearby-stories/gioi-thieu"
                className="handbook-card-primary"
                onClick={e => {
                  e.preventDefault()
                  onSelectNearby('gioi-thieu')
                }}
              >
                <span>Mở Nearby Stories Handbook</span>
                <ArrowRight size={16} />
              </a>
              <div className="handbook-card-quicklinks" aria-label="Đi nhanh tới các mục Nearby Stories">
                <a
                  href="#/nearby-stories/use-case-tong-quat"
                  onClick={e => {
                    e.preventDefault()
                    onSelectNearby('use-case-tong-quat')
                  }}
                >
                  Use Case
                </a>
                <a
                  href="#/nearby-stories/dfd-level-0"
                  onClick={e => {
                    e.preventDefault()
                    onSelectNearby('dfd-level-0')
                  }}
                >
                  DFD
                </a>
                <a
                  href="#/nearby-stories/erd-catalog"
                  onClick={e => {
                    e.preventDefault()
                    onSelectNearby('erd-catalog')
                  }}
                >
                  ERD
                </a>
              </div>
            </div>
          </article>

          <article className="handbook-card" role="listitem">
            <div className="handbook-card-header">
              <span className="handbook-card-icon" aria-hidden="true">
                <CalendarClock size={24} />
              </span>
              <div>
                <span className="eyebrow">Sổ tay 02</span>
                <h2>Lab Booking Handbook</h2>
              </div>
            </div>
            <p className="handbook-card-summary">
              Sổ tay phân tích và thiết kế hệ thống đặt lịch mượn thiết bị phòng thực hành Lab Booking.
            </p>
            <ul className="handbook-card-highlights">
              <li>Yêu cầu chức năng, quy tắc nghiệp vụ và 6 use case trọng tâm</li>
              <li>Sơ đồ hoạt động, tuần tự, trạng thái, lớp và ERD</li>
              <li>Giao diện minh họa và liên kết mã nguồn liên quan</li>
            </ul>
            <div className="handbook-card-actions">
              <a
                href="#/lab-booking"
                className="handbook-card-primary"
                onClick={e => {
                  e.preventDefault()
                  onSelectLabBooking()
                }}
              >
                <span>Mở Lab Booking Handbook</span>
                <ArrowRight size={16} />
              </a>

            </div>
          </article>
        </div>
      </main>
    </div>
  )
}

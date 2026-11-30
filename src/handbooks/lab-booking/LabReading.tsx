import { useState } from 'react'
import reading from './reading-data.json'
import schema from './erd-schema.json'
import screenSources from './screen-sources.json'
import { diagramDetails } from './diagram-details'

type Page = { id: string; title: string; body: string; image?: string }
type Props = { page: Page; navigate: (id: string) => void }
const erdSchema = schema as Record<string, { columns: { name: string; key: string; type: string }[]; references: { table: string; name: string }[] }>
const screenLinks = screenSources as Record<string, { name: string; url: string }>
const ucData = reading.uc as Record<string, { label: string; value: string }[]>
const tableDescriptions: Record<string, string> = {
  Users:'Thông tin tài khoản người dùng.', Roles:'Các vai trò được định nghĩa trong hệ thống.', UserRoles:'Liên kết tài khoản với vai trò.', UserClaims:'Các claim gắn với tài khoản.', RoleClaims:'Các claim gắn với vai trò.', UserLogins:'Thông tin đăng nhập bên ngoài của tài khoản.', UserTokens:'Token liên quan đến tài khoản.', DeviceTypes:'Danh mục loại thiết bị.', Devices:'Từng tài sản thiết bị và loại tương ứng.', BorrowRequests:'Thông tin chung và trạng thái của yêu cầu mượn.', BorrowRequestLines:'Các dòng loại thiết bị và số lượng trong yêu cầu.', DeviceAssignments:'Các thiết bị cụ thể được gán cho yêu cầu.', HandoverRecords:'Phiếu ghi nhận một lần bàn giao.', HandoverLines:'Chi tiết thiết bị được bàn giao.', ReturnRecords:'Biên bản ghi nhận một lần tiếp nhận trả.', ReturnLines:'Chi tiết thiết bị và kết quả nhận trả.', MaintenanceWindows:'Khoảng thời gian bảo trì của thiết bị.', BorrowRequestIssues:'Các vấn đề cần theo dõi của yêu cầu mượn.', BorrowRequestEvents:'Các sự kiện liên quan yêu cầu mượn.', DeviceTypeEvents:'Các sự kiện liên quan loại thiết bị.', DeviceEvents:'Các sự kiện liên quan thiết bị.', MaintenanceWindowEvents:'Các sự kiện liên quan lịch bảo trì.', UserEvents:'Các sự kiện liên quan tài khoản.', Notifications:'Thông báo gửi đến người dùng.'
}
const sourceGroups: Record<number, number[]> = {
  19:[10,11],20:[10],21:[10],22:[11],23:[0],24:[0],25:[11],26:[9],27:[10],28:[12],29:[3,9],30:[5,12],31:[0],32:[0],33:[2],34:[9],35:[3,4],36:[5],37:[6],38:[7],39:[9,10],40:[8],41:[11],42:[11]
}
function useCaseNumber(page: Page): number | undefined {
  const direct = page.id.match(/^uc([1-6])$/)
  const figure = page.title.match(/UC([1-6])/)
  return Number((direct || figure)?.[1]) || undefined
}
function entriesFor(number: number, labels: RegExp) {
  return (ucData[`uc${number}`] || []).filter(row => labels.test(row.label))
}
function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return <section className="lab-reading-section"><h3>{title}</h3>{children}</section>
}
function Rows({ rows }: { rows: {label: string; value: string}[] }) {
  return <>{rows.map((row, i) => <p key={row.label+i}>{row.label.startsWith('Bước') && <strong>{row.label}. </strong>}{row.value.replace(/`/g, '')}</p>)}</>
}
export function LabReading({ page, navigate }: Props) {
  const [tab, setTab] = useState<'explain'|'code'>('explain')
  const number = useCaseNumber(page)
  const figure = Number(page.id.replace('hinh-', ''))
  const isUc = !!number
  const sourceIndexes = isUc ? [number + 2] : sourceGroups[figure] || []
  const screenLink = screenLinks[String(figure)]
  const sources = screenLink ? [{ topic: 'Trang giao diện', links: [screenLink] }] : sourceIndexes.flatMap(i => reading.sources[i] ? [reading.sources[i]!] : [])
  const related = number ? [2+number-1, 8+number-1, ...({1:[14,29],2:[],3:[15,30],4:[16],5:[17],6:[18]}[number] || [])].map(n => `hinh-${String(n).padStart(2,'0')}`) : []
  const isErd = figure === 22
  const isScreenshot = figure >= 32
  const sentences = page.body.match(/[^.!?]+[.!?]+(?:\s|$)|[^.!?]+$/g)?.map(x => x.trim()).filter(Boolean) || [page.body]
  return <>
    <div className="lab-reading-tabs" role="tablist" aria-label={`Nội dung ${page.title}`}>
      <button role="tab" aria-selected={tab === 'explain'} onClick={() => setTab('explain')}>Giải thích</button>
      {sources.length > 0 && <button role="tab" aria-selected={tab === 'code'} onClick={() => setTab('code')}>Mã nguồn</button>}
    </div>
    {tab === 'code' ? <div role="tabpanel"><h2>Mã nguồn liên quan</h2><p className="lab-source-note">Các liên kết trỏ đến phiên bản df096636 được ghi trong tài liệu dự án.</p>{sources.map(source => <Section title={source.topic} key={source.topic}>{source.links.map(link => <div className="lab-code-link" key={link.url}><strong>{link.name}</strong><a href={link.url} target="_blank" rel="noreferrer">Xem trên GitHub ↗</a></div>)}</Section>)}</div> : <div role="tabpanel">
      <h2>{page.title.replace(/^Hình \d+ · /, '')}</h2>
      {page.image && <Section title={isScreenshot ? 'Mục đích màn hình' : 'Cách đọc sơ đồ'}>{sentences.map((sentence, i) => <p key={i}>{sentence}</p>)}</Section>}
      {isUc && <>
        <p className="lab-source-note">Thông tin dưới đây trình bày đặc tả PRD. Ghi chú đối chiếu mã nguồn nằm bên dưới khi có khác biệt.</p><Section title="Mục tiêu theo PRD"><Rows rows={entriesFor(number, /^Tóm tắt$/)} /></Section>
        <Section title="Tác nhân và điều kiện trước"><Rows rows={entriesFor(number, /^(Tác nhân|Tiền điều kiện)$/)} /></Section>
        <Section title="Luồng chính theo PRD"><Rows rows={entriesFor(number, /^Bước/)} /></Section>
        <Section title="Nhánh thay thế và ngoại lệ theo PRD"><Rows rows={entriesFor(number, /^Luồng (thay thế|ngoại lệ)$/)} /></Section>
        <Section title="Kết quả"><Rows rows={entriesFor(number, /^Hậu điều kiện$/)} /></Section>
        {number === 1 && <Section title="Đối chiếu với mã nguồn"><p>Gợi ý khung giờ khác được mô tả trong PRD. Cần xác minh luồng chạy trước khi khẳng định chức năng này đã được triển khai.</p></Section>}
        {number === 3 && <Section title="Đối chiếu với mã nguồn"><p>Nếu xác nhận duyệt thất bại do thiết bị mất khả dụng, yêu cầu vẫn Pending. Từ chối là thao tác riêng và cần lý do.</p></Section>}
        <Section title="Nội dung liên quan"><div className="lab-related"><button onClick={() => navigate(`uc${number}`)}>Đặc tả UC{number}</button>{related.filter(id => id !== page.id).map(id => <button key={id} onClick={() => navigate(id)}>Hình {id.slice(-2)}</button>)}</div></Section>
      </>}
      {(diagramDetails[figure] || []).map(section => <Section key={section.title} title={section.title}>{section.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}</Section>)}
      {isErd && <><Section title="Cách đọc quan hệ"><p>PK là khóa chính, FK là khóa ngoại. Theo đường nối từ bảng cha đến bảng con để xem các bản ghi liên quan. Các phiếu và dòng chi tiết giúp đối chiếu thiết bị đã giao và đã trả.</p></Section><Section title="Các bảng trong sơ đồ">{reading.erdTables.map(name => <div className="lab-schema-item" key={name}><strong>{name}</strong><p>{tableDescriptions[name]}</p>{erdSchema[name] && <><p>Khóa trong sơ đồ: {erdSchema[name].columns.filter(column => column.key).map(column => `${column.name} (${column.key})`).join(', ') || 'xem sơ đồ'}.</p>{erdSchema[name].references.length > 0 && <p>Tham chiếu đến: {[...new Set(erdSchema[name].references.map(ref => ref.table))].join(', ')}.</p>}<details><summary>Xem các cột trong sơ đồ</summary><ul>{erdSchema[name].columns.map(column => <li key={column.name}><code>{column.name}</code> · {column.type}{column.key ? ` · ${column.key}` : ''}</li>)}</ul></details></>}</div>)}</Section></>}
      {page.id === 'hinh-27' && <Section title="Đối chiếu thiết kế"><p>Sơ đồ từng thể hiện gia hạn ở OverdueState. Phiên bản mã được dẫn áp dụng cho Approved hoặc InUse và còn trong hạn tương ứng.</p></Section>}
      {page.id === 'hinh-31' && <Section title="Đối chiếu triển khai"><p>Báo cáo minh họa HTTPS và db-init. Cấu hình demo trong repo dùng dịch vụ migrate và WEB_PORT mặc định 3000.</p></Section>}
      {isScreenshot && <Section title="Đọc cùng nghiệp vụ"><p>Ảnh minh họa một trạng thái của màn hình trong báo cáo. Đối chiếu thao tác với đặc tả và sơ đồ liên quan để theo dõi toàn bộ quy trình.</p></Section>}
    </div>}
  </>
}

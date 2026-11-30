import { useEffect, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, BookOpen, Boxes, CalendarClock, ClipboardList, Database, Files, FileText, GitCompareArrows, Github, Layers, Menu, Monitor, Network, Volume2, VolumeX, Workflow, X } from 'lucide-react'
import pages from './content.json'
import { LabReading } from './LabReading'
import { LabOverview } from './LabOverview'
import { handbookAsset } from '../../shared/lib/assets'
import { playPaper, turnPaper } from '../../shared/lib/paper'
import './lab-booking.css'

interface Props { pageId: string; onNavigate: (id: string) => void; onBackToSelector: () => void }
type Page = { id: string; title: string; body: string; group: string; image?: string }
const allPages: Page[] = pages
const diagramAuthors: Record<number, string> = { 1:'Nhân', 2:'Huy', 3:'Huy', 4:'Huy', 5:'Huy', 6:'Huy', 7:'Huy', 8:'Huy', 9:'Huy', 10:'Huy', 11:'Huy', 12:'Huy', 13:'Huy', 14:'Bảo', 15:'Nhân', 16:'Nhân', 17:'Nhân', 18:'Phong', 19:'Phong', 20:'Bảo', 21:'Phong', 22:'Phong', 23:'Phong', 24:'Bảo', 25:'Phong', 26:'Phong', 27:'Phong', 28:'Phong', 29:'Bảo', 30:'Bảo', 31:'Bảo' }
const normalise = (value: string) => value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').toLowerCase()

function inline(text: string) {
  return text.split(/(\[[^\]]+\]\(https?:\/\/[^)]+\)|\*\*[^*]+\*\*|`[^`]+`)/g).map((part, index) => {
    const link = part.match(/^\[([^\]]+)\]\((https?:\/\/[^)]+)\)$/)
    if (link) return <a key={index} href={link[2]} target="_blank" rel="noreferrer">{link[1]}</a>
    if (part.startsWith('**') && part.endsWith('**')) return <strong key={index}>{part.slice(2, -2)}</strong>
    if (part.startsWith('`') && part.endsWith('`')) return <code key={index}>{part.slice(1, -1)}</code>
    return part
  })
}

function Article({ text }: { text: string }) {
  const blocks = text.split(/\n\s*\n/).filter(Boolean)
  return <div className="lab-article">{blocks.map((block, index) => {
    const lines = block.split('\n')
    if (lines[0]?.startsWith('|')) {
      const rows = lines.filter(line => line.startsWith('|') && !/^\|[\s:|-]+\|$/.test(line)).map(line => line.slice(1, -1).split('|').map(cell => cell.trim()))
      return <div className="lab-table-wrap" key={index}><table><thead><tr>{rows[0]?.map((cell, i) => <th key={i}>{inline(cell)}</th>)}</tr></thead><tbody>{rows.slice(1).map((row, i) => <tr key={i}>{row.map((cell, j) => <td key={j}>{inline(cell)}</td>)}</tr>)}</tbody></table></div>
    }
    if (block.startsWith('### ')) return <h3 key={index}>{inline(block.replace(/^#+\s*/, ''))}</h3>
    if (lines.every(line => line.startsWith('- '))) return <ul key={index}>{lines.map((line, i) => <li key={i}>{inline(line.slice(2))}</li>)}</ul>
    return <p key={index}>{inline(block)}</p>
  })}</div>
}

export function LabBookingHandbook({ pageId, onNavigate, onBackToSelector }: Props) {
  const current = allPages.find(page => page.id === pageId) ?? allPages[0]!
  const index = allPages.indexOf(current)
  const bookRef = useRef<HTMLDivElement>(null)
  const activeTurn = useRef<ReturnType<typeof turnPaper> | null>(null)
  const [turning, setTurning] = useState(false)
  const [sound, setSound] = useState(() => { try { return localStorage.getItem('lab-handbook-sound') !== 'false' } catch { return true } })
  const [query, setQuery] = useState('')
  const [sidebar, setSidebar] = useState(false)
  const [zoom, setZoom] = useState(false)
  const [scale, setScale] = useState(1)
  useEffect(() => () => { activeTurn.current?.cancel() }, [])
  useEffect(() => { try { localStorage.setItem('lab-handbook-sound', String(sound)) } catch { /* Preference remains in memory. */ } }, [sound])
  function turnPage(id: string, forward: boolean) {
    if (turning) return
    const oldBook = bookRef.current?.cloneNode(true) as HTMLElement | undefined
    onNavigate(id)
    if (sound) playPaper()
    if (oldBook && bookRef.current) {
      setTurning(true)
      const animation = turnPaper(oldBook, bookRef.current, forward)
      activeTurn.current = animation
      void animation.finished.then(() => { if (activeTurn.current === animation) { activeTurn.current = null; setTurning(false) } })
    }
  }
  useEffect(() => { setZoom(false); setScale(1); setSidebar(false) }, [pageId])
  useEffect(() => { const escape = (event: KeyboardEvent) => { if (event.key === 'Escape') setZoom(false) }; window.addEventListener('keydown', escape); return () => window.removeEventListener('keydown', escape) }, [])
  const matches = (page: Page) => normalise(`${page.title} ${page.id} ${page.body}`).includes(normalise(query.trim()))
  const entry = (page: Page) => <a key={page.id} href={`#/lab-booking/${page.id}`} aria-current={current.id === page.id ? 'page' : undefined} className="toc-direct" onClick={event => { event.preventDefault(); onNavigate(page.id) }}>{page.title}</a>
  return <div className="handbook-app lab-booking">
    <header className="app-header"><div className="brand"><a className="back-to-selector" href="#/" onClick={event => { event.preventDefault(); onBackToSelector() }}><ArrowLeft size={16}/> Chọn sổ tay</a><button className="menu-button" aria-label="Mở mục lục" onClick={() => setSidebar(!sidebar)}><Menu /></button><div className="brand-mark" aria-hidden="true"><CalendarClock size={25}/></div><div><a className="brand-name" href="#/lab-booking/gioi-thieu">Lab Booking</a><span className="brand-caption">Sổ tay sản phẩm & thiết kế hệ thống</span></div></div><nav className="header-actions" aria-label="Tài liệu và tùy chọn đọc">
      <a className="header-resource" href={handbookAsset('lab-booking', 'documents/bao-cao-lab-booking.docx')} download aria-label="Bản báo cáo"><FileText size={17}/><span className="header-label">Bản báo cáo</span><span className="header-label-short">Báo cáo</span></a>
      <a className="header-resource" href="https://docs.google.com/spreadsheets/d/1esachxknsvPyMXjCj-Yod7SExSXJcPPkNl8USgJ9VA0/edit?usp=sharing" target="_blank" rel="noreferrer" aria-label="Quản lí công việc"><ClipboardList size={17}/><span className="header-label">Quản lí công việc</span><span className="header-label-short">Công việc</span></a>
      <a className="header-resource" href="https://github.com/n1giahuy/lab-booking" target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={17}/><span>GitHub</span></a>
      <a className="header-resource" href="https://docs.google.com/document/d/1-4ETz3bM-aRfg288WRcaGQS0GVNzN0MB7kSCVmPRMQA/edit?usp=sharing" target="_blank" rel="noreferrer" aria-label="Product Requirement Document"><Files size={17}/><span className="header-label">Product Requirement Document</span><span className="header-label-short">PRD</span></a>
      <button className={'sound-toggle' + (sound ? ' sound-on' : '')} type="button" aria-pressed={sound} aria-label={'Tiếng giấy: ' + (sound ? 'bật' : 'tắt')} onClick={() => setSound(value => !value)}>{sound ? <Volume2 size={17}/> : <VolumeX size={17}/>}<span className="header-label">Tiếng giấy: {sound ? 'bật' : 'tắt'}</span><span className="header-label-short">Tiếng giấy</span></button>
    </nav></header>
    <div className="app-layout">{sidebar && <button className="sidebar-scrim" aria-label="Đóng mục lục" onClick={() => setSidebar(false)} />}
      <aside className={'app-sidebar' + (sidebar ? ' sidebar-open' : '')}><div className="sidebar-heading"><strong>Mục lục</strong><button className="close-sidebar" aria-label="Đóng mục lục" onClick={() => setSidebar(false)}><X /></button></div><div className="toc-search"><input aria-label="Tìm trong sổ tay" placeholder="Tìm nội dung..." value={query} onChange={event => setQuery(event.target.value)} /></div><nav className="toc" aria-label="Mục lục Lab Booking">
        {allPages.filter(page => ['gioi-thieu', 'yeu-cau'].includes(page.id) && matches(page)).map(entry)}
        {[
          { title: 'Use Case', icon: BookOpen, ids: ['danh-muc', 'hinh-01', 'uc1', 'uc2', 'uc3', 'uc4', 'uc5', 'uc6', 'hinh-02', 'hinh-03', 'hinh-04', 'hinh-05', 'hinh-06', 'hinh-07'] },
          { title: 'Activity Diagram', icon: Workflow, ids: [8, 9, 10, 11, 12, 13] },
          { title: 'Sequence Diagram', icon: GitCompareArrows, ids: [14, 15, 16, 17, 18] },
          { title: 'Class Diagram', icon: Boxes, ids: [19, 25, 26, 27, 28] },
          { title: 'State Diagram', icon: Workflow, ids: [20, 21] },
          { title: 'ERD', icon: Database, ids: [22] },
          { title: 'Communication Diagram', icon: Network, ids: [29, 30] },
          { title: 'Architecture & Deployment', icon: Layers, ids: [23, 24, 31] },
          { title: 'Giao diện hệ thống', icon: Monitor, ids: [32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42] },
        ].map(group => {
          const items = group.ids.map(id => allPages.find(page => page.id === (typeof id === 'number' ? `hinh-${String(id).padStart(2, '0')}` : id))).filter((page): page is Page => Boolean(page) && (matches(page!) || normalise(group.title).includes(normalise(query.trim()))))
          const Icon = group.icon
          return items.length ? <details className="lab-nav-group" key={group.title} open={!!query || items.some(page => page.id === current.id)}><summary><Icon size={17} /><span>{group.title}</span></summary><div className="lab-nav-children">{items.map(entry)}</div></details> : null
        })}
        {allPages.filter(page => page.id === 'ket-luan' && matches(page)).map(entry)}
      </nav></aside>
      <main className="reading-desk"><div className="desk-topline"><div className="breadcrumbs"><a href="#/" onClick={event => { event.preventDefault(); onBackToSelector() }}><BookOpen size={15}/> Tất cả sổ tay</a> / Lab Booking / {current.title}</div></div>
      {current.image ? <div className="book" ref={bookRef} aria-busy={turning}><section className="leaf leaf-left"><h1>{current.title}</h1><button className="lab-image-button" onClick={() => setZoom(true)}><img src={handbookAsset('lab-booking', current.image)} alt={current.title}/><span>Nhấn để phóng to</span></button>{diagramAuthors[Number(current.id.slice(-2))] && <p className="lab-diagram-credit">Người thực hiện: <strong>{diagramAuthors[Number(current.id.slice(-2))]}</strong></p>}</section><section className="leaf leaf-right"><LabReading key={current.id} page={current} navigate={onNavigate}/></section></div> : current.id.startsWith('uc') ? <div className="book" ref={bookRef} aria-busy={turning}><section className="leaf leaf-left"><h1>{current.title}</h1><p>Đặc tả use case theo tài liệu PRD.</p><button className="cross-link" onClick={() => onNavigate(`hinh-${String(Number(current.id.slice(2)) + 1).padStart(2, '0')}`)}>Xem sơ đồ Use Case</button></section><section className="leaf leaf-right"><LabReading key={current.id} page={current} navigate={onNavigate}/><details><summary>Xem bảng đặc tả đầy đủ</summary><Article text={current.body}/></details></section></div> : <div className="book book-wide" ref={bookRef} aria-busy={turning}><section className="paper-full"><h1>{current.title}</h1>{['gioi-thieu', 'yeu-cau', 'ket-luan'].includes(current.id) ? <LabOverview id={current.id}/> : <Article text={current.body}/>}</section></div>}
      <nav className="page-navigation" aria-label="Lật trang"><button disabled={index === 0 || turning} onClick={() => turnPage(allPages[index-1]!.id, false)}><ArrowLeft size={17}/> Trang trước</button><span>Mục {index+1} / {allPages.length}</span><button disabled={index === allPages.length-1 || turning} onClick={() => turnPage(allPages[index+1]!.id, true)}>Trang sau <ArrowRight size={17}/></button></nav></main></div>
      {zoom && current.image && <div className="lab-modal" role="dialog" aria-modal="true" aria-label={current.title} onClick={() => setZoom(false)}><div className="lab-modal-content" onClick={event => event.stopPropagation()}><header><strong>{current.title}</strong><button onClick={() => setZoom(false)} aria-label="Đóng hình"><X/></button></header><div className="lab-zoom-controls"><button onClick={() => setScale(Math.max(1, scale-.25))}>−</button><span>{Math.round(scale*100)}%</span><button onClick={() => setScale(Math.min(3, scale+.25))}>+</button><a href={handbookAsset('lab-booking', current.image)} download>Tải ảnh</a></div><div className="lab-zoom-stage"><img src={handbookAsset('lab-booking', current.image)} alt={current.title} style={{ width: `${scale*100}%` }}/></div></div></div>}
  </div>
}


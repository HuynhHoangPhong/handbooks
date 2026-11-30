import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { LabReading } from './LabReading'

describe('Lab Booking reading content', () => {
  it('shows UC3 flows and its source links', () => {
    render(<LabReading page={{ id: 'hinh-15', title: 'Sơ đồ tuần tự UC3 — Xét duyệt', body: 'Kiểm tra lại lịch.', image: 'diagram.png' }} navigate={vi.fn()} />)
    expect(screen.getByText('Luồng chính theo PRD')).toBeInTheDocument()
    expect(screen.getByText('Đối chiếu với mã nguồn')).toBeInTheDocument()
    fireEvent.click(screen.getByRole('tab', { name: 'Mã nguồn' }))
    expect(screen.getByText('ApproveBorrowRequestHandler.cs')).toBeInTheDocument()
    expect(screen.getByText('RejectBorrowRequestHandler.cs')).toBeInTheDocument()
  })
  it('lists all ERD tables without diagram rendering elements', () => {
    render(<LabReading page={{ id: 'hinh-22', title: 'ERD', body: 'Theo dõi quan hệ.', image: 'erd.png' }} navigate={vi.fn()} />)
    expect(screen.getByText('BorrowRequests')).toBeInTheDocument()
    expect(screen.getByText('Notifications')).toBeInTheDocument()
    expect(screen.queryByText('Users_bg')).not.toBeInTheDocument()
  })
})

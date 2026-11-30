import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { App } from './App'

afterEach(cleanup)

beforeEach(() => {
  window.scrollTo = () => {}
  location.hash = ''
})

describe('App multi-handbook navigation and legacy routes', () => {
  it('opens the handbook selector at #/ and navigates between both handbooks', () => {
    location.hash = '#/'
    render(<App />)

    expect(screen.getByRole('heading', { name: 'Chọn sổ tay sản phẩm bạn muốn tra cứu' })).toBeVisible()
    expect(screen.getByRole('heading', { name: 'Nearby Stories Handbook' })).toBeVisible()
    expect(screen.getByRole('heading', { name: 'Lab Booking Handbook' })).toBeVisible()

    // Switch to Lab Booking
    fireEvent.click(screen.getByRole('link', { name: /Mở Lab Booking Handbook/ }))
    expect(location.hash).toBe('#/lab-booking/gioi-thieu')
    expect(screen.getByRole('heading', { name: 'Giới thiệu' })).toBeVisible()

    // Return to selector via header button
    fireEvent.click(screen.getByRole('link', { name: 'Chọn sổ tay' }))
    expect(location.hash).toBe('#/')
    expect(screen.getByRole('heading', { name: 'Chọn sổ tay sản phẩm bạn muốn tra cứu' })).toBeVisible()

    // Switch to Nearby Stories
    fireEvent.click(screen.getByRole('link', { name: /Mở Nearby Stories Handbook/ }))
    expect(location.hash).toBe('#/nearby-stories/gioi-thieu')
    expect(screen.getByRole('heading', { name: /Khám phá địa điểm/ })).toBeVisible()

    // Return to selector from Nearby Stories
    fireEvent.click(screen.getByRole('link', { name: 'Chọn sổ tay' }))
    expect(location.hash).toBe('#/')
  })

  it('opens deep links directly such as #/nearby-stories/uc6 and renders diagram assets under nearby-stories/', () => {
    location.hash = '#/nearby-stories/uc6'
    render(<App />)

    expect(location.hash).toBe('#/nearby-stories/uc6')
    expect(screen.getByRole('heading', { name: 'Xuất bản nội dung thuyết minh' })).toBeVisible()
    const img = screen.getByRole('img', { name: 'Activity diagram · UC6' })
    expect(img.getAttribute('src')).toContain('nearby-stories/diagrams/uc6-activity.png')
  })

  it('redirects legacy Nearby Stories links such as #/uc6 to #/nearby-stories/uc6', () => {
    location.hash = '#/uc6'
    render(<App />)

    expect(location.hash).toBe('#/nearby-stories/uc6')
    expect(screen.getByRole('heading', { name: 'Xuất bản nội dung thuyết minh' })).toBeVisible()
  })
})


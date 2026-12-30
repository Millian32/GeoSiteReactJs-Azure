import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import { afterEach, expect, test } from 'vitest'
import App from './App.jsx'
import photos from './data/photos.json'

afterEach(cleanup)

const open = (url) =>
  render(
    <MemoryRouter initialEntries={[url]}>
      <App />
    </MemoryRouter>,
  )

const shownPhotos = () => screen.getAllByRole('img').map((img) => img.getAttribute('src'))

test('an old gallery URL shows that gallery, 12 photos at a time', () => {
  open('/Home/PicsListView?menuSelected=IowaPrison')
  const total = photos['iowa-prison'].length

  expect(shownPhotos()).toHaveLength(12)
  expect(screen.getByText(`1 - 12 of ${total} items`)).toBeTruthy()

  fireEvent.click(screen.getByRole('button', { name: 'Last page' }))
  expect(shownPhotos()).toHaveLength(total % 12 || 12)
  expect(shownPhotos().at(-1)).toContain(encodeURIComponent(photos['iowa-prison'].at(-1)))
})

test('choosing another gallery from the menu starts it on page 1', () => {
  open('/photos/iowa-prison')
  fireEvent.click(screen.getByRole('button', { name: 'Last page' }))

  fireEvent.click(screen.getByRole('button', { name: /Project Photos/ }))
  fireEvent.click(screen.getByRole('link', { name: 'Camp Ripley' }))

  expect(screen.getByText(`1 - 12 of ${photos['camp-ripley'].length} items`)).toBeTruthy()
  expect(screen.queryByRole('link', { name: 'Camp Ripley' })).toBeNull()
})

test('old page URLs redirect regardless of letter case', () => {
  open('/home/listofjobs_gov')
  expect(screen.getByRole('heading', { name: 'List Of Jobs - Government' })).toBeTruthy()
})

test.each(['/nope', '/jobs/nope', '/photos/nope'])('%s shows the not-found page', (url) => {
  open(url)
  expect(screen.getByRole('heading', { name: 'Page not found' })).toBeTruthy()
})

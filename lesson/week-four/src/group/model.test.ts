import { test, expect } from 'vitest'
// @ts-expect-error Editable JavaScript for this lesson.
import * as model from './model.js'
const { initial, events, stories, visible, question, toggle, summary, clean } = model
test('audiences match, later messages cannot appear earlier', () => {
  for (let k = 0; k < stories.length; k++) {
    const q = question(k)
    for (const i of [0, 1, 2]) {
      const list = visible(k, i, q.index)
      expect(list.some((e: { n: number }) => e.n === q.index)).toBe(q.people.includes(i))
      expect(list.every((e: { n: number }) => e.n <= q.index)).toBe(true)
    }
    expect(events(k, [2]).at(-1).to).toEqual([2, 3])
  }
})
test('no free text or personal metadata in the work file', () => {
  const s = initial()
  expect(clean({ ...s, myText: 'only for me' })).toEqual(s)
  expect(clean({ ...s, actions: [1] })).toBeNull()
  expect(toggle([2, 0], 3)).toEqual([3])
  expect(summary([2]).adult).toBe(true)
})

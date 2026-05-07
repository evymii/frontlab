import { describe, it, expect } from 'vitest'
import { taskStats } from '../src/utils/taskStats'

describe('taskStats', () => {
  it('returns zeros for an empty array', () => {
    const stats = taskStats([])
    expect(stats).toEqual({
      totalCount: 0,
      completedCount: 0,
      activeCount: 0,
      completionRate: 0,
    })
  })

  it('counts active and completed correctly', () => {
    // Arrange
    const tasks = [
      { id: 1, completed: true },
      { id: 2, completed: false },
      { id: 3, completed: true },
      { id: 4, completed: false },
    ]
    // Act
    const stats = taskStats(tasks)
    // Assert
    expect(stats.totalCount).toBe(4)
    expect(stats.completedCount).toBe(2)
    expect(stats.activeCount).toBe(2)
  })

  it('calculates completion rate as percentage', () => {
    const tasks = [
      { id: 1, completed: true },
      { id: 2, completed: true },
      { id: 3, completed: true },
      { id: 4, completed: false },
    ]
    expect(taskStats(tasks).completionRate).toBe(75)
  })

  it('handles all-completed list', () => {
    const tasks = [
      { id: 1, completed: true },
      { id: 2, completed: true },
    ]
    const stats = taskStats(tasks)
    expect(stats.completionRate).toBe(100)
    expect(stats.activeCount).toBe(0)
  })

  it('defaults to empty array when called without args', () => {
    expect(taskStats().totalCount).toBe(0)
  })
})

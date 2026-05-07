export function taskStats(tasks = []) {
  const totalCount = tasks.length
  const completedCount = tasks.filter((t) => t.completed).length
  const activeCount = totalCount - completedCount

  const completionRate =
    totalCount === 0 ? 0 : Math.round((completedCount / totalCount) * 100)

  return { totalCount, completedCount, activeCount, completionRate }
}

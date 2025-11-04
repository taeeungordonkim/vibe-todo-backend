type Props = {
  completed: 'all' | 'true' | 'false'
  priority: '' | 'low' | 'medium' | 'high'
  onChange: (next: { completed: 'all' | 'true' | 'false'; priority: '' | 'low' | 'medium' | 'high' }) => void
}

export default function TodoFilters({ completed, priority, onChange }: Props) {
  return (
    <div className="filters">
      <select
        value={completed}
        onChange={(e) => onChange({ completed: e.target.value as Props['completed'], priority })}
      >
        <option value="all">전체</option>
        <option value="true">완료</option>
        <option value="false">미완료</option>
      </select>
      <select
        value={priority}
        onChange={(e) => onChange({ completed, priority: e.target.value as Props['priority'] })}
      >
        <option value="">우선순위(전체)</option>
        <option value="low">low</option>
        <option value="medium">medium</option>
        <option value="high">high</option>
      </select>
    </div>
  )
}





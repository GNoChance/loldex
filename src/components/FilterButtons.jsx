import './FilterButtons.css'

const ROLES = [
  { id: 'all', label: 'Tous' },
  { id: 'Mage', label: 'Mage' },
  { id: 'Marksman', label: 'Tireur' },
  { id: 'Tank', label: 'Tank' },
  { id: 'Support', label: 'Support' },
  { id: 'Assassin', label: 'Assassin' },
  { id: 'Fighter', label: 'Combattant' },
]

export default function FilterButtons({ selectedRole, onRoleSelect }) {
  return (
    <div className="filter-buttons">
      {ROLES.map(role => (
        <button
          key={role.id}
          className={`filter-btn ${selectedRole === role.id ? 'active' : ''}`}
          onClick={() => onRoleSelect(role.id)}
        >
          {role.label}
        </button>
      ))}
    </div>
  )
}

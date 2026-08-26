import { useState, useEffect } from 'react'
import SearchBar from '../components/SearchBar'
import FilterButtons from '../components/FilterButtons'
import ChampionCard from '../components/ChampionCard'
import ChampionDetail from '../components/ChampionDetail'
import axios from 'axios'
import './Home.css'

export default function Home() {
  const [champions, setChampions] = useState([])
  const [filteredChampions, setFilteredChampions] = useState([])
  const [selectedChampion, setSelectedChampion] = useState(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedRole, setSelectedRole] = useState('all')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchChampions()
  }, [])

  const fetchChampions = async () => {
    try {
      const response = await axios.get(
        'https://ddragon.leagueoflegends.com/cdn/14.1.1/data/fr_FR/champion.json'
      )
      const champArray = Object.values(response.data.data)
      setChampions(champArray)
      setFilteredChampions(champArray)
      setLoading(false)
    } catch (error) {
      console.error('Erreur lors du chargement des champions:', error)
      setLoading(false)
    }
  }

  const handleSearch = (term) => {
    setSearchTerm(term)
    applyFilters(term, selectedRole)
  }

  const handleRoleFilter = (role) => {
    setSelectedRole(role)
    applyFilters(searchTerm, role)
  }

  const applyFilters = (search, role) => {
    let filtered = champions

    if (search) {
      filtered = filtered.filter(champ =>
        champ.name.toLowerCase().includes(search.toLowerCase())
      )
    }

    if (role !== 'all') {
      filtered = filtered.filter(champ =>
        champ.tags.includes(role)
      )
    }

    setFilteredChampions(filtered)
  }

  if (loading) return <div className="loading">Chargement...</div>

  return (
    <div className="home">
      <header className="header">
        <h1>⚔️ Loldex</h1>
        <p>Découvrez tous les champions de League of Legends</p>
      </header>

      <div className="controls">
        <SearchBar onSearch={handleSearch} />
        <FilterButtons selectedRole={selectedRole} onRoleSelect={handleRoleFilter} />
      </div>

      <div className="content">
        {selectedChampion ? (
          <ChampionDetail 
            champion={selectedChampion} 
            onClose={() => setSelectedChampion(null)}
          />
        ) : (
          <div className="champions-grid">
            {filteredChampions.map(champion => (
              <ChampionCard
                key={champion.id}
                champion={champion}
                onClick={() => setSelectedChampion(champion)}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

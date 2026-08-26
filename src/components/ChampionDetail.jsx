import { useEffect, useState } from 'react'
import axios from 'axios'
import './ChampionDetail.css'

export default function ChampionDetail({ champion, onClose }) {
  const imageUrl = `https://ddragon.leagueoflegends.com/cdn/img/champion/loading/${champion.id}_0.jpg`
  const [lore, setLore] = useState(champion.blurb)
  const [loreLoading, setLoreLoading] = useState(true)

  useEffect(() => {
    let isMounted = true

    const fetchLore = async () => {
      try {
        const response = await axios.get(
          `https://ddragon.leagueoflegends.com/cdn/14.1.1/data/fr_FR/champion/${champion.id}.json`
        )
        if (isMounted) {
          setLore(response.data.data[champion.id].lore)
          setLoreLoading(false)
        }
      } catch (error) {
        console.error(`Erreur lors du chargement du lore de ${champion.name}:`, error)
        if (isMounted) setLoreLoading(false)
      }
    }

    fetchLore()

    return () => {
      isMounted = false
    }
  }, [champion.id, champion.name])
  
  const opggUrl = `https://www.op.gg/champions/${champion.id.toLowerCase()}`
  const mobalyticsUrl = `https://mobalytics.gg/lol/champions/${champion.id.toLowerCase()}`
  
  return (
    <div className="champion-detail">
      <button className="close-btn" onClick={onClose}>✕</button>
      
      <div className="detail-container">
        <div className="detail-image">
          <img src={imageUrl} alt={champion.name} />
        </div>
        
        <div className="detail-info">
          <h1>{champion.name}</h1>
          <p className="title">{champion.title}</p>
          
          <div className="lore-section">
            <h3>Lore</h3>
            <p className="lore">{loreLoading ? 'Chargement du lore...' : lore}</p>
          </div>
          
          <div className="tags">
            <h3>Rôles</h3>
            <div className="tag-list">
              {champion.tags.map(tag => (
                <span key={tag} className="tag">{tag}</span>
              ))}
            </div>
          </div>
          
          <div className="resources-section">
            <h3>Ressources</h3>
            <div className="button-list">
              <a href={opggUrl} target="_blank" rel="noopener noreferrer" className="resource-btn opgg-btn">
                OP.GG
              </a>
              <a href={mobalyticsUrl} target="_blank" rel="noopener noreferrer" className="resource-btn mobalitycs-btn">
                Mobalytics
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

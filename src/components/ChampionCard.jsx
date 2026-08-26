import './ChampionCard.css'

export default function ChampionCard({ champion, onClick }) {
  const imageUrl = `https://ddragon.leagueoflegends.com/cdn/img/champion/loading/${champion.id}_0.jpg`
  
  return (
    <div className="champion-card" onClick={onClick}>
      <div className="card-image">
        <img src={imageUrl} alt={champion.name} />
        <div className="card-overlay">
          <p className="card-title">{champion.name}</p>
          <p className="card-tags">{champion.tags.join(', ')}</p>
        </div>
      </div>
    </div>
  )
}


import { useState } from 'react'
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet'
import { Search, Heart, MapPin, Star, Plus, Trash2 } from 'lucide-react'
import 'leaflet/dist/leaflet.css'
import L from 'leaflet'
import './App.css'

const restaurants = [
  {
    id: 1,
    name: 'The Grand Kitchen',
    category: 'Indian',
    rating: 4.5,
    position: [13.6288, 79.4192],
    location: 'Tirupati'
  },
  {
    id: 2,
    name: 'Cafe Coffee Day',
    category: 'Cafe',
    rating: 4.2,
    position: [13.6350, 79.4200],
    location: 'Tirupati'
  },
  {
    id: 3,
    name: 'Food Court',
    category: 'Fast Food',
    rating: 4.3,
    position: [13.6200, 79.4100],
    location: 'Tirupati'
  }
]

const markerIcon = new L.Icon({
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41]
})

function App() {
  const [search, setSearch] = useState('')
  const [favorites, setFavorites] = useState([])
  const [showFavorites, setShowFavorites] = useState(false)

  const filteredRestaurants = restaurants.filter((restaurant) => {
    const matchesSearch = restaurant.name.toLowerCase().includes(search.toLowerCase())
    return matchesSearch && (!showFavorites || favorites.includes(restaurant.id))
  })

  const toggleFavorite = (id) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    )
  }

  return (
    <div className="app">
      <header className="navbar">
        <h2>🍽️ FoodieMap</h2>
        <span>Discover • Save • Explore</span>
      </header>

      <main className="main">
        <section className="sidebar">
          <h1>Restaurant Wishlist</h1>
          <p className="subtitle">Find your next favourite place!</p>

          <div className="search-box">
            <Search size={20} />
            <input
              placeholder="Search restaurants..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <button
            className="filter-button"
            onClick={() => setShowFavorites(!showFavorites)}
          >
            <Heart size={18} />
            {showFavorites ? 'Show All' : 'My Favorites'}
          </button>

          <h3>{showFavorites ? 'My Favorites' : 'Nearby Restaurants'}</h3>

          <div className="restaurant-list">
            {filteredRestaurants.map((restaurant) => (
              <div className="restaurant-card" key={restaurant.id}>
                <div className="card-top">
                  <h3>{restaurant.name}</h3>
                  <button
                    className="heart-button"
                    onClick={() => toggleFavorite(restaurant.id)}
                  >
                    <Heart
                      size={21}
                      fill={favorites.includes(restaurant.id) ? '#e65b65' : 'none'}
                      color={favorites.includes(restaurant.id) ? '#e65b65' : '#777'}
                    />
                  </button>
                </div>

                <p><MapPin size={15} /> {restaurant.location}</p>
                <p>{restaurant.category}</p>
                <div className="rating">
                  <Star size={16} fill="#f5b942" color="#f5b942" />
                  {restaurant.rating}
                </div>
              </div>
            ))}

            {filteredRestaurants.length === 0 && (
              <p>No restaurants found.</p>
            )}
          </div>
        </section>

        <section className="map-section">
          <MapContainer
            center={[13.6288, 79.4192]}
            zoom={14}
            scrollWheelZoom={true}
            className="map"
          >
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />

            {restaurants.map((restaurant) => (
              <Marker
                key={restaurant.id}
                position={restaurant.position}
                icon={markerIcon}
              >
                <Popup>
                  <strong>{restaurant.name}</strong>
                  <br />
                  ⭐ {restaurant.rating}
                  <br />
                  {restaurant.category}
                </Popup>
              </Marker>
            ))}
          </MapContainer>
        </section>
      </main>
    </div>
  )
}

export default App


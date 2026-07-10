import { useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { useGameStore } from '../store/gameStore';
import { CARS } from '../data/cars';
import { PART_CATEGORIES, type PartCategory } from '../data/parts';
import { GaragePreview } from '../game/GameScene';

export function Garage() {
  const {
    money,
    ownedCars,
    selectedCar,
    customization,
    setScreen,
    buyCar,
    selectCar,
    buyPart,
    equipPart,
    ownsPart,
  } = useGameStore();

  const [activeTab, setActiveTab] = useState<'cars' | 'parts'>('cars');
  const [activeCategory, setActiveCategory] = useState<PartCategory>('bodyColor');

  const currentCategory = PART_CATEGORIES.find((c) => c.id === activeCategory)!;

  const handleEquip = (category: PartCategory, optionId: string, price: number, value: string | number) => {
    if (!ownsPart(category, optionId)) {
      if (!buyPart(category, optionId, price)) return;
    }
    equipPart(category, value);
  };

  return (
    <div className="screen garage-screen">
      <div className="garage-header">
        <button className="back-btn" onClick={() => setScreen('menu')}>← Back</button>
        <h2>Garage</h2>
        <div className="money-display">
          <span className="money-icon">💰</span>
          <span className="money-amount">${money.toLocaleString()}</span>
        </div>
      </div>

      <div className="garage-layout">
        <div className="garage-preview">
          <Canvas camera={{ position: [4, 2, 4], fov: 45 }}>
            <GaragePreview carId={selectedCar} customization={customization} />
          </Canvas>
        </div>

        <div className="garage-panel">
          <div className="garage-tabs">
            <button
              className={`tab ${activeTab === 'cars' ? 'active' : ''}`}
              onClick={() => setActiveTab('cars')}
            >
              🚗 Cars
            </button>
            <button
              className={`tab ${activeTab === 'parts' ? 'active' : ''}`}
              onClick={() => setActiveTab('parts')}
            >
              🔧 Parts
            </button>
          </div>

          {activeTab === 'cars' && (
            <div className="car-list">
              {CARS.map((car) => {
                const owned = ownedCars.includes(car.id);
                const selected = selectedCar === car.id;
                return (
                  <div key={car.id} className={`car-card ${selected ? 'selected' : ''} ${!owned ? 'locked' : ''}`}>
                    <div className="car-card-info">
                      <h3>{car.name}</h3>
                      <p>{car.description}</p>
                      <div className="car-stats">
                        <span>⚡ {car.stats.speed}</span>
                        <span>🎯 {car.stats.handling}</span>
                        <span>🚀 {car.stats.acceleration}</span>
                      </div>
                    </div>
                    <div className="car-card-action">
                      {owned ? (
                        <button
                          className={`equip-btn ${selected ? 'equipped' : ''}`}
                          onClick={() => selectCar(car.id)}
                        >
                          {selected ? '✓ Selected' : 'Select'}
                        </button>
                      ) : (
                        <button
                          className="buy-btn"
                          onClick={() => buyCar(car.id, car.price)}
                          disabled={money < car.price}
                        >
                          Buy ${car.price.toLocaleString()}
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {activeTab === 'parts' && (
            <>
              <div className="part-categories">
                {PART_CATEGORIES.map((cat) => (
                  <button
                    key={cat.id}
                    className={`category-btn ${activeCategory === cat.id ? 'active' : ''}`}
                    onClick={() => setActiveCategory(cat.id)}
                    title={cat.name}
                  >
                    {cat.icon}
                  </button>
                ))}
              </div>
              <h3 className="category-title">{currentCategory.name}</h3>
              <div className="part-list">
                {currentCategory.options.map((option) => {
                  const owned = ownsPart(activeCategory, option.id);
                  const equipped = customization[activeCategory] === option.value;
                  const isColor = typeof option.value === 'string' && option.value.startsWith('#');

                  return (
                    <div
                      key={option.id}
                      className={`part-item ${equipped ? 'equipped' : ''}`}
                      onClick={() => handleEquip(activeCategory, option.id, option.price, option.value)}
                    >
                      {isColor && (
                        <span
                          className="color-swatch"
                          style={{ background: option.value as string }}
                        />
                      )}
                      <span className="part-name">{option.name}</span>
                      <span className="part-price">
                        {equipped ? '✓ Equipped' : owned ? 'Equip' : option.price === 0 ? 'Free' : `$${option.price}`}
                      </span>
                    </div>
                  );
                })}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

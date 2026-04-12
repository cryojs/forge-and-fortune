import { useState } from 'react'
import './App.css'
import Rolls from './Rolls'

import woodPickImg from './assets/picks/wood-pick.png'
import stonePickImg from './assets/picks/stone-pick.png'
import copperPickImg from './assets/picks/copper-pick.png'
import ironPickImg from './assets/picks/iron-pick.png'
import diamondPickImg from './assets/picks/diamond-pick.png'

const PICKAXES = [
    {
        id: 'diamond-pickaxe',
        name: 'Diamond Pickaxe',
        rarity: 'Legendary',
        hand: '4-of-a-Kind',
        commonCount: 0,
        rareCount: 5,
        img: diamondPickImg,
        badgeClass: 'badge-warning'
    },
    {
        id: 'iron-pickaxe',
        name: 'Iron Pickaxe',
        rarity: 'Epic',
        hand: '3-of-a-Kind',
        commonCount: 0,
        rareCount: 2,
        img: ironPickImg,
        badgeClass: 'badge-secondary'
    },
    {
        id: 'copper-pickaxe',
        name: 'Copper Pickaxe',
        rarity: 'Rare',
        hand: 'Same Colour',
        commonCount: 0,
        rareCount: 1,
        img: copperPickImg,
        badgeClass: 'badge-info'
    },
    {
        id: 'stone-pickaxe',
        name: 'Stone Pickaxe',
        rarity: 'Uncommon',
        hand: 'Pair',
        commonCount: 3,
        rareCount: 0,
        img: stonePickImg,
        badgeClass: 'badge-success'
    },
    {
        id: 'wood-pickaxe',
        name: 'Wooden Pickaxe',
        rarity: 'Common',
        hand: 'None',
        commonCount: 1,
        rareCount: 0,
        img: woodPickImg,
        badgeClass: 'badge'
    }
]

function getTextColorFromBadge(badgeClass) {
    if (badgeClass.includes('warning')) return 'text-warning'
    if (badgeClass.includes('secondary')) return 'text-secondary'
    if (badgeClass.includes('info')) return 'text-info'
    if (badgeClass.includes('success')) return 'text-success'
    if (badgeClass.includes('neutral')) return 'text-neutral'
    return 'text-base-content'
}

function PickaxeRow({ pickaxe, onSelect }) {
    return (
        <div
            className="card bg-base-100 border border-base-300 shadow-sm hover:shadow-md hover:border-primary/40 transition-all cursor-pointer"
            onClick={() => onSelect(pickaxe)}
        >
            <div className="card-body p-4">
                <div className="flex items-center gap-4">

                    {/* LEFT: image */}
                    <img
                        src={pickaxe.img}
                        alt={pickaxe.name}
                        className="w-14 h-14 object-contain pixelated shrink-0"
                        draggable="false"
                    />

                    <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                            <h2 className="font-semibold text-xl leading-tight">
                                {pickaxe.name}
                            </h2>
                            <span className={`badge badge-sm ${pickaxe.badgeClass}`}>
                                {pickaxe.rarity}
                            </span>
                        </div>

                        <p className="text-sm opacity-70">
                            Hand: {pickaxe.hand}
                        </p>
                    </div>

                    <div className={`text-right shrink-0 ${getTextColorFromBadge(pickaxe.badgeClass)}`}>
                        {pickaxe.commonCount > 0 && (
                            <div className="text-lg font-bold">
                                {pickaxe.commonCount} Common
                            </div>
                        )}
                        {pickaxe.rareCount > 0 && (
                            <div className="text-lg font-bold">
                                {pickaxe.rareCount} Rare
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default function App() {
    const [selectedPickaxe, setSelectedPickaxe] = useState(null)

    return (
        <div className="min-h-screen bg-base-200 text-base-content">
            <div className="navbar bg-base-100 shadow-sm justify-center min-h-0 h-10">
                <a className="font-bold text-lg bg-gradient-to-r from-yellow-300 to-yellow-600 bg-clip-text text-transparent [font-variant:small-caps]">
                    Forge & Fortune
                </a>
            </div>

            <main className="container mx-auto px-4 py-6">
                {!selectedPickaxe ? (
                    <div className="max-w-3xl mx-auto">
                        <div className="text-center mb-6">
                            <h1 className="text-3xl font-bold mb-2">Forge a Pickaxe</h1>
                            <p className="opacity-70 text-sm">
                                Your card hand determines your forging quality, and thus the pickaxe you receive.
                            </p>
                        </div>

                        <div className="space-y-3">
                            {PICKAXES.map((pickaxe) => (
                                <PickaxeRow
                                    key={pickaxe.id}
                                    pickaxe={pickaxe}
                                    onSelect={setSelectedPickaxe}
                                />
                            ))}
                        </div>
                    </div>
                ) : (
                    <Rolls
                        pickaxe={selectedPickaxe}
                        commonCount={selectedPickaxe.commonCount}
                        rareCount={selectedPickaxe.rareCount}
                        onBack={() => setSelectedPickaxe(null)}
                    />
                )}
            </main>
        </div>
    )
}
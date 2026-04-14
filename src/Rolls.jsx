import { useEffect, useMemo, useState } from 'react'

import rockImg from './assets/ui/rock.png'
import pickaxeImg from './assets/ui/pickaxe.png'

import dirtImg from './assets/ores/dirt.png'
import stoneImg from './assets/ores/stone.png'
import ironImg from './assets/ores/iron.png'
import goldImg from './assets/ores/gold.png'
import diamondImg from './assets/ores/diamond.png'

import mineStartSfx from './assets/sounds/mine-start.wav'
import crackSfx from './assets/sounds/crack.wav'
import revealSfx from './assets/sounds/reveal.mp3'

const REVEAL_DURATION_MS = 2000
const PROGRESS_STEP_MS = 40
const BETWEEN_REVEALS_MS = 1000

function playSound(src, volume = 0.5) {
    const audio = new Audio(src)
    audio.volume = volume
    audio.play().catch(() => {})
}

function rollCommonOre() {
    const rand = Math.random()

    if (rand < 0.6) {
        return {
            type: 'Dirt',
            value: 1,
            rarity: 'common',
            img: dirtImg
        }
    }

    if (rand < 0.9) {
        return {
            type: 'Stone',
            value: 5,
            rarity: 'common',
            img: stoneImg
        }
    }

    return {
        type: 'Iron',
        value: 10,
        rarity: 'common',
        img: ironImg
    }
}

function rollRareOre() {
    const rand = Math.random()

    if (rand < 0.6) {
        return {
            type: 'Iron',
            value: 10,
            rarity: 'rare',
            img: ironImg
        }
    }

    if (rand < 0.9) {
        return {
            type: 'Gold',
            value: 20,
            rarity: 'rare',
            img: goldImg
        }
    }

    return {
        type: 'Diamond',
        value: 100,
        rarity: 'rare',
        img: diamondImg
    }
}

function generateRolls(commonCount, rareCount) {
    const results = []

    for (let i = 0; i < commonCount; i++) {
        results.push(rollCommonOre())
    }

    for (let i = 0; i < rareCount; i++) {
        results.push(rollRareOre())
    }

    return results
}

function getOreStyles(ore) {
    if (ore.type === 'Diamond') {
        return 'bg-info/20 border-info'
    }

    if (ore.type === 'Gold') {
        return 'bg-warning/20 border-warning'
    }

    if (ore.type === 'Iron') {
        return 'bg-neutral/30 border-neutral'
    }

    if (ore.type === 'Stone') {
        return 'bg-base-300 border-base-300'
    }

    return 'bg-base-200 border-base-300'
}

function getOreGlow(ore) {
    if (ore.type === 'Diamond') {
        return 'drop-shadow-[0_0_10px_rgba(103,232,249,0.9)]'
    }

    if (ore.type === 'Gold') {
        return 'drop-shadow-[0_0_10px_rgba(250,204,21,0.9)]'
    }

    if (ore.type === 'Iron') {
        return 'drop-shadow-[0_0_8px_rgba(209,213,219,0.7)]'
    }

    return ''
}

function PlaceholderCard({ index, isRolling, isActive, progress }) {
    return (
        <div
            className={`card h-64 w-48 bg-base-100 border border-dashed border-base-300 shadow-sm transition-all duration-300 ${
                isActive ? 'crack-shake' : ''
            }`}
        >
            <div className="card-body items-center justify-center text-center pb-8">
                {isActive ? (
                    <>
                        <img
                            src={pickaxeImg}
                            alt="mining"
                            className="w-12 h-12 object-contain pixelated mb-2 animate-pulse"
                            draggable="false"
                        />
                        <p className="text-sm font-semibold">Breaking ore #{index + 1}...</p>
                        <progress
                            className={`progress w-full mt-3 ${progress >= 85 ? 'progress-success' : 'progress-primary'}`}
                            value={progress}
                            max="100"
                        />
                        <p className="text-xs uppercase tracking-wider opacity-70 mt-2">
                            Cracking...
                        </p>
                    </>
                ) : isRolling ? (
                    <>
                        <img
                            src={rockImg}
                            alt="rock"
                            className="w-12 h-12 object-contain pixelated opacity-40 mb-2"
                            draggable="false"
                        />
                        <p className="text-sm opacity-60">Waiting for ore #{index + 1}...</p>
                        <progress
                            className="progress w-full mt-3 opacity-40"
                            value="0"
                            max="100"
                        />
                    </>
                ) : (
                    <>
                        <img
                            src={rockImg}
                            alt="rock"
                            className="w-12 h-12 object-contain pixelated opacity-40 mb-2"
                            draggable="false"
                        />
                        <p className="text-sm opacity-60">Ore slot #{index + 1}</p>
                        <progress
                            className="progress w-full mt-3 opacity-40"
                            value="0"
                            max="100"
                        />
                    </>
                )}
            </div>
        </div>
    )
}

function RevealedOreCard({ ore }) {
    return (
        <div
            className={`card h-64 w-48 shadow-lg border transition-all duration-500 ore-reveal ${getOreStyles(ore)}`}
        >
            <div className="card-body items-center justify-center text-center pb-8">
                <img
                    src={ore.img}
                    alt={ore.type}
                    className={`w-20 h-20 object-contain pixelated ore-reveal ${getOreGlow(ore)}`}
                    draggable="false"
                />

                <h3 className="card-title mt-2">{ore.type}</h3>

                <p className="text-sm uppercase tracking-wide opacity-80">
                    {ore.rarity} ore
                </p>

                <div className="badge badge-lg mt-2">
                    +{ore.value} ticket{ore.value !== 1 ? 's' : ''}
                </div>
            </div>
        </div>
    )
}

function OreCard({ ore, index, revealedCount, activeIndex, currentProgress, isRolling }) {
    const isVisible = index < revealedCount
    const isActive = index === activeIndex && isRolling

    if (isVisible) {
        return <RevealedOreCard ore={ore} />
    }

    return (
        <PlaceholderCard
            index={index}
            isRolling={isRolling}
            isActive={isActive}
            progress={isActive ? currentProgress : 0}
        />
    )
}

export default function Rolls({ pickaxe, commonCount, rareCount, onBack }) {
    const [results, setResults] = useState(() => generateRolls(commonCount, rareCount))
    const [revealedCount, setRevealedCount] = useState(0)
    const [isRolling, setIsRolling] = useState(false)
    const [activeIndex, setActiveIndex] = useState(-1)
    const [currentProgress, setCurrentProgress] = useState(0)

    const visibleResults = useMemo(
        () => results.slice(0, revealedCount),
        [results, revealedCount]
    )

    const runningTotal = visibleResults.reduce((sum, ore) => sum + ore.value, 0)
    const finished = revealedCount === results.length && results.length > 0

    function sleep(ms) {
        return new Promise((resolve) => setTimeout(resolve, ms))
    }

    async function animateSingleReveal(index) {
        setActiveIndex(index)
        setCurrentProgress(0)

        const steps = Math.floor(REVEAL_DURATION_MS / PROGRESS_STEP_MS)

        for (let step = 1; step <= steps; step++) {
            await sleep(PROGRESS_STEP_MS)
            setCurrentProgress((step / steps) * 100)

            if (step % 15 === 0) {
                playSound(crackSfx, 0.2)
            }
        }

        playSound(revealSfx, 0.45)
        setRevealedCount((prev) => prev + 1)
        setActiveIndex(-1)
        setCurrentProgress(0)
    }

    async function handleRoll() {
        if (isRolling) return

        const newResults = generateRolls(commonCount, rareCount)

        playSound(mineStartSfx, 0.4)

        setResults(newResults)
        setRevealedCount(0)
        setActiveIndex(-1)
        setCurrentProgress(0)
        setIsRolling(true)

        await sleep(250)

        for (let i = 0; i < newResults.length; i++) {
            await animateSingleReveal(i)
            await sleep(BETWEEN_REVEALS_MS)
        }

        setIsRolling(false)
    }

    useEffect(() => {
        setResults(generateRolls(commonCount, rareCount))
        setRevealedCount(0)
        setIsRolling(false)
        setActiveIndex(-1)
        setCurrentProgress(0)
    }, [commonCount, rareCount])

    return (
        <div className="max-w-5xl mx-auto">
            <div className="text-center mb-8">
                <h1 className="text-4xl font-bold mb-2">Mining Results</h1>
                <p className="opacity-70">
                    {pickaxe.name}
                </p>
            </div>

            <div className="stats stats-vertical lg:stats-horizontal shadow w-full mb-8 bg-base-100">
                <div className="stat">
                    <div className="stat-title">Common Ores</div>
                    <div className="stat-value text-primary">{commonCount}</div>
                </div>

                <div className="stat">
                    <div className="stat-title">Rare Ores</div>
                    <div className="stat-value text-secondary">{rareCount}</div>
                </div>

                <div className="stat">
                    <div className="stat-title">Revealed</div>
                    <div className="stat-value">
                        {revealedCount}/{results.length}
                    </div>
                </div>

                <div className="stat">
                    <div className="stat-title">Tickets Won</div>
                    <div className="stat-value text-accent">{runningTotal}🎫</div>
                </div>
            </div>

            <div className="flex flex-wrap gap-3 justify-center mb-8">
                <button
                    className="btn btn-primary"
                    onClick={handleRoll}
                    disabled={isRolling}
                >
                    {isRolling ? 'Mining...' : finished ? 'Mine Again' : 'Start Mining'}
                </button>

                <button
                    className="btn btn-outline"
                    onClick={onBack}
                    disabled={isRolling}
                >
                    Back
                </button>
            </div>

            <div className="flex justify-center gap-4 mx-auto w-fit overflow-visible">
                {results.map((ore, index) => (
                    <OreCard
                        key={`${ore.type}-${index}-${results.length}`}
                        ore={ore}
                        index={index}
                        revealedCount={revealedCount}
                        activeIndex={activeIndex}
                        currentProgress={currentProgress}
                        isRolling={isRolling}
                    />
                ))}
            </div>
        </div>
    )
}
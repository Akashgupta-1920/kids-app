/**
 * Animal data configuration
 * Each animal has a name, emoji, sound file reference, and UI colors
 * Sound files should be placed in:
 * - iOS: ios/AnimalSoundAdventure/
 * - Android: android/app/src/main/res/raw/
 */
const animals = [
    {
        id: 1,
        name: "Cow",
        emoji: "🐄",
        sound: "moo.mp3",
        color: "#FF6B6B",
        gradientColors: ['#FF6B6B', '#FF8E8E'],
    },
    {
        id: 2,
        name: "Dog",
        emoji: "🐕",
        sound: "woof.mp3",
        color: "#4ECDC4",
        gradientColors: ['#4ECDC4', '#6EE7DE'],
    },
    {
        id: 3,
        name: "Cat",
        emoji: "🐈",
        sound: "meow.mp3",
        color: "#FFD93D",
        gradientColors: ['#FFD93D', '#FFE66D'],
    },
    {
        id: 4,
        name: "Lion",
        emoji: "🦁",
        sound: "roar.mp3",
        color: "#FF8C42",
        gradientColors: ['#FF8C42', '#FFA96B'],
    },
    {
        id: 5,
        name: "Duck",
        emoji: "🦆",
        sound: "quack.mp3",
        color: "#6C63FF",
        gradientColors: ['#6C63FF', '#8B85FF'],
    },
    {
        id: 6,
        name: "Elephant",
        emoji: "🐘",
        sound: "trumpet.mp3",
        color: "#95E1D3",
        gradientColors: ['#95E1D3', '#B5EAE0'],
    },
    {
        id: 7,
        name: "Monkey",
        emoji: "🐒",
        sound: "chatter.mp3",
        color: "#F38181",
        gradientColors: ['#F38181', '#F7A1A1'],
    },
    {
        id: 8,
        name: "Pig",
        emoji: "🐖",
        sound: "oink.mp3",
        color: "#AA96DA",
        gradientColors: ['#AA96DA', '#C4B5E8'],
    },
    {
        id: 9,
        name: "Sheep",
        emoji: "🐑",
        sound: "baa.mp3",
        color: "#A8D8EA",
        gradientColors: ['#A8D8EA', '#C4E5F2'],
    },
    {
        id: 10,
        name: "Horse",
        emoji: "🐎",
        sound: "neigh.mp3",
        color: "#FCBAD3",
        gradientColors: ['#FCBAD3', '#FDD5E4'],
    },
];

export default animals;
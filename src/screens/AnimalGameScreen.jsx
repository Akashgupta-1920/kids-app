import React, { useState, useEffect, useCallback, useRef } from 'react';
import {
    View,
    Text,
    StyleSheet,
    Animated,
    SafeAreaView,
    Platform,
} from 'react-native';
import AnimalCard from '../components/AnimalCard';
import ProgressBar from '../components/ProgressBar';
import Timer from '../components/Timer';
import animals from '../data/animals';
import SoundManager from '../utils/SoundManager';

/**
 * Animal Game Screen
 * Main game screen with animal interactions, sound playback, progress tracking, and timer
 */
const AnimalGameScreen = ({ navigation }) => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [score, setScore] = useState(0);
    const [message, setMessage] = useState('');
    const [isPlaying, setIsPlaying] = useState(false);
    const [isTimerPaused, setIsTimerPaused] = useState(false);
    const [soundsLoaded, setSoundsLoaded] = useState(false);

    // Initialize sounds when component mounts
    useEffect(() => {
        console.log('🎮 AnimalGameScreen mounted');
        console.log('📱 Platform:', Platform.OS);

        // Initialize sounds
        SoundManager.initSounds(animals);

        // Check if sounds are loaded after a delay
        const checkInterval = setInterval(() => {
            if (SoundManager.isLoaded()) {
                console.log('✅ All sounds loaded and ready!');
                setSoundsLoaded(true);
                clearInterval(checkInterval);
            }
        }, 500);

        // Cleanup on unmount
        return () => {
            clearInterval(checkInterval);
            SoundManager.release();
        };
    }, []);

    // Message animation
    const messageOpacity = useRef(new Animated.Value(0)).current;
    const messageTranslateY = useRef(new Animated.Value(20)).current;

    // Show floating message
    const showMessage = useCallback((text) => {
        setMessage(text);
        messageOpacity.setValue(0);
        messageTranslateY.setValue(20);

        Animated.parallel([
            Animated.timing(messageOpacity, {
                toValue: 1,
                duration: 300,
                useNativeDriver: true,
            }),
            Animated.timing(messageTranslateY, {
                toValue: 0,
                duration: 300,
                useNativeDriver: true,
            }),
        ]).start();

        // Hide message after 2 seconds
        setTimeout(() => {
            Animated.timing(messageOpacity, {
                toValue: 0,
                duration: 300,
                useNativeDriver: true,
            }).start();
        }, 2000);
    }, [messageOpacity, messageTranslateY]);

    // Handle animal tap with sound playback
    const handleAnimalPress = useCallback(() => {
        if (isPlaying) return;

        setIsPlaying(true);

        const currentAnimal = animals[currentIndex];

        // Play the animal sound
        console.log(`🐾 Tapped ${currentAnimal.name} (${currentAnimal.emoji})`);
        SoundManager.playSound(currentAnimal.id, (success) => {
            if (success) {
                console.log(`✅ ${currentAnimal.name} sound played`);
            } else {
                console.warn(`⚠️ ${currentAnimal.name} sound failed`);
            }
        });

        // Update score and show message
        setScore(prev => prev + 1);
        showMessage('Great Job! ⭐');

        // Move to next animal after delay
        const timer = setTimeout(() => {
            if (currentIndex < animals.length - 1) {
                setCurrentIndex(prev => prev + 1);
            } else {
                // All animals completed
                SoundManager.stopAll();
                navigation.navigate('Result', {
                    score: score + 1,
                    totalAnimals: animals.length,
                });
            }
            setIsPlaying(false);
        }, 2000);

        // Cleanup timer if component unmounts
        return () => clearTimeout(timer);
    }, [currentIndex, isPlaying, navigation, score, showMessage]);

    // Handle timer completion
    const handleTimeUp = useCallback(() => {
        SoundManager.stopAll();
        navigation.navigate('Result', {
            score: score,
            totalAnimals: animals.length,
        });
    }, [navigation, score]);

    const currentAnimal = animals[currentIndex];

    return (
        <SafeAreaView style={styles.container}>
            {/* Timer Component */}
            <Timer
                onTimeUp={handleTimeUp}
                isPaused={isTimerPaused}
            />

            {/* Progress Bar */}
            <ProgressBar
                current={currentIndex + 1}
                total={animals.length}
            />

            {/* Score Display */}
            <View style={styles.scoreContainer}>
                <Text style={styles.scoreText}>⭐ Score: {score}</Text>
                {!soundsLoaded && (
                    <Text style={styles.loadingText}>Loading sounds... 🎵</Text>
                )}
            </View>

            {/* Animal Card */}
            <View style={styles.animalContainer}>
                <AnimalCard
                    animal={currentAnimal}
                    onPress={handleAnimalPress}
                    isPlaying={isPlaying}
                />
            </View>

            {/* Floating Message */}
            <Animated.View
                style={[
                    styles.messageContainer,
                    {
                        opacity: messageOpacity,
                        transform: [{ translateY: messageTranslateY }],
                    },
                ]}
            >
                <View style={styles.messageBubble}>
                    <Text style={styles.messageText}>{message}</Text>
                    <Text style={styles.messageStars}>⭐⭐⭐</Text>
                </View>
            </Animated.View>

            {/* Hint Text */}
            {!isPlaying && (
                <View style={styles.hintContainer}>
                    <Text style={styles.hintText}>
                        Tap the {currentAnimal.emoji} to hear its sound! 🎵
                    </Text>
                </View>
            )}
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F8F9FA',
    },
    scoreContainer: {
        alignItems: 'center',
        marginVertical: 10,
    },
    scoreText: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#FFD93D',
        textShadowColor: 'rgba(0, 0, 0, 0.2)',
        textShadowOffset: { width: 1, height: 1 },
        textShadowRadius: 2,
    },
    loadingText: {
        fontSize: 14,
        color: '#636E72',
        marginTop: 5,
    },
    animalContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        marginVertical: 20,
    },
    messageContainer: {
        position: 'absolute',
        top: '40%',
        left: 0,
        right: 0,
        alignItems: 'center',
        zIndex: 10,
    },
    messageBubble: {
        backgroundColor: 'rgba(255, 255, 255, 0.95)',
        borderRadius: 25,
        paddingVertical: 20,
        paddingHorizontal: 40,
        alignItems: 'center',
        elevation: 8,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 6,
    },
    messageText: {
        fontSize: 32,
        fontWeight: 'bold',
        color: '#2D3436',
        marginBottom: 10,
    },
    messageStars: {
        fontSize: 36,
    },
    hintContainer: {
        padding: 20,
        alignItems: 'center',
    },
    hintText: {
        fontSize: 18,
        color: '#636E72',
        textAlign: 'center',
        backgroundColor: 'rgba(255, 255, 255, 0.8)',
        borderRadius: 20,
        padding: 15,
        overflow: 'hidden',
    },
});

export default AnimalGameScreen;
import React, { useEffect, useRef } from 'react';
import {
    View,
    Text,
    TouchableOpacity,
    StyleSheet,
    Animated,
    ScrollView,
    Dimensions,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';

const { width } = Dimensions.get('window');

/**
 * Result Screen Component
 * Shows completion screen with score, badge, and confetti-like effects
 */
const ResultScreen = ({ route, navigation }) => {
    const { score = 0, totalAnimals = 10 } = route.params || {};

    // Animations
    const fadeAnim = useRef(new Animated.Value(0)).current;
    const scaleAnim = useRef(new Animated.Value(0)).current;
    const badgeRotate = useRef(new Animated.Value(0)).current;
    const confettiPieces = useRef(
        [...Array(20)].map(() => ({
            y: new Animated.Value(0),
            x: new Animated.Value(0),
            rotate: new Animated.Value(0),
            opacity: new Animated.Value(1),
        }))
    ).current;

    // Determine performance message
    const getPerformanceMessage = () => {
        const percentage = (score / totalAnimals) * 100;
        if (percentage === 100) return "Perfect! You're an animal expert! 🎯";
        if (percentage >= 80) return "Amazing! You know so many animals! 🌟";
        if (percentage >= 50) return "Great job! Keep exploring! 👍";
        return "Good start! Try again to meet more animals! 💪";
    };

    useEffect(() => {
        // Main content animations
        Animated.parallel([
            Animated.timing(fadeAnim, {
                toValue: 1,
                duration: 1000,
                useNativeDriver: true,
            }),
            Animated.spring(scaleAnim, {
                toValue: 1,
                friction: 4,
                tension: 40,
                useNativeDriver: true,
            }),
        ]).start();

        // Badge rotation
        Animated.loop(
            Animated.sequence([
                Animated.timing(badgeRotate, {
                    toValue: 1,
                    duration: 3000,
                    useNativeDriver: true,
                }),
                Animated.timing(badgeRotate, {
                    toValue: 0,
                    duration: 3000,
                    useNativeDriver: true,
                }),
            ])
        ).start();

        // Confetti-like pieces animation
        confettiPieces.forEach((piece, index) => {
            const randomY = -(Math.random() * 400 + 100);
            const randomX = (Math.random() - 0.5) * width;

            Animated.sequence([
                Animated.delay(index * 100),
                Animated.parallel([
                    Animated.timing(piece.y, {
                        toValue: randomY,
                        duration: 2000,
                        useNativeDriver: true,
                    }),
                    Animated.timing(piece.x, {
                        toValue: randomX,
                        duration: 2000,
                        useNativeDriver: true,
                    }),
                    Animated.loop(
                        Animated.sequence([
                            Animated.timing(piece.rotate, {
                                toValue: 1,
                                duration: 1000,
                                useNativeDriver: true,
                            }),
                            Animated.timing(piece.rotate, {
                                toValue: 0,
                                duration: 1000,
                                useNativeDriver: true,
                            }),
                        ])
                    ),
                    Animated.timing(piece.opacity, {
                        toValue: 0,
                        duration: 2000,
                        useNativeDriver: true,
                    }),
                ]),
            ]).start();
        });
    }, []);

    const handlePlayAgain = () => {
        navigation.navigate('AnimalGame');
    };

    const handleGoHome = () => {
        navigation.navigate('Home');
    };

    const spin = badgeRotate.interpolate({
        inputRange: [0, 1],
        outputRange: ['0deg', '10deg'],
    });

    return (
        <View style={styles.container}>
            <LinearGradient
                colors={['#6C63FF', '#FF6B6B', '#FFD93D']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.gradient}
            >
                {/* Confetti pieces */}
                {['🎉', '⭐', '🌟', '✨', '🎊', '🎈'].map((emoji, index) => {
                    const piece = confettiPieces[index % confettiPieces.length];
                    return (
                        <Animated.Text
                            key={index}
                            style={[
                                styles.confetti,
                                {
                                    transform: [
                                        { translateY: piece.y },
                                        { translateX: piece.x },
                                        {
                                            rotate: piece.rotate.interpolate({
                                                inputRange: [0, 1],
                                                outputRange: ['0deg', '360deg'],
                                            })
                                        },
                                    ],
                                    opacity: piece.opacity,
                                },
                            ]}
                        >
                            {emoji}
                        </Animated.Text>
                    );
                })}

                <ScrollView contentContainerStyle={styles.scrollContent}>
                    <Animated.View
                        style={[
                            styles.content,
                            {
                                opacity: fadeAnim,
                                transform: [{ scale: scaleAnim }],
                            },
                        ]}
                    >
                        {/* Title */}
                        <Text style={styles.celebrationEmoji}>🎉</Text>
                        <Text style={styles.title}>Adventure Complete!</Text>

                        {/* Score Display */}
                        <View style={styles.scoreCard}>
                            <Text style={styles.scoreLabel}>
                                You discovered {score} animals today!
                            </Text>
                            <View style={styles.starsRow}>
                                {[...Array(5)].map((_, index) => (
                                    <Text key={index} style={styles.star}>
                                        {index < Math.ceil((score / totalAnimals) * 5) ? '⭐' : '☆'}
                                    </Text>
                                ))}
                            </View>
                        </View>

                        {/* Badge */}
                        <Animated.View
                            style={[
                                styles.badgeContainer,
                                { transform: [{ rotate: spin }] },
                            ]}
                        >
                            <LinearGradient
                                colors={['#FFD93D', '#FF6B6B']}
                                style={styles.badge}
                            >
                                <Text style={styles.badgeEmoji}>🏆</Text>
                                <Text style={styles.badgeText}>Animal Explorer</Text>
                                <Text style={styles.badgeSubtext}>Badge Earned!</Text>
                            </LinearGradient>
                        </Animated.View>

                        {/* Performance Message */}
                        <Text style={styles.performanceMessage}>
                            {getPerformanceMessage()}
                        </Text>

                        {/* Action Buttons */}
                        <View style={styles.buttonContainer}>
                            <TouchableOpacity
                                onPress={handlePlayAgain}
                                activeOpacity={0.8}
                            >
                                <LinearGradient
                                    colors={['#4ECDC4', '#6EE7DE']}
                                    start={{ x: 0, y: 0 }}
                                    end={{ x: 1, y: 0 }}
                                    style={styles.button}
                                >
                                    <Text style={styles.buttonText}>Play Again! 🔄</Text>
                                </LinearGradient>
                            </TouchableOpacity>

                            <TouchableOpacity
                                onPress={handleGoHome}
                                activeOpacity={0.8}
                                style={styles.homeButton}
                            >
                                <Text style={styles.homeButtonText}>🏠 Home</Text>
                            </TouchableOpacity>
                        </View>
                    </Animated.View>
                </ScrollView>
            </LinearGradient>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    gradient: {
        flex: 1,
        position: 'relative',
    },
    scrollContent: {
        flexGrow: 1,
        justifyContent: 'center',
    },
    content: {
        alignItems: 'center',
        paddingHorizontal: 20,
        paddingVertical: 40,
    },
    confetti: {
        position: 'absolute',
        fontSize: 24,
        top: '50%',
        left: '50%',
    },
    celebrationEmoji: {
        fontSize: 80,
        marginBottom: 20,
    },
    title: {
        fontSize: 42,
        fontWeight: 'bold',
        color: '#FFFFFF',
        textAlign: 'center',
        marginBottom: 30,
        textShadowColor: 'rgba(0, 0, 0, 0.3)',
        textShadowOffset: { width: 2, height: 2 },
        textShadowRadius: 5,
    },
    scoreCard: {
        backgroundColor: 'rgba(255, 255, 255, 0.2)',
        borderRadius: 20,
        padding: 25,
        marginBottom: 30,
        alignItems: 'center',
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.3)',
    },
    scoreLabel: {
        fontSize: 24,
        color: '#FFFFFF',
        fontWeight: '600',
        marginBottom: 15,
        textAlign: 'center',
    },
    starsRow: {
        flexDirection: 'row',
    },
    star: {
        fontSize: 40,
        marginHorizontal: 5,
    },
    badgeContainer: {
        marginBottom: 30,
    },
    badge: {
        borderRadius: 25,
        padding: 25,
        alignItems: 'center',
        elevation: 8,
        shadowColor: '#FFD93D',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.5,
        shadowRadius: 8,
    },
    badgeEmoji: {
        fontSize: 60,
        marginBottom: 10,
    },
    badgeText: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#FFFFFF',
        marginBottom: 5,
    },
    badgeSubtext: {
        fontSize: 18,
        color: '#FFFFFF',
        opacity: 0.9,
    },
    performanceMessage: {
        fontSize: 20,
        color: '#FFFFFF',
        fontWeight: '600',
        marginBottom: 40,
        textAlign: 'center',
        backgroundColor: 'rgba(0, 0, 0, 0.2)',
        borderRadius: 15,
        padding: 15,
        overflow: 'hidden',
    },
    buttonContainer: {
        width: '100%',
        alignItems: 'center',
    },
    button: {
        width: width * 0.7,
        borderRadius: 30,
        paddingVertical: 18,
        alignItems: 'center',
        marginBottom: 15,
        elevation: 6,
        shadowColor: '#4ECDC4',
        shadowOffset: { width: 0, height: 3 },
        shadowOpacity: 0.4,
        shadowRadius: 6,
    },
    buttonText: {
        fontSize: 22,
        fontWeight: 'bold',
        color: '#FFFFFF',
    },
    homeButton: {
        padding: 15,
    },
    homeButtonText: {
        fontSize: 20,
        color: '#FFFFFF',
        fontWeight: '600',
        opacity: 0.8,
    },
});

export default ResultScreen;
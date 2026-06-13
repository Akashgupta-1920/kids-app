import React, { useRef, useEffect } from 'react';
import {
    View,
    Text,
    TouchableOpacity,
    StyleSheet,
    Animated,
    Dimensions,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';

const { width } = Dimensions.get('window');

/**
 * Animal Card Component
 * Displays animal emoji with interactive tap animation
 * Includes bounce effect and floating stars
 */
const AnimalCard = ({ animal, onPress, isPlaying }) => {
    // Animation values
    const bounceAnim = useRef(new Animated.Value(0)).current;
    const scaleAnim = useRef(new Animated.Value(1)).current;
    const rotateAnim = useRef(new Animated.Value(0)).current;

    // Star animations
    const stars = useRef(
        [...Array(5)].map(() => ({
            top: new Animated.Value(0),
            left: new Animated.Value(0),
            opacity: new Animated.Value(0),
            scale: new Animated.Value(0),
        }))
    ).current;

    // Continuous floating animation
    useEffect(() => {
        Animated.loop(
            Animated.sequence([
                Animated.timing(bounceAnim, {
                    toValue: -10,
                    duration: 2000,
                    useNativeDriver: true,
                }),
                Animated.timing(bounceAnim, {
                    toValue: 0,
                    duration: 2000,
                    useNativeDriver: true,
                }),
            ])
        ).start();
    }, [bounceAnim]);

    // Play sound and trigger animations
    const handlePress = () => {
        // Trigger bounce animation
        Animated.sequence([
            Animated.spring(scaleAnim, {
                toValue: 1.3,
                friction: 3,
                tension: 40,
                useNativeDriver: true,
            }),
            Animated.spring(scaleAnim, {
                toValue: 1,
                friction: 3,
                tension: 40,
                useNativeDriver: true,
            }),
        ]).start();

        // Rotation animation
        Animated.sequence([
            Animated.timing(rotateAnim, {
                toValue: 1,
                duration: 200,
                useNativeDriver: true,
            }),
            Animated.timing(rotateAnim, {
                toValue: 0,
                duration: 200,
                useNativeDriver: true,
            }),
        ]).start();

        // Floating stars animation
        stars.forEach((star, index) => {
            const randomX = (Math.random() - 0.5) * 200;
            const randomY = -(Math.random() * 150 + 50);

            Animated.parallel([
                Animated.timing(star.top, {
                    toValue: randomY,
                    duration: 1000,
                    useNativeDriver: true,
                }),
                Animated.timing(star.left, {
                    toValue: randomX,
                    duration: 1000,
                    useNativeDriver: true,
                }),
                Animated.sequence([
                    Animated.timing(star.opacity, {
                        toValue: 1,
                        duration: 200,
                        useNativeDriver: true,
                    }),
                    Animated.timing(star.opacity, {
                        toValue: 0,
                        duration: 800,
                        useNativeDriver: true,
                    }),
                ]),
                Animated.sequence([
                    Animated.spring(star.scale, {
                        toValue: 1.5,
                        friction: 3,
                        useNativeDriver: true,
                    }),
                    Animated.timing(star.scale, {
                        toValue: 0,
                        duration: 500,
                        useNativeDriver: true,
                    }),
                ]),
            ]).start();
        });

        onPress && onPress();
    };

    // Interpolate rotation value
    const spin = rotateAnim.interpolate({
        inputRange: [0, 1],
        outputRange: ['0deg', '10deg'],
    });

    return (
        <View style={styles.container}>
            {/* Floating stars */}
            {stars.map((star, index) => (
                <Animated.Text
                    key={index}
                    style={[
                        styles.star,
                        {
                            transform: [
                                { translateY: star.top },
                                { translateX: star.left },
                                { scale: star.scale },
                            ],
                            opacity: star.opacity,
                        },
                    ]}
                >
                    ⭐
                </Animated.Text>
            ))}

            {/* Animal Card */}
            <TouchableOpacity
                onPress={handlePress}
                activeOpacity={0.8}
                disabled={isPlaying}
            >
                <Animated.View
                    style={[
                        styles.card,
                        {
                            transform: [
                                { translateY: bounceAnim },
                                { scale: scaleAnim },
                                { rotate: spin },
                            ],
                        },
                    ]}
                >
                    <LinearGradient
                        colors={animal.gradientColors || ['#FF6B6B', '#FF8E8E']}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 1 }}
                        style={styles.gradient}
                    >
                        <View style={styles.emojiContainer}>
                            <Text style={styles.emoji}>{animal.emoji}</Text>
                        </View>

                        <View style={styles.infoContainer}>
                            <Text style={styles.animalName}>{animal.name}</Text>
                            <Text style={styles.tapText}>Tap me! 👆</Text>
                        </View>
                    </LinearGradient>
                </Animated.View>
            </TouchableOpacity>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
    },
    card: {
        width: width * 0.7,
        height: width * 0.7,
        borderRadius: 30,
        elevation: 10,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 5 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        overflow: 'hidden',
    },
    gradient: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
    },
    emojiContainer: {
        backgroundColor: 'rgba(255, 255, 255, 0.3)',
        borderRadius: 75,
        width: 150,
        height: 150,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 15,
    },
    emoji: {
        fontSize: 80,
    },
    infoContainer: {
        alignItems: 'center',
    },
    animalName: {
        fontSize: 32,
        fontWeight: 'bold',
        color: '#FFFFFF',
        marginBottom: 10,
        textShadowColor: 'rgba(0, 0, 0, 0.3)',
        textShadowOffset: { width: 1, height: 1 },
        textShadowRadius: 3,
    },
    tapText: {
        fontSize: 18,
        color: '#FFFFFF',
        opacity: 0.9,
    },
    star: {
        position: 'absolute',
        fontSize: 24,
        top: '50%',
        left: '50%',
    },
});

export default AnimalCard;
import React, { useRef, useEffect } from 'react';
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

const { width, height } = Dimensions.get('window');

/**
 * Home Screen Component
 * Welcome screen with animated elements and start button
 */
const HomeScreen = ({ navigation }) => {
    // Animations
    const fadeAnim = useRef(new Animated.Value(0)).current;
    const slideAnim = useRef(new Animated.Value(50)).current;
    const titleScale = useRef(new Animated.Value(0.5)).current;
    const buttonScale = useRef(new Animated.Value(0)).current;
    const floatingAnimals = useRef(
        [...Array(5)].map(() => ({
            y: new Animated.Value(0),
            x: new Animated.Value(0),
            rotate: new Animated.Value(0),
        }))
    ).current;

    // Start animations on mount
    useEffect(() => {
        // Fade in and slide up main content
        Animated.parallel([
            Animated.timing(fadeAnim, {
                toValue: 1,
                duration: 1000,
                useNativeDriver: true,
            }),
            Animated.timing(slideAnim, {
                toValue: 0,
                duration: 800,
                useNativeDriver: true,
            }),
            Animated.spring(titleScale, {
                toValue: 1,
                friction: 4,
                tension: 40,
                useNativeDriver: true,
            }),
        ]).start();

        // Button appears after delay
        setTimeout(() => {
            Animated.spring(buttonScale, {
                toValue: 1,
                friction: 3,
                tension: 40,
                useNativeDriver: true,
            }).start();
        }, 500);

        // Floating background animals
        floatingAnimals.forEach((animal, index) => {
            const randomY = -(Math.random() * 300 + 100);
            const randomX = (Math.random() - 0.5) * 200;

            Animated.loop(
                Animated.parallel([
                    Animated.sequence([
                        Animated.timing(animal.y, {
                            toValue: randomY,
                            duration: 3000 + index * 500,
                            useNativeDriver: true,
                        }),
                        Animated.timing(animal.y, {
                            toValue: 0,
                            duration: 3000 + index * 500,
                            useNativeDriver: true,
                        }),
                    ]),
                    Animated.sequence([
                        Animated.timing(animal.rotate, {
                            toValue: 1,
                            duration: 2000,
                            useNativeDriver: true,
                        }),
                        Animated.timing(animal.rotate, {
                            toValue: 0,
                            duration: 2000,
                            useNativeDriver: true,
                        }),
                    ]),
                ])
            ).start();
        });
    }, []);

    const handleStart = () => {
        navigation.navigate('AnimalGame');
    };

    // Interpolate rotations
    const rotations = floatingAnimals.map(animal =>
        animal.rotate.interpolate({
            inputRange: [0, 1],
            outputRange: ['0deg', '20deg'],
        })
    );

    return (
        <View style={styles.container}>
            {/* Animated background gradient */}
            <LinearGradient
                colors={['#6C63FF', '#FF6B6B', '#FFD93D']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.background}
            >
                {/* Floating animals in background */}
                {['🦁', '🐘', '🐒', '🦆', '🐑'].map((emoji, index) => (
                    <Animated.Text
                        key={index}
                        style={[
                            styles.floatingAnimal,
                            {
                                transform: [
                                    { translateY: floatingAnimals[index].y },
                                    { rotate: rotations[index] },
                                ],
                                top: `${20 + index * 15}%`,
                                left: `${15 + index * 18}%`,
                            },
                        ]}
                    >
                        {emoji}
                    </Animated.Text>
                ))}

                <ScrollView contentContainerStyle={styles.scrollContent}>
                    <Animated.View
                        style={[
                            styles.content,
                            {
                                opacity: fadeAnim,
                                transform: [{ translateY: slideAnim }],
                            },
                        ]}
                    >
                        {/* Title Section */}
                        <Animated.View
                            style={[
                                styles.titleContainer,
                                { transform: [{ scale: titleScale }] },
                            ]}
                        >
                            <Text style={styles.titleEmoji}>🐾</Text>
                            <Text style={styles.title}>Animal Sound</Text>
                            <Text style={styles.titleHighlight}>Adventure!</Text>
                        </Animated.View>

                        {/* Subtitle */}
                        <Text style={styles.subtitle}>
                            Tap the animals and{'\n'}discover their sounds!
                        </Text>

                        {/* Decorative animals */}
                        <View style={styles.decorativeAnimals}>
                            <Text style={styles.decorAnimal}>🐄</Text>
                            <Text style={styles.decorAnimal}>🐕</Text>
                            <Text style={styles.decorAnimal}>🐈</Text>
                            <Text style={styles.decorAnimal}>🦁</Text>
                            <Text style={styles.decorAnimal}>🦆</Text>
                        </View>

                        {/* Info Cards */}
                        <View style={styles.infoCards}>
                            <LinearGradient
                                colors={['rgba(255,255,255,0.2)', 'rgba(255,255,255,0.1)']}
                                style={styles.infoCard}
                            >
                                <Text style={styles.infoEmoji}>🎮</Text>
                                <Text style={styles.infoText}>10 Fun Animals!</Text>
                            </LinearGradient>

                            <LinearGradient
                                colors={['rgba(255,255,255,0.2)', 'rgba(255,255,255,0.1)']}
                                style={styles.infoCard}
                            >
                                <Text style={styles.infoEmoji}>⏰</Text>
                                <Text style={styles.infoText}>5 Minute Adventure</Text>
                            </LinearGradient>

                            <LinearGradient
                                colors={['rgba(255,255,255,0.2)', 'rgba(255,255,255,0.1)']}
                                style={styles.infoCard}
                            >
                                <Text style={styles.infoEmoji}>🏆</Text>
                                <Text style={styles.infoText}>Earn Badges!</Text>
                            </LinearGradient>
                        </View>

                        {/* Start Button */}
                        <Animated.View
                            style={[
                                styles.buttonContainer,
                                { transform: [{ scale: buttonScale }] },
                            ]}
                        >
                            <TouchableOpacity
                                onPress={handleStart}
                                activeOpacity={0.8}
                                style={styles.startButton}
                            >
                                <LinearGradient
                                    colors={['#FF6B6B', '#FF8E8E']}
                                    start={{ x: 0, y: 0 }}
                                    end={{ x: 1, y: 0 }}
                                    style={styles.buttonGradient}
                                >
                                    <Text style={styles.buttonText}>Start Adventure! 🚀</Text>
                                </LinearGradient>
                            </TouchableOpacity>
                        </Animated.View>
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
    background: {
        flex: 1,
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
    floatingAnimal: {
        position: 'absolute',
        fontSize: 40,
        opacity: 0.3,
    },
    titleContainer: {
        alignItems: 'center',
        marginBottom: 10,
    },
    titleEmoji: {
        fontSize: 60,
        marginBottom: 10,
    },
    title: {
        fontSize: 42,
        fontWeight: 'bold',
        color: '#FFFFFF',
        textAlign: 'center',
        textShadowColor: 'rgba(0, 0, 0, 0.3)',
        textShadowOffset: { width: 2, height: 2 },
        textShadowRadius: 5,
    },
    titleHighlight: {
        fontSize: 48,
        fontWeight: 'bold',
        color: '#FFD93D',
        textAlign: 'center',
        textShadowColor: 'rgba(0, 0, 0, 0.3)',
        textShadowOffset: { width: 2, height: 2 },
        textShadowRadius: 5,
    },
    subtitle: {
        fontSize: 20,
        color: '#FFFFFF',
        textAlign: 'center',
        marginTop: 15,
        marginBottom: 30,
        opacity: 0.9,
        lineHeight: 28,
    },
    decorativeAnimals: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        width: '100%',
        marginBottom: 30,
        paddingHorizontal: 20,
    },
    decorAnimal: {
        fontSize: 40,
    },
    infoCards: {
        width: '100%',
        marginBottom: 30,
    },
    infoCard: {
        borderRadius: 15,
        padding: 15,
        marginBottom: 10,
        flexDirection: 'row',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.3)',
    },
    infoEmoji: {
        fontSize: 30,
        marginRight: 15,
    },
    infoText: {
        fontSize: 18,
        color: '#FFFFFF',
        fontWeight: '600',
    },
    buttonContainer: {
        width: '100%',
        alignItems: 'center',
        marginTop: 10,
    },
    startButton: {
        width: width * 0.8,
        borderRadius: 30,
        elevation: 10,
        shadowColor: '#FF6B6B',
        shadowOffset: { width: 0, height: 5 },
        shadowOpacity: 0.5,
        shadowRadius: 10,
        overflow: 'hidden',
    },
    buttonGradient: {
        paddingVertical: 18,
        alignItems: 'center',
    },
    buttonText: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#FFFFFF',
        textShadowColor: 'rgba(0, 0, 0, 0.2)',
        textShadowOffset: { width: 1, height: 1 },
        textShadowRadius: 2,
    },
});

export default HomeScreen;
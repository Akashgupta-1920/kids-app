import React, { useState, useEffect, useRef } from 'react';
import {
    View,
    Text,
    StyleSheet,
    Animated,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';

/**
 * Timer Component
 * Displays remaining session time with animated warning
 * Total session time: 5 minutes (300 seconds)
 */
const Timer = ({ onTimeUp, isPaused }) => {
    const [timeLeft, setTimeLeft] = useState(300); // 5 minutes in seconds
    const pulseAnim = useRef(new Animated.Value(1)).current;
    const intervalRef = useRef(null);

    // Start countdown timer
    useEffect(() => {
        if (!isPaused && timeLeft > 0) {
            intervalRef.current = setInterval(() => {
                setTimeLeft((prev) => {
                    if (prev <= 1) {
                        clearInterval(intervalRef.current);
                        onTimeUp && onTimeUp();
                        return 0;
                    }
                    return prev - 1;
                });
            }, 1000);
        }

        return () => clearInterval(intervalRef.current);
    }, [isPaused, timeLeft, onTimeUp]);

    // Pulse animation when time is running low
    useEffect(() => {
        if (timeLeft <= 30 && timeLeft > 0) {
            Animated.loop(
                Animated.sequence([
                    Animated.timing(pulseAnim, {
                        toValue: 1.2,
                        duration: 500,
                        useNativeDriver: true,
                    }),
                    Animated.timing(pulseAnim, {
                        toValue: 1,
                        duration: 500,
                        useNativeDriver: true,
                    }),
                ]),
            ).start();
        } else {
            pulseAnim.setValue(1);
        }
    }, [timeLeft, pulseAnim]);

    // Format time as MM:SS
    const formatTime = (seconds) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins}:${secs.toString().padStart(2, '0')}`;
    };

    // Calculate progress percentage
    const progress = (timeLeft / 300) * 100;

    // Determine color based on time remaining
    const getTimerColor = () => {
        if (timeLeft > 120) return ['#4ECDC4', '#6EE7DE'];
        if (timeLeft > 60) return ['#FFD93D', '#FFE66D'];
        return ['#FF6B6B', '#FF8E8E'];
    };

    return (
        <View style={styles.container}>
            <LinearGradient
                colors={getTimerColor()}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={styles.timerGradient}
            >
                <Animated.View
                    style={[
                        styles.timerContent,
                        { transform: [{ scale: pulseAnim }] },
                    ]}
                >
                    <Text style={styles.timerIcon}>⏰</Text>
                    <Text style={styles.timerText}>{formatTime(timeLeft)}</Text>
                </Animated.View>
            </LinearGradient>

            {/* Timer Progress Bar */}
            <View style={styles.progressBarContainer}>
                <View style={[styles.progressBar, { width: `${progress}%` }]} />
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        marginHorizontal: 20,
        marginTop: 10,
    },
    timerGradient: {
        borderRadius: 25,
        padding: 15,
        elevation: 5,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
    },
    timerContent: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
    },
    timerIcon: {
        fontSize: 24,
        marginRight: 10,
    },
    timerText: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#FFFFFF',
        fontFamily: 'System',
    },
    progressBarContainer: {
        height: 6,
        backgroundColor: '#E0E0E0',
        borderRadius: 3,
        marginTop: 8,
        overflow: 'hidden',
    },
    progressBar: {
        height: '100%',
        backgroundColor: '#4ECDC4',
        borderRadius: 3,
    },
});

export default Timer;
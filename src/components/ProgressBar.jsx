import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';

/**
 * Progress Bar Component
 * Shows current animal progress out of total animals
 * with animated gradient fill
 */
const ProgressBar = ({ current, total }) => {
    const progress = (current / total) * 100;

    return (
        <View style={styles.container}>
            <View style={styles.labelContainer}>
                <Text style={styles.labelText}>
                    Animal {current} of {total}
                </Text>
                <Text style={styles.percentageText}>
                    {Math.round(progress)}%
                </Text>
            </View>

            <View style={styles.progressBarBackground}>
                <LinearGradient
                    colors={['#6C63FF', '#FF6B6B', '#FFD93D']}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 0 }}
                    style={[styles.progressBarFill, { width: `${progress}%` }]}
                />
            </View>

            {/* Stars indicating milestones */}
            <View style={styles.starsContainer}>
                {[...Array(total)].map((_, index) => (
                    <Text
                        key={index}
                        style={[
                            styles.starIcon,
                            index < current ? styles.starActive : styles.starInactive,
                        ]}
                    >
                        {index < current ? '⭐' : '☆'}
                    </Text>
                ))}
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        marginHorizontal: 20,
        marginVertical: 10,
    },
    labelContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 8,
    },
    labelText: {
        fontSize: 16,
        fontWeight: '600',
        color: '#2D3436',
    },
    percentageText: {
        fontSize: 14,
        fontWeight: 'bold',
        color: '#6C63FF',
    },
    progressBarBackground: {
        height: 20,
        backgroundColor: '#F0F0F0',
        borderRadius: 10,
        overflow: 'hidden',
        elevation: 2,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 2,
    },
    progressBarFill: {
        height: '100%',
        borderRadius: 10,
    },
    starsContainer: {
        flexDirection: 'row',
        justifyContent: 'center',
        marginTop: 8,
    },
    starIcon: {
        fontSize: 20,
        marginHorizontal: 2,
    },
    starActive: {
        opacity: 1,
    },
    starInactive: {
        opacity: 0.3,
    },
});

export default ProgressBar;
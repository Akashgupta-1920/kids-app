import { Platform } from 'react-native';
import Sound from 'react-native-sound';

// Enable playback in silence mode (iOS)
Sound.setCategory('Playback');

/**
 * Sound Manager Utility
 * Handles loading and playing animal sounds
 * Optimized for both iOS and Android
 */
class SoundManager {
    constructor() {
        this.sounds = {};
        this.currentSound = null;
        this.isInitialized = false;
    }

    /**
     * Initialize all animal sounds
     * @param {Array} animals - Array of animal objects with sound properties
     */
    initSounds(animals) {
        if (this.isInitialized) {
            console.log('Sounds already initialized');
            return;
        }

        console.log('🎵 Initializing sounds for platform:', Platform.OS);

        animals.forEach((animal) => {
            // For Android: remove .mp3 extension when loading from res/raw
            // For iOS: keep the full filename
            const soundFile = Platform.OS === 'android'
                ? animal.sound.replace('.mp3', '')  // "moo.mp3" becomes "moo"
                : animal.sound;                      // "moo.mp3" stays "moo.mp3"

            console.log(`📁 Loading ${animal.name}: ${soundFile}`);

            try {
                this.sounds[animal.id] = new Sound(
                    soundFile,
                    Sound.MAIN_BUNDLE,
                    (error) => {
                        if (error) {
                            console.error(`❌ Failed to load ${animal.name} (${animal.emoji}):`, error);
                            return;
                        }

                        const duration = this.sounds[animal.id].getDuration();
                        console.log(`✅ Loaded ${animal.name} (${animal.emoji}) - Duration: ${duration}s`);

                        // Check if all sounds are loaded
                        const loadedCount = Object.values(this.sounds).filter(
                            s => s && s.getDuration() > 0
                        ).length;

                        if (loadedCount === animals.length) {
                            console.log('🎉 All sounds loaded successfully!');
                            this.isInitialized = true;
                        }
                    }
                );
            } catch (err) {
                console.error(`❌ Error creating sound for ${animal.name}:`, err);
            }
        });
    }

    /**
     * Play sound for specific animal
     * @param {number} animalId - Animal ID
     * @param {function} callback - Optional callback (success: boolean)
     */
    playSound(animalId, callback) {
        const sound = this.sounds[animalId];

        if (!sound) {
            console.warn(`⚠️ No sound found for animal ID: ${animalId}`);
            if (callback) callback(false);
            return;
        }

        console.log(`🔊 Playing sound for animal ID: ${animalId}`);

        // Stop any currently playing sound first
        if (this.currentSound && this.currentSound !== sound) {
            try {
                this.currentSound.stop();
            } catch (err) {
                console.warn('Error stopping previous sound:', err);
            }
        }

        // Reset sound to beginning before playing
        sound.stop(() => {
            sound.setCurrentTime(0);

            // Play the sound
            sound.play((success) => {
                if (success) {
                    console.log('✅ Sound played successfully');
                } else {
                    console.warn('⚠️ Sound playback failed, resetting...');
                    // Reset the sound for next attempt
                    sound.reset();
                }

                if (callback) {
                    callback(success);
                }
            });
        });

        this.currentSound = sound;
    }

    /**
     * Stop currently playing sound
     */
    stopCurrentSound() {
        if (this.currentSound) {
            try {
                this.currentSound.stop();
                console.log('⏹️ Stopped current sound');
            } catch (err) {
                console.warn('Error stopping current sound:', err);
            }
            this.currentSound = null;
        }
    }

    /**
     * Stop all sounds
     */
    stopAll() {
        console.log('⏹️ Stopping all sounds');
        Object.values(this.sounds).forEach((sound) => {
            if (sound) {
                try {
                    sound.stop();
                } catch (err) {
                    console.warn('Error stopping sound:', err);
                }
            }
        });
        this.currentSound = null;
    }

    /**
     * Release all sound resources
     */
    release() {
        console.log('🗑️ Releasing all sounds');
        this.stopAll();
        Object.values(this.sounds).forEach((sound) => {
            if (sound) {
                try {
                    sound.release();
                } catch (err) {
                    console.warn('Error releasing sound:', err);
                }
            }
        });
        this.sounds = {};
        this.isInitialized = false;
        this.currentSound = null;
    }

    /**
     * Get loading status
     * @returns {boolean} Whether all sounds are loaded
     */
    isLoaded() {
        return this.isInitialized;
    }
}

// Create singleton instance
const soundManager = new SoundManager();

export default soundManager;
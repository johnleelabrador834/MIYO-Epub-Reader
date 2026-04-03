/**
 * Storage Permission Utility for Miyo EPUB Reader
 * Handles storage permission requests for Android
 */

import { Platform, Linking, Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { logger } from './logger';

const PERMISSION_ASKED_KEY = '@miyo/permission_asked';
const PERMISSION_GRANTED_KEY = '@miyo/permission_granted';

export interface PermissionStatus {
  hasAsked: boolean;
  isGranted: boolean;
}

/**
 * Check if storage permission has been requested before
 */
export async function getPermissionStatus(): Promise<PermissionStatus> {
  try {
    const [hasAsked, isGranted] = await Promise.all([
      AsyncStorage.getItem(PERMISSION_ASKED_KEY),
      AsyncStorage.getItem(PERMISSION_GRANTED_KEY),
    ]);
    
    return {
      hasAsked: hasAsked === 'true',
      isGranted: isGranted === 'true',
    };
  } catch (error) {
    logger.error('Failed to get permission status', error);
    return { hasAsked: false, isGranted: false };
  }
}

/**
 * Mark that permission has been asked
 */
export async function markPermissionAsked(): Promise<void> {
  try {
    await AsyncStorage.setItem(PERMISSION_ASKED_KEY, 'true');
    logger.info('Permission marked as asked');
  } catch (error) {
    logger.error('Failed to mark permission as asked', error);
  }
}

/**
 * Mark that permission has been granted
 */
export async function markPermissionGranted(granted: boolean): Promise<void> {
  try {
    await AsyncStorage.setItem(PERMISSION_GRANTED_KEY, granted ? 'true' : 'false');
    logger.info(`Permission granted status: ${granted}`);
  } catch (error) {
    logger.error('Failed to mark permission granted', error);
  }
}

/**
 * Open device settings for the app
 */
export async function openAppSettings(): Promise<void> {
  try {
    if (Platform.OS === 'android') {
      await Linking.openSettings();
      logger.info('Opened app settings');
    } else if (Platform.OS === 'ios') {
      await Linking.openURL('app-settings:');
      logger.info('Opened iOS app settings');
    }
  } catch (error) {
    logger.error('Failed to open app settings', error);
    Alert.alert(
      'Unable to Open Settings',
      'Please manually open your device settings and grant storage permission to Miyo.',
      [{ text: 'OK' }]
    );
  }
}

/**
 * Reset permission status (for testing)
 */
export async function resetPermissionStatus(): Promise<void> {
  try {
    await Promise.all([
      AsyncStorage.removeItem(PERMISSION_ASKED_KEY),
      AsyncStorage.removeItem(PERMISSION_GRANTED_KEY),
    ]);
    logger.info('Permission status reset');
  } catch (error) {
    logger.error('Failed to reset permission status', error);
  }
}

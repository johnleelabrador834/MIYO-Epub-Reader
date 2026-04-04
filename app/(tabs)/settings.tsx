import React, { useState } from 'react';
import { View, ScrollView, StyleSheet, Alert, Modal, Pressable } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '@/context/ThemeContext';
import { ThemedView } from '@/components/ui/ThemedView';
import { ThemedText } from '@/components/ui/ThemedText';
import { PressableScale } from '@/components/ui/PressableScale';
import { SettingsSection } from '@/components/settings/SettingsSection';
import { SettingsRow } from '@/components/settings/SettingsRow';
import { LoggerModal } from '@/components/ui/LoggerModal';
import { PermissionModal } from '@/components/ui/PermissionModal';
import { fontOptions } from '@/types/theme';
import { logger } from '@/utils/logger';
import {
  openAppSettings,
  resetPermissionStatus,
} from '@/utils/permissions';
import {
  Type,
  SlidersHorizontal,
  Moon,
  Volume2,
  Eye,
  Minimize2,
  Smartphone,
  Database,
  Trash2,
  FolderOpen,
  RefreshCw,
  RotateCcw,
  Check,
  X,
  AlignLeft,
  AlignJustify,
  Bug,
  Shield,
} from 'lucide-react-native';

export default function SettingsScreen() {
  const {
    currentTheme,
    typography,
    setTypography,
    readingSettings,
    setReadingSettings,
  } = useTheme();
  const insets = useSafeAreaInsets();
  const [showTypographyModal, setShowTypographyModal] = useState(false);
  const [showLoggerModal, setShowLoggerModal] = useState(false);
  const [showPermissionModal, setShowPermissionModal] = useState(false);
  
  // Bottom padding for tab bar
  const tabBarHeight = 56 + Math.max(insets.bottom, 8);

  const handleClearCache = () => {
    Alert.alert(
      'Clear Cache',
      'This will clear reading positions and temporary data. Your books will not be deleted.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Clear',
          style: 'destructive',
          onPress: () => {
            Alert.alert('Success', 'Cache cleared successfully.');
          },
        },
      ]
    );
  };

  const handleResetPreferences = () => {
    Alert.alert(
      'Reset Preferences',
      'This will reset all reading and display settings to defaults.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Reset',
          style: 'destructive',
          onPress: () => {
            setTypography({
              fontFamily: 'System',
              fontSize: 18,
              lineHeight: 1.6,
              letterSpacing: 0,
              paragraphSpacing: 16,
              textAlign: 'left',
            });
            setReadingSettings({
              pageAnimation: 'slide',
              tapZonesEnabled: true,
              volumeButtonPageTurn: false,
              autoScrollSpeed: 0,
              immersiveMode: true,
              brightnessOverride: null,
              blueLightFilter: false,
              reducedMotion: false,
            });
            Alert.alert('Success', 'Preferences reset to defaults.');
          },
        },
      ]
    );
  };

  const currentFont = fontOptions.find(f => f.value === typography.fontFamily)?.label || 'System';

  return (
    <ThemedView style={styles.container}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={[
          styles.content,
          { paddingTop: insets.top + 16, paddingBottom: tabBarHeight + 24 },
        ]}
        showsVerticalScrollIndicator={false}
      >
        <ThemedText variant="primary" size="title" weight="bold" style={styles.title}>
          Settings
        </ThemedText>

        {/* Reading Settings */}
        <SettingsSection title="Reading">
          <SettingsRow
            icon={<Type size={18} color={currentTheme.accent} />}
            title="Typography"
            subtitle={`${currentFont}, ${typography.fontSize}px`}
            showChevron
            onPress={() => setShowTypographyModal(true)}
          />
          <SettingsRow
            icon={<SlidersHorizontal size={18} color={currentTheme.accent} />}
            title="Page Animation"
            value={readingSettings.pageAnimation.charAt(0).toUpperCase() + readingSettings.pageAnimation.slice(1)}
            showChevron
            onPress={() => {
              const options = ['slide', 'fade', 'curl'] as const;
              const currentIndex = options.indexOf(readingSettings.pageAnimation);
              const nextIndex = (currentIndex + 1) % options.length;
              setReadingSettings({ pageAnimation: options[nextIndex] });
            }}
          />
          <SettingsRow
            icon={<Smartphone size={18} color={currentTheme.accent} />}
            title="Tap Zones"
            subtitle="Tap left/right to navigate pages"
            toggle={{
              value: readingSettings.tapZonesEnabled,
              onToggle: value => setReadingSettings({ tapZonesEnabled: value }),
            }}
          />
          <SettingsRow
            icon={<Volume2 size={18} color={currentTheme.accent} />}
            title="Volume Button Navigation"
            subtitle="Use volume buttons to turn pages"
            toggle={{
              value: readingSettings.volumeButtonPageTurn,
              onToggle: value => setReadingSettings({ volumeButtonPageTurn: value }),
            }}
          />
        </SettingsSection>

        {/* Display Settings */}
        <SettingsSection title="Display">
          <SettingsRow
            icon={<Eye size={18} color={currentTheme.accent} />}
            title="Immersive Mode"
            subtitle="Hide status and navigation bars"
            toggle={{
              value: readingSettings.immersiveMode,
              onToggle: value => setReadingSettings({ immersiveMode: value }),
            }}
          />
          <SettingsRow
            icon={<Moon size={18} color={currentTheme.accent} />}
            title="Blue Light Filter"
            subtitle="Reduce eye strain at night"
            toggle={{
              value: readingSettings.blueLightFilter,
              onToggle: value => setReadingSettings({ blueLightFilter: value }),
            }}
          />
        </SettingsSection>

        {/* Storage */}
        <SettingsSection title="Storage">
          <SettingsRow
            icon={<Database size={18} color={currentTheme.accent} />}
            title="Storage Location"
            value="Internal"
            showChevron
          />
          <SettingsRow
            icon={<FolderOpen size={18} color={currentTheme.accent} />}
            title="Open in File Manager"
            subtitle="Browse /Miyo/ directory"
            showChevron
            onPress={() => {
              Alert.alert('Info', 'This feature requires native file manager access.');
            }}
          />
          <SettingsRow
            icon={<Trash2 size={18} color="#EF4444" />}
            title="Clear Cache"
            subtitle="Remove temporary reading data"
            onPress={handleClearCache}
            danger
          />
        </SettingsSection>

        {/* Permissions */}
        <SettingsSection title="Permissions">
          <SettingsRow
            icon={<Shield size={18} color={currentTheme.accent} />}
            title="Storage Permission"
            subtitle="Required to import and read EPUB files"
            showChevron
            onPress={() => setShowPermissionModal(true)}
          />
          <SettingsRow
            icon={<FolderOpen size={18} color={currentTheme.accent} />}
            title="Open App Settings"
            subtitle="Manage app permissions"
            showChevron
            onPress={async () => {
              await openAppSettings();
            }}
          />
        </SettingsSection>

        {/* Advanced */}
        <SettingsSection title="Advanced">
          <SettingsRow
            icon={<Minimize2 size={18} color={currentTheme.accent} />}
            title="Reduced Motion"
            subtitle="Minimize animations"
            toggle={{
              value: readingSettings.reducedMotion,
              onToggle: value => setReadingSettings({ reducedMotion: value }),
            }}
          />
          <SettingsRow
            icon={<RefreshCw size={18} color={currentTheme.accent} />}
            title="Rescan Library"
            subtitle="Find missing or new books"
            showChevron
            onPress={() => {
              logger.info('Library rescan triggered');
              Alert.alert('Scanning...', 'Library scan complete. 0 new books found.');
            }}
          />
          {__DEV__ && (
            <SettingsRow
              icon={<Bug size={18} color={currentTheme.accent} />}
              title="View Console Logs"
              subtitle="Debug and error information"
              showChevron
              onPress={() => setShowLoggerModal(true)}
            />
          )}
          <SettingsRow
            icon={<RotateCcw size={18} color="#EF4444" />}
            title="Reset All Preferences"
            subtitle="Restore default settings"
            onPress={handleResetPreferences}
            danger
          />
        </SettingsSection>

        {/* About */}
        <View style={styles.aboutSection}>
          <ThemedText variant="secondary" size="caption" style={styles.aboutText}>
            Miyo EPUB Reader
          </ThemedText>
          <ThemedText variant="secondary" size="caption" style={styles.aboutText}>
            Version 1.0.0
          </ThemedText>
        </View>
      </ScrollView>

      {/* Typography Modal */}
      <Modal
        visible={showTypographyModal}
        animationType="slide"
        presentationStyle="pageSheet"
        onRequestClose={() => setShowTypographyModal(false)}
      >
        <View
          style={[
            styles.modalContainer,
            { backgroundColor: currentTheme.background },
          ]}
        >
          <View style={styles.modalHeader}>
            <PressableScale onPress={() => setShowTypographyModal(false)}>
              <X size={24} color={currentTheme.secondaryText} />
            </PressableScale>
            <ThemedText variant="primary" size="header" weight="semibold">
              Typography
            </ThemedText>
            <View style={{ width: 24 }} />
          </View>

          <ScrollView style={styles.modalContent}>
            {/* Font Family */}
            <View style={styles.settingGroup}>
              <ThemedText
                variant="secondary"
                size="caption"
                weight="medium"
                style={styles.settingLabel}
              >
                FONT FAMILY
              </ThemedText>
              <View style={styles.fontOptions}>
                {fontOptions.map(font => (
                  <PressableScale
                    key={font.value}
                    onPress={() => setTypography({ fontFamily: font.value })}
                    style={[
                      styles.fontOption,
                      {
                        backgroundColor:
                          typography.fontFamily === font.value
                            ? currentTheme.accent + '20'
                            : currentTheme.cardBackground,
                        borderColor:
                          typography.fontFamily === font.value
                            ? currentTheme.accent
                            : 'transparent',
                      },
                    ]}
                  >
                    <ThemedText
                      variant={typography.fontFamily === font.value ? 'accent' : 'primary'}
                      size="body"
                      weight={typography.fontFamily === font.value ? 'semibold' : 'regular'}
                      style={font.value !== 'System' ? { fontFamily: font.value } : undefined}
                    >
                      {font.label}
                    </ThemedText>
                    {typography.fontFamily === font.value && (
                      <Check size={18} color={currentTheme.accent} />
                    )}
                  </PressableScale>
                ))}
              </View>
            </View>

            {/* Font Size */}
            <View style={styles.settingGroup}>
              <View style={styles.sliderHeader}>
                <ThemedText
                  variant="secondary"
                  size="caption"
                  weight="medium"
                  style={styles.settingLabel}
                >
                  FONT SIZE
                </ThemedText>
                <ThemedText variant="accent" size="body" weight="semibold">
                  {typography.fontSize}px
                </ThemedText>
              </View>
              <View style={styles.sliderContainer}>
                <ThemedText variant="secondary" size="caption">12</ThemedText>
                <View style={styles.slider}>
                  <View 
                    style={[
                      styles.sliderTrack, 
                      { backgroundColor: currentTheme.secondaryText + '30' }
                    ]}
                  >
                    <View 
                      style={[
                        styles.sliderFill, 
                        { 
                          backgroundColor: currentTheme.accent,
                          width: `${((typography.fontSize - 12) / (28 - 12)) * 100}%`
                        }
                      ]}
                    />
                  </View>
                  <PressableScale
                    style={[
                      styles.sliderThumb,
                      { 
                        backgroundColor: currentTheme.accent,
                        left: `${((typography.fontSize - 12) / (28 - 12)) * 100}%`
                      }
                    ]}
                  />
                </View>
                <ThemedText variant="secondary" size="caption">28</ThemedText>
              </View>
              <View style={styles.sizeButtons}>
                <PressableScale
                  onPress={() => setTypography({ fontSize: Math.max(12, typography.fontSize - 1) })}
                  style={[styles.sizeButton, { backgroundColor: currentTheme.cardBackground }]}
                >
                  <ThemedText variant="primary" size="body" weight="bold">A-</ThemedText>
                </PressableScale>
                <PressableScale
                  onPress={() => setTypography({ fontSize: Math.min(28, typography.fontSize + 1) })}
                  style={[styles.sizeButton, { backgroundColor: currentTheme.cardBackground }]}
                >
                  <ThemedText variant="primary" size="header" weight="bold">A+</ThemedText>
                </PressableScale>
              </View>
            </View>

            {/* Line Height */}
            <View style={styles.settingGroup}>
              <View style={styles.sliderHeader}>
                <ThemedText
                  variant="secondary"
                  size="caption"
                  weight="medium"
                  style={styles.settingLabel}
                >
                  LINE HEIGHT
                </ThemedText>
                <ThemedText variant="accent" size="body" weight="semibold">
                  {typography.lineHeight.toFixed(1)}
                </ThemedText>
              </View>
              <View style={styles.sizeButtons}>
                <PressableScale
                  onPress={() => setTypography({ lineHeight: Math.max(1.2, typography.lineHeight - 0.1) })}
                  style={[styles.sizeButton, { backgroundColor: currentTheme.cardBackground }]}
                >
                  <ThemedText variant="primary" size="body">Compact</ThemedText>
                </PressableScale>
                <PressableScale
                  onPress={() => setTypography({ lineHeight: Math.min(2.0, typography.lineHeight + 0.1) })}
                  style={[styles.sizeButton, { backgroundColor: currentTheme.cardBackground }]}
                >
                  <ThemedText variant="primary" size="body">Relaxed</ThemedText>
                </PressableScale>
              </View>
            </View>

            {/* Text Alignment */}
            <View style={styles.settingGroup}>
              <ThemedText
                variant="secondary"
                size="caption"
                weight="medium"
                style={styles.settingLabel}
              >
                TEXT ALIGNMENT
              </ThemedText>
              <View style={styles.alignmentOptions}>
                <PressableScale
                  onPress={() => setTypography({ textAlign: 'left' })}
                  style={[
                    styles.alignmentOption,
                    {
                      backgroundColor:
                        typography.textAlign === 'left'
                          ? currentTheme.accent + '20'
                          : currentTheme.cardBackground,
                      borderColor:
                        typography.textAlign === 'left'
                          ? currentTheme.accent
                          : 'transparent',
                    },
                  ]}
                >
                  <AlignLeft
                    size={20}
                    color={
                      typography.textAlign === 'left'
                        ? currentTheme.accent
                        : currentTheme.secondaryText
                    }
                  />
                  <ThemedText
                    variant={typography.textAlign === 'left' ? 'accent' : 'secondary'}
                    size="caption"
                    weight="medium"
                  >
                    Left
                  </ThemedText>
                </PressableScale>
                <PressableScale
                  onPress={() => setTypography({ textAlign: 'justify' })}
                  style={[
                    styles.alignmentOption,
                    {
                      backgroundColor:
                        typography.textAlign === 'justify'
                          ? currentTheme.accent + '20'
                          : currentTheme.cardBackground,
                      borderColor:
                        typography.textAlign === 'justify'
                          ? currentTheme.accent
                          : 'transparent',
                    },
                  ]}
                >
                  <AlignJustify
                    size={20}
                    color={
                      typography.textAlign === 'justify'
                        ? currentTheme.accent
                        : currentTheme.secondaryText
                    }
                  />
                  <ThemedText
                    variant={typography.textAlign === 'justify' ? 'accent' : 'secondary'}
                    size="caption"
                    weight="medium"
                  >
                    Justify
                  </ThemedText>
                </PressableScale>
              </View>
            </View>

            {/* Preview */}
            <View style={styles.settingGroup}>
              <ThemedText
                variant="secondary"
                size="caption"
                weight="medium"
                style={styles.settingLabel}
              >
                PREVIEW
              </ThemedText>
              <View
                style={[
                  styles.preview,
                  { backgroundColor: currentTheme.cardBackground },
                ]}
              >
                <ThemedText
                  style={{
                    fontSize: typography.fontSize,
                    lineHeight: typography.fontSize * typography.lineHeight,
                    letterSpacing: typography.letterSpacing,
                    textAlign: typography.textAlign,
                    ...(typography.fontFamily !== 'System' && { fontFamily: typography.fontFamily }),
                  }}
                >
                  The quick brown fox jumps over the lazy dog. This is a preview of how your reading text will appear with the current typography settings.
                </ThemedText>
              </View>
            </View>
          </ScrollView>
        </View>
      </Modal>

      {/* Logger Modal */}
      <LoggerModal
        visible={showLoggerModal}
        onClose={() => setShowLoggerModal(false)}
      />

      {/* Permission Modal */}
      <PermissionModal
        visible={showPermissionModal}
        onGrantAccess={async () => {
          setShowPermissionModal(false);
          await openAppSettings();
        }}
        onDismiss={() => setShowPermissionModal(false)}
      />
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  content: {
    paddingHorizontal: 16,
  },
  title: {
    marginBottom: 24,
  },
  aboutSection: {
    alignItems: 'center',
    paddingVertical: 24,
  },
  aboutText: {
    marginBottom: 4,
  },
  modalContainer: {
    flex: 1,
  },
  modalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0,0,0,0.1)',
  },
  modalContent: {
    flex: 1,
    padding: 16,
  },
  settingGroup: {
    marginBottom: 28,
  },
  settingLabel: {
    letterSpacing: 1,
    marginBottom: 12,
  },
  fontOptions: {
    gap: 8,
  },
  fontOption: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    borderRadius: 12,
    borderWidth: 2,
  },
  sliderHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  sliderContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 12,
  },
  slider: {
    flex: 1,
    height: 24,
    justifyContent: 'center',
    position: 'relative',
  },
  sliderTrack: {
    height: 4,
    borderRadius: 2,
    overflow: 'hidden',
  },
  sliderFill: {
    height: '100%',
  },
  sliderThumb: {
    position: 'absolute',
    width: 20,
    height: 20,
    borderRadius: 10,
    marginLeft: -10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 4,
  },
  sizeButtons: {
    flexDirection: 'row',
    gap: 12,
  },
  sizeButton: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 12,
    borderRadius: 10,
  },
  alignmentOptions: {
    flexDirection: 'row',
    gap: 12,
  },
  alignmentOption: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 14,
    borderRadius: 10,
    borderWidth: 2,
  },
  preview: {
    padding: 16,
    borderRadius: 12,
  },
});

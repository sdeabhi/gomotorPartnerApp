import { Ionicons } from '@expo/vector-icons';
import { CameraView, useCameraPermissions } from 'expo-camera';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import React, { useEffect, useRef, useState } from 'react';
import {
  Animated,
  Easing,
  Platform,
  StatusBar as RNStatusBar,
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

// Import the callback from work screen
import { notifyCarCompleted } from './(tabs)/work';

const STATUS_BAR_HEIGHT = Platform.OS === 'android' ? (RNStatusBar.currentHeight ?? 0) : 0;
const FRAME_SIZE = 240;

export default function QRScannerScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{ plate: string; carId: string }>();
  const plate = params.plate ?? '';
  const carId = params.carId ?? '';

  const [permission, requestPermission] = useCameraPermissions();
  const [scanning, setScanning] = useState(false);
  const [scanned, setScanned] = useState(false);

  // Animated scan line value
  const scanLine = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (!scanning) return;
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(scanLine, {
          toValue: 1,
          duration: 1800,
          easing: Easing.linear,
          useNativeDriver: true,
        }),
        Animated.timing(scanLine, {
          toValue: 0,
          duration: 1800,
          easing: Easing.linear,
          useNativeDriver: true,
        }),
      ])
    );
    loop.start();
    return () => loop.stop();
  }, [scanning, scanLine]);

  const handleScan1Press = async () => {
    if (!permission?.granted) {
      const result = await requestPermission();
      if (!result.granted) return;
    }
    setScanning(true);
    setScanned(false);
  };

  const handleBarcodeScanned = ({ data }: { data: string }) => {
    if (scanned) return;
    setScanned(true);
    setScanning(false);
    // Notify the Work screen to mark this car as completed
    notifyCarCompleted(carId);
    // Go back to work screen
    router.back();
  };

  return (
    <View style={styles.root}>
      <StatusBar style="light" />
      <SafeAreaView style={styles.safeArea}>
        {/* Back button */}
        <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
          <View style={styles.backCircle}>
            <Ionicons name="arrow-back" size={20} color="#FFF" />
          </View>
        </TouchableOpacity>

        {/* Title */}
        <View style={styles.titleSection}>
          <Text style={styles.titleMain}>Scan  Gomotorcar QR Code</Text>
          <Text style={styles.titleMain}>on the Car</Text>
          <Text style={styles.titlePlate}>{plate}</Text>
        </View>

        {/* Viewfinder area */}
        <View style={styles.viewfinderWrapper}>
          {/* Camera or static frame */}
          {scanning && permission?.granted ? (
            <View style={styles.cameraBox}>
              <CameraView
                style={StyleSheet.absoluteFillObject}
                facing="back"
                barcodeScannerSettings={{ barcodeTypes: ['qr'] }}
                onBarcodeScanned={scanned ? undefined : handleBarcodeScanned}
              />
              {/* Animated scan line */}
              <Animated.View
                style={[
                  styles.scanLine,
                  {
                    transform: [
                      {
                        translateY: scanLine.interpolate({
                          inputRange: [0, 1],
                          outputRange: [0, FRAME_SIZE - 4],
                        }),
                      },
                    ],
                  },
                ]}
              />
            </View>
          ) : (
            <View style={styles.staticBox}>
              <Ionicons name="qr-code" size={FRAME_SIZE * 0.75} color="#111" />
            </View>
          )}

          {/* Corner brackets overlay */}
          <View pointerEvents="none" style={StyleSheet.absoluteFillObject}>
            {/* TL */}
            <View style={[styles.corner, styles.cornerTL]} />
            {/* TR */}
            <View style={[styles.corner, styles.cornerTR]} />
            {/* BL */}
            <View style={[styles.corner, styles.cornerBL]} />
            {/* BR */}
            <View style={[styles.corner, styles.cornerBR]} />
          </View>
        </View>

        {/* Buttons */}
        <View style={styles.buttonsSection}>
          <TouchableOpacity
            style={[styles.scanBtn, scanning && styles.scanBtnScanning]}
            onPress={handleScan1Press}
            activeOpacity={0.85}
          >
            <Ionicons name="scan-outline" size={18} color={scanning ? '#CCC' : '#FFF'} />
            <Text style={[styles.scanBtnText, scanning && styles.scanBtnTextMuted]}>Scan 1</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.raiseBtn} activeOpacity={0.85}>
            <Text style={styles.raiseBtnText}>Raise query</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    </View>
  );
}

const BRACKET = 28;
const STROKE = 3;

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#000', paddingTop: STATUS_BAR_HEIGHT },
  safeArea: { flex: 1 },

  backBtn: { paddingHorizontal: 20, paddingTop: 16 },
  backCircle: {
    width: 38, height: 38, borderRadius: 19,
    backgroundColor: 'rgba(255,255,255,0.15)',
    justifyContent: 'center', alignItems: 'center',
    borderWidth: 1, borderColor: 'rgba(255,255,255,0.3)',
  },

  titleSection: { alignItems: 'center', marginTop: 28, marginBottom: 44, paddingHorizontal: 32 },
  titleMain: { fontSize: 19, fontWeight: '700', color: '#FFF', textAlign: 'center', lineHeight: 27 },
  titlePlate: { fontSize: 22, fontWeight: '800', color: '#FFF', marginTop: 10, letterSpacing: 1 },

  viewfinderWrapper: {
    alignSelf: 'center',
    width: FRAME_SIZE,
    height: FRAME_SIZE,
    marginBottom: 60,
  },
  cameraBox: { width: FRAME_SIZE, height: FRAME_SIZE, overflow: 'hidden' },
  staticBox: {
    width: FRAME_SIZE, height: FRAME_SIZE,
    backgroundColor: '#FFF',
    justifyContent: 'center', alignItems: 'center',
  },
  scanLine: {
    position: 'absolute', left: 0, right: 0, height: 3,
    backgroundColor: '#3CDB5A', borderRadius: 2,
  },

  /* Corner brackets */
  corner: {
    position: 'absolute', width: BRACKET, height: BRACKET, borderColor: '#FFF',
  },
  cornerTL: { top: -STROKE, left: -STROKE, borderTopWidth: STROKE, borderLeftWidth: STROKE, borderTopLeftRadius: 3 },
  cornerTR: { top: -STROKE, right: -STROKE, borderTopWidth: STROKE, borderRightWidth: STROKE, borderTopRightRadius: 3 },
  cornerBL: { bottom: -STROKE, left: -STROKE, borderBottomWidth: STROKE, borderLeftWidth: STROKE, borderBottomLeftRadius: 3 },
  cornerBR: { bottom: -STROKE, right: -STROKE, borderBottomWidth: STROKE, borderRightWidth: STROKE, borderBottomRightRadius: 3 },

  buttonsSection: { paddingHorizontal: 36, gap: 14 },
  scanBtn: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
    backgroundColor: '#3CDB5A', borderRadius: 50, paddingVertical: 16, gap: 8,
  },
  scanBtnScanning: { backgroundColor: '#5C6B5E' },
  scanBtnText: { fontSize: 16, fontWeight: '700', color: '#FFF' },
  scanBtnTextMuted: { color: '#CCC' },

  raiseBtn: {
    alignItems: 'center', justifyContent: 'center',
    backgroundColor: '#0767B6', borderRadius: 50, paddingVertical: 16,
  },
  raiseBtnText: { fontSize: 16, fontWeight: '700', color: '#FFF' },
});

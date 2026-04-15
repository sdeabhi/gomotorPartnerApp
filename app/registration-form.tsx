import { Ionicons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import React, { useState, useEffect } from 'react';
import {
  ActivityIndicator,
  Alert,
  Image,
  Platform,
  StatusBar as RNStatusBar,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAuthStore } from '../src/api/auth/useAuthStore';
import { submitFullRegistration, getClusters } from '../src/api/auth/authApi';
import { useRegistrationStore } from '../src/api/auth/useRegistrationStore';

const STATUS_BAR_HEIGHT = Platform.OS === 'ios' ? 0 : (RNStatusBar.currentHeight ?? 0);

const STEPS = ['Step 1', 'Step 2', 'Step 3', 'Step 4'];

const ID_OPTIONS = ['Aadhar Card', 'Pan Card', 'Driving License', 'Voter Id Card'];
const SOURCE_OPTIONS = [
  'Advertisement', 'Internet', 'Supervisor reference', 'Friend reference', 'Others',
];
const TITLES = ['Mr.', 'Ms.', 'Mrs.', 'Dr.'];

/* ------------------------ Step 1: Personal Information ------------------------ */
function Step1() {
  const { formData, setField } = useRegistrationStore();
  const [titleOpen, setTitleOpen] = useState(false);

  return (
    <View style={styles.card}>
      <Text style={styles.cardTitle}>Personal Information</Text>

      <Text style={styles.fieldLabel}>Your Name</Text>
      <View style={styles.nameRow}>
        <View style={styles.titleContainer}>
          <TouchableOpacity
            style={styles.titleDropdown}
            onPress={() => setTitleOpen(!titleOpen)}
          >
            <Text style={styles.dropdownText}>{formData.title}</Text>
            <Ionicons name={titleOpen ? 'chevron-up' : 'chevron-down'} size={14} color="#999" />
          </TouchableOpacity>
          {titleOpen && (
            <View style={styles.titleMenu}>
              {TITLES.map((t) => (
                <TouchableOpacity
                  key={t}
                  style={styles.dropdownItem}
                  onPress={() => { setField('title', t); setTitleOpen(false); }}
                >
                  <Text style={styles.dropdownItemText}>{t}</Text>
                </TouchableOpacity>
              ))}
            </View>
          )}
        </View>
        <TextInput
          style={[styles.textInput, { flex: 1 }]}
          placeholder="Enter your full name"
          placeholderTextColor="#C0C4CC"
          value={formData.userName}
          onChangeText={(v) => setField('userName', v)}
        />
      </View>

      <Text style={styles.fieldLabel}>Address Line 1</Text>
      <TextInput
        style={styles.textInput}
        placeholder="Enter house number or building number"
        placeholderTextColor="#C0C4CC"
        value={formData.addressLine1}
        onChangeText={(v) => setField('addressLine1', v)}
      />

      <Text style={styles.fieldLabel}>Address Line 2</Text>
      <TextInput
        style={styles.textInput}
        placeholder="Enter house number or building number"
        placeholderTextColor="#C0C4CC"
        value={formData.addressLine2}
        onChangeText={(v) => setField('addressLine2', v)}
      />

      <Text style={styles.fieldLabel}>Landmark<Text style={{ color: 'red' }}>*</Text></Text>
      <TextInput
        style={styles.textInput}
        placeholder="Enter nearby landmark"
        placeholderTextColor="#C0C4CC"
        value={formData.landmark}
        onChangeText={(v) => setField('landmark', v)}
      />

      <Text style={styles.fieldLabel}>Pin Code</Text>
      <TextInput
        style={styles.textInput}
        placeholder="Enter 6 - digit pin code"
        placeholderTextColor="#C0C4CC"
        keyboardType="number-pad"
        maxLength={6}
        value={formData.pincode}
        onChangeText={(v) => setField('pincode', v)}
      />

      <View style={styles.halfRow}>
        <View style={{ flex: 1 }}>
          <Text style={styles.fieldLabel}>City</Text>
          <TextInput
            style={styles.textInput}
            placeholder="City"
            placeholderTextColor="#C0C4CC"
            value={formData.city}
            onChangeText={(v) => setField('city', v)}
          />
        </View>
        <View style={{ flex: 1 }}>
          <Text style={styles.fieldLabel}>State</Text>
          <TextInput
            style={styles.textInput}
            placeholder="State"
            placeholderTextColor="#C0C4CC"
            value={formData.state}
            onChangeText={(v) => setField('state', v)}
          />
        </View>
      </View>
    </View>
  );
}

/* ------------------------ Step 2: Work Information ------------------------ */
function Step2() {
  const { formData, setField } = useRegistrationStore();
  const [aptOpen, setAptOpen] = useState(false);
  const [clusters, setClusters] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchClusters = async () => {
      setLoading(true);
      try {
        const response = await getClusters();
        if (response.status) {
          setClusters(response.data);
        }
      } catch (error) {
        console.error('Error fetching clusters:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchClusters();
  }, []);

  return (
    <View style={styles.card}>
      <Text style={styles.cardTitle}>Work Information</Text>

      <View style={styles.radioGroupWork}>
        <TouchableOpacity
          style={styles.radioRowWork}
          onPress={() => setField('workType', 'full-time')}
        >
          <View style={[styles.radioCircle, formData.workType === 'full-time' && styles.radioCircleSelected]}>
            {formData.workType === 'full-time' && <View style={styles.radioDot} />}
          </View>
          <Text style={styles.radioLabel}>Full Time Work</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.radioRowWork}
          onPress={() => setField('workType', 'part-time')}
        >
          <View style={[styles.radioCircle, formData.workType === 'part-time' && styles.radioCircleSelected]}>
            {formData.workType === 'part-time' && <View style={styles.radioDot} />}
          </View>
          <Text style={styles.radioLabel}>Part Time Work</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.fieldLabel}>Work Area ( Pin code to Work)</Text>
      <TextInput
        style={styles.textInput}
        placeholder="Enter pin code were you want to work"
        placeholderTextColor="#C0C4CC"
        keyboardType="number-pad"
        maxLength={6}
        value={formData.servicePincode}
        onChangeText={(v) => setField('servicePincode', v)}
      />

      <Text style={styles.fieldLabel}>Which Apartments to Serve</Text>
      <TouchableOpacity
        style={styles.dropdown}
        onPress={() => setAptOpen(!aptOpen)}
      >
        <Text style={[styles.dropdownText, formData.apartmentsToServe.length === 0 && { color: '#C0C4CC' }]}>
          {formData.apartmentsToServe.join(', ') || 'Select nearby apartment'}
        </Text>
        <Ionicons name={aptOpen ? 'chevron-up' : 'chevron-down'} size={18} color="#999" />
      </TouchableOpacity>
      {aptOpen && (
        <View style={styles.dropdownMenu}>
          {loading ? (
            <ActivityIndicator size="small" color="#0767B6" style={{ padding: 20 }} />
          ) : (
            clusters.map((apt) => (
              <TouchableOpacity
                key={apt._id}
                style={styles.dropdownItem}
                onPress={() => {
                  const current = formData.apartmentsToServe;
                  const opt = apt.name;
                  const next = current.includes(opt) ? current.filter(x => x !== opt) : [...current, opt];
                  setField('apartmentsToServe', next);
                }}
              >
                <Text style={styles.dropdownItemText}>{apt.name}</Text>
                {formData.apartmentsToServe.includes(apt.name) && <Ionicons name="checkmark" size={14} color="#0767B6" />}
              </TouchableOpacity>
            ))
          )}
          <TouchableOpacity style={styles.closeDropdown} onPress={() => setAptOpen(false)}>
            <Text style={styles.closeDropdownText}>Done</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
}

/* ------------------------ Step 3: Document Upload ------------------------ */
function Step3() {
  const { formData, setField } = useRegistrationStore();
  const [idOpen, setIdOpen] = useState(false);

  const pickImage = async (field: 'photo' | 'idProofUrl', useCamera: boolean) => {
    let result;
    if (useCamera) {
      const { status } = await ImagePicker.requestCameraPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert('Permission Denied', 'Camera permission is required to take pictures.');
        return;
      }
      result = await ImagePicker.launchCameraAsync({ quality: 0.5, allowsEditing: true });
    } else {
      const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert('Permission Denied', 'Gallery permission is required to choose files.');
        return;
      }
      result = await ImagePicker.launchImageLibraryAsync({ quality: 0.5, allowsEditing: true });
    }

    if (!result.canceled && result.assets && result.assets.length > 0) {
      setField(field, result.assets[0].uri);
    }
  };

  return (
    <View style={styles.card}>
      <Text style={styles.cardTitle}>Document Upload</Text>

      {/* Photo */}
      <Text style={styles.fieldLabel}>Photo</Text>
      <View style={styles.uploadRow}>
        <View style={styles.previewBox}>
          {formData.photo
            ? <Image source={{ uri: formData.photo }} style={styles.previewImage} />
            : <Ionicons name="image-outline" size={32} color="#BCC0CC" />}
        </View>
        <View style={styles.uploadButtons}>
          <Text style={styles.uploadHint}>Please upload your image.</Text>
          <View style={styles.uploadBtnRow}>
            <TouchableOpacity style={styles.uploadBtn} onPress={() => pickImage('photo', false)}>
              <Ionicons name="add" size={14} color="#0767B6" />
              <Text style={styles.uploadBtnText}>Choose File</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.uploadBtn} onPress={() => pickImage('photo', true)}>
              <Ionicons name="camera-outline" size={14} color="#0767B6" />
              <Text style={styles.uploadBtnText}>Take Picture</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>

      {/* Id Proof */}
      <Text style={styles.fieldLabel}>Id Proof</Text>
      <TouchableOpacity
        style={styles.dropdown}
        onPress={() => setIdOpen(!idOpen)}
        activeOpacity={0.8}
      >
        <Text style={[styles.dropdownText, !formData.idProofType && { color: '#C0C4CC' }]}>
          {formData.idProofType || 'Select ID document'}
        </Text>
        <Ionicons name={idOpen ? 'chevron-up' : 'chevron-down'} size={18} color="#999" />
      </TouchableOpacity>

      {idOpen && (
        <View style={styles.dropdownMenu}>
          {ID_OPTIONS.map((opt) => (
            <TouchableOpacity
              key={opt}
              style={styles.dropdownItem}
              onPress={() => { setField('idProofType', opt); setIdOpen(false); }}
            >
              <Text style={styles.dropdownItemText}>{opt}</Text>
            </TouchableOpacity>
          ))}
        </View>
      )}

      {/* Proof Image Upload */}
      <Text style={styles.fieldLabel}>Image</Text>
      <View style={styles.uploadRow}>
        <View style={styles.previewBox}>
          {formData.idProofUrl
            ? <Image source={{ uri: formData.idProofUrl }} style={styles.previewImage} />
            : <Ionicons name="image-outline" size={32} color="#BCC0CC" />}
        </View>
        <View style={styles.uploadButtons}>
          <Text style={styles.uploadHint}>Please upload square image, size less than 100KB</Text>
          <View style={styles.uploadBtnRow}>
            <TouchableOpacity style={styles.uploadBtn} onPress={() => pickImage('idProofUrl', false)}>
              <Ionicons name="add" size={14} color="#0767B6" />
              <Text style={styles.uploadBtnText}>Choose File</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.uploadBtn} onPress={() => pickImage('idProofUrl', true)}>
              <Ionicons name="camera-outline" size={14} color="#0767B6" />
              <Text style={styles.uploadBtnText}>Take Picture</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
      {formData.idProofType !== '' && <Text style={styles.docLabel}>{formData.idProofType}</Text>}
    </View>
  );
}

/* ------------------------ Step 4: How did you know ------------------------ */
function Step4() {
  const { formData, setField } = useRegistrationStore();

  return (
    <View style={styles.card}>
      <Text style={styles.cardTitle}>How You Know about GoMotorCar</Text>
      <Text style={styles.cardSubtitle}>Please select how you came to know about</Text>

      <View style={styles.radioGroup}>
        {SOURCE_OPTIONS.map((opt, idx) => (
          <View key={opt}>
            <TouchableOpacity
              style={styles.radioRow}
              onPress={() => setField('referenceSource', opt)}
              activeOpacity={0.7}
            >
              <View style={[styles.radioCircle, formData.referenceSource === opt && styles.radioCircleSelected]}>
                {formData.referenceSource === opt && <View style={styles.radioDot} />}
              </View>
              <Text style={styles.radioLabel}>{opt}</Text>
            </TouchableOpacity>
            {idx < SOURCE_OPTIONS.length - 1 && <View style={styles.separator} />}
          </View>
        ))}
      </View>
    </View>
  );
}

/* ======================== MAIN COMPONENT ======================== */
export default function RegistrationFormScreen() {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const { formData, resetForm } = useRegistrationStore();

  const isLastStep = step === 4;

  const validate = () => {
    console.log('Validating Step:', step);
    if (step === 1) {
      if (!formData.userName || !formData.landmark || !formData.pincode) {
        console.log('Step 1 Validation Failed:', { userName: !!formData.userName, landmark: !!formData.landmark, pincode: !!formData.pincode });
        Alert.alert('Incomplete', 'Please fill in Name, Landmark and Pin Code');
        return false;
      }
    }
    if (step === 3) {
      if (!formData.photo || !formData.idProofUrl || !formData.idProofType) {
        console.log('Step 3 Validation Failed:', { photo: !!formData.photo, idProofUrl: !!formData.idProofUrl, idProofType: !!formData.idProofType });
        Alert.alert('Missing Documents', 'Please upload your photo and ID proof');
        return false;
      }
    }
    if (step === 4) {
        if (!formData.referenceSource) {
          console.log('Step 4 Validation Failed: No reference source');
          Alert.alert('Selection Required', 'Please select how you know about us');
          return false;
        }
    }
    console.log('Validation Passed');
    return true;
  };

  const handlePrimary = async () => {
    console.log('handlePrimary called, Current Step:', step);
    if (!validate()) return;

    if (step < 4) {
      console.log('Moving to Next Step');
      setStep((s) => s + 1);
    } else {
      console.log('On Last Step, starting submission...');
      const token = useAuthStore.getState().token;
      if (!token) {
        console.log('Submission Failed: No token found');
        Alert.alert('Session Expired', 'Please verify your phone number again.', [
          { text: 'OK', onPress: () => router.replace('/login') }
        ]);
        return;
      }
      
      setLoading(true);
      try {
        const names = formData.userName.trim().split(/\s+/);
        const firstName = names[0];
        const lastName = names.slice(1).join(' ') || '.';

        const payload = {
          firstName,
          lastName,
          addressLine1: formData.addressLine1,
          addressLine2: formData.addressLine2,
          landmark: formData.landmark,
          pincode: formData.pincode,
          city: formData.city,
          state: formData.state,
          workType: formData.workType,
          servicePincode: formData.servicePincode || formData.pincode,
          apartmentsToServe: formData.apartmentsToServe,
          photo: formData.photo || '',
          idProofType: formData.idProofType,
          idProofNumber: 'AWAITED',
          idProofUrl: formData.idProofUrl || '',
          referenceSource: formData.referenceSource,
        };

        console.log('Submitting Payload:', JSON.stringify(payload, null, 2));
        const response = await submitFullRegistration(payload);
        console.log('API Response:', response);
        if (response.status) {
          resetForm();
          router.replace('/registration-success');
        } else {
          Alert.alert('Submission Failed', response.message || 'Error occurred');
        }
      } catch (error: any) {
        console.error('Submission error:', error);
        Alert.alert('Error', error?.response?.data?.message || 'Failed to submit registration');
      } finally {
        setLoading(false);
      }
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="dark" />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => step > 1 ? setStep(s => s - 1) : router.back()}>
          <Ionicons name="arrow-back" size={18} color="#555" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Registration</Text>
        <View style={{ width: 40 }} />
      </View>

      {/* Step Indicators */}
      <View style={styles.stepRow}>
        {STEPS.map((label, idx) => {
          const stepNum = idx + 1;
          const isActive = stepNum <= step;
          return (
            <View
              key={label}
              style={[styles.stepChip, isActive ? styles.stepChipActive : styles.stepChipInactive]}
            >
              <Text style={[styles.stepChipText, isActive ? styles.stepChipTextActive : styles.stepChipTextInactive]}>
                {label}
              </Text>
            </View>
          );
        })}
      </View>

      {/* Content */}
      <ScrollView style={{ flex: 1 }} contentContainerStyle={styles.scrollContent} keyboardShouldPersistTaps="handled">
        {step === 1 && <Step1 />}
        {step === 2 && <Step2 />}
        {step === 3 && <Step3 />}
        {step === 4 && <Step4 />}
      </ScrollView>

      {/* Bottom Button */}
      <View style={styles.bottomSection}>
        <TouchableOpacity 
          style={[styles.proceedButton, loading && { opacity: 0.7 }]} 
          activeOpacity={0.85} 
          onPress={handlePrimary}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color="#FFF" />
          ) : (
            <Text style={styles.proceedText}>{isLastStep ? 'Submit' : 'Proceed'}</Text>
          )}
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F6F8',
    paddingTop: Platform.OS === 'android' ? STATUS_BAR_HEIGHT : 0,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 12,
    backgroundColor: '#FFFFFF',
  },
  backButton: {
    width: 40, height: 40, borderRadius: 20,
    borderWidth: 1, borderColor: '#E0E0E0',
    backgroundColor: '#FFFFFF',
    justifyContent: 'center', alignItems: 'center',
  },
  headerTitle: { fontSize: 18, fontWeight: '700', color: '#1A1A1A' },
  stepRow: {
    flexDirection: 'row', gap: 8,
    paddingHorizontal: 16, paddingVertical: 12,
    backgroundColor: '#FFFFFF',
  },
  stepChip: {
    flex: 1, paddingVertical: 10, borderRadius: 10,
    alignItems: 'center', justifyContent: 'center',
  },
  stepChipActive: { backgroundColor: '#0767B6' },
  stepChipInactive: { backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#CCCCCC' },
  stepChipText: { fontSize: 13, fontWeight: '600' },
  stepChipTextActive: { color: '#FFFFFF' },
  stepChipTextInactive: { color: '#999999' },
  scrollContent: { padding: 16, paddingBottom: 24 },
  card: {
    backgroundColor: '#FFFFFF', borderRadius: 16,
    padding: 18, borderWidth: 1, borderColor: '#E8E8E8',
  },
  cardTitle: { fontSize: 17, fontWeight: '700', color: '#0D0D0D', marginBottom: 4 },
  cardSubtitle: { fontSize: 13, color: '#888', marginBottom: 20 },
  fieldLabel: { fontSize: 14, fontWeight: '500', color: '#333', marginBottom: 8, marginTop: 16 },
  textInput: {
    borderWidth: 1, borderColor: '#E0E0E0', borderRadius: 10,
    paddingHorizontal: 14, paddingVertical: 12,
    fontSize: 15, color: '#1A1A1A', backgroundColor: '#FAFAFA',
  },
  nameRow: { flexDirection: 'row', gap: 8 },
  titleContainer: { width: 70 },
  titleDropdown: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    borderWidth: 1, borderColor: '#E0E0E0', borderRadius: 10,
    paddingHorizontal: 10, paddingVertical: 12, backgroundColor: '#FAFAFA',
  },
  titleMenu: {
    position: 'absolute', top: 50, left: 0, right: 0,
    borderWidth: 1, borderColor: '#E0E0E0', borderRadius: 10,
    backgroundColor: '#FFFFFF', zIndex: 10, elevation: 5, shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4,
  },
  halfRow: { flexDirection: 'row', gap: 12 },
  radioGroupWork: { flexDirection: 'row', gap: 20, marginTop: 12 },
  radioRowWork: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  /* Upload */
  uploadRow: { flexDirection: 'row', gap: 12, alignItems: 'flex-start' },
  previewBox: {
    width: 72, height: 72, borderRadius: 10,
    backgroundColor: '#F0F2F5', justifyContent: 'center', alignItems: 'center',
    overflow: 'hidden',
  },
  previewImage: { width: 72, height: 72 },
  uploadButtons: { flex: 1 },
  uploadHint: { fontSize: 12, color: '#777', marginBottom: 8 },
  uploadBtnRow: { flexDirection: 'row', gap: 8 },
  uploadBtn: {
    flexDirection: 'row', alignItems: 'center', gap: 4,
    borderWidth: 1, borderColor: '#0767B6', borderRadius: 8,
    paddingHorizontal: 10, paddingVertical: 7,
  },
  uploadBtnText: { fontSize: 12, color: '#0767B6', fontWeight: '500' },
  docLabel: { fontSize: 12, color: '#555', marginTop: 6 },
  /* Dropdown */
  dropdown: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    borderWidth: 1, borderColor: '#E0E0E0', borderRadius: 10,
    paddingHorizontal: 14, paddingVertical: 13, backgroundColor: '#FAFAFA',
  },
  dropdownText: { fontSize: 15, color: '#1A1A1A' },
  dropdownMenu: {
    borderWidth: 1, borderColor: '#E0E0E0', borderRadius: 10,
    marginTop: 4, backgroundColor: '#FFFFFF', overflow: 'hidden',
  },
  dropdownItem: { paddingVertical: 12, paddingHorizontal: 14, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  dropdownItemText: { fontSize: 14, color: '#1A1A1A' },
  closeDropdown: { padding: 12, borderTopWidth: 1, borderTopColor: '#F0F0F0', alignItems: 'center' },
  closeDropdownText: { color: '#0767B6', fontWeight: '600' },
  /* Radio */
  radioGroup: { marginTop: 8 },
  radioRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 14, gap: 12 },
  radioCircle: {
    width: 20, height: 20, borderRadius: 10,
    borderWidth: 1.5, borderColor: '#CCCCCC',
    justifyContent: 'center', alignItems: 'center',
  },
  radioCircleSelected: { borderColor: '#0767B6' },
  radioDot: { width: 10, height: 10, borderRadius: 5, backgroundColor: '#0767B6' },
  radioLabel: { fontSize: 14, color: '#1A1A1A' },
  separator: { height: 1, backgroundColor: '#F0F0F0' },
  /* Bottom */
  bottomSection: { padding: 16, backgroundColor: '#FFFFFF', borderTopWidth: 1, borderTopColor: '#F0F0F0' },
  proceedButton: {
    backgroundColor: '#0767B6', borderRadius: 12,
    paddingVertical: 17, alignItems: 'center',
    shadowColor: '#0767B6', shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25, shadowRadius: 8,
    elevation: 4,
  },
  proceedText: { color: '#FFFFFF', fontSize: 16, fontWeight: '700' },
});

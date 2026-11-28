import { StorageService } from '@/services/storage.service';
import { generateId } from './id.utils';
import { toISODate } from './date.utils';

export async function seedDemoData() {
  const condDiabetes = {
    id: generateId('cnd'),
    name: 'Type 2 Diabetes',
    color: '#0F766E',
    createdAt: new Date().toISOString(),
  };
  const condHypertension = {
    id: generateId('cnd'),
    name: 'Hypertension',
    color: '#2563EB',
    createdAt: new Date().toISOString(),
  };

  const algPenicillin = {
    id: generateId('alg'),
    name: 'Penicillin',
    category: 'drug',
    severity: 'severe',
    notes: 'Anaphylactic reaction & severe hives',
  };
  const algPeanuts = {
    id: generateId('alg'),
    name: 'Peanuts',
    category: 'food',
    severity: 'moderate',
    notes: 'Mild throat tightness',
  };

  const profile = {
    id: generateId('prof'),
    name: 'Alex Morgan',
    dob: '1990-05-15',
    gender: 'Non-binary',
    bloodGroup: 'O+',
    heightCm: 175,
    weightKg: 68,
    allergyIds: [algPenicillin.id, algPeanuts.id],
    conditionIds: [condDiabetes.id, condHypertension.id],
    surgeries: ['Appendectomy (2018)', 'Knee Arthroscopy (2022)'],
    vaccinations: ['COVID-19 Bivalent (2024)', 'Tetanus Booster (2023)', 'Hepatitis B (Complete)'],
    familyHistory: 'Maternal history of Type 2 Diabetes; Paternal hypertension.',
  };

  const rec1 = {
    id: generateId('rec'),
    title: 'Quarterly HbA1c & Fasting Glucose',
    type: 'lab-report',
    date: toISODate(new Date(Date.now() - 2 * 24 * 60 * 60 * 1000)),
    doctor: 'Dr. Sarah Jenkins',
    hospital: 'Apex Endocrine Care',
    conditionId: condDiabetes.id,
    notes: 'HbA1c level is 6.4%, stable glucose control. Continue current Metformin dose.',
    images: [],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  const rec2 = {
    id: generateId('rec'),
    title: 'Cardiology Blood Pressure Review',
    type: 'prescription',
    date: toISODate(new Date(Date.now() - 14 * 24 * 60 * 60 * 1000)),
    doctor: 'Dr. David Chen, MD',
    hospital: 'City Heart Institute',
    conditionId: condHypertension.id,
    notes: 'Blood pressure 128/82. Prescription renewed for Lisinopril 10mg once daily.',
    images: [],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  const rec3 = {
    id: generateId('rec'),
    title: 'Routine Chest X-Ray (Clear)',
    type: 'scan',
    date: toISODate(new Date(Date.now() - 45 * 24 * 60 * 60 * 1000)),
    doctor: 'Dr. Elena Rostova',
    hospital: 'Metro Imaging Diagnostic',
    conditionId: null,
    notes: 'Lungs are clear bilaterally. Normal cardiac silhouette. No acute cardiopulmonary disease.',
    images: [],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  const med1 = {
    id: generateId('med'),
    name: 'Metformin',
    dose: '500 mg',
    frequency: 'Twice daily',
    times: ['08:00', '20:00'],
    startDate: '2025-01-10',
    endDate: null,
    notificationIds: [],
    active: true,
  };

  const med2 = {
    id: generateId('med'),
    name: 'Lisinopril',
    dose: '10 mg',
    frequency: 'Once daily',
    times: ['08:00'],
    startDate: '2025-03-01',
    endDate: null,
    notificationIds: [],
    active: true,
  };

  const contact = {
    id: generateId('cnt'),
    name: 'Taylor Morgan',
    phone: '+1 555-0199',
    relationship: 'Spouse',
    isPrimary: true,
  };

  const reminder = {
    id: generateId('rem'),
    title: 'Annual Diabetic Retinal Screening',
    date: toISODate(new Date(Date.now() + 21 * 24 * 60 * 60 * 1000)),
    type: 'follow-up',
    active: true,
  };

  await StorageService.saveProfile(profile);
  await StorageService.saveAllergies([algPenicillin, algPeanuts]);
  await StorageService.saveConditions([condDiabetes, condHypertension]);
  await StorageService.saveRecords([rec1, rec2, rec3]);
  await StorageService.saveMedicines([med1, med2]);
  await StorageService.saveContacts([contact]);
  await StorageService.saveReminders([reminder]);

  const metadata = await StorageService.getMetadata();
  await StorageService.saveMetadata({
    ...metadata,
    onboardingCompleted: true,
    lastConditionId: condDiabetes.id,
    recentDoctors: ['Dr. Sarah Jenkins', 'Dr. David Chen, MD', 'Dr. Elena Rostova'],
    recentHospitals: ['Apex Endocrine Care', 'City Heart Institute', 'Metro Imaging Diagnostic'],
  });

  return true;
}

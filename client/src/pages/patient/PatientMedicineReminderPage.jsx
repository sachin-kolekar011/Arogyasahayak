import React from 'react';
import MedicineReminder from '../../components/patient/MedicineReminder';
import DashboardLayout from '../../layouts/DashboardLayout';

const PatientMedicineReminderPage = () => {
  return (
    <DashboardLayout>
      <div className="p-6 bg-gray-50 min-h-full">
        <MedicineReminder />
      </div>
    </DashboardLayout>
  );
};

export default PatientMedicineReminderPage;
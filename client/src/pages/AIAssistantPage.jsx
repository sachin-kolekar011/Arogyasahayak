import React from 'react';
import AIAssistant from '../components/AIAssistant';
import DashboardLayout from '../layouts/DashboardLayout'; // Assuming it's for authenticated users

const AIAssistantPage = () => {
  return (
    <DashboardLayout>
      <AIAssistant />
    </DashboardLayout>
  );
};

export default AIAssistantPage;
import React, { useState, useEffect } from 'react';
import Loader from '../common/Loader';

const FamilyConnect = ({ patientId }) => {
  const [familyMembers, setFamilyMembers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [newFamilyMemberEmail, setNewFamilyMemberEmail] = useState('');

  useEffect(() => {
    // Simulate fetching connected family members for the patient
    const fetchFamilyConnections = async () => {
      try {
        setLoading(true);
        const response = await new Promise(resolve => setTimeout(() => {
          resolve({
            data: [
              { id: 1, name: 'Sarah Johnson (Sister)', email: 'sarah@example.com', accessLevel: 'full' },
              { id: 2, name: 'David Johnson (Father)', email: 'david@example.com', accessLevel: 'limited' },
            ]
          });
        }, 800));
        setFamilyMembers(response.data);
      } catch (err) {
        setError("Failed to fetch family connections.");
        console.error("Error fetching family connections:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchFamilyConnections();
  }, [patientId]);

  const handleAddMember = async () => {
    if (!newFamilyMemberEmail) {
      alert('Please enter an email address.');
      return;
    }
    // Simulate API call to add a family member
    try {
      setLoading(true);
      // In a real app, you'd send patientId and newFamilyMemberEmail to backend
      await new Promise(resolve => setTimeout(resolve, 500));
      const newMember = {
        id: familyMembers.length > 0 ? Math.max(...familyMembers.map(m => m.id)) + 1 : 1,
        name: newFamilyMemberEmail, // Placeholder name, backend would resolve
        email: newFamilyMemberEmail,
        accessLevel: 'pending', // Initial state, awaiting confirmation/approval
      };
      setFamilyMembers(prev => [...prev, newMember]);
      setNewFamilyMemberEmail('');
      alert('Invitation sent to family member. They will need to accept.');
    } catch (err) {
      setError("Failed to add family member.");
      console.error("Error adding family member:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleRemoveMember = async (memberId) => {
    if (window.confirm("Are you sure you want to remove this family member's access?")) {
      try {
        setLoading(true);
        // Simulate API call to remove a family member
        await new Promise(resolve => setTimeout(resolve, 500));
        setFamilyMembers(prev => prev.filter(m => m.id !== memberId));
        alert('Family member removed successfully.');
      } catch (err) {
        setError("Failed to remove family member.");
        console.error("Error removing family member:", err);
      } finally {
        setLoading(false);
      }
    }
  };

  const handleUpdateAccess = async (memberId, newLevel) => {
    try {
      setLoading(true);
      // Simulate API call to update access level
      await new Promise(resolve => setTimeout(resolve, 500));
      setFamilyMembers(prev =>
        prev.map(m =>
          m.id === memberId ? { ...m, accessLevel: newLevel } : m
        )
      );
      alert('Access level updated.');
    } catch (err) {
      setError("Failed to update access level.");
      console.error("Error updating access:", err);
    } finally {
      setLoading(false);
    }
  };


  if (loading) {
    return <Loader message="Loading family connections..." />;
  }

  if (error) {
    return <div className="text-red-500 p-4">{error}</div>;
  }

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h2 className="text-2xl font-semibold text-dark mb-4">Family Connect</h2>
      <p className="text-gray-600 mb-6">
        Manage who has access to your medical information and notifications.
      </p>

      {/* Add New Family Member */}
      <div className="mb-6 border-b pb-4 border-gray-200">
        <h3 className="text-xl font-medium text-primary mb-3">Add New Family Member</h3>
        <div className="flex flex-col md:flex-row gap-3">
          <input
            type="email"
            value={newFamilyMemberEmail}
            onChange={(e) => setNewFamilyMemberEmail(e.target.value)}
            className="input-field flex-grow"
            placeholder="Enter family member's email"
            required
          />
          <button onClick={handleAddMember} className="btn-primary flex-shrink-0">
            Send Invitation
          </button>
        </div>
        <p className="text-sm text-gray-500 mt-2">
          An invitation will be sent to their email. They must register as a 'Family Member' and accept the connection.
        </p>
      </div>

      {/* Connected Family Members List */}
      <h3 className="text-xl font-medium text-primary mb-3">Connected Family Members</h3>
      {familyMembers.length === 0 ? (
        <p className="text-gray-500">No family members connected yet.</p>
      ) : (
        <ul className="space-y-4">
          {familyMembers.map((member) => (
            <li key={member.id} className="flex flex-col sm:flex-row items-start sm:items-center justify-between bg-gray-50 p-4 rounded-lg shadow-sm">
              <div className="flex-grow">
                <p className="text-lg font-semibold text-dark">{member.name}</p>
                <p className="text-gray-600 text-sm">{member.email}</p>
                <span className={`text-xs px-2 py-1 rounded-full mt-1 inline-block
                  ${member.accessLevel === 'full' ? 'bg-green-100 text-green-800' :
                    member.accessLevel === 'limited' ? 'bg-yellow-100 text-yellow-800' :
                    'bg-blue-100 text-blue-800'}`}>
                  Access: {member.accessLevel.charAt(0).toUpperCase() + member.accessLevel.slice(1)}
                </span>
              </div>
              <div className="mt-3 sm:mt-0 flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-2">
                <select
                  value={member.accessLevel}
                  onChange={(e) => handleUpdateAccess(member.id, e.target.value)}
                  className="input-field py-1 px-2 text-sm"
                >
                  <option value="full">Full Access</option>
                  <option value="limited">Limited Access</option>
                  <option value="none">No Access</option>
                </select>
                <button
                  onClick={() => handleRemoveMember(member.id)}
                  className="bg-red-500 hover:bg-red-600 text-white py-1 px-3 rounded text-sm font-medium"
                >
                  Remove
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default FamilyConnect;
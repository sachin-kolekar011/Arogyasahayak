import React, { useState, useEffect } from 'react';
import Loader from '../common/Loader';
import { format } from 'date-fns'; // npm install date-fns

const MedicineReminder = () => {
  const [reminders, setReminders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [newReminder, setNewReminder] = useState({ medication: '', time: '', dosage: '' });

  useEffect(() => {
    // Simulate fetching reminders
    const fetchReminders = async () => {
      try {
        setLoading(true);
        const response = await new Promise(resolve => setTimeout(() => {
          resolve({
            data: [
              { id: 1, medication: 'Amoxicillin', time: '08:00', dosage: '250mg', taken: false, lastTaken: null },
              { id: 2, medication: 'Ibuprofen', time: '14:00', dosage: '400mg', taken: true, lastTaken: '2025-07-29T14:05:00Z' },
              { id: 3, medication: 'Vitamin D', time: '20:00', dosage: '1000IU', taken: false, lastTaken: null },
            ]
          });
        }, 800));
        setReminders(response.data);
      } catch (err) {
        setError("Failed to fetch reminders.");
        console.error("Error fetching reminders:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchReminders();
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewReminder(prev => ({ ...prev, [name]: value }));
  };

  const addReminder = () => {
    if (newReminder.medication && newReminder.time && newReminder.dosage) {
      const newId = reminders.length > 0 ? Math.max(...reminders.map(r => r.id)) + 1 : 1;
      setReminders(prev => [
        ...prev,
        { ...newReminder, id: newId, taken: false, lastTaken: null }
      ]);
      setNewReminder({ medication: '', time: '', dosage: '' });
    } else {
      alert('Please fill all fields for the new reminder.');
    }
  };

  const toggleTaken = (id) => {
    setReminders(prev =>
      prev.map(r =>
        r.id === id
          ? { ...r, taken: !r.taken, lastTaken: !r.taken ? new Date().toISOString() : null }
          : r
      )
    );
  };

  const deleteReminder = (id) => {
    setReminders(prev => prev.filter(r => r.id !== id));
  };

  if (loading) {
    return <Loader message="Loading reminders..." />;
  }

  if (error) {
    return <div className="text-red-500 p-4">{error}</div>;
  }

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h2 className="text-2xl font-semibold text-dark mb-4">Medicine Reminders</h2>

      {/* Add New Reminder Form */}
      <div className="mb-6 border-b pb-4 border-gray-200">
        <h3 className="text-xl font-medium text-primary mb-3">Add New Reminder</h3>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
          <input
            type="text"
            name="medication"
            value={newReminder.medication}
            onChange={handleInputChange}
            className="input-field"
            placeholder="Medication Name"
            required
          />
          <input
            type="time"
            name="time"
            value={newReminder.time}
            onChange={handleInputChange}
            className="input-field"
            required
          />
          <input
            type="text"
            name="dosage"
            value={newReminder.dosage}
            onChange={handleInputChange}
            className="input-field"
            placeholder="Dosage (e.g., 1 pill)"
            required
          />
          <button onClick={addReminder} className="btn-primary w-full">
            Add Reminder
          </button>
        </div>
      </div>

      {/* Reminder List */}
      {reminders.length === 0 ? (
        <p className="text-gray-500">No medicine reminders set.</p>
      ) : (
        <ul className="space-y-4">
          {reminders.map((reminder) => (
            <li key={reminder.id} className="flex flex-col md:flex-row items-start md:items-center bg-gray-50 p-4 rounded-lg shadow-sm">
              <div className="flex-grow">
                <p className="text-lg font-semibold text-dark">
                  {reminder.medication} - <span className="text-primary">{reminder.dosage}</span>
                </p>
                <p className="text-gray-600 text-sm">
                  Time: {reminder.time}
                  {reminder.lastTaken && (
                    <span className="ml-3 text-xs text-gray-500">
                      (Last taken: {format(new Date(reminder.lastTaken), 'MMM dd, hh:mm a')})
                    </span>
                  )}
                </p>
              </div>
              <div className="mt-3 md:mt-0 flex space-x-2">
                <button
                  onClick={() => toggleTaken(reminder.id)}
                  className={`py-1 px-3 rounded text-sm font-medium ${
                    reminder.taken ? 'bg-green-500 hover:bg-green-600' : 'bg-yellow-500 hover:bg-yellow-600'
                  } text-white`}
                >
                  {reminder.taken ? 'Mark Not Taken' : 'Mark Taken'}
                </button>
                <button
                  onClick={() => deleteReminder(reminder.id)}
                  className="bg-red-500 hover:bg-red-600 text-white py-1 px-3 rounded text-sm font-medium"
                >
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default MedicineReminder;
import React, { useState } from 'react';
import Loader from './common/Loader'; // Assuming Loader is in common

const AIAssistant = () => {
  const [messages, setMessages] = useState([]); // [{ type: 'user' | 'ai', text: '...' }]
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMessage = { type: 'user', text: input };
    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setError(null);
    setLoading(true);

    try {
      // Simulate API call to AI service
      console.log("Sending query to AI:", input);
      const aiResponse = await new Promise(resolve => setTimeout(() => {
        const lowerInput = input.toLowerCase();
        let responseText = "I'm not sure how to respond to that. Can you rephrase or ask about medical records, treatments, or common health queries?";
        if (lowerInput.includes('medication') || lowerInput.includes('medicine')) {
          responseText = "Please tell me the name of the medication, and I can look up its general uses and side effects. For specific advice, consult your doctor.";
        } else if (lowerInput.includes('diagnosis') || lowerInput.includes('disease')) {
          responseText = "I can provide general information about diseases. For a personal diagnosis, please see a healthcare professional.";
        } else if (lowerInput.includes('medical record') || lowerInput.includes('history')) {
          responseText = "I can help you understand your medical records. Please provide relevant details or ask about specific terms.";
        } else if (lowerInput.includes('hello') || lowerInput.includes('hi')) {
          responseText = "Hello! How can I assist you with your health queries today?";
        }
        resolve({ data: { response: responseText } });
      }, 1500));

      setMessages((prev) => [...prev, { type: 'ai', text: aiResponse.data.response }]);
    } catch (err) {
      setError("Failed to get response from AI. Please try again.");
      console.error("AI service error:", err);
      setMessages((prev) => [...prev, { type: 'ai', text: "Sorry, I'm having trouble connecting right now." }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-md max-w-2xl mx-auto my-8 flex flex-col h-[70vh]">
      <h2 className="text-2xl font-semibold text-dark mb-4">Medical AI Assistant</h2>
      <p className="text-gray-600 mb-4">
        Ask questions about your medical records, health conditions, or general health advice.
        (Note: Always consult a doctor for personalized medical advice.)
      </p>

      {/* Chat History */}
      <div className="flex-1 overflow-y-auto border border-gray-200 rounded-md p-4 mb-4 bg-gray-50 flex flex-col space-y-3">
        {messages.length === 0 ? (
          <p className="text-center text-gray-500 italic mt-auto">Start a conversation...</p>
        ) : (
          messages.map((msg, index) => (
            <div
              key={index}
              className={`flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[75%] p-3 rounded-lg ${
                  msg.type === 'user'
                    ? 'bg-blue-500 text-white'
                    : 'bg-gray-200 text-gray-800'
                }`}
              >
                {msg.text}
              </div>
            </div>
          ))
        )}
        {loading && (
          <div className="flex justify-start">
            <Loader size="sm" message="AI is thinking..." />
          </div>
        )}
      </div>

      {/* Input Form */}
      <form onSubmit={handleSendMessage} className="flex space-x-3">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          className="input-field flex-1"
          placeholder="Ask me anything about health..."
          disabled={loading}
        />
        <button
          type="submit"
          className="btn-primary flex-shrink-0"
          disabled={loading}
        >
          Send
        </button>
      </form>
      {error && <p className="text-red-500 text-sm mt-2">{error}</p>}
    </div>
  );
};

export default AIAssistant;
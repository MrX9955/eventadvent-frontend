import React, { useState } from 'react';
import { feedbackAPI } from '../../services/api';

export default function FeedbackForm({ event, onSuccess }) {
  const [formData, setFormData] = useState({
    overall: 5,
    content: 5,
    organization: 5,
    venue: 5,
    speakers: 5,
    comments: '',
    suggestions: '',
    wouldRecommend: true,
    isAnonymous: false,
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError('');

    try {
      await feedbackAPI.submit({
        eventId: event._id,
        rating: {
          overall: formData.overall,
          content: formData.content,
          organization: formData.organization,
          venue: formData.venue,
          speakers: formData.speakers,
        },
        comments: formData.comments,
        suggestions: formData.suggestions,
        wouldRecommend: formData.wouldRecommend,
        isAnonymous: formData.isAnonymous,
      });
      
      if (onSuccess) onSuccess();
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  const StarRating = ({ value, onChange, label }) => (
    <div className="mb-4">
      <label className="block text-sm font-medium text-gray-700 mb-2">{label}</label>
      <div className="flex gap-2">
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            key={star}
            type="button"
            onClick={() => onChange(star)}
            className={`text-3xl ${star <= value ? 'text-yellow-400' : 'text-gray-300'} hover:text-yellow-500 transition`}
          >
            ★
          </button>
        ))}
        <span className="ml-2 text-gray-600">({value}/5)</span>
      </div>
    </div>
  );

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-lg p-6 max-w-2xl mx-auto">
      <h2 className="text-2xl font-bold mb-6">Event Feedback</h2>
      <p className="text-gray-600 mb-6">Please share your experience at "{event.title}"</p>

      {error && (
        <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg text-red-700">
          {error}
        </div>
      )}

      <StarRating
        label="Overall Experience"
        value={formData.overall}
        onChange={(val) => setFormData({ ...formData, overall: val })}
      />

      <StarRating
        label="Content Quality"
        value={formData.content}
        onChange={(val) => setFormData({ ...formData, content: val })}
      />

      <StarRating
        label="Organization"
        value={formData.organization}
        onChange={(val) => setFormData({ ...formData, organization: val })}
      />

      <StarRating
        label="Venue"
        value={formData.venue}
        onChange={(val) => setFormData({ ...formData, venue: val })}
      />

      <StarRating
        label="Speakers"
        value={formData.speakers}
        onChange={(val) => setFormData({ ...formData, speakers: val })}
      />

      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Comments
        </label>
        <textarea
          value={formData.comments}
          onChange={(e) => setFormData({ ...formData, comments: e.target.value })}
          rows="4"
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          placeholder="What did you like about the event?"
        />
      </div>

      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Suggestions for Improvement
        </label>
        <textarea
          value={formData.suggestions}
          onChange={(e) => setFormData({ ...formData, suggestions: e.target.value })}
          rows="4"
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          placeholder="How can we make it better?"
        />
      </div>

      <div className="mb-4">
        <label className="flex items-center">
          <input
            type="checkbox"
            checked={formData.wouldRecommend}
            onChange={(e) => setFormData({ ...formData, wouldRecommend: e.target.checked })}
            className="mr-2"
          />
          <span className="text-sm text-gray-700">I would recommend this event to others</span>
        </label>
      </div>

      <div className="mb-6">
        <label className="flex items-center">
          <input
            type="checkbox"
            checked={formData.isAnonymous}
            onChange={(e) => setFormData({ ...formData, isAnonymous: e.target.checked })}
            className="mr-2"
          />
          <span className="text-sm text-gray-700">Submit anonymously</span>
        </label>
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="w-full bg-blue-600 text-white py-3 px-4 rounded-lg hover:bg-blue-700 transition disabled:bg-gray-400"
      >
        {submitting ? 'Submitting...' : 'Submit Feedback'}
      </button>
    </form>
  );
}

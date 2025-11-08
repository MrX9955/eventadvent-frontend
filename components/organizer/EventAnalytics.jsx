import React, { useState, useEffect } from 'react';
import { eventsAPI, feedbackAPI } from '../../services/api';

export default function EventAnalytics({ eventId }) {
  const [stats, setStats] = useState(null);
  const [feedback, setFeedback] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadAnalytics();
  }, [eventId]);

  const loadAnalytics = async () => {
    try {
      setLoading(true);
      const [statsRes, feedbackRes] = await Promise.all([
        eventsAPI.getStatistics(eventId),
        feedbackAPI.getEventFeedback(eventId).catch(() => ({ data: [], count: 0 })),
      ]);
      setStats(statsRes.data);
      setFeedback(feedbackRes);
    } catch (error) {
      console.error('Error loading analytics:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="text-center py-8">Loading analytics...</div>;
  }

  if (!stats) {
    return <div className="text-center py-8">No analytics available</div>;
  }

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold">Event Analytics</h2>

      {/* Registration Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Total Registrations"
          value={stats.totalRegistrations}
          icon="👥"
          color="blue"
        />
        <StatCard
          title="Confirmed"
          value={stats.confirmedRegistrations}
          icon="✅"
          color="green"
        />
        <StatCard
          title="Attended"
          value={stats.attendedCount}
          icon="🎯"
          color="purple"
        />
        <StatCard
          title="Attendance Rate"
          value={`${stats.attendanceRate}%`}
          icon="📊"
          color="orange"
        />
      </div>

      {/* Capacity Info */}
      <div className="bg-white rounded-lg shadow p-6">
        <h3 className="text-lg font-semibold mb-4">Capacity Status</h3>
        <div className="space-y-2">
          <div className="flex justify-between">
            <span>Total Capacity:</span>
            <span className="font-semibold">{stats.capacity}</span>
          </div>
          <div className="flex justify-between">
            <span>Registered:</span>
            <span className="font-semibold">{stats.totalRegistrations}</span>
          </div>
          <div className="flex justify-between">
            <span>Available Slots:</span>
            <span className="font-semibold text-green-600">{stats.availableSlots}</span>
          </div>
          <div className="mt-4">
            <div className="w-full bg-gray-200 rounded-full h-4">
              <div
                className="bg-blue-600 h-4 rounded-full transition-all"
                style={{ width: `${(stats.totalRegistrations / stats.capacity) * 100}%` }}
              />
            </div>
            <p className="text-sm text-gray-600 mt-1 text-center">
              {((stats.totalRegistrations / stats.capacity) * 100).toFixed(1)}% Full
            </p>
          </div>
        </div>
      </div>

      {/* Feedback Stats */}
      {feedback && feedback.count > 0 && (
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold mb-4">Feedback Summary</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            <RatingCard label="Overall" rating={feedback.averageRatings?.overall} />
            <RatingCard label="Content" rating={feedback.averageRatings?.content} />
            <RatingCard label="Organization" rating={feedback.averageRatings?.organization} />
            <RatingCard label="Venue" rating={feedback.averageRatings?.venue} />
            <RatingCard label="Speakers" rating={feedback.averageRatings?.speakers} />
            <div className="p-4 bg-green-50 rounded-lg">
              <p className="text-sm text-gray-600">Recommendation Rate</p>
              <p className="text-2xl font-bold text-green-600">{feedback.recommendationRate}%</p>
            </div>
          </div>
          <p className="mt-4 text-sm text-gray-600">
            Based on {feedback.count} feedback responses
          </p>
        </div>
      )}
    </div>
  );
}

function StatCard({ title, value, icon, color }) {
  const colors = {
    blue: 'bg-blue-50 text-blue-600',
    green: 'bg-green-50 text-green-600',
    purple: 'bg-purple-50 text-purple-600',
    orange: 'bg-orange-50 text-orange-600',
  };

  return (
    <div className={`${colors[color]} rounded-lg p-6`}>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm opacity-80">{title}</p>
          <p className="text-3xl font-bold mt-1">{value}</p>
        </div>
        <div className="text-4xl">{icon}</div>
      </div>
    </div>
  );
}

function RatingCard({ label, rating }) {
  return (
    <div className="p-4 bg-yellow-50 rounded-lg">
      <p className="text-sm text-gray-600">{label}</p>
      <div className="flex items-center mt-1">
        <span className="text-2xl font-bold text-yellow-600">{rating}</span>
        <span className="text-yellow-400 ml-1">★</span>
      </div>
    </div>
  );
}

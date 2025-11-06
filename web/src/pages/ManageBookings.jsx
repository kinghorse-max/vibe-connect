import { useState, useEffect } from 'react';
import Layout from '../components/Layout';
import { bookingsApi } from '../lib/api';
import toast from 'react-hot-toast';
import { CheckCircleIcon, XCircleIcon, ClockIcon } from '@heroicons/react/24/solid';

const ManageBookings = () => {
  const [bookings, setBookings] = useState([]);
  const [filter, setFilter] = useState('all');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchBookings();
  }, [filter]);

  const fetchBookings = async () => {
    try {
      setLoading(true);
      const params = filter !== 'all' ? { status: filter } : {};
      const response = await bookingsApi.getSubjectBookings(params.status);
      setBookings(response.data.bookings);
    } catch (error) {
      toast.error('Failed to load bookings');
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateStatus = async (bookingId, status) => {
    try {
      await bookingsApi.updateStatus(bookingId, status);
      toast.success(`Booking ${status}`);
      fetchBookings();
    } catch (error) {
      toast.error('Failed to update booking');
    }
  };

  const filters = [
    { id: 'all', label: 'All' },
    { id: 'pending', label: 'Pending' },
    { id: 'accepted', label: 'Accepted' },
    { id: 'completed', label: 'Completed' },
  ];

  return (
    <Layout>
      <div className="space-y-6">
        <h1 className="text-3xl font-poppins font-bold">Manage Bookings</h1>

        {/* Filters */}
        <div className="flex gap-3 overflow-x-auto pb-2">
          {filters.map(f => (
            <button
              key={f.id}
              onClick={() => setFilter(f.id)}
              className={`px-4 py-2 rounded-full whitespace-nowrap transition-all ${
                filter === f.id
                  ? 'bg-gradient-neon text-white shadow-neon'
                  : 'bg-dark-card text-text-secondary hover:bg-dark-border'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        {/* Bookings List */}
        {loading ? (
          <div className="text-center py-12">
            <div className="w-12 h-12 mx-auto border-4 border-neon-purple border-t-transparent rounded-full animate-spin" />
          </div>
        ) : bookings.length === 0 ? (
          <div className="card-dark p-12 text-center">
            <ClockIcon className="w-16 h-16 text-text-muted mx-auto mb-4" />
            <p className="text-text-muted text-lg">No bookings found</p>
          </div>
        ) : (
          <div className="space-y-4">
            {bookings.map(booking => (
              <div key={booking._id} className="card-dark p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-4">
                    <img
                      src={booking.user.avatar}
                      alt={booking.user.name}
                      className="w-16 h-16 rounded-full object-cover"
                    />
                    <div>
                      <h3 className="text-xl font-semibold">{booking.user.name}</h3>
                      <p className="text-text-muted capitalize">{booking.eventType} Event</p>
                    </div>
                  </div>
                  <span className={`px-4 py-2 rounded-full text-sm font-semibold ${
                    booking.status === 'pending' ? 'bg-yellow-500/20 text-yellow-500' :
                    booking.status === 'accepted' ? 'bg-green-500/20 text-green-500' :
                    booking.status === 'completed' ? 'bg-neon-purple/20 text-neon-purple' :
                    'bg-red-500/20 text-red-500'
                  }`}>
                    {booking.status}
                  </span>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                  <div>
                    <p className="text-text-muted text-sm">Date</p>
                    <p className="font-semibold">{new Date(booking.eventDate).toLocaleDateString()}</p>
                  </div>
                  <div>
                    <p className="text-text-muted text-sm">Time</p>
                    <p className="font-semibold">{booking.eventTime}</p>
                  </div>
                  <div>
                    <p className="text-text-muted text-sm">Duration</p>
                    <p className="font-semibold">{booking.duration} hours</p>
                  </div>
                  <div>
                    <p className="text-text-muted text-sm">Budget</p>
                    <p className="font-semibold bg-gradient-neon bg-clip-text text-transparent">
                      {booking.price?.toLocaleString()} TZS
                    </p>
                  </div>
                </div>

                {booking.location && (
                  <div className="mb-4">
                    <p className="text-text-muted text-sm mb-1">Location</p>
                    <p className="text-text-secondary">{booking.location.address}</p>
                  </div>
                )}

                {booking.notes && (
                  <div className="mb-4">
                    <p className="text-text-muted text-sm mb-1">Notes</p>
                    <p className="text-text-secondary">{booking.notes}</p>
                  </div>
                )}

                {/* Actions */}
                {booking.status === 'pending' && (
                  <div className="flex gap-3">
                    <button
                      onClick={() => handleUpdateStatus(booking._id, 'accepted')}
                      className="flex-1 bg-green-500 hover:bg-green-600 text-white py-3 rounded-xl font-semibold flex items-center justify-center gap-2 transition-colors"
                    >
                      <CheckCircleIcon className="w-5 h-5" />
                      Accept
                    </button>
                    <button
                      onClick={() => handleUpdateStatus(booking._id, 'rejected')}
                      className="flex-1 bg-red-500 hover:bg-red-600 text-white py-3 rounded-xl font-semibold flex items-center justify-center gap-2 transition-colors"
                    >
                      <XCircleIcon className="w-5 h-5" />
                      Reject
                    </button>
                  </div>
                )}

                {booking.status === 'accepted' && (
                  <button
                    onClick={() => handleUpdateStatus(booking._id, 'completed')}
                    className="w-full btn-gradient py-3 rounded-xl font-semibold flex items-center justify-center gap-2"
                  >
                    <CheckCircleIcon className="w-5 h-5" />
                    Mark as Completed
                  </button>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </Layout>
  );
};

export default ManageBookings;

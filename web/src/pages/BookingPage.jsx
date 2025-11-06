import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Layout from '../components/Layout';
import { subjectsApi, bookingsApi } from '../lib/api';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import { CalendarIcon, ClockIcon, MapPinIcon } from '@heroicons/react/24/outline';

const BookingPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [subject, setSubject] = useState(null);
  const [loading, setLoading] = useState(false);
  const { register, handleSubmit, formState: { errors } } = useForm();

  useEffect(() => {
    fetchSubject();
  }, [id]);

  const fetchSubject = async () => {
    try {
      const response = await subjectsApi.getById(id);
      setSubject(response.data.subject);
    } catch (error) {
      toast.error('Failed to load subject details');
    }
  };

  const onSubmit = async (data) => {
    try {
      setLoading(true);
      await bookingsApi.create({
        subject: id,
        ...data
      });
      toast.success('Booking request sent successfully!');
      navigate('/');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Booking failed');
    } finally {
      setLoading(false);
    }
  };

  if (!subject) {
    return (
      <Layout>
        <div className="text-center py-12">
          <div className="w-12 h-12 mx-auto border-4 border-neon-purple border-t-transparent rounded-full animate-spin" />
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="max-w-2xl mx-auto space-y-6">
        <h1 className="text-3xl font-poppins font-bold">Book {subject.name}</h1>

        {/* Subject Info */}
        <div className="card-dark p-6">
          <div className="flex items-center gap-4">
            <img
              src={subject.avatar}
              alt={subject.name}
              className="w-16 h-16 rounded-full object-cover"
            />
            <div>
              <h2 className="text-xl font-semibold">{subject.name}</h2>
              <p className="text-text-muted capitalize">{subject.subjectType?.replace('_', ' ')}</p>
            </div>
          </div>
        </div>

        {/* Booking Form */}
        <form onSubmit={handleSubmit(onSubmit)} className="card-dark p-6 space-y-6">
          <div>
            <label className="block text-sm font-medium text-text-secondary mb-2">
              Event Type
            </label>
            <select
              {...register('eventType', { required: 'Event type is required' })}
              className="input-dark w-full"
            >
              <option value="">Select event type</option>
              <option value="wedding">Wedding</option>
              <option value="birthday">Birthday</option>
              <option value="corporate">Corporate Event</option>
              <option value="party">Party</option>
              <option value="concert">Concert</option>
              <option value="other">Other</option>
            </select>
            {errors.eventType && (
              <p className="text-neon-pink text-sm mt-1">{errors.eventType.message}</p>
            )}
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-text-secondary mb-2">
                <CalendarIcon className="w-4 h-4 inline mr-1" />
                Event Date
              </label>
              <input
                type="date"
                {...register('eventDate', { required: 'Event date is required' })}
                className="input-dark w-full"
                min={new Date().toISOString().split('T')[0]}
              />
              {errors.eventDate && (
                <p className="text-neon-pink text-sm mt-1">{errors.eventDate.message}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-text-secondary mb-2">
                <ClockIcon className="w-4 h-4 inline mr-1" />
                Event Time
              </label>
              <input
                type="time"
                {...register('eventTime', { required: 'Event time is required' })}
                className="input-dark w-full"
              />
              {errors.eventTime && (
                <p className="text-neon-pink text-sm mt-1">{errors.eventTime.message}</p>
              )}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-text-secondary mb-2">
              Duration (hours)
            </label>
            <input
              type="number"
              {...register('duration', { required: 'Duration is required', min: 1 })}
              className="input-dark w-full"
              placeholder="2"
              defaultValue="2"
            />
            {errors.duration && (
              <p className="text-neon-pink text-sm mt-1">{errors.duration.message}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-text-secondary mb-2">
              <MapPinIcon className="w-4 h-4 inline mr-1" />
              Event Location
            </label>
            <input
              type="text"
              {...register('location.address', { required: 'Location is required' })}
              className="input-dark w-full"
              placeholder="Event venue address"
            />
            {errors.location?.address && (
              <p className="text-neon-pink text-sm mt-1">{errors.location.address.message}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-text-secondary mb-2">
              Number of Guests
            </label>
            <input
              type="number"
              {...register('guests', { min: 1 })}
              className="input-dark w-full"
              placeholder="50"
              defaultValue="50"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-text-secondary mb-2">
              Your Budget (TZS)
            </label>
            <input
              type="number"
              {...register('price', { required: 'Budget is required', min: 0 })}
              className="input-dark w-full"
              placeholder="500000"
            />
            {errors.price && (
              <p className="text-neon-pink text-sm mt-1">{errors.price.message}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-text-secondary mb-2">
              Additional Notes
            </label>
            <textarea
              {...register('notes')}
              className="input-dark w-full resize-none"
              rows="4"
              placeholder="Any special requirements or notes..."
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="btn-gradient w-full py-3 rounded-xl font-semibold disabled:opacity-50"
          >
            {loading ? 'Sending Request...' : 'Send Booking Request'}
          </button>
        </form>
      </div>
    </Layout>
  );
};

export default BookingPage;

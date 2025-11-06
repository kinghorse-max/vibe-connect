import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../components/Layout';
import { postsApi } from '../lib/api';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import { PhotoIcon } from '@heroicons/react/24/outline';

const CreatePost = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [imagePreview, setImagePreview] = useState(null);
  const { register, handleSubmit, formState: { errors } } = useForm();

  const onSubmit = async (data) => {
    try {
      setLoading(true);
      
      // Note: In production, you'd upload the image to Cloudinary first
      // For now, we'll use a placeholder
      const postData = {
        ...data,
        media: imagePreview ? [{
          type: 'image',
          url: imagePreview
        }] : [],
        price: {
          amount: parseFloat(data.priceAmount),
          currency: 'TZS',
          priceType: data.priceType
        }
      };

      await postsApi.create(postData);
      toast.success('Post created successfully!');
      navigate('/dashboard');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to create post');
    } finally {
      setLoading(false);
    }
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <Layout>
      <div className="max-w-2xl mx-auto space-y-6">
        <h1 className="text-3xl font-poppins font-bold">Create New Post</h1>

        <form onSubmit={handleSubmit(onSubmit)} className="card-dark p-6 space-y-6">
          {/* Image Upload */}
          <div>
            <label className="block text-sm font-medium text-text-secondary mb-2">
              Post Image
            </label>
            <div className="relative">
              {imagePreview ? (
                <div className="relative">
                  <img
                    src={imagePreview}
                    alt="Preview"
                    className="w-full h-64 object-cover rounded-xl"
                  />
                  <button
                    type="button"
                    onClick={() => setImagePreview(null)}
                    className="absolute top-2 right-2 bg-neon-pink px-4 py-2 rounded-lg font-semibold"
                  >
                    Remove
                  </button>
                </div>
              ) : (
                <label className="flex flex-col items-center justify-center w-full h-64 border-2 border-dashed border-dark-border rounded-xl cursor-pointer hover:border-neon-purple transition-colors">
                  <PhotoIcon className="w-12 h-12 text-text-muted mb-2" />
                  <p className="text-text-muted mb-1">Click to upload image</p>
                  <p className="text-xs text-text-muted">PNG, JPG up to 10MB</p>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageChange}
                    className="hidden"
                  />
                </label>
              )}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-text-secondary mb-2">
              Title
            </label>
            <input
              type="text"
              {...register('title', { required: 'Title is required', maxLength: 100 })}
              className="input-dark w-full"
              placeholder="E.g., Professional DJ for all events"
            />
            {errors.title && (
              <p className="text-neon-pink text-sm mt-1">{errors.title.message}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-text-secondary mb-2">
              Description
            </label>
            <textarea
              {...register('description', { required: 'Description is required', maxLength: 1000 })}
              className="input-dark w-full resize-none"
              rows="4"
              placeholder="Describe your services..."
            />
            {errors.description && (
              <p className="text-neon-pink text-sm mt-1">{errors.description.message}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-text-secondary mb-2">
              Category
            </label>
            <select
              {...register('category', { required: 'Category is required' })}
              className="input-dark w-full"
            >
              <option value="">Select category</option>
              <option value="dj">DJ</option>
              <option value="wedding_hall">Wedding Hall</option>
              <option value="dancer">Dancer</option>
              <option value="club">Club</option>
              <option value="bar">Bar</option>
            </select>
            {errors.category && (
              <p className="text-neon-pink text-sm mt-1">{errors.category.message}</p>
            )}
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-text-secondary mb-2">
                Price (TZS)
              </label>
              <input
                type="number"
                {...register('priceAmount', { required: 'Price is required', min: 0 })}
                className="input-dark w-full"
                placeholder="500000"
              />
              {errors.priceAmount && (
                <p className="text-neon-pink text-sm mt-1">{errors.priceAmount.message}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-text-secondary mb-2">
                Price Type
              </label>
              <select
                {...register('priceType', { required: 'Price type is required' })}
                className="input-dark w-full"
              >
                <option value="per_event">Per Event</option>
                <option value="per_hour">Per Hour</option>
                <option value="per_day">Per Day</option>
                <option value="negotiable">Negotiable</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-text-secondary mb-2">
              City
            </label>
            <input
              type="text"
              {...register('location.city')}
              className="input-dark w-full"
              placeholder="Dar es Salaam"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-text-secondary mb-2">
              Tags (comma separated)
            </label>
            <input
              type="text"
              {...register('tags')}
              className="input-dark w-full"
              placeholder="wedding, party, professional"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="btn-gradient w-full py-3 rounded-xl font-semibold disabled:opacity-50"
          >
            {loading ? 'Creating Post...' : 'Create Post'}
          </button>
        </form>
      </div>
    </Layout>
  );
};

export default CreatePost;

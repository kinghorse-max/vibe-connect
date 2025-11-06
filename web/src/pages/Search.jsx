import { useState } from 'react';
import { Link } from 'react-router-dom';
import Layout from '../components/Layout';
import { subjectsApi } from '../lib/api';
import toast from 'react-hot-toast';
import { MagnifyingGlassIcon, StarIcon, MapPinIcon } from '@heroicons/react/24/solid';

const Search = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [subjects, setSubjects] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('');

  const categories = ['dj', 'club_bar', 'wedding_hall', 'dancer'];

  const handleSearch = async () => {
    try {
      setLoading(true);
      const params = {};
      if (selectedCategory) params.subjectType = selectedCategory;
      if (searchQuery) params.search = searchQuery;
      
      const response = await subjectsApi.getAll(params);
      setSubjects(response.data.subjects);
    } catch (error) {
      toast.error('Search failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout>
      <div className="space-y-6">
        <h1 className="text-3xl font-poppins font-bold">Discover Entertainment</h1>

        {/* Search Bar */}
        <div className="relative">
          <MagnifyingGlassIcon className="w-5 h-5 text-text-muted absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
            placeholder="Search DJs, Clubs/Bars, Halls..."
            className="input-dark w-full pl-12"
          />
        </div>

        {/* Category Filters */}
        <div className="flex gap-3 overflow-x-auto pb-2">
          <button
            onClick={() => {
              setSelectedCategory('');
              handleSearch();
            }}
            className={`px-4 py-2 rounded-full whitespace-nowrap ${
              !selectedCategory
                ? 'bg-gradient-neon text-white'
                : 'bg-dark-card text-text-secondary'
            }`}
          >
            All
          </button>
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => {
                setSelectedCategory(cat);
                handleSearch();
              }}
              className={`px-4 py-2 rounded-full whitespace-nowrap capitalize ${
                selectedCategory === cat
                  ? 'bg-gradient-neon text-white'
                  : 'bg-dark-card text-text-secondary'
              }`}
            >
              {cat.replace('_', ' ')}
            </button>
          ))}
        </div>

        <button
          onClick={handleSearch}
          className="btn-gradient w-full py-3 rounded-xl font-semibold"
        >
          Search
        </button>

        {/* Results */}
        {loading ? (
          <div className="text-center py-12">
            <div className="w-12 h-12 mx-auto border-4 border-neon-purple border-t-transparent rounded-full animate-spin" />
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {subjects.map(subject => (
              <Link
                key={subject._id}
                to={`/subject/${subject._id}`}
                className="card-dark p-4"
              >
                <img
                  src={subject.avatar}
                  alt={subject.name}
                  className="w-full h-48 object-cover rounded-xl mb-3"
                />
                <h3 className="font-poppins font-semibold text-lg mb-1">{subject.name}</h3>
                <p className="text-sm text-text-muted capitalize mb-2">
                  {subject.subjectType?.replace('_', ' ')}
                </p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1 text-yellow-500">
                    <StarIcon className="w-4 h-4" />
                    <span className="text-sm font-semibold">{subject.rating?.toFixed(1) || 0}</span>
                    <span className="text-xs text-text-muted">({subject.reviewCount || 0})</span>
                  </div>
                  <div className="flex items-center gap-1 text-text-muted text-xs">
                    <MapPinIcon className="w-4 h-4" />
                    {subject.location?.city || 'N/A'}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </Layout>
  );
};

export default Search;

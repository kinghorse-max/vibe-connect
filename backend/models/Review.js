const mongoose = require('mongoose');

const reviewSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  subject: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  booking: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Booking',
    required: true
  },
  rating: {
    type: Number,
    required: [true, 'Please provide a rating'],
    min: 1,
    max: 5
  },
  comment: {
    type: String,
    maxlength: 500
  },
  photos: [{
    type: String
  }],
  response: {
    text: String,
    createdAt: Date
  }
}, {
  timestamps: true
});

// Only one review per booking
reviewSchema.index({ user: 1, booking: 1 }, { unique: true });
reviewSchema.index({ subject: 1, createdAt: -1 });

// Update subject rating after review is saved or updated
reviewSchema.post('save', async function() {
  const User = mongoose.model('User');
  const subject = await User.findById(this.subject);
  if (subject) {
    await subject.updateRating();
  }
});

// Update subject rating after review is deleted
reviewSchema.post('remove', async function() {
  const User = mongoose.model('User');
  const subject = await User.findById(this.subject);
  if (subject) {
    await subject.updateRating();
  }
});

module.exports = mongoose.model('Review', reviewSchema);

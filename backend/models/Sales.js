const salesSchema = new mongoose.Schema({
  bookId: String,
  userId: String,
  amount: Number,
  date: { type: Date, default: Date.now }
});

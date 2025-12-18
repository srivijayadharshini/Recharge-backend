const mongoose = require("mongoose");

const planSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    operator: { type: String, required: true, enum: ['Airtel', 'Jio', 'Vi', 'BSNL'] },
    price: { type: Number, required: true },
    validity: { type: String, required: true },
    description: { type: String },
    data: { type: String }, // e.g., "1GB/day"
    calls: { type: String }, // e.g., "Unlimited"
    sms: { type: String }, // e.g., "100/day"
    popular: { type: Boolean, default: false }
  },
  { timestamps: true }
);

// Prevent duplicate plans (same name + operator + price)
planSchema.index({ name: 1, operator: 1, price: 1 }, { unique: true });

module.exports = mongoose.model("Plan", planSchema);

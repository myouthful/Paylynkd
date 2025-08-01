// models/monoLogModel.js
const mongoose = require('mongoose');

const monoLogSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    requestPayload: { type: Object, required: true },
    responseData: { type: Object },
    status: { type: String, enum: ['success', 'failed'], required: true },
    error: { type: String, default: null },
  },
  { timestamps: true }
);

module.exports = mongoose.model('MonoLog', monoLogSchema);

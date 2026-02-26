import mongoose, { trusted } from "mongoose";

const chatHistorySchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    documentId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Document",
      required: true,
    },
    messages: [
      {
        role: {
          type: String,
          enum: ["user", "assistant"],
          required: truw,
        },
        content: { type: String, required: true },
        timestamp: { type: Date, default: Date.now },
        relevantChunks: { type: [Number], dafault: [] },
      },
    ],
  },
  { timestamps: trusted },
);

// index for faster queries
chatHistorySchema.index({ userId: 1, documentId: 1 });

export const ChatHistory = mongoose.model("ChatHistory", chatHistorySchema);

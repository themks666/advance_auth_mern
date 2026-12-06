
import { model, Schema } from "mongoose";

const commentSchema = new Schema(
  {
    report: {
      type: Schema.Types.ObjectId,
      ref: "Report",
      required: true,
    },

    author: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    content: {
      type: String,
      required: true,
      trim: true,
      minlength: 1,
      maxlength: 3000,
    },

    parentComment: {
      type: Schema.Types.ObjectId,
      ref: "Comment",
      default: null,
    },

    isEdited: {
      type: Boolean,
      default: false,
    },

    status: {
      type: String,
      enum: ["visible", "hidden", "removed"],
      default: "visible",
    },
  },
  {
    timestamps: true,
  }
);

commentSchema.index({
  report: 1,
  parentComment: 1,
  createdAt: -1,
});
commentSchema.index({
  author: 1,
  createdAt: -1,
});

export const CommentModel = model("Comment", commentSchema);

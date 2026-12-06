import { model, Schema } from "mongoose";

const reportSchema = new Schema(
  {
    title: {
      type: String,
      required: true,
      min: 10,
    },
    description: {
      type: String,
      required: true,
      max: 50,
    },
    content: {
      type: Schema.Types.Mixed,
      required: true,
    },
    coverImage: {
      type: String,
    },
    category: {
      type: Schema.Types.ObjectId,
      ref: "Category",
    },
    views: {
      type: Number,
      default: 0,
    },
    status: {
      type: String,
      enum: ["draft", "published", "archived"],
      default: "draft",
    },
    tags: [
      {
        type: String,
      },
    ],
    visibility: {
      type: String,
      emnum: {
        values: ["private", "public"],
      },
    },
    authors: [{ type: Schema.Types.ObjectId, ref: "User" }],
  },
  { timestamps: true },
);

reportSchema.index({ category: 1, status: 1 });
reportSchema.index({ authors: 1, status: 1 });
reportSchema.index({ status: 1, publishedAt: -1 });
reportSchema.index({ title: "text", description: "text" });


export const ReportModel = model("Report", reportSchema);

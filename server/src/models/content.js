import mongoose from "mongoose";
import { jsonPlugin } from "./plugin.js";

const { Schema } = mongoose;
const opts = { timestamps: true };
const str = (extra = {}) => ({ type: String, trim: true, default: "", ...extra });
const req = (max = 200) => ({ type: String, trim: true, required: [true, "This field is required"], maxlength: max });
const imageFields = { image: str(), imagePublicId: str() };

const make = (name, definition, hook) => {
  const schema = new Schema(definition, opts);
  schema.plugin(jsonPlugin);
  if (hook) hook(schema);
  return mongoose.model(name, schema);
};

export const Program = make("Program", {
  title: req(),
  tag: str({ enum: ["Corporate", "Students", "General"], default: "General" }),
  mode: str({ enum: ["Virtual", "Physical", "Virtual & Physical"], default: "Virtual & Physical" }),
  duration: str({ maxlength: 60 }),
  price: str({ maxlength: 60 }),
  text: req(2000),
  ...imageFields,
});

export const Consultation = make("Consultation", {
  title: req(),
  icon: str({ default: "Compass", maxlength: 40 }),
  duration: str({ maxlength: 60 }),
  price: str({ maxlength: 60 }),
  text: req(2000),
  ...imageFields,
});

export const Counseling = make("Counseling", {
  title: req(),
  icon: str({ default: "Sparkles", maxlength: 40 }),
  text: req(1000),
});

export const Book = make("Book", {
  title: req(),
  price: str({ maxlength: 60 }),
  tag: str({ maxlength: 40 }),
  blurb: req(1000),
  ...imageFields,
});

export const Post = make(
  "Post",
  {
    title: req(),
    category: str({ default: "General", maxlength: 60 }),
    excerpt: req(400),
    body: req(50000),
    date: str({ match: [/^\d{4}-\d{2}-\d{2}$/, "Date must look like 2026-01-31"] }),
    readTime: str(),
    ...imageFields,
  },
  (schema) => {
    schema.pre("validate", function () {
      if (!this.date) this.date = new Date().toISOString().slice(0, 10);
      if (this.isModified("body") || !this.readTime) {
        const words = (this.body || "").trim().split(/\s+/).filter(Boolean).length;
        this.readTime = `${Math.max(1, Math.round(words / 200))} min read`;
      }
    });
  }
);

export const Testimonial = make("Testimonial", {
  name: req(100),
  role: str({ maxlength: 120 }),
  quote: req(1000),
});

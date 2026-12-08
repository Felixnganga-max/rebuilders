/** Makes JSON output match the front end: `id` instead of `_id`, no internals. */
export function jsonPlugin(schema) {
  schema.set("toJSON", {
    virtuals: false,
    versionKey: false,
    transform(_doc, ret) {
      ret.id = ret._id.toString();
      delete ret._id;
      delete ret.__v;
      delete ret.passwordHash;
      for (const k of Object.keys(ret)) if (k.endsWith("PublicId")) delete ret[k];
      return ret;
    },
  });
}

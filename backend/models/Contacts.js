const mongoose=require("mongoose")

const contactSchema = new mongoose.Schema({
  owner: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  name: { type: String, required: true },
  emails: [{ type: String }],
  phones: [{ type: String }],
  notes: { type: String, default: "" },
  tags: [{ type: String }],
  categoryLetter: { type: String, default: "#" }
}, { timestamps: true });

contactSchema.pre("save", function(next) {
  if (this.name) {
    const ch = (this.name.trim()[0] || "").toUpperCase();
    this.categoryLetter = /^[A-Z]$/.test(ch) ? ch : "#";
  } else {
    this.categoryLetter = "#";
  }
  next();
});

module.exports= mongoose.model("Contact", contactSchema);

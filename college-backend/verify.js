import bcrypt from "bcryptjs";

const plainPassword = "admin123"; // same as used in login
const hashedPassword = "PASTE_YOUR_HASH_FROM_DB_HERE"; // copy from pgAdmin

bcrypt.compare(plainPassword, hashedPassword).then((result) => {
  console.log("Password match:", result);
});

import bcrypt from "bcryptjs";

// Password you use to log in (replace with actual one)
const password = "admin123";

bcrypt.hash(password, 10).then((hash) => {
  console.log("Hashed password:", hash);
});

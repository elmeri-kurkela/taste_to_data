import bcrypt from "bcrypt";
import readline from "node:readline";

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

rl.question("Enter admin password: ", async (password) => {
  try {
    if (!password) {
      console.log("Password cannot be empty");
      return;
    }

    const hash = await bcrypt.hash(password, 12);

    console.log("\nGenerated password hash:");
    console.log(hash);
  } catch (error) {
    console.error(error);
  } finally {
    rl.close();
  }
});

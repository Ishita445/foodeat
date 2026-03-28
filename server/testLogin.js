const axios = require("axios");

async function test() {
  try {
    const res = await axios.post("http://localhost:5000/api/auth/login", {
      email: "admin@foodeat.com",
      password: "admin123"
    });
    console.log("Login User Object:", res.data.user);
  } catch(e) {
    console.log("Error", e.response ? e.response.data : e.message);
  }
}

test();

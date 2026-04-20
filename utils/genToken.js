import jwt from "jsonwebtoken";

const genToken = (user) => {
  const accessToken = jwt.sign(user, "this is my secret", { expiresIn: "5m" });
  const refreshToken = jwt.sign(user, "this is my secret", { expiresIn: "7d" });
  return { accessToken, refreshToken };
};

export default genToken;

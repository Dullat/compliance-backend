import jwt from "jsonwebtoken";

const genToken = (user) => {
  const accessToken = jwt.sign(user, process.env.JWT_ACCESS_SECRET, {
    expiresIn: "5m",
  });
  const refreshToken = jwt.sign(user, process.env.JWT_ACCESS_SECRET, {
    expiresIn: "7d",
  });
  return { accessToken, refreshToken };
};

export default genToken;

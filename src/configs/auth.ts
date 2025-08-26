// src/configs/auth.ts
export const authConfig = {
    jwt: {
        secret: process.env.JWT_SECRET,
        expiresIn: "1d"
    },
}
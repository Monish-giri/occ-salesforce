import { z } from "zod";
const schema=z.object({
 NODE_ENV:z.enum(["development","test","production"]).default("development"),
 PORT:z.coerce.number().int().positive().default(4000),
 DATABASE_URL:z.string().min(1), ANGULAR_ORIGIN:z.string().url(),
 JWT_ISSUER:z.string().url(), JWT_AUDIENCE:z.string().url(), JWT_PUBLIC_CERTIFICATE:z.string().min(1)
});
export const config=schema.parse(process.env);
export const jwtPublicCertificate=config.JWT_PUBLIC_CERTIFICATE.replace(/\\n/g,"\n");

import { ErrorType } from "constants/errors";
import { NextApiRequest } from "next";
import { validateIp } from "./validate-ip";

export const validateLocalRequest = (req: NextApiRequest) => {
  const ip = validateIp(req);
  const allowedAddresses = [
    "::1", // IPv6 localhost
    "127.0.0.1", // IPv4 localhost
    "::ffff:127.0.0.1", // IPv4-mapped IPv6 localhost
  ];
  if (!allowedAddresses.includes(ip)) {
    throw new Error(ErrorType.UNAUTHORIZED, { cause: "Unauthorized" });
  }
};

import { networkInterfaces } from "node:os";
import type { NextConfig } from "next";

// Allow previews on the host's own LAN addresses without trusting the whole subnet.
const allowedDevOrigins = Object.values(networkInterfaces())
  .flatMap((entries) => entries ?? [])
  .filter(
    ({ family, internal, address }) =>
      family === "IPv4" &&
      !internal &&
      /^(10\.|172\.(1[6-9]|2\d|3[01])\.|192\.168\.)/.test(address),
  )
  .map(({ address }) => address);

const config: NextConfig = { devIndicators: false, allowedDevOrigins };
export default config;

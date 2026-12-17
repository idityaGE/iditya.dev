import { createServer } from "node:http";
import { parseArgs } from "node:util";
import serve from "serve-handler";

const { values } = parseArgs({
  options: {
    port: { type: "string", short: "p", default: process.env.PORT ?? "3000" },
    hostname: { type: "string", short: "H", default: "127.0.0.1" },
  },
});
const options = { public: "out", directoryListing: false, trailingSlash: true, cleanUrls: true };
createServer((request, response) => serve(request, response, options)).listen(
  Number(values.port),
  values.hostname,
  () => {
    console.log(`Portfolio: http://${values.hostname}:${values.port}/`);
  },
);

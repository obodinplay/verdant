import { appRoot } from "@prisma/composer";
import { dataContract, postgres } from "@prisma/composer-prisma-cloud/orm";
import contractJson from "./src/prisma/contract.json" with { type: "json" };
import web from "./service.mjs";

export default appRoot("verdant", ({ provision }) => {
  const db = provision(
    postgres({
      name: "db",
      contract: dataContract(contractJson),
      config: "./prisma.config.ts",
    }),
  );
  provision(web, { deps: { db } });
});

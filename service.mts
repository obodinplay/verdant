import { compute } from "@prisma/composer-prisma-cloud";
import nextjs from "@prisma/composer/nextjs";
import { dataContract, postgres } from "@prisma/composer-prisma-cloud/orm";
import contractJson from "./src/prisma/contract.json" with { type: "json" };
import type { Contract } from "./src/prisma/contract";

export default compute({
  name: "web",
  deps: { db: postgres(dataContract<Contract>(contractJson)) },
  build: nextjs({ module: import.meta.url, appDir: "." }),
});

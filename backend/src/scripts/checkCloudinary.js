import { checkCloudinaryStatus } from "../services/cloudinary.service.js";

const result = await checkCloudinaryStatus();
console.log(JSON.stringify(result, null, 2));
process.exit(result.ok ? 0 : 1);

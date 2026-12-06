import app from "../backend/src/index.js";

export const config = {
  maxDuration: 60,
  api: {
    bodyParser: false,
  },
};

export default app;

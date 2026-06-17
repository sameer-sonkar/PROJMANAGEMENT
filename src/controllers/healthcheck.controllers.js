import { ApiResponse } from "../utils/api_response.js";
import { asyncHandler } from "../utils/async-handler.js";

// const healthCheck = (req, res) => {
//   try {
//     res
//       .status(200)
//       .json(new ApiResponse(200, { message: "Server is Running" }));
//   } catch (error) {}
// };

// it can also be used but we can use a better way of it
const healthCheck = asyncHandler(async (req, res) => {
  res
    .status(200)
    .json(new ApiResponse(200, { message: "server is still running" }));
});

export { healthCheck };

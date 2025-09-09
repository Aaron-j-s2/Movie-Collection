import { commonAPI } from "./commonAPI";
import { serverURL } from "./serverURL";

export const getAllMovies = async () => {
  return await commonAPI("GET",`${serverURL}/api/AllMovies`);
}

export const addMovie = async (reqBody) => {
  return await commonAPI("POST",`${serverURL}/api/PostMovies`,reqBody);
}


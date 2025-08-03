import * as http from "http";
import { getfilterCategory, getfilterEpisodes, getListEpisodes } from './controllers/podscasts-controllers';
import { Routes } from "./routes/routes";
import { HttpMethod } from "./utils/http-methods";

export const app = async (
        request: http.IncomingMessage, 
        response: http.ServerResponse
    ) => {
        const baseUrl = request.url?.split("?")[0];
        // listar podcasts
        if (request.method === HttpMethod.GET && baseUrl === Routes.LIST) {
            await getListEpisodes(request, response);
        }
        // filtrar podcasts (queryString)
        if (request.method === HttpMethod.GET && baseUrl === Routes.EPISODE) {
            await getfilterEpisodes(request, response);
        }
        // filtrar categoria
        if (request.method === HttpMethod.GET && baseUrl === Routes.CATEGORY) {
            await getfilterCategory(request, response);
        }
    }
;
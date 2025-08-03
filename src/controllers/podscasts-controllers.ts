import { IncomingMessage, request, ServerResponse } from "http";
import { serviceListEpisodes } from '../services/list-episodes-service';
import { serviceFilterEpisodes } from "../services/filter-episodes-service";
import { serviceFilterCategory } from "../services/filter-category-service";
import { ContentType } from "../utils/content-type";
import type { PodCastTranferModel } from "../models/podcast-transfer-model";

export const getListEpisodes = async (request: IncomingMessage, response: ServerResponse) => {
    const content : PodCastTranferModel = await serviceListEpisodes();
    
    response.writeHead(content.statusCode,{'Content-Type': ContentType.JSON});
    response.write(JSON.stringify(content.body));
    response.end();
};

export const getfilterEpisodes = async (request: IncomingMessage, response: ServerResponse) => {
    
    const content : PodCastTranferModel = await serviceFilterEpisodes(request.url);
    response.writeHead(content.statusCode,{'Content-Type': ContentType.JSON});
    response.write(JSON.stringify(content.body));
    response.end();
};

export const getfilterCategory = async (request: IncomingMessage, response: ServerResponse) => {

    const content : PodCastTranferModel = await serviceFilterCategory(request.url);
    response.writeHead(content.statusCode,{'Content-Type': ContentType.JSON});
    response.write(JSON.stringify(content.body));
    response.end();
};
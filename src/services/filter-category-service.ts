import { repositoryPodcast } from "../repositories/podcasts-repository";
import { typeFilter } from "../utils/type-filter";
import type { PodCastTranferModel } from "../models/podcast-transfer-model";
import { StatusCode } from "../utils/status-code";

export const serviceFilterCategory = async (podcastcategory: string | undefined): Promise<PodCastTranferModel> => {
    // definir o formato
    let responseFormat: PodCastTranferModel = {
        statusCode: 0,
        body: [],
    };

    // busca os dados
    const queryString = podcastcategory?.split("?p=")[1] || "";
    const data = await repositoryPodcast(queryString, typeFilter.CATEGORIA);

    //verifico se tem conteudo
    responseFormat.statusCode = data.length > 0 ? StatusCode.OK : StatusCode.NO_CONTENT;
    responseFormat.body = data;
    return responseFormat;
}
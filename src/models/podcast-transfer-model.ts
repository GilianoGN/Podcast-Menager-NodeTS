import type { PodcastModel } from "./podcast-model";

export interface PodCastTranferModel {
    statusCode: number;
    body: PodcastModel[];
}
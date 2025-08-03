import fs from "fs/promises";
import path from "path";
import { fileURLToPath } from 'url';
import type { PodcastModel } from "../models/podcast-model";
import { typeFilter } from "../utils/type-filter";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const pathData = path.join(__dirname, "../repositories/podcasts.json");

export const repositoryPodcast = async (podcastFilter?: string, tFilter?: typeFilter): Promise<PodcastModel[]> => {
    const rawData = await fs.readFile(pathData, "utf-8");
    let jsonFile = JSON.parse(rawData);
    if (podcastFilter !== undefined && tFilter === typeFilter.NOME) {
        jsonFile = jsonFile.filter(
            (podcast: PodcastModel) => podcast.podcastName === podcastFilter
        );
    }
        if (podcastFilter !== undefined && tFilter === typeFilter.CATEGORIA) {
        jsonFile = jsonFile.filter(
            (podcast: PodcastModel) => podcast.category.includes(podcastFilter)
        );
    }
    return jsonFile;
}
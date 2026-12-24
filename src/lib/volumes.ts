/** Monthly volume choices in the demo form. The Google Sheet stores these words. */
export const volumes = ["Under 25", "25–100", "101–500", "500+", "Not sure yet"];
export const volumeFor = (n: number) => (n < 25 ? volumes[0] : n <= 100 ? volumes[1] : n <= 500 ? volumes[2] : volumes[3]);

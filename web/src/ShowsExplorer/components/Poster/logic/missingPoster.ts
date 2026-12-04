const missingPosterSvg = [
  '<svg xmlns="http://www.w3.org/2000/svg" width="210" height="295">',
  '<rect width="210" height="295" fill="#284b42"/>',
  '<text x="105" y="150" text-anchor="middle" fill="#ede2c5" font-size="20" ',
  'style="text-transform:uppercase">No cover</text>',
  "</svg>",
].join("");

export const missingPoster = `data:image/svg+xml,${encodeURIComponent(missingPosterSvg)}`;

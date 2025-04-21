const { parentPort, workerData } = require('worker_threads');
const Fuse = require('fuse.js');

const { documents, query, options } = workerData;

// Create Fuse instance with the provided options
const fuse = new Fuse(documents, options);

// Split the search into chunks for parallel processing
const CHUNK_SIZE = 1000;
const chunks = [];
for (let i = 0; i < documents.length; i += CHUNK_SIZE) {
  chunks.push(documents.slice(i, i + CHUNK_SIZE));
}

// Process chunks in parallel
const results = [];
let processedChunks = 0;

chunks.forEach((chunk, index) => {
  const chunkFuse = new Fuse(chunk, options);
  const chunkResults = chunkFuse.search(query);
  
  results.push(...chunkResults);
  processedChunks++;
  
  // Report progress
  const progress = Math.floor((processedChunks / chunks.length) * 100);
  parentPort.postMessage({ type: 'progress', progress });
});

// Sort results by score and send back
const sortedResults = results
  .sort((a, b) => b.score - a.score)
  .map(result => ({
    ...result.item,
    score: result.score
  }));

parentPort.postMessage({ type: 'results', results: sortedResults }); 
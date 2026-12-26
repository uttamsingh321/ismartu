import cluster from 'node:cluster';
import { availableParallelism } from 'node:os';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const WORKER_COUNT = Math.max(1, Number(process.env.CLUSTER_WORKERS) || availableParallelism());

if (cluster.isPrimary) {
  console.log(`[Cluster] Primary ${process.pid} starting ${WORKER_COUNT} workers...`);

  let syncLeaderId = null;

  const spawnWorker = (isLeader = false) => {
    const worker = cluster.fork({
      ENABLE_SYNC_WORKER: isLeader ? 'true' : 'false',
    });
    if (isLeader) {
      syncLeaderId = worker.id;
    }
    return worker;
  };

  for (let i = 0; i < WORKER_COUNT; i += 1) {
    spawnWorker(i === 0);
  }

  cluster.on('exit', (worker, code, signal) => {
    console.warn(
      `[Cluster] Worker ${worker.process.pid} exited (code=${code}, signal=${signal}). Restarting...`,
    );
    const wasLeader = worker.id === syncLeaderId;
    spawnWorker(wasLeader);
  });

  const shutdown = (sig) => {
    console.log(`[Cluster] Received ${sig}, shutting down workers...`);
    for (const id of Object.keys(cluster.workers)) {
      cluster.workers[id]?.process.kill(sig);
    }
  };

  process.on('SIGTERM', () => shutdown('SIGTERM'));
  process.on('SIGINT', () => shutdown('SIGINT'));
} else {
  await import(resolve(__dirname, './server.js'));
}

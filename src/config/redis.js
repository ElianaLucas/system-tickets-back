const Redis = require('ioredis');

const redis = new Redis({
  host: process.env.REDIS_HOST || '127.0.0.1',
  port: process.env.REDIS_PORT || 6379,
  maxRetriesPerRequest: 3,
  enableReadyCheck: true,
  connectTimeout: 10000,
  lazyConnect: false,
  keepAlive: 30000,
  retryStrategy(times) {
    const delay = Math.min(times * 100, 3000);
    console.log(`Redis retry attempt ${times}, waiting ${delay}ms`);
    return delay;
  },
  reconnectOnError(err) {
    const targetError = 'READONLY';
    if (err.message.includes(targetError)) {
      console.error('Redis READONLY error, reconnecting...');
      return true;
    }
    return false;
  }
});

redis.on('connect', () => {
  console.log(' Redis conectado exitosamente');
});

redis.on('ready', () => {
  console.log(' Redis listo para recibir comandos');
});

redis.on('error', (err) => {
  console.error('❌ Redis error:', err.message);
});

redis.on('close', () => {
  console.warn('⚠️  Redis conexión cerrada');
});

redis.on('reconnecting', () => {
  console.log('🔄 Redis reconectando...');
});

redis.safeGet = async function(key, fallback = null) {
  try {
    const value = await this.get(key);
    return value || fallback;
  } catch (err) {
    console.error(`Error en redis.get(${key}):`, err.message);
    return fallback;
  }
};

redis.safeSet = async function(key, value, ttl = null) {
  try {
    if (ttl) {
      return await this.setex(key, ttl, value);
    }
    return await this.set(key, value);
  } catch (err) {
    console.error(`Error en redis.set(${key}):`, err.message);
    return null;
  }
};

redis.safeDel = async function(...keys) {
  try {
    return await this.del(...keys);
  } catch (err) {
    console.error(`Error en redis.del(${keys.join(', ')}):`, err.message);
    return 0;
  }
};

process.on('SIGTERM', async () => {
  console.log('Cerrando conexión Redis...');
  await redis.quit();
});

module.exports = redis;
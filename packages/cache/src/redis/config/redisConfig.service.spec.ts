import { Test, TestingModule } from "@nestjs/testing";
import { Logger } from "@nestjs/common";
import { RedisConfigService } from "./redisConfig.service";
import { CACHE_KEY_PREFIX } from "./redisKeyvStore.factory";

const makeRedisClient = (scanKeys: string[] = []) => ({
  get: jest.fn(),
  set: jest.fn(),
  del: jest.fn(),
  scanIterator: jest.fn().mockImplementation(async function* () {
    for (const key of scanKeys) {
      yield key;
    }
  }),
});

describe("RedisConfigService", () => {
  let redisClient: ReturnType<typeof makeRedisClient>;

  beforeEach(() => {
    redisClient = makeRedisClient();
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  const compileService = async (withClient: boolean): Promise<RedisConfigService> => {
    const providers: any[] = [RedisConfigService];
    if (withClient) {
      providers.push({ provide: "REDIS_CLIENT", useValue: redisClient });
    }
    const module: TestingModule = await Test.createTestingModule({
      providers,
    }).compile();
    return module.get<RedisConfigService>(RedisConfigService);
  };

  it("is defined", async () => {
    const service = await compileService(true);
    expect(service).toBeDefined();
  });

  describe("createCacheOptions", () => {
    it("keeps the legacy `store` and adds a Redis-backed `stores` entry", async () => {
      const service = await compileService(true);

      const options: any = service.createCacheOptions();

      expect(options.isGlobal).toBe(true);
      expect(options.store).toBeDefined();
      expect(Array.isArray(options.stores)).toBe(true);
      expect(options.stores).toHaveLength(1);
      expect(typeof options.stores[0].get).toBe("function");
    });

    it("omits `stores` and warns when REDIS_CLIENT is not available", async () => {
      const warn = jest.spyOn(Logger.prototype, "warn").mockImplementation(() => undefined);

      const service = await compileService(false);
      const options: any = service.createCacheOptions();

      expect(options.stores).toBeUndefined();
      expect(warn).toHaveBeenCalledTimes(1);
    });

    it("returns the configured ttl in milliseconds on the modern path", async () => {
      const service = await compileService(true);

      const options: any = service.createCacheOptions();

      expect(options.ttl).toBe(3600 * 1000);
      expect(options.host).toBeDefined();
      expect(typeof options.port).toBe("number");
    });

    it("returns the ttl in seconds when only the legacy v2 path is active", async () => {
      const service = await compileService(true);
      jest
        .spyOn(service as any, "isModernCacheManager")
        .mockReturnValue(false);

      expect(service.createCacheOptions().ttl).toBe(3600);
    });
  });

  describe("the Redis store exposed through `stores`", () => {
    let store: any;

    beforeEach(async () => {
      const service = await compileService(true);
      store = service.createCacheOptions().stores[0];
    });

    it("writes values with a millisecond PX ttl under the cache prefix", async () => {
      await store.set("my-key", "payload", 5000);

      expect(redisClient.set).toHaveBeenCalledWith(`${CACHE_KEY_PREFIX}my-key`, "payload", {
        PX: 5000,
      });
    });

    it("writes without a ttl when none is provided", async () => {
      await store.set("my-key", "payload");

      expect(redisClient.set).toHaveBeenCalledWith(
        `${CACHE_KEY_PREFIX}my-key`,
        "payload",
      );
      expect(redisClient.set).toHaveBeenCalledTimes(1);
    });

    it("serializes non-string values before writing", async () => {
      await store.set("my-key", { hello: "world" });

      expect(redisClient.set).toHaveBeenCalledWith(
        `${CACHE_KEY_PREFIX}my-key`,
        JSON.stringify({ hello: "world" }),
      );
    });

    it("reads values back and maps null to undefined", async () => {
      redisClient.get.mockResolvedValueOnce("stored");

      expect(await store.get("my-key")).toBe("stored");
      expect(redisClient.get).toHaveBeenCalledWith(`${CACHE_KEY_PREFIX}my-key`);

      redisClient.get.mockResolvedValueOnce(null);
      expect(await store.get("missing")).toBeUndefined();
    });

    it("reports whether a key was actually deleted", async () => {
      redisClient.del.mockResolvedValueOnce(1);
      expect(await store.delete("my-key")).toBe(true);

      redisClient.del.mockResolvedValueOnce(0);
      expect(await store.delete("my-key")).toBe(false);

      expect(redisClient.del).toHaveBeenCalledWith(`${CACHE_KEY_PREFIX}my-key`);
    });

    it("clear() deletes only prefixed keys", async () => {
      const client = makeRedisClient([
        `${CACHE_KEY_PREFIX}a`,
        `${CACHE_KEY_PREFIX}b`,
      ]);
      const service = await Test.createTestingModule({
        providers: [
          RedisConfigService,
          { provide: "REDIS_CLIENT", useValue: client },
        ],
      })
        .compile()
        .then((module) => module.get<RedisConfigService>(RedisConfigService));

      await service.createCacheOptions().stores[0].clear();

      expect(client.scanIterator).toHaveBeenCalledWith(
        expect.objectContaining({ MATCH: `${CACHE_KEY_PREFIX}*` }),
      );
      expect(client.del).toHaveBeenCalledWith([
        `${CACHE_KEY_PREFIX}a`,
        `${CACHE_KEY_PREFIX}b`,
      ]);
    });
  });
});

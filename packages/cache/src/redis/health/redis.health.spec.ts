import { Test, TestingModule } from "@nestjs/testing";
import { Logger } from "@nestjs/common";
import { RedisHealth } from "./redis.health";

describe("RedisHealth", () => {
  let health: RedisHealth;
  let redisClient: any;

  beforeEach(async () => {
    redisClient = {
      ping: jest.fn(),
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        RedisHealth,
        {
          provide: "REDIS_CLIENT",
          useValue: redisClient,
        },
      ],
    }).compile();

    health = module.get<RedisHealth>(RedisHealth);
  });

  it("should be defined", () => {
    expect(health).toBeDefined();
  });

  describe("onModuleInit", () => {
    it("should call ping and log success", async () => {
      redisClient.ping.mockResolvedValue("PONG");
      const logSpy = jest.spyOn(Logger.prototype, "log").mockImplementation();

      await health.onModuleInit();

      expect(redisClient.ping).toHaveBeenCalled();
      expect(logSpy).toHaveBeenCalledWith("Redis connection verified");
      logSpy.mockRestore();
    });

    it("should log error and exit process on failure", async () => {
      const error = new Error("Connection failed");
      redisClient.ping.mockRejectedValue(error);
      const errorSpy = jest
        .spyOn(Logger.prototype, "error")
        .mockImplementation();
      const processExitSpy = jest
        .spyOn(process, "exit")
        .mockImplementation(() => {
          throw new Error("process.exit called");
        });

      await expect(health.onModuleInit()).rejects.toThrow(
        "process.exit called",
      );

      expect(redisClient.ping).toHaveBeenCalled();
      expect(errorSpy).toHaveBeenCalledWith(
        "Redis health check failed",
        error.stack,
      );
      expect(processExitSpy).toHaveBeenCalledWith(1);

      errorSpy.mockRestore();
      processExitSpy.mockRestore();
    });
  });

  describe("check", () => {
    it("should return up status with latency when ping succeeds", async () => {
      redisClient.ping.mockResolvedValue("PONG");

      const status = await health.check();

      expect(status.status).toBe("up");
      expect(typeof status.latencyMs).toBe("number");
      expect(status.error).toBeUndefined();
    });

    it("should return down status with error when ping fails", async () => {
      redisClient.ping.mockRejectedValue(new Error("Redis unreachable"));

      const status = await health.check();

      expect(status.status).toBe("down");
      expect(typeof status.latencyMs).toBe("number");
      expect(status.error).toBe("Redis unreachable");
    });
  });
});

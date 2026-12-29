import test from "node:test";
import assert from "node:assert/strict";
import {
  isNexusaiServeCommand,
  requestSupervisedShutdown,
} from "@/lib/system/supervisedShutdown";

test("requestSupervisedShutdown signals the parent supervisor and does not kill the server", () => {
  const killed: number[] = [];
  const intents: number[] = [];
  const outcome = requestSupervisedShutdown({
    parentPid: 111,
    selfPid: 999,
    readPidFile: (service) => (service === "supervisor" ? 111 : 222),
    isPidRunning: (pid) => pid === 111,
    isSupervisorCommand: () => true,
    writeShutdownIntent: (pid) => intents.push(pid),
    killProcess: (pid) => killed.push(pid),
  });

  assert.equal(outcome, "supervisor");
  assert.deepEqual(killed, [111]);
  assert.deepEqual(intents, [999], "intent marker carries the child's own pid");
});

test("requestSupervisedShutdown ignores a supervisor pid that is not the parent", () => {
  const killed: number[] = [];
  const intents: number[] = [];
  const outcome = requestSupervisedShutdown({
    parentPid: 333,
    selfPid: 999,
    readPidFile: () => 111,
    isPidRunning: () => true,
    isSupervisorCommand: () => true,
    writeShutdownIntent: (pid) => intents.push(pid),
    killProcess: (pid) => killed.push(pid),
  });

  assert.equal(outcome, "none");
  assert.deepEqual(killed, []);
  // The intent marker is still written: the supervisor consumes it and exits
  // instead of restarting when the child then self-exits.
  assert.deepEqual(intents, [999]);
});

test("requestSupervisedShutdown ignores zero and negative pids", () => {
  for (const pid of [0, -5]) {
    const killed: number[] = [];
    const outcome = requestSupervisedShutdown({
      parentPid: pid,
      selfPid: 999,
      readPidFile: () => pid,
      isPidRunning: () => true,
      isSupervisorCommand: () => true,
      writeShutdownIntent: () => {},
      killProcess: (value) => killed.push(value),
    });
    assert.equal(outcome, "none");
    assert.deepEqual(killed, []);
  }
});

test("requestSupervisedShutdown ignores a parent whose command is not nexusai serve", () => {
  const killed: number[] = [];
  const outcome = requestSupervisedShutdown({
    parentPid: 111,
    selfPid: 999,
    readPidFile: () => 111,
    isPidRunning: () => true,
    isSupervisorCommand: () => false,
    writeShutdownIntent: () => {},
    killProcess: (pid) => killed.push(pid),
  });

  assert.equal(outcome, "none");
  assert.deepEqual(killed, []);
});

test("isNexusaiServeCommand accepts the default invocation without a subcommand", () => {
  // #16030 (P2): `serve` is the CLI default, so `nexusai` alone is supervised.
  assert.equal(isNexusaiServeCommand("node /usr/local/bin/nexusai"), true);
  assert.equal(isNexusaiServeCommand("node /usr/local/bin/nexusai serve"), true);
  assert.equal(isNexusaiServeCommand("node /usr/local/bin/nexusai serve --port 20128"), true);
});

test("isNexusaiServeCommand rejects other subcommands and non-nexusai parents", () => {
  assert.equal(isNexusaiServeCommand("node /usr/local/bin/nexusai stop"), false);
  assert.equal(isNexusaiServeCommand("node /usr/local/bin/nexusai doctor"), false);
  assert.equal(isNexusaiServeCommand("node /usr/local/bin/mynexusai serve"), false);
  assert.equal(isNexusaiServeCommand("node /app/server.js"), false);
  assert.equal(isNexusaiServeCommand(""), false);
});

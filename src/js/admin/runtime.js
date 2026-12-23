/**
 * Minimal CommonJS runtime used by the recovered admin modules.
 *
 * Each module keeps its original numeric ID so internal dependencies continue
 * to resolve exactly as they did in the distribution bundle.
 */
export function createRuntime(modules) {
  const cache = {};

  return function requireModule(moduleId) {
    if (cache[moduleId] !== undefined) {
      return cache[moduleId].exports;
    }

    const moduleInstance = { exports: {} };
    cache[moduleId] = moduleInstance;
    modules[moduleId].call(
      moduleInstance.exports,
      moduleInstance,
      moduleInstance.exports,
      requireModule,
    );

    return moduleInstance.exports;
  };
}

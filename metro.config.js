const { getDefaultConfig } = require("expo/metro-config");
const path = require("path");

const config = getDefaultConfig(__dirname);

// Configurar alias para módulos
config.resolver.alias = {
  uikit: path.resolve(__dirname, "uikit"),
  components: path.resolve(__dirname, "components"),
  utils: path.resolve(__dirname, "src/utils"),
  store: path.resolve(__dirname, "src/store"),
  context: path.resolve(__dirname, "src/context"),
  hooks: path.resolve(__dirname, "src/hooks"),
  assets: path.resolve(__dirname, "assets"),
  modules: path.resolve(__dirname, "modules"),
  types: path.resolve(__dirname, "types"),
  settings: path.resolve(__dirname, "settings"),
};

// Configurar límites de payload para evitar errores
config.server = {
  ...config.server,
  enhanceMiddleware: (middleware) => {
    return (req, res, next) => {
      // Aumentar límite de payload
      if (req.headers["content-type"]?.includes("application/json")) {
        req.headers["content-length"] = "50mb";
      }
      return middleware(req, res, next);
    };
  },
};

module.exports = config;

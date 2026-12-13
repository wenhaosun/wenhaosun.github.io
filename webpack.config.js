const { readFileSync } = require("fs");
const { resolve } = require("path");

const rxPaths = require("rxjs/_esm5/path-mapping");

const { BannerPlugin, EnvironmentPlugin } = require("webpack");

const { name: filename, version } = require("./package.json");

const banner = readFileSync(resolve("./_includes/header.txt"), "utf-8");

const flatten = [(a, x) => a.concat(x), []];

function envConfig(mode) {
  switch (mode) {
    case "production":
      return {
        plugins: [new BannerPlugin({ banner, raw: true }), new EnvironmentPlugin({ DEBUG: false })],
      };

    default:
      return {
        devtool: "source-map",
        plugins: [new EnvironmentPlugin({ DEBUG: true })],
      };
  }
}

module.exports = (_env, { mode }) => ({
  ...envConfig(mode),
  target: ["web", "es5"],
  entry: resolve("./_js/src/index.js"),
  output: {
    path: resolve("./assets/js"),
    filename: `${filename}-${version}.js`,
  },
  module: {
    rules: [
      {
        test: /(\.jsx|\.js)$/,
        loader: "babel-loader",
        options: {
          presets: [["@babel/preset-env", { modules: false }]],
          babelrc: false,
        },
      },
    ],
  },
  resolve: {
    modules: [
      resolve("./_js"),
      resolve("./node_modules"),
      process.env.NODE_PATH ? resolve(process.env.NODE_PATH) : [],
    ].reduce(...flatten),
    extensions: [".json", ".js"],
    symlinks: true,
    alias: rxPaths(),
  },
});

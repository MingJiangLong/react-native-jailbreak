"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var react_native_1 = require("react-native");
var Jailbreak = react_native_1.NativeModules.Jailbreak;
function check() {
    if (react_native_1.Platform.OS === "ios")
        return Jailbreak.check();
    return Promise.resolve(false);
}
exports.default = { check: check };

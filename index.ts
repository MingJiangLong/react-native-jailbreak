import { NativeModules, Platform } from 'react-native';
type JailbreakType = {
  check(): Promise<boolean>;
};

const { Jailbreak } = NativeModules;

function check(): Promise<boolean> {
  if (Platform.OS === "ios") return Jailbreak.check();
  return Promise.resolve(false)
}
export default { check } as JailbreakType;

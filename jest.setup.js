// Import the gesture handler setup file
import 'react-native-gesture-handler/jestSetup';

// Mock InteractionManager
jest.mock('react-native/Libraries/Interaction/InteractionManager', () => ({
  ...jest.requireActual('react-native/Libraries/Interaction/InteractionManager'),
  runAfterInteractions: (callback) => {
    callback();
    return {
        then: (onfulfilled) => Promise.resolve(onfulfilled()),
        done: () => {},
        cancel: () => {},
    };
  },
  createInteractionHandle: () => 1,
  clearInteractionHandle: () => {},
}));

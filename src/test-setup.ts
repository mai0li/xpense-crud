// Global test setup
import 'reflect-metadata';

// Set test timeout
jest.setTimeout(30000);

// Mock console methods to reduce noise in tests
global.console = {
  ...console,
  // Uncomment to ignore specific console methods
  // warn: jest.fn(),
  // error: jest.fn(),
};

import { theme } from './theme';

describe('theme', () => {
  it('should export a valid MUI theme', () => {
    expect(theme).toBeDefined();
    expect(theme.palette).toBeDefined();
    expect(theme.typography).toBeDefined();
    expect(theme.components).toBeDefined();
  });

  it('should have primary color defined', () => {
    expect(theme.palette.primary.main).toBe('#1976d2');
  });

  it('should have custom typography', () => {
    expect(theme.typography.fontFamily).toBeDefined();
  });
});


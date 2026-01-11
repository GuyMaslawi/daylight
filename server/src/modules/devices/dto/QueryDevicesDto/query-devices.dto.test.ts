import { QueryDevicesSchema } from './query-devices.dto';

describe('QueryDevicesDto', () => {
  it('should validate with valid data', () => {
    const validData = {
      page: '1',
      limit: '20',
      search: 'test',
      sortBy: 'ip',
      sortOrder: 'asc',
    };

    const result = QueryDevicesSchema.safeParse(validData);
    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.page).toBe(1);
      expect(result.data.limit).toBe(20);
      expect(result.data.search).toBe('test');
    }
  });

  it('should validate with empty object', () => {
    const result = QueryDevicesSchema.safeParse({});
    expect(result.success).toBe(true);
  });

  it('should fail with invalid page', () => {
    const invalidData = {
      page: '-1',
    };

    const result = QueryDevicesSchema.safeParse(invalidData);
    expect(result.success).toBe(false);
  });

  it('should fail with limit over 100', () => {
    const invalidData = {
      limit: '200',
    };

    const result = QueryDevicesSchema.safeParse(invalidData);
    expect(result.success).toBe(false);
  });

  it('should fail with invalid sortOrder', () => {
    const invalidData = {
      sortOrder: 'invalid',
    };

    const result = QueryDevicesSchema.safeParse(invalidData);
    expect(result.success).toBe(false);
  });
});

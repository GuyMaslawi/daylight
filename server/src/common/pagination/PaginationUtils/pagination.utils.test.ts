import { PaginationUtils, PaginationOptions, PaginatedResponse } from './pagination.utils';

describe('PaginationUtils', () => {
  describe('parsePaginationOptions', () => {
    it('should parse valid pagination options', () => {
      const result = PaginationUtils.parsePaginationOptions(2, 10);
      expect(result).toEqual({
        page: 2,
        limit: 10,
        skip: 10,
      });
    });

    it('should default to page 1 and limit 20', () => {
      const result = PaginationUtils.parsePaginationOptions();
      expect(result).toEqual({
        page: 1,
        limit: 20,
        skip: 0,
      });
    });

    it('should cap limit at 100', () => {
      const result = PaginationUtils.parsePaginationOptions(1, 200);
      expect(result.limit).toBe(100);
    });

    it('should handle invalid page numbers', () => {
      const result = PaginationUtils.parsePaginationOptions(-1, 10);
      expect(result.page).toBe(1);
    });

    it('should calculate skip correctly', () => {
      const result = PaginationUtils.parsePaginationOptions(3, 25);
      expect(result.skip).toBe(50);
    });
  });

  describe('buildPaginatedResponse', () => {
    it('should build paginated response correctly', () => {
      const data = [{ id: 1 }, { id: 2 }];
      const result = PaginationUtils.buildPaginatedResponse(data, 50, 2, 20);

      expect(result).toEqual({
        data,
        total: 50,
        page: 2,
        limit: 20,
        totalPages: 3,
      });
    });

    it('should calculate totalPages correctly', () => {
      const result = PaginationUtils.buildPaginatedResponse([], 100, 1, 20);
      expect(result.totalPages).toBe(5);
    });

    it('should handle single page', () => {
      const result = PaginationUtils.buildPaginatedResponse([], 10, 1, 20);
      expect(result.totalPages).toBe(1);
    });
  });
});


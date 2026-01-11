import { describe, it, expect } from 'vitest';
import type { BaseEntity, PaginatedResponse, DialogProps } from './Common.types';

describe('Common.types', () => {
  it('should export BaseEntity type', () => {
    const entity: BaseEntity = {
      _id: '123',
      createdAt: '2024-01-01',
      updatedAt: '2024-01-01',
    };
    expect(entity._id).toBe('123');
  });

  it('should export PaginatedResponse type', () => {
    const response: PaginatedResponse<string> = {
      data: ['a', 'b'],
      total: 2,
      page: 1,
      limit: 10,
      totalPages: 1,
    };
    expect(response.data.length).toBe(2);
  });

  it('should export DialogProps type', () => {
    const props: DialogProps = {
      open: true,
      onClose: () => {},
    };
    expect(props.open).toBe(true);
  });
});


import { BadRequestException } from '@nestjs/common';
import { ZodValidationPipe } from './zod-validation.pipe';
import { z } from 'zod';

describe('ZodValidationPipe', () => {
  const schema = z.object({
    name: z.string().min(1),
    age: z.number().int().positive(),
  });

  it('should validate and transform valid data', () => {
    const pipe = new ZodValidationPipe(schema);
    const value = { name: 'Test', age: 25 };

    const result = pipe.transform(value, { type: 'body' } as any);
    expect(result).toEqual(value);
  });

  it('should throw BadRequestException for invalid data', () => {
    const pipe = new ZodValidationPipe(schema);
    const value = { name: '', age: -5 };

    expect(() => pipe.transform(value, { type: 'body' } as any)).toThrow(
      BadRequestException,
    );
  });
});


import { Test, TestingModule } from '@nestjs/testing';
import { ProductService } from './product.service';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Product } from './product.entity';
import { Repository } from 'typeorm';

describe('ProductService', () => {
  let service: ProductService;
  let repo: Repository<Product>; 

  const mockRepo = {
    create: jest.fn(),
    save: jest.fn(),
    find: jest.fn(),
    findOne: jest.fn(),
    remove: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        ProductService,
        {
          provide: getRepositoryToken(Product),
          useValue: mockRepo,
        },
      ],
    }).compile();

    service = module.get<ProductService>(ProductService);
    repo = module.get<Repository<Product>>(getRepositoryToken(Product));
  });

  it('create product', async () => {
    const dto = { title: 'Phone', price: 1000 };
    mockRepo.create.mockReturnValue(dto);
    mockRepo.save.mockResolvedValue({ id: 1, ...dto });

    const result = await service.create(dto);

    expect(result).toEqual({ id: 1, title: 'Phone', price: 1000 });
  });

  it('find all products', async () => {
    mockRepo.find.mockResolvedValue([{ id: 1, title: 'Phone', price: 1000 }]);

    const result = await service.findAll();
    expect(result.length).toBe(1);
  });

  it('find one product', async () => {
    mockRepo.findOne.mockResolvedValue({ id: 1, title: 'Phone', price: 1000 });

    const res = await service.findOne(1);
    expect(res.id).toBe(1);
  });
});

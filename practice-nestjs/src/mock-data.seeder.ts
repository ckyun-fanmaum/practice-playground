import { Injectable, OnApplicationBootstrap } from '@nestjs/common';
import { PrismaService } from './prisma/prisma.service.js';

const mockups = [
  {
    name: 'A',
    ownerId: 'user-1',
    assigneeId: 'some-1',
    todos: ['a', 'a2', 'a3'],
  },
  { name: 'B', ownerId: 'user-2', assigneeId: 'some-2', todos: ['b', 'b2'] },
  { name: 'C', ownerId: 'user-3', assigneeId: 'some-1', todos: ['c'] },
];

@Injectable()
export class MockDataSeeder implements OnApplicationBootstrap {
  constructor(private readonly prisma: PrismaService) {}

  async onApplicationBootstrap() {
    if (process.env.RESET_MOCK_DATA !== 'true') {
      return;
    }

    const url = new URL(process.env.DATABASE_URL ?? '');
    const local = ['localhost', '127.0.0.1'].includes(url.hostname);

    if (!local || url.pathname !== '/practice_nestjs') {
      throw new Error(
        'mockup data reset operates only at local practice_nestjs db',
      );
    }

    await this.prisma.$transaction(async (tx) => {
      await tx.project.deleteMany();

      for (const { name, ownerId, assigneeId, todos } of mockups) {
        await tx.project.create({
          data: {
            name,
            description: `desc ${name}`,
            ownerId,
            todos: {
              create: todos.map((suffix) => ({
                title: `todo ${suffix}`,
                description: `desc ${suffix}`,
                assigneeId,
              })),
            },
          },
        });
      }
    });
  }
}

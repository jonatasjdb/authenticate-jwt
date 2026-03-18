import type { Prisma } from "@/generated/prisma/client";
import { prisma } from "@/lib/prisma";
import type UsersRepository from "../users-repository";

export class PrismaUsersRepository implements UsersRepository {
	async findyByEmail(email: string) {
		return await prisma.user.findUnique({
			where: {
				email,
			},
		});
	}
	async create(data: Prisma.UserCreateInput) {
		return await prisma.user.create({
			data,
		});
	}
}

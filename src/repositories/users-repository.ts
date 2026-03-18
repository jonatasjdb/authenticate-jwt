import type { Prisma, User } from "@/generated/prisma/client";

export default interface UsersRepository {
	create(data: Prisma.UserCreateInput): Promise<User>;
	findyByEmail(email: string): Promise<User | null>;
}

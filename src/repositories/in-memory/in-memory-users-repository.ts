import type { User } from "@/generated/prisma/client";
import type { UserCreateInput } from "@/generated/prisma/models";
import type UsersRepository from "../users-repository";

export class InMemoryUsersRepository implements UsersRepository {
	private items: User[] = [];

	async create(data: UserCreateInput) {
		const user = {
			name: data.name,
			id: 1,
			email: data.email,
			password: data.password,
			createdAt: new Date(),
		};

		this.items.push(user);

		return user;
	}
	async findyByEmail(email: string): Promise<User | null> {
		const user = this.items.find((item) => item.email === email);

		if (!user) {
			return null;
		}

		return user;
	}
}

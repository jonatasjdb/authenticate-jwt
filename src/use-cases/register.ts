import { hash } from "bcryptjs";
import type { User } from "@/generated/prisma/client";
import type UsersRepository from "@/repositories/users-repository";
import UserAlreadyExistsError from "./errors/user-already-exists-error";

interface RegisterUseCaseRequest {
	name: string;
	email: string;
	password: string;
}

interface RegisterUseCaseResponse {
	user: User;
}

export default class RegisterUseCase {
	constructor(private usersRepository: UsersRepository) {}

	async execute({
		name,
		email,
		password,
	}: RegisterUseCaseRequest): Promise<RegisterUseCaseResponse> {
		const userWithSameEmail = await this.usersRepository.findyByEmail(email);

		if (userWithSameEmail) {
			throw new UserAlreadyExistsError();
		}

		const user = await this.usersRepository.create({
			name,
			email,
			password: await hash(password, 6),
		});

		return { user };
	}
}

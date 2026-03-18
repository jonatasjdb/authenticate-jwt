import { compare } from "bcryptjs";
import { prisma } from "@/lib/prisma";
import type UsersRepository from "@/repositories/users-repository";
import UserAlreadyExistsError from "./errors/user-already-exists-error";
import UserNotExistsError from "./errors/user-not-exists-error";

interface AuthenticateUseCaseRequest {
	email: string;
	password: string;
}

export default class AuthenticateUseCase {
	constructor(private usersRepository: UsersRepository) {}

	async execute({ email, password }: AuthenticateUseCaseRequest) {
		// Conferir se e-mail existe
		const user = await this.usersRepository.findyByEmail(email);

		if (!user) {
			throw new UserNotExistsError();
		}

		// Conferir Hash
		const isPasswordCorrectlyHashed = compare(password, user.password);

        if(!isPasswordCorrectlyHashed) {
            throw new UserNotExistsError()
        }

        return { user }
	}
}

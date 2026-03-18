import { compare } from "bcryptjs";
import { describe, expect, it } from "vitest";
import { InMemoryUsersRepository } from "@/repositories/in-memory/in-memory-users-repository";
import UserAlreadyExistsError from "./errors/user-already-exists-error";
import RegisterUseCase from "./register";

describe("Register Use Case", () => {
	it("should hash user password upon regitration", async () => {
		const inMemoryUsersRepository = new InMemoryUsersRepository();
		const sut = new RegisterUseCase(inMemoryUsersRepository);

		const { user } = await sut.execute({
			name: "jonatas",
			email: "jonatasjdb@gmail.com",
			password: "123456",
		});

		const isPasswordCorrectlyHashed = await compare("123456", user.password);

		expect(isPasswordCorrectlyHashed).toBe(true);
	});

	it("should not be register user with e-mail already exists", async () => {
		const inMemoryUsersRepository = new InMemoryUsersRepository();
		const sut = new RegisterUseCase(inMemoryUsersRepository);

		await sut.execute({
			name: "jonatas",
			email: "jonatasjdb@gmail.com",
			password: "123456",
		});

		await expect(
			sut.execute({
				name: "jonatas",
				email: "jonatasjdb@gmail.com",
				password: "123456",
			}),
		).rejects.toBeInstanceOf(UserAlreadyExistsError);
	});
});

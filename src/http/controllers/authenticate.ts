import type { FastifyReply, FastifyRequest } from "fastify";
import z from "zod";
import UserNotExistsError from "@/use-cases/errors/user-not-exists-error";
import { makeAuthenticateUseCase } from "@/use-cases/factories/make-authenticate-use-case";

export async function authenticate(
	request: FastifyRequest,
	reply: FastifyReply,
) {
	const authenticateBodySchema = z.object({
		email: z.string(),
		password: z.string(),
	});

	const { email, password } = authenticateBodySchema.parse(request.body);

	try {
		const authenticateUseCase = makeAuthenticateUseCase();

		const { user } = await authenticateUseCase.execute({
			email,
			password,
		});

		const token = await reply.jwtSign({
			sign: {
				sub: user.id,
			},
		});

		const refreshToken = await reply.jwtSign({
			sign: {
				sub: user.id,
				expiresIn: "7d",
			},
		});

		return reply
			.setCookie("refreshToken", refreshToken, {
				path: "/",
				secure: true, //https
				sameSite: true,
				httpOnly: true, // Não será possível acessar pelo frontend
			})
			.status(200)
			.send({ token });
	} catch (error) {
		if (error instanceof UserNotExistsError) {
			return reply.status(400).send({ mesage: error.message });
		}

		throw error;
	}
}

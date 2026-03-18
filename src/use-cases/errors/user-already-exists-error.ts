export default class UserAlreadyExistsError extends Error {
    constructor() {
        super("E-mail already exists.")
    }
}
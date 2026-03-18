export default class UserNotExistsError extends Error {
    constructor() {
        super("User not exists.")
    }
}
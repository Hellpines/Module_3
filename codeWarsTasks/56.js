function validate(username, password) {
    const trimmedUsername = username.trim();
    const trimmedPassword = password.trim();

    if (trimmedUsername.length > 12) {
        throw ERRORS.usernameTooLong(trimmedUsername);
    }

    else if (trimmedUsername.length < 1) {
        throw ERRORS.usernameTooShort(trimmedUsername);
    }

    else if (/[(){}\[\]|;:'"\/?,.<>~=+\-&*\$%^@!]/.test(trimmedUsername)) {
        throw ERRORS.usernameInvalidCharacters(trimmedUsername);
    }

    else if (trimmedPassword.length > 24) {
        throw ERRORS.passwordTooLong(trimmedPassword);
    }

    else if (trimmedPassword.length < 8) {
        throw ERRORS.passwordTooShort(trimmedPassword);
    }

    else if (!/^[a-zA-Z0-9;:?.,<>~*^%$ @!_]+$/.test(trimmedPassword)) {
        throw ERRORS.passwordInvalidCharacters(trimmedPassword);
    }

    else if (!/[A-Z]/.test(trimmedPassword)) {
        throw ERRORS.passwordNoCapital(trimmedPassword);
    }

    else if (!/[0-9]/.test(trimmedPassword)) {
        throw ERRORS.passwordNoNumber(trimmedPassword);
    }

    if (trimmedPassword.includes(trimmedUsername)) {
        throw ERRORS.passwordContainsUsername(password, trimmedUsername);
    }

    return true;
}
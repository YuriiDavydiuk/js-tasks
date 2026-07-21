class Client {
  #login;
  #email;
  constructor(params) {
    this.#login = params.login;
    this.#email = params.email;
  }

  get login() {
    return this.#login;
  }
  get email() {
    return this.#email;
  }

  set login(newLogin) {
    this.#login = newLogin;
  }
  set email(newEmail) {
    this.#email = newEmail;
  }
}

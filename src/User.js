class User {
  constructor(name, email, age) {
    this.name = name;
    this.email = email;
    this.age = age;
  }

  getInfo() {
    return `${this.name} (${this.email}), ${this.age} tahun`;
  }

  isAdult() {
    return this.age >= 18;
  }

  updateEmail(newEmail) {
    if (!newEmail || !newEmail.includes('@')) {
      throw new Error('Email tidak valid');
    }

    this.email = newEmail;
  }
}

module.exports = User;

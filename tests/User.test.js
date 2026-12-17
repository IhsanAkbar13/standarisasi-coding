const User = require('../src/User');

describe('User', () => {
  let user;

  beforeEach(() => {
    user = new User('Ihsan', 'ihsan@gmail.com', 21);
  });

  // Pengujian constructor
  test('should create user with correct properties', () => {
    expect(user.name).toBe('Ihsan');
    expect(user.email).toBe('ihsan@gmail.com');
    expect(user.age).toBe(21);
  });

  // Pengujian getInfo
  test('should return formatted user information', () => {
    expect(user.getInfo()).toBe(
      'Ihsan (ihsan@gmail.com), 21 tahun'
    );
  });

  // Pengujian isAdult
  test('should return true when user is 18 or older', () => {
    expect(user.isAdult()).toBe(true);
  });

  test('should return false when user is under 18', () => {
    const teenager = new User('Andi', 'andi@gmail.com', 17);

    expect(teenager.isAdult()).toBe(false);
  });

  // Pengujian updateEmail
  test('should update email with valid email', () => {
    user.updateEmail('baru@gmail.com');

    expect(user.email).toBe('baru@gmail.com');
  });

  test('should throw error when email is empty', () => {
    expect(() => user.updateEmail('')).toThrow(
      'Email tidak valid'
    );
  });

  test('should throw error when email is null', () => {
    expect(() => user.updateEmail(null)).toThrow(
      'Email tidak valid'
    );
  });

  test('should throw error when email has no @ symbol', () => {
    expect(() => user.updateEmail('ihsangmail.com')).toThrow(
      'Email tidak valid'
    );
  });

  test('should not change email when update fails', () => {
    expect(() => user.updateEmail('email-salah')).toThrow();

    expect(user.email).toBe('ihsan@gmail.com');
  });
});
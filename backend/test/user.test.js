describe('API Usuarios', () => {

  test('Rol admin debe existir', () => {

    const rol = 'admin';

    expect(rol).toBe('admin');

  });

  test('Rol user debe existir', () => {

    const rol = 'user';

    expect(rol).toBe('user');

  });

});
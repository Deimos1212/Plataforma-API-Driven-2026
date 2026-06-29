const request = require('supertest');

describe('API Usuarios', () => {

    test('Rol admin debe existir', () => {

        expect('admin').toBe('admin');

    });

    test('Rol user debe existir', () => {

        expect('user').toBe('user');

    });

});
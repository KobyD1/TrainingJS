describe('Name of the Test Suite', () => {
    let user;

    beforeEach(() => {
        user = {
            id: 1,
            name: 'Test User',
            isAdmin: false,
        };
    });

    afterEach(()=>{
        console.log(user);

    })

    beforeAll(()=>{

        console.log("**** start user test ****");

    })

    test('user should not be an admin by default', () => {
        expect(user.isAdmin).toBe(false);
    });

    test('should be able to change user name', () => {
        user.name = 'New Name';
        expect(user.name).toBe('New Name');
    });

    test('user name is still "Test User" in a new test', () => {
        expect(user.name).toBe('Test User');
    });
});
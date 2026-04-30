import { User } from "./user.class";
import { UsersLogic } from "./usersLogic";
import { UsersRepository } from "./usersRepository";

describe('usersLogic', () => {
  const testUsers = [
    {
      nombre: 'Juan',
      apellido: 'Perez',
      edad: 20
    },
    {
      nombre: 'Pedro',
      apellido: 'Gomez',
      edad: 40
    }
  ];

  class MockUserRepository implements UsersRepository {
    async getUsersFromFile() {
      return testUsers;
    }
  }

  it('test the olderThan function', async () => {
    const logic = new UsersLogic(new MockUserRepository());
    const result = await logic.getUsersOlderThan(30);
    expect(result).toHaveLength(1);
    expect(result[0].nombre).toBe('Pedro')
  })

})
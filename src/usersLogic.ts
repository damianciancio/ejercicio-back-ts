import { UsersRepository } from "./usersRepository";

export class UsersLogic {
  private usersRepo: UsersRepository;

  constructor(usersRepo: UsersRepository) {
    this.usersRepo = usersRepo;
  }

  async getUsersOlderThan(minAge: number) {
    const users = await this.usersRepo.getUsersFromFile();
    return users.filter((u) => u.edad >= minAge);
  }


}
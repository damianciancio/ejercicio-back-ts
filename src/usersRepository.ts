import { User } from "./user.class";

export interface UsersRepository {
  getUsersFromFile: () => Promise<User[]>
}
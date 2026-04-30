import { calcularEdad } from "../calcularEdad.js";
import { User } from "../user.class.js";
import { UsersRepository } from "../usersRepository.js";
import { readFile } from 'fs/promises'

export class UserCsvRepository implements UsersRepository {
  async getUsersFromFile() {
    const contenido = await readFile('files/users.csv', 'utf-8');
    const lineas = contenido.split('\n') as string[];

    return lineas.slice(1).map((l: string) => {
      const [nombre, apellido, fechaNac] = l.split(',');
      const edad = calcularEdad(new Date(fechaNac));
      return new User(nombre, apellido, edad);
    })
  }
}
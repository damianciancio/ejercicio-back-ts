import { calcularEdad } from "../calcularEdad.js";
import { User } from "../user.class.js";
import { UsersRepository } from "../usersRepository.js";

import { readFile } from 'fs/promises'

export class UserTxtRepository implements UsersRepository {
  async getUsersFromFile() {
    const contenido = await readFile('files/users.txt', 'utf-8');
    const lineas = contenido.split('\n');

    return lineas.map((l: string) => {
      const [apellido, nombre, _sexo, fechaNac] = l.split('|');
      const edad = calcularEdad(new Date(fechaNac));
      return new User(nombre, apellido, edad);
    })
  }
}
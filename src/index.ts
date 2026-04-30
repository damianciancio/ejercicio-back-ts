import { UserCsvRepository } from "./repos/usersRepositoryCsv.js";
import { UserTxtRepository } from "./repos/usersRepositoryTxt.js";
import { User } from "./user.class.js";
import { UsersLogic } from "./usersLogic.js";
import { UsersRepository } from "./usersRepository.js";

console.log(process.argv)

let mode = process.argv[2];

if (!mode) {
  throw new Error('debes especificar el modo con "node dist/main.js csv" o "node dist/main.js txt"')
}

mode = mode.trim();

if (!['csv', 'txt'].includes(mode)) {
  throw new Error('debes especificar el modo con "node dist/main.js csv" o "node dist/main.js txt"')
}

console.log(`Listando usuarios desde ${mode}...`);

// Llamada a listUsers...

const listUsers = async (users: User[]) => {
  users.forEach((u) => {
    console.log(`El usuario ${u.nombre} ${u.apellido} tiene ${u.edad} años`)
  });
}

let repo : UsersRepository;
if (mode === 'csv') {
  repo = new UserCsvRepository();
} else {
  repo = new UserTxtRepository();
}

const usersLogic = new UsersLogic(repo);
usersLogic.getUsersOlderThan(35)
  .then(users => listUsers(users));
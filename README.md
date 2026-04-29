## Ejercitación de Node.js + Typescript

Realizar un proyecto en Node.js y Typescript que permita leer usuarios desde dos fuentes diferentes y mostrar un listado de:

- Nombre y Apellido
- Edad

por consola.

### Requisitos

Debe existir una función `listUsers` que reciba por parámetro un objeto de interfaz "UsersRepository" que tendrá la siguiente definición:

```typescript
class User {
  nombre: string;
  apellido: string;
  edad: number;
}

interface UsersRepository {
  getUsersFromFile: (): Promise<User[]>;
}
```

En src/repos deberán existir dos clases que implementen dicha interfaz una para leer del csv y otra para el txt.

Se deberá usar la clase correspondiente dependiendo del parámetro que se envía por consola. Las clases deberán ser intercambiables.

Los archivos deben ser leídos de forma asíncrona

### Comandos por consola

Listar usuarios desde csv:

`node dist/index.js csv`

Listar usuarios desde txt:

`node dist/index.js txt`

### Desarrollo

Mientras van desarrollando, puede llegar a ser engorroso tener que compilar el proyecto cada vez para ejecutar el script.

Pueden ejecutar el proyecto en modo dev para que ante cada cambio en el repo ejecute nuevamente el script. Los comandos son:

`pnpm run start:dev:csv`

`pnpm run start:dev:txt`

Respectivamente.

### Argumentos de la consola

En el archivo index.ts les dejé preparada la forma de tomar dichos parámetros.

Recuerden que tienen que haber visto los videos hasta Typescript para poder realizar el ejercicio.

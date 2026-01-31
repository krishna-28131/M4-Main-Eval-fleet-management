# User Model

Represents a user in the system.

```ts
export interface User {
  id: string;              // Unique identifier
  name: string;            // Full name of the user
  email: string;           // Email address
  passwordHash: string;    // Hashed password
  createdAt: Date;         // Account creation date
  updatedAt?: Date;        // Optional last update
}

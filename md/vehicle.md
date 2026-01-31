# Vehicle Model

Represents a vehicle owned by a user.

```ts
export interface Vehicle {
  id: string;              // Unique identifier
  ownerId: string;         // Reference to the User who owns the vehicle
  make: string;            // Vehicle manufacturer (e.g., Toyota)
  model: string;           // Vehicle model (e.g., Camry)
  year: number;            // Year of manufacture
  licensePlate: string;    // Vehicle license plate
  createdAt: Date;         // Record creation date
  updatedAt?: Date;        // Optional last update
}

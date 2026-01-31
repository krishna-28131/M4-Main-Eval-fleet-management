# Trip Model

Represents a trip or ride taken using a vehicle.

```ts
export interface Trip {
  id: string;              // Unique identifier
  vehicleId: string;       // Reference to the Vehicle used
  userId: string;          // Reference to the User taking the trip
  startLocation: string;   // Trip start location
  endLocation: string;     // Trip end location
  startTime: Date;         // Trip start time
  endTime?: Date;          // Optional end time if trip is ongoing
  distanceKm?: number;     // Optional trip distance in kilometers
  createdAt: Date;         // Record creation date
  updatedAt?: Date;        // Optional last update
}

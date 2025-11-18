## 1. What are some differences between interfaces and types in TypeScript?
### Types
- Type aliases can define for non-primitive types - object array and also primitive types, union types, intersection types, and mapped types.
- Types can be used to create new types by transforming the properties of existing types.
- Classes cannot directly implement a type alias in the same way they can an interface.
### Interfaces
- Interfaces are designed to define the "contract" for objects, specifying the properties and methods an object must have.
- Multiple interfaces with the same name are automatically merged by TypeScript. This is useful for adding properties to global objects or external library types.
- Classes can implement interfaces, ensuring that the class adheres to the specified structure.

## 2. What is the use of the keyof keyword in TypeScript? Provide an example.
The keyof keyword is a type operator that takes an object type and produces a union of its string or numeric literal keys. It is used to extract the names of properties within an object type.
```typescript
interface User {
  id: number;
  name: string;
  email: string;
}
type UserKeys = keyof User; // Type is 'id' | 'name' | 'email'

function getPropertyValue<T, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key];
}

const user: User = {
  id: 1,
  name: "Alice",
  email: "alice@example.com",
};

// Valid usage:
const userName = getPropertyValue(user, "name"); // userName is of type string
console.log(userName); // Output: Alice
```

## 3. Explain the difference between any, unknown, and never types in TypeScript.

### any:
The any type essentially opts out of type checking for a variable. We can assign a value of any type to an any variable, and can access any property or call any method on an any variable without TypeScript raising a type error.

### unknown:
unknown is a type-safe counterpart to any. While we can assign any value to an unknown variable, cannot directly access its properties or call its methods without first narrowing its type.
To interact with an unknown variable, you must use type guards (e.g., typeof, instanceof, custom type guards) to determine its actual type.
### never:
The never type represents a value that will never occur. It is typically the return type of functions that always throw an exception, or functions that never return (e.g., an infinite loop).

## 4. What is the use of enums in TypeScript? Provide an example of a numeric and string enum.
Enums (enumerations) provide a way to define a set of named constants. They enhance code readability, maintainability, and type to represent a fixed set of values with meaningful, symbolic names instead of using raw numbers or strings. 
```typescript
enum UserRole {
  Admin = "ADMIN",
  Editor = "EDITOR",
  Viewer = "VIEWER"
}

let currentUserRole: UserRole = UserRole.Admin;
console.log(currentUserRole); // Output: "ADMIN"

if (currentUserRole === UserRole.Admin) {
  console.log("Welcome, Administrator!");
}
```
```typescript
enum OrderStatus {
  Pending, // Value is 0
  Processing, // Value is 1
  Shipped, // Value is 2
  Delivered, // Value is 3
  Cancelled = 99 // Explicitly assigned value
}

let currentOrder: OrderStatus = OrderStatus.Processing;
console.log(currentOrder); // Output: 1

let cancelledOrder: OrderStatus = OrderStatus.Cancelled;
console.log(cancelledOrder); // Output: 99
```


## 5. Provide an example of using union and intersection types in TypeScript.
### Union Type
```typescript
type Status = "pending" | "success" | "error";

let currentStatus: Status;
currentStatus = "pending"; 
currentStatus = "success";
currentStatus = "failed"; // Error: Type '"failed"' is not assignable to type 'Status'.
```

### Intersection Type
```typescript
interface HasName {
  name: string;
}

interface HasAge {
  age: number;
}

type Person = HasName & HasAge;

const user: Person = {
  name: "Alice",
  age: 30,
};

// const incompleteUser: Person = { name: "Bob" }; // Error: Property 'age' is missing in type '{ name: string; }' but required in type 'Person'.

```
# How Pick and Omit create specialized interfaces and keeps our code DRY!

## Introduction

As we advance in the programming field, one principle that we frequently hear is DRY (Don't Repeat Yourself). Writing the same code multiple times makes applications harder to maintain and more likely to have bugs.

TypeScript provides several utility types that help us write cleaner and more maintainable code. `Pick` and `Omit` are the most useful ones among them. Instead of creating multiple interfaces with repeated properties, these utility types let us make specialized slices of an existing interface.

I will explain how Pick and Omit prevent code duplication and keep our code DRY in this blog.

## How Pick works and prevent code duplication

Let's address the problem first 'Repeating Similar Interfaces'. Imagine we're building a doctor appointment application. We have a interface representing users.

```TypeScript
interface User {
    id: string;
    name: string;
    email: string;
    password: string;
    role: string;
}
```

Now suppose we need another interface for displaying a user's profile. Then we will end up repeating several properties.

```TypeScript
interface UserProfile {
    id: string;
    name: string;
    email: string;
}
```

This works, but it introduces duplication. This violates DRY principle.

To solve this problem here we can use Pick utility type. It creates a new type by selecting only the properties we need from the existing interface. So we don't need to create another interface like `UserProfile`. We can use the existing one - `User` interface. We can define type UserProfile using `Pick<type, keys>`

```TypeScript
type UserProfile = Pick<User, "id" | "name" | "email">;
```

So, instead of rewriting properties, we can pick only the properties we need from the User interface. This reduces duplication by reusing an existing interface instead of creating new one.

## Creating Specialized Types with Omit

Sometimes we need almost every property except one or two. Instead of listing everything we can use Omit. We can use the same User interface this time with Omit:

```TypeScript
type UserProfile = Omit<User, "password">;
```

This is going to select all the properties except password. If we want to create a new type that excludes sensitive settings, like the user's password visibility. We can use Omit to achieve this.

## How Pick and Omit keeps code DRY

- Pick and Omit prevent code duplication by deriving new types directly from a single master interface

- Instead of rewriting properties defines property's name and type exactly once

- Changing a property type in the master interface immediately updates all derived slices

- We can avoid errors while copying and pasting fields between files

## Conclusion

Pick and Omit both types are powerful features that helps write cleaner and more maintainable code. Rather than creating multiple interfaces with repeated properties, they allow us to generate specialized "slices" from a master interface.

Pick selects only the properties we need, while Omit removes the properties we don't want. This is how they prevent duplication and ensure that our code follows the DRY principle.

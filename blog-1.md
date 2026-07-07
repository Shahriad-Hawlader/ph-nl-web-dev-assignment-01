# Why is 'any' labeled a 'type safety hole'? Why is unknown the safer choice? And Type Narrowing concept in TypeScript

## Introduction

Let's start by getting back to Javascript, where the default type is “any”, which means that a value can be of any type. However, the main goal of adopting TypeScript is to avoid the "any" type since it goes against the main purpose of TypeScript, which is to provide type safety and remove the ambiguity present in JavaScript's default behavior.

In TypeScript 'any' and 'unknown' are two types that often confuse beginners. Both can store any kind of value, yet they act somewhat differently. I'll discuss why any is referred to as a type safety hole, why unknown is a safer option, and how type narrowing enables us to deal with unknown values safely in this blog.

## Type 'any' and why it is called 'type safety hole'

Any is probably one of the simplest types. That’s because it just disables any type checking on the values that we assign the type any to. Let's add a code snippet to make it more easier to grasp:

```TypeScript
let value: any = 23;

value.toFixed(0);
value.toLowerCase();
value.map(value);
value.name;
```

In this example we created this value variable of any type and then we can see that we can treat it as many different types of values. We can treat it as a number, as a string, an array, we can even treat it as an object. Well, only in case of `value.toFixed(0)` it is supposed to work without any error.

However, in all of these cases TypeScript will not throw any errors but will crash at runtime. So 'any' just disables type checking for those values which makes our code less safe. Therefore, that is why `any` is labeled a `type safety hole.`

Summarizing `any`:

- Disables type checking
- Lets operate on values in an invalid way
- More likely to crash at runtime
- Errors can be assigned to nearly any other type, they spread quickly.

So, what's the solution here? If we want to ensure type safety and also benefit from the use of `any`. Well, there comes type `unknown` and we will look `unknown` next.

## Safer choice 'unknown'

The `unknown` type in TypeScript is quite similar to the `any` type, except TypeScript acknowledges that the type is not yet known. It requires us to perform type checks before we can operate on the `unknown` value. It enforces stricter type safety. Going back to the example:

```TypeScript
let value: unknown = 23;

// Now it gives errors
value.toFixed(0); // error
value.toLowerCase(); // error
value.map(value); // error
value.name; // error
```

As we specified the type of value as unknown, now TypeScript will throw errors for all of these cases. Because the type of value is not yet known.

So, how should we use the unknown type well? The key to using an unknown value is to narrow it to a particular type. Let's understand the concept of `type narrowing` to make it work with unknown.

## Type Narrowing

Type narrowing refers to the process of reducing the type of a variable from a broader type to a more specific type. This is done through conditional statements or type guards, which help the TypeScript compiler understand more precisely what the type of a variable is.

For example if we think that value might be a number we can simply do a type check to say is the type of valid number and if it is then we can apply `toFixed(0)` method on it.

Let's look at the example again applying type narrowing concept:

```TypeScript
let value: unknown = 23;

// 1) value is narrowed to a number
if (typeof value === "number") value.toFixed(0);
// 2) value is narrowed to a string
if (typeof value === "string") value.toLowerCase();
// 3) value is narrowed to an array
if (Array.isArray(value)) value.map((val) => val * 2);
// 4) value is narrowed to an object
if (
  value &&
  typeof value === "object" &&
  "name" in value &&
  typeof value.name === "string"
)
  value.name = 'something';
```

Now, we can see all the errors have gone and looking at the first case, notice that inside of our if block here the type of value is a number we have now narrowed from the set of all possible values down to the set of numbers and we can actually apply that `toFixed()` method. We can do the same thing for our string example we can check to see if this is a string and if it is then we can successfully lowercase it. We can check to see if this is an array and then we can map over it. For the last one, narrowing type to object takes a bit more work first we have to check that this is a truthy value so it’s not null or undefined and then we need to check that it’s an object. Then we need to check that it has a property named `name` and then finally we have to check that the type of that property is a string before we can assign to it.

The key thing here is when we have an unknown value we can narrow it down to unexpected value and work on it from there so unknown is the set of all possible values with providing type safety. Saving us from the runtime error as well unlike type `any.` This is why we can say `unknown` is a safer choice.

## Conclusion

Any is the most easy-going type in TypeScript. It skips type checking, letting variables of this type to be set to anything without making the code fail to compile. In simpler terms, using any means we don't have to check the type of data, but it can lead to runtime crashes if the data type is not what we expected.

On the other hand, the unknown type is a safer choice than any. When a variable is of type unknown, TypeScript requires us to check the type before we can use that variable. Unknown provides flexibility without sacrificing safety. By combining unknown with type narrowing using checks like typeof, Array.isArray(), or the in operator, we can write code that is both secure and reliable.

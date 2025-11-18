
type ValueType = number | string | boolean;

const formatValue = (value: ValueType): ValueType => {
    if (typeof value === "string") {
        return value.toUpperCase();
    } else if (typeof value === "number") {
        return value * 10;
    } else {
        return value ? false : true;
    }
};

const getlength = <T>(param: T): number | undefined => {
    if (typeof param === 'string') {
        return param.length;
    }
    else if (Array.isArray(param)) {
        return param.length;
    }
}


class Person {
    name: string;
    age: number;

    constructor(name: string, age: number) {
        this.name = name;
        this.age = age;
    }

    getDetails(): string {
        return `'Name: ${this.name}, Age: ${this.age}'`;
    }
}


type FilterByRatingType = {
    title: string,
    rating: number,
}

const filterByRating = (arr: FilterByRatingType[]): FilterByRatingType[] => {
    return arr.filter(item => {
        if (item.rating > 5 || item.rating <= 0) {
            throw new Error(`Rating must be between 0 and 5. Found rating: ${item.rating} in book Title: ${item.title}`);
        }
        return item.rating >= 4
    });
}


type FilterActiveUser = {
    id: number;
    name: string;
    email: string;
    isActive: boolean;
}

const FilterActiveUser = (users: FilterActiveUser[]): FilterActiveUser[] => {
    const activeUsers = users.filter(user => user.isActive);
    return activeUsers;
}

interface Book {
    title: string;
    author: string;
    publishedYear: number;
    isAvailable: boolean;
}

const printBookDetails = (book: Book): void => {
    console.log(`Title: ${book.title}, Author: ${book.author}, Published Year: ${book.publishedYear}, Available: ${book.isAvailable ? 'Yes' : 'No'}`);
}

type GetUniqueValues = (arr1: number[] | string[], arr2: number[] | string[]) => number[]

const getUniqueValues: GetUniqueValues = (arr1, arr2) => {
    let combinedArray: number[] = [];

    const arrayNum = (arr: string[]): number[] => {
        return arr.map(item => Number(item));
    }

    if (typeof arr1[0] === 'string') {
        combinedArray = [...arrayNum(arr1 as string[])];
    } else {
        combinedArray = [ ...arr1 as number[]];
    }
    if (typeof arr2[0] === 'string') {
        combinedArray = [...combinedArray, ...arrayNum(arr2 as string[])];
    } else {
        combinedArray = [...combinedArray, ...arr2 as number[]];
    }

    const insertionSort = (input: number[]): number[] => {
        const arr: number[] = [...input]
        for (let i = 1; i < arr.length; i++) {
            let currentValue = arr[i] || 0;
            let j = i - 1;

            while (j >= 0 && arr[j] > currentValue) {
                arr[j + 1] = arr[j];
                j--;
            }
            arr[j + 1] = currentValue;
        }
        return arr;
    }

    const sortedArray: number[] = insertionSort(combinedArray as number[]);

    let uniqueValues: number[] = [];
    for (let i = 0; i < sortedArray.length; i++) {
        let isDuplicate = false;
        for (let j = 0; j < uniqueValues.length; j++) {
            if (sortedArray[i] === uniqueValues[j]) {
                isDuplicate = true;
                break;
            }
        }
        if (!isDuplicate) {
            uniqueValues = [...uniqueValues, sortedArray[i]];

        }
    }

    return uniqueValues;
}


type BuildRange<
    Start extends number,
    End extends number,
    Arr extends unknown[] = []
> = Arr['length'] extends End
    ? [...Arr, End][number]
    : BuildRange<Start, End, [...Arr, Arr['length']]>;

interface CalculateTotalPriceInput {
    name: string;
    price: number;
    quantity: number;
    discount?: BuildRange<0, 101>;
}

const calculateTotalPrice = (input: CalculateTotalPriceInput[]): number => {
    const totalPrice = input.reduce((acc, item) => {
        const itemTotalPrice = item.price * item.quantity;
        const discount = item.discount ? (itemTotalPrice * item.discount) / 100 : 0;
        return acc + (itemTotalPrice - discount);
    }, 0);
    return totalPrice;
};
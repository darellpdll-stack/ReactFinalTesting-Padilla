import {
capitalize,
getAlpha2Code,
countryExtractor,
countryListLookup,
getResponse
} from "./language_spoken.jsx";

const countriesAllData = [
{ name: "Argentina", capital: "Buenos Aires" },
{ name: "Belize", capital: "Belmopan" },
{ name: "Bolivia", capital: "Sucre" }
];

const countryNames = countryExtractor(countriesAllData);

it("converts array of country data objects to array of countries", () => {

// arrange
const inputObject = [
{ name: "Argentina", capital: "Buenos Aires" },
{ name: "Belize", capital: "Belmopan" },
{ name: "Bolivia", capital: "Sucre" }
];

const expectedValue = ["Argentina", "Belize", "Bolivia"];

// act
const actualValue = countryExtractor(inputObject);

// assert 
expect(actualValue).toEqual(expectedValue);
expect(actualValue[0]).toBe("Argentina");
expect(actualValue).toContain("Belize");
expect(actualValue[2]).toBe("Bolivia");
expect(actualValue[3]).toBeUndefined();
});

it("tests the functionality of countryListLookup", async () => {
  const callback = (result) => {
    expect(Array.isArray(result)).toBe(true);
  };
  await countryListLookup("English", callback);
}, 15000); // increases timeout to 15 seconds


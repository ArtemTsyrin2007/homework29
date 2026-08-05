const { ageClassification, weekFn } = require("./main.js");

describe("ageClassification", () => {
  test("should return null for negative numbers", () => {
    expect(ageClassification(-1)).toBeNull();
  });

  test('should return "Дитинство" for numbers between 0 and 24', () => {
    expect(ageClassification(0)).toBe("Дитинство");
    expect(ageClassification(1)).toBe("Дитинство");
    expect(ageClassification(24)).toBe("Дитинство");
  });

  test('should return "Молодість" for numbers between 24.01 and 44', () => {
    expect(ageClassification(24.01)).toBe("Молодість");
    expect(ageClassification(44)).toBe("Молодість");
  });

  test('should return "Зрілість" for numbers between 44.01 and 65', () => {
    expect(ageClassification(44.01)).toBe("Зрілість");
    expect(ageClassification(65)).toBe("Зрілість");
  });

  test('should return "Старість" for numbers between 65.01 and 75', () => {
    expect(ageClassification(65.1)).toBe("Старість");
    expect(ageClassification(75)).toBe("Старість");
  });

  test('should return "Довголіття" for numbers between 75.01 and 90', () => {
    expect(ageClassification(75.01)).toBe("Довголіття");
    expect(ageClassification(90)).toBe("Довголіття");
  });

  test('should return "Рекорд" for numbers between 90.01 and 122', () => {
    expect(ageClassification(90.01)).toBe("Рекорд");
    expect(ageClassification(122)).toBe("Рекорд");
  });

  test("should return null for numbers greater than 122", () => {
    expect(ageClassification(122.01)).toBeNull();
    expect(ageClassification(150)).toBeNull();
  });
});

describe("weekFn", () => {
  test("should return correct day names for numbers 1 to 7", () => {
    expect(weekFn(1)).toBe("Понеділок");
    expect(weekFn(2)).toBe("Вівторок");
    expect(weekFn(3)).toBe("Середа");
    expect(weekFn(4)).toBe("Четвер");
    expect(weekFn(5)).toBe("П'ятниця");
    expect(weekFn(6)).toBe("Субота");
    expect(weekFn(7)).toBe("Неділя");
  });

  test("should return null for numbers outside the range of 1 to 7", () => {
    expect(weekFn(0)).toBeNull();
    expect(weekFn(8)).toBeNull();
    expect(weekFn(-1)).toBeNull();
  });

  test("should return null for non-integer values", () => {
    expect(weekFn(1.5)).toBeNull();
    expect(weekFn("2")).toBeNull();
  });
});

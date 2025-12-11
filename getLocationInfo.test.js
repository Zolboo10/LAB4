const getLocationInfo = require('./getLocationInfo');

describe('getLocationInfo function', () => {
  test('should return correct location info for valid id', () => {
    const result = getLocationInfo(1);
    expect(result.name).toBe("Эрдэнэзуу хийд");
    expect(result.vrLink).toBe("https://virtualmongolia.com/erdenezuu-3d");
  });

  test('should throw error for invalid id', () => {
    expect(() => getLocationInfo(999)).toThrow("Location not found");
  });
});

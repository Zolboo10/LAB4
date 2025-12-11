// getLocationInfo.js
//Энэ функц нь газрын ID-г авч, тухайн газрын мэдээллийг буцаана.
const locations = [
  {
    id: 1,
    name: "Эрдэнэзуу хийд",
    description: "Эрдэнэзуу хийд нь Монголын түүхэн дурсгалт газар юм.",
    vrLink: "https://virtualmongolia.com/erdenezuu-3d"
  },
  {
    id: 2,
    name: "Хүй долоон худаг",
    description: "Хүй долоон худаг нь спорт, аялал жуулчлалын төв юм.",
    vrLink: "https://virtualmongolia.com/khui-3d"
  }
];

function getLocationInfo(id) {
  const location = locations.find(loc => loc.id === id);
  if (!location) {
    throw new Error("Location not found");
  }
  return location;
}

module.exports = getLocationInfo;

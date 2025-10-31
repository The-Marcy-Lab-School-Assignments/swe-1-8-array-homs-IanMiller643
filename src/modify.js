const filterVipUsers = (users, vipUserIdsSet) => {
  return users.filter((user) => vipUserIdsSet.has(user.id));
};
console.log(filterVipUsers([
  { id: 7, name: 'John' },
  { id: 4, name: 'Jill' },
  { id: 5, name: 'Jack' }
], new Set([1, 3, 5])));
const multiplicativeAverage = (nums) => {
  const product = nums.reduce((acc, curr) => acc * curr);

  return product / nums.length;
};

module.exports = {
  filterVipUsers,
  multiplicativeAverage,
};

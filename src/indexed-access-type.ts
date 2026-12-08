//  COMMENT Indexed access types

const appUser = {
  name: 'openWa',
  age: 36,
  permissions: [{id: 1, title: 'first', description: 'more about the app'}],
};

// type AppUser = typeof appUser;
type AppUser = (typeof appUser)['permissions'];

type AppUser2 = AppUser[number];

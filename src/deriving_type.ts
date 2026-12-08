//  COMMENT Deriving types

let userName = 'Max';
type UserName = typeof userName;

const settings = {
  difficulty: 'easy',
  minLevel: 10,
  didStart: false,
  player: ['Joe', 'Jane'],
};

type Settings = typeof settings;

function loadData(s: typeof settings) {
  s;
}

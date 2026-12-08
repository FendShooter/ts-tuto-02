type A = {
  type: 'file';
  pathFile: string;
};
const optionA: A = {
  type: 'file',
  pathFile: './src/fileName.cvs',
};
const optionB: B = {
  type: 'db',
  connectionUrl: 'mongodb//',
};
type B = {
  type: 'db';
  connectionUrl: string;
};
type Source = A | B;
// function loadData(source: Source) {
//   if (source.type === 'file') {
//     console.log(source.pathFile);
//     return;
//   }
//   console.log(source.connectionUrl);
// }
function isFile(source: Source) {
  return source.type === 'file';
}

function loadData(source: Source) {
  if (!isFile(source)) {
    console.log(source.connectionUrl);
    return;
  }
  console.log(source.pathFile);
}

const role = ['admin', 'user', 'guest'] as const;
const auth = {
  isOpened: true,
  job: 'active',
} as const;

console.log(role);

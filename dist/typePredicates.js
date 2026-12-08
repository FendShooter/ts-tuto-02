const optionA = {
    type: 'file',
    pathFile: './src/fileName.cvs',
};
const optionB = {
    type: 'db',
    connectionUrl: 'mongodb//',
};
// function loadData(source: Source) {
//   if (source.type === 'file') {
//     console.log(source.pathFile);
//     return;
//   }
//   console.log(source.connectionUrl);
// }
function isFile(source) {
    return source.type === 'file';
}
function loadData(source) {
    if (!isFile(source)) {
        console.log(source.connectionUrl);
        return;
    }
    console.log(source.pathFile);
}
const role = ['admin', 'user', 'guest'];
const auth = {
    isOpened: true,
    job: 'active',
};
console.log(role);
export {};

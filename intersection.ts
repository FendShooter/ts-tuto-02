interface FileData {
  path: string;
  content: string;
}

interface Status {
  isOpened: boolean;
  errorMessage: string;
}

interface AccessedFileData extends FileData, Status {
  role: 'admin' | 'user' | 'guest';
}

const user: AccessedFileData = {
  content: 'delivered',
  errorMessage: 'no',
  isOpened: false,
  path: './',
  role: 'guest',
};

type FileSource = {
  pathFile: string;
};
type DBSource = {
  connectionUrl: string;
};

type Source = FileSource | DBSource;
function loadData(source: Source) {
  if ('pathFile' in source) {
    console.log(source.pathFile);
  } else {
    console.log(source.connectionUrl);
  }
}
loadData({pathFile: 'dist/hello.ts'});

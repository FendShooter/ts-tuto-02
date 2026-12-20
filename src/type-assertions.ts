// Type Assertions

// const logo = document.querySelector('rect') as SVGRectElement;
const logo = document.querySelector('#rectElem') as SVGRectElement;

logo.style.fill = 'teal';

type Task = {
  text: string;
  completed: boolean;
  Date: Date;
  id: string;
};

type Tasks = Task[];

const url = `https://6ae5280b28393034b08e2924.mockapi.io/api/v1/tasks`;

const fetchData = async () => {
  const response = await fetch(url);
  const rawData = await response.json();
  const data = rawData as Tasks;
  console.log(data[6]?.text);
};

fetchData();

let obj = {
  name: 'joe',
  address: {
    city: 'ny',
    apt: {
      building: true,
    },
  },
  // };
} as const;

// obj.address.apt.building = false;

type AUser = {
  name: string;
  id: string | number;
};

const oneUser = {
  name: 'Joe',
  id: '3256',
} satisfies AUser;

oneUser.id;

// Type Assertions
// const logo = document.querySelector('rect') as SVGRectElement;
const logo = document.querySelector('#rectElem');
logo.style.fill = 'teal';
const url = `https://6ae5280b28393034b08e2924.mockapi.io/api/v1/tasks`;
const fetchData = async () => {
    const response = await fetch(url);
    const rawData = await response.json();
    const data = rawData;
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
};
const oneUser = {
    name: 'Joe',
    id: '3256',
};
oneUser.id;
export {};

import '@okalit/demo-components';
import './src/liapf-alert.js';

const demo = document.querySelector('#demo');

demo.setComponents([
  {
    name: 'LiapfAlert',
    tag: 'liapf-alert',
    description: 'A component description',
    import: () => import('./src/liapf-alert.js'),
    props: [],
    slots: [
      { name: 'default', content: 'Hello World' },
    ],
    events: [],
    channels: [],
  },
]);

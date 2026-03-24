// main.js
class MyButton extends HTMLElement {
  constructor() {
    super();
    const shadowRoot = this.attachShadow({ mode: 'open' });
    shadowRoot.innerHTML = `
      <style>
        button {
          background-color: #4CAF50;
          border: none;
          color: white;
          text-align: center;
          text-decoration: none;
          display: inline-block;
          font-size: 16px;
          margin: 4px 2px;
          cursor: pointer;
          padding: 10px 24px;
          border-radius: 4px;
        }
      </style>
      <button>Click Me!</button>
    `;
    shadowRoot.querySelector('button').addEventListener('click', () => {
      alert('按钮被点击了！');
    });
  }
  connectedCallback() {
    // 元素被插入到 DOM 时执行的操作
    console.log('元素即将被插入DOM');
  }
}
customElements.define('my-button', MyButton);
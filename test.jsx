import React from "jsx-dom";

import {t as newT} from "./test2"

/**
 * @param {number} a
 * @param {number} b
 * @returns {number}
 */
function add(a, b) {
	return a + b;
}

add("test");

function For(prop) {
  return <>
    <span style="color:red">I'm a span</span>
    <span style="color:red">I'm a span</span>
    <span style="color:red">I'm a span</span>
    <span style="color:red">I'm a span</span>
    <span style="color:red">I'm a span</span>
    <span style="color:red">I'm a span</span>
    <span style="color:red">I'm a span</span>
    <span style="color:red">I'm a span</span>
    <span style="color:red">I'm a span</span>
    <span style="color:red">I'm a span</span>
  </>;
}

const test = {value: 5};

const t = (
	<>
  <For/>
		<div>
			<ul>
				{[1,2,3,4,5,6,7,8,9,10].map(e => {
					return <li {...test}>{2 ** e}</li>;
				})}
			</ul>
		</div>
		<div>
			<p>hello world</p>
		</div>
		<div>
			<p>hello world</p>
		</div>
		<div>
			<p>hello world</p>
		</div>
		<div>
			<p>hello world</p>
		</div>
		<div>
			<p>hello world</p>
		</div>
		<div>
			<p>hello world</p>
		</div>
		<div>
			<p>hello world</p>
		</div>
		<div>
			<p>hello world</p>
		</div>
		<div>
			<p>hello world</p>
		</div>
	</>
);
console.log(t);
console.log(<For></For>);
console.log(t.querySelectorAll("div"))
t.querySelectorAll("div")[3].append(<h1>New element</h1>)
document.body.append(t);
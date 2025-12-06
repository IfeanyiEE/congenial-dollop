console.log("Starting the test...");

setTimeout(() => {
  console.log("Test is running...");
}, 3000);

function add(a, b) {
  return a + b;
}

const result = add(2, 3);
if (result === 5) {
  console.log("Test passed!");
} else {
  console.log("Test failed!");
}

console.log("Test completed.")
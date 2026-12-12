class Node {
    constructor(name, next) {
        this.name = name;
        this.next = next;
    }
}

// tail

const node4 = new Node("4", null);
const node3 = new Node("3", node4);
const node2 = new Node("2", node3);
const node1 = new Node("1", node2);

// head
const node0 = new Node("0", node1);

let slowPointer = node0;
let fastPointer = node0;

while (slowPointer != null && fastPointer != null) {
    console.log("slow = " + slowPointer.name + "; fast = " + fastPointer.name);

    if (fastPointer.next != null){
        slowPointer = slowPointer.next;
        fastPointer = (fastPointer.next).next;
    } else {
        fastPointer = null;
    }
}

console.log("middle node = " + slowPointer.name);





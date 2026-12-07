// MOLD Demo (DLNode append): append new DLNode(v) to the tail (len >= 1).
// For each call (set test): Add Node("DLNode"), Add Node(Literal: v),
//   Add Edge "val" (newNode -> v), Add Edge "prev" (newNode -> tail), Add Edge "next" (tail -> newNode).
class DLNode {
    constructor(val) {
        this.val = val;
        this.prev = null;
        this.next = null;
    }

    append(v) {
    }
}

let s1_n1 = new DLNode(39);
s1_n1.append(27);

let s2_n1 = new DLNode(39);
let s2___main1t1 = new DLNode(27);
s2_n1.next = s2___main1t1;
s2___main1t1.prev = s2_n1;
s2_n1.append(53);

let s3_n1 = new DLNode(39);
let s3___main1t1 = new DLNode(27);
let s3___main2t1 = new DLNode(53);
s3_n1.next = s3___main1t1;
s3___main1t1.prev = s3_n1;
s3___main1t1.next = s3___main2t1;
s3___main2t1.prev = s3___main1t1;
s3_n1.append(89);

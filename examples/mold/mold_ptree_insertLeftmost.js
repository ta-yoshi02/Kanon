// MOLD Demo (ParentTreeNode insertLeftmost): insert new ParentTreeNode(v) as leftmost leaf with parent link.
// For each call (set test): Add Node("ParentTreeNode"), Add Node(Literal: v), Add Edge val/parent/left.
class ParentTreeNode {
    constructor(val) {
        this.val = val;
        this.left = null;
        this.right = null;
        this.parent = null;
    }

    insertLeftmost(v) {
    }
}

let s1_t0 = new ParentTreeNode(107);
let s1_r0 = new ParentTreeNode(253);
s1_t0.right = s1_r0;
s1_r0.parent = s1_t0;
s1_t0.insertLeftmost(109);

let s2_t0 = new ParentTreeNode(211);
let s2_t1 = new ParentTreeNode(113);
let s2_r1 = new ParentTreeNode(173);
s2_t0.left = s2_t1;
s2_t1.right = s2_r1;
s2_t1.parent = s2_t0;
s2_r1.parent = s2_t1;
s2_t0.insertLeftmost(257);

let s3_t0 = new ParentTreeNode(307);
let s3_t1 = new ParentTreeNode(191);
let s3_r0 = new ParentTreeNode(419);
let s3_t2 = new ParentTreeNode(131);
s3_t0.left = s3_t1;
s3_t0.right = s3_r0;
s3_t1.left = s3_t2;
s3_t1.parent = s3_t0;
s3_r0.parent = s3_t0;
s3_t2.parent = s3_t1;
s3_t0.insertLeftmost(421);

let s4_t0 = new ParentTreeNode(503);
let s4_t1 = new ParentTreeNode(331);
let s4_t2 = new ParentTreeNode(227);
let s4_r1 = new ParentTreeNode(401);
let s4_t3 = new ParentTreeNode(109);
let s4_r3 = new ParentTreeNode(157);
s4_t0.left = s4_t1;
s4_t1.left = s4_t2;
s4_t1.right = s4_r1;
s4_t1.parent = s4_t0;
s4_t2.left = s4_t3;
s4_t2.parent = s4_t1;
s4_r1.parent = s4_t1;
s4_t3.right = s4_r3;
s4_t3.parent = s4_t2;
s4_r3.parent = s4_t3;
s4_t0.insertLeftmost(617);

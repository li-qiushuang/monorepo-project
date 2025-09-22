const Demo = () => {


  const root = [1, 2, 3, 4, 5, null, 8, null, null, 6, 7, 9]
  //数组转化为二叉树
  function TreeNode(val = 0, left = null, right = null) {
    this.val = val;
    this.left = left;
    this.right = right;
  }
  const arrToTree = (arr) => {
    if (!arr.length) return null;
    
    const root = new TreeNode(arr[0]);
    const queue = [root];
    let i = 1;
    
    while (queue.length && i < arr.length) {
        const node = queue.shift();
        
        // 处理左子节点
        if (arr[i] !== null && arr[i] !== undefined) {
            node.left = new TreeNode(arr[i]);
            queue.push(node.left);
        }
        i++;
        
        // 处理右子节点
        if (i < arr.length && arr[i] !== null && arr[i] !== undefined) {
            node.right = new TreeNode(arr[i]);
            queue.push(node.right);
        }
        i++;
    }
    
    return root;
  }
  const treeNode = arrToTree(root)
  

  /**
   * @param {TreeNode} root
   * @return {number[]}
   */
  var preorderTraversal = function (root) {
    const result = [];
    let curr = root;

    while (curr) {
      if (!curr.left) {
        // 如果没有左子树，访问当前节点，然后转向右子树
        result.push(curr.val);
        curr = curr.right;
      } else {
        // 找到当前节点在中序遍历下的前驱节点（左子树的最右节点）
        let predecessor = curr.left;
        while (predecessor.right && predecessor.right !== curr) {
          predecessor = predecessor.right;
        }

        if (!predecessor.right) {
          // 第一次访问，记录当前节点值
          result.push(curr.val);
          // 建立线索（临时连接）
          predecessor.right = curr;
          // 继续遍历左子树
          curr = curr.left;
        } else {
          // 第二次访问，说明左子树已经遍历完成
          // 恢复树的结构
          predecessor.right = null;
          // 转向右子树
          curr = curr.right;
        }
      }
    } 
    return result;
  };

  preorderTraversal(treeNode)


  console.log('0000')
  const aa: { name: string, age: number } = {
    name: 'ss',
    age: 12
  }
  console.log(aa)
  const bb: typeof aa = {
    name: 'eee',
    age: 69,
  }
  console.log(bb)


  const A = (name: string): number => {
    console.log(name)
    return 11
  }

  const B: typeof A = (name) => {
    console.log(name)
    return Number(name)
  }

  console.log(B, A)

  let Fn: (name: string, age: number) => void;
  Fn = (name: string) => {
    console.log(name)
  }
  Fn('dd', 22)



  type Person = { name: string };
  const people = ['alice', 'bob', 'jan'].map(
    (name): Person => ({ name })
  );
  console.log(people)

  const aaa: (a: number, b?: number) => void = (a, b) => {
    console.log(a, typeof b)
    return 'ddd'
  }
  aaa(1)

  type aa = number[]
  let numm: aa = []



  type voidFunc = () => void;

  const f: voidFunc = () => {
    return 123;
  };
  console.log(f, numm)



}

export default Demo
// import { Component, OnInit } from '@angular/core';

// @Component({
//   selector: 'app-tree-display',
//   templateUrl: './tree-display.component.html',
//   styleUrls: ['./tree-display.component.css']
// })
// export class TreeDisplayComponent implements OnInit {

//   constructor() { }

//   ngOnInit(): void {
//   }

// }
import { Component, Input, OnInit } from '@angular/core';

@Component({
  selector: 'app-tree-display',
  templateUrl: './tree-display.component.html',
  styleUrls: ['./tree-display.component.css']
})
export class TreeDisplayComponent implements OnInit {
  @Input() treeData: any;  // Input property to receive tree data

  constructor() {}

  ngOnInit(): void {}

  // Recursive function to build the tree structure
  getChildren(node: string): string[] {
    return this.treeData[node] || [];
  }
}

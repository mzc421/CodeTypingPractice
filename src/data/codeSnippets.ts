export interface CodeSnippet {
  id: number;
  title: string;
  difficulty: 'easy' | 'medium' | 'hard';
  code: string;
}

export const codeSnippets: CodeSnippet[] = [
  {
    id: 0,
    title: "Hello World",
    difficulty: "easy",
    code: `#include <iostream>
using namespace std;

int main() {
    cout << "Hello, World!" << endl;
    return 0;
}`
  },
  {
    id: 1,
    title: "变量声明",
    difficulty: "easy",
    code: `#include <iostream>
using namespace std;

int main() {
    int age = 25;
    double price = 99.99;
    char grade = 'A';
    string name = "Alice";

    cout << "Name: " << name << endl;
    cout << "Age: " << age << endl;
    return 0;
}`
  },
  {
    id: 2,
    title: "条件判断",
    difficulty: "easy",
    code: `#include <iostream>
using namespace std;

int main() {
    int score = 85;

    if (score >= 90) {
        cout << "Excellent" << endl;
    } else if (score >= 70) {
        cout << "Good" << endl;
    } else {
        cout << "Need improvement" << endl;
    }

    return 0;
}`
  },
  {
    id: 3,
    title: "For循环",
    difficulty: "easy",
    code: `#include <iostream>
using namespace std;

int main() {
    for (int i = 1; i <= 5; i++) {
        cout << "Number: " << i << endl;
    }

    return 0;
}`
  },
  {
    id: 4,
    title: "While循环",
    difficulty: "easy",
    code: `#include <iostream>
using namespace std;

int main() {
    int count = 0;

    while (count < 5) {
        cout << "Count: " << count << endl;
        count++;
    }

    return 0;
}`
  },
  {
    id: 5,
    title: "数组操作",
    difficulty: "medium",
    code: `#include <iostream>
using namespace std;

int main() {
    int arr[] = {5, 2, 8, 1, 9};
    int n = sizeof(arr) / sizeof(arr[0]);

    for (int i = 0; i < n; i++) {
        cout << arr[i] << " ";
    }
    cout << endl;

    return 0;
}`
  },
  {
    id: 6,
    title: "函数定义",
    difficulty: "medium",
    code: `#include <iostream>
using namespace std;

int add(int a, int b) {
    return a + b;
}

int main() {
    int result = add(5, 3);
    cout << "Sum: " << result << endl;
    return 0;
}`
  },
  {
    id: 7,
    title: "字符串处理",
    difficulty: "medium",
    code: `#include <iostream>
#include <string>
using namespace std;

int main() {
    string text = "Hello World";

    cout << "Length: " << text.length() << endl;
    cout << "Upper: ";
    for (char c : text) {
        cout << (char)toupper(c);
    }
    cout << endl;

    return 0;
}`
  },
  {
    id: 8,
    title: "结构体",
    difficulty: "medium",
    code: `#include <iostream>
#include <string>
using namespace std;

struct Student {
    string name;
    int age;
    double gpa;
};

int main() {
    Student s = {"Bob", 20, 3.5};
    cout << s.name << ", Age: " << s.age << endl;
    return 0;
}`
  },
  {
    id: 9,
    title: "指针基础",
    difficulty: "medium",
    code: `#include <iostream>
using namespace std;

int main() {
    int value = 42;
    int* ptr = &value;

    cout << "Value: " << value << endl;
    cout << "Address: " << ptr << endl;
    cout << "Deref: " << *ptr << endl;

    return 0;
}`
  },
  {
    id: 10,
    title: "Bubble Sort",
    difficulty: "hard",
    code: `void bubbleSort(int arr[], int n) {
    for (int i = 0; i < n - 1; i++) {
        for (int j = 0; j < n - i - 1; j++) {
            if (arr[j] > arr[j + 1]) {
                swap(arr[j], arr[j + 1]);
            }
        }
    }
}`
  },
  {
    id: 11,
    title: "Binary Search",
    difficulty: "hard",
    code: `int binarySearch(int arr[], int left, int right, int target) {
    while (left <= right) {
        int mid = left + (right - left) / 2;
        if (arr[mid] == target) return mid;
        if (arr[mid] < target) left = mid + 1;
        else right = mid - 1;
    }
    return -1;
}`
  },
  {
    id: 12,
    title: "Quick Sort",
    difficulty: "hard",
    code: `int partition(int arr[], int low, int high) {
    int pivot = arr[high];
    int i = low - 1;
    for (int j = low; j < high; j++) {
        if (arr[j] < pivot) {
            i++;
            swap(arr[i], arr[j]);
        }
    }
    swap(arr[i + 1], arr[high]);
    return i + 1;
}`
  },
  {
    id: 13,
    title: "Linked List",
    difficulty: "hard",
    code: `struct Node {
    int data;
    Node* next;
    Node(int val) : data(val), next(nullptr) {}
};

void insert(Node*& head, int val) {
    Node* newNode = new Node(val);
    newNode->next = head;
    head = newNode;
}`
  },
  {
    id: 14,
    title: "Stack Implementation",
    difficulty: "hard",
    code: `class Stack {
private:
    int* arr;
    int top;
    int capacity;
public:
    Stack(int size) {
        capacity = size;
        arr = new int[size];
        top = -1;
    }
    void push(int x) {
        if (top < capacity - 1) {
            arr[++top] = x;
        }
    }
    int pop() {
        if (top >= 0) {
            return arr[top--];
        }
        return -1;
    }
};`
  }
];

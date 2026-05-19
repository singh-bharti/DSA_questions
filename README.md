# DSA Practice

This repository contains data structures, algorithms, and design pattern practice solutions in Java and JavaScript.

## Folder Structure

| Folder | Description |
| --- | --- |
| `DS java` | Java solutions for common data structures and algorithms problems. |
| `DS Javascript` | JavaScript solutions for common data structures and algorithms problems. |
| `Design Patterns` | JavaScript examples of common object-oriented design patterns. |

The main folder also contains standalone JavaScript implementations such as linked lists, dynamic arrays, queues, sorting, and scheduling examples.

## Topics Covered

| Topic | Example files |
| --- | --- |
| Arrays and hashing | `two_sum`, `group_anagrams`, `top_k_frequent_element`, `product_of_an_array_except_self` |
| Two pointers | `valid_pallindrome`, `three_sum`, `container_wid_most_water`, `trapping_rain_water` |
| Sliding window | `lngst_substr_widout_rptin_chars`, `minimum_window_substring`, `sliding_window_max` |
| Stack | `valid_parentheses`, `minimum_stack`, `daily_temperatures`, `lrgst_rectange_in_histogram` |
| Binary search | `binary_search`, `search_in_rotated_sorted_array`, `median_of_2_sorted_arrays`, `koko_eating_bananas` |
| Linked list | `reverse_linked_list`, `merge_two_sorted_linked_lists`, `linked_list_cycle_detection`, `reorder_linked_list` |
| Trees | `invert_binary_tree`, `maximum_depth_of_binary_tree`, `valid_bst`, `binary_tree_level_order_traversal` |
| Heap and priority queue | `kth_largest_ele_in_an_array`, `Kth_largest_element_in_a_stream`, `last_stone_weight` |
| Backtracking | `subsets`, `combination_sum`, `permutation`, `nQueen`, `word_search` |
| Dynamic programming | `climbing_stairs`, `house_robber`, `counting_bits`, `min_cost_of_climbling_a_tree` |
| Math and bit manipulation | `plus_one`, `pow_implementation`, `reverse_bits`, `no_of_1_bits` |
| Design patterns | `adapter_pattern.js`, `factory_method.js`, `prototype_pattern.js` |

## How to Run JavaScript Files

Use Node.js:

```bash
node "DS Javascript/two_sum.js"
```

Most files are online-judge style solutions, so some may need temporary test calls added at the bottom before running locally.

## How to Run Java Files

Java files are mostly written for coding platforms and may not include imports, a `main` method, or helper classes. To run one locally:

1. Add any required imports, such as `import java.util.*;`.
2. Add a small `main` method or test driver.
3. Compile and run:

```bash
javac "DS java/anagram.java"
java Solution
```

For tree or linked-list problems, define helper classes like `TreeNode` or `ListNode` when running outside an online judge.

## Notes

Some filenames use shortened or phonetic names, such as `anagran.js`, `permuattions.java`, and `lngst_substr_widout_rptin_chars.java`. Search by problem keywords if an exact filename is hard to spot.

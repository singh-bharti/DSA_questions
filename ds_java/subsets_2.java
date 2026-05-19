class Solution {

    public List<List<Integer>> subsetsWithDup(int[] nums) {
        Arrays.sort(nums);
        List<List<Integer>> res = new ArrayList<>();
        backtrack(nums, 0, new ArrayList<>(), res);
        return res;
    }

    private void backtrack(int[] nums, int index, List<Integer> subset, List<List<Integer>> res) {
        if (index == nums.length) {
            res.add(new ArrayList<>(subset));
            return;
        }
        subset.add(nums[index]);
        backtrack(nums, index + 1, subset, res);
        subset.remove(subset.size() - 1);
        while (index + 1  < nums.length && nums[index] == nums[index+1]) {
            i += 1;
        }
        backtrack(nums, index + 1, subset, res);
    }
}
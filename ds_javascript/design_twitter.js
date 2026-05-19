// Design Twitter

// Implement a simplified version of Twitter which allows users to post tweets, follow/unfollow each other, and view the 10 most recent tweets within their own news feed.

// Users and tweets are uniquely identified by their IDs (integers).

// Implement the following methods:
//     > Twitter() Initializes the twitter object.
//     > void postTweet(int userId, int tweetId) Publish a new tweet with ID tweetId by the user userId. You may assume that each tweetId is unique.
//     > List<Integer> getNewsFeed(int userId) Fetches at most the 10 most recent tweet IDs in the user's news feed. Each item must be posted by users who the user is following or by the user themself. Tweets IDs should be ordered from most recent to least recent.
//     > void follow(int followerId, int followeeId) The user with ID followerId follows the user with ID followeeId.
//     > void unfollow(int followerId, int followeeId) The user with ID followerId unfollows the user with ID followeeId.

// Example 1:
// Input:
// ["Twitter", "postTweet", [1, 10], "postTweet", [2, 20], "getNewsFeed", [1], "getNewsFeed", [2], "follow", [1, 2], "getNewsFeed", [1], "getNewsFeed", [2], "unfollow", [1, 2], "getNewsFeed", [1]]
// Output:
// [null, null, null, [10], [20], null, [20, 10], [20], null, [10]]

// Explanation:
// Twitter twitter = new Twitter();
// twitter.postTweet(1, 10); // User 1 posts a new tweet with id = 10.
// twitter.postTweet(2, 20); // User 2 posts a new tweet with id = 20.
// twitter.getNewsFeed(1);   // User 1's news feed should only contain their own tweets -> [10].
// twitter.getNewsFeed(2);   // User 2's news feed should only contain their own tweets -> [20].
// twitter.follow(1, 2);     // User 1 follows user 2.
// twitter.getNewsFeed(1);   // User 1's news feed should contain both tweets from user 1 and user 2 -> [20, 10].
// twitter.getNewsFeed(2);   // User 2's news feed should still only contain their own tweets -> [20].
// twitter.unfollow(1, 2);   // User 1 unfollows user 2.
// twitter.getNewsFeed(1);   // User 1's news feed should only contain their own tweets -> [10].

// Constraints:
// 1 <= userId, followerId, followeeId <= 100
// 0 <= tweetId <= 1000

class Twitter {
  constructor() {
    this.count = 0;
    this.tweetMap = new Map();
    this.followMap = new Map();
  }

  /**
   * @param {number} userId
   * @param {number} tweetId
   * @return {void}
   */
  postTweet(userId, tweetId) {
    if (!this.tweetMap.has(userId)) {
      this.tweetMap.set(userId, []);
    }
    const tweets = this.tweetMap.get(userId);
    tweets.push([this.count, tweetId]);
    if (tweets.length > 10) {
      tweets.shift();
    }
    this.count--;
  }

  /**
   * @param {number} userId
   * @return {number[]}
   */
  getNewsFeed(userId) {
    const res = [];
    if (!this.followMap.has(userId)) {
      this.followMap.set(userId, new Set());
    }
    this.followMap.get(userId).add(userId);
    const minHeap = new PriorityQueue((a, b) => a[0] - b[0]);
    if (this.followMap.get(userId).size >= 10) {
      const maxHeap = new PriorityQueue((a, b) => a[0] - b[0]);
      for (const followeeId of this.followMap.get(userId)) {
        if (!this.tweetMap.has(followeeId)) continue;
        const tweets = this.tweetMap.has(followeeId);
        const index = tweets.length - 1;
        const [cnt, tId] = tweets[index];
        maxHeap.enqueue([-cnt, tId, followeeId, index - 1]);
        if (maxHeap.size() > 10) maxHeap.dequeue();
      }
      while (maxHeap.size() > 0) {
        const [negCount, tId, fId, idx] = maxHeap.deueue();
        minHeap.enqueue([-negCount, tId, fId, idx]);
      }
    } else {
      for (const followeeId of this.followMap.get(userId)) {
        if (!this.tweetMap.get(followeeId)) continue;
        const tweets = this.tweetMap.get(followeeId);
        const index = tweets.length - 1;
        const [cnt, tId] = tweets[index];
        minHeap.enqueue([cnt, tId, followeeId, index - 1]);
      }
    }
    while (minHeap.size() > 0 && res.length < 10) {
      const [cnt, tId, fId, idx] = minHeap.dequeue();
      res.push(tId);
      if (idx >= 0) {
        const [olderCount, olderTId] = this.tweetMap.get(fId)[idx];
        minHeap.enqueue([olderCount, olderTId, fId, idx - 1]);
      }
    }
    return res;
  }

  /**
   * @param {number} followerId
   * @param {number} followeeId
   * @return {void}
   */
  follow(followerId, followeeId) {
    if (!this.followMap.has(followerId)) {
      this.followMap.set(followerId, new Set());
    }
    this.followMap.get(followerId).add(followeeId);
  }

  /**
   * @param {number} followerId
   * @param {number} followeeId
   * @return {void}
   */
  unfollow(followerId, followeeId) {
    if (this.followMap.has(followerId)) {
      this.followMap.get(followerId).delete(followeeId);
    }
  }
}

// Time complexity: O(n) for each getNewsFeed() call and O(1) for remaining methods.
// Space complexity: O(N * m + N * M + n)
// Where n is the total number of followeeIds associated with the userId, m is the maximum number of tweets by any user (m can be at most 10), N is the total number of userIds and M is the maximum number of followees for any user.

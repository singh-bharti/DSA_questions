/**
    Locks toggled by multiple users.

    User k toggles every lock whose number is a multiple of k. 
    So lock n gets toggled once for each of its divisors. 
    A lock ends up open only if it's toggled an odd number of times — i.e. when n has an odd number of divisors.

    Divisors normally come in pairs (e.g. 12 → (1,12), (2,6), (3,4)). 
    The only numbers with an odd count of divisors are perfect squares, because one divisor is repeated (e.g. 36 → (1,36),(2,18),(3,12),(4,9),(6,6) — the 6 pairs with itself).

    So the answer is the count of perfect squares from 1 to 100: 1, 4, 9, 16, 25, 36, 49, 64, 81, 100 → 10 locks remain open.
**/

/**
 * Locker / Lock-toggle problem.
 * 100 locks, 100 users. User k toggles every lock that is a multiple of k.
 * Returns the locks left OPEN after all users are done.
 */
function solveLocks(n: number): { openCount: number; openLocks: number[] } {
  // index 0 unused; locks[i] === true means OPEN. Start all closed.
  const locks: boolean[] = new Array<boolean>(n + 1).fill(false);

  // Simulation: user k flips locks at k, 2k, 3k, ...
  for (let user = 1; user <= n; user++) {
    for (let lock = user; lock <= n; lock += user) {
      locks[lock] = !locks[lock]; // toggle
    }
  }

  const openLocks: number[] = [];
  for (let i = 1; i <= n; i++) {
    if (locks[i]) openLocks.push(i);
  }

  return { openCount: openLocks.length, openLocks };
}

// O(sqrt(n)) closed-form alternative: count of perfect squares ≤ n
function solveLocksMath(n: number): number {
  return Math.floor(Math.sqrt(n));
}

const { openCount, openLocks } = solveLocks(100);
console.log(`Locks open: ${openCount}`); // 10
console.log(`Which locks: ${openLocks}`); // 1, 4, 9, 16, 25, 36, 49, 64, 81, 100
console.log(`Math check: ${solveLocksMath(100)}`); // 10

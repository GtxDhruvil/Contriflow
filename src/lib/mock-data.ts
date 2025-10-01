import type { Repository, Voucher, ContributorCommit, Activity } from './types';

export const mockRepositories: Repository[] = [
  { id: '1', name: 'contri-flow/frontend', url: 'https://github.com/contri-flow/frontend', status: 'Installed' },
  { id: '2', name: 'contri-flow/backend', url: 'https://github.com/contri-flow/backend', status: 'Installed' },
  { id: '3', name: 'contri-flow/contracts', url: 'https://github.com/contri-flow/contracts', status: 'Not Installed' },
  { id: '4', name: 'your-org/another-repo', url: 'https://github.com/your-org/another-repo', status: 'Not Installed' },
];

export const mockVouchers: Voucher[] = [
  { id: 'v1', repoName: 'contri-flow/frontend', pullRequest: '#12', issuedTo: 'alex-dev', amountUSD: 150, amountETH: 0.04, status: 'Claimed', createdAt: '2024-05-20' },
  { id: 'v2', repoName: 'contri-flow/backend', pullRequest: '#45', issuedTo: 'sara-eng', amountUSD: 200, amountETH: 0.05, status: 'Issued', createdAt: '2024-05-21' },
  { id: 'v3', repoName: 'contri-flow/frontend', pullRequest: '#8', issuedTo: 'mike-code', amountUSD: 50, amountETH: 0.01, status: 'Revoked', createdAt: '2024-05-18' },
  { id: 'v4', repoName: 'contri-flow/backend', pullRequest: '#33', issuedTo: 'jane-doe', amountUSD: 300, amountETH: 0.08, status: 'Issued', createdAt: '2024-05-22' },
  { id: 'v5', repoName: 'contri-flow/frontend', pullRequest: '#21', issuedTo: 'alex-dev', amountUSD: 100, amountETH: 0.03, status: 'Claimed', createdAt: '2024-05-19' },
  { id: 'v6', repoName: 'contri-flow/contracts', pullRequest: '#2', issuedTo: 'chris-p', amountUSD: 500, amountETH: 0.12, status: 'Issued', createdAt: '2024-05-23' },
];

export const mockCommits: ContributorCommit[] = [
  { id: 'c1', repoName: 'contri-flow/frontend', pullRequest: '#12', commitMessage: 'Feat: Add dark mode toggle', rewardUSD: 150, rewardETH: 0.04, status: 'Claimed' },
  { id: 'c2', repoName: 'contri-flow/backend', pullRequest: '#45', commitMessage: 'Fix: Database connection issue', rewardUSD: 200, rewardETH: 0.05, status: 'Pending' },
  { id: 'c3', repoName: 'some-other/repo', pullRequest: '#101', commitMessage: 'Docs: Update README', rewardUSD: 25, rewardETH: 0.007, status: 'Claimed' },
  { id: 'c4', repoName: 'contri-flow/frontend', pullRequest: '#21', commitMessage: 'Refactor: Simplify card component', rewardUSD: 100, rewardETH: 0.03, status: 'Claimed' },
];

export const mockActivities: Activity[] = [
  { id: 'a1', description: 'Voucher claimed for PR #12', timestamp: '2 days ago', user: { name: 'alex-dev', avatarUrl: 'https://i.pravatar.cc/150?u=alex-dev' } },
  { id: 'a2', description: 'Voucher issued for PR #45', timestamp: '1 day ago', user: { name: 'ContriFlow Bot', avatarUrl: 'https://i.pravatar.cc/150?u=bot' } },
  { id: 'a3', description: 'Deposit of 0.5 ETH confirmed', timestamp: '3 days ago', user: { name: 'Owner', avatarUrl: 'https://i.pravatar.cc/150?u=owner' } },
  { id: 'a4', description: 'Voucher revoked for PR #8', timestamp: '4 days ago', user: { name: 'ContriFlow Bot', avatarUrl: 'https://i.pravatar.cc/150?u=bot' } },
  { id: 'a5', description: 'Bot installed on contri-flow/backend', timestamp: '5 days ago', user: { name: 'Owner', avatarUrl: 'https://i.pravatar.cc/150?u=owner' } },
];

export interface Repository {
  id: string;
  name: string;
  url: string;
  status: 'Installed' | 'Not Installed';
}

export interface Voucher {
  id: string;
  repoName: string;
  pullRequest: string;
  issuedTo: string;
  amountUSD: number;
  amountETH: number;
  status: 'Issued' | 'Claimed' | 'Revoked';
  createdAt: string;
}

export interface ContributorCommit {
  id: string;
  repoName: string;
  pullRequest: string;
  commitMessage: string;
  rewardUSD: number;
  rewardETH: number;
  status: 'Pending' | 'Claimed';
}

export interface Activity {
  id: string;
  description: string;
  timestamp: string;
  user: {
    name: string;
    avatarUrl: string;
  };
}

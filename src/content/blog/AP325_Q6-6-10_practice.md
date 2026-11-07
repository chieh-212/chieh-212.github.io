---
title: "AP325 Q6-6 ~ Q6-10 practice"
description: "practice my programming skill"
pubDate: 2026-10-23
heroImage: "../../assets/blog-placeholder-1.jpg"
---

## P-6-6. 方格棋盤路線
#### 思路
今天要算的是 f[i][j]，我們需要找出上一步的最大值  
所以先把上左的邊界算完，接下來就可以從 f[1][1] 開始算每一步的最大值  
##### solve.cpp
```
#include<iostream>
#include<bits/stdc++.h>
using namespace std;

int main(){
    int m, n;cin>>m>>n;
    int a[205][205] = {0};
    int f[205][205] = {0};
    for(int i=0; i<m; i++){
        for(int j=0; j<n; j++){
            cin>>a[i][j];
        }
    }
    f[0][0] = a[0][0];
    for(int i=1; i<m; i++){
        f[i][0] = f[i-1][0] + a[i][0];
    }
    for(int j=1; j<n; j++){
        f[0][j] = f[0][j-1] + a[0][j];
    }
    for(int i=1; i<m; i++){
        for(int j=1; j<n; j++){
            f[i][j] = max(f[i-1][j], f[i][j-1]) + a[i][j];
        }
    }
    cout<<f[m-1][n-1]<<endl;
    return 0;
}
```
## P-6-7. LCS
#### 思路
~~就是 LCS~~  
簡單來說就是比對 a[i] 跟 b[j]  
一樣的話就是 lcs[i][j] = lcs[i-1][j-1] +1;  
不一樣的話就是 lcs[i][j] = max(lcs[i-1][j], lcs[i][j-1]);  
btw, 我還有看到 zj 上有 another LCS，結果只是問三個字串的情況，~~三維就可以解決了~~  
##### solve.cpp
```
#include<iostream>
#include<bits/stdc++.h>
using namespace std;

int main(){
    char a[500], b[500];
    int lcs[500][500] = {0};
    cin>>a>>b;
    int m = strlen(a);
    int n = strlen(b);
    for(int i=0; i<m; i++){
        for(int j=0; j<n; j++){
            if(a[i] == b[j]){
                lcs[i+1][j+1] = lcs[i][j] +1;
            }
            else{
                lcs[i+1][j+1] = max(lcs[i-1][j], lcs[i][j-1]);
            }
        }
    }
    cout<<lcs[m][n]<<endl;
    return 0;
}
```
## P-6-8. Local alignment
#### 思路
比對 a[i] , b[j]  
然後照題目給的加減分規則去運算  
比較不一樣的是可以隨時蛋雕前面的分數，也就是說如果一樣的話 dp[i][j] = max(dp[i-1][j-1] +5, 5);   
不一樣的情況就跟上一題一樣  
最後還需要去存分數最大值  
##### solve.cpp
```
```
## P-6-9. 
#### 思路

##### solve.cpp
```
```
## P-6-10. 
#### 思路

##### solve.cpp
```
```
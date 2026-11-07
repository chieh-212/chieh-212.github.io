---
title: "THSPC113_預燒排程"
description: "一題酷酷的動態規劃"
pubDate: 2026-11-07
heroImage: "../../assets/blog-placeholder-1.jpg"
---
## 預燒排程
#### 思路
首先處理優先順序的部分，這個可以先讀 $p_i$ 再把 $s$ 跟 $t$ 塞進陣列  
我們可以直接把要燒的陣列分成兩塊，分別是 $1,\ldots,j-1$ 跟 $j,\ldots,N$  
注意 $j$ 是一個變數，也就是這題需要雙重迴圈  
然後去處理右邊那一塊的時間 + 左邊那塊的時間，找最小值就是 $dp[N]$ 了  
##### solve.cpp
```
#include<iostream>
#include<vector>
using namespace std;

int main(){
    int Q, N, p, tmps, tmpt; cin>>Q>>N;
    vector<int> s(N+1), t(N+1);
    vector<int> dpt(N+1, 1e6);
    for(int i=0; i<N; i++){
        cin>>p;
        cin>>s[p]>>t[p];
    }
    dpt[0] = 0;
    dpt[1] = t[1];
    for(int i=2; i<=N; i++){
        tmpt = t[i];
        tmps = s[i];
        dpt[i] = t[i] + dpt[i-1];
        for(int j=i-1; j>0; j--){
            tmps += s[j];
            if(tmps > Q){
                break;
            }
            else{
                tmpt = max(t[j], tmpt);
                dpt[i] = min(dpt[i], dpt[j-1] + tmpt);
            }
        }
    }
    cout<<dpt[N]<<endl;
}
```
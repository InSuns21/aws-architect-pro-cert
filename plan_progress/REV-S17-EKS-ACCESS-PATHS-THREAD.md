# REV-S17-EKS-ACCESS-PATHS-THREAD — EKSの管理経路、利用者の通信、PodのAWS権限を分ける

依存：SERVICE-S17。既存図を近くに置き、管理者からKubernetes API、利用者からALB経由でPod、PodからAWS APIの三つを説明します。EKSアクセスポリシーとKubernetes RBACの付与範囲が加算される点を照合し、IP容量や更新期限を別の判断にします。既存7節と関連演習の条件を守ります。

十項目の独立再読、AWS公式照合、PC・スマートフォン・明暗、両CI、通常マージ・公開、厳格カバレッジを確認します。

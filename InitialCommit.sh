#!/bin/bash
# examples:
# npm run init master

#一旦脚本中有命令的返回值非0，脚本立即退出不执行
set -e

branchName=$1
npm config set registry https://registry.npmjs.org/
yarn config set registry https://registry.npmjs.org/

echo "1. 创建新的孤立分支（无历史记录）"
git checkout --orphan new_branch

echo "2. 清除所有已跟踪文件的缓存"
# echo "/node_modules/" >> .gitignore
# echo "/.vscode/" >> .gitignore
# echo "/.idea/" >> .gitignore
# echo "*.tmp" >> .gitignore
# echo "*.log" >> .gitignore
# echo "*.swp" >> .gitignore
# echo "*.iml" >> .gitignore
# echo ".env.*.local" >> .gitignore

# # 3. 重新添加更新后的 .gitignore
# git add .gitignore

# 4. 清除所有已跟踪文件的缓存（关键步骤！）
# git rm -r --cached .

echo "3. 添加所有文件到暂存区（此时文件状态相当于全新提交）"
git add .

echo "4. 提交初始版本"
git commit -m "Initial commit"

echo "5. 删除原主分支:${branchName}"
git branch -D "${branchName}"

echo "6. 重命名当前分支为主分支"
git branch -m "${branchName}"

echo "7. 强制推送覆盖远程仓库（危险操作！）"
git push -f origin "${branchName}"


#
#
#
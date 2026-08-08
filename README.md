<div align="center">

<br/>

# 🟩 Heatmap Hacker

### **Make Your GitHub Contribution Graph All Green With Just One Command! 🚀**

<br/>

[![Node.js](https://img.shields.io/badge/Node.js-v14%2B-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)](https://nodejs.org/)
[![Git](https://img.shields.io/badge/Git-v2.0%2B-F05032?style=for-the-badge&logo=git&logoColor=white)](https://git-scm.com/)

<br/>

> **Heatmap Hacker** is an ultra-fast, zero-dependency Node.js automation tool designed to instantly flood your GitHub contribution heatmap with vibrant green activity across 365+ days. Set your target repository URL, run **one single command**, and watch your entire GitHub profile turn green! 🟩⚡

<br/>

<div style="width:100%;height:180px;overflow:hidden;">
  <img src="https://i.pinimg.com/1200x/44/23/c5/4423c57d3a072fdcea4238a35ef1f0bb.jpg" alt="GitHub Green Heatmap Preview" style="width:100%;height:100%;object-fit:cover;object-position:center;" />
</div>

<br/>

</div>

---

## ✨ Why Heatmap Hacker?

| | |
|:---:|:---|
| 🟩 | **Instant Green Heatmap** |
| ⚡ | **One Command Execution** |
| 🔢 | **Sequential Commit History** |
| 📅 | **Customizable Date Ranges** |
| 🔄 | **Stateful Continuation** |
| 🛡️ | **Fail-Safe & Auto-Backup** |

---

## ⚡ Quick Start

### 1. Create a New Target GitHub Repository

1. Go to [GitHub New Repository](https://github.com/new).
2. Name your repository (e.g., `heatmap-hacker`).
3. Leave it completely empty (do **not** initialize with README, `.gitignore`, or license).
4. Copy the repository HTTPS URL (e.g., `https://github.com/iamgauravchhajer/heatmap-hacker.git`).

### 2. Clone Heatmap Hacker

Clone this repository to your machine (`commit.js` and `commit.json` are included in the cloned directory):

```bash
git clone https://github.com/your-username/heatmap-hacker.git
cd heatmap-hacker
```

### 3. Configure `commit.json`

Edit `commit.json` with your desired commit count, project days, and target repository URL:

```json
{
    "totalCommits": 5000,
    "projectDays": 730,
    "remoteUrl": "https://github.com/your-username/heatmap-hacker.git",
    "commitNo": 0
}
```

### 4. Turn Your Heatmap Green 🟩

Run **one single command**:

```bash
node commit.js
```

Sit back and refresh your GitHub profile — your heatmap is now completely green! 🎉

---

## ⚙️ Configuration Reference

| Field | Type | Default | Description |
| :--- | :---: | :---: | :--- |
| `totalCommits` | `number` | `2000` | Number of sequential commits to generate and push. |
| `projectDays` | `number` | `365` | Historical day window to fill with green contribution activity. |
| `remoteUrl` | `string` | `""` | Target GitHub repository URL to push commits to. |
| `commitNo` | `number` | `0` | Auto-managed state tracking the current commit index. |

---

## 👨‍💻 Developer & Credits

<div align="center">

Developed with ❤️ by **[Gaurav Chhajer](https://github.com/iamgauravchhajer)**.

<br/>
⭐ **If Heatmap Hacker made your profile look awesome, please star this repository on GitHub!**

<br/>
</div>

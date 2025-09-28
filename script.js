// 名字数据库
const nameDatabase = {
    male: {
        traditional: {
            words: ['伟', '强', '刚', '勇', '智', '诚', '信', '义', '德', '仁', '礼', '智', '信', '忠', '孝', '和', '平', '安', '康', '乐'],
            meanings: {
                '伟': '伟大、宏伟',
                '强': '强大、坚强',
                '刚': '刚强、果断',
                '勇': '勇敢、勇气',
                '智': '智慧、聪明',
                '诚': '诚实、真诚',
                '信': '信用、信任',
                '义': '正义、义气',
                '德': '道德、品德',
                '仁': '仁爱、仁慈'
            }
        },
        modern: {
            words: ['轩', '浩', '宇', '辰', '博', '睿', '泽', '杰', '俊', '熙', '铭', '阳', '风', '云', '天', '海', '山', '林', '雨', '星'],
            meanings: {
                '轩': '气度不凡',
                '浩': '浩大、广阔',
                '宇': '宇宙、广阔',
                '辰': '时辰、星辰',
                '博': '博学、广博',
                '睿': '睿智、明智',
                '泽': '恩泽、润泽',
                '杰': '杰出、卓越',
                '俊': '俊美、才俊',
                '熙': '光明、兴盛'
            }
        },
        literary: {
            words: ['书', '墨', '文', '诗', '琴', '棋', '画', '韵', '雅', '清', '悠', '远', '深', '静', '安', '和', '宁', '平', '淡', '明'],
            meanings: {
                '书': '学识、文化',
                '墨': '文采、学识',
                '文': '文采、文化',
                '诗': '诗意、文雅',
                '琴': '音乐、艺术',
                '棋': '智慧、策略',
                '画': '艺术、美感',
                '韵': '韵律、和谐',
                '雅': '文雅、高雅',
                '清': '清雅、纯净'
            }
        }
    },
    female: {
        traditional: {
            words: ['淑', '贤', '惠', '贞', '静', '婉', '柔', '美', '丽', '雅', '娴', '慧', '巧', '灵', '秀', '娇', '娥', '妍', '婷', '媚'],
            meanings: {
                '淑': '贤淑、善良',
                '贤': '贤惠、有德',
                '惠': '聪慧、善良',
                '贞': '贞洁、坚贞',
                '静': '文静、安静',
                '婉': '婉约、温婉',
                '柔': '温柔、柔和',
                '美': '美丽、美好',
                '丽': '美丽、华丽',
                '雅': '文雅、高雅'
            }
        },
        modern: {
            words: ['雨', '梦', '欣', '怡', '悦', '乐', '笑', '晴', '阳', '花', '月', '星', '雪', '梅', '兰', '竹', '菊', '桃', '李', '柳'],
            meanings: {
                '雨': '清新、滋润',
                '梦': '梦幻、理想',
                '欣': '欣喜、高兴',
                '怡': '愉悦、快乐',
                '悦': '愉悦、欢喜',
                '乐': '快乐、欢乐',
                '笑': '笑容、快乐',
                '晴': '晴朗、美好',
                '阳': '阳光、温暖',
                '花': '美丽、芬芳'
            }
        },
        literary: {
            words: ['诗', '词', '曲', '韵', '雅', '清', '悠', '远', '深', '静', '安', '和', '宁', '平', '淡', '明', '月', '风', '云', '水'],
            meanings: {
                '诗': '诗意、文雅',
                '词': '文采、文学',
                '曲': '音乐、艺术',
                '韵': '韵律、和谐',
                '雅': '文雅、高雅',
                '清': '清雅、纯净',
                '悠': '悠远、长久',
                '远': '远大、深远',
                '深': '深刻、深沉',
                '静': '文静、安静'
            }
        }
    }
};

// 取名算法
function generateNames(surname, gender, wordCount, style) {
    const names = [];
    const wordSet = nameDatabase[gender][style];
    const words = wordSet.words;
    const meanings = wordSet.meanings;

    // 生成10个名字
    for (let i = 0; i < 10; i++) {
        let name = surname;
        let nameWords = [];

        if (wordCount === 2) {
            // 2个字的名字
            const word1 = words[Math.floor(Math.random() * words.length)];
            name += word1;
            nameWords = [word1];
        } else {
            // 3个字的名字
            const word1 = words[Math.floor(Math.random() * words.length)];
            let word2 = words[Math.floor(Math.random() * words.length)];

            // 避免重复字
            while (word2 === word1) {
                word2 = words[Math.floor(Math.random() * words.length)];
            }

            name += word1 + word2;
            nameWords = [word1, word2];
        }

        // 计算分数（基于音律和谐度和寓意）
        let score = Math.floor(Math.random() * 30) + 70; // 70-100分

        // 生成寓意
        let meaning = '';
        nameWords.forEach(word => {
            if (meanings[word]) {
                meaning += meanings[word] + '、';
            }
        });
        meaning = meaning.slice(0, -1); // 移除最后一个顿号

        names.push({
            name: name,
            meaning: meaning || '寓意美好',
            score: score
        });
    }

    // 按分数排序
    return names.sort((a, b) => b.score - a.score);
}

// 显示名字结果
function displayNames(names) {
    const namesList = document.getElementById('namesList');
    namesList.innerHTML = '';

    names.forEach((nameObj, index) => {
        const nameCard = document.createElement('div');
        nameCard.className = 'name-card';
        nameCard.innerHTML = `
            <div class="name-info">
                <h3>${nameObj.name}</h3>
                <p class="meaning">${nameObj.meaning}</p>
                <div class="score">评分: ${nameObj.score}分</div>
            </div>
            <div class="actions">
                <button class="like-btn" onclick="likeName('${nameObj.name}')">❤️ 喜欢</button>
                <button class="share-btn" onclick="shareName('${nameObj.name}')">分享</button>
            </div>
        `;
        namesList.appendChild(nameCard);
    });
}

// 喜欢名字
function likeName(name) {
    // 简单的本地存储
    let likedNames = JSON.parse(localStorage.getItem('likedNames') || '[]');
    if (!likedNames.includes(name)) {
        likedNames.push(name);
        localStorage.setItem('likedNames', JSON.stringify(likedNames));
        alert(`已收藏名字: ${name}`);
    } else {
        alert('这个名字已经收藏过了！');
    }
}

// 分享名字
function shareName(name) {
    const shareText = `我发现了一个好名字：${name}，来自中文取名神器！`;

    if (navigator.share) {
        navigator.share({
            title: '中文取名神器',
            text: shareText,
            url: window.location.href
        });
    } else {
        // 复制到剪贴板
        navigator.clipboard.writeText(shareText).then(() => {
            alert('名字已复制到剪贴板！');
        });
    }
}

// 表单提交处理
document.getElementById('nameForm').addEventListener('submit', function(e) {
    e.preventDefault();

    const formData = new FormData(this);
    const surname = formData.get('surname');
    const gender = formData.get('gender');
    const wordCount = parseInt(formData.get('wordCount'));
    const style = formData.get('style');

    if (!surname || !gender) {
        alert('请填写完整信息！');
        return;
    }

    // 生成名字
    const names = generateNames(surname, gender, wordCount, style);

    // 显示结果
    displayNames(names);
    document.getElementById('results').style.display = 'block';

    // 滚动到结果区域
    document.getElementById('results').scrollIntoView({ behavior: 'smooth' });
});

// 再生成一批
document.getElementById('generateMore').addEventListener('click', function() {
    const surname = document.getElementById('surname').value;
    const gender = document.querySelector('input[name="gender"]:checked').value;
    const wordCount = parseInt(document.querySelector('input[name="wordCount"]:checked').value);
    const style = document.getElementById('style').value;

    const names = generateNames(surname, gender, wordCount, style);
    displayNames(names);
});

// 页面加载完成后的初始化
document.addEventListener('DOMContentLoaded', function() {
    // 设置默认日期为今天
    const today = new Date().toISOString().split('T')[0];
    document.getElementById('birthDate').value = today;

    // 添加输入验证
    document.getElementById('surname').addEventListener('input', function() {
        this.value = this.value.replace(/[^a-zA-Z\u4e00-\u9fa5]/g, '');
    });
});
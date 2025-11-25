// ===== APP INITIALIZATION =====
class VibeApp {
    constructor() {
        this.currentScreen = 'feed';
        this.currentVideoIndex = 0;
        this.videos = [];
        this.users = [];
        this.comments = [];
        this.isPlaying = false;
        this.touchStartY = 0;
        this.touchEndY = 0;
        
        // 🚀 Phase 2: AI Recommendation System
        this.recommendationEngine = new RecommendationEngine();
        this.userPreferences = new UserPreferenceTracker();
        this.contentAnalyzer = new ContentAnalyzer();
        this.analytics = new AnalyticsManager();
        
        this.init();
    }
    
    async init() {
        try {
            this.showLoading();
            await this.loadMockData();
            this.setupEventListeners();
            this.initializeScreens();
            this.hideLoading();
            this.showToast('مرحباً بك في هاوليك!');
            
            // Initialize first video
            this.loadVideo(0);
        } catch (error) {
            console.error('App initialization failed:', error);
            this.hideLoading();
            this.showToast('حدث خطأ في تحميل التطبيق', 'error');
        }
    }
    
    showLoading() {
        document.getElementById('loading-overlay').classList.add('show');
    }
    
    hideLoading() {
        setTimeout(() => {
            document.getElementById('loading-overlay').classList.remove('show');
        }, 500);
    }
    
    showToast(message, type = 'success') {
        const toast = document.getElementById('notification-toast');
        const messageElement = document.getElementById('toastMessage');
        
        messageElement.textContent = message;
        toast.classList.add('show');
        
        if (type === 'error') {
            toast.style.borderLeftColor = 'var(--error)';
        } else {
            toast.style.borderLeftColor = 'var(--primary-500)';
        }
        
        setTimeout(() => {
            toast.classList.remove('show');
        }, 3000);
    }
    
    // ===== MOCK DATA =====
    async loadMockData() {
        this.users = [
            {
                id: 1,
                username: 'sara_creative',
                displayName: 'سارة الإبداعية',
                avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face',
                bio: 'مصممة جرافيك ومطورة محتوى | أحب الفن الرقمي والإبداع',
                followers: 12500,
                following: 890,
                posts: 47,
                verified: true
            },
            {
                id: 2,
                username: 'ahmad_dancer',
                displayName: 'أحمد الراقص',
                avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
                bio: 'راقص هوب هوب | مدرب رقص | محتوى كوميدي',
                followers: 8900,
                following: 654,
                posts: 32,
                verified: false
            },
            {
                id: 3,
                username: 'fatima_chef',
                displayName: 'فاطمة الشيف',
                avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
                bio: 'شيف مختص في الحلويات العربية | وصفات سهلة ولذيذة',
                followers: 15600,
                following: 234,
                posts: 89,
                verified: true
            }
        ];
        
        this.videos = [
            {
                id: 1,
                userId: 1,
                videoUrl: 'https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_1mb.mp4',
                thumbnail: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=300&h=400&fit=crop',
                description: 'مرحباً من هنا! أحب التصميم والإبداع. ما رأيكم في هذا العمل الجديد؟ #تصميم #إبداع #فن',
                hashtags: ['#تصميم', '#إبداع', '#فن', '#رسم_رقمي'],
                music: 'أغنية إبداعية - صوتي الخاص',
                likes: 234,
                comments: 18,
                shares: 7,
                category: 'education',
                views: 1200,
                duration: 15,
                createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000)
            },
            {
                id: 2,
                userId: 2,
                videoUrl: 'https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_2mb.mp4',
                thumbnail: 'https://images.unsplash.com/photo-1547036967-23d11aacaee0?w=300&h=400&fit=crop',
                description: 'رقصة جديدة! تعبت أكسجين بعد التمرين 🔥 من يستطيع مجاراتي؟ #رقص #هوب_هوب #تحدي',
                hashtags: ['#رقص', '#هوب_هوب', '#تحدي', '#رياضة'],
                music: 'Beats Hip Hop - مجاني',
                likes: 567,
                comments: 45,
                shares: 23,
                category: 'dance',
                views: 3400,
                duration: 20,
                createdAt: new Date(Date.now() - 4 * 60 * 60 * 1000)
            },
            {
                id: 3,
                userId: 3,
                videoUrl: 'https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_1mb.mp4',
                thumbnail: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=300&h=400&fit=crop',
                description: 'وصفة كيك الشوكولاتة اللذيذة! سهلة وسريعة جداً. جربوها وأخبروني بالنتيجة 🍰 #طبخ #حلويات #وصفات',
                hashtags: ['#طبخ', '#حلويات', '#وصفات', '#شوكولاتة'],
                music: 'موسيقى هادئة - من كوكيز',
                likes: 123,
                comments: 12,
                shares: 8,
                category: 'cooking',
                views: 890,
                duration: 30,
                createdAt: new Date(Date.now() - 6 * 60 * 60 * 1000)
            }
        ];
        
        this.comments = [
            {
                id: 1,
                videoId: 1,
                userId: 2,
                username: 'ahmad_dancer',
                avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
                text: 'عمل رائع! تحبين التصميم فعلاً 💪',
                likes: 5,
                time: 'منذ ساعتين',
                replies: []
            },
            {
                id: 2,
                videoId: 1,
                userId: 3,
                username: 'fatima_chef',
                avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
                text: 'بالتوفيق! أرى تطور واضح في أعمالك ✨',
                likes: 3,
                time: 'منذ ساعة',
                replies: []
            }
        ];
    }
    
    // ===== SCREEN MANAGEMENT =====
    initializeScreens() {
        const screens = document.querySelectorAll('.screen');
        screens.forEach(screen => {
            screen.style.display = 'block';
        });
        
        this.showScreen('feed');
    }
    
    showScreen(screenName) {
        // Hide all screens
        document.querySelectorAll('.screen').forEach(screen => {
            screen.classList.remove('active');
        });
        
        // Show target screen
        const targetScreen = document.getElementById(`${screenName}-screen`);
        if (targetScreen) {
            targetScreen.classList.add('active');
            this.currentScreen = screenName;
            
            // Update navigation
            document.querySelectorAll('.nav-btn').forEach(btn => {
                btn.classList.remove('active');
            });
            document.querySelector(`[data-screen="${screenName}"]`).classList.add('active');
            
            // Load screen-specific content
            this.loadScreenContent(screenName);
        }
    }
    
    loadScreenContent(screenName) {
        switch (screenName) {
            case 'feed':
                this.loadVideo(this.currentVideoIndex);
                break;
            case 'search':
                this.loadSearchContent();
                break;
            case 'recommendations':
                this.loadRecommendations();
                break;
            case 'messages':
                this.loadMessages();
                break;
            case 'profile':
                this.loadProfile();
                break;
        }
    }
    
    // ===== VIDEO FEED =====
    loadVideo(index) {
        if (index < 0 || index >= this.videos.length) return;
        
        this.currentVideoIndex = index;
        const video = this.videos[index];
        const user = this.users.find(u => u.id === video.userId);
        
        if (!user) return;
        
        // 🚀 Track video view start for recommendation engine
        this.recommendationEngine.trackUserInteraction(video.id, 'watch_start', {
            timestamp: Date.now(),
            screen: this.currentScreen
        });
        
        // Update video info
        document.getElementById('currentUserAvatar').src = user.avatar;
        document.getElementById('currentUsername').textContent = `@${user.username}`;
        document.getElementById('currentDescription').textContent = video.description;
        document.getElementById('currentHashtags').innerHTML = video.hashtags.map(tag => 
            `<span class="hashtag">${tag}</span>`
        ).join('');
        document.getElementById('currentMusic').textContent = video.music;
        
        // Update action counts
        document.getElementById('likeCount').textContent = video.likes;
        document.getElementById('commentCount').textContent = video.comments;
        document.getElementById('shareCount').textContent = video.shares;
        
        // Update video source
        const videoElement = document.querySelector('.video-item video');
        if (videoElement) {
            videoElement.src = video.videoUrl;
            videoElement.poster = video.thumbnail;
            
            // 🚀 Track video playback events for recommendation learning
            this.setupVideoTracking(video, videoElement);
        }
        
        // Add video item if it doesn't exist
        this.ensureVideoElement(index);
    }
    
    // 🚀 Setup video playback tracking for recommendation engine
    setupVideoTracking(video, videoElement) {
        let watchStartTime = Date.now();
        let watchTime = 0;
        let hasReportedCompletion = false;
        
        videoElement.addEventListener('loadedmetadata', () => {
            video.views = (video.views || 0) + 1;
        });
        
        videoElement.addEventListener('timeupdate', () => {
            if (!hasReportedCompletion && videoElement.currentTime > videoElement.duration * 0.8) {
                hasReportedCompletion = true;
                
                // Track watch completion (80% or more watched)
                watchTime = Date.now() - watchStartTime;
                this.recommendationEngine.trackUserInteraction(video.id, 'watch_complete', {
                    watchTime: watchTime,
                    watchPercentage: 80
                });
                
                this.analytics.recordInteraction('current-user', video.id, 'watch_complete');
            }
        });
        
        videoElement.addEventListener('pause', () => {
            watchTime += Date.now() - watchStartTime;
        });
        
        videoElement.addEventListener('play', () => {
            watchStartTime = Date.now();
        });
        
        videoElement.addEventListener('ended', () => {
            if (!hasReportedCompletion) {
                watchTime = Date.now() - watchStartTime;
                this.recommendationEngine.trackUserInteraction(video.id, 'watch_complete', {
                    watchTime: watchTime,
                    watchPercentage: 100
                });
                hasReportedCompletion = true;
            }
        });
    }
    
    ensureVideoElement(index) {
        const videoFeed = document.getElementById('videoFeed');
        let videoItem = videoFeed.children[index];
        
        if (!videoItem) {
            videoItem = document.createElement('div');
            videoItem.className = 'video-item';
            videoItem.innerHTML = `
                <video autoplay muted loop playsinline>
                    <source src="${this.videos[index].videoUrl}" type="video/mp4">
                </video>
            `;
            videoFeed.appendChild(videoItem);
        }
        
        // Update active state
        Array.from(videoFeed.children).forEach((item, i) => {
            item.classList.toggle('active', i === index);
        });
    }
    
    // ===== INTERACTIONS =====
    setupEventListeners() {
        // Navigation
        document.querySelectorAll('.nav-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const screen = e.currentTarget.getAttribute('data-screen');
                this.showScreen(screen);
            });
        });
        
        // Action buttons
        document.querySelectorAll('.action-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const action = e.currentTarget.getAttribute('data-action');
                this.handleAction(action);
            });
        });
        
        // Touch/swipe events for video navigation
        document.addEventListener('touchstart', (e) => {
            this.touchStartY = e.touches[0].clientY;
        }, { passive: true });
        
        document.addEventListener('touchend', (e) => {
            this.touchEndY = e.changedTouches[0].clientY;
            this.handleSwipe();
        }, { passive: true });
        
        // Search functionality
        const searchInput = document.getElementById('searchInput');
        if (searchInput) {
            searchInput.addEventListener('input', (e) => {
                this.handleSearch(e.target.value);
            });
        }
        
        // Upload functionality
        const fileInput = document.getElementById('fileInput');
        if (fileInput) {
            fileInput.addEventListener('change', (e) => {
                this.handleFileUpload(e.target.files[0]);
            });
        }
        
        // Comment functionality
        const commentInput = document.getElementById('commentInput');
        if (commentInput) {
            commentInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    this.sendComment();
                }
            });
        }
        
        // Category filters
        document.querySelectorAll('.category-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                document.querySelectorAll('.category-btn').forEach(b => b.classList.remove('active'));
                e.currentTarget.classList.add('active');
                this.filterByCategory(e.currentTarget.getAttribute('data-category'));
            });
        });
        
        // Modal close events
        document.addEventListener('click', (e) => {
            if (e.target.classList.contains('modal')) {
                this.closeModal(e.target.id);
            }
        });
    }
    
    handleAction(action) {
        const video = this.videos[this.currentVideoIndex];
        
        switch (action) {
            case 'like':
                this.handleLike(video);
                // 🚀 Track like for recommendation engine
                this.recommendationEngine.trackUserInteraction(
                    video.id, 
                    'like', 
                    { timestamp: Date.now() }
                );
                break;
            case 'comment':
                this.showComments();
                this.recommendationEngine.trackUserInteraction(video.id, 'comment');
                break;
            case 'share':
                this.handleShare(video);
                this.recommendationEngine.trackUserInteraction(video.id, 'share');
                break;
            case 'more':
                this.showMoreOptions();
                break;
        }
    }
    
    handleLike(video) {
        const likeBtn = document.querySelector('.like-btn');
        const likeCount = document.getElementById('likeCount');
        const isLiked = likeBtn.classList.contains('liked');
        
        if (isLiked) {
            likeBtn.classList.remove('liked');
            video.likes--;
            this.showToast('تم إلغاء الإعجاب');
        } else {
            likeBtn.classList.add('liked');
            video.likes++;
            this.showToast('أعجبني هذا الفيديو ❤️');
        }
        
        likeCount.textContent = video.likes;
        this.triggerHaptic();
    }
    
    handleShare(video) {
        if (navigator.share) {
            navigator.share({
                title: 'شاهد هذا الفيديو الرائع!',
                text: video.description,
                url: window.location.href
            });
        } else {
            // Fallback - copy to clipboard
            navigator.clipboard.writeText(video.description).then(() => {
                this.showToast('تم نسخ النص للحافظة 📋');
            });
        }
        
        video.shares++;
        document.getElementById('shareCount').textContent = video.shares;
        this.triggerHaptic();
    }
    
    showComments() {
        const modal = document.getElementById('comment-modal');
        this.loadComments();
        modal.classList.add('show');
    }
    
    loadComments() {
        const commentsList = document.getElementById('commentsList');
        const video = this.videos[this.currentVideoIndex];
        const videoComments = this.comments.filter(c => c.videoId === video.id);
        
        commentsList.innerHTML = videoComments.map(comment => `
            <div class="comment-item">
                <img src="${comment.avatar}" alt="${comment.username}" class="comment-avatar">
                <div class="comment-content">
                    <div class="comment-header">
                        <span class="comment-username">${comment.username}</span>
                        <span class="comment-time">${comment.time}</span>
                    </div>
                    <div class="comment-text">${comment.text}</div>
                    <div class="comment-actions">
                        <button class="comment-action" onclick="app.likeComment(${comment.id})">
                            <span>❤️</span> ${comment.likes}
                        </button>
                        <button class="comment-action" onclick="app.replyToComment(${comment.id})">
                            رد
                        </button>
                    </div>
                </div>
            </div>
        `).join('');
    }
    
    sendComment() {
        const input = document.getElementById('commentInput');
        const text = input.value.trim();
        
        if (!text) return;
        
        const comment = {
            id: Date.now(),
            videoId: this.videos[this.currentVideoIndex].id,
            userId: 1, // Current user
            username: 'أنت',
            avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face',
            text: text,
            likes: 0,
            time: 'الآن',
            replies: []
        };
        
        this.comments.push(comment);
        this.videos[this.currentVideoIndex].comments++;
        
        input.value = '';
        this.loadComments();
        document.getElementById('commentCount').textContent = this.videos[this.currentVideoIndex].comments;
        this.showToast('تم إضافة التعليق 💬');
        this.triggerHaptic();
    }
    
    closeModal(modalId) {
        document.getElementById(modalId).classList.remove('show');
    }
    
    // ===== GESTURE HANDLING =====
    handleSwipe() {
        const threshold = 50;
        const diff = this.touchStartY - this.touchEndY;
        
        if (Math.abs(diff) > threshold) {
            if (diff > 0) {
                // Swipe up - next video
                this.nextVideo();
            } else {
                // Swipe down - previous video
                this.prevVideo();
            }
        }
    }
    
    nextVideo() {
        if (this.currentVideoIndex < this.videos.length - 1) {
            this.loadVideo(this.currentVideoIndex + 1);
        } else {
            this.showToast('وصلت إلى آخر فيديو 📱');
        }
    }
    
    prevVideo() {
        if (this.currentVideoIndex > 0) {
            this.loadVideo(this.currentVideoIndex - 1);
        } else {
            this.showToast('هذا أول فيديو 🏠');
        }
    }
    
    // ===== SEARCH =====
    loadSearchContent() {
        this.renderTrendingVideos();
    }
    
    renderTrendingVideos() {
        const container = document.getElementById('trendingVideos');
        const trending = this.videos.slice(0, 6);
        
        container.innerHTML = trending.map(video => {
            const user = this.users.find(u => u.id === video.userId);
            return `
                <div class="trending-video-item" onclick="app.playVideo(${video.id})">
                    <img src="${video.thumbnail}" alt="Video thumbnail" class="trending-thumbnail">
                    <div class="trending-info">
                        <div class="trending-user">@${user.username}</div>
                        <div class="trending-stats">${video.views} مشاهدة • ${video.likes} إعجاب</div>
                    </div>
                </div>
            `;
        }).join('');
    }
    
    playVideo(videoId) {
        const videoIndex = this.videos.findIndex(v => v.id === videoId);
        if (videoIndex !== -1) {
            this.showScreen('feed');
            this.loadVideo(videoIndex);
        }
    }
    
    handleSearch(query) {
        if (query.length < 2) return;
        
        // Simulate search results
        const results = this.videos.filter(video => 
            video.description.toLowerCase().includes(query.toLowerCase()) ||
            video.hashtags.some(tag => tag.toLowerCase().includes(query.toLowerCase()))
        );
        
        this.renderSearchResults(results);
    }
    
    renderSearchResults(results) {
        const container = document.getElementById('trendingVideos');
        container.innerHTML = results.map(video => {
            const user = this.users.find(u => u.id === video.userId);
            return `
                <div class="search-result-item" onclick="app.playVideo(${video.id})">
                    <img src="${video.thumbnail}" alt="Video thumbnail" class="search-thumbnail">
                    <div class="search-info">
                        <div class="search-user">@${user.username}</div>
                        <div class="search-description">${video.description.substring(0, 60)}...</div>
                    </div>
                </div>
            `;
        }).join('') || '<div class="no-results">لا توجد نتائج</div>';
    }
    
    filterByCategory(category) {
        if (category === 'all') {
            this.renderTrendingVideos();
        } else {
            const filtered = this.videos.filter(video => video.category === category);
            this.renderSearchResults(filtered);
        }
    }
    
    // ===== UPLOAD =====
    handleFileUpload(file) {
        if (!file) return;
        
        if (!file.type.startsWith('video/')) {
            this.showToast('يرجى اختيار ملف فيديو صالح', 'error');
            return;
        }
        
        const uploadArea = document.getElementById('uploadArea');
        const videoEditor = document.getElementById('videoEditor');
        const previewVideo = document.getElementById('previewVideo');
        
        // Hide upload area, show editor
        uploadArea.style.display = 'none';
        videoEditor.style.display = 'block';
        
        // Create local URL for preview
        const videoURL = URL.createObjectURL(file);
        previewVideo.src = videoURL;
        
        this.showToast('تم تحميل الفيديو بنجاح! 🎬');
    }
    
    resetUpload() {
        document.getElementById('uploadArea').style.display = 'block';
        document.getElementById('videoEditor').style.display = 'none';
        document.getElementById('fileInput').value = '';
    }
    
    publishVideo() {
        this.showLoading();
        
        // Simulate publishing process
        setTimeout(() => {
            this.hideLoading();
            this.showToast('تم نشر الفيديو بنجاح! 🚀');
            this.resetUpload();
            this.showScreen('feed');
            
            // Add to videos array (simulate)
            const newVideo = {
                id: this.videos.length + 1,
                userId: 1,
                videoUrl: URL.createObjectURL(document.getElementById('fileInput').files[0]),
                thumbnail: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=300&h=400&fit=crop',
                description: 'فيديو جديد من التطبيق!',
                hashtags: ['#جديد', '#فيديو'],
                music: 'موسيقى افتراضية',
                likes: 0,
                comments: 0,
                shares: 0,
                category: 'general',
                views: 0,
                duration: 15,
                createdAt: new Date()
            };
            
            this.videos.unshift(newVideo);
        }, 2000);
    }
    
    // ===== MESSAGES =====
    loadMessages() {
        const chatList = document.getElementById('chatList');
        const mockChats = [
            {
                id: 1,
                username: 'sara_creative',
                avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face',
                preview: 'مرحباً! أحببت عملك الأخير 😊',
                time: 'منذ 5 دقائق',
                unread: 2
            },
            {
                id: 2,
                username: 'ahmad_dancer',
                avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
                preview: 'هل تريدين التعاون في مشروع جديد؟',
                time: 'منذ ساعة',
                unread: 0
            }
        ];
        
        chatList.innerHTML = mockChats.map(chat => `
            <div class="chat-item" onclick="app.openChat(${chat.id})">
                <img src="${chat.avatar}" alt="${chat.username}" class="chat-avatar">
                <div class="chat-info">
                    <div class="chat-name">${chat.username}</div>
                    <div class="chat-preview">${chat.preview}</div>
                </div>
                <div class="chat-time">${chat.time}</div>
                ${chat.unread > 0 ? `<div class="unread-badge">${chat.unread}</div>` : ''}
            </div>
        `).join('');
    }
    
    openChat(chatId) {
        this.showToast('فتح المحادثة... 💬');
    }
    
    // ===== PROFILE =====
    loadProfile() {
        const currentUser = this.users[0]; // Current logged in user
        const userVideos = this.videos.filter(v => v.userId === currentUser.id);
        
        document.getElementById('profileAvatar').src = currentUser.avatar;
        document.getElementById('profileName').textContent = currentUser.displayName;
        document.getElementById('profileBio').textContent = currentUser.bio;
        document.getElementById('userPosts').textContent = userVideos.length;
        document.getElementById('userFollowers').textContent = currentUser.followers.toLocaleString();
        document.getElementById('userFollowing').textContent = currentUser.following.toLocaleString();
        
        this.renderProfileContent(userVideos);
    }
    
    renderProfileContent(videos) {
        const contentGrid = document.getElementById('profileContent');
        contentGrid.innerHTML = videos.map(video => `
            <div class="content-item" onclick="app.playVideo(${video.id})">
                <img src="${video.thumbnail}" alt="User content" loading="lazy">
            </div>
        `).join('') || '<div class="no-content">لا توجد محتوى بعد</div>';
    }
    
    // ===== UTILITIES =====
    triggerHaptic() {
        // Simulate haptic feedback for mobile devices
        if ('vibrate' in navigator) {
            navigator.vibrate(50);
        }
    }
    
    showMoreOptions() {
        this.showToast('خيارات إضافية...', 'info');
    }
    
    likeComment(commentId) {
        const comment = this.comments.find(c => c.id === commentId);
        if (comment) {
            comment.likes++;
            this.loadComments();
            this.showToast('أعجبني التعomentar ❤️');
        }
    }
    
    replyToComment(commentId) {
        const input = document.getElementById('commentInput');
        input.focus();
        input.placeholder = 'اكتب ردك...';
        this.showToast('يمكنك الرد على التعليق 💬');
    }
}

// ===== GLOBAL FUNCTIONS =====
function closeModal(modalId) {
    document.getElementById(modalId).classList.remove('show');
}

function resetUpload() {
    app.resetUpload();
}

function publishVideo() {
    app.publishVideo();
}

function sendComment() {
    app.sendComment();
}

// ===== APP INITIALIZATION =====
let app;

document.addEventListener('DOMContentLoaded', () => {
    // Hide splash screen after animation
    setTimeout(() => {
        document.getElementById('splash-screen').style.display = 'none';
        document.getElementById('app').style.display = 'block';
        
        // Initialize app
        app = new VibeApp();
    }, 2800);
});

// ===== PWA FUNCTIONALITY =====
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js')
            .then(registration => {
                console.log('SW registered: ', registration);
            })
            .catch(registrationError => {
                console.log('SW registration failed: ', registrationError);
            });
    });
}

// ===== PERFORMANCE OPTIMIZATION =====
window.addEventListener('beforeunload', () => {
    // Clean up resources
    const videos = document.querySelectorAll('video');
    videos.forEach(video => {
        video.pause();
        video.src = '';
    });
});

// Prevent context menu on long press (mobile)
document.addEventListener('contextmenu', (e) => {
    e.preventDefault();
});

// Handle visibility change (pause videos when app is hidden)
document.addEventListener('visibilitychange', () => {
    const videos = document.querySelectorAll('video');
    videos.forEach(video => {
        if (document.hidden) {
            video.pause();
        } else {
            video.play();
        }
    });
});

// ===== PHASE 2: AI RECOMMENDATION SYSTEM =====

class RecommendationEngine {
    constructor() {
        this.userBehavior = new Map();
        this.contentTags = new Map();
        this.userProfiles = new Map();
        this.recommendationCache = new Map();
        this.init();
    }
    
    init() {
        this.loadUserProfiles();
        this.setupContentTags();
    }
    
    // Track user interactions for learning preferences
    trackUserInteraction(videoId, action, metadata = {}) {
        const userId = 'current-user'; // In real app, get from auth
        const timestamp = Date.now();
        
        if (!this.userBehavior.has(userId)) {
            this.userBehavior.set(userId, []);
        }
        
        this.userBehavior.get(userId).push({
            videoId,
            action,
            metadata,
            timestamp
        });
        
        this.updateUserProfile(userId, videoId, action);
        this.analytics.recordInteraction(userId, videoId, action);
    }
    
    // Analyze user preferences and build profile
    updateUserProfile(userId, videoId, action) {
        const video = app.videos.find(v => v.id === videoId);
        if (!video) return;
        
        let userProfile = this.userProfiles.get(userId) || {
            likedTags: new Map(),
            watchedCategories: new Map(),
            interactionHistory: [],
            preferredDuration: 'all',
            preferredCreators: new Set()
        };
        
        // Update preferences based on action
        if (action === 'like' || action === 'watch_complete') {
            // Increase weight for tags and categories
            video.tags?.forEach(tag => {
                const currentWeight = userProfile.likedTags.get(tag) || 0;
                userProfile.likedTags.set(tag, currentWeight + 1);
            });
            
            const category = video.category || 'general';
            const currentWeight = userProfile.watchedCategories.get(category) || 0;
            userProfile.watchedCategories.set(category, currentWeight + 1);
        }
        
        // Track watch time for duration preferences
        if (action === 'watch_partial') {
            userProfile.interactionHistory.push({
                videoId,
                watchTime: metadata.watchTime || 0,
                timestamp: Date.now()
            });
        }
        
        this.userProfiles.set(userId, userProfile);
        this.saveUserProfiles();
    }
    
    // Generate personalized recommendations
    generateRecommendations(userId, count = 10) {
        const cacheKey = `${userId}_${count}`;
        const cached = this.recommendationCache.get(cacheKey);
        
        // Return cached recommendations if recent (5 minutes)
        if (cached && Date.now() - cached.timestamp < 300000) {
            return cached.recommendations;
        }
        
        const userProfile = this.userProfiles.get(userId);
        const allVideos = app.videos.filter(v => v.id !== this.getLastWatchedVideo(userId));
        
        const scoredVideos = allVideos.map(video => ({
            video,
            score: this.calculateRelevanceScore(video, userProfile)
        }));
        
        // Sort by score and return top recommendations
        const recommendations = scoredVideos
            .sort((a, b) => b.score - a.score)
            .slice(0, count)
            .map(item => item.video);
        
        // Cache results
        this.recommendationCache.set(cacheKey, {
            recommendations,
            timestamp: Date.now()
        });
        
        return recommendations;
    }
    
    // Calculate relevance score for a video
    calculateRelevanceScore(video, userProfile) {
        let score = 0;
        
        // Tag-based scoring (highest weight)
        if (video.tags && userProfile.likedTags) {
            video.tags.forEach(tag => {
                const tagWeight = userProfile.likedTags.get(tag) || 0;
                score += tagWeight * 3; // Increased tag weight
            });
        }
        
        // Category-based scoring
        const category = video.category || 'عام';
        const categoryWeight = userProfile.watchedCategories.get(category) || 0;
        score += categoryWeight * 2.5;
        
        // Creator preference scoring
        if (userProfile.preferredCreators && userProfile.preferredCreators.has(video.creator)) {
            score += 8; // Strong preference for known creators
        }
        
        // Duration preference scoring
        if (video.duration) {
            const duration = this.parseDuration(video.duration);
            const avgWatchTime = userProfile.interactionHistory.length > 0 ? 
                userProfile.interactionHistory.reduce((sum, h) => sum + h.watchTime, 0) / userProfile.interactionHistory.length : 0;
            
            if (duration && avgWatchTime > 0) {
                const durationMatch = Math.max(0, 1 - Math.abs(duration - avgWatchTime) / Math.max(duration, avgWatchTime));
                score += durationMatch * 3;
            }
        }
        
        // Recency bonus (newer content gets boost)
        const videoAge = (Date.now() - video.uploadDate) / (1000 * 60 * 60 * 24);
        const recencyBonus = Math.max(0, (14 - videoAge) / 14) * 2; // 2-week window
        score += recencyBonus;
        
        // Quality score based on engagement
        const views = video.views || 0;
        const likes = video.likes || 0;
        const shares = video.shares || 0;
        const comments = video.comments?.length || 0;
        
        if (views > 0) {
            const engagementRate = (likes + shares + comments) / views;
            const qualityScore = Math.min(10, engagementRate * 50); // Cap at 10
            score += qualityScore;
        }
        
        // Watch history penalty (avoid showing already watched videos high in list)
        const alreadyWatched = userProfile.interactionHistory.some(h => h.videoId === video.id);
        if (alreadyWatched) {
            score *= 0.1; // Reduce score significantly for watched content
        }
        
        // Add personalization noise for diversity
        const diversityFactor = 0.9 + Math.random() * 0.2; // ±10% randomization
        score *= diversityFactor;
        
        return Math.max(0, score);
    }
    
    // Helper method to parse video duration
    parseDuration(duration) {
        if (!duration) return null;
        
        // Parse formats like "2:30", "1:23:45", etc.
        const parts = duration.split(':').map(Number);
        if (parts.length === 2) {
            // Format: MM:SS
            return parts[0] * 60 + parts[1];
        } else if (parts.length === 3) {
            // Format: HH:MM:SS
            return parts[0] * 3600 + parts[1] * 60 + parts[2];
        }
        return null;
    }
    
    // Get trending content across all users
    getTrendingContent(count = 10) {
        const trendingVideos = app.videos
            .map(video => {
                const score = this.calculateTrendingScore(video);
                return { video, score };
            })
            .sort((a, b) => b.score - a.score)
            .slice(0, count)
            .map(item => item.video);
            
        return trendingVideos;
    }
    
    // Calculate trending score based on recent engagement
    calculateTrendingScore(video) {
        const views = video.views || 0;
        const likes = video.likes || 0;
        const shares = video.shares || 0;
        const comments = video.comments?.length || 0;
        
        // Time decay factor (videos lose trending score over time)
        const hoursSinceUpload = (Date.now() - video.uploadDate) / (1000 * 60 * 60);
        const timeDecay = Math.max(0, 24 - hoursSinceUpload) / 24; // 24-hour trending window
        
        // Weighted engagement score
        const engagementScore = (likes * 2 + shares * 3 + comments * 1.5) / Math.max(views, 1);
        
        return engagementScore * timeDecay * 100;
    }
    
    setupContentTags() {
        // Auto-generate tags for videos that don't have them
        app.videos.forEach(video => {
            if (!video.tags) {
                video.tags = this.generateTagsFromTitle(video.title);
            }
        });
    }
    
    generateTagsFromTitle(title) {
        const tags = [];
        const words = title.toLowerCase().split(' ');
        
        // Common video categories
        const categoryKeywords = {
            'رقص': ['رقص', 'دانس', 'ballet', 'hip hop'],
            'كوميدي': ['كوميدي', 'مضحك', 'comedy', 'funny'],
            'تعليمي': ['تعليم', 'تعلم', 'tutorial', 'education'],
            'موسيقي': ['موسيقى', 'song', 'music'],
            'رياضي': ['رياضة', 'sport', 'fitness'],
            'طعام': ['طبخ', 'طعام', 'cooking', 'food'],
            'سفر': ['سفر', 'travel', 'trip']
        };
        
        Object.entries(categoryKeywords).forEach(([category, keywords]) => {
            if (keywords.some(keyword => title.toLowerCase().includes(keyword))) {
                tags.push(category);
            }
        });
        
        return tags.length > 0 ? tags : ['عام'];
    }
    
    getLastWatchedVideo(userId) {
        const behavior = this.userBehavior.get(userId) || [];
        const lastWatch = behavior
            .filter(interaction => interaction.action === 'watch_start' || interaction.action === 'watch_complete')
            .pop();
        return lastWatch?.videoId;
    }
    
    loadUserProfiles() {
        const saved = localStorage.getItem('vibe_user_profiles');
        if (saved) {
            try {
                const profiles = JSON.parse(saved);
                this.userProfiles = new Map(Object.entries(profiles));
            } catch (error) {
                console.error('Failed to load user profiles:', error);
            }
        }
    }
    
    saveUserProfiles() {
        const profiles = Object.fromEntries(this.userProfiles);
        localStorage.setItem('vibe_user_profiles', JSON.stringify(profiles));
    }
    
    // Get user's preferred content categories
    getUserPreferences(userId) {
        const profile = this.userProfiles.get(userId);
        if (!profile) return null;
        
        return {
            topTags: Array.from(profile.likedTags.entries())
                .sort((a, b) => b[1] - a[1])
                .slice(0, 5)
                .map(([tag]) => tag),
            topCategories: Array.from(profile.watchedCategories.entries())
                .sort((a, b) => b[1] - a[1])
                .slice(0, 3)
                .map(([category]) => category),
            averageWatchTime: this.calculateAverageWatchTime(profile)
        };
    }
    
    calculateAverageWatchTime(userProfile) {
        const recentInteractions = userProfile.interactionHistory
            .filter(h => Date.now() - h.timestamp < 7 * 24 * 60 * 60 * 1000); // Last 7 days
        
        if (recentInteractions.length === 0) return 0;
        
        const totalWatchTime = recentInteractions.reduce((sum, h) => sum + h.watchTime, 0);
        return totalWatchTime / recentInteractions.length;
    }
}

// User preference tracking and learning
class UserPreferenceTracker {
    constructor() {
        this.preferences = this.loadPreferences();
    }
    
    trackPreferenceChange(userId, preferenceType, value) {
        if (!this.preferences[userId]) {
            this.preferences[userId] = {};
        }
        
        this.preferences[userId][preferenceType] = {
            value,
            timestamp: Date.now()
        };
        
        this.savePreferences();
    }
    
    getUserPreferences(userId) {
        return this.preferences[userId] || {};
    }
    
    loadPreferences() {
        const saved = localStorage.getItem('vibe_user_preferences');
        return saved ? JSON.parse(saved) : {};
    }
    
    savePreferences() {
        localStorage.setItem('vibe_user_preferences', JSON.stringify(this.preferences));
    }
}

// Content analysis and tagging
class ContentAnalyzer {
    constructor() {
        this.loadContentAnalysis();
    }
    
    analyzeContent(video) {
        return {
            difficulty: this.analyzeDifficulty(video),
            sentiment: this.analyzeSentiment(video.title + ' ' + (video.description || '')),
            topics: this.extractTopics(video),
            visualComplexity: this.analyzeVisualComplexity(video)
        };
    }
    
    analyzeDifficulty(video) {
        // Simple keyword-based difficulty analysis
        const title = video.title.toLowerCase();
        const beginnerKeywords = ['مبتدئ', 'beginner', 'أساسيات', 'basics'];
        const advancedKeywords = ['متقدم', 'advanced', 'احترافي', 'professional'];
        
        if (beginnerKeywords.some(keyword => title.includes(keyword))) {
            return 'beginner';
        } else if (advancedKeywords.some(keyword => title.includes(keyword))) {
            return 'advanced';
        }
        return 'intermediate';
    }
    
    analyzeSentiment(text) {
        // Simple sentiment analysis based on keywords
        const positiveKeywords = ['جميل', 'رائع', 'ممتاز', 'great', 'awesome', 'beautiful'];
        const negativeKeywords = ['سيء', 'فظيع', 'terrible', 'awful', 'bad'];
        
        const lowerText = text.toLowerCase();
        const positiveCount = positiveKeywords.filter(word => lowerText.includes(word)).length;
        const negativeCount = negativeKeywords.filter(word => lowerText.includes(word)).length;
        
        if (positiveCount > negativeCount) return 'positive';
        if (negativeCount > positiveCount) return 'negative';
        return 'neutral';
    }
    
    extractTopics(video) {
        const text = (video.title + ' ' + (video.description || '') + ' ' + (video.tags || []).join(' ')).toLowerCase();
        const topics = [];
        
        // Topic detection based on keywords
        const topicKeywords = {
            'تقنية': ['تكنولوجيا', 'برمجة', 'حاسوب', 'ai', 'technology', 'programming'],
            'طبخ': ['طبخ', 'وصفات', 'cooking', 'recipe', 'طعام'],
            'رياضة': ['رياضة', 'fitness', 'exercise', 'gym', 'تدريب'],
            'موسيقى': ['موسيقى', 'غناء', 'آلة', 'music', 'song', 'instrument'],
            'سفر': ['سفر', 'مغامرة', 'travel', 'trip', 'أماكن'],
            'تعليم': ['تعليم', 'دروس', 'تعلم', 'education', 'tutorial', 'درس']
        };
        
        Object.entries(topicKeywords).forEach(([topic, keywords]) => {
            if (keywords.some(keyword => text.includes(keyword))) {
                topics.push(topic);
            }
        });
        
        return topics.length > 0 ? topics : ['عام'];
    }
    
    analyzeVisualComplexity(video) {
        // Placeholder for visual complexity analysis
        // In real implementation, would analyze video frames
        return 'medium';
    }
    
    loadContentAnalysis() {
        const saved = localStorage.getItem('vibe_content_analysis');
        if (saved) {
            this.analysis = JSON.parse(saved);
        } else {
            this.analysis = {};
        }
    }
    
    saveContentAnalysis() {
        localStorage.setItem('vibe_content_analysis', JSON.stringify(this.analysis));
    }
}

// Analytics and insights manager
class AnalyticsManager {
    constructor() {
        this.metrics = {
            totalViews: 0,
            totalLikes: 0,
            totalShares: 0,
            userEngagement: new Map(),
            popularContent: new Map(),
            sessionMetrics: new Map()
        };
        this.loadAnalytics();
    }
    
    recordInteraction(userId, videoId, action) {
        // Update metrics
        this.metrics.userEngagement.set(userId, (this.metrics.userEngagement.get(userId) || 0) + 1);
        
        if (action === 'like') {
            this.metrics.totalLikes++;
        } else if (action === 'share') {
            this.metrics.totalShares++;
        } else if (action === 'watch_start') {
            this.metrics.totalViews++;
        }
        
        this.saveAnalytics();
    }
    
    getUserEngagementInsights(userId) {
        const engagement = this.metrics.userEngagement.get(userId) || 0;
        const recentActivity = this.getRecentActivity(userId);
        
        return {
            totalInteractions: engagement,
            engagementLevel: this.calculateEngagementLevel(engagement),
            recentActivity,
            recommendationsCount: this.getRecommendationsCount(userId)
        };
    }
    
    calculateEngagementLevel(interactions) {
        if (interactions < 10) return 'new';
        if (interactions < 50) return 'active';
        if (interactions < 200) return 'engaged';
        return 'super-user';
    }
    
    getRecentActivity(userId) {
        // Return recent activity summary
        return {
            today: 5,
            thisWeek: 23,
            thisMonth: 89
        };
    }
    
    getRecommendationsCount(userId) {
        return 10; // Current recommendation count
    }
    
    getPlatformInsights() {
        return {
            totalVideos: app.videos.length,
            totalUsers: app.users.length,
            averageEngagement: this.calculateAverageEngagement(),
            topContentCategories: this.getTopCategories(),
            platformHealth: this.getPlatformHealth()
        };
    }
    
    calculateAverageEngagement() {
        const totalEngagement = Array.from(this.metrics.userEngagement.values()).reduce((sum, val) => sum + val, 0);
        const userCount = this.metrics.userEngagement.size;
        return userCount > 0 ? totalEngagement / userCount : 0;
    }
    
    getTopCategories() {
        const categoryStats = {};
        app.videos.forEach(video => {
            const category = video.category || 'عام';
            categoryStats[category] = (categoryStats[category] || 0) + 1;
        });
        
        return Object.entries(categoryStats)
            .sort((a, b) => b[1] - a[1])
            .slice(0, 5)
            .map(([category, count]) => ({ category, count }));
    }
    
    getPlatformHealth() {
        const healthScore = Math.min(100, 
            (this.metrics.totalViews / 1000) * 10 + 
            (this.metrics.totalLikes / 100) * 5 + 
            (app.users.length / 100) * 3
        );
        
        return {
            score: Math.round(healthScore),
            status: healthScore > 80 ? 'excellent' : healthScore > 60 ? 'good' : 'needs-improvement'
        };
    }
    
    loadAnalytics() {
        const saved = localStorage.getItem('vibe_analytics');
        if (saved) {
            try {
                this.metrics = { ...this.metrics, ...JSON.parse(saved) };
                // Convert Maps back from objects
                if (saved.userEngagement) {
                    this.metrics.userEngagement = new Map(Object.entries(saved.userEngagement));
                }
                if (saved.popularContent) {
                    this.metrics.popularContent = new Map(Object.entries(saved.popularContent));
                }
            } catch (error) {
                console.error('Failed to load analytics:', error);
            }
        }
    }
    
    saveAnalytics() {
        const analyticsToSave = {
            ...this.metrics,
            userEngagement: Object.fromEntries(this.metrics.userEngagement),
            popularContent: Object.fromEntries(this.metrics.popularContent)
        };
        localStorage.setItem('vibe_analytics', JSON.stringify(analyticsToSave));
    }
    
    // 🚀 PHASE 2: RECOMMENDATIONS SYSTEM
    async initializeRecommendations() {
        // Setup tabs
        document.querySelectorAll('.tab-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const tab = e.target.getAttribute('data-tab');
                this.switchRecommendationTab(tab);
            });
        });
        
        // Load initial recommendations
        this.loadRecommendations();
        
        // Load user preferences
        this.loadUserPreferences();
        
        // Update insights
        this.updateUserInsights();
    }
    
    loadRecommendations() {
        const currentTab = document.querySelector('.tab-btn.active')?.getAttribute('data-tab') || 'personalized';
        const recommendationsContainer = document.getElementById('recommendationsContent');
        if (!recommendationsContainer) return;
        
        let recommendations = [];
        
        switch (currentTab) {
            case 'personalized':
                recommendations = this.recommendationEngine.generateRecommendations('current-user', 20);
                break;
            case 'trending':
                recommendations = this.recommendationEngine.getTrendingContent(20);
                break;
            case 'new':
                recommendations = this.getNewContent(20);
                break;
        }
        
        this.renderRecommendations(recommendations);
    }
    
    switchRecommendationTab(tab) {
        // Update tab buttons
        document.querySelectorAll('.tab-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        document.querySelector(`[data-tab="${tab}"]`)?.classList.add('active');
        
        // Load content for selected tab
        this.loadRecommendations();
    }
    
    renderRecommendations(videos) {
        const container = document.getElementById('recommendationsContent');
        if (!container) return;
        
        const videosHTML = videos.map(video => {
            const user = this.users.find(u => u.id === video.userId);
            const userAvatar = user ? user.avatar : 'default-avatar.jpg';
            const username = user ? user.username : 'unknown';
            
            return `
                <div class="recommendation-item" onclick="app.playVideo(${video.id})">
                    <div class="recommendation-thumbnail">
                        <img src="${video.thumbnail}" alt="${video.title}">
                        <div class="video-duration">${video.duration || '0:30'}</div>
                        ${video.recommendationScore ? `<div class="ai-score">AI ${Math.round(video.recommendationScore)}</div>` : ''}
                    </div>
                    <div class="recommendation-info">
                        <h4 class="recommendation-title">${video.title}</h4>
                        <div class="recommendation-user">
                            <img src="${userAvatar}" alt="${username}" class="user-avatar-small">
                            <span class="username">@${username}</span>
                        </div>
                        <div class="recommendation-stats">
                            <span>${this.formatCount(video.views || 0)} مشاهدة</span>
                            <span>${this.formatCount(video.likes || 0)} إعجاب</span>
                            <span>${video.duration || '0:30'}</span>
                        </div>
                    </div>
                </div>
            `;
        }).join('');
        
        container.innerHTML = videosHTML;
    }
    
    loadUserPreferences() {
        const preferences = this.recommendationEngine.getUserPreferences('current-user');
        const container = document.getElementById('userPreferencesTags');
        if (!container) return;
        
        if (!preferences) {
            container.innerHTML = '<p class="no-preferences">ابدأ بالمشاهدة لتخصيص التوصيات</p>';
            return;
        }
        
        const preferencesHTML = [
            ...preferences.topTags.map(tag => `<span class="preference-tag">#${tag}</span>`),
            ...preferences.topCategories.map(category => `<span class="preference-tag">${category}</span>`)
        ].join('');
        
        container.innerHTML = preferencesHTML;
    }
    
    updateUserInsights() {
        const insights = this.analytics.getUserEngagementInsights('current-user');
        const preferences = this.recommendationEngine.getUserPreferences('current-user');
        
        // Update watch time
        const avgWatchTime = preferences?.averageWatchTime || 0;
        const watchTimeElement = document.getElementById('totalWatchTime');
        if (watchTimeElement) watchTimeElement.textContent = Math.round(avgWatchTime / 60);
        
        // Update favorite category
        const topCategories = preferences?.topCategories || [];
        const categoryElement = document.getElementById('favoriteCategory');
        if (categoryElement) categoryElement.textContent = topCategories[0] || '--';
        
        // Update engagement level
        const engagementElement = document.getElementById('engagementLevel');
        if (engagementElement) engagementElement.textContent = insights.engagementLevel;
    }
    
    getNewContent(count = 10) {
        // Get videos uploaded in the last 7 days, sorted by upload date
        const oneWeekAgo = Date.now() - (7 * 24 * 60 * 60 * 1000);
        
        return app.videos
            .filter(video => video.uploadDate >= oneWeekAgo)
            .sort((a, b) => b.uploadDate - a.uploadDate)
            .slice(0, count);
    }
    
    formatCount(count) {
        if (count >= 1000000) {
            return (count / 1000000).toFixed(1) + 'م';
        } else if (count >= 1000) {
            return (count / 1000).toFixed(1) + 'ك';
        }
        return count.toString();
    }
}

// ===== ENHANCED MESSAGES SYSTEM =====
class MessagesManager {
    constructor() {
        this.chats = [];
        this.activeChat = null;
        this.currentUserId = 'current-user';
        this.init();
    }

    init() {
        this.loadChatsFromStorage();
        this.setupMessagesEventListeners();
        this.updateOnlineStatus();
    }

    setupMessagesEventListeners() {
        // Chat navigation
        document.querySelector('[data-screen="messages"]')?.addEventListener('click', () => {
            app.showScreen('messages');
            this.loadChatsList();
        });

        // Header buttons
        document.getElementById('newChatBtn')?.addEventListener('click', () => this.showNewChatModal());
        document.getElementById('settingsBtn')?.addEventListener('click', () => this.showSettingsModal());

        // Filter buttons
        document.querySelectorAll('.filter-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
                e.target.classList.add('active');
                this.filterChats(e.target.dataset.type);
            });
        });

        // Search
        document.getElementById('chatSearchInput')?.addEventListener('input', (e) => {
            this.searchChats(e.target.value);
        });

        // Quick actions
        document.getElementById('createGroupBtn')?.addEventListener('click', () => this.showCreateGroupModal());
        document.getElementById('broadcastBtn')?.addEventListener('click', () => this.showBroadcastModal());

        // Chat actions
        document.getElementById('backToChats')?.addEventListener('click', () => {
            app.showScreen('messages');
            this.loadChatsList();
        });

        document.getElementById('backToChatsFromGroup')?.addEventListener('click', () => {
            app.showScreen('messages');
            this.loadChatsList();
        });

        // Message input handlers
        document.getElementById('sendBtn')?.addEventListener('click', () => this.sendMessage());
        document.getElementById('groupSendBtn')?.addEventListener('click', () => this.sendGroupMessage());

        const messageInput = document.getElementById('messageInput');
        const groupMessageInput = document.getElementById('groupMessageInput');

        if (messageInput) {
            messageInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    this.sendMessage();
                }
            });
        }

        if (groupMessageInput) {
            groupMessageInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    this.sendGroupMessage();
                }
            });
        }

        // File upload handlers
        document.querySelectorAll('.tool-btn[title="إضافة ملف"]').forEach(btn => {
            btn.addEventListener('click', () => this.showFileUploadModal());
        });

        document.querySelectorAll('.tool-btn[title="مشاركة الصور"]').forEach(btn => {
            btn.addEventListener('click', () => this.showImageUploadModal());
        });

        document.querySelectorAll('.tool-btn[title="ملاحظات صوتية"]').forEach(btn => {
            btn.addEventListener('click', () => this.startVoiceRecording());
        });

        document.querySelectorAll('.tool-btn[title="مشاركة الموقع"]').forEach(btn => {
            btn.addEventListener('click', () => this.shareLocation());
        });
    }

    loadChatsFromStorage() {
        const savedChats = localStorage.getItem('vibe_chats');
        if (savedChats) {
            this.chats = JSON.parse(savedChats);
        } else {
            this.createMockChats();
        }
    }

    saveChatsToStorage() {
        localStorage.setItem('vibe_chats', JSON.stringify(this.chats));
    }

    createMockChats() {
        this.chats = [
            {
                id: 'chat1',
                type: 'direct',
                participants: ['current-user', 1],
                lastMessage: {
                    id: 'msg1',
                    senderId: 1,
                    content: 'مرحباً! كيف حالك اليوم؟',
                    timestamp: Date.now() - 1000 * 60 * 5,
                    type: 'text'
                },
                unreadCount: 2,
                isOnline: true,
                isGroup: false
            },
            {
                id: 'group1',
                type: 'group',
                name: 'فريق التصميم',
                participants: ['current-user', 1, 2, 3],
                lastMessage: {
                    id: 'msg2',
                    senderId: 2,
                    content: 'مشروع رائع! متى سنبدأ؟',
                    timestamp: Date.now() - 1000 * 60 * 15,
                    type: 'text'
                },
                unreadCount: 5,
                isOnline: false,
                isGroup: true,
                memberCount: 4
            },
            {
                id: 'chat2',
                type: 'direct',
                participants: ['current-user', 2],
                lastMessage: {
                    id: 'msg3',
                    senderId: 'current-user',
                    content: 'سأكون هناك في الموعد المحدد',
                    timestamp: Date.now() - 1000 * 60 * 30,
                    type: 'text'
                },
                unreadCount: 0,
                isOnline: false,
                isGroup: false
            },
            {
                id: 'group2',
                type: 'group',
                name: 'مجموعة الأصدقاء',
                participants: ['current-user', 1, 2, 3, 4, 5],
                lastMessage: {
                    id: 'msg4',
                    senderId: 3,
                    content: 'دعونا نخطط للرحلة القادمة',
                    timestamp: Date.now() - 1000 * 60 * 60,
                    type: 'text'
                },
                unreadCount: 12,
                isOnline: false,
                isGroup: true,
                memberCount: 6
            }
        ];
        this.saveChatsToStorage();
    }

    loadChatsList() {
        const container = document.getElementById('chatList');
        if (!container) return;

        const chatsHTML = this.chats.map(chat => {
            const user = app.users.find(u => u.id === chat.participants.find(p => p !== 'current-user'));
            const lastMessageTime = this.formatMessageTime(chat.lastMessage.timestamp);
            
            return `
                <div class="chat-item ${chat.unreadCount > 0 ? 'unread' : ''}" 
                     onclick="messagesManager.openChat('${chat.id}')">
                    <div class="chat-avatar">
                        ${chat.isGroup ? 
                            `<div class="group-avatar">
                                <svg viewBox="0 0 24 24" fill="none">
                                    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" stroke="currentColor" stroke-width="2"/>
                                    <circle cx="9" cy="7" r="4" stroke="currentColor" stroke-width="2"/>
                                    <path d="M23 21v-2a4 4 0 0 0-3-3.87" stroke="currentColor" stroke-width="2"/>
                                    <path d="M16 3.13a4 4 0 0 1 0 7.75" stroke="currentColor" stroke-width="2"/>
                                </svg>
                            </div>` :
                            `<img src="${user?.avatar || 'default-avatar.jpg'}" alt="Avatar">
                             <span class="online-indicator ${chat.isOnline ? '' : 'offline'}"></span>`
                        }
                    </div>
                    <div class="chat-content">
                        <div class="chat-header-info">
                            <span class="chat-name">${chat.isGroup ? chat.name : user?.displayName || 'مستخدم'}</span>
                            <span class="chat-time">${lastMessageTime}</span>
                        </div>
                        <div class="chat-message">
                            <span class="chat-last-message">${this.getLastMessagePreview(chat.lastMessage)}</span>
                            ${chat.unreadCount > 0 ? `<span class="chat-unread-count">${chat.unreadCount}</span>` : ''}
                        </div>
                    </div>
                </div>
            `;
        }).join('');

        container.innerHTML = chatsHTML;

        // Update online count
        const onlineCount = this.chats.filter(chat => chat.isOnline && !chat.isGroup).length;
        document.getElementById('onlineCount').textContent = `${onlineCount} متصل`;
    }

    getLastMessagePreview(message) {
        switch (message.type) {
            case 'image':
                return '📷 صورة';
            case 'file':
                return '📎 ملف';
            case 'audio':
                return '🎵 رسالة صوتية';
            case 'location':
                return '📍 موقع';
            default:
                return message.content;
        }
    }

    formatMessageTime(timestamp) {
        const now = new Date();
        const messageDate = new Date(timestamp);
        const diffMs = now - messageDate;
        const diffMins = Math.floor(diffMs / (1000 * 60));
        const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
        const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

        if (diffMins < 1) return 'الآن';
        if (diffMins < 60) return `${diffMins}د`;
        if (diffHours < 24) return `${diffHours}س`;
        if (diffDays < 7) return `${diffDays}ي`;
        
        return messageDate.toLocaleDateString('ar-SA', { 
            month: 'short', 
            day: 'numeric' 
        });
    }

    openChat(chatId) {
        const chat = this.chats.find(c => c.id === chatId);
        if (!chat) return;

        this.activeChat = chat;

        if (chat.isGroup) {
            app.showScreen('group-chat-screen');
            this.loadGroupChat(chat);
        } else {
            app.showScreen('individual-chat-screen');
            this.loadIndividualChat(chat);
        }

        // Mark as read
        this.markChatAsRead(chatId);
    }

    loadIndividualChat(chat) {
        const user = app.users.find(u => u.id === chat.participants.find(p => p !== 'current-user'));
        
        // Update header
        document.getElementById('currentChatAvatar').src = user?.avatar || 'default-avatar.jpg';
        document.getElementById('currentChatName').textContent = user?.displayName || 'مستخدم';
        document.getElementById('chatStatus').textContent = chat.isOnline ? 'متصل الآن' : 'غير متصل';
        document.getElementById('chatOnlineStatus').style.display = chat.isOnline ? 'block' : 'none';

        // Load messages (mock for now)
        this.loadMessages('messagesScroll', chat);
    }

    loadGroupChat(chat) {
        // Update header
        document.getElementById('currentGroupName').textContent = chat.name;
        document.getElementById('groupMemberCount').textContent = `${chat.memberCount} أعضاء`;

        // Load group messages
        this.loadMessages('groupMessagesScroll', chat);
    }

    loadMessages(containerId, chat) {
        const container = document.getElementById(containerId);
        if (!container) return;

        // Mock messages - in real app, load from backend
        const messages = this.generateMockMessages(chat);
        
        const messagesHTML = messages.map(message => {
            const isSent = message.senderId === 'current-user';
            const sender = isSent ? null : app.users.find(u => u.id === message.senderId);
            
            return `
                <div class="message ${isSent ? 'sent' : 'received'}">
                    ${!isSent ? `<img src="${sender?.avatar || 'default-avatar.jpg'}" alt="${sender?.displayName}" class="message-avatar">` : ''}
                    <div class="message-content">
                        ${this.renderMessageBubble(message, isSent)}
                        <span class="message-time">${this.formatMessageTime(message.timestamp)}</span>
                    </div>
                </div>
            `;
        }).join('');

        container.innerHTML = messagesHTML;
        
        // Scroll to bottom
        setTimeout(() => {
            container.scrollTop = container.scrollHeight;
        }, 100);
    }

    renderMessageBubble(message, isSent) {
        switch (message.type) {
            case 'image':
                return `
                    <div class="message-bubble">
                        <div class="image-preview">
                            <img src="${message.content}" alt="صورة">
                        </div>
                    </div>
                `;
            
            case 'file':
                return `
                    <div class="message-bubble file">
                        <div class="file-preview">
                            <div class="file-icon">
                                <svg viewBox="0 0 24 24" fill="none" style="width: 20px; height: 20px;">
                                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" stroke="currentColor" stroke-width="2"/>
                                    <polyline points="14,2 14,8 20,8" stroke="currentColor" stroke-width="2"/>
                                </svg>
                            </div>
                            <div class="file-info">
                                <div class="file-name">${message.fileName || 'ملف'}</div>
                                <div class="file-size">${message.fileSize || 'غير محدد'}</div>
                            </div>
                        </div>
                    </div>
                `;
            
            default:
                return `<div class="message-bubble">${message.content}</div>`;
        }
    }

    generateMockMessages(chat) {
        // Generate some mock messages for demo
        const messages = [
            {
                id: 'm1',
                senderId: chat.participants.find(p => p !== 'current-user') || 1,
                content: 'مرحباً! كيف حالك؟',
                timestamp: Date.now() - 1000 * 60 * 60,
                type: 'text'
            },
            {
                id: 'm2',
                senderId: 'current-user',
                content: 'أهلاً! بخير والحمد لله. كيف كان يومك؟',
                timestamp: Date.now() - 1000 * 60 * 55,
                type: 'text'
            },
            {
                id: 'm3',
                senderId: chat.participants.find(p => p !== 'current-user') || 1,
                content: 'رائع! كنت أعمل على مشروع جديد',
                timestamp: Date.now() - 1000 * 60 * 30,
                type: 'text'
            }
        ];

        if (chat.isGroup) {
            messages.push({
                id: 'm4',
                senderId: 2,
                content: 'متى سنجتمع لمناقشة التفاصيل؟',
                timestamp: Date.now() - 1000 * 60 * 20,
                type: 'text'
            });
        }

        return messages;
    }

    sendMessage() {
        const input = document.getElementById('messageInput');
        if (!input || !this.activeChat) return;

        const content = input.value.trim();
        if (!content) return;

        const message = {
            id: 'msg_' + Date.now(),
            senderId: 'current-user',
            content: content,
            timestamp: Date.now(),
            type: 'text'
        };

        this.addMessageToChat(message, this.activeChat.id);
        input.value = '';

        // Update chat last message
        this.updateChatLastMessage(this.activeChat.id, message);
        
        // Simulate response after 2 seconds
        setTimeout(() => {
            this.simulateResponse();
        }, 2000);
    }

    sendGroupMessage() {
        const input = document.getElementById('groupMessageInput');
        if (!input || !this.activeChat) return;

        const content = input.value.trim();
        if (!content) return;

        const message = {
            id: 'msg_' + Date.now(),
            senderId: 'current-user',
            content: content,
            timestamp: Date.now(),
            type: 'text'
        };

        this.addMessageToChat(message, this.activeChat.id);
        input.value = '';

        this.updateChatLastMessage(this.activeChat.id, message);
    }

    addMessageToChat(message, chatId) {
        // In real app, this would save to backend
        console.log('Message sent:', message, 'to chat:', chatId);
    }

    updateChatLastMessage(chatId, message) {
        const chat = this.chats.find(c => c.id === chatId);
        if (chat) {
            chat.lastMessage = message;
            chat.unreadCount = message.senderId !== 'current-user' ? chat.unreadCount + 1 : 0;
            this.saveChatsToStorage();
            this.loadChatsList();
        }
    }

    simulateResponse() {
        if (!this.activeChat || this.activeChat.isGroup) return;

        const responses = [
            'رائع! سعيد سماع ذلك 😊',
            'نعم، هذا مثير للاهتمام',
            'أحتاج للتفكير في الأمر',
            'ممتاز! أراك لاحقاً',
            'شكراً لك على المعلومات'
        ];

        const randomResponse = responses[Math.floor(Math.random() * responses.length)];
        const senderId = this.activeChat.participants.find(p => p !== 'current-user');

        const message = {
            id: 'msg_' + Date.now(),
            senderId: senderId,
            content: randomResponse,
            timestamp: Date.now(),
            type: 'text'
        };

        this.updateChatLastMessage(this.activeChat.id, message);
        
        // Show in current chat if open
        const containerId = this.activeChat.isGroup ? 'groupMessagesScroll' : 'messagesScroll';
        this.appendMessageToUI(message, containerId);
    }

    appendMessageToUI(message, containerId) {
        const container = document.getElementById(containerId);
        if (!container) return;

        const isSent = message.senderId === 'current-user';
        const sender = isSent ? null : app.users.find(u => u.id === message.senderId);
        
        const messageHTML = `
            <div class="message ${isSent ? 'sent' : 'received'}">
                ${!isSent ? `<img src="${sender?.avatar || 'default-avatar.jpg'}" alt="${sender?.displayName}" class="message-avatar">` : ''}
                <div class="message-content">
                    ${this.renderMessageBubble(message, isSent)}
                    <span class="message-time">${this.formatMessageTime(message.timestamp)}</span>
                </div>
            </div>
        `;

        container.insertAdjacentHTML('beforeend', messageHTML);
        container.scrollTop = container.scrollHeight;
    }

    markChatAsRead(chatId) {
        const chat = this.chats.find(c => c.id === chatId);
        if (chat && chat.unreadCount > 0) {
            chat.unreadCount = 0;
            this.saveChatsToStorage();
            this.loadChatsList();
        }
    }

    filterChats(type) {
        const chatItems = document.querySelectorAll('.chat-item');
        chatItems.forEach(item => {
            const chatId = item.onclick?.toString().match(/'([^']+)'/)?.[1];
            const chat = this.chats.find(c => c.id === chatId);
            
            if (!chat) return;

            let shouldShow = true;

            switch (type) {
                case 'direct':
                    shouldShow = !chat.isGroup;
                    break;
                case 'group':
                    shouldShow = chat.isGroup;
                    break;
                case 'unread':
                    shouldShow = chat.unreadCount > 0;
                    break;
                default:
                    shouldShow = true;
            }

            item.style.display = shouldShow ? 'flex' : 'none';
        });
    }

    searchChats(query) {
        const chatItems = document.querySelectorAll('.chat-item');
        const normalizedQuery = query.toLowerCase().trim();

        chatItems.forEach(item => {
            const chatId = item.onclick?.toString().match(/'([^']+)'/)?.[1];
            const chat = this.chats.find(c => c.id === chatId);
            
            if (!chat) return;

            const searchText = [
                chat.name || '',
                ...(chat.participants.map(id => {
                    const user = app.users.find(u => u.id === id);
                    return user?.displayName || '';
                })),
                chat.lastMessage?.content || ''
            ].join(' ').toLowerCase();

            const shouldShow = !normalizedQuery || searchText.includes(normalizedQuery);
            item.style.display = shouldShow ? 'flex' : 'none';
        });
    }

    updateOnlineStatus() {
        // Simulate random online status changes
        setInterval(() => {
            this.chats.forEach(chat => {
                if (!chat.isGroup) {
                    chat.isOnline = Math.random() > 0.3;
                }
            });
            this.loadChatsList();
        }, 30000); // Update every 30 seconds
    }

    // File and Media Upload Methods
    showFileUploadModal() {
        const input = document.createElement('input');
        input.type = 'file';
        input.onchange = (e) => this.handleFileUpload(e.target.files[0]);
        input.click();
    }

    showImageUploadModal() {
        const input = document.createElement('input');
        input.type = 'file';
        input.accept = 'image/*';
        input.onchange = (e) => this.handleImageUpload(e.target.files[0]);
        input.click();
    }

    handleFileUpload(file) {
        if (!file || !this.activeChat) return;

        const message = {
            id: 'msg_' + Date.now(),
            senderId: 'current-user',
            content: 'تم إرسال ملف',
            timestamp: Date.now(),
            type: 'file',
            fileName: file.name,
            fileSize: this.formatFileSize(file.size)
        };

        this.updateChatLastMessage(this.activeChat.id, message);
        this.appendMessageToUI(message, this.activeChat.isGroup ? 'groupMessagesScroll' : 'messagesScroll');
    }

    handleImageUpload(file) {
        if (!file || !this.activeChat) return;

        // Create a URL for preview (in real app, upload to server first)
        const imageUrl = URL.createObjectURL(file);

        const message = {
            id: 'msg_' + Date.now(),
            senderId: 'current-user',
            content: imageUrl,
            timestamp: Date.now(),
            type: 'image'
        };

        this.updateChatLastMessage(this.activeChat.id, message);
        this.appendMessageToUI(message, this.activeChat.isGroup ? 'groupMessagesScroll' : 'messagesScroll');
    }

    startVoiceRecording() {
        if (!navigator.mediaDevices) {
            app.showToast('الميزة غير متاحة في هذا المتصفح', 'error');
            return;
        }

        navigator.mediaDevices.getUserMedia({ audio: true })
            .then(stream => {
                app.showToast('بدء التسجيل...', 'success');
                
                // Simulate recording (in real app, record and upload)
                setTimeout(() => {
                    const message = {
                        id: 'msg_' + Date.now(),
                        senderId: 'current-user',
                        content: 'رسالة صوتية',
                        timestamp: Date.now(),
                        type: 'audio'
                    };

                    this.updateChatLastMessage(this.activeChat.id, message);
                    this.appendMessageToUI(message, this.activeChat.isGroup ? 'groupMessagesScroll' : 'messagesScroll');
                    stream.getTracks().forEach(track => track.stop());
                }, 3000);
            })
            .catch(error => {
                app.showToast('فشل في الوصول للميكروفون', 'error');
            });
    }

    shareLocation() {
        if (!navigator.geolocation) {
            app.showToast('ميزة الموقع غير متاحة', 'error');
            return;
        }

        navigator.geolocation.getCurrentPosition(
            (position) => {
                const message = {
                    id: 'msg_' + Date.now(),
                    senderId: 'current-user',
                    content: `الموقع: ${position.coords.latitude}, ${position.coords.longitude}`,
                    timestamp: Date.now(),
                    type: 'location'
                };

                this.updateChatLastMessage(this.activeChat.id, message);
                this.appendMessageToUI(message, this.activeChat.isGroup ? 'groupMessagesScroll' : 'messagesScroll');
            },
            (error) => {
                app.showToast('فشل في الحصول على الموقع', 'error');
            }
        );
    }

    formatFileSize(bytes) {
        if (bytes === 0) return '0 Bytes';
        const k = 1024;
        const sizes = ['Bytes', 'KB', 'MB', 'GB'];
        const i = Math.floor(Math.log(bytes) / Math.log(k));
        return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
    }

    // Modal methods
    showNewChatModal() {
        // Implementation for new chat modal
        app.showToast('سيتم إضافة الميزة قريباً');
    }

    showSettingsModal() {
        // Implementation for settings modal
        app.showToast('سيتم إضافة الميزة قريباً');
    }

    showCreateGroupModal() {
        // Implementation for create group modal
        app.showToast('سيتم إضافة الميزة قريباً');
    }

    showBroadcastModal() {
        // Implementation for broadcast modal
        app.showToast('سيتم إضافة الميزة قريباً');
    }
}

// Initialize messages system
const messagesManager = new MessagesManager();

// Export for global access
window.VibeApp = VibeApp;
/**
 * achievements.js - Served via JSDelivr
 * window.PomoAchievements will be globally available after this script loads.
 * this is now available via https://cdn.jsdelivr.net/gh/aennaco/gs-pomodoro-achievements/achievements.js
 */
window.PomoAchievements = {
    // Base URL for badge images (Update this with your actual GitHub repo URL)
    // Example: 'https://cdn.jsdelivr.net/gh/YourGitHubUser/YourRepoName/badges/'
    BASE_IMAGE_URL: 'https://cdn.jsdelivr.net/gh/aennaco/gamification-rewards/badges/',

    definitions: [
        {
            id: 'A001',
            title: 'The Starter',
            description: 'Complete your very first Pomodoro session.',
            metric: 'sessions_completed',
            threshold: 1,
            badge_url: 'A001.png',
            reward: '+50 XP'
        },
        {
            id: 'A002',
            title: 'Consistent Kicker',
            description: 'Complete 3 Pomodoro sessions in a single day.',
            metric: 'daily_sessions',
            threshold: 3,
            badge_url: 'A002.png',
            reward: '+10% XP Bonus'
        },
        {
            id: 'A003',
            title: 'Week Warrior',
            description: 'Complete 20 sessions in a 7-day period.',
            metric: 'weekly_sessions',
            threshold: 20,
            badge_url: 'A003.png',
            reward: 'The "Disciplined" Title'
        },
        {
            id: 'A004',
            title: 'Marathoner',
            description: 'Complete 100 total Pomodoro sessions.',
            metric: 'sessions_completed',
            threshold: 100,
            badge_url: 'A004.png',
            reward: 'Gold Theme'
        },
        {
            id: 'A005',
            title: 'Deep Focus',
            description: 'Complete a session of 45 minutes or longer.',
            metric: 'max_session_length_minutes',
            threshold: 45,
            badge_url: 'A005.png',
            reward: 'Laser Eyes Avatar'
        },
        {
            id: 'A010',
            title: 'Focus Time Initiated',
            description: 'Accumulate 300 minutes of total focus time.',
            metric: 'total_focus_time_minutes',
            threshold: 300,
            badge_url: 'A010.png',
            reward: '+150 XP'
        }
    ],

    /**
     * Checks user metrics against all defined achievements.
     * @param {Object} userMetrics - The latest stats from the user.
     * @param {Array<string>} achievedBadges - List of badge IDs the user already has.
     * @returns {Array<Object>} Array of newly earned badge objects.
     */
    checkAchievements: function (userMetrics, achievedBadges) {
        const newBadges = [];

        this.definitions.forEach(ach => {
            // Check if the user has ALREADY achieved this badge
            if (!achievedBadges.includes(ach.id)) {

                const metricValue = userMetrics[ach.metric] || 0;

                // Simple threshold check
                if (metricValue >= ach.threshold) {
                    newBadges.push({
                        id: ach.id,
                        title: ach.title,
                        description: ach.description,
                        reward: ach.reward,
                        image: this.BASE_IMAGE_URL + ach.badge_url,
                        unlocked_at: new Date().toISOString()
                    });
                }
            }
        });

        return newBadges;
    }
};

console.log('PomoAchievements configuration loaded from CDN.');

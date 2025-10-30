// Sample Data
const chatLogsData = [
    {
        id: '034234',
        name: 'Mr. Abul Kalam Azad',
        email: 'jane.doe@example.com',
        phone: '01966345455',
        message: 'While specific project details are not outlined in the data pro...',
        tags: ['Business ERP', 'SME', 'Dhaka'],
        time: '5 days ago',
        frequency: '5 chats in last 7 days',
        duration: '5:10 Min',
        totalSeason: 12,
        confidence: '25%',
        summary: "User was interested in the 'Pro Plan' features, specifically the PDF upload limit, and mentioned a company size of 50+ employees.",
        conversations: [
            {
                conversationId: '1092',
                message: 'While specific project details are not outlined in the data pro...',
                tags: ['Business ERP', 'SME', 'Dhaka'],
                time: '5 days ago',
                messages: [
                    {
                        type: 'user',
                        name: 'Mr. Abul Kalam Azad',
                        text: 'I am SME I need a business ERP with limited budget',
                        time: '5 days ago'
                    },
                    {
                        type: 'agent',
                        name: 'Daffodil Software Ltd.',
                        text: "Hello! At Daffodil Software Ltd, we offer a range of ERP solutions that can be tailored to fit the needs and budget of small and medium enterprises (SMEs). Our Smart Business 24 ERP software integrates various business operations like accounting, inventory, CRM, HR, and supply chain management into one powerful platform with real-time analytics. This could be a great fit for your business needs. If you'd like more information or want to discuss your specific requirements, feel free to reach out. We're here to help you find the best solution for your business!",
                        time: '5 days ago'
                    },
                    {
                        type: 'user',
                        name: 'Mr. Abul Kalam Azad',
                        text: 'dose this has accounting module?',
                        time: '5 days ago'
                    },
                    {
                        type: 'agent',
                        name: 'Daffodil Software Ltd.',
                        text: "Yes, the Smart Business 24 ERP software includes an accounting module. It seamlessly integrates accounting with other business operations, providing you with a comprehensive view of your financial data alongside inventory, CRM, HR, and supply chain management. This integration helps streamline your financial processes and improve overall business efficiency. If you have any more questions or need further assistance, feel free to ask!",
                        time: '5 days ago'
                    }
                ]
            },
            {
                conversationId: '1091',
                message: 'While specific project details are not outlined in the data pro...',
                tags: ['Business ERP', 'SME', 'Dhaka'],
                time: '15 days ago',
                messages: [
                    {
                        type: 'user',
                        name: 'Mr. Abul Kalam Azad',
                        text: 'What are your pricing options?',
                        time: '15 days ago'
                    },
                    {
                        type: 'agent',
                        name: 'Daffodil Software Ltd.',
                        text: "We offer flexible pricing based on your specific requirements and company size. I'd be happy to schedule a consultation to discuss your needs and provide a customized quote.",
                        time: '15 days ago'
                    }
                ]
            },
            {
                conversationId: '1090',
                message: 'While specific project details are not outlined in the data pro...',
                tags: ['Business ERP', 'SME', 'Dhaka'],
                time: '25 days ago',
                messages: [
                    {
                        type: 'user',
                        name: 'Mr. Abul Kalam Azad',
                        text: 'Do you provide training?',
                        time: '25 days ago'
                    },
                    {
                        type: 'agent',
                        name: 'Daffodil Software Ltd.',
                        text: "Yes, we provide comprehensive training and ongoing support to ensure your team can effectively use our ERP system.",
                        time: '25 days ago'
                    }
                ]
            }
        ]
    }
];

// Navigation Handler
document.addEventListener('DOMContentLoaded', function() {
    // Initialize
    initializeNavigation();
    initializeToggleSwitches();
    initializeChatLogs();
    initializeTabs();
    initializeMobileMenu();
    
    // Mobile Menu
    function initializeMobileMenu() {
        const mobileMenuToggle = document.getElementById('mobileMenuToggle');
        const mobileOverlay = document.getElementById('mobileOverlay');
        const sidebar = document.getElementById('sidebar');
        
        if (mobileMenuToggle && mobileOverlay && sidebar) {
            // Toggle menu
            mobileMenuToggle.addEventListener('click', function() {
                sidebar.classList.toggle('mobile-open');
                mobileOverlay.classList.toggle('active');
            });
            
            // Close menu when overlay is clicked
            mobileOverlay.addEventListener('click', function() {
                sidebar.classList.remove('mobile-open');
                mobileOverlay.classList.remove('active');
            });
            
            // Close menu when navigation item is clicked (on mobile)
            const navItems = document.querySelectorAll('.nav-item');
            navItems.forEach(item => {
                item.addEventListener('click', function() {
                    if (window.innerWidth <= 768) {
                        sidebar.classList.remove('mobile-open');
                        mobileOverlay.classList.remove('active');
                    }
                });
            });
        }
    }
    
    // Sidebar Navigation
    function initializeNavigation() {
        const navItems = document.querySelectorAll('.nav-item[data-page]');
        const pages = document.querySelectorAll('.content-page');
        const conversationsNav = document.querySelector('.nav-item[data-page="conversations"]');
        const submenu = document.querySelector('.submenu');
        
        // Handle conversations submenu
        if (conversationsNav) {
            conversationsNav.addEventListener('click', function(e) {
                e.preventDefault();
                this.classList.toggle('open');
                submenu.classList.toggle('open');
            });
        }
        
        // Handle page navigation
        navItems.forEach(nav => {
            nav.addEventListener('click', function(e) {
                if (!this.classList.contains('has-submenu')) {
                    e.preventDefault();
                    const pageId = this.getAttribute('data-page');
                    
                    // Remove active class from all nav items
                    navItems.forEach(item => item.classList.remove('active'));
                    
                    // Add active class to clicked item
                    this.classList.add('active');
                    
                    // Hide all pages
                    pages.forEach(page => page.classList.remove('active'));
                    
                    // Show selected page
                    const targetPage = document.getElementById(pageId + '-page');
                    if (targetPage) {
                        targetPage.classList.add('active');
                    }
                }
            });
        });
    }
    
    // Toggle Switches
    function initializeToggleSwitches() {
        const toggles = document.querySelectorAll('.toggle-switch input');
        
        toggles.forEach(toggle => {
            toggle.addEventListener('change', function() {
                const toolItem = this.closest('.tool-item');
                if (this.checked) {
                    toolItem.classList.add('active');
                } else {
                    toolItem.classList.remove('active');
                }
            });
        });
    }
    
    // Chat Logs
    function initializeChatLogs() {
        renderChatLogs();
        
        // Add click handlers to chat log items
        setTimeout(() => {
            const chatLogItems = document.querySelectorAll('.chat-log-item');
            chatLogItems.forEach((item, index) => {
                item.addEventListener('click', function() {
                    // Remove active class from all items
                    chatLogItems.forEach(i => i.classList.remove('active'));
                    // Add active class to clicked item
                    this.classList.add('active');
                    
                    // Show summary
                    showChatSummary(chatLogsData[0]);
                });
            });
            
            // Handle customer name click in summary
            const customerLink = document.getElementById('customerName');
            if (customerLink) {
                customerLink.addEventListener('click', function(e) {
                    e.preventDefault();
                    showHistoryView();
                });
            }
        }, 100);
    }
    
    function renderChatLogs() {
        const chatLogsList = document.getElementById('chatLogsList');
        if (!chatLogsList) return;
        
        const logsHTML = chatLogsData.map(log => `
            <div class="chat-log-item" data-id="${log.id}">
                <div class="chat-log-header">
                    <div>
                        <div class="chat-log-name">Name: ${log.name}</div>
                        <a href="#" class="chat-log-id">ID: ${log.id}</a>
                    </div>
                    <div class="chat-log-time">${log.time}</div>
                </div>
                <div class="chat-log-message">${log.message}</div>
                <div class="chat-log-tags">
                    ${log.tags.map(tag => `<span class="chat-tag">${tag}</span>`).join('')}
                </div>
            </div>
        `).join('');
        
        chatLogsList.innerHTML = logsHTML;
    }
    
    function showChatSummary(data) {
        const summaryEmpty = document.querySelector('.summary-empty');
        const summaryContent = document.querySelector('.summary-content');
        
        if (summaryEmpty && summaryContent) {
            summaryEmpty.style.display = 'none';
            summaryContent.style.display = 'block';
            
            // Fill in data
            document.getElementById('customerName').textContent = data.name;
            document.getElementById('customerEmail').textContent = data.email;
            document.getElementById('logFrequency').textContent = data.frequency;
            document.getElementById('avgDuration').textContent = data.duration;
            document.getElementById('totalSeason').textContent = data.totalSeason;
            document.getElementById('confidence').textContent = data.confidence;
            document.getElementById('chatSummaryText').textContent = data.summary;
        }
    }
    
    function showHistoryView() {
        const tabs = document.querySelectorAll('.chat-tab');
        const contents = document.querySelectorAll('.tab-content');
        
        // Switch to history tab
        tabs.forEach(tab => tab.classList.remove('active'));
        contents.forEach(content => content.classList.remove('active'));
        
        document.querySelector('[data-tab="history"]').classList.add('active');
        document.getElementById('history-view').classList.add('active');
        
        // Populate history data
        const data = chatLogsData[0];
        document.getElementById('historyCustomerName').textContent = data.name;
        document.getElementById('historyCustomerEmail').textContent = data.email;
        
        renderHistoryList();
    }
    
    function renderHistoryList() {
        const historyList = document.getElementById('historyList');
        if (!historyList) return;
        
        const data = chatLogsData[0];
        const historyHTML = data.conversations.map(conv => `
            <div class="history-item" data-conversation="${conv.conversationId}">
                <div class="history-item-header">
                    <div class="history-item-title">Conversation #${conv.conversationId}</div>
                    <div class="history-item-id">ID: ${data.id}</div>
                </div>
                <div class="history-item-message">${conv.message}</div>
                <div class="history-item-tags">
                    ${conv.tags.map(tag => `<span class="chat-tag">${tag}</span>`).join('')}
                </div>
                <div class="history-item-time">${conv.time}</div>
            </div>
        `).join('');
        
        historyList.innerHTML = historyHTML;
        
        // Add click handlers
        setTimeout(() => {
            const historyItems = document.querySelectorAll('.history-item');
            historyItems.forEach(item => {
                item.addEventListener('click', function() {
                    const conversationId = this.getAttribute('data-conversation');
                    showHistoryDetail(conversationId);
                });
            });
        }, 100);
    }
    
    function showHistoryDetail(conversationId) {
        // Switch to history detail page
        const pages = document.querySelectorAll('.content-page');
        pages.forEach(page => page.classList.remove('active'));
        document.getElementById('history-detail-page').classList.add('active');
        
        // Populate data
        const data = chatLogsData[0];
        document.getElementById('historyDetailId').textContent = `ID: ${data.id}`;
        document.getElementById('historyDetailPhone').textContent = data.phone;
        
        // Render logs list
        renderHistoryDetailLogs(data, conversationId);
        
        // Show conversation
        const conversation = data.conversations.find(c => c.conversationId === conversationId);
        if (conversation) {
            renderConversationMessages('historyDetailMessages', conversation.messages);
        }
        
        // Handle close badge click
        const closeBadge = document.querySelector('.btn-close-badge');
        if (closeBadge) {
            closeBadge.addEventListener('click', function() {
                // Go back to chat logs page
                pages.forEach(page => page.classList.remove('active'));
                document.getElementById('chat-logs-page').classList.add('active');
            });
        }
        
        // Handle previous conversations link
        const prevConvLink = document.querySelector('.previous-conversations-link');
        if (prevConvLink) {
            prevConvLink.addEventListener('click', function() {
                // Go back to chat logs with history view
                pages.forEach(page => page.classList.remove('active'));
                document.getElementById('chat-logs-page').classList.add('active');
                showHistoryView();
            });
        }
    }
    
    function renderHistoryDetailLogs(data, activeConversationId) {
        const logsList = document.getElementById('historyDetailLogsList');
        if (!logsList) return;
        
        const logsHTML = data.conversations.map(conv => `
            <div class="chat-log-item ${conv.conversationId === activeConversationId ? 'active' : ''}" data-conversation="${conv.conversationId}">
                <div class="chat-log-header">
                    <div>
                        <div class="chat-log-name">Name: ${data.name}</div>
                        <a href="#" class="chat-log-id">ID: ${data.id}</a>
                    </div>
                    <div class="chat-log-time">${conv.time}</div>
                </div>
                <div class="chat-log-message">${conv.message}</div>
                <div class="chat-log-tags">
                    ${conv.tags.map(tag => `<span class="chat-tag">${tag}</span>`).join('')}
                </div>
            </div>
        `).join('');
        
        logsList.innerHTML = logsHTML;
        
        // Add click handlers
        setTimeout(() => {
            const items = logsList.querySelectorAll('.chat-log-item');
            items.forEach(item => {
                item.addEventListener('click', function() {
                    const convId = this.getAttribute('data-conversation');
                    showHistoryDetail(convId);
                });
            });
        }, 100);
    }
    
    // Tabs
    function initializeTabs() {
        const tabs = document.querySelectorAll('.chat-tab');
        
        tabs.forEach(tab => {
            tab.addEventListener('click', function() {
                const tabName = this.getAttribute('data-tab');
                
                // Remove active class from all tabs
                tabs.forEach(t => t.classList.remove('active'));
                
                // Add active class to clicked tab
                this.classList.add('active');
                
                // Hide all tab contents
                document.querySelectorAll('.tab-content').forEach(content => {
                    content.classList.remove('active');
                });
                
                // Show selected tab content
                const targetContent = document.getElementById(tabName + '-view');
                if (targetContent) {
                    targetContent.classList.add('active');
                    
                    // If conversation tab is clicked, render messages
                    if (tabName === 'conversation') {
                        const data = chatLogsData[0];
                        if (data.conversations && data.conversations.length > 0) {
                            renderConversationMessages('conversationMessages', data.conversations[0].messages);
                        }
                    }
                }
            });
        });
    }
    
    function renderConversationMessages(containerId, messages) {
        const container = document.getElementById(containerId);
        if (!container) return;
        
        const messagesHTML = messages.map(msg => `
            <div class="message-bubble ${msg.type}">
                <div class="message-name">${msg.name}</div>
                <div class="message-text">${msg.text}</div>
                <div class="message-time">${msg.time}</div>
            </div>
        `).join('');
        
        container.innerHTML = messagesHTML;
    }
    
    // Handle ID clicks in chat logs
    document.addEventListener('click', function(e) {
        if (e.target.classList.contains('chat-log-id')) {
            e.preventDefault();
            
            // Check if we're in history detail page
            const historyDetailPage = document.getElementById('history-detail-page');
            if (historyDetailPage && historyDetailPage.classList.contains('active')) {
                // Go back to chat logs with history view
                const pages = document.querySelectorAll('.content-page');
                pages.forEach(page => page.classList.remove('active'));
                document.getElementById('chat-logs-page').classList.add('active');
                showHistoryView();
            }
        }
    });
});

// Mobile Menu Toggle (for responsive design)
function toggleMobileMenu() {
    const sidebar = document.querySelector('.sidebar');
    sidebar.classList.toggle('mobile-open');
}

// Add mobile menu button handler if needed
if (window.innerWidth <= 768) {
    const mainContent = document.querySelector('.main-content');
    const menuButton = document.createElement('button');
    menuButton.className = 'mobile-menu-toggle';
    menuButton.innerHTML = '<i class="bi bi-list"></i>';
    menuButton.addEventListener('click', toggleMobileMenu);
    mainContent.prepend(menuButton);
}
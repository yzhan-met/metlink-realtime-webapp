import React, { createContext, useContext, useState, ReactNode } from 'react';

type Language = 'zh' | 'en';

interface LanguageContextType {
    language: Language;
    toggleLanguage: () => void;
    t: (key: string) => string;
}

const translations = {
    zh: {
        appTitle: '惠灵顿公交',
        refresh: '刷新数据',
        refreshing: '刷新中...',
        add: '添加',
        inputPlaceholder: '输入站点ID (如 8002, PETO)',
        inputErrorInvalid: '输入无效',
        inputErrorExists: '该站点已经添加过了',
        inputErrorFailed: '添加站点失败，请稍后重试',
        emptyTitle: '还没有关注的站点',
        emptyDesc: '输入站点ID开始查询实时公交信息，支持添加多个常用站点进行管理',
        stationsLoaded: '站点已加载',
        inbound: '进城',
        outbound: '出城',
        onTime: '准点',
        delayed: '延迟',
        scheduled: '预计',
        noDepartures: '暂无班次信息',
        noDeparturesDesc: '今日暂无公交班次安排',
        removeStation: '移除站点',
        collapseStation: '折叠站点',
        expandStation: '展开站点',
        filterDepartures: '过滤班次',
        clearFilters: '清除过滤器',
        direction: '方向',
        route: '线路号',
        noAvailableRoutes: '暂无可用线路',
        station: '站点',
        fetchFailed: '获取数据失败',
        summary: '班次摘要',
        departures: '班次',
        moreDepartures: '个班次...',
        noMatchingDepartures: '没有匹配的班次',
        adjustFilters: '尝试调整过滤器设置',
        operator: '运营商',
        wheelchairAccessible: '轮椅无障碍',
        lastUpdated: '最后更新',
    },
    en: {
        appTitle: 'Wellington Transit',
        refresh: 'Refresh',
        refreshing: 'Refreshing...',
        add: 'Add',
        inputPlaceholder: 'Enter Station ID (e.g. 8002, PETO)',
        inputErrorInvalid: 'Invalid input',
        inputErrorExists: 'Station already added',
        inputErrorFailed: 'Failed to add station, please try again later',
        emptyTitle: 'No Stations Added',
        emptyDesc: 'Enter a station ID to view real-time information. You can add multiple stations.',
        stationsLoaded: 'Stations Loaded',
        inbound: 'Inbound',
        outbound: 'Outbound',
        onTime: 'On Time',
        delayed: 'Delayed',
        scheduled: 'Scheduled',
        noDepartures: 'No departures found',
        noDeparturesDesc: 'No scheduled services for today',
        removeStation: 'Remove Station',
        collapseStation: 'Collapse Station',
        expandStation: 'Expand Station',
        filterDepartures: 'Filter Departures',
        clearFilters: 'Clear Filters',
        direction: 'Direction',
        route: 'Route',
        noAvailableRoutes: 'No available routes',
        station: 'Station',
        fetchFailed: 'Failed to fetch data',
        summary: 'Departures Summary',
        departures: 'Departures',
        moreDepartures: 'more departures...',
        noMatchingDepartures: 'No matching departures',
        adjustFilters: 'Try adjusting filter settings',
        operator: 'Operator',
        wheelchairAccessible: 'Wheelchair Accessible',
        lastUpdated: 'Last updated',
    },
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
    const [language, setLanguage] = useState<Language>('en');

    const toggleLanguage = () => {
        setLanguage((prev) => (prev === 'zh' ? 'en' : 'zh'));
    };

    const t = (key: string) => {
        return translations[language][key as keyof typeof translations['zh']] || key;
    };

    return (
        <LanguageContext.Provider value={{ language, toggleLanguage, t }}>
            {children}
        </LanguageContext.Provider>
    );
}

export function useLanguage() {
    const context = useContext(LanguageContext);
    if (context === undefined) {
        throw new Error('useLanguage must be used within a LanguageProvider');
    }
    return context;
}

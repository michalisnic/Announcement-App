import {Announcement} from '../types/Announcement';
import {StyleSheet, Text, View} from 'react-native';

interface Props {
    announcement: Announcement;
}

export default function AnnouncementCard({announcement}: Props) {
    return (
        <View>
            <Text>{announcement.isRead ? announcement.title : `${announcement.title} (Unread)`}</Text>
        </View>
    );
}
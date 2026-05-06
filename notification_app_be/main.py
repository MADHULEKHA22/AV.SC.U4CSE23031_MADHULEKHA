import requests
from datetime import datetime

API_URL = "http://20.207.122.201/evaluation-service/notifications"

# Priority mapping (higher number = higher importance)
TYPE_PRIORITY = {
    "Placement": 3,
    "Event": 2,
    "Result": 1
}


def fetch_notifications():
    """
    Fetch notifications from API.
    If API fails (protected), fallback to sample dataset.
    """
    try:
        response = requests.get(API_URL, timeout=5)
        response.raise_for_status()
        data = response.json()
        return data.get("notifications", [])

    except Exception as error:
        print("⚠️ API access failed:", error)
        print("Using provided sample data instead...\n")

        # Sample dataset based on problem statement
        return [
            {"ID": "1", "Type": "Result", "Message": "mid-sem", "Timestamp": "2026-04-22 17:51:30"},
            {"ID": "2", "Type": "Placement", "Message": "CSX Corporation hiring", "Timestamp": "2026-04-22 17:51:18"},
            {"ID": "3", "Type": "Event", "Message": "Farewell", "Timestamp": "2026-04-22 17:51:06"},
            {"ID": "4", "Type": "Result", "Message": "mid-sem", "Timestamp": "2026-04-22 17:50:54"},
            {"ID": "5", "Type": "Result", "Message": "project-review", "Timestamp": "2026-04-22 17:50:42"},
            {"ID": "6", "Type": "Result", "Message": "external", "Timestamp": "2026-04-22 17:50:30"},
            {"ID": "7", "Type": "Result", "Message": "project-review", "Timestamp": "2026-04-22 17:50:18"},
            {"ID": "8", "Type": "Event", "Message": "tech-fest", "Timestamp": "2026-04-22 17:50:06"},
            {"ID": "9", "Type": "Result", "Message": "project-review", "Timestamp": "2026-04-22 17:49:54"},
            {"ID": "10", "Type": "Placement", "Message": "Advanced Micro Devices Inc. hiring", "Timestamp": "2026-04-22 17:49:42"}
        ]


def calculate_priority(notification):
    """
    Returns priority based on type and timestamp.
    """
    # Get priority weight
    weight = TYPE_PRIORITY.get(notification.get("Type"), 0)

    # Convert timestamp to datetime
    try:
        time = datetime.strptime(notification.get("Timestamp", ""), "%Y-%m-%d %H:%M:%S")
    except:
        time = datetime.min

    return weight, time


def get_top_notifications(notifications, limit=10):
    """
    Sort notifications based on priority and return top N.
    """
    sorted_list = sorted(
        notifications,
        key=lambda item: calculate_priority(item),
        reverse=True
    )
    return sorted_list[:limit]


def display_notifications(notifications):
    """
    Nicely print notifications to console.
    """
    print("=" * 55)
    print("📌 Top Priority Notifications")
    print("=" * 55)

    for index, notif in enumerate(notifications, start=1):
        print(f"{index}. [{notif.get('Type')}] {notif.get('Message')} ({notif.get('Timestamp')})")

    print("=" * 55)


def main():
    notifications = fetch_notifications()

    if not notifications:
        print("No notifications available.")
        return

    top_notifications = get_top_notifications(notifications, limit=10)
    display_notifications(top_notifications)


if __name__ == "__main__":
    main()
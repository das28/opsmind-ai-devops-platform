import psutil

def get_disk_usage(path):
    try:
        return psutil.disk_usage(path).percent
    except OSError:

        return None
cup_usage = psutil.cpu_percent(interval =1)
memory_usage = psutil.virtual_memory().percent
disk_usage = get_disk_usage("/")
c_drive_usage = get_disk_usage("/mnt/c")
d_drive_usage = get_disk_usage("/mnt/d")

def get_health_status(usage, warning, critical):
    if usage is None:
        return "UNKNOWN"
    elif usage >= critical:
        return "CRITICAL"
    elif usage >= warning:
        return "WARNING"
    else:
        return "HEALTHY"

cpu_status = get_health_status(cup_usage, 80, 90)
memory_status = get_health_status(memory_usage, 80, 90)
disk_status = get_health_status(disk_usage, 80, 85)
c_drive_status = get_health_status(c_drive_usage, 80, 85)
d_drive_status = get_health_status(d_drive_usage,80 ,85)


all_statuses = [
    cpu_status,
    memory_status,
    disk_status,
    c_drive_status,
    d_drive_status
]

if "CRITICAL" in all_statuses:
    overall_status = "CRITICAL"
elif "WARNING" in all_statuses:
    overall_status = "WARNING"
elif "UNKNOWN" in all_statuses:
    overall_status = "UNKNOWN"
else:
    overall_status = "HEALTHY"


print("====== OpsMind AI - System Health Report ======")

print(f"CPU Utilisation: {cup_usage}%")
print(f"CPU Status: {cpu_status}")

print(f"Memory Utilisation: {memory_usage}%")
print(f"Memory Status: {memory_status}")

print(f"Disk Utilisation: {disk_usage}%")
print(f"Disk Status: {disk_status}")

print(f"C Disk Utilisation: {c_drive_usage}%")
print(f"C Disk Status: {c_drive_status}")

print(f"D Disk Utilisation: {d_drive_usage}%")
print(f"D Disk Status: {d_drive_status}")

print("==============================")
print(f"Overall System Status: {overall_status}")

assert get_health_status(95, 80, 90) == "CRITICAL"
assert get_health_status(85, 80, 90) == "WARNING"
assert get_health_status(45, 80, 90) == "HEALTHY"
assert get_health_status(None, 80, 90) == "UNKNOWN"

print("All health classification tests passed!")
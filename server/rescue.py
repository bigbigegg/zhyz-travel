"""Shared incident on the ZHYZ sports field. World coordinates are in metres."""
import math


RANGES = (19, 17, 15, 12, 10)
WATER_RATE = 2.0  # percent per second
GRAVITY = 9.81
SPEEDS = (18, 17, 16, 15, 14)
CANNON_SPEED = 31
ROOM = 20
DURATION = 300
TRUCK_X = 34
PARK = 173
SAFE = (41, 174)
GATES = ((35, 158), (45, 158))
SEATS = ((35, 156), (45, 156), (40, 164))
FIRES = ((35, 159), (45, 159), (40, 162), (38, 158), (42, 158), (32, 162), (48, 162))


# Only neighbouring fuel can ignite. Accumulate exposure rather than selecting
# one arbitrary slot on a global timer. Precompute links once per process.
LINKS = [[(j, (6.5-d)/3.5) for j, q in enumerate(FIRES)
          if 0 < (d := math.dist(pt, q)) < 6.5] for pt in FIRES]


def spread(s, now):
    elapsed = max(0, now-s["burn_time"])
    if elapsed < .49:
        return
    s["burn_time"] = now
    fires, warmth = s["fires"], s["warmth"]
    # Update simultaneously: a newly ignited cell cannot ignite a second this step.
    powers = [max(0, (v-20)/80) for v in fires]
    for i, links in enumerate(LINKS):
        if now < s["wet"][i]:
            continue
        heat = sum(powers[j]*weight for j,weight in links)
        if fires[i]:
            fires[i] = min(100, fires[i]+elapsed*(.65+heat*.8))
        else:
            warmth[i] = max(0, warmth[i]+elapsed*(heat-.08))
            if warmth[i] >= 12:
                fires[i], warmth[i] = 28., 0.


def fresh():
    return dict(phase="ready", truck=199, truck_x=TRUCK_X, heading=0., speed=0.,
                driver=0, throttle=0, steering=0, wheel=0., brake=False, arrived=False, drive_until=0,
                fires=[90, 90, 70, 0, 0, 0, 0], gates=[False, False],
                victims=[0, 0, 0], left=DURATION, burn_time=0, warmth=[0.]*len(FIRES), wet=[0.]*len(FIRES), grade="", next_send=0)


def reset_player(p):
    p.mode_stats = dict(water=100., air=100., heat=0., aim=-1, target=None, fan=0, until=0, recall=0, cooldown=0)


def near(pos, point, radius):
    return pos and abs(pos[1]) < 3 and math.hypot(pos[0]-point[0], pos[2]-point[1]) <= radius


def park_truck(s):
    s.update(driver=0, throttle=0, steering=0, wheel=0., speed=0., brake=True)


def cannon_origin(s):
    sn, cs = math.sin(s["heading"]), math.cos(s["heading"])
    return (s["truck_x"]+.65*cs-3.32*sn, 1.98, s["truck"]-.65*sn-3.32*cs)


def move_truck(s, now, dt):
    """Bicycle steering, SI units. Positive heading turns left towards -X."""
    if not s["driver"]:
        return
    if now > s["drive_until"]+4:
        park_truck(s)
        return
    stale = now > s["drive_until"]
    throttle = s["throttle"] if not stale else 0
    steer = s["steering"] if not stale else 0
    steps = max(1,math.ceil(dt/.04))
    h = dt/steps
    for _ in range(steps):
        v = s["speed"]
        # Heavy engine, rolling resistance, service brake and emergency brake.
        if stale or s["brake"] or v*throttle < 0 or not throttle:
            drag = 8 if stale or s["brake"] else 5.3 if throttle else .95+.009*v*v
            speed = math.copysign(max(0,abs(v)-drag*h),v)
        elif throttle>0:
            speed = min(13.89,v+h*2.15/(1+.006*v*v))
        else:
            speed = max(-4.17,v-h*1.4)
        limit = .57/(1+.018*v*v)
        turn = steer*limit-s["wheel"]
        slew = (.75 if steer else 1.05)*h
        s["wheel"] += min(slew,max(-slew,turn))
        distance = (v+speed)*.5*h
        angle = distance*math.tan(s["wheel"])/3.65
        mid = s["heading"]+angle*.5
        heading = s["heading"]+angle
        x = s["truck_x"]-distance*math.sin(mid)
        z = s["truck"]-distance*math.cos(mid)
        # Keep the entire oriented footprint on the sports field, clear of the
        # burning shed and the casualty collection point.
        sn, cs = math.sin(heading), math.cos(heading)
        rx = abs(sn)*3.16+abs(cs)*1.48
        rz = abs(cs)*3.16+abs(sn)*1.48
        if (not 8+rx <= x <= 79-rx or not 166+rz <= z <= 235-rz or
                (abs(x-SAFE[0]) < rx+3 and abs(z-SAFE[1]) < rz+3)):
            s["speed"] = 0.
            continue
        s.update(truck_x=x,truck=z,heading=heading,speed=speed)
        if math.hypot(x-TRUCK_X,z-PARK) < 6:
            s["arrived"] = True


def release(s, pid):
    if s["driver"] == pid:
        park_truck(s)
    for i, carrier in enumerate(s["victims"]):
        if carrier == pid:
            s["victims"][i] = 0


def command(s, players, p, args, now):
    if not args or not isinstance(args[0], str):
        return
    action, pos, u = args[0], p.position(), p.mode_stats
    if action == "start" and s["phase"] != "active" and now >= s.get("restart", 0):
        s.update(fresh(), phase="active", deadline=now+DURATION, burn_time=now)
        for member in players:
            reset_player(member)
        return
    if s["phase"] != "active" or not pos or now < u["cooldown"]:
        return
    index = args[1] if len(args) > 1 and type(args[1]) is int else -1
    if action == "spray" and p.id not in s["victims"]:
        u.update(aim=-1, target=None)
        mounted = s["driver"] == p.id
        origin = cannon_origin(s) if mounted else (pos[0], pos[1]+1, pos[2])
        fan = args[5] if len(args)==6 and type(args[5]) is int and 0<=args[5]<=4 and not mounted else 0
        reach = 48 if mounted else RANGES[fan]
        if index == -2 and len(args) in (5,6) and all(type(v) in (int,float) and -1000<v<1000 for v in args[2:5]):
            target = list(args[2:5])
        else:
            return
        if math.dist(origin,target) <= reach and (mounted or u["water"]>0):
            u.update(aim=index,target=target,fan=fan,until=now+.38)
        return
    if s["driver"] == p.id:
        if action == "exit":
            park_truck(s)
            u.update(aim=-1,target=None)
        elif action == "drive" and len(args)>=2 and type(args[1]) is int and index in (-1,0,1):
            turn = args[2] if len(args)>2 and type(args[2]) is int and args[2] in (-1,0,1) else 0
            s.update(throttle=index, steering=turn, brake=len(args)>3 and args[3] is True,
                     drive_until=now+.65)
        return
    if p.id in s["victims"]:
        if action == "deliver" and near(pos, SAFE, 4):
            s["victims"][s["victims"].index(p.id)] = -1
        return
    if action in ("truck", "refill") and near(pos, (s["truck_x"], s["truck"]), 5):
        if action == "truck" and not s["driver"]:
            s.update(driver=p.id, throttle=0, drive_until=now+.5)
        else:
            u.update(water=100., air=100., heat=0.)
        u.update(aim=-1,target=None)
    elif action == "gate" and 0 <= index < 2 and near(pos, GATES[index], 4) and not s["fires"][index]:
        s["gates"][index] = True
    elif action == "carry" and 0 <= index < 3 and not s["victims"][index]:
        if (index == 2 or s["gates"][index]) and near(pos, SEATS[index], 4) and not s["fires"][index]:
            s["victims"][index] = p.id
            u["aim"] = -1


def advance(s, players, now, dt):
    if s["phase"] != "active":
        return
    s["left"] = max(0, math.ceil(s["deadline"] - now))
    move_truck(s, now, dt)
    fires = s["fires"]
    spread(s, now)
    for p in players:
        pos, u = p.position(), p.mode_stats
        if not pos or now < u["cooldown"]:
            continue
        mounted = s["driver"] == p.id
        i = u["aim"]
        origin = cannon_origin(s) if mounted else (pos[0],pos[1]+1,pos[2])
        fan = 0 if mounted else u["fan"]
        if (i != -1 and now < u["until"] and (mounted or u["water"]>0)
                and math.dist(origin,u["target"]) <= (48 if mounted else RANGES[fan])):
            flow = dt if mounted else min(dt,u["water"]/WATER_RATE)
            if not mounted:
                u["water"] = max(0,u["water"]-flow*WATER_RATE)
            # Parameterize the parabolic centreline by horizontal travel.
            tx, ty, tz = u["target"]
            dx, dz = tx-origin[0], tz-origin[2]
            length2 = dx*dx+dz*dz
            speed = CANNON_SPEED if mounted else SPEEDS[fan]
            lift = .5*GRAVITY*length2/(speed*speed)
            for j,(x,z) in enumerate(FIRES):
                if length2 > .001:
                    t = ((x-origin[0])*dx+(z-origin[2])*dz)/length2
                    if t <= 0 or (not fan and t > 1.01) or math.hypot(x-origin[0],z-origin[2]) > (48 if mounted else RANGES[fan]):
                        continue
                    t = min(1., t)
                    y = origin[1]+(ty-origin[1])*t+lift*t*(1-t)
                    radius = .52+fires[j]*.003+math.sqrt(length2)*t*fan*.15
                    # Spray must intersect the burning volume. No nearest-fire snap.
                    vertical = max(.65-y,y-1.35-fires[j]*.01,0)
                    hit = (vertical <= .18+math.sqrt(length2)*t*fan*.15 and
                           math.hypot(origin[0]+dx*t-x,origin[2]+dz*t-z) <= radius)
                else:
                    hit = False
                if hit:
                    fires[j] = max(0,fires[j]-flow*(70 if mounted else 32-4*fan))
                    s["wet"][j] = now+(3 if fires[j] else 30)
                    s["warmth"][j] = 0
        else:
            u.update(aim=-1,target=None)
        if mounted:
            continue
        danger = sum(1 for j, v in enumerate(fires) if v and near(pos, FIRES[j], 5))
        u["heat"] = max(0, u["heat"] + dt * (danger*9 if danger else -12))
        u["air"] = min(100, u["air"] + dt * (-6 if danger else 3))
        if u["heat"] >= 100 or u["air"] <= 0:
            release(s, p.id)
            u.update(heat=0., air=100., aim=-1, recall=u["recall"]+1, cooldown=now+2)
            s["deadline"] -= 10
    won = s["left"] > 0 and not any(fires) and s["victims"] == [-1]*3 and s["arrived"]
    if won or not s["left"]:
        grade = ("S" if s["left"] >= 180 else "A" if s["left"] >= 90 else "B") if won else "D"
        park_truck(s)
        s.update(phase="won" if won else "lost", grade=grade, restart=now+3, driver=0)


def packet(s, players):
    team = {p.id: [(math.ceil if k=="water" else round)(p.mode_stats[k]) for k in ("water", "air", "heat", "aim", "recall")] for p in players}
    for p in players:
        team[p.id].extend([p.mode_stats["target"],p.mode_stats["fan"]])
    return ["rescue", {k: s[k] for k in ("phase", "left", "driver", "victims", "grade", "gates")} |
            dict(team=team, truck=round(s["truck"], 3), truckX=round(s["truck_x"],3),
                 heading=round(s["heading"],5), speed=round(s["speed"],3), wheel=round(s["wheel"],4),
                 arrived=s["arrived"], fires=list(map(math.ceil, s["fires"])))]
